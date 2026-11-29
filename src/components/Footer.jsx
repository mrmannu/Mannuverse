import { ArrowUpRight } from 'lucide-react'
export default function Footer() {
  return <footer className="footer"><div className="footer-top"><div><div className="brand footer-brand">MANNU<span>®</span><small>DIGITAL</small></div><p>Independent developer creating<br/>digital things with intention.</p></div><a className="footer-big" href="mailto:hello@mannudigital.dev">Have a project?<br/><span>Let's make it real <ArrowUpRight/></span></a></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Mannu Digital</span><span>Designed & built with curiosity.</span><div className="footer-links"><a href="https://github.com/mrmannu" target="_blank" rel="noreferrer">GitHub ↗</a><a href="https://linkedin.com" target="_blank" rel="noreferrer">LinkedIn ↗</a></div></div></footer>
}
