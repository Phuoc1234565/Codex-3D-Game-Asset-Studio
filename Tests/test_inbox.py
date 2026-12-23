"""Run after Setup via .venv/Scripts/python.exe -B Tests/test_inbox.py"""
from pathlib import Path
import sys, json, tempfile, unittest
from unittest.mock import patch
root=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(root/'Setup'))
import queue45 as q

class Inbox(unittest.TestCase):
    def test_known_recipe(self):
        c=dict(recipe='humanoid',profession='healer',palette=['#012345']*5)
        self.assertEqual(q.validate(c,'Characters')['clips'],['Idle'])
        for changes in [{'script':'invalid'},{'height_m':100},{'clips':['../x']},{'recipe':'exec'}]:
            with self.assertRaises(ValueError):q.validate(c|changes,'Characters')

    def test_archive(self):
        with tempfile.TemporaryDirectory(dir=root) as d,patch.object(q,'OUT',Path(d)):
            file=q.OUT/'Errors/a.json'
            for message in ('old','new'):
                q.write(file,{'error':message})
                q.archive_error('a')
                self.assertFalse(file.exists())
            q.archive_error('a')
            self.assertEqual(sorted(q.read(p)['error'] for p in (file.parent/'Resolved').glob('a.*.json')),['new','old'])

    def test_grouping(self):
        with tempfile.TemporaryDirectory(dir=root) as d,patch.object(q,'IN',Path(d)):
            for name in ['Items/Badge/a.b.PNG','Characters/A/front.jpeg','Characters/A/side.WEBP',
                         'Characters/B/a.b.PNG','Items/tmp/temp.png','Items/.hidden.webp',
                         'Items/Output/path.jpg','Items/test.tmp.jpg','Items/ignored.exe']:
                p=q.IN/name
                p.parent.mkdir(exist_ok=True,parents=True)
                p.touch()
            jobs=q.groups()
            self.assertEqual(sorted(len(g['files']) for g in jobs.values()),[1,1,2])
            self.assertEqual(sum(g['badge'] for g in jobs.values()),1)

if __name__=='__main__':unittest.main()
