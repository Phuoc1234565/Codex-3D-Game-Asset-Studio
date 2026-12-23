"""Create a portable embossed image badge in a caller-owned staging folder."""
import hashlib
import json
from pathlib import Path
import subprocess
import sys
import tempfile

from PIL import Image, ImageOps


def build(image: Path, out: Path) -> dict:
    image, out = Path(image).resolve(), Path(out).resolve()
    scripts = Path(__file__).resolve().parents[1] / 'GameAssetsV3' / 'Scripts'
    if str(scripts) not in sys.path:
        sys.path.insert(0, str(scripts))
    import legacy
    blender = str(legacy.blender())
    worker = Path(__file__).with_name('badge_blender.py').resolve()

    def invoke(*args):
        result = subprocess.run(
            [blender, '-b','-t','4', '--factory-startup', '--disable-autoexec',
             '--python-exit-code', '29', '--python', str(worker), '--', *map(str, args)],
            cwd=out, stdout=subprocess.PIPE, stderr=subprocess.STDOUT,
            encoding='utf-8', errors='replace', timeout=360)
        if result.returncode:
            raise RuntimeError(f'Blender badge {args[0]} ({result.returncode})\n{result.stdout[-3000:]}')

    with tempfile.TemporaryDirectory(dir=out) as tmp:
        art = Path(tmp) / 'Artwork.png'
        with Image.open(image) as src:
            if src.width * src.height > 40_000_000:
                raise ValueError('Image exceeds 40 megapixels')
            photo = ImageOps.exif_transpose(src).convert('RGBA')
        photo.thumbnail((1024, 1024), Image.Resampling.LANCZOS)
        # A full rectangular enamel inset preserves all four corners and aspect.
        canvas = Image.new('RGB', photo.size, '#12273e')
        canvas.paste(photo, mask=photo.getchannel('A'))
        canvas.save(art)
        expected = hashlib.sha256(canvas.tobytes()).hexdigest()
        invoke('make', out, art)
    # Deliberately remove the prepared PNG before launching an independent process.
    invoke('probe', out, expected, out / 'qa.json')
    qa = json.loads((out / 'qa.json').read_text(encoding='utf-8'))
    if qa.get('ok') is not True or qa['texture_sha256'] != expected:
        raise RuntimeError('Badge validation failed')
    with Image.open(out / 'preview.png') as preview:
        if preview.size != (768, 768) or max(b-a for a,b in preview.convert('RGB').getextrema()) < 15:
            raise ValueError('Empty or invalid badge preview')
    return qa
