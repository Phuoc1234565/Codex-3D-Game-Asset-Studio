"""Local Core dependency checks. Safe to invoke before installing Pillow."""
import argparse
import io
import json
import os
from pathlib import Path
import shutil
import subprocess
import sys
import tempfile

ROOT = Path(__file__).resolve().parents[1]
SCRIPTS = ROOT / 'GameAssetsV3' / 'Scripts'


def probe_blender(path):
    # Run the same interpreter, with its bundled NumPy, that executes the workers.
    sys.path.insert(0, str(SCRIPTS))
    import legacy
    from control import locks, L
    if path:
        os.environ['V3_BLENDER'] = path
    exe = legacy.blender()
    expr = ("import bpy,numpy; print('CORE_PROBE',bpy.app.version_string,"
            "'NumPy',numpy.__version__,flush=True)")
    with locks([L / 'blender'], task='doctor', timeout=120):
        p = subprocess.run([exe, '-b', '--factory-startup', '--disable-autoexec',
                            '-t', '1', '--python-exit-code', '1', '--python-expr', expr],
                           cwd=ROOT, capture_output=True, text=True, encoding='utf8',
                           errors='replace', timeout=90, check=True)
    line = next((s for s in p.stdout.splitlines() if s.startswith('CORE_PROBE ')), '')
    if not line:
        raise RuntimeError('Blender Python or bundled NumPy probe failed')
    print('Blender', line.split(' ', 1)[1], exe)
    if not line.startswith('CORE_PROBE 5.3.'):
        raise RuntimeError('Required Blender 5.3.x')


def probe_images():
    from PIL import Image, __version__
    for codec in ('PNG', 'JPEG', 'WEBP'):
        data = io.BytesIO()
        Image.new('RGB', (2, 2)).save(data, format=codec)
        with Image.open(data) as im:
            im.load()
            if im.format != codec:
                raise ValueError(codec)
    print('Pillow', __version__, 'PNG JPEG WEBP')


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--blender', help='Blender executable, before V3_BLENDER and PATH')
    args = parser.parse_args(argv)
    failures = []
    print('Python executable', sys.executable)
    print('Project', ROOT)
    if Path(sys.prefix).resolve() != ROOT / '.venv':
        failures.append('Chưa dùng .venv của Studio. Chạy Setup.bat rồi thử lại Doctor.bat.')
    for name in ('Input', 'Output'):
        path = ROOT / name
        print(name, path)
        try:
            if path.exists():
                with tempfile.TemporaryDirectory(dir=path) as trial:
                    (Path(trial) / 'probe').write_bytes(b'ok')
            else:
                print('Setup.bat sẽ tạo thư mục này.')
        except OSError as exc:
            failures.append(f'Kiểm tra quyền ghi {path} ({exc})')
    print('Python', sys.version.split()[0], 'venv' if sys.prefix != sys.base_prefix else 'system')
    if sys.version_info < (3, 11):
        failures.append('Install Python 3.11, then run Setup.bat')
    try:
        with tempfile.TemporaryDirectory(dir=ROOT) as folder:
            (Path(folder) / 'write').write_bytes(b'ok')
        free = shutil.disk_usage(ROOT).free
        print('Workspace writable, free GiB', round(free / (1 << 30), 2))
        if free < 512 * 1024**2:
            print('Warning, low free space for rendering')
    except OSError as exc:
        failures.append(f'Extract into a writable directory ({exc})')
    for fn, hint in [(probe_images, 'Run Setup.bat and use the project .venv'),
                     (lambda: probe_blender(args.blender), 'Install Blender 5.3 with NumPy and pass --blender or set V3_BLENDER')]:
        try:
            fn()
        except Exception as exc:
            failures.append(f'{hint} ({exc})')
    for tool in ('ffmpeg', 'ffprobe'):
        executable = shutil.which(tool)
        if executable:
            try:
                info = subprocess.check_output([executable, '-version'], timeout=10, text=True,
                                               encoding='utf8', errors='replace').splitlines()[0]
                print(tool, '(optional)', info.split(' Copyright')[0])
                continue
            except (OSError, subprocess.SubprocessError, IndexError):
                pass
        print(tool, 'unavailable (optional). Use PNG frames and metadata.')
    compiler=os.environ.get('FAST_CC') or shutil.which('clang') or shutil.which('gcc')
    print('QuickStart / Badge / JSON', 'check above' if failures else 'ready')
    print('Sprite & fast render (optional)', compiler or 'set FAST_CC to GCC or Clang')
    print('Watch checkpoint', ROOT / 'GameAssetsV3/Work/inbox/state.json')
    for pack in ('Emberfall-V2-Assets', 'Studio-V3-Examples','Emberfall-V4-Graphics'):
        manifest = ROOT / 'Packs' / pack / 'manifest.json'
        try:
            data = json.loads(manifest.read_text('utf-8-sig'))
            if not isinstance(data, dict):
                raise ValueError('Invalid manifest')
            print(pack, 'optional manifest present, use audit to verify assets')
        except (OSError, ValueError):
            print(pack, 'optional manifest missing or invalid', manifest.relative_to(ROOT),
                  'Use python Setup/import_assets.py --help')
    for failure in failures:
        print('FAIL', failure)
    print('Core', 'CHECK FAILED' if failures else 'OK')
    return int(bool(failures))


if __name__ == '__main__':
    raise SystemExit(main())
