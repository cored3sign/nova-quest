/**
 * SYNAPSE — Psychology & How We Think Grade-Band Curriculum Extensions
 * - PSYCHOLOGY_SCHOLAR_EXTENSIONS: Optional 5th analytical synthesis question per Lab (1..10)
 *   for Scholar (Grades 11–12) learners.
 * - PSYCHOLOGY_EXPLORER_TIPS: Warm, story-first framing tips for Explorer (Grades 5–6) learners.
 */

export const PSYCHOLOGY_SCHOLAR_EXTENSIONS = {
  1: {
    id: 'psy-s1',
    q: 'SCHOLAR SYNTHESIS: Cross-cultural perception studies found that people raised in "carpentered" urban rooms full of 90-degree corners experience a stronger Müller-Lyer illusion than people raised in circular dwellings with few right angles. What does this reveal about visual perception?',
    opts: [
      'Perceptual illusions are shaped in part by experience-calibrated top-down priors built from one’s surrounding environment',
      'Retinal photoreceptor cells differ fundamentally in their physics across cultures',
      'Visual depth shortcuts are 100% genetically fixed with zero environmental tuning'
    ],
    ans: 0,
    hint: 'Connect top-down priors (lived experience with room corners) to how strongly the brain interprets angled fins as 3D depth!',
    exp: 'Predictive-processing insight! Your visual system continuously calibrates its depth priors to the geometry of the world you grow up navigating.',
    scholar: true
  },
  2: {
    id: 'psy-s2',
    q: 'SCHOLAR SYNTHESIS: Drivers talking on a hands-free phone show nearly the same spike in missed road hazards as drivers holding a handheld phone, even when their eyes stay on the road. Which attentional mechanism explains why hands-free calls still impair driving?',
    opts: [
      'Central executive attention is a shared cognitive bottleneck — conversing competes for the same mental spotlight needed to notice unexpected visual hazards',
      'Hands-free speakers emit sound waves that blur the windshield',
      'Inattentional blindness only happens when both hands leave the steering wheel'
    ],
    ans: 0,
    hint: 'Separate physical hand-use from cognitive attention bandwidth — where does the real bottleneck live?',
    exp: 'Crucial real-world cognitive science! "Looking" with your eyes is not enough when central attention is absorbed by an active conversation.',
    scholar: true
  },
  3: {
    id: 'psy-s3',
    q: 'SCHOLAR SYNTHESIS: According to Cognitive Load Theory, a complex science diagram with cluttered decorative animations and split-apart legends often slows novice learning even when the core content is identical. Why?',
    opts: [
      'Extraneous visual clutter consumes scarce working-memory slots, leaving too little capacity for germane schema construction',
      'Novices have zero long-term memory until adulthood',
      'Clean diagrams reduce the need for attention altogether'
    ],
    ans: 0,
    hint: 'Remember the ~4-slot workbench: if 2 slots are wasted hunting for a distant legend, how many slots remain to understand the concept?',
    exp: 'Design meets neuroscience! Minimizing extraneous load frees limited working memory so learners can build durable long-term schemas.',
    scholar: true
  },
  4: {
    id: 'psy-s4',
    q: 'SCHOLAR SYNTHESIS: Interleaving (mixing three related problem types in one practice session) feels harder and yields lower immediate scores than blocking (repeating one type 20 times in a row), yet interleaving wins decisively on delayed transfer tests a week later. Why?',
    opts: [
      'Interleaving forces learners to practice DISCRIMINATING which strategy fits each problem AND repeatedly reload concepts from long-term memory',
      'Blocking erases synaptic connections during sleep',
      'Interleaving eliminates the forgetting curve completely after one try'
    ],
    ans: 0,
    hint: 'When every problem uses the exact same template, do you ever practice spotting WHICH tool to choose?',
    exp: 'Powerful learning science! Blocked practice inflates short-term fluency, whereas interleaved retrieval builds flexible, lasting mastery.',
    scholar: true
  },
  5: {
    id: 'psy-s5',
    q: 'SCHOLAR SYNTHESIS: Why can a veteran emergency-room nurse sometimes sense a patient is deteriorating seconds before lab numbers confirm it, even though fast System 1 intuition fails badly on unfamiliar statistical riddles?',
    opts: [
      'High-validity environments with rapid, consistent feedback train accurate System 1 pattern recognition, whereas low-feedback or novel statistical traps require System 2 override',
      'Medical professionals do not possess System 2 circuits',
      'System 1 intuition is always accurate in every domain'
    ],
    ans: 0,
    hint: 'Compare thousands of hours of immediate, reliable pattern feedback against a trick riddle you have never seen before!',
    exp: 'Nuanced dual-process mastery! Expert intuition is recognition built from rich feedback — knowing which environment you are in tells you when to trust it vs. verify.',
    scholar: true
  },
  6: {
    id: 'psy-s6',
    q: 'SCHOLAR SYNTHESIS: In Bayesian reasoning, updating a belief accurately requires comparing how likely the observed evidence is under Hypothesis A versus under competing Hypothesis B. How does confirmation bias break this comparison?',
    opts: [
      'It checks only whether evidence seems consistent with Hypothesis A while ignoring diagnosticity — how likely that exact same evidence would be if Hypothesis B were true',
      'It forces people to abandon every belief whenever a single tiny anomaly appears',
      'It prevents people from remembering Hypothesis A'
    ],
    ans: 0,
    hint: 'If a clue fits BOTH your guess and the rival guess equally well, does it actually prove your guess right?',
    exp: 'Sharp epistemic thinking! True evidence discriminates between rival explanations — asking "would I see this same clue if I were wrong?" breaks the confirmation trap.',
    scholar: true
  },
  7: {
    id: 'psy-s7',
    q: 'SCHOLAR SYNTHESIS: Behavioral researchers distinguish between "goal-directed" actions (sensitive to whether the outcome is still valuable) and entrenched "stimulus-response habits" (triggered automatically by a cue even when the reward loses appeal). What happens when you walk into a dark room during a power outage and STILL flip the light switch?',
    opts: [
      'An automated cue-routine habit loop fired via basal ganglia circuits before goal-directed prefrontal planning overrode it',
      'Your long-term memory forgot that the power was out',
      'Your brain wanted the room to stay dark'
    ],
    ans: 0,
    hint: 'Notice how the doorway cue launched the finger-flip routine automatically even though you consciously knew the power was off!',
    exp: 'Classic habit-loop evidence! Automatic stimulus-response loops run fast and cheap — which is why altering physical cues is the cleanest lever for behavior change.',
    scholar: true
  },
  8: {
    id: 'psy-s8',
    q: 'SCHOLAR SYNTHESIS: Two speakers have the exact same elevated heart rate before going onstage. Speaker A interprets it as "threat" (stress-is-debilitating); Speaker B interprets it as "challenge" (stress-is-enhancing). Cardiovascular studies show Speaker B’s blood vessels stay more relaxed and oxygen delivery rises. What does this demonstrate?',
    opts: [
      'Cognitive appraisal actively shapes downstream physiological stress responses, shifting the body from defensive constriction to energized performance',
      'Heart rate has zero connection to thoughts or emotions',
      'Physical arousal always impairs verbal fluency regardless of mindset'
    ],
    ans: 0,
    hint: 'Think of how the brain’s interpretation of body signals ("threat" vs. "fuel") feeds back into the autonomic nervous system!',
    exp: 'Mind-body unity! Reappraising arousal as helpful readiness changes both subjective calm and measurable cardiovascular efficiency.',
    scholar: true
  },
  9: {
    id: 'psy-s9',
    q: 'SCHOLAR SYNTHESIS: During adolescence and skill acquisition, the brain actually PRUNES away rarely used synapses while insulating frequently co-active pathways with myelin. Why does synaptic pruning make a brain MORE capable rather than weaker?',
    opts: [
      'Eliminating noisy unused connections while myelinating practiced circuits boosts signal-to-noise ratio, speed, and specialized efficiency',
      'Pruning removes all long-term memories to create empty storage',
      'Myelin slows neural firing down so thoughts feel calmer'
    ],
    ans: 0,
    hint: 'Compare an overgrown tangle of muddy footpaths with a crisp, paved network of well-marked express trails!',
    exp: 'Neuroscience elegance! Plasticity isn’t just adding wires — it is sculpting and insulating the pathways you actively use.',
    scholar: true
  },
  10: {
    id: 'psy-s10',
    q: 'SCHOLAR SYNTHESIS: Psychologist Paul Bloom and empathy researchers distinguish "affective empathy" (absorbing another person’s distress until you feel overwhelmed) from "cognitive empathy + compassion" (understanding their perspective and feeling motivated to help). Why is that distinction vital for healthy teamwork and resilience?',
    opts: [
      'Pairing accurate perspective-taking with calm compassion lets you support others sustainably without burning out from emotional overload',
      'Understanding someone’s viewpoint prevents you from caring about them',
      'Compassion requires ignoring the other person’s context completely'
    ],
    ans: 0,
    hint: 'Think of a calm lifeguard: do they help better by panicking alongside the swimmer, or by understanding the danger clearly and acting with steady care?',
    exp: 'Capstone social-mind insight! Clear perspective-taking paired with grounded compassion sustains both sharp judgment and genuine kindness.',
    scholar: true
  }
};

export const PSYCHOLOGY_EXPLORER_TIPS = {
  1: 'Put on your brain-detective glasses — your eyes grab the light, and your brain plays a super-fast guessing game to build the 3D picture!',
  2: 'Picture your attention like a cozy flashlight beam in a dark room: whatever you shine it on glows bright, while surprises outside the beam can sneak right past!',
  3: 'Imagine your working memory is a tiny desk with 4 boxes — bundle loose pieces into friendly groups ("chunks") and watch how much more fits!',
  4: 'Think of a new memory like a freshly planted sprout: watering it a little bit every few days makes it way stronger than dumping a giant bucket all at once!',
  5: 'Your brain has two awesome gears — speedy Autopilot for quick stuff like 2 + 2, and careful Detective Mode for tricky riddles!',
  6: 'Being a Mind Scientist is way more fun than always being right — try testing clues that could surprise your first guess!',
  7: 'Every habit is a 3-step loop (Cue → Routine → Reward) — put helpful reminders in plain sight and let your loop work FOR you!',
  8: 'A tiny bit of excited butterflies is actually your body giving you focus fuel — and one slow, long exhale steers big stress right back to calm!',
  9: 'Every time you practice a tricky skill and learn from a stumble, your brain literally builds a wider, faster glowing trail — "not YET" is a superpower!',
  10: 'Imagine swapping glasses with a friend to see what invisible worries or surprises they might be carrying — curious questions build the strongest teams!'
};
