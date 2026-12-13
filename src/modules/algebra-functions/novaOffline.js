/**
 * EQUINOX Offline Coach Nova — Grade-Adaptive Visual-First Algebra & Functions Mentor
 * 100% offline, Chrome 69 / Safari 15 safe (no regex lookbehinds), concise
 * (max 2 short paragraphs), joyful pattern intuition, and strictly spoiler-free during Stage 3 check-ins.
 */
import { getAlgebraLevelById } from './levels.js';

const GRADE_EXTEND = {
  explorer: {
    opener: 'Picture this pattern coming to life right in front of you:',
    nudge: 'What visual clue on the scale or graph catches your eye first?',
    study: 'The best way to love algebra is turning symbols into pictures! Imagine x as a glowing mystery crate, slope as a skateboard ramp, and functions as friendly input-output machines.\n\nWhenever a problem looks tricky, try plugging in a small easy number like 0, 1, or 2 — watching what happens turns mystery into clarity!'
  },
  voyager: {
    opener: 'Look at the visual pattern connecting the equation and the graph:',
    nudge: 'What happens if you nudge one number up or down by 1?',
    study: 'To build real algebra confidence, always link three views of the same story: the Table of numbers, the Graph’s shape, and the Equation’s parameters!\n\nBefore doing any symbolic steps, pause for 3 seconds and ask: "What should this look like visually?" — that intuition catches slips automatically.'
  },
  navigator: {
    opener: 'Here is the core structural pattern behind this model:',
    nudge: 'How do the parameters control the shape, position, or rate of change here?',
    study: 'Algebra stops feeling like memorized steps the moment you read equations as living geometry! Every parameter has a clear job: m tilts a line, (h, k) anchors a curve, b multiplies an exponential, and logs rewind exponents.\n\nWhen checking your work, test boundary cases (like x = 0 or the vertex) — if the geometry and algebra agree, you’ve nailed it!'
  },
  scholar: {
    opener: 'Structural lens (invariants, symmetry & generalization):',
    nudge: 'How does this exact structure generalize to other function families or higher dimensions?',
    study: 'Deep mathematical fluency comes from spotting invariants across families: equivalence-preserving operations in equations, determinant conditions in systems, symmetry midpoints in quadratics, and group-like transformations g(x) = a·f(b(x − h)) + k.\n\nTry deriving a quick special case (like setting a parameter to 0 or 1) whenever you explore a new identity — structure always reveals itself at the edges!'
  }
};

function getBand(gradeLevel) {
  return GRADE_EXTEND[gradeLevel] || GRADE_EXTEND.navigator;
}

const ALGEBRA_LAB_COACH = {
  1: 'Watch the balance beam as you apply operations! First undo any loose constant weights sitting beside your x-crates by applying the opposite move to BOTH pans, then divide both pans evenly by the number of x-crates.\n\nKeep the beam level at every step — once a single x sits alone on one side, you’ve uncovered its exact value!',
  2: 'Dial the Slope (m) slider to match the tilt between your two target beacons, and slide the Intercept (b) to anchor where your line crosses the vertical y-axis!\n\nRemember Rise over Run: count how many units UP (or down) divided by how many units RIGHT connect the two glowing beacons.',
  3: 'Adjust Track B’s slope (m) and y-intercept (b) until its beam slices right through the glowing Rendezvous Beacon where Track A already passes!\n\nNotice how matching Track A’s slope makes the beams run parallel (0 intersections), while tilting them differently locks in one crisp crossing point.',
  4: 'Check BOTH boundary shields in your Safe Zone lab! Remember that solid lines (≤ or ≥) include the border, dashed lines (< or >) exclude it, and your rover probe only lights up green when it sits inside the overlapping shaded region.\n\nTest one simple coordinate like (0, 0) to verify which side of each fence belongs to the Safe Zone!',
  5: 'Drop several test inputs through the Function Machine and watch the output hopper — every valid input should produce ONE clean, predictable output!\n\nThen sweep the Vertical Line Laser from left to right: if the beam ever hits the curve twice at the same x, that shape is a relation rather than a function.',
  6: 'Use vertex form y = a(x − h)² + k as your 3-dial sculpting console! Slide h and k to move the turning point right onto the target vertex, then tune a to flip the bowl up/down and bend its width cleanly through the goal.\n\nWatch the vertical mirror line x = h — both sides of your parabola always stay perfectly symmetric!',
  7: 'Drag the twin roots r₁ and r₂ along the horizontal x-axis until the expanded parabola matches the target arch! Notice how moving r₁ and r₂ changes both the middle coefficient and constant term automatically.\n\nWatch the Discriminant readout (Δ = b² − 4ac): 2 crossings when Δ > 0, 1 vertex kiss when Δ = 0, and 0 real crossings when Δ < 0!',
  8: 'Tune the starting colony size (a) and the growth/decay multiplier (b) to match the target curve! Setting b > 1 launches exponential growth, while 0 < b < 1 glides into gentle decay toward the horizontal asymptote y = 0.\n\nCompare the exponential curve beside the straight linear reference line to spot the exact takeoff point where multiplication overtakes addition!',
  9: 'Watch the Carbon-14 halving ticks on the Decay Clock! Every full half-life multiplies the remaining percentage by ½ (100% → 50% → 25% → 12.5%).\n\nUse the logarithm readout to rewind the exponent: log₂(initial / remaining) tells you the exact number of half-lives elapsed!',
  10: 'Command the master transformation blueprint g(x) = a · f(x − h) + k! Start by matching the parent curve’s key anchor point using horizontal shift h and vertical shift k, then dial a to stretch, flatten, or mirror-flip onto the glowing target silhouette.\n\nNotice how the exact same three dials work across every parent family in the studio!'
};

const ALGEBRA_QUIZ_FALLBACK = {
  1: 'Picture the equation as a balanced scale: whatever you add, subtract, multiply, or divide on the left pan must happen identically on the right pan. Try substituting your candidate back in to check!',
  2: 'Anchor on y = mx + b: b is the starting height at x = 0, and m = Rise / Run (Δy / Δx) measures how much y climbs or drops for every +1 step to the right!',
  3: 'At a linear intersection (x, y), BOTH equations must come out true at the same time. Compare slopes first — equal slopes mean parallel or identical lines; different slopes guarantee 1 crossing!',
  4: 'Check the two inequality essentials: solid borders (≤, ≥) vs. dashed borders (<, >), AND flipping the inequality sign whenever you multiply or divide by a negative number!',
  5: 'Keep the Function Machine rule front and center: every x-input in the Domain can map to AT MOST one y-output in the Range — sweep an imaginary vertical laser across the graph to test!',
  6: 'Read vertex form y = a(x − h)² + k carefully: (h, k) is the turning point (watch the minus sign inside x − h!), x = h is the mirror axis, and the sign of a decides valley vs. peak!',
  7: 'Use the Zero-Product Property: set each factor equal to zero to flip out the roots, and check the discriminant Δ = b² − 4ac (or midpoint symmetry!) to verify how roots sit on the x-axis!',
  8: 'Separate linear addition from exponential multiplication: in y = a · b^x, a is the start at x = 0, b > 1 grows (1 + r), and 0 < b < 1 decays smoothly toward y = 0 without going negative!',
  9: 'Translate every logarithm into one friendly question: "Base to WHAT exponent gives this number?" For half-life, count how many times you multiply by ½!',
  10: 'Match g(x) = a · f(x − h) + k piece by piece: inside parentheses shifts horizontally (watch the opposite sign!), outside +k shifts vertically, and a scales or reflects vertically!'
};

const ALGEBRA_QUIZ_NUDGE_RULES = [
  {
    levelId: 1,
    match: ['fulcrum', 'balance scale', 'equals sign'],
    reply: 'Think about what happens to a level seesaw if you take weight off just ONE side!\n\nWhat does the equals sign guarantee about the left and right sides at every step?'
  },
  {
    levelId: 1,
    match: ['4x + 5', 'cleanest first move'],
    reply: 'Look at the left pan: four x-crates plus 5 loose unit stones!\n\nBefore splitting into 4 equal groups, what should you remove from BOTH pans first?'
  },
  {
    levelId: 1,
    match: ['3x', 'verify', '3 seconds'],
    reply: 'If someone hands you a mystery key x = 7, how do you test whether it actually opens the lock?\n\nDrop 7 right back into the original equation and check whether both sides match!'
  },
  {
    levelId: 1,
    match: ['5x + 4', '2x + 19'],
    reply: 'You have x-crates on BOTH pans — 5 crates on the left and 2 crates on the right!\n\nTry lifting 2x off BOTH sides first so all the mystery crates gather on one side, then peel off the loose 4 stones.'
  },
  {
    levelId: 2,
    match: ['(1, 3)', '(5, 11)'],
    reply: 'Draw a quick Rise/Run triangle between (1, 3) and (5, 11): how far UP did y climb (11 − 3), and how far RIGHT did x travel (5 − 1)?\n\nDivide Rise by Run — never Run by Rise!'
  },
  {
    levelId: 2,
    match: ['-3x + 12', '−3x + 12'],
    reply: 'Match y = mx + b directly: which number stands alone (your starting height when x = 0), and which number multiplies x (your step-by-step tilt)?\n\nAnd remember: a negative slope tilts downhill from left to right!'
  },
  {
    levelId: 2,
    match: ['400 km', 'constant altitude'],
    reply: 'If the spacecraft stays flat at 400 km the whole trip, how much did its height RISE (Δy) over those 6 hours?\n\nPlug that vertical Rise into Rise / Run!'
  },
  {
    levelId: 2,
    match: ['scooter', '$4 unlock', '$14'],
    reply: 'Start by subtracting the one-time $4 unlock fee from the $14 total budget — how much money is left for riding minutes?\n\nNow see how many $0.50 minutes fit inside that remaining amount!'
  },
  {
    levelId: 3,
    match: ['(3, 7)', 'system of two'],
    reply: 'Picture the glowing crossing point of two beams on a grid.\n\nDoes that intersection dot belong to only one line, or must it make BOTH rules true simultaneously?'
  },
  {
    levelId: 3,
    match: ['2x + 1', 'x + 4'],
    reply: 'At the crossing point, both lines share the exact same y-height — so set 2x + 1 equal to x + 4!\n\nOnce you find x, drop it into x + 4 to grab the matching y.'
  },
  {
    levelId: 3,
    match: ['-4x + 9', '−4x + 9', 'without graphing'],
    reply: 'Compare the slopes (m) and intercepts (b) of both lines!\n\nWhen two straight roads head at the exact same tilt (−4) from different starting heights (+9 and −2), can they ever cross?'
  },
  {
    levelId: 3,
    match: ['maker club', 'workshops'],
    reply: 'Write both club cost lines: Club A is 10 + 3x, and Club B is 5x.\n\nSet them equal (10 + 3x = 5x) to see the exact workshop count where Club B’s steeper $5 rate catches up to Club A’s $10 head start!'
  },
  {
    levelId: 4,
    match: ['solid or dashed', '2x + 3'],
    reply: 'Zoom in on the symbol "<" — does it have the little equals bar underneath (≤), or is it strictly less than?\n\nOnly symbols WITH the equals bar include points right on the border!'
  },
  {
    levelId: 4,
    match: ['-3x', '−3x', 'dividing both sides by'],
    reply: 'Alarm bell for the negative-mirror reflex! Whenever you divide an inequality by a negative number like −3, what happens to the direction of ≤?\n\nYou can also double-check by testing x = 0 in the original inequality −3x ≤ 12!'
  },
  {
    levelId: 4,
    match: ['origin (0, 0)', '0 ≥ −4', 'shade'],
    reply: 'Think of (0, 0) as a scout sent to check one side of the fence.\n\nSince the scout reported TRUE (0 is indeed ≥ −4), does its side of the boundary belong inside the Safe Zone or outside?'
  },
  {
    levelId: 4,
    match: ['drone battery', '10 kg', 'camera gear'],
    reply: 'Test each cargo pair against BOTH safety rules: first add x + y to verify it stays ≤ 10 kg, and second check that camera weight y is at least 3 kg!\n\nEliminate any combo that breaks even one rule.'
  },
  {
    levelId: 5,
    match: ['3x²', 'x = 4', 'output pops out'],
    reply: 'Follow the order of operations inside the machine: square the input 4 FIRST (4²), THEN multiply by 3, and finally subtract 2!\n\nBe careful not to multiply 3 × 4 before squaring.'
  },
  {
    levelId: 5,
    match: ['vertical laser', 'circle'],
    reply: 'Recall the contract of every true function: drop in ONE x-input, get back ONE loyal y-output.\n\nIf the vertical laser hits the circle twice at x = 0, how many outputs is that single input trying to return?'
  },
  {
    levelId: 5,
    match: ['1 / (x − 5)', 'excluded from the domain'],
    reply: 'What arithmetic operation is forbidden in mathematics and crashes a fraction machine?\n\nFind the x-value that turns the bottom denominator (x − 5) into zero!'
  },
  {
    levelId: 5,
    match: ['(−2, 4)', '(-2, 4)', 'range'],
    reply: 'Two friendly checks here: first, are two DIFFERENT inputs (−2 and +2) allowed to share the same output 4? Yes! Second, does Range collect the x-values or the y-values?'
  },
  {
    levelId: 6,
    match: ['3(x − 4)² + 7', '3(x - 4)'],
    reply: 'Match vertex form y = a(x − h)² + k carefully! Ask: what number for x makes the inside (x − 4) equal to zero?\n\nThat x is h, and the outside +7 is k!'
  },
  {
    levelId: 6,
    match: ['-0.5', '−0.5', 'transform the parabola'],
    reply: 'Split a = −0.5 into two separate effects: what does the negative sign do to the parabola’s direction, and what does shrinking |a| from 1 down to 0.5 do to its height/width?'
  },
  {
    levelId: 6,
    match: ['(2, 10)', '(5, 1)', 'mirror symmetry'],
    reply: 'The vertical mirror runs straight through the vertex at x = 2.\n\nMeasure how far right x = 5 sits from x = 2, then hop that exact same distance to the LEFT of x = 2 at the same height y = 1!'
  },
  {
    levelId: 6,
    match: ['fountain water jet', 'maximum height'],
    reply: 'Because a = −5 is negative, the squared term −5(t − 2)² is zero at its peak and negative everywhere else!\n\nRead the vertex (h, k) directly from −5(t − 2)² + 20 to get both the peak height and the time!'
  },
  {
    levelId: 7,
    match: ['x² − 7x + 12', 'x² - 7x + 12'],
    reply: 'Hunt for two mystery numbers whose PRODUCT is +12 and whose SUM is −7!\n\nHint: to multiply to a positive (+12) and add to a negative (−7), BOTH numbers must be negative!'
  },
  {
    levelId: 7,
    match: ['(x + 6)(x − 1)', '(x + 6)(x - 1)'],
    reply: 'Apply the Zero-Product Property to each bracket separately: what x makes (x + 6) = 0, and what x makes (x − 1) = 0?\n\nWatch how each sign flips when you solve!'
  },
  {
    levelId: 7,
    match: ['discriminant', '4ac = 0'],
    reply: 'Picture the Quadratic Formula (−b ± √Δ) / 2a when Δ = 0!\n\nAdding 0 and subtracting 0 give the exact same single number — so how many times does the parabola touch the x-axis?'
  },
  {
    levelId: 7,
    match: ['x = −2 and x = 6', 'x = -2 and x = 6', 'midpoint'],
    reply: 'Because every parabola is perfectly symmetric, its mirror axis sits dead-center halfway between its two ground roots!\n\nAverage −2 and 6: (−2 + 6) ÷ 2.'
  },
  {
    levelId: 8,
    match: ['50 · (1.25)', '1.25'],
    reply: 'Compare P(t) = 50 · (1.25)^t against y = a · (1 + r)^t!\n\nWhich number is the starting value at t = 0, and how much above 1.00 is 1.25?'
  },
  {
    levelId: 8,
    match: ['exponential decay', 'which of these equations'],
    reply: 'Look for TWO clues at once: the variable x must sit UP in the exponent (not multiplied linearly), AND the base b must sit between 0 and 1 so each step shrinks!'
  },
  {
    levelId: 8,
    match: ['(0.5)^x', 'never becoming negative', 'approach y = 0'],
    reply: 'Imagine cutting a glowing ribbon in half over and over: 100 → 50 → 25 → 12.5 → 6.25...\n\nDoes taking half of a positive piece ever turn it into zero or a negative length?'
  },
  {
    levelId: 8,
    match: ['planet a', 'planet b', 't = 6'],
    reply: 'Compute both power outputs carefully at t = 6! Planet A is 100 + 100(6), while Planet B is 10 × 2⁶ (remember 2⁶ = 64).\n\nThen check what happens just one year later at t = 7!'
  },
  {
    levelId: 9,
    match: ['log₂(32)', 'log2(32)'],
    reply: 'Turn log₂(32) into the Exponent Detective’s question: "2 raised to WHAT power equals 32?"\n\nCount doublings on your fingers: 2¹ = 2, 2² = 4, 2³ = 8...'
  },
  {
    levelId: 9,
    match: ['80 grams', '30 years'],
    reply: 'First find how many 10-year half-lives fit inside 30 years (30 ÷ 10 = 3).\n\nNow halve 80 grams three times in a row!'
  },
  {
    levelId: 9,
    match: ['richter', 'magnitude 7', 'magnitude 5'],
    reply: 'On a base-10 logarithmic scale, each +1 jump multiplies wave amplitude by 10!\n\nHow many +1 steps separate magnitude 5 and magnitude 7, and what is 10 raised to that difference?'
  },
  {
    levelId: 9,
    match: ['12.5%', 'carbon-14', 'wooden bowl'],
    reply: 'Count how many halvings drop 100% down to 12.5%: 100% → 50% (1) → 25% (2) → 12.5% (3)!\n\nMultiply that number of half-lives by 5,730 years.'
  },
  {
    levelId: 10,
    match: ['|x − 3| + 5', '|x - 3| + 5'],
    reply: 'Match |x − h| + k: the inside (x − 3) sets horizontal shift h = +3, and the outside +5 sets vertical shift k = +5!\n\nWhich direction do positive h and positive k move the V-corner?'
  },
  {
    levelId: 10,
    match: ['−f(x)', '-f(x)', '√x'],
    reply: 'Putting a minus sign OUTSIDE the function flips every y-height to its opposite (−y)!\n\nPicture a point at (4, +2) moving to (4, −2) — which axis acted as the mirror?'
  },
  {
    levelId: 10,
    match: ['2 units left', '4 units down', '2^x'],
    reply: 'Check BOTH shifts in g(x) = f(x − h) + k: shifting LEFT 2 means h = −2, so (x − (−2)) becomes (x + 2) inside the exponent! And shifting DOWN 4 puts −4 outside.'
  },
  {
    levelId: 10,
    match: ['single superpower', 'all 10 models'],
    reply: 'Zoom out across all 4 Realms — scales, slopes, systems, parabolas, exponentials, logs, and transformations!\n\nDid you need 100 unrelated tricks, or did a handful of visual parameters and structural patterns unify everything?'
  }
];

const ALGEBRA_TOPIC_KB = [
  {
    levelId: 1,
    primary: ['balance scale', 'both sides', 'isolate x', 'variable', 'al-khwarizmi', 'equals sign', 'equation balance'],
    secondary: ['solve for x', 'unknown', 'coefficient', 'constant', 'inverse operation'],
    reply: 'Think of every equation as a cosmic balance scale with the equals sign (=) as its center fulcrum! Whatever operation you apply to the left pan, applying the exact same operation to the right pan keeps the beam perfectly level.\n\nTo isolate x cleanly, undo loose additions/subtractions first, then undo multiplication/division — and always plug your answer back into the original equation to watch both sides match!'
  },
  {
    levelId: 2,
    primary: ['slope', 'rise over run', 'y-intercept', 'y = mx + b', 'rate of change', 'descartes'],
    secondary: ['steepness', 'horizontal line', 'parallel', 'linear', 'coordinate plane'],
    reply: 'In y = mx + b, two simple numbers tell the whole story of any straight line! The y-intercept b marks your starting height on the y-axis (at x = 0), and the slope m = Rise / Run (Δy / Δx) tells you how far up or down the line moves for every +1 step to the right.\n\nRead every graph left-to-right: positive slopes climb uphill, negative slopes glide downhill, and flat horizontal lines have slope m = 0!'
  },
  {
    levelId: 3,
    primary: ['system of equations', 'intersect', 'intersection', 'parallel lines', 'substitution', 'elimination', 'rendezvous'],
    secondary: ['two lines', 'no solution', 'infinite solutions', 'break-even', 'fangcheng'],
    reply: 'A system of two linear equations puts two stories on the same coordinate grid! Their intersection point (x, y) is the one shared coordinate that makes BOTH equations true at the exact same moment.\n\nPeek at their slopes first: different slopes always cross at 1 unique point, equal slopes with different intercepts run parallel forever (0 solutions), and identical slope + intercept overlap completely (infinite solutions)!'
  },
  {
    levelId: 4,
    primary: ['inequality', 'inequalities', 'safe zone', 'solid or dashed', 'dashed line', 'flip the sign', 'feasible'],
    secondary: ['greater than', 'less than', 'shade', 'half-plane', 'constraint', 'dantzig'],
    reply: 'Instead of a single thin line, a linear inequality shades an entire Safe Zone half-plane of valid solutions! Use a solid fence for ≤ or ≥ (border included) and a dashed fence for < or > (border excluded), then test an easy point like (0, 0) to see which side lights up.\n\nWatch out for the Negative-Flip Reflex: multiplying or dividing by a negative mirrors the number line across zero (2 < 5 becomes −2 > −5), so always reverse the inequality sign!'
  },
  {
    levelId: 5,
    primary: ['function machine', 'vertical line test', 'domain', 'range', 'f(x)', 'function notation', 'euler'],
    secondary: ['input', 'output', 'relation', 'division by zero', 'composition'],
    reply: 'A function f(x) is a dependable Input–Output machine: every allowed input x in the Domain maps to ONE and only one output f(x) in the Range! (And remember: f(x) names machine f acting on x, never f multiplied by x.)\n\nOn a graph, sweep an imaginary Vertical Line Laser from left to right — if the laser hits the curve at most once everywhere, it’s a true function!'
  },
  {
    levelId: 6,
    primary: ['parabola', 'vertex form', 'vertex', 'axis of symmetry', 'quadratic', 'a(x - h)', 'a(x − h)'],
    secondary: ['maximum', 'minimum', 'opens upward', 'opens downward', 'galileo', 'symmetry'],
    reply: 'In vertex form y = a(x − h)² + k, three clear dials sculpt any parabola! Coordinates (h, k) place the turning point (watch the minus sign inside x − h: (x − 3)² puts h at +3!), and x = h is the perfect vertical mirror line.\n\nDial a > 0 for an upward valley (minimum) or a < 0 for a downward arch (maximum) — larger |a| squeezes narrow, smaller |a| widens smoothly!'
  },
  {
    levelId: 7,
    primary: ['factoring', 'roots', 'zeros', 'zero-product', 'discriminant', 'b² - 4ac', 'b² − 4ac', 'quadratic formula'],
    secondary: ['x-intercept', 'brahmagupta', 'vieta', 'touch root', 'factor'],
    reply: 'Roots (or zeros) are the exact x-values where a parabola meets ground level y = 0! Factoring into (x − r₁)(x − r₂) = 0 unlocks them instantly via the Zero-Product Property: if two factors multiply to zero, at least one must equal zero.\n\nBefore even solving, check the Discriminant Δ = b² − 4ac: positive means 2 real crossings, zero means 1 tangent touch at the vertex, and negative means the curve floats with 0 real x-intercepts!'
  },
  {
    levelId: 8,
    primary: ['exponential', 'doubling', 'growth factor', 'decay factor', 'asymptote', 'compound', 'chessboard'],
    secondary: ['b^x', 'multiply', 'repeated multiplication', 'linear vs exponential', 'euler’s number'],
    reply: 'Linear functions add a steady step each round (+2, +2, +2), while exponential functions y = a · b^x MULTIPLY by a steady factor (×2, ×2, ×2) — starting gently before rocketing past any straight line!\n\nRead a as the starting amount at x = 0: when b > 1 you get growth (like 1 + r for +r%), and when 0 < b < 1 you get decay gliding endlessly toward the horizontal asymptote y = 0 without ever turning negative!'
  },
  {
    levelId: 9,
    primary: ['logarithm', 'logarithms', 'log', 'half-life', 'carbon-14', 'richter', 'decibel', 'napier'],
    secondary: ['inverse of exponential', 'exponent detective', 'log scale', 'ph'],
    reply: 'A logarithm is simply the rewind button for exponents! When you see log_b(x), ask one friendly question: "Base b to WHAT exponent gives x?" For example, log₂(8) = 3 because 2³ = 8.\n\nThat makes logarithms indispensable for reading Carbon-14 half-life clocks and taming giant scales like earthquakes and decibels — turning huge ×10 jumps into calm +1 steps!'
  },
  {
    levelId: 10,
    primary: ['transformation', 'transformations', 'shift', 'stretch', 'reflect', 'reflection', 'parent function', 'g(x) = a'],
    secondary: ['horizontal shift', 'vertical shift', 'compress', 'flip', 'klein'],
    reply: 'One universal blueprint controls EVERY function family in mathematics: g(x) = a · f(x − h) + k! Outside tweaks act vertically right as written (+k shifts up, −k shifts down, a stretches/compresses or reflects across the x-axis when negative).\n\nInside parentheses, f(x − h) shifts horizontally with that signature opposite sign — f(x − 3) glides RIGHT 3, while f(x + 3) glides LEFT 3!'
  }
];

function findBestAlgebraTopicReply(prompt, activeLevelId) {
  const lower = String(prompt || '').toLowerCase();
  let best = null;
  let bestScore = 0;

  for (let i = 0; i < ALGEBRA_TOPIC_KB.length; i += 1) {
    const entry = ALGEBRA_TOPIC_KB[i];
    let primaryHits = 0;
    let secondaryHits = 0;

    for (let j = 0; j < entry.primary.length; j += 1) {
      if (lower.indexOf(entry.primary[j]) !== -1) primaryHits += 1;
    }
    for (let j = 0; j < entry.secondary.length; j += 1) {
      if (lower.indexOf(entry.secondary[j]) !== -1) secondaryHits += 1;
    }

    if (primaryHits === 0 && secondaryHits === 0) continue;

    let score = primaryHits * 4 + secondaryHits * 1.5;
    if (activeLevelId && entry.levelId === activeLevelId) score += 1.25;

    if (score > bestScore) {
      bestScore = score;
      best = { reply: entry.reply, levelId: entry.levelId, primaryHits };
    }
  }
  return best;
}

function adaptReplyForGrade(baseReply, gradeLevel, levelId) {
  const band = getBand(gradeLevel);
  const level = levelId ? getAlgebraLevelById(levelId) : null;
  if (gradeLevel === 'explorer' && level) {
    const parts = baseReply.split('\n\n');
    return `${parts[0]}\n\nFun pattern check: ${level.realWorld}`;
  }
  if (gradeLevel === 'scholar' && level && level.gradeBriefs && level.gradeBriefs.scholar) {
    const parts = baseReply.split('\n\n');
    return `${parts[0]}\n\n${band.opener} ${level.gradeBriefs.scholar}`;
  }
  return baseReply;
}

function buildAlgebraQuizHint(prompt, context) {
  const activeLevelId = Number(context.levelId) || 0;
  const combined = `${prompt || ''} ${context.quizQuestion || ''}`.toLowerCase();
  const askedDirectAnswer = /\b(just tell me|give me the answer|what is the answer|which letter|which option|a b or c|tell me which one)\b/.test(
    String(prompt || '').toLowerCase()
  );

  let nudge = null;
  for (let i = 0; i < ALGEBRA_QUIZ_NUDGE_RULES.length; i += 1) {
    const rule = ALGEBRA_QUIZ_NUDGE_RULES[i];
    if (activeLevelId && rule.levelId !== activeLevelId) continue;
    let matched = false;
    for (let j = 0; j < rule.match.length; j += 1) {
      if (combined.indexOf(rule.match[j]) !== -1) {
        matched = true;
        break;
      }
    }
    if (matched) {
      nudge = rule.reply;
      break;
    }
  }

  if (!nudge) {
    nudge = ALGEBRA_QUIZ_FALLBACK[activeLevelId] ||
      'Zoom out and picture the geometry first: what visual pattern or parameter controls this model, and what happens if you test a friendly number like 0 or 1?\n\nEliminate any choice that breaks the visual symmetry — which option clicks now?';
  }

  if (askedDirectAnswer) {
    const firstPara = nudge.split('\n\n')[0];
    return `I won’t spoil your lightbulb moment by handing over the letter — you’re one clue away! Here is the key visual nudge:\n\n${firstPara}`;
  }
  return nudge;
}

function buildPatternDecodeReply(prompt, context) {
  const activeLevelId = Number(context.levelId) || 0;
  const level = activeLevelId ? getAlgebraLevelById(activeLevelId) : null;
  const topicMatch = findBestAlgebraTopicReply(prompt, activeLevelId);
  if (topicMatch) {
    return adaptReplyForGrade(topicMatch.reply, context.gradeLevel, topicMatch.levelId);
  }
  if (level && level.formula) {
    return `Core Pattern for Model ${level.id} (${level.title}): ${level.formula.eq}. ${level.formula.plain}\n\nWhat-If insight: ${level.formula.whatIf}`;
  }
  return 'Every pattern in Algebra & Functions boils down to seeing how inputs transform into outputs — and how a few clean parameters (m, b, a, h, k) sculpt the entire graph!\n\nAsk me about balance scales, slopes, linear systems, Safe Zones, functions, parabolas, roots, exponentials, logarithms, or transformations.';
}

function countTotalStars(stars) {
  if (!stars || typeof stars !== 'object') return 0;
  return Object.values(stars).reduce((acc, v) => acc + (Number(v) || 0), 0);
}

export function getAlgebraOfflineNovaReply(userText, context = {}) {
  const cleanPrompt = String(userText || '').trim();
  const lower = cleanPrompt.toLowerCase();
  const levelId = Number(context.levelId) || 0;
  const stage = Number(context.stage) || 0;
  const gradeLevel = context.gradeLevel || 'navigator';
  const band = getBand(gradeLevel);
  const level = levelId ? getAlgebraLevelById(levelId) : null;

  // 1. Stage 3 Quiz Mode: Strictly spoiler-free Socratic nudges!
  if (stage === 3) {
    return buildAlgebraQuizHint(cleanPrompt, context);
  }

  // 2. Stage 2 Live 3D Function Lab Coaching
  const asksLabHelp = /\b(hint|stuck|help|mission|slider|how do i|what do i|beat|complete|target|star|lab|scene|try|next)\b/.test(lower);
  if (stage === 2 && levelId && ALGEBRA_LAB_COACH[levelId] && (asksLabHelp || cleanPrompt.length < 18)) {
    const liveNote = context.labState ? `Checking your live 3D Function Lab (${context.labState}): ` : '';
    const parts = ALGEBRA_LAB_COACH[levelId].split('\n\n');
    return `${liveNote}${parts[0]}\n\n${parts[1] || 'Tweak one parameter slider at a time and watch how the curve responds!'}`;
  }

  // 3. Core Pattern / Function Codex Decoding
  if (/\b(core pattern|codex|decode|what if|parameters|formula|key parameters)\b/.test(lower)) {
    return buildPatternDecodeReply(cleanPrompt, context);
  }

  // 4. High-Confidence Primary Algebra Topic Match
  const topicMatch = findBestAlgebraTopicReply(cleanPrompt, levelId);
  const explicitStudyAsk = /\b(study tip|study tips|how do i study|practice|learn faster|remember)\b/.test(lower);
  if (topicMatch && topicMatch.primaryHits > 0 && !explicitStudyAsk) {
    return adaptReplyForGrade(topicMatch.reply, gradeLevel, topicMatch.levelId);
  }

  // 5. Grade-Adapted Learning & Pattern Intuition Coaching
  if (/\b(study tip|study tips|how do i study|confus[a-z]*|memoriz[a-z]*|study|homework|stuck on math|understand algebra)\b/.test(lower)) {
    return band.study;
  }

  // 6. Secondary Topic Matching across all 10 Algebra Moons
  if (topicMatch) {
    return adaptReplyForGrade(topicMatch.reply, gradeLevel, topicMatch.levelId);
  }

  // 7. Warm Greetings / Thanks / Who is Coach Nova
  if (/^(hi|hey|hello|yo|sup|good morning|good evening|thanks|thank you|thx)\b/.test(lower) || /\bwho are you\b/.test(lower)) {
    const earned = countTotalStars(context.stars);
    const starNote = earned > 0
      ? `You’ve already charted ${earned} stars across EQUINOX — awesome momentum!`
      : 'Ready to explore balance, curves, and visual patterns together!';
    const invite = level
      ? `Want an intuitive visual breakdown for Model ${level.id} (${level.title}), or a live walkthrough of its 3D Function Lab?`
      : 'Ask me about balance scales, slope, intersecting systems, Safe Zone inequalities, function machines, parabolas, roots, exponential growth, logarithms, or curve transformations!';
    return `Hey! I’m Coach Nova, your visual-first Algebra & Functions guide. ${starNote}\n\n${invite}`;
  }

  // 8. Context-Aware Active Moon Fallback
  if (level) {
    if (stage === 2 && ALGEBRA_LAB_COACH[level.id]) {
      const livePrefix = context.labState ? `Right now your 3D Function Lab reads ${context.labState}. ` : '';
      return `${livePrefix}${ALGEBRA_LAB_COACH[level.id]}`;
    }
    const brief = (level.gradeBriefs && level.gradeBriefs[gradeLevel]) || level.formula.plain;
    return `${band.opener} In Model ${level.id} (${level.title}), ${brief}\n\nWatch out for a common myth too — ${level.commonTrap.truth} ${band.nudge}`;
  }

  // 9. Global Grade-Aware Fallback
  const goalLine = context.goal
    ? `We’re building awesome momentum toward your goal ("${context.goal}")!`
    : 'Algebra & Functions is all about spotting visual patterns — not memorizing dry rules!';
  return `${goalLine} Ask me about any Model in EQUINOX — from balance scales and slopes to parabolas, factoring roots, exponential rockets, logarithms, or the Transformations Studio.\n\n${band.nudge}`;
}
