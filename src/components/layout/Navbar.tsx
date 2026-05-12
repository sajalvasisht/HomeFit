import { AnimatePresence, motion } from 'framer-motion'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { useState } from 'react'

const links = [
  { to: '/', label: 'Home' },
  { to: '/progressions', label: 'Trees' },
  { to: '/splits', label: 'Splits' },
  { to: '/library', label: 'Library' },
]

export function Navbar() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  return (
    <header className="fixed inset-x-0 top-0 z-[80] px-4 pt-4 sm:px-8">
      <motion.div
        initial={{ y: -16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-2xl border border-white/80 bg-white/75 px-4 py-3 shadow-float backdrop-blur-2xl"
      >
        <Link to="/" className="group flex items-center gap-2">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-coral to-lilac font-display text-lg font-bold text-white shadow-lift">
            V
          </span>
          <div className="leading-tight">
            <div className="font-display text-sm font-semibold tracking-tight text-ink">VIBE</div>
            <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted">Home lab</div>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `relative rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                  isActive ? 'text-ink' : 'text-muted hover:text-ink'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 -z-10 rounded-full bg-paper-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.9)]"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    />
                  )}
                  {l.label}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="hidden md:block">
          <Link
            to="/#build-your-plan"
            className="rounded-full bg-ink px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-paper shadow-float transition hover:-translate-y-0.5"
          >
            Build plan
          </Link>
        </div>

        <button
          type="button"
          className="rounded-xl border border-paper-3 bg-white/90 px-3 py-2 text-xs font-bold uppercase tracking-wider text-ink md:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
      </motion.div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="mt-2 flex flex-col gap-1 rounded-2xl border border-white/80 bg-white/95 p-3 shadow-float backdrop-blur-xl md:hidden"
          >
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className={`rounded-xl px-4 py-3 text-sm font-semibold ${
                  pathname === l.to ? 'bg-paper-2 text-ink' : 'text-muted'
                }`}
              >
                {l.label}
              </Link>
            ))}
            <Link
              to="/#build-your-plan"
              onClick={() => setOpen(false)}
              className="rounded-xl bg-ink px-4 py-3 text-center text-sm font-bold text-paper"
            >
              Build plan
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
