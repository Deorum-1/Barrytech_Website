'use client'

import { useEffect, useRef } from 'react'
import { MotionConfig } from 'framer-motion'
import { Send } from 'lucide-react'
import { usePathname } from 'next/navigation'
import Link from './components/Link.jsx'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import ThemeProvider from './components/ThemeProvider.jsx'

function ScrollToTop() {
  const pathname = usePathname()
  const isFirstRender = useRef(true)

  useEffect(() => {
    const hash = window.location.hash
    if (hash) {
      const frame = window.requestAnimationFrame(() => {
        document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView({
          behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
          block: 'start',
        })
      })
      return () => window.cancelAnimationFrame(frame)
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    if (isFirstRender.current) {
      isFirstRender.current = false
      return
    }
    document.getElementById('main')?.focus({ preventScroll: true })
  }, [pathname])

  return null
}

export default function App({ children }) {
  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <ScrollToTop />
        <a href="#main" className="skip-link dark:bg-slate-800 dark:text-white">Skip to content</a>
        <Navbar />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Footer />
        <Link
          to="/assessment#assessment-form"
          aria-label="Book your free assessment"
          className="fixed bottom-4 right-3 z-40 inline-flex items-center gap-2 rounded-full bg-hot px-3 py-2.5 text-xs font-bold text-white shadow-lg shadow-ink/20 transition hover:-translate-y-0.5 hover:bg-hot-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hot focus-visible:ring-offset-2 sm:bottom-6 sm:right-6 sm:px-5 sm:py-3 sm:text-sm"
        >
          <Send size={16} aria-hidden="true" />
          <span className="sm:hidden">Free assessment</span>
          <span className="hidden sm:inline">Book your free assessment</span>
        </Link>
      </MotionConfig>
    </ThemeProvider>
  )
}
