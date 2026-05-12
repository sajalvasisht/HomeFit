import type { TrainingSplit } from '../types/fitness'

export const TRAINING_SPLITS: TrainingSplit[] = [
  {
    id: 'ppl',
    name: 'Push / Pull / Legs',
    tagline: 'Classic hypertrophy rhythm with clear pattern separation.',
    frequency: '3–6× / week',
    recovery: 'moderate',
    pros: [
      'High weekly volume per pattern without daily overlap',
      'Easy to swap exercises within the same family',
      'Scales from 3 to 6 days with micro-adjustments',
    ],
    cons: [
      'Less frequency per lift if running 3-day version',
      'Leg days can feel heavy if conditioning is high',
    ],
    bestFor: ['Hypertrophy focus', 'Intermediate volume tolerance', 'Home + minimal gear'],
    suitability: {
      beginner: 'Start 3×/week full rotations; add days as recovery allows.',
      intermediate: '4–5×/week is the sweet spot for most home trainees.',
      advanced: '6×/week with autoregulation — deload every 4–6 weeks.',
    },
  },
  {
    id: 'upper_lower',
    name: 'Upper / Lower',
    tagline: 'Balanced frequency for strength and skill without living in the gym.',
    frequency: '2–5× / week',
    recovery: 'moderate',
    pros: [
      'Each pattern hits twice per week on a 4-day setup',
      'Great for skill practice on calisthenics transitions',
      'Flexible for busy schedules',
    ],
    cons: [
      'Upper days can run long if you stack too many patterns',
      'Needs intelligent exercise pairing to avoid fatigue stacking',
    ],
    bestFor: ['Strength + skill', 'Hybrid athletes', 'Time-boxed sessions'],
    suitability: {
      beginner: '2–3×/week builds habit density without burnout.',
      intermediate: '4×/week upper/lower is a proven default.',
      advanced: '5×/week with heavy/light variants or split volume waves.',
    },
  },
  {
    id: 'full_body',
    name: 'Full Body',
    tagline: 'Maximum frequency, minimum complexity — the home trainee classic.',
    frequency: '2–4× / week',
    recovery: 'low',
    pros: [
      'Each pattern trained multiple times per week',
      'Ideal for beginners learning movement quality',
      'Easy to auto-regulate session intensity',
    ],
    cons: [
      'Session length grows if you chase high volume',
      'Harder to specialize a weak link without add-ons',
    ],
    bestFor: ['Beginners', 'Fat loss + NEAT friendly schedules', 'Minimal equipment'],
    suitability: {
      beginner: '3×/week is the gold standard entry point.',
      intermediate: '3–4×/week with undulating rep schemes.',
      advanced: '4×/week with daily minis or skill blocks layered in.',
    },
  },
  {
    id: 'bro',
    name: 'Bro Split',
    tagline: 'One muscle group per day — old school, still viable with intent.',
    frequency: '4–6× / week',
    recovery: 'high',
    pros: [
      'Session focus is psychologically simple',
      'High local volume per muscle in a single day',
      'Works if you love the ritual of specialization days',
    ],
    cons: [
      'Lower frequency per muscle per week on 4-day versions',
      'Not ideal if you miss a day — whole week skews',
    ],
    bestFor: ['Hypertrophy veterans', 'Trainees who recover aggressively', 'Aesthetic emphasis'],
    suitability: {
      beginner: 'Not ideal — frequency is too low unless modified.',
      intermediate: '5×/week chest/back/legs/arms split can work.',
      advanced: '6×/week with intelligent overlap and joint care.',
    },
  },
  {
    id: 'calisthenics',
    name: 'Calisthenics Split',
    tagline: 'Straight-arm / bent-arm / legs / skills — built for gravity athletes.',
    frequency: '4–5× / week',
    recovery: 'high',
    pros: [
      'Separates tendon-heavy straight-arm work',
      'Makes skill sessions feel purposeful, not rushed',
      'Pairs well with rings and bar setups',
    ],
    cons: [
      'Requires understanding of tendon tolerance windows',
      'Easy to under-recover if skill volume creeps up',
    ],
    bestFor: ['Calisthenics skill goals', 'Ring/bar owners', 'Intermediate+ control'],
    suitability: {
      beginner: 'Use a simplified 3-day variant with fewer skills.',
      intermediate: '4×/week with dedicated straight-arm days.',
      advanced: '5×/week with periodized planche/front lever blocks.',
    },
  },
  {
    id: 'hybrid',
    name: 'Hybrid Strength Split',
    tagline: 'Heavy basics + calisthenics volume — best of both worlds.',
    frequency: '4× / week',
    recovery: 'high',
    pros: [
      'Builds raw strength and relative strength concurrently',
      'Great if you own dumbbells + a bar',
      'Keeps joints happy with varied loading vectors',
    ],
    cons: [
      'Session density requires good warm-ups and sleep',
      'Programming literacy helps avoid interference',
    ],
    bestFor: ['Hybrid goals', 'Dumbbell + bar trainees', 'Athletic performance'],
    suitability: {
      beginner: 'Start 3×/week hybrid-lite before adding density.',
      intermediate: '4×/week A/B rotation is the flagship setup.',
      advanced: 'Wave loading + autoregulated RPE on heavy tiers.',
    },
  },
]
