import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { ArrowUpRight, Menu, X } from 'lucide-react'
const links = [{ to: '/', label: 'Home' }, { to: '/work', label: 'Work' }, { to: '/about', label: 'About' }, { to: '/contact', label: 'Contact' }]
export default function Navbar() {
  const [open, setOpen] = useState(false)
  return <header className="site-header">
    <div className="nav-wrap">
      <Link to="/" className="brand" onClick={() => setOpen(false)}>MANNU<span>®</span><small>DIGITAL</small></Link>
      <nav className="desktop-nav" aria-label="Main navigation">{links.map(link => <NavLink key={link.to} to={link.to} end={link.to === '/'}>{link.label}</NavLink>)}</nav>
      <Link to="/contact" className="nav-cta">Let's talk <ArrowUpRight size={15}/></Link>
      <button className="menu-toggle" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
    </div>
    {open && <nav className="mobile-nav">{links.map(link => <NavLink key={link.to} to={link.to} end={link.to === '/'} onClick={() => setOpen(false)}>{link.label}</NavLink>)}<a href="mailto:hello@mannudigital.dev">Email us ↗</a></nav>}
  </header>
}
