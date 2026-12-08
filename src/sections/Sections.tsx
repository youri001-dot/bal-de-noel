import {Palette,BookOpen,Shirt,Music2,Sparkles,Heart,Snowflake,Gift} from 'lucide-react'
import Scene from '../components/Scene'
import {event} from '../config/event'
const icons:Record<string,typeof Palette>={palette:Palette,book:BookOpen,shirt:Shirt,music:Music2}
const tints=['#b8453a','#2f5a4b','#c99a4e','#7d1d1d']
export function Concours(){
  return(<section id="concours" className="mx-auto max-w-6xl px-5 py-20">
    <div className="text-center"><h2 className="font-display text-4xl font-semibold sm:text-6xl">Ce que tu vas imaginer</h2>
      <div className="mx-auto mt-4 flex max-w-xs items-center gap-3 text-accent"><span className="h-px flex-1 bg-accent/40"/><Gift size={20}/><span className="h-px flex-1 bg-accent/40"/></div>
      <p className="mx-auto mt-5 max-w-xl text-bg/75">{event.aboutText}</p></div>
    <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {event.cards.map((c,i)=>{const I=icons[c.k];return(
      <article key={c.t} className="group rounded-2xl bg-[#fff8ec] p-3 shadow-[0_10px_30px_-12px_rgba(30,63,55,.35)] transition hover:-translate-y-1">
        <div className="relative grid aspect-[4/3] place-items-center overflow-hidden rounded-xl"
          style={{background:`radial-gradient(circle at 25% 25%,rgb(255 215 138/.75),transparent 35%),radial-gradient(circle at 78% 70%,${tints[i]},transparent 60%),#1e3f37`}}>
          <span className="absolute left-3 top-3 rounded bg-accent px-2 py-1 text-xs font-semibold text-[#fff8ec]">{c.tag}</span>
          <I size={54} strokeWidth={1.2} className="text-[#fbe3a6] transition group-hover:scale-110"/></div>
        <div className="px-2 pb-3 pt-4"><h3 className="font-display text-2xl font-semibold">{c.t}</h3>
          <p className="mt-1 min-h-[3.5rem] text-sm text-bg/70">{c.d}</p>
          <a href="#candidature" className="btn mt-4 w-full bg-bg text-cream !min-h-[44px] text-sm">Je participe</a></div></article>)})}</div>
  </section>)}
export function Banner(){
  const b=event.banner
  return(<section className="bg-bg text-cream"><div className="mx-auto grid max-w-6xl items-center gap-6 px-6 py-16 md:grid-cols-2">
    <div className="order-2 md:order-1"><Scene/></div>
    <div className="order-1 md:order-2"><h2 className="font-display text-4xl font-semibold leading-tight sm:text-5xl">{b.a}<br/><span className="italic text-gold">{b.b}</span></h2>
      <p className="mt-5 max-w-md text-cream/80">{b.text}</p><a href="#candidature" className="btn btn-primary mt-7">{b.cta}</a></div></div></section>)}
const fi=[Sparkles,Heart,Snowflake]
export function Features(){
  return(<section className="mx-auto max-w-5xl px-5 py-16"><div className="grid gap-10 md:grid-cols-3 md:divide-x md:divide-accent/30">
    {event.about.map((a,i)=>{const I=fi[i];return(<div key={a.t} className="px-6 text-center"><I className="mx-auto text-accent" size={34} strokeWidth={1.3}/>
      <h3 className="mt-4 font-display text-2xl font-semibold">{a.t}</h3><p className="mx-auto mt-2 max-w-[16rem] text-sm text-bg/70">{a.d}</p></div>)})}</div></section>)}
export function Footer(){
  return(<footer className="bg-[#14302a] px-6 pb-8 pt-14 text-cream"><div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
    <div><p className="font-display text-3xl font-semibold">{event.name}</p><p className="mt-1 text-sm text-gold">{event.edition}</p><p className="mt-4 max-w-xs text-sm text-cream/70">{event.footer}</p></div>
    <nav aria-label="Pied de page"><p className="font-semibold text-gold">Explorer</p><ul className="mt-3 space-y-2 text-sm text-cream/80">
      <li><a className="hover:text-gold" href="#concours">Le concours</a></li><li><a className="hover:text-gold" href="#candidature">Candidater</a></li><li><a className="hover:text-gold" href="#accueil">Haut de page</a></li></ul></nav>
    <div><p className="font-semibold text-gold">Contact</p><p className="mt-3 text-sm"><a className="underline hover:text-gold" href={`mailto:${event.email}`}>{event.email}</a></p></div></div>
    <p className="mx-auto mt-12 max-w-6xl border-t border-cream/15 pt-5 text-xs text-cream/50">© 2026 {event.name}. Tous droits réservés.</p></footer>)}
