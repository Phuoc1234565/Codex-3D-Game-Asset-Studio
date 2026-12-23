from pathlib import Path
import json,os,hashlib,shutil,subprocess,tempfile,uuid
V=Path(__file__).resolve().parents[1];R=V.parent;W=V/'Work'
# Optional libraries are resolved only by packs.py
def read(p,default=None):return json.loads(p.read_text('utf-8-sig')) if p.exists() else default
def write(p,v):
 p.parent.mkdir(exist_ok=True,parents=True);t=p.with_name(uuid.uuid4().hex+'.tmp')
 t.write_text(v if isinstance(v,str) else json.dumps(v,ensure_ascii=False,indent=2),'utf8');os.replace(t,p)
def sha(p):
 with p.open('rb') as f:return hashlib.file_digest(f,'sha256').hexdigest()
def rel(p):return p.relative_to(R).as_posix()
def blender():
 found=os.environ.get('V3_BLENDER') or read(V/'Config/local.json',{}).get('blender') or shutil.which('blender')
 if not found:
  parent=Path(os.environ.get('ProgramFiles','/opt'))/'Blender Foundation'
  found=next(iter(sorted(parent.glob('*/blender.exe'),reverse=True)),None)
 if not found:raise RuntimeError('Install Blender 5.3 or set V3_BLENDER')
 return str(Path(shutil.which(str(found)) or found).resolve(strict=True))
def launch(script,d,*args):
 d.mkdir(parents=True,exist_ok=True)
 tmp=d/'tmp';tmp.mkdir(exist_ok=True)
 env=dict(os.environ,TEMP=str(tmp),TMP=str(tmp),BLENDER_USER_CONFIG=str(tmp/'config'),BLENDER_USER_SCRIPTS=str(tmp/'scripts'),BLENDER_USER_DATAFILES=str(tmp/'data'),PYTHONDONTWRITEBYTECODE='1')
 with (d/(script.stem+'.log')).open('wb') as f:
  subprocess.run([blender(),'-b','--factory-startup','--disable-autoexec','-t','3','--python-exit-code','1','-P',script,'--',*args],env=env,stdout=f,stderr=subprocess.STDOUT,cwd=d,check=True,timeout=3600)
