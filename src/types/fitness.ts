export type EquipmentId =
  | 'none'
  | 'bands'
  | 'pullup'
  | 'dumbbells'
  | 'dips'
  | 'rings'
  | 'bench'
  | 'vest'

export type Goal = 'fat_loss' | 'strength' | 'muscle' | 'calisthenics'

export type TraineeLevel = 'beginner' | 'intermediate' | 'advanced'

export type SplitId =
  | 'ppl'
  | 'upper_lower'
  | 'full_body'
  | 'bro'
  | 'calisthenics'
  | 'hybrid'

export interface EquipmentOption {
  id: EquipmentId
  label: string
  description: string
  icon: string
}

export interface ProgressionStep {
  id: string
  name: string
  difficulty: number
  equipment: EquipmentId[]
  formCues: string[]
  tips: string[]
}

export interface Exercise {
  id: string
  name: string
  category: 'push' | 'pull' | 'legs' | 'core' | 'full'
  muscles: string[]
  description: string
  progressions: ProgressionStep[]
  /** Index highlighted as "current standard" in demos */
  anchorIndex: number
  equipmentTags: EquipmentId[]
}

export interface TrainingSplit {
  id: SplitId
  name: string
  tagline: string
  frequency: string
  recovery: 'low' | 'moderate' | 'high'
  pros: string[]
  cons: string[]
  bestFor: string[]
  suitability: Record<TraineeLevel, string>
}

export interface Testimonial {
  id: string
  name: string
  role: string
  quote: string
  metric: string
}

export interface RoadmapPhase {
  id: string
  title: string
  weeks: string
  focus: string
  milestones: string[]
}
