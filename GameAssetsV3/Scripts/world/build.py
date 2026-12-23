"""Tài nguyên tĩnh Emberfall. Không cần Pillow trong Blender."""
import math
import json
import re
import random
import struct
import zlib


def color(s):
    if not re.fullmatch('#[0-9a-fA-F]{6}', s):
        raise ValueError(s)
    return tuple(bytes.fromhex(s[1:]))


def tile(path, palette, seed=0):
    """Đá lát xen kẽ, mép lặp lại theo hai trục."""
    colors = list(map(color, palette))
    rng = random.Random(seed)
    pixels = bytearray()
    for y in range(128):
        pixels.append(0)
        for x in range(128):
            u, v = (x + 16 * ((y//16)%2)) % 32, y % 16
            index = ((x + 16*((y//16)%2))//32%4 + 3*(y//16)) % len(colors)
            weight = .21 if u*v == 0 else .38 if u+v<4 or 46-u-v<3 else .64 if u==31 or v==15 else 1.25 if u==1 or v==1 else 1
            noise = rng.randrange(-8,9)
            for a,b in zip(colors[0], colors[index]):
                pixels.append(min(255,max(0,round((a*.7+b*.3)*weight+noise))))
    def block(kind, data):
        return struct.pack('>I',len(data))+kind+data+struct.pack('>I',zlib.crc32(kind+data))
    path.write_bytes(bytes.fromhex('89504e470d0a1a0a')+block(b'IHDR',struct.pack('>IIBBBBB',128,128,8,2,0,0,0))+block(b'IDAT',zlib.compress(pixels))+block(b'IEND',b''))


def build(d, spec):
    import bpy
    from mathutils import Vector
    d = d.resolve()
    name = spec['id']
    if not re.fullmatch(r'[\w-]+',name) or spec['recipe'] not in ('tile','prop'):
        raise ValueError(name)
    for sub in ('Textures','Models','Renders','Blender'):
        folder = d/sub
        if not folder.resolve().is_relative_to(d):
            raise ValueError(folder)
        folder.mkdir(exist_ok=True)
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.context.preferences.filepaths.save_version = 0
    scene = bpy.context.scene
    scene.unit_settings.system = 'METRIC'
    colors = spec['palette']
    mats = []
    for i,c in enumerate(colors):
        mat = bpy.data.materials.new('World_%02d'%i)
        mat.use_nodes = True
        mat.diffuse_color = tuple((v/255)**2.2 for v in color(c))+(1,)
        bsdf = mat.node_tree.nodes.get('Principled BSDF')
        bsdf.inputs['Base Color'].default_value = mat.diffuse_color
        mats.append(mat)
    parts = []
    def part(label,pos,size,idx,kind='box',top=0):
        if kind == 'box':
            bpy.ops.mesh.primitive_cube_add(size=1,location=pos)
        else:
            bpy.ops.mesh.primitive_cone_add(vertices=10,radius1=.5,radius2=top/2,depth=1,location=pos)
        obj = bpy.context.object
        obj.name = label
        obj.scale = size
        bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
        obj.data.materials.append(mats[idx%len(mats)])
        parts.append(obj)
        return obj

    is_tile = spec['recipe']=='tile'
    shape = 'paving' if is_tile else spec.get('shape','crate')
    if is_tile:
        tex = d/'Textures'/'atlas.png'
        tile(tex,colors)
        obj = part('Paving',(0,0,-.04),(1,1,.08),0)
        for face in obj.data.polygons:
            if face.normal.z>.9:
                for loop in face.loop_indices:
                    p = obj.data.vertices[obj.data.loops[loop].vertex_index].co
                    obj.data.uv_layers.active.data[loop].uv = (p.x+.5,p.y+.5)
        tree = mats[0].node_tree
        node = tree.nodes.new('ShaderNodeTexImage')
        node.image = bpy.data.images.load(str(tex))
        node.image.pack()
        tree.links.new(node.outputs['Color'],tree.nodes.get('Principled BSDF').inputs['Base Color'])
        ts = dict(type='tileset',version='1.10',name=name,tilewidth=128,tileheight=128,tilecount=1,columns=1,image='atlas.png',imagewidth=128,imageheight=128,tiles=[dict(id=0,type=name)])
        (tex.parent/'tileset.tsj').write_text(json.dumps(ts),'utf8')
    elif shape=='tree':
        part('Trunk',(0,0,.48),(.28,.28,.96),0,'cone',.58)
        for i in range(3):
            width = .98-i*.19
            part('Crown%d'%i,(0,0,1.02+i*.36),(width,width,1.04),i+1,'cone')
    elif shape=='potion':
        for i,(z,w,h,r) in enumerate([(.025,.074,.05,1.52),(.063,.112,.026,.9),(.091,.101,.03,.43),(.119,.044,.026,1),(.136,.059,.012,1),(.149,.036,.014,1.1)]):
            part('Bottle%d'%i,(0,0,z),(w,w,h),[0,0,0,1,1,2][i],'cone',r)
    elif shape=='crate':
        for i in range(5):
            part('Board%d'%i,((i-2)*.15,0,.365),(.146,.69,.70),i%2)
        for s in (-1,1):
            for t in (-1,1):
                part('Post%d%d'%(s,t),(s*.36,t*.36,.38),(.085,.085,.75),2)
            for z in (.05,.71):
                part('RailX%d_%d'%(s,z*100),(0,s*.375,z),(.712,.055,.10),2)
                part('RailY%d_%d'%(s,z*100),(s*.375,0,z),(.055,.712,.10),2)
            part('Strap%d'%s,(0,s*.393,.38),(.83,.04,.082),2).rotation_euler.y = s*.66
        if spec.get('decoration')=='lantern':
            for y in (-.42,.42):
                part('Plate',(0,y,.38),(.23,.027,.23),3)
                part('Lamp',(0,y*1.04,.38),(.17,.024,.17),4)
    elif shape=='beacon':
        # Ten-sided coastal signal tower made only from lathed rings and posts.
        for i,(z,w,h,tint,taper) in enumerate([
            (.055,1.06,.11,0,.96),(.145,.97,.07,2,.95),(.215,.86,.07,0,.92),
            (.39,.76,.28,1,.92),(.66,.70,.26,3,.92),(.90,.644,.22,1,.93),
            (1.04,.68,.06,2,1),(1.1,.91,.06,0,1),(1.15,.78,.04,2,1),
            (1.34,.52,.34,4,1),(1.53,.73,.045,0,1),(1.65,.85,.2,3,.18),
            (1.79,.115,.09,2,.8)]):
            part('Ring%02d'%i,(0,0,z),(w,w,h),tint,'cone',taper)
        for i in range(10):
            a=math.tau*i/10
            x,y=math.cos(a),math.sin(a)
            part('Frame',(.28*x,.28*y,1.34),(.03,.03,.36),0)
            part('Rail',(.416*x,.416*y,1.21),(.023,.023,.18),2)
            b=a+math.pi/10
            part('Top',(.396*math.cos(b),.396*math.sin(b),1.30),(.022,.268,.026),2).rotation_euler.z=b
        part('Door',(0,-.356,.385),(.17,.05,.27),0)
        part('Handle',(.045,-.39,.385),(.024,.025,.024),2)
        for side in (-1,1):
            part('Window',(.32*side,0,.87),(.045,.14,.132),0)
            part('Pane',(.338*side,0,.87),(.022,.096,.093),4)
    else:
        raise ValueError(shape)
    bpy.context.view_layer.update()
    points = [o.matrix_world @ Vector(p) for o in parts for p in o.bound_box]
    lo,hi = [Vector([f(p[i] for p in points) for i in range(3)]) for f in (min,max)]
    dims = hi-lo
    if not is_tile:
        for o in parts:
            bevel = o.modifiers.new('Chamfer','BEVEL')
            bevel.width = min(o.dimensions)*.07
            bevel.segments = 2
    bpy.ops.object.select_all(action='SELECT')
    bpy.ops.object.origin_set(type='ORIGIN_CURSOR')
    scene.render.engine='CYCLES'
    scene.cycles.samples=32 if spec.get("decoration") else 8
    scene.render.film_transparent=True
    scene.render.resolution_percentage=100
    scene.render.resolution_x=scene.render.resolution_y=256 if shape=='potion' or spec.get('icon') else 512
    scene.render.image_settings.color_mode='RGBA'
    center=(hi+lo)/2
    bpy.ops.object.camera_add(location=center+Vector((3,-5,4)))
    cam=scene.camera=bpy.context.object
    cam.rotation_euler=(center-cam.location).to_track_quat('-Z','Y').to_euler()
    cam.data.type='ORTHO'
    cam.data.ortho_scale=dims.length*(1.03 if spec.get("decoration") else 1.12)
    for pos,power in [((-3,-4,5),3),((3,2,3),2)]:
        bpy.ops.object.light_add(type='SUN',location=pos)
        sun=bpy.context.object
        sun.rotation_euler=(-Vector(pos)).to_track_quat('-Z','Y').to_euler()
        sun.data.energy=power
    scene.render.filepath=str(d/'Renders'/(name+'.png'))
    bpy.ops.render.render(write_still=True)
    bpy.ops.object.select_all(action='DESELECT')
    for o in parts:
        o.select_set(True)
    bpy.context.view_layer.objects.active=parts[0]
    bpy.ops.export_scene.gltf(filepath=str(d/'Models'/(name+'.glb')),use_selection=True,export_apply=True)
    bpy.ops.export_scene.fbx(filepath=str(d/'Models'/(name+'.fbx')),use_selection=True,path_mode='COPY',embed_textures=True,bake_anim=False)
    scene.render.filepath='//../Renders/'+name+'.png'
    bpy.ops.wm.save_as_mainfile(filepath=str(d/'Blender'/(name+'.blend')))
    meta=dict(dimensions_m=list(dims),pivot=[0,0,0],shape=shape,footprint=[math.ceil(dims.x),math.ceil(dims.y)],collision=None if is_tile else dict(min=list(lo),max=list(hi)),placement='cell_center',attach=[0,0,dims.z/2],preview='Renders/'+name+'.png')
    (d/'world.json').write_text(json.dumps(meta,indent=2),'utf8')
    return meta
