"""Run from the release root with .venv/Scripts/python.exe -B Tests/test_detail.py"""
import json
from pathlib import Path
import sys
import unittest
from itertools import product
root = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(root/'Setup'))
import queue45 as q
from detail_catalog import CLIPS, preset, validate_pair
from pipeline import signature

def config(**fields):
    return q.validate(dict(recipe='humanoid',quality='detail')|fields,'Characters')

class Detail(unittest.TestCase):
    def test_legacy(self):
        for v,w in product(('mage','ranger'), ('staff','greatsword')):
            c=config(variant=v,weapon=w)
            self.assertEqual(c,preset('detail',v,w))
            self.assertEqual(c['clips'],['Idle','Walk'])
            self.assertEqual(c['profession'],'mage' if w=='staff' else 'warrior')
            self.assertEqual(config(variant=v,weapon=w,clips=['Run'])['clips'],['Run'])
    def test_clips(self):
        for role, weapons in q.CATALOG['pairs'].items():
            for w,names in weapons.items():
                self.assertEqual(names,CLIPS)
                for mask in range(1,1<<len(names)):
                    clips=[c for i,c in enumerate(names) if mask & (1<<i)]
                    c=config(profession=role,weapon=w,clips=clips)
                    self.assertEqual(c['profession'],role)
                    self.assertEqual(c['clips'],clips)
    def test_parameters(self):
        for field in ['shape','weapon_shape','size']:
            for k,(lo,hi) in q.CATALOG[field].items():
                for v in [lo,hi,lo-.0001,hi+.0001,True,None,'1',float('nan'),float('inf'),-float('inf'),{},[]]:
                    params={k:v}
                    if field!='size':params={field:params}
                    if type(v) in (float,int) and lo<=v<=hi:
                        config(variant='archer',outfit='robe',**params)
                    else:
                        with self.subTest(k=k,v=v), self.assertRaises(ValueError):
                            config(variant='archer',outfit='robe',**params)
    def test_invalid(self):
        cases=[dict(clips=n) for n in [None,True,[],['Idle']*8,['Run','Run'],'Walk',['Fly'],[[]],[3],['Run',False]]]
        cases += [dict(weapon='bow',profession='mage'),dict(profession='archer',weapon='staff'),
                  dict(variant='orc'),dict(weapon=None),dict(shape={'ear_length':1}),dict(shape={'scale':1}),
                  dict(hair=['short']),dict(eyes='Blink'),dict(palette=['#123']*6),dict(sprites=['Idle']),
                  dict(reference_analysis={'builder':'demo'}),dict(reference_analysis={'eyes':'almond'}),
                  dict(weapon_colors={'steel':'123'}),dict(code='print(42)'),dict(module='x.py')]
        for fields in cases:
            with self.subTest(fields=fields), self.assertRaises(ValueError):
                config(**fields)
        with self.assertRaisesRegex(ValueError,'archer .*staff.*bow'):
            config(profession='archer',weapon='staff')
        self.assertEqual(config(profession='archer')['weapon'],'bow')
        self.assertEqual(config(variant='archer',profession='mage')['profession'],'mage')
    def test_sources(self):
        c=config(variant='archer')
        sig=lambda x:signature(dict(config=x,hash='same'))
        self.assertEqual(sig(c),sig(c|dict(clips=CLIPS)))
        self.assertNotEqual(sig(c),sig(c|dict(ears='human')))
        deps=set(Path(k).name for k in q.builder_sources(c))
        self.assertTrue({'bow.py','detail_catalog.py','build.py','character.py','transport.py','v3.json','worker.py'}<=deps)
        self.assertEqual(q.C['studio'],q.CATALOG['version'])
        self.assertEqual(json.loads((root/'Studio/package.json').read_text('utf8'))['version'],q.C['studio'])
        self.assertIn('bow',q.describe(False))
        self.assertIn('ear_length',q.describe(True))
        self.assertNotIn('profession',q.describe(False))

if __name__=='__main__':
    unittest.main(verbosity=2)
