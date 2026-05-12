import { motion } from 'framer-motion'
import { TRAINING_SPLITS } from '../data/splits'
import type { TraineeLevel } from '../types/fitness'
import { SoftCard } from '../components/ui/SoftCard'
import { Eyebrow } from '../components/ui/Eyebrow'

const recoveryStyle = {
  low: 'border-mint/35 bg-mint-soft text-mint',
  moderate: 'border-sun/40 bg-sun-soft text-amber-900',
  high: 'border-coral/35 bg-coral-soft text-coral',
}

const levels: TraineeLevel[] = ['beginner', 'intermediate', 'advanced']

const tints = ['lilac', 'coral', 'mint', 'white', 'lilac', 'coral'] as const

export function SplitsPage() {
  return (
    <div className="bg-paper-2 px-4 pb-24 pt-28 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <Eyebrow tone="mint">Training architecture</Eyebrow>
        <h1 className="font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">Split matrix</h1>
        <p className="mt-4 max-w-2xl text-lg text-muted">
          Honest pros, cons, recovery tax, and who each split loves — editorial cards, zero stock-photo energy.
        </p>

        <div className="mt-16 grid gap-8 lg:grid-cols-2">
          {TRAINING_SPLITS.map((s, i) => (
            <motion.div
              key={s.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: i * 0.05, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <SoftCard tint={tints[i % tints.length]} className="h-full !p-6 sm:!p-8" float={false}>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h2 className="font-display text-2xl font-semibold text-ink">{s.name}</h2>
                    <p className="mt-2 text-sm text-muted">{s.tagline}</p>
                  </div>
                  <span
                    className={`shrink-0 rounded-full border px-3 py-1 text-[10px] font-bold uppercase tracking-wide ${recoveryStyle[s.recovery]}`}
                  >
                    Recovery · {s.recovery}
                  </span>
                </div>

                <div className="mt-6 flex flex-wrap gap-2 text-xs font-semibold text-muted">
                  <span className="rounded-full border border-paper-3 bg-white/90 px-3 py-1 uppercase tracking-wider text-ink-soft">
                    {s.frequency}
                  </span>
                </div>

                <div className="mt-8 grid gap-8 md:grid-cols-2">
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-mint">Pros</h3>
                    <ul className="mt-3 space-y-2 text-sm text-ink-soft">
                      {s.pros.map((p) => (
                        <li key={p} className="flex gap-2">
                          <span className="font-bold text-mint">+</span>
                          {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-coral">Cons</h3>
                    <ul className="mt-3 space-y-2 text-sm text-ink-soft">
                      {s.cons.map((c) => (
                        <li key={c} className="flex gap-2">
                          <span className="font-bold text-coral">–</span>
                          {c}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-8">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-muted">Best for</h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {s.bestFor.map((b) => (
                      <span key={b} className="rounded-full bg-lilac-soft/90 px-3 py-1 text-xs font-semibold text-lilac">
                        {b}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-8 rounded-2xl border border-paper-3 bg-white/70 p-4">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-lilac">Suitability</h3>
                  <div className="mt-4 grid gap-3 sm:grid-cols-3">
                    {levels.map((lv) => (
                      <div key={lv} className="rounded-xl border border-paper-3 bg-paper-2/80 p-3">
                        <div className="text-[10px] font-bold uppercase tracking-wide text-muted">{lv}</div>
                        <p className="mt-2 text-xs leading-relaxed text-muted">{s.suitability[lv]}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </SoftCard>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
