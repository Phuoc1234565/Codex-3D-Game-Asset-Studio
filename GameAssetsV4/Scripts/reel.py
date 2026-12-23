import sys
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parent))
from stage import *
import statistics
frames=[0,227,344,394,412,464,483,513,546,606]
contacts=sorted(set(frames+[f+d for f in (464,483,513) for d in (-3,-1,1,3)]+[343,345,411,413]))
def stats(s):
 dg=bpy.context.evaluated_depsgraph_get()
 obj=[o for o in dg.objects if o.type=='MESH' and not o.hide_render]
 return dict(meshes=len(obj),unique_meshes=len({o.data.original for o in obj}),instances=sum(i.is_instance for i in dg.object_instances),triangles=sum(len(o.data.loop_triangles) for o in obj),materials=len({m for o in obj for m in o.data.materials}),image_bytes=sum(len(i.packed_file.data) for i in bpy.data.images if i.packed_file))
def setup(s):
 s.frame_set(0);bpy.context.view_layer.update()
 a=[]
 for label in ['Ground','Water','Bridges','Paths','Props','V4 • Grove','V4 • Understory']:
  if label not in bpy.data.collections:continue
  for o in bpy.data.collections[label].all_objects:
   if o.type=='MESH' and not o.hide_render:
    x,y=o.get('cell',o.matrix_world.translation.xy)
    a.append((o,x,y,max(o.dimensions)*.80))
 return a
def position(s,world,f,trim):
 s.frame_set(f)
 if not trim:return
 cam=s.camera;ray=cam.matrix_world.to_quaternion()@Vector((0,0,-1))
 cen=cam.location+ray*((.63-cam.location.z)/ray.z)
 span=cam.data.ortho_scale*1.25+1.6
 for o,x,y,r in world:
  hide=(x-cen.x)**2+(y-cen.y)**2>(span+r)**2
  if hide!=o.hide_render:o.hide_render=hide
def rigcheck(s):
 rec={}
 for f in contacts:
  s.frame_set(f)
  rigs=[o for o in s.objects if o.type=='ARMATURE']
  assert len(rigs)==7
  def tf(o):return [round(v,5) for a in o for v in a]
  rec[f]=[tf(s.camera.matrix_world),s.camera.data.ortho_scale,{o.name:[tf(o.matrix_world)]+[(b.name,tf(b.matrix)) for b in o.pose.bones] for o in rigs}]
 return rec
def check(profile='Balanced'):
 if profile not in ('Balanced','Showcase'):raise ValueError(profile)
 data={};ref=None
 for name,path in [('V2',B/'Demo/Emberfall_Showcase.blend'),(profile,V/'Demo/Emberfall_V4.blend')]:
  s=read(path);observed=rigcheck(s)
  if ref is None:ref=observed
  elif observed!=ref:
   print('check transforms', [f for f in ref if ref[f]!=observed[f]],flush=True)
   dump(W/'reference.json',ref);dump(W/'new.json',observed)
  c=stats(s);world=setup(s)
  assert (s.frame_start,s.frame_end,s.render.fps)==(0,651,30)
  for opt in (False,True):
   samples=[]
   for f in [0]+frames:
    start=time.perf_counter();position(s,world,f,opt)
    a=fr.render_frame(s,None,960,540)
    samples.append(round((time.perf_counter()-start)*1000,3))
    if not opt:fr._png((V/'Demo' if name!='V2' else W)/('%d.png'%f),a)
   c['culled' if opt else 'full']=dict(ms=samples[1:],median_ms=statistics.median(samples[1:]))
  data[name]=c;print(name,c,flush=True)
  if name==profile:
   for o,*_ in world:o.hide_render=False
   for f in contacts:
    if f not in frames:snap(s,V/'Demo'/('%d.png'%f),f=f)
 for opt in ['full','culled']:data[opt+'_change_pct']=round(100*(data[profile][opt]['median_ms']/data['V2'][opt]['median_ms']-1),2)
 data.update(profile=profile,same_pose_camera=ref==observed,frames=frames,resolution=[960,540],aa=2,shadow=1536,engine='fast_render • CPU • ms including frame_set, excluding PNG write')
 dump(V/'QA/performance.json',data)
def movie(width):
 s=read(V/'Demo/Emberfall_V4.blend');world=setup(s)
 fp=hashlib.sha256((V/'Demo/Emberfall_V4.blend').read_bytes()+Path(__file__).read_bytes()+str(width).encode()).hexdigest()[:14]
 dest=W/'frames'/fp;dest.mkdir(exist_ok=True,parents=True)
 dump(W/'movie.json',dict(folder=str(dest),count=652,width=width))
 for f in range(652):
  p=dest/('%04d.png'%f)
  if p.exists():continue
  position(s,world,f,False)
  s['fast_aa']=1 if width==1920 else 2
  fr.render_frame(s,p.with_suffix('.part'),width,width*9//16)
  p.with_suffix('.part').replace(p)
  if f%25==0:print('frame',f,flush=True)
if ARGS[0]=='check':check(ARGS[1] if len(ARGS)>1 else 'Balanced')
elif ARGS[0]=='movie':movie(int(ARGS[1]))
