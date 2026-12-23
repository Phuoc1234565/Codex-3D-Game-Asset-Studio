"""Local Windows entry points. Bootstrap uses the standard library only."""
import argparse
import os
from pathlib import Path
import subprocess
import sys

ROOT = Path(__file__).resolve().parents[1]
VENV = ROOT / '.venv'
PYTHON = VENV / 'Scripts/python.exe'
GROUPS = 'Characters NPCs Monsters Equipment Weapons Items Tiles Environment Items/Badge'.split()


def setup():
    if not PYTHON.is_file():
        if VENV.exists(): raise RuntimeError('Incomplete .venv. Extract a fresh Core.')
        print('Tạo môi trường riêng tại', VENV, flush=True)
        subprocess.run([sys.executable, '-B', '-m', 'venv', VENV], check=True)
    if not (VENV / 'pyvenv.cfg').is_file():
        raise RuntimeError('Kiểm tra .venv và giải nén Core vào thư mục mới.')
    subprocess.run([PYTHON, '-B', '-c',
                    'import sys; sys.exit(int(sys.prefix == sys.base_prefix or sys.version_info < (3,11)))'],
                   check=True)
    pip = [PYTHON, '-B', '-m', 'pip', '--disable-pip-version-check', 'install',
           '--no-input', '--only-binary=:all:', '-r', ROOT / 'requirements.txt']
    wheels = os.getenv('STUDIO_WHEELHOUSE')
    if wheels:
        pip.extend(['--no-index', '--find-links', wheels])
    else:
        print('Lần đầu có thể cần mạng để cài Pillow. Cài ngoại tuyến bằng STUDIO_WHEELHOUSE.', flush=True)
    subprocess.run(pip, check=True)
    for base in ('Input', 'Output'):
        for group in GROUPS:
            (ROOT / base / group).mkdir(exist_ok=True, parents=True)


def main():
    os.chdir(ROOT)
    parser = argparse.ArgumentParser(allow_abbrev=False)
    parser.add_argument('action', choices=['setup','doctor','quickstart','start','generate'])
    parser.add_argument('--non-interactive', action='store_true')
    parser.add_argument('--blender')
    args, extra = parser.parse_known_args()
    if args.non_interactive:
        os.environ['STUDIO_NONINTERACTIVE'] = '1'
    if args.blender:
        os.environ['V3_BLENDER'] = str(Path(args.blender).resolve(strict=True))
    action = args.action
    if action == 'setup':
        setup()
        action = 'doctor'
    if action in ('start','generate'):
        script = 'queue45.py'
        extra.insert(0, 'watch' if action == 'start' else 'once')
    else:
        script = action + '.py'
    if not PYTHON.exists() and action != 'doctor':
        raise RuntimeError('Hãy chạy Setup.bat trước.')
    python = PYTHON if PYTHON.exists() else Path(sys.executable)
    cmd = [python, '-B', '-u', ROOT / 'Setup' / script, *extra]
    if action in ('start','generate') and Path(sys.prefix).resolve()!=VENV:
        raise RuntimeError('Kiểm tra .venv bằng Doctor.bat')
    try:
        if action in ('start','generate'):
            import runpy
            sys.argv = [str(cmd[3]), *extra]
            runpy.run_path(str(cmd[3]),run_name='__main__')
            return 0
        return subprocess.call(cmd)
    except KeyboardInterrupt:
        return 130


if __name__ == '__main__':
    try:
        sys.exit(main())
    except (OSError, RuntimeError, subprocess.CalledProcessError) as exc:
        print('Lỗi', exc, file=sys.stderr)
        print('Kiểm tra Python 3.11, quyền ghi và kết nối mạng hoặc STUDIO_WHEELHOUSE. Thử lại Setup.bat.', file=sys.stderr)
        sys.exit(1)
