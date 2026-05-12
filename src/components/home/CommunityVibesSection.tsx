import { motion } from 'framer-motion'
import { TESTIMONIALS, TRANSFORM_STATS } from '../../data/marketing'
import { Eyebrow } from '../ui/Eyebrow'
import { SoftCard } from '../ui/SoftCard'

export function CommunityVibesSection() {
  return (
    <section className="px-4 py-24 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <Eyebrow tone="mint">Community energy</Eyebrow>
            <h2 className="font-display text-4xl font-semibold tracking-tight text-ink">
              Streaks, glow-ups, quiet wins.
            </h2>
            <p className="mt-4 text-lg text-muted">
              The product celebrates consistency — not punishment. Snapshots, streaks, and proof that home
              training can feel elite.
            </p>

            <div className="mt-10 grid grid-cols-2 gap-4">
              {TRANSFORM_STATS.map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, scale: 0.94 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="rounded-2xl border border-white/90 bg-white/90 p-5 shadow-float"
                >
                  <div className="font-display text-3xl font-bold text-ink">{s.value}</div>
                  <div className="mt-2 text-xs font-semibold uppercase tracking-wider text-muted">{s.label}</div>
                </motion.div>
              ))}
            </div>

            <SoftCard tint="lilac" className="mt-8 !p-6" float={false}>
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-muted">Streak mode</p>
                  <p className="mt-1 font-display text-2xl font-semibold text-ink">18 days</p>
                  <p className="text-sm text-muted">Micro-sessions count. Keep the chain breathing.</p>
                </div>
                <div className="flex gap-1">
                  {Array.from({ length: 7 }).map((_, i) => (
                    <span
                      key={i}
                      className={`h-10 w-2 rounded-full ${i < 5 ? 'bg-gradient-to-b from-coral to-lilac' : 'bg-paper-3'}`}
                    />
                  ))}
                </div>
              </div>
            </SoftCard>
          </div>

          <div className="space-y-5">
            {TESTIMONIALS.map((t, i) => (
              <motion.figure
                key={t.id}
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ x: -6 }}
                className="relative overflow-hidden rounded-[1.75rem] border border-white/90 bg-gradient-to-br from-white to-paper-2 p-6 shadow-card"
              >
                <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-coral/15 blur-2xl" />
                <blockquote className="relative text-lg font-medium leading-snug text-ink">
                  “{t.quote}”
                </blockquote>
                <figcaption className="relative mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-paper-3/80 pt-4">
                  <div>
                    <div className="font-semibold text-ink">{t.name}</div>
                    <div className="text-xs text-muted">{t.role}</div>
                  </div>
                  <span className="rounded-full bg-mint-soft px-3 py-1 text-xs font-bold text-mint">{t.metric}</span>
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
