import { AnimatePresence, motion } from 'framer-motion'
import { Outlet, useLocation } from 'react-router-dom'
import { BlobField } from '../effects/BlobField'
import { SoftCursor } from '../effects/SoftCursor'
import { Footer } from './Footer'
import { Navbar } from './Navbar'

export function RootLayout() {
  const location = useLocation()

  return (
    <div className="relative min-h-dvh bg-paper text-ink-soft">
      <BlobField />
      <div className="noise-overlay" aria-hidden />
      <SoftCursor />
      <Navbar />
      <main className="relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  )
}
