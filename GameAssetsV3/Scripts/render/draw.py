"""Blender -b --factory-startup --python-exit-code 1 -P draw.py -- request.json"""
import hashlib, math, json, sys, shutil
from pathlib import Path
sys.dont_write_bytecode=True
sys.path.insert(0,str(Path(__file__).resolve().parent))
import bpy, numpy as np
from mathutils import Vector
import fast_render
from render_plan import prepare, save, frame_path, ready


def camera(scene, yaw, elevation, width, center_z):
    if not scene.camera or not scene.camera.get('_v3_preview'):
        data=bpy.data.cameras.new('V3_Ortho')
        obj=bpy.data.objects.new('V3_Preview',data)
        scene.collection.objects.link(obj)
        obj['_v3_preview']=True
        scene.camera=obj
    obj=scene.camera
    data=obj.data
    data.type='ORTHO'
    data.ortho_scale=width
    data.clip_start=0.001
    data.clip_end=width*20
    a,b=map(math.radians,(yaw,elevation))
    direction=Vector((math.sin(a)*math.cos(b),-math.cos(a)*math.cos(b),math.sin(b)))
    scene['fast_distance']=width*4
    obj.location=Vector((0,0,center_z))+direction*scene['fast_distance']
    obj.rotation_euler=(-direction).to_track_quat('-Z','Y').to_euler()
    scene['fast_alpha']=True
    scene['fast_aa']=2
    scene['fast_shadow']=1024
    bpy.context.view_layer.update()


def still(path, yaw=35, elevation=12, width_m=3.6, center_m=0.88, size=640):
    """Ảnh vuông RGBA của cảnh hiện hành. Tâm máy và chiều rộng tính bằng mét."""
    scene=bpy.context.scene
    unit=scene.unit_settings.scale_length
    fast_render.clear_cache()
    camera(scene,yaw,elevation,width_m/unit,center_m/unit)
    return fast_render.render_frame(scene,Path(path),size,size)


def pose(scene,rig,name,frame):
    if rig:
        ad=rig.animation_data_create()
        ad.use_nla=False
        action=bpy.data.actions[name]
        if ad.action!=action:
            ad.action=action
        if getattr(action,'slots',None):
            ad.action_slot=next((s for s in action.slots if s.name_display==rig.name),action.slots[0])
    scene.frame_set(math.floor(frame),subframe=frame-math.floor(frame))


def bounds():
    radius=0
    lo,hi=math.inf,-math.inf
    for inst in bpy.context.evaluated_depsgraph_get().object_instances:
        ob=inst.object
        if ob.type!='MESH' or ob.hide_render or not inst.show_self or not len(ob.data.polygons):
            continue
        if inst.is_instance and inst.parent and inst.parent.hide_render:
            continue
        v=np.empty(len(ob.data.vertices)*3,np.float32)
        ob.data.vertices.foreach_get('co',v)
        mat=np.asarray(inst.matrix_world)
        xyz=v.reshape(-1,3)@mat[:3,:3].T+mat[:3,3]
        radius=max(radius,np.max(np.hypot(xyz[:,0],xyz[:,1])))
        lo=min(lo,np.min(xyz[:,2]))
        hi=max(hi,np.max(xyz[:,2]))
    if not math.isfinite(hi):
        raise ValueError('Không có mesh hiển thị')
    return float(radius),float(lo),float(hi)


def run(request):
    root,plan=prepare(request)
    print('Estimate',plan['estimate'],flush=True)
    if shutil.disk_usage(root).free < plan['estimate']['bytes'] and not (root/'plan.json').exists():
        raise OSError('Không đủ dung lượng render')
    bpy.ops.wm.open_mainfile(filepath=request['source'],load_ui=False,use_scripts=False)
    scene=bpy.context.scene
    rig=scene.objects.get('Rig')
    if not rig or rig.type!='ARMATURE':
        rigs=[o for o in scene.objects if o.type=='ARMATURE']
        if len(rigs)!=1:
            raise ValueError('Không xác định duy nhất rig')
        rig=rigs[0]
    fast_render.clear_cache()
    unit=scene.unit_settings.scale_length
    preview=plan['mode']=='preview'
    elevation=12 if preview else 30
    b=math.radians(elevation)
    extent=0
    bottom,top=0,0
    for clip in plan['clips']:
        for f in clip['samples']:
            pose(scene,rig,clip['name'],f['frame'])
            r,lo,hi=bounds()
            extent=max(extent,r)
            bottom=min(bottom,lo*math.cos(b)-r*math.sin(b))
            top=max(top,hi*math.cos(b)+r*math.sin(b))
    width=max(2*extent,top-bottom)*1.09
    center=(top+bottom)/2/math.cos(b)
    size=plan['size']
    pivot=round(size*(0.5+center*math.cos(b)/width))
    center=(pivot/size-.5)*width/math.cos(b)
    plan.update(elevation=elevation,pivot=[size//2,pivot],width_m=width*unit,
                center_m=center*unit,pixels_per_m=size/(width*unit))
    save(root/'plan.json',plan)
    for clip in plan['clips']:
        n=len(clip['samples'])
        done={page for page in range(math.ceil(n*len(plan['angles'])/256)) if not preview and ready(root,plan,clip,page)}
        for i,sample in enumerate(clip['samples']):
            pose(scene,rig,clip['name'],sample['frame'])
            for d,yaw in enumerate(plan['angles']):
                index=d*n+i
                if index//256 in done:
                    continue
                path=frame_path(root,clip,index)
                if path.is_file() and path.read_bytes().endswith(b'IEND\xaeB`\x82'):
                    continue
                camera(scene,yaw,elevation,width,center)
                fast_render.render_frame(scene,path,size,size)
                if preview and i==0:
                    (path.parent.parent.parent/(clip['name']+'_3q.png')).write_bytes(path.read_bytes())


if __name__=='__main__':
    run(json.loads(Path(sys.argv[sys.argv.index('--')+1]).read_text('utf-8-sig')))
