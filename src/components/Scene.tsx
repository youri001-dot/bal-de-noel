const lights=[[430,70],[400,120],[462,128],[372,190],[430,182],[492,196],[346,262],[410,258],[470,262],[532,268]]
const Box=({x,y,w,h,c,r}:{x:number;y:number;w:number;h:number;c:string;r:string})=>(<g>
  <rect x={x} y={y} width={w} height={h} rx="5" fill={c}/><rect x={x} y={y} width={w} height="14" rx="4" fill="#000" opacity=".12"/>
  <rect x={x+w/2-8} y={y} width="16" height={h} fill={r}/><rect x={x} y={y+h*.4} width={w} height="12" fill={r} opacity=".8"/>
  <ellipse cx={x+w/2-16} cy={y-8} rx="18" ry="11" fill="none" stroke={r} strokeWidth="7" transform={`rotate(-20 ${x+w/2-16} ${y-8})`}/>
  <ellipse cx={x+w/2+16} cy={y-8} rx="18" ry="11" fill="none" stroke={r} strokeWidth="7" transform={`rotate(20 ${x+w/2+16} ${y-8})`}/></g>)
const Ball=({x,y,r,a,b,top}:{x:number;y:number;r:number;a:string;b:string;top:number})=>(<g>
  <line x1={x} y1={top} x2={x} y2={y-r} stroke="#e8b27a" strokeWidth="1.5"/>
  <circle cx={x} cy={y} r={r} fill={`url(#${a})`}/><circle cx={x-r*.35} cy={y-r*.35} r={r*.18} fill="#fff" opacity=".6"/><rect x={x-5} y={y-r-5} width="10" height="7" fill={b}/></g>)
export default function Scene(){
  return(<svg viewBox="0 0 580 420" className="w-full h-auto" role="img" aria-label="Cadeaux, boules dorées et sapin illuminé">
    <defs>
      <radialGradient id="red" cx=".35" cy=".3"><stop offset="0" stopColor="#f07a62"/><stop offset="1" stopColor="#7d1d1d"/></radialGradient>
      <radialGradient id="gld" cx=".35" cy=".3"><stop offset="0" stopColor="#fbe3a6"/><stop offset="1" stopColor="#a8742a"/></radialGradient>
      <radialGradient id="glow"><stop offset="0" stopColor="#ffd78a" stopOpacity=".95"/><stop offset="1" stopColor="#ffd78a" stopOpacity="0"/></radialGradient></defs>
    {[0,1,2,3].map(i=><polygon key={i} points={`430,${30+i*62} ${430-48-i*30},${130+i*62} ${430+48+i*30},${130+i*62}`} fill={i%2?'#2b5a49':'#234c3d'}/>)}
    {lights.map(([x,y],i)=><g key={i}><circle cx={x} cy={y} r="16" fill="url(#glow)"/><circle cx={x} cy={y} r="3.5" fill="#ffe7b0"/></g>)}
    <path d="M300 150 Q360 215 430 190 T560 230" fill="none" stroke="#e8b27a" strokeWidth="2" strokeDasharray="2 6"/>
    <Ball x={90} y={110} r={26} a="red" b="#e8b27a" top={0}/><Ball x={170} y={80} r={20} a="gld" b="#b9822f" top={0}/><Ball x={300} y={96} r={22} a="red" b="#e8b27a" top={0}/>
    <Box x={150} y={170} w={150} h={130} c="#ecd8b4" r="#c99a4e"/><Box x={310} y={235} w={130} h={80} c="#1e5a45" r="#e8b27a"/>
    <Box x={60} y={245} w={90} h={70} c="#b8453a" r="#f3e0b8"/><Box x={235} y={300} w={90} h={52} c="#f3e0b8" r="#b8453a"/>
    <Ball x={480} y={320} r={26} a="gld" b="#b9822f" top={294}/><Ball x={140} y={338} r={20} a="red" b="#e8b27a" top={318}/>
    <path d="M0 372 Q80 340 180 362 T380 358 T580 366 V420 H0Z" fill="#f4e3cc"/><path d="M0 395 Q120 372 260 390 T580 384 V420 H0Z" fill="#fff8ec"/>
  </svg>)}
