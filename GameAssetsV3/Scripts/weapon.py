"""Faceted sword recipe. All coordinates are in metres from the centre of the grip."""
import bpy,math
from mathutils import Vector
def blade(spec):
 colors=spec['palette']
 mats=[]
 for i,h in enumerate(colors):
  m=bpy.data.materials.new('Edge'+str(i));m.use_nodes=True
  rgba=tuple((int(h.lstrip('#')[j:j+2],16)/255)**2.2 for j in (0,2,4))+(1,)
  node=m.node_tree.nodes.get('Principled BSDF');node.inputs['Base Color'].default_value=rgba;node.inputs['Metallic'].default_value=.64;node.inputs['Roughness'].default_value=.3
  m.diffuse_color=rgba;mats.append(m)
 def facet(name,pts,depth,front,back,index):
  n=len(pts);verts=[(x,front,z) for x,z in pts]+[(x,back,z) for x,z in pts]
  faces=[tuple(range(n)),tuple(reversed(range(n,2*n)))]+[(i,i+n,(i+1)%n+n,(i+1)%n) for i in range(n)]
  me=bpy.data.meshes.new(name);me.from_pydata(verts,[],faces);me.update()
  ob=bpy.data.objects.new(name,me);bpy.context.collection.objects.link(ob)
  ob.data.materials.append(mats[index]);ob['item_id']=spec['id']
  b=ob.modifiers.new('Polish','BEVEL');b.width=depth;b.segments=1
 def tube(name,z,rad,h,index):
  bpy.ops.mesh.primitive_cylinder_add(vertices=10,radius=rad,depth=h,location=(0,0,z))
  ob=bpy.context.object;ob.name=name;ob.data.materials.append(mats[index]);ob['item_id']=spec['id']
 length=spec.get('blade_length',.85)
 tube('Handle',0,.022,.21,0)
 tube('End cap',-.11,.027,.024,1)
 tube('Ferrule',.093,.028,.024,3)
 tube('Guard',.115,.082,.02,1)
 for i in range(6):
  tube('Cord',-.075+.026*i,.024,.008,4)
 facet('Straight blade',[(-.032,.12),(.032,.12),(.026,.12+length*.84),(0,.12+length),(-.026,.12+length*.84)],.002,-.008,.008,2)
 facet('Spine',[(-.006,.13),(.006,.13),(0,.12+length*.8)],.001,-.011,.011,3)
 bpy.ops.object.select_all(action='SELECT');bpy.context.view_layer.objects.active=next(iter(bpy.context.scene.objects))
 bpy.ops.object.convert(target='MESH');bpy.ops.object.join()
 ob=bpy.context.object;ob.name=spec['id'];bpy.context.scene.cursor.location=(0,0,0);bpy.ops.object.origin_set(type='ORIGIN_CURSOR')
 bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='SELECT');bpy.ops.mesh.normals_make_consistent(inside=False);bpy.ops.uv.smart_project(island_margin=.01);bpy.ops.object.mode_set(mode='OBJECT')
 return ob
def build(d,spec):
 bpy.ops.wm.read_factory_settings(use_empty=True);sc=bpy.context.scene
 if spec.get("quality")=="detail":
  from detail_catalog import validate_pair, weapon_module
  validate_pair(spec)
  ob=weapon_module(spec['weapon']).blade(spec,spec['weapon'])
 else:ob=blade(spec)
 sc.render.engine='CYCLES';sc.cycles.samples=5;sc.render.film_transparent=True;sc.render.image_settings.color_mode='RGBA'
 sc.world=bpy.data.worlds.new('Skylight');sc.world.color=(.65,.68,.85)
 for loc,power in [((-3,-4,4),530),((3,-2,2),300),((1,1,3),370)]:
  bpy.ops.object.light_add(type='AREA',location=loc);o=bpy.context.object;o.data.energy=power;o.data.size=3;o.rotation_euler=(-o.location).to_track_quat('-Z','Y').to_euler()
 bpy.ops.object.camera_add();cam=sc.camera=bpy.context.object;cam.data.type='ORTHO'
 centre=Vector((0,0,(spec.get('blade_length',.85)-.038)/2));cam.data.ortho_scale=ob.dimensions.z*1.14
 if spec.get('quality')=='detail':centre=sum((Vector(v) for v in ob.bound_box),Vector())/8
 for name,sz,vec in [('icon',256,(.25,-3,.15)),('quarter',512,(1.65,-3,.9))]:
  cam.location=centre+Vector(vec);cam.rotation_euler=(-Vector(vec)).to_track_quat('-Z','Y').to_euler()
  if sz==256:cam.rotation_euler.rotate_axis('Z',.72)
  sc.render.resolution_percentage=100;sc.render.resolution_x=sc.render.resolution_y=sz
  sc.render.filepath=str(d/'Renders'/(name+'.png'));bpy.ops.render.render(write_still=True)
 sc.render.filepath='//../Renders/'
 name=spec['id'];path=d/'Blender'/(name+'.blend')
 bpy.ops.wm.save_as_mainfile(filepath=str(path))
 bpy.ops.wm.open_mainfile(filepath=str(path));obj=bpy.context.scene.objects[name];dims=list(obj.dimensions)
 stem=d/'Models'/name
 bpy.ops.export_scene.gltf(filepath=str(stem)+'.glb',export_animations=False,export_extras=True)
 bpy.ops.export_scene.fbx(filepath=str(stem)+'.fbx',object_types={'MESH'},bake_anim=False)
 results={}
 for ext,op in [('glb',bpy.ops.import_scene.gltf),('fbx',bpy.ops.wm.fbx_import)]:
  bpy.ops.wm.read_factory_settings(use_empty=True);op(filepath=str(stem)+'.'+ext)
  [m]=[o for o in bpy.context.scene.objects if o.type=='MESH']
  assert len(m.data.materials)>=5 and m.location.length<.001 and max(abs(a-b) for a,b in zip(sorted(m.dimensions),sorted(dims)))<.002
  results[ext]=dict(dimensions=list(m.dimensions),materials=len(m.data.materials),triangles=len(m.data.loop_triangles))
 return dict(dimensions_m=dims,pivot=[0,0,0],socket='main_hand',axis='+Z',checks=results)
