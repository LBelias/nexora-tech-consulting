import {Container} from '../ui/Container';
import {Reveal} from '../ui/Reveal';
import {SectionHeading} from '../ui/SectionHeading';
const examples=[
{title:'Smarter online stores',description:'Help customers find the right products and get instant answers with AI.',steps:['Shop','AI assistant','Personalized experience']},
{title:'Automate everyday work',description:'Use AI to handle repetitive tasks so your team can focus on what matters.',steps:['Manual tasks','AI automation','Time saved']},
{title:'Grow with better insights',description:'Turn business data into clear insights for smarter marketing decisions.',steps:['Business data','AI analysis','Better decisions']}
];
export default function CaseStudies(){return <section id="work" aria-labelledby="work-title" className="section"><Container><SectionHeading id="work-title" label="AI in action" title="Make AI work for your business." description="Three practical ways AI can help your business."/><div className="grid md:grid-cols-3 gap-6">{examples.map((s,i)=><Reveal key={s.title} index={i} className="h-full"><article className="h-full py-6"><h3 className="text-h3 font-semibold">{s.title}</h3><p className="text-fg-muted mt-3">{s.description}</p><div className="flex flex-wrap items-center gap-2 mt-6 text-caption text-accent">{s.steps.map((step,j)=><span key={step} className="inline-flex items-center gap-2">{j>0&&<span aria-hidden="true">→</span>}{step}</span>)}</div></article></Reveal>)}</div><Reveal className="mt-8"><a href="#contact" className="button primary">Discuss your AI project</a></Reveal></Container></section>}
