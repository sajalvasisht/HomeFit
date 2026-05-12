import { motion } from 'framer-motion'
import { TRAINING_SPLITS } from '../../data/splits'
import { Eyebrow } from '../ui/Eyebrow'
import { Button } from '../ui/Button'

const SHOW = ['ppl', 'upper_lower', 'full_body', 'hybrid', 'calisthenics'] as const

const recoveryBadge = {
  low: 'bg-mint-soft text-mint border-mint/25',
  moderate: 'bg-sun-soft text-amber-800 border-sun/30',
  high: 'bg-coral-soft text-coral border-coral/25',
}

export function SplitsShowcase() {
  const splits = TRAINING_SPLITS.filter((s) => SHOW.includes(s.id as (typeof SHOW)[number]))

  return (
    <section className="bg-paper-2 px-4 py-24 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Eyebrow tone="lilac">Split gallery</Eyebrow>
            <h2 className="font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
              Architectures that respect recovery.
            </h2>
          </div>
          <Button to="/splits" variant="soft" magnetic>
            Full comparison →
          </Button>
        </div>

        <div className="mt-14 columns-1 gap-6 space-y-6 md:columns-2 lg:columns-3">
          {splits.map((s, i) => (
            <motion.article
              key={s.id}
              layout
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ delay: (i % 3) * 0.06, duration: 0.45 }}
              whileHover={{ y: -4 }}
              className={`break-inside-avoid rounded-[1.75rem] border border-white/90 bg-white/95 p-6 shadow-card backdrop-blur-xl ${
                i % 3 === 1 ? 'lg:translate-y-8' : i % 3 === 2 ? 'lg:-translate-y-4' : ''
              }`}
            >
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`rounded-full border px-3 py-1 text-[10px] font-bold uppercase tracking-wide ${recoveryBadge[s.recovery]}`}
                >
                  {s.recovery} recovery
                </span>
                <span className="rounded-full border border-paper-3 bg-paper px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-muted">
                  {s.frequency}
                </span>
              </div>
              <h3 className="mt-4 font-display text-2xl font-semibold text-ink">{s.name}</h3>
              <p className="mt-2 text-sm text-muted">{s.tagline}</p>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-mint">Pros</p>
                  <ul className="mt-2 space-y-1 text-xs text-ink-soft">
                    {s.pros.slice(0, 2).map((p) => (
                      <li key={p}>+ {p}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-coral">Cons</p>
                  <ul className="mt-2 space-y-1 text-xs text-ink-soft">
                    {s.cons.slice(0, 2).map((c) => (
                      <li key={c}>– {c}</li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {s.bestFor.slice(0, 3).map((b) => (
                  <span key={b} className="rounded-full bg-lilac-soft/80 px-3 py-1 text-[11px] font-medium text-lilac">
                    {b}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
