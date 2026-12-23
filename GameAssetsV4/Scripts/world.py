import sys
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parent))
from stage import *
import flora,creature
from valley import Field
def scatter(s,field,trial,show,seed):
 col=group('V4 • Grove');small=group('V4 • Understory');fx=group('V4 • Breeze')
 report=[];prohibited=[];taken=set();centres=[]
 def add(k,index,x,y,z,angle,scale,c,low):
  o=flora.make(k,index,low)
  for u in list(o.users_collection):u.objects.unlink(o)
  c.objects.link(o);o.location=(x,y,z);o.rotation_euler.z=angle;o.scale=(scale,)*3
  report.append(dict(id=o['asset_id'],x=round(x,4),y=round(y,4),z=round(z,4),angle=round(angle,4),scale=round(scale,4),lod=int(low),collision='inherit' if c==col else 'none'))
  if k in ('grass','reed','flower') and abs(y-16)<5:
   for f in range(0,676,15):
    o.rotation_euler.x=.075*math.sin(f*.096+int(x)*.96+int(y)*.68)
    o.keyframe_insert(data_path='rotation_euler',index=0,frame=f)
  return o
 for o in list(bpy.data.collections['Props'].objects):
  k={'pine':'pine','rocks':'rock','round_tree':'oak','bush':'bush'}.get(o.get('asset_id'))
  if not k or o.type!='MESH':continue
  x,y,z=o.location
  if trial and not(12<x<28 and 8<y<24):continue
  r=rand(seed,x,y);scale={'pine':.9,'oak':.88,'bush':.80,'rock':1.03}[k]*r.uniform(.87,1.1)
  if y<14.5 and y>11.5:scale*=.78
  a=add(k,r.randrange(4 if k=='rock' else 3),x,y,z,o.rotation_euler.z,scale,col,not show and abs(y-16)>4)
  a['source_id']=o.name;centres.append((x,y,k))
  bpy.data.objects.remove(o,do_unlink=True)
 print('replaced',len(centres),flush=True)
 for e in field.pl:
  if e['asset'] not in ('bush','rocks','pine','round_tree'):prohibited.append((e['x'],e['y'],2.5 if e['asset'].startswith('cottage') or e['asset'] in ('forge','market','well','windmill') else 1.05))
 pts=[]
 for i in range(32):
  for v in range(32):
   if trial and not(12<=i<28 and 8<=v<24):continue
   if field.p[v,i] or field.b[v,i] or field.w[v,i] or field.g[v,i] in (8,9,10,46):continue
   r=rand(seed,'grass',i,v)
   if any(math.hypot(i+.5-x,v+.5-y)<rad for x,y,rad in prohibited):continue
   close=next((k for x,y,k in centres if math.hypot(i+.5-x,v+.5-y)<1.36),None)
   bank=31<=field.g[v,i]<=45
   if not bank and r.random()>(.67 if close else .22):continue
   for _ in range((4 if bank else 3) if show or abs(v-16)<=4 else 1):
    x,y=i+r.uniform(.18,.82),v+r.uniform(.18,.82)
    if abs(y-15.5)<.83 or (21.2<x<26 and 14<y<17) or (14.4<x<18.65 and 13.5<y<17.5):continue
    if any(math.hypot(x-a,y-b)<.29 for a,b,_ in centres):continue
    if any(math.hypot(x-a,y-b)<.24 for a,b,*_ in pts[-35:]):continue
    kind=r.choice(['grass']*5+['flower']+(['mushroom','leaves','leaves'] if close in ('pine','oak') else []))
    if bank:kind=r.choice(['rock','reed','grass','rock'])
    pts.append((x,y,kind,r))
 if pts:
  x,y=map(np.array,zip(*[(a,b) for a,b,*_ in pts]))
  h,_,p,edge=field.sample(x,y)
  for i,(x,y,k,r) in enumerate(pts):
   if p[i]<.67 or edge[i]<-.10 or k=='leaves' and abs(h[i])>.005:continue
   add(k,r.randrange(dict(rock=4,grass=5,flower=3,mushroom=2).get(k,1)),x,y,h[i]-.006,r.random()*6.28,r.uniform(.15,.45) if k=='rock' else r.uniform(.47,.92),small,not show)
 for i,(x,y,k) in enumerate(centres):
  if k not in ('pine','oak') or abs(y-15.5)>5 or i%2:continue
  r=rand(seed,'breeze',x,y)
  o=add('leaves',0,x,y,1,0,.33,fx,True)
  for f in range(0,666,7):
   t=(f+i*13)%119/119;o.location=(x+.8+.18*math.sin(7*t),y+.38*t,1.9*(1-t));o.rotation_euler.y=5*t;o.scale=(.28*math.sin(math.pi*t),)*3
   for prop in ['location','rotation_euler','scale']:o.keyframe_insert(data_path=prop,frame=f)
 return report
def apply(s,trial,show,seed):
 m=j(B/'Maps/Emberfall.tmj');pl=j(B/'Maps/placements.json')
 field=Field(m,pl,seed);field.build(trial,show)
 report=scatter(s,field,trial,show,seed)
 for rig in [o for o in s.objects if o.type=='ARMATURE']:
  name=rig.name.split(' ')[0] if ' • rig' in rig.name else rig.parent.name.split('.')[0]
  if name in creature.IDS:print(creature.upgrade(rig,name))
 bpy.context.view_layer.update();fr.clear_cache()
 return report
def proof(s,d,tag):
 original=s.camera
 for n,f in [('play',412),('close',464),('water',344),('wide',441),('forest',606)]:
  if n=='wide':camera(s,(20.5,15.5,.45),(0,-12,12),13.4)
  snap(s,d/(n+'_'+tag+'.png'),f=f);s.camera=original
 print('proof',tag,flush=True)
if __name__=='__main__':
 mode=ARGS[0];trial=mode=='trial';show=ARGS[1]=='Showcase';seed=int(ARGS[2])
 if trial:
  d=W/'runs/r1/world'/ARGS[3]
  s=read(B/'Demo/Emberfall_Showcase.blend')
  proof(s,d,'before');apply(s,True,show,seed);proof(s,d,'after')
 else:
  for sub,src in [('Demo','Emberfall_Showcase'),('Maps','Emberfall')]:
   s=read(B/sub/(src+'.blend'));out=V/sub
   entries=apply(s,False,show,seed)
   dump(out/'decorations.json',entries)
   s.frame_set(412 if sub=='Demo' else 0)
   save(out/'Emberfall_V4.blend')
   if sub=='Maps':
    snap(s,out/'play.png',1600,1000)
    # Fix roll at the vertical pole so east is right and north is up in Tiled.
    overhead=camera(s,(16,16,0),(0,0,54),32)
    overhead.rotation_euler=(0.,0.,0.)
    s['fast_shadow']=3072
    snap(s,out/'top.png',2048,2048)
