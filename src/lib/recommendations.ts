import type { EquipmentId, Goal, SplitId, TraineeLevel } from '../types/fitness'

export interface RecommendationInput {
  level: TraineeLevel
  goal: Goal
  daysPerWeek: number
  equipment: Set<EquipmentId>
}

export interface RecommendationResult {
  splitId: SplitId
  title: string
  rationale: string[]
  sessionBlueprint: string[]
}

function hasBar(eq: Set<EquipmentId>) {
  return eq.has('pullup') || eq.has('rings')
}

function hasDip(eq: Set<EquipmentId>) {
  return eq.has('dips') || eq.has('rings')
}

export function generateRecommendation(input: RecommendationInput): RecommendationResult {
  const { level, goal, daysPerWeek, equipment } = input
  const bar = hasBar(equipment)
  const dip = hasDip(equipment)
  const db = equipment.has('dumbbells')
  const bands = equipment.has('bands')

  let splitId: SplitId = 'full_body'
  const rationale: string[] = []
  const sessionBlueprint: string[] = []

  if (goal === 'calisthenics' && bar && level !== 'beginner') {
    splitId = daysPerWeek >= 4 ? 'calisthenics' : 'upper_lower'
    rationale.push('Calisthenics emphasis pairs best with straight-arm / bent-arm separation at 4+ days.')
    rationale.push(bar ? 'Your setup supports vertical pulling and skill layering.' : '')
  } else if (goal === 'strength' && (db || bar) && daysPerWeek <= 4) {
    splitId = 'upper_lower'
    rationale.push('Upper/lower keeps frequency high enough for strength without daily fatigue stacking.')
  } else if (goal === 'muscle' && daysPerWeek >= 5 && level === 'advanced') {
    splitId = 'ppl'
    rationale.push('PPL at 5–6 days maximizes pattern volume for hypertrophy if recovery is on point.')
  } else if (goal === 'fat_loss') {
    splitId = daysPerWeek <= 3 ? 'full_body' : 'upper_lower'
    rationale.push('Higher session frequency improves NEAT-adjacent consistency for fat loss phases.')
  } else if (db && bar && dip && goal === 'strength') {
    splitId = 'hybrid'
    rationale.push('Hybrid leverages your dumbbells + bar + dip setup for concurrent strength development.')
  } else if (daysPerWeek >= 5 && level === 'intermediate') {
    splitId = 'ppl'
    rationale.push('PPL gives clean pattern splits when you can commit to most weekdays.')
  } else if (level === 'beginner') {
    splitId = 'full_body'
    rationale.push('Full body maximizes learning reps per pattern — ideal for early motor maps.')
  } else {
    splitId = 'upper_lower'
    rationale.push('Upper/lower is the most forgiving 4-day default for hybrid home goals.')
  }

  if (bands) {
    rationale.push('Bands unlock assisted regressions — keep them in warm-ups and pull/dip tiers.')
  }
  if (!bar) {
    rationale.push('Without a fixed bar, bias rows with rings, bands, or dumbbells to balance pushing.')
    sessionBlueprint.push('Horizontal row priority (rings/bands/DB) each upper day')
  }
  if (!dip) {
    sessionBlueprint.push('Vertical push: pike push-up progressions + tempo push-ups')
  } else {
    sessionBlueprint.push('Dip tier: progression match + shoulder prep (YTWL or band pull-apart)')
  }

  if (splitId === 'full_body') {
    sessionBlueprint.push('A: squat pattern + push + pull + core anti-extension')
    sessionBlueprint.push('B: hinge + alternate push angle + row + carry (if DB)')
  } else if (splitId === 'upper_lower') {
    sessionBlueprint.push('Upper A: horizontal push + vertical pull + accessories')
    sessionBlueprint.push('Upper B: vertical push + horizontal pull + arms (optional)')
    sessionBlueprint.push('Lower: knee dominant + hinge + calves/single-leg finisher')
  } else if (splitId === 'ppl') {
    sessionBlueprint.push('Push: incline → flat → triceps + delts')
    sessionBlueprint.push('Pull: vertical → horizontal + biceps + rear delt')
    sessionBlueprint.push('Legs: squat + hinge + single-leg + core')
  } else if (splitId === 'calisthenics') {
    sessionBlueprint.push('Straight-arm skill + scap work + prehab')
    sessionBlueprint.push('Bent-arm strength + pulling volume')
    sessionBlueprint.push('Legs + athletic core + locomotion finisher')
  } else if (splitId === 'hybrid') {
    sessionBlueprint.push('Heavy hinge or squat + accessory calisthenics supersets')
    sessionBlueprint.push('Pressing density + controlled skill finishers')
  } else {
    sessionBlueprint.push('Bro-style days if you run this split — watch weekly frequency per muscle.')
  }

  const titles: Record<SplitId, string> = {
    ppl: 'Push / Pull / Legs — density mode',
    upper_lower: 'Upper / Lower — frequency mode',
    full_body: 'Full Body — consistency mode',
    bro: 'Bro Split — specialization mode',
    calisthenics: 'Calisthenics Split — skill mode',
    hybrid: 'Hybrid Strength — concurrent mode',
  }

  return {
    splitId,
    title: titles[splitId],
    rationale: rationale.filter(Boolean),
    sessionBlueprint,
  }
}
