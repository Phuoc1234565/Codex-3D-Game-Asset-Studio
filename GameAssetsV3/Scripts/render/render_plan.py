"""Quy ước atlas V3. Không phụ thuộc Blender hay Pillow."""
import json, hashlib, math
from pathlib import Path

def safe(name):
    if not name or not all(c.isalnum() or c in '_-' for c in name):
        raise ValueError(name)
    return name

def save(path,value):
    tmp=path.with_suffix('.part')
    tmp.write_text(json.dumps(value,indent=2,ensure_ascii=False),encoding='utf8')
    tmp.replace(path)

def sample(c,fps,one):
    start,end=c['start_frame'],c['end_frame']
    rate=c['fps']
    duration=(end-start)/rate
    if duration<=0:
        raise ValueError(c['name'])
    count=1 if one else math.ceil(duration*fps-1e-9)
    samples=[dict(frame=start+i*rate/fps,time=i/fps,
                  duration=min((i+1)/fps,duration)-i/fps) for i in range(count)]
    events=[dict(ev,time=(ev['frame']-start)/rate) for ev in c.get('events') or []]
    for kind in ('impact_frames','hit_start','hit_end'):
        values=c.get(kind)
        if values is not None:
            for f in values if isinstance(values,list) else [values]:
                events.append(dict(type=kind,frame=f,time=(f-start)/rate))
    for side,frames in (c.get('foot_contacts') or {}).items():
        for f in frames or []:
            events.append(dict(type='contact',side=side,frame=f,time=(f-start)/rate))
    return dict(name=safe(c['name']),source_fps=rate,duration=duration,
                loop=c['loop'],events=events,samples=samples)

def prepare(request):
    source=Path(request['source'])
    meta=json.loads(Path(request['animations']).read_text('utf-8-sig'))
    anim={c['name']:c for c in meta['animations']}
    names=request['clips']
    if names in (['*'],['all']):names=list(anim)
    if not names:
        names=[n for n in ('Idle','Walk','Run','Move','Attack_01','Attack','Jump') if n in anim]
    if not names or len(names)!=len(set(names)):
        raise ValueError('Danh sách clip rỗng hoặc lặp')
    mode=request['mode']
    if mode not in ('sprites','preview'):
        raise ValueError(mode)
    preview=mode=='preview'
    directions=1 if preview else request['directions']
    if not preview and directions not in (8,16):
        raise ValueError(directions)
    labels='S SSW SW WSW W WNW NW NNW N NNE NE ENE E ESE SE SSE'.split()
    labels=['3q'] if preview else labels[::16//directions]
    angles=[35] if preview else [i*360/directions for i in range(directions)]
    fps,size=(30,512) if preview else (12,256)
    one=request.get('one_frame',False)
    clips=[sample(anim[n],fps,one) for n in names]
    total=directions*sum(len(c['samples']) for c in clips)
    loadout=safe(request.get('loadout') or 'default')
    plan=dict(schema_version=3,asset=request.get('id'),mode=mode,directions=labels,angles=angles,one_frame=one,
              world='Z up, -Y front, camera from -Y toward +X as yaw increases',
              origin='top left, pixels, y down',fps=fps,size=size,loadout=loadout,
              clips=clips,estimate=dict(frames=total,bytes=total*size*size*9))
    key=hashlib.sha256(source.read_bytes())
    key.update(json.dumps(plan,sort_keys=True).encode())
    for script in ('render_plan.py','fast_render.py','draw.py','pack.py'):
        key.update(Path(__file__).with_name(script).read_bytes())
    plan['key']=key.hexdigest()
    root=Path(request['output'])/('Renders' if preview else 'Sprites')/loadout/('preview' if preview else str(directions)+'dir')/plan['key'][:16]
    if not root.resolve().is_relative_to(Path(request['output']).resolve()):
        raise ValueError(root)
    root.mkdir(parents=True,exist_ok=True)
    return root,plan

def frame_path(root,clip,index):
    return root/'frames'/clip['name']/f'{index:06}.png'

def page_path(root,clip,page):
    return root/clip['name']/f'page_{page:03}.png'

def ready(root,plan,clip,page):
    path=page_path(root,clip,page)
    try:
        info=json.loads(path.with_suffix('.json').read_text('utf8'))
        return info['key']==plan['key'] and hashlib.sha256(path.read_bytes()).hexdigest()==info['sha256']
    except (OSError,ValueError,KeyError):
        return False
