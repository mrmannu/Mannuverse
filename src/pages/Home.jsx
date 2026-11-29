import { ArrowDown, ArrowUpRight, Code2, Layout, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import Reveal from '../components/Reveal.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import { projects } from '../data/projects.jsx'
const services = [{ icon: Layout, title: 'Web experiences', text: 'Responsive websites that make your brand feel considered, clear and memorable.' }, { icon: Code2, title: 'Frontend development', text: 'Fast, accessible interfaces built with modern tools and clean foundations.' }, { icon: Sparkles, title: 'Creative direction', text: 'A thoughtful visual system, details and interactions that bring your idea to life.' }]
export default function Home() {
  return <main>
    <section className="hero page-shell"><div className="hero-topline"><span>INDEPENDENT DEVELOPER / INDIA</span><span className="availability"><i/> AVAILABLE FOR SELECT PROJECTS</span></div>
      <motion.h1 initial={{opacity:0,y:32}} animate={{opacity:1,y:0}} transition={{duration:.75}}>Digital things,<br/><span className="muted-word">made with</span> <span className="accent-word">intention.</span></motion.h1>
      <div className="hero-bottom"><p>I design and build thoughtful websites for people and businesses ready to make their next move.</p><Link to="/work" className="round-link" aria-label="Explore work"><ArrowDown/></Link><span className="hero-index">01 — 04<br/>SCROLL TO EXPLORE</span></div>
      <div className="hero-marquee"><div className="marquee-track"><span>DESIGN · DEVELOP · ITERATE · DELIVER · </span><span>DESIGN · DEVELOP · ITERATE · DELIVER · </span></div></div>
    </section>
    <section className="section page-shell work-section"><SectionHeading label="A FEW THINGS I'VE MADE" title="Selected work." right={<Link to="/work" className="text-link">View all projects <ArrowUpRight size={16}/></Link>}/><div className="projects-grid">{projects.slice(0,2).map(project => <ProjectCard key={project.number} project={project}/>)}</div></section>
    <section className="section services-section"><div className="page-shell"><SectionHeading label="HOW I CAN HELP" title="From idea to internet."/><div className="services-list">{services.map((service,i)=>{const Icon=service.icon;return <Reveal key={service.title} delay={i*.08}><div className="service-row"><div className="service-number">0{i+1}</div><Icon className="service-icon"/><div className="service-copy"><h3>{service.title}</h3><p>{service.text}</p></div><ArrowUpRight className="service-arrow"/></div></Reveal>})}</div></div></section>
    <section className="about-preview page-shell section"><Reveal><span className="eyebrow">A LITTLE ABOUT ME</span><p className="about-statement">I care about the <span className="highlight">details</span> that turn a website from something you scroll past into something you <span className="highlight">remember.</span></p><Link to="/about" className="text-link">More about me <ArrowUpRight size={16}/></Link></Reveal></section>
    <section className="contact-banner page-shell"><Reveal><span className="eyebrow">HAVE SOMETHING IN MIND?</span><h2>Let's build<br/><span>something good.</span></h2><Link to="/contact" className="contact-circle">Start a project <ArrowUpRight/></Link></Reveal></section>
  </main>
}
