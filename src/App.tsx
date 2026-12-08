import {TreePine} from 'lucide-react'
import Hero from './sections/Hero'
import Apply from './sections/Apply'
import {Concours,Banner,Features,Footer} from './sections/Sections'
import {event} from './config/event'
export default function App(){
  return(<>
    {/* barre d'en-tête classique, dans le flux : ni sticky, ni transparente */}
    <header className="bg-[#fff8ec] border-b border-bg/10"><nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5" aria-label="Navigation principale">
      <a href="#accueil" className="flex items-center gap-2 font-display text-2xl font-semibold"><TreePine className="text-accent" size={22}/>{event.name}</a>
      <div className="flex items-center gap-5 text-sm"><a href="#concours" className="hidden hover:text-accent sm:block">Le concours</a>
        <a href="#candidature" className="btn btn-primary !min-h-[40px] !px-5">Candidater</a></div></nav></header>
    <main><Hero/><Concours/><Banner/><Features/><Apply/></main><Footer/></>)}
