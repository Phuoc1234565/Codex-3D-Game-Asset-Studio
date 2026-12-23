"""Kiểm thử trên bản sao phẳng của dữ liệu V2. Tọa độ đặt theo mét từ góc trái dưới."""
import argparse
import json
import re
from pathlib import Path
from collections import deque
from copy import deepcopy
from PIL import Image, ImageDraw
from .build import tile


def read(path):
    return json.loads(path.read_text('utf-8-sig'))


def save(path,data):
    path.write_text(json.dumps(data,ensure_ascii=False,indent=2),'utf8')


def check(ok,reason):
    if not ok:
        raise ValueError(reason)


def flood(cells,start):
    if start not in cells:
        return {}
    q=deque([start])
    dist={start:0}
    while q:
        x,y=q.popleft()
        for p in ((x-1,y),(x+1,y),(x,y-1),(x,y+1)):
            if p in cells and p not in dist:
                dist[p]=dist[x,y]+1
                q.append(p)
    return dist


def run(src,out,asset='v3_crate',cell=None,texture=None):
    check(re.fullmatch(r'[\w-]+',asset),'asset ID')
    base=read(src/'Emberfall.tmj')
    ts=read(src/'tileset.tsj')
    items=read(src/'placements.json')
    w,h=base['width'],base['height']
    k=base['tilewidth']
    check(k==base['tileheight']==ts['tilewidth']==ts['tileheight']==128 and base['orientation']=='orthogonal','V2 scale')
    check(base['tilesets']==[dict(firstgid=1,source='../Tiles/tileset.tsj')],'V2 tilesets')
    check(ts['tilecount']==50 and sorted(t['id'] for t in ts['tiles'])==list(range(50)),'V2 local IDs')
    atlas=Image.open(src/'atlas.png').convert('RGBA')
    check(atlas.size==(ts['imagewidth'],ts['imageheight']) and ts['columns']==8,'V2 atlas')
    m=deepcopy(base)
    layers={l['name']:l for l in m['layers']}
    lid=m['nextlayerid']
    oid=m['nextobjectid']
    ids=[o['id'] for l in m['layers'] for o in l.get('objects',[])]
    check(len(set(ids))==len(ids) and max(ids)<oid,'object IDs')
    layerids=[l['id'] for l in m['layers']]
    check(len(layers)==len(set(layerids))==len(layerids) and max(layerids)<lid,'layer IDs')
    check(len(set(i['id'] for i in items))==len(items) and asset not in {i['id'] for i in items},'placement IDs')
    for l in m['layers']:
        if l['type']=='tilelayer':
            check(len(l['data'])==w*h and all(0<=x<=50 for x in l['data']),'GID')
    def point(o):
        return int(o['x']//k),int(o['y']//k)
    goals={o['name']:point(o) for o in layers['Spawns']['objects']}
    placed={(int(i['x']),int(h-i['y'])) for i in items}
    check(set(goals.values())<=placed,'axes')
    blocked=set()
    for o in layers['Collision']['objects']:
        x,y=point(o)
        check(o['rotation']==0 and all(o[a]%k==0 for a in ('x','y','width','height')),'collision grid')
        blocked.update((x+i,y+j) for i in range(o['width']//k) for j in range(o['height']//k))
    free={(i%w,i//w) for i in range(w*h) if (layers['Ground']['data'][i] or layers['Bridges']['data'][i]) and (not layers['Water']['data'][i] or layers['Bridges']['data'][i])}-blocked
    before=flood(free,goals['player'])
    check(before,'player blocked')
    candidates=sorted(set(before)-placed,key=lambda p: (abs(before[p]-8),p))
    if cell is not None:
        candidates=[(cell[0],h-1-cell[1])]
    for pos in candidates:
        if pos not in before or pos in placed:
            continue
        x,y=pos
        if layers['Water']['data'][y*w+x] or layers['Bridges']['data'][y*w+x]:
            continue
        after=flood(free-{pos},goals['player'])
        if set(after)==set(before)-{pos}:
            break
    else:
        raise ValueError('Không có điểm đặt an toàn')
    def distance(ds,p):
        x,y=p
        return ds.get(p,min((ds[q] for q in ((x+1,y),(x-1,y),(x,y+1),(x,y-1)) if q in ds),default=None))
    routes={n:[distance(before,p),distance(after,p)] for n,p in goals.items()}
    check(all(b is not None for a,b in routes.values()),'spawn unreachable even from adjacent cell')
    items.append(dict(id=asset,asset=asset,x=x+.5,y=h-y-.5,z=0,angle=0))
    obj=dict(id=oid,name=asset,type=asset,x=x*k+k//2,y=y*k+k//2,point=True,width=0,height=0,visible=True,rotation=0)
    solid=dict(id=oid+1,name='Solid_'+asset,type='Solid',x=x*k,y=y*k,width=k,height=k,rotation=0,visible=True)
    layers['Props']['objects'].append(obj)
    layers['Collision']['objects'].append(solid)
    m['nextobjectid']+=2
    m['nextlayerid']+=1
    m['tilesets'].append(dict(firstgid=51,source='../Tiles/paving.tsj'))
    data=[0]*(w*h)
    data[y*w+x]=51
    m['layers'].insert(4,dict(id=lid,type='tilelayer',name='V3_Paving',width=w,height=h,data=data,visible=True,x=0,y=0,opacity=1))
    check(not out.exists() or not any(out.iterdir()),'Cần thư mục đầu ra mới')
    t=out/'Tiles'
    maps=out/'Maps'
    t.mkdir(parents=True)
    maps.mkdir()
    # Gói thử 2D chỉ có atlas. Lưu tên module dạng chuỗi để không tạo liên kết file hỏng.
    for entry in ts['tiles']:
        for p in entry.get('properties',[]):
            if p['type']=='file':
                p['type']='string'
    save(t/'tileset.tsj',ts)
    (t/'atlas.png').write_bytes((src/'atlas.png').read_bytes())
    if texture:
        im=Image.open(texture).convert('RGBA')
        check(im.size==(k,k),'texture size')
        im.save(t/'paving.png')
    else:
        tile(t/'paving.png',['#996943','#dca555','#534a47'])
    save(t/'paving.tsj',dict(type='tileset',name='V3_Paving',version='1.10',tilecount=1,columns=1,image='paving.png',tilewidth=k,tileheight=k,imagewidth=k,imageheight=k,tiles=[dict(id=0,type='paving_v3')]))
    save(maps/'Emberfall_variant.tmj',m)
    save(maps/'placements.json',items)
    loaded=read(maps/'Emberfall_variant.tmj')
    for old in base['layers']:
        new=next(l for l in loaded['layers'] if l['id']==old['id'])
        if old['name'] in ('Props','Collision'):
            new['objects'].pop()
        check(new==old,'layer changed')
    tiles={}
    n=40
    for ref in loaded['tilesets']:
        cfg=read(maps/ref['source'])
        sheet=Image.open(t/cfg['image']).convert('RGBA')
        for i in range(cfg['tilecount']):
            a,b=i%cfg['columns']*k,i//cfg['columns']*k
            gid=ref['firstgid']+i
            check(gid not in tiles,'duplicate GID')
            tiles[gid]=sheet.crop((a,b,a+k,b+k)).resize((n,n),Image.Resampling.LANCZOS)
    view=Image.new('RGBA',(w*n,h*n),'#162623')
    for l in loaded['layers']:
        for i,g in enumerate(l.get('data',[])):
            if g:
                view.alpha_composite(tiles[g],(i%w*n,i//w*n))
    draw=ImageDraw.Draw(view)
    for a,b in placed:
        draw.ellipse((a*n+15,b*n+15,a*n+25,b*n+25),fill='#203531',outline='#fceabe')
    for a,b in goals.values():
        draw.ellipse((a*n+11,b*n+11,a*n+29,b*n+29),fill='#5ce2ff',outline='white',width=2)
    draw.rectangle((x*n+4,y*n+4,x*n+n-4,y*n+n-4),outline='#ffde63',width=4)
    view.save(out/'preview.png')
    report=dict(asset=asset,cell_xy=[x,h-1-y],coordinates='m +X phải +Y lên, Tiled Y xuống',reachable=[len(before),len(after)],distances=routes,adjacent_only=[n for n,p in goals.items() if p not in before],layers_preserved=layerids,added_gid=51,added_objects=[oid,oid+1],preview='Xanh là spawn, vàng là vật cản mới, chấm tối là điểm đặt. Chỉ xem lớp 2D. Module V2 là tên tham chiếu.',collision='1x1 m, BFS 4 hướng. Điểm bị chặn dùng ô kề.')
    save(out/'report.json',report)
    return report


if __name__=='__main__':
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('source',type=Path)
    parser.add_argument('out',type=Path)
    parser.add_argument('--asset',default='v3_crate')
    parser.add_argument('--cell',nargs=2,type=int)
    parser.add_argument('--texture',type=Path)
    args=parser.parse_args()
    print(json.dumps(run(args.source,args.out,args.asset,args.cell,args.texture)))
