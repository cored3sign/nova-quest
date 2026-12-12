export const PHYSICS_BASELINE = [
  {
    id: 'phy-b1',
    world: 1,
    levelId: 1,
    minGrade: 'explorer',
    topic: 'Metric Units & Scale',
    q: 'A drone flies 2.4 kilometers in 60 seconds. Before calculating speed in m/s, what is 2.4 km in meters?',
    opts: ['240 m', '2,400 m', '24,000 m'],
    ans: 1,
    tip: '"Kilo" always means 1,000, so 2.4 km = 2,400 m (giving 40 m/s).'
  },
  {
    id: 'phy-b2',
    world: 1,
    levelId: 2,
    minGrade: 'explorer',
    topic: 'Balanced vs. Unbalanced Forces',
    q: 'A hockey puck glides across frictionless ice at a constant 8 m/s in a straight line. What is the net force acting on it?',
    opts: ['8 N forward', '0 N (forces are balanced)', '8 N backward'],
    ans: 1,
    tip: 'Constant velocity in a straight line means zero acceleration, so F_net = 0 N!'
  },
  {
    id: 'phy-b3',
    world: 2,
    levelId: 3,
    minGrade: 'voyager',
    topic: 'Projectile Motion',
    q: 'Ignoring air resistance, a basketball reaches the very peak of its arc. At that exact instant, its vertical velocity (Vy) is:',
    opts: ['0 m/s while gravity still pulls down', '9.8 m/s upward', 'Equal to its horizontal speed'],
    ans: 0,
    tip: 'At the peak, vertical motion pauses (Vy = 0) for an instant while gravity keeps accelerating it downward.'
  },
  {
    id: 'phy-b4',
    world: 2,
    levelId: 5,
    minGrade: 'navigator',
    topic: 'Kinetic Energy & Speed',
    q: 'If a cyclist doubles their speed from 5 m/s to 10 m/s, how does their Kinetic Energy (½mv²) change?',
    opts: ['It doubles (2×)', 'It quadruples (4×)', 'It stays the same'],
    ans: 1,
    tip: 'Because speed is squared in ½mv², doubling speed multiplies Kinetic Energy by 2² = 4!'
  },
  {
    id: 'phy-b5',
    world: 3,
    levelId: 7,
    minGrade: 'navigator',
    topic: 'Wave Speed & Frequency',
    q: 'Sound travels at a steady 340 m/s in air. If you sing a note with TWICE the frequency, its wavelength:',
    opts: ['Cuts in half', 'Doubles', 'Stays identical'],
    ans: 0,
    tip: 'Since v = f · λ is constant, higher frequency packs crests closer together, halving wavelength.'
  },
  {
    id: 'phy-b6',
    world: 4,
    levelId: 8,
    minGrade: 'scholar',
    topic: 'Circuits & Ohm’s Law',
    q: 'A 12 V battery powers a single 4 Ω resistor. How much electric current (I = V / R) flows through the loop?',
    opts: ['3 A', '8 A', '48 A'],
    ans: 0,
    tip: 'Voltage pushes and resistance resists: I = 12 V ÷ 4 Ω = 3 A.'
  }
];
