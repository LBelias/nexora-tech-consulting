import {useRef,useState} from 'react';
import type {PointerEvent} from 'react';
import {motion, useScroll, useSpring, useTransform, type MotionStyle} from 'framer-motion';
import {testimonials} from '../../data/content';
import {Container} from '../ui/Container';
import {useReducedMotion} from '../../hooks/useReducedMotion';
const positions=[{x:2,y:4,r:-5},{x:34,y:0,r:9},{x:65,y:5,r:-4},{x:17,y:20,r:3},{x:48,y:23,r:-6},{x:4,y:39,r:-4},{x:35,y:42,r:2},{x:66,y:40,r:-5},{x:17,y:59,r:4},{x:49,y:61,r:-3},{x:5,y:78,r:-5},{x:60,y:79,r:5}];
function ScrollCard({children,index,style}:{children:React.ReactNode;index:number;style:MotionStyle}){
 const ref=useRef<HTMLElement>(null);
 const reduced=useReducedMotion();
 const {scrollYProgress}=useScroll({target:ref,offset:['start end','start 55%']});
 const progress=useSpring(scrollYProgress,{stiffness:160,damping:30});
 const opacity=useTransform(progress,[0,1],[.12,1]);
 const y=useTransform(progress,[0,1],[70+index%3*24,0]);
 return <figure ref={ref} className="testimonial-float" style={style as React.CSSProperties}><motion.div style={reduced?undefined:{opacity,y}}>{children}</motion.div></figure>
}
export default function Testimonials(){
 const reduced=useReducedMotion();
 const [liked,setLiked]=useState<string[]>([]);
 const cards=useRef<(HTMLDivElement|null)[]>([]);
 function reset(){cards.current.forEach(card=>{if(card)card.style.transform='translate(0px,0px)'})}
 function repel(e:PointerEvent<HTMLDivElement>){if(reduced||e.pointerType!=='mouse'||!window.matchMedia('(min-width:1024px)').matches)return;cards.current.forEach(card=>{if(!card)return;const anchor=card.closest('figure');if(!anchor)return;const b=anchor.getBoundingClientRect();const dx=b.left+b.width/2-e.clientX,dy=b.top+b.height/2-e.clientY;const d=Math.hypot(dx,dy);const radius=Math.hypot(b.width/2,b.height/2)+65;const force=Math.max(0,1-d/radius)*180;const angle=d<1?Math.PI/4:Math.atan2(dy,dx);card.style.transform='translate('+Math.cos(angle)*force+'px,'+Math.sin(angle)*force+'px)'})}
 return <section aria-labelledby="quotes-title" className="section overflow-hidden"><Container>
 <h2 id="quotes-title" className="text-h2 font-semibold text-center">What people say</h2><p className="text-center text-caption text-fg-muted mt-3">Illustrative testimonials — fictional examples, not actual customer feedback.</p>

 <div className="relative mx-auto mt-12 grid gap-4 md:block testimonial-collage" onPointerMove={repel} onPointerLeave={reset} onPointerCancel={reset}>
 {testimonials.map((t,i)=>{const p=positions[i%positions.length];return <ScrollCard key={t.name} index={i} style={{'--card-x':p.x+'%','--card-y':p.y+'%','--card-rotation':p.r+'deg'} as MotionStyle}>
 <div ref={el=>{cards.current[i]=el}} className="bg-white text-slate-900 rounded-2xl p-5 shadow-lg" style={{transition:reduced?undefined:"transform 180ms ease-out"}}><div className="flex items-center gap-3 mb-3"><span aria-hidden="true" className="w-10 h-10 shrink-0 rounded-full bg-slate-100 flex items-center justify-center font-mono text-slate-600">{t.name.split(' ').map(n=>n[0]).join('')}</span><figcaption><p className="font-semibold text-sm">{t.name}</p></figcaption></div><blockquote className="text-sm leading-relaxed">“{t.quote}”</blockquote><div className="mt-3 flex gap-4"><button type="button" aria-label={'Like example by '+t.name} aria-pressed={liked.includes(t.name)} onPointerMove={e=>{e.stopPropagation();reset()}} onClick={()=>setLiked(prev=>prev.includes(t.name)?prev.filter(n=>n!==t.name):[...prev,t.name])} className={'inline-flex items-center gap-2 rounded p-2 '+(liked.includes(t.name)?'text-rose-600':'text-slate-500')}><svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill={liked.includes(t.name)?'currentColor':'none'} stroke="currentColor" strokeWidth="1.5"><path d="M20 8c0-5-6-6-8-2-2-4-8-3-8 2 0 4 8 10 8 10s8-6 8-10Z"/></svg><span className="text-xs">{liked.includes(t.name)?1:0}</span></button></div></div></ScrollCard>})}
 </div></Container></section>
}
