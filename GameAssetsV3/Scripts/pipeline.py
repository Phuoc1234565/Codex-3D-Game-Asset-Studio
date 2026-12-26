from control import *
from scan import scan,digest
from trial import init,S,T

def execute(d,q,script='worker.py'):
 w=d.parent/'logs'/uuid.uuid4().hex[:6];w.mkdir(parents=True)
 p=w/'request.json';write(p,q)
 with locks([L/'blender'],d.parents[4].name if len(d.parents)>4 else d.name,q['op'],timeout=3600):
  launch(S/script,w,p)
 if script=='render/draw.py':subprocess.run([sys.executable,'-B',S/'render/pack.py',p],check=True)
def render(d,src,meta,mode,clips,directions,loadout,one=False):
 q=dict(id=read(meta).get('character'),source=str(src),animations=str(meta),mode=mode,op=mode,directions=directions,clips=clips,loadout=loadout,output=str(d),one_frame=one)
 from render.render_plan import prepare
 root,plan=prepare(q)
 print(mode,plan['estimate'],flush=True)
 execute(d,q,'render/draw.py')
 return root
def select(base,id):
 data=read(base/'catalog.json',{'assets':{}})['assets']
 a=data.get(id,{})
 return a.get('versions',{}).get(a.get('current'),{}),a.get('current')
def _detail_hashes(spec):
 from detail_catalog import WEAPONS
 paths=[S/'detail_catalog.py',S.parent/'Config/contracts/v3.json',S/'modeling'/(WEAPONS[spec['weapon']]+'.py')]
 if spec['recipe']=='humanoid':paths.append(S/'modeling/character.py')
 return [sha(p) for p in paths]
def signature(g):
 spec=g['config'];recipe=spec.get('recipe')
 parts={'humanoid':'modeling/build.py','faceted_sword':'weapon.py','tile':'world/build.py','prop':'world/build.py'}
 module=parts.get(recipe)
 return digest([g['hash'],{k:v for k,v in spec.items() if k not in ('directions','sprites','clips')},sha(S/module) if module else '',sha(S/'pipeline.py'),sha(S/'worker.py'),sha(S/'transport.py'),_detail_hashes(spec) if spec.get('quality')=='detail' else []])
def status(base,g):
 if g.get('error'):return 'failed'
 if 'duplicate' in g:return 'duplicate'
 rec,_=select(base,g['id'])
 if rec.get('signature')==signature(g) and rec.get('qa')=='checked':
  if rec.get('settings')==digest([g['config'],{p.name:sha(p) for p in (S/'render').glob('*.py')}]) and valid(rec):return 'unchanged'
  return 'refresh'
 return 'ready' if g['config'].get('recipe') in ('humanoid','faceted_sword','tile','prop') else 'needs_analysis'
def valid(rec):
 return bool(rec.get('hashes')) and all((R/rec['folder']/n).is_file() and sha(under(R,R/rec['folder']/n))==h for n,h in rec['hashes'].items())
def workspace(base,asset,cmd,inputs):
 run=uuid.uuid4().hex[:10];root=W/'runs'/run;d=root/'tasks'/cmd/'1'
 for n in ['inputs','tmp','logs','work','out']:(d/n).mkdir(parents=True)
 task=dict(run_id=run,task_id=cmd,asset_id=asset,role='main',attempt=1,variant=base.name,contract_version='3.0',input_hashes=inputs,dependencies=['audit'],write=rel(d),deliverables=cmd,resources='blender',tests=['verify'],status='running')
 write(root/'plan.json',dict(tasks={cmd:task}));return d
def mark(d,state,**args):
 p=d.parents[2]/'plan.json';plan=read(p);t=next(iter(plan['tasks'].values()))
 t.update(status=state,**args);write(p,plan);write(d/'result.json',dict(warnings=[],proposals=[],**t))
def build(base,g,interrupt=False):
 id=safe(g['id']);kind=safe(g['kind']);spec=dict(g['config'],id=id)
 if kind not in 'Characters NPCs Monsters Weapons Equipment Environment Items Tiles'.split():raise ValueError(kind)
 with locks([base/'jobs'/id],task='build'):
  state=status(base,g)
  if state not in ('ready','refresh'):return state
  rec,prev=select(base,id)
  if prev is None and id.casefold() in read(V/'Config/reserved.json',[]):raise ValueError('Reserved asset ID. Choose a unique id in item.json.')
  if prev=='v2':raise ValueError('ID V2 đã dùng, chỉ định ID mới')
  d=workspace(base,id,'build',g['images'])
  mark(d,'running',signature=signature(g),previous=prev)
  try:
   for p in map(Path,g['paths']):
    dst=d/'inputs'/p.name;shutil.copyfile(p,dst)
    if sha(dst)!=g['images'][p.name]:raise ValueError('stale')
   write(d/'work/job.json',g)
   return finish(base,d,g,rec,prev,interrupt)
  except Exception as e:mark(d,'failed',error=str(e));raise
def finish(base,d,g,rec,prev,interrupt=False):
 from PIL import Image
 id=safe(g['id']);kind=safe(g['kind']);spec=dict(g['config'],id=id)
 out=d/'out';init(out)
 version=f"v{int((prev or 'v000')[1:])+1:03}"
 src=out/'Blender'/(id+'.blend');meta=out/'animations.json'
 recipe=spec['recipe']
 write(out/'reference_analysis.json',dict(spec,images=g['images']))
 done=d/'work/geometry.json'
 if rec.get('signature')==signature(g) and valid(rec):
  for k in ['Blender','Models','Textures','Materials','QA','animations.json','world.json']+([] if recipe=='humanoid' else ['Renders']):
   p=R/rec['folder']/k
   if p.is_dir():shutil.copytree(p,out/k,dirs_exist_ok=True)
   elif p.exists():shutil.copy2(p,out/k)
 elif not (done.exists() and src.is_file() and sha(src)==read(done)['sha']):
  execute(out,dict(op=recipe,spec=spec,id=id,output=str(out)))
  write(done,dict(sha=sha(src)))
 geom=read(out/'QA/geometry.json');clips=[]
 if recipe=='humanoid':
  if rec.get('signature')==signature(g) and valid(rec) and spec.get('clips','full')!=read(R/rec['folder']/'reference_analysis.json').get('clips','full'):
   execute(out,dict(op='reclip',spec=spec,source=str(src),id=id,output=str(out)))
   for n in ['QA/check.json','Models/'+id+'.fbx','Models/'+id+'.glb']:(out/n).unlink(missing_ok=True)
   write(done,dict(sha=sha(src)))
  clips=[c['name'] for c in read(meta)['animations']]
  q=dict(id=id,source=str(src),output=str(out),clips=clips)
  if not (out/'QA/check.json').exists():execute(out,dict(q,op='inspect'))
  if not (out/'Models'/(id+'.fbx')).exists():execute(out,dict(q,op='export'))
  defaults=[n for n in ['Idle','Walk','Run','Attack_01','Jump'] if n in clips] or clips[:1]
  selected=spec.get('sprites',defaults)
  if isinstance(selected,str):selected=selected.split(',')
  if selected:render(out,src,meta,'sprites',selected,spec.get('directions',8),'default')
  if rec.get('signature')==signature(g) and valid(rec) and rec['clips']==clips:
   for n in ['Videos','Renders']:
    p=R/rec['folder']/n
    if p.is_dir():shutil.copytree(p,out/n,dirs_exist_ok=True)
  elif base==W/'inbox/cache':
   execute(out,dict(q,op='portrait'))
  else:render(out,src,meta,'preview',defaults,8,'default')
  write(out/'character.json',dict(spec,clips=clips,**geom))
 for ext in ('glb','fbx'):
  assert (out/'Models'/(id+'.'+ext)).stat().st_size>100
 assert src.stat().st_size>100 and geom['dimensions_m']
 previews=[p for p in (out/'Renders').rglob('*.png') if 'frames' not in p.parts]
 assert previews
 for p in previews:
  with Image.open(p) as im:im.verify()
 folder=(R if base==V else base)/'Output'/kind/id/version
 record=dict(geom,id=id,category=kind,source=g['hash'],version=version,folder=rel(folder),clips=clips,preview=previews[0].relative_to(out).as_posix(),signature=signature(g),settings=digest([g['config'],{p.name:sha(p) for p in (S/'render').glob('*.py')}]),qa='checked')
 write(out/'asset.json',record)
 write(out/'README.md','# '+id+' • '+version+'\n\nMở Blender/'+id+'.blend để chỉnh sửa. Dùng Models cho game. Trục Z lên, mặt trước −Y, kích thước theo mét trong asset.json. Xem giả định tại reference_analysis.json và kết quả kiểm tra tại QA. Chưa thử trong engine.\n')
 record['hashes']=tree(out)
 j=d/'txn.json'
 write(j,dict(root=rel(R if base==V else base),dest=str(folder.relative_to(R if base==V else base)),catalog=rel(base/'catalog.json'),id=id,version=version,record=record,hashes=record['hashes'],stage='out',previous=prev,status='verified',run=d.parents[2].name))
 mark(d,'verified',outputs=record['hashes'])
 target=publish(j,interrupt);mark(d,'published',folder=rel(target))
 return str(target)
def resume(base,id):
 for p in sorted((W/'runs').glob('*/tasks/*/1/result.json'),key=lambda p:p.stat().st_mtime,reverse=True):
  a=read(p)
  if a['asset_id']==id and a['variant']==base.name and a['task_id']=='build':
   d=p.parent
   if a['status']=='published':return a['folder']
   with locks([base/'jobs'/safe(id)],task='resume'):
    if (d/'txn.json').exists():target=publish(d/'txn.json');mark(d,'published',folder=rel(target));return str(target)
    g=read(d/'work/job.json')
    if not g or signature(g)!=a.get('signature') or a.get('previous')!=select(base,id)[1] or tree(d/'inputs')!=g['images']:raise ValueError('stale job, run build again')
    return finish(base,d,g,*select(base,id))
 raise ValueError('Không có job build để tiếp tục')
