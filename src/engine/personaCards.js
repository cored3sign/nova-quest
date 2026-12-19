/**
 * Nova Quest — Collectible Persona Cards & Game-Style World Intro Dialogues (v4.3.0)
 *
 * 20 collectible character cards (4 per playable Star System — 1 per World/Era/Realm/Domain/Studio).
 * Characters introduce each World via punchy tap-to-continue speech bubbles, pop back in with
 * collectible card rewards on Victory, and scale gracefully by Grade-Level Maturity Band:
 *  - explorer  (Grades 5–6):  3 snappy speech-bubble beats + full Victory card celebrations
 *  - voyager   (Grades 7–8):  2 crisp speech-bubble beats + compact Victory card drop
 *  - navigator (Grades 9–10): 1 quick mission beat (cards still collect quietly)
 *  - scholar   (Grades 11–12): ZERO characters / ZERO speech bubbles (pure planetary theme)
 */

import { burstAt } from './gameFeel.js';
import { SFX } from './sfx.js';

export const RARITY_STYLES = {
  Common: { bg: 'rgba(56, 189, 248, 0.16)', border: 'rgba(56, 189, 248, 0.4)', text: '#7DD3FC' },
  Rare: { bg: 'rgba(52, 211, 153, 0.16)', border: 'rgba(52, 211, 153, 0.45)', text: '#6EE7B7' },
  Epic: { bg: 'rgba(167, 139, 250, 0.18)', border: 'rgba(167, 139, 250, 0.48)', text: '#C4B5FD' },
  Mythic: { bg: 'rgba(251, 191, 36, 0.18)', border: 'rgba(251, 191, 36, 0.52)', text: '#FDE68A' }
};

export const PERSONA_CARDS = [
  // ===================== PHYSICS · KINETIC (4) =====================
  {
    id: 'phy-w1',
    moduleId: 'physics',
    world: 1,
    name: 'LYRA',
    title: 'Orbital Naturalist',
    civilization: 'Observatory World',
    rarity: 'Common',
    accent: '#34D399',
    secondary: '#38BDF8',
    motif: 'visor-leaf',
    introLines: [
      'Welcome to the Observatory Worlds! I am LYRA.',
      'Before formulas exist, motion is just pushes, pulls, and scale you can feel with your own hands.',
      'Ready to test invisible forces in our 3D chamber?'
    ],
    victoryLine: 'Brilliant instinct! You saw the invisible forces at work—keep my card for your collection!',
    earthFact: 'On your home world, Earth, Isaac Newton linked falling apples to orbiting moons using these exact laws.'
  },
  {
    id: 'phy-w2',
    moduleId: 'physics',
    world: 2,
    name: 'VOLT',
    title: 'Arc Engineer',
    civilization: 'Observatory World',
    rarity: 'Rare',
    accent: '#38BDF8',
    secondary: '#FBBF24',
    motif: 'goggles',
    introLines: [
      'Heads up! VOLT here—chief launcher for Core Mechanics.',
      'Whether it is a basketball arc or a Mars lander, gravity curves every flight into pure geometry.',
      'Let us fire up the 3D cannon and see energy trade shapes!'
    ],
    victoryLine: 'Bullseye trajectory! Energy never disappears—it just levels up!',
    earthFact: 'On Earth, Galileo proved heavy and light objects fall at the same rate without air drag.'
  },
  {
    id: 'phy-w3',
    moduleId: 'physics',
    world: 3,
    name: 'ECHO',
    title: 'Wave Cartographer',
    civilization: 'Observatory World',
    rarity: 'Epic',
    accent: '#2DD4BF',
    secondary: '#A78BFA',
    motif: 'headphones',
    introLines: [
      'Listen closely—I am ECHO, tracker of momentum and waves.',
      'Every collision passes motion-oomph forward, and every song is a standing wave dancing in air.',
      'Step into the wave deck and tune the resonance!'
    ],
    victoryLine: 'Pure resonance! You nailed the rhythm of momentum and waves.',
    earthFact: 'Earth musicians and radio engineers both rely on standing wave harmonics every single day.'
  },
  {
    id: 'phy-w4',
    moduleId: 'physics',
    world: 4,
    name: 'ASTRID',
    title: 'Gravity Navigator',
    civilization: 'Observatory World',
    rarity: 'Mythic',
    accent: '#60A5FA',
    secondary: '#FDE68A',
    motif: 'star-crown',
    introLines: [
      'You made it to the outer ring! I am ASTRID.',
      'Up here we bend laser beams, power electric loops, and sling satellites around gravity wells.',
      'Let us master the fields that hold whole galaxies together!'
    ],
    victoryLine: 'Orbital mastery unlocked! Even Earth pioneer Nikola Tesla would applaud that spark.',
    earthFact: 'On your home world, Earth, Nikola Tesla and Michael Faraday turned invisible fields into global electricity.'
  },

  // ===================== WORLD HISTORY · CHRONOS (4) =====================
  {
    id: 'his-w1',
    moduleId: 'world-history',
    world: 1,
    name: 'ORION',
    title: 'Archive Chronicler',
    civilization: 'Archive World',
    rarity: 'Common',
    accent: '#F59E0B',
    secondary: '#FBBF24',
    motif: 'lantern',
    introLines: [
      'Greetings, traveler! I am ORION, keeper of the Lantern Archives.',
      'On your home world, Earth, humanity’s first great cities grew beside muddy, fertile rivers.',
      'Let us step back 5,000 years and watch irrigation spark civilization!'
    ],
    victoryLine: 'A worthy chronicler! You turned raw history into a living story.',
    earthFact: 'Early Earth scribes in Sumer pressed wedge-shaped cuneiform onto clay tablets to track city grain.'
  },
  {
    id: 'his-w2',
    moduleId: 'world-history',
    world: 2,
    name: 'THALIA',
    title: 'Silk-Road Scribe',
    civilization: 'Archive World',
    rarity: 'Rare',
    accent: '#FBBF24',
    secondary: '#38BDF8',
    motif: 'laurel',
    introLines: [
      'Welcome to the Classical Crossroads! Call me THALIA.',
      'From Athenian debates to Silk Road caravans and Roman stone arches, ideas began crossing whole continents.',
      'Ready to steer a caravan across our 3D map?'
    ],
    victoryLine: 'Magnificent journey! Trade routes always carry bigger ideas than cargo.',
    earthFact: 'Earth’s ancient Silk Roads carried papermaking, spices, music, and astronomy across 4,000 miles.'
  },
  {
    id: 'his-w3',
    moduleId: 'world-history',
    world: 3,
    name: 'KAZIM',
    title: 'Astrolabe Keeper',
    civilization: 'Archive World',
    rarity: 'Epic',
    accent: '#C084FC',
    secondary: '#F59E0B',
    motif: 'astrolabe',
    introLines: [
      'Look to the stars—I am KAZIM of the Brass Observatory.',
      'Scholars in Baghdad, Timbuktu, and Song China mapped the sky while ocean winds linked hemispheres.',
      'Let us sight Polaris and chart a connected world!'
    ],
    victoryLine: 'Sharp navigation! Knowledge multiplies whenever cultures translate and share.',
    earthFact: 'On Earth, Baghdad’s House of Wisdom preserved and expanded algebra, optics, and astronomy.'
  },
  {
    id: 'his-w4',
    moduleId: 'world-history',
    world: 4,
    name: 'NOVA-VII',
    title: 'Chrono Weaver',
    civilization: 'Archive World',
    rarity: 'Mythic',
    accent: '#34D399',
    secondary: '#FBBF24',
    motif: 'halo-ring',
    introLines: [
      'Welcome to the Modern Era! I am NOVA-VII.',
      'Steam engines, constitutional rights, and fiber-optic oceans reshaped your home world, Earth, in a blink.',
      'Let us balance the gears of modern history together!'
    ],
    victoryLine: 'Grand Historian energy! Every breakthrough today stands on yesterday’s shoulders.',
    earthFact: 'Over 95% of Earth’s international internet traffic travels as pulses of light along ocean-floor cables.'
  },

  // ===================== ALGEBRA · EQUINOX (4) =====================
  {
    id: 'alg-w1',
    moduleId: 'algebra-functions',
    world: 1,
    name: 'VEX-9',
    title: 'Lattice Architect',
    civilization: 'Cyber-Lattice',
    rarity: 'Common',
    accent: '#38BDF8',
    secondary: '#2DD4BF',
    motif: 'hex-bot',
    introLines: [
      'System online! I am VEX-9 of the Cyber-Lattice Civilization.',
      'Our glowing cities—and every computer on your home world, Earth—run on balanced equations and patterns.',
      'Tap in and keep the 3D scale perfectly level!'
    ],
    victoryLine: 'Perfect equilibrium! You solved the pattern like a true Lattice Architect.',
    earthFact: 'On Earth, mathematician Al-Khwarizmi’s book "Al-Jabr" (820 CE) gave algebra its name—meaning "reunion of broken parts."'
  },
  {
    id: 'alg-w2',
    moduleId: 'algebra-functions',
    world: 2,
    name: 'VECTOR',
    title: 'Grid Pathfinder',
    civilization: 'Cyber-Lattice',
    rarity: 'Rare',
    accent: '#2DD4BF',
    secondary: '#38BDF8',
    motif: 'grid-visor',
    introLines: [
      'Locking coordinates! VECTOR reporting from the Linear Grid.',
      'When two paths cross or boundary walls enclose a safe landing pad, linear systems find the sweet spot.',
      'Let us align the 3D laser beams!'
    ],
    victoryLine: 'Coordinates locked! Every intersection tells a story.',
    earthFact: 'Air traffic controllers and robotics engineers on Earth solve linear systems thousands of times a second.'
  },
  {
    id: 'alg-w3',
    moduleId: 'algebra-functions',
    world: 3,
    name: 'PARABOLA',
    title: 'Curve Sculptor',
    civilization: 'Cyber-Lattice',
    rarity: 'Epic',
    accent: '#818CF8',
    secondary: '#38BDF8',
    motif: 'arc-crest',
    introLines: [
      'Welcome to the Curve Foundry! I am PARABOLA.',
      'Quadratic functions sculpt suspension bridges, satellite dishes, and leaping arcs across 3D space.',
      'Grab the vertex sliders and bend the bridge to fit!'
    ],
    victoryLine: 'Symmetric perfection! You bent the parabola right onto its roots.',
    earthFact: 'Parabolic mirrors on Earth focus incoming starlight and radio signals onto one crisp focal point.'
  },
  {
    id: 'alg-w4',
    moduleId: 'algebra-functions',
    world: 4,
    name: 'QUANTA',
    title: 'Horizon Forecaster',
    civilization: 'Cyber-Lattice',
    rarity: 'Mythic',
    accent: '#F59E0B',
    secondary: '#38BDF8',
    motif: 'prism-core',
    introLines: [
      'Exponential surge detected! I am QUANTA.',
      'Doubling power starts quiet—then rockets past every straight line on Earth, from music scales to microchips.',
      'Let us decode exponentials and logarithms in 3D!'
    ],
    victoryLine: 'Horizon unlocked! You can now read curves faster than a supercomputer.',
    earthFact: 'Earth’s Richter earthquake scale and musical octaves are both built on logarithms.'
  },

  // ===================== PSYCHOLOGY · SYNAPSE (4) =====================
  {
    id: 'psy-w1',
    moduleId: 'psychology-mind',
    world: 1,
    name: 'MIRAGE',
    title: 'Perception Scout',
    civilization: 'Ethereal World',
    rarity: 'Common',
    accent: '#A78BFA',
    secondary: '#38BDF8',
    motif: 'prism-eye',
    introLines: [
      'Don’t blink! I am MIRAGE, guide to Perception & Attention.',
      'Your brain does not just record the world like a camera—it actively guesses depth, size, and focus!',
      'Step into our 3D optical chamber and catch your own eyes in action!'
    ],
    victoryLine: 'Illusion busted! Once you know how the brain predicts, you see the world with X-ray clarity.',
    earthFact: 'Earth neuroscientists estimate your brain filters out over 99% of raw sensory noise every second.'
  },
  {
    id: 'psy-w2',
    moduleId: 'psychology-mind',
    world: 2,
    name: 'MNEMO',
    title: 'Memory Keeper',
    civilization: 'Ethereal World',
    rarity: 'Rare',
    accent: '#38BDF8',
    secondary: '#A78BFA',
    motif: 'crystal-halo',
    introLines: [
      'Welcome to the Memory Vault! I am MNEMO.',
      'Cramming overflows working memory, but chunking and spaced reviews build glowing highways in your mind.',
      'Let us wire a memory bridge that lasts!'
    ],
    victoryLine: 'Locked into long-term orbit! Spacing out practice is your brain’s ultimate cheat code.',
    earthFact: 'On Earth, Hermann Ebbinghaus charted the Forgetting Curve in 1885 using himself as the sole test subject.'
  },
  {
    id: 'psy-w3',
    moduleId: 'psychology-mind',
    world: 3,
    name: 'PRISM',
    title: 'Logic Alchemist',
    civilization: 'Ethereal World',
    rarity: 'Epic',
    accent: '#F59E0B',
    secondary: '#A78BFA',
    motif: 'diamond-visor',
    introLines: [
      'Fast hunch or slow check? I am PRISM!',
      'Every mind uses quick shortcuts and daily habit loops—learning to spot bias gives you true clarity.',
      'Let us test the 3D switchboard and build unstoppable habits!'
    ],
    victoryLine: 'Bias cleared! You switched gears between intuition and reflection like a pro.',
    earthFact: 'Psychologists on Earth discovered that lowering tiny friction steps makes good habits stick 3× easier.'
  },
  {
    id: 'psy-w4',
    moduleId: 'psychology-mind',
    world: 4,
    name: 'AURA',
    title: 'Empathy Guide',
    civilization: 'Ethereal World',
    rarity: 'Mythic',
    accent: '#34D399',
    secondary: '#A78BFA',
    motif: 'aurora-crown',
    introLines: [
      'Take a calm breath—I am AURA of the Social Mind.',
      'Your brain physically rewires when you stretch through challenge, and perspective-taking connects us all.',
      'Let us find the glowing Flow Zone together!'
    ],
    victoryLine: 'Neuroplasticity in action! Every new perspective makes your mind wider and stronger.',
    earthFact: 'On Earth, practicing a new skill thickens myelin insulation around active neurons, speeding up signals.'
  },

  // ===================== VISUAL ART · ATELIER (4) =====================
  {
    id: 'art-w1',
    moduleId: 'visual-art-design',
    world: 1,
    name: 'SERA',
    title: 'Atelier Muse',
    civilization: 'Ethereal World',
    rarity: 'Common',
    accent: '#FB7185',
    secondary: '#FBBF24',
    motif: 'halo-muse',
    introLines: [
      'Welcome to the Ethereal Studios! I am SERA.',
      'Light and shadow are the secret sculptors that turn flat shapes into breathing 3D form.',
      'Orbit the studio lamp and watch chiaroscuro come alive!'
    ],
    victoryLine: 'Luminous eye! Great value contrast makes any artwork read from across the room.',
    earthFact: 'Renaissance painters on your home world, Earth, called dramatic light-and-dark modeling "chiaroscuro."'
  },
  {
    id: 'art-w2',
    moduleId: 'visual-art-design',
    world: 2,
    name: 'CHROMA',
    title: 'Color Weaver',
    civilization: 'Ethereal World',
    rarity: 'Rare',
    accent: '#F472B6',
    secondary: '#38BDF8',
    motif: 'color-ring',
    introLines: [
      'Ready to paint with pure light? I am CHROMA!',
      'Color harmony and cool atmospheric haze trick the eye into feeling miles of open sky.',
      'Spin the 3D color sphere and craft your own palette!'
    ],
    victoryLine: 'Harmonic palette unlocked! You blended hue and atmosphere like a master.',
    earthFact: 'On Earth, distant mountains look pale blue because tiny air molecules scatter blue sunlight toward your eyes.'
  },
  {
    id: 'art-w3',
    moduleId: 'visual-art-design',
    world: 3,
    name: 'PERSPECTA',
    title: 'Horizon Draftsman',
    civilization: 'Ethereal World',
    rarity: 'Epic',
    accent: '#38BDF8',
    secondary: '#FB7185',
    motif: 'eye-grid',
    introLines: [
      'Align the horizon! I am PERSPECTA.',
      'Parallel rails, city streets, and camera lenses all converge toward vanishing points on your eye line.',
      'Step into our 3D gallery and command deep space!'
    ],
    victoryLine: 'Crisp vanishing points! You turned flat space into a window on a whole world.',
    earthFact: 'Architect Filippo Brunelleschi demonstrated linear perspective in Florence on Earth around 1415.'
  },
  {
    id: 'art-w4',
    moduleId: 'visual-art-design',
    world: 4,
    name: 'HARMONY',
    title: 'Spatial Sculptor',
    civilization: 'Ethereal World',
    rarity: 'Mythic',
    accent: '#34D399',
    secondary: '#FB7185',
    motif: 'golden-arc',
    introLines: [
      'Welcome to the Grand Pavilion! I am HARMONY.',
      'Empty negative space, visual balance, and warm daylight rhythm turn ordinary rooms into unforgettable places.',
      'Let us compose a balanced space in 3D!'
    ],
    victoryLine: 'Master of space and form! What you leave empty is just as powerful as what you build.',
    earthFact: 'Japanese designers on Earth call breathing negative space "Ma"—the pause that gives shape its meaning.'
  },

  // ===================== COMPUTER SCIENCE · CIPHER (4) =====================
  {
    id: 'cs-w1',
    moduleId: 'computer-science',
    world: 1,
    name: 'BIT',
    title: 'Silicon Spark',
    civilization: 'Cyber-Lattice',
    rarity: 'Common',
    accent: '#38BDF8',
    secondary: '#818CF8',
    motif: 'hex-bot',
    introLines: [
      '01001000 01101001! Just kidding—I am BIT, keeper of Silicon Foundations.',
      'Every video game, rocket computer, and music app on your home world, Earth, boils down to billions of tiny ON/OFF switches.',
      'Flip the 3D logic gates and watch binary come alive!'
    ],
    victoryLine: 'Clean signal! You just spoke directly to the silicon hardware.',
    earthFact: 'On Earth, Claude Shannon showed in 1937 that Boolean algebra could build any digital computer circuit.'
  },
  {
    id: 'cs-w2',
    moduleId: 'computer-science',
    world: 2,
    name: 'SYNTAX',
    title: 'Polyglot Coder',
    civilization: 'Cyber-Lattice',
    rarity: 'Rare',
    accent: '#2DD4BF',
    secondary: '#38BDF8',
    motif: 'grid-visor',
    introLines: [
      'Welcome to the Code Foundry! I am SYNTAX.',
      'From crisp Python scripts to fast C# game engines and smart sorting algorithms, abstraction lets humans build huge ideas cleanly.',
      'Let us climb the 3D language tower and race two sorting algorithms!'
    ],
    victoryLine: 'Zero bugs, pure elegance! Smart algorithms beat brute force every single time.',
    earthFact: 'On your home world, Earth, Grace Hopper pioneered the first compiler so programmers could write readable code instead of raw numbers.'
  },
  {
    id: 'cs-w3',
    moduleId: 'computer-science',
    world: 3,
    name: 'LEDGER-X',
    title: 'Cipher Auditor',
    civilization: 'Cyber-Lattice',
    rarity: 'Epic',
    accent: '#F59E0B',
    secondary: '#818CF8',
    motif: 'prism-core',
    introLines: [
      'Checksums verified! LEDGER-X here—guardian of Cryptography & Digital Ledgers.',
      'Public-key math keeps private messages safe across public airwaves, and tamper-evident hash chains power blockchains and digital receipts.',
      'Try tampering with a 3D block and watch the avalanche effect!'
    ],
    victoryLine: 'Hash verified! Now you understand both the math and real-world trade-offs behind crypto and NFTs.',
    earthFact: 'On Earth, public-key cryptography (Diffie-Hellman & RSA) made secure online shopping and banking possible.'
  },
  {
    id: 'cs-w4',
    moduleId: 'computer-science',
    world: 4,
    name: 'TENSOR',
    title: 'Neural Pathfinder',
    civilization: 'Cyber-Lattice',
    rarity: 'Mythic',
    accent: '#A78BFA',
    secondary: '#38BDF8',
    motif: 'aurora-crown',
    introLines: [
      'Weights initialized! I am TENSOR, guide to Machine Learning & Modern AI.',
      'AI models do not think like humans—they learn statistical patterns by rolling down loss valleys and shining Self-Attention across tokens.',
      'Step inside our 3D neural network and see how AI really works under the hood!'
    ],
    victoryLine: 'Model converged! Understanding how AI predicts tokens makes you a sharper thinker in the AI era.',
    earthFact: 'Modern Large Language Models on Earth use the 2017 Transformer "Self-Attention" architecture to weigh relationships across words.'
  },

  // ===================== CHEMISTRY · VALENCE (4) =====================
  {
    id: 'chem-w1',
    moduleId: 'chemistry',
    world: 1,
    name: 'ATOMOS',
    title: 'Nucleus Architect',
    civilization: 'Observatory World',
    rarity: 'Common',
    accent: '#2DD4BF',
    secondary: '#38BDF8',
    motif: 'goggles',
    introLines: [
      'Welcome to VALENCE! I am ATOMOS, keeper of the Atomic Foundry.',
      'Everything you can touch—stars, oceans, your own hands—is built from just protons, neutrons, and dancing electrons.',
      'Let us assemble an atom inside our 3D chamber and read the periodic table!'
    ],
    victoryLine: 'Elemental mastery! You nailed atomic structure and periodic patterns—claim my card!',
    earthFact: 'On your home world, Earth, Dmitri Mendeleev spotted repeating patterns and left blank spaces for undiscovered elements.'
  },
  {
    id: 'chem-w2',
    moduleId: 'chemistry',
    world: 2,
    name: 'VALENCIA',
    title: 'Bond Weaver',
    civilization: 'Observatory World',
    rarity: 'Rare',
    accent: '#38BDF8',
    secondary: '#2DD4BF',
    motif: 'diamond-visor',
    introLines: [
      'Valence shells aligned! Call me VALENCIA.',
      'Atoms trade or share outer electrons like cosmic puzzle pieces, locking into every crystal, protein, and drop of water.',
      'Spin our 3D molecules and watch ionic sparks and covalent bridges form!'
    ],
    victoryLine: 'Strong bond! You shaped molecules in 3D just like a real chemist.',
    earthFact: 'Water’s bent 104.5° shape lets Earth ice float on oceans, insulating underwater life all winter.'
  },
  {
    id: 'chem-w3',
    moduleId: 'chemistry',
    world: 3,
    name: 'TITRA',
    title: 'Phase Alchemist',
    civilization: 'Observatory World',
    rarity: 'Epic',
    accent: '#F59E0B',
    secondary: '#2DD4BF',
    motif: 'lantern',
    introLines: [
      'Hear that fizz? I am TITRA, steward of Reactions & pH.',
      'Every reaction conserves every single atom—just rearranging energy, color, and phase from solid ice to bouncing gas.',
      'Balance the chamber and dial our glowing titration beaker to neutral!'
    ],
    victoryLine: 'Perfect balance! Mass stays conserved and your intuition is razor sharp.',
    earthFact: 'Earth pioneer Antoine Lavoisier proved in the 1780s that matter is never created or destroyed in a sealed reaction.'
  },
  {
    id: 'chem-w4',
    moduleId: 'chemistry',
    world: 4,
    name: 'CATALYST',
    title: 'Lattice Forger',
    civilization: 'Observatory World',
    rarity: 'Mythic',
    accent: '#A78BFA',
    secondary: '#2DD4BF',
    motif: 'star-crown',
    introLines: [
      'Welcome to the Frontier Forge! I am CATALYST.',
      'Lower the energy hill with a catalyst, balance reversible streams at equilibrium, and weave carbon into diamond or graphene.',
      'Let us engineer the materials that shape the future!'
    ],
    victoryLine: 'Activation barrier cleared! You unlocked the secrets of modern materials chemistry.',
    earthFact: 'Graphene—a single sheet of Earth carbon hexagons just one atom thick—is stronger than steel yet bends like silk.'
  },

  // ===================== ENGINEERING & ARCHITECTURE · FOUNDATION (4) =====================
  {
    id: 'eng-w1',
    moduleId: 'engineering-architecture',
    world: 1,
    name: 'TRUSS',
    title: 'Span Builder',
    civilization: 'Cyber-Lattice World',
    rarity: 'Common',
    accent: '#38BDF8',
    secondary: '#94A3B8',
    motif: 'grid-visor',
    introLines: [
      'Hard hats ready! I am TRUSS, lead structural builder on FOUNDATION.',
      'Every bridge and sky-deck is a tug-of-war between tension pulls and compression squeezes—and triangles win every time.',
      'Step into our 3D canyon lab and brace the span!'
    ],
    victoryLine: 'Solid structure! Not a single beam buckled under load—keep my card!',
    earthFact: 'On your home world, Earth, ancient Roman concrete domes and modern truss bridges both route heavy loads safely into the ground.'
  },
  {
    id: 'eng-w2',
    moduleId: 'engineering-architecture',
    world: 2,
    name: 'COG',
    title: 'Torque Mechanic',
    civilization: 'Cyber-Lattice World',
    rarity: 'Rare',
    accent: '#F59E0B',
    secondary: '#38BDF8',
    motif: 'goggles',
    introLines: [
      'Gears meshing cleanly! I am COG.',
      'With clever levers, pulleys, and gear ratios, a tiny push can lift a whole space capsule into the sky.',
      'Tune the drive ratio and watch mechanical advantage multiply your force!'
    ],
    victoryLine: 'Smooth torque! You traded speed for unstoppable lifting power.',
    earthFact: 'Earth’s Archimedes famously declared that given a lever long enough and a place to stand, he could move the world.'
  },
  {
    id: 'eng-w3',
    moduleId: 'engineering-architecture',
    world: 3,
    name: 'SOLARA',
    title: 'Grid Architect',
    civilization: 'Cyber-Lattice World',
    rarity: 'Epic',
    accent: '#34D399',
    secondary: '#38BDF8',
    motif: 'visor-leaf',
    introLines: [
      'Sunlight at 100%! I am SOLARA, steward of Energy & Control Systems.',
      'Clean microgrids, pressurized hydraulics, and smart feedback loops keep whole habitats glowing day and night.',
      'Balance the batteries and steady our hovering drone against the wind!'
    ],
    victoryLine: 'Grid locked at green! You harmonized power, fluid pressure, and control loops.',
    earthFact: 'On Earth, Blaise Pascal’s fluid pressure law powers everything from bicycle brakes to giant rescue cranes.'
  },
  {
    id: 'eng-w4',
    moduleId: 'engineering-architecture',
    world: 4,
    name: 'VITRUVIA',
    title: 'Master Urbanist',
    civilization: 'Habitat World',
    rarity: 'Mythic',
    accent: '#FB7185',
    secondary: '#FDE68A',
    motif: 'aurora-crown',
    introLines: [
      'Welcome to the Sky Pavilion! I am VITRUVIA.',
      'Great architecture dances with sunlight, absorbs earthquakes with swaying dampers, and gives communities lush places to thrive.',
      'Shape our sustainable 3D district and bring every blueprint to life!'
    ],
    victoryLine: 'Timeless design! Strength, utility, and beauty came together in your city.',
    earthFact: 'Taipei 101 on Earth hangs a 660-metric-ton golden steel pendulum inside its crown to calm typhoon and earthquake sway.'
  }
];

export function getPersonaById(id) {
  return PERSONA_CARDS.find((c) => c.id === id) || null;
}

export function getPersonaForWorld(moduleId, worldNum) {
  const w = Number(worldNum) || 1;
  return (
    PERSONA_CARDS.find((c) => c.moduleId === moduleId && c.world === w) ||
    PERSONA_CARDS.find((c) => c.moduleId === moduleId) ||
    PERSONA_CARDS[0]
  );
}

export function getPersonasByModule(moduleId) {
  return PERSONA_CARDS.filter((c) => c.moduleId === moduleId);
}

/**
 * Returns the speech-bubble lines appropriate for the active grade band.
 * Scholar (11-12) returns [] — zero fictional characters shown.
 */
export function getDialogueBeatsForGrade(card, gradeLevel) {
  if (!card || !Array.isArray(card.introLines)) return [];
  if (gradeLevel === 'scholar') return [];
  if (gradeLevel === 'navigator') return card.introLines.slice(0, 1);
  if (gradeLevel === 'voyager') return card.introLines.slice(0, 2);
  return card.introLines.slice(0, 3); // explorer
}

export const NANO_ART_IDS = new Set([
  'phy-w1', 'phy-w2', 'phy-w3', 'phy-w4',
  'his-w1', 'his-w2', 'his-w3', 'his-w4',
  'alg-w1', 'alg-w2', 'alg-w3', 'alg-w4',
  'psy-w1', 'psy-w2', 'psy-w3', 'psy-w4',
  'art-w1', 'art-w2', 'art-w3', 'art-w4',
  'cs-w1', 'cs-w2', 'cs-w3', 'cs-w4',
  'chem-w1', 'chem-w2', 'chem-w3', 'chem-w4',
  'eng-w1', 'eng-w2', 'eng-w3', 'eng-w4'
]);

/**
 * Renders a lush Nano Banana illustrated character portrait (when available)
 * with a clean glowing frame, falling back seamlessly to our vector SVG portrait.
 */
export function renderPersonaPortraitSvg(card, size = 56, locked = false) {
  const accent = (card && card.accent) || '#38BDF8';
  const sec = (card && card.secondary) || '#A78BFA';
  const id = (card && card.id) || 'card';
  const motif = (card && card.motif) || 'visor-leaf';
  const uid = `pc_${id.replace(/[^a-zA-Z0-9]/g, '')}_${size}_${locked ? 'l' : 'u'}`;

  if (locked) {
    return `
      <svg viewBox="0 0 64 64" width="${size}" height="${size}" class="shrink-0 block" aria-hidden="true">
        <rect x="2" y="2" width="60" height="60" rx="16" fill="#0F172A" stroke="#334155" stroke-width="1.5" stroke-dasharray="4 3" />
        <circle cx="32" cy="25" r="10" fill="#1E293B" />
        <path d="M16 52 C17 40, 23 37, 32 37 C41 37, 47 40, 48 52" fill="#1E293B" />
        <text x="32" y="30" text-anchor="middle" fill="#64748B" font-family="monospace" font-size="14" font-weight="bold">?</text>
      </svg>
    `;
  }

  if (NANO_ART_IDS.has(id)) {
    const radius = Math.max(10, Math.round(size * 0.24));
    return `
      <div class="shrink-0 overflow-hidden relative select-none" style="width:${size}px; height:${size}px; border-radius:${radius}px; border:1.5px solid ${accent}88; box-shadow:0 6px 20px ${accent}30; background:#0F172A;">
        <img
          src="./img/personas/${id}.jpg"
          alt="${escapeHtml(card.name || 'Guide')}"
          width="${size}"
          height="${size}"
          loading="eager"
          decoding="async"
          class="w-full h-full object-cover block"
        />
      </div>
    `;
  }

  let headOverlay = '';
  if (motif === 'hex-bot' || motif === 'grid-visor' || motif === 'prism-core') {
    // Sleek cyber-lattice visor character
    return `
      <svg viewBox="0 0 64 64" width="${size}" height="${size}" class="shrink-0 block" aria-hidden="true">
        <defs>
          <linearGradient id="${uid}_bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="${accent}" stop-opacity="0.34" />
            <stop offset="100%" stop-color="#0F172A" />
          </linearGradient>
        </defs>
        <rect x="2" y="2" width="60" height="60" rx="16" fill="url(#${uid}_bg)" stroke="${accent}" stroke-opacity="0.6" stroke-width="1.6" />
        <line x1="32" y1="6" x2="32" y2="12" stroke="${sec}" stroke-width="2" stroke-linecap="round" />
        <circle cx="32" cy="6" r="2.5" fill="${sec}" />
        <polygon points="32,12 48,21 48,41 32,50 16,41 16,21" fill="#0B1224" stroke="${accent}" stroke-width="1.8" />
        <rect x="21" y="26" width="22" height="9" rx="4.5" fill="${accent}" fill-opacity="0.24" stroke="${sec}" stroke-width="1.3" />
        <circle cx="27.5" cy="30.5" r="2.4" fill="${accent}" />
        <circle cx="36.5" cy="30.5" r="2.4" fill="${sec}" />
        <path d="M27 40 Q32 43 37 40" fill="none" stroke="#E0F2FE" stroke-width="1.6" stroke-linecap="round" />
      </svg>
    `;
  }

  if (motif === 'star-crown' || motif === 'aurora-crown' || motif === 'halo-muse' || motif === 'halo-ring') {
    headOverlay = `<ellipse cx="32" cy="14" rx="14" ry="3.6" fill="none" stroke="${sec}" stroke-width="1.6" opacity="0.9" /><circle cx="46" cy="13" r="2.4" fill="#FDE68A" />`;
  } else if (motif === 'goggles' || motif === 'eye-grid' || motif === 'diamond-visor') {
    headOverlay = `<rect x="21" y="22" width="10" height="6.5" rx="3" fill="${accent}" fill-opacity="0.3" stroke="${accent}" stroke-width="1.4" /><rect x="33" y="22" width="10" height="6.5" rx="3" fill="${sec}" fill-opacity="0.3" stroke="${sec}" stroke-width="1.4" /><line x1="31" y1="25" x2="33" y2="25" stroke="#E2E8F0" stroke-width="1.3" />`;
  } else if (motif === 'lantern' || motif === 'astrolabe' || motif === 'color-ring') {
    headOverlay = `<circle cx="49" cy="17" r="4.5" fill="${sec}" fill-opacity="0.32" stroke="${sec}" stroke-width="1.3" /><circle cx="49" cy="17" r="2" fill="#FEF3C7" />`;
  } else {
    headOverlay = `<path d="M18 22 C21 11, 43 11, 46 22" fill="none" stroke="${sec}" stroke-width="2" stroke-linecap="round" opacity="0.85" />`;
  }

  return `
    <svg viewBox="0 0 64 64" width="${size}" height="${size}" class="shrink-0 block" aria-hidden="true">
      <defs>
        <linearGradient id="${uid}_bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${accent}" stop-opacity="0.34" />
          <stop offset="100%" stop-color="#111827" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="60" height="60" rx="16" fill="url(#${uid}_bg)" stroke="${accent}" stroke-opacity="0.58" stroke-width="1.6" />
      <path d="M15 54 C16 42, 22 38, 32 38 C42 38, 48 42, 49 54" fill="${accent}" fill-opacity="0.28" stroke="${accent}" stroke-width="1.5" />
      <circle cx="32" cy="26" r="11" fill="#F8FAFC" stroke="${accent}" stroke-width="1.5" />
      <circle cx="28" cy="25.5" r="1.8" fill="#0F172A" />
      <circle cx="36" cy="25.5" r="1.8" fill="#0F172A" />
      <path d="M28.5 31 Q32 33.8 35.5 31" fill="none" stroke="#334155" stroke-width="1.5" stroke-linecap="round" />
      ${headOverlay}
    </svg>
  `;
}

function escapeHtml(str) {
  return String(str || '').replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[ch]));
}

/**
 * Renders a dramatic full-bleed RPG/Tarot illustrated backdrop underneath the World Briefing UI.
 * Uses full-bleed Nano Banana character art when available, or a rich ornate cosmic-architecture
 * SVG scene tailored to the civilization archetype so no screen ever feels empty.
 */
export function renderWorldStageBackdrop(card) {
  const accent = (card && card.accent) || '#38BDF8';
  const sec = (card && card.secondary) || '#A78BFA';
  const id = (card && card.id) || 'card';

  if (NANO_ART_IDS.has(id)) {
    return `
      <div class="pointer-events-none absolute inset-0 overflow-hidden select-none" aria-hidden="true">
        <img
          src="./img/personas/${id}.jpg"
          alt=""
          class="w-full h-full object-cover object-top opacity-90 kb-drift"
        />
        <div class="absolute inset-0" style="background:linear-gradient(180deg, rgba(6,9,19,0.45) 0%, rgba(6,9,19,0.18) 28%, rgba(6,9,19,0.68) 60%, rgba(6,9,19,0.97) 88%);"></div>
        <div class="absolute inset-0" style="box-shadow: inset 0 0 80px ${accent}33;"></div>
      </div>
    `;
  }

  // Rich full-bleed ornate cosmic stained-glass / civilization vista for remaining guides
  const uid = `bg_${id.replace(/[^a-zA-Z0-9]/g, '')}`;
  return `
    <div class="pointer-events-none absolute inset-0 overflow-hidden select-none" aria-hidden="true">
      <svg viewBox="0 0 400 680" preserveAspectRatio="xMidYMid slice" class="w-full h-full block">
        <defs>
          <radialGradient id="${uid}_sky" cx="50%" cy="30%" r="72%">
            <stop offset="0%" stop-color="${accent}" stop-opacity="0.38" />
            <stop offset="48%" stop-color="${sec}" stop-opacity="0.18" />
            <stop offset="100%" stop-color="#060913" stop-opacity="1" />
          </radialGradient>
          <radialGradient id="${uid}_sun" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#FEF3C7" stop-opacity="0.85" />
            <stop offset="45%" stop-color="${accent}" stop-opacity="0.35" />
            <stop offset="100%" stop-color="${accent}" stop-opacity="0" />
          </radialGradient>
        </defs>
        <rect width="400" height="680" fill="url(#${uid}_sky)" />
        <!-- Ornate celestial arch & compass halo -->
        <circle cx="200" cy="215" r="145" fill="url(#${uid}_sun)" />
        <circle cx="200" cy="215" r="118" fill="none" stroke="${accent}" stroke-opacity="0.35" stroke-width="1.5" stroke-dasharray="6 4" />
        <circle cx="200" cy="215" r="148" fill="none" stroke="${sec}" stroke-opacity="0.25" stroke-width="1.2" />
        <path d="M40 680 L40 220 C40 110, 110 50, 200 50 C290 50, 360 110, 360 220 L360 680" fill="none" stroke="${accent}" stroke-opacity="0.28" stroke-width="2" />
        <path d="M62 680 L62 225 C62 128, 122 76, 200 76 C278 76, 338 128, 338 225 L338 680" fill="none" stroke="${sec}" stroke-opacity="0.18" stroke-width="1.2" />
        <!-- Perspective cosmic grid / constellation rays -->
        <line x1="200" y1="60" x2="200" y2="370" stroke="${accent}" stroke-opacity="0.16" stroke-width="1" />
        <line x1="60" y1="215" x2="340" y2="215" stroke="${accent}" stroke-opacity="0.16" stroke-width="1" />
        <circle cx="92" cy="118" r="2.2" fill="#FEF3C7" opacity="0.8" />
        <circle cx="310" cy="132" r="2.5" fill="#7DD3FC" opacity="0.75" />
        <circle cx="135" cy="92" r="1.8" fill="#E9D5FF" opacity="0.7" />
        <circle cx="278" cy="96" r="1.8" fill="#FDE68A" opacity="0.7" />
        <path d="M0 440 Q100 390, 200 420 T400 400 L400 680 L0 680 Z" fill="#060913" fill-opacity="0.88" />
      </svg>
      <div class="absolute inset-0" style="background:linear-gradient(180deg, rgba(6,9,19,0.22) 0%, rgba(6,9,19,0.12) 35%, rgba(6,9,19,0.88) 76%, rgba(6,9,19,0.98) 100%);"></div>
    </div>
  `;
}

/**
 * Renders a collectible Persona trading card (either unlocked or mysterious silhouette).
 */
export function renderCollectiblePersonaCard(card, unlocked = false) {
  const rStyle = RARITY_STYLES[card.rarity] || RARITY_STYLES.Common;
  if (!unlocked) {
    return `
      <div class="p-3 rounded-2xl bg-night/70 border border-dashed border-white/15 flex items-center gap-3 opacity-80">
        ${renderPersonaPortraitSvg(card, 50, true)}
        <div class="min-w-0 flex-1">
          <div class="flex items-center gap-1.5 flex-wrap">
            <span class="font-display font-bold text-sm text-slate-400">Undiscovered Guide</span>
            <span class="px-1.5 py-0.5 rounded font-mono text-[9px] font-bold bg-surface text-slate-400">${escapeHtml(card.rarity)}</span>
          </div>
          <p class="text-[11px] text-slate-400 mt-0.5">Visit World ${card.world} to collect this character card.</p>
        </div>
      </div>
    `;
  }

  const hasArt = NANO_ART_IDS.has(card.id);
  if (hasArt) {
    return `
      <div class="holo-card ${card.rarity === 'Mythic' ? 'holo-mythic' : ''} rounded-2xl bg-surface border overflow-hidden shadow-xl" style="border-color:${card.accent}66; box-shadow:0 10px 28px rgba(0,0,0,0.42), inset 0 1px 0 rgba(255,255,255,0.12);">
        <div class="relative h-32 w-full overflow-hidden">
          <img
            src="./img/personas/${card.id}.jpg"
            alt="${escapeHtml(card.name)}"
            loading="lazy"
            decoding="async"
            class="w-full h-full object-cover object-top"
          />
          <div class="absolute inset-0" style="background:linear-gradient(180deg, rgba(6,9,19,0.15) 0%, rgba(15,23,42,0.92) 100%);"></div>
          <span class="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-full font-mono text-[9px] font-bold uppercase tracking-wider border backdrop-blur-sm" style="background:${rStyle.bg}; border-color:${rStyle.border}; color:${rStyle.text};">
            ${escapeHtml(card.rarity)}
          </span>
          <div class="absolute bottom-2 left-3 right-3">
            <span class="font-display font-bold text-lg text-white leading-tight block">${escapeHtml(card.name)}</span>
            <span class="font-mono text-[10px] font-bold block" style="color:${card.accent};">${escapeHtml(card.title)} · ${escapeHtml(card.civilization)}</span>
          </div>
        </div>
        <div class="px-3.5 py-2.5 bg-night/75 border-t border-white/10">
          <p class="text-[11px] text-slate-200 leading-snug">${escapeHtml(card.earthFact)}</p>
        </div>
      </div>
    `;
  }

  return `
    <div class="holo-card ${card.rarity === 'Mythic' ? 'holo-mythic' : ''} p-3.5 rounded-2xl bg-surface border space-y-2.5 shadow-lg" style="border-color:${card.accent}66; background:linear-gradient(145deg, ${card.accent}18, rgba(15,23,42,0.94)); box-shadow:0 8px 24px rgba(0,0,0,0.32), inset 0 1px 0 rgba(255,255,255,0.08);">
      <div class="flex items-start gap-3.5">
        ${renderPersonaPortraitSvg(card, 68, false)}
        <div class="min-w-0 flex-1">
          <div class="flex items-center justify-between gap-1.5 flex-wrap">
            <span class="font-display font-bold text-base text-white leading-tight">${escapeHtml(card.name)}</span>
            <span class="px-2 py-0.5 rounded-full font-mono text-[9px] font-bold uppercase tracking-wider border" style="background:${rStyle.bg}; border-color:${rStyle.border}; color:${rStyle.text};">
              ${escapeHtml(card.rarity)}
            </span>
          </div>
          <p class="font-mono text-[10px] font-bold mt-0.5" style="color:${card.accent};">${escapeHtml(card.title)} · ${escapeHtml(card.civilization)}</p>
          <p class="text-[11px] text-slate-200 leading-snug mt-1">${escapeHtml(card.earthFact)}</p>
        </div>
      </div>
    </div>
  `;
}

/**
 * Full-card trading-card reveal modal when a brand-new Persona Card is collected.
 * Plays a holo shine sweep + rarity-colored sparkle burst; honors Reduce Motion.
 */
export function openPersonaRevealModal(card, stardustGain = 15, onClose = null) {
  if (!card || typeof document === 'undefined') {
    if (typeof onClose === 'function') onClose();
    return;
  }
  const prev = document.getElementById('personaRevealOverlay');
  if (prev && prev.parentNode) prev.parentNode.removeChild(prev);

  const rStyle = RARITY_STYLES[card.rarity] || RARITY_STYLES.Common;
  const overlay = document.createElement('div');
  overlay.id = 'personaRevealOverlay';
  overlay.className =
    'fixed inset-0 z-[95] bg-night/85 backdrop-blur-md flex items-center justify-center p-5 animate-fade-in';
  overlay.innerHTML = `
    <div id="personaRevealCard" class="w-full max-w-xs rounded-3xl bg-surface border-2 overflow-hidden shadow-2xl animate-spring holo-card holo-on" style="border-color:${card.accent}; box-shadow:0 24px 60px rgba(0,0,0,0.65), 0 0 40px ${card.accent}44;">
      <div class="relative h-64 w-full overflow-hidden">
        <img src="./img/personas/${card.id}.jpg" alt="${escapeHtml(card.name)}" class="w-full h-full object-cover object-top kb-drift" />
        <div class="absolute inset-0" style="background:linear-gradient(180deg, rgba(6,9,19,0.22) 0%, rgba(6,9,19,0.12) 45%, rgba(15,23,42,0.96) 100%);"></div>
        <span class="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-night/80 border border-goldStar/50 font-mono text-[10px] font-bold text-goldStar uppercase tracking-wider backdrop-blur-sm">
          New Card Collected!
        </span>
        <span class="absolute top-3 right-3 px-2.5 py-1 rounded-full font-mono text-[10px] font-bold uppercase tracking-wider border backdrop-blur-sm" style="background:${rStyle.bg}; border-color:${rStyle.border}; color:${rStyle.text};">
          ${escapeHtml(card.rarity)}
        </span>
        <div class="absolute bottom-3 left-4 right-4">
          <h3 class="font-display text-2xl font-bold text-white leading-tight drop-shadow">${escapeHtml(card.name)}</h3>
          <p class="font-mono text-xs font-bold" style="color:${card.accent};">${escapeHtml(card.title)} · ${escapeHtml(card.civilization)}</p>
        </div>
      </div>
      <div class="p-4 space-y-3 bg-night/90 border-t border-white/10">
        <p class="text-xs text-slate-200 leading-relaxed">${escapeHtml(card.earthFact)}</p>
        <div class="flex items-center justify-between gap-2 pt-1">
          <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-goldStar/15 border border-goldStar/40 font-mono text-xs font-bold text-goldStar tabular-nums">
            +${Number(stardustGain) || 15} ✦ Stardust
          </span>
          <button id="personaRevealCloseBtn" type="button" class="btn-game btn-cyan px-4 py-2 rounded-xl font-display font-bold text-xs">
            Add to Album
          </button>
        </div>
      </div>
    </div>
  `;

  document.body.appendChild(overlay);
  const cardEl = overlay.querySelector('#personaRevealCard');
  burstAt(cardEl, {
    count: card.rarity === 'Mythic' ? 30 : card.rarity === 'Epic' ? 22 : 16,
    distance: 105,
    colors: [card.accent, card.secondary, '#FDE68A', '#FFFFFF']
  });

  const close = () => {
    SFX.tap();
    if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
    if (typeof onClose === 'function') onClose();
  };
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) close();
  });
  const btn = overlay.querySelector('#personaRevealCloseBtn');
  if (btn) btn.addEventListener('click', close);
}
