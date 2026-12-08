import {useMemo,useRef,useState} from 'react'
import {ImagePlus,X} from 'lucide-react'
import {checkImage} from '../lib/validate'
import {upload} from '../config/event'
export default function Dropzone({files,onChange}:{files:File[];onChange:(f:File[])=>void}){
  const input=useRef<HTMLInputElement>(null);const [err,setErr]=useState('');const [over,setOver]=useState(false)
  const urls=useMemo(()=>files.map(f=>URL.createObjectURL(f)),[files])
  function add(list:FileList|null){if(!list)return;const cur=[...files];const errs:string[]=[]
    Array.from(list).forEach(f=>{const e=checkImage(f,cur.length);if(e)errs.push(e);else cur.push(f)})
    setErr(errs.join(' '));onChange(cur)}
  return(<div>
    <div onDragOver={e=>{e.preventDefault();setOver(true)}} onDragLeave={()=>setOver(false)}
      onDrop={e=>{e.preventDefault();setOver(false);add(e.dataTransfer.files)}}
      className={`rounded-3xl border-2 border-dashed p-8 text-center transition ${over?'border-gold bg-gold/10':'border-cream/25'}`}>
      <ImagePlus className="mx-auto text-gold" size={32}/>
      <p className="mt-3 text-sm">Glisse tes images ici ou</p>
      <button type="button" className="btn btn-ghost mt-3" onClick={()=>input.current?.click()} disabled={files.length>=upload.max}>Choisir des fichiers</button>
      <p className="mt-3 text-xs text-cream/60">JPG, PNG, WEBP · 1 Mo max · {upload.max} images max</p>
      <input ref={input} type="file" hidden multiple accept={upload.types.join(',')} onChange={e=>{add(e.target.files);e.target.value=''}}/></div>
    {err&&<p role="alert" className="mt-2 text-sm text-[#b3261e]">{err}</p>}
    <ul className="mt-4 grid grid-cols-3 gap-3">{urls.map((u,i)=><li key={u} className="relative aspect-square">
      <img src={u} alt={files[i].name} className="h-full w-full rounded-2xl object-cover"/>
      <button type="button" aria-label={`Supprimer ${files[i].name}`} onClick={()=>onChange(files.filter((_,k)=>k!==i))}
        className="absolute -right-2 -top-2 grid h-8 w-8 place-items-center rounded-full bg-accent"><X size={16}/></button></li>)}</ul>
  </div>)}
