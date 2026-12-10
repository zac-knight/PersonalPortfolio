import { useCallback, useEffect, useRef, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Education from './components/Education'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Contact from './components/Contact'
import ProjectDetail from './components/ProjectDetail'
import { Hatch } from './components/ui'
import { Cursor, Grain, Intro } from './components/fx'
import projects from './data'

const home = import.meta.env.BASE_URL
const homeTitle = 'Zac Knight · AI & Computer Science Student'

// The case study named by the current URL, if any
const projectFromUrl = () => {
  const slug = window.location.pathname.slice(home.length).replace(/\/$/, '')
  return projects.find(p => p.slug === slug) ?? null
}

function App() {
  const [activeProject, setActiveProject] = useState(projectFromUrl)
  const [closing, setClosing] = useState(false)
  const closeTimer = useRef(null)

  const openProject = useCallback(project => {
    clearTimeout(closeTimer.current)
    // Remember that "back" from here returns to the portfolio
    window.history.pushState({ fromPortfolio: true }, '', home + project.slug)
    setClosing(false)
    setActiveProject(project)
  }, [])

  // Let the overlay animate out before unmounting it
  const hideProject = useCallback(() => {
    clearTimeout(closeTimer.current)
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setActiveProject(null)
      return
    }
    setClosing(true)
    closeTimer.current = setTimeout(() => {
      setActiveProject(null)
      setClosing(false)
    }, 360)
  }, [])

  const closeProject = useCallback(() => {
    if (window.history.state?.fromPortfolio) {
      window.history.back() // the popstate listener below hides the overlay
      return
    }
    // Arrived straight on the project's URL, so there is no portfolio to go back to
    window.history.pushState(null, '', home)
    hideProject()
  }, [hideProject])

  // Keep the overlay in step with the browser's back and forward buttons
  useEffect(() => {
    const onPopState = () => {
      const project = projectFromUrl()
      if (!project) return hideProject()
      clearTimeout(closeTimer.current)
      setClosing(false)
      setActiveProject(project)
    }
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [hideProject])

  useEffect(() => {
    document.title = activeProject ? `${activeProject.title} · Zac Knight` : homeTitle
  }, [activeProject])

  // Lock page scroll while the case study overlay is open (on the root, so iOS
  // respects it and the sticky navbar stays put)
  useEffect(() => {
    document.documentElement.style.overflow = activeProject ? 'hidden' : ''
  }, [activeProject])

  return (
    <MotionConfig reducedMotion="user">
    <div className="min-h-screen bg-canvas">
      <Intro />
      <Cursor />
      <Grain />
      <Navbar />
      <main>
        <Hero />
        <Hatch tag="01" label="About" />
        <About />
        <Hatch tag="02" label="Experience" />
        <Experience />
        <Hatch tag="03" label="Education" />
        <Education />
        <Hatch tag="04" label="Skills" />
        <Skills />
        <Hatch tag="05" label="Projects" />
        <Projects onSelectProject={openProject} />
        <Hatch tag="06" label="Contact" />
        <Contact />
      </main>
      <Footer />

      {activeProject && (
        <div key={activeProject.slug} className={`fixed inset-0 z-50 overflow-y-auto bg-canvas ${closing ? 'overlay-out' : 'overlay-in'}`}>
          <ProjectDetail project={activeProject} onBack={closeProject} />
        </div>
      )}
    </div>
    </MotionConfig>
  )
}

export default App
