import { TRAINING_SPLITS } from '../data/splits'
import type { EquipmentId } from '../types/fitness'
import type { PlanProfileSnapshot, PullupSelf, PushupSelf } from '../types/planProfile'
import { generateRecommendation } from './recommendations'

export interface PersonalizedOutput {
  splitName: string
  splitTagline: string
  splitFrequency: string
  recTitle: string
  rationale: string[]
  blueprint: string[]
  roadmap: { label: string; detail: string; done: boolean }[]
  gearTips: string[]
  planHeadline: string
}

function pushCopy(push: PushupSelf) {
  switch (push) {
    case 'cannot':
      return 'Wall & incline ladder — own ROM before the floor.'
    case 'knee':
      return 'Shorten lever: incline → knee → standard with pauses.'
    case 'few':
      return 'Standard volume block — add sets, then tempo, then variations.'
    case 'diamond':
      return 'Triceps bias + narrow bases — prep for archer & lean.'
    case 'hard':
      return 'Archer / pseudo planche blocks — low reps, crisp intent.'
    default:
      return ''
  }
}

function pullCopy(pull: PullupSelf) {
  switch (pull) {
    case 'none':
      return 'Scap pulls → eccentrics → band assist until first rep.'
    case 'assisted':
      return 'Thinner bands / fewer fingers assisting each week.'
    case 'one_three':
      return 'Submax sets often — chase 5 clean reps before density.'
    case 'ten_plus':
      return 'Weighted, chest-to-bar, or ring strict — pick one block.'
    default:
      return ''
  }
}

function roadmapRows(profile: PlanProfileSnapshot): PersonalizedOutput['roadmap'] {
  return [
    {
      label: 'Push pathway',
      detail: pushCopy(profile.pushup),
      done: profile.pushup !== 'cannot',
    },
    {
      label: 'Pull pathway',
      detail: pullCopy(profile.pullup),
      done: profile.pullup !== 'none',
    },
    {
      label: 'Mesocycle rhythm',
      detail: `${profile.daysPerWeek} sessions / week — hard / medium / easy undulation baked into your split.`,
      done: true,
    },
    {
      label: 'Unlock next',
      detail:
        profile.pushup === 'hard' && profile.pullup === 'ten_plus'
          ? 'Skill specialization: pick planche OR front lever for 6-week bias.'
          : 'Master the current step with 2 RIR before advancing the graph.',
      done: false,
    },
  ]
}

export function buildPersonalizedOutput(
  profile: PlanProfileSnapshot,
  equipment: Set<EquipmentId>,
): PersonalizedOutput {
  const rec = generateRecommendation({
    level: profile.level,
    goal: profile.goal,
    daysPerWeek: profile.daysPerWeek,
    equipment,
  })
  const split = TRAINING_SPLITS.find((s) => s.id === rec.splitId)

  const gearTips: string[] = []
  if (equipment.has('bands')) gearTips.push('Bands: pull-up/dip assist + warm-up shoulder care.')
  if (equipment.has('vest')) gearTips.push('Vest: micro-load push-ups & squats once reps are identical.')
  if (equipment.has('rings')) gearTips.push('Rings: add one stability session weekly — not every push day.')
  if (equipment.has('dumbbells')) gearTips.push('Dumbbells: rows & hinges balance pressing volume.')
  if (!equipment.has('pullup') && !equipment.has('rings'))
    gearTips.push('No bar yet: row-first programming + pike pressing for vertical push.')

  const planHeadline =
    profile.level === 'beginner'
      ? 'Consistency beats intensity — we start where you actually are.'
      : profile.level === 'intermediate'
        ? 'Progressions + frequency — the sweet spot for home PRs.'
        : 'Precision loading and deload rhythm — train like you mean it.'

  return {
    splitName: split?.name ?? rec.title,
    splitTagline: split?.tagline ?? '',
    splitFrequency: split?.frequency ?? '',
    recTitle: rec.title,
    rationale: rec.rationale,
    blueprint: rec.sessionBlueprint,
    roadmap: roadmapRows(profile),
    gearTips: gearTips.length ? gearTips : ['Tell us what you buy next — recommendations reshuffle instantly.'],
    planHeadline,
  }
}
