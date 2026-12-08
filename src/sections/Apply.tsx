import {useEffect,useMemo,useRef,useState} from 'react'
import {AnimatePresence,motion} from 'framer-motion'
import {ChevronLeft,ChevronRight,Send,Loader2,Pencil,PartyPopper} from 'lucide-react'
import {event,steps} from '../config/event'
import {validateField} from '../lib/validate'
import {submitApplication} from '../lib/submit'
import FieldInput from '../components/FieldInput'
import Dropzone from '../components/Dropzone'
type Vals=Record<string,string>
const load=():{v:Vals;s:number}=>{try{return JSON.parse(localStorage.getItem(event.storageKey)||'')||{v:{},s:0}}catch{return{v:{},s:0}}}
export default function Apply(){
  const init=useRef(load()).current
  const [vals,setVals]=useState<Vals>(init.v||{});const [step,setStep]=useState(Math.min(init.s||0,steps.length))
  const [imgs,setImgs]=useState<File[]>([]);const [errs,setErrs]=useState<Vals>({});const [dir,setDir]=useState(1)
  const [status,setStatus]=useState<'idle'|'sending'|'ok'|'error'>('idle');const [msg,setMsg]=useState('');const lock=useRef(false)
  const thumbs=useMemo(()=>imgs.map(f=>URL.createObjectURL(f)),[imgs])
  useEffect(()=>{try{localStorage.setItem(event.storageKey,JSON.stringify({v:vals,s:step}))}catch{}},[vals,step])
  const isRecap=step===steps.length;const cur=steps[step]
  const check=(i:number)=>{const e:Vals={};steps[i].fields.forEach(f=>{const m=validateField(f,vals[f.name]);if(m)e[f.name]=m});return e}
  const go=(to:number)=>{setDir(to>step?1:-1);setErrs({});setStep(to)}
  const next=()=>{const e=check(step);setErrs(e);if(!Object.keys(e).length)go(step+1)}
  const send=async()=>{
    if(lock.current)return
    for(let i=0;i<steps.length;i++){const e=check(i);if(Object.keys(e).length){go(i);setErrs(e);return}}
    lock.current=true;setStatus('sending')
    try{await submitApplication(vals,imgs);setStatus('ok');try{localStorage.removeItem(event.storageKey)}catch{}}
    catch(e:any){setStatus('error');setMsg(e?.message||event.messages.error)}finally{lock.current=false}}
  const reset=()=>{setVals({});setImgs([]);setStep(0);setStatus('idle')}
  const pct=(step/steps.length)*100
  const shell='paper mx-auto max-w-2xl rounded-[2rem] bg-card p-6 sm:p-10 shadow-[0_30px_80px_-20px_rgba(0,0,0,.6)] ring-4 ring-gold/40'
  if(status==='ok')return(<section id="candidature" className="bg-bg text-cream px-5 py-24"><motion.div initial={{scale:.9,opacity:0}} animate={{scale:1,opacity:1}} className={`${shell} text-center`}>
    <PartyPopper className="mx-auto text-gold" size={44}/><h2 className="font-display text-4xl mt-4 text-gold">Merci !</h2>
    <p className="mt-4 whitespace-pre-line text-cream/90">{event.messages.success}</p>
    {imgs.length>0&&<p className="mt-4 text-xs text-cream/60">Les pièces jointes ne sont pas confirmées par le service d’envoi : garde tes images et transmets-les à {event.email} si on te le demande.</p>}
    <a href="#accueil" onClick={reset} className="btn btn-primary mt-8">Retour à l’accueil</a></motion.div></section>)
  return(<section id="candidature" className="bg-bg text-cream px-5 py-24">
    <h2 className="text-center font-display text-4xl sm:text-5xl text-[#e8b27a] mb-10">Ta candidature</h2>
    <div className={shell}>
      <div className="mb-8" role="progressbar" aria-valuemin={0} aria-valuemax={steps.length} aria-valuenow={step}>
        <div className="flex justify-between text-xs text-cream/60 mb-2"><span>{isRecap?'Récapitulatif':`Étape ${step+1} / ${steps.length}`}</span><span>{Math.round(isRecap?100:pct)}%</span></div>
        <div className="h-2 rounded-full bg-cream/10"><motion.div className="h-full rounded-full bg-gradient-to-r from-accent to-gold" animate={{width:`${isRecap?100:pct}%`}}/></div></div>
      <AnimatePresence mode="wait" custom={dir}>
        <motion.div key={step} initial={{opacity:0,x:40*dir}} animate={{opacity:1,x:0}} exit={{opacity:0,x:-40*dir}} transition={{duration:.3}}>
          {!isRecap&&cur&&<>
            <h3 className="font-display text-3xl mb-2">{cur.title}</h3>
            {cur.question&&<p className="mb-6 text-cream/75">{cur.question}</p>}
            {cur.fields.map(f=>f.type==='files'?<Dropzone key={f.name} files={imgs} onChange={setImgs}/>:
              <FieldInput key={f.name} f={f} value={vals[f.name]||''} error={errs[f.name]} onChange={v=>setVals(p=>({...p,[f.name]:v}))}/>)}</>}
          {isRecap&&<div>
            <h3 className="font-display text-3xl mb-6">Relis ta candidature</h3>
            {steps.map((s,i)=><div key={s.id} className="mb-5 rounded-2xl bg-black/20 p-4">
              <div className="flex items-center justify-between"><h4 className="text-gold font-display text-xl">{s.title}</h4>
                <button type="button" onClick={()=>go(i)} className="flex items-center gap-1 text-xs underline min-h-[40px]"><Pencil size={12}/>Modifier</button></div>
              {s.fields.map(f=>f.type==='files'?<div key={f.name} className="mt-2 flex gap-2">{thumbs.length?thumbs.map((u,k)=><img key={u} src={u} alt={imgs[k].name} className="h-16 w-16 rounded-xl object-cover"/>):<p className="text-sm text-cream/50">Aucune image</p>}</div>:
                <p key={f.name} className="mt-2 text-sm"><span className="text-cream/60">{f.label} : </span><span className="whitespace-pre-line">{vals[f.name]||'—'}</span></p>)}</div>)}
            {status==='error'&&<p role="alert" className="mb-4 text-[#b3261e]">{msg}</p>}</div>}
        </motion.div></AnimatePresence>
      <div className="mt-8 flex justify-between gap-3">
        <button type="button" className="btn btn-ghost" disabled={step===0||status==='sending'} onClick={()=>go(step-1)}><ChevronLeft size={18}/>Précédent</button>
        {isRecap?<button type="button" className="btn btn-primary" disabled={status==='sending'} onClick={send}>
          {status==='sending'?<><Loader2 className="animate-spin" size={18}/>Envoi…</>:<><Send size={18}/>Envoyer ma candidature</>}</button>
        :<button type="button" className="btn btn-primary" onClick={next}>{step===steps.length-1?'Récapitulatif':'Suivant'}<ChevronRight size={18}/></button>}
      </div></div></section>)}
