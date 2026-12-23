"""Build an isolated original example with the build pipeline."""
from pathlib import Path
import argparse,sys,json
root=Path(__file__).resolve().parents[1]
studio=root/'GameAssetsV3'
sys.path.insert(0,str(studio/'Scripts'))
from control import locks,under
def run():
 p=argparse.ArgumentParser(description=__doc__)
 p.add_argument('--blender')
 args=p.parse_args()
 asset='coastal_beacon'
 lab=studio/'Tests/Lab'
 if args.blender:
  import os
  os.environ['V3_BLENDER']=args.blender
 from pipeline import build, execute, valid, select, workspace, mark, sha
 from scan import digest
 sample=root/'Examples/QuickStart/coastal_beacon.json'
 spec=json.loads(sample.read_text('utf8'))
 if spec.get('id')!=asset or spec.get('shape')!='beacon' or spec.get('recipe')!='prop':
  sys.exit('Expected the coastal beacon recipe')
 with locks([lab/'quickstart'],task='quickstart'):
  build(lab,dict(id=asset,kind='Items',config=spec,paths=[],images={},hash=digest(spec)))
  rec,_=select(lab,asset)
  if not rec or not valid(rec):sys.exit('Invalid build')
  check=workspace(lab,asset,'validate',{sample.name:sha(sample)})
  (check/'out/QA').mkdir()
  execute(check/'out',dict(op='static',source=str(root/rec['folder']/'Blender'/(asset+'.blend')),id=asset,output=str(check/'out')),'validate_prop.py')
  mark(check,'verified')
 a=json.loads((lab/'catalog.json').read_text('utf8'))['assets'][asset]
 out=root/a['versions'][a['current']]['folder']
 for k,ext in [('Renders','png'),('Blender','blend'),('Models','glb'),('Models','fbx')]:
  path=out/k/(asset+'.'+ext)
  if not path.is_file():sys.exit('Missing '+str(path))
  print(path)
 # Mirror the validated files as an immutable snapshot in the public output tree.
 from legacy import sha, write
 import tempfile, shutil, os
 dest = under(root,root/'Output/Items'/asset)
 files = {'preview.png':out/'Renders'/(asset+'.png'),
          'source.blend':out/'Blender'/(asset+'.blend'),
          'model.glb':out/'Models'/(asset+'.glb')}
 with locks([dest],task='quickstart-publish'):
  dest.mkdir(parents=True,exist_ok=True)
  hashes = {k:sha(v) for k,v in files.items()}
  metadata = dict(id=asset, mode='recipe', version='v001', clips=0, qa='validated',
                  source='Examples/QuickStart/coastal_beacon.json', sha256=hashes,
                  warnings=['Dựng theo công thức JSON của mẫu.'])
  folder = under(dest,dest/'v001')
  pointer = under(dest,dest/'current.json')
  current = dict(version='v001',folder='v001')
  if pointer.exists() and json.loads(pointer.read_text('utf8')) != current:
   sys.exit('Existing pointer differs, preserved '+str(pointer))
  if folder.exists():
   if (json.loads((folder/'metadata.json').read_text('utf8')) != metadata or
       any(sha(folder/k)!=h for k,h in hashes.items())):
    sys.exit('Existing output differs, preserved '+str(folder))
  else:
   with tempfile.TemporaryDirectory(dir=dest) as tmp:
    staging=Path(tmp)/'v001'
    staging.mkdir()
    for k,src in files.items():
     shutil.copyfile(src,staging/k)
     if sha(staging/k)!=hashes[k]:sys.exit('Copy failed '+k)
    write(staging/'metadata.json',metadata)
    staging.rename(folder)
  if not pointer.exists():write(pointer,current)
  for k in files:print(folder/k)
 if os.name=='nt' and os.environ.get('STUDIO_NONINTERACTIVE')!='1' and sys.stdin.isatty():
  try:os.startfile(folder)
  except OSError as exc:print('Mở thư mục thủ công',folder,exc)
if __name__=='__main__':run()
