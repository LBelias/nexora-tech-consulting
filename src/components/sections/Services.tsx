import {useState} from 'react';
import {services} from '../../data/content';
import {Container} from '../ui/Container';
import {Reveal} from '../ui/Reveal';
import {Button} from '../ui/Button';
export default function Services(){
 const [expanded,setExpanded]=useState<string[]>([]);
 return <section id="services" aria-labelledby="services-title" className="section"><Container>
 <Reveal className="text-center mb-12 md:mb-16"><div className="relative"><span aria-hidden="true" className="block text-display font-semibold text-accent opacity-10 select-none">SERVICES</span><h2 id="services-title" className="absolute inset-0 flex items-center justify-center text-h2 font-semibold">Our services</h2></div><p className="text-body-lg text-fg-muted max-w-2xl mx-auto mt-4">Intelligent solutions. Real impact.</p><p className="text-fg-muted max-w-2xl mx-auto mt-3">Combining engineering, artificial intelligence and digital strategy to accelerate your business growth.</p></Reveal>
 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
 {services.map((s,i)=>{const open=expanded.includes(s.name);return <Reveal key={s.name} index={i} className="h-full"><article className="relative flex flex-col h-full overflow-hidden rounded border border-border bg-bg-elevated p-6 md:p-8">
 <span aria-hidden="true" className="absolute bottom-0 right-4 text-display font-semibold text-accent opacity-10 select-none pointer-events-none">{i+1}</span>
 <h3 className="relative text-h3 font-semibold mb-6">{s.name}</h3>
 <ul className="relative list-disc list-outside pl-5 space-y-3 mb-8 text-body">{s.deliverables.map(d=><li key={d}>{d}</li>)}</ul>
 <div className="relative mt-auto"><button type="button" className="button primary" aria-expanded={open} aria-controls={'service-details-'+i} onClick={()=>setExpanded(prev=>open?prev.filter(n=>n!==s.name):[...prev,s.name])}>{open?'Show less':'More'}<span aria-hidden="true">{open?'−':'+'}</span></button>
 <div id={'service-details-'+i} hidden={!open} className="mt-5"><p className="text-fg-muted mb-4">{s.description}</p><Button secondary href="#contact">Discuss your project</Button></div></div>
 </article></Reveal>})}
 </div></Container></section>
}
