/**
 * EQUINOX — Algebra & Functions Baseline Star Chart Calibration (6 diagnostic questions across Worlds 1–4)
 * Probes visual algebraic intuition and function reasoning so learners start right at their true edge.
 */

export const ALGEBRA_BASELINE = [
  {
    id: 'alg-b1',
    world: 1,
    levelId: 1,
    minGrade: 'explorer',
    topic: 'Variables & Equation Balance',
    q: 'A balanced cosmic scale holds 3 identical mystery crates (x) plus 4 unit stones on the left, and 19 unit stones on the right (3x + 4 = 19). What is the weight of one x-crate?',
    opts: [
      'x = 5, because removing 4 from both sides leaves 3x = 15, and 15 ÷ 3 = 5',
      'x = 7, because 19 + 4 = 23 and 23 ÷ 3 ≈ 7',
      'x = 12, because 19 − 4 − 3 = 12'
    ],
    ans: 0,
    tip: 'Keep the scale level! Subtract 4 from both sides first (3x = 15), then divide both sides by 3 to find x = 5.'
  },
  {
    id: 'alg-b2',
    world: 1,
    levelId: 2,
    minGrade: 'voyager',
    topic: 'Slope & Linear Rate of Change',
    q: 'A drone starts at height 6 meters (at t = 0) and climbs steadily at 2.5 meters every second. Which equation models its height y after x seconds?',
    opts: [
      'y = 6x + 2.5',
      'y = 2.5x + 6',
      'y = 2.5x − 6'
    ],
    ans: 1,
    tip: 'In y = mx + b, the steady rate of change (2.5 m/s) is the slope m multiplying x, and the starting value (6 m) is b!'
  },
  {
    id: 'alg-b3',
    world: 2,
    levelId: 3,
    minGrade: 'voyager',
    topic: 'Intersecting Linear Systems',
    q: 'Two lines on a coordinate grid have the exact same slope (m = 3) but different y-intercepts (y = 3x + 1 and y = 3x − 4). How many points do they share?',
    opts: [
      'Exactly 1 intersection point',
      'Zero — they run parallel forever and never meet',
      'Infinitely many shared points'
    ],
    ans: 1,
    tip: 'Equal slopes with different starting heights create parallel tracks that stay the same vertical distance apart forever!'
  },
  {
    id: 'alg-b4',
    world: 3,
    levelId: 5,
    minGrade: 'navigator',
    topic: 'Functions & Quadratic Symmetry',
    q: 'Look at the parabola y = −2(x − 3)² + 8. What are its vertex coordinates and does it open upward or downward?',
    opts: [
      'Vertex at (3, 8), opening downward to form a maximum peak',
      'Vertex at (−3, 8), opening upward to form a minimum valley',
      'Vertex at (3, −8), opening downward'
    ],
    ans: 0,
    tip: 'In y = a(x − h)² + k, (h, k) = (3, 8) places the vertex, and negative a = −2 flips the parabola into a downward arch!'
  },
  {
    id: 'alg-b5',
    world: 3,
    levelId: 7,
    minGrade: 'navigator',
    topic: 'Factoring & Quadratic Roots',
    q: 'Where does the parabola y = (x + 2)(x − 5) cross the horizontal x-axis (where y = 0)?',
    opts: [
      'At x = 2 and x = −5',
      'At x = −2 and x = 5',
      'At x = 0 and x = −10'
    ],
    ans: 1,
    tip: 'By the Zero-Product Property, set each factor to zero: x + 2 = 0 gives x = −2, and x − 5 = 0 gives x = 5!'
  },
  {
    id: 'alg-b6',
    world: 4,
    levelId: 9,
    minGrade: 'scholar',
    topic: 'Exponentials, Logarithms & Shifts',
    q: 'A glowing bioluminescent culture starts at 100 cells and doubles every hour: N(t) = 100 · 2^t. Using logarithms, how many hours t does it take to reach 800 cells?',
    opts: [
      't = 3 hours, because 800 ÷ 100 = 8 and log₂(8) = 3',
      't = 4 hours, because 800 ÷ 200 = 4',
      't = 8 hours, because the population became 8 times larger'
    ],
    ans: 0,
    tip: 'Divide by 100 first to get 2^t = 8, then ask what exponent turns 2 into 8: log₂(8) = 3 hours!'
  }
];
