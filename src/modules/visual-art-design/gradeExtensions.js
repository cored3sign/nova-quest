/**
 * ATELIER — Visual Art & Spatial Design Grade-Band Extensions
 * - ART_SCHOLAR_EXTENSIONS: Optional 5th analytical synthesis question per Study (1..10)
 *   for Scholar (Grades 11–12) learners.
 * - ART_EXPLORER_TIPS: Warm, story-first framing sentences shown before Check-Ins
 *   for Explorer (Grades 5–6) learners across all 10 Studies.
 */

export const ART_SCHOLAR_EXTENSIONS = {
  1: {
    id: 'art-s1',
    q: 'SCHOLAR SYNTHESIS: Under Lambertian diffuse shading, surface brightness scales with cos(θ), where θ is the angle between the surface normal and the light vector. At what angle θ does the terminator (onset of the core shadow) occur on a sphere?',
    opts: [
      'At θ = 90°, where light rays graze tangent to the surface and cos(90°) drops to 0',
      'At θ = 0°, where light strikes directly head-on',
      'At θ = 180°, at the very back pole facing the table'
    ],
    ans: 0,
    hint: 'Ask where direct rays from the key lamp just barely skim parallel to the curving surface!',
    exp: 'Optics meets atelier craft! At 90° incidence cos(θ) = 0, marking the exact terminator line where direct illumination yields to the core shadow.',
    scholar: true
  },
  2: {
    id: 'art-s2',
    q: 'SCHOLAR SYNTHESIS: Simultaneous luminance contrast occurs when the exact same mid-gray patch looks noticeably brighter against a dark surround than against a white surround. How can a painter exploit this perceptual effect deliberately?',
    opts: [
      'By surrounding a warm highlight with a slightly darker local halo to amplify its perceived glow without exceeding pure white pigment',
      'By making the entire canvas uniform middle gray so no patch ever shifts',
      'By removing all dark values from the palette'
    ],
    ans: 0,
    hint: 'Since paper white is the brightest value a painting can physically reach, how do masters like Rembrandt make candle flames seem brighter than paper?',
    exp: 'Perceptual mastery! Surrounding a light accent with deep adjacent values pushes perceived luminance far beyond what raw white pigment alone could achieve.',
    scholar: true
  },
  3: {
    id: 'art-s3',
    q: 'SCHOLAR SYNTHESIS: Why does Albert Munsell’s perceptual 3D color solid bulge asymmetrically rather than forming a perfectly smooth geometric sphere?',
    opts: [
      'Different hues reach their peak perceptual chroma at different value levels — for instance, vivid yellow peaks near high value while vivid indigo-blue peaks much darker',
      'Human eyes cannot detect hue differences in midtones',
      'All pigments share identical maximum saturation at 50% gray'
    ],
    ans: 0,
    hint: 'Compare the natural lightness of pure bright lemon yellow versus pure deep ultramarine blue!',
    exp: 'Deep color-science insight! Because pure yellow is intrinsically light and pure violet-blue is intrinsically dark, true perceptual color space forms an organic asymmetric tree.',
    scholar: true
  },
  4: {
    id: 'art-s4',
    q: 'SCHOLAR SYNTHESIS: In outdoor aerial perspective, why do dark shadowed cliffs fade into atmospheric blue haze much more visibly at a given distance than bright snowfields on the same mountain?',
    opts: [
      'Scattered sky light adds a uniform veil of luminance across the scene, proportionally lifting near-black shadows far more strongly than already-bright snow',
      'Air molecules refuse to float in front of white snow',
      'Snow absorbs all atmospheric scattering'
    ],
    ans: 0,
    hint: 'Think of adding +30 units of pale sky glow to a dark value of 5 versus a bright snow value of 95!',
    exp: 'Atmospheric physics nailed! Additive airlight washes out dark shadows dramatically while bright highlights stay closer to the luminous veil.',
    scholar: true
  },
  5: {
    id: 'art-s5',
    q: 'SCHOLAR SYNTHESIS: In central one-point projection, a set of level floor tiles recedes straight away from the picture plane. If you double the real-world depth distance z of a tile edge from the camera, how does its projected screen width scale?',
    opts: [
      'It drops to half (1/2) its projected width, following an inverse 1/z scaling law toward the vanishing point',
      'It stays constant regardless of depth z',
      'It shrinks only after passing 100 meters'
    ],
    ans: 0,
    hint: 'Similar triangles between the pinhole camera, the picture plane, and the object at distance z give projected size proportional to f / z!',
    exp: 'Projective geometry verified! Perspective size scales inversely with depth (1/z), which is why equal architectural bays compress geometrically toward the vanishing point.',
    scholar: true
  },
  6: {
    id: 'art-s6',
    q: 'SCHOLAR SYNTHESIS: In strict geometric two-point perspective of a 90° building corner, the viewing rays from the station point to VP-Left and VP-Right meet at 90°. What happens if you tilt the camera sharply UPWARD at a tall skyscraper?',
    opts: [
      'Vertical building edges cease to stay parallel on the picture plane and converge toward a third zenith vanishing point (three-point perspective)',
      'VP-Left and VP-Right merge into a single vertical line',
      'The horizon line vanishes permanently from geometry'
    ],
    ans: 0,
    hint: 'Once the picture plane tilts away from vertical, even vertical building edges are no longer parallel to the picture plane!',
    exp: 'Spatial geometry unlocked! Tilting the picture plane introduces a third vanishing point above (or below), giving soaring architectural drama.',
    scholar: true
  },
  7: {
    id: 'art-s7',
    q: 'SCHOLAR SYNTHESIS: Two photographers shoot the same portrait subject from the EXACT same spot — one with a 24 mm wide lens (later cropped tightly) and one with an 85 mm telephoto lens. How do the subject’s facial proportions compare?',
    opts: [
      'They are geometrically identical (aside from resolution and depth of field), proving perspective proportions are governed strictly by camera position, not focal length',
      'The 24 mm cropped photo still stretches the nose twice as large',
      'The 85 mm lens reverses left and right'
    ],
    ans: 0,
    hint: 'Ask whether swapping lenses without moving your feet changes the angles of light rays arriving from the nose versus the ears!',
    exp: 'Optics myth busted! Focal length sets field of view (cropping angle), while camera-to-subject distance alone determines perspective foreshortening ratios.',
    scholar: true
  },
  8: {
    id: 'art-s8',
    q: 'SCHOLAR SYNTHESIS: Rudolph Arnheim modeled compositional balance like physical torque (Visual Weight × Distance from Center). If you shift a small high-contrast accent farther outward toward the right frame edge, how does its balancing pull change?',
    opts: [
      'Its balancing leverage increases, letting a smaller vivid element counterbalance a much heavier quiet mass positioned closer to the center',
      'Its visual weight drops to zero near the border',
      'It forces the composition into strict bilateral symmetry'
    ],
    ans: 0,
    hint: 'Think of a lighter friend sitting farther out on the end of a playground seesaw!',
    exp: 'Perceptual mechanics mastered! Visual leverage rises with distance from the compositional fulcrum, unlocking dynamic asymmetrical equilibrium.',
    scholar: true
  },
  9: {
    id: 'art-s9',
    q: 'SCHOLAR SYNTHESIS: In Gestalt perceptual psychology, which combination of cues most strongly biases the human visual cortex to interpret a region as "Figure" rather than "Ground"?',
    opts: [
      'Smaller enclosed area, crisp convex contour, strong value contrast, and meaningful recognizable symmetry',
      'Infinite unbounded extent, low contrast, and blurred edges',
      'Identical color and value matching the surrounding frame'
    ],
    ans: 0,
    hint: 'Consider why a crisp closed silhouette pops forward while a vast uniform backdrop recedes behind it!',
    exp: 'Gestalt precision! Enclosure, convexity, contrast, and symmetry anchor figure perception — and balancing them equally creates multistable figure-ground reversals.',
    scholar: true
  },
  10: {
    id: 'art-s10',
    q: 'SCHOLAR SYNTHESIS: Traditional Japanese timber architecture (tatami modules) and Classical Greek temples (column-diameter modules) both rely on a shared proportional unit. Why does modular proportion create immediate spatial serenity?',
    opts: [
      'Every doorway, beam span, and ceiling height shares simple harmonic ratios, allowing the brain to read the entire room as one unified rhythmic whole',
      'Modular systems prohibit natural daylight from entering interior rooms',
      'Modular ratios force every wall to be painted the same color'
    ],
    ans: 0,
    hint: 'Think of musical harmony: why do repeating mathematical ratios feel restful and coherent to human perception?',
    exp: 'Tectonic synthesis! Shared proportional modules unify structure, rhythm, and human scale into architecture that feels effortlessly timeless.',
    scholar: true
  }
};

export const ART_EXPLORER_TIPS = {
  1: 'Picture shining a cozy flashlight on an orange on your desk — watch the bright spot, smooth curve, dark band, and gentle bounced glow!',
  2: 'Squint your eyes like a secret art detective: the brightest light sitting right next to the deepest dark is where your eyes zoom first!',
  3: 'Imagine spinning a magical glowing rainbow planet — calm neighbors live side by side, while exciting opposites sit across from each other!',
  4: 'Picture looking across mountain peaks on a sunny hike: the closest hill is dark and crisp, while far peaks fade softly into the sky!',
  5: 'Stand right in the middle of a long hallway and trace the floor lines with your finger — they all zoom toward one dot right at your eye height!',
  6: 'Walk up to the corner of a tall city building: left windows point to a left horizon dot, right windows point to a right dot, and walls stand straight up!',
  7: 'Hold your hand right toward a camera and watch it look giant while your arm stacks behind it — that playful 3D squeeze is foreshortening!',
  8: 'Imagine your canvas is a friendly seesaw with a 3×3 tic-tac-toe grid: one big calm shape can balance one tiny bright star on the other side!',
  9: 'Look at the empty air AROUND a shape as its own secret puzzle piece — great breathing room makes every drawing pop cleanly!',
  10: 'Imagine designing your own sunlit museum pavilion where rhythmic columns, balanced proportions, and warm beams of sunlight welcome everyone inside!'
};
