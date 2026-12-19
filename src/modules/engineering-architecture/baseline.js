/**
 * FOUNDATION — Engineering & Architecture Baseline Star Chart Calibration (6 diagnostic questions across Worlds 1–4)
 * Probes foundational structural, mechanical, systems, and architectural intuition
 * so learners start right at their true edge.
 */

export const ENG_BASELINE = [
  {
    id: 'eng-b1',
    world: 1,
    levelId: 1,
    minGrade: 'explorer',
    topic: 'Tension, Compression & Trusses',
    q: 'Why do bridge builders connect beams into triangles instead of open squares?',
    opts: [
      'A triangle is the only polygon that locks rigid without changing side lengths when pushed sideways',
      'Because triangles use heavier solid concrete than squares',
      'Because bolts cannot attach to 90-degree corners'
    ],
    ans: 0,
    tip: 'Push sideways on a square made of straws — it folds flat! Add one diagonal to make two triangles and it locks solid.'
  },
  {
    id: 'eng-b2',
    world: 1,
    levelId: 2,
    minGrade: 'voyager',
    topic: 'Arches, Domes & Cantilevers',
    q: 'Stone snaps easily when stretched, yet ancient stone arches still stand after 2,000 years. Why?',
    opts: [
      'The arch curves downward weight into pure compression squeezing every stone tight together',
      'Stone becomes elastic like steel when shaped into a curve',
      'The keystone pulls downward to cancel gravity'
    ],
    ans: 0,
    tip: 'Arches keep stone in compression — the force it handles best — while pushing outward thrust into heavy side abutments!'
  },
  {
    id: 'eng-b3',
    world: 2,
    levelId: 4,
    minGrade: 'voyager',
    topic: 'Gear Ratios & Torque',
    q: 'A small 12-tooth motor gear drives a large 36-tooth wheel gear (3:1 ratio). What happens to the wheel?',
    opts: [
      'It spins 3× faster with 1/3 the twisting force (torque)',
      'It spins 1/3 as fast with 3× the twisting force (torque)',
      'It spins at the exact same speed and torque'
    ],
    ans: 1,
    tip: 'Divide driven teeth by driver teeth (36 ÷ 12 = 3:1): torque triples while rotational speed drops to one-third!'
  },
  {
    id: 'eng-b4',
    world: 3,
    levelId: 6,
    minGrade: 'navigator',
    topic: 'Fluid Flow & Hydraulics',
    q: 'In a sealed hydraulic lift, a small piston (area 1) is pushed with 100 N of force. If the wide output piston has area 5, how much weight can it lift (ignoring friction)?',
    opts: [
      '100 N — fluid pressure cancels out',
      '500 N, because equal fluid pressure acts across 5× the area',
      '20 N, because wide pistons move slower'
    ],
    ans: 1,
    tip: 'Pascal’s Law keeps pressure P = F / A equal everywhere inside a sealed fluid: 5× the piston area gives 5× the lifting force!'
  },
  {
    id: 'eng-b5',
    world: 3,
    levelId: 7,
    minGrade: 'navigator',
    topic: 'Feedback Loops & Control',
    q: 'In a PID feedback controller keeping a drone steady, which term acts like smart brakes to prevent overshooting the target?',
    opts: [
      'Proportional (P), which pushes harder as error grows',
      'Integral (I), which sums past drift error',
      'Derivative (D), which reacts to how fast error is changing'
    ],
    ans: 2,
    tip: 'Derivative (D) watches the rate of change (slope) and slows the system down before it rockets past the setpoint!'
  },
  {
    id: 'eng-b6',
    world: 4,
    levelId: 9,
    minGrade: 'scholar',
    topic: 'Earthquake-Resilient Towers',
    q: 'Why do engineers avoid letting a skyscraper’s natural sway period match dominant earthquake wave frequencies?',
    opts: [
      'Matching frequencies cause resonance, multiplying sway amplitude dangerously with every wave cycle',
      'Matching frequencies freeze the building’s foundation rock solid',
      'Earthquake waves only push straight downward like gravity'
    ],
    ans: 0,
    tip: 'Just like pushing a swing at the exact peak every cycle, resonance builds dangerous amplitude — isolators and dampers break that match!'
  }
];
