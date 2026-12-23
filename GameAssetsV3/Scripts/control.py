"""OS leases, transactional publication and manifest checks. All paths local."""
from legacy import *
from contextlib import contextmanager
import sys,time,socket,re
if os.name=='nt':
 import msvcrt
elif os.name=='posix':
 import fcntl
else:
 raise RuntimeError("No process lock backend for this OS")
boot=uuid.uuid4().hex
L=W/'locks'
def safe(s):
 if not re.fullmatch(r'[\w-]{1,96}',s) or re.match('^(con|nul|aux|prn|lpt[0-9]|com[0-9])$',s,re.I):raise ValueError(s)
 return s
def under(root,p):
 p=Path(p).resolve()
 if not p.is_relative_to(root.resolve()):raise ValueError('outside '+str(p))
 return p
def key(p):
 resolved=under(R,p)
 # Existing parent names are canonicalised by resolve on Windows.
 # Test the actual volume for the first component still to be created.
 folder=resolved.parent
 while not folder.is_dir() and folder!=folder.parent:folder=folder.parent
 for ancestor in (folder,*folder.parents):
  if ancestor.name.swapcase()==ancestor.name:continue
  twin=ancestor.with_name(ancestor.name.swapcase())
  try:
   if ancestor.samefile(twin):return str(resolved).casefold()
   return str(resolved)
  except FileNotFoundError:return str(resolved)
  except OSError:break
 return os.path.normcase(str(resolved))
def conflict(a,b):return a==b or a.startswith(b+os.sep) or b.startswith(a+os.sep)
def take(f):
 try:
  f.seek(0)
  if os.name=='nt':msvcrt.locking(f.fileno(),msvcrt.LK_NBLCK,1)
  else:fcntl.flock(f.fileno(),fcntl.LOCK_EX|fcntl.LOCK_NB)
  return True
 except OSError:return False
@contextmanager
def gate():
 L.mkdir(parents=True,exist_ok=True)
 start=time.monotonic()
 with (L/'mutex').open('a+b') as f:
  while not take(f):
   if time.monotonic()-start>10:raise TimeoutError('blocked mutex')
   time.sleep(.04)
  yield
def active():
 for p in L.glob('*.lease'):
  under(L,p)
  with p.open('r+b') as f:
   if take(f):continue
   f.seek(1);yield json.loads(f.read())
@contextmanager
def locks(paths,run='install',task='main',timeout=40):
 keys=sorted(set(map(key,paths)));start=time.monotonic();token=uuid.uuid4().hex
 owner=dict(run_id=run,task_id=task,host=socket.gethostname(),pid=os.getpid(),launch=boot,token=token,paths=keys)
 path=L/(token+'.lease')
 f=None
 try:
  while True:
   with gate():
    if not any(conflict(a,b) for o in active() for a in keys for b in o['paths']):
     f=path.open('x+b');f.write(b'#'+json.dumps(dict(owner,updated=time.time())).encode());f.flush()
     if not take(f):raise TimeoutError('blocked')
     break
   if time.monotonic()-start>=timeout:raise TimeoutError('blocked '+str(keys))
   time.sleep(.15)
  yield owner
 finally:
  if f:
   with gate():
    f.close()
    if json.loads(path.read_bytes()[1:])['token']==token:path.unlink()
def tree(root):
 return {p.relative_to(root).as_posix():sha(under(root,p)) for p in sorted(root.rglob('*')) if p.is_file() and '__pycache__' not in p.parts}
def merge_names(groups):
 seen={}
 for group in groups:
  for name,digest in group.items():
   if re.search(r'\.\d{3}$',name) or (name in seen and seen[name]!=digest):raise ValueError('conflict '+name)
   seen[name]=digest
 return seen
def verify(task,result,d):
 for k in 'run_id task_id attempt role asset_id variant contract_version dependencies input_hashes'.split():
  if result.get(k)!=task[k]:raise ValueError('stale '+k)
 if result['status']!='submitted' or not result.get('tests') or not result.get('outputs'):raise ValueError('incomplete')
 for n,h in task['input_hashes'].items():
  if sha(under(d/'inputs',d/'inputs'/n))!=h:raise ValueError('stale '+n)
 for n,h in result['outputs'].items():
  if sha(under(d/'out',d/n))!=h:raise ValueError('invalid '+n)
def integrate(role,run):
 plan=W/'runs'/safe(run)/'plan.json'
 with locks([plan,V/'Scripts'/role],task=role):
  a=read(plan);t=a['tasks'][role];d=under(plan.parent/'tasks',R/t['write'])
  assert a['audit']=='verified' and d==plan.parent/'tasks'/role/str(t['attempt'])
  result=read(d/'result.json');verify(t,result,d)
  changes=[]
  for n,h in sorted(result['outputs'].items()):
   p=d/n
   if n.startswith("out/sample/"):continue
   target=under(V/'Scripts'/role,V/'Scripts'/p.relative_to(d/'out'))
   if p.suffix=='.py':compile(p.read_bytes(),str(p),'exec')
   if target.exists() and sha(target)!=h:raise ValueError('stale '+str(target))
   changes.append((p,target))
  for p,target in changes:
   if not target.exists():
    target.parent.mkdir(parents=True,exist_ok=True)
    with target.open('xb') as f:f.write(p.read_bytes())
  t.update(status='verified',result=rel(d/'result.json'));write(plan,a)
  print(role,len(changes))
def publish(journal,interrupt=False):
 j=read(journal);base=under(R,R/j['root']);target=under(base,base/j['dest']);stage=under(journal.parent,journal.parent/j['stage'])
 cat=under(R,R/j['catalog']);asset=safe(j['id']);version=safe(j['version'])
 with locks([target,base/'_ids'/asset],j.get('run','test'),'publish'):
  if j['status']=='published':return target
  if target.exists() and stage.exists():raise FileExistsError(target)
  if tree(stage if stage.exists() else target)!=j['hashes'] or not j['hashes']:raise ValueError('stale files')
  if stage.exists():
   target.parent.mkdir(parents=True,exist_ok=True);stage.rename(target)
  if interrupt:raise InterruptedError('staged')
  with locks([cat],j.get('run','test'),'catalog'):
   data=read(cat,dict(schema_version=3,assets={}))
   entry=data['assets'].setdefault(asset,{})
   versions=entry.setdefault('versions',{})
   if version in versions and versions[version]!=j['record']:raise ValueError('duplicate version')
   if entry.get('current') not in (j.get('previous'),version):raise ValueError('stale catalog')
   versions[version]=j['record'];entry.update(current=version)
   write(cat,data)
  j['status']='published';write(journal,j)
 return target
if __name__=='__main__':
 for role in sys.argv[2:]:integrate(role,sys.argv[1])
