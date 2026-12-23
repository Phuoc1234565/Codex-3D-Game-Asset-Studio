"""Emberfall V4. Each module has one linked mesh at ground zero.
The Paint POINT attribute works in fast_render and as COLOR_0 in glTF.
Call geometry() without Blender to inspect dimensions and triangle budgets.
"""
from math import sin, cos, tau, sqrt
from random import Random
from functools import lru_cache

COUNTS = dict(pine=3, oak=3, bush=3, grass=5, flower=3, mushroom=2,
              leaves=1, rock=4, reed=2)
SEED = 41037
BARK = '523537 754233 9e5b3e be8053'.split()
FLASH = 'a3c75b'
LEAF = ['265747 38804d 5a9c4f 86b853 a1c561'.split(),
        '205249 347550 519557 70ab55 91be60'.split(),
        '32583d 507e3e 729e45 91b64e b1c96a'.split()]
NEEDLE = ['20464a 235d52 32765b 50955d 78b465'.split(),
          '20464a 275e58 388267 63a66c 8ebc6a'.split(),
          '244048 2b5753 3c8058 5b9b56 92b957'.split()]
SHALE = '534c65 776d83 968b99 b7a9a5 d4c1aa'.split()
MOSS = '345044 577845 739348 9cb456'.split()
STRAW = '586538 859242 b7bf59 d8c275'.split()
BERRY = '8b303a d0513d fa9962'.split()

@lru_cache(None)
def color(h):
    def lin(i):
        a=i/255.
        return a/12.92 if a <= .04045 else ((a+.055)/1.055)**2.4
    return tuple(lin(b) for b in bytes.fromhex(h)) + (1.,)

def polar(x,y,z,a,r):
    return (x+r*cos(a), y+r*sin(a), z)

class Brush:
    def __init__(self,kind,index,low):
        if not 0<=index<COUNTS[kind]:
            raise ValueError((kind,index))
        self.i=index
        self.low=low
        self.seed=SEED+list(COUNTS).index(kind)*113+index*17
        self.v=[]; self.f=[]; self.c=[]
        getattr(self,kind)()

    def dot(self,p,tint):
        self.v.append(p); self.c.append(color(tint))
        return len(self.v)-1

    def skin(self,rows):
        prev=rows[0]
        self.f.append(tuple(reversed(prev)))
        for row in rows[1:]:
            for j in range(len(row)):
                self.f.append((prev[j-1],prev[j],row[j],row[j-1]))
            prev=row
        self.f.append(tuple(prev))

    def limb(self,p,q,r,t,pal=BARK,sides=5):
        # Two rings in a plane normal to the branch.
        x,y,z=(b-a for a,b in zip(p,q))
        d=sqrt(x*x+y*y+z*z)
        if d<1e-7: return
        v=sqrt(x*x+y*y)
        u=(-y/v,x/v,0.) if v else (1.,0.,0.)
        w=((-z*u[1])/d,(z*u[0])/d,(x*u[1]-y*u[0])/d)
        rows=[]
        for k,(pos,width) in enumerate(((p,r),(q,t))):
            row=[]
            for j in range(sides):
                a=j*tau/sides
                row.append(self.dot(tuple(b+width*(cos(a)*u[l]+sin(a)*w[l]) for l,b in enumerate(pos)),
                                    pal[min(len(pal)-1,k+(j%3 if len(pal)>3 else 0))]))
            rows.append(row)
        self.skin(rows)

    def gem(self,p,r,h,pal,n=5):
        x,y,z=p
        self.skin([[self.dot(polar(x,y,z+h*s,j*tau/n,r*f),pal[t]) for j in range(n)]
                   for t,s,f in ((0,-.78,.58),(1,0,1.),(-1,.87,.49))])

    def blade(self,p,a,l,h,w,c1,c2,c3):
        # Folded lance. Curled ends and a slanted central rib.
        x,y,z=p
        b=self.dot(p,c1)
        m=polar(x,y,z+h*.72,a,l*.46)
        left=self.dot(polar(*m,a+tau/4,w),c2)
        right=self.dot(polar(*m,a-tau/4,w),c2)
        end=self.dot(polar(x,y,z+h,a+.11,l),c3)
        if self.low:
            self.f.extend(((b,right,left),(left,right,end)))
        else:
            mid=self.dot((m[0],m[1],m[2]+w*.46),c3)
            self.f.extend(((b,right,mid),(b,mid,left),(mid,right,end),(left,mid,end)))

    def trunk(self,height,bend):
        n=5 if self.low else 8
        rows=[]
        for d,z,r,offset in ((0,-.065,.26,0),(1,.20,.17,-.019),(1,.65,.138,-.06),(1,1.16,.114,.02),(2,height,.052,bend)):
            row=[]
            for j in range(n):
                a=tau*j/n+.085*z
                row.append(self.dot(polar(offset,bend*sin(2*z)*.32,z,a,r*(1+.11*sin(3*a))),BARK[min(d+j%3,3)]))
            rows.append(row)
        self.skin(rows)
        if not self.low:
            for j in range(5):
                a=2.4*j+.53*self.i
                self.limb((-.025,0,.25+.07*(j%2)),polar(0,0,-.026,a,.365+.062*sin(4*a)),.107,.044,BARK,5)

    def crown(self,p,rx,ry,h,a,pal,detail=0):
        x,y,z=p
        n=(6 if self.low else 10) if detail==0 else (5 if self.low else 7)
        levels=[(-.62,.46,0),(-.24,1.,1),(.48,.85,3),(.88,.36,4)]
        if self.low or detail:
            levels=[(-.61,.51,0),(.09,1.,2),(.81,.48,4)]
        rows=[]
        for k,(lift,r,t) in enumerate(levels):
            row=[]
            for j in range(n):
                u=tau*j/n
                b=a+u+.14*k
                radius=r*(1+.12*sin(3*u+a)+.086*cos(4*u-a+k*.41))
                row.append(self.dot((x+rx*(radius*cos(b)+.125*lift),
                                     y+ry*(radius*sin(b)-.08*lift),
                                     z+h*(lift+.115*cos(3*u+a)+.075*sin(u-a))),
                                    pal[max(0,t-int(j%4==1 and t>=3))]))
            rows.append(row)
        self.skin(rows)
        if not self.low and not detail:
            for j in range(4):
                b=a+j*2.405
                start=(x+.74*rx*cos(b),y+.74*ry*sin(b),z+h*(.37+.13*sin(3*b)))
                self.blade(start,b+.48,.41*rx,.20*h,.113*rx,pal[2],pal[3],pal[4])
                self.blade(start,b-.47,.32*rx,.36*h,.094*rx,pal[2],pal[3],pal[4])

    def oak(self):
        # Crooked orchard, double leader, windward oak.
        i=self.i
        self.trunk(2.21,(.16,-.2,.12)[i])
        designs=[
          [( .13,.11,2.34,.75),(-.58,.16,1.92,.58),(.54,.42,1.75,.48),(.55,-.43,1.68,.57),(-.3,-.54,1.58,.49),(-.11,.67,1.62,.42)],
          [(-.38,-.14,2.35,.71),(.40,.13,2.06,.68),(-.46,.55,1.8,.53),(-.68,-.48,1.65,.38),(.21,-.56,1.58,.55),(.80,-.13,1.53,.37)],
          [( .31,.21,2.10,.78),(-.45,.19,1.91,.62),(.83,.02,1.74,.45),(.36,-.54,1.65,.58),(-.43,-.54,1.53,.43)]]
        for j,(x,y,z,r) in enumerate(designs[i]):
            a=2.39*j+i
            if j:
                elbow=(x*.72,y*.72,z*.65)
                self.limb((-.043,0,.72+.056*(j%3)),elbow,.106,.075,BARK,4 if self.low else 6)
                self.limb(elbow,(x,y,z),.087,.045,BARK,4 if self.low else 5)
            pal=LEAF[(i+j%2)%3]
            self.crown((x,y,z),r,r*(.88+.12*cos(a)),r*(1.02-.11*i),a,pal)
            if not self.low:
                # Satellites break the regular crown. Fruit only on the orchard form.
                self.crown(polar(x,y,z+.05,a+.33,r*.65),r*.56,r*.55,r*.55,a+.3,pal,1)
                if i==0 and j:
                    for k in range(2):
                        b=a+1.2*k
                        pos=polar(x,y,z-.19,b,r*.84)
                        self.gem(pos,.072,.086,BERRY)
                        self.blade((pos[0],pos[1],pos[2]+.06),b-.5,.132,.055,.049,pal[2],pal[3],pal[4])

    def pine(self):
        i=self.i
        H,W,N=((3.05,.86,4),(3.34,.70,5),(2.72,.93,3))[i]
        self.trunk(H*.77,(.08,-.06,.17)[i])
        pal=NEEDLE[i]
        for k in range(N):
            u=k/N; radius=W*(1-.69*u)
            z=.57+(H-.92)*u
            x=.052*sin(3*u+i)+(.15 if i==2 else .048)*u
            y=.036*cos(3*u)
            branches=5 if self.low else (8-k//2)
            if not self.low and k<2:
                for j in range(3):
                    self.limb((x,y,z+.38),polar(x,y,z+.06,k+2.094*j,.68*radius),.057,.021,BARK,4)
            rows=[]
            for lev,(rr,dz,t) in enumerate([(.36,.07,0),(1.,0.,1),(.75,.29,2),(.41,.62,3),(.052,1.,4)]):
                if self.low and lev in (0,3): continue
                row=[]
                for j in range(2*branches):
                    a=tau*j/(2*branches)+1.71*k+i+.038*lev
                    r=radius*rr*(1-(.33 if lev==1 else .19)*(j%2))*(1+.144*sin(a*3+k))
                    tip=(.18*(j%2)+.062*sin(4*a+k)+.06*cos(2*a))*(1-dz)
                    zz=z+tip+dz*((H-z) if k==N-1 else .95+(.25 if i==2 else 0))
                    row.append(self.dot(polar(x+.056*dz,y,zz,a,r),pal[max(0,t-int(j%2==1 and lev>1))]))
                rows.append(row)
            self.skin(rows)
            if not self.low:
                for j in range(branches):
                    a=j*tau/branches+1.71*k+i+.06
                    root=polar(x,y,z+.32,a,radius*.49)
                    self.blade(root,a-.26,.54*radius,-.22,.115*radius,pal[1],pal[2],pal[3])
                    self.blade(root,a+.16,.5*radius,-.13,.14*radius,pal[1],pal[3],pal[4])

    def bush(self):
        i=self.i; pal=LEAF[(i+1)%3]
        clumps=[[(0,.03,.26,.34),(-.26,-.05,.17,.22),(.25,-.14,.17,.23)],
                [(-.17,.05,.25,.32),(.18,.07,.28,.28),(.1,-.17,.16,.21),(-.2,-.22,.13,.17)],
                [(.09,.02,.20,.30),(-.21,-.08,.15,.24),(.32,.07,.13,.16)]]
        for j,(x,y,z,r) in enumerate(clumps[i]):
            self.crown((x,y,z),r,r*.95,r*(1 if i!=2 else .82),2.39*j,pal,1)
        if self.low:return
        for j in range(12):
            a=j*2.4
            p=polar(0,0,.24+.104*sin(3*a),a,.21)
            self.blade(p,a,.24+.07*cos(4*a),.17+.06*sin(a),.065,pal[1],pal[3],pal[-1])
            if i==0 and j%3==0:
                self.gem(polar(0,0,p[2]+.065,a,.377),.046,.052,BERRY)

    def grass(self):
        i=self.i; r=Random(self.seed)
        n=(8,12,9,14,11)[i]; height=(.14,.21,.11,.23,.16)[i]
        pal=(LEAF[2],LEAF[1],STRAW,LEAF[0],NEEDLE[1])[i]
        for j in range(n):
            a=2.4*j+.62*i
            f=r.random(); d=.038+f*.08
            p=polar(0,0,-.013,a,d)
            if i==2:p=(p[0]+.049*(j%3-1),p[1]*.64,p[2])
            if not self.low or j%2==0:
                self.blade(p,a if i!=4 else a*.56,.075+f*.087,height*(1.29-.72*f),.019+.011*(j%2),pal[0],pal[2],pal[-1])

    def flower(self):
        i=self.i
        for j in range(3+i):
            a=j*2.4+i; d=.068+.057*(j%3); z=.245-.023*(j%3)+.038*cos(a)
            p=polar(0,0,-.01,a,d*.55); q=polar(0,0,z,a,d)
            self.limb(p,q,.012,.008,LEAF[1],3)
            self.blade(p,a+.71,.12,.13,.037,*LEAF[0][1:4])
            tint=('fff0c7','ffb244','dfb6ee')[i]
            center=('f2a235','aa582f','fff3d2')[i]
            if not self.low:
                for k in range(5+i):
                    self.blade(q,a+tau*k/(5+i),.068,.028+.015*i,.026,center,tint,tint)
                self.gem(q,.026,.027,[center,center,'ffd571'],4)
            else:
                self.gem(q,.06,.035,[tint,tint,center],5)

    def mushroom(self):
        i=self.i
        for j in range(2+i):
            a=j*2.38+i
            x,y,_=polar(0,0,0,a,.094+.035*(j%2))
            h=(.21,.14,.11)[j]
            self.limb((x,y,-.014),(x+.028,y,h),h*.19,h*.108,['c7a285','ffe1b0'],5)
            pal=(['e5bb98','9d3b33','dc5d40','fb8956'],['c89e7c','924932','c97740','efac58'])[i]
            n=5 if self.low else 8
            self.skin([[self.dot(polar(x+.028,y,h*s,tau*k/n,h*f),pal[u]) for k in range(n)]
                       for s,f,u in ((.87,.26,0),(.87,.61,1),(1.17,.5,2),(1.32,.22,3))])
            if not self.low and not i:
                for k in range(3): self.gem(polar(x+.028,y,h*1.276,k*2.094,h*.285),h*.094,h*.056,['f6d4a1']*3,4)

    def leaves(self):
        r=Random(self.seed)
        for j in range(6 if self.low else 11):
            a=2.4*j
            self.blade(polar(0,0,.006,a,r.uniform(.024,.29)),a+.6,r.uniform(.08,.135),.01,.034,'985c34',
                       ('bb8439','bb673a','9b9943')[j%3],'e0aa55')

    def reed(self):
        for j in range(9 if self.low else 17):
            a=j*2.4
            p=polar(0,0,-.044,a,.048+.065*(j%3)/2)
            self.blade(p,a,.155+.029*(j%3),.28+.145*sin(a)+.07*self.i,.022,'3c664a','83a74a','c1c269')
            if j<2+self.i:
                end=polar(0,0,.52+.12*cos(a),a,.12)
                self.limb(p,end,.012,.009,STRAW,4)
                self.limb(end,polar(0,0,end[2]+.136,a,.14),.026,.021,['7f442b','ae6734'],5)

    def rock(self):
        i=self.i
        forms=[[(-.085,.07,.34,.51),(.213,-.12,.22,.28),(-.23,-.23,.157,.16),(.26,.18,.13,.15)],
               [(-.16,.02,.256,.64),(.152,.064,.246,.46),(.07,-.186,.185,.21)],
               [(.02,.07,.418,.255),(-.215,-.18,.18,.16),(.219,-.217,.142,.088),(.33,.26,.093,.116)],
               [(.09,-.02,.317,.459),(-.216,-.062,.193,.24),(-.12,.185,.202,.214),(.32,.17,.106,.117)]]
        for k,(x,y,r,h) in enumerate(forms[i]):
            n=5 if self.low else (7 if k==0 else 6)
            a=.45+.13*i+.27*k
            rows=[]
            for band,(z,f) in enumerate([(-.12,.91),(.24,1.),(.81,.827),(.952,.65)]):
                if self.low and band==1:continue
                row=[]
                for j in range(n):
                    b=a+tau*j/n
                    radius=r*f*(1+.116*cos(3*b+i)-.069*sin(2*b+k))
                    dx=radius*cos(b);dy=.89*radius*sin(b)
                    xx=x+dx+.088*z*r; yy=y+dy
                    zz=h*z+.095*(dx-dy)
                    t=band+int(band>0 and j%3!=1)
                    row.append(self.dot((xx,yy,zz),SHALE[t]))
                rows.append(row)
            self.skin(rows)
            if k==0 and not self.low:
                # Fracture along inclined top plane.
                s=x+.088*.952*r
                def top(u,v,lift):
                    return (s+u*r,y+v*r,.952*h+.095*(u-v)*r+lift)
                u=self.dot(top(-.43,.12,.003),SHALE[1])
                v=self.dot(top(-.04,-.035,.003),SHALE[1])
                w=self.dot(top(-.06,.003,.003),SHALE[1])
                e=self.dot(top(.21,.21,.003),SHALE[2])
                self.f.extend([(u,v,w),(w,v,e)])
                if i!=1:
                    for j in range(4):
                        self.crown(top(.24*cos(1.34*j)-.15,.19*sin(1.34*j)+.19,.005),
                                   r*(.18+.12*(j%2)),r*.19,r*.086,1.3*j,MOSS+[MOSS[-1]],1)
        if not self.low:
            for j in range(4):
                a=2.4*j
                p=polar(0,0,.018,a,.382)
                self.gem(p,.055+.023*sin(3*a),.046,SHALE,5)


def geometry(kind,index,low=False):
    g=Brush(kind,index,low)
    return g.v,g.f,g.c


def make(kind,index,low=False):
    import bpy
    title='V4.%s.%02d.%s'%(kind,index+1,'LOD1' if low else 'LOD0')
    me=bpy.data.meshes.get(title)
    if me is None or not me.get('ef4_nature'):
        verts,faces,colors=geometry(kind,index,low)
        me=bpy.data.meshes.new(title)
        me.from_pydata(verts,[],faces)
        me.update()
        attr=me.color_attributes.new(name='Paint',type='FLOAT_COLOR',domain='POINT')
        attr.data.foreach_set('color',[x for c in colors for x in c])
        me.color_attributes.active_color_index=0
        me['ef4_nature']=True
        mat=bpy.data.materials.get('V4.GrovePaint')
        if mat is None:
            mat=bpy.data.materials.new('V4.GrovePaint')
            mat.diffuse_color=(1.,1.,1.,1.)
            mat.roughness=.93
            mat.use_nodes=True
            bs=next(s for s in mat.node_tree.nodes if s.type=='BSDF_PRINCIPLED')
            attr=mat.node_tree.nodes.new('ShaderNodeVertexColor')
            attr.layer_name='Paint'
            attr.location=(-330,280)
            mat.node_tree.links.new(attr.outputs['Color'],bs.inputs['Base Color'])
            bs.inputs['Roughness'].default_value=.93
        me.materials.append(mat)
    obj=bpy.data.objects.new(title,me)
    obj['asset_id']='emberfall.v4.%s.%02d'%(kind,index+1)
    obj['lod']=int(low)
    bpy.context.scene.collection.objects.link(obj)
    return obj
