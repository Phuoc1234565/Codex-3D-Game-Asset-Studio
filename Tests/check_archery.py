"""Blender -b --factory-startup --disable-autoexec --python-exit-code 1
-P Tests/check_archery.py -- <trusted archer version directory> <new report directory>

Check the default elf at integer frames. The vertex distance is a diagnostic,
not a lower bound on surface separation. Check overlap independently.
"""
from pathlib import Path
import sys,json,bpy
from mathutils import Vector
from mathutils.bvhtree import BVHTree
root,out=[Path(s).resolve() for s in sys.argv[sys.argv.index('--')+1:]]
out.mkdir(exist_ok=False,parents=True)
def review(ext):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    if ext=='blend':
        bpy.ops.wm.open_mainfile(filepath=str((root/'source.blend').resolve()),use_scripts=False)
    else:
        bpy.context.scene.render.fps=30
        bpy.ops.import_scene.gltf(filepath=str((root/'model.glb').resolve()),disable_bone_shape=True,bone_heuristic='BLENDER',guess_original_bind_pose=True)
    scene=bpy.context.scene
    rig=next(o for o in scene.objects if o.type=='ARMATURE')
    ad=rig.animation_data_create()
    ad.use_nla=False
    bow=next(o for o in scene.objects if o.type=='MESH' and 'Leafspring' in o.name)
    face=next(o for o in scene.objects if o.type=='MESH' and o.name.startswith('Face_'))
    report={}
    def mesh(o):
        ob=o.evaluated_get(bpy.context.evaluated_depsgraph_get())
        pts=[ob.matrix_world@v.co for v in ob.data.vertices]
        return pts,BVHTree.FromPolygons(pts,[p.vertices[:] for p in ob.data.polygons])
    for rec in json.loads((root/'animations.json').read_text())['animations']:
        n=rec['name']
        act=next(x for x in bpy.data.actions if n in x.name)
        ad.action=act
        if act.slots:ad.action_slot=act.slots[0]
        data=[]
        for f in range(round(act.frame_range[1])+1):
            scene.frame_set(f)
            pts,mb=mesh(bow)
            fp,mf=mesh(face)
            def point(k):return rig.matrix_world @ rig.pose.bones[k].head
            grip=point('Weapon_R')
            hand=rig.pose.bones['Hand.R']
            a=point('Arrow')
            b=point('BowNock')
            palm = rig.matrix_world @ (hand.matrix @ hand.bone.matrix_local.inverted()
                                       @ rig.data.bones['Weapon_R'].head_local)
            data.append(dict(f=f,overlap=len(mb.overlap(mf)),
                gap_mm=round(1000*min(mb.find_nearest(v)[-1] for v in fp),2),
                string=[round((point(k)-b).length,6) for k in ['LimbTop','LimbBase']],
                off=round((a-b).length,6),draw=round((grip-b).length,6),
                nock=list(b),arrow=list(a),grip=list(grip),wrist=round((grip-palm).length,6)))
        report[n]=data
        sep=next((v['f'] for v in data if v['off']>.0001),None)
        assert sep==rec.get('release'),(n,sep)
        assert not any(v['overlap'] for v in data),n
        assert max(v['wrist'] for v in data)<.0001,n
        print(ext,n,len(data),min(v['gap_mm'] for v in data),sum(v['overlap']>0 for v in data),max(v['wrist'] for v in data),sep,rec.get('release'),flush=True)
    (out/(ext+'.json')).write_text(json.dumps(report,indent=1))
    return report
b=review('blend')
g=review('glb')
for n in g:
    assert len(g[n])==len(b[n])
    peak=max(abs(x[k]-y[k]) for x,y in zip(g[n],b[n]) for k in ['off','draw','wrist'])
    assert peak<.0001,n
    print(n,'peak delta',peak,flush=True)
