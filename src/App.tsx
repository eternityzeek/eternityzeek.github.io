import { useEffect, useState } from 'react'
import Leadership from './components/sections/Leadership'
import Footer from './components/layout/Footer'
import Navbar from './components/layout/Navbar'
import About from './components/sections/About'
import Beyond from './components/sections/Beyond'
import Contact from './components/sections/Contact'
import Education from './components/sections/Education'
import Experience from './components/sections/Experience'
import Games from './components/sections/Games'
import Hero from './components/sections/Hero'
import Projects from './components/sections/Projects'
import Skills from './components/sections/Skills'
import LayerSwitch from './components/ui/LayerSwitch'

function App() {
  const [hash, setHash] = useState(window.location.hash)
  const showGames = hash === '#games'

  useEffect(() => {
    const update = () => setHash(window.location.hash)
    window.addEventListener('hashchange', update)
    return () => window.removeEventListener('hashchange', update)
  }, [])

  // Scroll to the right place after switching between the two views
  useEffect(() => {
    if (showGames) window.scrollTo(0, 0)
    else if (hash) document.getElementById(hash.slice(1))?.scrollIntoView()
  }, [hash, showGames])

  return (
    <>
      <a
        href="#main"
        onClick={(event) => {
          event.preventDefault()
          document.getElementById('main')?.focus()
        }}
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-page"
      >
        Skip to content
      </a>

      <Navbar />
      <main id="main" tabIndex={-1} className="mx-auto max-w-6xl px-6">
        {showGames ? (
          <Games />
        ) : (
          <>
            <div data-name="Hero" data-goal="Say who I am and offer the CV.">
              <Hero />
            </div>
            <div data-name="About" data-goal="Help a visitor understand my background.">
              <About />
            </div>
            <div data-name="Projects" data-goal="Show real work and link to it.">
              <Projects />
            </div>
            <div data-name="Experience" data-goal="Show where I have worked and what I handled.">
              <Experience />
            </div>
            <div data-name="Skills" data-goal="Make my skills quick to scan.">
              <Skills />
            </div>
            <div data-name="Education" data-goal="Give supervisors my academic record.">
              <Education />
            </div>
            <div data-name="Leadership" data-goal="Show how I lead and contribute.">
              <Leadership />
            </div>
            <div data-name="Beyond" data-goal="Show who I am outside work.">
              <Beyond />
            </div>
            <div data-name="Contact" data-goal="Make it easy to email me.">
              <Contact />
            </div>
            <div className="h-20" />
            <LayerSwitch />
          </>
        )}
      </main>
      <Footer />
    </>
  )
}

export default App
