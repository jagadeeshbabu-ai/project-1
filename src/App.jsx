import { useEffect } from 'react'
import { AnimatePresence } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  useEffect(() => {
    // Keep theme in sync with system preferences on first load
    const initialTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
    const stored = localStorage.getItem('theme')
    document.documentElement.classList.toggle('dark', stored ? stored === 'dark' : initialTheme === 'dark')
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 text-slate-100">
      <Navbar />
      <AnimatePresence mode="wait">
        <main className="mx-auto flex w-full max-w-6xl flex-col gap-24 px-6 py-10">
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Contact />
        </main>
      </AnimatePresence>
      <Footer />
    </div>
  )
}
