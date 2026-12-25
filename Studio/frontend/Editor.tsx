import { AudioLines, Check, Palette, RotateCcw, Ruler } from 'lucide-react'
import { useState } from 'react'

type Field = 'variant' | 'profession' | 'weapon' | 'body' | 'face' | 'ears' | 'hair' | 'bangs' | 'eyes' | 'outfit'
type Preset = Record<Field, string> & {palette:string[], clips:string[]}
type Shape = Record<string,number>
type Limits = Record<string,[number,number]>
export type Catalog = {
  options:Record<Field,Record<string,[string,string]>>
  presets:Record<string,Preset>
  pairs:Record<string,Record<string,string[]>>
  shape:Limits
  weapon_shape:Limits
}
type Draft = Preset & {shape?:Shape,weapon_shape?:Shape}
type Weapon = {weapon:string,weapon_shape?:Shape}
type Props = {
  en:boolean, catalog:Catalog, avatar:boolean, draft:Draft, gear:Weapon,
  edit:(next:Draft)=>void, equip:(next:Weapon)=>void
}
export function useEditor(catalog:Catalog|undefined, avatar:boolean, en:boolean){
  const [modified,edit]=useState<Draft>()
  const [chosen,equip]=useState<Weapon>()
  const draft=modified || (catalog && (catalog.presets.mage ?? Object.values(catalog.presets)[0]))
  if(!catalog || !draft) return {valid:false,fields:{},form:null}
  const gear=chosen || {weapon:draft.weapon}
  const supported=catalog.pairs[draft.profession]?.[draft.weapon] || []
  const valid=avatar ? draft.clips.length>0 && draft.clips.every(c=>supported.includes(c)) : !!catalog.options.weapon[gear.weapon]
  return {
    fields: avatar ? draft : gear, valid,
    form:<Editor key={avatar?'avatar':'gear'} {...{en,catalog,avatar,draft,gear,edit,equip}}/>
  }
}

export default function Editor({en,catalog,avatar,draft,gear,edit,equip}:Props){
  const [panel,show]=useState('clips')
  const l=(vi:string,eng:string)=>en?eng:vi
  const {options,presets,pairs}=catalog
  const clips=pairs[draft.profession]?.[draft.weapon] || []
  const labels:Record<Field,string>={
    variant:l('Mẫu nhân vật','Preset'),profession:l('Nghề nghiệp','Profession'),weapon:l('Vũ khí','Weapon'),
    body:l('Vóc dáng','Build'),face:l('Khuôn mặt','Face'),ears:l('Tai','Ears'),hair:l('Kiểu tóc','Hair'),
    bangs:l('Tóc mái','Bangs'),eyes:l('Dáng mắt','Eyes'),outfit:l('Trang phục','Outfit')
  }
  const sizes:Record<string,string>={
    head:l('Đầu','Head'),eyes:l('Mắt','Eyes'),hair_length:l('Độ dài tóc','Hair length'),
    brim:l('Vành mũ','Hat brim'),robe_length:l('Độ dài áo','Coat length'),ear_length:l('Độ dài tai','Ear length'),
    weapon_width:l('Độ rộng vũ khí','Weapon width'),weapon_length:l('Độ dài vũ khí','Weapon length')
  }
  const swatches=[l('Màu chính','Primary'),l('Màu phụ','Secondary'),l('Viền','Trim'),l('Điểm nhấn','Accent'),l('Tóc','Hair'),l('Da','Skin')]
  function applies(key:string,model:Draft){
    return (key!=='ear_length'||model.ears==='elf') && (key!=='brim'||model.outfit==='robe')
  }
  function change(field:Field,value:string){
    if(!avatar){equip({...gear,weapon:value});return}
    if(field==='variant'){edit(presets[value]);return}
    const next:Draft={...draft,[field]:value}
    if(field==='profession'||field==='weapon'){
      // Prefer the user's current profession whenever it supports this weapon.
      if(!pairs[next.profession]?.[next.weapon]){
        if(field==='profession') next.weapon=Object.keys(pairs[value])[0]
        else next.profession=Object.keys(pairs).find(p=>pairs[p][value])!
      }
      const available=pairs[next.profession][next.weapon]
      next.clips=draft.clips.filter(c=>available.includes(c))
      if(!next.clips.length) next.clips=available.slice(0,1)
    }
    if(next.shape){
      next.shape=Object.fromEntries(Object.entries(next.shape).filter(([key])=>applies(key,next)))
      if(!Object.keys(next.shape).length) delete next.shape
    }
    edit(next)
  }
  function field(key:Field){
    const value=avatar?draft[key]:gear.weapon
    const keys=Object.keys(options[key]).filter(id=>{
      if(key==='profession') return !!Object.keys(pairs[id]||{}).length
      if(key==='weapon' && avatar) return Object.values(pairs).some(all=>all[id]?.length)
      if(key==='variant') return !!presets[id]
      return true
    })
    return <label key={key}>{labels[key]}
      <select name={key} aria-label={labels[key]} value={value} onChange={e=>change(key,e.target.value)}>
        {keys.map(id=><option key={id} value={id}>{options[key][id][en?1:0]}</option>)}
      </select>
    </label>
  }
  function ranges(type:'shape'|'weapon_shape'){
    const values=type==='shape'?draft.shape:avatar?draft.weapon_shape:gear.weapon_shape
    return Object.entries(catalog[type]).filter(([key])=>applies(key,draft)).map(([key,[min,max]])=>{
      // RC2 ranger eyes used a smaller implicit scale in character.py.
      const initial=key==='eyes'&&draft.variant==='ranger'?0.91:1
      const value=values?.[key]??initial
      return <label key={key} className="dimension">
        <span>{sizes[key]||key}</span>
        <input name={key} aria-label={sizes[key]||key} type="range" min={min} max={max} step=".01" value={value}
          onChange={e=>{
            const changed={...values,[key]:+e.target.value}
            if(changed[key]===initial) delete changed[key]
            const shape=Object.keys(changed).length?changed:undefined
            if(avatar) edit({...draft,[type]:shape})
            else equip({...gear,weapon_shape:shape})
          }}/>
        <output>{Math.round(100*value)}%</output>
      </label>
    })
  }
  function tab(id:string,title:string,Icon:typeof Check){
    return <button aria-pressed={panel===id} onClick={()=>show(id)}><Icon/>{title}</button>
  }
  return <section className="editor">
    <div className="line">
      <b>{l('Dựng theo mẫu','Template build')}</b>
      <button className="reset" onClick={()=>avatar?edit(presets[draft.variant]):equip({weapon:gear.weapon})}>
        <RotateCcw/>{l('Đặt lại','Reset')}
      </button>
    </div>
    <div className="choices">
      {avatar&&field('variant')}
      {avatar&&field('profession')}
      {field('weapon')}
    </div>
    {avatar && <>
      <small>{l('Nghề và vũ khí tự ghép theo cặp tương thích.','Profession and weapon stay compatible.')}</small>
      <div className="panels">
        {tab('clips','Clip'+(en?'s':'')+' · '+draft.clips.length,AudioLines)}
        {tab('look',l('Diện mạo','Looks'),Palette)}
        {tab('size',l('Tỷ lệ','Scale'),Ruler)}
      </div>
      {panel==='clips'&&<div className="clip-grid">
        {clips.map(clip=><label key={clip}>
          <input type="checkbox" name="clips" value={clip} checked={draft.clips.includes(clip)}
            onChange={()=>edit({...draft,clips:clips.filter(c=>c===clip?!draft.clips.includes(c):draft.clips.includes(c))})}/>
          {clip}
        </label>)}
      </div>}
      {panel==='look'&&<>
        <div className="features">{(['body','face','eyes','ears','hair','bangs','outfit'] as Field[]).map(field)}</div>
        <div className="palette">{draft.palette.map((color,i)=>
          <input key={i} name={'palette-'+i} type="color" aria-label={swatches[i]} title={swatches[i]+' · '+color}
            value={color} onChange={e=>edit({...draft,palette:draft.palette.map((v,j)=>i===j?e.target.value:v)})}/>
        )}</div>
      </>}
      {!draft.clips.length&&<p role="alert">{l('Chọn ít nhất một clip để dựng.','Pick at least one clip to build.')}</p>}
    </>}
    {(!avatar||panel==='size')&&<div className="dimensions">
      {avatar&&ranges('shape')}
      {ranges('weapon_shape')}
    </div>}
  </section>
}
