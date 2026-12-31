import { useEffect, useState } from 'react'
import Lenis from 'lenis'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { MotionConfig } from 'framer-motion'
import { Link, Route, Routes, useLocation } from 'react-router-dom'
import Home from './components/Home'
import ProjectDetail from './components/ProjectDetail'
import NotFound from './components/NotFound'
import './App.css'

let activeLenis

function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="site-header">
      <Link className="brand" to="/" aria-label="RAJ home" onClick={() => setOpen(false)}>
        RAJ<span>®</span>
      </Link>

      <button
        className="menu-button"
        type="button"
        aria-label={open ? 'Close navigation' : 'Open navigation'}
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        {open ? <X size={22} /> : <Menu size={22} />}
      </button>

      <nav className={open ? 'nav-links is-open' : 'nav-links'} aria-label="Primary">
        <Link to="/#about" onClick={() => setOpen(false)}>About</Link>
        <Link to="/#skills" onClick={() => setOpen(false)}>Skills</Link>
        <Link to="/#work" onClick={() => setOpen(false)}>Work</Link>
        <Link to="/#experience" onClick={() => setOpen(false)}>Experience</Link>
        <Link to="/#contact" onClick={() => setOpen(false)}>Contact</Link>
        <Link className="nav-cta" to="/#contact" onClick={() => setOpen(false)}>
          Start a project <ArrowUpRight size={16} />
        </Link>
      </nav>
    </header>
  )
}

function AppShell() {
  const location = useLocation()

  useEffect(() => {
    let frame

    frame = requestAnimationFrame(() => {
      if (location.hash) {
        const target = document.querySelector(location.hash)
        if (activeLenis) {
          activeLenis.scrollTo(target || 0, { immediate: true })
        } else if (target) {
          target.scrollIntoView()
        }
      } else if (activeLenis) {
        activeLenis.scrollTo(0, { immediate: true })
      } else {
        window.scrollTo(0, 0)
      }
    })

    return () => cancelAnimationFrame(frame)
  }, [location.pathname, location.hash])

  return (
    <div className="app-shell">
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/work/:slug" element={<ProjectDetail />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  )
}

function App() {
  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (reducedMotion.matches) return undefined

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })
    activeLenis = lenis

    let frame
    const raf = (time) => {
      lenis.raf(time)
      frame = requestAnimationFrame(raf)
    }
    frame = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(frame)
      lenis.destroy()
      activeLenis = undefined
    }
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <AppShell />
    </MotionConfig>
  )
}

export default App
