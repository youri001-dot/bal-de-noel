import {motion} from 'framer-motion'
import Scene from '../components/Scene'
import Particles from '../components/Particles'
import {event} from '../config/event'
export default function Hero(){
  const rise=(d:number)=>({initial:{opacity:0,y:28},animate:{opacity:1,y:0},transition:{duration:.9,delay:d,ease:'easeOut' as const}})
  return(<section id="accueil" className="px-3 sm:px-6 pt-3 sm:pt-6">
    <div className="relative overflow-hidden rounded-[2rem] bg-bg text-cream"
      style={{backgroundImage:'radial-gradient(60% 80% at 80% 40%,rgb(232 178 122/.28),transparent 70%),radial-gradient(40% 50% at 10% 100%,rgb(184 69 58/.25),transparent 70%)'}}>
      <Particles n={26}/>
      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-4 px-6 py-14 sm:px-12 md:grid-cols-[1.05fr_1fr] md:py-20">
        <div>
          <motion.p {...rise(.1)} className="text-sm text-gold">Concours {event.edition} · {event.name}</motion.p>
          <motion.h1 {...rise(.25)} className="mt-4 font-display text-5xl font-semibold leading-[1.02] sm:text-6xl lg:text-7xl">
            {event.hero.a}<br/><span className="italic text-gold">{event.hero.b}</span></motion.h1>
          <motion.p {...rise(.5)} className="mt-6 max-w-md leading-relaxed text-cream/85">{event.intro}</motion.p>
          <motion.div {...rise(.7)} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#candidature" className="btn btn-primary">Soumettre ma candidature</a>
            <a href="#concours" className="btn btn-ghost">Découvrir le concours</a></motion.div>
        </div>
        <motion.div initial={{opacity:0,scale:.92}} animate={{opacity:1,scale:1}} transition={{duration:1.2,delay:.3}}><Scene/></motion.div>
      </div></div></section>)}
