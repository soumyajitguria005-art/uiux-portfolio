import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import About from './components/About'
import Contact from './components/Contact'
import DesignProcess from './components/DesignProcess'
import FeaturedProjects from './components/FeaturedProjects'
import Footer from './components/Footer'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import Skills from './components/Skills'

function App() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 900)
    return () => window.clearTimeout(timer)
  }, [])

  return (
    <>
      <AnimatePresence>
        {loading && (
          <motion.div
            className="fixed inset-0 z-[100] grid place-items-center bg-[#0F0F0F]"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.55, ease: 'easeInOut' } }}
          >
            <motion.div
              className="relative h-20 w-20 rounded-3xl border border-white/10 bg-white/[0.03] shadow-[0_0_60px_rgba(124,77,255,0.45)] backdrop-blur-xl"
              animate={{ rotate: 360, scale: [1, 1.08, 1] }}
              transition={{ rotate: { duration: 1.6, repeat: Infinity, ease: 'linear' }, scale: { duration: 1.2, repeat: Infinity } }}
            >
              <div className="absolute inset-3 rounded-2xl bg-[linear-gradient(135deg,#7C4DFF,#00D1FF)]" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="min-h-screen overflow-hidden bg-[#0F0F0F] text-white">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Skills />
          <FeaturedProjects />
          <DesignProcess />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  )
}

export default App
