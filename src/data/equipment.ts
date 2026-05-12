import type { EquipmentId, EquipmentOption } from '../types/fitness'

/** Human-readable label for any equipment id (including legacy tags on exercises). */
export function labelForEquipment(id: EquipmentId): string {
  const found = EQUIPMENT_OPTIONS.find((o) => o.id === id)
  if (found) return found.label
  if (id === 'bench') return 'Bench / box'
  return id
}

export const EQUIPMENT_OPTIONS: EquipmentOption[] = [
  {
    id: 'none',
    label: 'Bodyweight only',
    description: 'Floor space — calisthenics & tempo creativity.',
    icon: '✶',
  },
  {
    id: 'bands',
    label: 'Resistance bands',
    description: 'Assist pulls, scale pushes, warm up shoulders.',
    icon: '〰',
  },
  {
    id: 'pullup',
    label: 'Pull-up bar',
    description: 'Vertical pulls, hangs, core integration.',
    icon: '⌒',
  },
  {
    id: 'dumbbells',
    label: 'Dumbbells',
    description: 'Rows, hinges, loaded carries at home.',
    icon: '◇',
  },
  {
    id: 'dips',
    label: 'Dip bars',
    description: 'Deep presses + straight-arm prep.',
    icon: '⊓',
  },
  {
    id: 'rings',
    label: 'Rings',
    description: 'Instability that builds elite control.',
    icon: '○',
  },
  {
    id: 'vest',
    label: 'Weighted vest',
    description: 'Linear overload on basics.',
    icon: '◆',
  },
]
