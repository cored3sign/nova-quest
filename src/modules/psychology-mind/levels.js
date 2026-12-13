/**
 * SYNAPSE — Psychology & How We Think Curriculum (4 Worlds · 10 Labs · 40 Check-In Questions)
 * Grade-band adaptive (Explorer Gr 5-6 -> Scholar Gr 11-12) with Classic Discovery Flashbacks.
 */
import { PSYCHOLOGY_COMICS } from './comics.js';

export const PSYCHOLOGY_WORLDS = [
  {
    id: 1,
    name: 'World 1 · Perception & Attention',
    sub: 'Illusions, Selective Focus & How the Brain Builds Reality',
    accent: '#A78BFA',
    badge: 'PERCEPTION'
  },
  {
    id: 2,
    name: 'World 2 · Memory & Learning',
    sub: 'Working Memory, Chunking & Spacing Out Practice',
    accent: '#38BDF8',
    badge: 'MEMORY'
  },
  {
    id: 3,
    name: 'World 3 · Thinking, Bias & Habits',
    sub: 'Mental Shortcuts, Blind Spots & Automatic Loops',
    accent: '#F59E0B',
    badge: 'COGNITION'
  },
  {
    id: 4,
    name: 'World 4 · Emotion, Stress & Social Mind',
    sub: 'Arousal Sweet Spots, Rewiring & Perspective-Taking',
    accent: '#34D399',
    badge: 'SOCIAL'
  }
];

export const PSYCHOLOGY_LEVELS = [
  {
    id: 1,
    world: 1,
    worldName: 'World 1 · Perception & Attention',
    worldSub: 'Illusions, Selective Focus & How the Brain Builds Reality',
    accent: '#A78BFA',
    icon: 'eye',
    title: 'The Optical Illusion Lab',
    subtitle: 'Discover how your brain actively constructs 3D reality from flat light patterns — and why clever visual tricks fool everyone!',
    unlockReward: {
      key: 'nova',
      icon: 'sparkles',
      title: 'Coach Nova Unlocked!',
      desc: 'Meet your curiosity-first mind guide! Ask Coach Nova anytime for vivid analogies, psychology breakdowns, or spoiler-free hints.'
    },
    comic: PSYCHOLOGY_COMICS[1],
    gradeBriefs: {
      explorer: 'Explore why two lines of the exact same length can look totally different — and see how your brain acts like a super-fast detective guessing what is in front of you!',
      voyager: 'Compare raw sensory input (bottom-up) with prior expectations (top-down) to see how depth cues and shadows bend visual perception.',
      navigator: 'Analyze how perceptual constancy and depth heuristics (like the Müller-Lyer arrow-fin cue) turn ambiguous 2D retinal signals into stable 3D interpretations.',
      scholar: 'Evaluate predictive processing in vision: how Bayesian-style priors and contextual depth assumptions optimize everyday perception while generating systematic geometric illusions.'
    },
    realWorld: 'Movie set designers, 3D video game artists, and architects use forced perspective and shadow illusions every day to make tiny props look huge or flat screens feel deep!',
    commonTrap: {
      myth: 'Your eyes record the world exactly like a camera, so optical illusions mean your eyes are broken.',
      truth: 'Eyes only capture raw light; your brain actively interprets depth and size using past experience — illusions reveal those brilliant mental shortcuts in action!'
    },
    missionText: 'Adjust the illusion context cues and match the two bars to equal physical length using the measurement ruler!',
    formula: {
      eq: 'Sensory Input + Context Expectations → Perceived Reality',
      plain: 'What you see is never raw camera footage. Your brain blends bottom-up light signals with top-down expectations about depth, lighting, and rooms to make its fastest best guess!',
      units: [
        { sym: 'Input', name: 'Bottom-Up Signal', desc: 'Raw light, edges, and color patterns striking your retina from the outside world' },
        { sym: 'Context', name: 'Top-Down Prior', desc: 'Past memories and depth clues your brain uses to interpret ambiguous scenes' },
        { sym: 'Illusion', name: 'Shortcut Mismatch', desc: 'A revealing moment where a usually helpful brain shortcut disagrees with a physical ruler' }
      ],
      whatIf: 'What if your brain never used top-down shortcuts? You would struggle to recognize a friend turning sideways or judge whether a car is close or far — perception would slow to a crawl!'
    },
    history: {
      era: '1889',
      who: 'Franz Carl Müller-Lyer',
      story: 'German sociologist Franz Müller-Lyer sketched two identical lines capped with inward and outward arrowheads. Even after measuring them with a ruler, viewers STILL saw one as longer — proving perception runs deeper than conscious knowledge!'
    },
    quiz: [
      {
        id: 'p1q1',
        q: 'Why does the Müller-Lyer illusion make two identical lines look noticeably different in length?',
        opts: [
          'The eyeballs physically stretch when looking at arrows',
          'The brain interprets the angled fins as 3D depth cues and adjusts perceived size',
          'Outward fins reflect brighter light than inward fins'
        ],
        ans: 1,
        hint: 'Think about how room corners look near or far — what is the brain guessing from those angled fins?',
        exp: 'Spot on! Your visual system treats the fins like 3D depth cues, automatically scaling how long each line appears.',
        boss: false
      },
      {
        id: 'p1q2',
        q: 'What is the difference between bottom-up processing and top-down processing in perception?',
        opts: [
          'Bottom-up starts from raw sensory signals; top-down uses prior knowledge and context to interpret them',
          'Bottom-up only happens while sleeping; top-down only happens while reading',
          'They are two words for the exact same reflex in the knee'
        ],
        ans: 0,
        hint: 'Picture data rising UP from your eyes while expectations flow DOWN from your brain’s experience!',
        exp: 'Exactly right! Real perception is a continuous handshake between bottom-up light signals and top-down expectations.',
        boss: false
      },
      {
        id: 'p1q3',
        q: 'Even after you measure an optical illusion with a ruler and KNOW the two bars are equal, why does the illusion usually still look unequal?',
        opts: [
          'Because the ruler is secretly bending',
          'Because fast visual perception circuits run automatically outside conscious belief',
          'Because memory erases the measurement within one second'
        ],
        ans: 1,
        hint: 'Can conscious willpower simply switch off your visual cortex’s built-in depth shortcuts?',
        exp: 'Great insight! Early visual perception operates automatically — knowing the trick lets you measure wisely, even while the shortcut keeps firing.',
        boss: false
      },
      {
        id: 'p1q4',
        q: 'SYNTHESIS BOSS: A shadow falls across a checkerboard so a white square in shade reflects the EXACT same brightness as a dark square in bright light — yet the shaded square still looks white. What brain superpower explains this?',
        opts: [
          'Perceptual constancy: the brain accounts for the shadow context to estimate the square’s true surface color',
          'Eye fatigue turning dark paint into white paint',
          'Random guessing with zero attention to surrounding lighting'
        ],
        ans: 0,
        hint: 'Remember Adelson’s famous shadow illusion — your brain automatically compensates for lighting context!',
        exp: 'Mind unlocked! By factoring in lighting and shadows (top-down context), your brain keeps objects looking consistent across sunny and shady spaces.',
        boss: true
      }
    ]
  },

  {
    id: 2,
    world: 1,
    worldName: 'World 1 · Perception & Attention',
    worldSub: 'Illusions, Selective Focus & How the Brain Builds Reality',
    accent: '#A78BFA',
    icon: 'target',
    title: 'Spotlight of Attention',
    subtitle: 'Aim your selective attention beam to uncover why focusing tightly creates blind spots — and why multitasking slows you down.',
    unlockReward: {
      key: 'vault',
      icon: 'book-open',
      title: 'Mind Codex Unlocked!',
      desc: 'Every psychological mechanism you discover now lives in your Mind Codex — complete with key signals and "What If?" thought experiments.'
    },
    comic: PSYCHOLOGY_COMICS[2],
    gradeBriefs: {
      explorer: 'Test your brain’s attention spotlight! Discover how focusing hard on one moving game can hide big surprises right in front of your eyes.',
      voyager: 'Investigate selective attention, inattentional blindness, and the hidden switch cost that makes rapid multitasking slower than single-tasking.',
      navigator: 'Analyze the cognitive bottleneck of attention: how attentional filtering protects focus while causing inattentional blindness and task-switching latency.',
      scholar: 'Examine attentional resource models (early vs. late selection and executive control networks): why divided attention degrades encoding accuracy and increases switch-cost overhead.'
    },
    realWorld: 'Texting while walking or driving feels harmless only because we do not notice what we missed — inattentional blindness hides hazards right in plain sight!',
    commonTrap: {
      myth: 'Good multitaskers can focus on two complex thinking tasks at the exact same instant with zero loss.',
      truth: 'Brains almost never run two conscious thought streams simultaneously — they rapidly toggle between them, paying a time-and-error "switch cost" every jump!'
    },
    missionText: 'Steer the attention spotlight to track your target cleanly while noticing how distractors and task-switching impact accuracy!',
    formula: {
      eq: 'Focused Spotlight = High Clarity Inside + Blind Spots Outside',
      plain: 'Attention acts like a narrow theater spotlight: aiming it cleanly sharpens one task, but trying to bounce it rapidly between two tasks wastes time on switch costs and hides unexpected events!',
      units: [
        { sym: 'Select', name: 'Selective Attention', desc: 'Filtering millions of sensory inputs down to one chosen focus target' },
        { sym: 'Blind', name: 'Inattentional Blindness', desc: 'Missing an obvious unexpected object because attention is locked elsewhere' },
        { sym: 'Switch', name: 'Task-Switch Cost', desc: 'Extra time and mental friction lost every time your brain reloads a different task' }
      ],
      whatIf: 'What if your brain had NO selective attention filter at all? Every ticking clock, itchy shirt tag, and distant whisper would hit full volume at once, making deep thought impossible!'
    },
    history: {
      era: '1999',
      who: 'Daniel Simons & Christopher Chabris',
      story: 'In their famous "Invisible Gorilla" experiment, volunteers counted basketball passes in a short video. Roughly half of all viewers completely missed a person in a full gorilla suit strolling across the center and thumping their chest!'
    },
    quiz: [
      {
        id: 'p2q1',
        q: 'In the famous "Invisible Gorilla" experiment, why did roughly half of viewers miss a gorilla walking right through the middle of the scene?',
        opts: [
          'The video was too blurry to see any people',
          'Their selective attention was tightly locked onto counting basketball passes',
          'Humans cannot see dark colors while sitting down'
        ],
        ans: 1,
        hint: 'Where was their mental spotlight pointed during the entire video?',
        exp: 'Exactly! Inattentional blindness proves that looking straight at something does not guarantee noticing it when focus is elsewhere.',
        boss: false
      },
      {
        id: 'p2q2',
        q: 'What actually happens in your brain when you try to "multitask" between homework and rapid chat messages?',
        opts: [
          'Your brain splits into two independent brains running at double speed',
          'Your brain rapidly switches back and forth, paying a time-and-accuracy switch cost each jump',
          'Your working memory automatically doubles in size'
        ],
        ans: 1,
        hint: 'Remember the red gaps in the task-switching bar chart!',
        exp: 'Nailed it! Rapid task-switching forces your brain to keep reloading context, which adds errors and takes longer overall.',
        boss: false
      },
      {
        id: 'p2q3',
        q: 'Why is selective attention actually a helpful survival feature rather than just a flaw?',
        opts: [
          'It lets you filter out overwhelming background noise so you can focus deeply on what matters right now',
          'It shuts off your senses completely during the daytime',
          'It prevents you from ever hearing your own name'
        ],
        ans: 0,
        hint: 'Imagine trying to read a story in a loud cafeteria if every single conversation felt equally loud!',
        exp: 'Spot on! Selective filtering keeps your mind from drowning in sensory clutter — the key is choosing where to point the beam.',
        boss: false
      },
      {
        id: 'p2q4',
        q: 'SYNTHESIS BOSS: You can hear your own name spoken softly across a noisy party even while chatting with a friend (the "Cocktail Party Effect"). What does this show about unattended sounds?',
        opts: [
          'Your brain still monitors background signals lightly for personally meaningful triggers even outside the main spotlight',
          'Your ears turn off completely except when someone shouts',
          'Inattentional blindness never happens with sound'
        ],
        ans: 0,
        hint: 'If unattended sounds were 100% blocked at the ear, how could your own name suddenly grab your spotlight?',
        exp: 'Sharp cognitive insight! Unattended channels are turned way down, not deleted — high-priority personal cues like your name can still break through and pivot your spotlight.',
        boss: true
      }
    ]
  },

  {
    id: 3,
    world: 2,
    worldName: 'World 2 · Memory & Learning',
    worldSub: 'Working Memory, Chunking & Spacing Out Practice',
    accent: '#38BDF8',
    icon: 'layers',
    title: 'Working Memory Bottleneck',
    subtitle: 'Pack your 4-slot mental workbench and discover how grouping facts into meaningful chunks unlocks massive memory capacity!',
    unlockReward: {
      key: 'profile',
      icon: 'trophy',
      title: 'Mind Explorer Profile Unlocked!',
      desc: 'Track your Star mastery across all 4 Worlds of SYNAPSE, earn explorer badges, and unlock Discovery Flashbacks in every lab!'
    },
    comic: PSYCHOLOGY_COMICS[3],
    gradeBriefs: {
      explorer: 'Imagine your brain has a tiny desk with only 4 boxes! Learn the clever trick of "chunking" so you can fit way more inside without spilling.',
      voyager: 'Explore the 4-slot bottleneck of working memory and test how chunking bundles raw details into organized patterns drawn from long-term memory.',
      navigator: 'Analyze cognitive load and working-memory capacity (~4 chunks): why unorganized details trigger overload while schema-based chunking expands effective throughput.',
      scholar: 'Differentiate Baddeley’s working-memory components and Cowan’s ~4-chunk limit from long-term semantic schemas, explaining how expert chunking transforms problem-solving speed.'
    },
    realWorld: 'Phone numbers (555-867-5309), credit cards, and musical chords are all broken into tiny chunks specifically so human working memory does not drop them!',
    commonTrap: {
      myth: 'Smart experts have huge working memories with 20 or 30 active mental slots.',
      truth: 'Experts have the exact same ~4 working-memory slots as everyone else — they simply pack richer, meaningful CHUNKS into each slot using experience!'
    },
    missionText: 'Group the incoming items into meaningful chunks to hold the full sequence without overflowing your 4 active slots!',
    formula: {
      eq: 'Working Memory (~4 Slots) × Meaningful Chunks → High Capacity',
      plain: 'Your live mental scratchpad can only juggle about 4 separate items at once. Grouping loose pieces into meaningful bundles (chunks) lets each slot carry far more information!',
      units: [
        { sym: 'Slots', name: 'Working Memory Limit', desc: 'Your small, temporary mental workspace (~4 active items) for live thinking' },
        { sym: 'Chunk', name: 'Meaningful Bundle', desc: 'Grouping loose details into one recognizable pattern (like C-A-T → CAT)' },
        { sym: 'Load', name: 'Cognitive Overload', desc: 'What happens when too many ungrouped pieces spill off your workbench at once' }
      ],
      whatIf: 'What if phone numbers were printed as one solid 10-digit wall like 8005551234 with no hyphens? Far more people would transpose digits because ungrouped numbers overflow working memory immediately!'
    },
    history: {
      era: '1956',
      who: 'George A. Miller',
      story: 'Cognitive psychologist George Miller published his classic paper "The Magical Number Seven, Plus or Minus Two" — and later research by Nelson Cowan refined pure ungrouped working memory to about 4 chunks, sparking modern learning science!'
    },
    quiz: [
      {
        id: 'p3q1',
        q: 'Roughly how many separate, ungrouped items can human working memory actively juggle at one time?',
        opts: ['About 4 active items (or chunks)', 'About 50 separate items', 'Unlimited items for hours'],
        ans: 0,
        hint: 'Picture the glowing workbench boxes from your comic and lab!',
        exp: 'Spot on! Working memory is tiny and fast — holding roughly 4 active chunks before extra loose pieces start slipping away.',
        boss: false
      },
      {
        id: 'p3q2',
        q: 'Why is the string "FBICBSNASA" much easier to remember once you notice it is "FBI · CBS · NASA"?',
        opts: [
          'The letters become physically bigger on the page',
          'Chunking compresses 10 loose letters into 3 familiar meaningful bundles',
          'Acronyms bypass the brain completely'
        ],
        ans: 1,
        hint: 'Count how many working-memory slots 10 random letters need versus 3 recognizable groups!',
        exp: 'Yes! Chunking links incoming bits to patterns already stored in long-term memory, shrinking 10 slots down to 3.',
        boss: false
      },
      {
        id: 'p3q3',
        q: 'How can sketching a quick diagram or jotting intermediate steps on paper help you solve a tough puzzle?',
        opts: [
          'It offloads details from your 4-slot working memory, freeing room to think clearly',
          'It permanently erases your long-term memory',
          'It slows your brain down so you forget the goal'
        ],
        ans: 0,
        hint: 'Think of paper as an extra shelf right next to your tiny mental workbench!',
        exp: 'Brilliant strategy! Externalizing steps onto paper prevents cognitive overload so your active slots can focus on the tricky logic.',
        boss: false
      },
      {
        id: 'p3q4',
        q: 'SYNTHESIS BOSS: Chess grandmasters can glance at a real game board for 5 seconds and recreate all 25 pieces accurately — yet when pieces are placed RANDOMLY with no chess logic, grandmasters remember no more than beginners. Why?',
        opts: [
          'Grandmasters rely on meaningful chess-pattern chunks stored in long-term memory, which vanish on a random board',
          'Grandmasters secretly memorize every possible random board beforehand',
          'Random chess pieces move too quickly for the eye to see'
        ],
        ans: 0,
        hint: 'Does a chess grandmaster have 25 raw working-memory slots, or 4 slots packed with rich chess patterns?',
        exp: 'Classic cognitive science! Expertise expands what fits inside a CHUNK, not the raw number of working-memory slots.',
        boss: true
      }
    ]
  },

  {
    id: 4,
    world: 2,
    worldName: 'World 2 · Memory & Learning',
    worldSub: 'Working Memory, Chunking & Spacing Out Practice',
    accent: '#38BDF8',
    icon: 'clock',
    title: 'The Forgetting Curve & Spacing',
    subtitle: 'Outsmart natural memory decay by timing spaced reviews and pulling answers from memory instead of passively re-reading.',
    unlockReward: {
      key: 'store',
      icon: 'store',
      title: 'Star Store Unlocked!',
      desc: 'Spend the Stars you earn across SYNAPSE on cosmic themes, ship upgrades, and fun unlockables!'
    },
    comic: PSYCHOLOGY_COMICS[4],
    gradeBriefs: {
      explorer: 'Discover why ideas slip away so fast right after you learn them — and how short, spaced-out mini-reviews turn new facts into super-glue memories!',
      voyager: 'Chart Ebbinghaus’s forgetting curve and compare late-night cramming against spaced repetition and active recall.',
      navigator: 'Analyze memory consolidation across expanding intervals: why desirable difficulty during active retrieval flattens the exponential decay curve.',
      scholar: 'Evaluate retrieval-induced consolidation and spacing effects: how reconsolidation across sleep-separated intervals stabilizes hippocampal traces into durable neocortical networks.'
    },
    realWorld: 'Language apps, musicians, and pilots all rely on spaced retrieval — practicing 15 minutes across 4 days beats one 60-minute marathon every single time!',
    commonTrap: {
      myth: 'Highlighting and re-reading notes five times in one night is the best way to make information stick.',
      truth: 'Re-reading feels smooth only because the page looks familiar; closing the book and actively retrieving ideas across spaced days builds far stronger lasting memory!'
    },
    missionText: 'Place your spaced review checkpoints along the timeline to keep memory retention strong through Day 14!',
    formula: {
      eq: 'Spaced Intervals + Active Recall → Flattened Forgetting Curve',
      plain: 'Brand-new memories fade rapidly at first. Pulling an idea back out of your own mind just before it fades tells your brain "keep this!" — making each memory decay much slower!',
      units: [
        { sym: 'Decay', name: 'Forgetting Curve', desc: 'The natural steep drop in recall during the first hours and days without review' },
        { sym: 'Space', name: 'Spaced Repetition', desc: 'Revisiting material across expanding gaps (e.g., Day 1, Day 3, Day 7) instead of cramming' },
        { sym: 'Recall', name: 'Active Retrieval', desc: 'Testing yourself from memory rather than passively staring at highlighted notes' }
      ],
      whatIf: 'What if humans never forgot anything at all? Your mind would be jammed with every old parking spot and grocery list from years ago — smart forgetting helps important patterns stand out!'
    },
    history: {
      era: '1885',
      who: 'Hermann Ebbinghaus',
      story: 'Using himself as his only test subject, German psychologist Hermann Ebbinghaus memorized thousands of nonsense syllables (like "DAX" and "BOK") and plotted the first mathematical Forgetting Curve — discovering the spacing effect along the way!'
    },
    quiz: [
      {
        id: 'p4q1',
        q: 'What did Hermann Ebbinghaus’s classic Forgetting Curve reveal about brand-new memories?',
        opts: [
          'Memories stay at 100% for a month and then vanish overnight',
          'Forgetting drops most steeply right after learning, then levels off more slowly',
          'Memories automatically grow stronger with zero review'
        ],
        ans: 1,
        hint: 'Picture the steep red cliff right after Day 0 in the comic!',
        exp: 'Exactly! Without a timely revisit, the biggest drop happens quickly — which is why an early first review is so powerful.',
        boss: false
      },
      {
        id: 'p4q2',
        q: 'Two students both study for 60 minutes total. Student A crams 60 minutes on Sunday night; Student B does four 15-minute sessions across the week. Who remembers more a week later?',
        opts: [
          'Student B, because spaced sessions trigger repeated consolidation and flatten the forgetting curve',
          'Student A, because longer single sessions never fade',
          'Both remember the exact same amount because total minutes were equal'
        ],
        ans: 0,
        hint: 'Does total time alone decide lasting memory, or does spacing reviews across days matter more?',
        exp: 'Spot on! Same total study time, wildly better long-term retention — that is the magic of the spacing effect.',
        boss: false
      },
      {
        id: 'p4q3',
        q: 'Why does closing your notebook and quizzing yourself (active recall) beat passively re-reading highlighted pages?',
        opts: [
          'Re-reading gives an illusion of fluency, whereas pulling answers from memory actively strengthens retrieval pathways',
          'Highlighters erase ink from paper',
          'Quizzing yourself takes zero effort at all'
        ],
        ans: 0,
        hint: 'Which one feels a tiny bit harder in the moment because your brain is actually doing the lifting?',
        exp: 'Yes! Psychologists call that healthy recall effort "desirable difficulty" — it signals your brain to wire the memory deeper.',
        boss: false
      },
      {
        id: 'p4q4',
        q: 'SYNTHESIS BOSS: Why is the BEST moment to review a new concept right when it starts feeling slightly fuzzy — rather than 10 seconds after you just read it?',
        opts: [
          'Retrieving a slightly faded trace requires effortful reconstruction, which boosts memory stability far more than effortless instant repetition',
          'Reviewing immediately causes your brain to delete the fact',
          'Memories only work on odd-numbered calendar days'
        ],
        ans: 0,
        hint: 'Compare lifting a 1-ounce feather right away versus doing a real rep when the muscle has to engage!',
        exp: 'Learning-science mastery! Waiting until recall takes a little genuine effort maximizes the strengthening boost of each review.',
        boss: true
      }
    ]
  },

  {
    id: 5,
    world: 3,
    worldName: 'World 3 · Thinking, Bias & Habits',
    worldSub: 'Mental Shortcuts, Blind Spots & Automatic Loops',
    accent: '#F59E0B',
    icon: 'zap',
    title: 'Fast vs. Slow Thinking',
    subtitle: 'Race between intuitive System 1 autopilot and deliberate System 2 detective work — and learn when to hit the mental brakes!',
    unlockReward: null,
    comic: PSYCHOLOGY_COMICS[5],
    gradeBriefs: {
      explorer: 'Meet your brain’s two helpful gears: speedy Autopilot for quick instincts and careful Detective Mode for tricky puzzles!',
      voyager: 'Compare fast, intuitive System 1 thinking with slow, deliberate System 2 thinking — and spot classic riddles where autopilot slips.',
      navigator: 'Analyze dual-process cognition: how heuristics make System 1 remarkably efficient yet vulnerable to framing and cognitive reflection traps unless System 2 intervenes.',
      scholar: 'Evaluate dual-process theory (Kahneman & Tversky) alongside modern critiques: when intuitive pattern recognition outperforms deliberation versus when metacognitive override is essential.'
    },
    realWorld: 'Experienced firefighters and chess players use trained System 1 intuition to spot danger fast — while doctors and pilots use System 2 checklists so autopilot never skips a vital step!',
    commonTrap: {
      myth: 'Fast System 1 thinking is "bad" and we should always use slow System 2 thinking for everything.',
      truth: 'System 1 is essential for navigating everyday life quickly and effortlessly — the real skill is spotting high-stakes or tricky moments where System 2 needs to double-check!'
    },
    missionText: 'Sort rapid prompts and engage System 2 brakes on the tricky cognitive traps before autopilot locks in a wrong guess!',
    formula: {
      eq: 'System 1 (Fast Intuition) + System 2 (Slow Check) → Wise Judgment',
      plain: 'Your brain runs two complementary modes: fast autopilot handles routine patterns effortlessly, while slow analytical thinking steps in to verify math, logic, and unfamiliar choices.',
      units: [
        { sym: 'Sys 1', name: 'Fast Autopilot', desc: 'Automatic, intuitive, low-effort thinking great for familiar patterns and snap cues' },
        { sym: 'Sys 2', name: 'Slow Detective', desc: 'Deliberate, effortful, step-by-step reasoning needed for novel or tricky problems' },
        { sym: 'Pause', name: 'Metacognitive Brake', desc: 'The split-second habit of checking whether an intuitive answer actually holds up' }
      ],
      whatIf: 'What if you had to use slow System 2 thinking just to tie your shoes or recognize a smile? You would feel mentally exhausted before breakfast!'
    },
    history: {
      era: '1974–2011',
      who: 'Daniel Kahneman & Amos Tversky',
      story: 'Psychologists Daniel Kahneman and Amos Tversky spent decades studying human shortcuts and judgment traps — work that earned the Nobel Prize in Economics and gave the world the famous "Thinking, Fast and Slow" framework!'
    },
    quiz: [
      {
        id: 'p5q1',
        q: 'Which everyday task is handled almost entirely by fast, automatic System 1 thinking?',
        opts: [
          'Recognizing your best friend’s voice on the phone',
          'Multiplying 38 × 47 without a calculator',
          'Comparing three complex cell-phone contracts line by line'
        ],
        ans: 0,
        hint: 'Which one happens instantly with zero conscious step-by-step effort?',
        exp: 'Spot on! Familiar faces, voices, and simple patterns fire instantly in System 1.',
        boss: false
      },
      {
        id: 'p5q2',
        q: 'A bat and a ball together cost $1.10. The bat costs $1.00 more than the ball. How much does the ball cost?',
        opts: ['$0.10', '$0.05', '$0.15'],
        ans: 1,
        hint: 'Tap the System 2 brakes! If the ball were $0.10, then $1.00 more would make the bat $1.10 — what would their total be?',
        exp: 'You beat the classic Cognitive Reflection trap! Ball = $0.05, Bat = $1.05, Total = $1.10.',
        boss: false
      },
      {
        id: 'p5q3',
        q: 'Why does your brain often let System 1 answer first instead of waking up System 2 for every question?',
        opts: [
          'Deliberate System 2 thinking takes real mental effort and energy, so the brain conserves it when a quick shortcut seems good enough',
          'System 2 only turns on during weekends',
          'Humans cannot use System 2 unless they are outdoors'
        ],
        ans: 0,
        hint: 'Think of your brain as an energy-smart budgeter saving heavy focus for when it counts!',
        exp: 'Exactly! Mental efficiency is a superpower — we just need a habit of pausing whenever a problem has hidden twists.',
        boss: false
      },
      {
        id: 'p5q4',
        q: 'SYNTHESIS BOSS: A store offers two identical jackets: Sign A says "80% Lean Quality Guarantee" and Sign B says "20% Defect Risk." Even though both describe the exact same math, why do shoppers strongly prefer Sign A?',
        opts: [
          'Framing effect: fast System 1 reacts emotionally to positive wording ("80% quality") before slow System 2 notices both numbers mean the same thing',
          'Because 80% plus 20% equals 120%',
          'Because shoppers never read numbers on signs'
        ],
        ans: 0,
        hint: 'Look at the two percentages — they describe the exact same ratio, just dressed in a cheerful versus scary frame!',
        exp: 'Sharp critical thinking! Spotting framing effects lets you translate emotional headlines into clear underlying numbers.',
        boss: true
      }
    ]
  },

  {
    id: 6,
    world: 3,
    worldName: 'World 3 · Thinking, Bias & Habits',
    worldSub: 'Mental Shortcuts, Blind Spots & Automatic Loops',
    accent: '#F59E0B',
    icon: 'shield-alert',
    title: 'Confirmation Bias & Mental Filters',
    subtitle: 'Uncover how our brains hunt for clues that agree with us — and practice Scientist Mode by testing what could prove us wrong!',
    unlockReward: null,
    comic: PSYCHOLOGY_COMICS[6],
    gradeBriefs: {
      explorer: 'Play detective with your own mind! See why it feels so cozy to only collect clues that agree with our first guess — and how testing surprises makes us super-sleuths.',
      voyager: 'Explore confirmation bias through Peter Wason’s 2-4-6 rule puzzle and learn why seeking disconfirming evidence uncovers hidden truths.',
      navigator: 'Analyze how confirmation bias, motivated reasoning, and algorithmic echo chambers reinforce initial beliefs — and apply falsification thinking to test claims fairly.',
      scholar: 'Examine epistemic hygiene and Bayesian belief updating: how asymmetric evidence weighting produces confirmation bias and why structured counter-hypothesis testing improves accuracy.'
    },
    realWorld: 'Social media feeds amplify confirmation bias by showing more of what you already clicked — making it extra valuable to ask "What is the strongest argument on the other side?"',
    commonTrap: {
      myth: 'Smart, educated people are immune to confirmation bias.',
      truth: 'Everyone has confirmation bias — in fact, clever minds can be even better at inventing smooth excuses to defend a favorite belief unless they actively test counter-evidence!'
    },
    missionText: 'Run both confirming AND falsifying tests in the mental filter lab to discover the true hidden rule!',
    formula: {
      eq: 'Hypothesis + Disconfirming Tests → Clearer Truth',
      plain: 'Confirmation bias makes us search for, notice, and remember clues that support what we already believe. Actively trying to DISPROVE your hunch reveals blind spots fast!',
      units: [
        { sym: 'Filter', name: 'Confirmation Bias', desc: 'Favoring information that agrees with our existing belief while dismissing counter-clues' },
        { sym: 'Falsify', name: 'Disconfirming Test', desc: 'Trying an example that would prove your guess wrong if your rule is too narrow' },
        { sym: 'Update', name: 'Scientist Mode', desc: 'Treating beliefs as testable drafts that get stronger whenever new evidence arrives' }
      ],
      whatIf: 'What if scientists only ran experiments designed to prove their favorite theory right? Medicine, flight, and technology would stall on untested assumptions!'
    },
    history: {
      era: '1960',
      who: 'Peter Wason',
      story: 'British psychologist Peter Wason invented the "2-4-6" rule discovery task — and coined the term "confirmation bias" after watching brilliant participants repeatedly test matching examples like "8-10-12" without once trying a sequence that could break their guess!'
    },
    quiz: [
      {
        id: 'p6q1',
        q: 'What is confirmation bias?',
        opts: [
          'The habit of checking every single source before forming an opinion',
          'The tendency to search for, favor, and remember evidence that supports what we already believe',
          'Forgetting your own birthday during a busy week'
        ],
        ans: 1,
        hint: 'Picture that picky mental bouncer waving friendly clues in and bouncing challenging clues away!',
        exp: 'Spot on! Confirmation bias tilts how we gather, interpret, and recall evidence — often without us even noticing.',
        boss: false
      },
      {
        id: 'p6q2',
        q: 'In Wason’s "2, 4, 6" puzzle, you suspect the secret rule is "even numbers going up by 2." Which test triplet gives you the MOST useful information to verify if your rule is actually right?',
        opts: [
          '10, 12, 14 (another match to your guess)',
          '1, 2, 3 (a test that breaks "even numbers by 2" to see if the rule is broader)',
          '2, 4, 6 again'
        ],
        ans: 1,
        hint: 'If you only test even numbers going up by 2, how will you ever learn whether odd numbers also fit the secret rule?',
        exp: 'Scientist Mode activated! Testing "1, 2, 3" reveals right away that the true rule is simply "any three increasing numbers."',
        boss: false
      },
      {
        id: 'p6q3',
        q: 'Why can online recommendation algorithms make confirmation bias stronger?',
        opts: [
          'They keep serving videos and posts similar to what you already clicked, creating a cozy echo chamber',
          'They force every user to read three textbooks before watching a video',
          'They delete all matching posts automatically'
        ],
        ans: 0,
        hint: 'When a feed optimizes for clicks, does it show you familiar views you already like or surprising counter-views?',
        exp: 'Exactly! Knowing how feeds mirror your clicks helps you step outside the bubble and seek balanced perspectives.',
        boss: false
      },
      {
        id: 'p6q4',
        q: 'SYNTHESIS BOSS: Two fans watch the exact same close referee call in a championship game. Both fans swear the replay "obviously proves" the referee helped the OTHER team. What psychological mechanism explains this?',
        opts: [
          'Motivated confirmation bias: each fan’s brain unconsciously weighs ambiguous visual clues in favor of their own team’s story',
          'The stadium television showed two completely different videos to opposite bleachers',
          'Sports fans have weaker eyesight than non-fans'
        ],
        ans: 0,
        hint: 'Connect Moon 1 (top-down expectations) with Moon 6 (protecting a favorite belief)!',
        exp: 'Brilliant synthesis! When we care deeply about an outcome, our expectations literally shape which details stand out in the very same replay.',
        boss: true
      }
    ]
  },

  {
    id: 7,
    world: 3,
    worldName: 'World 3 · Thinking, Bias & Habits',
    worldSub: 'Mental Shortcuts, Blind Spots & Automatic Loops',
    accent: '#F59E0B',
    icon: 'rotate-ccw',
    title: 'The Habit Loop',
    subtitle: 'Decode the Cue → Routine → Reward cycle and learn how tiny environment tweaks rewire habits better than brute willpower!',
    unlockReward: null,
    comic: PSYCHOLOGY_COMICS[7],
    gradeBriefs: {
      explorer: 'Discover the 3-step loop behind your daily habits — and see how placing helpful reminders in plain sight makes awesome habits super easy!',
      voyager: 'Map the Cue → Routine → Reward habit loop, understand dopamine anticipation, and practice swapping routines instead of fighting willpower.',
      navigator: 'Analyze basal ganglia habit automation and cue-triggered craving: how friction design and routine substitution rewire ingrained behaviors sustainably.',
      scholar: 'Examine reinforcement learning and striatal habit loops: differentiating goal-directed prefrontal control from stimulus-response habits and designing robust cue-routine architectures.'
    },
    realWorld: 'Putting your guitar right in the middle of your room (lower friction) or placing your phone in another room while studying (higher friction) reshapes daily habits effortlessly!',
    commonTrap: {
      myth: 'Building great habits is all about having superhuman willpower to resist temptations.',
      truth: 'People with the strongest habits usually rely LESS on willpower — they design their cues and environment so good routines are easy and distractions stay out of sight!'
    },
    missionText: 'Keep the Cue and Reward steady while swapping in a healthy Routine and tuning environment friction to lock in the new habit!',
    formula: {
      eq: 'Cue → Routine → Reward (Loop Automation)',
      plain: 'Habits save brain energy by turning repeated actions into automatic loops. To upgrade a habit, reshape the Cue or swap the middle Routine while still honoring the underlying Reward!',
      units: [
        { sym: 'Cue', name: 'Trigger Signal', desc: 'A time, place, feeling, or notification that tells your brain to start a loop' },
        { sym: 'Routine', name: 'Automatic Action', desc: 'The behavior you run — the easiest gear to swap for a healthier alternative' },
        { sym: 'Reward', name: 'Brain Payoff', desc: 'The relief, fun, or pride that teaches your brain to repeat the loop tomorrow' }
      ],
      whatIf: 'What if your brain could never automate habits? You would have to consciously plan every toothbrush stroke and every step down the stairs every morning!'
    },
    history: {
      era: '1999',
      who: 'Ann Graybiel (MIT)',
      story: 'Neuroscientist Ann Graybiel recorded brain activity in the basal ganglia as habits formed: at first the whole brain worked hard, then activity chunked into a sharp burst at the start (Cue) and end (Reward) — letting the middle run on cruise control!'
    },
    quiz: [
      {
        id: 'p7q1',
        q: 'What are the three core gears of a classic Habit Loop?',
        opts: [
          'Cue → Routine → Reward',
          'Luck → Willpower → Exhaustion',
          'Memory → Illusion → Sleep'
        ],
        ans: 0,
        hint: 'Remember the three glowing blocks arranged around the circle in your comic!',
        exp: 'Spot on! A Cue triggers a Routine, which delivers a Reward that reinforces the loop.',
        boss: false
      },
      {
        id: 'p7q2',
        q: 'When a habit is well established, when does dopamine typically spike most strongly?',
        opts: [
          'Right when you spot the CUE and anticipate the reward',
          'Only three days after the habit finishes',
          'Dopamine never responds to cues'
        ],
        ans: 0,
        hint: 'Think of hearing a phone ping — why do you feel an instant pull before you even see the message?',
        exp: 'Yes! Anticipatory dopamine turns cues into cravings, which is why muting distracting cues works so well.',
        boss: false
      },
      {
        id: 'p7q3',
        q: 'You want to read 15 pages every evening instead of scrolling aimlessly when you feel tired after dinner. Which strategy matches habit science best?',
        opts: [
          'Leave your phone charging in another room and place your open book right on your pillow',
          'Keep your phone buzzing beside you and promise to try harder using pure willpower',
          'Wait until midnight when you have even less energy'
        ],
        ans: 0,
        hint: 'How can you add friction to the old cue while making the new cue effortless to spot?',
        exp: 'Environment design FTW! Making good cues obvious and distracting cues slightly inconvenient beats willpower battles every time.',
        boss: false
      },
      {
        id: 'p7q4',
        q: 'SYNTHESIS BOSS: Why is "swapping the Routine while keeping the same Cue and Reward" more durable than trying to erase a habit completely?',
        opts: [
          'Old cue-reward pathways stay wired in the brain, so routing the same trigger into a healthier behavior satisfies the underlying need smoothly',
          'Because brains cannot learn new routines after age 10',
          'Because rewards stop working if you change your routine'
        ],
        ans: 0,
        hint: 'Think of redirecting a flowing river into a new channel versus trying to hold back all the water with your bare hands!',
        exp: 'Habit architect unlocked! Respecting the cue and the underlying need (like stress relief or connection) lets your new routine click into place naturally.',
        boss: true
      }
    ]
  },

  {
    id: 8,
    world: 4,
    worldName: 'World 4 · Emotion, Stress & Social Mind',
    worldSub: 'Arousal Sweet Spots, Rewiring & Perspective-Taking',
    accent: '#34D399',
    icon: 'trending-up',
    title: 'Stress & The Performance Curve',
    subtitle: 'Ride the inverted-U arousal curve to find your optimal flow zone — and learn quick body-brain resets when pressure spikes!',
    unlockReward: null,
    comic: PSYCHOLOGY_COMICS[8],
    gradeBriefs: {
      explorer: 'Did you know a tiny bit of excited energy actually helps you focus? Explore the upside-down U curve and learn a cool slow-breathing reset for big moments!',
      voyager: 'Map the Yerkes-Dodson inverted-U curve to see why moderate arousal fuels peak performance while panic hijacks working memory.',
      navigator: 'Analyze the interaction between amygdala threat signaling, prefrontal working memory, and cognitive reappraisal in regulating stress back into optimal arousal.',
      scholar: 'Evaluate the Yerkes-Dodson law across task complexity (simple vs. complex cognitive tasks) and examine vagal-nerve physiological regulation and stress-as-enhancing reappraisal.'
    },
    realWorld: 'Athletes, musicians, and public speakers feel the exact same butterflies before a big stage — champions reframe that pounding heart as "my body is delivering extra oxygen to help me shine!"',
    commonTrap: {
      myth: 'Zero stress is always best, and feeling nervous butterflies means you are going to fail.',
      truth: 'Too little arousal causes sluggish boredom; moderate energized stress boosts alertness — and reframing nerves + slow exhales steers high spikes right back into peak flow!'
    },
    missionText: 'Tune Arousal and apply Calm Breathing / Reframing tools to hold your marker inside the green Peak Flow zone!',
    formula: {
      eq: 'Moderate Arousal + Calm Reframe → Peak Performance',
      plain: 'Performance follows an upside-down U: too little challenge leaves you drowsy, moderate energy sharpens focus, and extreme panic overloads working memory until a breathing or reframing brake brings you back!',
      units: [
        { sym: 'U-Curve', name: 'Yerkes-Dodson Curve', desc: 'The inverted-U link between arousal level and focus/performance quality' },
        { sym: 'Alarm', name: 'Amygdala Response', desc: 'Fast fight-or-flight center that floods adrenaline when threat feels overwhelming' },
        { sym: 'Reset', name: 'Exhale & Reframe', desc: 'Lengthening your exhale and viewing nerves as energy to restore prefrontal clarity' }
      ],
      whatIf: 'What if humans felt ZERO stress response at all? You wouldn’t jump back from a speeding bike or feel the energizing spark to rise to an exciting creative challenge!'
    },
    history: {
      era: '1908',
      who: 'Robert Yerkes & John Dodson',
      story: 'Psychologists Robert Yerkes and John Dodson discovered that moderate stimulation boosted learning speed, while overly intense stress caused performance to drop sharply — especially on complex tasks requiring calm thinking!'
    },
    quiz: [
      {
        id: 'p8q1',
        q: 'According to the Yerkes-Dodson inverted-U curve, where does peak focus and performance usually occur?',
        opts: [
          'At zero arousal (half asleep)',
          'At a moderate, energized sweet spot between boredom and panic',
          'At maximum panic and overwhelm'
        ],
        ans: 1,
        hint: 'Picture the green summit right at the top center of the upside-down U!',
        exp: 'Spot on! Moderate energizing arousal wakes up your attention without flooding your thinking brain.',
        boss: false
      },
      {
        id: 'p8q2',
        q: 'Why can someone who knows a song or concept super well suddenly "blank out" during extreme panic?',
        opts: [
          'Their long-term memory was permanently erased',
          'High threat alarm (amygdala) temporarily hijacks the prefrontal cortex’s calm working memory',
          'Stress makes your ears stop working'
        ],
        ans: 1,
        hint: 'Remember what happened to the Prefrontal Cortex box in comic panel 2 when the red alarm blared!',
        exp: 'Exactly! Blanking out is a temporary traffic jam from stress hormones — calming your body brings your knowledge right back online.',
        boss: false
      },
      {
        id: 'p8q3',
        q: 'Right before giving a presentation, your heart beats faster. Which mental reframe helps move you back into the Peak Flow zone?',
        opts: [
          '"My pounding heart means my body is pumping extra energy to help me focus!"',
          '"My heart is beating fast, so everything is going to go terribly!"',
          '"I should hold my breath as tightly as I can."'
        ],
        ans: 0,
        hint: 'Both excitement and anxiety feel almost identical in the body — which label turns that energy into fuel?',
        exp: 'Awesome reappraisal! Viewing physical arousal as helpful fuel shifts your brain from threat mode into challenge mode.',
        boss: false
      },
      {
        id: 'p8q4',
        q: 'SYNTHESIS BOSS: Why does a simple physical sprint tolerate HIGHER stress arousal than solving a tricky multi-step logic puzzle?',
        opts: [
          'Complex logic relies heavily on fragile prefrontal working memory, which overloads at lower stress levels than automatic physical effort',
          'Running uses no muscles or oxygen at all',
          'Logic puzzles only work when you are bored'
        ],
        ans: 0,
        hint: 'Connect Moon 3 (working memory) with Moon 8 (how adrenaline affects prefrontal control)!',
        exp: 'Deep neuroscience connection! Adrenaline helps raw physical power, whereas delicate working-memory puzzles peak at calmer, lower arousal.',
        boss: true
      }
    ]
  },

  {
    id: 9,
    world: 4,
    worldName: 'World 4 · Emotion, Stress & Social Mind',
    worldSub: 'Arousal Sweet Spots, Rewiring & Perspective-Taking',
    accent: '#34D399',
    icon: 'network',
    title: 'Growth Mindset & Neuroplasticity',
    subtitle: 'Watch neural pathways thicken as you pair productive struggle, feedback, and smart strategies to rewire your brain!',
    unlockReward: null,
    comic: PSYCHOLOGY_COMICS[9],
    gradeBriefs: {
      explorer: 'Your brain is like a living trail in the woods — the more you walk a new skill path with curiosity, the wider and smoother that trail grows!',
      voyager: 'Connect neuroplasticity (synaptic strengthening) with growth mindset: why mistakes plus helpful feedback physically upgrade brain circuits.',
      navigator: 'Analyze experience-dependent neuroplasticity and myelination alongside Carol Dweck’s growth mindset framework — distinguishing blind effort from strategy-rich deliberate practice.',
      scholar: 'Evaluate neurobiological mechanisms of learning (long-term potentiation, synaptic pruning, and myelin insulation) and critique oversimplified "just try harder" caricatures of growth mindset.'
    },
    realWorld: 'Brain scans of London cab drivers who memorized 25,000 streets showed measurable growth in their spatial-memory hippocampus — proof that adult brains keep rewiring with deep practice!',
    commonTrap: {
      myth: 'Growth mindset just means praising people for "trying hard" even when their strategy is not working.',
      truth: 'Real growth mindset pairs belief that abilities can grow with smart strategy changes, honest feedback, and spaced practice — not repeating the same broken method!'
    },
    missionText: 'Guide active practice signals with feedback across the neural network to strengthen and myelinate the new skill pathway!',
    formula: {
      eq: 'Challenge + Feedback + Strategy → Stronger Neural Wiring',
      plain: 'Through neuroplasticity, neurons that fire together wire together. Effortless tasks keep circuits flat, while tackling healthy challenges and adjusting from mistakes physically thickens neural pathways!',
      units: [
        { sym: 'Plastic', name: 'Neuroplasticity', desc: 'Your brain’s lifelong ability to form new synaptic links and strengthen used pathways' },
        { sym: 'Myelin', name: 'Speed Insulation', desc: 'Fatty wrapping that builds around practiced neural paths, making signals zip faster' },
        { sym: 'Yet', name: 'Growth Mindset', desc: 'Viewing skills as buildable through strategy, feedback, and practice rather than fixed traits' }
      ],
      whatIf: 'What if human brains stopped being plastic after age 5? Nobody could ever learn a new instrument, sport, language, or coding skill as a teen or adult!'
    },
    history: {
      era: '1949 & 2006',
      who: 'Donald Hebb & Carol Dweck',
      story: 'Neuropsychologist Donald Hebb proposed that repeated co-firing strengthens neural connections ("cells that fire together, wire together"), and decades later psychologist Carol Dweck showed how understanding that malleability transforms how students handle setbacks!'
    },
    quiz: [
      {
        id: 'p9q1',
        q: 'What does "neuroplasticity" mean?',
        opts: [
          'The brain is made out of synthetic plastic',
          'The brain can physically form new connections and strengthen pathways through experience and practice',
          'Brain wiring is locked permanently at birth'
        ],
        ans: 1,
        hint: 'Think of "plastic" in its original science meaning: moldable and adaptable!',
        exp: 'Spot on! Your neural network continuously reshapes itself around what you practice and reflect on.',
        boss: false
      },
      {
        id: 'p9q2',
        q: 'Why can making a mistake — and then pausing to understand why it happened — be so valuable for learning?',
        opts: [
          'Error signals activate brain circuits that highlight what to adjust, strengthening the upgraded pathway',
          'Mistakes automatically give you extra hours in the day',
          'Making mistakes means you should immediately switch to an easier topic forever'
        ],
        ans: 0,
        hint: 'Does cruising through problems you already solved 100 times build new wiring, or does adjusting after a stumble?',
        exp: 'Yes! Mistakes paired with curiosity and feedback are the raw fuel of neuroplastic growth.',
        boss: false
      },
      {
        id: 'p9q3',
        q: 'A friend struggles with a tricky math concept and tries the exact same method five times with no luck. What is the BEST growth-mindset advice?',
        opts: [
          '"Just keep doing the exact same thing harder until it magically works!"',
          '"You’re not there YET — let’s inspect where it got tangled and test a fresh visual strategy or example!"',
          '"Some people just aren’t built for math — skip it."'
        ],
        ans: 1,
        hint: 'Remember the Common Trap: growth mindset is NOT blind repetition — what two ingredients does it add?',
        exp: 'Nailed it! True growth mindset combines encouragement ("not yet") with inspecting feedback and trying smarter strategies.',
        boss: false
      },
      {
        id: 'p9q4',
        q: 'SYNTHESIS BOSS: How do Spaced Repetition (Moon 4) and Neuroplasticity (Moon 9) work together inside your brain?',
        opts: [
          'Returning to a skill across spaced days repeatedly fires the same neural circuit — signaling the brain to thicken and insulate (myelinate) that pathway for fast, lasting mastery',
          'Neuroplasticity only happens during single all-night cram sessions',
          'Spaced practice weakens neural connections so you forget faster'
        ],
        ans: 0,
        hint: 'Picture walking a forest trail once for an hour versus walking it repeatedly across two weeks!',
        exp: 'Mastery synthesis! Spaced retrieval + sleep consolidation physically builds faster, stronger, insulated neural highways.',
        boss: true
      }
    ]
  },

  {
    id: 10,
    world: 4,
    worldName: 'World 4 · Emotion, Stress & Social Mind',
    worldSub: 'Arousal Sweet Spots, Rewiring & Perspective-Taking',
    accent: '#34D399',
    icon: 'users',
    title: 'Empathy & Social Perspective',
    subtitle: 'Step into someone else’s lens to outsmart snap social judgments, spot hidden context, and turn friction into real teamwork!',
    unlockReward: null,
    comic: PSYCHOLOGY_COMICS[10],
    gradeBriefs: {
      explorer: 'Practice putting on someone else’s glasses! Discover why we often miss the hidden reasons behind another person’s mood — and how curious questions build awesome friendships.',
      voyager: 'Explore cognitive empathy, perspective-taking, and the Fundamental Attribution Error (judging others by character while judging ourselves by situation).',
      navigator: 'Analyze social cognition and attribution bias: how Theory of Mind, active listening, and context-checking reduce interpersonal conflict and group polarization.',
      scholar: 'Synthesize social psychology across perception, bias, and emotion: distinguishing cognitive empathy, affective empathy, and compassionate action while mitigating actor-observer asymmetry.'
    },
    realWorld: 'Great teammates, designers, leaders, and friends all rely on perspective-taking — asking "What does this moment feel like from THEIR seat?" before jumping to conclusions!',
    commonTrap: {
      myth: 'Empathy means you have to agree with everything another person says or feels.',
      truth: 'Perspective-taking means accurately understanding someone’s viewpoint and context — you can deeply understand a person’s feelings while still kindly holding boundaries or differing ideas!'
    },
    missionText: 'Rotate between both social lenses to uncover hidden situational context and choose the empathetic bridge!',
    formula: {
      eq: 'Check Hidden Context + Curious Listening → Social Clarity',
      plain: 'Our brains naturally blame our own slips on tough situations while blaming others’ slips on their personality. Pausing to ask what invisible pressures someone carries unlocks true empathy and trust!',
      units: [
        { sym: 'Lens', name: 'Perspective-Taking', desc: 'Stepping mentally into another person’s viewpoint and situation before judging' },
        { sym: 'Bias', name: 'Attribution Error', desc: 'Over-blaming others’ character while overlooking their hidden circumstances' },
        { sym: 'Bridge', name: 'Curious Listening', desc: 'Asking open questions to understand context instead of assuming bad intent' }
      ],
      whatIf: 'What if every argument started with each person genuinely summarizing the other person’s hidden constraints first? Misunderstandings would shrink dramatically before escalating!'
    },
    history: {
      era: '1977',
      who: 'Lee Ross (Stanford)',
      story: 'Social psychologist Lee Ross named the "Fundamental Attribution Error" after experiments showed how effortlessly people assume someone’s behavior reflects their fixed personality — even when told the person was simply assigned a role!'
    },
    quiz: [
      {
        id: 'p10q1',
        q: 'You arrive 10 minutes late to practice and think, "Traffic was wild today!" The next week, a teammate arrives 10 minutes late and your first thought is, "They’re so irresponsible!" What classic bias is this?',
        opts: [
          'The Fundamental Attribution Error',
          'The Müller-Lyer Illusion',
          'The Spacing Effect'
        ],
        ans: 0,
        hint: 'Notice the asymmetry: situation excuse for yourself, personality label for someone else!',
        exp: 'Spot on! We see our own messy circumstances up close, yet easily miss the invisible hurdles others just navigated.',
        boss: false
      },
      {
        id: 'p10q2',
        q: 'What is the difference between cognitive empathy (perspective-taking) and simply agreeing with someone?',
        opts: [
          'Cognitive empathy means understanding how another person sees and feels a situation, even if you still hold a different opinion',
          'Empathy requires always giving up your own ideas',
          'There is no difference — understanding and agreeing are identical'
        ],
        ans: 0,
        hint: 'Can you understand WHY a friend is nervous about a rollercoaster while still loving rollercoasters yourself?',
        exp: 'Exactly! Understanding someone’s inner map builds respect and calm problem-solving without erasing your own voice.',
        boss: false
      },
      {
        id: 'p10q3',
        q: 'A group partner suddenly goes quiet and stops answering messages before a project deadline. Which response uses perspective-taking best?',
        opts: [
          'Assume they are lazy and complain about them to everyone else',
          'Send a calm, curious check-in: "Hey, noticed you’ve been quiet — is everything okay, and how should we split the last part?"',
          'Delete their name from the project without asking'
        ],
        ans: 1,
        hint: 'Which choice checks for hidden context instead of locking onto a snap character judgment?',
        exp: 'Great leadership! Curious questions uncover real obstacles (illness, confusion, overwhelm) and invite teamwork back in.',
        boss: false
      },
      {
        id: 'p10q4',
        q: 'SYNTHESIS BOSS: Looking across all 10 Labs of SYNAPSE — from optical illusions and working memory to System 1 shortcuts, confirmation bias, stress, and empathy — what single big truth connects how the human mind works?',
        opts: [
          'Our brains run fast, energy-saving shortcuts that are brilliantly helpful most of the time — and noticing how those shortcuts work empowers us to learn deeper, think clearer, and connect kinder',
          'Human brains are totally broken and cannot be trusted for anything',
          'Once we learn a shortcut exists, our brain stops using shortcuts forever'
        ],
        ans: 0,
        hint: 'Think of the joyful thread connecting illusions, chunking, System 1, habits, and empathy!',
        exp: 'SYNAPSE Mind Master! Understanding your brain’s operating manual turns everyday shortcuts into superpowers for learning, clarity, and human connection.',
        boss: true
      }
    ]
  }
];

export function getPsychologyLevelById(id) {
  const num = Number(id);
  return PSYCHOLOGY_LEVELS.find((lv) => lv.id === num);
}
