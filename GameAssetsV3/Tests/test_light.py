"""Standalone smoke test. Run with Python 3.11 and Pillow, without Blender."""
from pathlib import Path
import json
import sys
import uuid
from PIL import Image

studio = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(studio / 'Scripts'))
import races
from scan import scan, find_image
from control import sha, write, read, locks


def expect_error(fn):
    try:
        fn()
    except ValueError as exc:
        return str(exc)
    raise AssertionError('Unexpected success')


def run():
    if not __debug__:
        raise RuntimeError('Run with assertions enabled')
    directory = studio / 'Work' / 'checks' / uuid.uuid4().hex[:10]
    root = directory / 'Input'
    folder = root / 'Items' / 'Đá lam'
    folder.mkdir(parents=True)
    for name, color, fmt in [('front.WEBP.PNG', 'blue', 'PNG'), ('side.JPEG', 'green', 'JPEG')]:
        Image.new('RGB', (7, 9), color).save(folder / name, fmt)
    write(folder / 'item.json', {'recipe':'prop', 'id':'stone'})
    front = folder / 'front.WEBP.PNG'
    assert find_image(root, name='Đá lam') == front
    groups = scan(root)
    assert len(groups) == 1 and groups[0]['id'] == 'stone'
    assert groups[0]['formats'] == {'front.WEBP.PNG':'PNG', 'side.JPEG':'JPEG'}
    assert groups[0]['views'] == {'front':front.name, 'side':'side.JPEG'}
    assert groups[0]['images'][front.name] == sha(front)
    (folder.parent / 'broken.png').write_bytes(b'bad')
    duplicate = folder.parent / 'copy'
    duplicate.mkdir()
    for p in (front, folder / 'side.JPEG'):
        (duplicate / p.name).write_bytes(p.read_bytes())
    a = folder.parent / 'Binh.webp'
    b = root / 'Weapons' / 'Binh.jpg'
    b.parent.mkdir()
    Image.new('RGB', (5, 8), 'gold').save(a)
    Image.new('RGB', (6, 9), 'red').save(b)
    groups = scan(root)
    assert len(groups) == 5
    assert sum('duplicate' in g for g in groups) == 1
    assert sum('error' in g for g in groups) == 3
    assert all('error' in g for g in groups if g['id'] in ('broken','Binh'))
    ambiguity = expect_error(lambda:find_image(root, name='Binh'))
    assert a.name in ambiguity and b.name in ambiguity
    write(root / 'manifest.json', {'image':'Items/Binh.webp'})
    assert find_image(root, manifest='manifest.json') == a
    assert find_image(root, explicit=b, manifest='manifest.json') == b
    expect_error(lambda:find_image(root, explicit='../outside.png'))
    write(directory / 'scan.json', groups)
    # The original concurrency suite writes its QA note under races.V.
    # Redirect that note to this run without changing live project state.
    original = races.V
    try:
        races.V = directory
        with locks([directory / 'evidence'],task='test_light'):
            races.run(directory / 'races')
    finally:
        races.V = original
    results = read(directory / 'races/checks.json')
    assert results['resume'] == 'v002'
    assert sorted(results['sameVersion']) == ['blocked','published']
    print('PASS', directory)


if __name__ == '__main__':
    run()
