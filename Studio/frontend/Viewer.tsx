import { useEffect, useRef, useState } from 'react'
import * as T from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'
import { ScanFace, Sword, Axis3D, Camera, CircleAlert, Focus, Grid2X2, Maximize, Minimize, Orbit, Pause, Play, Repeat, RotateCcw, SlidersHorizontal, Triangle, Box, LoaderCircle } from 'lucide-react'
import './Viewer.css'

type Props = {
  asset: { id:string, name:string, files:{glb?:string,png?:string}, fps?:number, hits?:Record<string,[number,number]> }
  en:boolean
  onAnimated:(value:boolean)=>void
}
type Detail = "model"|"face"|"weapon"
type Stats = {face:boolean, weapon:boolean, triangles:number, dimensions:string, clips:T.AnimationClip[]}
const directions = {
  home:[.43,.16,1], front:[0,0,1], back:[0,0,-1], left:[-1,0,0], right:[1,0,0], top:[0,1,.00001]
}
type View = keyof typeof directions | 'fit'
const vec = () => new T.Vector3()
type Mode = 'original'|'clay'|'wire'
type Settings = {light:number, pale:boolean, grid:boolean, orbit:boolean, mode:Mode}
const defaults:Settings = { light:1, pale:false, grid:true, orbit:false, mode:'original' }

function release(root:T.Object3D) {
  const materials = new Set<T.Material>()
  const textures = new Set<T.Texture>()
  root.traverse(object=>{
    const mesh = object as T.Mesh
    mesh.geometry?.dispose()
    ;(mesh as T.SkinnedMesh).skeleton?.dispose()
    if(mesh.material) [mesh.material].flat().forEach(m=>materials.add(m))
  })
  materials.forEach(m=>{
    for(const value of Object.values(m)) if(value instanceof T.Texture) textures.add(value)
    m.dispose()
  })
  textures.forEach(t=>{
    if(typeof ImageBitmap !== 'undefined' && t.image instanceof ImageBitmap) t.image.close()
    t.dispose()
  })
}

// GLB buffers and images must be embedded. Only allow blob URLs created
// from image bufferViews by GLTFLoader after validating the input JSON.
async function load(url:string, signal:AbortSignal) {
  if(new URL(url,location.href).origin!==location.origin) throw Error('Origin')
  const response = await fetch(url,{signal,redirect:'error',mode:'same-origin'})
  if(!response.ok) throw Error('Missing')
  const bytes = await response.arrayBuffer()
  const header = new DataView(bytes)
  if(header.getUint32(0,true)!==0x46546c67 || header.getUint32(16,true)!==0x4e4f534a) throw Error('GLB')
  const document = JSON.parse(new TextDecoder().decode(new Uint8Array(bytes,20,header.getUint32(12,true))))
  for(const part of [...(document.buffers??[]),...(document.images??[])]) {
    if(part.uri!==undefined && !/^data:(image\/(png|jpeg|webp|avif)|application\/(octet-stream|gltf-buffer));base64,/i.test(part.uri)) throw Error('External')
  }
  const manager = new T.LoadingManager()
  manager.setURLModifier(uri=>{
    if(!/^(blob:|data:)/i.test(uri)) throw Error('External')
    return uri
  })
  return new GLTFLoader(manager).parseAsync(bytes,'')
}

function viewport(host:HTMLDivElement,url:string, ready:(s:Stats)=>void, progress:(t:number)=>void, fail:()=>void) {
  const signal = new AbortController()
  const scene = new T.Scene()
  const camera = new T.PerspectiveCamera(33,1,.001,1000)
  const renderer = new T.WebGLRenderer({alpha:true, antialias:true})
  renderer.setPixelRatio(Math.min(devicePixelRatio,2))
  renderer.shadowMap.enabled=true
  renderer.shadowMap.type=T.PCFSoftShadowMap
  renderer.toneMapping=T.NeutralToneMapping
  const canvas = renderer.domElement
  host.appendChild(canvas)
  const controls = new OrbitControls(camera,canvas)
  controls.autoRotateSpeed=1.25
  controls.zoomToCursor=true
  const center=vec(), bounds=new T.Box3()
  const clay=new T.MeshStandardMaterial({color:0xbcc6da,roughness:.63,side:T.DoubleSide})
  const wire=new T.MeshBasicMaterial({color:0xae9cff,wireframe:true})
  const meshes=new Map<T.Mesh,T.Material|T.Material[]>()
  let grid:T.GridHelper, environment:T.WebGLRenderTarget|undefined
  let mixer:T.AnimationMixer|undefined, action:T.AnimationAction|undefined
  let model:T.Group|undefined, clips:T.AnimationClip[]=[]
  let settings=defaults, size=1, badge=false, archer=false, disposed=false, frame=0, last=0
  let fitDistance=0, detail:Detail='model'
  const eyes=new Set<T.Mesh>(), faces=new Set<T.Mesh>(), weapons=new Set<T.Mesh>()
  const rest=new Map<T.Mesh,number[]>()
  const samples:T.Vector3[]=[]
  const floor=new T.Mesh(new T.PlaneGeometry(1,1),new T.ShadowMaterial({opacity:.32}))
  // Use per-mesh bounds. A single box overestimates depth under a wide brim.
  function measure(){
    if(!model) return
    model.updateMatrixWorld(true)
    const box=new T.Box3(), eyeBox=new T.Box3()
    bounds.makeEmpty()
    samples.length=0
    meshes.forEach((_,mesh)=>{
      if(!mesh.visible || (detail==='face' && !faces.has(mesh) && !eyes.has(mesh))) return
      if(mesh instanceof T.SkinnedMesh) mesh.skeleton.update()
      box.makeEmpty()
      const point=vec()
      for(let i=0;i<mesh.geometry.attributes.position.count;i++)
        box.expandByPoint(mesh.getVertexPosition(i,point).applyMatrix4(mesh.matrixWorld))
      if(mesh instanceof T.InstancedMesh) box.setFromObject(mesh)
      if(box.isEmpty()) return
      if(eyes.has(mesh)) eyeBox.union(box)
      bounds.union(box)
      for(let i=0;i<8;i++) samples.push(vec().set((i&1?box.max:box.min).x,(i&2?box.max:box.min).y,(i&4?box.max:box.min).z))
    })
    if(bounds.isEmpty()) bounds.setFromObject(model,true)
    bounds.getCenter(center)
    if(detail==='face' && !eyeBox.isEmpty()){
      const span=eyeBox.getSize(vec()).x
      if(span>.01*size){
        eyeBox.getCenter(center)
        const half=Math.max(.07*size,span*.94)
        samples.length=0
        for(const x of [-half,half]) for(const y of [-half,half]) samples.push(center.clone().add(vec().set(x,y,0)))
      }
    }
  }
  function focus(next:Detail){
    detail=next
    meshes.forEach((_,mesh)=>{mesh.visible=detail!=='weapon'||weapons.has(mesh)})
    floor.visible=detail==='model'
    grid.visible=settings.grid && floor.visible
    controls.autoRotate=false
    fit(next==='model'?'home':'front')
  }
  const key = new T.DirectionalLight(0xffedd8,2.25)
  const rim = new T.DirectionalLight(0xccdaff,2.65)
  const fill = new T.HemisphereLight(0xe6efff,0xd6c8ec,.72)
  scene.add(key,key.target,rim,rim.target,fill)
  function request(){
    if(!frame && !disposed && !document.hidden && model) frame=requestAnimationFrame(render)
  }
  function render(now:number) {
    frame=0
    const dt=last?Math.min(.1,(now-last)/1000):0
    last=now
    if(action && !action.paused){
      mixer?.update(dt)
      progress(action.time)
    }
    if(controls.autoRotate) controls.update(dt)
    renderer.render(scene,camera)
    if(controls.autoRotate || (action && !action.paused)) request()
    else last=0
  }
  function visibility(){
    if(document.hidden){cancelAnimationFrame(frame);frame=last=0}
    else request()
  }
  function configure(next:Settings){
    settings=next
    controls.autoRotate=next.orbit
    renderer.toneMappingExposure=next.light
    if(grid){
      grid.visible=next.grid && floor.visible
      grid.material.opacity=next.pale?.32:.22
    }
    wire.color.set(next.pale?0x49329c:0xb6afff)
    meshes.forEach((material,mesh)=>{mesh.material=next.mode==='original'?material:next.mode==='wire'?wire:clay})
    request()
  }
  function fit(view:View='fit',resize=false) {
    if(!model || !host.clientHeight || !host.clientWidth) return
    if(!resize) measure()
    const dir = view==='fit'?camera.position.clone().sub(controls.target).normalize()
      : vec().fromArray(view==='home' && badge?[.17,1,.43]:view==='home' && archer?[.16,.17,1]:directions[view]).normalize()
    const right=vec().crossVectors(camera.up,dir).normalize()
    const up=vec().crossVectors(dir,right)
    const tan=Math.tan(T.MathUtils.degToRad(camera.fov/2))
    let distance=0
    for(const sample of samples){
      const p=sample.clone().sub(center)
      distance=Math.max(distance,p.dot(dir)+Math.max(Math.abs(p.dot(right))/camera.aspect,Math.abs(p.dot(up)))*1.09/tan)
    }
    if(resize && fitDistance) {
      const zoomDistance=controls.getDistance()*distance/fitDistance
      camera.position.copy(controls.target).addScaledVector(dir,zoomDistance)
    } else {
      controls.target.copy(center)
      camera.position.copy(center).addScaledVector(dir,distance)
    }
    fitDistance=distance
    controls.update()
    request()
  }
  function resize(){
    const w=host.clientWidth,h=host.clientHeight
    if(!w || !h) return
    renderer.setSize(w,h,false)
    const margin=Math.min(80,h*.18)
    camera.setViewOffset(w,h,0,margin*.22,w,h)
    camera.zoom=1-margin/h
    camera.updateProjectionMatrix()
    fit('fit',true)
  }
  const observer=new ResizeObserver(resize)
  observer.observe(host)
  controls.addEventListener('change',request)
  document.addEventListener('visibilitychange',visibility)
  canvas.addEventListener('webglcontextlost',fail)
  resize()
  load(url,signal.signal).then(gltf=>{
    if(disposed){gltf.scenes.forEach(release);return}
    model=gltf.scene
    scene.add(model)
    clips=gltf.animations.filter(c=>Number.isFinite(c.duration)&&c.duration>0)
    mixer=new T.AnimationMixer(model)
    bounds.setFromObject(model,true)
    bounds.getCenter(center)
    const dimensions=bounds.getSize(vec())
    size=Math.max(...dimensions.toArray())
    if(!(size>0 && Number.isFinite(size))) throw Error('Bounds')
    let triangles=0
    model.traverse(o=>{
      if(o instanceof T.Mesh){
        meshes.set(o,o.material)
        if(o instanceof T.SkinnedMesh) o.frustumCulled=false
        if(o.morphTargetInfluences) rest.set(o,o.morphTargetInfluences.slice())
        const names=[o.name,o.geometry.name,o.parent?.name??'']
        if(names.some(n=>/^(Leafspring|Moonwake|Fantasy|Staff|Greatsword|Bow|Longbow|Nock|Arrow|StringBow|Weapon[._-])/i.test(n))) weapons.add(o)
        else if(names.some(n=>/iris|pupil|sclera|eyewhite|eye_white|eye[. _-]|^eyes?$|connguo/i.test(n))) eyes.add(o)
        else if(names.some(n=>/face|cranium|skull|^head($|[._-])/i.test(n))) faces.add(o)
        triangles+=Math.floor((o.geometry.index?.count??o.geometry.attributes.position.count)/3)*(o instanceof T.InstancedMesh?o.count:1)
        o.castShadow=true
        o.receiveShadow=true
      }
    })
    if(!triangles) throw Error('Geometry')
    archer=!!model.getObjectByName('BowNock')
    badge=!!model.getObjectByName('Artwork') && dimensions.y<.3*size
    const room=new RoomEnvironment()
    const pmrem=new T.PMREMGenerator(renderer)
    environment=pmrem.fromScene(room,.04)
    scene.environment=environment.texture
    scene.environmentIntensity=.52
    pmrem.dispose()
    room.dispose()
    key.position.copy(center).addScaledVector(vec().set(-2,4,2),size)
    rim.position.copy(center).addScaledVector(vec().set(2,2,-3),size)
    rim.target.position.copy(center)
    key.target.position.copy(center)
    key.castShadow=true
    key.shadow.mapSize.set(1024,1024)
    Object.assign(key.shadow.camera,{left:-size,right:size,top:size,bottom:-size,near:.1*size,far:8*size})
    key.shadow.camera.updateProjectionMatrix()
    key.shadow.normalBias=size*.002
    key.shadow.bias=-.00025
    floor.scale.setScalar(size*8)
    floor.rotation.x=-Math.PI/2
    floor.position.set(center.x,bounds.min.y-.001*size,center.z)
    floor.receiveShadow=true
    grid=new T.GridHelper(size*8,64,0x7684a2,0x596a88)
    grid.position.copy(floor.position)
    grid.material.transparent=true
    grid.material.depthWrite=false
    scene.add(grid,floor)
    controls.minDistance=.04*size
    controls.maxDistance=30*size
    camera.near=.003*size
    camera.far=100*size
    camera.updateProjectionMatrix()
    configure(settings)
    fit('home')
    ready({face:!!(eyes.size||faces.size),weapon:weapons.size>0 && weapons.size<meshes.size,triangles,dimensions:dimensions.toArray().map(v=>Number(v.toPrecision(3))).join(' × ')+' m',clips})
  }).catch(()=>{if(!disposed) fail()})
  function choose(index:number){
    // Restore the bind pose before switching, including morph weights not
    // targeted by the incoming action. Never carry time between clips.
    mixer?.stopAllAction()
    if(mixer) mixer.time=0
    action=undefined
    rest.forEach((weights,mesh)=>weights.forEach((w,i)=>{mesh.morphTargetInfluences![i]=w}))
    progress(0)
    request()
    if(!mixer || !clips[index]) return
    action=mixer.clipAction(clips[index]).reset().play()
    action.clampWhenFinished=true
    action.paused=true
    mixer.update(0)
    progress(0)
    request()
  }
  function seek(t:number){
    if(!action) return
    // A clamped LoopOnce action can be scrubbed backwards. Hold the end
    // frame even when looping, then restore playback on the next tick.
    const paused=action.paused
    action.paused=true
    action.time=T.MathUtils.clamp(t,0,action.getClip().duration)
    mixer?.update(0)
    action.paused=paused
    progress(t)
    request()
  }
  return {
    configure,choose,seek,fit,focus,
    playback(playing:boolean,speed:number,repeat:boolean){
      if(!action) return
      if(playing && action.time>=action.getClip().duration) action.reset().play()
      action.paused=!playing
      action.timeScale=speed
      action.setLoop(repeat?T.LoopRepeat:T.LoopOnce,repeat?Infinity:1)
      request()
    },
    capture(){
      renderer.render(scene,camera)
      const copy=document.createElement('canvas')
      copy.width=canvas.width
      copy.height=canvas.height
      const ctx=copy.getContext('2d')!
      ctx.fillStyle=settings.pale?'#e3e9f4':'#1b2232'
      ctx.fillRect(0,0,copy.width,copy.height)
      ctx.drawImage(canvas,0,0)
      const a=document.createElement('a')
      a.download='Studio.png'
      a.href=copy.toDataURL('image/png')
      a.click()
    },
    dispose(){
      disposed=true
      signal.abort()
      cancelAnimationFrame(frame)
      observer.disconnect()
      document.removeEventListener('visibilitychange',visibility)
      canvas.removeEventListener('webglcontextlost',fail)
      controls.removeEventListener('change',request)
      controls.dispose()
      mixer?.stopAllAction()
      if(model) mixer?.uncacheRoot(model)
      meshes.forEach((m,o)=>{o.material=m})
      release(scene)
      clay.dispose()
      wire.dispose()
      environment?.dispose()
      key.shadow.dispose()
      renderer.dispose()
      renderer.forceContextLoss()
      canvas.remove()
    }
  }
}

const selectedClip=new Map<string,string>()

export default function Viewer(props:Props) {
  return <Stage key={props.asset.id+props.asset.files.glb} {...props}/>
}
function Stage({asset,en,onAnimated}:Props){
  const l=(vi:string,eng:string)=>en?eng:vi
  const root=useRef<HTMLDivElement>(null), host=useRef<HTMLDivElement>(null)
  const engine=useRef<ReturnType<typeof viewport>>()
  const notify=useRef(onAnimated)
  notify.current=onAnimated
  const [settings,set]=useState(defaults)
  const [stats,ready]=useState<Stats>()
  const [error,fail]=useState(!asset.files.glb)
  const [full,expand]=useState(false)
  const [panel,open]=useState('')
  const [index,select]=useState(-1)
  const [detail,inspect]=useState<Detail>('model')
  const [time,progress]=useState(0)
  const [playing,play]=useState(false)
  const [loop,repeat]=useState(true)
  const [speed,rate]=useState(1)
  const [retry,attempt]=useState(0)
  const clip=stats?.clips[Math.max(0,index)], hits=clip && asset.hits?.[clip.name]
  useEffect(()=>{
    if(error || !host.current || !asset.files.glb) return
    try{
      engine.current=viewport(host.current,asset.files.glb,ready,progress,()=>fail(true))
    }catch{fail(true)}
    return ()=>{engine.current?.dispose();engine.current=undefined}
  },[error,retry,asset.files.glb])
  useEffect(()=>{
    notify.current(!!clip && !error)
    return ()=>notify.current(false)
  },[!!clip,error])
  useEffect(()=>{engine.current?.configure(settings)},[settings,retry])
  // The loaded GLB owns the clip list. Keep the selected clip by name
  // per asset, without retaining disposed actions or playback state.
  const active=useRef(-1)
  useEffect(()=>{
    if(!stats) return
    const last=selectedClip.get(asset.id)
    if(last!==undefined) select(stats.clips.findIndex(c=>c.name===last))
  },[asset.id,stats])
  useEffect(()=>{
    if(active.current!==index){
      engine.current?.choose(index)
      active.current=index
      if(index<0) selectedClip.delete(asset.id)
      else if(clip) selectedClip.set(asset.id,clip.name)
    }
  },[clip,index,asset.id])
  useEffect(()=>{engine.current?.playback(playing,speed,loop)},[playing,speed,loop,index,clip])
  useEffect(()=>{if(clip && !loop && time>=clip.duration) play(false)},[time,loop,clip])
  useEffect(()=>{
    function change(){expand(document.fullscreenElement===root.current)}
    function keys(e:KeyboardEvent){
      if(e.key==='Escape'){
        open('')
        if(!document.fullscreenElement) expand(false)
      }
    }
    document.addEventListener('fullscreenchange',change)
    document.addEventListener('keydown',keys)
    return ()=>{
      document.removeEventListener('fullscreenchange',change)
      document.removeEventListener('keydown',keys)
    }
  },[])
  async function fullscreen(){
    if(full && document.fullscreenElement) await document.exitFullscreen()
    else if(full) expand(false)
    else try{await root.current!.requestFullscreen()}catch{expand(true)}
  }
  function switchView(view:View){
    set({...settings,orbit:false})
    if(view==='home'){inspect('model');engine.current?.focus('model')}
    else engine.current?.fit(view)
    open('')
  }
  function zoom(next:Detail){
    const target=detail===next?'model':next
    set({...settings,orbit:false})
    open('')
    inspect(target)
    engine.current?.focus(target)
  }
  function button(label:string,icon:React.ReactNode,action:()=>void,pressed?:boolean){
    return <button type="button" aria-label={label} title={label} aria-pressed={pressed} onClick={action}>{icon}</button>
  }
  const views:Record<Exclude<View,'fit'|'home'>,string>={
    front:l('Trước','Front'),back:l('Sau','Back'),left:l('Trái','Left'),right:l('Phải','Right'),top:l('Trên','Top')
  }
  const show=(key:string)=>open(key===panel?'':key)
  return <div className={'sv'+(full?' sv-full':'')+(settings.pale?' sv-pale':'')} ref={root}>
    <div className="sv-screen">
      <div className="sv-host" ref={host} onPointerDown={()=>open('')}/>
      {error ? <div className="sv-error" role="alert">
        {asset.files.png && <img src={asset.files.png} alt={asset.name} onError={e=>e.currentTarget.hidden=true}/>}
        <strong><CircleAlert size={16}/> {asset.files.glb?l('Không mở được 3D','3D unavailable'):l('Thiếu tệp GLB','Missing GLB')}</strong>
        <details><summary>{l('Hướng dẫn','Troubleshooting')}</summary>
          {l('Bật tăng tốc đồ họa và WebGL 2, rồi mở lại Studio. Tạo lại mẫu nếu tệp bị thiếu hoặc lỗi.','Enable hardware acceleration and WebGL 2 and reopen Studio. Rebuild missing or damaged files.')}
        </details>
        {asset.files.glb && <button onClick={()=>{ready(undefined);play(false);select(-1);active.current=-1;inspect('model');progress(0);fail(false);attempt(retry+1)}}>{l('Thử lại','Retry')}</button>}
        {full && <button onClick={fullscreen}>{l('Thoát','Exit')}</button>}
      </div> : !stats ? <div className="sv-loading" role="status"><LoaderCircle/>{l('Đang nạp mô hình…','Loading model…')}</div> :
      <>
        <div className="sv-info">
          <span title={l('Tam giác','Triangles')}><Triangle/>{stats.triangles.toLocaleString(en?'en-US':'vi-VN')}</span>
          <span><Box/>{stats.dimensions}</span>
          <span>{stats.clips.length?stats.clips.length+' clip'+(en && stats.clips.length>1?'s':''):l('Model tĩnh','Static model')}</span>
        </div>
        <div className="sv-tools">
          {stats.face && button(l('Cận mặt','Face close-up'),<ScanFace/>,()=>zoom('face'),detail==='face')}
          {stats.weapon && button(l('Xem riêng vũ khí','Isolate weapon'),<Sword/>,()=>zoom('weapon'),detail==='weapon')}
          {button(l('Đặt lại góc nhìn','Reset view'),<RotateCcw/>,()=>switchView('home'))}
          {button(l('Căn vừa','Fit'),<Focus/>,()=>switchView('fit'))}
          {button(l('Góc nhìn','Views'),<Axis3D/>,()=>show('views'),panel==='views')}
          {button(l('Tự xoay camera','Auto orbit'),<Orbit/>,()=>set({...settings,orbit:!settings.orbit}),settings.orbit)}
          <i/>
          {button(l('Lưới sàn','Grid'),<Grid2X2/>,()=>set({...settings,grid:!settings.grid}),settings.grid)}
          {button(l('Vật liệu và ánh sáng','Material and light'),<SlidersHorizontal/>,()=>show('light'),panel==='light')}
          {button(l('Lưu ảnh PNG','Save PNG'),<Camera/>,()=>engine.current?.capture())}
          {button(full?l('Thoát toàn màn hình','Exit fullscreen'):l('Toàn màn hình','Fullscreen'),full?<Minimize/>:<Maximize/>,fullscreen)}
        </div>
        {panel && <div className="sv-menu">
          {panel==='views'?(Object.keys(views) as (keyof typeof views)[]).map(v=><button key={v} onClick={()=>switchView(v)}>{views[v]}</button>):<>
            <label>{l('Bề mặt','Surface')}
              <select value={settings.mode} onChange={e=>set({...settings,mode:e.target.value as Mode})}>
                <option value="original">{l('Gốc','Original')}</option>
                <option value="clay">{l('Đơn sắc','Clay')}</option>
                <option value="wire">Wireframe</option>
              </select>
            </label>
            <label>{l('Ánh sáng','Light')} {Math.round(settings.light*100)}%
              <input type="range" min=".2" max="2" step=".05" value={settings.light} onChange={e=>set({...settings,light:+e.target.value})}/>
            </label>
            <label><input type="checkbox" checked={settings.pale} onChange={e=>set({...settings,pale:e.target.checked})}/>{l('Nền sáng','Light background')}</label>
          </>}
        </div>}
      </>}
    </div>
    {!error && clip && stats && <div className="sv-timeline">
      <select aria-label="Clip" value={index} onChange={e=>{play(false);select(+e.target.value)}}>
        <option value={-1}>{l('Tư thế nghỉ','Rest pose')}</option>
        {stats.clips.map((c,i)=><option key={i} value={i}>{c.name||'Clip '+(i+1)}</option>)}
      </select>
      {button(playing?l('Tạm dừng','Pause'):l('Phát','Play'),playing?<Pause/>:<Play/>,()=>{if(index<0) select(0); play(!playing)})}
      {button(l('Lặp','Loop'),<Repeat/>,()=>repeat(!loop),loop)}
      <select aria-label={l('Tốc độ','Speed')} value={speed} onChange={e=>rate(+e.target.value)}>
        {[.25,.5,.75,1,1.25,1.5,1.75,2].map(v=><option key={v} value={v}>{v}×</option>)}
      </select>
      <output>{index<0?l('Tĩnh','Static'):time.toFixed(2)} / {clip.duration.toFixed(2)} s {asset.fps? ' · '+Math.round(time*asset.fps)+'f':''}</output>
      <div className="sv-scrub">
        {index>=0 && hits && <span title={l('Khoảng trúng đòn','Hit window')} style={{left:100*hits[0]/clip.duration+'%',width:100*(hits[1]-hits[0])/clip.duration+'%'}}/>}
        <input aria-label={l('Thời gian','Time')} type="range" min="0" max={clip.duration} value={time} step="any" onChange={e=>{
          if(index<0){select(0);engine.current?.choose(0);active.current=0;selectedClip.set(asset.id,clip.name)}
          engine.current?.seek(+e.target.value)
        }}/>
      </div>
    </div>}
  </div>
}
