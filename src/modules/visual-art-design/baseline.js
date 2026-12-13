/**
 * ATELIER — Visual Art & Spatial Design Baseline Star Chart Calibration
 * 6 diagnostic questions across Worlds 1–4 probing light, value, color, perspective, and balance.
 */

export const ART_BASELINE = [
  {
    id: 'art-b1',
    world: 1,
    levelId: 1,
    minGrade: 'explorer',
    topic: 'Light, Core Shadow & 3D Form',
    q: 'On a matte 3D sphere sitting on a bright table under a side lamp, why is the very back shadow edge slightly lighter than the core shadow band?',
    opts: [
      'Reflected bounce light from the tabletop gently illuminates the far shadow rim',
      'Paint always fades faster on curved edges',
      'Core shadows only appear on flat squares'
    ],
    ans: 0,
    tip: 'Indirect bounce light lifts the back edge, leaving the core shadow as the darkest band turning away from the key light!'
  },
  {
    id: 'art-b2',
    world: 1,
    levelId: 2,
    minGrade: 'voyager',
    topic: 'Value Contrast & Focal Point',
    q: 'What is the fastest way to pull a viewer’s eye directly to the main focal subject of a painting or poster?',
    opts: [
      'Make every corner of the background equally bright and high-contrast',
      'Group background elements into calm midtones and place your sharpest light-against-dark contrast on the focal hero',
      'Hide the subject in identical gray tones'
    ],
    ans: 1,
    tip: 'Human eyes lock straight onto the highest local value contrast — keeping backgrounds quiet lets the hero shine!'
  },
  {
    id: 'art-b3',
    world: 2,
    levelId: 3,
    minGrade: 'voyager',
    topic: '3D Color Sphere & Harmony',
    q: 'Beyond Hue (the rainbow name like coral or teal), what other two dimensions pinpoint any exact color inside a 3D Color Sphere?',
    opts: [
      'Saturation (muted gray to vivid chroma) and Value (dark to light)',
      'Outline thickness and canvas width',
      'Frame height and brush angle'
    ],
    ans: 0,
    tip: 'Every color lives at three 3D coordinates: Hue around the equator, Saturation outward from gray, and Value dark-to-light!'
  },
  {
    id: 'art-b4',
    world: 2,
    levelId: 4,
    minGrade: 'navigator',
    topic: 'Atmospheric Perspective',
    q: 'As distant mountain ridges recede miles back toward the horizon on a clear day, how do they visually change compared to foreground hills?',
    opts: [
      'Their edges grow sharper and their shadows turn pitch black',
      'Their value contrast softens, details fade, and their color shifts toward the hue of the sky',
      'They become brighter neon red than foreground trees'
    ],
    ans: 1,
    tip: 'Miles of air scatter sky light like a glowing veil — softening contrast and tinting far ridges toward the sky!'
  },
  {
    id: 'art-b5',
    world: 3,
    levelId: 6,
    minGrade: 'navigator',
    topic: 'Perspective & Horizon Geometry',
    q: 'In standard two-point perspective looking at a city street corner with a level camera, how do the building’s edges behave?',
    opts: [
      'Left-facing horizontal edges aim toward VP-Left, right-facing horizontal edges aim toward VP-Right, and vertical corners stay straight upright',
      'Every vertical edge bends diagonally into the center of the street',
      'Horizon height depends on the tallest roof rather than viewer eye level'
    ],
    ans: 0,
    tip: 'Horizon equals eye level; horizontal rooflines aim to VP-Left and VP-Right while vertical corners stay plumb!'
  },
  {
    id: 'art-b6',
    world: 4,
    levelId: 8,
    minGrade: 'scholar',
    topic: 'Asymmetrical Balance & Negative Space',
    q: 'How can a minimalist poster feel effortlessly balanced even when its main subject is placed off-center on a Rule of Thirds intersection?',
    opts: [
      'It cannot — only mirror-image symmetry can feel balanced',
      'By balancing visual weight asymmetrically (such as a large quiet mass against a smaller vivid accent) framed by intentional negative space',
      'By filling every remaining blank margin with extra borders and text'
    ],
    ans: 1,
    tip: 'Asymmetrical visual weight + sculpted negative space create dynamic, iconic compositions with room to breathe!'
  }
];
