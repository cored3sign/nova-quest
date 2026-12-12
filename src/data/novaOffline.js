/**
 * KINETIC Offline Coach Nova — Grade-Adaptive Socratic Physics Intuition Engine
 * Works 100% offline with zero API key required. Chrome 69 / Safari 15 safe
 * (no regex lookbehinds), concise (max 2 short paragraphs), warm, analogy-rich,
 * grade-adapted across Explorer/Voyager/Navigator/Scholar, and strictly
 * spoiler-free during Stage 3 quizzes.
 */
import { getLevelById } from './levels.js';
import { PHYSICS_GRADE_BRIEFS } from '../modules/physics/gradeBriefs.js';

const GRADE_EXTEND = {
  explorer: {
    opener: 'Picture yourself stepping right into that physics adventure:',
    nudge: 'What do you predict happens if you tweak just one thing in your head?',
    study: 'Great physics explorers never just memorize scary symbols — they turn every idea into a clear mental movie: WHAT is pushing, WHICH way does it move, and WHAT happens if you double or zero one piece?\n\nTry explaining a level out loud in 3 everyday sentences like you’re teaching a friend — once the picture clicks, the science is already yours!'
  },
  voyager: {
    opener: 'Follow the cause-and-effect chain here:',
    nudge: 'What changes first if you double or shrink one variable in that setup?',
    study: 'To level up in middle-school physics, trade blind formula hunting for crisp cause-and-effect! First sketch the scene with arrows, check your metric units, and predict whether the result should grow bigger or smaller.\n\nWhenever you spot an equation, ask: "What sits on top (bigger = bigger) and what sits on the bottom (bigger = smaller)?" That habit makes science feel natural!'
  },
  navigator: {
    opener: 'Here is the core intuition behind this principle:',
    nudge: 'Want to test a "What If" extreme case together?',
    study: 'Here is the real secret that turns a Physics B into an A: never start by hunting for a formula! First sketch the scene (even a 5-second doodle with arrows), convert units into base SI (m, kg, s), and predict in plain English whether the answer should get bigger or smaller.\n\nThen test extreme cases in your head — "What if mass doubled? What if friction were zero?" That habit catches 90% of trick exam questions before you even touch a calculator!'
  },
  scholar: {
    opener: 'Analytical lens (scaling, limits & conservation):',
    nudge: 'How does dimensional analysis or a limiting case (θ → 0°/90°, drag → 0) verify that relation?',
    study: 'For Honors/AP Physics synthesis, solve symbolically FIRST before touching numbers: check dimensional homogeneity, test limiting cases (θ → 0°, θ → 90°, or friction → 0), and check which conservation laws hold versus where non-conservative work enters.\n\nTracking scaling exponents (v² in KE and centripetal force, I² in Joule heating, 1/r² in gravity) lets you crack multi-step analytical problems cleanly!'
  }
};

function getBand(gradeLevel) {
  return GRADE_EXTEND[gradeLevel] || GRADE_EXTEND.navigator;
}

const LEVEL_LAB_COACH = {
  1: 'In the Scale Chamber, slide all the way down to 1 mm and all the way up to 1 km to feel how clean powers of 10 really are. Notice how every jump shifts the decimal by 3 places — zero messy fractions!\n\nWatch how the object size morphs across six orders of magnitude while the meter stays your calm anchor in the middle.',
  2: 'Think of the sled as a tug-of-war: Net Force is simply Right Pull minus Left Pull. To hit the mission, make the right-side force at least 100 N stronger than the left side!\n\nOnce F_net turns positive, watch the sled accelerate toward the emerald flag — remember, only an UNBALANCED force changes velocity.',
  3: 'Remember that horizontal glide and vertical drop are two separate worlds! Too steep sends the shot sky-high but short; too flat hits the ground too soon — try starting near 45° and fine-tuning launch speed until the trajectory arc drops right into the glowing Target Ring.\n\nIf you overshoot, dial speed down a notch or tilt slightly steeper; if you fall short, bump speed up!',
  4: 'On a 25° glass ramp, gravity splits into a pull pressing INTO the glass (balanced by Normal Force) and a downhill pull trying to slide the 5 kg block downward (about 20.7 N). Tune your Applied Push up the ramp until the net force arrow nearly vanishes (|F_net| < 2 N)!\n\nWhen all arrows balance out to Equilibrium, watch the block hold completely steady on the slope.',
  5: 'Load the pendulum with lots of stored Potential Energy first: pull the release angle to 60° or higher, switch Air Drag ON, and hit Release! Watch the violet PE bar trade smoothly into cyan KE at the bottom while coral Heat climbs each swing.\n\nKeep your eye on the Total Energy ceiling — even as the swing slows down, PE + KE + Heat never loses a single Joule!',
  6: 'Slide Elasticity all the way down to 0% (Sticky / Perfectly Inelastic) and launch the collision! When the spheres lock together into one heavier combined chunk, their speed drops — yet check the Total Momentum readout before and after.\n\nEven though some kinetic energy becomes sound and warmth on impact, mass × velocity stays locked to the decimal!',
  7: 'Crank the Frequency slider up to 3.0 Hz or higher and watch the crests pack tighter together (shorter λ at the same wave speed). Then switch into Standing Wave mode to watch the reflected wave sync up and freeze the crimson Nodes completely still!\n\nNotice how the Antinodes swing wildly right between those motionless Nodes — that is how guitar strings make clean musical notes.',
  8: 'Use Ohm’s Law as your steering wheel: I = V ÷ R. Pick any Voltage and Resistance pair whose ratio equals 2.0 A (for example, 6 V with 3 Ω, or 10 V with 5 Ω), while keeping Power (P = V × I) in the safe green zone so the resistor doesn’t overheat!\n\nNotice what happens if you lower Resistance too far — current surges fast and thermal glow spikes.',
  9: 'Switch the prism medium to Glass (n = 1.5) or Diamond (n = 2.42) so the beam is trying to escape from a slower material into faster Air. Slowly increase the incidence angle from the Normal until the refracted ray skims the surface and snaps cleanly back inside!\n\nDiamond has a tiny Critical Angle (~24°), so it triggers 100% Total Internal Reflection much earlier than Glass (~42°).',
  10: 'Imagine Newton’s mountaintop cannon: too slow and gravity pulls your satellite down into the planet; too fast and it whips away on an escape path. Dial the Launch Speed right near the circular sweet spot (v = √(GM/r)) so your eccentricity drops below 0.12!\n\nIf your orbit stretches out like a long oval on the far side, shave a little launch speed off; if it dips too close to the surface, nudge speed slightly higher.'
};

const LEVEL_QUIZ_FALLBACK = {
  1: 'Quick intuition nudge without spoiling it: translate every prefix into a power of 10 (kilo = 1,000, milli = 1/1,000) and read the "/" symbol in units as "divided by." Which option respects base SI units first?',
  2: 'Hold onto two golden rules here: Velocity always includes DIRECTION, and balanced forces (F_net = 0 N) leave an object’s motion completely unchanged. Picture frictionless ice — what would the object naturally keep doing?',
  3: 'Split the motion in your head into two independent movies: sideways (no force, steady Vx) and up-and-down (gravity pulling at 9.8 m/s² every single instant, even at the peak). Which choice fits both movies?',
  4: 'Picture the Free-Body Diagram: Normal Force always points 90° out of the surface (shrinking to 0 on a vertical wall), and F_net = m·a means zero net force keeps whatever velocity you already have completely steady!',
  5: 'Check the energy bank account: height is PE (mgh), speed is KE (½mv² — speed is SQUARED!), and friction simply converts motion into Heat so Total Energy never shrinks. Which choice keeps the bank balanced?',
  6: 'Write down Momentum = mass × velocity BEFORE the crash, and don’t drop minus signs for leftward motion! That total stays identical after impact, whether the objects bounce or stick together.',
  7: "Keep v = f · λ right in front of you: waves carry energy while particles bob in place, higher frequency squeezes crests closer together, and look for the still-point term whose first two letters spell 'NO' — as in NO motion!",
  8: 'Picture the water-pipe loop: Voltage is the pump pressure, Resistance is the narrow bottleneck (I = V ÷ R), and Power multiplies pressure by flow (P = V × I). Which option follows that direction?',
  9: 'Remember the marching band hitting mud: higher refractive index n slows light down and pivots rays TOWARD the 90° Normal line, while escaping from high-n to low-n past the Critical Angle locks 100% of the light inside!',
  10: 'Picture Newton’s cannonball: orbiting is nonstop free-fall around a curving planet! Gravity fades by distance SQUARED (1/r²), and closer orbits feel stronger pull so they demand faster sideways speed.'
};

const SCHOLAR_QUIZ_NUDGE_RULES = [
  {
    levelId: 1,
    match: ['dimensional homogeneity', 'linear mass density'],
    reply: 'Treat unit fractions just like algebraic fractions: dividing by (kg/m) is identical to multiplying by (m/kg)!\n\nWatch which unit cancels top and bottom, then think about what stays inside the square root.'
  },
  {
    levelId: 2,
    match: ['avoid skidding', 'a_c = v² / r'],
    reply: 'Keep radius r and mass m fixed inside F_c = m·v² / r and focus purely on the exponent sitting on speed v!\n\nWhen speed doubles to 2v, what happens to (2v)²?'
  },
  {
    levelId: 3,
    match: ['sin 2θ', '30° and one at 60°'],
    reply: 'Evaluate both pieces separately: first plug 30° and 60° into sin(2θ) for range R, then compare initial upward speed v₀·sin θ to see which angle stays airborne longer!\n\nDo complementary angles share the exact same sine of double the angle?'
  },
  {
    levelId: 4,
    match: ['θ_max', 'steepest angle'],
    reply: 'Write out mg·sin(θ_max) = μ_s·mg·cos(θ_max) and spot the common factor appearing on BOTH sides of the equals sign!\n\nOnce you cancel m·g and divide by cos(θ_max), which trigonometric ratio remains?'
  },
  {
    levelId: 5,
    match: ['spontaneously cool', 'stopped pendulum'],
    reply: 'Energy conservation (First Law) checks only the total Joule count—it doesn’t forbid air from cooling down. Now invoke the Second Law of Thermodynamics!\n\nDoes turning tidy pendulum swings into random jiggling air molecules raise or lower disorder (entropy)?'
  },
  {
    levelId: 6,
    match: ['restitution e = 0', 'locking together at v/2'],
    reply: 'Compare KE_before = ½·m·v² against KE_after = ½·(2m)·(v/2)² step by step!\n\nDon’t forget BOTH changes at once: total mass doubled while velocity was cut in half and then SQUARED.'
  },
  {
    levelId: 7,
    match: ['3rd harmonic', 'l = n(λ/2)'],
    reply: 'With both string ends pinned as nodes, each harmonic integer n fits n half-wavelength arches along the string and multiplies the fundamental frequency by n!\n\nPlug n = 3 into f_n = n·f₁ and picture how many oscillating arches fit between the ends.'
  },
  {
    levelId: 8,
    match: ['transformers step', 'r_wire'],
    reply: 'Keep P = V·I constant: raising voltage by 10× cuts current I to 1/10. Now substitute (I / 10) into wire heat loss P_loss = I²·R_wire!\n\nRemember to square the 1/10 factor sitting inside I²!'
  },
  {
    levelId: 9,
    match: ['submerged in water', 'n₂ = 1.33'],
    reply: 'Compare the ratio sin(θ_c) = n₂ / n₁ for air (1.00 / 1.50) versus water (1.33 / 1.50)!\n\nAs sin(θ_c) climbs closer to 1.0, does the critical angle θ_c open wider or shrink smaller?'
  },
  {
    levelId: 10,
    match: ['specific orbital energy', 'v_circ² = gm/r'],
    reply: 'Set total specific orbital energy ε = ½·v_esc² − GM/r equal to 0 so ½·v_esc² = GM/r, then substitute GM/r = v_circ²!\n\nOnce you get v_esc² = 2·v_circ², take the square root of both sides—what factor appears?'
  }
];

const QUIZ_NUDGE_RULES = [
  {
    levelId: 1,
    match: ['millimeter', 'mm)', 'milli'],
    reply: 'Think of the word "millennium" — how many years make a millennium? The prefix "milli-" always splits one base meter into that exact same number of tiny pieces!\n\nCount how many tiny steps slide the decimal three places.'
  },
  {
    levelId: 1,
    match: ['sprinter', '100 m', 'm/s tell'],
    reply: 'Read the unit "m / s" out loud: meters PER second. In math and physics, the slash "/" is literally a built-in instruction telling you which operation connects distance and time!\n\nWhat arithmetic sign does a fraction bar represent?'
  },
  {
    levelId: 1,
    match: ['mars', 'nasa', 'orbiter', '1999'],
    reply: 'Think about the theme of Level 1: what happens when two brilliant engineering teams calculate thrust forces using two completely different measurement systems without converting?\n\nUnits are the #1 bug-catcher in real aerospace engineering!'
  },
  {
    levelId: 1,
    match: ['2.5 km', '50 s', 'train covers'],
    reply: 'Trap alert — look at the mismatched unit! The question gives kilometers (km) but asks for meters per second (m/s). Always convert km into meters FIRST (multiply by 1,000), then let m/s guide your division!\n\nOnce you turn 2.5 km into meters, divide by 50 s — which answer jumps right out?'
  },
  {
    levelId: 2,
    match: ['7,500', 'circles earth', 'velocity constant'],
    reply: 'Check the difference between Speed and Velocity! Speed only cares about the speedometer number, while Velocity cares about BOTH speed AND direction.\n\nIf you drive around a circle, is your direction staying straight or constantly turning?'
  },
  {
    levelId: 2,
    match: ['120 n', 'left pulls'],
    reply: 'Forces pointing in opposite directions fight each other, so you subtract one from the other instead of adding!\n\nWhen two equally matched teams pull opposite ways on a rope, who wins?'
  },
  {
    levelId: 2,
    match: ['soccer ball', 'grass'],
    reply: 'Compare kicking that exact same soccer ball on thick bumpy grass versus on a glassy ice rink. On ice it glides way farther — why?\n\nWhat invisible contact force pushes opposite to the ball’s sliding motion on grass?'
  },
  {
    levelId: 2,
    match: ['hockey puck', 'frictionless ice', 'zero horizontal'],
    reply: 'Careful — this is Newton’s First Law in disguise! Objects do NOT need a push to keep moving; they only need an unbalanced force to CHANGE their velocity.\n\nWith zero friction and zero horizontal net force, is there anything left to slow the puck down or speed it up?'
  },
  {
    levelId: 3,
    match: ['horizontal velocity', '(vx)'],
    reply: 'Ask one crisp question: which direction does Earth’s gravity pull — sideways or straight down?\n\nIf zero horizontal force acts on the ball while it flies (ignoring air drag), can its sideways speed Vx ever change?'
  },
  {
    levelId: 3,
    match: ['vertical acceleration', 'top peak'],
    reply: 'Aha — classic A-student checkpoint! Imagine what would happen if gravity’s acceleration actually dropped to zero at the exact moment vertical velocity hit zero.\n\nIf both speed AND downward pull were zero, would the ball ever fall back down, or stay frozen floating in the sky?'
  },
  {
    levelId: 3,
    match: ['vertical velocity', 'basketball'],
    reply: 'Freeze-frame the basketball at the absolute tip-top of its arc! Just before that instant it was moving UP (+), and just after that instant it starts moving DOWN (−).\n\nWhat number MUST a smooth velocity pass through when switching from positive to negative?'
  },
  {
    levelId: 3,
    match: ['maximum range', 'launch angle', 'flat ground'],
    reply: 'Too steep wastes speed going straight up with little forward glide; too flat hits the ground before it gets far.\n\nWhich angle splits your launch speed perfectly 50/50 between upward hang-time and forward reach?'
  },
  {
    levelId: 4,
    match: ['double the net force', 'crate', 'without changing its mass'],
    reply: 'Rearrange Newton’s Second Law to see acceleration clearly: a = F_net ÷ m. Since F_net sits right in the numerator on top, whatever multiplier hits F_net hits acceleration the exact same way!\n\nPush twice as hard on the same crate — how does its speedup respond?'
  },
  {
    levelId: 4,
    match: ['steeper', 'vertical wall'],
    reply: 'Test the extreme case — my favorite A-student trick! Tilt a ramp all the way to 90° so it becomes a straight vertical wall, and hold a block next to it.\n\nDoes a vertical wall carry ANY of the block’s weight, or does the Normal support shrink toward zero?'
  },
  {
    levelId: 4,
    match: ['strictly perpendicular', 'out of a ramp'],
    reply: 'Listen closely to the geometry word hidden in the choices: in math, there is a special word for a line sticking 90° straight out of a surface!\n\nThat green support arrow on your 3D glass ramp carries that exact name.'
  },
  {
    levelId: 4,
    match: ['20.7 n', 'already sliding', 'upward at 1 m/s'],
    reply: 'Check the net force first: 20.7 N pulling down-slope vs. 20.7 N pushing up-slope gives F_net = 0 N! Now remember: Equilibrium means ZERO ACCELERATION (no change in velocity), NOT necessarily zero speed.\n\nIf the block was already gliding upward at 1 m/s when forces balanced, what stays completely unchanged?'
  },
  {
    levelId: 5,
    match: ['doubles her speed', '5 m/s to 10', 'cyclist'],
    reply: 'Zoom in on the exponent sitting on velocity inside KE = ½·m·v²! Because speed is SQUARED, multiplying v by 2 multiplies KE by 2 × 2.\n\nThat little ² is why speeding cars need dramatically longer braking distances!'
  },
  {
    levelId: 5,
    match: ['air drag', 'mechanical energy go', 'come to rest'],
    reply: 'Remember the golden title of Level 5: Energy Never Dies! It cannot vanish or get erased — friction simply shifts organized swing motion into tiny jiggling air molecules.\n\nWhat form of energy feels warm when you rub your hands together fast?'
  },
  {
    levelId: 5,
    match: ['coaster', '200 kg', '600 kg'],
    reply: 'Try setting stored height energy equal to bottom motion energy: m·g·h = ½·m·v². Notice that mass "m" shows up once on the LEFT and once on the RIGHT!\n\nIf you divide both sides by m, does mass even stay in the equation for final speed?'
  },
  {
    levelId: 5,
    match: ['at its maximum', 'pendulum’s swing'],
    reply: 'Kinetic energy is pure motion energy (½mv²). Picture swinging on a playground swing: do you pause at the high ends, or swoosh fastest right as you whip past the bottom?\n\nFastest speed always equals highest Kinetic Energy!'
  },
  {
    levelId: 6,
    match: ['+4 m/s', '−4 m/s', '-4 m/s', 'locking together'],
    reply: 'Don’t forget direction signs! Rightward momentum is +4 kg·m/s and leftward momentum is −4 kg·m/s. Add those two signed numbers together BEFORE the crash!\n\nBecause total momentum after impact must equal that exact sum, what must their final speed be?'
  },
  {
    levelId: 6,
    match: ['2 kg sphere', 'motionless 2 kg', 'combined speed'],
    reply: 'Add up total momentum before the crash: (2 kg × 4 m/s) + (2 kg × 0 m/s) = 8 kg·m/s. After they stick, their combined mass doubles to 4 kg!\n\nWhat speed times 4 kg keeps that exact same momentum of 8 kg·m/s?'
  },
  {
    levelId: 6,
    match: ['perfectly inelastic', '0% elastic'],
    reply: 'Think of 100% elastic like super-bouncy billiard balls, and 0% elastic as the exact opposite — zero bounce whatsoever, like two train cars locking couplings together!\n\nWhat do the two objects do right after impact when bounce is 0%?'
  },
  {
    levelId: 6,
    match: ['isolated system', 'conserved even when'],
    reply: 'Kinetic energy can turn into crash sound and heat during a sticky wreck — so KE is NOT always conserved. Momentum is different: Newton’s Third Law guarantees equal-and-opposite impact impulses!\n\nDoes that make total momentum ALWAYS conserved in an isolated crash, or only sometimes?'
  },
  {
    levelId: 7,
    match: ['double frequency', 'fixed on a rope'],
    reply: 'Keep v = f · λ steady like a balanced seesaw! If the left side (wave speed v) stays locked and you double f on the right, what MUST happen to λ so f × λ stays the exact same product?\n\nPicture shaking a jump rope twice as fast — do the waves stretch wider or bunch tighter?'
  },
  {
    levelId: 7,
    match: ['actually transport', 'across a room'],
    reply: 'Picture "the wave" sweeping around a packed sports stadium! The wave travels all the way around the arena, yet do the fans run laps around the stadium or stay right in their seats?\n\nWhat travels forward while the particles stay home?'
  },
  {
    levelId: 7,
    match: ['motionless points', 'guitar string'],
    reply: "Use a quick memory trick that never fails: look for the option whose first two letters spell 'NO' — as in NO motion!\n\nThose crimson frozen dots sitting on the centerline never move up or down at all."
  },
  {
    levelId: 7,
    match: ['340 m/s', '170 hz', 'sound travels'],
    reply: 'Start from v = f · λ and solve for wavelength: λ = v ÷ f. You have wave speed 340 m/s on top and 170 cycles per second on the bottom!\n\nHow many times does 170 fit cleanly into 340?'
  },
  {
    levelId: 8,
    match: ['12 v', '6 ω', '6 ohm'],
    reply: 'Plug into Ohm’s Law: Current I = Voltage ÷ Resistance. Put the battery push (12 V) on top and the bottleneck (6 Ω) on the bottom!\n\nWhat does 12 divided by 6 give you in Amps?'
  },
  {
    levelId: 8,
    match: ['double the resistance', 'voltage fixed'],
    reply: 'Picture squeezing a garden hose twice as tight while the water pump keeps pushing with the exact same pressure!\n\nWith R sitting in the denominator of I = V ÷ R, making the bottleneck twice as big does what to the flow?'
  },
  {
    levelId: 8,
    match: ['physical role', 'closed circuit'],
    reply: 'Remember the water-loop analogy: current is the flowing water, resistance is a narrow pipe squeeze, and Voltage is the pump pressure pushing charge around the circuit!\n\nWhich choice describes that electrical push (energy per charge)?'
  },
  {
    levelId: 8,
    match: ['usb charger', '5 v', 'electrical power'],
    reply: 'Voltage tells you energy carried by EACH unit of charge, and Current tells you how many charges flow EACH second. Multiply them together (P = V × I) to get energy per second (Watts)!\n\nMultiply 5 V by 2.0 A — which wattage pops out?'
  },
  {
    levelId: 9,
    match: ['air (n = 1.0) into glass', 'air into glass', 'passes at an angle'],
    reply: 'Replay the marching band stepping from fast pavement into slower mud! The higher refractive index of glass (1.5 vs. 1.0) slows light down.\n\nWhen the front edge slows first, does the beam pivot TOWARD the perpendicular Normal or away from it?'
  },
  {
    levelId: 9,
    match: ['always measured from', 'θ₁ and θ₂'],
    reply: 'Avoid the #1 optics trap! Never measure from the flat glass surface itself — optics anchors every angle to the dashed 90° perpendicular guide line.\n\nThink back to the geometry word for 90° perpendicular from Newton’s ramps!'
  },
  {
    levelId: 9,
    match: ['required for total internal reflection', 'tir to occur'],
    reply: 'Think about which direction makes a ray bend AWAY from the Normal until it runs out of room past 90°! Does light bend away from the Normal when it speeds up (leaving glass/diamond into air) or slows down (entering glass)?\n\nTIR traps light INSIDE the slower, higher-n material!'
  },
  {
    levelId: 9,
    match: ['diamond', '24°', 'sparkle'],
    reply: 'A tiny Critical Angle (24°) means almost ANY ray trying to exit the back facets of a cut diamond hits wider than 24° from the Normal — so it CANNOT leak out the back!\n\nInstead of escaping, what happens to all that light inside the crystal?'
  },
  {
    levelId: 10,
    match: ['space station crash', 'doesn’t the international'],
    reply: 'Picture Newton’s mountaintop cannonball! Gravity IS pulling the Space Station down every single second — yet the station is racing sideways at ~7,660 m/s.\n\nAs it falls downward, what is the round surface of Earth doing right beneath it?'
  },
  {
    levelId: 10,
    match: ['twice its original distance', '2r', 'pull on it'],
    reply: 'Look closely at the denominator of Newton’s gravity law: F = G·m₁·m₂ / r². Notice that distance r is SQUARED!\n\nIf you replace r with 2r, what does (2r)² turn into on the bottom of the fraction?'
  },
  {
    levelId: 10,
    match: ['float effortlessly', 'iss (400 km', 'gravity zero'],
    reply: 'Careful — this fools almost everyone at first! If Earth’s gravity really dropped to 0 N at the Space Station, Newton’s First Law says the ISS would fly off in a straight line into deep space!\n\nSo gravity must still be strong there — why do astronauts float inside an elevator or station that is falling right along with them?'
  },
  {
    levelId: 10,
    match: ['low satellite', 'high satellite', 'orbits faster'],
    reply: 'Check where orbital radius r sits inside v = √(GM / r)! Because r is in the DENOMINATOR, dividing by a SMALLER radius makes the orbital speed bigger.\n\nCloser to Earth means stronger gravity pulling inward, so which satellite has to race faster sideways to keep from falling in?'
  }
];

function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function buildWordPatterns(exact = [], prefix = [], extra = []) {
  const exactRegs = exact.map((w) => new RegExp(`\\b${escapeRegex(w)}\\b`, 'i'));
  const prefixRegs = prefix.map((w) => new RegExp(`\\b${escapeRegex(w)}`, 'i'));
  return [...exactRegs, ...prefixRegs, ...extra];
}

const TOPIC_LIBRARY = [
  {
    levelId: 1,
    primary: buildWordPatterns(
      ['metric', 'kilo', 'milli', 'centi', 'si', 'meter', 'meters', 'millimeter', 'millimeters', 'kilometer', 'kilometers', 'kilogram', 'kilograms', 'unit', 'units'],
      ['convert', 'convers', 'dimension'],
      [/\bpowers?\s+of\s+(?:10|ten)\b/i]
    ),
    secondary: buildWordPatterns(['scale']),
    reply: 'Metric units are secretly a superpower: every prefix is just a clean power of 10! "Kilo" always means 1,000× bigger and "milli" means 1,000× smaller, so converting is just sliding the decimal point.\n\nA-student habit: convert everything into base SI units (meters, kilograms, seconds) BEFORE plugging numbers into an equation — and read any "/" in a unit (like m/s) as "divided by!"'
  },
  {
    levelId: 2,
    primary: buildWordPatterns(
      ['velocity', 'vector', 'vectors', 'scalar', 'scalars', 'roundabout', 'centripetal'],
      [],
      [/\bspeed\s+(?:vs\.?|versus|and)\s+velocity\b/i]
    ),
    secondary: buildWordPatterns(['speed', 'direction']),
    reply: 'Speed is just the number on a speedometer (like 25 m/s), while Velocity is Speed PLUS Direction (25 m/s North). They look similar until something curves!\n\nDrive around a circle at a steady 25 m/s: your Speed stays locked, yet your Velocity changes every millisecond because your direction keeps turning. That turning actually counts as acceleration!'
  },
  {
    levelId: 2,
    primary: buildWordPatterns(
      ['net force', 'balanced', 'unbalanced', 'inertia', 'first law', 'tug of war', 'tug-of-war', 'friction', 'sled'],
      [],
      [/\bf_?net\b/i]
    ),
    secondary: buildWordPatterns(['force', 'forces']),
    reply: 'Think of Net Force as the scoreboard of a tug-of-war: opposite pulls subtract, and same-direction pushes add. When F_net = 0 N, forces are balanced — so resting objects stay at rest AND moving objects keep gliding at steady speed!\n\nYou never need a force to KEEP moving; you only need an UNBALANCED net force to speed up, slow down, or turn. What force usually sneaks in to slow rolling things down on Earth?'
  },
  {
    levelId: 3,
    primary: buildWordPatterns(
      ['arc', 'cannon', '45', 'apex', 'peak', 'launch', 'trajectory', 'parabola', 'hang time'],
      ['projectil', 'parabol'],
      [/\b45°/]
    ),
    secondary: buildWordPatterns(['range']),
    reply: 'Projectiles become easy the moment you split motion into two separate movies: sideways (Vx) and up-and-down (Vy). Ignoring air drag, NOTHING pushes sideways, so Vx stays 100% constant from launch to landing!\n\nGravity only pulls straight down at 9.8 m/s² — even at the very top peak where Vy briefly pauses at 0 m/s. Want maximum range on flat ground? Aim at 45° to balance hang-time and forward speed!'
  },
  {
    levelId: 4,
    primary: buildWordPatterns(
      ['normal force', 'ramp', 'ramps', 'free body', 'free-body', 'fbd', 'newton', 'action', 'reaction', 'rocket', 'rockets', 'equilibrium'],
      ['inclin'],
      [/\bf\s*=\s*m\s*[·*×]?\s*a\b/i]
    ),
    secondary: buildWordPatterns(['mass', 'weight', 'force', 'forces']),
    reply: 'In Newton’s Second Law (F_net = m·a), mass is nature’s stubbornness (inertia): push a 1 kg cart and a 4 kg cart equally, and the lighter cart accelerates 4× faster! On a tilted ramp, always draw the Free-Body Diagram: Gravity straight down, and Normal Force strictly 90° perpendicular OUT of the surface.\n\nQuick intuition check: as a ramp tilts steeper toward a vertical 90° wall, does the surface hold up more weight or less weight?'
  },
  {
    levelId: 5,
    primary: buildWordPatterns(
      ['energy', 'kinetic', 'potential', 'pendulum', 'thermal', 'joule', 'joules', 'roller coaster', 'mgh', 'entropy'],
      [],
      [/\b(?:1\/2|½)\s*m\s*v/i, /\bconservation\s+of\s+energy\b/i, /\benergy\s+conserv/i, /\bwork\s+done\b/i, /\bwork[\s-]energy\b/i]
    ),
    secondary: buildWordPatterns(['heat'], ['conserv']),
    reply: 'Treat Energy like a locked bank account: Potential Energy (mgh) is savings stored in height, Kinetic Energy (½mv²) is spending cash in speed, and friction shifts energy into Thermal Energy (Heat) — so total energy NEVER disappears!\n\nWatch that sneaky ² on velocity in ½mv²: doubling your speed gives you FOUR times the Kinetic Energy, which is why braking distances quadruple when you go twice as fast!'
  },
  {
    levelId: 6,
    primary: buildWordPatterns(
      ['momentum', 'sticky', 'crash', 'crashes', 'impulse', 'recoil', 'restitution'],
      ['collis', 'elast', 'inelast'],
      [/\bp\s*=\s*m\s*[·*×]?\s*v\b/i, /\bconservation\s+of\s+momentum\b/i, /\bmomentum\s+conserv/i]
    ),
    secondary: buildWordPatterns(['mass'], ['conserv']),
    reply: 'Momentum (p = m·v) is "mass in motion" — how tough it is to stop something. A slow freight car and a blazing fastball can carry the exact same momentum! In any isolated crash, Total Momentum BEFORE always equals Total Momentum AFTER.\n\nGolden rule for tests: always assign (+) for right and (−) for left! Even in a messy 0% sticky crash where Kinetic Energy turns into sound and heat, signed momentum stays 100% conserved.'
  },
  {
    levelId: 7,
    primary: buildWordPatterns(
      ['wave', 'waves', 'hertz', 'hz', 'standing wave', 'node', 'nodes', 'pitch', 'sound', 'harmonic', 'harmonics'],
      ['frequen', 'waveleng', 'amplitud', 'antinod'],
      [/\bv\s*=\s*f\s*[·*×]?\s*(?:λ|lambda)\b/i]
    ),
    secondary: buildWordPatterns(['standing']),
    reply: 'A wave is like "the wave" at a stadium: energy races all the way around while every individual particle just bobs in place! Inside one medium, wave speed v = f · λ stays fixed — so shaking faster (higher frequency f) packs crests tighter together (shorter wavelength λ).\n\nWhen reflected waves sync up on a guitar string, interference creates a Standing Wave with completely frozen spots called Nodes and wide swinging Antinodes right between them!'
  },
  {
    levelId: 8,
    primary: buildWordPatterns(
      ['circuit', 'circuits', 'voltage', 'volt', 'volts', 'current', 'amp', 'amps', 'ampere', 'amperes', 'ohm', 'ohms', 'resistor', 'resistors', 'battery', 'batteries', 'watt', 'watts', 'electron', 'electrons', 'short circuit'],
      ['resist', 'overheat'],
      [/\bi\s*=\s*v\s*\/\s*r\b/i, /\bv\s*=\s*i\s*[·*×]?\s*r\b/i, /\bp\s*=\s*v\s*[·*×]?\s*i\b/i, /\bpower\b(?!\s+of\s+(?:10|ten)\b)/i, /\bheat(?:s|ing)?\s+up\b/i]
    ),
    secondary: buildWordPatterns(['heat']),
    reply: 'Picture a closed water loop: Voltage (V) is pump pressure pushing charge, Current (I) is the flow rate in Amps, and Resistance (R) is a narrow bottleneck squeezing the pipe. That gives Ohm’s Law instantly: I = V ÷ R!\n\nMeanwhile, Power (P = V × I, in Watts) measures how fast electrical energy turns into light or heat inside a resistor — drop R too low and current surges into instant overheating!'
  },
  {
    levelId: 9,
    primary: buildWordPatterns(
      ['light', 'optics', 'snell', 'prism', 'glass', 'diamond', 'diamonds', 'critical angle', 'total internal', 'tir', 'fiber', 'fiber optic', 'fiber optics', 'laser', 'lasers', 'marching band', 'refractive index'],
      ['refract'],
      []
    ),
    secondary: buildWordPatterns(['index']),
    reply: 'Why does light bend entering glass or water? Picture a marching band walking at an angle from pavement into mud: the front corner slows down first, pivoting the entire row TOWARD the 90° Normal line (n₁·sin θ₁ = n₂·sin θ₂)!\n\nFlip it around — shine light from INSIDE glass or diamond toward air past the Critical Angle and it cannot escape, bouncing 100% back inside (Total Internal Reflection). That exact trick makes diamonds blaze and powers global fiber-optic internet!'
  },
  {
    levelId: 10,
    primary: buildWordPatterns(
      ['gravity', 'orbit', 'orbits', 'orbiting', 'cannonball', 'inverse square', 'inverse-square', 'escape velocity', 'iss', 'planet', 'planets', 'moon', 'kepler'],
      ['satellit', 'ellipt', 'weightless', 'gravitat'],
      [/\bgm\s*\/\s*r\b/i]
    ),
    secondary: buildWordPatterns(['circular', 'escape']),
    reply: 'Newton’s Cannonball reveals the coolest secret in space: orbiting satellites ARE continuously falling — they just move sideways so fast (v = √(GM/r)) that Earth’s curved surface drops away at the exact same rate!\n\nAnd remember the inverse-square rule (F = G·m₁·m₂ / r²): move twice as far from a planet’s center and gravity drops to ¼! Even at the ISS, gravity is still ~90% as strong — astronauts float because they and the station are falling together.'
  }
];

function findBestTopicReply(text, activeLevelId = 0) {
  let bestEntry = null;
  let bestScore = 0;
  let bestPrimaryHits = 0;

  for (const entry of TOPIC_LIBRARY) {
    let primaryHits = 0;
    let score = 0;
    for (const rx of entry.primary) {
      if (rx.test(text)) {
        primaryHits += 1;
        score += 4;
      }
    }
    for (const rx of entry.secondary) {
      if (rx.test(text)) score += 1;
    }
    if (score > 0 && activeLevelId && entry.levelId === activeLevelId) {
      score += 2;
    }
    if (score > bestScore) {
      bestScore = score;
      bestPrimaryHits = primaryHits;
      bestEntry = entry;
    }
  }

  return bestEntry
    ? { reply: bestEntry.reply, levelId: bestEntry.levelId, primaryHits: bestPrimaryHits }
    : null;
}

function adaptReplyForGrade(reply, gradeLevel, matchedLevelId) {
  const briefs = matchedLevelId ? PHYSICS_GRADE_BRIEFS[matchedLevelId] : null;
  const parts = reply.split('\n\n');
  const p1 = parts[0];

  if (gradeLevel === 'explorer') {
    if (briefs && briefs.explorer) {
      return `${p1}\n\nExplorer takeaway: ${briefs.explorer}`;
    }
    return `${p1}\n\n${parts[1] || 'Picture that scene in your head — what surprised you most?'}`;
  }
  if (gradeLevel === 'voyager') {
    if (briefs && briefs.voyager) {
      return `${p1}\n\nCause-and-effect spotlight: ${briefs.voyager}`;
    }
    return `${p1}\n\n${parts[1] || 'Cause-and-effect check: what happens if you double one part of that setup?'}`;
  }
  if (gradeLevel === 'scholar' && briefs && briefs.scholar) {
    return `${p1}\n\nScholar lens: ${briefs.scholar}`;
  }
  return parts.slice(0, 2).join('\n\n');
}

function countTotalStars(stars) {
  if (!stars || typeof stars !== 'object') return 0;
  return Object.values(stars).reduce((acc, v) => acc + (Number(v) || 0), 0);
}

function buildQuizHint(prompt, context) {
  const lowerPrompt = prompt.toLowerCase();
  const combined = `${context.quizQuestion || ''} ${prompt}`.toLowerCase();
  const activeLevelId = Number(context.levelId) || 0;
  const askedDirectAnswer = /\b(tell me the answer|just give|which option|is it a|is it b|is it c|what is the answer|answer please)\b/.test(lowerPrompt);

  const orderedScholar = activeLevelId
    ? [
        ...SCHOLAR_QUIZ_NUDGE_RULES.filter((r) => r.levelId === activeLevelId),
        ...SCHOLAR_QUIZ_NUDGE_RULES.filter((r) => r.levelId !== activeLevelId)
      ]
    : SCHOLAR_QUIZ_NUDGE_RULES;

  const orderedCore = activeLevelId
    ? [
        ...QUIZ_NUDGE_RULES.filter((r) => r.levelId === activeLevelId),
        ...QUIZ_NUDGE_RULES.filter((r) => r.levelId !== activeLevelId)
      ]
    : QUIZ_NUDGE_RULES;

  const orderedRules = [...orderedScholar, ...orderedCore];

  let nudge = null;
  for (const rule of orderedRules) {
    if (rule.match.some((kw) => combined.includes(kw))) {
      nudge = rule.reply;
      break;
    }
  }

  if (!nudge) {
    nudge = LEVEL_QUIZ_FALLBACK[activeLevelId] ||
      'Pause and picture the physical scene before touching any numbers: what is pushing, what stays constant, and what happens in an extreme case (like zero or double)?\n\nEliminate the choice that violates conservation or units — which one feels rock-solid now?';
  }

  if (askedDirectAnswer) {
    const firstPara = nudge.split('\n\n')[0];
    return `I won’t steal your "aha!" moment by handing over the letter — you’re way too close! Here is the key intuition unlock:\n\n${firstPara}`;
  }
  return nudge;
}

function buildFormulaReply(prompt, context) {
  const activeLevelId = Number(context.levelId) || 0;
  const gradeLevel = context.gradeLevel || 'navigator';
  const band = getBand(gradeLevel);
  const level = activeLevelId ? getLevelById(activeLevelId) : null;

  // Check if user specifically asked about a topic's formula
  const topicMatch = findBestTopicReply(prompt, activeLevelId);
  if (topicMatch) {
    return adaptReplyForGrade(topicMatch.reply, gradeLevel, topicMatch.levelId);
  }

  if (level && level.formula) {
    const baseReply = `Here is Level ${level.id}’s equation in plain English: ${level.formula.eq}. ${level.formula.plain}\n\nWhat-If intuition check: ${level.formula.whatIf}`;
    return adaptReplyForGrade(baseReply, gradeLevel, level.id);
  }

  return `Every physics equation is just a short sentence about cause and effect — never a random alphabet soup! Ask yourself two questions: what sits on TOP (bigger = bigger result) and what sits on the BOTTOM (bigger = smaller result)?\n\n${band.nudge}`;
}

export function getOfflineNovaReply(prompt, context = {}) {
  const cleanPrompt = String(prompt || '').trim();
  const lower = cleanPrompt.toLowerCase();
  const levelId = Number(context.levelId) || 0;
  const stage = Number(context.stage) || 0;
  const gradeLevel = context.gradeLevel || 'navigator';
  const band = getBand(gradeLevel);
  const level = levelId ? getLevelById(levelId) : null;

  // 1. Stage 3 Quiz Mode: NEVER spoil the answer — give razor-sharp Socratic hints!
  if (stage === 3) {
    return buildQuizHint(cleanPrompt, context);
  }

  // 2. Stage 2 Live 3D Lab Coaching (when student asks for hint/mission/help or references lab)
  const asksLabHelp = /\b(hint|stuck|help|mission|slider|how do i|what do i|beat|complete|target|star|lab|try|next)\b/.test(lower);
  if (stage === 2 && levelId && LEVEL_LAB_COACH[levelId] && (asksLabHelp || cleanPrompt.length < 18)) {
    const liveNote = context.labState ? `Looking at your live telemetry (${context.labState}): ` : '';
    const coachText = LEVEL_LAB_COACH[levelId];
    const parts = coachText.split('\n\n');
    return `${liveNote}${parts[0]}\n\n${parts[1] || 'Tweak one slider at a time and watch how the 3D arrows react!'}`;
  }

  // 3. Formula Decoding requests
  if (/\b(formula|equation|decode|symbol|variable|what if|what does .* mean)\b/.test(lower)) {
    return buildFormulaReply(cleanPrompt, context);
  }

  // 4. High-Confidence Primary Physics Topic Match (checked BEFORE generic study tips!)
  const topicMatch = findBestTopicReply(cleanPrompt, levelId);
  const explicitStudyAsk = /\b(study tip|study tips|exam prep|how do i study|b into an a|b to an a|homework|ap physics|memoriz[a-z]*)\b/.test(lower);
  if (topicMatch && topicMatch.primaryHits > 0 && !explicitStudyAsk) {
    return adaptReplyForGrade(topicMatch.reply, gradeLevel, topicMatch.levelId);
  }

  // 5. Grade-Adapted Study Strategy & Confidence Coaching
  if (/\b(study|test|exam|quiz|grade|b into an a|b to an a|memoriz[a-z]*|nervous|hard|confus[a-z]*|tips|habit|homework|ap physics)\b/.test(lower)) {
    return band.study;
  }

  // 6. Secondary / General Physics Topic Match across all 10 Levels
  if (topicMatch) {
    return adaptReplyForGrade(topicMatch.reply, gradeLevel, topicMatch.levelId);
  }

  // 7. Warm Greetings / Thanks / Who is Coach Nova
  if (/^(hi|hey|hello|yo|sup|good morning|good evening|thanks|thank you|thx)\b/.test(lower) || /\bwho are you\b/.test(lower)) {
    const earned = countTotalStars(context.stars);
    const starNote = earned > 0 ? `You’ve already stacked ${earned} stars — awesome momentum!` : 'You’re building rock-solid physics intuition from the ground up!';
    const topicInvite = level
      ? `Want a crisp no-math analogy for Level ${level.id} (${level.title}), or a walkthrough of its 3D lab?`
      : 'Ask me for a no-math analogy on forces, projectiles, energy, circuits, light, or orbits — what are we unlocking today?';
    return `Hey! I’m Coach Nova, your intuition-first physics teammate. ${starNote}\n\n${topicInvite}`;
  }

  // 8. Context-Aware Active Level Fallback (tailored to gradeLevel!)
  if (level) {
    if (stage === 2 && LEVEL_LAB_COACH[level.id]) {
      const livePrefix = context.labState ? `Right now your lab reads ${context.labState}. ` : '';
      return `${livePrefix}${LEVEL_LAB_COACH[level.id]}`;
    }
    const brief = (PHYSICS_GRADE_BRIEFS[level.id] && PHYSICS_GRADE_BRIEFS[level.id][gradeLevel]) || level.formula.plain;
    return `${band.opener} In Level ${level.id} (${level.title}), ${brief}\n\nWatch out for a classic trap too — ${level.commonTrap.truth} ${band.nudge}`;
  }

  // 9. Global Grade-Aware Fallback
  const goalLine = context.goal ? `We’re right on track toward your goal ("${context.goal}")!` : 'Every great physicist starts by asking "why?" before touching a calculator!';
  return `${goalLine} Try asking me about any KINETIC topic — like metric units, projectiles, Newton’s ramps, energy conservation, momentum crashes, standing waves, Ohm’s Law circuits, Snell’s Law lasers, or orbital gravity.\n\n${band.nudge}`;
}
