"""Continuous ground samples at world coordinates. Tile IDs are untouched."""
from stage import *
from numpy import sin,cos,exp,minimum as mn,maximum as mx
def smooth(x):
 x=np.clip(x,0.,1.);return x*x*(3-2*x)
def mix(a,b,t):return a+(b-a)*np.asarray(t)[...,None]
def rect(l):return np.array(l['data']).reshape(32,32)[::-1]&0x0fffffff
class Field:
 def __init__(self,m,pl,seed):
  self.g,self.p,self.w,self.b=map(rect,m['layers'][:4]);self.pl=pl;self.seed=seed
  self.left=np.argmax(self.w>0,axis=1);self.right=32-np.argmax(self.w[:,::-1]>0,axis=1)
  self.trees=[(e['x'],e['y']) for e in pl if e['asset'] in ('round_tree','pine','rocks','bush','crystal')]
  self.block={(int(o['x']/128),31-int(o['y']/128)) for o in m['layers'][5]['objects']}
 def bank(self,y):
  a=sin(y*2.8)*.055+.032*sin(y*6.+self.seed)+.115*sin(y*.94)
  return [np.interp(y,np.arange(32)+.5,b)+a*smooth(abs(y-15.5)-1.4) for b in [self.left,self.right]]
 def sample(self,x,y):
  g,p=self.g,self.p
  ix=np.clip(x.astype(int),0,31);iy=np.clip(y.astype(int),0,31)
  left,right=self.bank(y);edge=mx(left-x,x-right)
  broad=.55*sin(x*2.1+cos(y*3.1))+.4*cos(y*3.6+sin(x*2.3))
  paint=.6*sin(x*13+y*5+2*sin(y*8))+.4*cos(y*22+sin(x*13))
  t=.54+.2*broad+.15*paint+.14*cos(x*.84+y*.43)
  trail=wet=np.full(x.shape,9.)
  dirt=np.zeros_like(x);shade=np.zeros_like(x);fixed=np.zeros_like(x)
  for i in [-1,0,1]:
   for k in [-1,0,1]:
    a=np.clip(ix+i,0,31);b=np.clip(iy+k,0,31)
    dx=x-a-.5;dy=y-b-.5;dd=dx*dx+dy*dy
    dx=abs(dx)
    ex=np.clip(a+np.sign(x-a-.5).astype(int),0,31);ey=np.clip(b+np.sign(dy).astype(int),0,31)
    dx=mx(0,dx-.5*(p[b,ex]>0));dy=mx(0,abs(dy)-.5*(p[ey,a]>0))
    trail=mn(trail,np.where(p[b,a]>0,np.sqrt(dx*dx+dy*dy),9.))
    dirt+=exp(-dd*1.65)*(g[b,a]==7)*.62
    fixed=mx(fixed,(np.isin(g[b,a],[8,9,10,46])|(self.b[b,a]>0))*smooth(2.-np.sqrt(dd)*1.6))
  for a,b in self.trees:
   if a<x.min()-2.8 or a>x.max()+2.8 or b<y.min()-2.8 or b>y.max()+2.8:continue
   shade=mx(shade,mx(0,1.-((x-a)**2+(y-b)**2)/3.4)**2)
  dirt=smooth((dirt-.07+.12*broad+.05*paint)*1.37)
  grass=mix(rgb('47875b'),rgb('96b652'),t)
  grass=mix(grass,rgb('245b50'),shade*.83)
  sand=mix(rgb('a96042'),rgb('d89c5e'),t)
  col=mix(grass,sand,dirt)
  col=mix(col,mix(rgb('99734e'),rgb('d3ae73'),t),smooth(1.-edge*2.1))
  td=trail+.065*broad+.028*paint+.027*sin(x*6-y*5)
  col=mix(col,rgb('b77944'),smooth((.605-td)*5.8))
  col=mix(col,mix(rgb('ce904e'),rgb('edbc74'),t),smooth((.44-td)*8.1))
  col*=1.-(.13*exp(-((trail-.213-.012*paint)/.034)**2)*smooth(15-x)*smooth((.45-trail)*6)+.19*shade)[...,None]
  col=mix(col,mix(rgb('16657e'),rgb('43bbb0'),np.clip(.95+.55*edge+.10*broad+.05*paint,0,1)),smooth((.025-edge)*9))
  h=.075*broad*smooth((trail-.65)*2)*smooth(abs(y-15.5)-2.6)*(1-fixed)*smooth(edge*2-.7)*(1-shade)
  h*=np.isin(g[iy,ix],[1,2,3,4,5,6])
  h-=.083*smooth((.14-edge)*4.5)
  h=np.where(fixed>.8,mn(0,h)-.005*smooth((fixed-.8)*5)*(edge>.25),h)
  return h,col,trail,edge
 def build(self,trial,show):
  ground=bpy.data.collections['Ground'];river=bpy.data.collections['Water']
  old=[]
  for n in ['Ground','Water','Paths']:
   for o in bpy.data.collections[n].objects:
    if '•' not in o.name or any(k in o.name for k in ['paving','boards','foundation','worn_stones']):continue
    if not trial or (12<=o.location.x<=28 and 8<=o.location.y<=24):old.append(o)
  bpy.data.batch_remove(ids=old)
  records=[]
  for a in range(12 if trial else 0,28 if trial else 32,4):
   for b in range(8 if trial else 0,24 if trial else 32,4):
    res=16 if show else 11
    def axis(t):return np.linspace(t,t+4,4*res+1)
    x,y=np.meshgrid(axis(a),axis(b));x=x.ravel();y=y.ravel()
    h,col,trail,edge=self.sample(x,y)
    vs=np.stack([x,y,h],1).tolist();l=4*res+1
    fs=[(i,i+1,i+l+1,i+l) for i in range(l*(l-1)) if i%l!=l-1 and self.g[int(y[i]+.5/res),int(x[i]+.5/res)] not in (8,9,10,46)]
    if fs:
     o=mesh(ground if not (edge<0).any() else river,'V4 • Wash %02d %02d'%(a,b),vs,fs,col)
     o['cell']=[a+2,b+2]
    r=rand(self.seed,a,b)
    vs=[];fs=[];colors=[]
    for _ in range(450 if show else 310):
     ix=r.randrange(len(x));u=x[ix];v=y[ix]
     if min(u,v,32-u,32-v)<.16 or self.g[int(v),int(u)] in (8,9,10,46) or abs(v-15.5)<1.6 and 14.7<u<18.3:continue
     wet=edge[ix]<-.13;track=trail[ix]<.56
     if wet and r.random()<.71:continue
     if not (wet or track) and r.random()>.20:continue
     z=h[ix]+.0025
     if not wet and abs(h[ix])>.005:continue
     color=rgb(r.choice(['8fe4cc','4fbdb7','7ad5c7'])) if wet else col[ix]*r.choice([.72,1.22,.91,1.10])
     ln=r.uniform(.044,.217) if wet else r.uniform(.015,.09 if not track else .062);w=ln*r.uniform(.058,.14) if wet else ln*r.uniform(.29,.67)
     ang=.02*sin(v*10) if wet else r.uniform(-.45,.45)
     i=len(vs)
     for dx,dy in [(-1,.1),(-.24,-1),(.74,-.6),(1,0),(-.18,1)]:
      vs.append((u+dx*ln,v+dy*w+ang*ln*dx,z));colors.append(color)
     fs.append(tuple(range(i,i+5)))
    if fs:
     o=mesh(ground,'V4 • Brush %02d %02d'%(a,b),vs,fs,colors)
     o['cell']=[a+2,b+2]
