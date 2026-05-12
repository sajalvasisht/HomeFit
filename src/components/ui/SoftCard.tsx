import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

const tintShadow: Record<string, string> = {
  white: 'shadow-card hover:shadow-float',
  coral: 'shadow-[0_24px_50px_-20px_rgba(255,92,77,0.2)] hover:shadow-lift',
  lilac: 'shadow-[0_24px_50px_-20px_rgba(124,108,240,0.25)]',
  mint: 'shadow-[0_24px_50px_-24px_rgba(45,212,168,0.22)]',
}

const tintBg: Record<string, string> = {
  white: 'from-white/95 to-white/70',
  coral: 'from-white/95 to-coral-soft/80',
  lilac: 'from-white/95 to-lilac-soft/70',
  mint: 'from-white/95 to-mint-soft/70',
}

export function SoftCard({
  children,
  className = '',
  tint = 'white',
  float = true,
}: {
  children: ReactNode
  className?: string
  tint?: keyof typeof tintShadow
  float?: boolean
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      whileHover={float ? { y: -6, transition: { duration: 0.25 } } : undefined}
      className={`relative overflow-hidden rounded-[1.75rem] border border-white/70 bg-gradient-to-br ${tintBg[tint]} p-6 shadow-card backdrop-blur-xl sm:p-8 ${tintShadow[tint]} ${className}`}
    >
      <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-gradient-to-br from-coral/10 to-lilac/10 blur-2xl" />
      <div className="relative z-10">{children}</div>
    </motion.div>
  )
}
