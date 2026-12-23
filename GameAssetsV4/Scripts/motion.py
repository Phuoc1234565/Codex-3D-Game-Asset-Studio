"""Studio turnarounds and attack pacing at the original 30 Hz."""
import sys
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parent))
from library import *
def sample():
 log={}
 out=V/'Work'/'motion';out.mkdir(exist_ok=True,parents=True)
 for k,names in creature.IDS.items():
  for tier,n in enumerate(names):
   d=V/'Monsters'/n/'v001';m=j(d/'metadata.json')
   s=read(d/(n+'.blend'));r=next(o for o in s.objects if o.type=='ARMATURE')
   if not tier:
    ac=m['animations'][2]
   else:ac=m['signature']
   c=look(s,k,.44,1.4)
   s['fast_shadow']=512;s['fast_aa']=2
   stage=group('Test platform')
   mesh(stage,'Arena',[(-4,-4,-.012),(4,-4,-.012),(4,4,-.012),(-4,4,-.012)],[(0,1,2,3)],[[.32,.21,.15]]*4)
   data=[];edge=False
   for tick in range(ac['end']+1):
    active(s,r,ac['name'],tick)
    data.append(box(s))
   center=np.array(data);lower=center[:,0].min(0);upper=center[:,1].max(0)
   at=Vector((lower+upper)*.5);pos=Vector((2.05,-4.2,2.1))
   c.location=at+pos;c.rotation_euler=(-pos).to_track_quat('-Z','Y').to_euler()
   c.data.ortho_scale=max(c.data.ortho_scale,float(np.linalg.norm(upper-lower))*1.08)
   cue=ac['anticipation'][1];impact=ac['hit_window'][0]
   indices=[0,max(0,cue-ac.get('extra_frames',0)//2-2),cue,impact,min(impact+3,ac['end']),ac['end']]
   for tick in (range(ac['end']+1) if tier in (0,3) else set(indices)):
    active(s,r,ac['name'],tick);snap(s,out/(n+'_%03d.png'%tick),288,288)
   log[n]=dict(source=k,clip=ac,samples=indices,min=lower.tolist(),max=upper.tolist(),width=c.data.ortho_scale,all_frames=tier in (0,3))
   print(n,indices,flush=True)
 dump(V/'QA/motion.json',log)
sample()
