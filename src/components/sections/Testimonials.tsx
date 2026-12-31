import {useState} from 'react';
import {motion} from 'framer-motion';
import {testimonials} from '../../data/content';
import {Container} from '../ui/Container';
import {Reveal} from '../ui/Reveal';
import {useReducedMotion} from '../../hooks/useReducedMotion';
export default function Testimonials(){
 const reduced=useReducedMotion();
 const [paused,setPaused]=useState(false);
 const [hovered,setHovered]=useState(false);
 const [focused,setFocused]=useState(false);
 const stopped=reduced||paused||hovered||focused;
 return <section aria-labelledby="quotes-title" className="section overflow-hidden"><Container>
 <Reveal className="text-center mb-12"><h2 id="quotes-title" className="text-h2 font-semibold">What people say</h2><p className="text-caption text-fg-muted mt-4">Illustrative feedback — fictional examples, not client endorsements.</p></Reveal>
 <div className="flex justify-end mb-4"><button type="button" className="button secondary" aria-pressed={paused} onClick={()=>setPaused(p=>!p)} disabled={reduced}>{reduced?'Motion disabled':paused?'Resume animation':'Pause animation'}</button></div>
 <div className="overflow-x-auto pb-4" tabIndex={0} aria-label="Example feedback cards" onMouseEnter={()=>setHovered(true)} onMouseLeave={()=>setHovered(false)} onFocus={()=>setFocused(true)} onBlur={()=>setFocused(false)}>
 <motion.div className="flex gap-6 w-max" animate={stopped?{x:0}:{x:[0,-48,0]}} transition={stopped?{duration:0}:{duration:12,ease:'easeInOut',repeat:Infinity}}>
 {testimonials.map(t=><figure key={t.name} className="w-72 md:w-96 shrink-0 rounded border border-border bg-bg-elevated p-6"><div className="flex items-center gap-3 mb-5"><span aria-hidden="true" className="w-11 h-11 shrink-0 rounded-full border border-border bg-bg flex items-center justify-center font-mono text-accent">{t.name.split(' ').map(n=>n[0]).join('')}</span><figcaption><p className="font-semibold text-body">{t.name}</p><p className="text-caption text-fg-muted">{t.role} · {t.company}</p></figcaption></div><blockquote className="text-body-lg">“{t.quote}”</blockquote></figure>)}
 </motion.div></div></Container></section>
}
