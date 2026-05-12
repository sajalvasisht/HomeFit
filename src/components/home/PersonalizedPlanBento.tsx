import { useMemo } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { buildPersonalizedOutput } from '../../lib/personalizedPlan'
import { useEquipment } from '../../context/EquipmentContext'
import { usePlanProfile } from '../../context/PlanProfileContext'
import type { Goal, TraineeLevel } from '../../types/fitness'
import type { PullupSelf, PushupSelf } from '../../types/planProfile'
import { Eyebrow } from '../ui/Eyebrow'
import { SoftCard } from '../ui/SoftCard'
import { Button } from '../ui/Button'

const levels: { id: TraineeLevel; label: string }[] = [
  { id: 'beginner', label: 'Beginner' },
  { id: 'intermediate', label: 'Intermediate' },
  { id: 'advanced', label: 'Advanced' },
]

const goals: { id: Goal; label: string }[] = [
  { id: 'fat_loss', label: 'Lean out' },
  { id: 'strength', label: 'Stronger' },
  { id: 'muscle', label: 'Build muscle' },
  { id: 'calisthenics', label: 'Calisthenics' },
]

const pushOpts: { id: PushupSelf; label: string }[] = [
  { id: 'cannot', label: "Can't do push-ups yet" },
  { id: 'knee', label: 'Knee / incline level' },
  { id: 'few', label: 'Some clean floor reps' },
  { id: 'diamond', label: 'Diamond / variations' },
  { id: 'hard', label: 'Archer / pseudo path' },
]

const pullOpts: { id: PullupSelf; label: string }[] = [
  { id: 'none', label: 'No pull-ups yet' },
  { id: 'assisted', label: 'Bands or eccentrics' },
  { id: 'one_three', label: '1–3 strict reps' },
  { id: 'ten_plus', label: '10+ strict reps' },
]

function Chip({
  active,
  children,
  onClick,
}: {
  active: boolean
  children: string
  onClick: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full border px-4 py-2 text-left text-sm font-medium transition ${
        active
          ? 'border-ink bg-ink text-paper shadow-float'
          : 'border-paper-3 bg-white/80 text-ink-soft hover:border-lilac/40'
      }`}
    >
      {children}
    </button>
  )
}

export function PersonalizedPlanBento() {
  const profile = usePlanProfile()
  const { selected } = useEquipment()
  const out = useMemo(
    () =>
      buildPersonalizedOutput(
        {
          level: profile.level,
          goal: profile.goal,
          daysPerWeek: profile.daysPerWeek,
          pushup: profile.pushup,
          pullup: profile.pullup,
        },
        selected,
      ),
    [profile.level, profile.goal, profile.daysPerWeek, profile.pushup, profile.pullup, selected],
  )

  return (
    <section id="build-your-plan" className="relative scroll-mt-24 px-4 py-24 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-2xl">
          <Eyebrow tone="lilac">Personalized engine</Eyebrow>
          <h2 className="font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
            Drop your stats. Watch the plan assemble.
          </h2>
          <p className="mt-4 text-lg text-muted">
            Level, goals, days, push/pull reality — cross-wired with the equipment you actually own.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="space-y-6 lg:col-span-5">
            <SoftCard tint="lilac" className="!p-6 sm:!p-7">
              <h3 className="font-display text-xl font-semibold text-ink">1 · Who are you right now?</h3>
              <p className="mt-2 text-sm text-muted">Be honest — the graph only works with truth.</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {levels.map((l) => (
                  <Chip key={l.id} active={profile.level === l.id} onClick={() => profile.setLevel(l.id)}>
                    {l.label}
                  </Chip>
                ))}
              </div>
              <div className="mt-6">
                <div className="text-xs font-bold uppercase tracking-wider text-muted">Primary goal</div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {goals.map((g) => (
                    <Chip key={g.id} active={profile.goal === g.id} onClick={() => profile.setGoal(g.id)}>
                      {g.label}
                    </Chip>
                  ))}
                </div>
              </div>
              <div className="mt-6">
                <div className="text-xs font-bold uppercase tracking-wider text-muted">
                  Days per week · {profile.daysPerWeek}
                </div>
                <input
                  type="range"
                  min={2}
                  max={6}
                  value={profile.daysPerWeek}
                  onChange={(e) => profile.setDaysPerWeek(Number(e.target.value))}
                  className="mt-3 w-full accent-lilac"
                />
              </div>
            </SoftCard>

            <SoftCard tint="coral" className="!p-6 sm:!p-7">
              <h3 className="font-display text-xl font-semibold text-ink">2 · Current abilities</h3>
              <div className="mt-4 space-y-4">
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-muted">Push-ups</div>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {pushOpts.map((o) => (
                      <Chip key={o.id} active={profile.pushup === o.id} onClick={() => profile.setPushup(o.id)}>
                        {o.label}
                      </Chip>
                    ))}
                  </div>
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-muted">Pull-ups</div>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {pullOpts.map((o) => (
                      <Chip key={o.id} active={profile.pullup === o.id} onClick={() => profile.setPullup(o.id)}>
                        {o.label}
                      </Chip>
                    ))}
                  </div>
                </div>
              </div>
            </SoftCard>
          </div>

          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${profile.level}-${profile.goal}-${profile.daysPerWeek}-${profile.pushup}-${profile.pullup}-${[...selected].sort().join(',')}`}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-6"
              >
                <SoftCard tint="mint" className="!p-6 sm:!p-8">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-mint">Your split</p>
                      <h3 className="mt-2 font-display text-2xl font-semibold text-ink">{out.splitName}</h3>
                      <p className="mt-2 max-w-prose text-sm text-muted">{out.splitTagline}</p>
                      <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-muted">
                        {out.splitFrequency}
                      </p>
                    </div>
                    <span className="rounded-2xl border border-mint/30 bg-mint-soft px-4 py-2 text-xs font-bold uppercase tracking-wide text-mint">
                      Live
                    </span>
                  </div>
                  <p className="mt-6 border-t border-paper-3/80 pt-6 font-display text-lg italic text-ink-soft">
                    “{out.planHeadline}”
                  </p>
                </SoftCard>

                <div className="grid gap-6 sm:grid-cols-2">
                  <SoftCard className="!p-6">
                    <p className="text-xs font-bold uppercase tracking-wider text-lilac">Roadmap</p>
                    <ul className="mt-4 space-y-4">
                      {out.roadmap.map((r) => (
                        <li key={r.label} className="flex gap-3">
                          <span
                            className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full ${r.done ? 'bg-mint' : 'bg-coral'}`}
                          />
                          <div>
                            <div className="font-semibold text-ink">{r.label}</div>
                            <div className="mt-1 text-sm text-muted">{r.detail}</div>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </SoftCard>
                  <SoftCard tint="white" className="!p-6">
                    <p className="text-xs font-bold uppercase tracking-wider text-coral">Why this split</p>
                    <ul className="mt-4 space-y-2 text-sm text-ink-soft">
                      {out.rationale.map((line) => (
                        <li key={line}>· {line}</li>
                      ))}
                    </ul>
                    <p className="mt-6 text-xs font-bold uppercase tracking-wider text-muted">Session blueprint</p>
                    <ul className="mt-2 space-y-1 text-sm text-ink-soft">
                      {out.blueprint.map((b) => (
                        <li key={b}>→ {b}</li>
                      ))}
                    </ul>
                  </SoftCard>
                </div>

                <SoftCard className="!p-6">
                  <p className="text-xs font-bold uppercase tracking-wider text-muted">Gear intelligence</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {out.gearTips.map((g) => (
                      <span
                        key={g}
                        className="max-w-full rounded-2xl border border-lilac/20 bg-lilac-soft/60 px-4 py-2 text-sm text-ink-soft"
                      >
                        {g}
                      </span>
                    ))}
                  </div>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <Button to="/splits" variant="primary" magnetic>
                      Explore splits
                    </Button>
                    <Button to="/library" variant="soft" magnetic>
                      Match exercises
                    </Button>
                  </div>
                </SoftCard>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
