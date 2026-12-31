import { lazy, Suspense, useEffect, useRef } from 'react'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { gsap } from 'gsap'
import { motion, useReducedMotion } from 'framer-motion'
const ImmersiveScene = lazy(() => import('./ImmersiveScene'))

export default function Hero() {
  const heroRef = useRef(null)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (reduceMotion || !heroRef.current) return

    const context = gsap.context(() => {
      gsap.from('[data-hero-enter]', {
        y: 38,
        opacity: 0,
        duration: 1,
        stagger: 0.12,
        ease: 'power3.out',
        delay: 0.15,
      })
    }, heroRef)

    return () => context.revert()
  }, [reduceMotion])

  return (
    <section className="hero-section" ref={heroRef} aria-labelledby="hero-title">
      <Suspense fallback={<div className="scene-fallback" aria-hidden="true" />}>
        <ImmersiveScene reduceMotion={reduceMotion} />
      </Suspense>
      <div className="hero-glow" />
      <div className="hero-content">
        <motion.div
          className="hero-kicker"
          data-hero-enter
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <span className="status-dot" />
          Raj Sharma / Full-Stack Developer
        </motion.div>

        <h1 id="hero-title" data-hero-enter>
          Raj Sharma
          <span>Full-Stack Developer</span>
        </h1>

        <div className="hero-bottom" data-hero-enter>
          <p>
            I build digital products that solve real problems.
          </p>
          <a className="primary-button" href="#work">
            Explore my projects <ArrowUpRight size={18} />
          </a>
        </div>
      </div>

      <a className="scroll-cue" href="#work" data-hero-enter>
        <span>Scroll to discover</span>
        <ArrowDown size={16} />
      </a>
    </section>
  )
}
