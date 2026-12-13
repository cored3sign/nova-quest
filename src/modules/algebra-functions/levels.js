/**
 * EQUINOX — Algebra & Functions Deep Curriculum (4 Realms · 10 Models · 40 Check-In Questions)
 * Grade-band adaptive (Explorer Gr 5–6 -> Scholar Gr 11–12) with visual pattern intuition
 * and Math Origin flashbacks. Zero test-prep clutter.
 */
import { ALGEBRA_COMICS } from './comics.js';

export const ALGEBRA_WORLDS = [
  {
    id: 1,
    name: 'World 1 · Expressions & Balance',
    sub: 'Variables, Equality & Rate of Change',
    accent: '#38BDF8',
    badge: 'BALANCE'
  },
  {
    id: 2,
    name: 'World 2 · Linear Systems & Modeling',
    sub: 'Intersections, Constraints & Safe Zones',
    accent: '#34D399',
    badge: 'SYSTEMS'
  },
  {
    id: 3,
    name: 'World 3 · Curves, Quadratics & Symmetry',
    sub: 'Functions, Parabolas & Factoring Roots',
    accent: '#A78BFA',
    badge: 'CURVES'
  },
  {
    id: 4,
    name: 'World 4 · Growth, Decay & Transformations',
    sub: 'Exponentials, Logarithms & Shape Shifting',
    accent: '#F59E0B',
    badge: 'HORIZONS'
  }
];

export const ALGEBRA_LEVELS = [
  {
    id: 1,
    world: 1,
    worldName: 'World 1 · Expressions & Balance',
    worldSub: 'Variables, Equality & Rate of Change',
    accent: '#38BDF8',
    icon: 'scale',
    title: 'Variables & The Balance Scale',
    subtitle: 'Treat every equation as a glowing cosmic balance scale — keep both sides fair to reveal the mystery inside x.',
    unlockReward: {
      key: 'nova',
      icon: 'sparkles',
      title: 'Coach Nova Unlocked!',
      desc: 'Meet your visual-first Algebra & Functions guide! Ask Coach Nova anytime for intuitive analogies, pattern breakdowns, or spoiler-free hints.'
    },
    comic: ALGEBRA_COMICS[1],
    gradeBriefs: {
      explorer: 'Discover how a mystery crate labeled x hides an unknown number — and how keeping a seesaw perfectly level unlocks its secret!',
      voyager: 'Use inverse operations on both sides of a linear equation to isolate the variable while preserving exact algebraic balance.',
      navigator: 'Connect symbolic manipulation (ax + b = c) to equivalence-preserving transformations and verify solutions through substitution.',
      scholar: 'Analyze algebraic equivalence classes: why invertible operations preserve solution sets while parameter collisions (a = c) separate unique, empty, and infinite solutions.'
    },
    realWorld: 'Every time you split a group bill, scale a recipe for extra friends, or calculate how many hours of chores earn a new guitar, you are balancing an equation for x!',
    commonTrap: {
      myth: 'The equals sign (=) means "here comes the final answer on the right."',
      truth: 'The equals sign means BOTH sides carry the exact same value right now — like a perfectly balanced scale where you can freely mirror moves on both pans!'
    },
    missionText: 'Balance the 3D cosmic scale by applying matching operations to both pans until a single x-crate stands isolated!',
    formula: {
      eq: 'ax + b = c  →  x = (c − b) / a',
      plain: 'Undo loose additions or subtractions first by doing the opposite on both sides, then divide both sides evenly by the multiplier a so x stands completely alone!',
      units: [
        { sym: 'x', name: 'Variable (Unknown)', desc: 'A placeholder symbol holding a mystery quantity we want to uncover' },
        { sym: 'a', name: 'Coefficient', desc: 'The number multiplying x — how many identical x-crates sit on the pan' },
        { sym: 'b, c', name: 'Constants', desc: 'Known unit weights that stay fixed while you balance the scale' }
      ],
      whatIf: 'What if you subtracted 3 from the left side of 2x + 3 = 11 without subtracting 3 from the right? The scale would tip immediately and tell you 2x = 11, leading to the wrong value for x!'
    },
    history: {
      era: 'c. 820 CE',
      who: 'Muhammad ibn Musa al-Khwarizmi (Baghdad)',
      story: 'Working in Baghdad’s House of Wisdom, al-Khwarizmi wrote a famous treatise on "al-jabr" (restoring and balancing equations) — giving the world the word "algebra" and showing how balancing both sides solves real trade and land puzzles!'
    },
    quiz: [
      {
        id: 'a1q1',
        q: 'Why does the equals sign (=) in 2x + 3 = 11 act like the center fulcrum of a balance scale?',
        opts: [
          'It tells you to always add all the numbers together',
          'It guarantees both sides hold the exact same total value, so any fair move must happen to both sides',
          'It means x can only ever equal 1'
        ],
        ans: 1,
        hint: 'Think about what happens to a level seesaw if you lift weights off only ONE side!',
        exp: 'Spot on! Equality is a two-sided balance — mirroring the same operation on both sides preserves truth at every step.',
        boss: false
      },
      {
        id: 'a1q2',
        q: 'You are solving 4x + 5 = 25. What is the cleanest first move to keep the scale balanced and get x closer to being alone?',
        opts: [
          'Subtract 5 from BOTH sides to get 4x = 20',
          'Add 5 to the right side only to get 4x = 30',
          'Divide 25 by 5 and ignore the 4x'
        ],
        ans: 0,
        hint: 'First peel off the loose +5 unit stones sitting next to the 4x crates!',
        exp: 'Nice move! Subtracting 5 from both sides leaves 4x = 20, and dividing both sides by 4 reveals x = 5.',
        boss: false
      },
      {
        id: 'a1q3',
        q: 'A friend solves 3x − 7 = 14 and gets x = 7. How can you verify their answer in 3 seconds without re-solving?',
        opts: [
          'Guess whether 7 feels lucky',
          'Substitute x = 7 back into the original equation: 3(7) − 7 = 21 − 7 = 14',
          'Multiply 14 by 7 and check if it is even'
        ],
        ans: 1,
        hint: 'Drop x = 7 right back into the mystery crates and see if both pans weigh 14!',
        exp: 'Exact check! Substitution is your built-in truth detector: 3(7) − 7 = 14 confirms the scale sits level.',
        boss: false
      },
      {
        id: 'a1q4',
        q: 'PATTERN BOSS: On a cosmic scale, 5x + 4 sits on the left pan and 2x + 19 sits on the right pan (5x + 4 = 2x + 19). What is the weight of one x-crate?',
        opts: [
          'x = 5',
          'x = 3',
          'x = 15'
        ],
        ans: 0,
        hint: 'First lift 2x off BOTH pans (leaving 3x + 4 = 19), then lift 4 stones off BOTH pans!',
        exp: 'Balance Master! Subtracting 2x gives 3x + 4 = 19; subtracting 4 gives 3x = 15; dividing by 3 unlocks x = 5!',
        boss: true
      }
    ]
  },

  {
    id: 2,
    world: 1,
    worldName: 'World 1 · Expressions & Balance',
    worldSub: 'Variables, Equality & Rate of Change',
    accent: '#38BDF8',
    icon: 'trending-up',
    title: 'Rate of Change & Slope',
    subtitle: 'See how steepness (m) and starting height (b) turn steady rhythms into straight lines across any grid.',
    unlockReward: {
      key: 'vault',
      icon: 'book-open',
      title: 'Function Codex Unlocked!',
      desc: 'Every core algebraic pattern you master now lives in your Function Codex — complete with key parameters and "What If?" thought experiments.'
    },
    comic: ALGEBRA_COMICS[2],
    gradeBriefs: {
      explorer: 'Climb glowing digital ramps and discover how "Rise over Run" measures steepness while b marks where your ramp starts!',
      voyager: 'Connect tables, graphs, and y = mx + b equations by reading slope as constant unit rate and b as the vertical y-intercept.',
      navigator: 'Interpret slope m = (y₂ − y₁)/(x₂ − x₁) as an invariant rate of change across any pair of collinear points and distinguish positive, negative, zero, and undefined slopes.',
      scholar: 'Link linear rate of change to average rate of change Δf/Δx, geometric similarity of slope triangles, and perpendicular/parallel slope invariants.'
    },
    realWorld: 'Wheelchair accessibility ramps, roof pitches, battery charging speeds (% per minute), and hiking trail grades all run directly on Rise over Run!',
    commonTrap: {
      myth: 'Slope is Run divided by Rise (Δx / Δy), or you read a line’s tilt from right to left.',
      truth: 'Always read graphs left-to-right and divide vertical Rise (Δy) by horizontal Run (Δx) — "you have to rise up before you run!"'
    },
    missionText: 'Tune Slope (m) and Intercept (b) in the 3D Ramp Studio so your glowing beam passes cleanly through both target beacons!',
    formula: {
      eq: 'y = mx + b,   m = (y₂ − y₁) / (x₂ − x₁)',
      plain: 'Start at height b on the y-axis, then every time x steps forward by 1 unit, y climbs (or drops) by exactly m units — tracing a perfectly straight line!',
      units: [
        { sym: 'm', name: 'Slope (Rate of Change)', desc: 'Vertical Rise divided by horizontal Run — how steep and which way the line tilts' },
        { sym: 'b', name: 'y-Intercept', desc: 'The starting output height on the vertical y-axis where x = 0' },
        { sym: 'Δy / Δx', name: 'Rise / Run', desc: 'Change in vertical height divided by change in horizontal distance between any two points' }
      ],
      whatIf: 'What if the slope m equals 0 in y = 0·x + 5? Then x has zero effect on height — y stays glued at 5 forever, drawing a flat horizontal line!'
    },
    history: {
      era: '1637 CE',
      who: 'René Descartes (La Géométrie)',
      story: 'Legend says Descartes watched a fly crawl across his gridded ceiling and realized any point’s location could be named by two numbers (x, y) — fusing geometry and algebra forever into the coordinate plane!'
    },
    quiz: [
      {
        id: 'a2q1',
        q: 'A glowing ramp passes through (1, 3) and (5, 11). What is its slope m?',
        opts: [
          'm = 2, because Rise is 11 − 3 = 8 and Run is 5 − 1 = 4, so 8 / 4 = 2',
          'm = 0.5, because 4 / 8 = 0.5',
          'm = 8, because you only look at the vertical rise'
        ],
        ans: 0,
        hint: 'Compute vertical change Δy = 11 − 3, divide by horizontal change Δx = 5 − 1!',
        exp: 'Clean Rise/Run! Rising 8 units across a run of 4 units gives a steady slope of 2 units up per 1 unit right.',
        boss: false
      },
      {
        id: 'a2q2',
        q: 'In the equation y = −3x + 12, what story do the numbers −3 and +12 tell on the graph?',
        opts: [
          'The line starts at y = −3 and climbs upward by 12 each step',
          'The line starts at y = 12 (when x = 0) and drops downward by 3 for every +1 step right',
          'The line is completely flat at height 12'
        ],
        ans: 1,
        hint: 'Match y = mx + b: which number multiplies x (the rate) and which number stands alone (the starting anchor)?',
        exp: 'Exactly right! Starting anchor b = 12 on the y-axis, and negative slope m = −3 sends the line sliding downhill by 3 each step.',
        boss: false
      },
      {
        id: 'a2q3',
        q: 'A spacecraft cruises at a constant altitude of 400 km (y = 400) for 6 hours. What is the slope of its altitude-vs-time line?',
        opts: [
          'Slope = 400',
          'Slope = 0, because altitude rises by 0 km while time moves forward',
          'Slope = −400'
        ],
        ans: 1,
        hint: 'If height never changes, what is the vertical Rise (Δy) in Rise / Run?',
        exp: 'Zero rise divided by any positive run equals 0! Every horizontal line has slope m = 0.',
        boss: false
      },
      {
        id: 'a2q4',
        q: 'PATTERN BOSS: A scooter rental charges a flat $4 unlock fee plus $0.50 per minute. After how many minutes does the total cost hit $14?',
        opts: [
          '10 minutes',
          '20 minutes',
          '28 minutes'
        ],
        ans: 1,
        hint: 'Write the line y = 0.5x + 4, set y = 14, subtract the $4 unlock fee, and divide by $0.50/min!',
        exp: 'Slope-Intercept Boss! Setting 0.5x + 4 = 14 leaves 0.5x = 10, so x = 20 minutes of cruising!',
        boss: true
      }
    ]
  },

  {
    id: 3,
    world: 2,
    worldName: 'World 2 · Linear Systems & Modeling',
    worldSub: 'Intersections, Constraints & Safe Zones',
    accent: '#34D399',
    icon: 'arrow-left-right',
    title: 'Intersecting Paths',
    subtitle: 'Track two linear stories on one grid to pinpoint their exact rendezvous — or spot when they stay parallel forever.',
    unlockReward: {
      key: 'profile',
      icon: 'trophy',
      title: 'Hero Profile & Math Origins Unlocked!',
      desc: 'Track your Star mastery across every Realm, earn secret pattern badges, and unlock Math Origin Flashbacks inside every lesson!'
    },
    comic: ALGEBRA_COMICS[3],
    gradeBriefs: {
      explorer: 'Guide two glowing starship tracks across a grid to discover the exact glowing point where both beams cross!',
      voyager: 'Solve two-line systems visually by finding their intersection point and algebraically by setting expressions equal (substitution).',
      navigator: 'Compare graphing, substitution, and elimination to solve 2×2 linear systems and classify consistent, inconsistent (parallel), and dependent (coincident) systems.',
      scholar: 'Connect geometric intersections to linear combinations, row operations, and the 2×2 determinant condition (ad − bc ≠ 0) for unique solvability.'
    },
    realWorld: 'Air traffic controllers, break-even business planners (when revenue overtakes cost), and GPS triangulation all rely on finding where linear models intersect!',
    commonTrap: {
      myth: 'Every pair of straight lines drawn on a flat plane must cross at one point eventually.',
      truth: 'Lines with identical slopes and different y-intercepts stay the exact same distance apart forever — zero solutions! And identical lines overlap at infinitely many points.'
    },
    missionText: 'Steer Track B’s slope and intercept until both flight paths intersect right inside the glowing Rendezvous Beacon!',
    formula: {
      eq: 'y = m₁x + b₁  and  y = m₂x + b₂  →  m₁x + b₁ = m₂x + b₂',
      plain: 'At the intersection point, both lines share the exact same x AND the exact same y — so setting their right-hand expressions equal solves directly for the meeting coordinate!',
      units: [
        { sym: '(x, y)', name: 'Intersection Solution', desc: 'The unique coordinate pair that satisfies BOTH equations simultaneously' },
        { sym: 'm₁ ≠ m₂', name: 'Crossing Lines', desc: 'Different slopes guarantee exactly 1 intersection point somewhere on the plane' },
        { sym: 'm₁ = m₂', name: 'Parallel or Same', desc: 'Matching slopes produce 0 solutions (different b) or infinite solutions (same b)' }
      ],
      whatIf: 'What if two bike-share companies charge the exact same $2/hour rate, but Company A has a $5 start fee and Company B has a $0 start fee? Their cost lines are parallel — Company A will ALWAYS stay $5 higher!'
    },
    history: {
      era: 'c. 150 BCE',
      who: 'Nine Chapters on the Mathematical Art (Han China)',
      story: 'Long before modern European algebra, mathematicians in Han Dynasty China arranged grain-and-livestock systems into bamboo counting-rod grids (Fangcheng) — inventing matrix elimination nearly 2,000 years before Gauss!'
    },
    quiz: [
      {
        id: 'a3q1',
        q: 'What makes the point (3, 7) the solution to a system of two linear equations?',
        opts: [
          'It lies on the first line only',
          'Plugging x = 3 and y = 7 makes BOTH equations true at the exact same time',
          '3 plus 7 equals 10'
        ],
        ans: 1,
        hint: 'Picture where the two glowing beams cross — how many lines does that single dot belong to?',
        exp: 'Nailed it! A system solution is a shared truth — it sits on BOTH lines simultaneously.',
        boss: false
      },
      {
        id: 'a3q2',
        q: 'Where do the lines y = 2x + 1 and y = x + 4 intersect?',
        opts: [
          '(3, 7)',
          '(4, 1)',
          '(2, 5)'
        ],
        ans: 0,
        hint: 'Set 2x + 1 = x + 4 to find x, then plug that x back into either equation to get y!',
        exp: 'Smooth substitution! Solving 2x + 1 = x + 4 gives x = 3, and y = 3 + 4 = 7 — both lines meet at (3, 7).',
        boss: false
      },
      {
        id: 'a3q3',
        q: 'Without graphing, how many solutions does the system y = −4x + 9 and y = −4x − 2 have?',
        opts: [
          'Exactly 1 solution',
          '0 solutions, because both lines have slope −4 with different y-intercepts (parallel)',
          'Infinitely many solutions'
        ],
        ans: 1,
        hint: 'Check their slopes first! Both lines tilt downward at the exact same rate (−4), starting at 9 and −2.',
        exp: 'Sharp eye! Same slope + different intercepts = parallel tracks that never meet (0 solutions).',
        boss: false
      },
      {
        id: 'a3q4',
        q: 'PATTERN BOSS: Maker Club A charges $10 to join plus $3 per workshop. Maker Club B charges $0 to join plus $5 per workshop. After how many workshops do both clubs cost the exact same total?',
        opts: [
          '3 workshops ($19)',
          '5 workshops ($25)',
          '10 workshops ($40)'
        ],
        ans: 1,
        hint: 'Set 10 + 3x = 5x, subtract 3x from both sides, and see when Club B’s steeper $5/workshop line catches up!',
        exp: 'System Strategist! 10 + 3x = 5x gives 10 = 2x, so x = 5 workshops ($25 each). Beyond 5 workshops, Club A saves money!',
        boss: true
      }
    ]
  },

  {
    id: 4,
    world: 2,
    worldName: 'World 2 · Linear Systems & Modeling',
    worldSub: 'Intersections, Constraints & Safe Zones',
    accent: '#34D399',
    icon: 'shield',
    title: 'Inequalities & Safe Zones',
    subtitle: 'Carve the coordinate plane into glowing feasible regions where every budget, weight, and safety constraint holds true.',
    unlockReward: {
      key: 'store',
      icon: 'store',
      title: 'Starlight Supply Store Unlocked!',
      desc: 'Spend the Starlight you earn from mastering patterns on cosmic themes, glowing curve trails, and studio upgrades!'
    },
    comic: ALGEBRA_COMICS[4],
    gradeBriefs: {
      explorer: 'Build glowing force-field Safe Zones on the grid and learn why multiplying by a negative number flips the arrow like a mirror!',
      voyager: 'Graph linear inequalities with solid vs. dashed boundaries, test points like (0, 0), and shade overlapping multi-constraint Safe Zones.',
      navigator: 'Model real-world resource constraints with systems of linear inequalities and identify vertices of the feasible region.',
      scholar: 'Formulate convex feasible polytopes and apply linear programming corner-point optimality to maximize or minimize linear objectives.'
    },
    realWorld: 'Rocket payload limits, hospital staffing schedules, battery thermal safety windows, and airline route optimizers all solve systems of inequalities!',
    commonTrap: {
      myth: 'Multiplying or dividing an inequality by a negative number works just like an equation — the sign stays pointing the same way.',
      truth: 'Multiplying by a negative flips the entire number line across zero (2 < 5 becomes −2 > −5), so you MUST reverse the inequality sign!'
    },
    missionText: 'Adjust the two boundary shields and test-probe coordinates so your rover lands cleanly inside the overlapping Safe Zone!',
    formula: {
      eq: 'y ≤ m₁x + b₁   AND   y ≥ m₂x + b₂',
      plain: 'Each inequality draws a border line (solid for ≤/≥, dashed for </>) and shades the entire half-plane of valid solutions. Where shaded zones overlap, EVERY rule is satisfied at once!',
      units: [
        { sym: '≤, ≥', name: 'Solid Inclusive Border', desc: 'Points lying directly on the boundary line count as valid solutions' },
        { sym: '<, >', name: 'Dashed Strict Border', desc: 'Boundary marks the edge, but points directly on the line are excluded' },
        { sym: '× (−1)', name: 'Negative Sign Flip', desc: 'Multiplying or dividing by any negative number reverses the inequality direction' }
      ],
      whatIf: 'What if you require BOTH y > x + 4 AND y < x − 2 at the same time? The two shaded regions pull apart with an empty gap in between — creating zero feasible solutions!'
    },
    history: {
      era: '1947 CE',
      who: 'George Dantzig (Linear Programming)',
      story: 'Tasked with optimizing complex supply schedules, George Dantzig invented the Simplex Method — showing how hopping along the corners of a multi-dimensional inequality Safe Zone finds the absolute best plan in seconds!'
    },
    quiz: [
      {
        id: 'a4q1',
        q: 'When graphing the inequality y < 2x + 3, should the boundary line y = 2x + 3 be drawn solid or dashed?',
        opts: [
          'Solid, because points on the line satisfy y < 2x + 3',
          'Dashed, because the strict "<" symbol excludes points sitting right on the boundary line',
          'Neither — inequalities do not have boundary lines'
        ],
        ans: 1,
        hint: 'Check whether "<" includes the "=" bar underneath it!',
        exp: 'Clean read! Strict inequalities (< or >) always use a dashed fence to show the border itself is excluded.',
        boss: false
      },
      {
        id: 'a4q2',
        q: 'You solve −3x ≤ 12 by dividing both sides by −3. What is the correct result?',
        opts: [
          'x ≤ −4',
          'x ≥ −4, because dividing by a negative number flips the inequality sign',
          'x ≥ 4'
        ],
        ans: 1,
        hint: 'Remember the number-line mirror reflex whenever you multiply or divide by a negative!',
        exp: 'Mirror reflex unlocked! Test x = 0: −3(0) = 0 ≤ 12 is true, confirming x ≥ −4 is the right half of the number line.',
        boss: false
      },
      {
        id: 'a4q3',
        q: 'To check which side of y ≥ 2x − 4 to shade, you test the origin (0, 0). Plugging in gives 0 ≥ −4 (TRUE). What does that mean?',
        opts: [
          'Shade the entire half-plane containing the point (0, 0)',
          'Shade the opposite side away from (0, 0)',
          'Only the single point (0, 0) is a solution'
        ],
        ans: 0,
        hint: 'One true scout point represents its entire side of the fence!',
        exp: 'Fastest shading trick in algebra! Since (0, 0) satisfies 0 ≥ −4, its whole side of the boundary glows green.',
        boss: false
      },
      {
        id: 'a4q4',
        q: 'PATTERN BOSS: A drone battery pack can carry at most 10 kg total (x + y ≤ 10), and needs at least 3 kg of camera gear (y ≥ 3). Which cargo combo (x, y) sits inside the Safe Zone?',
        opts: [
          '(8 kg battery, 3 kg camera)',
          '(6 kg battery, 4 kg camera)',
          '(5 kg battery, 2 kg camera)'
        ],
        ans: 1,
        hint: 'Check BOTH rules for each pair: does x + y stay ≤ 10, AND is y ≥ 3?',
        exp: 'Safe Zone Commander! (6, 4) totals 10 kg (≤ 10) and carries 4 kg of camera (≥ 3) — passing every constraint at once!',
        boss: true
      }
    ]
  },

  {
    id: 5,
    world: 3,
    worldName: 'World 3 · Curves, Quadratics & Symmetry',
    worldSub: 'Functions, Parabolas & Factoring Roots',
    accent: '#A78BFA',
    icon: 'cog',
    title: 'Functions as Machines',
    subtitle: 'Drop inputs into glowing rule-machines, sweep the Vertical Line Laser, and map out Domain and Range.',
    unlockReward: null,
    comic: ALGEBRA_COMICS[5],
    gradeBriefs: {
      explorer: 'Test glowing Input–Output machines where every input gives one dependable answer — and spot curves that pass the Vertical Line Laser!',
      voyager: 'Read and evaluate function notation f(x), test graphs with the vertical line test, and identify domain (x-span) and range (y-span).',
      navigator: 'Distinguish relations from functions, determine natural domain restrictions (avoiding division by zero and negative square roots), and interpret piecewise or nonlinear mappings.',
      scholar: 'Formalize injectivity (one-to-one), invertibility (horizontal line test), and non-commutative function composition f(g(x)) vs. g(f(x)).'
    },
    realWorld: 'Every button in a video game, spreadsheet formula, weather sensor, and music synthesizer is a function taking inputs and returning predictable outputs!',
    commonTrap: {
      myth: 'f(x) means "f multiplied by x," just like 3(x) means 3 times x.',
      truth: 'f(x) is function notation read "f of x" — f is the NAME of the machine, and x is the input dropped inside!'
    },
    missionText: 'Drop test inputs through the 3D Function Machine and sweep the Vertical Line Laser to classify every curve cleanly!',
    formula: {
      eq: 'Input x  →  [ Machine f ]  →  Unique Output f(x)',
      plain: 'A relation is a true function when EVERY valid input x in the Domain maps to ONE and only one output f(x) in the Range — never splitting into two conflicting outputs.',
      units: [
        { sym: 'f(x)', name: 'Function Output', desc: 'The single result produced by feeding input x into machine f' },
        { sym: 'Domain', name: 'Allowed Inputs (x)', desc: 'All x-values the machine can safely process without breaking' },
        { sym: 'Range', name: 'Possible Outputs (y)', desc: 'All y-values the machine can actually produce' }
      ],
      whatIf: 'What if two DIFFERENT inputs (like x = −3 and x = +3) produce the SAME output (9) in f(x) = x²? Totally legal! A function only forbids ONE input from producing TWO different outputs.'
    },
    history: {
      era: '1734 CE',
      who: 'Leonhard Euler (Function Notation)',
      story: 'Swiss mathematician Leonhard Euler introduced the sleek notation f(x) in 1734 — giving scientists and coders a universal way to name, combine, and reuse mathematical machines across all of physics and computing!'
    },
    quiz: [
      {
        id: 'a5q1',
        q: 'Given the function machine f(x) = 3x² − 2, what output pops out when you drop in x = 4?',
        opts: [
          'f(4) = 46, because 3(4²) − 2 = 3(16) − 2 = 46',
          'f(4) = 142, because (3 × 4)² − 2 = 142',
          'f(4) = 22, because 3(8) − 2 = 22'
        ],
        ans: 0,
        hint: 'Follow order of operations inside the machine: square x = 4 first, then multiply by 3, then subtract 2!',
        exp: 'Machine precision! 4² = 16, times 3 is 48, minus 2 gives f(4) = 46.',
        boss: false
      },
      {
        id: 'a5q2',
        q: 'You sweep a vertical laser across a circle centered at the origin, and the laser hits BOTH the top arc and bottom arc at x = 0. What does this prove?',
        opts: [
          'A circle is a valid function of x',
          'A full circle is NOT a function of x, because one input x produces two different y-outputs',
          'A circle has no domain'
        ],
        ans: 1,
        hint: 'Remember the golden rule of a reliable machine: one input can only return ONE output!',
        exp: 'Vertical Line Laser verified! Two hits on one vertical line mean one x tries to yield two y-values — so it’s a relation, not a function.',
        boss: false
      },
      {
        id: 'a5q3',
        q: 'For the machine g(x) = 1 / (x − 5), which single x-value must be excluded from the Domain?',
        opts: [
          'x = 0',
          'x = 5, because plugging in 5 causes division by zero',
          'x = −5'
        ],
        ans: 1,
        hint: 'Check what makes the denominator (x − 5) equal to zero!',
        exp: 'Domain guardian! Division by zero crashes the machine, so every real number EXCEPT x = 5 belongs to the Domain.',
        boss: false
      },
      {
        id: 'a5q4',
        q: 'PATTERN BOSS: Look at the mapping {(−2, 4), (0, 0), (2, 4), (3, 9)}. Is this a valid function, and what is its Range?',
        opts: [
          'Not a function, because 4 appears twice as an output',
          'Yes, it IS a function (every x has one output), and its Range is {0, 4, 9}',
          'Yes, it IS a function, and its Range is {−2, 0, 2, 3}'
        ],
        ans: 1,
        hint: 'Different inputs (−2 and +2) are allowed to share the same output! And remember: Range lists the y-outputs.',
        exp: 'Function Master! Each x-input maps cleanly to one y-output, and collecting the outputs gives Range {0, 4, 9}!',
        boss: true
      }
    ]
  },

  {
    id: 6,
    world: 3,
    worldName: 'World 3 · Curves, Quadratics & Symmetry',
    worldSub: 'Functions, Parabolas & Factoring Roots',
    accent: '#A78BFA',
    icon: 'orbit',
    title: 'Sculpting the Parabola',
    subtitle: 'Dial a, h, and k in vertex form to bend straight lines into symmetric U-curves, arches, and satellite dishes.',
    unlockReward: null,
    comic: ALGEBRA_COMICS[6],
    gradeBriefs: {
      explorer: 'Sculpt glowing rainbow arches and valleys with three fun dials — moving the turning point (vertex) and flipping the curve up or down!',
      voyager: 'Master vertex form y = a(x − h)² + k to read the vertex (h, k), axis of symmetry x = h, and opening direction right off the equation.',
      navigator: 'Connect vertex form and standard form y = ax² + bx + c, using symmetry and x = −b/(2a) to locate maximums and minimums in trajectory models.',
      scholar: 'Derive vertex coordinates via completing the square and connect parabolic reflective focus geometry to quadratic optimization.'
    },
    realWorld: 'Suspension bridge cables, solar cookers, car headlights, and every flying soccer ball trace parabolas because gravity curves motion quadratically!',
    commonTrap: {
      myth: 'In y = (x − 3)² + 5, the vertex is at (−3, 5) because of the minus sign.',
      truth: 'The vertex sits at (+3, 5)! Inside (x − h)², you ask what x makes the squared bowl hit zero: x = +3 makes (3 − 3)² = 0!'
    },
    missionText: 'Sculpt parameters a, h, and k in the 3D Parabola Lab so your glowing arch clears the barrier and lands cleanly on the target!',
    formula: {
      eq: 'y = a(x − h)² + k',
      plain: 'The vertex (h, k) anchors the exact turning point of the parabola, the mirror line x = h splits it into twin halves, and a controls whether it smiles upward (a > 0) or arches downward (a < 0) — plus how narrow or wide it bends!',
      units: [
        { sym: '(h, k)', name: 'Vertex (Turning Point)', desc: 'The lowest valley (a > 0) or highest peak (a < 0) of the parabola' },
        { sym: 'a', name: 'Stretch & Flip Dial', desc: 'Sign sets up/down direction; larger |a| squeezes narrow, smaller |a| widens' },
        { sym: 'x = h', name: 'Axis of Symmetry', desc: 'Vertical mirror line dividing the parabola into two identical halves' }
      ],
      whatIf: 'What if you dial a all the way to 0 in y = a(x − h)² + k? The x² curve vanishes completely, flattening the parabola into the horizontal line y = k!'
    },
    history: {
      era: '1609 CE',
      who: 'Galileo Galilei (Projectile Parabolas)',
      story: 'By rolling bronze balls down grooved wooden ramps and timing their drops, Galileo proved that every thrown object under gravity traces a mathematically pure parabola — uniting algebra with the flight of stars and rockets!'
    },
    quiz: [
      {
        id: 'a6q1',
        q: 'What are the vertex coordinates of the parabola y = 3(x − 4)² + 7?',
        opts: [
          '(−4, 7)',
          '(4, 7)',
          '(3, 7)'
        ],
        ans: 1,
        hint: 'Match y = a(x − h)² + k carefully — what value of x makes (x − 4) equal to zero?',
        exp: 'Exact vertex read! When x = 4, the squared term hits 0 and y = 7, placing the valley right at (4, 7).',
        boss: false
      },
      {
        id: 'a6q2',
        q: 'How does changing a from +1 to −0.5 transform the parabola y = x² into y = −0.5x²?',
        opts: [
          'It flips upside-down (opens downward) AND becomes wider than y = x²',
          'It flips upside-down AND becomes much narrower',
          'It shifts downward by 0.5 units without changing shape'
        ],
        ans: 0,
        hint: 'Split a = −0.5 into two clues: the negative sign (flip) and |−0.5| < 1 (vertical flatten/widen)!',
        exp: 'Sculptor’s eye! Negative a flips the smile into a downward arch, and |a| = 0.5 compresses heights in half, making the arch wider.',
        boss: false
      },
      {
        id: 'a6q3',
        q: 'A parabola has its vertex at (2, 10) and passes through the point (5, 1). Using mirror symmetry, what other point MUST lie on the parabola?',
        opts: [
          '(−1, 1)',
          '(−5, 1)',
          '(2, 1)'
        ],
        ans: 0,
        hint: 'x = 5 is 3 units to the RIGHT of the mirror line x = 2 — step 3 units to the LEFT of x = 2!',
        exp: 'Mirror magic! 2 − 3 = −1, so (−1, 1) sits at the exact same height as (5, 1).',
        boss: false
      },
      {
        id: 'a6q4',
        q: 'PATTERN BOSS: A fountain water jet follows h(t) = −5(t − 2)² + 20, where h is height in meters and t is seconds. What is the MAXIMUM height of the water jet and when does it happen?',
        opts: [
          '20 meters high at t = 2 seconds',
          '5 meters high at t = 20 seconds',
          '20 meters high at t = −2 seconds'
        ],
        ans: 0,
        hint: 'Because a = −5 is negative, the vertex (h, k) is the highest peak of the entire water arc!',
        exp: 'Parabola Architect! Since −5(t − 2)² can never be positive, height peaks at 20 meters right when t = 2 seconds!',
        boss: true
      }
    ]
  },

  {
    id: 7,
    world: 3,
    worldName: 'World 3 · Curves, Quadratics & Symmetry',
    worldSub: 'Functions, Parabolas & Factoring Roots',
    accent: '#A78BFA',
    icon: 'key-round',
    title: 'Factoring & Roots Unveiled',
    subtitle: 'Unlock the x-intercepts where parabolas touch ground using factoring, the Zero-Product superpower, and the Discriminant.',
    unlockReward: null,
    comic: ALGEBRA_COMICS[7],
    gradeBriefs: {
      explorer: 'Discover how breaking a quadratic into two friendly factors reveals the exact takeoff and landing spots where a curve hits zero!',
      voyager: 'Factor x² + bx + c into (x − r₁)(x − r₂), apply the Zero-Product Property, and see roots visually as x-intercepts on a graph.',
      navigator: 'Connect factored form, standard form, the Quadratic Formula, and the discriminant Δ = b² − 4ac to count and compute exact real roots.',
      scholar: 'Apply Vieta’s sum-and-product root relations and understand how Δ < 0 naturally motivates complex conjugate roots in C.'
    },
    realWorld: 'Engineers compute quadratic roots to find where an arched bridge meets the riverbank, when a launched drone returns to ground, and where profit breaks even!',
    commonTrap: {
      myth: 'If (x − 3)(x + 5) = 0, then the roots are x = −3 and x = +5.',
      truth: 'Flip the signs by setting each factor to zero! x − 3 = 0 gives x = +3, and x + 5 = 0 gives x = −5.'
    },
    missionText: 'Drag the twin roots r₁ and r₂ in the 3D Root Lab until the expanded parabola matches the target arch and discriminant readout!',
    formula: {
      eq: 'a(x − r₁)(x − r₂) = 0,   Δ = b² − 4ac',
      plain: 'When a product of factors equals zero, at least one factor MUST be zero — instantly unlocking the x-intercepts r₁ and r₂! And the discriminant Δ = b² − 4ac counts how many real roots exist (2, 1, or 0).',
      units: [
        { sym: 'r₁, r₂', name: 'Roots (Zeros)', desc: 'The x-coordinates where the parabola crosses ground level y = 0' },
        { sym: 'Δ', name: 'Discriminant (b² − 4ac)', desc: 'Root detector: > 0 gives 2 real roots, = 0 gives 1 touch root, < 0 gives 0 real roots' },
        { sym: 'ZPP', name: 'Zero-Product Rule', desc: 'If A · B = 0, then either A = 0 or B = 0' }
      ],
      whatIf: 'What if a parabola opens upward (a > 0) and its vertex sits ABOVE the x-axis at (2, 5)? It never touches ground y = 0, so its discriminant Δ = b² − 4ac is strictly negative (0 real roots)!'
    },
    history: {
      era: 'c. 628 CE',
      who: 'Brahmagupta (India)',
      story: 'In his astronomical masterpiece Brāhmasphuṭasiddhānta, Indian mathematician Brahmagupta wrote out the first explicit general rule for solving quadratic equations — alongside the first formal rules for computing with zero and negative numbers!'
    },
    quiz: [
      {
        id: 'a7q1',
        q: 'Which factored form matches the quadratic x² − 7x + 12?',
        opts: [
          '(x − 3)(x − 4)',
          '(x + 3)(x + 4)',
          '(x − 2)(x − 6)'
        ],
        ans: 0,
        hint: 'Look for two numbers that MULTIPLY to +12 and ADD to −7!',
        exp: 'Factoring flow! (−3) × (−4) = +12 and (−3) + (−4) = −7, so (x − 3)(x − 4) nails it.',
        boss: false
      },
      {
        id: 'a7q2',
        q: 'By the Zero-Product Property, what are the roots of (x + 6)(x − 1) = 0?',
        opts: [
          'x = 6 and x = −1',
          'x = −6 and x = 1',
          'x = 0 and x = −6'
        ],
        ans: 1,
        hint: 'Set each mini-equation to zero separately: x + 6 = 0 and x − 1 = 0!',
        exp: 'Clean zero-product unlock! Plugging in x = −6 or x = 1 turns one factor to 0, making the whole product 0.',
        boss: false
      },
      {
        id: 'a7q3',
        q: 'A quadratic has discriminant Δ = b² − 4ac = 0. What does its graph look like near the x-axis?',
        opts: [
          'It crosses the x-axis at two separate points',
          'Its vertex touches the x-axis at exactly ONE point and bounces back',
          'It floats completely above the x-axis without ever touching it'
        ],
        ans: 1,
        hint: 'In (−b ± √Δ) / 2a, what happens to the ±√0 part when Δ = 0?',
        exp: 'Double-root beauty! When √Δ = 0, both roots merge into one single tangent touch right at the vertex.',
        boss: false
      },
      {
        id: 'a7q4',
        q: 'PATTERN BOSS: A parabola crosses the x-axis at x = −2 and x = 6. Where MUST its vertical axis of symmetry (and vertex x-coordinate) sit?',
        opts: [
          'x = 2 (the exact midpoint halfway between −2 and 6)',
          'x = 4',
          'x = 0'
        ],
        ans: 0,
        hint: 'Every parabola is a perfect mirror! Average the two roots: (−2 + 6) / 2.',
        exp: 'Symmetry Boss! Halfway between −2 and 6 is (−2 + 6)/2 = 2 — linking roots and vertex geometry in one effortless leap!',
        boss: true
      }
    ]
  },

  {
    id: 8,
    world: 4,
    worldName: 'World 4 · Growth, Decay & Transformations',
    worldSub: 'Exponentials, Logarithms & Shape Shifting',
    accent: '#F59E0B',
    icon: 'rocket',
    title: 'Exponential Super-Growth',
    subtitle: 'Watch repeated multiplication launch past straight lines — from doubling colonies and compound savings to gentle decay.',
    unlockReward: null,
    comic: ALGEBRA_COMICS[8],
    gradeBriefs: {
      explorer: 'Compare adding step-by-step with multiplying step-by-step and watch how doubling starts tiny before rocketing to the stars!',
      voyager: 'Model growth and decay with y = a · b^x, reading a as the starting amount and b as the constant growth/decay multiplier.',
      navigator: 'Contrast linear vs. exponential rates of change, write percentage growth/decay bases b = 1 ± r, and recognize horizontal asymptotes.',
      scholar: 'Connect discrete compounding (1 + r/n)^(nt) to continuous growth A·e^(rt) and understand Euler’s number e as the natural growth base.'
    },
    realWorld: 'Compound savings accounts, coral and bacteria colonies, computing power, and viral ideas all follow exponential multiplication!',
    commonTrap: {
      myth: 'A 10% increase each year means the base b is 0.10 (y = a · 0.10^x).',
      truth: 'Multiplying by 0.10 shrinks your amount by 90%! A 10% growth keeps 100% AND adds 10%, so the growth multiplier is b = 1 + 0.10 = 1.10!'
    },
    missionText: 'Tune initial size (a) and multiplier (b) in the 3D Colony Lab to hit the target population curve and spot where exponential overtakes linear!',
    formula: {
      eq: 'y = a · b^x   (b = 1 + r for growth,  b = 1 − r for decay)',
      plain: 'Start with a items at x = 0, then multiply by the factor b every single step! If b > 1 the curve explodes upward; if 0 < b < 1 it decays smoothly toward y = 0 without ever reaching it.',
      units: [
        { sym: 'a', name: 'Initial Value', desc: 'Starting quantity at x = 0 (since b⁰ = 1, y = a · 1 = a)' },
        { sym: 'b', name: 'Growth / Decay Factor', desc: 'Constant multiplier applied each step (> 1 grows, between 0 and 1 decays)' },
        { sym: 'y = 0', name: 'Horizontal Asymptote', desc: 'Invisible floor line that positive exponential curves approach endlessly without touching' }
      ],
      whatIf: 'What if you start with 1 penny that doubles every day for 30 days versus getting $10,000 a day? By Day 30, the doubling penny explodes past $5 MILLION while the steady linear line reaches $300,000!'
    },
    history: {
      era: 'c. 1256 CE',
      who: 'The Wheat & Chessboard Legend (Ibn Khallikan)',
      story: 'An ancient story tells of a sage asking a king for 1 grain of wheat on square 1 of a chessboard, 2 on square 2, 4 on square 3, doubling across all 64 squares — totaling 2⁶⁴ − 1 grains, more wheat than Earth grows in centuries!'
    },
    quiz: [
      {
        id: 'a8q1',
        q: 'In the exponential model P(t) = 50 · (1.25)^t, what do the numbers 50 and 1.25 represent?',
        opts: [
          'Starts at 50 and grows by 25% each time step',
          'Starts at 1.25 and adds 50 each time step',
          'Starts at 50 and shrinks by 25% each time step'
        ],
        ans: 0,
        hint: 'Match a · b^t: a is the start at t = 0, and compare b = 1.25 to 1 + r!',
        exp: 'Exact read! Starting population a = 50, and multiplier 1.25 = 1 + 0.25 means +25% growth every step.',
        boss: false
      },
      {
        id: 'a8q2',
        q: 'Which of these equations represents EXPONENTIAL DECAY?',
        opts: [
          'y = 200 · (1.08)^x',
          'y = 200 · (0.85)^x',
          'y = 200 − 15x'
        ],
        ans: 1,
        hint: 'Exponential decay has x in the exponent AND a base b strictly between 0 and 1!',
        exp: 'Spot on! Multiplying by 0.85 each step keeps 85% (a 15% exponential drop each round), while 200 − 15x is linear.',
        boss: false
      },
      {
        id: 'a8q3',
        q: 'Why does the decay curve y = 100 · (0.5)^x approach y = 0 forever without ever becoming negative?',
        opts: [
          'Because taking half of a positive number always leaves a smaller positive number',
          'Because exponents stop working after x = 10',
          'Because 0.5 times 0.5 is negative'
        ],
        ans: 0,
        hint: 'Try halving 100 → 50 → 25 → 12.5 → ... Can cutting a positive piece in half ever give less than zero?',
        exp: 'Asymptote intuition! Half of a positive quantity is always positive — creating the horizontal asymptote floor at y = 0.',
        boss: false
      },
      {
        id: 'a8q4',
        q: 'PATTERN BOSS: Planet A’s solar array adds +100 MW every year (linear: 100 + 100t). Planet B starts at just 10 MW but doubles every year (exponential: 10 · 2^t). At t = 6 years, which planet produces more power?',
        opts: [
          'Planet A (700 MW vs. 640 MW) — though Planet B blasts past it on Year 7 (1,280 MW vs. 800 MW)!',
          'Planet B already produces 10,000 MW at t = 6',
          'Both planets produce the exact same power forever'
        ],
        ans: 0,
        hint: 'Compute both at t = 6: Planet A = 100 + 600 = 700, while Planet B = 10 × 2⁶ = 10 × 64 = 640!',
        exp: 'Exponential Strategist! At t = 6 Planet A still leads 700 to 640, and just ONE year later Planet B doubles to 1,280 MW and never looks back!',
        boss: true
      }
    ]
  },

  {
    id: 9,
    world: 4,
    worldName: 'World 4 · Growth, Decay & Transformations',
    worldSub: 'Exponentials, Logarithms & Shape Shifting',
    accent: '#F59E0B',
    icon: 'clock',
    title: 'Logarithms & Half-Life',
    subtitle: 'Use logarithms as the rewind button for exponents — unlocking atomic half-life clocks, decibels, and earthquake scales.',
    unlockReward: null,
    comic: ALGEBRA_COMICS[9],
    gradeBriefs: {
      explorer: 'Meet the Logarithm Detective who asks one simple question: "How many times did we multiply the base to reach this number?"',
      voyager: 'Convert fluently between exponential form b^y = x and logarithmic form log_b(x) = y, and count half-lives in radioactive decay.',
      navigator: 'Solve exponential equations with logarithms, recognize inverse symmetry across y = x, and interpret base-10 log scales (pH, decibels, Richter).',
      scholar: 'Apply logarithm laws (product, quotient, power, change-of-base) to linearize exponential data and solve continuous half-life models with ln.'
    },
    realWorld: 'Carbon-14 fossil dating, sound decibels, earthquake Richter magnitudes, chemistry pH levels, and musical octaves are all built on logarithms!',
    commonTrap: {
      myth: 'A Richter magnitude 6 earthquake is only slightly stronger than a magnitude 5 (like 6 vs. 5).',
      truth: 'Because the Richter scale is base-10 logarithmic, EVERY +1 step means 10× greater seismic wave amplitude (and about 31.6× more energy)!'
    },
    missionText: 'Read the Carbon-14 Half-Life Clock in the 3D Decay Lab and use logarithms to date the mystery artifact to within 500 years!',
    formula: {
      eq: 'b^y = x   ⇔   log_b(x) = y',
      plain: 'A logarithm is simply an exponent in disguise! Asking for log_b(x) means asking "what power y do I raise base b to in order to get x?" — making logs and exponentials exact inverse mirrors.',
      units: [
        { sym: 'b', name: 'Base', desc: 'The repeated multiplier (commonly 2 for halving/doubling, 10 for scales, or e for nature)' },
        { sym: 'log_b(x)', name: 'The Exponent', desc: 'The exact power needed to turn base b into x (only defined for positive x > 0)' },
        { sym: 'T½', name: 'Half-Life', desc: 'Time required for exactly 50% of a decaying substance to remain' }
      ],
      whatIf: 'What if you try to compute log₂(0) or log₂(−8) in the real numbers? No real exponent can turn positive base 2 into zero or a negative number — which is why log(x) has Domain x > 0!'
    },
    history: {
      era: '1614 CE',
      who: 'John Napier (Scotland)',
      story: 'Before calculators existed, astronomers spent months multiplying giant 10-digit planetary numbers by hand. John Napier spent 20 years crafting logarithm tables that turned grueling multiplications into quick additions — revolutionizing navigation and astronomy!'
    },
    quiz: [
      {
        id: 'a9q1',
        q: 'What is the exact value of log₂(32)?',
        opts: [
          '5, because 2⁵ = 32',
          '16, because 32 ÷ 2 = 16',
          '64, because 32 × 2 = 64'
        ],
        ans: 0,
        hint: 'Ask the Logarithm Detective’s question: "2 to WHAT power equals 32?" (2, 4, 8, 16, 32...)',
        exp: 'Logarithm intuition unlocked! Counting five doublings (2 × 2 × 2 × 2 × 2 = 32) gives log₂(32) = 5.',
        boss: false
      },
      {
        id: 'a9q2',
        q: 'A glowing isotope starts with 80 grams and has a half-life of 10 years. How much remains after 30 years (3 half-lives)?',
        opts: [
          '40 grams',
          '10 grams (80 → 40 → 20 → 10)',
          '0 grams'
        ],
        ans: 1,
        hint: '30 years ÷ 10 years = 3 halving steps! Cut 80 in half three times.',
        exp: 'Atomic clock precision! 80 × (½)³ = 80 / 8 = 10 grams remaining after 3 half-lives.',
        boss: false
      },
      {
        id: 'a9q3',
        q: 'Earthquake B measures magnitude 7 on the base-10 Richter scale, while Earthquake A measures magnitude 5. How many times larger is Earthquake B’s seismic wave amplitude?',
        opts: [
          '2 times larger',
          '20 times larger',
          '100 times larger (10² = 100)'
        ],
        ans: 2,
        hint: 'Every +1 step on a base-10 log scale multiplies by 10 — so +2 steps multiplies by 10 × 10!',
        exp: 'Scale Master! A jump of +2 logarithmic units equals 10² = 100× larger wave amplitude.',
        boss: false
      },
      {
        id: 'a9q4',
        q: 'PATTERN BOSS: An ancient wooden bowl retains 12.5% (⅛) of its original Carbon-14. Knowing Carbon-14’s half-life is 5,730 years, how old is the bowl?',
        opts: [
          '5,730 years (1 half-life)',
          '11,460 years (2 half-lives)',
          '17,190 years (3 half-lives, since log₂(8) = 3)'
        ],
        ans: 2,
        hint: 'Ask how many halvings turn 100% into 12.5% (100% → 50% → 25% → 12.5%), then multiply by 5,730!',
        exp: 'Chrono-Logarithm Boss! Since (½)³ = ⅛ = 12.5%, exactly 3 half-lives passed: 3 × 5,730 = 17,190 years old!',
        boss: true
      }
    ]
  },

  {
    id: 10,
    world: 4,
    worldName: 'World 4 · Growth, Decay & Transformations',
    worldSub: 'Exponentials, Logarithms & Shape Shifting',
    accent: '#F59E0B',
    icon: 'sliders-horizontal',
    title: 'Function Transformations Studio',
    subtitle: 'Command one universal blueprint — g(x) = a · f(x − h) + k — to shift, stretch, and mirror EVERY function family in math.',
    unlockReward: null,
    comic: ALGEBRA_COMICS[10],
    gradeBriefs: {
      explorer: 'Step into the master Curve Studio and use three dials to glide, stretch, and flip V-shapes, parabolas, and waves onto glowing target silhouettes!',
      voyager: 'Apply g(x) = a · f(x − h) + k across linear, absolute-value, quadratic, and exponential parent curves to predict exact visual shifts.',
      navigator: 'Synthesize vertical/horizontal translations, reflections across both axes, and vertical dilations across any parent function f(x) without plotting point-by-point.',
      scholar: 'Master combined non-commutative transformations g(x) = a · f(b(x − h)) + k, factoring horizontal scaling before reading horizontal shift h.'
    },
    realWorld: '3D video-game graphics engines, audio equalizers, robotics arm paths, and font scaling all run on coordinate transformations — shifting, scaling, and mirroring parent curves!',
    commonTrap: {
      myth: 'f(x + 4) shifts the graph 4 units to the RIGHT because of the plus sign.',
      truth: 'Inside parentheses, f(x + 4) = f(x − (−4)) shifts 4 units LEFT! Because x = −4 now produces the old x = 0 behavior.'
    },
    missionText: 'Match the glowing target silhouette across parent families in the 3D Transformation Studio by dialing exact a, h, and k values!',
    formula: {
      eq: 'g(x) = a · f(x − h) + k',
      plain: 'Every parent function f(x) obeys the exact same 3 controls: h glides it horizontally (right for −h, left for +h), k lifts it vertically (+k up, −k down), and a stretches/compresses vertically or flips it upside-down when negative!',
      units: [
        { sym: 'h', name: 'Horizontal Shift', desc: 'Inside f(x − h): positive h moves right, negative h (x + |h|) moves left' },
        { sym: 'k', name: 'Vertical Shift', desc: 'Outside + k: positive k lifts the entire curve up, negative k lowers it' },
        { sym: 'a', name: 'Vertical Scale & Flip', desc: '|a| > 1 stretches tall, 0 < |a| < 1 flattens, a < 0 mirrors across x-axis' }
      ],
      whatIf: 'What if you learn a brand-new function next year — like sin(x) or √x? You ALREADY know how to move, stretch, and flip it instantly because g(x) = a · f(x − h) + k works identically on EVERY function!'
    },
    history: {
      era: '1872 CE',
      who: 'Felix Klein (Erlangen Program)',
      story: 'Mathematician Felix Klein unified geometry and algebra by proposing a bold idea: instead of memorizing thousands of separate shapes, study the TRANSFORMATIONS (shifts, stretches, and symmetries) that connect entire families of curves!'
    },
    quiz: [
      {
        id: 'a10q1',
        q: 'How does the graph of g(x) = |x − 3| + 5 differ from the parent V-curve f(x) = |x|?',
        opts: [
          'Shifted 3 units RIGHT and 5 units UP',
          'Shifted 3 units LEFT and 5 units UP',
          'Shifted 3 units RIGHT and 5 units DOWN'
        ],
        ans: 0,
        hint: 'Match |x − h| + k: h = +3 moves right, and k = +5 lifts up!',
        exp: 'Studio precision! The sharp V-corner glides from (0, 0) cleanly to (3, 5).',
        boss: false
      },
      {
        id: 'a10q2',
        q: 'Starting from parent curve f(x) = √x, what does g(x) = −f(x) do to the graph?',
        opts: [
          'Shifts it down 1 unit',
          'Reflects (flips) it vertically across the horizontal x-axis',
          'Stretches it twice as wide'
        ],
        ans: 1,
        hint: 'Every positive output y becomes −y! Where does a point above the x-axis go when its y-value turns negative?',
        exp: 'Clean mirror flip! Multiplying the output by −1 reflects every point across the horizontal x-axis.',
        boss: false
      },
      {
        id: 'a10q3',
        q: 'You want to take the parent exponential curve f(x) = 2^x, shift it 2 units LEFT, and lower it 4 units DOWN. Which equation builds that exact curve?',
        opts: [
          'g(x) = 2^(x − 2) − 4',
          'g(x) = 2^(x + 2) − 4',
          'g(x) = 2^(x + 2) + 4'
        ],
        ans: 1,
        hint: 'Remember: shifting LEFT by 2 uses (x + 2) inside the exponent, and lowering by 4 subtracts 4 outside!',
        exp: 'Universal blueprint mastered! Replacing x with (x + 2) slides left 2, and −4 lowers the whole curve (and its asymptote to y = −4).',
        boss: false
      },
      {
        id: 'a10q4',
        q: 'SYNTHESIS BOSS: Looking across all 10 Models of EQUINOX — from balance scales and slopes to parabolas, exponentials, and transformations — what single superpower unites all of Algebra & Functions?',
        opts: [
          'Recognizing how parameters (m, b, a, h, k) control visual patterns so one simple rule predicts infinite inputs and shapes',
          'Memorizing separate unrelated tricks for every single equation',
          'Avoiding graphs and only calculating with large integers'
        ],
        ans: 0,
        hint: 'Think of how the same ideas — balance, rate of change, symmetry, inverse operations, and parameter dials — echoed across every Realm!',
        exp: 'EQUINOX Luminary! Algebra & Functions is the art of seeing structure — turning changing worlds into crisp, predictable, visual patterns!',
        boss: true
      }
    ]
  }
];

export function getAlgebraLevelById(id) {
  const num = Number(id);
  return ALGEBRA_LEVELS.find((lv) => lv.id === num);
}
