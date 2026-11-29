import ProjectCard from '../components/ProjectCard.jsx'
import Reveal from '../components/Reveal.jsx'
import { projects } from '../data/projects.jsx'
export default function Work(){return <main className="page-shell inner-page"><Reveal><span className="eyebrow">THE WORK / 2026</span><h1 className="page-title">Selected<br/><span className="accent-word">projects.</span></h1><p className="page-intro">A collection of explorations, interfaces and ideas made for the web. More work is always in progress.</p></Reveal><div className="projects-grid work-grid">{projects.map(project=><ProjectCard key={project.number} project={project}/>)}</div></main>}
