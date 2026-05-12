import { motion } from 'framer-motion'
import { EQUIPMENT_OPTIONS } from '../../data/equipment'
import { useEquipment } from '../../context/EquipmentContext'
import type { EquipmentId } from '../../types/fitness'
import { Eyebrow } from '../ui/Eyebrow'

export function EquipmentIntelBento() {
  const { selected, toggle } = useEquipment()

  return (
    <section className="px-4 py-24 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5 lg:pt-8">
            <Eyebrow tone="mint">Equipment intelligence</Eyebrow>
            <h2 className="font-display text-4xl font-semibold tracking-tight text-ink">
              Tap what lives in your space.
            </h2>
            <p className="mt-4 text-lg text-muted">
              No sad checkboxes — each tile is a little moodboard for how we bias volume, regressions, and skill
              work.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {EQUIPMENT_OPTIONS.map((opt, i) => {
              const on = selected.has(opt.id as EquipmentId)
              return (
                <motion.button
                  key={opt.id}
                  type="button"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.04 }}
                  whileHover={{ scale: 1.02, rotate: on ? 0 : i % 2 === 0 ? -0.5 : 0.5 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => toggle(opt.id as EquipmentId)}
                  className={`relative overflow-hidden rounded-[1.75rem] border p-6 text-left shadow-card transition ${
                    on
                      ? 'border-ink bg-ink text-paper shadow-lift'
                      : 'border-white/90 bg-white/90 text-ink hover:border-lilac/35'
                  }`}
                >
                  <span className="text-2xl">{opt.icon}</span>
                  <div className="mt-4 font-display text-lg font-semibold">{opt.label}</div>
                  <p className={`mt-2 text-sm leading-relaxed ${on ? 'text-paper/80' : 'text-muted'}`}>
                    {opt.description}
                  </p>
                  <span
                    className={`mt-4 inline-flex rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider ${
                      on ? 'bg-white/15 text-paper' : 'bg-lilac-soft text-lilac'
                    }`}
                  >
                    {on ? 'In your kit' : 'Add'}
                  </span>
                </motion.button>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
