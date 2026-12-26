"""Bake a single 30 fps character rig in a disposable Blender session and test two transports.
Called by worker.py in export mode.
No blend is ever written. A saved pair of files is published only after both pass re-import.
"""
from pathlib import Path
from mathutils import Matrix
import bpy, json, sys, struct, argparse, re, os, hashlib
ROOT=Path(__file__).resolve().parents[1]
FPS=30
CLIPS='Idle Walk Run Attack_01 Attack_02 Attack_03 Jump Jump_InPlace Hit Death Combo_Attack'.split()
def report(*s):
    print('EXPORT QA',*s,flush=True)

def activate(rig,action):
    ad=rig.animation_data_create()
    ad.use_nla=False
    ad.action=action
    if action.slots:
        ad.action_slot=next((s for s in action.slots if s.name_display==rig.name),action.slots[0])

def bounds(obs,unit):
    dg=bpy.context.evaluated_depsgraph_get()
    points=[]
    for o in obs:
        e=o.evaluated_get(dg)
        m=e.matrix_world
        points.extend(m@v.co for v in e.data.vertices)
    return [round(reducer(axis)*unit,7) for reducer in (min,max) for axis in zip(*points)]

def error(a,b):
    return max(abs(x-y) for x,y in zip(a,b))

def witnesses(meshes):
    names={}
    for tag in ('sword','cape','bootR','gloveR','scarf','head','legL','legR','armR'):
        objs=[o for o in meshes if o.get('part')==tag]
        if not objs: continue
        if tag=='sword' and any('hollow-ground blade' in o.name.lower() for o in objs) and any('grip pivot' in o.name.lower() for o in objs):
            names['grip']=next(o.name for o in objs if 'grip pivot' in o.name.lower())
            names['blade']=next(o.name for o in objs if 'hollow-ground blade' in o.name.lower())
        elif tag=='gloveR':
            for o in objs:
                if 'cuff' not in o.name:names[o.name]=o.name
        else:
            names[tag]=max(objs,key=lambda o:len(o.data.vertices)).name
    for o in meshes:
        if o.get('item_id') or o.get('v3_item') or o.get('part')=='sword': names[o.name]=o.name
    if not names:names['sample']=meshes[0].name
    return names

def sample(rig,meshes,actions,unit):
    sc=bpy.context.scene
    names=witnesses(meshes)
    expected={'fps':FPS,'source_m_per_unit':unit,'mesh_count':len(meshes),'witnesses':names,'clips':{}}
    keys={}
    for ac in actions:
        activate(rig,ac)
        start,end=map(round,ac.frame_range)
        assert start==0 and end>0,(ac.name,start,end)
        frames=sorted(set([0,round(end*.25),round(end*.5),round(end*.75),end]))
        if ac.name=='Attack_01':frames=sorted(set(frames+[10,11]))
        row={'frames':[start,end],'duration_s':end/FPS,'samples':{}}
        expected['clips'][ac.name]=row
        curves=keys[ac.name]={}
        for f in range(start,end+1):
            sc.frame_set(f)
            ev=rig.evaluated_get(bpy.context.evaluated_depsgraph_get())
            for p in ev.pose.bones:
                kwargs={}
                if p.parent:
                    kwargs={'parent_matrix':p.parent.matrix,'parent_matrix_local':p.parent.bone.matrix_local}
                local=p.bone.convert_local_to_pose(p.matrix,p.bone.matrix_local,invert=True,**kwargs)
                xyz,q,s=local.decompose()
                rowkeys=curves.setdefault(p.name,[])
                if rowkeys and q.dot(rowkeys[-1][1])<0: q.negate()
                rowkeys.append((xyz*unit,q,s))
            if f in frames:
                row['samples'][str(f)]={tag:bounds([sc.objects[name]],unit) for tag,name in names.items()}
                if 'first_bounds_m' not in expected:expected['first_bounds_m']=bounds(meshes,unit)
        report('Visual bake', ac.name,end)
    return keys,expected

def bind(rig,meshes,unit):
    """Collapse the parent chain once in rest space. Every piece becomes a separate skin."""
    rigid={}
    for ob in meshes:
        p=ob
        while p.parent and p.parent!=rig:
            p=p.parent
        if p.parent==rig and p.parent_type=='BONE':
            rigid[ob.name]=p.parent_bone
        elif not any(m.type=='ARMATURE' and m.object==rig for m in ob.modifiers):
            raise RuntimeError('Missing bone parent or skin '+ob.name)
    rig.animation_data_clear()
    for p in rig.pose.bones:
        for c in list(p.constraints):p.constraints.remove(c)
        p.matrix_basis=Matrix.Identity(4)
        p.bone.use_deform=True
        p.rotation_mode='QUATERNION'
    rig.data.pose_position='REST'
    bpy.context.view_layer.update()
    dg=bpy.context.evaluated_depsgraph_get()
    geos=[]
    for ob in meshes:
        ev=ob.evaluated_get(dg)
        me=bpy.data.meshes.new_from_object(ev,preserve_all_data_layers=True,depsgraph=dg)
        me.transform(Matrix.Scale(unit,4)@ev.matrix_world)
        me.update()
        geos.append(me)
    for ob,me in zip(meshes,geos):
        ob.animation_data_clear()
        ob.constraints.clear()
        ob.modifiers.clear()
        ob.parent_type='OBJECT'
        ob.parent=rig
        ob.matrix_parent_inverse=Matrix.Identity(4)
        ob.matrix_basis=Matrix.Identity(4)
        ob.data=me
        if ob.name in rigid:
            ob.vertex_groups.clear()
            ob.vertex_groups.new(name=rigid[ob.name]).add(list(range(len(me.vertices))),1.,'REPLACE')
        groups={g.index for g in ob.vertex_groups if g.name in rig.data.bones}
        assert all(any(g.group in groups and g.weight>.00001 for g in v.groups) for v in me.vertices),ob.name
        ob.modifiers.new('Skin','ARMATURE').object=rig
    rig.data.transform(Matrix.Scale(unit,4))
    rig.data.pose_position='POSE'
    bpy.context.scene.unit_settings.scale_length=1.
    # Both transports store the original Paint tint separately from the material base colour.
    for m in bpy.data.materials:
        if not m.node_tree or not m.node_tree.nodes.get('Paint tint'): continue
        node=m.node_tree.nodes.get('Principled BSDF')
        for n in ('Base Color','Emission Color'):
            for edge in list(node.inputs[n].links):m.node_tree.links.remove(edge)
            node.inputs[n].default_value=m.diffuse_color
    bpy.context.view_layer.update()
    return len(rigid)

def actions_from_keys(rig,keys):
    bpy.data.batch_remove(ids=list(bpy.data.actions))
    for name,channels in keys.items():
        ac=bpy.data.actions.new(name)
        ac.use_fake_user=True
        activate(rig,ac)
        for bone,values in channels.items():
            pb=rig.pose.bones[bone]
            for index,attr in enumerate(('location','rotation_quaternion','scale')):
                path=pb.path_from_id(attr)
                for axis in range(len(values[0][index])):
                    fc=ac.fcurve_ensure_for_datablock(rig,path,index=axis)
                    pts=fc.keyframe_points
                    pts.add(len(values))
                    pts.foreach_set('co',[x for t,v in enumerate(values) for x in (t,v[index][axis])])
                    for key in pts:key.interpolation='LINEAR'
                    fc.update()
    activate(rig,bpy.data.actions[next(iter(keys))])
    bpy.context.scene.frame_set(0)

def write_pair(rig,meshes,stem):
    for ob in bpy.context.scene.objects:ob.select_set(False)
    for ob in [rig]+meshes:
        ob.hide_set(False)
        ob.hide_select=False
        ob.hide_viewport=False
        ob.select_set(True)
    bpy.context.view_layer.objects.active=rig
    bpy.context.view_layer.update()
    gl=bpy.ops.export_scene.gltf(filepath=str(stem.with_suffix('.glb')),use_selection=True,
        use_active_scene=True,export_format='GLB',export_extras=True,export_yup=True,
        export_animations=True,export_skins=True,export_vertex_color='ACTIVE',export_normals=True,
        export_animation_mode='ACTIONS',export_anim_single_armature=True,export_frame_range=False,
        export_force_sampling=False,export_optimize_animation_size=False,export_all_influences=True,
        export_cameras=False,export_lights=False,export_morph=False)
    assert 'FINISHED' in gl
    fb=bpy.ops.export_scene.fbx(filepath=str(stem.with_suffix('.fbx')),use_selection=True,
        object_types={'ARMATURE','MESH'},global_scale=1.,apply_unit_scale=True,add_leaf_bones=False,
        use_mesh_modifiers=False,use_triangles=True,use_custom_props=True,mesh_smooth_type='FACE',
        axis_forward='-Z',axis_up='Y',bake_anim=True,bake_anim_step=1.,bake_anim_use_all_bones=True,
        bake_anim_simplify_factor=0.,bake_anim_force_startend_keying=True,bake_anim_use_nla_strips=False,
        bake_anim_use_all_actions=True,path_mode='COPY',embed_textures=True)
    assert 'FINISHED' in fb

def gltf_info(file):
    with file.open('rb') as f:
        magic,ver,total,length,kind=struct.unpack('<4sIIII',f.read(20))
        assert magic==b'glTF' and total==file.stat().st_size and ver==2
        g=json.loads(f.read(length))
    return {'animation_ids':[a['name'] for a in g['animations']],'skins':len(g['skins']),
            'external':[a['uri'] for a in g.get('images',[])+g['buffers'] if 'uri' in a and not a['uri'].startswith('data:')],
            'vertex_paint':sum('COLOR_0' in p['attributes'] for m in g['meshes'] for p in m['primitives'])}

def check(file,expected,output):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    sc=bpy.context.scene
    sc.render.fps=FPS
    sc.render.fps_base=1.
    imported=output[file.name]={'bytes':file.stat().st_size,'ok':False}
    if file.suffix=='.glb':
        imported['gltf']=gltf_info(file)
        result=bpy.ops.import_scene.gltf(filepath=str(file),bone_heuristic='BLENDER',guess_original_bind_pose=True,disable_bone_shape=True)
    else:
        result=bpy.ops.wm.fbx_import(filepath=str(file),anim_offset=0.)
    assert 'FINISHED' in result
    [rig]=[o for o in sc.objects if o.type=='ARMATURE']
    items=[o for o in sc.objects if o.type=='MESH' and not o.hide_render]
    bindings={key:sc.objects.get(name) for key,name in expected['witnesses'].items()}
    clip_names=[a.name for a in bpy.data.actions]
    names=set(m.name for m in bpy.data.materials)
    imported.update(fps=sc.render.fps,rig=rig.name,bones=len(rig.data.bones),mesh_count=len(items),
        absent_materials=sorted(set(expected['materials'])-names),
        missing_meshes=sorted(set(expected['mesh_names'])-{o.name for o in items}),
        skin_count=sum(any(m.type=='ARMATURE' and m.object==rig for m in ob.modifiers) for ob in items),
        action_names=clip_names,missing_witnesses=[key for key,o in bindings.items() if not o],
        materials=len(bpy.data.materials),painted_meshes=sum(bool(o.data.color_attributes) for o in items),
        images=len(bpy.data.images),missing_images=[i.name for i in bpy.data.images if i.source=='FILE' and not i.packed_file and not Path(bpy.path.abspath(i.filepath)).is_file()],
        triangles=sum(len(o.data.loop_triangles) for o in items),clips={})
    report('Imported',file.name,imported)
    assert all(bindings.values()),[o.name for o in items][:40]
    for tr in list(rig.animation_data.nla_tracks):rig.animation_data.nla_tracks.remove(tr)
    for name,row in expected['clips'].items():
        candidates=[a for a in bpy.data.actions if a.name.split('|')[-1]==name]
        if len(candidates)!=1:raise RuntimeError((name,clip_names))
        ac=candidates[0]
        activate(rig,ac)
        start,end=ac.frame_range
        keyerr=max(abs(start),abs(end-row['frames'][1]))
        err={k:0 for k in bindings}
        positions={}
        base=None
        displacement=0.
        bones_displaced=set()
        for t,samples in row['samples'].items():
            sc.frame_set(round(start)+int(t))
            now={p.name:p.matrix.translation.copy() for p in rig.pose.bones}
            if base is None:base=now
            for key,pos in now.items():
                d=(pos-base[key]).length
                if d>1.e-5:bones_displaced.add(key)
                displacement=max(d,displacement)
            if 'first_bounds_m' not in imported:
                imported['first_bounds_m']=bounds(items,1.)
                imported['scale_error_m']=error(imported['first_bounds_m'],expected['first_bounds_m'])
            for label,source in samples.items():
                coords=bounds([bindings[label]],1.)
                positions.setdefault(label,[]).append(coords)
                err[label]=max(err[label],error(coords,source))
        arc={label:max(error(p[0],q) for q in p) for label,p in positions.items()}
        imported['clips'][name]=dict(frame_range=[start,end],frame_error=keyerr,duration_s=(end-start)/sc.render.fps,
            sample_count=len(row['samples']),bone_origin_motion=displacement,moving_bones=len(bones_displaced),
            witness_max_error_m=err,witness_span_m=arc,
            ok=keyerr<.005 and max(err.values())<.003 and len(bones_displaced)>0)
        report(name,keyerr,'max m',max(err.values()),'bones moved',len(bones_displaced))
    imported['ok']=all(c['ok'] for c in imported['clips'].values()) and all([
        imported['scale_error_m']<.003,imported['mesh_count']==expected['mesh_count']==imported['skin_count'],
        not imported['missing_meshes'],not imported['absent_materials'],sc.render.fps==FPS,
        len(clip_names)==len(expected['clips']),not imported['missing_images'],imported['materials']>0,
        imported['painted_meshes']>=expected['painted_meshes'],imported['triangles']==expected['triangles'],
        'Weapon_R' in rig.data.bones or 'Weapon_R' not in expected.get('bones',[]),not imported.get('gltf',{}).get('external')])

def run(stem,qa,required=None,verify_only=False):
    sc=bpy.context.scene
    [rig]=[o for o in sc.objects if o.type=='ARMATURE']
    assert (rig.matrix_world.translation.length<1e-6 and
            all(abs(v-1)<1e-6 for v in rig.matrix_world.to_scale()) and
            abs(rig.matrix_world.to_quaternion().angle)<1e-5),'world rig transform'
    assert sc.render.fps==FPS and sc.render.fps_base==1.
    unit=sc.unit_settings.scale_length
    meshes=[o for o in sc.objects if o.type=='MESH' and not o.hide_render]
    actions=[bpy.data.actions[n] for n in required] if required else list(bpy.data.actions)
    # Static game mesh export must sample a neutral face, never the active sculpt.
    for obj in meshes:
        if obj.name.startswith(('Lash_', 'White_', 'Pupil_', 'Iris_', 'Glint_', 'Brow_', 'Mouth_')) and obj.data.shape_keys:
            obj.active_shape_key_index=0
            obj.show_only_shape_key=False
            for key in obj.data.shape_keys.key_blocks:
                if key.name in ('Blink','Talk','Surprise'):
                    key.value=0.
    bpy.context.view_layer.update()
    keys,expected=sample(rig,meshes,actions,unit)
    expected['bones']=list(rig.data.bones.keys())
    expected['rigid_to_skin']=bind(rig,meshes,unit)
    expected['mesh_names']=sorted(o.name for o in meshes)
    expected['source_sha256']=hashlib.sha256(Path(bpy.data.filepath).read_bytes()).hexdigest()
    expected['triangles']=sum(len(o.data.loop_triangles) for o in meshes)
    expected['painted_meshes']=sum(bool(o.data.color_attributes) for o in meshes)
    expected['materials']=sorted({o.data.materials[f.material_index].name for o in meshes for f in o.data.polygons if len(o.data.materials) and o.data.materials[f.material_index]})
    expected['unused_slots']=sorted({m.name for o in meshes for m in o.data.materials if m}-set(expected['materials']))
    actions_from_keys(rig,keys)
    output={'source':expected}
    def save():qa.write_text(json.dumps(output,ensure_ascii=False,indent=2),encoding='utf8')
    save()
    stem.parent.mkdir(exist_ok=True,parents=True)
    tmp=qa.parent/('export_staging_'+stem.name)
    tmp.mkdir(exist_ok=True)
    try:
        base=stem if verify_only else Path(tmp)/stem.name
        if not verify_only:write_pair(rig,meshes,base)
        files=[base.with_suffix(ext) for ext in ('.glb','.fbx')]
        for file in files:
            try:check(file,expected,output)
            except Exception as ex:
                import traceback
                traceback.print_exc()
                output.setdefault(file.name,{}).update(ok=False,exception=str(ex))
            save()
            if file.exists():output[file.name]['sha256']=hashlib.sha256(file.read_bytes()).hexdigest()
        save()
        assert all(output[f.name]['ok'] and output[f.name]['bones']==len(expected['bones']) for f in files),qa.name
        if not verify_only:
            for file in files:
                target=stem.parent/file.name
                if target.exists() and target.read_bytes()!=file.read_bytes():
                    backup=qa.parent/'export_backups'
                    backup.mkdir(exist_ok=True)
                    label=hashlib.sha256(target.read_bytes()).hexdigest()[:12]
                    old=backup/(stem.name+'_'+label+file.suffix)
                    if not old.exists():old.write_bytes(target.read_bytes())
                os.replace(file,target)
    finally:
        if not any(tmp.iterdir()):tmp.rmdir()
    report('Validated',stem.name)
