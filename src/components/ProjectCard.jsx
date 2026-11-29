import { ArrowUpRight } from 'lucide-react'
import Reveal from './Reveal.jsx'
export default function ProjectCard({ project }) {
  return <Reveal className="project-card"><a className="project-image" href={project.url} target={project.url.startsWith('http') ? '_blank' : undefined} rel="noreferrer"><img src={project.image} alt={`${project.title} project preview`} loading="lazy"/><span className="project-arrow"><ArrowUpRight/></span></a><div className="project-info"><div><span className="eyebrow">{project.number} / {project.category}</span><h3>{project.title}</h3></div><span className="project-year">{project.year}</span></div><p className="project-description">{project.description}</p><div className="tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div></Reveal>
}
