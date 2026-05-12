import { useEffect, useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useSearchParams } from 'react-router-dom'
import { EXERCISES } from '../data/exercises'
import { labelForEquipment } from '../data/equipment'
import { useEquipment } from '../context/EquipmentContext'
import type { EquipmentId } from '../types/fitness'
import { SoftCard } from '../components/ui/SoftCard'
import { Eyebrow } from '../components/ui/Eyebrow'
import { Button } from '../components/ui/Button'

function equipmentOk(eq: EquipmentId[], selected: Set<EquipmentId>) {
  const needs = eq.filter((e) => e !== 'none')
  if (needs.length === 0) return true
  return needs.some((e) => selected.has(e))
}

export function ProgressionsPage() {
  const [params, setParams] = useSearchParams()
  const exId = params.get('ex') ?? 'pushup'
  const exercise = useMemo(() => EXERCISES.find((e) => e.id === exId) ?? EXERCISES[0], [exId])
  const { selected } = useEquipment()
  const [focusIdx, setFocusIdx] = useState(exercise.anchorIndex)

  useEffect(() => {
    setFocusIdx(exercise.anchorIndex)
  }, [exercise])

  const step = exercise.progressions[focusIdx]

  const setExerciseId = (id: string) => {
    setParams({ ex: id }, { replace: true })
  }

  return (
    <div className="bg-paper px-4 pb-24 pt-28 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <Eyebrow tone="lilac">Movement lab</Eyebrow>
        <h1 className="font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">Progression trees</h1>
        <p className="mt-4 max-w-2xl text-lg text-muted">
          Pick a pattern, follow the connectors, and read the layer underneath — cues, tips, and gear fit
          checked against your kit.
        </p>

        <div className="mt-10 flex flex-wrap gap-2">
          {EXERCISES.map((e) => (
            <button
              key={e.id}
              type="button"
              onClick={() => setExerciseId(e.id)}
              className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
                e.id === exercise.id
                  ? 'border-ink bg-ink text-paper shadow-float'
                  : 'border-paper-3 bg-white/90 text-muted hover:border-lilac/40 hover:text-ink'
              }`}
            >
              {e.name}
            </button>
          ))}
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
          <SoftCard tint="lilac" className="!p-6 sm:!p-8" float={false}>
            <h2 className="font-display text-2xl font-semibold text-ink">{exercise.name}</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">{exercise.description}</p>
            <div className="mt-6">
              <div className="text-xs font-bold uppercase tracking-wider text-muted">Muscles</div>
              <div className="mt-3 flex flex-wrap gap-2">
                {exercise.muscles.map((m) => (
                  <span
                    key={m}
                    className="rounded-full border border-lilac/25 bg-lilac-soft px-3 py-1 text-xs font-semibold text-lilac"
                  >
                    {m}
                  </span>
                ))}
              </div>
            </div>
            <div className="mt-8 rounded-2xl border border-paper-3 bg-paper-2/80 p-4">
              <div className="text-xs font-bold uppercase tracking-wider text-muted">Equipment tags</div>
              <div className="mt-2 flex flex-wrap gap-2 text-xs text-ink-soft">
                {exercise.equipmentTags.map((t) => (
                  <span key={t} className="rounded-lg bg-white/90 px-2 py-1 font-medium shadow-sm">
                    {labelForEquipment(t)}
                  </span>
                ))}
              </div>
            </div>
          </SoftCard>

          <div className="space-y-6">
            <div className="relative overflow-hidden rounded-[1.75rem] border border-white/90 bg-white/95 p-4 shadow-card backdrop-blur-xl sm:p-6">
              <div className="mb-4 flex items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-muted">Ladder</span>
                <span className="text-xs text-muted">
                  Anchor <span className="font-semibold text-lilac">{exercise.anchorIndex + 1}</span> /{' '}
                  {exercise.progressions.length}
                </span>
              </div>
              <div className="relative flex items-start gap-1 overflow-x-auto pb-2 pt-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:gap-2">
                <div className="pointer-events-none absolute left-0 right-0 top-[30px] h-px bg-gradient-to-r from-transparent via-paper-3 to-transparent sm:top-[34px]" />
                {exercise.progressions.map((s, idx) => {
                  const easier = idx < exercise.anchorIndex
                  const harder = idx > exercise.anchorIndex
                  const anchor = idx === exercise.anchorIndex
                  const active = idx === focusIdx
                  const ok = equipmentOk(s.equipment, selected)
                  return (
                    <div key={s.id} className="flex shrink-0 items-start">
                      <button
                        type="button"
                        onClick={() => setFocusIdx(idx)}
                        className="flex flex-col items-center px-1 sm:px-2"
                      >
                        <motion.div
                          layout
                          className={`relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl border-2 text-sm font-bold sm:h-16 sm:w-16 ${
                            active
                              ? 'border-lilac bg-lilac text-white shadow-[0_12px_32px_-8px_rgba(124,108,240,0.45)]'
                              : anchor
                                ? 'border-coral bg-coral-soft text-coral'
                                : easier
                                  ? 'border-paper-3 bg-paper-2 text-muted'
                                  : harder
                                    ? 'border-mint/40 bg-mint-soft text-mint'
                                    : 'border-paper-3 bg-white text-muted'
                          }`}
                          whileHover={{ scale: 1.06 }}
                          whileTap={{ scale: 0.96 }}
                        >
                          {idx + 1}
                          {!ok && (
                            <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-sun shadow-md" />
                          )}
                        </motion.div>
                        <div
                          className={`mt-3 max-w-[88px] text-center text-[10px] font-semibold leading-tight sm:max-w-[110px] sm:text-xs ${
                            active ? 'text-ink' : 'text-muted'
                          }`}
                        >
                          {s.name}
                        </div>
                      </button>
                      {idx < exercise.progressions.length - 1 && (
                        <div className="mt-[26px] flex h-4 w-4 shrink-0 items-center justify-center sm:mt-[30px] sm:w-6">
                          <div
                            className={`h-1 w-full rounded-full ${
                              idx < focusIdx
                                ? 'bg-gradient-to-r from-mint via-lilac to-coral'
                                : 'bg-paper-3'
                            }`}
                          />
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35 }}
                className="rounded-[1.75rem] border border-white/90 bg-gradient-to-br from-white to-paper-2 p-6 shadow-card sm:p-8"
              >
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="font-display text-xl font-semibold text-ink">{step.name}</h3>
                  <span className="rounded-full border border-paper-3 bg-white px-3 py-1 text-xs font-semibold text-muted">
                    Difficulty {step.difficulty}/10
                  </span>
                  {!equipmentOk(step.equipment, selected) && (
                    <span className="rounded-full border border-sun/40 bg-sun-soft px-3 py-1 text-xs font-bold text-amber-900">
                      Add gear for this step
                    </span>
                  )}
                </div>

                <div className="mt-6 grid gap-8 md:grid-cols-2">
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-lilac">Form cues</div>
                    <ul className="mt-3 space-y-2 text-sm text-ink-soft">
                      {step.formCues.map((c) => (
                        <li key={c} className="flex gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-lilac" />
                          {c}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-coral">Coaching tips</div>
                    <ul className="mt-3 space-y-2 text-sm text-ink-soft">
                      {step.tips.map((t) => (
                        <li key={t} className="flex gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-coral" />
                          {t}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-8 rounded-2xl border border-paper-3 bg-paper-2/80 p-4">
                  <div className="text-xs font-bold uppercase tracking-wider text-muted">On the arc</div>
                  <p className="mt-2 text-sm text-muted">
                    {focusIdx < exercise.anchorIndex && (
                      <>
                        <span className="font-semibold text-mint">Regression lane:</span> volume and clean reps
                        before leveling up.
                      </>
                    )}
                    {focusIdx === exercise.anchorIndex && (
                      <>
                        <span className="font-semibold text-lilac">You are here:</span> own this tier with 2 reps
                        in reserve.
                      </>
                    )}
                    {focusIdx > exercise.anchorIndex && (
                      <>
                        <span className="font-semibold text-coral">Progression lane:</span> skill investments —
                        patience over ego.
                      </>
                    )}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="flex flex-wrap gap-3">
              <Button to="/library" variant="primary" magnetic>
                Back to library
              </Button>
              <Button to="/#build-your-plan" variant="ghost" magnetic>
                Sync plan
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
