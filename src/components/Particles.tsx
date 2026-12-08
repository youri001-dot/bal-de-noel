import {useMemo} from 'react'
import {motion,useReducedMotion} from 'framer-motion'
export default function Particles({n=36}:{n?:number}){
  const reduce=useReducedMotion()
  const dots=useMemo(()=>Array.from({length:n},()=>({x:Math.random()*100,y:Math.random()*100,s:1+Math.random()*3,d:4+Math.random()*6,o:Math.random()*4})),[n])
  if(reduce)return null
  return(<div aria-hidden className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
    {dots.map((p,i)=><motion.span key={i} className="absolute rounded-full bg-gold"
      style={{left:`${p.x}%`,top:`${p.y}%`,width:p.s,height:p.s}}
      animate={{opacity:[0,.8,0],y:[0,-24]}} transition={{duration:p.d,repeat:Infinity,delay:p.o}}/>)}</div>)}
