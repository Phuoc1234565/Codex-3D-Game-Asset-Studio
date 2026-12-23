"""Blender CLI. Use -- probe DIRECTORY RGB_SHA256 OUTPUT_JSON after relocation."""
import hashlib
import json
import math
from pathlib import Path
import sys

import bpy
import numpy as np
from mathutils import Vector


def require(ok, detail):
    if not ok:
        raise ValueError(detail)


def finish(name, color, metallic, roughness):
    mat = bpy.data.materials.new(name)
    if not mat.use_nodes:
        mat.use_nodes = True
    node = mat.node_tree.nodes.get('Principled BSDF')
    node.inputs['Base Color'].default_value = (*color, 1)
    node.inputs['Metallic'].default_value = metallic
    node.inputs['Roughness'].default_value = roughness
    return mat


def bevel(obj, radius):
    mod = obj.modifiers.new('Rolled edge', 'BEVEL')
    mod.width = radius
    mod.segments = 4
    bpy.ops.object.modifier_apply(modifier=mod.name)


def make(folder, art):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene = bpy.context.scene
    brass = finish('Honey gold', (.86, .44, .115), .78, .25)
    navy = finish('Midnight lacquer', (.012, .038, .082), .38, .28)
    trim = finish('Champagne', (.98, .72, .34), .66, .23)
    ink = finish('Printed enamel', (1, 1, 1), 0, .55)
    image = bpy.data.images.load(str(art))
    image.pack()
    image.filepath_raw = '//Artwork.png'
    tex = ink.node_tree.nodes.new('ShaderNodeTexImage')
    tex.image = image
    tex.location = (-420, 300)
    ink.node_tree.links.new(tex.outputs['Color'],
                            ink.node_tree.nodes['Principled BSDF'].inputs['Base Color'])

    for name, r, z, depth, mat in [('Coin', 1, 0, .17, brass), ('Enamel', .943, .084, .066, navy)]:
        bpy.ops.mesh.primitive_cylinder_add(vertices=128, radius=r, depth=depth, location=(0,0,z))
        obj = bpy.context.object
        obj.name = name
        obj.data.materials.append(mat)
        bevel(obj, .025)
    for r, tube, mat in [(.953, .034, brass), (.873, .009, trim), (.846, .005, brass)]:
        bpy.ops.mesh.primitive_torus_add(major_segments=128, minor_segments=12,
                                       major_radius=r, minor_radius=tube, location=(0,0,.117))
        obj = bpy.context.object
        obj.data.materials.append(mat)
        bpy.ops.object.shade_smooth()
    for i in range(12):
        a = i * math.pi / 6
        bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=2, radius=.019 if i%3 == 0 else .011,
                                             location=(.902*math.cos(a), .902*math.sin(a), .119))
        bpy.context.object.data.materials.append(trim)
    w,h = image.size
    k = 1.56 / math.hypot(w,h)
    x,y = w*k/2,h*k/2
    bpy.ops.mesh.primitive_cube_add(size=1, location=(0,0,.136))
    obj = bpy.context.object
    obj.name = 'Inset frame'
    obj.dimensions = (2*x+.06, 2*y+.06, .048)
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    obj.data.materials.append(brass)
    bevel(obj, .018)
    mesh = bpy.data.meshes.new('Artwork')
    mesh.from_pydata([(-x,-y,0),(x,-y,0),(x,y,0),(-x,y,0)], [], [(0,1,2,3)])
    mesh.update()
    layer = mesh.uv_layers.new(name='UVMap')
    for loop, coords in zip(layer.data, [(0,0),(1,0),(1,1),(0,1)]):
        loop.uv = coords
    obj = bpy.data.objects.new('Artwork', mesh)
    scene.collection.objects.link(obj)
    obj.location.z = .161
    mesh.materials.append(ink)
    require('FINISHED' in bpy.ops.export_scene.gltf(
        filepath=str(folder/'model.glb'), export_format='GLB', export_image_format='AUTO'),
        'glTF export failed')

    scene.world = bpy.data.worlds.new('Blue studio')
    scene.world.color = (.019,.035,.065)
    def point(obj, xyz):
        obj.location = xyz
        obj.rotation_euler = (-Vector(xyz)).to_track_quat('-Z','Y').to_euler()
    bpy.ops.object.camera_add()
    scene.camera = cam = bpy.context.object
    point(cam, (.82,-1.35,6))
    cam.data.type = 'ORTHO'
    cam.data.ortho_scale = 2.45
    # Keep the top of the artwork upright.
    cam.rotation_euler = Vector((0,0,1)).rotation_difference(cam.location.normalized()).to_euler()
    for loc, power, size, color in [
        ((-3,3,4), 360, 3, (1,.88,.7)), ((3,-2,4), 180, 4, (.65,.84,1)),
        ((1,3,.8), 200, 2, (1,.69,.33))]:
        bpy.ops.object.light_add(type='AREA')
        light = bpy.context.object
        point(light, loc)
        light.data.energy = power
        light.data.size = size
        light.data.color = color
    scene.render.engine = 'CYCLES'
    scene.cycles.samples = 8
    scene.cycles.use_denoising = True
    scene.render.resolution_x = scene.render.resolution_y = 768
    scene.render.resolution_percentage = 100
    scene.render.image_settings.file_format = 'PNG'
    scene.render.filepath = '//preview.png'
    require('FINISHED' in bpy.ops.wm.save_as_mainfile(filepath=str(folder/'source.blend'),
                                                      relative_remap=False), 'Save failed')
    bpy.ops.render.render(write_still=True)


def inspect_art(expected):
    objects = [o for o in bpy.context.scene.objects if o.type == 'MESH']
    require(len(objects) >= 7, 'Incomplete badge geometry')
    obj = next(o for o in objects if o.name == 'Artwork')
    mesh = obj.data
    require(mesh.uv_layers.active and len(mesh.polygons), 'Missing artwork UV')
    corners = set()
    for loop in mesh.loops:
        u,v = mesh.uv_layers.active.data[loop.index].uv
        x,y,_ = obj.matrix_world @ mesh.vertices[loop.vertex_index].co
        pair = (int(x>0), int(y>0))
        require(abs(u-pair[0])+abs(v-pair[1]) < .0001, 'Incorrect artwork orientation')
        corners.add(pair)
    require(len(corners)==4, 'Incomplete artwork')
    nodes = mesh.materials[0].node_tree.nodes
    shader = next(n for n in nodes if n.type=='BSDF_PRINCIPLED')
    image = shader.inputs['Base Color'].links[0].from_node.image
    require(image.packed_file is not None, 'Texture is external')
    w,h = image.size
    require(w*h > 0, 'Texture has no pixels')
    require(abs(obj.dimensions.x*h-obj.dimensions.y*w)<.001, 'Distorted image')
    data = np.empty(w*h*4, dtype=np.float32)
    image.pixels.foreach_get(data)
    rgb = data.reshape(h,w,4)[::-1,:,:3].astype(np.float64)
    # Byte textures are exposed as normalized encoded samples.
    srgb = rgb
    digest = hashlib.sha256(np.rint(srgb.clip(0,1)*255).astype('uint8').tobytes()).hexdigest()
    require(digest == expected, f'Unexpected RGB pixels {digest}')
    return dict(meshes=len(objects), texture_size=[w,h], packed=True, uv=True,
                texture_sha256=digest, triangles=sum(len(p.vertices)-2 for o in objects for p in o.data.polygons))


def probe(folder, expected, report):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    require('FINISHED' in bpy.ops.import_scene.gltf(filepath=str(folder/'model.glb'),
                                                    import_pack_images=True), 'GLB import failed')
    glb = inspect_art(expected)
    bpy.ops.wm.open_mainfile(filepath=str(folder/'source.blend'), load_ui=False, use_scripts=False)
    blend = inspect_art(expected)
    require(glb['triangles']==blend['triangles'], 'Triangle count mismatch')
    result = dict(ok=True, texture_sha256=expected, glb=glb, blend=blend)
    Path(report).write_text(json.dumps(result, indent=2), encoding='utf-8')


if __name__ == '__main__':
    mode, folder, *args = sys.argv[sys.argv.index('--')+1:]
    if mode=='make':
        make(Path(folder), *args)
    elif mode=='probe':
        probe(Path(folder), *args)
    else:
        raise ValueError(mode)
