"""Điểm vào V3. python -B GameAssetsV3/Scripts/main.py --help"""
import argparse,traceback
from pipeline import *
import packs
sys.dont_write_bytecode=True
def parse():
 p=argparse.ArgumentParser(description=__doc__)
 p.add_argument('--lab',action='store_true',help='Tests/Lab')
 p.add_argument('--serial',action='store_true',help='chẩn đoán tuần tự')
 p.add_argument('--blender')
 cmds=p.add_subparsers(dest='cmd',required=True)
 for cmd in 'doctor audit status scan batch build resume validate preview sprites export'.split():
  s=cmds.add_parser(cmd)
  if cmd in ('scan','batch'):s.add_argument('--new',action='store_true')
  elif cmd=='build':
   s.add_argument('--input',required=True);s.add_argument('--animations')
  elif cmd not in ('doctor','audit','status'):s.add_argument('--id',type=safe,required=True)
  if cmd=='batch':s.add_argument('--strict',action='store_true')
  if cmd in ('sprites','preview','export'):s.add_argument('--clips')
  if cmd=='sprites':
   s.add_argument('--directions',type=int,default=8,choices=[8,16])
   s.add_argument('--one-frame',action='store_true')
 return p.parse_args()
def batch(a,base):
 folder=(base if a.lab else R)/'Input';groups=scan(folder)
 if a.cmd=='build':
  path=under(folder,R/a.input)
  groups=[g for g in groups if any(Path(k)==path or Path(k).is_relative_to(path) for k in g['paths'])]
  if not groups:raise ValueError('Không có đầu vào phù hợp '+str(path))
  for g in groups:
   if a.animations:g['config']['clips']=a.animations
 errors=0;summary=[]
 for g in groups:
  try:
   state=status(base,g)
   if a.cmd=='scan' and a.new and state=='unchanged':continue
   if a.cmd!='scan':state=build(base,g)
   summary.append(dict(id=g['id'],status='built' if Path(state).is_absolute() else state))
   print(g['id'],state,g.get('duplicate',g.get('error','')))
   if state=='needs_analysis':print('Codex, xem ảnh và lập công thức cho',g['paths'][0])
   if state=='failed' or (state in ('duplicate','needs_analysis') and a.cmd=='build'):errors+=1
  except Exception as e:summary.append(dict(id=g["id"],status="failed"));print(g['id'],'failed',str(e));errors+=1
 if a.cmd=='batch':
  print(json.dumps(summary,ensure_ascii=False))
  if a.strict and any(r['status'] in ('needs_analysis','duplicate','failed') for r in summary):errors+=1
 if not groups:print('Không có ảnh mới')
 return int(bool(errors))
def reference(base,id):
 rec,ver=select(base,id)
 if not rec and base!=V:rec,ver=select(V,id)
 if not rec:
  b,assets=packs.layer()
  if id not in assets:raise ValueError('Unknown ID '+id)
  rec=assets[id];ver='v2'
 if ver!='v2':
  if not valid(rec):raise ValueError('stale '+id)
  root=R/rec['folder'];return root/'Blender'/(id+'.blend'),read(root/'animations.json',{}),rec
 src=next((b/f for f in reversed(rec['files']) if f.endswith('.blend')),None)
 if not src:raise ValueError('Thiếu BLEND')
 if id=='CrimsonKnight':return src,read(b/'Exports/animations.json'),rec
 data=read(src.parent/'metadata.json',{})
 anim=data.get('animations',data.get('actions',{}))
 if isinstance(anim,dict):anim=[dict(v,name=k) for k,v in anim.items()]
 rows=[]
 for c in anim:
  row=dict(c);row.update(start_frame=c['start'],end_frame=c['end'],fps=c.get('fps',30),loop=c.get('loop',False))
  if c.get('hit_window'):row.update(hit_start=c['hit_window'][0],hit_end=c['hit_window'][1])
  rows.append(row)
 return src,dict(character=id,animations=rows),rec
def operate(a,base):
 id=a.id;cmd=a.cmd
 if cmd=='resume':print(resume(base,id));return
 state=(base if a.lab else W)/'sessions'/id
 with locks([state],task=cmd,timeout=1800):
  src,meta,rec=reference(base,id)
  attempt=workspace(base,id,cmd,{src.name:sha(src)})
  print(rel(attempt),flush=True)
  try:
   out=attempt/'out';init(out);local=attempt/'inputs'/src.name;shutil.copyfile(src,local)
   if sha(src)!=sha(local):raise ValueError('stale')
   m=out/'animations.json';write(m,meta);dst=out/'Blender'/(id+'.blend')
   q=dict(source=str(local),output=str(out),id=id,animations=str(m))
   rows=meta.get('animations',[]);names=[c['name'] for c in rows]
   if cmd=='validate':
    if names:execute(out,dict(q,op='inspect',clips=names))
    elif 'folder' in rec:execute(out,dict(q,source=str(src),op='static'),'validate_prop.py')
    else:raise ValueError('Use audit for static pack entries')
    print('OK',id,len(names),'clip')
   else:
    clips=a.clips.split(',') if a.clips and a.clips not in ('all','*') else names
    if not names or set(clips)-set(names):raise ValueError('Check clips')
    if cmd=='export':
     execute(out,dict(q,op=cmd,clips=clips))
     print(out/'Models')
    else:
     cache=(base if a.lab else W)/'media'/id
     with locks([cache],task=cmd):
      print(render(cache,local,m,cmd,clips,getattr(a,'directions',8),'default',getattr(a,'one_frame',False)))
   mark(attempt,'verified',outputs=tree(out))
  except Exception as e:mark(attempt,'failed',error=str(e));raise
def main(a):
 if a.blender:os.environ['V3_BLENDER']=a.blender
 base=T/'Lab' if a.lab else V
 if a.cmd=='doctor':
  sys.path.insert(0,str(R/'Setup'))
  import doctor
  return doctor.main([])
 if a.cmd=='audit':
  b,assets=packs.layer()
  print('Verified V2',len(assets),'assets',len({n for r in assets.values() for n in r['files']+r['images']}),'paths')
  if (packs.ROOT/packs.EX).exists():print('Examples',packs.examples())
  return 0
 elif a.cmd=='status':
  with gate():print('locks',list(active()))
  for p in sorted((W/'runs').glob('*/plan.json')):
   for k,t in read(p)['tasks'].items():print(p.parent.name,k,t['role'],t['asset_id'],t['status'],t['dependencies'],t.get('error',''))
 elif a.cmd in ('scan','batch','build'):return batch(a,base)
 else:operate(a,base)
 return 0
if __name__=='__main__':
 for stream in [sys.stdout,sys.stderr]:stream.reconfigure(encoding='utf8')
 args=parse();code=1
 try:code=main(args)
 except (ValueError,FileNotFoundError,KeyError) as e:print('Error',e,file=sys.stderr)
 except Exception:traceback.print_exc()
 finally:write(V/'Logs'/(uuid.uuid4().hex+'.json'),dict(command=sys.argv,exit=code))
 sys.exit(code)
