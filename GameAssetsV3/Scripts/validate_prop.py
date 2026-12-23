"""Reopen each static asset in a fresh empty scene. Blender 5.3."""
import bpy,json,sys
from pathlib import Path
q=json.loads(Path(sys.argv[-1]).read_text('utf8'))
root=Path(q['source']).parents[1]
name=q['id']
result={}
for ext in ['blend','glb','fbx']:
 bpy.ops.wm.read_factory_settings(use_empty=True)
 src=root/('Blender' if ext=='blend' else 'Models')/(name+'.'+ext)
 if ext=='blend':bpy.ops.wm.open_mainfile(filepath=str(src),use_scripts=False)
 elif ext=='glb':bpy.ops.import_scene.gltf(filepath=str(src))
 else:bpy.ops.wm.fbx_import(filepath=str(src))
 meshes=[o for o in bpy.context.scene.objects if o.type=='MESH' and len(o.data.polygons)]
 dg=bpy.context.evaluated_depsgraph_get()
 meshes=[o.evaluated_get(dg) for o in meshes]
 result[ext]=dict(meshes=len(meshes),materials=len({m for o in meshes for m in o.data.materials if m}),triangles=sum(sum(len(f.vertices)-2 for f in o.data.polygons) for o in meshes))
 if not meshes or not result[ext]['materials'] or result[ext]['materials']!=result['blend']['materials'] or result[ext]['triangles']!=result['blend']['triangles']:raise ValueError(result)
(Path(q['output'])/'QA/static.json').write_text(json.dumps(result,indent=2),'utf8')
