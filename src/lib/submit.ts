import {event,steps} from '../config/event'
/** Envoi via FormSubmit (AJAX). Succès uniquement si FormSubmit répond success=true. */
export async function submitApplication(values:Record<string,string>,images:File[]){
  const fd=new FormData()
  steps.flatMap(s=>s.fields).filter(f=>f.type!=='files').forEach(f=>fd.append(f.label,values[f.name]||'—'))
  fd.append('Images jointes (nombre)',String(images.length))
  fd.append('_subject',event.subject);fd.append('_template','table');fd.append('_captcha','false')
  fd.append('_honey','')
  images.forEach(i=>fd.append('attachment',i,i.name))
  const r=await fetch(`https://formsubmit.co/ajax/${event.email}`,{method:'POST',headers:{Accept:'application/json'},body:fd})
  const j=await r.json().catch(()=>null)
  if(!r.ok||!j||String(j.success)!=='true')throw new Error(j?.message||event.messages.error)
}
