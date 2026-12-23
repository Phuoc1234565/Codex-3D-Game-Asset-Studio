"""Read-only Emberfall map comparison. Invoke with two asset roots. No Blender or Tiled required."""
from collections import deque
from pathlib import Path
import argparse, hashlib, json, struct, sys

SIZE=32
TILE=128
DIRS=((0,1),(1,0),(0,-1),(-1,0))
CELLS={(x,y) for y in range(SIZE) for x in range(SIZE)}
TARGETS=('blacksmith','merchant','healer','slime','bat','goblin','chest','well','forge')
SPAWNS={'player',*TARGETS[:-2]}
NAMES=['Ground','Paths','Water','Bridges','Props','Collision','Spawns']

def require(ok,message):
    if not ok:
        raise ValueError(message)

def read(p):
    return json.loads(p.read_text('utf-8-sig'))

def sha(obj):
    return hashlib.sha256(json.dumps(obj,sort_keys=True,separators=(',',':')).encode()).hexdigest()

def local(root,folder,rel):
    require(isinstance(rel,str) and rel and '\\' not in rel and ':' not in rel and not Path(rel).is_absolute(),f'Expected a relative path: {rel}')
    p=(folder/rel).resolve()
    require(p.is_relative_to(root) and p.is_file(),f'External or missing map dependency: {rel}')
    return p

def check_image(p,w,h):
    with p.open('rb') as f:
        prefix=f.read(24)
    require(prefix[:8]==b'\x89PNG\r\n\x1a\n' and struct.unpack('>II',prefix[16:24])==(w,h),'Missing or wrong-sized PNG '+p.name)

def bfs(start,blocked):
    require(start in CELLS-blocked,'Blocked or invalid player origin')
    q=deque([start])
    prev={start:None}
    while q:
        x,y=q.popleft()
        for dx,dy in DIRS:
            p=x+dx,y+dy
            if p in CELLS and p not in blocked and p not in prev:
                prev[p]=(x,y)
                q.append(p)
    return prev

def paths(pl,blocked,bridges):
    prev=bfs(pl['player'],blocked)
    routes={}
    for name in TARGETS:
        x,y=pl[name]
        d=2 if name in ('well','forge') else 1
        for dx,dy in ((0,-1),(-1,0),(0,1),(1,0)):
            p=x+dx*d,y+dy*d
            if p in prev:
                route=[]
                while p is not None:
                    route.append(p)
                    p=prev[p]
                require(x<=18 or set(route)&bridges,'Expected bridge on route to '+name)
                routes[name]=route[::-1]
                break
        require(name in routes,'Unreachable interaction: '+name)
    return routes, set(prev)

def inspect(root,v4):
    root=root.resolve()
    mf='Maps/Emberfall_V4.tmj' if v4 else 'Maps/Emberfall.tmj'
    mp=local(root,root,mf)
    j=read(mp)
    require((j['orientation'],j['infinite'],j['width'],j['height'],j['tilewidth'],j['tileheight'])==('orthogonal',False,SIZE,SIZE,TILE,TILE),'Map dimensions or orientation')
    pl=read(local(root,root,'Maps/placements.json'))
    names=[p['id'] for p in pl]
    require(len(set(names))==len(names),'Duplicate placement ID')
    by_id={p['id']:p for p in pl}
    points={p['id']:(int(p['x']),int(p['y'])) for p in pl}
    require(all((p['x']-.5,p['y']-.5) in CELLS and p['z']==0 for p in pl),'Placement outside map or off-grid')
    require(points['player']==(5,15) and points['slime']==(24,15),'Player or slime anchor moved')
    valid=set()
    tile_ids=[]
    modules=[]
    for pack in j['tilesets']:
        path=local(root,mp.parent,pack['source'])
        t=read(path)
        check_image(local(root,path.parent,t['image']),t['imagewidth'],t['imageheight'])
        first=pack['firstgid']
        ids={a['id'] for a in t['tiles']}
        require(first>0 and ids==set(range(t['tilecount'])),'Missing TSJ tile ID')
        if first==1:
            require((t['tilewidth'],t['tileheight'],t['columns'])==(TILE,TILE,8) and t['tilecount']>=50,'Wrong tileset geometry')
            require(t['imagewidth']==TILE*8 and t['imageheight']>=TILE*((t['tilecount']+7)//8),'Atlas capacity')
        for a in t['tiles']:
            gid=first+a['id']
            require(gid not in valid,'Overlapping GIDs')
            valid.add(gid)
            tile_ids.append((gid,a['type']))
            for prop in a.get('properties',[]):
                if prop['type']=='file':
                    file=local(root,path.parent,prop['value'])
                    if prop['name']=='module':
                        with file.open('rb') as f:
                            magic,version,length=struct.unpack('<4sII',f.read(12))
                        require(magic==b'glTF' and version==2 and file.stat().st_size==length,'Invalid GLB header '+file.name)
                        modules.append(gid)
    require(set(range(1,51))<=set(modules),'Missing original tile module links')
    seq=j['layers']
    layers={l['name']:l for l in seq}
    require(len(layers)==len(seq) and [l['name'] for l in seq if l['name'] in NAMES]==NAMES,'Missing, reordered or duplicate layers')
    require(len({l['id'] for l in seq})==len(seq),'Duplicate layer IDs')
    obj_ids=[o['id'] for l in seq for o in l.get('objects',[])]
    require(len(set(obj_ids))==len(obj_ids),'Duplicate object IDs')
    gids={}
    overlays=[]
    for l in seq:
        if l['type']=='imagelayer':
            local(root,mp.parent,l['image'])
        if l['name'] not in NAMES:
            overlays.append(l['name'])
        if l['type']=='tilelayer':
            require(len(l['data'])==SIZE**2 and all(i==0 or (0<=i<2**32 and (i & 0x0fffffff) in valid) for i in l['data']),'Invalid grid or GID in '+l['name'])
            gids[l['name']]={(i%SIZE,SIZE-1-i//SIZE) for i,v in enumerate(l['data']) if v}
    water=gids['Water']
    bridge=gids['Bridges']
    require(bridge=={(x,y) for x in range(15,18) for y in range(14,17)} and bridge<=water,'Bridge footprint')
    require(CELLS-water==gids['Ground'],'Ground and water overlap or leave gaps')
    solids=layers['Collision']['objects']
    blocked=set()
    for s in solids:
        require((s['width'],s['height'],s['rotation'],s['x']%TILE,s['y']%TILE)==(TILE,TILE,0,0,0) and s['type']=='Solid','Collision geometry')
        blocked.add((int(s['x']/TILE),31-int(s['y']/TILE)))
    require(blocked<=CELLS and len(solids)==len(blocked),'Duplicate or out-of-grid blocker')
    require(blocked&water==water-bridge,'Walkable water outside bridge or blocked bridge')
    require(not any((x,15) in blocked for x in range(5,24)),'Player route blocked')
    require(points['slime'] not in bfs(points['player'],blocked|bridge) and (23,15) not in bfs(points['player'],blocked|bridge),'Able to cross river with bridge closed')
    for layer,expected in [('Spawns',SPAWNS),('Props',(set(names)-SPAWNS)|{'chest'})]:
        obj=layers[layer]['objects']
        require(len(obj)==len(expected) and {o['name'] for o in obj}==expected,layer+' mismatch')
        for o in obj:
            p=by_id[o['name']]
            require(o['point'] and (o['x'],o['y'],o['type'])==(TILE*p['x'],TILE*(SIZE-p['y']),p['asset']),'Incorrect XY or asset '+o['name'])
            require(next((a['value'] for a in o['properties'] if a['name']=='yaw'),None)==p['angle'],'Yaw mismatch '+o['name'])
    routes,seen=paths(points,blocked,bridge)
    require((23,15) in seen,'Combat origin inaccessible')
    checks={name:sha({k:v for k,v in layers[name].items() if k not in ('visible','opacity','color')}) for name in NAMES}
    checks.update(placements=sha(pl),walkable=sha(sorted(CELLS-blocked)),reachable=sha(sorted(seen)),tiles=sha([x for x in tile_ids if x[0]<=50]))
    return dict(source=mf,walkable=len(CELLS-blocked),reachable=len(seen),unreachable_free=len(CELLS-blocked-seen),blocked=len(blocked),water=len(water),bridge=len(bridge),placements=len(names),spawns=len(SPAWNS),glb_headers=len(modules),overlays=overlays,hashes=checks,routes=routes)

def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('baseline',type=Path)
    parser.add_argument('candidate',type=Path)
    args=parser.parse_args()
    same=args.baseline.resolve()==args.candidate.resolve()
    before=inspect(args.baseline,False)
    after=inspect(args.candidate,not same)
    mismatch=[k for k,v in before['hashes'].items() if after['hashes'].get(k)!=v]
    require(not mismatch,'Changed map data: '+', '.join(mismatch))
    require(before['routes']==after['routes'],'Changed BFS routes')
    after.update(ok=True,mode='V2 self-check' if same else 'V2 to V4',against=before['source'],targets=len(after['routes']),route_steps={n:len(p)-1 for n,p in after['routes'].items()},blocked_crossing_without_bridge=True,scope='Tiled JSON, PNG and GLB headers, 4-neighbour grid. No Tiled runtime, Blender visuals or engine physics.')
    print(json.dumps(after,ensure_ascii=True,indent=1))

if __name__=='__main__':
    try:
        main()
    except Exception as e:
        print(json.dumps(dict(ok=False,error=str(e),kind=type(e).__name__)))
        sys.exit(1)
