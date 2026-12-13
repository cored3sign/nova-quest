/**
 * SYNAPSE Offline Coach Nova — Grade-Adaptive Socratic Psychology & Mind Mentor
 * 100% offline, Chrome 69 / Safari 15 safe (no regex lookbehinds), concise
 * (max 2 short paragraphs), and strictly spoiler-free during Stage 3 check-ins.
 */
import { getPsychologyLevelById } from './levels.js';

const GRADE_EXTEND = {
  explorer: {
    opener: 'Imagine peeking right inside your own brain lab:',
    nudge: 'What part of how your mind works surprises you the most?',
    study: 'Great mind explorers learn best by turning every brain trick into a mini-experiment! Try explaining an idea out loud to a friend or family member in 3 lively sentences — like showing them a cool magic trick and revealing how the brain pulls it off.\n\nKeep sessions short and playful across a few days, and test yourself with the page closed so your brain gets to do the fun lifting!'
  },
  voyager: {
    opener: 'Follow the mind mechanism step by step:',
    nudge: 'Where have you noticed this exact brain shortcut in your own everyday life?',
    study: 'To make psychology and learning science truly stick, use the very tools you are discovering! Chunk new ideas into 3–4 meaningful groups, close your notes to actively retrieve the core mechanism, and space short 15-minute reviews across the week.\n\nWhenever you explore a new concept, ask two quick questions: "Why does the brain use this shortcut?" and "When can it trip us up?"'
  },
  navigator: {
    opener: 'Here is the core cognitive mechanism at work:',
    nudge: 'How would your everyday choices change if you spotted this mechanism in real time?',
    study: 'Deep conceptual understanding comes from linking mechanisms across domains: connect how perception’s top-down expectations (Lab 1) echo confirmation bias (Lab 6), and how working-memory chunking (Lab 3) pairs with spaced retrieval (Lab 4) and neuroplasticity (Lab 9).\n\nInstead of passively re-reading notes, explain WHY each mechanism evolved, test yourself on fresh everyday scenarios, and space your check-ins across sleep cycles!'
  },
  scholar: {
    opener: 'Analytical cognitive-science lens:',
    nudge: 'What experimental evidence or boundary condition sharpens this model?',
    study: 'At the Scholar level, focus on mechanisms, experimental design, and boundary conditions: ask what competing hypothesis an experiment ruled out (like Simons & Chabris on attention, Wason on falsification, or Cowan on chunk capacity) and where a model bends across contexts.\n\nPair active retrieval with interleaved synthesis — connecting predictive perception, dual-process heuristics, striatal habit loops, and cognitive reappraisal builds a unified mental model of human cognition!'
  }
};

function getBand(gradeLevel) {
  return GRADE_EXTEND[gradeLevel] || GRADE_EXTEND.navigator;
}

const PSYCHOLOGY_LAB_COACH = {
  1: 'Play with the illusion context cues (like arrow-fin angles or shadow contrast) and then toggle the physical Measurement Ruler! Notice how your eyes insist the bars look unequal even when the ruler proves they are an exact match.\n\nAdjust the comparison bar carefully until both physical lengths align — you are catching your brain’s 3D depth shortcut in real time!',
  2: 'Aim your selective attention spotlight smoothly onto the moving target while keeping an eye on what happens when distractors or a second task appear!\n\nWatch your accuracy and response lag when you try jumping between two tasks — that extra delay is your brain’s hidden switch cost.',
  3: 'Watch your 4 active working-memory slots closely! When loose items flood in one by one, extra pieces spill over — toggle Chunking to group related pieces into meaningful bundles.\n\nNotice how your slot count stays at ~4, yet the total information you can hold cleanly skyrockets once you chunk!',
  4: 'Watch how steeply the red forgetting curve drops right after Day 0! Place spaced review checkpoints along the timeline (early first review, then wider gaps) to bounce retention back up.\n\nNotice how each spaced recall makes the next decline flatter — keeping memory strong all the way through Day 14!',
  5: 'Test both gears of your mind! Quick familiar prompts fly cleanly through fast System 1 autopilot, while subtle twist riddles require pausing to engage System 2 verification.\n\nWhenever a prompt feels suspiciously easy or emotionally framed, tap the brakes and double-check the math!',
  6: 'Step into Scientist Mode! Instead of only testing examples that match your first guess, try deliberate disconfirming tests that could prove a narrow hunch wrong.\n\nWatch how testing counter-examples opens the mental filter and reveals the true underlying rule fast!',
  7: 'Inspect all three gears of your Habit Loop: Cue, Routine, and Reward. Rather than fighting the loop with pure willpower, keep the Cue and Reward steady while swapping in a healthier Routine — and adjust environment friction!\n\nMake helpful cues obvious and distracting cues harder to reach so the upgraded loop runs smoothly.',
  8: 'Watch the Yerkes-Dodson inverted-U curve as arousal changes! Too low leaves your marker sluggish and bored; too high triggers alarm overload that dims calm focus.\n\nUse the Calm Breathing (slow exhale) and Reframe controls to steer high spikes right back into the glowing green Peak Flow zone!',
  9: 'Send active practice signals paired with constructive feedback across the neural network! Notice how effortless repetition barely changes the path, whereas tackling healthy challenges and adjusting after mistakes thickens and myelinates the active circuit.\n\nKeep feeding feedback-guided reps until the glowing neural highway locks in!',
  10: 'Rotate between both social lenses to inspect the hidden situational context behind each person’s actions! Notice how snap personality labels fade once you see the invisible pressures they are carrying.\n\nChoose curious, context-checking questions to build the empathetic bridge between both perspectives!'
};

const PSYCHOLOGY_QUIZ_FALLBACK = {
  1: 'Remember the core perception rule: eyes collect raw light (bottom-up), while your brain’s past experience and depth cues (top-down) actively construct what you see. Which choice matches that partnership?',
  2: 'Picture attention as a single narrow spotlight: locking tightly on one task creates blind spots outside the beam, and "multitasking" is really rapid switching with a hidden time cost. Which option fits?',
  3: 'Keep your ~4-slot mental workbench in mind: raw slot count stays tiny even for experts, while grouping loose facts into meaningful chunks (or sketching on paper) expands what you can handle!',
  4: 'Connect Ebbinghaus’s steep initial drop with spaced active recall: pulling a slightly faded idea out of memory across expanding days flattens the forgetting curve far better than passive re-reading!',
  5: 'Contrast fast intuitive System 1 with deliberate analytical System 2: autopilot saves energy on familiar patterns, while pausing to check numbers or framing saves you from sneaky traps!',
  6: 'Think like a scientist testing a hunch: confirmation bias loves matching examples, whereas true discovery comes from testing clues that could prove your first guess wrong!',
  7: 'Trace the 3-step Habit Loop (Cue → Routine → Reward): anticipatory dopamine fires at the cue, and swapping the middle routine plus tuning environment friction beats pure willpower!',
  8: 'Picture the upside-down U curve: moderate energizing arousal fuels peak focus, extreme panic temporarily crowds out prefrontal working memory, and slow exhales + reframing steer you back to flow!',
  9: 'Link neuroplasticity with real growth mindset: neurons that fire together wire together when you pair healthy challenge, error feedback, and smarter strategies — not blind repetition!',
  10: 'Check for hidden context! We naturally blame our own slips on situations while blaming others’ slips on personality — stepping into their lens with curious questions breaks that trap!'
};

const PSYCHOLOGY_QUIZ_NUDGE_RULES = [
  {
    levelId: 1,
    match: ['müller-lyer', 'muller-lyer', 'identical lines', 'look noticeably different'],
    reply: 'Picture looking at the inside corner versus the outside corner of a room! How do those angled fins nudge your brain’s 3D depth estimator?\n\nAsk yourself whether the eyes physically change, or whether the brain’s depth shortcut bends perceived length!'
  },
  {
    levelId: 1,
    match: ['bottom-up', 'top-down'],
    reply: 'Follow the direction of the arrows in your comic: raw light signals travel UP from your eyes, while memories and context flow DOWN from your brain!\n\nWhich option pairs raw sensory input with prior expectations cleanly?'
  },
  {
    levelId: 1,
    match: ['measure an optical illusion', 'ruler', 'still look unequal'],
    reply: 'Even when you consciously KNOW two bars are identical, can you turn off your visual cortex’s automatic depth shortcut just by wishing it away?\n\nThink about which layer of the brain runs automatically underneath conscious belief!'
  },
  {
    levelId: 1,
    match: ['checkerboard', 'shadow', 'same brightness'],
    reply: 'Your brain notices the shadow cast across the board and automatically adjusts for the dimmer light so objects keep their true apparent color!\n\nWhat do psychologists call that ability to keep surface color steady across bright light and shade?'
  },
  {
    levelId: 2,
    match: ['invisible gorilla', 'basketball passes'],
    reply: 'Where was every viewer’s mental spotlight aimed while counting fast white-shirt passes?\n\nWhen selective attention locks tightly onto one demanding target, what happens to big unexpected sights outside the beam?'
  },
  {
    levelId: 2,
    match: ['multitask', 'chat messages', 'homework'],
    reply: 'Remember the red gaps in the comic’s task-switching bar chart! Can one conscious spotlight truly run two complex language tasks at the exact same millisecond?\n\nWhat hidden cost do you pay every time your brain jumps back and forth?'
  },
  {
    levelId: 2,
    match: ['cocktail party', 'own name'],
    reply: 'If your brain deleted unattended background sounds 100% at the ear, you could never hear someone whisper your name across a noisy room!\n\nWhat does suddenly catching your name prove about how the brain monitors background channels?'
  },
  {
    levelId: 3,
    match: ['ungrouped items', 'working memory actively juggle'],
    reply: 'Picture the glowing workbench boxes from Lab 3 — not 50 giant shelves, just a crisp handful of active live slots!\n\nHow many separate chunks can that live scratchpad comfortably hold at once?'
  },
  {
    levelId: 3,
    match: ['fbicbsnasa', 'fbi', 'nasa'],
    reply: 'Count the slots! As loose letters, F-B-I-C-B-S-N-A-S-A needs 10 separate slots (instant overload!).\n\nOnce you recognize 3 familiar names, how many meaningful chunks do those exact same 10 letters take?'
  },
  {
    levelId: 3,
    match: ['chess grandmasters', 'random'],
    reply: 'Think about why grandmasters crush real game boards yet look just like beginners on completely random boards!\n\nDid chess practice give them 25 raw working-memory slots, or did it build rich meaningful CHUNKS that only exist in real chess patterns?'
  },
  {
    levelId: 4,
    match: ['ebbinghaus', 'forgetting curve'],
    reply: 'Picture the shape of the red curve right after Day 0: does it stay flat for a month, or does it plunge steeply right away before leveling out?\n\nThat early drop is why a quick Day 1 review makes such a giant difference!'
  },
  {
    levelId: 4,
    match: ['60 minutes total', 'four 15-minute'],
    reply: 'Both students spent the exact same 60 minutes — the only difference is cramming in one lump versus spacing reviews across days!\n\nWhich schedule gives the brain repeated consolidation signals that flatten the forgetting curve?'
  },
  {
    levelId: 4,
    match: ['active recall', 're-reading', 'highlighted'],
    reply: 'Staring at familiar yellow highlights feels smooth and cozy, yet your brain barely has to search for the answer!\n\nWhat happens to memory strength when you close the page and actively pull the answer out yourself?'
  },
  {
    levelId: 4,
    match: ['slightly fuzzy', '10 seconds after'],
    reply: 'Compare repeating a phone number 5 seconds after hearing it versus pulling it back an hour later when it feels slightly hazy!\n\nWhich one forces genuine neural reconstruction that signals "lock this in for the long haul"?'
  },
  {
    levelId: 5,
    match: ['bat and a ball', '$1.10'],
    reply: 'Hold on — tap the System 2 brakes! Test the snap guess ($0.10): if the ball costs $0.10 and the bat costs $1.00 MORE ($1.10), their total would be $1.20 — too high!\n\nTry a smaller price for the ball so that Ball + (Ball + $1.00) equals exactly $1.10!'
  },
  {
    levelId: 5,
    match: ['80% lean', '20% defect', 'framing'],
    reply: 'Check the math on both signs: 80% good and 20% flawed describe the EXACT same jacket!\n\nWhy does positive wording still feel much more appealing to fast intuitive judgment before slow math kicks in?'
  },
  {
    levelId: 6,
    match: ['2, 4, 6', 'wason', 'even numbers'],
    reply: 'Suppose your guess is "even numbers going up by 2." If you test "10, 12, 14" and hear "Yes," you STILL won’t know if odd numbers also work!\n\nWhich test deliberately breaks your narrow guess so you can discover the true broader rule?'
  },
  {
    levelId: 6,
    match: ['two fans', 'referee call', 'replay'],
    reply: 'Both fans watched the exact same video pixels — so the difference isn’t on the screen, it’s inside their mental filters!\n\nHow does deeply wanting one team to win unconsciously tilt which ambiguous clues stand out?'
  },
  {
    levelId: 7,
    match: ['three core gears', 'habit loop'],
    reply: 'Trace the circle from Lab 7: first a trigger sparks the loop, next you run an automatic action, and finally your brain gets a payoff!\n\nWhich 3-word sequence names that exact cycle?'
  },
  {
    levelId: 7,
    match: ['dopamine', 'spike most strongly'],
    reply: 'Think of hearing a message ping in your pocket — you feel that magnetic urge BEFORE you even open the screen!\n\nDoes anticipatory dopamine peak at the cue or days afterward?'
  },
  {
    levelId: 7,
    match: ['swapping the routine', 'erase a habit'],
    reply: 'Trying to delete a well-worn cue-reward loop with raw willpower is like trying to dam a river with your bare hands!\n\nWhy is redirecting the same cue into a healthier routine that still meets the underlying need so much smoother?'
  },
  {
    levelId: 8,
    match: ['yerkes-dodson', 'inverted-u', 'peak focus'],
    reply: 'Picture the upside-down U from Lab 8: far left is sleepy boredom, far right is panic overload!\n\nWhere does the highest green summit sit?'
  },
  {
    levelId: 8,
    match: ['blank out', 'extreme panic'],
    reply: 'When intense stress blares the amygdala alarm, your long-term knowledge isn’t deleted — it’s temporarily blocked by a prefrontal traffic jam!\n\nWhich brain region gets temporarily dimmed during extreme threat overload?'
  },
  {
    levelId: 8,
    match: ['physical sprint', 'logic puzzle'],
    reply: 'Think about what a tricky multi-step logic puzzle relies on (delicate prefrontal working memory) compared to raw sprinting muscles!\n\nWhich kind of task gets overloaded at a LOWER level of stress arousal?'
  },
  {
    levelId: 9,
    match: ['neuroplasticity', 'mean'],
    reply: 'In science, "plastic" means moldable and adaptable — like clay that reshapes with use!\n\nWhat does that say about whether brain connections stay frozen at birth or adapt through practice?'
  },
  {
    levelId: 9,
    match: ['spaced repetition', 'neuroplasticity', 'work together'],
    reply: 'Picture walking a woodland trail once for an hour versus walking it repeatedly across two weeks!\n\nWhat physical change happens to a neural circuit when spaced practice fires it again and again?'
  },
  {
    levelId: 10,
    match: ['10 minutes late', 'traffic was wild', 'irresponsible'],
    reply: 'Spot the double standard: when WE slip up, we see the messy situation clearly; when SOMEONE ELSE slips up, our brain jumps straight to blaming their character!\n\nWhat classic social psychology bias has that exact name?'
  },
  {
    levelId: 10,
    match: ['all 10 labs', 'single big truth'],
    reply: 'Zoom out across every World of SYNAPSE — illusions, spotlights, chunks, System 1, habits, stress, and empathy! Are brain shortcuts signs of a broken mind, or brilliant energy-savers we can learn to steer wisely?\n\nPick the choice that captures both their power and our self-awareness!'
  }
];

const PSYCHOLOGY_TOPICS = [
  {
    levelId: 1,
    primary: ['illusion', 'illusions', 'muller-lyer', 'müller-lyer', 'perception', 'optical', 'top-down', 'bottom-up', 'constancy', 'checkerboard'],
    secondary: ['eyes', 'vision', 'see', 'depth', 'shadow', 'camera'],
    reply: 'Optical illusions happen because your brain is NOT a passive video camera — it is an active 3D detective! It blends raw light signals (bottom-up) with past expectations about depth, corners, and shadows (top-down).\n\nIn the Müller-Lyer illusion, angled fins trick your depth estimator into scaling two physically equal lines differently — proving illusions are footprints of super-helpful everyday brain shortcuts!'
  },
  {
    levelId: 2,
    primary: ['attention', 'spotlight', 'gorilla', 'inattentional', 'multitask', 'multitasking', 'switch cost', 'cocktail party', 'distract'],
    secondary: ['focus', 'blind spot', 'ignore', 'concentrate'],
    reply: 'Selective attention works like a narrow theater spotlight: aiming it tightly makes one task crystal clear, while unexpected things outside the beam (like the famous Invisible Gorilla!) can slip right past unnoticed.\n\nAnd when we try to "multitask" two thinking jobs, our brain actually toggles back and forth — paying a hidden switch cost in lost time and extra mistakes every jump!'
  },
  {
    levelId: 3,
    primary: ['working memory', 'chunk', 'chunking', '4 slots', 'four slots', 'cognitive load', 'workbench', 'miller', 'cowan'],
    secondary: ['phone number', 'overload', 'short-term', 'scratchpad'],
    reply: 'Working memory is your brain’s tiny live workbench — it can only juggle about 4 separate items at once before extra loose facts start spilling off the edge!\n\nChunking is the cheat code: bundling loose pieces into meaningful groups (like turning 10 digits into 555-867-5309, or C-A-T-D-O-G into CAT · DOG) lets each slot carry far more information!'
  },
  {
    levelId: 4,
    primary: ['forgetting curve', 'ebbinghaus', 'spaced', 'spacing', 'active recall', 'retrieval', 'cram', 'cramming'],
    secondary: ['forget', 'review', 're-read', 'flashcard', 'long-term'],
    reply: 'Hermann Ebbinghaus showed that brand-new memories drop steeply right after you learn them — unless you revisit them right before they fade! Spacing short reviews across days (like Day 1, Day 3, Day 7) flattens the forgetting curve dramatically.\n\nEven better: pair spacing with active recall (closing your notes and pulling answers from memory) — that slight healthy effort is what tells your brain to lock the pathway in!'
  },
  {
    levelId: 5,
    primary: ['system 1', 'system 2', 'fast thinking', 'slow thinking', 'kahneman', 'tversky', 'bat and ball', 'framing', 'heuristic', 'autopilot'],
    secondary: ['intuition', 'gut', 'riddle', 'deliberate', 'shortcut'],
    reply: 'Your mind runs two complementary gears: System 1 is fast, intuitive autopilot (instant for 2 + 2 or reading a smile), while System 2 is slow, deliberate detective work (needed for 17 × 24 or catching sneaky math riddles).\n\nSystem 1 isn’t the villain — it saves tons of mental energy! Wisdom is knowing when a tricky problem or emotional frame calls for tapping the brakes and waking up System 2.'
  },
  {
    levelId: 6,
    primary: ['confirmation bias', 'wason', '2-4-6', 'falsif', 'disconfirm', 'echo chamber', 'mental filter', 'motivated reasoning'],
    secondary: ['bias', 'belief', 'evidence', 'prove wrong', 'algorithm'],
    reply: 'Confirmation bias acts like a picky bouncer inside your mind: it happily waves in clues that support what you already believe while doubting or ignoring clues that challenge you.\n\nTo switch into Scientist Mode (just like beating Wason’s 2-4-6 puzzle!), actively test examples that could PROVE YOUR GUESS WRONG — asking "what evidence would change my mind?" clears blind spots fast!'
  },
  {
    levelId: 7,
    primary: ['habit', 'habit loop', 'cue', 'routine', 'reward', 'dopamine', 'willpower', 'friction', 'graybiel'],
    secondary: ['craving', 'automatic', 'trigger', 'environment', 'scroll'],
    reply: 'Every habit runs on a 3-gear loop: a Cue (trigger) sparks a Routine (automatic action) to earn a Reward (payoff). Once wired, dopamine spikes right at the Cue — creating craving before willpower even wakes up!\n\nThat is why designing your environment beats brute willpower: keep the Cue and Reward, swap in a healthier Routine, make good cues super visible, and add tiny friction to distractions!'
  },
  {
    levelId: 8,
    primary: ['stress', 'yerkes', 'dodson', 'inverted-u', 'arousal', 'amygdala', 'prefrontal', 'reframe', 'reappraisal', 'exhale', 'breathing'],
    secondary: ['nervous', 'anxious', 'panic', 'butterflies', 'flow', 'pressure'],
    reply: 'Stress isn’t purely good or bad — the Yerkes-Dodson inverted-U curve shows that zero challenge leaves us sleepy, moderate energized arousal sparks peak focus, and extreme panic triggers an amygdala alarm that temporarily crowds out prefrontal thinking.\n\nWhen pressure spikes, lengthen your exhale (like 4-second inhale, 6-second exhale) and reframe butterflies as "energy fueling my focus" to steer straight back into the Peak Flow zone!'
  },
  {
    levelId: 9,
    primary: ['growth mindset', 'fixed mindset', 'neuroplasticity', 'plasticity', 'myelin', 'synapse', 'dweck', 'hebb', 'not yet'],
    secondary: ['rewire', 'mistake', 'neurons', 'practice', 'pathway', 'strategy'],
    reply: 'Neuroplasticity means your brain physically reshapes itself across your entire life — neurons that fire together wire together, and practiced pathways get wrapped in myelin so signals zip faster!\n\nTrue growth mindset isn’t just "trying harder" with a stuck method: it pairs the power of "not YET" with honest feedback, error reflection, and testing fresh strategies!'
  },
  {
    levelId: 10,
    primary: ['empathy', 'perspective', 'attribution', 'fundamental attribution', 'lee ross', 'social', 'curious listening'],
    secondary: ['teammate', 'judge', 'conflict', 'context', 'friend', 'misunderstand'],
    reply: 'Watch out for the Fundamental Attribution Error: when WE slip up (like running late), we blame the situation ("wild traffic!"), yet when SOMEONE ELSE slips up, our brain jumps to blaming their personality!\n\nPerspective-taking flips that script: pause to ask what invisible pressures someone might be carrying, and lead with curious questions — you can understand another person’s lens deeply while still staying true to your own voice.'
  }
];

function findBestPsychologyTopicReply(prompt, activeLevelId) {
  const lower = prompt.toLowerCase();
  let best = null;
  let bestScore = 0;

  for (const topic of PSYCHOLOGY_TOPICS) {
    let primaryHits = 0;
    let secondaryHits = 0;
    for (const kw of topic.primary) {
      if (lower.includes(kw)) primaryHits += 1;
    }
    for (const kw of topic.secondary) {
      if (lower.includes(kw)) secondaryHits += 1;
    }
    let score = primaryHits * 3 + secondaryHits;
    if (score > 0 && topic.levelId === activeLevelId) score += 1.5;
    if (score > bestScore) {
      bestScore = score;
      best = { ...topic, primaryHits, secondaryHits, score };
    }
  }
  return bestScore > 0 ? best : null;
}

function adaptReplyForGrade(rawReply, gradeLevel, levelId) {
  const parts = String(rawReply || '').split('\n\n');
  const p1 = parts[0] || rawReply;
  const lv = levelId ? getPsychologyLevelById(levelId) : null;
  const briefs = lv && lv.gradeBriefs ? lv.gradeBriefs : null;

  if (gradeLevel === 'explorer') {
    if (briefs && briefs.explorer) {
      return `${p1}\n\nExplorer takeaway: ${briefs.explorer}`;
    }
    return `${p1}\n\n${parts[1] || 'Try spotting this cool brain trick in real life today!'}`;
  }
  if (gradeLevel === 'voyager') {
    if (briefs && briefs.voyager) {
      return `${p1}\n\nMind mechanism check: ${briefs.voyager}`;
    }
    return `${p1}\n\n${parts[1] || 'Notice how this mechanism shapes everyday choices!'}`;
  }
  if (gradeLevel === 'scholar' && briefs && briefs.scholar) {
    return `${p1}\n\nScholar lens: ${briefs.scholar}`;
  }
  return parts.slice(0, 2).join('\n\n');
}

function buildPsychologyQuizHint(prompt, context) {
  const lowerPrompt = prompt.toLowerCase();
  const combined = `${context.quizQuestion || ''} ${prompt}`.toLowerCase();
  const activeLevelId = Number(context.levelId) || 0;
  const askedDirectAnswer = /\b(tell me the answer|just give|which option|is it a|is it b|is it c|what is the answer|answer please)\b/.test(lowerPrompt);

  const orderedRules = activeLevelId
    ? [
        ...PSYCHOLOGY_QUIZ_NUDGE_RULES.filter((r) => r.levelId === activeLevelId),
        ...PSYCHOLOGY_QUIZ_NUDGE_RULES.filter((r) => r.levelId !== activeLevelId)
      ]
    : PSYCHOLOGY_QUIZ_NUDGE_RULES;

  let nudge = null;
  for (const rule of orderedRules) {
    if (rule.match.some((kw) => combined.includes(kw))) {
      nudge = rule.reply;
      break;
    }
  }

  if (!nudge) {
    nudge = PSYCHOLOGY_QUIZ_FALLBACK[activeLevelId] ||
      'Zoom out to the core brain mechanism: what shortcut or constraint is the mind working with here, and which option matches how that mechanism actually behaves?\n\nEliminate any choice that treats the brain like an unchangeable machine — which option clicks now?';
  }

  if (askedDirectAnswer) {
    const firstPara = nudge.split('\n\n')[0];
    return `I won’t spoil your aha-moment by handing over the letter — you’re one clue away! Here is the key psychology nudge:\n\n${firstPara}`;
  }
  return nudge;
}

function buildCodexDecodeReply(prompt, context) {
  const activeLevelId = Number(context.levelId) || 0;
  const level = activeLevelId ? getPsychologyLevelById(activeLevelId) : null;
  const topicMatch = findBestPsychologyTopicReply(prompt, activeLevelId);
  if (topicMatch) {
    return adaptReplyForGrade(topicMatch.reply, context.gradeLevel, topicMatch.levelId);
  }
  if (level && level.formula) {
    return `Mind Codex Mechanism for Lab ${level.id} (${level.title}): ${level.formula.eq}. ${level.formula.plain}\n\nWhat-If thought experiment: ${level.formula.whatIf}`;
  }
  return 'Every concept in SYNAPSE unlocks part of your brain’s operating manual: a core Signal or Shortcut drives how we perceive, remember, decide, or connect!\n\nAsk me about optical illusions, selective attention, chunking, spaced recall, System 1 vs. 2, confirmation bias, habit loops, stress curves, neuroplasticity, or empathy.';
}

function countTotalStars(stars) {
  if (!stars || typeof stars !== 'object') return 0;
  return Object.values(stars).reduce((acc, v) => acc + (Number(v) || 0), 0);
}

export function getPsychologyOfflineNovaReply(userText, context = {}) {
  const cleanPrompt = String(userText || '').trim();
  const lower = cleanPrompt.toLowerCase();
  const levelId = Number(context.levelId) || 0;
  const stage = Number(context.stage) || 0;
  const gradeLevel = context.gradeLevel || 'navigator';
  const band = getBand(gradeLevel);
  const level = levelId ? getPsychologyLevelById(levelId) : null;

  // 1. Stage 3 Quiz Mode: Strictly spoiler-free Socratic nudges!
  if (stage === 3) {
    return buildPsychologyQuizHint(cleanPrompt, context);
  }

  // 2. Stage 2 Live 3D Mind Lab Coaching
  const asksLabHelp = /\b(hint|stuck|help|mission|slider|how do i|what do i|beat|complete|target|star|lab|scene|try|next)\b/.test(lower);
  if (stage === 2 && levelId && PSYCHOLOGY_LAB_COACH[levelId] && (asksLabHelp || cleanPrompt.length < 18)) {
    const liveNote = context.labState ? `Checking your live Mind Lab (${context.labState}): ` : '';
    const parts = PSYCHOLOGY_LAB_COACH[levelId].split('\n\n');
    return `${liveNote}${parts[0]}\n\n${parts[1] || 'Tweak one control at a time and watch how the mind model responds!'}`;
  }

  // 3. Mind Codex / Mechanism Decoding
  if (/\b(codex|mechanism|decode|what if|key signals|formula|explain this lab)\b/.test(lower)) {
    return buildCodexDecodeReply(cleanPrompt, context);
  }

  // 4. High-Confidence Primary Psychology Topic Match (checked before generic study tips)
  const topicMatch = findBestPsychologyTopicReply(cleanPrompt, levelId);
  const explicitStudyAsk = /\b(study tip|study tips|how do i study|how to learn|remember better|study smarter|homework)\b/.test(lower);
  if (topicMatch && topicMatch.primaryHits > 0 && !explicitStudyAsk) {
    return adaptReplyForGrade(topicMatch.reply, gradeLevel, topicMatch.levelId);
  }

  // 5. Grade-Adapted Learning & Study Strategy Coaching
  if (/\b(study tip|study tips|how do i study|how to learn|remember better|study smarter|confus[a-z]*|study|homework)\b/.test(lower)) {
    return band.study;
  }

  // 6. Secondary / General Topic Matching across all 10 Psychology Labs
  if (topicMatch) {
    return adaptReplyForGrade(topicMatch.reply, gradeLevel, topicMatch.levelId);
  }

  // 7. Warm Greetings / Thanks / Who is Coach Nova
  if (/^(hi|hey|hello|yo|sup|good morning|good evening|thanks|thank you|thx)\b/.test(lower) || /\bwho are you\b/.test(lower)) {
    const earned = countTotalStars(context.stars);
    const starNote = earned > 0 ? `You’ve already charted ${earned} stars across SYNAPSE — awesome curiosity!` : 'Ready to explore the operating manual of the human mind together!';
    const invite = level
      ? `Want a crisp breakdown of Lab ${level.id} (${level.title}), or a live tip for its 3D Mind Lab?`
      : 'Ask me about optical illusions, attention spotlights, working memory chunking, the forgetting curve, fast vs. slow thinking, confirmation bias, habit loops, stress flow, neuroplasticity, or empathy!';
    return `Hey! I’m Coach Nova, your Psychology & How We Think guide. ${starNote}\n\n${invite}`;
  }

  // 8. Context-Aware Active Lab Fallback
  if (level) {
    if (stage === 2 && PSYCHOLOGY_LAB_COACH[level.id]) {
      const livePrefix = context.labState ? `Right now your 3D Mind Lab reads ${context.labState}. ` : '';
      return `${livePrefix}${PSYCHOLOGY_LAB_COACH[level.id]}`;
    }
    const brief = (level.gradeBriefs && level.gradeBriefs[gradeLevel]) || level.formula.plain;
    return `${band.opener} In Lab ${level.id} (${level.title}), ${brief}\n\nWatch out for a common myth too — ${level.commonTrap.truth} ${band.nudge}`;
  }

  // 9. Global Grade-Aware Fallback
  const goalLine = context.goal ? `We’re charting an exciting path toward your goal ("${context.goal}")!` : 'Exploring how your own mind works is one of the coolest adventures in science!';
  return `${goalLine} Ask me about any Lab in SYNAPSE — from optical illusions and working-memory chunks to System 1 vs. 2, confirmation bias, habit loops, stress curves, neuroplasticity, or social empathy.\n\n${band.nudge}`;
}
