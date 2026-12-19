/**
 * FOUNDATION — Engineering & Architecture Deep Curriculum (4 Blueprints · 10 Builds · 40 Check-In Questions)
 * Grade-band adaptive (Explorer Gr 5–6 -> Scholar Gr 11–12) with first-principles physical intuition,
 * real-world structural/systems trade-offs, and historical Engineering Origin flashbacks.
 */
import { ENG_COMICS } from './comics.js';

export const ENG_WORLDS = [
  {
    id: 1,
    name: 'World 1 · Forces, Loads & Structures',
    sub: 'Tension, Compression, Trusses, Arches, Domes & Cantilevers',
    accent: '#38BDF8',
    badge: 'STRUCTURES'
  },
  {
    id: 2,
    name: 'World 2 · Machines, Gears & Motion',
    sub: 'Levers, Pulleys, Mechanical Advantage, Gear Ratios & Torque',
    accent: '#F59E0B',
    badge: 'MACHINES'
  },
  {
    id: 3,
    name: 'World 3 · Energy, Fluids & Smart Control',
    sub: 'Solar Microgrids, Hydraulics & Closed-Loop Feedback',
    accent: '#34D399',
    badge: 'SYSTEMS'
  },
  {
    id: 4,
    name: 'World 4 · Human-Centered Architecture',
    sub: 'Passive Solar, Seismic Resilience & Sustainable Cities',
    accent: '#FB7185',
    badge: 'HABITAT'
  }
];

export const ENG_LEVELS = [
  {
    id: 1,
    world: 1,
    worldName: 'World 1 · Forces, Loads & Structures',
    worldSub: 'Tension, Compression, Trusses, Arches, Domes & Cantilevers',
    accent: '#38BDF8',
    icon: 'drafting-compass',
    title: 'Tension, Compression & Trusses',
    subtitle: 'See how pulling tension, pushing compression, and locked triangular webs carry massive loads across wide spans.',
    unlockReward: {
      key: 'nova',
      icon: 'sparkles',
      title: 'Coach Nova Unlocked!',
      desc: 'Meet your first-principles Engineering & Architecture guide! Ask Coach Nova anytime for clear analogies, force breakdowns, or spoiler-free hints.'
    },
    comic: ENG_COMICS[1],
    gradeBriefs: {
      explorer: 'Discover why squares fold flat when pushed sideways while triangles stay rock-solid — and how bridges split weight into pull and push!',
      voyager: 'Distinguish tension from compression inside truss chords and diagonals, and trace how loads travel safely down into bridge piers.',
      navigator: 'Apply static equilibrium (ΣF = 0) and triangular triangulation to design efficient Warren and Pratt trusses with minimal wasted weight.',
      scholar: 'Analyze axial member forces using the Method of Joints, buckling risk in slender compression members, and material selection (steel vs. concrete).'
    },
    realWorld: 'Roller coasters, crane booms, radio towers, and railway bridges all use open triangular trusses to get maximum strength with far less steel and weight than solid beams!',
    commonTrap: {
      myth: 'A heavier, thicker solid square beam is always stronger than a hollow triangular truss.',
      truth: 'Smart geometry beats brute mass! Triangles turn bending loads into pure axial tension and compression along lightweight bars, saving huge material and dead weight.'
    },
    missionText: 'Adjust load weight and brace configuration in the 3D Truss Lab to turn a wobbly frame into a rigid span that holds steady under peak force!',
    formula: {
      eq: 'ΣF = 0    |    Stress σ = F / A',
      plain: 'When a structure stands still, all pushing and pulling forces cancel out to zero! Dividing force F by cross-sectional area A tells you how hard each beam is stressed.',
      units: [
        { sym: 'Tension (+)', name: 'Pulling Force', desc: 'Stretches cables and bottom truss chords apart — steel cables excel here' },
        { sym: 'Compression (−)', name: 'Pushing Force', desc: 'Squeezes columns and top truss chords together — stone and concrete excel here' },
        { sym: 'σ (Pa)', name: 'Stress', desc: 'Force packed into each square meter of material (N/m²)' }
      ],
      whatIf: 'What if you double the cross-sectional area A of a steel cable carrying the same weight? The internal stress σ drops cleanly in half — doubling your safety margin!'
    },
    history: {
      era: '1844 CE',
      who: 'Thomas & Caleb Pratt',
      story: 'As steam locomotives grew dramatically heavier in the 1800s, wooden trestles struggled to keep up. The Pratt brothers patented an iron-and-wood truss putting short members in compression and long diagonals in pure tension — transforming railway bridge design forever!'
    },
    quiz: [
      {
        id: 'e1q1',
        q: 'Which internal force stretches a steel suspension cable apart as it holds up a heavy bridge deck?',
        opts: [
          'Tension (pulling force)',
          'Compression (squeezing force)',
          'Torque (twisting force)'
        ],
        ans: 0,
        hint: 'Imagine playing tug-of-war with a rope — what force runs down the stretched rope between both teams?',
        exp: 'Clean force read! Tension pulls outward along the cable, where high-strength steel excels.',
        boss: false
      },
      {
        id: 'e1q2',
        q: 'Why do engineers add diagonal bars to turn rectangular frames into triangles inside bridges and cranes?',
        opts: [
          'Because triangles are the only polygon that locks rigid without changing side lengths',
          'Because diagonal bars make bridges heavier so wind cannot blow underneath',
          'Because bolts only fit at 45-degree angles'
        ],
        ans: 0,
        hint: 'Push sideways on a rectangle made of drinking straws versus a triangle made of straws — which one folds flat?',
        exp: 'Geometry superpower! A triangle cannot deform unless a member stretches, compresses, or snaps.',
        boss: false
      },
      {
        id: 'e1q3',
        q: 'When a simply supported truss bridge carries a heavy truck near the middle, how are its horizontal chords typically loaded?',
        opts: [
          'Top chord in compression, bottom chord in tension',
          'Top chord in tension, bottom chord in compression',
          'Both chords have zero force'
        ],
        ans: 0,
        hint: 'Picture bending a foam ruler downward in the middle: the top edge wrinkles together while the bottom edge stretches!',
        exp: 'Spot on! Downward sagging squeezes the top chord together (compression) and stretches the bottom chord apart (tension).',
        boss: false
      },
      {
        id: 'e1q4',
        q: 'STRUCTURES BOSS: A steel tie-rod has cross-sectional area A = 0.002 m² and carries a tension pull of F = 100,000 N. What is its internal stress σ = F / A?',
        opts: [
          '200 Pa',
          '50,000,000 Pa (50 MPa)',
          '100,002 Pa'
        ],
        ans: 1,
        hint: 'Divide 100,000 by 0.002 — remember dividing by 0.002 is the exact same as multiplying by 500!',
        exp: 'Master load path! σ = 100,000 ÷ 0.002 = 50,000,000 Pa (50 MPa), well inside typical structural steel capacity.',
        boss: true
      }
    ]
  },

  {
    id: 2,
    world: 1,
    worldName: 'World 1 · Forces, Loads & Structures',
    worldSub: 'Tension, Compression, Trusses, Arches, Domes & Cantilevers',
    accent: '#38BDF8',
    icon: 'landmark',
    title: 'Arches, Domes & Cantilevers',
    subtitle: 'Shape gravity itself using curved compression arches, column-free vaulted domes, and bold anchored cantilevers.',
    unlockReward: {
      key: 'vault',
      icon: 'book-open',
      title: 'Blueprint Codex Unlocked!',
      desc: 'Every core Design Law you master now lives in your Blueprint Codex — complete with key forces and "What If?" thought experiments.'
    },
    comic: ENG_COMICS[2],
    gradeBriefs: {
      explorer: 'See how a keystone locks a stone arch tight, how spinning an arch builds a giant dome, and how diving boards hang out over empty air!',
      voyager: 'Compare outward thrust in arches, tension rings at the base of domes, and root bending inside cantilevered balconies.',
      navigator: 'Calculate bending moment M = F · d at a cantilever anchor and evaluate why curved shells carry roof loads cleanly without center pillars.',
      scholar: 'Connect parabolic/catenary thrust lines to zero-bending arches, hoop stress in thin-shell domes, and tapered section modulus in long cantilevers.'
    },
    realWorld: 'The Roman Pantheon dome has stood unreinforced for nearly 1,900 years, while modern cantilevers let stadium roofs and scenic overlooks float dramatically over crowds and canyons!',
    commonTrap: {
      myth: 'An arch only pushes straight downward on its pillars like a flat lintel beam.',
      truth: 'An arch redirects vertical weight into diagonal outward thrust — without heavy side abutments or a tie-beam, its feet will slide apart and collapse!'
    },
    missionText: 'Tune arch rise, abutment support, and cantilever overhang in the 3D Shell & Span Lab to keep bending stress inside the safe green zone!',
    formula: {
      eq: 'Bending Moment M = F · d',
      plain: 'In a cantilever anchored at one end, twisting leverage (bending moment) grows linearly with the load F AND the overhang distance d from the wall!',
      units: [
        { sym: 'M (N·m)', name: 'Bending Moment', desc: 'Rotational twisting load that tries to bend or snap a beam at its root' },
        { sym: 'Thrust', name: 'Arch Outward Push', desc: 'Horizontal force pushing outward at the base of an arch or dome' },
        { sym: 'Keystone', name: 'Crown Wedge', desc: 'Top center stone that locks compression forces across both halves of an arch' }
      ],
      whatIf: 'What if you triple the length d of a diving board carrying the same swimmer at the tip? The bending moment M at the anchor triples (3×) — which is why long cantilevers are built thickest right at the root!'
    },
    history: {
      era: '1436 CE',
      who: 'Filippo Brunelleschi (Florence Cathedral Dome)',
      story: 'For over a century, Florence left a massive hole atop its cathedral because nobody knew how to build a dome that wide with wooden scaffolding. Brunelleschi solved it using a double-shell brick dome tied together with concealed stone-and-iron tension chains!'
    },
    quiz: [
      {
        id: 'e2q1',
        q: 'Why can stone — which cracks easily when stretched — span wide rivers when shaped into a curved arch?',
        opts: [
          'Because the arch redirects downward weight into pure compression squeezing every stone together',
          'Because curved stones weigh nothing',
          'Because mortar acts like rubber bands in tension'
        ],
        ans: 0,
        hint: 'Remember which force stone and concrete love best: pulling apart (tension) or squeezing tight (compression)?',
        exp: 'Ancient brilliance! By keeping the load path in compression, arches make stone vastly stronger than flat beams.',
        boss: false
      },
      {
        id: 'e2q2',
        q: 'What crucial job does the circular tension ring perform around the bottom rim of a large dome?',
        opts: [
          'It catches rainwater for drinking',
          'It prevents the dome’s outward thrust from pushing the supporting walls apart',
          'It lifts the dome upward into the sky'
        ],
        ans: 1,
        hint: 'Picture pressing down on the top of a cut-open orange peel — which way does the bottom edge try to spread?',
        exp: 'Exact shell physics! Just like an iron hoop around a wooden barrel, a tension ring locks the dome’s base tight.',
        boss: false
      },
      {
        id: 'e2q3',
        q: 'A diver stands on the far tip of a cantilevered diving board. Where is tension highest, and where is compression highest?',
        opts: [
          'Top edge in tension, bottom edge in compression',
          'Top edge in compression, bottom edge in tension',
          'Only the middle of the board feels any force'
        ],
        ans: 0,
        hint: 'Watch the tip bend downward — the top surface stretches longer while the bottom surface scrunches shorter!',
        exp: 'Nailed it! Cantilevers bend opposite to simply supported beams: top stretches in tension, bottom squeezes in compression.',
        boss: false
      },
      {
        id: 'e2q4',
        q: 'STRUCTURES BOSS: A balcony cantilever carries a 6,000 N planter right at its outer edge, 2.5 m from the wall. What is the bending moment M = F · d at the anchored wall?',
        opts: [
          '2,400 N·m',
          '15,000 N·m',
          '8,500 N·m'
        ],
        ans: 1,
        hint: 'Multiply force F (6,000 N) by perpendicular distance d (2.5 m)!',
        exp: 'Span Master! M = 6,000 × 2.5 = 15,000 N·m — right at the root, where engineers place the deepest reinforcement.',
        boss: true
      }
    ]
  },

  {
    id: 3,
    world: 2,
    worldName: 'World 2 · Machines, Gears & Motion',
    worldSub: 'Levers, Pulleys, Mechanical Advantage, Gear Ratios & Torque',
    accent: '#F59E0B',
    icon: 'scale',
    title: 'Levers, Pulleys & Advantage',
    subtitle: 'Multiply your lifting strength by trading pull distance for force — while honoring conservation of energy.',
    unlockReward: {
      key: 'profile',
      icon: 'trophy',
      title: 'Hero Profile & Engineering Origins Unlocked!',
      desc: 'Track your Star mastery across every Blueprint, earn secret builder badges, and unlock Engineering Origin Flashbacks inside every module!'
    },
    comic: ENG_COMICS[3],
    gradeBriefs: {
      explorer: 'Lift giant boulders using a long lever arm and split heavy crates across multiple pulley ropes!',
      voyager: 'Calculate Mechanical Advantage (MA) for levers and pulley blocks and compare Ideal MA against distance pulled.',
      navigator: 'Connect MA = Output Force / Input Force with Work = Force × Distance and real-world efficiency losses from friction.',
      scholar: 'Analyze static torque equilibrium around fulcrums, three classes of levers in biomechanics/tools, and compound block-and-tackle efficiency.'
    },
    realWorld: 'Construction cranes, elevators, bicycle brake levers, wheelbarrows, and even your own forearm bones and elbow joint all run on levers and pulleys!',
    commonTrap: {
      myth: 'A pulley system or long lever creates "free extra energy" out of thin air.',
      truth: 'Simple machines never multiply total work/energy — cutting effort force by 4× always means pulling 4× farther distance (plus a tiny extra bit for friction)!'
    },
    missionText: 'Shift the fulcrum and add movable pulleys in the 3D Machine Rig Lab to lift the target payload with the lowest safe effort force!',
    formula: {
      eq: 'MA = F_out / F_in = d_in / d_out    |    W = F · d',
      plain: 'Mechanical Advantage tells you how many times a machine multiplies your force — and by how many times farther your hand must move to pay for it!',
      units: [
        { sym: 'MA', name: 'Mechanical Advantage', desc: 'Unitless multiplier showing how much bigger output force is than input force' },
        { sym: 'W (J)', name: 'Work (Energy)', desc: 'Force × distance moved in the direction of force (measured in Joules)' },
        { sym: 'η (%)', name: 'Efficiency', desc: 'Useful work out ÷ total work in — always below 100% due to friction' }
      ],
      whatIf: 'What if you use a 4-strand pulley system (ideal MA = 4) to lift a 400 N crate straight up by 2 m? Your pull drops to just 100 N — but you must haul in 8 m of rope!'
    },
    history: {
      era: 'c. 250 BCE',
      who: 'Archimedes of Syracuse',
      story: 'Legend tells that Archimedes famously declared, "Give me a place to stand, and I shall move the Earth!" Using a compound pulley rig, he reportedly hauled a fully loaded warship smoothly across dry land to demonstrate mechanical advantage.'
    },
    quiz: [
      {
        id: 'e3q1',
        q: 'You push down 3 m away from a lever’s pivot to lift a boulder sitting 0.5 m from the pivot. What is the ideal Mechanical Advantage (MA)?',
        opts: [
          '1.5',
          '6, because 3 ÷ 0.5 = 6',
          '3.5'
        ],
        ans: 1,
        hint: 'Divide the effort arm length (3 m) by the load arm length (0.5 m)!',
        exp: 'Clean leverage! Your effort arm is 6× longer than the load arm, multiplying your lifting force by 6×.',
        boss: false
      },
      {
        id: 'e3q2',
        q: 'A single fixed pulley bolted to a ceiling supports a 200 N crate. Ignoring friction, how hard must you pull down?',
        opts: [
          '100 N',
          '200 N (it changes direction, giving MA = 1)',
          '400 N'
        ],
        ans: 1,
        hint: 'Count how many rope strands pull upward directly on the crate itself!',
        exp: 'Exactly right! One fixed pulley gives MA = 1 — it makes lifting easier by letting you pull DOWN with body weight, not by halving force.',
        boss: false
      },
      {
        id: 'e3q3',
        q: 'Using a frictionless 4-strand movable pulley block (MA = 4), you raise a crate 2 meters vertically. How much rope must you pull?',
        opts: [
          '0.5 meters',
          '2 meters',
          '8 meters'
        ],
        ans: 2,
        hint: 'Keep Work = Force × Distance equal: if force shrinks to 1/4, distance grows by 4×!',
        exp: 'Energy always balances! Pulling 1/4 the force requires hauling 4 × 2 m = 8 m of rope.',
        boss: false
      },
      {
        id: 'e3q4',
        q: 'MACHINES BOSS: A real pulley rig lifts a 600 N crate by 2 m (1,200 J useful work), but friction forces you to spend 1,500 J pulling the rope. What is the rig’s efficiency?',
        opts: [
          '80%, because 1,200 ÷ 1,500 = 0.80',
          '125%, because it multiplies force',
          '300%'
        ],
        ans: 0,
        hint: 'Divide Useful Work Out (1,200 J) by Total Work In (1,500 J) and express as a percentage!',
        exp: 'Efficiency Master! η = 1,200 / 1,500 = 80%; the remaining 20% turns into tiny heat and sound inside the pulley bearings.',
        boss: true
      }
    ]
  },

  {
    id: 4,
    world: 2,
    worldName: 'World 2 · Machines, Gears & Motion',
    worldSub: 'Levers, Pulleys, Mechanical Advantage, Gear Ratios & Torque',
    accent: '#F59E0B',
    icon: 'cog',
    title: 'Gear Ratios & Torque',
    subtitle: 'Tune meshed gear trains to trade blazing RPM speed for unstoppable hill-climbing torque across bikes, cars, and robots.',
    unlockReward: {
      key: 'store',
      icon: 'store',
      title: 'Blueprint Supply Store Unlocked!',
      desc: 'Spend the Starlight you earn from mastering Builds on cosmic themes, glowing force vectors, and lab upgrades!'
    },
    comic: ENG_COMICS[4],
    gradeBriefs: {
      explorer: 'Spin a tiny gear against a big gear to watch how speed drops while twisting strength (torque) shoots up!',
      voyager: 'Compute Gear Ratios from tooth counts (Driven ÷ Driver) and predict output RPM and rotation direction.',
      navigator: 'Balance Power = Torque × Angular Speed across single and compound two-stage gear trains for robots and EVs.',
      scholar: 'Analyze pitch-circle kinematics, idler gear effects, multi-stage reduction optimization, and drivetrain power efficiency.'
    },
    realWorld: 'Mountain bikes, wind turbines, electric cars, robot arms, and mechanical watches all rely on precisely tuned gear ratios to match motor speed to real-world jobs!',
    commonTrap: {
      myth: 'Adding a huge gear ratio makes a machine both faster AND stronger at the same time.',
      truth: 'For a fixed motor power, torque and speed always trade inversely: doubling torque cuts rotational speed (RPM) in half!'
    },
    missionText: 'Select driver and driven tooth counts in the 3D Gearbox Lab to hit the exact torque needed to climb the steep ramp without stalling!',
    formula: {
      eq: 'Gear Ratio R = T_driven / T_driver    |    Power P = τ · ω',
      plain: 'Divide the driven gear’s teeth by the driver gear’s teeth! A ratio above 1 multiplies twisting torque by R while dividing speed by R.',
      units: [
        { sym: 'R', name: 'Gear Ratio', desc: 'T_driven ÷ T_driver — above 1 boosts torque, below 1 boosts speed (overdrive)' },
        { sym: 'τ (N·m)', name: 'Torque', desc: 'Rotational twisting force applied around an axle or shaft' },
        { sym: 'ω (RPM)', name: 'Rotational Speed', desc: 'How fast a shaft spins (revolutions per minute or radians/sec)' }
      ],
      whatIf: 'What if you insert a medium "idler" gear directly between a 12-tooth driver and a 36-tooth driven gear? The overall ratio stays exactly 3:1 — the idler only flips the final spin direction!'
    },
    history: {
      era: 'c. 100 BCE',
      who: 'Ancient Greek Artisans (Antikythera Mechanism)',
      story: 'Divers discovered a corroded bronze box off a Greek island containing over 30 precision-cut interlocking gears! Built over 2,000 years ago, it used compound gear ratios to predict solar eclipses and planetary motions years in advance.'
    },
    quiz: [
      {
        id: 'e4q1',
        q: 'A 10-tooth motor gear drives a 40-tooth wheel gear. What is the gear ratio, and how does the output spin compare?',
        opts: [
          '4:1 — the output turns 1/4 as fast with 4× the torque',
          '1:4 — the output turns 4× faster with 4× the torque',
          '4:1 — both gears spin in the exact same direction'
        ],
        ans: 0,
        hint: 'Divide driven teeth (40) by driver teeth (10), then trade speed for twisting torque!',
        exp: 'Clean ratio! 40 ÷ 10 = 4:1 reduction gives 4× torque at 1/4 the RPM, rotating in the opposite direction.',
        boss: false
      },
      {
        id: 'e4q2',
        q: 'You shift your bicycle into a LOW gear (small front ring, large rear sprocket) to climb a steep hill. What changes?',
        opts: [
          'Pedaling requires less force (higher torque at the wheel), though your feet spin faster per meter',
          'Your top downhill speed doubles immediately',
          'Your chain carries zero tension'
        ],
        ans: 0,
        hint: 'Think of how easy it feels to spin fast in low gear when going straight uphill!',
        exp: 'Rider intuition confirmed! Low gear trades pedal turns for huge climbing torque at the rear tire.',
        boss: false
      },
      {
        id: 'e4q3',
        q: 'A compound gearbox links two reduction stages back to back: Stage 1 is 3:1 and Stage 2 is 5:1. What is the total gear ratio?',
        opts: [
          '8:1 (add the ratios)',
          '15:1 (multiply the ratios)',
          '2:1 (subtract the ratios)'
        ],
        ans: 1,
        hint: 'The first stage slows speed by 3×, and the second stage slows that result by ANOTHER 5×!',
        exp: 'Compound power! 3 × 5 = 15:1 total reduction inside a compact footprint.',
        boss: false
      },
      {
        id: 'e4q4',
        q: 'MACHINES BOSS: A motor delivers 600 RPM and 4 N·m of torque into a 5:1 reduction gearbox (ideal, no friction). What are the output speed and torque?',
        opts: [
          '120 RPM and 20 N·m',
          '3,000 RPM and 0.8 N·m',
          '120 RPM and 4 N·m'
        ],
        ans: 0,
        hint: 'Divide input RPM by 5, and multiply input torque by 5 — check that speed × torque stays identical!',
        exp: 'Gearbox Master! 600 ÷ 5 = 120 RPM and 4 × 5 = 20 N·m (keeping power 120 × 20 = 600 × 4)!',
        boss: true
      }
    ]
  },

  {
    id: 5,
    world: 3,
    worldName: 'World 3 · Energy, Fluids & Smart Control',
    worldSub: 'Solar Microgrids, Hydraulics & Closed-Loop Feedback',
    accent: '#34D399',
    icon: 'battery-charging',
    title: 'Solar Microgrids & Storage',
    subtitle: 'Balance sunny generation, home electricity demand, and battery storage so neighborhoods stay cleanly powered 24/7.',
    comic: ENG_COMICS[5],
    gradeBriefs: {
      explorer: 'Watch sunlight charge up glowing battery packs during the day so houses keep running smoothly all night!',
      voyager: 'Separate Power (kW flow rate) from Energy (kWh stored) and keep Supply + Battery = Demand across a 24-hour cycle.',
      navigator: 'Size solar arrays and lithium battery banks for peak cloud drops, round-trip efficiency losses, and islanded storm resilience.',
      scholar: 'Analyze daily load profiles (duck curve ramping), inverter DC-to-AC conversion losses, and optimal storage dispatch trade-offs.'
    },
    realWorld: 'Islands, hospitals, university campuses, and remote towns use solar + battery microgrids to cut energy bills and stay online even when storm-damaged main grids go dark!',
    commonTrap: {
      myth: 'If your solar panels make enough total kWh during sunny afternoons, you do not need batteries or grid backup.',
      truth: 'Electricity must balance SECOND BY SECOND — without storage or flexible backup, clouds and nighttime leave demand instantly unmet!'
    },
    missionText: 'Adjust solar panel count and battery capacity in the 3D Microgrid Lab to keep lights at 100% through both noon surges and midnight clouds!',
    formula: {
      eq: 'E (kWh) = P (kW) × t (hours)    |    Supply + Discharge = Load',
      plain: 'Power (kW) measures how fast electricity flows right now; Energy (kWh) is power multiplied by time — how much total work gets stored or used!',
      units: [
        { sym: 'kW', name: 'Power (Rate)', desc: 'Instantaneous flow of electrical energy (1,000 Joules per second)' },
        { sym: 'kWh', name: 'Energy (Total)', desc: '1 kW running steadily for 1 full hour — how batteries and bills are sized' },
        { sym: 'Island Mode', name: 'Autonomous Grid', desc: 'Safe disconnection allowing a microgrid to power itself during blackouts' }
      ],
      whatIf: 'What if a 20 kWh battery discharges steadily to power a 4 kW house overnight? Ignoring tiny conversion losses, it keeps the entire home running for 5 straight hours (20 ÷ 4 = 5 h)!'
    },
    history: {
      era: '1954 CE',
      who: 'Daryl Chapin, Calvin Fuller & Gerald Pearson (Bell Labs)',
      story: 'The first practical silicon solar cell converted about 6% of sunlight into electricity — tiny by today’s ~22%+ panels, yet strong enough to power a miniature Ferris wheel and launch both spacecraft power and modern clean microgrids!'
    },
    quiz: [
      {
        id: 'e5q1',
        q: 'Which statement cleanly separates Power (kW) from Energy (kWh)?',
        opts: [
          'Power (kW) is how fast energy flows right now; Energy (kWh) is the total amount used or stored over time',
          'Power and Energy are identical names for voltage',
          'Batteries measure only kW and never kWh'
        ],
        ans: 0,
        hint: 'Compare car speed (km/h) with total distance traveled (km)!',
        exp: 'Crisp physics distinction! kW is speed of flow; kWh is total quantity accumulated over hours.',
        boss: false
      },
      {
        id: 'e5q2',
        q: 'A rooftop solar array outputs an average of 6 kW for 5 sunny hours. How much total energy (kWh) does it generate?',
        opts: [
          '1.2 kWh',
          '11 kWh',
          '30 kWh'
        ],
        ans: 2,
        hint: 'Multiply Power (6 kW) × Time (5 hours)!',
        exp: 'Clean math! 6 kW × 5 h = 30 kWh — enough to power a typical efficient home for a whole day.',
        boss: false
      },
      {
        id: 'e5q3',
        q: 'What does it mean when a hospital microgrid enters "Island Mode" during a severe storm?',
        opts: [
          'It shuts down every room until tomorrow',
          'It safely disconnects from the failed main utility grid and runs independently on local solar + batteries',
          'It floats on water like a raft'
        ],
        ans: 1,
        hint: 'Picture a self-sufficient neighborhood island keeping its own lights burning when mainland wires snap!',
        exp: 'Resilience superpower! Islanding keeps critical medical equipment and water pumps alive seamlessly.',
        boss: false
      },
      {
        id: 'e5q4',
        q: 'SYSTEMS BOSS: A microgrid battery stores 40 kWh. If a neighborhood draws 5 kW during evening hours and the inverter is 90% efficient, roughly how many hours can it sustain the load?',
        opts: [
          '7.2 hours (40 × 0.90 ÷ 5)',
          '8.9 hours (40 ÷ 0.90 ÷ 5)',
          '20 hours'
        ],
        ans: 0,
        hint: 'First multiply stored energy (40 kWh) by 0.90 efficiency to get usable AC energy, then divide by the 5 kW load!',
        exp: 'Microgrid Architect! 40 × 0.90 = 36 kWh usable ÷ 5 kW = 7.2 hours of rock-steady evening power.',
        boss: true
      }
    ]
  },

  {
    id: 6,
    world: 3,
    worldName: 'World 3 · Energy, Fluids & Smart Control',
    worldSub: 'Solar Microgrids, Hydraulics & Closed-Loop Feedback',
    accent: '#34D399',
    icon: 'droplets',
    title: 'Fluid Flow & Hydraulics',
    subtitle: 'Harness incompressible liquids to speed pipe jets, build gravity water towers, and multiply excavator lifting force.',
    comic: ENG_COMICS[6],
    gradeBriefs: {
      explorer: 'Discover why squeezing a hose shoots water faster and how tiny oil pistons lift giant construction shovels!',
      voyager: 'Apply Continuity (A₁v₁ = A₂v₂) to pipe flow and Pascal’s Law (F₁/A₁ = F₂/A₂) to hydraulic lifts.',
      navigator: 'Connect hydrostatic pressure P = ρgh to water towers and explain why hydraulic systems require sealed, bubble-free fluid.',
      scholar: 'Synthesize continuity, Pascal force multiplication, static head pressure, and why entrapped air bubbles degrade hydraulic stiffness.'
    },
    realWorld: 'Car disc brakes, airplane control flaps, rescue jaws-of-life, city water towers, and giant excavators all rely on pressurized fluids moving quietly through steel lines!',
    commonTrap: {
      myth: 'Hydraulics work by compressing oil tightly like a coiled spring.',
      truth: 'Hydraulic oil is nearly incompressible — that rigidity lets pressure travel instantaneously everywhere in the sealed cylinder to move heavy loads smoothly!'
    },
    missionText: 'Adjust pipe diameter and hydraulic piston areas in the 3D Fluid Lab to hit target flow velocity and lift the heavy steel block!',
    formula: {
      eq: 'A₁ · v₁ = A₂ · v₂    |    P = F₁ / A₁ = F₂ / A₂    |    P = ρ · g · h',
      plain: 'Narrowing a pipe speeds up flow to keep volume rate constant; pushing on a sealed fluid spreads pressure P equally so a wider piston generates proportionally larger force!',
      units: [
        { sym: 'Q (m³/s)', name: 'Volume Flow Rate', desc: 'Area × speed — stays equal everywhere along a sealed pipe' },
        { sym: 'P (Pa)', name: 'Pressure', desc: 'Force per unit area (N/m²), uniform inside a closed hydraulic chamber' },
        { sym: 'ρ · g · h', name: 'Static Head', desc: 'Pressure created by a column of fluid of density ρ and height h' }
      ],
      whatIf: 'What if tiny air bubbles sneak inside a car’s hydraulic brake line? Unlike oil, air compresses easily — making the brake pedal feel spongy and dangerously weak until bled!'
    },
    history: {
      era: '1653 CE',
      who: 'Blaise Pascal & Joseph Bramah',
      story: 'Blaise Pascal discovered that pressure applied to a confined liquid spreads equally in all directions. Over a century later, Joseph Bramah turned that law into the first practical hydraulic press — powering the Industrial Revolution!'
    },
    quiz: [
      {
        id: 'e6q1',
        q: 'Water flows steadily through a pipe that narrows to HALF its original cross-sectional area (A₂ = A₁ / 2). What happens to the water speed v₂?',
        opts: [
          'It cuts in half',
          'It doubles (2× faster) so the same flow fits through',
          'It stays identical'
        ],
        ans: 1,
        hint: 'Use Continuity A₁ · v₁ = A₂ · v₂ — if A drops by half, what must v do to keep the product equal?',
        exp: 'Exact hose physics! Half the cross-section forces the fluid to move twice as fast.',
        boss: false
      },
      {
        id: 'e6q2',
        q: 'In a hydraulic lift, a small piston (area 2 cm²) is pushed down with 80 N of force. If the large output piston has area 20 cm², how much force can it lift?',
        opts: [
          '800 N (10× area gives 10× force)',
          '80 N',
          '1,600 N'
        ],
        ans: 0,
        hint: 'Compare the piston areas: 20 cm² is how many times larger than 2 cm²?',
        exp: 'Pascal’s Law magic! 10× wider piston receives the exact same pressure P and lifts 10 × 80 N = 800 N.',
        boss: false
      },
      {
        id: 'e6q3',
        q: 'Why do towns mount massive water storage tanks high atop tall steel towers instead of keeping them flat on the ground?',
        opts: [
          'Elevation builds natural gravity pressure (P = ρgh) so water flows reliably to faucets even during short power dips',
          'To keep birds cool',
          'Because water evaporates faster up high'
        ],
        ans: 0,
        hint: 'Look at the height variable h in P = ρ · g · h!',
        exp: 'Gravity engineering! Elevated tanks store energy mechanically as steady, dependable pipe pressure.',
        boss: false
      },
      {
        id: 'e6q4',
        q: 'SYSTEMS BOSS: What happens if significant air gets trapped inside a sealed hydraulic brake line?',
        opts: [
          'The brakes become 5× stronger',
          'Because air is compressible, pressing the pedal squishes the air bubble instead of delivering rigid force to the brake pads',
          'The oil turns into solid metal'
        ],
        ans: 1,
        hint: 'Compare squeezing a sealed syringe filled with water versus one filled with air!',
        exp: 'Fluid Systems Master! Hydraulics depend on nearly incompressible fluid; trapped air absorbs stroke and weakens braking dangerously.',
        boss: true
      }
    ]
  },

  {
    id: 7,
    world: 3,
    worldName: 'World 3 · Energy, Fluids & Smart Control',
    worldSub: 'Solar Microgrids, Hydraulics & Closed-Loop Feedback',
    accent: '#34D399',
    icon: 'sliders-horizontal',
    title: 'Feedback Loops & Control',
    subtitle: 'Teach machines to self-correct calmly using sensors, error signals, and tuned PID control loops.',
    comic: ENG_COMICS[7],
    gradeBriefs: {
      explorer: 'Play with how thermostats, drones, and cruise control notice mistakes and steer smoothly back to the target!',
      voyager: 'Trace closed-loop feedback (Target → Error → Controller → System → Sensor) and spot why high gain can wobble.',
      navigator: 'Understand how Proportional (P), Integral (I), and Derivative (D) terms eliminate overshoot and steady-state drift.',
      scholar: 'Connect damping ratio, overshoot, settling time, and negative vs. positive feedback stability across robotics and aerospace.'
    },
    realWorld: 'Self-landing rockets, insulin pumps, home thermostats, camera gimbals, and quadcopter flight controllers all stay stable thanks to fast closed-loop PID feedback!',
    commonTrap: {
      myth: 'Cranking Proportional gain (P) higher always makes a controller better and more accurate.',
      truth: 'Excessive gain makes the system slam past the target and oscillate wildly — smart damping (D) stops overshoots smoothly!'
    },
    missionText: 'Tune the P, I, and D sliders in the 3D Control Lab to snap the output needle onto the setpoint fast with minimal overshoot!',
    formula: {
      eq: 'u(t) = K_p · e(t)  +  K_i · ∫e(t)dt  +  K_d · (de/dt)',
      plain: 'Compute Error e = Target − Measured! P reacts to the current error, I sums stubborn past error to clear drift, and D predicts future trend to brake before overshooting.',
      units: [
        { sym: 'e(t)', name: 'Error Signal', desc: 'Gap between desired Target Setpoint and actual Sensor reading' },
        { sym: 'P / I / D', name: 'Three Gains', desc: 'Present reaction (P), Past drift cleanup (I), Future damping brake (D)' },
        { sym: 'Overshoot', name: 'Peak Past Target', desc: 'How far the system swings past its goal before settling calmly' }
      ],
      whatIf: 'What if your car’s cruise control runs uphill with ONLY a Proportional (P) term? It settles slightly below the target speed because a small error is needed to hold the throttle open — adding Integral (I) closes that gap to zero!'
    },
    history: {
      era: '1922 CE',
      who: 'Nicolas Minorsky (Ship Autopilot)',
      story: 'Watching helmsmen steer a massive battleship straight through ocean waves, engineer Nicolas Minorsky noticed they tracked three things: current heading error, lingering drift, and how fast the bow was turning — writing down the first modern PID control equation!'
    },
    quiz: [
      {
        id: 'e7q1',
        q: 'In a closed-loop feedback controller, what is the Error signal e?',
        opts: [
          'A computer crash requiring a reboot',
          'Target Setpoint minus the actual Sensor measurement (e = Target − Measured)',
          'The battery voltage multiplied by two'
        ],
        ans: 1,
        hint: 'When a room is 18°C and your thermostat target is 22°C, what gap tells the heater to turn on?',
        exp: 'Control foundation! Error drives every correction — when error reaches 0, the system is right on target.',
        boss: false
      },
      {
        id: 'e7q2',
        q: 'Which PID term acts like smart brakes — reducing control push when the output is rushing rapidly toward the target so it does not overshoot?',
        opts: [
          'Proportional (P)',
          'Integral (I)',
          'Derivative (D)'
        ],
        ans: 2,
        hint: 'Think which term measures the RATE OF CHANGE (slope) of the error right now!',
        exp: 'Smooth damping! Derivative (D) anticipates where error is heading and taps the brakes just in time.',
        boss: false
      },
      {
        id: 'e7q3',
        q: 'A drone’s altitude controller oscillates up and down violently around its target height. What is the most likely tuning problem?',
        opts: [
          'Proportional gain (K_p) is too high and/or Derivative damping (K_d) is too low',
          'The sensor is perfectly aligned',
          'The target height is a whole number'
        ],
        ans: 0,
        hint: 'Picture pushing way too hard every time you miss center without adding any damping brakes!',
        exp: 'Spot-on troubleshooting! Dialing back K_p or adding damping K_d calms the wild bouncing fast.',
        boss: false
      },
      {
        id: 'e7q4',
        q: 'SYSTEMS BOSS: Why does an airplane autopilot use NEGATIVE feedback instead of positive feedback to hold level flight?',
        opts: [
          'Negative feedback opposes disturbances to shrink error back toward zero, whereas positive feedback amplifies small bumps into runaway flips',
          'Positive feedback turns off the wings',
          'Negative feedback uses no sensors'
        ],
        ans: 0,
        hint: 'If a gust tips the right wing down, should the control loop push it further down or push it back up toward level?',
        exp: 'Control Systems Master! Negative feedback stabilizes systems; runaway positive feedback creates instability.',
        boss: true
      }
    ]
  },

  {
    id: 8,
    world: 4,
    worldName: 'World 4 · Human-Centered Architecture',
    worldSub: 'Passive Solar, Seismic Resilience & Sustainable Cities',
    accent: '#FB7185',
    icon: 'sun',
    title: 'Passive Solar & Thermal Design',
    subtitle: 'Design smart roofs, thermal mass floors, and natural airflow so buildings stay comfortable using pure sun and geometry.',
    comic: ENG_COMICS[8],
    gradeBriefs: {
      explorer: 'Use one clever roof overhang to block scorching summer sun while letting cozy winter light warm the living room floor!',
      voyager: 'Balance seasonal sun angles, window orientation, insulation, and thermal mass to smooth indoor temperatures.',
      navigator: 'Combine passive solar gain, stack ventilation buoyancy, and R-value envelope tightness to slash HVAC energy demand.',
      scholar: 'Analyze conductive heat flux (Q = U·A·ΔT), thermal lag of high-mass envelopes, and climate-adapted shading geometry.'
    },
    realWorld: 'Desert adobe homes, modern Passive House schools, and sunlit civic libraries cut heating and cooling bills by 60–90% simply by working with local sun and wind!',
    commonTrap: {
      myth: 'Big glass windows pointing straight west always make a house bright and energy-efficient.',
      truth: 'Unshaded low afternoon west sun overheats rooms brutally in summer — orienting primary glazing toward the equator with calculated overhangs stays bright AND cool!'
    },
    missionText: 'Set overhang depth, insulation R-value, and thermal mass in the 3D Solar Habitat Lab to hold cozy indoor comfort across both summer and winter!',
    formula: {
      eq: 'Q_loss = (A · ΔT) / R-value',
      plain: 'Heat leaks outward through walls proportional to surface area A and temperature gap ΔT — raising insulation R-value slashes wasted heating and cooling!',
      units: [
        { sym: 'R-value', name: 'Thermal Resistance', desc: 'Higher R means stronger insulation slowing heat conduction' },
        { sym: 'Thermal Mass', name: 'Heat Sponge', desc: 'Dense stone/concrete/brick that absorbs daytime sun and releases it at night' },
        { sym: 'Stack Effect', name: 'Buoyant Airflow', desc: 'Warm air rises out high vents, pulling cool fresh air in low windows' }
      ],
      whatIf: 'What if you double the insulation R-value of a cabin roof? Heat leaking through that roof drops cleanly in half — shrinking the furnace or AC size needed!'
    },
    history: {
      era: 'c. 1100 CE',
      who: 'Ancestral Puebloans (Mesa Verde Cliff Dwellings)',
      story: 'Built directly beneath towering south-facing canyon overhangs in Colorado, stone dwellings stayed shaded during blazing summer noons yet soaked up low winter sunlight all day — releasing warmth overnight through thick masonry walls!'
    },
    quiz: [
      {
        id: 'e8q1',
        q: 'In the Northern Hemisphere, why does a calculated south-facing roof overhang cut both summer cooling AND winter heating bills?',
        opts: [
          'It blocks the high summer sun while letting the low winter sun shine straight onto interior floors',
          'It spins around to follow the moon',
          'It traps summer heat inside the attic'
        ],
        ans: 0,
        hint: 'Compare the angle of the midday sun in July (high overhead) versus January (low on the horizon)!',
        exp: 'Timeless geometry! One fixed overhang automatically adapts to the changing seasons.',
        boss: false
      },
      {
        id: 'e8q2',
        q: 'What is the role of "thermal mass" (like a dense sunlit concrete or stone floor) inside a passive solar home?',
        opts: [
          'To absorb excess daytime solar warmth and release it slowly at night, smoothing indoor temperature swings',
          'To make the roof lighter during storms',
          'To reflect all winter sunlight straight back outside'
        ],
        ans: 0,
        hint: 'Picture a heavy rock sitting in afternoon sun — is it still warm long after sunset?',
        exp: 'Thermal battery power! High mass flattens hot midday spikes and keeps nights cozy.',
        boss: false
      },
      {
        id: 'e8q3',
        q: 'How does natural "stack ventilation" cool a warm building without running electric fans?',
        opts: [
          'Warm, less-dense air rises out high vents, creating gentle suction that pulls cooler air in through low windows',
          'Cold air floats up to the ceiling and pushes warm air down',
          'Closing every window tightly eliminates heat buildup'
        ],
        ans: 0,
        hint: 'Think of how a hot-air balloon lifts off because warm air is buoyant!',
        exp: 'Clean passive cooling! Low intakes paired with high outlets turn physics into free fresh airflow.',
        boss: false
      },
      {
        id: 'e8q4',
        q: 'HABITAT BOSS: A wall loses 1,200 W of heat when ΔT = 20°C across it. If you upgrade insulation to double the wall’s R-value (same area and ΔT), what is the new heat loss?',
        opts: [
          '2,400 W',
          '600 W',
          '1,180 W'
        ],
        ans: 1,
        hint: 'In Q = (A · ΔT) / R, R sits in the denominator — doubling R cuts Q in half!',
        exp: 'Thermal Envelope Master! 1,200 W ÷ 2 = 600 W — cutting energy waste directly in half.',
        boss: true
      }
    ]
  },

  {
    id: 9,
    world: 4,
    worldName: 'World 4 · Human-Centered Architecture',
    worldSub: 'Passive Solar, Seismic Resilience & Sustainable Cities',
    accent: '#FB7185',
    icon: 'waves',
    title: 'Earthquake-Resilient Towers',
    subtitle: 'Protect skyscrapers against lateral shaking using base isolation pads, steel bracing, and giant tuned mass dampers.',
    comic: ENG_COMICS[9],
    gradeBriefs: {
      explorer: 'Watch why rigid stiff towers snap under side-to-side shaking while flexible rubber-base towers and hanging dampers glide safely!',
      voyager: 'Compare cross-bracing, base isolation bearings, and Tuned Mass Dampers during lateral seismic waves.',
      navigator: 'Connect natural frequency f₀ and resonance amplification to why engineers detune building periods from dominant quake waves.',
      scholar: 'Analyze structural ductility (controlled yielding vs. brittle collapse), seismic energy dissipation, and mass-stiffness period tuning T = 2π√(m/k).'
    },
    realWorld: 'Taipei 101’s 660-metric-ton gold pendulum damper, Tokyo’s base-isolated towers, and San Francisco’s ductile steel frames protect millions of lives during major quakes!',
    commonTrap: {
      myth: 'The safest earthquake building is one made completely rigid like a solid stone block.',
      truth: 'Pure rigidity invites catastrophic cracking under lateral inertia — smart resilience combines controlled flexibility, base isolation, and energy-absorbing dampers!'
    },
    missionText: 'Equip the 3D Tower with base isolators and tune the mass damper against shaking quake waves to keep peak floor drift in the safe zone!',
    formula: {
      eq: 'T = 2π · √(m / k)    |    Resonance when f_quake ≈ f_building',
      plain: 'Every building has a natural sway period T set by its mass m and stiffness k. When ground waves match that rhythm, sway multiplies dangerously — dampers and isolators break that spell!',
      units: [
        { sym: 'T (s)', name: 'Natural Period', desc: 'Seconds it takes a tower to sway back and forth once on its own' },
        { sym: 'Base Isolator', name: 'Flexible Bearings', desc: 'Laminated rubber-steel pads letting ground shake while the tower glides gently' },
        { sym: 'TMD', name: 'Tuned Mass Damper', desc: 'Giant upper counterweight swinging opposite to cancel wind and quake sway' }
      ],
      whatIf: 'What if an engineer increases a tower’s base isolation flexibility (lowering stiffness k)? Its natural period T grows longer — dodging fast, violent high-frequency quake waves!'
    },
    history: {
      era: '1974 CE',
      who: 'William Robinson (Lead-Rubber Seismic Isolator)',
      story: 'In New Zealand, engineer William Robinson invented laminated lead-rubber bearings combining flexible rubber layers with an energy-absorbing lead core — giving buildings worldwide an affordable shock absorber right under their foundations!'
    },
    quiz: [
      {
        id: 'e9q1',
        q: 'How do base isolation bearings protect a building during a major earthquake?',
        opts: [
          'They glue the tower tightly to bedrock so zero movement happens',
          'Flexible rubber-steel pads absorb sideways motion so the ground shakes beneath while the building glides gently',
          'They lift the building into space'
        ],
        ans: 1,
        hint: 'Picture standing on a skateboard when someone suddenly jerks the board sideways!',
        exp: 'Seismic decoupling! Uncoupling foundation motion slashes lateral forces entering the building.',
        boss: false
      },
      {
        id: 'e9q2',
        q: 'When strong wind or a quake pushes the top of Taipei 101 to the right, which way does its giant Tuned Mass Damper swing to fight the sway?',
        opts: [
          'Opposite (to the left) relative to the tower, absorbing kinetic energy',
          'Straight upward into the roof',
          'It locks completely solid so it never moves'
        ],
        ans: 0,
        hint: 'Think of pushing against a swaying friend to calm them down — do you push the same way or opposite?',
        exp: 'Counter-phase genius! Out-of-phase swing cancels dangerous sway energy and slashes peak drift.',
        boss: false
      },
      {
        id: 'e9q3',
        q: 'Why do engineers carefully avoid "resonance" between earthquake wave frequency and a tower’s natural sway frequency?',
        opts: [
          'Because matching frequencies multiply sway amplitude dramatically with every wave cycle',
          'Because resonance freezes all elevators permanently',
          'Because resonance makes buildings shrink'
        ],
        ans: 0,
        hint: 'Remember pushing someone on a playground swing at the exact right moment every cycle — what happens to height?',
        exp: 'Dynamic mastery! Dodging resonance prevents small repeated tremors from snowballing into huge destructive sways.',
        boss: false
      },
      {
        id: 'e9q4',
        q: 'HABITAT BOSS: Looking at T = 2π√(m / k), if engineers make a tower’s base 4× more flexible (reducing stiffness k to k/4), what happens to its natural sway period T?',
        opts: [
          'T doubles (2× longer period)',
          'T cuts in half',
          'T stays identical'
        ],
        ans: 0,
        hint: 'Replacing k with k/4 puts a 4 inside the square root — what is √4?',
        exp: 'Seismic Structural Boss! √4 = 2, so the natural period doubles — shifting the tower safely away from sharp quake spikes.',
        boss: true
      }
    ]
  },

  {
    id: 10,
    world: 4,
    worldName: 'World 4 · Human-Centered Architecture',
    worldSub: 'Passive Solar, Seismic Resilience & Sustainable Cities',
    accent: '#FB7185',
    icon: 'leaf',
    title: 'Sustainable City Masterplan',
    subtitle: 'Integrate structures, clean energy, water, transit, and shade into a resilient, human-centered city masterplan.',
    comic: ENG_COMICS[10],
    gradeBriefs: {
      explorer: 'Balance solar roofs, tree-lined parks, and clean transit so every citizen stays safe, cool, and connected!',
      voyager: 'Connect how dense walkable transit, green roofs, and microgrids reduce energy demand and urban heat islands.',
      navigator: 'Optimize multi-objective city budgets across Clean Energy, Transit Access, Stormwater/Shade, and Seismic Resilience.',
      scholar: 'Synthesize systems-level co-benefits, urban heat-island mitigation, distributed resilience, and lifecycle trade-offs inside constrained budgets.'
    },
    realWorld: 'Cities like Copenhagen, Singapore, and Medellín weave transit corridors, shaded green canopies, sponge-city stormwater parks, and solar microgrids together to lift quality of life while shrinking carbon footprints!',
    commonTrap: {
      myth: 'The best city design puts 100% of its budget into one flashy technology (like only solar panels or only skyscrapers).',
      truth: 'Cities are coupled systems — balanced investments across transit, shade, clean energy, water capture, and resilient housing unlock compounding co-benefits!'
    },
    missionText: 'Allocate your city budget across Energy, Transit, Parks/Water, and Resilience in the 3D Masterplan Lab to pass every livability threshold together!',
    formula: {
      eq: 'City Score = f(Energy, Transit, Water/Shade, Resilience)  ≤ Budget',
      plain: 'Great masterplans balance interdependent systems under real budget limits — green roofs cool air AND soak stormwater, while walkable transit slashes energy AND boosts community!',
      units: [
        { sym: 'Heat Island', name: 'Urban Heat Effect', desc: 'Extra heat trapped by dark asphalt/concrete, cooled by trees and green roofs' },
        { sym: 'Co-Benefit', name: 'Multi-Win Design', desc: 'One smart choice (like shaded bikeways) solving 2–3 city goals simultaneously' },
        { sym: 'Lifecycle', name: 'Full-Span Impact', desc: 'Total carbon & cost from building materials through decades of daily use' }
      ],
      whatIf: 'What if a city replaces dark asphalt parking lots with tree-lined plazas and light-colored roofs? Summer street temperatures drop several degrees — cutting air-conditioning surges across the entire neighborhood!'
    },
    history: {
      era: '1970s–Present',
      who: 'Jaime Lerner (Curitiba) & Modern Urban Systems Engineers',
      story: 'Faced with rapid growth and a tight budget, architect-mayor Jaime Lerner skipped expensive subways and invented Bus Rapid Transit (BRT) paired with flood-absorbing park corridors — proving clever human-centered planning transforms cities fast!'
    },
    quiz: [
      {
        id: 'e10q1',
        q: 'Why do dark asphalt roads and unshaded concrete plazas create an "Urban Heat Island" inside cities?',
        opts: [
          'They absorb intense solar radiation during the day and re-radiate it as trapped heat, warming streets well into the night',
          'They generate electricity automatically',
          'They bounce all sunlight straight back into space'
        ],
        ans: 0,
        hint: 'Compare walking barefoot across a black parking lot versus shaded green grass on a sunny afternoon!',
        exp: 'Urban climate clarity! Shade canopies, green roofs, and reflective surfaces cool neighborhoods dramatically.',
        boss: false
      },
      {
        id: 'e10q2',
        q: 'Which investment offers the strongest "co-benefit" (solving multiple city challenges at once)?',
        opts: [
          'Planting tree-lined stormwater parks and green roofs that cool streets, filter rain, prevent flooding, AND boost mental well-being',
          'Widening empty highway lanes with dark asphalt',
          'Removing all sidewalks to fit extra streetlights'
        ],
        ans: 0,
        hint: 'Look for the design choice that helps climate, water, health, AND energy all at the same time!',
        exp: 'Systems thinking win! Multi-win green infrastructure beats single-purpose fixes every time.',
        boss: false
      },
      {
        id: 'e10q3',
        q: 'How does compact, walkable mixed-use design near clean transit shrink a city’s energy footprint?',
        opts: [
          'Short trips replace long car commutes, shared building walls reduce heat loss, and fewer miles of pipes/wires need maintenance',
          'It forces people to run everywhere in winter',
          'It increases traffic jams automatically'
        ],
        ans: 0,
        hint: 'Think of the energy cost of spreading 10,000 people across 100 km² versus a cozy walkable neighborhood!',
        exp: 'Smart urban geometry! Density paired with parks and transit multiplies both sustainability and livability.',
        boss: false
      },
      {
        id: 'e10q4',
        q: 'FOUNDATION GRAND BOSS: You have a fixed city budget. Which strategy scores highest on long-term human-centered resilience?',
        opts: [
          'Spending 100% of the budget on one giant stadium and skipping power backup',
          'Balancing passive efficient housing, clean solar microgrids with batteries, shaded transit corridors, and seismic/flood resilience together',
          'Choosing the cheapest brittle materials everywhere with zero maintenance plan'
        ],
        ans: 1,
        hint: 'Ask which plan stays safe, cool, powered, and joyful during BOTH sunny Tuesdays and extreme storms!',
        exp: 'FOUNDATION Luminary! Real-world engineering unites structural strength, energy intelligence, climate harmony, and human joy.',
        boss: true
      }
    ]
  }
];

export function getEngLevelById(id) {
  return ENG_LEVELS.find((lvl) => lvl.id === Number(id)) || null;
}
