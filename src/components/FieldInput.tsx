import {Field} from '../config/event'
import {count} from '../lib/validate'
export default function FieldInput({f,value,error,onChange}:{f:Field;value:string;error?:string;onChange:(v:string)=>void}){
  const id=`f-${f.name}`
  const common={id,value,'aria-invalid':!!error,'aria-describedby':error?`${id}-e`:undefined,
    placeholder:f.placeholder,className:'input'}
  const n=f.unit?count(value,f.unit):0;const ok=!!f.unit&&n>=(f.min||0)&&n<=(f.max||1e9)
  const pct=f.unit&&f.min?Math.min(100,(n/f.min)*100):0
  return(<div className="mb-5"><label htmlFor={id} className="mb-2 block text-sm text-cream/85">{f.label}{f.required&&<span className="text-gold"> *</span>}</label>
    {f.type==='textarea'?<textarea {...common} rows={f.rows||5} onChange={e=>onChange(e.target.value)}/>:<input {...common} type="text" onChange={e=>onChange(e.target.value)}/>}
    {f.unit&&<div className="mt-2"><div className="h-1.5 rounded bg-cream/10 overflow-hidden"><div className={`h-full transition-all ${ok?'bg-gold':'bg-accent'}`} style={{width:`${pct}%`}}/></div>
      <p className="mt-1 text-xs text-cream/60" aria-live="polite">{n} {f.unit==='lines'?'lignes':'mots'} · min {f.min}{f.max?` · max ${f.max}`:''}</p></div>}
    {error&&<p id={`${id}-e`} role="alert" className="mt-1 text-sm text-[#b3261e]">{error}</p>}</div>)}
