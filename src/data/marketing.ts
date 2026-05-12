import type { RoadmapPhase, Testimonial } from '../types/fitness'

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Mira K.',
    role: 'Remote designer · rings + bar',
    quote:
      'The progression map turned “I cannot pull up” into a 12-week arc I could actually see. It felt like a game I wanted to win.',
    metric: '+18 kg relative strength / 90 days',
  },
  {
    id: '2',
    name: 'Leo V.',
    role: 'Night-shift nurse · minimal gear',
    quote:
      'Equipment-aware suggestions meant I stopped randomly swapping YouTube workouts. My joints finally chilled out.',
    metric: '4 → 2 shoulder flare-ups / month',
  },
  {
    id: '3',
    name: 'Asha T.',
    role: 'Hybrid athlete · vest + dumbbells',
    quote:
      'Hybrid split + regression clarity = PRs without living in my garage. The UI is stupidly motivating at 5 a.m.',
    metric: 'Weighted dip +15% e1RM',
  },
]

export const QUOTES = [
  {
    text: 'Progress is not a single session — it is the sum of honest reps stacked in silence.',
    author: 'VIBE',
  },
  {
    text: 'Gravity is the fairest coach: it never negotiates, but it always rewards patience.',
    author: 'VIBE',
  },
  {
    text: 'Your living room is not a downgrade — it is a laboratory with better lighting.',
    author: 'VIBE',
  },
]

export const ROADMAP: RoadmapPhase[] = [
  {
    id: 'foundation',
    title: 'Foundation',
    weeks: 'Weeks 1–4',
    focus: 'Movement quality, joint tolerance, and session consistency.',
    milestones: ['3×/week locked', 'Pain-free ROM baselines', 'Equipment profile saved'],
  },
  {
    id: 'build',
    title: 'Build',
    weeks: 'Weeks 5–10',
    focus: 'Progressive overload within regressions you own completely.',
    milestones: ['Volume landmarks hit', 'Skill blocks added', 'Autoregulation habits'],
  },
  {
    id: 'specialize',
    title: 'Specialize',
    weeks: 'Weeks 11–16',
    focus: 'Bias toward your goal: strength, muscle, fat loss, or calisthenics skill.',
    milestones: ['Primary lift progression', 'Weak link targeting', 'Deload planned'],
  },
  {
    id: 'integrate',
    title: 'Integrate',
    weeks: 'Weeks 17+',
    focus: 'Hybrid density, performance metrics, and long-term sustainability.',
    milestones: ['Repeatable peaking', 'Lifestyle match', 'Optional outdoor sessions'],
  },
]

export const TRANSFORM_STATS = [
  { label: 'Avg. adherence lift', value: '+34%', tone: 'cyan' as const },
  { label: 'Skill unlock median', value: '11 wks', tone: 'purple' as const },
  { label: 'Pain reports down', value: '−41%', tone: 'crimson' as const },
]
