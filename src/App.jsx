// src/App.jsx
import { useEffect } from 'react'
import StarField from './components/UI/StarField'
import Cursor from './components/UI/Cursor'
import Navbar from './components/UI/Navbar'
import Hero from './components/Hero/Hero'
import About from './components/About/About'
import Skills from './components/Skills/Skills'
import Projects from './components/Projects/Projects'
import Experience from './components/Experience/Experience'
import Contact from './components/Contact/Contact'
import Footer from './components/Footer/Footer'

function App() {
  // Smooth scroll on hash navigation
  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth'
  }, [])

  return (
    <div className="relative min-h-screen" style={{ background: '#03020a' }}>
      {/* Noise overlay for texture */}
      <div className="noise-overlay" />

      {/* Animated star background */}
      <StarField />

      {/* Custom cursor */}
      <Cursor />

      {/* Navigation */}
      <Navbar />

      {/* Main content */}
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>

      <Footer />
    </div>
  )
}

export default App
