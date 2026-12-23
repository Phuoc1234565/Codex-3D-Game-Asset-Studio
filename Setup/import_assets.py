"""Install a trusted local Studio ZIP or extracted package folder."""
from pathlib import Path
import sys,argparse
sys.path.insert(0,str(Path(__file__).resolve().parents[1]/'GameAssetsV3/Scripts'))
from packs import install,baseline,V,write,locks
if __name__=='__main__':
 p=argparse.ArgumentParser(description=__doc__)
 g=p.add_mutually_exclusive_group(required=True)
 g.add_argument('package',nargs='?')
 g.add_argument('--use-v2',type=Path,help='Verify and configure an existing GameAssetsV2 directory')
 a=p.parse_args()
 try:
  if a.use_v2:
   target=V/'Config/local.json'
   with locks([target],task='configure'):
    if target.exists():raise FileExistsError('Review Config/local.json first')
    write(target,{'v2':str(baseline(a.use_v2.resolve()))})
  else:install(a.package)
 except Exception as e:sys.exit('Install failed. '+str(e))
