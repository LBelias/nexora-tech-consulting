import {useRef} from 'react';
import type {ReactNode} from 'react';
import {motion,useScroll,useTransform,useSpring} from 'framer-motion';
import {useReducedMotion} from '../../hooks/useReducedMotion';
export function Reveal({children,index=0,className}:{children:ReactNode;index?:number;className?:string}){
 const ref=useRef<HTMLDivElement>(null);
 const reduced=useReducedMotion();
 const {scrollYProgress}=useScroll({target:ref,offset:['start end','start 55%']});
 const progress=useSpring(scrollYProgress,{stiffness:180,damping:32,mass:.35});
 const stagger=Math.min(index,4)*.07;
 const opacity=useTransform(progress,[stagger, .85+stagger*.4],[.12,1]);
 const y=useTransform(progress,[stagger,1],[48+Math.min(index,4)*8,0]);
 const scale=useTransform(progress,[stagger,1],[.97,1]);
 return <div ref={ref} className={className}><motion.div className="h-full" style={reduced?undefined:{opacity,y,scale}}>{children}</motion.div></div>
}
