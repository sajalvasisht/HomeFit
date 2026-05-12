import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import type { EquipmentId } from '../types/fitness'

const STORAGE_KEY = 'vibe-equipment'

interface EquipmentContextValue {
  selected: Set<EquipmentId>
  toggle: (id: EquipmentId) => void
  clear: () => void
  selectAll: () => void
}

const EquipmentContext = createContext<EquipmentContextValue | null>(null)

const ALL_IDS: EquipmentId[] = ['none', 'bands', 'pullup', 'dumbbells', 'dips', 'rings', 'vest']

function loadFromStorage(): Set<EquipmentId> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return new Set<EquipmentId>(['none'])
    const parsed = JSON.parse(raw) as EquipmentId[]
    return new Set(parsed.length ? parsed : ['none'])
  } catch {
    return new Set<EquipmentId>(['none'])
  }
}

export function EquipmentProvider({ children }: { children: ReactNode }) {
  const [selected, setSelected] = useState<Set<EquipmentId>>(() => new Set(['none']))

  useEffect(() => {
    setSelected(loadFromStorage())
  }, [])

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...selected]))
    } catch {
      /* ignore */
    }
  }, [selected])

  const toggle = useCallback((id: EquipmentId) => {
    setSelected((prev) => {
      const next = new Set(prev)
      if (id === 'none') {
        next.clear()
        next.add('none')
        return next
      }
      next.delete('none')
      if (next.has(id)) next.delete(id)
      else next.add(id)
      if (next.size === 0) next.add('none')
      return next
    })
  }, [])

  const clear = useCallback(() => {
    setSelected(new Set<EquipmentId>(['none']))
  }, [])

  const selectAll = useCallback(() => {
    setSelected(new Set(ALL_IDS))
  }, [])

  const value = useMemo(
    () => ({ selected, toggle, clear, selectAll }),
    [selected, toggle, clear, selectAll],
  )

  return <EquipmentContext.Provider value={value}>{children}</EquipmentContext.Provider>
}

export function useEquipment() {
  const ctx = useContext(EquipmentContext)
  if (!ctx) throw new Error('useEquipment must be used within EquipmentProvider')
  return ctx
}
