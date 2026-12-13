/**
 * ATELIER — Visual Art & Spatial Design Curriculum (4 Worlds · 10 Studies · 40 Check-In Questions)
 * Grade-band adaptive (Explorer Gr 5-6 -> Scholar Gr 11-12) with Studio History Flashbacks.
 */
import { ART_COMICS } from './comics.js';

export const ART_WORLDS = [
  {
    id: 1,
    name: 'World 1 · Light, Form & Value',
    sub: 'Chiaroscuro, Core Shadows & Visual Focus',
    accent: '#FBBF24',
    badge: 'LIGHT'
  },
  {
    id: 2,
    name: 'World 2 · Color & Atmosphere',
    sub: 'Hue, Saturation, Value & Aerial Depth',
    accent: '#FB7185',
    badge: 'COLOR'
  },
  {
    id: 3,
    name: 'World 3 · Perspective & Spatial Geometry',
    sub: 'Vanishing Points, Horizon Lines & Camera Lenses',
    accent: '#38BDF8',
    badge: 'PERSPECTIVE'
  },
  {
    id: 4,
    name: 'World 4 · Composition, Proportion & Design',
    sub: 'Visual Balance, Negative Space & Architecture',
    accent: '#34D399',
    badge: 'COMPOSITION'
  }
];

export const ART_LEVELS = [
  {
    id: 1,
    world: 1,
    worldName: 'World 1 · Light, Form & Value',
    worldSub: 'Chiaroscuro, Core Shadows & Visual Focus',
    accent: '#FBBF24',
    icon: 'sun',
    title: 'Light, Shadow & 3D Form',
    subtitle: 'How directional light, core shadows, and reflected bounce light turn flat shapes into solid 3D forms.',
    unlockReward: {
      key: 'nova',
      icon: 'sparkles',
      title: 'Coach Nova Unlocked!',
      desc: 'Meet your creative studio guide! Ask Coach Nova anytime for clear visual analogies, lighting tips, or gentle hints.'
    },
    comic: ART_COMICS[1],
    gradeBriefs: {
      explorer: 'Discover how moving a single lamp turns a flat circle into a glowing 3D sphere with bright highlights and cozy shadows!',
      voyager: 'Identify the five zones of a lit form — highlight, halftone, core shadow, reflected light, and cast shadow — and see how light angle reshapes them.',
      navigator: 'Analyze how surface curvature interacts with directional key light and ambient bounce light to construct convincing chiaroscuro volume.',
      scholar: 'Examine the physical optics of diffuse Lambertian falloff, terminator placement, and indirect bounce illumination in modeling three-dimensional form.'
    },
    realWorld: 'Every 3D animated film, game engine, and portrait studio relies on placing key, fill, and rim lights so flat screens feel tangibly three-dimensional!',
    commonTrap: {
      myth: 'The very back edge of a shadowed sphere is always the darkest part of the object.',
      truth: 'Bounce light from the table or surrounding room gently lifts the back edge — making the core shadow band along the terminator darker than the reflected-light rim!'
    },
    missionText: 'Orbit the key light and tune ambient fill to sculpt a crisp core shadow and grounded cast shadow on your 3D studio forms!',
    formula: {
      eq: 'Key Light + Form Turn + Bounce → 3D Volume',
      plain: 'When directional light strikes a curving surface, planes facing the lamp glow brightly while planes turning away step smoothly into halftone, core shadow, and gentle reflected light.',
      units: [
        { sym: 'Core', name: 'Core Shadow', desc: 'Darkest band on the form right where direct key light stops reaching the curve' },
        { sym: 'Bounce', name: 'Reflected Light', desc: 'Soft indirect light bouncing off nearby surfaces into the shadow side' },
        { sym: 'Cast', name: 'Cast Shadow', desc: 'Shadow silhouette projected by an object onto the floor or nearby forms' }
      ],
      whatIf: 'What if every light in a room shone equally from every direction at once? Shadows would vanish completely, making spheres and cubes flatten into paper cutouts!'
    },
    history: {
      era: 'c. 1600 CE',
      who: 'Artemisia Gentileschi & Caravaggio',
      story: 'Baroque masters revolutionized European painting with dramatic "chiaroscuro" (light-dark) spotlights — using a single bright window beam in a dark room to make painted figures look like living sculptures.'
    },
    quiz: [
      {
        id: 'a1q1',
        q: 'What transforms a flat 2D circle on paper into a sphere that looks genuinely round and 3D?',
        opts: [
          'Drawing a thicker black outline around the edge',
          'A smooth value transition from highlight through halftone into core shadow and reflected light',
          'Filling the entire circle with one solid neon color'
        ],
        ans: 1,
        hint: 'Think of what happens to brightness as a curved ball turns gradually away from a lamp!',
        exp: 'Spot on! Gradual value changes across a turning surface signal three-dimensional curvature to your eyes.',
        boss: false
      },
      {
        id: 'a1q2',
        q: 'On a matte sphere sitting on a pale table, why is the core shadow band darker than the far shadow edge near the table?',
        opts: [
          'Reflected bounce light from the table gently illuminates the far shadow rim',
          'The core shadow is painted with heavier ink',
          'Cast shadows never touch matte tables'
        ],
        ans: 0,
        hint: 'Remember what bounces off the tabletop right back onto the underside of the sphere!',
        exp: 'Great eye! Indirect light bouncing off the table lifts the shadow rim, leaving the core shadow as the darkest band on the form.',
        boss: false
      },
      {
        id: 'a1q3',
        q: 'How does lowering a key light closer to the tabletop change an object’s cast shadow?',
        opts: [
          'The cast shadow disappears underneath the object',
          'The cast shadow stretches longer and more dramatically across the surface',
          'The cast shadow turns brighter than the highlight'
        ],
        ans: 1,
        hint: 'Picture your own shadow at sunset compared to standing outside at high noon!',
        exp: 'Exactly right! Low-angle light stretches cast shadows long across the ground, just like golden-hour sunlight.',
        boss: false
      },
      {
        id: 'a1q4',
        q: 'STUDIO BOSS: A digital illustrator shades a character’s face, yet it still looks oddly flat and muddy. Which fix will restore crisp 3D volume fastest?',
        opts: [
          'Add five equally bright lamps from every side so no shadows exist',
          'Establish one clear key-light direction with a distinct light side, core shadow, and subtle bounce light',
          'Replace all shading with random bright outlines'
        ],
        ans: 1,
        hint: 'Clear form needs a clear light family versus shadow family — what happens when too many equal lights cancel shadows?',
        exp: 'Masterful lighting! One unified key light separates light planes from shadow planes, instantly locking in believable 3D volume.',
        boss: true
      }
    ]
  },

  {
    id: 2,
    world: 1,
    worldName: 'World 1 · Light, Form & Value',
    worldSub: 'Chiaroscuro, Core Shadows & Visual Focus',
    accent: '#FBBF24',
    icon: 'eye',
    title: 'Value Contrast & Focal Point',
    subtitle: 'How light-against-dark contrast steers a viewer’s eyes straight to the hero of any artwork.',
    unlockReward: {
      key: 'vault',
      icon: 'book-open',
      title: 'Atelier Codex Unlocked!',
      desc: 'Every visual and spatial design principle you master now lives in your Atelier Codex — complete with key elements and creative "What If?" prompts.'
    },
    comic: ART_COMICS[2],
    gradeBriefs: {
      explorer: 'Learn the secret eye-magnet trick artists use: putting your brightest light right beside your darkest dark tells everyone where to look first!',
      voyager: 'Use a value scale and three-value grouping to separate a crisp focal hero from calm, supportive background shapes.',
      navigator: 'Design visual hierarchy through deliberate value-key control (high-key vs. low-key) and localized contrast placement.',
      scholar: 'Evaluate luminance hierarchy independently of chroma: how figure-value separation and compressed background ranges govern visual scan paths.'
    },
    realWorld: 'Movie cinematographers, poster designers, and UI architects check their work in grayscale first — because if the value contrast guides your eye cleanly, the colors will shine effortlessly!',
    commonTrap: {
      myth: 'Using bright neon colors automatically makes a focal point stand out even if everything has the same lightness.',
      truth: 'If two bright colors share the exact same value (lightness), they blur together when squinted at — strong value contrast does the heavy lifting of visual clarity!'
    },
    missionText: 'Group background props into calm midtones and concentrate your strongest light-dark contrast on the hero focal subject!',
    formula: {
      eq: 'Calm Midtones + Max Contrast → Focal Point',
      plain: 'When background shapes stay grouped in quiet, closely related values, placing your sharpest light-next-to-dark jump on the hero subject pulls the viewer’s eye there immediately.',
      units: [
        { sym: 'Value', name: 'Relative Lightness', desc: 'How light or dark a tone appears on the scale from deep black to pure white' },
        { sym: 'Contrast', name: 'Value Jump', desc: 'The gap between neighboring light and dark tones that attracts immediate attention' },
        { sym: 'Key', name: 'Overall Value Mood', desc: 'High-key (mostly light and airy) versus low-key (mostly dark and dramatic)' }
      ],
      whatIf: 'What if every single corner of a movie poster used pure black right next to pure white? Every area would compete equally for attention, leaving the viewer’s eye nowhere to rest!'
    },
    history: {
      era: '1899 CE',
      who: 'Arthur Wesley Dow (Notan)',
      story: 'Inspired by Japanese ink-wash art, artist and educator Arthur Wesley Dow popularized "Notan" — designing an artwork’s bold dark-and-light balance first before choosing a single color.'
    },
    quiz: [
      {
        id: 'a2q1',
        q: 'What does the art term "value" specifically measure?',
        opts: [
          'How expensive the paint tubes cost',
          'How light or dark a tone is from pure white to deep black',
          'How many corners a geometric shape has'
        ],
        ans: 1,
        hint: 'Imagine switching a colorful photograph into pure black-and-white grayscale!',
        exp: 'Right on! Value measures relative lightness or darkness — the structural backbone beneath every color.',
        boss: false
      },
      {
        id: 'a2q2',
        q: 'Where does the human eye naturally jump FIRST when looking at a new painting or poster?',
        opts: [
          'To the area with the sharpest light-against-dark value contrast',
          'To the flattest gray corner with zero detail',
          'Always to the bottom-right border'
        ],
        ans: 0,
        hint: 'Think of a glowing lantern held inside a dark arched doorway!',
        exp: 'Exactly! Our visual system locks straight onto the highest local contrast, making it the strongest tool for directing focus.',
        boss: false
      },
      {
        id: 'a2q3',
        q: 'Why do experienced illustrators keep background shapes grouped in calm, closely related midtones?',
        opts: [
          'Because they ran out of white and black paint',
          'So the background stays restful and never competes with the high-contrast focal hero',
          'Because backgrounds are never allowed to have shapes'
        ],
        ans: 1,
        hint: 'Compare the two panels in Comic 3: what happened when EVERY square shouted with stark black-and-white contrast?',
        exp: 'Clean design thinking! Quiet background values preserve your strongest contrast budget for the star of the scene.',
        boss: false
      },
      {
        id: 'a2q4',
        q: 'STUDIO BOSS: A game artist paints a bright cyan hero standing in front of a bright yellow-green forest, yet players keep losing track of the hero in motion. Checking grayscale reveals both are identical mid-gray. What is the cleanest fix?',
        opts: [
          'Add twenty more bright colors to the background trees',
          'Separate their values — for example, darken the forest behind a brighter hero silhouette (or vice versa)',
          'Shrink the hero to half size'
        ],
        ans: 1,
        hint: 'When two vibrant hues share the exact same grayscale value, what property do you need to pull apart?',
        exp: 'Bullseye! Separating figure and background values guarantees instant readability even in split-second motion.',
        boss: true
      }
    ]
  },

  {
    id: 3,
    world: 2,
    worldName: 'World 2 · Color & Atmosphere',
    worldSub: 'Hue, Saturation, Value & Aerial Depth',
    accent: '#FB7185',
    icon: 'palette',
    title: 'The 3D Color Sphere',
    subtitle: 'Explore Hue, Saturation, and Value in 3D space to craft expressive color harmonies and lively temperature shifts.',
    unlockReward: {
      key: 'profile',
      icon: 'trophy',
      title: 'Artist Profile & Studio Archives Unlocked!',
      desc: 'Track your Star mastery across all four Atelier Worlds, unlock Studio History Flashbacks, and collect creative explorer badges!'
    },
    comic: ART_COMICS[3],
    gradeBriefs: {
      explorer: 'Spin a glowing 3D color planet to see how picking rainbow neighbors feels calm while picking opposite colors sparks exciting energy!',
      voyager: 'Navigate all three dimensions of color — Hue, Saturation, and Value — and build balanced Complementary, Analogous, and Triadic palettes.',
      navigator: 'Control color hierarchy by pairing desaturated neutral fields with selective high-chroma accents and warm-vs-cool lighting temperature.',
      scholar: 'Analyze perceptual color spaces (Munsell/HSL geometry), simultaneous contrast, and how warm-key/cool-shadow spectral splits model natural illumination.'
    },
    realWorld: 'Interior designers, Pixar color-script artists, and brand studios map entire films and rooms with 3D color spheres so emotional mood shifts feel seamless from scene to scene!',
    commonTrap: {
      myth: 'Making every color in a palette 100% saturated makes an artwork look richer and more vibrant.',
      truth: 'When every hue screams at maximum saturation, colors clash and tire the eye — pairing calm, muted neutrals with a few vivid accents actually makes those accents glow brighter!'
    },
    missionText: 'Rotate the 3D Color Sphere to dial in a harmonious palette with balanced saturation and warm-cool temperature contrast!',
    formula: {
      eq: 'Hue + Saturation + Value → Color Mood',
      plain: 'Every color is located by three coordinates: Hue (rainbow identity), Saturation (muted gray to pure vivid chroma), and Value (dark to light). Balancing all three creates harmony.',
      units: [
        { sym: 'Hue', name: 'Spectral Family', desc: 'Position around the color wheel — red, gold, emerald, cyan, indigo, magenta' },
        { sym: 'Chroma', name: 'Saturation / Intensity', desc: 'Distance from neutral gray at the sphere center out to pure vivid pigment' },
        { sym: 'Temp', name: 'Warm vs. Cool', desc: 'Warm sunlit hues that visually advance versus cool sky hues that recede' }
      ],
      whatIf: 'What if you painted an entire sunset scene using only pure 100%-saturated neon colors? Without muted shadow grays and midtones to rest beside, even the brightest sunset gold would lose its magic!'
    },
    history: {
      era: '1905 CE',
      who: 'Albert H. Munsell',
      story: 'Painter and teacher Albert Munsell mapped color into a true three-dimensional "Color Tree" organized by Hue, Value, and Chroma — giving artists and scientists a shared language to describe any shade on Earth.'
    },
    quiz: [
      {
        id: 'a3q1',
        q: 'Which three coordinates pinpoint any exact color inside a 3D Color Sphere?',
        opts: [
          'Width, height, and weight',
          'Hue, Saturation (Chroma), and Value',
          'Outline, texture, and frame'
        ],
        ans: 1,
        hint: 'Think of the equator ring, the radius from gray to vivid, and the vertical dark-to-light pole!',
        exp: 'Nailed it! Hue, Saturation, and Value together describe every possible color in 3D space.',
        boss: false
      },
      {
        id: 'a3q2',
        q: 'What kind of color harmony uses hues sitting directly OPPOSITE each other across the color wheel (like coral-orange and sky-blue)?',
        opts: ['Analogous harmony', 'Complementary harmony', 'Monochromatic gray'],
        ans: 1,
        hint: 'Opposite colors make each other vibrate with bold energy — what is their pair name?',
        exp: 'Spot on! Complementary pairs create maximum hue contrast and lively visual energy.',
        boss: false
      },
      {
        id: 'a3q3',
        q: 'Why does pairing warm golden sunlight with slightly cool blue-violet shadows make outdoor scenes feel so alive?',
        opts: [
          'Shadows outdoors catch cool blue light bouncing down from the open sky',
          'Sunlight is actually frozen ice',
          'Cool shadows erase the shape of objects'
        ],
        ans: 0,
        hint: 'When direct warm sunlight is blocked by an object, what giant blue dome above still lights the shadow?',
        exp: 'Brilliant observation! Real outdoor shadows are filled by cool sky light, giving sunlit scenes natural warm-cool glow.',
        boss: false
      },
      {
        id: 'a3q4',
        q: 'STUDIO BOSS: You want a single coral-red lantern to glow like magic inside an evening courtyard. Which color strategy makes that lantern feel brightest?',
        opts: [
          'Paint the entire courtyard walls, trees, and sky in 100% neon red and neon orange too',
          'Keep the surrounding courtyard in quieter, lower-saturation cool blues and grays so the vivid warm lantern pops by contrast',
          'Turn the lantern dull gray and brighten the pavement instead'
        ],
        ans: 1,
        hint: 'Color is relative! What kind of surroundings make a warm, saturated accent look luminous?',
        exp: 'Color-script mastery! Restrained cool neutrals amplify a warm saturated focal accent far more powerfully than all-over neon.',
        boss: true
      }
    ]
  },

  {
    id: 4,
    world: 2,
    worldName: 'World 2 · Color & Atmosphere',
    worldSub: 'Hue, Saturation, Value & Aerial Depth',
    accent: '#FB7185',
    icon: 'mountain',
    title: 'Atmospheric Perspective',
    subtitle: 'How layers of air, mist, and scattered sky light create miles of breathtaking depth across landscapes.',
    unlockReward: {
      key: 'store',
      icon: 'store',
      title: 'Stardust Studio Store Unlocked!',
      desc: 'Spend the Stardust you earn from Studies on cosmic avatar gear, studio badges, and fresh Nova Quest themes!'
    },
    comic: ART_COMICS[4],
    gradeBriefs: {
      explorer: 'Watch distant mountains fade into dreamy sky-blue silhouettes as invisible air stacks up between your eyes and the horizon!',
      voyager: 'Layer foreground, midground, and background planes by lowering contrast, softening detail, and shifting distant colors toward the sky.',
      navigator: 'Connect atmospheric light scattering to aerial perspective: controlling depth cues through value compression, chroma decay, and edge softening.',
      scholar: 'Analyze how Rayleigh and Mie atmospheric scattering govern luminance contrast attenuation with distance in painting, photography, and 3D shader fog.'
    },
    realWorld: 'From Studio Ghibli background paintings to open-world video game fog shaders, atmospheric perspective is how flat screens conjure vast mountain ranges stretching to the horizon!',
    commonTrap: {
      myth: 'Distant mountains always turn strictly blue, no matter what color the sky is.',
      truth: 'Distant forms shift toward whatever color fills the atmosphere — pale blue at midday, warm peach-gold at sunset, or silvery-white in morning mist!'
    },
    missionText: 'Adjust atmospheric haze density and ridge layering until foreground, midground, and distant peaks read with unmistakable mile-deep space!',
    formula: {
      eq: 'Distance + Air Veil → Lower Contrast + Sky Tint',
      plain: 'Every mile of air between you and a distant landform scatters sky light into your line of sight — softening sharp edges, fading saturation, and lifting dark shadows toward the sky color.',
      units: [
        { sym: 'Near', name: 'Foreground Plane', desc: 'Crisp edges, richest darks, strongest contrast, and full color detail' },
        { sym: 'Mid', name: 'Midground Plane', desc: 'Moderate contrast and slightly softened textures bridging near to far' },
        { sym: 'Far', name: 'Background Plane', desc: 'Compressed value range blending softly into the horizon sky hue' }
      ],
      whatIf: 'What if you stood on the airless Moon and looked at a crater ridge 20 miles away? With zero atmosphere to scatter light, distant rocks would stay razor-sharp and pitch-black — tricking astronauts into misjudging distances!'
    },
    history: {
      era: 'c. 1500 CE',
      who: 'Leonardo da Vinci',
      story: 'In his notebooks, Leonardo carefully named "aerial perspective" — explaining why the blue peaks behind the Mona Lisa grow paler, softer, and bluer with every layer of Tuscan valley air.'
    },
    quiz: [
      {
        id: 'a4q1',
        q: 'As a mountain range sits farther and farther away from the viewer on a clear day, how does its value contrast change?',
        opts: [
          'Its darks get darker and its contrast grows harsher',
          'Its contrast softens and its tones blend closer to the color of the sky',
          'It turns pitch-black with neon edges'
        ],
        ans: 1,
        hint: 'Picture layers of luminous sky air stacking up like translucent glass sheets in front of distant hills!',
        exp: 'Spot on! Scattered atmospheric light lifts distant darks and softens contrast toward the horizon sky.',
        boss: false
      },
      {
        id: 'a4q2',
        q: 'Which depth plane in a landscape should normally carry the sharpest edges, deepest darks, and richest textures?',
        opts: ['The distant background peaks', 'The close foreground elements', 'The empty upper sky'],
        ans: 1,
        hint: 'Which objects have the LEAST air and mist standing between them and your eyes?',
        exp: 'Exactly! Foreground shapes sit closest to you, so they keep crisp detail and the fullest value range.',
        boss: false
      },
      {
        id: 'a4q3',
        q: 'During a glowing golden-orange sunset, what color will faraway hazy mountain ridges shift toward?',
        opts: [
          'Warm golden-peach matching the sunset atmosphere',
          'Pure electric green',
          'Pure jet black with zero haze'
        ],
        ans: 0,
        hint: 'Remember Comic 3: distant silhouettes always shift toward the hue of the sky filling the air!',
        exp: 'Beautifully observed! Atmospheric haze carries the color of the ambient sky — blue at noon, warm amber-peach at sunset.',
        boss: false
      },
      {
        id: 'a4q4',
        q: 'STUDIO BOSS: A landscape painter draws five overlapping hills, yet all five look glued together like flat paper cutouts on the same plane. What adjustment creates instant mile-deep space?',
        opts: [
          'Outline every single hill with the same thick black pen',
          'Give the nearest hill crisp dark contrast while stepping each farther hill lighter, softer-edged, and closer to the horizon sky tint',
          'Make the farthest hill darker and sharper than the front hill'
        ],
        ans: 1,
        hint: 'Stack depth cues consistently from front to back: contrast, edge sharpness, and sky tint!',
        exp: 'Aerial mastery! Stepping contrast and sky tint smoothly across depth planes unlocks effortless landscape space.',
        boss: true
      }
    ]
  },

  {
    id: 5,
    world: 3,
    worldName: 'World 3 · Perspective & Spatial Geometry',
    worldSub: 'Vanishing Points, Horizon Lines & Camera Lenses',
    accent: '#38BDF8',
    icon: 'drafting-compass',
    title: 'One-Point Perspective Corridor',
    subtitle: 'Discover how eye-level horizon lines and a single vanishing point pull flat drawings straight into 3D space.',
    unlockReward: null,
    comic: ART_COMICS[5],
    gradeBriefs: {
      explorer: 'Step inside a glowing sci-fi hallway and watch straight floor tiles and ceiling beams race together into one magical dot right at your eye level!',
      voyager: 'Align the horizon line with viewer eye level and trace parallel orthogonal edges converging cleanly to a single Vanishing Point.',
      navigator: 'Construct accurate one-point interiors by coordinating eye-level elevation, orthogonal convergence, and foreshortened rhythmic intervals.',
      scholar: 'Analyze central linear projection (projective geometry): why parallel lines orthogonal to the picture plane converge to a finite principal vanishing point on the eye-level horizon.'
    },
    realWorld: 'Architects, storyboard artists, and classic film directors like Stanley Kubrick use one-point perspective corridors to pull viewers straight into a room with hypnotic symmetry!',
    commonTrap: {
      myth: 'The Horizon Line only exists outdoors where the ocean meets the sky — indoor rooms do not have one.',
      truth: 'The Horizon Line is simply your exact Eye Level! Even inside a windowless hallway, every receding shelf, tile, and doorway edge converges to a vanishing point right on your eye-level line!'
    },
    missionText: 'Raise or lower viewer eye level and align the corridor arches so every receding rail converges cleanly to the central Vanishing Point!',
    formula: {
      eq: 'Eye Level (Horizon) + 1 VP → Deep Corridor',
      plain: 'When you look straight down a space with walls facing you squarely, vertical and horizontal front edges stay straight while all parallel depth edges aim directly at one Vanishing Point on your eye-level horizon.',
      units: [
        { sym: 'HL', name: 'Horizon Line', desc: 'Horizontal line across the frame matching the exact height of the viewer’s eyes' },
        { sym: 'VP', name: 'Vanishing Point', desc: 'Single point on the horizon where parallel receding depth lines appear to meet' },
        { sym: 'Ortho', name: 'Orthogonal Lines', desc: 'Receding parallel edges (floor seams, ceiling beams) pointing toward the VP' }
      ],
      whatIf: 'What if you crouch down like a cat on the hallway floor? Your eye-level horizon drops toward the bottom of the canvas, making the ceiling soar dramatically overhead!'
    },
    history: {
      era: 'c. 1415 CE',
      who: 'Filippo Brunelleschi (Florence)',
      story: 'Florentine architect Filippo Brunelleschi staged a famous mirror experiment outside the Baptistery — proving with geometry that parallel architectural lines converge mathematically to one eye-level vanishing point.'
    },
    quiz: [
      {
        id: 'a5q1',
        q: 'In any drawing or 3D scene, what determines the exact vertical height of the Horizon Line?',
        opts: [
          'The height of the tallest building in the background',
          'The exact eye level (camera height) of the viewer',
          'Always the exact middle of the paper, even if you look from the floor'
        ],
        ans: 1,
        hint: 'Remember Comic 1: crouch down and the horizon drops; climb a balcony and it rises with you!',
        exp: 'Exactly right! Horizon Line always equals viewer eye level, both outdoors and indoors.',
        boss: false
      },
      {
        id: 'a5q2',
        q: 'Looking straight down a long train track or hallway in one-point perspective, where do the parallel receding edges appear to meet?',
        opts: [
          'At a single Vanishing Point sitting on the Horizon Line',
          'They spread wider apart as they go farther away',
          'At the top-left corner of the ceiling'
        ],
        ans: 0,
        hint: 'Follow the glowing cyan orthogonal rays in Comic 2 straight back into the distance!',
        exp: 'Spot on! Parallel lines receding straight away from the viewer converge cleanly at one Vanishing Point.',
        boss: false
      },
      {
        id: 'a5q3',
        q: 'As equally spaced corridor arches march farther away toward the vanishing point, how does the visual gap between neighboring arches change?',
        opts: [
          'The gaps stay identical in pixel width all the way back',
          'The gaps grow wider near the horizon',
          'The arches shrink AND the gaps between them pack closer together'
        ],
        ans: 2,
        hint: 'Picture railroad ties or evenly spaced hallway pillars receding into the distance!',
        exp: 'Great spatial intuition! Both object height and visual spacing compress smoothly as distance increases.',
        boss: false
      },
      {
        id: 'a5q4',
        q: 'STUDIO BOSS: You draw a straight bookshelf sitting ABOVE your eye level along the left wall of a hallway. Which surface of the high shelf can you see — its top or its underside?',
        opts: [
          'Its underside, because anything positioned above your eye-level horizon is viewed from below',
          'Its top surface, because you are looking down on it',
          'Neither side can ever be drawn in one-point perspective'
        ],
        ans: 0,
        hint: 'Compare looking UP at a ceiling beam above your eyes versus looking DOWN at a floor tile below your eyes!',
        exp: 'Geometric precision! Above the horizon you see undersides; below the horizon you see tops.',
        boss: true
      }
    ]
  },

  {
    id: 6,
    world: 3,
    worldName: 'World 3 · Perspective & Spatial Geometry',
    worldSub: 'Vanishing Points, Horizon Lines & Camera Lenses',
    accent: '#38BDF8',
    icon: 'box',
    title: 'Two-Point Perspective City',
    subtitle: 'Turn the street corner to construct bold 3D architecture anchored between Left and Right Vanishing Points.',
    unlockReward: null,
    comic: ART_COMICS[6],
    gradeBriefs: {
      explorer: 'Stand on a bustling city street corner and watch left-side windows aim toward one horizon dot while right-side windows aim toward a second dot!',
      voyager: 'Build angled 3D boxes and city blocks using VP-Left, VP-Right, and straight upright vertical corners without pinching distortion.',
      navigator: 'Coordinate dual vanishing points along a shared horizon line to construct multi-building streetscapes and evaluate cone-of-vision spacing.',
      scholar: 'Analyze orthogonal horizontal axes rotated obliquely to the picture plane, showing how angular separation between VP-L and VP-R reflects viewer distance to the picture plane.'
    },
    realWorld: 'Concept artists for animation studios, video game level designers, and urban architects use two-point perspective grids every day to sketch believable street corners and heroic city skylines!',
    commonTrap: {
      myth: 'In two-point perspective, vertical building corners should tilt inward toward the vanishing points too.',
      truth: 'In classic two-point perspective (with a level camera), vertical edges stay strictly straight up-and-down — only horizontal rooflines, window rows, and sidewalks recede to VP-Left and VP-Right!'
    },
    missionText: 'Space VP-Left and VP-Right cleanly along the horizon and align your corner skyscraper so every window row sits true in 3D space!',
    formula: {
      eq: 'VP-Left + VP-Right + Upright Verticals → Corner 3D',
      plain: 'When a building’s vertical corner faces you, its left horizontal edges converge to VP-Left, its right horizontal edges converge to VP-Right, and all vertical walls stand plumb and upright.',
      units: [
        { sym: 'VP-L', name: 'Left Vanishing Point', desc: 'Horizon anchor for all horizontal edges on left-receding walls' },
        { sym: 'VP-R', name: 'Right Vanishing Point', desc: 'Horizon anchor for all horizontal edges on right-receding walls' },
        { sym: 'Plumb', name: 'Vertical Axis', desc: 'Straight upright building edges perpendicular to the horizon line' }
      ],
      whatIf: 'What if you push VP-Left and VP-Right super close together inside a tiny frame? Your boxy skyscraper pinches into a sharp, warped triangle — because you are cramming a huge wide-angle field of view into a small canvas!'
    },
    history: {
      era: '1505 CE',
      who: 'Jean Pélerin (Viator)',
      story: 'French scholar Jean Pélerin published the first printed treatise illustrating two-point "angular" perspective — unlocking how artists draw buildings and furniture turned at lively angles instead of flat head-on views.'
    },
    quiz: [
      {
        id: 'a6q1',
        q: 'When should you switch from one-point perspective to two-point perspective?',
        opts: [
          'Whenever a box or building is turned so a vertical corner faces you and BOTH side walls angle away',
          'Only when drawing round spheres with no straight edges',
          'Only when drawing outdoor clouds'
        ],
        ans: 0,
        hint: 'Imagine walking around a cube until its front corner points right at your nose!',
        exp: 'Spot on! Once a corner faces you, two sets of horizontal edges recede in different directions — needing VP-Left and VP-Right.',
        boss: false
      },
      {
        id: 'a6q2',
        q: 'In standard two-point perspective with a level camera, how should vertical wall edges and lamp posts be drawn?',
        opts: [
          'Tilted diagonally toward VP-Left',
          'Straight up-and-down (perpendicular to the horizon line)',
          'Curved like ocean waves'
        ],
        ans: 1,
        hint: 'Remember Comic 2: which glowing green lines stayed completely plumb and upright?',
        exp: 'Exactly! Horizontal edges aim for VP-L and VP-R, while verticals stand straight and upright.',
        boss: false
      },
      {
        id: 'a6q3',
        q: 'What visual problem happens if you place VP-Left and VP-Right way too close together on the horizon line?',
        opts: [
          'The building turns completely invisible',
          'The corner looks unnaturally pinched and distorted like an extreme fish-eye',
          'All shadows flip upside down'
        ],
        ans: 1,
        hint: 'Compare the red pinched box versus the green natural box in Comic 3!',
        exp: 'Sharp architectural eye! Keeping VP-Left and VP-Right generously spaced keeps corners looking sturdy and natural.',
        boss: false
      },
      {
        id: 'a6q4',
        q: 'STUDIO BOSS: You are sketching two parallel skyscrapers standing side by side along the same straight avenue in two-point perspective. Where do the window rows of BOTH buildings vanish?',
        opts: [
          'Each building needs its own completely unrelated random horizon height',
          'Both parallel buildings share the exact same Horizon Line, VP-Left, and VP-Right',
          'The taller building has no vanishing points'
        ],
        ans: 1,
        hint: 'Parallel streets and parallel buildings share the same directions in 3D space — so where do parallel lines always converge?',
        exp: 'City-builder mastery! All parallel buildings on a grid share the same pair of vanishing points on your eye-level horizon.',
        boss: true
      }
    ]
  },

  {
    id: 7,
    world: 3,
    worldName: 'World 3 · Perspective & Spatial Geometry',
    worldSub: 'Vanishing Points, Horizon Lines & Camera Lenses',
    accent: '#38BDF8',
    icon: 'telescope',
    title: 'Foreshortening & Camera Lens',
    subtitle: 'See how foreshortening compresses tilted forms and how wide-angle vs. telephoto lenses reshape spatial drama.',
    unlockReward: null,
    comic: ART_COMICS[7],
    gradeBriefs: {
      explorer: 'Discover why a hand reaching toward a camera looks giant while the arm shrinks behind it — and how swapping camera lenses changes a scene’s drama!',
      voyager: 'Use overlapping cross-section rings to draw foreshortened forms and compare how wide-angle versus telephoto lenses expand or compress depth.',
      navigator: 'Connect camera-to-subject distance and focal length to perspective exaggeration, foreshortening intensity, and portrait proportion accuracy.',
      scholar: 'Analyze angular subtense and projective foreshortening ratios: distinguishing true optical focal-length framing from camera-distance perspective distortion.'
    },
    realWorld: 'Comic-book action panels, cinema cameras, and smartphone portrait lenses all rely on focal length and camera distance to choose between heroic action drama and flattering natural proportions!',
    commonTrap: {
      myth: 'A telephoto camera lens magically changes perspective distortion even if the photographer never moves their feet.',
      truth: 'Perspective proportions depend on CAMERA DISTANCE! Stepping close with a wide lens exaggerates size ratios; stepping far back and zooming in with a telephoto lens flattens depth cleanly!'
    },
    missionText: 'Rotate the 3D limb into dramatic foreshortening and sweep focal length from wide-angle (20 mm) to telephoto (100 mm) to compare spatial compression!',
    formula: {
      eq: 'Camera Distance + Focal Length → Depth Drama',
      plain: 'When a form aims toward the viewer, its length compresses into overlapping near-over-far rings (foreshortening). Close wide-angle views exaggerate size drop-off, while distant telephoto views compress depth.',
      units: [
        { sym: 'Overlap', name: 'Foreshortening Cue', desc: 'Nearer cross-sections overlapping farther sections to sell depth along a tilted axis' },
        { sym: 'Wide', name: 'Wide-Angle (20–28 mm)', desc: 'Broad field of view used up close for dramatic, steep perspective exaggeration' },
        { sym: 'Tele', name: 'Telephoto (85–135 mm)', desc: 'Narrow field of view used from farther away for calm, compressed proportions' }
      ],
      whatIf: 'What if you try to draw a pointing arm at full ruler length instead of letting the hand overlap the wrist and elbow? The arm instantly looks awkwardly stretched out sideways instead of reaching toward the viewer!'
    },
    history: {
      era: 'c. 1480 CE',
      who: 'Andrea Mantegna',
      story: 'Italian Renaissance painter Andrea Mantegna astonished viewers with radical foreshortening — painting figures and ceilings viewed from extreme feet-first angles so flat walls seemed to open into deep 3D space.'
    },
    quiz: [
      {
        id: 'a7q1',
        q: 'What visual cue makes a foreshortened cylinder or reaching arm instantly believable?',
        opts: [
          'Drawing it at its full side-view length with no overlap',
          'Shortening its apparent length while letting nearer rings cleanly overlap farther sections',
          'Erasing all shading and outlines'
        ],
        ans: 1,
        hint: 'Picture the stacked glowing rings in Comic 1 pointing straight out of the screen!',
        exp: 'Spot on! Overlap plus rapid size change tells your brain the form is aiming directly toward you.',
        boss: false
      },
      {
        id: 'a7q2',
        q: 'How does stepping close with a wide-angle lens (like 20 mm) change the feel of a scene compared to stepping back with a telephoto lens (like 100 mm)?',
        opts: [
          'Wide-angle up close exaggerates depth so near objects look huge and far objects rush away',
          'Wide-angle makes near and far objects look the exact same size',
          'Telephoto lenses turn straight lines into zigzags'
        ],
        ans: 0,
        hint: 'Compare the two lens boxes in Comic 2: which one creates a giant size jump between the pink front sphere and cyan back sphere?',
        exp: 'Yes! Close wide-angle framing creates heroic depth drama, while distant telephoto framing compresses space neatly.',
        boss: false
      },
      {
        id: 'a7q3',
        q: 'Why do portrait photographers often step several paces back and use an 85 mm lens instead of holding a wide phone lens inches from someone’s nose?',
        opts: [
          'Because 85 mm lenses add automatic hats',
          'Greater camera distance reduces steep near-to-far size distortion, keeping facial proportions natural',
          'Wide lenses cannot capture color'
        ],
        ans: 1,
        hint: 'Think of the nose-to-ears distance ratio when a camera is 10 inches away versus 10 feet away!',
        exp: 'Pro cinematographer insight! Stepping back evens out the relative distance ratio across the face for flattering proportions.',
        boss: false
      },
      {
        id: 'a7q4',
        q: 'STUDIO BOSS: A storyboard artist wants a skateboarder launching off a ramp toward the camera to feel explosive and super close. Which pairing delivers maximum spatial energy?',
        opts: [
          'Stand far away with a 120 mm telephoto lens showing the skater strictly in flat side profile',
          'Move the camera close with a wide-angle lens so the front wheel overlaps the board and skater in bold foreshortening',
          'Remove all overlap between the wheel and the rider'
        ],
        ans: 1,
        hint: 'Combine close camera distance, wide-angle exaggeration, and overlapping foreshortening!',
        exp: 'Action-camera mastery! Close wide-angle framing plus overlapping foreshortening launches the subject right off the frame.',
        boss: true
      }
    ]
  },

  {
    id: 8,
    world: 4,
    worldName: 'World 4 · Composition, Proportion & Design',
    worldSub: 'Visual Balance, Negative Space & Architecture',
    accent: '#34D399',
    icon: 'scale',
    title: 'Rule of Thirds & Visual Balance',
    subtitle: 'Arrange visual weight, thirds intersections, and leading lines so every frame feels effortlessly balanced and alive.',
    unlockReward: null,
    comic: ART_COMICS[8],
    gradeBriefs: {
      explorer: 'Play with an invisible seesaw on your canvas — discover how placing a hero off-center on a tic-tac-toe grid makes pictures feel exciting and balanced!',
      voyager: 'Apply the Rule of Thirds, asymmetrical visual weight, and leading lines to guide a viewer’s gaze smoothly through a composition.',
      navigator: 'Balance asymmetrical compositions by trading off size, contrast, chroma, and edge distance from the fulcrum while directing eye flow with leading lines.',
      scholar: 'Analyze visual torque and compositional equilibrium: contrasting static bilateral symmetry with dynamic asymmetrical balance across classical and modernist grids.'
    },
    realWorld: 'Turn on the 3×3 grid inside almost any camera app and you are using the Rule of Thirds — the same compositional tool behind iconic paintings, movie frames, and magazine covers!',
    commonTrap: {
      myth: 'A balanced composition must be mirror-image symmetrical, with identical weight copied on the left and right.',
      truth: 'Asymmetrical balance is often far more engaging — just like a seesaw, one large calm shape close to the center can balance a small bright accent farther out toward the edge!'
    },
    missionText: 'Position your focal sculpture onto a Rule of Thirds power point and counterbalance its visual weight cleanly across the frame!',
    formula: {
      eq: 'Thirds Placement + Visual Weight + Leading Lines → Flow',
      plain: 'Placing key subjects on off-center thirds intersections builds natural energy, balancing large quiet masses against small vivid accents keeps the frame steady, and leading lines steer the eye right to the story.',
      units: [
        { sym: 'Thirds', name: '3×3 Grid Power Points', desc: 'Four off-center intersections where subjects feel active rather than stuck dead-center' },
        { sym: 'Weight', name: 'Visual Weight', desc: 'How strongly an element pulls attention via size, contrast, vivid color, or edge leverage' },
        { sym: 'Lines', name: 'Leading Lines', desc: 'Paths, contours, or light beams that carry the viewer’s gaze straight to the focal hero' }
      ],
      whatIf: 'What if you crowd every bright, heavy object into the left third of a poster and leave the right two-thirds accidentally blank? The whole image feels like a lopsided boat tipping over to the left!'
    },
    history: {
      era: '1797 CE',
      who: 'John Thomas Smith & Katsushika Hokusai',
      story: 'While English engraver John Thomas Smith coined the "Rule of Thirds" for landscape balance, Japanese master Katsushika Hokusai perfected asymmetrical dynamism — balancing Mount Fuji’s quiet peak against the towering curl of The Great Wave.'
    },
    quiz: [
      {
        id: 'a8q1',
        q: 'Why do photographers and painters often place their main subject on a Rule of Thirds intersection instead of dead-center?',
        opts: [
          'Off-center placement creates lively visual movement and leaves breathing space for the scene to unfold',
          'Cameras cannot focus in the middle of a lens',
          'Dead-center subjects are invisible to human eyes'
        ],
        ans: 0,
        hint: 'Think of how a subject on a thirds intersection gives the eye room to travel across the frame!',
        exp: 'Spot on! Off-center thirds placement creates natural rhythm and invites the viewer to explore the whole scene.',
        boss: false
      },
      {
        id: 'a8q2',
        q: 'How does asymmetrical balance keep a composition feeling stable without copying identical shapes on both sides?',
        opts: [
          'By leaving the entire canvas completely empty',
          'By balancing different elements of equal visual pull — such as one large calm shape near center against a small bright accent farther out',
          'By making every object the exact same color and size'
        ],
        ans: 1,
        hint: 'Picture the seesaw diagram in Comic 2!',
        exp: 'Exactly! Just like a lever, a small high-contrast or brightly colored accent farther from center can cleanly balance a larger quiet mass.',
        boss: false
      },
      {
        id: 'a8q3',
        q: 'What is the main job of "leading lines" (like a winding path, fence, or sunlit river) inside a composition?',
        opts: [
          'To block viewers from looking at the subject',
          'To guide the viewer’s eye smoothly through the frame toward the main focal point',
          'To hide the horizon line'
        ],
        ans: 1,
        hint: 'Follow the glowing cyan S-curve in Comic 3 and see where it drops your gaze!',
        exp: 'Smooth visual storytelling! Leading lines act like friendly tour guides steering attention straight to the hero.',
        boss: false
      },
      {
        id: 'a8q4',
        q: 'STUDIO BOSS: Your movie shot places a dark quiet mountain filling the left side of the frame. You want asymmetrical balance without adding a second mountain. What single element on the right third will balance the shot cleanly?',
        opts: [
          'A small, high-contrast glowing red lighthouse or lantern placed near the right-third intersection',
          'Another giant identical dark mountain pasted as a mirror copy',
          'Removing the mountain completely'
        ],
        ans: 0,
        hint: 'Think of visual weight: contrast, vivid color, and distance from the center all multiply an object’s visual pull!',
        exp: 'Director-level balance! A small high-contrast warm accent on the opposite third effortlessly counterbalances a large quiet mass.',
        boss: true
      }
    ]
  },

  {
    id: 9,
    world: 4,
    worldName: 'World 4 · Composition, Proportion & Design',
    worldSub: 'Visual Balance, Negative Space & Architecture',
    accent: '#34D399',
    icon: 'layers',
    title: 'Negative Space & Figure-Ground',
    subtitle: 'Discover how the empty space around shapes sculpts crisp silhouettes, clever illusions, and iconic visual design.',
    unlockReward: null,
    comic: ART_COMICS[9],
    gradeBriefs: {
      explorer: 'Discover the hidden secret of great logos and optical illusions: the empty space AROUND a drawing is a real shape too!',
      voyager: 'Design crisp positive-to-negative space ratios, spot figure-ground reversals, and use breathing room to eliminate visual clutter.',
      navigator: 'Apply Gestalt figure-ground principles to craft unmistakable silhouettes, intentional whitespace hierarchy, and dual-reading graphic marks.',
      scholar: 'Analyze perceptual organization and multistable figure-ground ambiguity (Rubin’s vase, Escher tessellations) alongside minimalist whitespace systems in visual communication.'
    },
    realWorld: 'Think of the hidden arrow tucked inside the FedEx logo, Apple’s calm product posters, or clean app interfaces — great designers sculpt empty space just as carefully as solid objects!',
    commonTrap: {
      myth: 'Empty negative space in a poster or interface is "wasted space" that should be filled up with extra decorations.',
      truth: 'Generous negative space is active visual oxygen — it makes silhouettes read instantaneously, creates calm elegance, and lets viewers spot your message without stress!'
    },
    missionText: 'Adjust positive figure scale and negative-space margins until your emblem achieves crisp silhouette clarity and balanced figure-ground harmony!',
    formula: {
      eq: 'Positive Figure + Sculpted Negative Space → Clarity',
      plain: 'Every visual frame has two equal partners: the Positive Space (the subject) and the Negative Space (the surrounding ground). Shaping the empty air intentionally makes designs unmistakable.',
      units: [
        { sym: 'Figure', name: 'Positive Space', desc: 'The main subject, silhouette, or letterform occupying the foreground' },
        { sym: 'Ground', name: 'Negative Space', desc: 'The surrounding open area that frames, separates, and defines the figure' },
        { sym: 'Reversal', name: 'Figure-Ground Flip', desc: 'When positive and negative shapes share equal strength so perception flips between two images' }
      ],
      whatIf: 'What if you removed every blank margin and gap between letters on a street sign? Without negative space separating the letterforms, words would fuse into an unreadable black bar!'
    },
    history: {
      era: '1915 CE',
      who: 'Edgar Rubin & M. C. Escher',
      story: 'Psychologist Edgar Rubin introduced his famous vase-or-two-faces illusion to study how brains separate figure from ground — inspiring Dutch printmaker M. C. Escher to weave birds and fish seamlessly out of each other’s negative space.'
    },
    quiz: [
      {
        id: 'a9q1',
        q: 'In visual art and graphic design, what is "negative space"?',
        opts: [
          'Mistakes that need to be erased from a drawing',
          'The open, surrounding space around and between the main subject shapes',
          'Only areas painted dark black'
        ],
        ans: 1,
        hint: 'Look at the bright vessel and the calm open frame surrounding it in Comic 1!',
        exp: 'Spot on! Negative space is the active background and breathing room that defines every positive silhouette.',
        boss: false
      },
      {
        id: 'a9q2',
        q: 'What makes a figure-ground optical illusion like Rubin’s Vase flip back and forth between a central vase and two facing profiles?',
        opts: [
          'The positive and negative shapes share a crisp contour and nearly equal visual weight',
          'The picture is physically moving on the screen',
          'One side is blurred out completely'
        ],
        ans: 0,
        hint: 'Think about why your brain cannot decide which shape is the "figure" and which is the "background"!',
        exp: 'Perceptual magic! When both sides of a shared contour form recognizable, balanced shapes, your brain joyfully alternates between them.',
        boss: false
      },
      {
        id: 'a9q3',
        q: 'Why do celebrated logo and poster designers leave generous open margins around their central artwork?',
        opts: [
          'Because printers charge extra for small shapes',
          'Breathing room prevents visual crowding and makes the main silhouette instantly recognizable',
          'To hide the subject from viewers'
        ],
        ans: 1,
        hint: 'Compare the cramped red card versus the spacious emerald card in Comic 3!',
        exp: 'Clean design instinct! Generous whitespace focuses attention and elevates clarity.',
        boss: false
      },
      {
        id: 'a9q4',
        q: 'STUDIO BOSS: A student designs a music-festival poster packed edge-to-edge with 14 fonts, 8 illustrations, and zero margins. Viewers walk right past it confused. What single design principle fixes it most effectively?',
        opts: [
          'Add 4 more bright borders around the outer edge',
          'Clear out clutter to create generous negative space framing one bold focal silhouette and clean typography',
          'Shrink every word down to tiny matching sizes'
        ],
        ans: 1,
        hint: 'When everything crowds together at once, what invisible ingredient lets the hero breathe?',
        exp: 'Iconic graphic sense! Subtracting noise and sculpting negative space turns visual chaos into an unforgettable poster.',
        boss: true
      }
    ]
  },

  {
    id: 10,
    world: 4,
    worldName: 'World 4 · Composition, Proportion & Design',
    worldSub: 'Visual Balance, Negative Space & Architecture',
    accent: '#34D399',
    icon: 'landmark',
    title: 'Architectural Spatial Harmony',
    subtitle: 'Unite proportion, rhythmic structure, daylight, color, and perspective to design a serene 3D architectural pavilion.',
    unlockReward: null,
    comic: ART_COMICS[10],
    gradeBriefs: {
      explorer: 'Become an architect! Arrange rhythmic columns, open a sunny skylight, and balance warm light with peaceful space to build your own 3D pavilion!',
      voyager: 'Combine rhythmic column spacing, human-scaled proportion, daylight direction, and material harmony inside a 3D architectural space.',
      navigator: 'Synthesize all four Atelier worlds — directional daylight, value/color warmth, perspective framing, and proportional rhythm — into cohesive spatial design.',
      scholar: 'Evaluate tectonic spatial composition: how modular proportional grids (including the Golden Ratio and tatami modules), daylight aperture geometry, and circulation vistas shape human spatial experience.'
    },
    realWorld: 'From ancient Japanese wooden temples and Roman oculus domes to sunlit modern libraries, architects orchestrate proportion, rhythm, and daylight so spaces feel uplifting the moment you walk inside!',
    commonTrap: {
      myth: 'Great architecture is just about decorating the outside of a building with fancy ornaments.',
      truth: 'Architecture is the art of shaping the EMPTY SPACE inside and around walls — orchestrating human scale, rhythmic structure, framed views, and moving daylight!'
    },
    missionText: 'Harmonize column rhythm, proportional ratio, and skylight sun angle to bring your 3D Atelier Pavilion into luminous architectural balance!',
    formula: {
      eq: 'Proportion + Rhythm + Daylight → Living Space',
      plain: 'Great architecture weaves every principle of visual art into walk-through 3D form: rhythmic structure guides movement, balanced proportions feel natural to human scale, and sculpted daylight brings materials alive.',
      units: [
        { sym: 'Ratio', name: 'Harmonic Proportion', desc: 'Pleasing height-to-width relationships (like 1:1.618 Golden Ratio) scaled to human comfort' },
        { sym: 'Rhythm', name: 'Structural Cadence', desc: 'Repeating columns, arches, or beams creating calm visual beat and depth' },
        { sym: 'Aperture', name: 'Daylight Framing', desc: 'Skylights and windows sculpting sunbeams and framing views of the outside world' }
      ],
      whatIf: 'What if you designed a museum pavilion with completely random column spacing, no skylights, and clashing neon walls? Visitors would feel disoriented instead of inspired — proving spatial harmony shapes how we feel!'
    },
    history: {
      era: '126 CE – Present',
      who: 'Pantheon Builders, Tadao Ando & Zaha Hadid',
      story: 'From Rome’s Pantheon — where a circular open oculus tracks a slow beam of sunlight across a perfect 1:1 dome — to modern masters of concrete, timber, and light, architects sculpt space itself using sun and proportion.'
    },
    quiz: [
      {
        id: 'a10q1',
        q: 'In architecture, what does repeating columns, beams, or arches at intentional intervals create for someone walking through a space?',
        opts: [
          'Visual rhythm and steady spatial cadence that guides movement and depth',
          'A maze with no way to judge distance',
          'Zero shadows anywhere in the building'
        ],
        ans: 0,
        hint: 'Look at the evenly paced colonnade in Comic 1 — how does your eye move across it?',
        exp: 'Spot on! Structural rhythm acts like music in 3D space, guiding both your eye and your footsteps.',
        boss: false
      },
      {
        id: 'a10q2',
        q: 'Why do master architects like the builders of the Roman Pantheon treat natural daylight as a primary building material?',
        opts: [
          'Because stone cannot be cut without lasers',
          'Moving sunbeams reveal 3D volume, warm textures, and the quiet passage of time across the interior',
          'Because daylight removes all value contrast from a room'
        ],
        ans: 1,
        hint: 'Picture the glowing diagonal skylight sunbeam sweeping across the floor in Comic 2!',
        exp: 'Architectural poetry! Directional daylight sculpts interior volume and connects a room to the living sky outside.',
        boss: false
      },
      {
        id: 'a10q3',
        q: 'How does "negative space" apply directly to architectural design?',
        opts: [
          'Architects shape the open, livable interior volume and framed courtyards — not just solid stone walls',
          'Architects try to fill every square inch of a floor with solid pillars',
          'Negative space only exists in 2D logos'
        ],
        ans: 0,
        hint: 'When you walk inside a cathedral or sunlit library, what part do you actually inhabit?',
        exp: 'Deep spatial insight! Walls and roofs exist to sculpt the open, welcoming space people live and gather in.',
        boss: false
      },
      {
        id: 'a10q4',
        q: 'SYNTHESIS BOSS: Looking across all 10 Studies of ATELIER — from spheres and color spheres to perspective corridors and sunlit pavilions — how do Light, Color, Perspective, and Composition work together in great visual design?',
        opts: [
          'They work as separate rules that should never be combined in the same artwork',
          'Light sculpts 3D form and focus, color and atmosphere set mood and depth, perspective anchors believable space, and balanced proportion guides the viewer’s eye in harmony',
          'Only expensive tools matter; visual principles have no effect on how people see'
        ],
        ans: 1,
        hint: 'Connect all four glowing pillars from Comic 3 into one unified creative toolkit!',
        exp: 'ATELIER Master Designer! You have united light, value, color, perspective, negative space, and architectural harmony into one expressive visual language.',
        boss: true
      }
    ]
  }
];

export function getArtLevelById(id) {
  const num = Number(id);
  return ART_LEVELS.find((lv) => lv.id === num);
}
