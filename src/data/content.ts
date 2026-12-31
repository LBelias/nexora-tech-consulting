export interface Service {name:string;description:string;deliverables:readonly [string,string,string]}
export interface Metric {value:string;label:string}
export interface CaseStudy {client:string;industry:string;challenge:string;metrics:readonly [Metric,Metric];quote:string}
export interface ProcessStep {name:string;description:string}
export interface Testimonial {quote:string;name:string;role:string;company:string}
export interface TeamMember {name:string;role:string;expertise:string;initials:string}
export interface ContactFields {name:string;email:string;company:string;service:string;message:string}
export const firm={name:"MAYOL",tagline:"AI, technology and strategy for digital growth.",headline:"Build smarter. Grow digitally.",description:"We combine artificial intelligence, software engineering and digital strategy to build intelligent solutions that help businesses innovate, automate and grow."};
export const services:Service[]=[
  {
    "name": "Web Development",
    "description": "Build responsive websites and online stores with AI assistants, intelligent integrations and customer-focused UX/UI, supported by technical SEO and launch testing.",
    "deliverables": [
      "AI-powered websites and e-commerce",
      "Intelligent chatbots, CRM and API integrations",
      "Custom development, UX/UI and technical SEO"
    ]
  },
  {
    "name": "Mobile App Development",
    "description": "Develop native and cross-platform apps with AI features where useful, reliable backend integrations, testing and ongoing maintenance.",
    "deliverables": [
      "AI-powered mobile applications",
      "Intelligent recommendations and assistants",
      "Native and cross-platform development"
    ]
  },
  {
    "name": "SEO & Paid Advertising",
    "description": "Combine AI-assisted research with human-reviewed SEO, Google Ads and YouTube campaigns, measurement and A/B testing.",
    "deliverables": [
      "AI-driven SEO and keyword intelligence",
      "Predictive campaign optimization",
      "Google Ads, YouTube and intelligent targeting"
    ]
  },
  {
    "name": "Social Media Marketing",
    "description": "Combine AI-assisted content workflows with brand oversight, community management and campaigns across Meta and LinkedIn.",
    "deliverables": [
      "AI-assisted content creation",
      "Intelligent audience targeting and retargeting",
      "Sentiment analysis and social listening"
    ]
  },
  {
    "name": "Analytics & Optimization",
    "description": "Use actionable data, KPI dashboards and predictive models where data quality permits to improve conversion and digital performance.",
    "deliverables": [
      "AI-powered predictive analytics",
      "Intelligent dashboards and insights",
      "Automated reporting and optimization"
    ]
  },
  {
    "name": "Strategic Consulting",
    "description": "Align AI adoption, market research, digital transformation and customer journey planning with practical business goals and responsible technology choices.",
    "deliverables": [
      "AI strategy and business transformation",
      "Intelligent workflow automation",
      "Technology and digital growth consulting"
    ]
  }
];
export const caseStudies:CaseStudy[]=[
{client:"Northline Logistics",industry:"Supply chain",challenge:"A tightly coupled dispatch platform made routine releases risky.",metrics:[{value:"−42%",label:"Infrastructure cost"},{value:"4×",label:"Deployment frequency"}],quote:"The migration was designed around our operating hours."},
{client:"Meridian Financial",industry:"Financial services",challenge:"Manual reconciliation consumed hours of analyst time every morning.",metrics:[{value:"−78%",label:"Reconciliation time"},{value:"99.95%",label:"Target availability"}],quote:"We could explain where every number came from."},
{client:"Forma Commerce",industry:"Digital commerce",challenge:"Seasonal demand exposed checkout bottlenecks.",metrics:[{value:"3.2×",label:"Peak throughput"},{value:"−61%",label:"Checkout latency"}],quote:"Performance became something we could measure and improve."}];
export const process:ProcessStep[]=[{name:"Discover",description:"We assess your business, audience, digital presence and goals."},{name:"Plan",description:"We define the right channels, technical solutions, budget and success metrics."},{name:"Execute",description:"We build, launch and test your digital solutions and campaigns."},{name:"Optimize",description:"We review performance, refine the approach and share actionable reporting."}];
export const testimonials:Testimonial[]=[{name:"Alex Morgan",role:"CTO",company:"Northline Logistics",quote:"They identified the expensive problems first."},{name:"Sarah Chen",role:"VP Engineering",company:"Forma Commerce",quote:"We could review working software every week."},{name:"Daniel Laurent",role:"Technology Director",company:"Meridian Financial",quote:"Architecture decisions came with trade-offs and cost estimates."},{name:"Priya Shah",role:"Head of Product",company:"Aster Systems",quote:"Our engineers owned the system from day one."},{"name":"Jordan Ellis","role":"Website project","quote":"The new layout makes the information much easier to find.","company":"Fictional example"},{"name":"Taylor Reed","role":"Mobile app project","quote":"The interface feels simple and intuitive.","company":"Fictional example"},{"name":"Morgan Blake","role":"SEO project","quote":"The reporting makes it clear what to improve next.","company":"Fictional example"},{"name":"Jamie Brooks","role":"Social media project","quote":"The content plan gives every campaign a clear purpose.","company":"Fictional example"},{"name":"Casey Lane","role":"Analytics project","quote":"Having the key metrics together makes decisions easier.","company":"Fictional example"},{"name":"Riley Quinn","role":"Strategy project","quote":"The roadmap turns a broad idea into practical steps.","company":"Fictional example"},{"name":"Avery Stone","role":"E-commerce project","quote":"The checkout experience is much more straightforward.","company":"Fictional example"},{"name":"Cameron Wells","role":"Digital project","quote":"Clear communication makes the process easier to follow.","company":"Fictional example"}];
export const team:TeamMember[]=[{name:"Adrian Cole",role:"Principal Architect",expertise:"Distributed systems and modernization.",initials:"AC"},{name:"Maya Laurent",role:"Engineering Director",expertise:"Technical delivery and operations.",initials:"ML"},{name:"Daniel Park",role:"Cloud Architect",expertise:"Infrastructure automation and reliability.",initials:"DP"},{name:"Nadia Rahman",role:"Data & AI Lead",expertise:"Production ML and data platforms.",initials:"NR"},{name:"Lucas Bennett",role:"Security Engineer",expertise:"Application security and identity.",initials:"LB"},{name:"Elena Rossi",role:"Product Engineering Lead",expertise:"Complex applications and accessibility.",initials:"ER"}];
export const contact={heading:"Tell us what needs to work better.",description:"Describe the system, constraint, or decision you're facing.",fields:{name:"Full name",email:"Work email",company:"Company",service:"Area of interest",message:"What are you working on?"},success:"Demo submission complete. No message has been transmitted.",error:"Unable to submit. Please try again.",submit:"Send project inquiry",submitting:"Sending inquiry…"};
