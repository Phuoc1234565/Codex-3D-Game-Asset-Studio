"""Build, reopen and sample the animated library with Blender 5.3."""
import sys
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parent))
from animal import *
import traceback
def portable_source(path):
 # Blender 5.3 embeds the absolute native document name even without textures.
 # This is a counted FBX string. Preserve its byte span and all node offsets.
 data=path.read_bytes()
 key=b'Original|ApplicationNativeFile'
 base=path.with_suffix('.blend')
 if key not in data:return
 raw=str(base.resolve()).encode('utf8')
 start=data.index(key)
 if raw not in data[start:start+len(raw)+256]:
  if b':\\' in data[start:start+256]:raise ValueError('Unrecognized FBX source path')
  return
 offset=data.index(raw,start)
 if data[offset-5:offset]!=b'S'+len(raw).to_bytes(4,'little') or data.count(raw)!=1:
  raise ValueError('Unexpected FBX file metadata')
 name=base.name.encode('utf8')
 size=len(raw)-len(name)
 # Use a relative reference to the sibling .blend, without NUL padding.
 prefix=b'./'*(size//2)+b'/'*(size%2)
 relative=prefix+name
 assert size>=2 and len(relative)==len(raw) and Path(relative.decode())==Path(base.name)
 part=path.with_suffix('.fbx.part')
 with part.open('xb') as handle:handle.write(data[:offset]+relative+data[offset+len(raw):])
 part.replace(path)
def box(s):
 bpy.context.view_layer.update()
 a=[]
 for ob in bpy.context.evaluated_depsgraph_get().objects:
  if ob.type!='MESH' or ob.hide_render:continue
  pts=np.empty(len(ob.data.vertices)*3,np.float32);ob.data.vertices.foreach_get('co',pts)
  mat=np.asarray(ob.matrix_world)
  a.append(pts.reshape((-1,3))@mat[:3,:3].T+mat[:3,3])
 a=np.concatenate(a)
 return np.array([a.min(0),a.max(0)])
def measure(s,r,m,source):
 data={}
 acts={ac.name.split('|')[-1]:ac for ac in bpy.data.actions}
 assert set(acts)==set(m['clips']),(list(acts),m['clips'])
 assert set(m['bones'])==set(r.data.bones.keys()),list(r.data.bones.keys())
 for clip in m['animations']:
  name=clip['name'];ac=acts[name];a,b=ac.frame_range
  assert abs((b-a)/s.render.fps-clip['end']/30)<.034,(name,a,b,s.render.fps)
  frames=list(range(clip['end']+1)) if source else sorted(set([round(i*clip['end']/8) for i in range(9)]+(clip.get('hit_window') or [])+(clip.get('anticipation') or [])))
  points=[];poses=[]
  for frame in frames:
   active(s,r,ac.name,round(a+frame*s.render.fps/30))
   points.append(box(s));poses.append(np.asarray([np.array(b.matrix) for b in r.pose.bones]))
  v=np.array(points)
  motion=float(np.ptp(np.asarray(poses),axis=0).max())
  assert np.isfinite(v).all() and motion>.0001,(name,motion)
  print('sample',name,round(motion,5),round(float(np.ptp(v,axis=0).max()),6))
  data[name]=dict(motion=motion,frames=frames,bounds=v.round(5).tolist(),min_z=round(float(v[:,:,2].min()),5))
 return data
def write(s,r,m,d,low):
 n=m['id'];d.mkdir(parents=True,exist_ok=True)
 active(s,r,'Idle',0);s.frame_start=0;s.frame_end=60
 for ob in s.objects:ob.select_set(ob.type in ('ARMATURE','MESH'))
 bpy.context.view_layer.objects.active=r
 opts=dict(use_selection=True,export_skins=True,export_animations=True,export_animation_mode='ACTIONS',export_frame_range=False,export_force_sampling=True,export_optimize_animation_size=False,export_yup=True)
 if not low:
  s.render.filepath='//'+n+'.png'
  save(d/(n+'.blend'))
  bbox=box(s)
  m.update(dimensions=(bbox[1]-bbox[0]).round(5).tolist(),geometry_bounds_m=bbox.tolist(),fbx=n+'.fbx',balanced=n+'_LOD1.glb',collision_source='V2, unmodified')
  dump(d/'metadata.json',m);dump(d/'clips.json',m['animations'])
  assert 'FINISHED' in bpy.ops.export_scene.fbx(filepath=str(d/(n+'.fbx')),use_selection=True,add_leaf_bones=False,object_types={'ARMATURE','MESH'},bake_anim_use_all_actions=True,bake_anim_use_nla_strips=False,bake_anim_simplify_factor=0.,bake_anim_step=1.,use_mesh_modifiers=True)
  portable_source(d/(n+'.fbx'))
 active(s,r,'Idle',0)
 assert 'FINISHED' in bpy.ops.export_scene.gltf(filepath=str(d/(n+('_LOD1' if low else '')+'.glb')),export_format='GLB',**opts)
 look(s,m['source_id'],.32,1.02 if m['tier'] else .90)
 s['fast_alpha']=False
 snap(s,d/(n+('_LOD1' if low else '')+'.png'),512,512)
 if m['tier'] and not low:
  a=m['signature'];active(s,r,a['name'],a['anticipation'][1]-2-a['extra_frames']//2)
  snap(s,d/'cue.png',440,440)
def verify(d):
 m=j(d/'metadata.json');n=m['id'];log={}
 for ext in ['.blend','.glb','_LOD1.glb','.fbx']:
  p=d/(n+ext)
  if ext=='.blend':s=read(p)
  else:
   bpy.ops.wm.read_factory_settings(use_empty=True);s=bpy.context.scene;s.render.fps=30
   if ext.endswith('glb'):bpy.ops.import_scene.gltf(filepath=str(p),bone_heuristic='BLENDER',guess_original_bind_pose=True,disable_bone_shape=True)
   else:bpy.ops.wm.fbx_import(filepath=str(p),anim_offset=0.)
  r,=[o for o in s.objects if o.type=='ARMATURE']
  obj=[o for o in s.objects if o.type=='MESH']
  assert all(any(a.type=='ARMATURE' and a.object==r for a in o.modifiers) for o in obj)
  assert all(i.packed_file or not i.filepath or i.source!='FILE' for i in bpy.data.images)
  samples=measure(s,r,m,ext=='.blend')
  deviation=0.
  if ext!='.blend':
   for ac,e in samples.items():
    ref=np.array(log['.blend']['samples'][ac]['bounds'])[e['frames']]
    deviation=max(deviation,float(abs(ref-np.array(e['bounds'])).max()))
  print(n,ext,'max delta',deviation,flush=True)
  log[ext]=dict(meshes=len(obj),triangles=sum(len(o.data.loop_triangles) for o in obj),bones=len(r.data.bones),clips=len(samples),delta_m=round(deviation,6),samples=samples)
  dump(V/'QA'/'formats'/(n+'.json'),log)
 assert max(log[k]['delta_m'] for k in ['.glb','.fbx'])<.02,log.keys()
 assert log['_LOD1.glb']['triangles']<log['.glb']['triangles']
 return {e:{k:v for k,v in a.items() if k!='samples'} for e,a in log.items()}
def sheet(d):
 m=j(d/'metadata.json');n=m['id'];k=m['source_id']
 s=read(d/(n+'.blend'));r=next(o for o in s.objects if o.type=='ARMATURE')
 s['fast_alpha']=True;s['fast_shadow']=0;s['fast_aa']=2
 size=160;z={'slime':.43,'goblin':.62,'bat':1.17}[k];scale={'slime':2.3,'goblin':2.85,'bat':3.15}[k]
 cam=camera(s,(0,0,z),(0,-4,2.18),scale)
 target=Vector((0,0,z))
 for nd in ([8,16] if not m['tier'] and k=='slime' else [8]):
  for act in [m['animations'][0],m['animations'][2]]:
   out=d/'Sprites'/(act['name']+str(nd)+'.png')
   if out.is_file() and out.with_suffix('.json').is_file():continue
   ticks=[0,act['end']//2] if act['name']=='Idle' else [act['anticipation'][1],*act['hit_window']]
   for attempt in range(4):
    cam.data.ortho_scale=scale
    pivot=[80,round(size*(.5+z*4/math.hypot(4,2.18)/scale),3)]
    img=np.zeros((size*len(ticks),size*nd,4),np.uint8);records=[];fits=True
    for row,f in enumerate(ticks):
     active(s,r,act['name'],f)
     for i in range(nd):
      a=i*math.tau/nd;cam.location=target+Vector((4*math.sin(a),-4*math.cos(a),2.18))
      cam.rotation_euler=(target-cam.location).to_track_quat('-Z','Y').to_euler()
      bpy.context.view_layer.update();v=fr.render_frame(s,None,size,size)
      x,y=i*size,row*size;img[y:y+size,x:x+size]=v
      yy,xx=np.where(v[:,:,3]>0);fits=bool(fits and len(xx) and min(xx.min(),yy.min(),size-1-xx.max(),size-1-yy.max())>1)
      records.append(dict(frame=f,yaw=i*360/nd,rect=[x,y,size,size],pivot=pivot))
    if fits:break
    scale*=1.16
   assert fits
   out.parent.mkdir(exist_ok=True);fr._png(out,img)
   dump(out.with_suffix('.json'),dict(asset=m['asset_id'],preview=True,clip=act,frames=records,pivot=pivot,directions=nd,metres=scale,alpha='RGBA',image=out.name))
def run():
 mode=ARGS[0];log={};errors={}
 for tier in range(4):
  for k in creature.IDS:
   n=creature.IDS[k][tier];d=V/'Monsters'/n/'v001'
   if len(ARGS)>1 and n not in ARGS[1:]:continue
   try:
    if mode in ('all','models'):
     for low in [False,True]:
      s,r,m=pose(k,tier,low);write(s,r,m,d,low)
    if mode in ('all','check','models'):
     log[n]=verify(d);dump(V/'QA'/('exports.json' if len(ARGS)==1 else 'single_export.json'),log)
    if mode in ('all','sprites'):sheet(d)
   except Exception as ex:
    traceback.print_exc();errors[n]=str(ex)
    if tier==0 and mode in ('all','models'):raise
 if errors:raise ValueError(errors)
if __name__=='__main__':run()
