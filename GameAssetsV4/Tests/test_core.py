"""Run using python -B GameAssetsV4/Tests/test_core.py."""
from pathlib import Path
import json, subprocess, sys
root=Path(__file__).resolve().parents[2]
pins=json.loads((root/'GameAssetsV3/Config/packs.json').read_text('utf8'))
assert all(len(pins[k])==64 for k in ('Emberfall-V2-Assets','Studio-V3-Examples','Emberfall-V4-Graphics'))
for cmd in (['GameAssetsV3/Scripts/main.py','--help'],['GameAssetsV4/Scripts/main.py','status']):
    subprocess.run([sys.executable,'-B',*cmd],cwd=root,check=True)

import zipfile
from pathlib import Path
cli='GameAssetsV4/Scripts/main.py'
subprocess.run([sys.executable,'-B',cli,'--help'],cwd=root,check=True)
for state in (root/'GameAssetsV4/Work/builds').glob('*/state.json'):
    build=json.loads(state.read_text('utf8'))
    steps=build['steps']
    if 'tiled' in steps:
        assert {'Maps/Collision.png','Maps/Emberfall_V4_Top.png','Maps/routes.json'}<=steps['tiled'].keys()
    if 'garden' in steps:
        assert 'Terrain/Surface.glb' in steps['garden'] and 'world' in steps
    if 'benchmark' in steps:
        profile=build['spec']['profile']
        report=json.loads((state.parent/'QA/performance.json').read_text('utf8'))
        assert profile==report['profile'] and profile in report and report['same_pose_camera']
