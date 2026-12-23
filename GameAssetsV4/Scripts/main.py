"""Emberfall V4 • local commands and isolated builds."""
import argparse,sys,os,subprocess,hashlib,json,shutil
from pathlib import Path
S=Path(__file__).resolve().parent
HOME=S.parent
R=HOME.parent
INT=HOME/'Work/integration/r1/repo'
CORE=INT if (INT/'GameAssetsV3/Scripts/packs.py').is_file() else R
sys.path.insert(0,str(CORE/'GameAssetsV3/Scripts'))
import packs
from control import locks,read,write,sha,blender,under
G='Emberfall-V4-Graphics'
ROOT=CORE/'Packs'/G
STATE=HOME/'Work'/'enabled.json'
def inventory(p):
 return {q.relative_to(p).as_posix():sha(q) for q in sorted(p.rglob('*')) if q.is_file() and 'Work' not in q.relative_to(p).parts and q.suffix not in ('.log','.part','.pyc')}
def product():
 b=packs.v2()
 if CORE==R:
  packs.verify_pack(ROOT,G)
  return ROOT,b
 return HOME,b
def audit(p,b):
 a=read(p/'catalog.json')['assets']
 if not a or not all(k.startswith('v4.') and all((p/packs.clean(n)).is_file() and (p/n).resolve()==p/n and sha(p/n)==h for n,h in v['files'].items()) for k,v in a.items()):raise ValueError('V4 catalog or file checksum')
 print('V4',len(a),'assets')
 subprocess.run([sys.executable,'-B',S/'audit_map.py',b,p],check=True)
def create(args):
 b=packs.v2()
 if args.blender:os.environ['V3_BLENDER']=args.blender
 spec=dict(profile=args.profile,seed=args.seed,group=args.group,base=sha(b/'catalog.json'),scripts={a.name:sha(a) for a in sorted(S.glob('*.py'))},width=args.width)
 key=hashlib.sha256(json.dumps(spec,sort_keys=True).encode()).hexdigest()[:16]
 d=under(HOME,HOME/'Work/builds'/key)
 if d!=HOME/'Work/builds'/key:raise ValueError('Linked build path')
 print('Work',d,flush=True)
 with locks([CORE/'gpu',CORE/'sessions'/key],run=key,task='emberfall',timeout=3600):
  d.mkdir(exist_ok=True,parents=True)
  old=read(d/'state.json',{'spec':spec,'steps':{}})
  if old['spec']!=spec:raise ValueError('Stale build')
  steps=old['steps']
  for name,row in steps.items():
   for n,h in row.items():
    if under(d,d/packs.clean(n))!=d/n or not (d/n).is_file() or sha(d/n)!=h:raise ValueError('Edited output preserved. Use a new build directory. '+n)
  def step(name,cmd,patterns,required=()):
   if name in steps:
    if set(required)-steps[name].keys():raise ValueError('Incomplete checkpoint '+name)
    return
   tmp=d/'Work'/name;tmp.mkdir(parents=True,exist_ok=True)
   env=dict(os.environ,EMBER_OUT=str(d),EMBER_REPO=str(CORE),EMBER_BASE=str(b),TEMP=str(tmp),TMP=str(tmp),BLENDER_USER_CONFIG=str(tmp/'config'),BLENDER_USER_DATAFILES=str(tmp/'data'),BLENDER_USER_SCRIPTS=str(tmp/'scripts'),PYTHONDONTWRITEBYTECODE='1')
   if cmd[0].endswith('.py'):
    cmd=[blender(),'-b','--factory-startup','--disable-autoexec','-t','4','--python-exit-code','1','-P',S/cmd[0],'--',*cmd[1:]]
   with (tmp/'run.log').open('wb') as log:
    print('Running',name,'log',tmp/'run.log',flush=True)
    subprocess.run(cmd,cwd=CORE,env=env,stdout=log,stderr=subprocess.STDOUT,check=True)
   outputs={p.relative_to(d).as_posix():sha(p) for pat in patterns for p in d.glob(pat) if p.is_file() and p.suffix!='.part'}
   missing=set(required)-outputs.keys()
   if not outputs or missing:raise ValueError('Incomplete step '+name+' '+str(sorted(missing)))
   if name=='benchmark':
    metrics=read(d/'QA/performance.json')
    if not metrics['same_pose_camera'] or args.profile not in metrics:
     raise ValueError('Camera, pose or benchmark profile mismatch')
   steps[name]=outputs;write(d/'state.json',old)
  if args.group=='preview':
   step('preview',['world.py','trial',args.profile,str(args.seed),'1'],['Work/runs/r1/world/1/*.png'])
   return
  if args.group in ('world','movie','all','garden'):
   step('world',['world.py','full',args.profile,str(args.seed)],['Maps/*.blend','Maps/top.png','Maps/play.png','Maps/decorations.json','Demo/*.blend','Demo/decorations.json'],['Maps/Emberfall_V4.blend','Demo/Emberfall_V4.blend','Maps/top.png','Maps/play.png'])
  if args.group in ('world','movie','all'):
   step('tiled',[sys.executable,'-B',S/'tiled.py',b,d],['Maps/*.tmj','Maps/placements.json','Maps/Emberfall_V4_Top.png','Maps/Collision.png','Maps/routes.json','Tiles/**/*'],['Maps/Emberfall_V4.tmj','Maps/Emberfall_V4_Top.png','Maps/Collision.png','Maps/routes.json','Tiles/tileset.tsj','Tiles/atlas.png'])
   step('benchmark',['reel.py','check',args.profile],['QA/performance.json','Demo/*.png'])
  if args.group in ('garden','all'):
   step('garden',['garden.py',str(args.seed)],['Nature/**/*','Terrain/**/*'],['Nature/Grove.blend','Nature/modules.json','Terrain/Terrain.blend','Terrain/Surface.glb','Terrain/Atlas.png','Terrain/Trail_5x5.glb'])
  if args.group in ('monsters','all'):
   step('monsters',['library.py','all'],['Monsters/**/*','QA/exports.json'])
  if args.group in ('movie','all'):
   step('frames',['reel.py','movie',str(args.width)],['Work/movie.json','Work/frames/*/*.png'])
   src=under(d,Path(read(d/'Work/movie.json')['folder']))
   if not shutil.which('ffmpeg'):
    print('PNG',src,'ffmpeg -framerate 30 -i %04d.png -c:v libx264 -pix_fmt yuv420p Emberfall_V4.mp4')
   else:step('encode',['ffmpeg','-y','-framerate','30','-i',src/'%04d.png','-c:v','libx264','-crf','15','-preset','veryfast','-pix_fmt','yuv420p','-movflags','+faststart',d/'Demo/Emberfall_V4.mp4'],['Demo/*.mp4'])
  print('Ready',d,list(steps))
def main():
 parser=argparse.ArgumentParser(description=__doc__)
 parser.add_argument('command',choices='status enable disable audit validate review preview build resume render'.split())
 parser.add_argument('--group',choices=['world','monsters','garden','movie','preview','all'],default='world')
 parser.add_argument('--profile',choices=['Balanced','Showcase'],default='Balanced')
 parser.add_argument('--seed',type=int,default=417)
 parser.add_argument('--width',type=int,default=1920,choices=[960,1920])
 parser.add_argument('--blender')
 a=parser.parse_args()
 if a.command in ('build','resume','render','preview'):
  if a.command=='render':a.group='movie'
  if a.command=='preview':a.group='preview'
  return create(a)
 with locks([CORE/'sessions'/'v4state'],task='graphics'):
  if a.command=='disable':write(STATE,{'enabled':False})
  active=read(STATE,{}).get('enabled',CORE!=R)
  if a.command in ('status','disable'):
   if active:
    p,_=product();print('V4',p/'catalog.json',p/'Demo/Emberfall_V4.blend')
   else:print('V4 disabled. V3.5 default.',G,'installed' if (ROOT/'manifest.json').exists() else 'optional')
   return
  p,b=product()
  if a.command=='review':
   print('Comparison',p/'Demo/Before_After.png','Video',p/'Demo/Emberfall_V4.mp4')
   return
  if a.command=='enable' and STATE.exists() and 'enabled' not in read(STATE):raise ValueError('Unexpected local state')
  audit(p,b)
  if a.command=='enable':write(STATE,{'enabled':True,'catalog':sha(p/'catalog.json')})
if __name__=='__main__':
 try:main()
 except Exception as e:sys.exit(str(e))
