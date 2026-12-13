/**
 * SYNAPSE — Psychology & How We Think Baseline Star Chart Calibration
 * 6 diagnostic questions across Worlds 1–4 so learners begin right at their curiosity edge.
 */

export const PSYCHOLOGY_BASELINE = [
  {
    id: 'psy-b1',
    world: 1,
    levelId: 1,
    minGrade: 'explorer',
    topic: 'Perception & Optical Illusions',
    q: 'Why can two lines of the exact same physical length look noticeably different in the Müller-Lyer arrow illusion?',
    opts: [
      'Your brain actively interprets the angled fins as 3D depth clues and adjusts perceived size',
      'Your eyes physically shrink one line when you blink',
      'Black lines always look longer than white lines'
    ],
    ans: 0,
    tip: 'Perception blends raw light signals with top-down depth expectations — illusions reveal those fast brain shortcuts!'
  },
  {
    id: 'psy-b2',
    world: 1,
    levelId: 2,
    minGrade: 'voyager',
    topic: 'Selective Attention & Task Switching',
    q: 'What actually happens when you try to "multitask" between reading a chapter and answering live chat messages?',
    opts: [
      'Your brain splits into two full-power thinking channels with zero slowdown',
      'Your brain rapidly toggles back and forth, paying a hidden switch cost in extra time and missed details',
      'Your working memory automatically doubles its number of slots'
    ],
    ans: 1,
    tip: 'Attention is a single spotlight — jumping back and forth adds switch-cost friction every time!'
  },
  {
    id: 'psy-b3',
    world: 2,
    levelId: 3,
    minGrade: 'voyager',
    topic: 'Working Memory & Chunking',
    q: 'Why is a 10-digit phone number (555-867-5309) vastly easier to hold in mind than 10 ungrouped random digits?',
    opts: [
      'Grouping digits into 3 meaningful chunks fits neatly inside working memory’s ~4 active slots',
      'Hyphens make the digits glow brighter on the retina',
      'Long-term memory cannot store numbers without dashes'
    ],
    ans: 0,
    tip: 'Chunking packs small pieces into meaningful bundles so your ~4 working-memory slots carry far more!'
  },
  {
    id: 'psy-b4',
    world: 2,
    levelId: 4,
    minGrade: 'navigator',
    topic: 'Spaced Retrieval & Forgetting Curve',
    q: 'Why do four 15-minute self-quiz sessions spread across a week beat one 60-minute re-reading marathon?',
    opts: [
      'Re-reading erases short-term memory after 30 minutes',
      'Spaced active retrieval pulls slightly faded memories back up, flattening the forgetting curve and strengthening neural traces',
      'Brains can only learn new facts on Tuesdays and Thursdays'
    ],
    ans: 1,
    tip: 'Spacing out active recall gives your brain repeated "keep this!" signals that lock knowledge in long-term!'
  },
  {
    id: 'psy-b5',
    world: 3,
    levelId: 6,
    minGrade: 'navigator',
    topic: 'Confirmation Bias & Scientist Mode',
    q: 'You have a hunch about why your favorite plant keeps wilting. What is the smartest way to avoid confirmation bias?',
    opts: [
      'Search only for articles that agree with your first guess',
      'Actively test what evidence could prove your hunch WRONG and check alternative causes too',
      'Stop observing the plant altogether'
    ],
    ans: 1,
    tip: 'Testing disconfirming clues — asking "what could prove me wrong?" — is the superpower of Scientist Mode!'
  },
  {
    id: 'psy-b6',
    world: 4,
    levelId: 8,
    minGrade: 'scholar',
    topic: 'Stress Arousal & Social Perspective',
    q: 'According to the Yerkes-Dodson inverted-U curve, how does stress arousal affect complex problem-solving performance?',
    opts: [
      'Performance is highest at zero arousal when you feel completely sleepy',
      'Moderate energizing arousal supports peak focus, whereas extreme panic overloads prefrontal working memory',
      'More panic always produces sharper logical reasoning'
    ],
    ans: 1,
    tip: 'Finding the moderate flow sweet spot — and using slow exhales or reframing when pressure spikes — keeps your thinking brain sharp!'
  }
];
