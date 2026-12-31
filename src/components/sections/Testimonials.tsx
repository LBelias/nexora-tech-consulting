import {motion, type MotionStyle} from 'framer-motion';
import {testimonials} from '../../data/content';
import {Container} from '../ui/Container';
import {useReducedMotion} from '../../hooks/useReducedMotion';
const positions=[{x:2,y:4,r:-5},{x:34,y:0,r:9},{x:65,y:5,r:-4},{x:17,y:20,r:3},{x:48,y:23,r:-6},{x:4,y:39,r:-4},{x:35,y:42,r:2},{x:66,y:40,r:-5},{x:17,y:59,r:4},{x:49,y:61,r:-3},{x:5,y:78,r:-5},{x:60,y:79,r:5}];
export default function Testimonials(){
 const reduced=useReducedMotion();
 return <section aria-labelledby="quotes-title" className="section overflow-hidden"><Container>
 <h2 id="quotes-title" className="text-h2 font-semibold text-center">What people say</h2>
 <p className="text-caption text-fg-muted text-center mt-3">Illustrative feedback — fictional examples, not client endorsements.</p>
 <div className="relative mx-auto mt-12 grid gap-4 md:block testimonial-collage">
 {testimonials.map((t,i)=>{const p=positions[i%positions.length];return <motion.figure key={t.name} className="testimonial-float bg-white text-slate-900 rounded-2xl p-5 shadow-lg" style={{'--card-x':p.x+'%','--card-y':p.y+'%','--card-rotation':p.r+'deg'} as MotionStyle} initial={reduced?false:{opacity:0,y:55}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.15}} transition={{duration:reduced?0:.7,delay:reduced?0:Math.min(i,7)*.12,ease:[.22,1,.36,1]}}>
 <div className="flex items-center gap-3 mb-3"><span aria-hidden="true" className="w-10 h-10 shrink-0 rounded-full bg-slate-100 flex items-center justify-center font-mono text-slate-600">{t.name.split(' ').map(n=>n[0]).join('')}</span><figcaption><p className="font-semibold text-sm">{t.name}</p><p className="text-xs text-slate-500">{t.role} · {t.company}</p></figcaption></div><blockquote className="text-sm leading-relaxed">“{t.quote}”</blockquote><div aria-hidden="true" className="mt-3 flex gap-4 text-slate-400"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M20 8c0-5-6-6-8-2-2-4-8-3-8 2 0 4 8 10 8 10s8-6 8-10Z"/></svg><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M20 11a8 8 0 0 1-8 8H5l2-4a8 8 0 1 1 13-4Z"/></svg></div></motion.figure>})}
 </div></Container></section>
}
