import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import type { Goal, TraineeLevel } from '../types/fitness'
import type { PlanProfileSnapshot, PullupSelf, PushupSelf } from '../types/planProfile'

const STORAGE_KEY = 'vibe-plan-profile'

const defaultSnapshot: PlanProfileSnapshot = {
  level: 'intermediate',
  goal: 'calisthenics',
  daysPerWeek: 4,
  pushup: 'few',
  pullup: 'assisted',
}

interface PlanProfileContextValue extends PlanProfileSnapshot {
  setLevel: (v: TraineeLevel) => void
  setGoal: (v: Goal) => void
  setDaysPerWeek: (v: number) => void
  setPushup: (v: PushupSelf) => void
  setPullup: (v: PullupSelf) => void
  reset: () => void
}

const PlanProfileContext = createContext<PlanProfileContextValue | null>(null)

function load(): PlanProfileSnapshot {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return defaultSnapshot
    const p = JSON.parse(raw) as Partial<PlanProfileSnapshot>
    return { ...defaultSnapshot, ...p }
  } catch {
    return defaultSnapshot
  }
}

export function PlanProfileProvider({ children }: { children: ReactNode }) {
  const [snap, setSnap] = useState<PlanProfileSnapshot>(defaultSnapshot)

  useEffect(() => {
    setSnap(load())
  }, [])

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(snap))
    } catch {
      /* ignore */
    }
  }, [snap])

  const setLevel = useCallback((level: TraineeLevel) => setSnap((s) => ({ ...s, level })), [])
  const setGoal = useCallback((goal: Goal) => setSnap((s) => ({ ...s, goal })), [])
  const setDaysPerWeek = useCallback((daysPerWeek: number) => setSnap((s) => ({ ...s, daysPerWeek })), [])
  const setPushup = useCallback((pushup: PushupSelf) => setSnap((s) => ({ ...s, pushup })), [])
  const setPullup = useCallback((pullup: PullupSelf) => setSnap((s) => ({ ...s, pullup })), [])
  const reset = useCallback(() => setSnap(defaultSnapshot), [])

  const value = useMemo(
    () => ({
      ...snap,
      setLevel,
      setGoal,
      setDaysPerWeek,
      setPushup,
      setPullup,
      reset,
    }),
    [snap, setLevel, setGoal, setDaysPerWeek, setPushup, setPullup, reset],
  )

  return <PlanProfileContext.Provider value={value}>{children}</PlanProfileContext.Provider>
}

export function usePlanProfile() {
  const ctx = useContext(PlanProfileContext)
  if (!ctx) throw new Error('usePlanProfile must be used within PlanProfileProvider')
  return ctx
}
