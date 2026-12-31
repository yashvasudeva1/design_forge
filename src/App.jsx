import { useState, useEffect, lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import Navbar from './components/Navbar'
import Footer from './components/Footer'

import LoadingScreen from './components/LoadingScreen'
import { jumpTo, startSmoothScroll } from './lib/smoothScroll'

const pages = {
  '/': () => import('./pages/Home'),
  '/about': () => import('./pages/About'),
  '/services': () => import('./pages/Services'),
  '/portfolio': () => import('./pages/Portfolio'),
  '/contact': () => import('./pages/Contact'),
}

// Lazy load pages
const Home      = lazy(pages['/'])
const About     = lazy(pages['/about'])
const Services  = lazy(pages['/services'])
const Portfolio = lazy(pages['/portfolio'])
const Contact   = lazy(pages['/contact'])

// A failed early fetch is harmless: the route asks for the page again.
const preload = (load) => load?.().catch(() => {})

// Fetch the first page while the intro plays instead of after it.
preload(pages[window.location.pathname])

// A crimson shutter closes over the old page and lifts off the new one.
const shutter = {
  initial: { scaleY: 1, originY: 0 },
  animate: { scaleY: 0, originY: 0 },
  exit: { scaleY: 1, originY: 1 },
}

const PageWrapper = ({ children }) => (
  <motion.div initial="initial" animate="animate" exit="exit">
    {children}
    <motion.div
      aria-hidden="true"
      variants={shutter}
      transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
      className="fixed inset-0 z-[60] bg-forge-crimson pointer-events-none"
    />
  </motion.div>
)

// Animated routes - uses location key for exit animations
const AnimatedRoutes = () => {
  const location = useLocation()
  return (
    <AnimatePresence mode="wait" onExitComplete={() => jumpTo(0)}>
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageWrapper><Suspense fallback={null}><Home /></Suspense></PageWrapper>} />
        <Route path="/about" element={<PageWrapper><Suspense fallback={null}><About /></Suspense></PageWrapper>} />
        <Route path="/services" element={<PageWrapper><Suspense fallback={null}><Services /></Suspense></PageWrapper>} />
        <Route path="/portfolio" element={<PageWrapper><Suspense fallback={null}><Portfolio /></Suspense></PageWrapper>} />
        <Route path="/contact" element={<PageWrapper><Suspense fallback={null}><Contact /></Suspense></PageWrapper>} />
      </Routes>
    </AnimatePresence>
  )
}

function App() {
  const [loading, setLoading] = useState(true)

  useEffect(startSmoothScroll, [])

  // Once the first page has settled, fetch the rest so moving between pages is instant.
  useEffect(() => {
    if (loading) return
    const timer = setTimeout(() => Object.values(pages).forEach(preload), 3000)
    return () => clearTimeout(timer)
  }, [loading])

  return (
    <MotionConfig reducedMotion="user">
      {/* Global fluid cursor effect removed */}

      {/* Noise overlay */}
      <div className="noise-overlay pointer-events-none" />

      {/* Loading screen */}
      {loading && <LoadingScreen onComplete={() => setLoading(false)} />}

      {/* Main app */}
      {!loading && (
        <BrowserRouter>
          <Navbar />
          <main className="min-h-screen">
            <AnimatedRoutes />
          </main>
          <Footer />
        </BrowserRouter>
      )}
    </MotionConfig>
  )
}

export default App
