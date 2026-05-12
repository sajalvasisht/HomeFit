import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Button } from '../ui/Button'

function LiveStat({ end, label, suffix = '' }: { end: number; label: string; suffix?: string }) {
  const [n, setN] = useState(0)
  useEffect(() => {
    const t = setTimeout(() => setN(end), 200)
    return () => clearTimeout(t)
  }, [end])
  return (
    <div className="rounded-2xl border border-white/80 bg-white/90 p-4 shadow-float backdrop-blur-md">
      <motion.div
        key={n}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        className="font-display text-3xl font-bold text-ink"
      >
        {n}
        {suffix}
      </motion.div>
      <div className="mt-1 text-xs font-semibold uppercase tracking-wider text-muted">{label}</div>
    </div>
  )
}

export function HeroBright() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [0, -80])

  return (
    <section ref={ref} className="relative overflow-hidden mesh-gradient">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 pb-24 pt-28 sm:px-8 lg:grid-cols-12 lg:items-center lg:gap-8 lg:pt-32">
        <div className="lg:col-span-7">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-lilac/25 bg-lilac-soft/90 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-lilac"
          >
            <span className="h-2 w-2 rounded-full bg-mint shadow-[0_0_0_4px_rgba(45,212,168,0.25)]" />
            Home workouts · smart progressions
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-[clamp(2.5rem,6vw,4.25rem)] font-semibold leading-[1.05] tracking-tight text-ink"
          >
            Train at home.
            <span className="block bg-gradient-to-r from-coral via-lilac to-mint bg-clip-text text-transparent">
              Progress like it&apos;s personal.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.18 }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft"
          >
            A plan that respects your floor, your gear, and your current push & pull reality — not a generic PDF
            week. Swipe down to build yours.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.28 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Button to="/#build-your-plan" variant="primary" magnetic>
              Build my plan
            </Button>
            <Button to="/progressions" variant="ghost" magnetic>
              See progression trees
            </Button>
          </motion.div>
        </div>

        <motion.div style={{ y }} className="relative lg:col-span-5">
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="relative mx-auto max-w-md lg:mx-0 lg:ml-auto"
          >
            <div className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-br from-coral/20 via-lilac/15 to-mint/20 blur-2xl" />
            <div className="relative rotate-[-2deg] rounded-[2rem] border border-white/90 bg-white/95 p-6 shadow-float backdrop-blur-xl">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-muted">Today</span>
                <span className="rounded-full bg-mint-soft px-3 py-1 text-xs font-semibold text-mint">On track</span>
              </div>
              <div className="mt-4 font-display text-2xl font-semibold text-ink">Push + core micro-block</div>
              <div className="mt-2 text-sm text-muted">Regressions queued · 28 min · RPE 7</div>
              <div className="mt-6 h-2 overflow-hidden rounded-full bg-paper-3">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-coral to-lilac"
                  initial={{ width: 0 }}
                  animate={{ width: '72%' }}
                  transition={{ delay: 0.5, duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>
            </div>

            <motion.div
              className="absolute -right-4 top-1/3 max-[420px]:right-0 sm:-right-8"
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
            >
              <LiveStat end={120} label="Levels mapped" suffix="+" />
            </motion.div>

            <motion.div
              className="absolute -left-2 bottom-4 max-[420px]:left-0 sm:-left-6"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 6.2, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
            >
              <LiveStat end={6} label="Split architectures" />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
