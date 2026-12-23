"""Generate editable colour-painted nature assets and a calibrated 5 m trail swatch."""
from pathlib import Path
import sys
sys.path.insert(0,str(Path(__file__).resolve().parent))
from stage import *
import flora, valley, struct

ROOT=V.absolute()
if ROOT.resolve()!=ROOT or ROOT==B.resolve() or ROOT.is_relative_to(B.resolve()):
    raise RuntimeError('Refusing linked or baseline destination')
def path(sub,name):
    p=ROOT/sub/name
    if sub not in ('Nature','Terrain') or p.resolve()!=p or not p.is_relative_to(ROOT/sub) or p.with_suffix('.part').resolve()!=p.with_suffix('.part'):
        raise ValueError('Unsafe output')
    p.parent.mkdir(parents=True,exist_ok=True)
    return p

def new_scene():
    fr.clear_cache()
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.context.preferences.filepaths.save_version=0
    sc=bpy.context.scene
    sc.unit_settings.system='METRIC'
    sc['fast_aa']=2
    sc['fast_shadow']=1024
    sc.render.resolution_x=sc.render.resolution_y=1080
    sc.render.resolution_percentage=100
    sc.world=bpy.data.worlds.new('Daylight')
    sc.world.color=(.33,.36,.4)
    sun=bpy.data.lights.new('Overhead','SUN')
    sun.energy=2.3
    light=bpy.data.objects.new('Overhead',sun)
    sc.collection.objects.link(light)
    light.rotation_euler=(.4,-.38,-.45)
    return sc

def export(objects,dest):
    bpy.ops.object.select_all(action='DESELECT')
    for o in objects:o.select_set(True)
    bpy.context.view_layer.objects.active=objects[0]
    result=bpy.ops.export_scene.gltf(filepath=str(dest),export_format='GLB',use_selection=True,export_animations=False,export_extras=True,export_yup=True)
    if 'FINISHED' not in result:raise RuntimeError(dest)
    raw=dest.read_bytes()
    sig,v,ln,n,tag=struct.unpack_from('<4sIII4s',raw)
    if sig!=b'glTF' or v!=2 or ln!=len(raw) or tag!=b'JSON':raise ValueError(dest)
    desc=json.loads(raw[20:20+n])
    if not all('COLOR_0' in prim['attributes'] for me in desc['meshes'] for prim in me['primitives']):
        raise ValueError('Missing vertex paint '+str(dest))
    for o in objects:o.select_set(False)
    return {'path':dest.name,'sha256':hashlib.sha256(raw).hexdigest(),'bytes':ln}

def library():
    scene=new_scene()
    groups=[group('LOD0 • Showcase'),group('LOD1 • Balanced')]
    cells=[(name,i) for name,count in [('pine',3),('oak',3),('bush',3),('grass',5),('flower',3),('mushroom',2),('leaves',1),('rock',4),('reed',2)] for i in range(count)]
    idx={}
    layers=[]
    for lod in (0,1):
        objects=[]
        for jx,(name,i) in enumerate(cells):
            o=flora.make(name,i,bool(lod))
            asset=o['asset_id']
            groups[lod].objects.link(o)
            scene.collection.objects.unlink(o)
            bpy.context.view_layer.update()
            rec=idx.setdefault(asset,dict(kind=name,index=i,pivot_m=[0,0,0],atlas_cell=[jx%6,jx//6]))
            meta=export([o],path('Nature',o.name+'.glb'))
            me=o.data
            me.calc_loop_triangles()
            meta.update(dimensions_m=[round(x,5) for x in o.dimensions],triangles=len(me.loop_triangles))
            rec['LOD'+str(lod)]=meta
            if lod and rec['LOD0']['triangles']<=meta['triangles']:raise ValueError(asset)
            objects.append(o)
        layers.append(objects)
    c=camera(scene,(0,0,0),(2.8,-6,3.2),1)
    scene['fast_shadow']=512
    for lod,objects in enumerate(layers):
        sheet=np.empty((5*288,6*288,3),dtype=np.uint8)
        sheet[:]=[249,243,234]
        for u in layers:
            for obj in u:obj.hide_render=True
        for i,o in enumerate(objects):
            o.hide_render=False
            box=np.array([list(v) for v in o.bound_box])
            center=Vector(tuple((box.max(0)+box.min(0))*.5))
            c.location=center+Vector((2.8,-6,3.2))
            c.data.ortho_scale=1.22*float(np.linalg.norm(np.array(o.dimensions)))
            tile=snap(scene,None,288,288)
            row,col=divmod(i,6)
            sheet[288*row:288*(row+1),288*col:288*(col+1)]=tile[:,:,:3]
            o.hide_render=True
        fr._png(path('Nature','Atlas_LOD%d.png'%lod),sheet)
    for lod,objects in enumerate(layers):
        for i,o in enumerate(objects):
            o.hide_render=False
            o.location=((i%6-2.5)*3.5,(2-i//6)*4,0)
    groups[1].hide_render=True
    groups[1].hide_viewport=True
    c.location=(5,-27,26)
    c.rotation_euler=(-c.location).to_track_quat('-Z','Y').to_euler()
    c.data.ortho_scale=26
    bpy.context.view_layer.update()
    dump(path('Nature','modules.json'),dict(modules=idx,count=len(idx),units='metres',atlas_cell_px=288,atlas_origin='top-left',atlas_mode='individual framing',up='+Z',glb_up='+Y'))
    save(path('Nature','Grove.blend'))

def board(seed):
    s=new_scene()
    mask=['##.#.','.#.##','#####','.#...','.#.##']
    field=valley.Field(j(B/'Maps/Emberfall.tmj'),[],seed)
    field.g[:]=1
    field.p[:]=field.w[:]=field.b[:]=0
    for yy,row in enumerate(mask[::-1]):
        for xx,sign in enumerate(row):
            if sign=='#':field.p[yy+12,xx+7]=1
    field.left[:]=24
    field.right[:]=27
    groupboard=group('Trail transitions • 5 × 5')
    pieces=[]
    coords={}
    edge_count=0
    res=32
    for y in range(5):
        for x in range(5):
            xx,yy=np.meshgrid(x+np.arange(res+1)/res,y+np.arange(res+1)/res)
            a,b=xx.ravel(),yy.ravel()
            h,col,_,_=field.sample(a+7,b+12)
            for i in np.where((a%1==0)|(b%1==0))[0]:
                k=(a[i],b[i])
                values=tuple([float(h[i])]+list(map(float,col[i])))
                if k in coords:
                    if not np.allclose(coords[k],values,rtol=0,atol=1e-8):raise ValueError('Seam at '+str(k))
                    edge_count+=1
                coords[k]=values
            n=res+1
            faces=[(i,i+1,i+n+1,i+n) for i in range(n*res) if i%n!=res]
            o=mesh(groupboard,'Sample %d %d'%(x,y),np.stack((a-x,b-y,h),1).tolist(),faces,col)
            o.location=(x,y,0)
            pieces.append(o)
    camera(s,(2.5,2.5,0),(0,0,12),5)
    snap(s,path('Terrain','Trail_5x5.png'),1280,1280)
    snap(s,path('Terrain','Trail_5x5_small.png'),240,240)
    meta=export(pieces,path('Terrain','Trail_5x5.glb'))
    meta.update(seed=seed,rows_north_to_south=mask,cell_m=1,samples_per_side=res+1,shared_matches=edge_count)
    dump(path('Terrain','Trail_5x5.json'),meta)
    save(path('Terrain','Trail_5x5.blend'))

def terrain():
    world=ROOT/'Maps/Emberfall_V4.blend'
    if not world.is_file():raise FileNotFoundError(world)
    if world.resolve()!=world:raise ValueError(world)
    s=read(world)
    keep={o for n in ('Ground','Paths','Water','Bridges') for o in bpy.data.collections[n].all_objects if o.type=='MESH'}
    bpy.data.batch_remove(ids=[o for o in s.objects if o not in keep and o.type!='LIGHT'])
    washes=[o for o in keep if o.name.startswith(('V4 • Wash','V4 • Brush'))]
    if not washes:raise ValueError('Missing V4 surface')
    camera(s,(16,16,0),(0,0,54),32)
    s.render.resolution_x=s.render.resolution_y=1536
    s['fast_shadow']=2048
    snap(s,path('Terrain','Atlas.png'),1536,1536)
    meta=export(washes,path('Terrain','Surface.glb'))
    meta.update(scope='Ground, river and painted strokes. Use the BLEND for bridge, paving, walkway and stone inserts.',chunks=len(washes))
    dump(path('Terrain','Surface.json'),meta)
    save(path('Terrain','Terrain.blend'))

if __name__=='__main__':
    seed=next((int(a) for a in ARGS if a.lstrip('-').isdigit()),417)
    if 'terrain' not in ARGS:library()
    if 'nature' not in ARGS:board(seed);terrain()
