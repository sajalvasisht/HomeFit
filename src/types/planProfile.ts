import type { Goal, TraineeLevel } from './fitness'

/** Self-reported push-up level */
export type PushupSelf = 'cannot' | 'knee' | 'few' | 'diamond' | 'hard'

/** Self-reported pull-up level */
export type PullupSelf = 'none' | 'assisted' | 'one_three' | 'ten_plus'

export interface PlanProfileSnapshot {
  level: TraineeLevel
  goal: Goal
  daysPerWeek: number
  pushup: PushupSelf
  pullup: PullupSelf
}
