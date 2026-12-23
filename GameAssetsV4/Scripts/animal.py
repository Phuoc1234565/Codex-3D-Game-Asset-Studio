import sys
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parent))
from stage import *
import creature
def active(s,rig,n,f):
 ad=rig.animation_data_create();ad.use_nla=False
 a=bpy.data.actions[n];ad.action=a
 if a.slots:ad.action_slot=a.slots[0]
 s.frame_set(f)
def pose(k,tier=-1,low=False):
 d=B/'Monsters'/k;s=read(d/(k+'.blend'));r=next(o for o in s.objects if o.type=='ARMATURE')
 meta=j(d/'metadata.json');bones=[b.name for b in r.data.bones]
 if tier>=0:
  info=creature.upgrade(r,k,tier,low)
  if tier:
   meta['animations'].append(info['signature']);meta['clips'].append(info['signature']['name'])
  n=info['id'];meta.update(info,source=n+'.blend',model=n+'.glb',image=n+'.png',bones=bones)
 assert bones==[b.name for b in r.data.bones]
 for a in meta['animations']:assert list(bpy.data.actions[a['name']].frame_range)==[0,a['end']]
 active(s,r,'Idle',0)
 return s,r,meta
def look(s,k,direction=0,scale=1.):
 size={'slime':1.72,'goblin':2.38,'bat':2.74}[k]*scale;z={'slime':.42,'goblin':.62,'bat':1.13}[k]
 c=camera(s,(0,0,z),(4*math.sin(direction),-4*math.cos(direction),2.18),size)
 return c
def trial():
 for k in creature.IDS:
  for t in [-1,0]:
   s,r,m=pose(k,t);look(s,k,.33)
   for n,f,tag in [('Idle',0,'idle'),('Attack',m['animations'][2]['anticipation'][1],'cue'),('Attack',m['animations'][2]['hit_window'][0],'hit')]:
    active(s,r,n,f);snap(s,W/'runs/r1/world/1'/(k+'_'+tag+('_before' if t<0 else '_after')+'.png'),440,440)
if __name__=='__main__' and ARGS[0]=='trial':trial()
