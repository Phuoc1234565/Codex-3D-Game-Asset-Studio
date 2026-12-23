"""Local, immutable optional packs. Catalog layers never replace user entries."""
from control import *
import stat,zipfile,tempfile
BASE='Emberfall-V2-Assets'
EX='Studio-V3-Examples'
GRAPHICS='Emberfall-V4-Graphics'
ROOT=R/'Packs'
PIN=V/'Config/packs.json'
def need(name):
 return FileNotFoundError(f'Missing or invalid Packs/{name}/manifest.json. Run python Setup/import_assets.py "{name}.zip" with a trusted local copy.')
def check(ok,msg):
 if not ok:raise ValueError(msg)
def clean(name):
 parts=name.split('/')
 check(len(name)<=225 and all(s and s not in ('.','..') and not s.endswith((' ','.')) and not re.search(r'[\\:*?"<>|\x00-\x1f]',s) and not re.fullmatch(r'(?i)con|aux|prn|nul|com\d|lpt\d',s.split('.')[0]) for s in parts),'Invalid pack path')
 return name
def parse(raw):
 m=json.loads(raw);name=m['name']
 pin=read(PIN,{})
 check(name in (BASE,EX,GRAPHICS) and m['version']==('4.0.0-rc.1' if name==GRAPHICS else '3.5.0-rc.1'),'Unsupported package/version')
 check(hashlib.sha256(raw).hexdigest()==pin.get(name),'Manifest checksum mismatch')
 check(m['requires']==([BASE] if name in (EX,GRAPHICS) else []),'Dependencies')
 return m
def local(root,n):
 p=root/clean(n)
 check(p.resolve()==p and p.is_file(),'Missing or linked '+n)
 return p
def verify_pack(root,name):
 if root.resolve()!=root or not (root/'manifest.json').is_file():raise need(name)
 m=parse(local(root,'manifest.json').read_bytes())
 check(m['name']==name,'Package identity')
 for n,r in m['files'].items():
  p=local(root,n)
  check(p.stat().st_size==r['bytes'] and sha(p)==r['sha256'],'Checksum mismatch '+n)
 return m
def baseline(folder):
 expected=read(V/'Config/v2_files.json')
 for n,h in expected.items():
  check(sha(local(folder,n))==h,'Invalid V2 file '+n)
 return folder
def v2():
 cfg=read(V/'Config/local.json',{})
 if cfg.get('v2'):
  return baseline(Path(cfg['v2']).expanduser().resolve())
 verify_pack(ROOT/BASE,BASE)
 return ROOT/BASE/'GameAssetsV2'
def examples():
 v2();verify_pack(ROOT/EX,EX)
 return ROOT/EX
def layer():
 b=v2();assets=read(b/'catalog.json')['assets']
 check(set(assets)==set(read(V/'Config/v2_ids.json')),'Invalid catalog')
 for id,a in assets.items():
  for n in a['files']+a['images']:local(b,n)
 return b,assets
def install(source):
 source=Path(source).absolute()
 check(not source.is_symlink(),'Linked input')
 source=source.resolve()
 check(ROOT.resolve()==ROOT,'Linked Packs')
 ROOT.mkdir(exist_ok=True)
 with locks([ROOT],task='import',timeout=120):
  with __import__('contextlib').ExitStack() as stack:
   if source.is_file():
    z=stack.enter_context(zipfile.ZipFile(source))
    names=[]
    for i in z.infolist():
     check(not i.is_dir() and not i.flag_bits&1 and stat.S_IFMT(i.external_attr>>16) in (0,stat.S_IFREG) and i.orig_filename==i.filename,'Invalid entry')
     names.append(clean(i.filename))
    check(len(names)==len(set(n.casefold() for n in names)),'Duplicate path')
    size=lambda n:z.getinfo(n).file_size
    op=z.open
   else:
    names=[]
    for p in source.rglob('*'):
     check(not p.is_symlink() and p.resolve()==p,'Linked input')
     if p.is_file():names.append(clean(p.relative_to(source).as_posix()))
    size=lambda n:local(source,n).stat().st_size
    op=lambda n:local(source,n).open('rb')
   check('manifest.json' in names and size('manifest.json')<2**20,'Missing or oversized manifest')
   with op('manifest.json') as f:raw=f.read()
   m=parse(raw);name=m['name'];dest=ROOT/name
   check(set(names)==set(m['files'])|{'manifest.json'},'Unexpected or missing files')
   for n,r in m['files'].items():check(size(n)==r['bytes'],'Size mismatch '+n)
   if m['requires']:v2()
   check(dest.resolve()==dest,'Linked destination')
   with tempfile.TemporaryDirectory(dir=ROOT) as tmp:
    stage=Path(tmp)/name;stage.mkdir()
    (stage/'manifest.json').write_bytes(raw)
    for n,r in m['files'].items():
     dst=under(stage,stage/n);dst.parent.mkdir(parents=True,exist_ok=True)
     with op(n) as src,dst.open('xb') as f:shutil.copyfileobj(src,f)
     check(sha(dst)==r['sha256'],'Checksum mismatch '+n)
    if dest.exists():verify_pack(dest,name)
    else:stage.rename(dest)
    print(name,len(m['files']),dest)
