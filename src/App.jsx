import { useCallback, useEffect, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import Navbar from './components/Navbar'
import Intro from './components/Intro'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Process from './components/Process'
import WhyWorkWithMe from './components/WhyWorkWithMe'
import WebsiteAudit from './components/WebsiteAudit'
import Contact from './components/Contact'
import Footer from './components/Footer'
import NotFound from './components/NotFound'
import { ScrollProgress, BackToTop } from './components/ScrollUI'

export default function App() {
  const pathname = typeof window !== 'undefined' ? window.location.pathname : '/'
  const isHome = pathname === '/' || pathname === '/index.html'
  const [introDone, setIntroDone] = useState(false)

  const handleIntroComplete = useCallback(() => setIntroDone(true), [])

  // Safety net: never let the intro keep the page locked, even if an
  // animation callback is interrupted (e.g. tab backgrounded, rerender).
  useEffect(() => {
    if (!isHome) return
    const t = setTimeout(() => setIntroDone(true), 6000)
    return () => clearTimeout(t)
  }, [isHome])

  if (!isHome) {
    return <NotFound />
  }

  return (
    <MotionConfig reducedMotion="user">
      {!introDone && <Intro onComplete={handleIntroComplete} />}

      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <ScrollProgress />
      <Navbar />
      <main id="main">
        <Hero introDone={introDone} />
        <About />
        <Services />
        <Projects />
        <Skills />
        <Process />
        <WhyWorkWithMe />
        <WebsiteAudit />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </MotionConfig>
  )
}
