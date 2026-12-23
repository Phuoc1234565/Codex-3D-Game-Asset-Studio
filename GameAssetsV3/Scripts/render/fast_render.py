"""Offline CPU preview rasterizer for evaluated Blender geometry. Requires clang/gcc.
Blender -b FILE.blend -t 1 -P Scripts/fast_render.py -- OUTDIR START END WIDTH HEIGHT [STEP]
Output is an inclusive sequence of RGB PNG frames, in scene camera coordinates.
"""
import bpy, numpy as np
import os, sys, ctypes as ct, shutil, struct, subprocess, tempfile, zlib, time
from pathlib import Path
from mathutils import Vector
from functools import lru_cache

# Compact C source stays with the asset pack. Build once per Blender session.
source=r"""
#include <stdlib.h>
#include <math.h>
#include <stdint.h>
#include <string.h>
#ifdef _WIN32
#define API __declspec(dllexport)
#else
#define API
#endif
typedef struct { float x,y,z; } V;
typedef struct { float x,y,z,aux; } RGBA;
typedef struct { V rgb; float metal, gloss, emission; } M;
typedef struct { V pos, light, projected; } P;
typedef struct { int i,j,k,m; } T;
static inline V v(float x,float y,float z){return (V){x,y,z};}
static inline V minus(V a,V b){return v(a.x-b.x,a.y-b.y,a.z-b.z);}
static inline V plus(V a,V b){return v(a.x+b.x,a.y+b.y,a.z+b.z);}
static inline V times(V a,float k){return v(a.x*k,a.y*k,a.z*k);}
static inline V mul(V a,V b){return v(a.x*b.x,a.y*b.y,a.z*b.z);}
static inline float dot(V a,V b){return a.x*b.x+a.y*b.y+a.z*b.z;}
static inline V cross(V a,V b){return v(a.y*b.z-a.z*b.y,a.z*b.x-a.x*b.z,a.x*b.y-a.y*b.x);}
static inline V unit(V a){return times(a,1.f/sqrtf(dot(a,a)+1.e-25f));}
static inline float sq(float x){return x*x;}
static inline float sat(float a){return fminf(1.f,fmaxf(0.f,a));}
static inline float peak(float a,float b,float c){return fmaxf(a,fmaxf(b,c));}
static inline float low(float a,float b,float c){return fminf(a,fminf(b,c));}
static inline V transform(float* t,V p){
    return v(p.x*t[0]+p.y*t[1]+p.z*t[2]+t[3],p.x*t[4]+p.y*t[5]+p.z*t[6]+t[7],p.x*t[8]+p.y*t[9]+p.z*t[10]+t[11]);
}
static int W,H,A,S,transparent;
static V view,light,halfv,bounce,rim,lx,ly,amb;
static float near0,far0,lscale,scale,shiftx,shifty,focal,ext,cx,cy,cz;
static float* Z,*D; static RGBA* C; static P* p; static int size=0;
static V base_top,base_end;
static V cr,cu,org;
static inline V project(V a){
    V d=minus(a,org);
    float z=dot(d,view);
    float pix=focal>0? focal/fmaxf(.0001f,-z):scale;
    return v(cx+dot(d,cr)*pix,cy-dot(d,cu)*pix,z);
}
static inline V shadowpos(V a){
    return v(shiftx+dot(a,lx)*lscale,shifty+dot(a,ly)*lscale,dot(a,light));
}
API void init(int w,int h,int aa,int ss,float* cam){
    if(W!=w*aa||H!=h*aa){ free(C); free(Z);
        W=w*aa;H=h*aa; C=malloc(sizeof(RGBA)*W*H); Z=malloc(sizeof(float)*W*H);}
    if(S!=ss){ free(D); S=ss; D=malloc(sizeof(float)*S*S); }
    A=aa; cr=unit(v(cam[0],cam[4],cam[8])); cu=unit(v(cam[1],cam[5],cam[9]));
    view=unit(v(cam[2],cam[6],cam[10])); org=v(cam[3],cam[7],cam[11]);
    scale=cam[16]*aa; focal=cam[17]*aa;
    cx=cam[18]*aa-.5f; cy=cam[19]*aa-.5f;
    near0=-cam[20]; far0=-cam[21]; ext=cam[22]; transparent=(int)cam[23];
    base_top=v(cam[24],cam[25],cam[26]);base_end=v(cam[27],cam[28],cam[29]);
    // Studio key from upper right, cool fill and broad apricot rim.
    light=unit(v(.61f,-.74f,1.31f));
    bounce=unit(v(-.84f,-.74f,.31f)); rim=unit(v(-.52f,.81f,.46f));
    halfv=unit(plus(light,view)); lx=unit(cross(v(0,0,1),light)); ly=cross(light,lx);
    lscale=(float)ss/(ext*1.52f);
    V center=v(cam[30],cam[31],cam[32]);
    shiftx=roundf(ss*.5f-dot(lx,center)*lscale);
    shifty=roundf(ss*.5f-dot(ly,center)*lscale);
    for(int i=0;i<S*S;i++)D[i]=-1.e25f;
    for(int i=0;i<W*H;i++)Z[i]=-1.e25f;
}
static inline V shade(M m,V n){
    float nl=sat(dot(n,light)),fill=sat(dot(n,bounce)),nv=sat(dot(n,view));
    float pr=sq(1.f-nv),fresnel=pr*pr;
    float nh=sat(dot(n,halfv)),nr=sat(dot(n,rim));
    float gloss=sq(sq(sq(nh))); gloss=gloss*gloss;
    float spec=(gloss+sq(gloss)*m.gloss*3.f)*(.018f+m.metal*.33f)*m.gloss;
    float up=sat(n.z*.48f+.5f);
    float wrap=nl*.88f+sat(nl*7.f-1.f)*.18f;
    float edge=(nr*.65f+fresnel*.54f)*(.82f+m.metal*.6f);
    V diffuse=v(.44f+up*.155f+wrap*.94f+fill*.37f+edge*1.1f,
                .40f+up*.16f+wrap*.81f+fill*.42f+edge*.64f,
                .54f+up*.16f+wrap*.65f+fill*.55f+edge*.81f);
    return plus(mul(m.rgb,plus(diffuse,v(m.emission,m.emission,m.emission))),
                plus(times(v(1,.86f,.75f),spec),times(v(.70f,.54f,.87f),fresnel*(.01f+.080f*m.metal))));
}
static inline void raster(V a,V b,V c,V sa,V sb,V sc,V ca,V cb,V cc,int sh,int paint,float bias){
    int w=sh?S:W,h=sh?S:H;
    int x0=(int)ceilf(fmaxf(0,low(a.x,b.x,c.x))),x1=(int)fminf(w-1,peak(a.x,b.x,c.x));
    int y0=(int)ceilf(fmaxf(0,low(a.y,b.y,c.y))),y1=(int)fminf(h-1,peak(a.y,b.y,c.y));
    if(x0>x1 || y0>y1)return;
    V u=minus(b,a),z=minus(c,a);
    float area=u.x*z.y-u.y*z.x;
    if(fabsf(area)<1.e-8f)return;
    float inv=1.f/area;
    float ix=z.y*inv,iy=-z.x*inv,jx=-u.y*inv,jy=u.x*inv;
    float* depth=sh?D:Z;
    V su=minus(sb,sa),sz=minus(sc,sa),cu=minus(cb,ca),cv=minus(cc,ca);
    for(int y=y0;y<=y1;y++){
        float i0=(y-a.y)*iy,j0=(y-a.y)*jy;
        int off=y*w;
        for(int x=x0;x<=x1;x++){
            float i=i0+(x-a.x)*ix,j=j0+(x-a.x)*jx;
            if(i<-.00002f||j<-.00002f||i+j>1.00002f)continue;
            float dp=a.z+u.z*i+z.z*j;int index=off+x;
            if(dp<=depth[index])continue;
            if(!sh&&(dp<far0||dp>near0))continue;
            depth[index]=dp;
            if(sh)continue;
            V color=paint? plus(ca,plus(times(cu,i),times(cv,j))):ca;
            float occ=0.f;
            if(S){
                V t=plus(sa,plus(times(su,i),times(sz,j)));
                int l=(int)floorf(t.x),r=(int)floorf(t.y);
                if((unsigned)l<S-1&&(unsigned)r<S-1){
                    int k=r*S+l;float fx=t.x-l,fy=t.y-r;
                    float st=t.z+bias;
                    float q0=(D[k]>st)*(1.f-fx)+(D[k+1]>st)*fx;
                    float q1=(D[k+S]>st)*(1.f-fx)+(D[k+S+1]>st)*fx;
                    occ=q0*(1.f-fy)+q1*fy;
                }
            }
            C[index]=(RGBA){color.x*(1-.37f*occ),color.y*(1-.36f*occ),color.z*(1-.23f*occ),1};
        }
    }
}
API void draw(int sh,int nv,int nt,float* t,V* verts,T* tris,M* mats,RGBA* paint,V* normals){
    if(nv>size){free(p);size=nv+128;p=malloc(size*sizeof(P));}
    if(sh&&!S)return;
    float bx=1.e20f,by=bx,ex=-bx,ey=-bx;
    for(int i=0;i<nv;i++){
        V a=transform(t,verts[i]); p[i].pos=a; p[i].light=shadowpos(a);
        V pt=sh?p[i].light:project(a);p[i].projected=pt;
        bx=fminf(pt.x,bx);by=fminf(pt.y,by);ex=fmaxf(ex,pt.x);ey=fmaxf(ey,pt.y);
    }
    if(ex<0||ey<0||bx>=(sh?S:W)||by>=(sh?S:H))return;
    for(int i=0;i<nt;i++){
        T tri=tris[i]; P a=p[tri.i],b=p[tri.j],c=p[tri.k];
        V ca={0},cb={0},cc={0};float bias=0;
        if(!sh){
            if(peak(a.projected.x,b.projected.x,c.projected.x)<0 || low(a.projected.x,b.projected.x,c.projected.x)>=W ||
               peak(a.projected.y,b.projected.y,c.projected.y)<0 || low(a.projected.y,b.projected.y,c.projected.y)>=H) continue;
            V normal=unit(cross(minus(b.pos,a.pos),minus(c.pos,a.pos)));
            if(dot(normal,view)<0)normal=times(normal,-1);
            float d=fabsf(dot(light,normal));
            bias=(1.25f+fminf(6.f,.82f/(d+.02f)))/lscale;
            M m=mats[tri.m];
            if(normals){
                int vi[3]={tri.i,tri.j,tri.k}; V *colors[3]={&ca,&cb,&cc};
                for(int j=0;j<3;j++){
                    V n=normals[vi[j]];
                    V w=unit(v(dot(v(t[0],t[1],t[2]),n),dot(v(t[4],t[5],t[6]),n),dot(v(t[8],t[9],t[10]),n)));
                    *colors[j]=shade(m,w);
                }
            }else ca=cb=cc=shade(m,normal);
            if(paint){
                RGBA a0=paint[tri.i],b0=paint[tri.j],c0=paint[tri.k];
                ca=mul(ca,v(a0.x,a0.y,a0.z));cb=mul(cb,v(b0.x,b0.y,b0.z));cc=mul(cc,v(c0.x,c0.y,c0.z));
            }
        }
        raster(a.projected,b.projected,c.projected,a.light,b.light,c.light,ca,cb,cc,sh,paint||normals,bias);
    }
}
static inline unsigned char display(float a){
    if(a>.85f){float k=a-.85f; a=.85f+.15f*k/(k+.15f);}
    return (unsigned char)(255*sqrtf(fmaxf(0,a))+.5f);
}
API void finish(unsigned char* out){
    int w=W/A,h=H/A;
    float px=ext/w;
    for(int y=0;y<h;y++){
        float yv=(float)y/h;
        V bg=plus(times(base_top,1-yv),times(base_end,yv));
        for(int x=0;x<w;x++){
            int pos=(y*A)*W+x*A;
            V rgb={0};float alpha=0;
            for(int j=0;j<A;j++){
                for(int i=0;i<A;i++){
                    int k=pos+j*W+i;
                    float d=Z[k];
                    if(d<-1.e20f){if(!transparent){rgb=plus(rgb,bg);alpha++;} continue;}
                    RGBA s=C[k];
                    float edge=1.f;
                    if(x>0&&x<w-1&&y>0&&y<h-1){
                        float diff=d-fminf(fminf(Z[k+A],Z[k-A]),fminf(Z[k+A*W],Z[k-A*W]));
                        edge=1.f-.43f*sat(diff/px*.165f-.65f);
                    }
                    rgb=plus(rgb,times(v(s.x,s.y,s.z),edge));alpha++;
                }
            }
            rgb=times(rgb,1.f/fmaxf(1,alpha));
            *out++=display(rgb.x);*out++=display(rgb.y);*out++=display(rgb.z);
            if(transparent)*out++=(unsigned char)(255*alpha/(A*A)+.5f);
        }
    }
}
"""

@lru_cache(None)
def _lib():
    clang=os.environ.get('FAST_CC') or shutil.which('clang') or shutil.which('gcc')
    if not clang: raise RuntimeError('Set FAST_CC to your C compiler (clang or gcc).')
    cache=Path(tempfile.gettempdir())
    cache.mkdir(exist_ok=True)
    import uuid
    target=cache/('fast_'+uuid.uuid4().hex+('.dll' if os.name=='nt' else '.so'))
    opts=['-static'] if os.name=='nt' else ['-fPIC','-lm']
    cmd=[clang,'-x','c','-std=c11','-O3','-ffast-math','-march=native','-shared','-',*opts,'-o',str(target)]
    subprocess.run(cmd,input=source.encode(),check=True)
    lib=ct.CDLL(str(target))
    import atexit, _ctypes
    def cleanup():
        try:
            if os.name=='nt':_ctypes.FreeLibrary(lib._handle)
            target.unlink(missing_ok=True)
        except OSError:pass
    atexit.register(cleanup)
    i,p=ct.c_int,ct.c_void_p
    lib.init.argtypes=[i,i,i,i,p]
    lib.draw.argtypes=[i,i,i,p,p,p,p,p,p]
    lib.finish.argtypes=[p]
    lib.init.restype=lib.draw.restype=lib.finish.restype=None
    return lib

def _png(path,img):
    def block(tag,data):
        return struct.pack('>I',len(data))+tag+data+struct.pack('>I',zlib.crc32(tag+data))
    h,w,ch=img.shape
    rows=np.empty((h,1+w*ch),np.uint8)
    rows[:,0]=0
    rows[:,1:]=img.reshape(h,w*ch)
    with open(path,'wb') as f:
        f.write(b'\x89PNG\r\n\x1a\n')
        f.write(block(b'IHDR',struct.pack('>IIBBBBB',w,h,8,6 if ch==4 else 2,0,0,0)))
        f.write(block(b'IDAT',zlib.compress(rows.tobytes(),1)))
        f.write(block(b'IEND',b''))

def _mat(mat):
    if mat is None:return (.8,.8,.8,0,.3,0)
    diffuse=mat.diffuse_color[:3]
    metal=mat.metallic
    gloss=1-mat.roughness
    light=mat.get('flat_fill',0)*.54
    if mat.node_tree:
        bs=next((node for node in mat.node_tree.nodes if node.type=='BSDF_PRINCIPLED'),None)
        if bs:
            inp=bs.inputs
            if not inp['Base Color'].is_linked:diffuse=inp['Base Color'].default_value[:3]
            metal=inp['Metallic'].default_value;gloss=1-inp['Roughness'].default_value
            if not light:light=min(2,inp['Emission Strength'].default_value*max(inp['Emission Color'].default_value[:3]))
    return (*diffuse,metal,gloss,light)

class _Mesh:
    def __init__(self,ob,palette):
        mesh=ob.data
        self.name=ob.name
        self.n=len(mesh.vertices); self.m=len(mesh.loop_triangles)
        self.coord=np.empty(self.n*3,np.float32)
        idx=np.empty(3*self.m,np.int32)
        mat=np.empty(self.m,np.int32)
        mesh.loop_triangles.foreach_get('vertices',idx)
        mesh.loop_triangles.foreach_get('material_index',mat)
        self.tri=np.column_stack((idx.reshape(-1,3),mat))
        mats=[]
        for slot in ob.material_slots:
            material=slot.material
            if material not in palette:palette[material]=_mat(material)
            mats.append(palette[material])
        self.mats=np.array(mats or [_mat(None)],np.float32)
        if mat.size and (mat.max()>=len(self.mats) or mat.min()<0):
            self.tri[:,3]=np.clip(mat,0,len(self.mats)-1)
        attr=mesh.color_attributes.get('Paint')
        self.paint=None
        self.norm=None
        if attr and attr.domain=='POINT':
            self.paint=np.empty(4*self.n,np.float32)
            attr.data.foreach_get('color',self.paint)
        if mesh.polygons[0].use_smooth:
            self.norm=np.empty(3*self.n,np.float32)
        self.position(mesh)
        self.native=(self.n,self.m,self.coord.ctypes.data,self.tri.ctypes.data,self.mats.ctypes.data,
                     self.paint.ctypes.data if self.paint is not None else None,
                     self.norm.ctypes.data if self.norm is not None else None)
        self.dynamic=any(m.type not in {'BEVEL','WEIGHTED_NORMAL','MIRROR','SUBSURF'} for m in ob.modifiers) or ob.original.data.shape_keys is not None
    def position(self,mesh):
        mesh.vertices.foreach_get('co',self.coord)
        if self.norm is not None:mesh.vertices.foreach_get('normal',self.norm)

_cache={}
_palette={}
def clear_cache():
    _cache.clear()
    _palette.clear()

def render_frame(scene,path,w,h):
    """Draw scene.camera into path. Call clear_cache() after switching files or changing topology/materials."""
    lib=_lib()
    dg=bpy.context.evaluated_depsgraph_get()
    cam=scene.camera.evaluated_get(dg)
    lens=cam.data
    mw=cam.matrix_world.normalized()
    vertical=lens.sensor_fit=='VERTICAL' or (lens.sensor_fit=='AUTO' and h>w)
    size=h if vertical else w
    perspective=lens.type=='PERSP'
    focal=lens.lens*size/(lens.sensor_height if lens.sensor_fit=='VERTICAL' else lens.sensor_width) if perspective else 0
    factor=scene.unit_settings.scale_length or 1
    center_z=float(scene.get('fast_target_z',.63/factor))
    ray=mw.to_3x3()@Vector((0,0,-1))
    dist=float(scene.get('fast_distance',max(.01,(center_z-mw.translation.z)/ray.z) if ray.z<-.03 else 4/factor))
    target=mw.translation+ray*dist
    pix=focal/dist if perspective else size/lens.ortho_scale
    aa=int(scene.get('fast_aa',2))
    shadow=int(scene.get('fast_shadow',min(2048,max(w,h)*2)))
    transparent=int(bool(scene.get('fast_alpha',False)))
    if not (1<=aa<=5 and 0<=shadow<=8192 and min(w,h)>0 and w*h*aa*aa<=40000000):
        raise ValueError('Invalid preview dimensions or supersampling parameters')
    head=scene.get('fast_top',(.89,.87,.91))
    tail=scene.get('fast_bottom',(.99,.954,.91))
    if len(head)!=3 or len(tail)!=3:raise ValueError('Background needs three RGB components')
    pack=np.array([*(el for row in mw for el in row),pix,focal,w*.5-size*lens.shift_x,h*.5+size*lens.shift_y,
                   lens.clip_start,lens.clip_end,max(w,h)/pix,transparent,*head,*tail,*target],np.float32)
    lib.init(w,h,aa,shadow,pack.ctypes.data)
    draws=[];seen=set()
    for instance in dg.object_instances:
        ob=instance.object
        if ob.type!='MESH' or ob.hide_render or not instance.show_self or not len(ob.data.polygons):continue
        if instance.is_instance and instance.parent and instance.parent.hide_render:continue
        key=ob.original.as_pointer()
        g=_cache.get(key)
        if g is None or g.name!=ob.name or g.n!=len(ob.data.vertices):
            g=_cache[key]=_Mesh(ob,_palette)
        elif g.dynamic and key not in seen:
            if g.m!=len(ob.data.loop_triangles):g=_cache[key]=_Mesh(ob,_palette)
            else:g.position(ob.data)
        seen.add(key)
        tf=np.asarray(instance.matrix_world,dtype=np.float32,order='C')
        n,t,*ptr=g.native
        draws.append((n,t,tf.ctypes.data,*ptr,(tf,g)))
    for sh in ([1,0] if shadow else [0]):
        for rec in draws:lib.draw(sh,*rec[:-1])
    out=np.empty((h,w,4 if transparent else 3),np.uint8)
    lib.finish(out.ctypes.data)
    if path:
        Path(path).parent.mkdir(parents=True,exist_ok=True)
        _png(path,out)
    return out
