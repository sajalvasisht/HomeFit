import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { EXERCISES } from '../../data/exercises'
import { usePlanProfile } from '../../context/PlanProfileContext'
import type { PushupSelf } from '../../types/planProfile'
import { Eyebrow } from '../ui/Eyebrow'
import { Button } from '../ui/Button'

const push = EXERCISES.find((e) => e.id === 'pushup')!

function stepFromProfile(p: PushupSelf) {
  const m: Record<PushupSelf, number> = {
    cannot: 0,
    knee: 1,
    few: 3,
    diamond: 4,
    hard: 5,
  }
  return m[p]
}

export function ProgressionTreeSection() {
  const { pushup } = usePlanProfile()
  const current = useMemo(() => stepFromProfile(pushup), [pushup])

  return (
    <section className="relative overflow-hidden bg-paper-2 px-4 py-24 sm:px-8">
      <div className="pointer-events-none absolute right-0 top-0 h-[min(70vh,600px)] w-[min(70vw,520px)] translate-x-1/4 rounded-full bg-gradient-to-bl from-coral/15 via-transparent to-transparent blur-3xl" />

      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-4">
            <Eyebrow tone="coral">Progression graph</Eyebrow>
            <h2 className="font-display text-4xl font-semibold tracking-tight text-ink sm:text-[2.75rem]">
              See the path. Know what unlocks next.
            </h2>
            <p className="mt-4 text-lg text-muted">
              Your push-up profile maps onto the ladder — master the tier you&apos;re on before the glow moves
              forward.
            </p>
            <div className="mt-8">
              <Button to="/progressions?ex=pushup" variant="primary" magnetic>
                Open interactive tree
              </Button>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="relative rounded-[2rem] border border-white/90 bg-white/90 p-6 shadow-float backdrop-blur-xl sm:p-8">
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                <span className="font-display text-lg font-semibold text-ink">{push.name}</span>
                <span className="rounded-full bg-lilac-soft px-3 py-1 text-xs font-bold uppercase tracking-wider text-lilac">
                  Live sync with plan
                </span>
              </div>

              <div className="relative overflow-x-auto pb-2 pt-4">
                <div className="pointer-events-none absolute left-8 right-8 top-[2.25rem] h-1 rounded-full bg-gradient-to-r from-paper-3 via-lilac/25 to-paper-3 sm:top-[2.5rem]" />
                <div className="relative flex min-w-max gap-0 px-2">
                  {push.progressions.map((step, idx) => {
                    const isPast = idx < current
                    const isHere = idx === current
                    const isFuture = idx > current
                    return (
                      <div key={step.id} className="flex items-start">
                        <div className="flex w-[120px] shrink-0 flex-col items-center sm:w-[132px]">
                          <motion.div
                            initial={false}
                            animate={{
                              scale: isHere ? 1.08 : 1,
                              boxShadow: isHere
                                ? '0 12px 40px -8px rgba(124,108,240,0.45)'
                                : '0 4px 12px -4px rgba(20,18,26,0.08)',
                            }}
                            className={`relative z-10 flex h-12 w-12 items-center justify-center rounded-2xl border-2 text-sm font-bold sm:h-14 sm:w-14 ${
                              isHere
                                ? 'border-lilac bg-lilac text-white'
                                : isPast
                                  ? 'border-mint/50 bg-mint-soft text-mint'
                                  : 'border-paper-3 bg-white text-muted'
                            }`}
                          >
                            {idx + 1}
                            {isFuture && (
                              <span className="absolute -right-1 -top-1 rounded-full border border-paper-3 bg-paper-2 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide text-muted">
                                Next
                              </span>
                            )}
                          </motion.div>
                          <p
                            className={`mt-4 text-center text-[11px] font-medium leading-snug sm:text-xs ${
                              isHere ? 'text-ink' : 'text-muted'
                            }`}
                          >
                            {step.name}
                          </p>
                          <p className="mt-1 text-center text-[10px] uppercase tracking-wide text-muted">
                            Lv {step.difficulty}
                          </p>
                        </div>
                        {idx < push.progressions.length - 1 && (
                          <div className="mt-[1.35rem] flex w-6 shrink-0 items-center sm:mt-[1.55rem] sm:w-8">
                            <motion.div
                              className="h-1 w-full rounded-full bg-gradient-to-r from-mint via-lilac to-coral"
                              initial={{ scaleX: 0 }}
                              whileInView={{ scaleX: idx < current ? 1 : 0.25 }}
                              viewport={{ once: true }}
                              transition={{ delay: idx * 0.05, duration: 0.45 }}
                              style={{ originX: 0 }}
                            />
                          </div>
                        )}
                      </div>
                    )
                  })}
                </div>
              </div>

              <p className="mt-6 text-center text-sm text-muted">
                Pull path lives in the explorer too —{' '}
                <Link to="/progressions?ex=pullup" className="font-semibold text-lilac underline-offset-4 hover:underline">
                  open pull-up ladder →
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
