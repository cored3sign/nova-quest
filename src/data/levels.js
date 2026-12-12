/**
 * KINETIC Deep High School Physics Curriculum
 * 4 Worlds · 10 Progressive Levels · 40 Pain-Free Intuition Check-In Questions
 */
import { COMICS } from './comics.js';

export const WORLDS = [
  {
    id: 1,
    name: 'World 1 · Foundations',
    sub: 'Elementary & Middle School Refresher',
    accent: '#FBBF24',
    badge: 'FOUNDATIONS'
  },
  {
    id: 2,
    name: 'World 2 · Core Mechanics',
    sub: 'Freshman Physics Essentials',
    accent: '#38BDF8',
    badge: 'MECHANICS'
  },
  {
    id: 3,
    name: 'World 3 · Mastery Frontiers',
    sub: 'Momentum & Wave Dynamics',
    accent: '#A78BFA',
    badge: 'FRONTIERS'
  },
  {
    id: 4,
    name: 'World 4 · Fields, Light & Cosmos',
    sub: 'Electricity, Optics & Orbital Gravity',
    accent: '#34D399',
    badge: 'COSMOS'
  }
];

export const LEVELS = [
  {
    id: 1,
    world: 1,
    worldName: 'World 1 · Foundations',
    worldSub: 'Elementary & Middle School Refresher',
    accent: '#FBBF24',
    icon: 'ruler',
    title: 'Scale & Units',
    subtitle: 'Why metric units and powers of 10 are your built-in physics superpower.',
    unlockReward: {
      key: 'nova',
      icon: 'sparkles',
      title: 'Coach Nova Unlocked!',
      desc: 'Meet your intuition-first physics tutor. Tap Coach Nova anytime for crisp analogies, step-by-step lab hints, or homework clarity!'
    },
    comic: COMICS[1],
    realWorld: 'Every smartphone GPS, athletic track, and rocket launch translates measurements into SI base units (meters, kilograms, seconds) so equations work everywhere on Earth and in space.',
    commonTrap: {
      myth: 'You can plug kilometers, minutes, or grams straight into any physics formula and fix the unit afterward.',
      truth: 'Standard physics equations expect base SI units (m, kg, s). Converting first prevents 1,000× mistakes on tests!'
    },
    missionText: 'Visit BOTH scale extremes in the Scale Chamber: zoom down to 1 mm and up to 1 km!',
    formula: {
      eq: '1 km = 1,000 m = 10⁶ mm',
      plain: '"Kilo" always means 1,000× bigger and "milli" always means 1,000× smaller. Convert measurements into base SI units (m, kg, s) before calculating, and read "/" as "divided by."',
      units: [
        { sym: 'm', name: 'Meter', desc: 'SI base unit of length (about one long stride)' },
        { sym: 'kg', name: 'Kilogram', desc: 'SI base unit of mass (about a 1-liter water bottle)' },
        { sym: 's', name: 'Second', desc: 'SI base unit of time (about one steady heartbeat)' }
      ],
      whatIf: 'Moving up one ×1,000 metric step (mm → m → km) divides the number by 1,000 because each unit is 1,000× larger. Moving down multiplies the number by 1,000!'
    },
    history: {
      era: '1792 CE',
      who: 'Delambre & Méchain',
      story: 'Two astronomers spent seven adventurous years trekking across France during the French Revolution measuring Earth’s meridian arc just to define one universal meter for all humanity.'
    },
    quiz: [
      {
        id: 'l1q1',
        q: 'How many millimeters (mm) fit inside 1 meter (m)?',
        opts: ['10 mm', '100 mm', '1,000 mm'],
        ans: 2,
        hint: 'Think of "millennium" — the prefix milli- always means one thousandth!',
        exp: 'Nice! 1 meter = 1,000 millimeters (and 1,000 meters = 1 kilometer).',
        boss: false
      },
      {
        id: 'l1q2',
        q: 'A sprinter runs 100 m in 10 s. What do the units m/s tell you to do?',
        opts: ['Multiply 100 × 10', 'Divide 100 ÷ 10', 'Add 100 + 10'],
        ans: 1,
        hint: 'Read the slash "/" out loud as "per" — which means divided by!',
        exp: 'Spot on! 100 m ÷ 10 s = 10 m/s. Units quietly hand you the recipe.',
        boss: false
      },
      {
        id: 'l1q3',
        q: 'Why did NASA famously lose the $125M Mars Climate Orbiter in 1999?',
        opts: [
          'One team used metric Newtons while another used imperial pounds',
          'It collided with an unexpected asteroid',
          'Its solar panels froze in shadow'
        ],
        ans: 0,
        hint: 'This is the most famous unit-conversion bug in engineering history!',
        exp: 'True story! Checking units before calculating saves spacecraft — and physics test grades.',
        boss: false
      },
      {
        id: 'l1q4',
        q: 'INTUITION BOSS: A train covers 2.5 km in 50 s. What is its speed in base SI units (m/s)?',
        opts: ['0.05 m/s (divide 2.5 ÷ 50 directly)', '50 m/s (convert 2.5 km to 2,500 m, then divide by 50 s)', '125 m/s (multiply 2.5 × 50)'],
        ans: 1,
        hint: 'Convert kilometers into meters first (1 km = 1,000 m), then let m/s guide your division!',
        exp: 'A-grade habit unlocked! 2.5 km = 2,500 m, and 2,500 m ÷ 50 s = 50 m/s.',
        boss: true
      }
    ]
  },

  {
    id: 2,
    world: 1,
    worldName: 'World 1 · Foundations',
    worldSub: 'Elementary & Middle School Refresher',
    accent: '#FBBF24',
    icon: 'compass',
    title: 'Push, Pull & Motion',
    subtitle: 'Speed vs. Velocity and how unbalanced net forces change motion.',
    unlockReward: {
      key: 'vault',
      icon: 'book-open',
      title: 'Formula Vault Unlocked!',
      desc: 'No more blind memorization! Every equation you uncover now lives in your Pocket Vault decoded into plain English and What-If intuition rules.'
    },
    comic: COMICS[2],
    realWorld: 'When a car turns a corner at steady cruise control, you feel pulled sideways because your velocity is changing — even while the speedometer needle stays frozen!',
    commonTrap: {
      myth: 'An object needs a continuous forward push just to keep moving at a steady speed.',
      truth: 'Objects naturally keep moving forever at constant velocity when F_net = 0 N. Things only stop on Earth because friction applies an opposing net force!'
    },
    missionText: 'Apply at least +100 N of net force to the right to drive the sled to the emerald flag!',
    formula: {
      eq: 'F_net = F_right − F_left',
      plain: 'Net Force is simply the winner of a tug-of-war. When F_net = 0 N, velocity never changes. Whenever F_net ≠ 0 N, the object accelerates in the winning direction!',
      units: [
        { sym: 'N', name: 'Newton', desc: 'SI unit of force (roughly the weight of one medium apple)' },
        { sym: 'F_net', name: 'Net Force', desc: 'Combined vector sum of all forces on an object' },
        { sym: 'v', name: 'Velocity', desc: 'Speed plus direction (measured in m/s)' }
      ],
      whatIf: 'If both teams double their pull equally, F_net is STILL 0 N and motion stays unchanged. Only the difference between opposing forces causes acceleration!'
    },
    history: {
      era: '1600 CE',
      who: 'Galileo vs. Aristotle',
      story: 'For 2,000 years scholars believed things naturally want to stop. Galileo polished bronze ramps until friction nearly vanished and proved objects actually want to coast forever!'
    },
    quiz: [
      {
        id: 'l2q1',
        q: 'A satellite circles Earth at a constant speed of 7,500 m/s. Is its velocity constant?',
        opts: ['Yes, because 7,500 m/s never changes', 'No, because its direction continuously turns', 'Only when passing over the equator'],
        ans: 1,
        hint: 'Remember the golden rule: Velocity = Speed + Direction!',
        exp: 'Awesome! Curving means changing direction every instant, so velocity is constantly changing.',
        boss: false
      },
      {
        id: 'l2q2',
        q: 'Left pulls 120 N and Right pulls 120 N on a sled. What is the Net Force?',
        opts: ['240 N', '120 N', '0 N'],
        ans: 2,
        hint: 'Opposite forces fight each other, so they subtract!',
        exp: 'Exactly! 120 N − 120 N = 0 N (Balanced forces).',
        boss: false
      },
      {
        id: 'l2q3',
        q: 'Why does a rolling soccer ball eventually slow down and stop on grass?',
        opts: ['It runs out of "push" stored inside it', 'Friction applies an unbalanced force opposing its motion', 'Gravity pulls it backward along the ground'],
        ans: 1,
        hint: 'Compare rolling the same ball on thick grass versus smooth skating ice!',
        exp: 'Nailed it! Friction is the sneaky unbalanced force opposing the motion.',
        boss: false
      },
      {
        id: 'l2q4',
        q: 'INTUITION BOSS: A hockey puck glides across perfectly frictionless ice at 8 m/s with ZERO horizontal net force acting on it. What happens next?',
        opts: [
          'It glides at a steady 8 m/s in a straight line forever',
          'It gradually slows down to 0 m/s on its own',
          'It speeds up because nothing is holding it back'
        ],
        ans: 0,
        hint: 'Ask yourself: does it take a force to KEEP moving, or only to CHANGE motion?',
        exp: 'First Law mastery! With F_net = 0 N, a moving object keeps its exact speed and straight-line direction forever.',
        boss: true
      }
    ]
  },

  {
    id: 3,
    world: 2,
    worldName: 'World 2 · Core Mechanics',
    worldSub: 'Freshman Physics Essentials',
    accent: '#38BDF8',
    icon: 'rocket',
    title: 'The Parabolic Arc',
    subtitle: 'Master 3D projectiles and why horizontal and vertical motion never mix.',
    unlockReward: {
      key: 'profile',
      icon: 'trophy',
      title: 'Hero Profile & Time Machine Unlocked!',
      desc: 'Track your 3-Star mastery across all 4 Worlds, earn physics badges, and unlock real historical Time Machine stories inside every lesson!'
    },
    comic: COMICS[3],
    realWorld: 'Every swished basketball three-pointer, football spiral, and water fountain arc traces a parabola because gravity pulls vertically while sideways glide coasts steadily.',
    commonTrap: {
      myth: 'At the very top of a ball’s arc, both vertical velocity AND acceleration drop to zero.',
      truth: 'Vertical velocity (Vy) pauses at 0 m/s for one instant at the peak, but gravity NEVER turns off — acceleration is still 9.8 m/s² straight down!'
    },
    missionText: 'Adjust launch angle and speed, then fire the cannon to land inside the glowing Target Ring!',
    formula: {
      eq: 'y = v₀y·t − ½·g·t²',
      plain: 'Upward launch speed (v₀y) lifts the projectile while gravity (−½gt²) curves it down into a smooth parabola. Meanwhile, horizontal speed (Vx) glides forward untouched!',
      units: [
        { sym: 'v₀y', name: 'Initial Vertical Velocity', desc: 'Upward component of launch speed (v₀·sin θ, in m/s)' },
        { sym: 'g', name: 'Gravity Acceleration', desc: '9.8 m/s² downward near Earth’s surface' },
        { sym: 't', name: 'Flight Time', desc: 'Elapsed seconds since launch (s)' }
      ],
      whatIf: 'Double your launch speed and you stay in the air twice as long while also traveling twice as fast sideways — making range 4× farther!'
    },
    history: {
      era: '1608 CE',
      who: 'Galileo Galilei',
      story: 'Galileo rolled inked bronze balls off a tilted table so they left tiny ink dots on paper — proving for the first time in history that falling projectiles trace a perfect parabola.'
    },
    quiz: [
      {
        id: 'l3q1',
        q: 'Ignoring air drag, what happens to horizontal velocity (Vx) during a cannonball’s flight?',
        opts: ['It shrinks to zero at the top', 'It stays completely constant', 'It doubles as the ball falls'],
        ans: 1,
        hint: 'Does Earth’s gravity pull sideways or straight down?',
        exp: 'Boom! Gravity never pulls sideways, so horizontal velocity Vx stays locked throughout flight.',
        boss: false
      },
      {
        id: 'l3q2',
        q: 'At the exact highest peak of a basketball’s arc, what is its vertical velocity (Vy)?',
        opts: ['0 m/s', '9.8 m/s', 'Maximum speed'],
        ans: 0,
        hint: 'For one tiny split-second, it stops climbing before starting to fall back down.',
        exp: 'Yes! Vertical velocity hits 0 m/s right at the apex while horizontal velocity Vx keeps going.',
        boss: false
      },
      {
        id: 'l3q3',
        q: 'On flat ground with no air resistance, which launch angle gives maximum range?',
        opts: ['25°', '45°', '80°'],
        ans: 1,
        hint: 'Pick the angle that splits launch speed evenly between climb height and forward glide!',
        exp: '45° is the classic flat-ground sweet spot! Complementary angles like 25° and 65° actually tie at shorter distances.',
        boss: false
      },
      {
        id: 'l3q4',
        q: 'INTUITION BOSS: At the very top peak of a projectile’s flight (where Vy = 0), what is its vertical acceleration?',
        opts: [
          '0 m/s² because it paused',
          '4.9 m/s² upward',
          '9.8 m/s² downward — gravity never turns off!'
        ],
        ans: 2,
        hint: 'If acceleration were zero when velocity hit zero, would the ball ever come back down?',
        exp: 'Classic A-student save! If acceleration hit zero at the peak, the ball would hover in midair forever. Gravity keeps pulling at 9.8 m/s² downward every millisecond.',
        boss: true
      }
    ]
  },

  {
    id: 4,
    world: 2,
    worldName: 'World 2 · Core Mechanics',
    worldSub: 'Freshman Physics Essentials',
    accent: '#38BDF8',
    icon: 'scale',
    title: 'Invisible Forces',
    subtitle: "See Newton's Laws and Free-Body Diagrams glow in 3D on an inclined glass ramp.",
    unlockReward: null,
    comic: COMICS[4],
    realWorld: 'Skateboarding ramps, wheelchair slopes, and snowy mountain roads all tilt gravity into two pieces: one pressing you into the surface (Normal) and one pulling you downhill!',
    commonTrap: {
      myth: 'Normal Force is always equal to an object’s full weight (mg) and always points straight up.',
      truth: '"Normal" means 90° perpendicular to the surface. On a ramp, Normal Force tilts sideways and shrinks (FN = mg cos θ) as the slope gets steeper!'
    },
    missionText: 'Balance the Applied Push up the 25° glass ramp into Equilibrium (|F_net| < 2 N) to hold the 5 kg block steady!',
    formula: {
      eq: 'F_net = m · a',
      plain: 'Acceleration equals Net Force divided by Mass (a = F_net / m). Bigger unbalanced push means faster speedup; larger mass means more inertia resisting that change.',
      units: [
        { sym: 'F_net', name: 'Net Force', desc: 'Unbalanced push/pull in Newtons (N)' },
        { sym: 'm', name: 'Mass', desc: 'Amount of matter / inertia in kilograms (kg)' },
        { sym: 'a', name: 'Acceleration', desc: 'Rate velocity changes in meters per second squared (m/s²)' }
      ],
      whatIf: 'Keep Net Force fixed and triple the mass → acceleration drops to ⅓. Tilt the ramp to 90° (a vertical wall) → Normal Force drops all the way to 0 N!'
    },
    history: {
      era: '1665 CE',
      who: 'Isaac Newton',
      story: 'Sent home from Cambridge during a plague lockdown at age 23, Newton unified pushes, ramps, falling apples, and planetary motion into three crisp universal Laws of Motion.'
    },
    quiz: [
      {
        id: 'l4q1',
        q: 'If you double the Net Force on a crate without changing its mass, its acceleration:',
        opts: ['Stays the same', 'Doubles', 'Cuts in half'],
        ans: 1,
        hint: 'Rearrange F = m·a to a = F_net / m!',
        exp: 'Yes! Twice the unbalanced push produces twice the acceleration.',
        boss: false
      },
      {
        id: 'l4q2',
        q: 'Which force always points strictly perpendicular (90°) out of a ramp surface?',
        opts: ['Gravity', 'Normal Force', 'Kinetic Friction'],
        ans: 1,
        hint: 'Think of the geometry word for a line sticking 90° straight out of a surface!',
        exp: 'Spot on! The green Normal arrow always points 90° straight out of the supporting surface.',
        boss: false
      },
      {
        id: 'l4q3',
        q: 'As a glass ramp tilts steeper and steeper toward a vertical wall (90°), what happens to the Normal Force?',
        opts: ['It increases', 'It decreases toward zero', 'It stays equal to full weight'],
        ans: 1,
        hint: 'Picture holding a block next to a vertical wall — how much weight does the wall support?',
        exp: 'Brilliant! A steeper ramp supports less of the block’s weight (FN = mg cos θ), shrinking to 0 N at 90°.',
        boss: false
      },
      {
        id: 'l4q4',
        q: 'INTUITION BOSS: On a frictionless 25° ramp, gravity pulls a 5 kg block down-slope with 20.7 N. If you push UP-slope with 20.7 N while it is already sliding upward at 1 m/s, what happens?',
        opts: [
          'It immediately stops dead in place',
          'It accelerates faster and faster up the ramp',
          'It keeps sliding upward at a steady 1 m/s because F_net = 0 N'
        ],
        ans: 2,
        hint: 'Equal opposite forces mean F_net = 0 N — remember Equilibrium includes constant velocity too!',
        exp: 'Dynamic Equilibrium nailed! Zero net force never forces velocity to be zero — it simply keeps the current 1 m/s velocity completely steady.',
        boss: true
      }
    ]
  },

  {
    id: 5,
    world: 2,
    worldName: 'World 2 · Core Mechanics',
    worldSub: 'Freshman Physics Essentials',
    accent: '#38BDF8',
    icon: 'zap',
    title: 'Energy Never Dies',
    subtitle: 'Watch Potential, Kinetic, and Thermal Energy trade places on a 3D pendulum.',
    unlockReward: null,
    comic: COMICS[5],
    realWorld: 'Roller coasters climb one giant lift hill to load up on Potential Energy — after that first drop, every loop and speed rush is pure Energy Conservation (minus a bit of friction heat)!',
    commonTrap: {
      myth: 'When a bike brakes to a stop or a swing winds down, its energy disappears forever.',
      truth: 'Energy can NEVER be destroyed — friction converts motion energy into Thermal Energy (warmer brake pads, pivot, and air) so Total Energy stays 100% conserved.'
    },
    missionText: 'Set release angle to 60°+, turn ON Air Drag, and release the pendulum to watch Thermal Energy (Heat) rise while Total Energy stays constant!',
    formula: {
      eq: 'E_total = ½mv² + mgh + Heat',
      plain: 'Total energy stays locked like a bank balance. Height stores Gravitational Potential Energy (mgh), speed carries Kinetic Energy (½mv²), and drag shifts mechanical energy into Heat.',
      units: [
        { sym: 'J', name: 'Joule', desc: 'SI unit of energy (lifting an apple 1 meter takes ~1 J)' },
        { sym: 'KE', name: 'Kinetic Energy', desc: 'Energy of motion: ½·m·v² (depends on speed SQUARED!)' },
        { sym: 'PE', name: 'Potential Energy', desc: 'Stored height energy: m·g·h' }
      ],
      whatIf: 'Double your speed and Kinetic Energy jumps 4× (because 2² = 4) — which is why a car going twice as fast needs 4× the braking distance!'
    },
    history: {
      era: '1740 CE',
      who: "Émilie du Châtelet & Willem 's Gravesande",
      story: "Building on Willem 's Gravesande’s experiments dropping heavy brass spheres into soft clay from different heights, French physicist Émilie du Châtelet verified and championed the result in 1740: doubling impact speed made a dent FOUR times deeper — proving the v² in Kinetic Energy!"
    },
    quiz: [
      {
        id: 'l5q1',
        q: 'Where in a pendulum’s swing is its Kinetic Energy (KE) at its maximum?',
        opts: ['At the highest turning peak', 'At the very bottom of the swing', 'Halfway up the arc'],
        ans: 1,
        hint: 'Kinetic energy is motion energy — where is the bob zipping fastest?',
        exp: 'Yes! At the lowest point, height is minimum and speed hits maximum KE.',
        boss: false
      },
      {
        id: 'l5q2',
        q: 'If a cyclist doubles her speed from 5 m/s to 10 m/s, her Kinetic Energy becomes:',
        opts: ['2× larger', '4× larger', 'Unchanged'],
        ans: 1,
        hint: 'Check the exponent on velocity inside KE = ½mv²!',
        exp: 'Boom! 2² = 4× the Kinetic Energy — one of the most important scaling rules in physics.',
        boss: false
      },
      {
        id: 'l5q3',
        q: 'When air drag slowly brings a swinging pendulum to rest, where did its mechanical energy go?',
        opts: ['It vanished out of the universe', 'It transformed into Thermal Energy (heat)', 'Gravity absorbed and erased it'],
        ans: 1,
        hint: 'The Law of Conservation of Energy has zero loopholes!',
        exp: 'Spot on! Air molecules and the pivot warm up slightly, keeping Total Energy strictly conserved.',
        boss: false
      },
      {
        id: 'l5q4',
        q: 'INTUITION BOSS: An empty 200 kg coaster car and a loaded 600 kg coaster car both start from rest down the exact same frictionless 20 m hill. How do their speeds at the bottom compare?',
        opts: [
          'They reach the exact same speed because mass cancels out in mgh = ½mv²',
          'The 600 kg car reaches 3× the speed',
          'The 200 kg car reaches 3× the speed'
        ],
        ans: 0,
        hint: 'Write m·g·h = ½·m·v² and divide both sides by mass m!',
        exp: 'Pure physics magic! More mass gives 3× the stored PE, yet it also needs 3× the energy to accelerate — so mass cancels completely and v = √(2gh)!',
        boss: true
      }
    ]
  },

  {
    id: 6,
    world: 3,
    worldName: 'World 3 · Mastery Frontiers',
    worldSub: 'Momentum & Wave Dynamics',
    accent: '#A78BFA',
    icon: 'orbit',
    title: 'Crash & Conservation',
    subtitle: 'Collide 3D spheres and discover why Total Momentum never budges.',
    unlockReward: null,
    comic: COMICS[6],
    realWorld: 'Car crumple zones and airbags save lives by stretching a crash over more time, while recoil in astronauts throwing tools in space obeys pure Momentum Conservation.',
    commonTrap: {
      myth: 'In a messy sticky crash where both objects slow down or stop, momentum was lost.',
      truth: 'Kinetic Energy can turn into heat and sound during a crash, but Total Momentum (including +/− direction signs!) is ALWAYS 100% conserved in an isolated collision!'
    },
    missionText: 'Set Elasticity to 0% (Sticky / Perfectly Inelastic) and collide the spheres to watch Total Momentum stay conserved!',
    formula: {
      eq: 'm₁v₁ + m₂v₂ = constant',
      plain: 'Add up Mass × Velocity for every object before a crash (moving right is +, moving left is −). That exact total stays locked after impact, whether they bounce or stick!',
      units: [
        { sym: 'p', name: 'Momentum', desc: 'Mass in motion: p = m·v (measured in kg·m/s)' },
        { sym: 'm', name: 'Mass', desc: 'Mass of each colliding object in kg' },
        { sym: 'v', name: 'Signed Velocity', desc: 'Speed WITH direction sign (+ right, − left)' }
      ],
      whatIf: 'If two identical masses stick together when one was standing still, total mass doubles — so final speed must cut exactly in half to keep m·v unchanged!'
    },
    history: {
      era: '1668 CE',
      who: 'Christiaan Huygens',
      story: 'Dutch physicist Christiaan Huygens cracked the laws of collisions by imagining two people playing billiards aboard a smoothly gliding canal boat — realizing direction signs make momentum stay strictly conserved.'
    },
    quiz: [
      {
        id: 'l6q1',
        q: 'A 2 kg sphere gliding at 4 m/s hits and sticks to a motionless 2 kg sphere. What is their combined speed?',
        opts: ['4 m/s', '2 m/s', '0 m/s'],
        ans: 1,
        hint: 'Total momentum before = 2×4 + 2×0 = 8 kg·m/s. Divide by combined mass (4 kg)!',
        exp: 'Nailed it! 8 kg·m/s ÷ 4 kg = 2 m/s.',
        boss: false
      },
      {
        id: 'l6q2',
        q: 'What defines a 0% Elastic (Perfectly Inelastic) collision?',
        opts: ['Objects bounce back at double speed', 'Objects stick together and move as one combined mass', 'Total momentum drops to zero'],
        ans: 1,
        hint: 'Picture two freight train cars coupling together on a track!',
        exp: 'Yes! Sticking together defines a perfectly inelastic crash (maximum KE turns into sound/heat, while momentum stays conserved).',
        boss: false
      },
      {
        id: 'l6q3',
        q: 'In an isolated system with no outside friction, is total momentum conserved even when objects stick together?',
        opts: ['Yes — total momentum is always conserved', 'No — only during bouncy elastic crashes', 'Only when both objects have equal mass'],
        ans: 0,
        hint: 'Momentum conservation is one of the universe’s deepest unbroken rules!',
        exp: 'Spot on! Total momentum before ALWAYS equals total momentum after.',
        boss: false
      },
      {
        id: 'l6q4',
        q: 'INTUITION BOSS: A 1 kg cart rolls RIGHT at +4 m/s and hits an identical 1 kg cart rolling LEFT at −4 m/s, locking together on impact. What is their final speed?',
        opts: [
          '4 m/s to the right',
          '2 m/s to the right',
          '0 m/s — their equal opposite momenta (+4 and −4) cancel to zero!'
        ],
        ans: 2,
        hint: 'Don’t forget the minus sign on the cart moving left: (+4) + (−4) = ?',
        exp: 'Vector mastery! Because momentum includes direction, (+4) + (−4) = 0 kg·m/s before AND after — so the stuck pair stops dead at 0 m/s!',
        boss: true
      }
    ]
  },

  {
    id: 7,
    world: 3,
    worldName: 'World 3 · Mastery Frontiers',
    worldSub: 'Momentum & Wave Dynamics',
    accent: '#A78BFA',
    icon: 'waves',
    title: 'Riding the Wave',
    subtitle: 'Sculpt 3D ripples and freeze Standing Wave Nodes in midair.',
    unlockReward: null,
    comic: COMICS[7],
    realWorld: 'Every guitar note, noise-canceling headphone, Wi-Fi router, and ocean swell obeys the exact same wave relationship linking speed, frequency, and wavelength!',
    commonTrap: {
      myth: 'A louder or taller wave (larger amplitude) travels faster through the air than a quiet wave.',
      truth: 'Wave speed depends on the MEDIUM (like air temperature or string tension), not amplitude! Raising frequency simply shrinks wavelength so v = f·λ stays matched to the medium.'
    },
    missionText: 'Boost Frequency to 3.0+ Hz and switch to Standing Wave mode to freeze the crimson Nodes in midair!',
    formula: {
      eq: 'v = f · λ',
      plain: 'Wave speed equals Frequency (cycles per second) times Wavelength (crest-to-crest length). Inside the same medium, higher frequency always crowds crests closer together!',
      units: [
        { sym: 'v', name: 'Wave Speed', desc: 'How fast a crest travels through the medium (m/s)' },
        { sym: 'f', name: 'Frequency', desc: 'Complete wave cycles passing each second, in Hertz (Hz)' },
        { sym: 'λ', name: 'Wavelength', desc: 'Distance from one crest to the next crest, in meters (m)' }
      ],
      whatIf: 'Keep wave speed fixed and triple the frequency → wavelength shrinks to ⅓ so three times as many crests fit in the same distance!'
    },
    history: {
      era: '1887 CE',
      who: 'Heinrich Hertz',
      story: 'When Heinrich Hertz generated and detected invisible radio waves across his lab using spark coils, he shrugged that they had "no practical use." Today his unit (Hz) powers Wi-Fi, 5G, and every screen you own!'
    },
    quiz: [
      {
        id: 'l7q1',
        q: 'If wave speed stays fixed on a rope and you double Frequency (f), Wavelength (λ):',
        opts: ['Doubles', 'Cuts in half', 'Stays the same'],
        ans: 1,
        hint: 'Shake a jump rope twice as fast — do the wave bumps get wider or tighter?',
        exp: 'Awesome! Since v = f·λ stays fixed, doubling f packs crests twice as close, halving λ.',
        boss: false
      },
      {
        id: 'l7q2',
        q: 'What does a wave actually transport from one side of a room to the other?',
        opts: ['Solid matter', 'Energy (while particles oscillate in place)', 'Mass'],
        ans: 1,
        hint: 'Picture "the wave" racing around a football stadium while fans stay in their seats!',
        exp: 'Yes! Waves transmit energy and information without permanently carrying the medium along.',
        boss: false
      },
      {
        id: 'l7q3',
        q: 'In a Standing Wave on a vibrating guitar string, what are the completely motionless points called?',
        opts: ['Crests', 'Nodes', 'Antinodes'],
        ans: 1,
        hint: "Look for the option whose first two letters spell 'NO' — as in NO motion!",
        exp: 'Spot on! Nodes stay frozen at zero displacement while Antinodes swing wildest between them.',
        boss: false
      },
      {
        id: 'l7q4',
        q: 'INTUITION BOSS: Sound travels through air at 340 m/s. If a speaker plays a steady 170 Hz musical note, how long is one wavelength (λ)?',
        opts: ['2.0 meters', '0.5 meters', '57,800 meters'],
        ans: 0,
        hint: 'Use v = f · λ, so λ = v ÷ f (340 m/s ÷ 170 cycles/s)!',
        exp: 'Wave pro! 340 m/s ÷ 170 Hz = 2.0 meters from compression to compression right in the air around you.',
        boss: true
      }
    ]
  },

  {
    id: 8,
    world: 4,
    worldName: 'World 4 · Fields, Light & Cosmos',
    worldSub: 'Electricity, Optics & Orbital Gravity',
    accent: '#34D399',
    icon: 'cpu',
    title: 'Circuits & Current',
    subtitle: 'Balance Voltage pressure and Resistance bottlenecks to drive safe electric current.',
    unlockReward: null,
    comic: COMICS[8],
    realWorld: 'Every LED screen, phone battery, and laptop chip uses tiny precision resistors to limit current — keeping microchips powered at exact amps without melting from excess heat!',
    commonTrap: {
      myth: 'A battery creates brand-new electrons and shoots them out until the resistor uses them all up.',
      truth: 'Metal wires are already packed with free electrons! The battery simply provides Voltage pressure to circulate them in a closed loop — the same current enters AND exits a resistor, delivering energy as heat/light.'
    },
    missionText: 'Tune Battery Voltage and Resistor Resistance so Current hits 2.0 A (±0.15 A) safely without overheating!',
    formula: {
      eq: 'I = V / R   ·   P = V · I',
      plain: 'Current (Amps) equals Voltage push divided by Resistance bottleneck. Meanwhile, Power (Watts) equals Voltage × Current — measuring how fast electrical energy turns into light or heat.',
      units: [
        { sym: 'I', name: 'Current (Amps, A)', desc: 'Rate of electric charge flowing past a point each second' },
        { sym: 'V', name: 'Voltage (Volts, V)', desc: 'Electrical pressure / energy per charge pushing current' },
        { sym: 'R', name: 'Resistance (Ohms, Ω)', desc: 'How strongly a material opposes current flow' }
      ],
      whatIf: 'Drop Resistance too close to 0 Ω (a "short circuit") and Current skyrockets (V ÷ tiny R), spiking Power P = V·I into instant overheating!'
    },
    history: {
      era: '1827 CE',
      who: 'Georg Simon Ohm',
      story: 'Working as a high school math teacher in Cologne with handmade copper wires and homemade batteries, Georg Ohm published I = V/R — and was mocked by critics for years before his law became the bedrock of all electronics!'
    },
    quiz: [
      {
        id: 'l8q1',
        q: 'A 12 V battery pushes current through a single 6 Ω resistor. What is the Current (I = V / R)?',
        opts: ['0.5 A', '2.0 A', '72 A'],
        ans: 1,
        hint: 'Divide Voltage push (12 V) by Resistance bottleneck (6 Ω)!',
        exp: 'Clean calculation! 12 V ÷ 6 Ω = 2.0 Amps flowing smoothly around the loop.',
        boss: false
      },
      {
        id: 'l8q2',
        q: 'If you keep Battery Voltage fixed and DOUBLE the Resistance (R), what happens to the Current (I)?',
        opts: ['It doubles', 'It stays identical', 'It cuts in half'],
        ans: 2,
        hint: 'Picture squeezing a water pipe twice as tight under the same pump pressure!',
        exp: 'Yes! Current is inversely proportional to resistance — twice the bottleneck means half the flow.',
        boss: false
      },
      {
        id: 'l8q3',
        q: 'In Ohm’s Law, what physical role does Voltage (V) play in a closed circuit?',
        opts: [
          'The electrical pressure (energy per charge) pushing current around the loop',
          'The friction inside the wire slowing electrons down',
          'The total number of atoms inside the copper wire'
        ],
        ans: 0,
        hint: 'Think of Voltage like the water pump height creating pressure in a pipe loop!',
        exp: 'Exactly! Without a Voltage difference pushing them, charges just jiggle randomly with zero net current.',
        boss: false
      },
      {
        id: 'l8q4',
        q: 'INTUITION BOSS: A compact USB charger delivers 2.0 A of current at 5 V to your phone. How much electrical Power (P = V · I) is it supplying?',
        opts: ['2.5 Watts', '10 Watts', '0.4 Watts'],
        ans: 1,
        hint: 'Power multiplies Voltage (energy per charge) by Current (charges per second): P = V × I!',
        exp: 'Circuit genius! 5 V × 2.0 A = 10 Watts — literally the rating printed on classic smartphone charger bricks.',
        boss: true
      }
    ]
  },

  {
    id: 9,
    world: 4,
    worldName: 'World 4 · Fields, Light & Cosmos',
    worldSub: 'Electricity, Optics & Orbital Gravity',
    accent: '#34D399',
    icon: 'sun',
    title: 'Bending Light',
    subtitle: "Bend 3D lasers with Snell's Law and trap light inside crystal via Total Internal Reflection.",
    unlockReward: null,
    comic: COMICS[9],
    realWorld: 'Eyeglasses, camera lenses, sparkling diamonds, rainbows, and transoceanic fiber-optic internet cables all work by controlling how light slows down and bends across boundaries!',
    commonTrap: {
      myth: 'Snell’s Law angles are measured from the flat surface of the glass or water.',
      truth: 'In optics, angles θ₁ and θ₂ are ALWAYS measured from the perpendicular NORMAL line (90° to the surface). Straight-in along the Normal is θ = 0° — zero bending!'
    },
    missionText: 'Select Glass or Diamond and increase the laser incidence angle past the Critical Angle to trigger Total Internal Reflection!',
    formula: {
      eq: 'n₁ · sin(θ₁) = n₂ · sin(θ₂)',
      plain: 'Refractive index (n = c / v) tells you how much a material slows light down. Entering a higher-n medium bends light TOWARD the Normal; trying to exit at a wide enough angle from the Normal traps light inside!',
      units: [
        { sym: 'n', name: 'Refractive Index', desc: 'Ratio of vacuum light speed c to speed in material (Air ≈ 1.0, Glass ≈ 1.5, Diamond ≈ 2.42)' },
        { sym: 'θ₁, θ₂', name: 'Incidence & Refraction Angles', desc: 'Measured in degrees from the perpendicular Normal line' },
        { sym: 'θc', name: 'Critical Angle', desc: 'Widest exit angle before 100% TIR begins (sin θc = n₂ / n₁)' }
      ],
      whatIf: 'If light shines straight along the Normal (θ₁ = 0°), sin(0°) = 0 — so it slows down inside glass without bending at all!'
    },
    history: {
      era: '984 CE & 1621 CE',
      who: 'Ibn Sahl & Willebrord Snellius',
      story: 'Over 600 years before Willebrord Snellius popularized the sine law in Europe, Baghdad mathematician Ibn Sahl wrote a treatise deriving the exact law of refraction to craft flawless burning lenses!'
    },
    quiz: [
      {
        id: 'l9q1',
        q: 'A laser beam passes at an angle from Air (n = 1.0) into Glass (n = 1.5). What happens to the light?',
        opts: [
          'It slows down and bends TOWARD the Normal',
          'It speeds up and bends AWAY from the Normal',
          'It keeps the exact same speed and straight path'
        ],
        ans: 0,
        hint: 'Remember the marching band stepping from fast pavement into slower mud!',
        exp: 'Spot on! Higher n means slower light, pivoting the ray closer to the Normal line.',
        boss: false
      },
      {
        id: 'l9q2',
        q: 'In Snell’s Law (n₁ sin θ₁ = n₂ sin θ₂), where are the angles θ₁ and θ₂ ALWAYS measured from?',
        opts: [
          'From the flat boundary surface itself',
          'From the laser pointer housing',
          'From the Normal line (90° perpendicular to the boundary)'
        ],
        ans: 2,
        hint: 'Remember our rule from Newton’s ramps: use the geometry word for the line sticking 90° perpendicular out of the surface!',
        exp: 'Yes! Measuring from the Normal is the #1 habit that saves points on optics diagrams.',
        boss: false
      },
      {
        id: 'l9q3',
        q: 'Which condition is REQUIRED for Total Internal Reflection (TIR) to occur?',
        opts: [
          'Light travels from Air into Glass at a tiny angle',
          'Light travels from a slower (higher n) medium toward a faster (lower n) medium past the Critical Angle',
          'The glass must be painted with silver mirror coating'
        ],
        ans: 1,
        hint: 'TIR happens when light tries to ESCAPE from glass/water/diamond back into air!',
        exp: 'Brilliant! Only going from higher n to lower n bends rays away from the Normal until they exceed 90° and bounce 100% back inside.',
        boss: false
      },
      {
        id: 'l9q4',
        q: 'INTUITION BOSS: Diamond (n = 2.42) has a tiny Critical Angle (~24°) compared to Glass (n = 1.50, ~42°). Why does a cut diamond blaze with sparkle?',
        opts: [
          'Diamonds generate their own glowing light internally',
          'Diamonds absorb almost all light that enters them',
          'Almost any light ray hitting the back facets exceeds 24° and bounces back out via Total Internal Reflection'
        ],
        ans: 2,
        hint: 'Think of a tiny Critical Angle as making it MUCH harder for light to leak out the back!',
        exp: 'Optics mastery! Because 24° is so small and easy to exceed, cut diamonds act like miniature crystal traps bouncing nearly 100% of light right back toward your eyes.',
        boss: true
      }
    ]
  },

  {
    id: 10,
    world: 4,
    worldName: 'World 4 · Fields, Light & Cosmos',
    worldSub: 'Electricity, Optics & Orbital Gravity',
    accent: '#34D399',
    icon: 'globe',
    title: 'Gravity & Orbits',
    subtitle: "Launch a satellite using Newton's Cannonball and master universal gravitation.",
    unlockReward: null,
    comic: COMICS[10],
    realWorld: 'GPS navigation, weather satellites, the Moon, and Earth’s yearly loop around the Sun are all objects continuously falling in curved orbits sculpted by inverse-square gravity!',
    commonTrap: {
      myth: 'Astronauts float inside the Space Station because there is zero gravity in space.',
      truth: 'At the ISS altitude (~400 km), Earth’s gravity is STILL nearly 90% as strong as on the ground! Astronauts float because both they AND their spacecraft are falling around Earth together.'
    },
    missionText: 'Tune Launch Speed and launch the satellite into a stable Circular Orbit (eccentricity < 0.12) without crashing or escaping!',
    formula: {
      eq: 'F = G·m₁·m₂ / r²   ·   v = √(GM / r)',
      plain: 'Every mass attracts every other mass with a pull that weakens by distance squared (1/r²). For a circular orbit at radius r, sideways speed must match √(GM/r) so falling matches the planet’s curve!',
      units: [
        { sym: 'G', name: 'Gravitational Constant', desc: 'Universal constant 6.67 × 10⁻¹¹ N·m²/kg²' },
        { sym: 'r', name: 'Center-to-Center Distance', desc: 'Distance from planet CENTER to satellite (meters)' },
        { sym: 'v_orbit', name: 'Circular Orbital Speed', desc: 'Exact sideways speed needed to stay in a circular orbit (m/s)' }
      ],
      whatIf: 'Move twice as far from a planet’s center (2r) → gravitational pull drops to ¼ (1/2²), AND your required circular orbital speed drops too!'
    },
    history: {
      era: '1687 CE & 1962 CE',
      who: 'Isaac Newton & Katherine Johnson',
      story: 'Isaac Newton first sketched his orbiting cannonball in the Principia (1687). Nearly three centuries later, NASA mathematician Katherine Johnson hand-verified the orbital equations that guided John Glenn safely around Earth and Apollo 11 to the Moon!'
    },
    quiz: [
      {
        id: 'l10q1',
        q: 'Why doesn’t the International Space Station crash straight down onto Earth?',
        opts: [
          'Its rocket engines fire continuously upward to hold it aloft',
          'It IS falling continuously while moving sideways so fast that Earth curves away underneath it',
          'Earth’s gravity stops completely above the clouds'
        ],
        ans: 1,
        hint: 'Picture Newton’s mountaintop cannonball curving right along Earth’s horizon!',
        exp: 'Mind-expanding truth! Orbiting is perpetual sideways free-fall — falling around the planet and endlessly missing it.',
        boss: false
      },
      {
        id: 'l10q2',
        q: 'If a satellite moves to TWICE its original distance (2r) from Earth’s center, Earth’s gravitational pull on it becomes:',
        opts: ['½ as strong', '2× as strong', '¼ as strong (inverse-square 1/r²)'],
        ans: 2,
        hint: 'Square the distance factor in the denominator of F = G·m₁·m₂ / r²!',
        exp: 'Nailed it! Doubling r multiplies r² by 4, cutting gravitational pull to one-fourth (25%).',
        boss: false
      },
      {
        id: 'l10q3',
        q: 'Astronauts float effortlessly inside the ISS (400 km up). Is Earth’s gravity zero there?',
        opts: [
          'No — gravity is still nearly 90% as strong; they float because they and the station fall together!',
          'Yes — once you leave the atmosphere, gravity drops to exactly 0 N',
          'Only on the nighttime side of Earth'
        ],
        ans: 0,
        hint: 'If gravity were zero at the ISS, what force would bend its path into a circle around Earth?',
        exp: 'A-plus physics insight! Gravity is the EXACT centripetal force holding the ISS in orbit — astronauts are weightless because they are in continuous free-fall.',
        boss: false
      },
      {
        id: 'l10q4',
        q: 'INTUITION BOSS: Compare a low satellite hugging close to Earth vs. a high satellite far away, both in circular orbits (v = √(GM/r)). Which one orbits FASTER?',
        opts: [
          'The closer (lower) satellite — stronger gravity demands higher sideways speed to avoid falling in',
          'The higher (farther) satellite — less gravity lets it zip faster',
          'Both orbit at the exact same speed regardless of radius'
        ],
        ans: 0,
        hint: 'Look where r sits inside v = √(GM / r) — dividing by a smaller r gives a bigger or smaller v?',
        exp: 'Cosmic mastery achieved! Closer satellites feel stronger gravity, so they must race faster sideways (the ISS circles Earth in 90 minutes, while the distant Moon takes 27 days!).',
        boss: true
      }
    ]
  }
];

export function getLevelById(id) {
  const num = Number(id);
  return LEVELS.find((lv) => lv.id === num);
}
