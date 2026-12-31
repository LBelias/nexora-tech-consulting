import {useState} from 'react';
import {motion,useMotionValue,useSpring,useTransform,useReducedMotion} from 'framer-motion';
import type {PointerEvent} from 'react';
function ArchitectureGraphic(){
 const reduced=useReducedMotion();
 const x=useMotionValue(0),y=useMotionValue(0),active=useMotionValue(0);
 const sx=useSpring(x,{stiffness:140,damping:22}),sy=useSpring(y,{stiffness:140,damping:22}), glow=useSpring(active,{stiffness:120,damping:20});
 const rotateX=useTransform(sy,[-1,1],[14,-14]),rotateY=useTransform(sx,[-1,1],[-14,14]);
 const dx=useTransform(sx,[-1,1],[-16,16]),dy=useTransform(sy,[-1,1],[-16,16]);
 const innerX=useTransform(sx,[-1,1],[-8,8]),innerY=useTransform(sy,[-1,1],[-8,8]);
 const scale=useTransform(glow,[0,1],[1,1.05]),halo=useTransform(glow,[0,1],[0,.32]);
 function move(e:PointerEvent<HTMLDivElement>){if(reduced||e.pointerType==='touch')return;const b=e.currentTarget.getBoundingClientRect();x.set(Math.max(-1,Math.min(1,(e.clientX-b.left)/b.width*2-1)));y.set(Math.max(-1,Math.min(1,(e.clientY-b.top)/b.height*2-1)));active.set(1)}
 function reset(){x.set(0);y.set(0);active.set(0)}
 return <div className="p-6" onPointerMove={move} onPointerLeave={reset} onPointerCancel={reset} style={{perspective:800}}>
 <motion.svg viewBox="0 0 320 280" className="w-full text-accent" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true" style={{rotateX,rotateY,scale}}>
 <motion.g style={{x:innerX,y:innerY}}><path d="M160 20 280 90v100l-120 70L40 190V90Z M160 20v240M40 90l240 100M280 90 40 190M40 90l120 70 120-70M160 160v100"/><circle cx="160" cy="140" r="75"/></motion.g>
 <motion.g style={{x:dx,y:dy}}><circle cx="160" cy="140" r="40"/>{[40,160,280].map(n=><g key={n}><motion.circle cx={n} cy={n===160?140:90} r="13" fill="currentColor" stroke="none" style={{opacity:halo}}/><circle cx={n} cy={n===160?140:90} r="4" fill="currentColor"/></g>)}</motion.g>
 </motion.svg></div>
}
import {firm} from '../../data/content';import {Container} from '../ui/Container';import {Reveal} from '../ui/Reveal';import {Button} from '../ui/Button';function AnimatedHeadline(){const reduced=useReducedMotion();const [replay,setReplay]=useState(0);return <h1 onPointerEnter={e=>{if(!reduced&&e.pointerType==='mouse')setReplay(n=>n+1)}} id="hero-title" className="text-display font-semibold mt-6" aria-label={firm.headline}>{firm.headline.split(" ").map((word,i)=><span key={i} className="inline-block overflow-hidden align-bottom" aria-hidden="true"><motion.span key={replay} className="inline-block" initial={reduced?false:{y:"105%",opacity:0}} animate={{y:"0%",opacity:1}} transition={{duration:reduced?0:.65,delay:reduced?0:.15+i*.12,ease:[.22,1,.36,1]}}>{word}</motion.span>{i<firm.headline.split(" ").length-1?"\u00a0":""}</span>)}</h1>}
export default function Hero(){return <section id="top" aria-labelledby="hero-title" className="py-16 md:py-24 lg:py-32"><Container><div className="grid lg:grid-cols-12 gap-8 items-center"><Reveal className="lg:col-span-8"><p className="eyebrow">AI-driven technology consulting</p><AnimatedHeadline/><p className="text-body-lg text-fg-muted max-w-2xl mt-8">{firm.description}</p><p className="text-caption text-accent font-medium mt-4">Powered by AI. Driven by expertise.</p><div className="flex flex-wrap gap-4 mt-8"><Button href="#contact">Discuss your project ↗</Button><Button secondary href="#work">Explore our work</Button></div></Reveal><Reveal index={1} className="lg:col-span-4"><ArchitectureGraphic/></Reveal></div><div className="grid grid-cols-1 md:grid-cols-3 gap-6 border-t border-border mt-16 pt-6">{['Architecture / Built to evolve','Engineering / Built to perform','Delivery / Built to last'].map(x=><p key={x} className="font-mono text-caption text-fg-muted">{x}</p>)}</div></Container></section>}