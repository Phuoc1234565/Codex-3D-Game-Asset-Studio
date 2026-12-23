from pathlib import Path
import sys,os,json,math,time,random,hashlib,shutil
import bpy,numpy as np
from mathutils import Vector
S=Path(__file__).resolve().parent
V=Path(os.environ.get('EMBER_OUT',S.parent))
I=Path(os.environ.get('EMBER_REPO',str(V/'Work/integration/r1/repo')))
B=Path(os.environ.get('EMBER_BASE',str(I/'Packs/Emberfall-V2-Assets/GameAssetsV2')))
W=V/'Work'
sys.path[:0]=[str(S),str(I/'GameAssetsV3/Scripts/render')]
import fast_render as fr
def j(p):return json.loads(p.read_text('utf-8-sig'))
def dump(p,a):
 p.parent.mkdir(parents=True,exist_ok=True);p.with_suffix('.part').write_text(json.dumps(a,indent=1,ensure_ascii=False),'utf8');p.with_suffix('.part').replace(p)
def read(p):
 fr.clear_cache()
 bpy.ops.wm.open_mainfile(filepath=str(p),load_ui=False,use_scripts=False)
 assert not bpy.data.libraries
 assert all(i.packed_file or not i.filepath or i.source!='FILE' for i in bpy.data.images)
 bpy.context.preferences.filepaths.save_version=0
 s=bpy.context.scene;s['fast_aa']=2;s['fast_shadow']=1536
 if 'fast_distance' in s:del s['fast_distance']
 return s
def save(p):
 p.parent.mkdir(parents=True,exist_ok=True)
 for a in bpy.context.screen.areas:
  if a.type=='VIEW_3D':
   a.spaces.active.shading.color_type='VERTEX'
   a.spaces.active.overlay.show_overlays=False
 bpy.ops.wm.save_as_mainfile(filepath=str(p),compress=True,relative_remap=False)
def camera(s,at,dir,width):
 d=bpy.data.cameras.new('Review');o=bpy.data.objects.new('Review',d)
 s.collection.objects.link(o);s.camera=o
 d.type='ORTHO';d.ortho_scale=width;d.clip_end=200
 o.location=Vector(at)+Vector(dir);o.rotation_euler=(-Vector(dir)).to_track_quat('-Z','Y').to_euler()
 return o
def snap(s,p,w=960,h=540,f=None):
 if f is not None:s.frame_set(f)
 bpy.context.view_layer.update()
 return fr.render_frame(s,p,w,h)
def mat(name,paint=False,col=(1,1,1)):
 m=bpy.data.materials.get(name)
 if m:return m
 m=bpy.data.materials.new(name);m.diffuse_color=(*col,1);m.use_nodes=True;m.roughness=.97
 bs=m.node_tree.nodes.get('Principled BSDF');bs.inputs['Base Color'].default_value=(*col,1);bs.inputs['Roughness'].default_value=.97
 if paint:
  a=m.node_tree.nodes.new('ShaderNodeVertexColor');a.layer_name='Paint';a.location=(-400,200);m.node_tree.links.new(a.outputs['Color'],bs.inputs['Base Color'])
 return m
def mesh(c,name,vs,fs,cols):
 me=bpy.data.meshes.new(name);me.from_pydata(vs,[],fs);me.update()
 a=me.color_attributes.new(name='Paint',type='FLOAT_COLOR',domain='POINT')
 a.data.foreach_set('color',np.column_stack((np.array(cols).reshape(-1,3),np.ones(len(vs)))).astype('f').ravel())
 me.color_attributes.active_color_index=0;me.materials.append(mat('V4 • Landscape',True))
 o=bpy.data.objects.new(name,me);c.objects.link(o);return o
def group(n):
 c=bpy.data.collections.new(n);bpy.context.scene.collection.children.link(c);return c
def rgb(x):return np.array([b/255 for b in bytes.fromhex(x)])**2.2
def rand(seed,*a):return random.Random(str((seed,*a)))
ARGS=sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else []
