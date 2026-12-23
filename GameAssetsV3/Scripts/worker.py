import bpy,sys,json,math
from pathlib import Path
S=Path(__file__).resolve().parent
sys.path.insert(0,str(S))
from legacy import read,write
q=read(Path(sys.argv[-1]));d=Path(q['output']);name=q['id'];mode=q['op']
def load():
 bpy.ops.wm.open_mainfile(filepath=q['source'],load_ui=False,use_scripts=False)
 bpy.context.preferences.filepaths.save_version=0
 return next(o for o in bpy.context.scene.objects if o.type=='ARMATURE')
def measure(r,names):
 sc=bpy.context.scene;report={}
 for n in names:
  a=bpy.data.actions[n];r.animation_data_create().action=a;r.animation_data.use_nla=False
  if a.slots:r.animation_data.action_slot=a.slots[0]
  start,end=map(round,a.frame_range);samples=[]
  for t in sorted(set([start,end//4,end//2,3*end//4,end])):
   sc.frame_set(t);samples.append([round(v,5) for b in r.pose.bones for row in b.matrix for v in row])
  assert len(set(map(tuple,samples)))>1,n
  report[n]=samples
 return report
if mode=='reclip':
 load()
 from modeling.build import reclip
 reclip(d,q['spec'])
elif mode=='export':
 import transport
 r=load();transport.run(d/'Models'/name,d/'QA/export.json',q['clips'])
elif mode=='inspect':
 r=load();sc=bpy.context.scene
 report=measure(r,q['clips'])
 write(d/'QA/check.json',dict(bones=list(r.data.bones.keys()),clips=list(report),meshes=sum(o.type=='MESH' and not o.hide_render for o in sc.objects)))
elif mode=='portrait':
 from mathutils import Vector
 r=load();sc=bpy.context.scene
 a=bpy.data.actions[q['clips'][0]]
 r.animation_data_create().action=a
 if a.slots:r.animation_data.action_slot=a.slots[0]
 sc.frame_set(int(a.frame_range[0]))
 sc.world=bpy.data.worlds.new('Dusk');sc.world.color=(.15,.18,.28)
 points=[o.matrix_world@Vector(v) for o in sc.objects if o.type=='MESH' and not o.hide_render for v in o.bound_box]
 lo=Vector(tuple(map(min,zip(*points))));hi=Vector(tuple(map(max,zip(*points))))
 center=(lo+hi)/2
 def aim(o,pos):
  o.location=center+Vector(pos)
  o.rotation_euler=(-Vector(pos)).to_track_quat('-Z','Y').to_euler()
 bpy.ops.object.camera_add();cam=bpy.context.object;sc.camera=cam;aim(cam,(2,-6,.35))
 cam.data.type='ORTHO';cam.data.ortho_scale=(hi-lo).length*1.05
 for pos,energy in [((-2,-3,4),280),((2,1,3),380)]:
  bpy.ops.object.light_add(type='AREA');o=bpy.context.object;aim(o,pos);o.data.energy=energy;o.data.size=3
 sc.render.engine='CYCLES';sc.cycles.samples=8;sc.cycles.use_denoising=True
 sc.render.resolution_percentage=100;sc.render.resolution_x=sc.render.resolution_y=512
 sc.render.image_settings.file_format='PNG';sc.render.filepath=str(d/'Renders'/(name+'.png'))
 bpy.ops.render.render(write_still=True)
elif mode=='still':
 import render.draw as draw
 r=load()
 for n,f,fn in q['shots']:
  draw.pose(bpy.context.scene,r,n,f);draw.still(d/(fn+'.png'),yaw=24,elevation=10,width_m=2.65,center_m=.68,size=600)
else:
 spec=q['spec']
 if mode=='faceted_sword':from weapon import build
 elif mode=='humanoid':from modeling.build import build
 elif mode in ('tile','prop'):from world.build import build
 else:raise ValueError(mode)
 write(d/'QA/geometry.json',build(d,spec))
