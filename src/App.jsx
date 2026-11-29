import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Lenis from 'lenis'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import Work from './pages/Work.jsx'
import About from './pages/About.jsx'
import Contact from './pages/Contact.jsx'
function ScrollManager(){const {pathname}=useLocation();useEffect(()=>{window.scrollTo({top:0,behavior:'instant'})},[pathname]);return null}
export default function App(){useEffect(()=>{const lenis=new Lenis({duration:1.15,smoothWheel:true});let raf;function tick(time){lenis.raf(time);raf=requestAnimationFrame(tick)}raf=requestAnimationFrame(tick);return()=>{cancelAnimationFrame(raf);lenis.destroy()}},[]);return <><ScrollManager/><Navbar/><Routes><Route path="/" element={<Home/>}/><Route path="/work" element={<Work/>}/><Route path="/about" element={<About/>}/><Route path="/contact" element={<Contact/>}/><Route path="*" element={<Home/>}/></Routes><Footer/></>}
