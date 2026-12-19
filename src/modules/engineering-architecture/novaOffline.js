/**
 * FOUNDATION Offline Coach Nova — Grade-Adaptive Engineering & Architecture Mentor
 * 100% offline, Chrome 69 / Safari 15 safe (no regex lookbehinds), concise
 * (max 2 short paragraphs), first-principles physical intuition,
 * and strictly spoiler-free during Stage 3 check-ins.
 */
import { getEngLevelById } from './levels.js';

const GRADE_EXTEND = {
  explorer: {
    opener: 'Picture how this build works right in the real world:',
    nudge: 'What happens if you tweak one beam, gear, or slider in the 3D lab?',
    study: 'Engineering is all about seeing invisible forces! Pull (tension), push (compression), twist (torque), and pressure shape every bridge, bike, and skyscraper around you.\n\nWhenever a build looks tricky, trace where the weight or energy goes first — the whole design clicks right away!'
  },
  voyager: {
    opener: 'Here is the clear force-and-system intuition behind this build:',
    nudge: 'Try changing one variable at a time in the lab — what goes up and what goes down?',
    study: 'Great builders connect geometry to simple formulas: triangles stop wobbling, lever arms trade distance for force, gear ratios trade RPM for torque, and batteries balance sunny supply with night demand!\n\nAlways ask: "Where does the load go?" and "What trade-off did the engineer choose?"'
  },
  navigator: {
    opener: 'Here is the core design law powering this module:',
    nudge: 'What physical trade-off or safety margin keeps this system reliable under peak load?',
    study: 'Senior engineering intuition rests on conservation and balance: ΣF = 0 in static trusses, Work In = Work Out in machines, Supply = Demand in microgrids, and Negative Feedback in control loops.\n\nTest edge cases — buckling, resonance, trapped air, or sunset ramps — edge cases always reveal how strong a design truly is!'
  },
  scholar: {
    opener: 'Systems & mechanics lens (equilibrium, scaling & failure modes):',
    nudge: 'Which boundary condition or scaling exponent breaks this design first?',
    study: 'Deep engineering fluency links first principles to real constraints: axial stress & Euler buckling in trusses, catenary thrust lines in arches, P = τ·ω across gear trains, Bernoulli/Pascal coupling in fluids, PID anti-windup, and whole-life embodied + operational carbon.\n\nAlways inspect the failure mode first — rigidity invites brittle seismic fracture, while excess gain destabilizes feedback loops!'
  }
};

function getBand(gradeLevel) {
  return GRADE_EXTEND[gradeLevel] || GRADE_EXTEND.navigator;
}

const ENG_LAB_COACH = {
  1: 'Test the load slider and diagonal bracing in the 3D Truss Lab! Notice how an unbraced square shears sideways while triangles lock rigid by splitting the load into top compression and bottom tension.\n\nWatch Stress (σ = F / A) — wider cross-section or triangulated load paths keep every bar cleanly in the safe zone!',
  2: 'Compare the curved arch and anchored cantilever in the 3D Shell & Span Lab! Increase arch rise or abutment support to see outward thrust stay safely grounded.\n\nOn the cantilever, lengthen the overhang and watch the bending moment (M = F · d) spike right at the fixed wall root!',
  3: 'Slide the fulcrum and toggle pulley strands in the 3D Machine Rig Lab! Notice that a longer effort arm or extra movable rope strands slash the pull force needed — while multiplying how far your hand must pull.\n\nCheck Work In vs. Work Out: force drops, distance climbs, energy stays conserved!',
  4: 'Swap driver and driven gear teeth in the 3D Gearbox Lab! A small gear spinning a larger gear raises Gear Ratio (R = Driven ÷ Driver), multiplying twisting torque while slowing RPM proportionally.\n\nTry stacking a compound stage to hit high hill-climbing torque in a compact frame!',
  5: 'Balance sunny solar generation, battery storage, and neighborhood load across 24 hours in the 3D Microgrid Lab! Soak up midday surplus (kW) into stored battery energy (kWh) so lights survive after sunset.\n\nTest Island Mode during a storm outage to verify continuous 100% uptime!',
  6: 'Narrow the pipe diameter and scale piston areas in the 3D Fluid Lab! Watch Continuity (A₁v₁ = A₂v₂) shoot flow faster through tight necks.\n\nOn the hydraulic press, push the narrow piston gently and watch equal pressure P multiply force cleanly on the wide output piston!',
  7: 'Tune the P, I, and D sliders in the 3D Control Lab! Proportional (P) gives fast push, Integral (I) erases lingering steady drift, and Derivative (D) taps the brakes to stop overshoot.\n\nAim for a crisp rise that settles calmly on the target line with zero endless bouncing!',
  8: 'Dial roof overhang depth, insulation R-value, and thermal mass in the 3D Solar Habitat Lab! Notice how a well-sized overhang blocks steep summer sun yet lets low winter rays heat the floor.\n\nBump up R-value to watch heat loss Q = (A · ΔT) / R drop cleanly in half!',
  9: 'Switch on base isolation pads and tune the hanging Tuned Mass Damper against shaking quake waves in the 3D Seismic Lab! Compare rigid whiplash against smooth isolated glide.\n\nWatch peak floor drift flatten dramatically when you dodge resonance and let the damper swing opposite to the sway!',
  10: 'Allocate your constrained city budget across Clean Energy, Transit, Water/Shade, and Resilience in the 3D Masterplan Lab! Avoid dumping 100% into a single pillar.\n\nChase co-benefits — green roofs and shaded transit lift multiple sustainability meters together!'
};

const ENG_QUIZ_FALLBACK = {
  1: 'Separate pulling Tension from squeezing Compression, remember triangles lock rigid, and compute Stress = Force ÷ Area (σ = F / A)!',
  2: 'Arches turn downward weight into outward compression, dome tension rings stop spreading, and cantilever bending moment M = F · d peaks right at the root!',
  3: 'Count supporting upward strands for pulley MA, divide effort arm by load arm for levers, and check Work = Force × Distance!',
  4: 'Gear Ratio R = Driven Teeth ÷ Driver Teeth — R > 1 boosts torque and slows RPM inversely, and compound stages multiply together!',
  5: 'Separate Power flow rate (kW) from stored Energy (kWh = kW × h), and remember inverter efficiency scales usable output energy!',
  6: 'Use Continuity (A₁v₁ = A₂v₂) for pipes, Pascal’s Law (F₁/A₁ = F₂/A₂) for hydraulic lifts, and P = ρgh for elevated water towers!',
  7: 'Error = Target − Measured! P reacts to now, I clears steady past drift, D brakes fast overshoots, and negative feedback restores stability!',
  8: 'High summer sun vs. low winter sun sets overhang geometry; thermal mass buffers day/night swings; doubling R-value halves heat loss!',
  9: 'Base isolators uncouple ground shaking, TMDs swing opposite to cancel sway, and natural period T = 2π√(m / k) grows longer when stiffness k drops!',
  10: 'Look for coupled co-benefits (shade + stormwater + cooling) and balanced investments across energy, transit, water, and resilience!'
};

const ENG_QUIZ_NUDGE_RULES = [
  {
    levelId: 1,
    match: ['100,000', '0.002', 'stress'],
    reply: 'Use σ = F / A directly: divide 100,000 N by 0.002 m²!\n\nHelpful trick: dividing by 0.002 is the exact same as multiplying by 500.'
  },
  {
    levelId: 2,
    match: ['6,000', '2.5', 'moment'],
    reply: 'Cantilever bending moment right at the anchor is M = F × d!\n\nMultiply the planter force (6,000 N) by its distance from the wall (2.5 m).'
  },
  {
    levelId: 3,
    match: ['600 n', '1,200', '1,500', 'efficiency'],
    reply: 'Efficiency compares useful work you got OUT against total work you put IN!\n\nDivide 1,200 J by 1,500 J and convert the decimal to a percentage.'
  },
  {
    levelId: 4,
    match: ['600 rpm', '5:1', '4 n'],
    reply: 'Keep rotational power balanced across the 5:1 reduction!\n\nOutput RPM drops by a factor of 5, while output torque multiplies by a factor of 5.'
  },
  {
    levelId: 5,
    match: ['40 kwh', '90%', '5 kw'],
    reply: 'First find how much usable AC energy survives the 90% efficient inverter (40 × 0.90)!\n\nThen divide those usable kWh by the 5 kW neighborhood draw.'
  },
  {
    levelId: 6,
    match: ['80 n', '2 cm', '20 cm'],
    reply: 'Pascal’s Law keeps pressure P = F / A identical on both pistons!\n\nFind how many times wider the output piston is (20 ÷ 2), then multiply the input force by that same factor.'
  },
  {
    levelId: 8,
    match: ['1,200 w', 'double', 'r-value'],
    reply: 'Look closely at Q = (A · ΔT) / R — where does R-value sit in the fraction?\n\nSince R is in the denominator, doubling R divides heat loss by 2!'
  },
  {
    levelId: 9,
    match: ['k/4', '4× more flexible', 'natural sway period'],
    reply: 'Substitute k/4 into T = 2π · √(m / k)!\n\nDividing by k/4 puts a 4 inside the square root — take √4 to see how T scales.'
  }
];

const ENG_TOPIC_REPLIES = [
  {
    levelId: 1,
    primary: ['truss', 'tension', 'compression', 'triangle', 'bridge', 'buckling', 'stress'],
    secondary: ['beam', 'span', 'load', 'steel', 'concrete'],
    reply: 'Every truss bridge turns downward weight into a clean team effort: top chords squeeze in **compression**, bottom chords pull in **tension**, and diagonal webs lock every bay into rigid triangles.\n\nBecause triangles cannot fold sideways without changing bar length, trusses carry huge loads using far less material than solid beams!'
  },
  {
    levelId: 2,
    primary: ['arch', 'dome', 'cantilever', 'keystone', 'abutment', 'overhang', 'catenary'],
    secondary: ['vault', 'pantheon', 'bending', 'moment'],
    reply: 'Arches curve vertical gravity into pure **compression** squeezing stones tightly together — while heavy side abutments (or dome tension rings) stop outward thrust from splaying apart!\n\nCantilevers flip the game by anchoring firmly at just one end, putting peak bending moment M = F · d right at the root with tension on top and compression below.'
  },
  {
    levelId: 3,
    primary: ['lever', 'pulley', 'fulcrum', 'mechanical advantage', 'block and tackle'],
    secondary: ['work', 'rope', 'efficiency', 'friction'],
    reply: 'Simple machines trade **distance for force** — they never create free energy! Double the effort arm on a lever or add supporting upward pulley strands, and your pull force drops in half while pull distance doubles.\n\nIdeal Work In = Work Out (F · d), and real machines lose a small share to bearing friction.'
  },
  {
    levelId: 4,
    primary: ['gear', 'torque', 'rpm', 'ratio', 'compound', 'overdrive', 'idler'],
    secondary: ['teeth', 'transmission', 'motor', 'bike'],
    reply: 'Gear Ratio equals **Driven Teeth ÷ Driver Teeth**! When a small gear drives a big gear (R > 1), speed drops to 1/R while twisting torque multiplies by R — perfect for climbing hills or heavy robotics.\n\nStacking two stages multiplies ratios (4:1 × 4:1 = 16:1), while an idler gear only flips spin direction!'
  },
  {
    levelId: 5,
    primary: ['microgrid', 'solar', 'battery', 'kwh', 'island mode', 'duck curve', 'inverter'],
    secondary: ['grid', 'power', 'energy', 'blackout', 'storage'],
    reply: 'A solar microgrid balances sunny generation, storage, and demand second by second! **Power (kW)** is the instantaneous flow rate; **Energy (kWh)** is the total amount saved or used over time (kW × hours).\n\nDuring grid outages, Island Mode disconnects cleanly so solar + batteries keep critical loads powered.'
  },
  {
    levelId: 6,
    primary: ['hydraulic', 'pascal', 'bernoulli', 'continuity', 'fluid', 'piston', 'water tower'],
    secondary: ['pipe', 'pressure', 'flow', 'brake', 'incompressible'],
    reply: 'Sealed liquids unlock two superpowers: **Continuity (A₁v₁ = A₂v₂)** speeds flow through narrow necks, while **Pascal’s Law (F₁/A₁ = F₂/A₂)** spreads pressure equally so a wide output piston lifts dramatically more weight!\n\nWater towers use height h in P = ρ · g · h to deliver steady gravity pressure automatically.'
  },
  {
    levelId: 7,
    primary: ['pid', 'feedback', 'control', 'overshoot', 'setpoint', 'derivative', 'integral', 'proportional'],
    secondary: ['sensor', 'loop', 'damping', 'drone', 'thermostat'],
    reply: 'Closed-loop feedback constantly measures **Error = Target − Measured** and nudges it back toward zero! **P** pushes on current error, **I** clears lingering past drift, and **D** taps the brakes before overshooting.\n\nNegative feedback keeps rockets, drones, and thermostats calm — positive feedback amplifies wobbles!'
  },
  {
    levelId: 8,
    primary: ['passive solar', 'thermal mass', 'r-value', 'overhang', 'stack ventilation', 'insulation'],
    secondary: ['heat', 'window', 'summer', 'winter', 'comfort', 'hrv'],
    reply: 'Passive solar architecture uses Earth’s seasonal sun angles: one calculated roof overhang blocks steep summer sun yet lets low winter sun warm dense **thermal mass** floors inside!\n\nPair that with high **R-value** insulation (Q = A·ΔT / R) and stack ventilation to stay comfortable year-round using minimal energy.'
  },
  {
    levelId: 9,
    primary: ['earthquake', 'seismic', 'base isolation', 'damper', 'tmd', 'resonance', 'ductility'],
    secondary: ['tower', 'skyscraper', 'sway', 'taipei', 'period'],
    reply: 'Earthquake-resilient towers survive sideways ground motion by working with physics instead of brute rigidity! **Base isolators** let bedrock slide beneath while the tower glides gently, and **Tuned Mass Dampers** swing opposite to cancel sway.\n\nTuning natural period T = 2π√(m/k) keeps buildings safely out of destructive resonance!'
  },
  {
    levelId: 10,
    primary: ['masterplan', 'sustainable', 'heat island', 'co-benefit', 'urban', 'embodied carbon', 'transit'],
    secondary: ['city', 'parks', 'green roof', 'budget', 'walkable'],
    reply: 'Great cities behave like coupled living systems! Compact walkable blocks, shaded stormwater parks, green roofs, and solar microgrids unlock **co-benefits** — cooling heat islands, cutting emissions, and preventing floods simultaneously.\n\nUnder a fixed budget, balanced investments outperform single-tech bets every time!'
  }
];

function findBestEngTopicReply(prompt, activeLevelId) {
  const lower = String(prompt || '').toLowerCase();
  let best = null;
  let bestScore = 0;

  for (let i = 0; i < ENG_TOPIC_REPLIES.length; i += 1) {
    const entry = ENG_TOPIC_REPLIES[i];
    let primaryHits = 0;
    let secondaryHits = 0;

    for (let p = 0; p < entry.primary.length; p += 1) {
      if (lower.indexOf(entry.primary[p]) !== -1) primaryHits += 1;
    }
    for (let s = 0; s < entry.secondary.length; s += 1) {
      if (lower.indexOf(entry.secondary[s]) !== -1) secondaryHits += 1;
    }

    const score = primaryHits * 4 + secondaryHits + (entry.levelId === activeLevelId && (primaryHits + secondaryHits) > 0 ? 1.5 : 0);
    if (score > bestScore && (primaryHits > 0 || secondaryHits >= 2)) {
      bestScore = score;
      best = { reply: entry.reply, levelId: entry.levelId, primaryHits };
    }
  }
  return best;
}

function adaptReplyForGrade(reply, gradeLevel, levelId) {
  if (gradeLevel === 'explorer') {
    return `${reply}\n\nExplorer tip: Try changing just one slider inside Build ${levelId || ''} and watch the arrows jump!`;
  }
  if (gradeLevel === 'scholar') {
    return `${reply}\n\nScholar angle: Check the governing scaling law and ask which failure mode (buckling, resonance, losses, or windup) dominates first.`;
  }
  return reply;
}

function buildEngQuizHint(prompt, context) {
  const lower = String(prompt || '').toLowerCase();
  const levelId = Number(context.levelId) || 0;
  const askedDirectAnswer = /\b(answer|letter|which option|option a|option b|option c|just tell me|give me)\b/.test(lower);

  let nudge = '';
  for (let i = 0; i < ENG_QUIZ_NUDGE_RULES.length; i += 1) {
    const rule = ENG_QUIZ_NUDGE_RULES[i];
    if (levelId && rule.levelId !== levelId) continue;
    for (let m = 0; m < rule.match.length; m += 1) {
      if (lower.indexOf(rule.match[m]) !== -1) {
        nudge = rule.reply;
        break;
      }
    }
    if (nudge) break;
  }

  if (!nudge) {
    nudge = ENG_QUIZ_FALLBACK[levelId] || 'Trace the force path, check your units, and test which physical law keeps the system balanced!';
  }

  if (askedDirectAnswer) {
    const firstPara = nudge.split('\n\n')[0];
    return `I won’t spoil your lightbulb moment by handing over the letter — you’re one clue away! Here is the key engineering nudge:\n\n${firstPara}`;
  }
  return nudge;
}

function buildDesignLawDecodeReply(prompt, context) {
  const activeLevelId = Number(context.levelId) || 0;
  const level = activeLevelId ? getEngLevelById(activeLevelId) : null;
  const topicMatch = findBestEngTopicReply(prompt, activeLevelId);
  if (topicMatch) {
    return adaptReplyForGrade(topicMatch.reply, context.gradeLevel, topicMatch.levelId);
  }
  if (level && level.formula) {
    return `Design Law for Build ${level.id} (${level.title}): ${level.formula.eq}. ${level.formula.plain}\n\nWhat-If insight: ${level.formula.whatIf}`;
  }
  return 'Every landmark bridge, machine, microgrid, and city stands on clear, inspectable physics — equilibrium, energy balance, fluid pressure, feedback damping, and human-centered geometry!\n\nAsk me about any Build in FOUNDATION to decode its Design Law.';
}

function countTotalStars(stars) {
  if (!stars || typeof stars !== 'object') return 0;
  return Object.values(stars).reduce((acc, v) => acc + (Number(v) || 0), 0);
}

export function getEngOfflineNovaReply(userText, context = {}) {
  const cleanPrompt = String(userText || '').trim();
  const lower = cleanPrompt.toLowerCase();
  const levelId = Number(context.levelId) || 0;
  const stage = Number(context.stage) || 0;
  const gradeLevel = context.gradeLevel || 'navigator';
  const band = getBand(gradeLevel);
  const level = levelId ? getEngLevelById(levelId) : null;

  // 1. Stage 3 Quiz Mode: Strictly spoiler-free Socratic nudges!
  if (stage === 3) {
    return buildEngQuizHint(cleanPrompt, context);
  }

  // 2. Stage 2 Live 3D Build Lab Coaching
  const asksLabHelp = /\b(hint|stuck|help|mission|slider|how do i|what do i|beat|complete|target|star|lab|scene|try|next)\b/.test(lower);
  if (stage === 2 && levelId && ENG_LAB_COACH[levelId] && (asksLabHelp || cleanPrompt.length < 18)) {
    const liveNote = context.labState ? `Checking your live 3D Build Lab (${context.labState}): ` : '';
    const parts = ENG_LAB_COACH[levelId].split('\n\n');
    return `${liveNote}${parts[0]}\n\n${parts[1] || 'Tweak one slider at a time and watch how the structure responds!'}`;
  }

  // 3. Design Law / Blueprint Codex Decoding
  if (/\b(design law|codex|decode|what if|key forces|formula|blueprint)\b/.test(lower)) {
    return buildDesignLawDecodeReply(cleanPrompt, context);
  }

  // 4. High-Confidence Primary Engineering Topic Match
  const topicMatch = findBestEngTopicReply(cleanPrompt, levelId);
  const explicitStudyAsk = /\b(study tip|study tips|how do i study|practice|learn faster|remember)\b/.test(lower);
  if (topicMatch && topicMatch.primaryHits > 0 && !explicitStudyAsk) {
    return adaptReplyForGrade(topicMatch.reply, gradeLevel, topicMatch.levelId);
  }

  // 5. Grade-Adapted Study Coaching
  if (/\b(study tip|study tips|how do i study|confus[a-z]*|memoriz[a-z]*|study|homework|understand engineering)\b/.test(lower)) {
    return band.study;
  }

  // 6. Secondary Topic Matching
  if (topicMatch) {
    return adaptReplyForGrade(topicMatch.reply, gradeLevel, topicMatch.levelId);
  }

  // 7. Warm Greetings
  if (/^(hi|hey|hello|yo|sup|good morning|good evening|thanks|thank you|thx)\b/.test(lower) || /\bwho are you\b/.test(lower)) {
    const earned = countTotalStars(context.stars);
    const starNote = earned > 0
      ? `You’ve already charted ${earned} stars across FOUNDATION — awesome engineering momentum!`
      : 'Ready to explore how forces, machines, microgrids, and cities come together!';
    const invite = level
      ? `Want an intuitive breakdown for Build ${level.id} (${level.title}), or a live walkthrough of its 3D Build Lab?`
      : 'Ask me about trusses, arches & cantilevers, levers & pulleys, gear ratios, solar microgrids, hydraulics, PID control, passive solar homes, earthquake dampers, or sustainable cities!';
    return `Hey! I’m Coach Nova, your Engineering & Architecture guide. ${starNote}\n\n${invite}`;
  }

  // 8. Active Module Fallback
  if (level) {
    if (stage === 2 && ENG_LAB_COACH[level.id]) {
      const livePrefix = context.labState ? `Right now your 3D Build Lab reads ${context.labState}. ` : '';
      return `${livePrefix}${ENG_LAB_COACH[level.id]}`;
    }
    const brief = (level.gradeBriefs && level.gradeBriefs[gradeLevel]) || level.formula.plain;
    return `${band.opener} In Build ${level.id} (${level.title}), ${brief}\n\nWatch out for a common myth too — ${level.commonTrap.truth} ${band.nudge}`;
  }

  // 9. Global Fallback
  const goalLine = context.goal
    ? `We’re building awesome momentum toward your goal ("${context.goal}")!`
    : 'Engineering & Architecture turn simple physical laws into safe, sustainable spaces for people!';
  return `${goalLine} Ask me about any Build in FOUNDATION — from trusses and gears to solar microgrids, PID loops, seismic towers, and sustainable city masterplans.\n\n${band.nudge}`;
}
