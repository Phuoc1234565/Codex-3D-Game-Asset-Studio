"""Persistent local image inbox. One lease per installation, one writer per asset."""
import argparse, os, sys, signal, time, re, uuid, json, shutil, stat
from pathlib import Path
from PIL import Image
ROOT=Path(__file__).resolve().parents[1]
S=ROOT/'GameAssetsV3/Scripts'
sys.path.insert(0,str(S))
from control import locks, L, W, read, write, sha, tree, safe, rel, under
from scan import _view, SKIP, IMAGES, digest, image_format
from pipeline import build, select, execute, valid
import badge

C=read(ROOT/'capabilities.json')
LIMIT=C['limits']
IN=ROOT/'Input'
OUT=ROOT/'Output'
Q=W/'inbox'
STOP=False

def local(path):
    if path.resolve()!=path or not path.is_relative_to(ROOT):
        raise ValueError('Liên kết ngoài vùng làm việc '+str(path))
    return path

def allowed(p):
    try:
        if SKIP.search(p.name) or re.search(r'\.(tmp|partial|part|crdownload)\.',p.name,re.I):
            return False
        if getattr(p.lstat(),'st_file_attributes',0)&(stat.FILE_ATTRIBUTE_HIDDEN|stat.FILE_ATTRIBUTE_REPARSE_POINT):
            return False
        return p.resolve()==p
    except OSError:
        return False

def groups():
    jobs={}
    for folder,dirs,files in os.walk(local(IN)):
        d=Path(folder)
        dirs[:]=[n for n in dirs if allowed(d/n) and (d!=IN or n in C['recipe'])]
        if d==IN: continue
        parts=d.relative_to(IN).parts
        printed=parts[:2]==('Items','Badge')
        for name in sorted(files):
            p=d/name
            if p.suffix.lower() not in IMAGES or not allowed(p): continue
            stem,view=_view(p)
            if printed or (len(parts)==1 and p.stem.lower()==view):
                stem,view=p.stem,''
            if not printed and len(parts)>1 and p.stem.lower()==view:
                stem=d.name
            token=(d/(name if not view else stem)).relative_to(IN).as_posix()
            label=re.sub(r'[^\w-]','_',stem)[:18] or 'image'
            key=label+'_'+digest([token.casefold(),bool(view)])[:12]
            g=jobs.setdefault(key,dict(kind=parts[0],badge=printed,files=[],side=d/(stem+'.json')))
            g['files'].append((p,view or 'main'))
            if len(parts)>1 and (d/'item.json').is_file() and not printed:
                g['side']=d/'item.json'
    return jobs

def check(ok,why):
    if not ok:raise ValueError(why)

from detail_catalog import (VERSION as GEOMETRY_VERSION, CHAR_LIMITS, WEAPON_LIMITS, DYES,
                            CATALOG, CHAR_FIELDS, WEAPON_FIELDS, WEAPONS, preset, describe,
                            validate_pair as detailed)

def builder_sources(c):
    # Include indirect dependencies and the executable recipe contract.
    files=[S/n for n in ('worker.py','transport.py','pipeline.py','validate_prop.py','control.py',
                         'scan.py','legacy.py','trial.py','detail_catalog.py')]
    files.extend([S.parent/'Config/contracts/v3.json',ROOT/'capabilities.json',Path(__file__)])
    files.append(S/dict(prop='world/build.py',tile='world/build.py',faceted_sword='weapon.py',
                        humanoid='modeling/build.py')[c['recipe']])
    if c.get('quality')=='detail':
        files.append(S/'modeling'/(WEAPONS[c['weapon']]+'.py'))
        if c['recipe']=='humanoid':
            files.append(S/'modeling/character.py')
    files.extend((S/'render').glob('*.py'))
    files.append(S.parent/'Config/reserved.json')
    return {rel(local(p)):sha(p) for p in files}

def validate(c,kind):
    check(isinstance(c,dict),'JSON cần là một đối tượng')
    recipe=c.get('recipe')
    check(isinstance(recipe,str) and recipe in C['recipe'][kind],'Kiểm tra recipe và thư mục trong capabilities.json. Thiếu module phù hợp, cần Codex phân tích.')
    common='recipe id palette reference_analysis'.split()
    keys=dict(humanoid='profession weapon clips sprites directions height_m build_scale head_scale cape hat hair',prop='shape decoration icon',tile='',faceted_sword='blade_length')
    if 'quality' not in c:
        check(not set(c)-set(common+keys[recipe].split()),'Trường JSON không hỗ trợ')
    else:check(c['quality']=='detail','quality')
    if 'id' in c:
        check(isinstance(c['id'],str),'id')
        safe(c['id'])
    ref=c.get('reference_analysis',{})
    check(isinstance(ref,dict) and all(isinstance(v,str) for v in ref.values()),'reference_analysis cần ghi chú dạng chữ')
    check(not set(ref).intersection(common+keys[recipe].split()+['reference_pose','quality','variant','weapon_shape','weapon_colors','shape','builder','weapon']),'Đặt tham số ở cấp ngoài JSON')
    if 'quality' in c:return detailed(c)
    colors=c.get('palette')
    check(isinstance(colors,list) and 5<=len(colors)<=6 and all(re.fullmatch('#[a-fA-F0-9]{6}',v) for v in colors),'palette cần 5–6 mã #RRGGBB')
    for k,lo,hi in [('height_m',.8,2.4),('build_scale',.8,1.25),('head_scale',.75,1.35),('blade_length',.3,1.6)]:
        if k in c:check(type(c[k]) in (int,float) and lo<=c[k]<=hi,k)
    for k in ('cape','hat','icon'):
        if k in c:check(type(c[k]) is bool,k)
    if recipe=='prop':
        check(c.get('shape','crate') in ('crate','tree','potion','beacon') and c.get('decoration','lantern')=='lantern','shape hoặc decoration')
    if recipe=='humanoid':
        roles=dict(mage='staff',healer='staff',warrior='sword',assassin='daggers',fighter='unarmed',tank='shield',lancer='spear')
        role=c.get('profession')
        check(isinstance(role,str) and role in roles and c.get('weapon',roles[role])==roles[role],'profession hoặc weapon chưa hỗ trợ')
        check(c.get('hair','short') in ('long','short'),'hair')
        clips=c.setdefault('clips',['Idle'])
        sprites=c.setdefault('sprites',[])
        check(isinstance(clips,list) and 1<=len(clips)<=38 and all(isinstance(n,str) for n in clips) and len(set(clips))==len(clips) and set(clips)<=set(read(S.parent/'Config/contracts/v3.json')['actions']),'clips')
        check(isinstance(sprites,list) and all(isinstance(n,str) for n in sprites) and len(set(sprites))==len(sprites) and set(sprites)<=set(clips) and c.get('directions',8) in (8,16),'sprites hoặc directions')
    return c

def snapshot(g):
    files=[p for p,v in g['files']]
    if g['files'] and not g['badge'] and g['side'].is_file():
        check(allowed(g['side']),'JSON là liên kết hoặc tệp ẩn')
        files.append(g['side'])
    result={}
    for p in files:
        check(allowed(p),'Đầu vào đã đổi')
        limit=LIMIT['json' if p.suffix.lower()=='.json' else 'bytes']
        check(0<p.stat().st_size<=limit,'Tệp trống hoặc quá lớn '+str(p))
        result[rel(p)]=sha(p)
    return result

def recipe(key,g,src,stage):
    c=g['config']
    base=Q/'cache'
    images={p.name:src[rel(p)] for p,v in g['files']}
    job=dict(id=key,kind=g['kind'],config=c,paths=[str(p) for p,v in g['files']],images=images,hash=digest([images,builder_sources(c),GEOMETRY_VERSION]))
    if c.get('sprites'):
        check(os.getenv('FAST_CC') or shutil.which('gcc') or shutil.which('clang'),'Sprite cần GCC hoặc Clang. Đặt FAST_CC hoặc dùng sprites rỗng.')
    before,_=select(base,key)
    from pipeline import signature
    g['geometry_action']='build'
    if before.get('signature')==signature(job) and valid(before):
        g['geometry_action']='reclip' if before['clips']!=c.get('clips',[]) else 'reuse'
    build(base,job)
    rec,_=select(base,key)
    check(rec and valid(rec),'Bản dựng chưa đạt QA')
    folder=under(base,ROOT/rec['folder'])
    blend=folder/'Blender'/(key+'.blend')
    if c['recipe']!='humanoid':
        test=stage.parent/'probe'
        (test/'QA').mkdir(parents=True)
        execute(test,dict(op='static',source=str(blend),output=str(test),id=key),'validate_prop.py')
        shutil.copyfile(test/'QA/static.json',stage/'qa.json')
    else:
        shutil.copyfile(folder/'QA/export.json',stage/'qa.json')
    for source,target in [(blend,'source.blend'),(folder/'Models'/(key+'.glb'),'model.glb'),(folder/rec['preview'],'preview.png')]:
        shutil.copyfile(source,stage/target)
    for n in ('Sprites','Textures','Models','animations.json','world.json','reference_analysis.json'):
        p=folder/n
        if p.is_file():shutil.copyfile(p,stage/n)
        elif p.is_dir() and n=='Models':shutil.copyfile(p/(key+'.fbx'),stage/'model.fbx')
        elif p.is_dir() and any(p.iterdir()):shutil.copytree(p,stage/n)
    return len(rec['clips'])

def perform(key,g,state,save,src,fp):
    dest=local(OUT/g['kind']/key)
    dest.mkdir(parents=True,exist_ok=True)
    pointer=local(dest/'current.json')
    old=read(pointer,{})
    versions=sorted((p for p in dest.iterdir() if re.fullmatch('v[0-9]+',p.name)),key=lambda p:int(p.name[1:]))
    if old:
        prior=old['version']
        check(re.fullmatch('v[0-9]+',prior) and old.get('folder')==prior,'current.json không hợp lệ')
        prior_meta=read(local(dest/prior/'metadata.json'))
        check(prior_meta and prior_meta.get('id')==key,'Đã có kết quả khác. Giữ nguyên và kiểm tra '+str(dest))
    if versions:
        latest=local(versions[-1])
        m=read(latest/'metadata.json',{})
        if m.get('id')==key and m.get('fingerprint')==fp and all(sha(local(latest/n))==h for n,h in m['sha256'].items()):
            write(pointer,dict(version=latest.name,folder=latest.name))
            return latest
    n=int(versions[-1].name[1:])+1 if versions else 1
    version=f'v{n:03}'
    work=Q/'jobs'/key/uuid.uuid4().hex[:8]
    stage=work/'out'
    stage.mkdir(parents=True)
    state.update(work=rel(work),status='running')
    save()
    print('Đang dựng',key,'ảnh in lên huy hiệu' if g['badge'] else g['config']['recipe'],flush=True)
    if g['badge']:
        p=g['files'][0][0]
        img=work/('input'+p.suffix)
        shutil.copyfile(p,img)
        check(sha(img)==src[rel(p)],'stale')
        with locks([L/'blender'],task='badge',timeout=600):
            badge.build(img,stage)
        clips=0
    else:clips=recipe(key,g,src,stage)
    with Image.open(stage/'preview.png') as im:im.verify()
    meta=dict(id=key,version=version,core=C['version'],fingerprint=fp,source=src,mode='ảnh in lên huy hiệu' if g['badge'] else 'recipe',
              config=g['config'],clips=clips,qa='validated',sha256=tree(stage),
              warnings=['Alpha trên nền xanh đậm'] if g['badge'] else ['Theo JSON, chưa đối chiếu ngoại hình bằng mắt'])
    if not g['badge']:
        cfg=g['config']
        modules=builder_sources(cfg)
        check(modules==g['modules'],'Module đã đổi, hãy chạy lại')
        meta.update(geometry_action=g.get('geometry_action'),builder_id=cfg['recipe']+'.'+cfg.get('quality','quick'),geometry_version=GEOMETRY_VERSION,
                    builder_sources=modules,parameters=cfg)
        if not g['files']:
            meta.update(mode='preset',warnings=[])
    write(stage/'metadata.json',meta)
    fresh=groups().get(key) if g['files'] else g
    if not fresh or snapshot(fresh)!=src:
        raise InterruptedError('Đầu vào đã đổi, chờ ổn định')
    check(read(pointer,{})==old,'current.json đã thay đổi')
    stage.rename(dest/version)
    write(pointer,dict(version=version,folder=version))
    return dest/version

def build_preset(key,kind,c):
    safe(key)
    c=validate(dict(c),kind)
    modules=builder_sources(c)
    g=dict(files=[],side=Q/'unused',badge=False,kind=kind,config=c,modules=modules)
    fp=digest([GEOMETRY_VERSION,c,modules,sha(Path(__file__))])
    with locks([OUT/kind/key],task='studio-preset',timeout=3600):
        return perform(key,g,{},lambda:None,{},fp)

def archive_error(key):
    try:
        report=local(OUT/'Errors'/(key+'.json'))
        if report.is_file():
            history=local(report.parent/'Resolved')
            history.mkdir(exist_ok=True)
            report.rename(history/(key+'.'+uuid.uuid4().hex+'.json'))
    except (ValueError,OSError) as exc:
        print('Không lưu được lịch sử lỗi',key,exc,flush=True)

def run(mode,retry):
    local(W)
    local(Q).mkdir(parents=True,exist_ok=True)
    local(OUT)
    db=Q/'state.json'
    rows=read(db,{})
    def save():write(db,rows)
    seen={}
    stable={}
    known={}
    print('Giới hạn ảnh',LIMIT['bytes'],'byte,',LIMIT['pixels'],'pixel')
    code=0
    print('Đang chờ ảnh tại',IN,'• Ctrl+C hoặc tạo Output/STOP.watch để dừng',flush=True)
    hinted=set()
    while not STOP:
        waiting=False
        jobs=groups()
        misplaced={p.name for p in IN.iterdir() if p.suffix.lower() in IMAGES and allowed(p) and p.is_file()}
        for name in sorted(misplaced-hinted):
            print('Ảnh chưa được xử lý:',name,'• chuyển vào Input/Items/Badge để in huy hiệu hoặc Input/Characters cho nhân vật.',flush=True)
        hinted=misplaced
        for key,g in jobs.items():
            if STOP or (mode=='watch' and (OUT/'STOP.watch').is_file()):break
            previous=rows.get(key,{})
            state=dict(source=[rel(p) for p,v in g['files']],status='waiting')
            try:
                paths=[p for p,v in g['files']]+([] if g['badge'] else [g['side']])
                stamp=[(rel(p),p.stat().st_mtime_ns,p.stat().st_size) if p.exists() else None for p in paths]
                if seen.get(key)!=stamp:
                    seen[key]=stamp
                    stable[key]=time.monotonic()
                    waiting=True
                    known.pop(key,None)
                    continue
                if key in known:continue
                if time.monotonic()-stable[key]<.8:
                    waiting=True
                    continue
                src=snapshot(g)
                check(len({v for p,v in g['files']})==len(g['files']),'Trùng góc ảnh')
                for p,v in g['files']:
                    with Image.open(p) as im:check(im.width*im.height<=LIMIT['pixels'],'Ảnh quá nhiều pixel')
                    image_format(p)
                c={}
                if not g['badge'] and rel(g['side']) in src:
                    c=validate(read(g['side']),g['kind'])
                g['config']=c
                deps=[Path(__file__),ROOT/'capabilities.json',S/'scan.py',S/'legacy.py',S/'detail_catalog.py',S.parent/'Config/contracts/v3.json']
                if g['badge']:
                    deps.extend((ROOT/'Setup').glob('badge*.py'))
                elif c:
                    g['modules']=builder_sources(c)
                    deps.extend(ROOT/n for n in g['modules'])
                    if any(re.fullmatch('reference[a-f0-9]{16}',p.stem) for p,v in g['files']):
                        check(c.get('quality')=='detail' and c.get('reference_analysis') and
                              (c.get('shape') or c.get('weapon_shape')),'Cần phân tích hình dáng, không chỉ đổi màu')
                fp=digest([C['version'],{k:v for k,v in src.items() if not k.lower().endswith('.json')},c,{rel(p):sha(p) for p in deps}])
                state.update(fingerprint=fp)
                known[key]=stamp
                if previous.get('fingerprint')==fp:
                    if previous.get('status')=='needs_analysis' and (ROOT/previous['request']).is_file():
                        archive_error(key)
                        print('needs_analysis',ROOT/previous['request'])
                        continue
                    if previous.get('status')=='done':
                        prev=local(OUT/g['kind']/key)
                        meta=read(local(ROOT/previous['output']/'metadata.json'),{})
                        if meta.get('fingerprint')==fp and read(local(prev/'current.json'),{}).get('version')==meta.get('version'):
                            check(all(sha(local(prev/meta['version']/n))==h for n,h in meta['sha256'].items()),'Kết quả đã sửa, giữ nguyên '+str(prev))
                            archive_error(key)
                            continue
                    if previous.get('status')=='failed' and not retry:
                        print('Lỗi cũ',key,previous['error'],'• sửa nguồn hoặc Generate.bat --retry')
                        code=1
                        continue
                rows[key]=state
                if not c and not g['badge']:
                    req=local(OUT/'Requests'/(key+'.md'))
                    if not req.exists() or previous.get('fingerprint')!=fp:
                        if req.exists():req.rename(req.with_name(key+'.previous.'+uuid.uuid4().hex[:6]+'.md'))
                        write(req,'# Xử lý các ảnh đang chờ phân tích\n\n'+ '\n'.join(rel(p) for p,v in g['files'])+'\n\nMở từng ảnh, phân tích theo AGENTS.md. Kiểm tra trước khi tạo '+rel(g['side'])+'. Ghi giả định trong reference_analysis. Nếu chưa có module, báo giới hạn. Không có Codex, xem Documentation/Recipes.md hoặc thử QuickStart.bat.\n'+(describe(g['kind']!='Weapons') if g['kind'] in ('Characters','Weapons','NPCs') else ''))
                    state.update(status='needs_analysis',request=rel(req))
                    print('needs_analysis',req)
                else:
                    with locks([OUT/g['kind']/key],task='inbox'):
                        folder=perform(key,g,state,save,src,fp)
                    state.update(status='done',output=rel(folder))
                    req=local(OUT/'Requests'/(key+'.md'))
                    if req.is_file():req.rename(req.with_name(key+'.resolved.'+uuid.uuid4().hex[:6]+'.md'))
                    print('Đã lưu',folder)
                archive_error(key)
                save()
            except InterruptedError as e:
                print(e)
                seen.pop(key,None)
                waiting=True
                state.update(status='waiting')
                save()
            except Exception as e:
                if isinstance(e,(OSError,ValueError)) and time.monotonic()-stable.get(key,0)<2 and state.get('status')=='waiting':
                    waiting=True
                    continue
                known[key]=True
                code=1
                error=f'{type(e).__name__} {e}'
                state.update(status='failed',error=error)
                rows[key]=state
                save()
                write(local(OUT/'Errors'/(key+'.json')),state)
                print('Lỗi',key,error,'• kiểm tra ảnh, JSON hoặc Doctor.bat')
        for key in set(seen)-set(jobs):
            seen.pop(key,None)
            known.pop(key,None)
        if mode=='once' and not waiting:break
        if mode=='watch' and (OUT/'STOP.watch').is_file():
            print('Đã nhận STOP.watch. Đổi tên tệp này trước khi mở lại.')
            break
        time.sleep(.85)
    save()
    print('Checkpoint',db)
    return code if mode=='once' else 0

def stop(*_):
    global STOP
    STOP=True
    print('Dừng nhận việc sau tác vụ này')

if __name__=='__main__':
    parser=argparse.ArgumentParser()
    parser.add_argument('mode',choices=['once','watch'])
    parser.add_argument('--retry',action='store_true')
    args=parser.parse_args()
    signal.signal(signal.SIGINT,stop)
    if hasattr(signal,'SIGBREAK'):signal.signal(signal.SIGBREAK,stop)
    try:
        local(L)
        with locks([Q/'worker'],task='inbox',timeout=0):
            sys.exit(run(args.mode,args.retry))
    except TimeoutError as e:
        print('Worker đang bận',e)
        sys.exit(3)
