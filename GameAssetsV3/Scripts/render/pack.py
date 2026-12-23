from pathlib import Path
import hashlib,json,sys,math,subprocess,os
from PIL import Image,ImageDraw,ImageFont
from render_plan import prepare,save,frame_path,page_path,ready


def font(size):
    for path in (Path(os.environ.get('WINDIR','.'))/'Fonts/segoeuib.ttf','DejaVuSans-Bold.ttf'):
        try:
            return ImageFont.truetype(str(path),size)
        except OSError:
            pass
    return ImageFont.load_default()


def rgba(path,size):
    with Image.open(path) as im:
        if im.mode!='RGBA' or im.size!=(size,size):
            raise ValueError(path)
        box=im.getchannel('A').getbbox()
        if not box or min(box[:2])<1 or max(box[2:])>=size:
            raise ValueError(f'Empty or overflowing sprite {path}: {box}')
        return im.copy()


def sprites(root,plan):
    s=plan['size']
    common={k:v for k,v in plan.items() if k!='clips'}
    for clip in plan['clips']:
        n=len(clip['samples'])
        total=n*len(plan['directions'])
        pages=[]
        board=Image.new('RGB',(4*s,(s+32)*(total//n//4)),'#232230')
        pen=ImageDraw.Draw(board)
        for page,start in enumerate(range(0,total,256)):
            path=page_path(root,clip,page)
            path.parent.mkdir(exist_ok=True)
            pages.append(path.with_suffix('.json').name)
            count=min(total-start,256)
            cols=min(count,16)
            reuse=ready(root,plan,clip,page)
            atlas=Image.open(path) if reuse else Image.new('RGBA',(cols*s,math.ceil(count/cols)*s))
            frames=[]
            for j in range(count):
                index=start+j
                d,k=divmod(index,n)
                direction=plan['directions'][d]
                x,y=(j%cols)*s,(j//cols)*s
                if not reuse:
                    cell=rgba(frame_path(root,clip,index),s)
                    atlas.paste(cell,(x,y))
                    frames.append(dict(**clip['samples'][k],direction=direction,rect=[x,y,s,s],
                                       pivot=plan['pivot'],page=page,index=k))
                if k==0:
                    tile=atlas.crop((x,y,x+s,y+s))
                    u,v=d%4*s,d//4*(s+32)
                    board.paste(tile,(u,v),tile)
                    pen.text((u+s//2,v+s+10),direction,font=font(18),fill='#ffd493',anchor='mm')
            if not reuse:
                atlas.save(path)
                save(path.with_suffix('.json'),dict(**common,**{k:v for k,v in clip.items() if k!='samples'},
                     image=path.name,page=page,frames=frames,sha256=hashlib.sha256(path.read_bytes()).hexdigest()))
            atlas.close()
        board.save(path.parent/'directions.png')
        save(path.parent/'atlas.json',dict(**common,**clip,pages=pages,frames=total))


def preview(root,plan,output):
    dest=output/'Videos'/plan['loadout']/plan['key'][:16]
    dest.mkdir(parents=True,exist_ok=True)
    seq=root/'labeled'
    seq.mkdir(exist_ok=True)
    counter=0
    rows=[]
    for clip in plan['clips']:
        n=len(clip['samples'])
        row=Image.new('RGB',(3*256,288),'#212032')
        for i,f in enumerate(clip['samples']):
            tile=rgba(frame_path(root,clip,i),512)
            frame=Image.new('RGB',(960,540),'#252339')
            frame.paste(tile,(340,14),tile)
            pen=ImageDraw.Draw(frame)
            pen.text((36,196),plan['loadout'],font=font(18),fill='#f3bc74')
            pen.text((36,230),clip['name'],font=font(30),fill='white')
            pen.text((36,286),f"{i+1:03} / {n:03}    {f['time']:.2f} s",font=font(18),fill='#cbc9dd')
            pen.rectangle((0,534,round(960*(i+1)/n),539),fill='#f3bc74')
            frame.save(seq/f'{counter:06}.png')
            counter+=1
            for column,key in enumerate((0,n//2,n-1)):
                if i==key:
                    small=tile.resize((256,256),Image.Resampling.LANCZOS)
                    row.paste(small,(256*column,0),small)
        ImageDraw.Draw(row).text((18,252),clip['name'],font=font(18),fill='#f3bc74')
        rows.append(row)
    board=Image.new('RGB',(768,len(rows)*288))
    for i,row in enumerate(rows):
        board.paste(row,(0,i*288))
    board.save(root/'montage.png')
    try:
        subprocess.run(['ffmpeg','-loglevel','error','-y','-framerate',str(plan['fps']),'-i',str(seq/'%06d.png'),
                        '-frames:v',str(counter),'-an','-c:v','libx264','-threads','3','-crf','16','-pix_fmt',
                        'yuv420p','-movflags','+faststart',str(dest/'preview.part.mp4')],check=True)
        (dest/'preview.part.mp4').replace(dest/'preview.mp4')
        status={'video':'preview.mp4','frames':counter,'fps':plan['fps']}
    except (OSError,subprocess.CalledProcessError) as e:
        status={'video':None,'warning':str(e),'sequence':seq.relative_to(output).as_posix()}
        print(status)
    save(dest/'video.json',status)


def run(request):
    root,expected=prepare(request)
    plan=json.loads((root/'plan.json').read_text('utf8'))
    if plan['key']!=expected['key']:
        raise ValueError('Stale render plan')
    if plan['mode']=='sprites':
        sprites(root,plan)
    else:
        preview(root,plan,Path(request['output']))
    print(root)


if __name__=='__main__':
    run(json.loads(Path(sys.argv[1]).read_text('utf-8-sig')))
