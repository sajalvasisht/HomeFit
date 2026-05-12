import { motion, useMotionValue, useSpring } from 'framer-motion'
import { useEffect, useState } from 'react'

export function SoftCursor() {
  const [on, setOn] = useState(false)
  const x = useMotionValue(-9999)
  const y = useMotionValue(-9999)
  const sx = useSpring(x, { stiffness: 420, damping: 32, mass: 0.18 })
  const sy = useSpring(y, { stiffness: 420, damping: 32, mass: 0.18 })

  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine)')
    const u = () => setOn(mq.matches)
    u()
    mq.addEventListener('change', u)
    return () => mq.removeEventListener('change', u)
  }, [])

  useEffect(() => {
    if (!on) return
    const move = (e: MouseEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
    }
    window.addEventListener('mousemove', move)
    return () => window.removeEventListener('mousemove', move)
  }, [on, x, y])

  if (!on) return null

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[90] h-0 w-0"
      style={{ left: sx, top: sy }}
    >
      <div className="absolute -translate-x-1/2 -translate-y-1/2">
        <div className="h-8 w-8 rounded-full border-2 border-ink/10 bg-white/50 shadow-lg backdrop-blur-sm" />
        <div className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-coral/80" />
      </div>
    </motion.div>
  )
}
