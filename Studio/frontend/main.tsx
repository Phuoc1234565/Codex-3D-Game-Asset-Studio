import {useRef,useState as state,useEffect} from 'react'
import {createRoot} from 'react-dom/client'
import {Box,Boxes,PanelsTopLeft,Settings2,ListChecks,ImagePlus,CloudUpload,PersonStanding,Sword,ChevronRight,ChevronDown,Download,FolderOpen,X,Languages,Check,RotateCcw,Search,Copy,AlertTriangle,LoaderCircle,Plus,PanelRight,ArrowUpRight,ShieldCheck,SlidersHorizontal,Clock3,FileDown,Focus,Power,Info,LayoutGrid,Layers,Hand,Mouse,Orbit,Maximize2} from 'lucide-react'
import {useEditor,type Catalog} from './Editor'
import Viewer from './Viewer'
import './style.css'
type Job={id:string,name:string,mode:string,status:string,stage:string,warnings?:string[],version?:string,created:number,ended?:number,error?:string,preview?:string,prompt?:string,request?:string,asset?:string}
type Asset={id:string,key:string,name:string,version:string,group:string,created:number,missing:boolean,source?:string,files:{glb?:string,blend?:string,png?:string,zip?:string,fbx?:string},fps?:number,hits?:Record<string,[number,number]>}
type Data={catalog:Catalog,token:string,blender:boolean,version:string,sword:{blade_length:number,palette:string[],min:number,max:number},jobs:Job[],assets:Asset[],equipment:string}
const root=createRoot(document.getElementById('root')!)
function App(){
 const [en,language]=state(localStorage.lang==='en'),l=(v:string,e:string)=>en?e:v
 const [s,set]=state<Data>(),[offline,off]=state(false),[busy,lock]=state(false),[info,tell]=state(''),[error,fail]=state(''),[page,nav]=state('create'),[mode,pick]=state('beacon'),[details,detail]=state(false),[selected,select]=state(localStorage.asset||''),[animated,anim]=state(false),[drag,hover]=state(false),[drawer,show]=state(false)
 const [file,upload]=state<{preview:string,id:string,name:string}>(),input=useRef<HTMLInputElement>(null),[length,size]=state(0),[colors,color]=state<string[]>([]),[q,search]=state(''),[group,filter]=state(''),[status,limit]=state(''),[order,sort]=state('new')
 const scroll=useRef<HTMLDivElement>(null)
 const pending=useRef(sessionStorage.job||''),serial=useRef(0),sending=useRef(false)
 function open(id:string){localStorage.asset=id;select(id);show(false);detail(false);pending.current=sessionStorage.job=''}
 function change(p:string){tell('');nav(p);show(true);fail('');detail(false)}
 function lang(v:boolean){language(v);localStorage.lang=v?'en':'vi';document.documentElement.lang=localStorage.lang}
 async function refresh(){
  const id=++serial.current
  try{
   const r=await fetch('/api/state',{signal:AbortSignal.timeout(8000)})
   if(!r.ok)throw Error()
   const data:Data=await r.json()
   if(serial.current!==id)return
   set(data);off(false)
   const j=data.jobs.find(j=>j.id===pending.current)
   if(j?.asset){open(j.asset);tell(j.status==='cache'?'cache':'succeeded')}
   if(j&&['failed','needs_analysis','cancelled'].includes(j.status)){pending.current=sessionStorage.job='';nav('queue');show(true)}
  }catch{if(id===serial.current){off(true);return false}}
 }
 useEffect(()=>{document.documentElement.lang=en?'en':'vi';let timer:number,closed=false,n=0
 const poll=async()=>{const ok=await refresh();if(!closed){n=ok===false?n+1:0;if(n<6)timer=window.setTimeout(poll,n?Math.min(12000,1200*2**n):document.hidden?5500:1550)}}
 poll()
 const keys=(e:KeyboardEvent)=>{if(e.key==='Escape'){detail(false);show(false);fail('')}}
 addEventListener('keydown',keys);return()=>{closed=true;clearTimeout(timer);removeEventListener('keydown',keys)}},[])
 useEffect(()=>{if(info){const t=setTimeout(()=>tell(''),3600);return()=>clearTimeout(t)}},[info])
 const assets=s?.assets||[],jobs=s?.jobs||[],a=assets.find(b=>b.id===selected)||assets[0],hero=a?.files.glb
 const active=jobs.filter(j=>['queued','running'].includes(j.status)),job=active.find(j=>j.id===pending.current)
 const labels:Record<string,string>={queued:l('Đang chờ','Queued'),running:l('Đang xử lý','Running'),needs_analysis:l('Chờ Codex phân tích','Awaiting Codex analysis'),succeeded:l('Đã hoàn tất','Completed'),cache:l('Đã dùng bản lưu','Verified cache'),failed:l('Không thể dựng','Failed'),cancelled:l('Đã hủy','Cancelled'),copied:l('Đã sao chép','Copied')}
 const name=(v:string)=>v==='Hải đăng mẫu'||v==='coastal_beacon'?l('Hải đăng mẫu','Coastal beacon'):v==='Kiếm tập'?l('Kiếm tập','Practice sword'):en&&/^(Pháp sư · |Du hiệp · |Cung thủ elf · )?(Pháp trượng|Đại kiếm|Cung dài)$/.test(v)?v.replace('Pháp sư','Mage').replace('Du hiệp','Ranger').replace('Pháp trượng','Staff').replace('Đại kiếm','Greatsword').replace('Cung thủ elf','Elf archer').replace('Cung dài','Longbow'):v.replace(/\.(png|jpe?g|webp)$/i,'')
 const [target,setTarget]=state('character')
 const detailed=mode==='detail'||mode==='fantasy'
 const editor=useEditor(s?.catalog,mode==='detail',en)
 const source=(key:string)=>key.startsWith('studio_')?l('Dựng theo mẫu','Template build'):key.startsWith('reference')?l('Theo cấu hình đã phân tích','Reviewed recipe'):''
 const modes:[string,typeof Box,string,string][]=[
 ['beacon',Box,l('Hải đăng mẫu','Coastal beacon'),l('Dựng từ mẫu có sẵn','Built-in example')],
 ['badge',ImagePlus,l('Huy hiệu từ ảnh','Image badge'),l('In ảnh lên mặt huy hiệu 3D','Print on a 3D badge')],
 ['sword',Sword,l('Kiếm tập','Practice sword'),l('Tùy chỉnh độ dài và màu sắc','Set blade length and colors')],
 ['character',PersonStanding,l('Dựng nhanh','Quick build'),l('Nhân vật theo công thức cũ','Legacy character recipe')],
 ['detail',Layers,l('Dựng chi tiết','Detailed build'),l('Chọn ngoại hình, nghề nghiệp và động tác','Choose appearance, profession and clips')],
 ['fantasy',Sword,l('Vũ khí fantasy','Fantasy weapons'),l('Tùy chỉnh kích thước vũ khí','Customize weapon dimensions')],
 ['reference',CloudUpload,l('Dựng theo ảnh với Codex','Reference with Codex'),l('Ảnh nhân vật hoặc vũ khí','Character or weapon image')]]
 const tabs:[string,typeof Box,string][]=[['create',Plus,l('Tạo mới','Create')],['library',LayoutGrid,l('Thư viện','Library')],['queue',ListChecks,l('Hàng đợi','Queue')],['settings',Settings2,l('Cài đặt','Settings')]]
 async function post(path:string,value:any={},filename?:string){
  if(sending.current||!s||offline)return
  sending.current=true;lock(true);fail('')
  try{
   const r=await fetch('/api/'+path,{method:'POST',headers:{'X-Studio-Token':s.token,...(filename?{'X-Filename':encodeURIComponent(filename)}:{'Content-Type':'application/json'})},body:filename?value:JSON.stringify(value),signal:AbortSignal.timeout(30000)})
   const data=await r.json();if(!r.ok)throw Error(data.error)
   if(filename)upload({...data,name:filename})
   if(path==='jobs'||path.endsWith('/retry')){pending.current=sessionStorage.job=data.id;show(false)}
   await refresh()
  }catch(e){fail(e instanceof Error?e.message:'Error')}
  finally{lock(false);sending.current=false}
 }
 function choose(f?:File){if(!f)return;upload(undefined);if(f.size>20971520||!f.size||!/[.](png|jpe?g|webp)$/i.test(f.name))return fail(l('Chọn ảnh PNG, JPEG hoặc WebP dưới 20 MiB.','Use PNG, JPEG or WebP up to 20 MiB.'));post('upload',f,f.name)}
 const languageBtn=<button className="lang" aria-label={l('Đổi ngôn ngữ','Switch language')} title={l('Đổi sang tiếng Anh','Switch to Vietnamese')} onClick={()=>lang(!en)}><Languages/>{en?'EN':'VI'}</button>
 const go=(id:string,I:typeof Box,t:string)=><button key={id} aria-label={t} className={page===id?'on':''} onClick={()=>change(id)}><I/>{id==='queue'&&active.length>0&&<i/>}<span>{t}</span></button>
 const title=tabs.find(t=>t[0]===page)![2]
 const cfg=s?.sword, palette=colors.length?colors:cfg?.palette||[],blade=length||cfg?.blade_length||0
 const needs=mode==='badge'||mode==='character'||mode==='reference',ready=!!s?.blender&&!offline&&!busy&&(!needs||file)&&(!detailed||editor.valid)
 function create(){post('jobs',{mode,...(detailed?editor.fields:needs?{upload:file?.id,filename:file?.name,...(mode==='reference'?{target}:{})}:mode==='sword'?{blade_length:blade,palette}:{})})}
 const action=mode==='beacon'?l('Dựng hải đăng mẫu','Build sample beacon'):(mode==='character'||mode==='reference')?l('Tạo yêu cầu phân tích','Request analysis'):l('Tạo 3D','Create 3D')
 const filtered=assets.filter(b=>(!group||b.group===group)&&(!status||(status==='missing')===b.missing)&&(name(b.name)+' '+b.key).toLowerCase().includes(q.toLowerCase())).sort((a,b)=>order==='old'?a.created-b.created:order==='name'?a.name.localeCompare(b.name):b.created-a.created)
 const link=(url:string,t:string)=><a key={url} className="btn" href={url+'?download'} download><Download/>{t}</a>
 const empty=(I:typeof Box,t:string)=><div className="empty"><I/>{t}<button onClick={()=>change('create')}><Plus/>{tabs[0][2]}</button></div>
 const doctor=<p>{l('Chạy Doctor.bat, kiểm tra Blender 5.3.x và Python 3.11 x64 rồi mở lại Studio.','Run Doctor.bat, check Blender 5.3.x and Python 3.11 x64, then restart Studio.')}</p>
 const busyText=job?name(job.name).slice(0,16)+' · '+(job.status==='queued'?labels.queued:l('Đang xử lý','Running')):''
 const groupName=(key:string)=>en?key:({Items:'Vật phẩm',Weapons:'Vũ khí',Characters:'Nhân vật',Equipment:'Trang bị',Monsters:'Quái vật',Environment:'Môi trường'} as Record<string,string>)[key]||key
 return <div className={'app '+(drawer?'drawer':'')}>
 <header><div className="brand"><svg width="32" height="34" viewBox="0 0 32 34" fill="none"><path fill="#ac9aff" d="M16 1 31 9 16 17 1 9Z"/><path fill="#8261fe" d="M1 12 14.5 19.5V33L1 25.5Z"/><path fill="#6843dc" d="M31 12 17.5 19.5V33L31 25.5Z"/><path fill="#33256a" d="M8 9 16 5 24 9 16 13Z"/></svg><b>Codex 3D</b> Studio</div>
 <div className="current"><Box/><strong>{a?name(a.name):modes[0][2]}</strong><small>{a?.version||l('Mẫu','Sample')}</small></div>
 <div className="actions"><button className="health" onClick={()=>change('settings')}><i className={s?.blender&&!offline?'good':'bad'}/>Blender {offline?'—':s?.version||'…'}</button><button className="count" onClick={()=>change('queue')} title={tabs[2][2]}><ListChecks/>{active.length}</button>{languageBtn}<button title={tabs[3][2]} onClick={()=>change('settings')}><Settings2/></button></div></header>
 <nav>{tabs.map(t=>go(...t))}</nav>
 <aside><div className="heading"><h2>{title}</h2><button className="mobile" aria-label={l('Đóng','Close')} onClick={()=>show(false)}><X/></button></div>
 <div className="scroll" key={page} ref={scroll}>
 {page==='create'&&<>
 <label className="kicker">{l('Chọn tác vụ','Task type')}</label>
 <div className="modes">{modes.map(([id,I,t,d])=><button key={id} title={d} className={mode===id?'selected':''} aria-pressed={mode===id} onClick={()=>{pick(id);fail('');scroll.current?.scrollTo(0,0)}}><span><I/></span><div><b>{t}</b><small>{d}</small></div>{mode===id?<Check/>:<ChevronRight/>}</button>)}</div>
 {mode==='beacon'&&<section><label className="kicker">{l('Đầu ra','Output')}</label><div className="formats">{['GLB','BLEND','PNG'].map(x=><span key={x}>{x}</span>)}</div><p>{l('Tạo mô hình đầu tiên bằng Blender. Không cần ảnh đầu vào.','Build your first model with Blender. No input image required.')}</p></section>}
 {detailed&&(editor.form||<p role="status">{l('Đang tải danh mục…','Loading catalog…')}</p>)}
 {mode==='reference'&&<div className="choices"><label>{l('Loại ảnh','Subject')}<select value={target} onChange={e=>setTarget(e.target.value)}><option value="character">{l('Nhân vật','Character')}</option><option value="weapon">{l('Vũ khí','Weapon')}</option></select></label></div>}
 {needs&&<section><label className="kicker">{l('Ảnh đầu vào','Input image')}</label><input ref={input} type="file" hidden accept=".jpg,.jpeg,.png,.webp" onChange={e=>{choose(e.target.files?.[0]);e.target.value=''}}/>
 <button className={'drop '+(drag?'drag':'')} disabled={busy} onDragOver={e=>{e.preventDefault();hover(true)}} onDragLeave={()=>hover(false)} onDrop={e=>{e.preventDefault();hover(false);choose(e.dataTransfer.files[0])}} onClick={()=>input.current?.click()}>{file?<><img src={file.preview}/><b>{file.name}</b><small>{l('Thay ảnh','Replace image')}</small></>:<><CloudUpload/><b>{l('Chọn ảnh hoặc thả vào đây','Choose or drop an image')}</b><small>PNG, JPG, WebP · 20 MiB · 24 MP</small></>}</button>
 {(mode==='character'||mode==='reference')&&<p>{l('Tạo phiếu để Codex xem ảnh và viết công thức. Studio sẽ tiếp tục khi có JSON hợp lệ.','Ask Codex to review the image and write a recipe. Studio resumes when a valid JSON file appears.')}</p>}</section>}
 {mode==='sword'&&cfg&&<section><div className="line">{l('Chiều dài lưỡi','Blade length')} <b>{blade.toFixed(2)} m</b></div><input type="range" min={cfg.min} max={cfg.max} step=".01" value={blade} onChange={e=>size(+e.target.value)}/><details><summary>{l('Bảng màu','Palette')}</summary><div className="palette">{palette.map((c,i)=><input key={i} type="color" title={l('Màu ','Color ')+(i+1)} value={c} onChange={e=>color(palette.map((v,j)=>i===j?e.target.value:v))}/>)}</div></details><button onClick={()=>{size(0);color([])}}><RotateCcw/>{l('Khôi phục','Reset')}</button></section>}
 </>}
 {page==='queue'&&<>{jobs.length===0&&empty(Clock3,l('Chưa có tác vụ','No tasks yet'))}{jobs.map(j=><article key={j.id}><div className="row"><img src={j.preview||assets.find(item=>item.id===j.asset)?.files.png||'/sample.png'} alt=""/><div><strong title={j.name}>{j.mode==='character'?j.name:name(j.name)}</strong><small>{new Date(j.created*1000).toLocaleTimeString(en?'en-GB':'vi-VN')} · {Math.max(0,Math.floor((j.ended||Date.now()/1000)-j.created))} s</small></div></div>
 <b className={'status '+j.status}>{j.status==='running'&&<LoaderCircle className="spin"/>}{labels[j.status]}</b>
 {(j.mode==='detail'||j.mode==='fantasy')&&<small>{source('studio_')}</small>}
 {j.asset&&j.mode==='reference'&&<small>{source('reference')}</small>}
 {j.prompt&&<><p>{l('Mở dự án trong Codex và gửi yêu cầu này. Studio đợi công thức JSON.','Open the project in Codex and send this prompt. Studio is waiting for JSON.')}</p><button onClick={()=>navigator.clipboard.writeText(j.prompt!).then(()=>tell('copied')).catch(()=>fail('Clipboard'))}><Copy/>{l('Sao chép prompt cho Codex','Copy prompt for Codex')}</button>{j.request&&link(j.request,l('Tải yêu cầu','Request'))}<button onClick={()=>post('open/'+j.id)}><FolderOpen/>{l('Mở thư mục','Folder')}</button></>}
 {j.asset&&assets.some(b=>b.id===j.asset)&&<button onClick={()=>open(j.asset!)}><ArrowUpRight/>{l('Mở kết quả','Open result')}</button>}
 {j.status==='queued'&&<button onClick={()=>post('jobs/'+j.id+'/cancel')}>{l('Hủy','Cancel')}</button>}
 {['failed','cancelled'].includes(j.status)&&<button onClick={()=>post('jobs/'+j.id+'/retry')}><RotateCcw/>{l('Thử lại','Retry')}</button>}
 {j.error&&<p>{j.error}</p>}<details><summary>{l('Chi tiết xử lý','Processing details')}</summary>{j.stage} {j.version}{j.warnings?.map((w,i)=><p key={i}>{w}</p>)}<br/>{j.id}</details></article>)}</>}
 {page==='library'&&<><div className="search"><Search/><input placeholder={l('Tìm theo tên','Search by name')} value={q} onChange={e=>search(e.target.value)}/></div><div className="filters"><select aria-label="Group" value={group} onChange={e=>filter(e.target.value)}><option value="">{l('Tất cả nhóm','All groups')}</option>{[...new Set(assets.map(a=>a.group))].map(g=><option key={g} value={g}>{groupName(g)}</option>)}</select><select aria-label="Status" value={status} onChange={e=>limit(e.target.value)}><option value="">{l('Trạng thái','Status')}</option><option value="ok">{l('Sẵn sàng','Ready')}</option><option value="missing">{l('Thiếu tệp','Missing')}</option></select></div><select aria-label="Sort" value={order} onChange={e=>sort(e.target.value)}><option value="new">{l('Gần nhất','Latest')}</option><option value="old">{l('Cũ nhất','Oldest')}</option><option value="name">A – Z</option></select>
 <div className="cards">{filtered.map(b=><button className={b===a?'selected':''} key={b.id} title={b.key} onClick={()=>open(b.id)}>{b.files.png?<img loading="lazy" src={b.files.png}/>:<AlertTriangle/>}<strong>{name(b.name)}</strong><small>{b.missing?l('Thiếu tệp','Missing files'):b.version}</small></button>)}</div>{!filtered.length&&empty(Boxes,l('Không có kết quả','No results'))}</>}
 {page==='settings'&&<><article><div className="line">{l('Ngôn ngữ','Language')}{languageBtn}</div><p>Studio 4.6.0-rc.3 · Core 4.5.0-rc.2</p><b>Blender {s?.version||'—'}</b>{doctor}<small>GameAssetsV3/Work/studio-host/studio.log</small></article><article><b>{l('Trang bị','Equipment')}</b>{s?.equipment==='preset'?<button onClick={()=>{search('');limit('');filter('Equipment');change('library')}}>{l('Xem bộ có sẵn','View presets')}</button>:<p>{l('Thiếu bộ trang bị. Chỉ nhập gói tương thích có manifest đã kiểm tra bằng Setup/import_assets.py. Core chưa hỗ trợ gắn món tùy ý.','No presets. Import a compatible verified pack via Setup/import_assets.py. Core cannot fit arbitrary gear.')}</p>}</article><article><b>{l('Phím tắt','Shortcuts')}</b><p>{l('Kéo để xoay, kéo chuột phải để dịch, cuộn để thu phóng. Esc đóng ngăn.','Drag to orbit, right-drag to pan, scroll to zoom. Esc closes panels.')}</p><p>{l('Để dừng Studio sau khi làm việc, chạy Stop-Studio.bat.','Run Stop-Studio.bat to stop Studio.')}</p></article></>}
 </div>
 {page==='create'&&<footer>{s&&!s.blender?doctor:<div className="local"><ShieldCheck/>{l('Xử lý cục bộ trên máy','Processed locally on this PC')}</div>}<button className="primary" disabled={!ready||!!job&&job.mode===mode} onClick={create}>{busy||job?.mode===mode?<LoaderCircle className="spin"/>:<Box/>}{job?.mode===mode?busyText:action}</button></footer>}
 </aside>
 <main>
 <div className="top"><div><span className="mini"><Box/> {a?name(a.name):modes[0][2]}</span><span className="wide" title={l('Kéo để xoay · Chuột phải để dịch · Cuộn để thu phóng','Drag to orbit · Right-drag to pan · Scroll to zoom')}><Focus/>{l('Khung nhìn 3D','3D viewport')}</span>{a&&source(a.key)&&<span className="origin">{source(a.key)}</span>}</div><div>{a?.files.glb&&link(a.files.glb,l('Tải GLB','Get GLB'))}{a&&<button aria-label={l('Chi tiết','Details')} aria-expanded={details} onClick={()=>detail(!details)}><PanelRight/><span>{l('Chi tiết','Details')}</span></button>}</div></div>
 <div className="workspace"><div className="stage">
 {hero?<Viewer key={a.id} asset={a} en={en} onAnimated={anim}/>:a?<div className="empty">{a.files.png&&<img src={a.files.png}/>}<AlertTriangle/>{l('Thiếu tệp. Khôi phục từ bản sao hoặc tạo lại với đầu vào mới.','Missing files. Restore a backup or rebuild with new inputs.')}</div>:
 <div className="sample"><div className="plane"/><img src="/sample.png" alt={modes[0][2]}/><div className="caption"><b>{l('Mẫu hải đăng','Coastal beacon')}</b><small>{l('Ảnh xem trước · Dựng mẫu để xoay xem 3D','Preview · Build the sample to explore in 3D')}</small></div></div>}
 {job&&<button className="progress" onClick={()=>change('queue')}><LoaderCircle className="spin"/>{busyText}<ChevronRight/></button>}
 </div>
 {details&&a&&<div className="details"><div className="line"><h3>{l('Chi tiết','Details')}</h3><button aria-label={l('Đóng','Close')} onClick={()=>detail(false)}><X/></button></div><b>{name(a.name)}</b>{source(a.key)&&<small className="origin">{source(a.key)}</small>}<p>{groupName(a.group)} · {new Date(a.created*1000).toLocaleString(en?'en-GB':'vi-VN')}</p><select value={a.id} aria-label="Version" onChange={e=>{pending.current=sessionStorage.job='';select(e.target.value);localStorage.asset=e.target.value}}>{assets.filter(b=>b.key===a.key&&b.group===a.group).map(b=><option key={b.id} value={b.id}>{b.version}</option>)}</select>
 <div className="compare">{a.source&&<div><img src={a.source}/>{l('Ảnh gốc','Input')}</div>}{a.files.png&&<div><img src={a.files.png}/>{l('Bản dựng','Render')}</div>}</div>
 {a.missing&&<p>{l('Thiếu tệp. Khôi phục bản sao gốc.','Missing files. Restore a backup.')}</p>}
 <label className="kicker">{l('Xuất mô hình','Export')}</label><div className="formats">{Object.entries(a.files).map(([k,v])=>link(v,k.toUpperCase()))}</div><button onClick={()=>post('open/'+a.id)}><FolderOpen/>{l('Mở thư mục kết quả','Open output folder')}</button></div>}
 </div>
 {(!animated||!hero)&&<div className="recent">{assets.length?<><button onClick={()=>change('library')}><Clock3/>{l('Gần đây','Recent')}</button><div>{assets.slice(0,12).map(b=><button className={b===a?'selected':''} key={b.id} title={name(b.name)} onClick={()=>open(b.id)}>{b.files.png?<img src={b.files.png}/>:<AlertTriangle/>}<strong>{name(b.name)}</strong></button>)}</div></>:<><span><Info/>{l('Dựng mẫu để mở khung nhìn tương tác','Build the sample for interactive controls')}</span></>}</div>}
 </main>
 {(offline||info||error)&&<div role="alert" className={'toast '+(offline||error?'warning':'')}>{offline||error?<AlertTriangle/>:<Check/>}<div>{offline?l('Mất kết nối. Kiểm tra cửa sổ Studio.bat.','Disconnected. Check the Studio.bat window.'):error?(en?'Check your file or settings. ':'')+error:labels[info]}</div>{offline&&<button onClick={()=>location.reload()}><RotateCcw/>{l('Thử lại','Retry')}</button>}{!offline&&<button aria-label={l('Đóng','Close')} onClick={()=>{tell('');fail('')}}><X/></button>}</div>}
 </div>
}
root.render(<App/>)
