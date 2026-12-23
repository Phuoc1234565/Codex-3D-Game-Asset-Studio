"""Copy only verified Tiled dependencies and add a switchable top-view image layer."""
from pathlib import Path
from PIL import Image,ImageDraw
import argparse,hashlib,json,os,subprocess,sys,tempfile

def run(src,dst):
    src=src.resolve(strict=True)
    dst=dst.absolute()
    if dst.resolve()!=dst or dst.is_relative_to(src) or src.is_relative_to(dst/'Maps') or src.is_relative_to(dst/'Tiles'):
        raise ValueError('Invalid or linked output path')
    def output(name,data):
        p=dst/name
        if p.resolve()!=p or not (p.is_relative_to(dst/'Maps') or p.is_relative_to(dst/'Tiles')):raise ValueError(name)
        p.parent.mkdir(parents=True,exist_ok=True)
        with tempfile.NamedTemporaryFile(dir=p.parent,delete=False,suffix='.part') as t:
            if hasattr(data,'save'):data.save(t,format='PNG')
            else:t.write(data if type(data)==bytes else json.dumps(data,ensure_ascii=False,indent=1).encode())
        os.replace(t.name,p)
    def take(rel):
        p=src/rel
        if p.resolve()!=p or not p.is_relative_to(src):raise ValueError(rel)
        return p.read_bytes()
    check=Path(__file__).resolve().with_name('audit_map.py')
    def verify(p):
        data=subprocess.run([sys.executable,'-B',str(check),str(src),str(p)],capture_output=True,check=False)
        if data.returncode:raise ValueError((data.stdout+data.stderr).decode(errors='replace'))
        return json.loads(data.stdout)
    verify(src)
    m=json.loads(take('Maps/Emberfall.tmj'))
    if len(m['tilesets'])!=1 or (src/'Maps'/m['tilesets'][0]['source']).resolve()!=src/'Tiles/tileset.tsj':
        raise ValueError('Unexpected V2 tile source')
    tiles=json.loads(take('Tiles/tileset.tsj'))
    assets={'atlas.png','tileset.tsj','modules.json'}
    assets.update(prop['value'] for tile in tiles['tiles'] for prop in tile.get('properties',[]) if prop['type']=='file')
    for n in sorted(assets):
        if Path(n).name!=n or Path(n).suffix not in ('.glb','.png','.json','.tsj'):raise ValueError(n)
        output('Tiles/'+n,take('Tiles/'+n))
    output('Maps/placements.json',take('Maps/placements.json'))
    top=dst/'Maps/top.png'
    if top.resolve()!=top:raise ValueError(top)
    with Image.open(top) as original:
        if original.size!=(2048,2048):raise ValueError('Expected 2048 square top view')
        base=original.convert('RGB')
    output('Maps/Emberfall_V4_Top.png',base.resize((4096,4096),Image.Resampling.LANCZOS))
    grid=Image.new('RGBA',base.size)
    draw=ImageDraw.Draw(grid)
    collision=next(l for l in m['layers'] if l['name']=='Collision')
    for ob in collision['objects']:
        x,y,w,h=(int(ob[k]//2) for k in ('x','y','width','height'))
        draw.rectangle((x,y,x+w-1,y+h-1),fill=(161,24,51,122),outline=(126,27,51,182),width=2)
    for i,code in enumerate(next(l for l in m['layers'] if l['name']=='Bridges')['data']):
        if not code:continue
        y,x=divmod(i,32)
        draw.rectangle((x*64,y*64,x*64+63,y*64+63),outline=(42,255,195,244),width=4)
    output('Maps/Collision.png',Image.alpha_composite(base.convert('RGBA'),grid).convert('RGB'))
    layer_id=max(m.get('nextlayerid',0),max(l['id'] for l in m['layers'])+1)
    m['nextlayerid']=layer_id+1
    m['layers'].insert(4,dict(id=layer_id,name='Emberfall V4 • Illustration',type='imagelayer',image='Emberfall_V4_Top.png',x=0,y=0,offsetx=0,offsety=0,visible=True,opacity=1,locked=True))
    output('Maps/Emberfall_V4.tmj',m)
    report=verify(dst)
    output('Maps/routes.json',report)
    print(json.dumps({k:v for k,v in report.items() if k not in ['hashes','routes']}))

if __name__=='__main__':
    cli=argparse.ArgumentParser(description=__doc__)
    cli.add_argument('baseline',type=Path)
    cli.add_argument('output',type=Path)
    a=cli.parse_args()
    run(a.baseline,a.output)
