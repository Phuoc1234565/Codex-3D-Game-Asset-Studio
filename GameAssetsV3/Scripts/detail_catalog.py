"""Detail registry shared by Python CLI, Studio and Blender. No imports from user data."""
from pathlib import Path
import json
import re

VERSION = '4.6.0-rc.3'
S = Path(__file__).resolve().parent
CONTRACT = json.loads((S.parent/'Config/contracts/v3.json').read_text('utf8'))
OPTIONS = {
    'variant': {'mage':['Pháp sư','Mage'],'ranger':['Du hiệp','Ranger'],'archer':['Cung thủ elf','Elf archer']},
    'profession': {'mage':['Pháp sư','Mage'],'warrior':['Kiếm sĩ','Warrior'],'archer':['Cung thủ','Archer']},
    'weapon': {'staff':['Pháp trượng','Staff'],'greatsword':['Đại kiếm','Greatsword'],'bow':['Cung dài','Longbow']},
    'body': {'classic':['Cân đối','Classic'],'slender':['Thanh mảnh','Slender']},
    'face': {'round':['Tròn','Round'],'tapered':['Cằm thon','Tapered']},
    'ears': {'human':['Người','Human'],'elf':['Elf','Elf']},
    'hair': {'classic':['Nhiều lớp','Layered'],'tied':['Buộc cao','Tied'],'short':['Ngắn','Short']},
    'bangs': {'parted':['Rẽ ngôi','Parted'],'swept':['Mái lệch','Swept']},
    'eyes': {'round':['Tròn','Round'],'almond':['Hạnh nhân','Almond']},
    'outfit': {'robe':['Áo pháp sư','Robe'],'scout':['Áo du hiệp','Scout coat'],'leather':['Giáp da','Leather']},
}
CLIPS = ['Idle','Walk','Run','Jump','Attack_01','Attack_02','Attack_03']
if not set(CLIPS)<=set(CONTRACT['actions']) or CONTRACT['fps']!=30:
    raise RuntimeError('Action contract mismatch')
PAIRS = {'mage':{'staff':CLIPS}, 'warrior':{'greatsword':CLIPS}, 'archer':{'bow':CLIPS}}
WEAPONS = {'staff':'fantasy','greatsword':'fantasy','bow':'bow'}
DYES = 'shaft leather piping bronze gold gilt enamel abyss sea reef spark edge steel fuller'.split()
CHAR_LIMITS = dict(head=(.8,1.12),eyes=(.84,1.08),hair_length=(.65,1.32),brim=(.84,1.16),
                   robe_length=(.65,1.12),ear_length=(.6,1.4))
WEAPON_LIMITS = dict(weapon_width=(.75,1.25),weapon_length=(.8,1.2))
SIZE = dict(height_m=(.8,2.4),build_scale=(.8,1.25))
PRESETS = {}
def register(name,role,weapon,outfit,colors,**style):
    default = dict(body='classic',face='round',ears='human',hair='classic',bangs='parted',eyes='round')
    PRESETS[name] = dict(default|style,variant=name,profession=role,weapon=weapon,outfit=outfit,
                         palette=colors.split(),clips=['Idle','Walk'])

register('mage','mage','staff','robe','#283475 #674BAF #EDB450 #32BEDD #B57838 #FFBD97')
register('ranger','warrior','greatsword','scout','#113D47 #237C68 #CD8941 #78DBAE #362942 #D49378')
register('archer','archer','bow','leather','#163948 #287871 #E9B463 #5BE4CB #CFDDF4 #FFCAAB',
         body='slender',face='tapered',ears='elf',hair='tied',bangs='swept',eyes='almond')
CATALOG = dict(version=VERSION, options=OPTIONS, presets=PRESETS, pairs=PAIRS, shape=CHAR_LIMITS,
               weapon_shape=WEAPON_LIMITS,weapon_colors=DYES, size=SIZE)
CHAR_FIELDS = set(OPTIONS)|{'shape','palette','clips',*SIZE}
WEAPON_FIELDS = {'weapon','weapon_shape','weapon_colors'}

def require(ok, message):
    if not ok:
        raise ValueError(message)

def choice(k, v):
    require(isinstance(v,str) and v in OPTIONS[k],k+' ∈ '+', '.join(OPTIONS[k]))
    return v

def preset(mode,variant='mage',weapon=None):
    require(mode in ('detail','fantasy'),'mode')
    if mode=='fantasy':
        return dict(recipe='faceted_sword',quality='detail',weapon=choice('weapon','staff' if weapon is None else weapon))
    c = {k:list(v) if isinstance(v,list) else v for k,v in PRESETS[choice('variant',variant)].items()}
    if weapon is not None:
        c['weapon']=choice('weapon',weapon)
        # RC2 clients specify a costume and a weapon but omit the role.
        matches=[role for role,types in PAIRS.items() if weapon in types]
        require(len(matches)==1,'Chọn profession cho '+weapon)
        c['profession']=matches[0]
    return dict(c,recipe='humanoid',quality='detail',sprites=[])

def bounded(k,v,bounds):
    lo,hi=bounds
    require(type(v) in (int,float) and lo<=v<=hi,f'{k} ∈ [{lo}, {hi}]')

def color(v):
    return isinstance(v,str) and re.fullmatch('#[0-9a-fA-F]{6}',v) is not None

def validate_pair(c):
    """Normalize in place. Also called by build and reclip before any mesh changes."""
    require(isinstance(c,dict) and c.get('quality')=='detail','quality')
    human=c.get('recipe')=='humanoid'
    require(human or c.get('recipe')=='faceted_sword','recipe')
    keys={'recipe','id','quality','reference_analysis'}|WEAPON_FIELDS
    if human:
        keys.update(CHAR_FIELDS|{'sprites'})
    require(not set(c)-keys,'Trường không hỗ trợ '+', '.join(map(str,set(c)-keys)))
    ref=c.get('reference_analysis',{})
    require(isinstance(ref,dict) and all(isinstance(v,str) for v in ref.values())
            and not set(ref)&(keys|{'head_scale','cape','hat','reference_pose','builder'}),'reference_analysis')
    if 'weapon' in c:
        choice('weapon',c['weapon'])
    if human and 'profession' in c:
        role=choice('profession',c['profession'])
        c.setdefault('weapon',next(iter(PAIRS[role])))
    defaults=preset('detail' if human else 'fantasy',c.get('variant','mage'),c.get('weapon'))
    for k,v in defaults.items():
        c.setdefault(k,v)
    if human:
        for k in OPTIONS:
            choice(k,c[k])
        weapons=PAIRS[c['profession']]
        require(c['weapon'] in weapons, f"{c['profession']} + {c['weapon']} chưa hỗ trợ. Chọn "+', '.join(weapons))
        allowed=weapons[c['weapon']]
        clips=c['clips']
        require(isinstance(clips,list) and 1<=len(clips)<=len(allowed)
                and all(isinstance(n,str) and n in allowed for n in clips)
                and len(set(clips))==len(clips),'clips ∈ '+', '.join(allowed)+' (không trùng)')
        require(c['sprites']==[],'sprites')
        require(isinstance(c['palette'],list) and len(c['palette'])==6 and all(map(color,c['palette'])),'palette')
        for k in SIZE:
            if k in c: bounded(k,c[k],SIZE[k])
    dyes=c.get('weapon_colors',{})
    require(isinstance(dyes,dict) and set(dyes)<=set(DYES) and all(map(color,dyes.values())),'weapon_colors')
    for field,limits in [('shape',CHAR_LIMITS),('weapon_shape',WEAPON_LIMITS)]:
        values=c.get(field,{})
        require(isinstance(values,dict) and set(values)<=set(limits),field)
        for k,v in values.items():
            bounded(k,v,limits[k])
    if 'ear_length' in c.get('shape',{}):
        require(c.get('ears')=='elf','ear_length cần ears = elf')
    return c

def describe(character):
    choices = dict(weapon=list(WEAPONS),weapon_shape=WEAPON_LIMITS,weapon_colors=DYES)
    if character:
        choices.update(options={k:list(v) for k,v in OPTIONS.items()},pairs=PAIRS,shape=CHAR_LIMITS,
                       size=SIZE,palette='6 × #RRGGBB',presets=PRESETS)
    return json.dumps(dict(quality='detail',recipe='humanoid' if character else 'faceted_sword',**choices),
                       ensure_ascii=False,separators=(',',':'))

def weapon_module(kind):
    # Explicit imports only. Uploads never specify a module path.
    module=WEAPONS[choice('weapon',kind)]
    if module=='bow':
        from modeling import bow
        return bow
    if module=='fantasy':
        from modeling import fantasy
        return fantasy
    raise ValueError('Thiếu module cho '+kind)
