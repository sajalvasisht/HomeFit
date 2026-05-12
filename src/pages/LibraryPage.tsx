import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { EXERCISES } from '../data/exercises'
import { labelForEquipment } from '../data/equipment'
import { useEquipment } from '../context/EquipmentContext'
import type { EquipmentId, Exercise } from '../types/fitness'
import { Eyebrow } from '../components/ui/Eyebrow'

const categories = ['all', 'push', 'pull', 'legs', 'core'] as const

function matchesEquipment(ex: Exercise, selected: Set<EquipmentId>, onlyMine: boolean) {
  if (!onlyMine) return true
  const needs = ex.equipmentTags.filter((t) => t !== 'none')
  if (needs.length === 0) return true
  return needs.some((t) => selected.has(t))
}

export function LibraryPage() {
  const { selected } = useEquipment()
  const [q, setQ] = useState('')
  const [cat, setCat] = useState<(typeof categories)[number]>('all')
  const [onlyMine, setOnlyMine] = useState(false)
  const [maxDiff, setMaxDiff] = useState(10)

  const filtered = useMemo(() => {
    return EXERCISES.filter((ex) => {
      if (cat !== 'all' && ex.category !== cat) return false
      if (!matchesEquipment(ex, selected, onlyMine)) return false
      const maxD = Math.max(...ex.progressions.map((p) => p.difficulty))
      if (maxD > maxDiff) return false
      if (q.trim()) {
        const n = q.toLowerCase()
        if (
          !ex.name.toLowerCase().includes(n) &&
          !ex.muscles.some((m) => m.toLowerCase().includes(n)) &&
          !ex.description.toLowerCase().includes(n)
        )
          return false
      }
      return true
    })
  }, [q, cat, onlyMine, maxDiff, selected])

  return (
    <div className="bg-paper px-4 pb-24 pt-28 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <Eyebrow tone="coral">Movement index</Eyebrow>
        <h1 className="font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">Exercise library</h1>
        <p className="mt-4 max-w-2xl text-lg text-muted">
          Filter like a moodboard — search, family, difficulty ceiling, and what you actually own.
        </p>

        <div className="mt-10 flex flex-col gap-4 rounded-[1.75rem] border border-white/90 bg-white/95 p-4 shadow-card sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search movement, muscle…"
            className="w-full rounded-2xl border border-paper-3 bg-paper-2/80 px-4 py-3 text-sm text-ink outline-none ring-lilac/30 placeholder:text-muted focus:ring-2 sm:max-w-md"
          />
          <label className="flex cursor-pointer items-center gap-2 text-sm font-semibold text-muted">
            <input
              type="checkbox"
              checked={onlyMine}
              onChange={(e) => setOnlyMine(e.target.checked)}
              className="accent-lilac"
            />
            Match my kit
          </label>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCat(c)}
              className={`rounded-full border px-4 py-2 text-xs font-bold uppercase tracking-wider ${
                cat === c
                  ? 'border-ink bg-ink text-paper shadow-float'
                  : 'border-paper-3 bg-white/90 text-muted hover:border-lilac/35'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="mt-6">
          <label className="text-xs font-bold uppercase tracking-wider text-muted">
            Max difficulty on ladder: {maxDiff}
          </label>
          <input
            type="range"
            min={3}
            max={10}
            value={maxDiff}
            onChange={(e) => setMaxDiff(Number(e.target.value))}
            className="mt-2 w-full max-w-xs accent-lilac"
          />
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((ex, i) => (
            <motion.article
              key={ex.id}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.04 }}
              whileHover={{ y: -6 }}
              className="group relative overflow-hidden rounded-[1.75rem] border border-white/90 bg-white/95 p-6 shadow-card"
            >
              <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-gradient-to-br from-coral/15 to-lilac/15 blur-2xl transition group-hover:opacity-100" />
              <div className="relative flex items-center justify-between gap-2">
                <span className="rounded-full border border-paper-3 bg-paper-2 px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-muted">
                  {ex.category}
                </span>
                <span className="text-xs font-semibold text-muted">{ex.progressions.length} levels</span>
              </div>
              <h2 className="relative mt-4 font-display text-xl font-semibold text-ink">{ex.name}</h2>
              <p className="relative mt-2 line-clamp-3 text-sm text-muted">{ex.description}</p>
              <div className="relative mt-4 flex flex-wrap gap-1.5">
                {ex.equipmentTags.map((t) => (
                  <span key={t} className="rounded-md bg-lilac-soft/80 px-2 py-0.5 text-[10px] font-semibold text-lilac">
                    {labelForEquipment(t)}
                  </span>
                ))}
              </div>
              <Link
                to={`/progressions?ex=${ex.id}`}
                className="relative mt-6 inline-flex items-center gap-2 text-sm font-bold text-lilac underline-offset-4 hover:underline"
              >
                Open tree
                <span aria-hidden>→</span>
              </Link>
            </motion.article>
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="mt-16 text-center font-medium text-muted">
            Nothing matches — loosen filters or update your kit in the plan section.
          </p>
        )}
      </div>
    </div>
  )
}
