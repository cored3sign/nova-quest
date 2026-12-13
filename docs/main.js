'use strict';

(function () {
  /* ==========================================================================
     1. Authentic Product Data (exact mirror of src/modules/registry.js & briefs)
     ========================================================================== */
  const UNCHARTED_SYSTEMS = [
    // Math & Logic (5)
    {
      id: 'algebra-functions',
      name: 'Algebra & Functions',
      codename: 'EQUINOX',
      sector: 'Math & Logic',
      focusTag: 'Patterns, Change & Modeling',
      tagline: 'Sculpt linear, quadratic, and exponential models on interactive 3D function terrain.',
      signalTitle: 'Pattern Engine Online',
      signal: 'Functions turn real-world change\u2014from rocket fuel burn and viral music streams to video-game jump arcs\u2014into clear visual shapes you can predict and steer.',
      icon: 'trending-up',
      accent: '#38BDF8'
    },
    {
      id: 'geometry-trig',
      name: 'Geometry & Trigonometry',
      codename: 'PRISM',
      sector: 'Math & Logic',
      focusTag: 'Shape, Space & Visual Proof',
      tagline: 'Unfold 3D solids, circle theorems, and unit-circle waves until every relationship clicks.',
      signalTitle: 'Space & Angle Beacon',
      signal: 'From ancient pyramid builders and GPS satellites to 3D animated worlds, geometry and trigonometry use triangles and circles to measure heights you could never reach with a tape measure.',
      icon: 'compass',
      accent: '#34D399'
    },
    {
      id: 'precalc-calculus',
      name: 'Pre-Calc & Calculus',
      codename: 'APEX',
      sector: 'Math & Logic',
      focusTag: 'Motion, Rates & Infinity',
      tagline: 'Watch limits, tangent slopes, and smooth area accumulation unfold right before your eyes.',
      signalTitle: 'Curved Motion Signal',
      signal: 'Calculus is the language of smooth change\u2014it lets engineers zoom in on curves until they look straight, unlocking instant speeds, roller-coaster loops, and planetary trajectories.',
      icon: 'orbit',
      accent: '#A78BFA'
    },
    {
      id: 'probability-stats',
      name: 'Probability & Statistics',
      codename: 'NEBULA',
      sector: 'Math & Logic',
      focusTag: 'Chance, Evidence & Data Literacy',
      tagline: 'Build crisp intuition for uncertainty, distributions, Bayes\u2019 rule, and correlation vs. causation.',
      signalTitle: 'Chance & Signal Pulse',
      signal: 'Probability and statistics help us hear real patterns inside noisy data\u2014whether forecasting storm paths, designing safer medicines, or separating wild coincidences from true causes.',
      icon: 'chart-column',
      accent: '#FBBF24'
    },
    {
      id: 'computer-science',
      name: 'Computer Science & Logic',
      codename: 'CIPHER',
      sector: 'Math & Logic',
      focusTag: 'Algorithms, Circuits & Computation',
      tagline: 'Wire 3D Boolean logic gates, trace algorithms, recursion, and how intelligent systems work.',
      signalTitle: 'Binary Logic Stream',
      signal: 'Every video game, Mars rover, and music app runs on billions of tiny ON/OFF switches following clever step-by-step recipes called algorithms.',
      icon: 'binary',
      accent: '#818CF8'
    },

    // Sciences (4)
    {
      id: 'chemistry',
      name: 'Chemistry',
      codename: 'VALENCE',
      sector: 'Sciences',
      focusTag: 'Atoms, Bonds & Transformations',
      tagline: 'Assemble 3D molecules, balance reactions, explore pH, and see why matter transforms.',
      signalTitle: 'Molecular Bond Echo',
      signal: 'Chemistry is nature\u2019s creative kitchen\u2014rearranging the exact same tiny atoms into sparkling diamonds, rising bread, glowing fireflies, and life-saving medicines.',
      icon: 'flask-conical',
      accent: '#2DD4BF'
    },
    {
      id: 'biology-genetics',
      name: 'Biology & Genetics',
      codename: 'HELIX',
      sector: 'Sciences',
      focusTag: 'Living Systems, DNA & Evolution',
      tagline: 'Fly inside 3D living cells, unwind DNA helices, and trace how life adapts and thrives.',
      signalTitle: 'Living Code Frequency',
      signal: 'Inside nearly every microscopic cell in your body sits a coiled molecular instruction manual\u2014DNA\u2014written in just four chemical letters that build everything from redwoods to hummingbirds.',
      icon: 'dna',
      accent: '#4ADE80'
    },
    {
      id: 'astronomy-planetary',
      name: 'Astronomy & Planetary Science',
      codename: 'SOLARIS',
      sector: 'Sciences',
      focusTag: 'Stars, Exoplanets & Deep Time',
      tagline: 'Journey through 3D star life cycles, eclipses, exoplanet transits, and cosmic distances.',
      signalTitle: 'Deep-Sky Starlight',
      signal: 'Telescopes are real-life time machines: because starlight takes years\u2014or billions of years\u2014to cross space, every glance at the night sky looks directly into cosmic history.',
      icon: 'telescope',
      accent: '#60A5FA'
    },
    {
      id: 'earth-climate',
      name: 'Earth & Climate Systems',
      codename: 'GAIA',
      sector: 'Sciences',
      focusTag: 'Tectonics, Oceans & Atmosphere',
      tagline: 'Shift 3D tectonic plates, ocean currents, and weather cycles to see how our living planet breathes.',
      signalTitle: 'Planetary Pulse Relay',
      signal: 'Earth is a dynamic living engine where slowly drifting continents, deep ocean currents, and a thin blanket of air constantly sculpt mountains, coastlines, and weather.',
      icon: 'mountain',
      accent: '#34D399'
    },

    // Languages (6)
    {
      id: 'spanish',
      name: 'Spanish',
      codename: 'SOL',
      sector: 'Languages',
      focusTag: 'Conversational Fluency & Rhythm',
      tagline: 'Chat at markets, trade stories, and feel Spanish patterns click through lively 3D town scenes.',
      signalTitle: 'Hola \u00b7 Sol Frequency',
      signal: 'Spoken across more than 20 countries, Spanish sings with crisp, reliable vowels\u2014what you see is how you say it\u2014and shares thousands of friendly word cousins with English!',
      icon: 'message-circle',
      accent: '#F59E0B'
    },
    {
      id: 'french',
      name: 'French',
      codename: 'LUMI\u00c8RE',
      sector: 'Languages',
      focusTag: 'Everyday Speech & Sound',
      tagline: 'Build natural pronunciation, liaison, and caf\u00e9 conversation confidence without dry verb drills.',
      signalTitle: 'Lumi\u00e8re Caf\u00e9 Wave',
      signal: 'French connects five continents with smooth, musical flow\u2014and because French and English share centuries of intertwined history, you already recognize thousands of words like caf\u00e9, menu, ballet, and voyage!',
      icon: 'message-circle',
      accent: '#60A5FA'
    },
    {
      id: 'german',
      name: 'German',
      codename: 'BR\u00dcCKE',
      sector: 'Languages',
      focusTag: 'Compound Words & Living Sentences',
      tagline: 'Snap German compound words and sentence order together like building blocks in real-world dialogues.',
      signalTitle: 'Br\u00fccke Word Blocks',
      signal: 'German snaps short everyday words together like LEGO bricks to invent crystal-clear new ones\u2014once you know a handful of core nouns, you can decode giant compound words on sight!',
      icon: 'message-circle',
      accent: '#FBBF24'
    },
    {
      id: 'japanese',
      name: 'Japanese',
      codename: 'KIZUNA',
      sector: 'Languages',
      focusTag: 'Kana, Politeness & Everyday Flow',
      tagline: 'Unlock Hiragana, Katakana, and approachable daily Japanese across interactive transit and neighborhood scenes.',
      signalTitle: 'Kizuna Rhythm Signal',
      signal: 'Japanese blends two sleek phonetic scripts (Hiragana and Katakana) with expressive picture characters (Kanji)\u2014and handy signpost particles let you build polite daily conversations with smooth rhythm!',
      icon: 'message-circle',
      accent: '#FB7185'
    },
    {
      id: 'latin',
      name: 'Latin',
      codename: 'RADIX',
      sector: 'Languages',
      focusTag: 'Living Roots, Science & Linguistic Bridges',
      tagline: 'Bridge modern languages with Latin\u2019s living role in medicine, biology, law, and everyday English\u2014turning unfamiliar terms into instant clarity.',
      signalTitle: 'Radix Living Bridge',
      signal: 'Latin never truly vanished\u2014it grew into Spanish, French, Italian, and Portuguese while supplying the living roots behind modern medicine (intravenous), space science (luminescence), and law (bona fide)!',
      icon: 'scroll-text',
      accent: '#E2A856'
    },
    {
      id: 'world-languages',
      name: 'World Languages & Linguistics',
      codename: 'ROSETTA',
      sector: 'Languages',
      focusTag: 'Patterns of Speech & Meaning',
      tagline: 'Trace how sounds, scripts, grammar, and shared roots connect global languages.',
      signalTitle: 'Rosetta Family Tree',
      signal: 'More than 7,000 languages are spoken across Earth today, yet linguists can trace giant family trees showing how words for mother, water, and night traveled and evolved over millennia!',
      icon: 'languages',
      accent: '#38BDF8'
    },

    // Culture & Ideas (7)
    {
      id: 'cultural-anthropology',
      name: 'Cultural Anthropology',
      codename: 'ETHNOS',
      sector: 'Culture & Ideas',
      focusTag: 'Human Cultures & Traditions',
      tagline: 'Explore storytelling, kinship, architecture, and how societies solve universal human questions.',
      signalTitle: 'Human Mosaic Signal',
      signal: 'Cultural anthropology explores the dazzling ways human communities craft music, kinship, meals, and shelter\u2014showing that our own "normal" is just one creative solution among thousands.',
      icon: 'users',
      accent: '#F59E0B'
    },
    {
      id: 'world-religions',
      name: 'Comparative World Religions',
      codename: 'PANTHEON',
      sector: 'Culture & Ideas',
      focusTag: 'Secular History, Symbols & Living Traditions',
      tagline: 'Trace how Hinduism, Buddhism, Judaism, Christianity, Islam, Sikhism, and indigenous traditions developed across eras\u2014through history, art, and sacred architecture.',
      signalTitle: 'Sacred Architecture Pulse',
      signal: 'Studied through secular history and cultural literacy, world religions illuminate centuries of art, calendars, law, music, and architecture\u2014from stupas and temples to synagogues, cathedrals, mosques, and gurdwaras.',
      icon: 'sun',
      accent: '#FBBF24'
    },
    {
      id: 'history-of-theism',
      name: 'History of Spiritual Thought & Theism',
      codename: 'MYTHOS',
      sector: 'Culture & Ideas',
      focusTag: 'Animism, Polytheism, Monotheism & Humanism',
      tagline: 'Follow the secular historical arc of how humanity pictured the cosmos\u2014from prehistoric animism and temple pantheons to Axial Age ethics, monotheism, and modern secular thought.',
      signalTitle: 'Axial Age Echo',
      signal: 'Across tens of thousands of years, human ideas about the divine evolved alongside society itself\u2014from hunter-gatherer animism and bronze-age pantheons to ethical monotheism, non-theistic philosophies, and secular humanism.',
      icon: 'book-marked',
      accent: '#A78BFA'
    },
    {
      id: 'contemplative-traditions',
      name: 'Contemplative Traditions & Meaning',
      codename: 'LOTUS',
      sector: 'Culture & Ideas',
      focusTag: 'Mythology, Ritual & Inner Practice',
      tagline: 'Explore how meditation, pilgrimage, sacred music, Daoism, Stoicism, and mysticism shaped human psychology, literature, and community across cultures.',
      signalTitle: 'Stillness & Meaning Beacon',
      signal: 'Long before modern psychology, contemplative traditions\u2014from Buddhist mindfulness and Daoist harmony to Stoic journaling and Sufi poetry\u2014crafted practical habits for attention, resilience, and wonder.',
      icon: 'wind',
      accent: '#34D399'
    },
    {
      id: 'rhetoric-logic',
      name: 'Reading, Rhetoric & Logic',
      codename: 'LEXICON',
      sector: 'Culture & Ideas',
      focusTag: 'Argument, Evidence & Clear Voice',
      tagline: 'Dissect persuasive arguments, weigh evidence, spot fallacies, and craft compelling writing.',
      signalTitle: 'Clear Voice Beacon',
      signal: 'Rhetoric and logic give you X-ray vision for everyday speeches, ads, and debates\u2014helping you separate strong evidence from clever persuasion tricks and share your own ideas clearly.',
      icon: 'book-open-text',
      accent: '#F472B6'
    },
    {
      id: 'philosophy-ethics',
      name: 'Philosophy & Ethics',
      codename: 'SOPHIA',
      sector: 'Culture & Ideas',
      focusTag: 'Big Questions & First Principles',
      tagline: 'Test classic thought experiments, moral dilemmas, and clear reasoning from Socrates to AI.',
      signalTitle: 'First Principles Ping',
      signal: 'Philosophy explores the thrilling big questions beneath every other subject\u2014how we know what is true, what makes choices fair, and how humans should guide powerful inventions like AI.',
      icon: 'lightbulb',
      accent: '#FCD34D'
    },
    {
      id: 'us-gov-civics',
      name: 'Government & Civic Systems',
      codename: 'CAPITOL',
      sector: 'Culture & Ideas',
      focusTag: 'Constitutions, Law & Community',
      tagline: 'Explore checks and balances, federalism, civil rights, and how citizens shape public life.',
      signalTitle: 'Civic Compass Signal',
      signal: 'Civics reveals the living playbook of how communities turn disagreements into fair laws, protect individual liberties, and keep public power accountable to everyday citizens.',
      icon: 'scale',
      accent: '#FB7185'
    },

    // Arts, Mind & Making (6)
    {
      id: 'music-theory',
      name: 'Music Theory & Acoustics',
      codename: 'HARMONIA',
      sector: 'Arts, Mind & Making',
      focusTag: 'Rhythm, Harmony & Sound Waves',
      tagline: 'Hear and sculpt 3D intervals, chord geometry, overtones, and rhythm across global traditions.',
      signalTitle: 'Harmonic Resonance Ping',
      signal: 'Music theory turns sound into playable magic\u2014uncovering the crisp ratios behind soaring film scores, infectious rhythms, and why certain notes blend together like sunlight.',
      icon: 'music',
      accent: '#C084FC'
    },
    {
      id: 'visual-art-design',
      name: 'Visual Art & Spatial Design',
      codename: 'ATELIER',
      sector: 'Arts, Mind & Making',
      focusTag: 'Perspective, Color & Composition',
      tagline: 'Play with 3D vanishing points, light, color harmony, and timeless creative breakthroughs.',
      signalTitle: 'Perspective Grid Flash',
      signal: 'Visual art and spatial design unlock how human eyes read depth, shadow, and color\u2014letting illustrators, architects, and game artists turn a flat canvas into an unforgettable 3D world.',
      icon: 'paintbrush',
      accent: '#FB7185'
    },
    {
      id: 'psychology-mind',
      name: 'Psychology & How We Think',
      codename: 'SYNAPSE',
      sector: 'Arts, Mind & Making',
      focusTag: 'Memory, Perception & Habits',
      tagline: 'Uncover optical illusions, attention, cognitive shortcuts, and the science of learning itself.',
      signalTitle: 'Neural Spark Channel',
      signal: 'Psychology explores the most fascinating lab you\u2019ll ever own\u2014your own mind\u2014revealing how memory builds lasting skills, why illusions trick our eyes, and how tiny habits grow.',
      icon: 'brain',
      accent: '#A78BFA'
    },
    {
      id: 'economics-finance',
      name: 'Economics & Financial Literacy',
      codename: 'LEDGER',
      sector: 'Arts, Mind & Making',
      focusTag: 'Incentives, Markets & Compound Growth',
      tagline: 'Experiment with supply and demand, compound interest, trade-offs, and everyday financial savvy.',
      signalTitle: 'Compound Curve Relay',
      signal: 'Economics is the science of everyday choices, incentives, and trade-offs\u2014and understanding compound growth early in life is one of the quietest superpowers in the real world.',
      icon: 'coins',
      accent: '#FBBF24'
    },
    {
      id: 'entrepreneurship-business',
      name: 'Entrepreneurship & Business',
      codename: 'VENTURE',
      sector: 'Arts, Mind & Making',
      focusTag: 'Ideas, Strategy & Real-World Value',
      tagline: 'Build a venture from spark to launch\u2014balancing curiosity, customer needs, teamwork, and ethics.',
      signalTitle: 'Venture Spark Beacon',
      signal: 'Entrepreneurship turns empathy and creative curiosity into real products and services\u2014teaching you how to listen to real people, build scrappy prototypes, and create lasting value.',
      icon: 'briefcase',
      accent: '#34D399'
    },
    {
      id: 'engineering-architecture',
      name: 'Engineering & Architecture',
      codename: 'FOUNDATION',
      sector: 'Arts, Mind & Making',
      focusTag: 'Structures, Machines & Human Design',
      tagline: 'Stress-test 3D bridges, gears, solar microgrids, and human-centered inventions from blueprint up.',
      signalTitle: 'Structural Load Pulse',
      signal: 'Engineering and architecture blend physics, geometry, and human empathy to transform steel, timber, circuits, and sunlight into soaring bridges, clean microgrids, and inspiring spaces.',
      icon: 'drafting-compass',
      accent: '#38BDF8'
    }
  ];

  const GRADE_BRIEFS = {
    explorer: {
      summary: 'Story-first intuition, everyday analogies & Explorer Spark scaffolding',
      physics:
        'An orbit is just falling toward a planet while zooming sideways so fast that you keep missing the ground!',
      history:
        'Discover why ancient towns hugged muddy rivers and how extra food let people invent new jobs like pottery and building!'
    },
    voyager: {
      summary: 'Clear cause-and-effect, core models & 4-band offline Coach Nova',
      physics:
        'Too slow crashes, too fast escapes into deep space, and the sweet-spot speed traces a smooth circle.',
      history:
        'Trace the chain reaction from seasonal floodplain silt and gated irrigation canals to food surplus, job specialization, and urban states.'
    },
    navigator: {
      summary: 'High school mastery, deep conceptual links & 4-band offline Coach Nova',
      physics:
        'Gravity supplies centripetal force (GMm/r\u00b2 = mv\u00b2/r), fixing circular speed at v = \u221a(GM/r) and escape speed at \u221a2 \u00d7 v_circ.',
      history:
        'Analyze how hydraulic engineering in Mesopotamia, Egypt, the Indus, and Yellow River valleys created both agricultural surplus and centralized governance.'
    },
    scholar: {
      summary: 'Deep analytical synthesis, primary evidence & optional 5th Scholar Extension (+25 \u2726)',
      physics:
        'Specific orbital energy \u03b5 = v\u00b2/2 \u2212 GM/r separates bound ellipses (\u03b5 < 0, eccentricity e < 1) from parabolic/hyperbolic escape (\u03b5 \u2265 0).',
      history:
        'Evaluate environmental determinism versus human agency: how managing unpredictable floods (Tigris-Euphrates vs. Nile) shaped institutional authority and early urban stratification.'
    }
  };

  /* ==========================================================================
     2. Uniform 1.8px Stroke Inline SVG Icon Registry (Zero Emoji UI Chrome)
     ========================================================================== */
  const ICON_PATHS = {
    'trending-up': '<polyline points="22 7 13.5 15.5 8.5 10.5 2 17" /><polyline points="16 7 22 7 22 13" />',
    compass: '<circle cx="12" cy="12" r="10" /><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />',
    orbit: '<circle cx="12" cy="12" r="3" /><circle cx="19" cy="5" r="2" /><circle cx="5" cy="19" r="2" /><path d="M10.4 21.9a10 10 0 0 0 9.941-15.416" /><path d="M13.5 2.1a10 10 0 0 0-9.841 15.416" />',
    'chart-column': '<path d="M3 3v16a2 2 0 0 0 2 2h16" /><path d="M18 17V9" /><path d="M13 17V5" /><path d="M8 17v-3" />',
    binary: '<rect x="14" y="14" width="4" height="6" rx="2" /><rect x="6" y="4" width="4" height="6" rx="2" /><path d="M6 20h4" /><path d="M14 10h4" /><path d="M6 14h2v6" /><path d="M14 4h2v6" />',
    'flask-conical': '<path d="M10 2v7.527a2 2 0 0 1-.211.896L4.72 20.55a1 1 0 0 0 .9 1.45h12.76a1 1 0 0 0 .9-1.45l-5.069-10.127A2 2 0 0 1 14 9.527V2" /><path d="M8.5 2h7" /><path d="M7 16h10" />',
    dna: '<path d="m10 16 1.5 1.5" /><path d="m14 8-1.5-1.5" /><path d="M15 2c-1.798 1.998-2.518 3.995-2.807 5.993" /><path d="m16.5 10.5 1 1" /><path d="m17 6-2.891-2.891" /><path d="M2 15c6.667-6 13.333 0 20-6" /><path d="m20 9 .891.891" /><path d="M3.109 14.109 4 15" /><path d="m6.5 12.5 1 1" /><path d="m7 18 2.891 2.891" /><path d="M9 22c1.798-1.998 2.518-3.995 2.807-5.993" />',
    telescope: '<path d="m10.065 12.493-6.18 1.318a.934.934 0 0 1-1.108-.702l-.537-2.15a1.07 1.07 0 0 1 .691-1.265l13.504-4.44" /><path d="m13.56 11.747 4.332-.924" /><path d="m16 21-3.105-6.21" /><path d="M16.485 5.94a2 2 0 0 1 1.455-2.425l1.09-.272a1 1 0 0 1 1.212.727l1.515 6.06a1 1 0 0 1-.727 1.213l-1.09.272a2 2 0 0 1-2.425-1.455z" /><path d="m6.158 8.633 1.114 4.456" /><path d="m8 21 3.105-6.21" /><circle cx="12" cy="13" r="2" />',
    mountain: '<path d="m8 3 4 8 5-5 5 15H2L8 3z" />',
    languages: '<path d="m5 8 6 6" /><path d="m4 14 6-6 2-3" /><path d="M2 5h12" /><path d="M7 2h1" /><path d="m22 22-5-10-5 10" /><path d="M14 18h6" />',
    'message-circle': '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />',
    'scroll-text': '<path d="M15 12h-5" /><path d="M15 8h-5" /><path d="M19 17V5a2 2 0 0 0-2-2H4" /><path d="M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3" />',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" />',
    sun: '<circle cx="12" cy="12" r="4" /><path d="M12 2v2" /><path d="M12 20v2" /><path d="m4.93 4.93 1.41 1.41" /><path d="m17.66 17.66 1.41 1.41" /><path d="M2 12h2" /><path d="M20 12h2" /><path d="m6.34 17.66-1.41 1.41" /><path d="m19.07 4.93-1.41 1.41" />',
    'book-marked': '<path d="M10 2v8l3-3 3 3V2" /><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />',
    wind: '<path d="M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2" /><path d="M9.6 4.6A2 2 0 1 1 11 8H2" /><path d="M12.6 19.4A2 2 0 1 0 14 16H2" />',
    'book-open-text': '<path d="M12 7v14" /><path d="M16 12h2" /><path d="M16 8h2" /><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z" /><path d="M6 12h2" /><path d="M6 8h2" />',
    lightbulb: '<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" /><path d="M9 18h6" /><path d="M10 22h4" />',
    scale: '<path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" /><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" /><path d="M7 21h10" /><path d="M12 3v18" /><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2" />',
    music: '<path d="M9 18V5l12-2v13" /><circle cx="6" cy="18" r="3" /><circle cx="18" cy="16" r="3" />',
    paintbrush: '<path d="m14.622 17.897-10.68-2.913" /><path d="M18.376 2.622a1 1 0 1 1 3.002 3.002L17.36 9.643a.5.5 0 0 0 0 .707l.944.944a2.41 2.41 0 0 1 0 3.408l-.944.944a.5.5 0 0 1-.707 0L8.354 7.348a.5.5 0 0 1 0-.707l.944-.944a2.41 2.41 0 0 1 3.408 0l.944.944a.5.5 0 0 0 .707 0z" /><path d="M9 8c-1.804 2.71-3.97 3.46-6.583 3.948a.507.507 0 0 0-.302.819l7.32 8.883a1 1 0 0 0 1.185.204C12.735 20.405 16 16.792 16 15" />',
    brain: '<path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z" /><path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z" /><path d="M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4" />',
    coins: '<circle cx="8" cy="8" r="6" /><path d="M18.09 10.37A6 6 0 1 1 10.34 18" /><path d="M7 6h1v4" /><path d="m16.71 13.88.7.71-2.82 2.82" />',
    briefcase: '<path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" /><rect width="20" height="14" x="2" y="6" rx="2" />',
    'drafting-compass': '<path d="m12.99 6.74 1.93 3.44" /><path d="M19.136 12a10 10 0 0 1-14.271 0" /><path d="m21 21-2.16-3.84" /><path d="m3 21 8.02-14.26" /><circle cx="12" cy="5" r="2" />',
    radar: '<path d="M19.07 4.93A10 10 0 0 0 6.99 3.34" /><path d="M4 6h.01" /><path d="M2.29 9.62A10 10 0 1 0 21.31 8.35" /><path d="M16.24 7.76A6 6 0 1 0 8.23 16.67" /><circle cx="12" cy="12" r="2" /><path d="m13.41 10.59 5.66-5.66" />',
    radio: '<path d="M4.9 19.1C1 15.2 1 8.8 4.9 4.9" /><path d="M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5" /><circle cx="12" cy="12" r="2" /><path d="M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5" /><path d="M19.1 4.9C23 8.8 23 15.1 19.1 19" />',
    check: '<polyline points="20 6 9 17 4 12" />'
  };

  function makeIconSvg(name) {
    const inner = ICON_PATHS[name] || ICON_PATHS.orbit;
    return (
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" ' +
      'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      inner +
      '</svg>'
    );
  }

  /* ==========================================================================
     3. Interactive Cosmic Live Device Preview (2D-Projected 3D Orbital Canvas)
     ========================================================================== */
  function initHeroOrbitCanvas() {
    const canvas = document.getElementById('heroOrbitCanvas');
    const phoneScreen = document.getElementById('heroPhoneScreen');
    if (!canvas || !canvas.getContext) return;

    const ctx = canvas.getContext('2d');
    const reducedMotionQuery = window.matchMedia
      ? window.matchMedia('(prefers-reduced-motion: reduce)')
      : { matches: false };

    let reducedMotion = !!reducedMotionQuery.matches;
    if (reducedMotionQuery.addEventListener) {
      reducedMotionQuery.addEventListener('change', function (e) {
        reducedMotion = !!e.matches;
        if (reducedMotion) {
          stopLoop();
          renderFrame(simTime);
        } else {
          startLoop();
        }
      });
    }

    // Active spotlight system ('physics' | 'history')
    let activeSystem = 'physics';
    let boostVelocity = 0;

    // Camera Euler tilt (radians) with smooth spring easing
    const camera = {
      pitch: 0.42,
      yaw: -0.22,
      targetPitch: 0.42,
      targetYaw: -0.22,
      basePitch: 0.42,
      baseYaw: -0.22
    };

    let dragging = false;
    let lastPointerX = 0;
    let lastPointerY = 0;

    // Deterministic cosmic starfield
    const stars = [];
    for (let i = 0; i < 74; i += 1) {
      const seed = (i + 1) * 16807 % 2147483647;
      const sx = ((seed * 37) % 1000) / 1000;
      const sy = ((seed * 91 + i * 173) % 1000) / 1000;
      const depth = 0.35 + ((seed % 65) / 100);
      stars.push({
        x: sx,
        y: sy,
        r: 0.55 + (i % 3) * 0.42,
        depth: depth,
        phase: (i * 0.73) % (Math.PI * 2),
        tint: i % 5 === 0 ? '#7DD3FC' : i % 7 === 0 ? '#FDE68A' : '#E2E8F0'
      });
    }

    // Three luminous tilted orbital tracks matching Nova Quest's emblem geometry
    const ORBITS = [
      {
        id: 'physics',
        rx: 94,
        ry: 94,
        tiltX: 0.32,
        tiltZ: -0.49, // ~ -28 deg
        color: '#38BDF8',
        speed: 0.48,
        phase: 0.55
      },
      {
        id: 'history',
        rx: 120,
        ry: 120,
        tiltX: -0.24,
        tiltZ: 0.59, // ~ +34 deg
        color: '#F59E0B',
        speed: -0.34,
        phase: 2.45
      },
      {
        id: 'frontier',
        rx: 142,
        ry: 132,
        tiltX: 1.02,
        tiltZ: 0.14,
        color: '#A78BFA',
        speed: 0.23,
        phase: 4.15
      }
    ];

    const rocketTrail = [];
    const MAX_TRAIL = 26;

    let width = 268;
    let height = 488;
    let dpr = 1;
    let simTime = 1.65; // Iconic initial composition frame
    let lastTimestamp = 0;
    let rafId = 0;
    let isVisible = true;

    function resizeCanvas() {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      renderFrame(simTime);
    }

    // 3D rotation helpers
    function rotatePoint(p, pitch, yaw) {
      // Yaw around Y
      const cy = Math.cos(yaw);
      const sy = Math.sin(yaw);
      const x1 = p.x * cy + p.z * sy;
      const z1 = -p.x * sy + p.z * cy;
      // Pitch around X
      const cx = Math.cos(pitch);
      const sx = Math.sin(pitch);
      const y2 = p.y * cx - z1 * sx;
      const z2 = p.y * sx + z1 * cx;
      return { x: x1, y: y2, z: z2 };
    }

    function orbitLocalToWorld(orbit, angle) {
      const lx = Math.cos(angle) * orbit.rx;
      const lz = Math.sin(angle) * orbit.ry;
      // Tilt around X
      const cx = Math.cos(orbit.tiltX);
      const sx = Math.sin(orbit.tiltX);
      const y1 = -lz * sx;
      const z1 = lz * cx;
      // Tilt around Z
      const cz = Math.cos(orbit.tiltZ);
      const sz = Math.sin(orbit.tiltZ);
      return {
        x: lx * cz - y1 * sz,
        y: lx * sz + y1 * cz,
        z: z1
      };
    }

    function project3D(p, cx, cy, scaleFactor) {
      const fov = 440;
      const dist = fov + p.z;
      const scale = (fov / Math.max(dist, 80)) * scaleFactor;
      return {
        x: cx + p.x * scale,
        y: cy + p.y * scale,
        z: p.z,
        scale: scale
      };
    }

    function getRocketWorldPos(t) {
      // Graceful figure-8 / inclined sweeping explorer orbit
      const a = t * 0.92;
      const r = 104;
      return {
        x: Math.cos(a) * r,
        y: Math.sin(a * 2) * 34 - 6,
        z: Math.sin(a) * r * 0.88
      };
    }

    function drawOrbitTrack(orbit, cx, cy, scaleFactor, pass) {
      const segments = 68;
      const isHighlighted =
        (activeSystem === 'physics' && orbit.id === 'physics') ||
        (activeSystem === 'history' && orbit.id === 'history');

      ctx.lineWidth = isHighlighted ? 1.85 : 1.15;
      ctx.beginPath();
      let drawing = false;

      for (let i = 0; i <= segments; i += 1) {
        const angle = (i / segments) * Math.PI * 2;
        const wp = orbitLocalToWorld(orbit, angle);
        const rp = rotatePoint(wp, camera.pitch, camera.yaw);
        const inPass = pass === 'back' ? rp.z >= -4 : rp.z <= 4;

        if (inPass) {
          const proj = project3D(rp, cx, cy, scaleFactor);
          if (!drawing) {
            ctx.moveTo(proj.x, proj.y);
            drawing = true;
          } else {
            ctx.lineTo(proj.x, proj.y);
          }
        } else {
          drawing = false;
        }
      }

      ctx.strokeStyle = orbit.color;
      ctx.globalAlpha = pass === 'back' ? (isHighlighted ? 0.34 : 0.18) : (isHighlighted ? 0.78 : 0.42);
      ctx.stroke();
      ctx.globalAlpha = 1;
    }

    function drawNovaSun(cx, cy, scaleFactor, t) {
      const pulse = 1 + Math.sin(t * 2.1) * 0.035;
      const sunRadius = 21 * scaleFactor * pulse;

      // Soft warm corona
      const glow = ctx.createRadialGradient(cx, cy, sunRadius * 0.15, cx, cy, sunRadius * 3.1);
      glow.addColorStop(0, 'rgba(254, 243, 199, 0.95)');
      glow.addColorStop(0.26, 'rgba(252, 211, 77, 0.72)');
      glow.addColorStop(0.58, 'rgba(245, 158, 11, 0.2)');
      glow.addColorStop(1, 'rgba(245, 158, 11, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(cx, cy, sunRadius * 3.1, 0, Math.PI * 2);
      ctx.fill();

      // Sun sphere core
      const coreGrad = ctx.createRadialGradient(
        cx - sunRadius * 0.28,
        cy - sunRadius * 0.28,
        sunRadius * 0.1,
        cx,
        cy,
        sunRadius
      );
      coreGrad.addColorStop(0, '#FFFFFF');
      coreGrad.addColorStop(0.45, '#FDE68A');
      coreGrad.addColorStop(1, '#F59E0B');
      ctx.fillStyle = coreGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, sunRadius, 0, Math.PI * 2);
      ctx.fill();

      // Crisp 4-point Nova Star emblem sparkle
      const starR = sunRadius * 0.72;
      const innerR = starR * 0.28;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';
      ctx.beginPath();
      ctx.moveTo(0, -starR);
      ctx.lineTo(innerR, -innerR);
      ctx.lineTo(starR, 0);
      ctx.lineTo(innerR, innerR);
      ctx.lineTo(0, starR);
      ctx.lineTo(-innerR, innerR);
      ctx.lineTo(-starR, 0);
      ctx.lineTo(-innerR, -innerR);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    function drawPhysicsPlanet(proj, t) {
      const focusBoost = activeSystem === 'physics' ? 1.18 : 0.96;
      const r = 13.5 * proj.scale * focusBoost;

      // Subtle atmospheric halo
      const halo = ctx.createRadialGradient(proj.x, proj.y, r * 0.5, proj.x, proj.y, r * 2.1);
      halo.addColorStop(0, 'rgba(56, 189, 248, 0.34)');
      halo.addColorStop(1, 'rgba(56, 189, 248, 0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(proj.x, proj.y, r * 2.1, 0, Math.PI * 2);
      ctx.fill();

      // Back half of planetary ring
      ctx.save();
      ctx.translate(proj.x, proj.y);
      ctx.rotate(-0.38);
      ctx.strokeStyle = 'rgba(125, 211, 252, 0.62)';
      ctx.lineWidth = Math.max(1.5, 2.2 * proj.scale);
      ctx.beginPath();
      ctx.ellipse(0, 0, r * 1.92, r * 0.52, 0, Math.PI, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Planet body
      const grad = ctx.createRadialGradient(
        proj.x - r * 0.35,
        proj.y - r * 0.35,
        r * 0.12,
        proj.x,
        proj.y,
        r
      );
      grad.addColorStop(0, '#E0F2FE');
      grad.addColorStop(0.42, '#38BDF8');
      grad.addColorStop(1, '#0C4A6E');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(proj.x, proj.y, r, 0, Math.PI * 2);
      ctx.fill();

      // Front half of planetary ring
      ctx.save();
      ctx.translate(proj.x, proj.y);
      ctx.rotate(-0.38);
      ctx.strokeStyle = 'rgba(186, 230, 253, 0.88)';
      ctx.lineWidth = Math.max(1.6, 2.3 * proj.scale);
      ctx.beginPath();
      ctx.ellipse(0, 0, r * 1.92, r * 0.52, 0, 0, Math.PI);
      ctx.stroke();
      ctx.restore();

      // Tiny orbiting cyan moon
      const ma = t * 2.4;
      const mx = proj.x + Math.cos(ma) * r * 2.15;
      const my = proj.y + Math.sin(ma) * r * 0.9;
      ctx.fillStyle = '#F8FAFC';
      ctx.beginPath();
      ctx.arc(mx, my, Math.max(1.8, 2.4 * proj.scale), 0, Math.PI * 2);
      ctx.fill();
    }

    function drawHistoryPlanet(proj, t) {
      const focusBoost = activeSystem === 'history' ? 1.18 : 0.96;
      const r = 13 * proj.scale * focusBoost;

      // Warm golden-emerald atmosphere
      const halo = ctx.createRadialGradient(proj.x, proj.y, r * 0.5, proj.x, proj.y, r * 2.1);
      halo.addColorStop(0, 'rgba(245, 158, 11, 0.32)');
      halo.addColorStop(1, 'rgba(245, 158, 11, 0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(proj.x, proj.y, r * 2.1, 0, Math.PI * 2);
      ctx.fill();

      // Globe body (amber + emerald continents feel)
      const grad = ctx.createRadialGradient(
        proj.x - r * 0.32,
        proj.y - r * 0.35,
        r * 0.15,
        proj.x,
        proj.y,
        r
      );
      grad.addColorStop(0, '#FEF3C7');
      grad.addColorStop(0.45, '#F59E0B');
      grad.addColorStop(0.82, '#0F766E');
      grad.addColorStop(1, '#112A2E');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(proj.x, proj.y, r, 0, Math.PI * 2);
      ctx.fill();

      // Subtle brass astrolabe meridian arc
      ctx.save();
      ctx.translate(proj.x, proj.y);
      ctx.strokeStyle = 'rgba(254, 243, 199, 0.52)';
      ctx.lineWidth = Math.max(1, 1.2 * proj.scale);
      ctx.beginPath();
      ctx.ellipse(0, 0, r * 0.52, r * 0.98, 0.25, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Tiny orbiting emerald moon
      const ma = -t * 1.9 + 1.2;
      const mx = proj.x + Math.cos(ma) * r * 1.95;
      const my = proj.y + Math.sin(ma) * r * 1.05;
      ctx.fillStyle = '#34D399';
      ctx.beginPath();
      ctx.arc(mx, my, Math.max(1.8, 2.3 * proj.scale), 0, Math.PI * 2);
      ctx.fill();
    }

    function drawFrontierMoon(proj) {
      const r = 7.4 * proj.scale;
      const grad = ctx.createRadialGradient(
        proj.x - r * 0.3,
        proj.y - r * 0.3,
        r * 0.1,
        proj.x,
        proj.y,
        r
      );
      grad.addColorStop(0, '#F3E8FF');
      grad.addColorStop(0.55, '#A78BFA');
      grad.addColorStop(1, '#3B1E72');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(proj.x, proj.y, r, 0, Math.PI * 2);
      ctx.fill();
    }

    function drawExplorerRocket(proj, headingAngle) {
      const s = proj.scale;
      ctx.save();
      ctx.translate(proj.x, proj.y);
      ctx.rotate(headingAngle);

      // Engine thruster plume
      const flameLen = (8 + boostVelocity * 7) * s;
      const flameGrad = ctx.createLinearGradient(-5 * s, 0, -(5 * s + flameLen), 0);
      flameGrad.addColorStop(0, '#FEF08A');
      flameGrad.addColorStop(0.5, '#38BDF8');
      flameGrad.addColorStop(1, 'rgba(56, 189, 248, 0)');
      ctx.fillStyle = flameGrad;
      ctx.beginPath();
      ctx.moveTo(-4.5 * s, -2.1 * s);
      ctx.lineTo(-(5 * s + flameLen), 0);
      ctx.lineTo(-4.5 * s, 2.1 * s);
      ctx.closePath();
      ctx.fill();

      // Fins
      ctx.fillStyle = '#38BDF8';
      ctx.beginPath();
      ctx.moveTo(-4.5 * s, -2.6 * s);
      ctx.lineTo(-7.2 * s, -5.2 * s);
      ctx.lineTo(-1.2 * s, -2.6 * s);
      ctx.closePath();
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(-4.5 * s, 2.6 * s);
      ctx.lineTo(-7.2 * s, 5.2 * s);
      ctx.lineTo(-1.2 * s, 2.6 * s);
      ctx.closePath();
      ctx.fill();

      // Sleek hull
      ctx.fillStyle = '#F8FAFC';
      ctx.beginPath();
      ctx.moveTo(8.5 * s, 0);
      ctx.quadraticCurveTo(3.5 * s, -3.4 * s, -5 * s, -2.6 * s);
      ctx.lineTo(-5 * s, 2.6 * s);
      ctx.quadraticCurveTo(3.5 * s, 3.4 * s, 8.5 * s, 0);
      ctx.closePath();
      ctx.fill();

      // Porthole window
      ctx.fillStyle = '#0B1020';
      ctx.beginPath();
      ctx.arc(1.8 * s, 0, 1.55 * s, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#38BDF8';
      ctx.beginPath();
      ctx.arc(2.0 * s, -0.25 * s, 0.75 * s, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    }

    function renderFrame(t) {
      ctx.clearRect(0, 0, width, height);

      // Deep space background gradient
      const bg = ctx.createRadialGradient(
        width * 0.5,
        height * 0.38,
        14,
        width * 0.5,
        height * 0.44,
        height * 0.72
      );
      bg.addColorStop(0, activeSystem === 'physics' ? '#132243' : '#261C14');
      bg.addColorStop(0.55, '#090F20');
      bg.addColorStop(1, '#050811');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, width, height);

      // Subtle parallax starfield
      for (let i = 0; i < stars.length; i += 1) {
        const st = stars[i];
        const px = ((st.x * width + camera.yaw * 22 * st.depth) % width + width) % width;
        const py = ((st.y * height + camera.pitch * 18 * st.depth) % height + height) % height;
        const twinkle = 0.42 + 0.48 * Math.sin(t * 1.4 + st.phase);
        ctx.globalAlpha = twinkle;
        ctx.fillStyle = st.tint;
        ctx.beginPath();
        ctx.arc(px, py, st.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      const cx = width * 0.5;
      const cy = height * 0.41;
      const scaleFactor = Math.min(width / 295, 1.04);

      // 1) Draw back half of orbital tracks (behind sun)
      for (let i = 0; i < ORBITS.length; i += 1) {
        drawOrbitTrack(ORBITS[i], cx, cy, scaleFactor, 'back');
      }

      // Compute bodies for genuine Z-sorting (back to front)
      const entities = [];

      // Sun at center z = 0
      entities.push({ kind: 'sun', z: 0 });

      for (let i = 0; i < ORBITS.length; i += 1) {
        const orb = ORBITS[i];
        const angle = orb.phase + t * orb.speed;
        const wp = orbitLocalToWorld(orb, angle);
        const rp = rotatePoint(wp, camera.pitch, camera.yaw);
        const proj = project3D(rp, cx, cy, scaleFactor);
        entities.push({ kind: orb.id, z: rp.z, proj: proj });
      }

      // Rocket position + slight lookahead for tangent heading
      const rNow = getRocketWorldPos(t);
      const rNext = getRocketWorldPos(t + 0.045);
      const rNowRot = rotatePoint(rNow, camera.pitch, camera.yaw);
      const rNextRot = rotatePoint(rNext, camera.pitch, camera.yaw);
      const rProj = project3D(rNowRot, cx, cy, scaleFactor);
      const rNextProj = project3D(rNextRot, cx, cy, scaleFactor);
      const rocketHeading = Math.atan2(rNextProj.y - rProj.y, rNextProj.x - rProj.x);

      // Build rocket luminous trail points
      rocketTrail.push({ x: rNow.x, y: rNow.y, z: rNow.z });
      if (rocketTrail.length > MAX_TRAIL) {
        rocketTrail.shift();
      }

      entities.push({ kind: 'rocket', z: rNowRot.z, proj: rProj, heading: rocketHeading });

      // Sort farthest (lowest z if camera looks toward -z? Wait: larger z is farther in fov + z)
      // In project3D, dist = fov + p.z, so LARGER z is FARTHER away! Sort descending z.
      entities.sort(function (a, b) {
        return b.z - a.z;
      });

      // Draw rocket trail gently before foreground entities
      if (rocketTrail.length > 2) {
        for (let i = 1; i < rocketTrail.length; i += 1) {
          const p0 = project3D(rotatePoint(rocketTrail[i - 1], camera.pitch, camera.yaw), cx, cy, scaleFactor);
          const p1 = project3D(rotatePoint(rocketTrail[i], camera.pitch, camera.yaw), cx, cy, scaleFactor);
          const alpha = (i / rocketTrail.length) * 0.45;
          ctx.strokeStyle = activeSystem === 'physics' ? 'rgba(56, 189, 248, ' + alpha + ')' : 'rgba(252, 211, 77, ' + alpha + ')';
          ctx.lineWidth = Math.max(1, (i / rocketTrail.length) * 2.2 * scaleFactor);
          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p1.x, p1.y);
          ctx.stroke();
        }
      }

      // Draw Z-sorted bodies (sun + planets + rocket)
      for (let i = 0; i < entities.length; i += 1) {
        const item = entities[i];
        if (item.kind === 'sun') {
          drawNovaSun(cx, cy, scaleFactor, t);
          // Front half of tracks drawn right after sun
          for (let j = 0; j < ORBITS.length; j += 1) {
            drawOrbitTrack(ORBITS[j], cx, cy, scaleFactor, 'front');
          }
        } else if (item.kind === 'physics') {
          drawPhysicsPlanet(item.proj, t);
        } else if (item.kind === 'history') {
          drawHistoryPlanet(item.proj, t);
        } else if (item.kind === 'frontier') {
          drawFrontierMoon(item.proj);
        } else if (item.kind === 'rocket') {
          drawExplorerRocket(item.proj, item.heading);
        }
      }
    }

    function step(timestamp) {
      if (!isVisible || document.hidden || reducedMotion) {
        rafId = 0;
        return;
      }
      if (!lastTimestamp) lastTimestamp = timestamp;
      const dt = Math.min((timestamp - lastTimestamp) / 1000, 0.05);
      lastTimestamp = timestamp;

      simTime += dt * (1 + boostVelocity * 1.9);
      boostVelocity *= Math.pow(0.08, dt);
      if (boostVelocity < 0.005) boostVelocity = 0;

      // Smooth exponential camera damping
      const lerp = 1 - Math.exp(-dt * 7.5);
      camera.pitch += (camera.targetPitch - camera.pitch) * lerp;
      camera.yaw += (camera.targetYaw - camera.yaw) * lerp;

      renderFrame(simTime);
      rafId = window.requestAnimationFrame(step);
    }

    function startLoop() {
      if (reducedMotion || rafId || !isVisible || document.hidden) return;
      lastTimestamp = 0;
      rafId = window.requestAnimationFrame(step);
    }

    function stopLoop() {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    }

    // Hover & drag tilt controls
    canvas.addEventListener('pointerdown', function (e) {
      dragging = true;
      lastPointerX = e.clientX;
      lastPointerY = e.clientY;
      if (canvas.setPointerCapture) {
        try {
          canvas.setPointerCapture(e.pointerId);
        } catch (_err) {
          /* ignore */
        }
      }
    });

    canvas.addEventListener('pointermove', function (e) {
      if (dragging) {
        const dx = e.clientX - lastPointerX;
        const dy = e.clientY - lastPointerY;
        lastPointerX = e.clientX;
        lastPointerY = e.clientY;
        camera.targetYaw = Math.max(-1.1, Math.min(1.1, camera.targetYaw + dx * 0.011));
        camera.targetPitch = Math.max(-0.55, Math.min(1.15, camera.targetPitch + dy * 0.009));
        if (reducedMotion) {
          camera.pitch = camera.targetPitch;
          camera.yaw = camera.targetYaw;
          renderFrame(simTime);
        }
      } else if (e.pointerType === 'mouse' && phoneScreen) {
        const rect = phoneScreen.getBoundingClientRect();
        const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
        camera.targetYaw = camera.baseYaw + nx * 0.28;
        camera.targetPitch = camera.basePitch + ny * 0.22;
      }
    });

    function endDrag() {
      dragging = false;
    }

    canvas.addEventListener('pointerup', endDrag);
    canvas.addEventListener('pointercancel', endDrag);

    if (phoneScreen) {
      phoneScreen.addEventListener('pointerleave', function () {
        if (!dragging) {
          camera.targetPitch = camera.basePitch;
          camera.targetYaw = camera.baseYaw;
        }
      });
    }

    // Simulated Star System toggle pills inside phone preview
    const systemPills = document.querySelectorAll('.phone-system-pill');
    const nameEl = document.getElementById('previewSystemName');
    const codeEl = document.getElementById('previewSystemCode');

    function setPreviewSystem(sys) {
      activeSystem = sys === 'history' ? 'history' : 'physics';
      boostVelocity = 1.05;
      rocketTrail.length = 0;

      for (let i = 0; i < systemPills.length; i += 1) {
        const pill = systemPills[i];
        pill.setAttribute('aria-pressed', pill.getAttribute('data-system') === activeSystem ? 'true' : 'false');
      }

      if (nameEl) {
        nameEl.textContent = activeSystem === 'history' ? 'World History System' : 'Physics Star System';
      }
      if (codeEl) {
        codeEl.textContent = activeSystem === 'history' ? 'CHRONOS' : 'KINETIC';
        codeEl.setAttribute('data-system', activeSystem);
      }

      if (reducedMotion) {
        renderFrame(simTime);
      }
    }

    for (let i = 0; i < systemPills.length; i += 1) {
      systemPills[i].addEventListener('click', function () {
        setPreviewSystem(this.getAttribute('data-system'));
      });
    }

    const previewStartBtn = document.getElementById('previewStartBtn');
    if (previewStartBtn) {
      previewStartBtn.addEventListener('click', function () {
        boostVelocity = 1.6;
        const galaxyEl = document.getElementById('galaxy');
        if (galaxyEl) {
          galaxyEl.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
        }
      });
    }

    // Eco visibility pause (IntersectionObserver + tab visibility)
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        function (entries) {
          const entry = entries[0];
          isVisible = !!(entry && entry.isIntersecting);
          if (isVisible) {
            startLoop();
          } else {
            stopLoop();
          }
        },
        { threshold: 0.05 }
      );
      observer.observe(canvas);
    }

    document.addEventListener('visibilitychange', function () {
      if (document.hidden) {
        stopLoop();
      } else {
        startLoop();
      }
    });

    if ('ResizeObserver' in window) {
      const ro = new ResizeObserver(resizeCanvas);
      ro.observe(canvas);
    } else {
      window.addEventListener('resize', resizeCanvas);
    }

    // Pre-populate a short trail so even a static reduced-motion frame looks graceful
    for (let k = 8; k >= 1; k -= 1) {
      rocketTrail.push(getRocketWorldPos(simTime - k * 0.035));
    }

    resizeCanvas();
    if (!reducedMotion) {
      startLoop();
    }
  }

  /* ==========================================================================
     4. Uncharted Deep Space (28 Star Systems) Explorer + Probe Dispatch
     ========================================================================== */
  function initUnchartedExplorer() {
    const grid = document.getElementById('unchartedGrid');
    const tabsWrap = document.getElementById('sectorTabs');
    const probeCounterText = document.getElementById('probeCounterText');
    if (!grid || !tabsWrap) return;

    const STORAGE_KEY = 'nova_quest_docs_probes_v1';
    let probed = {};

    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed === 'object') probed = parsed;
      }
    } catch (_err) {
      /* private browsing fallback */
    }

    let activeSector = 'All';

    function saveProbes() {
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(probed));
      } catch (_err) {
        /* ignore */
      }
    }

    function updateProbeCounter() {
      if (!probeCounterText) return;
      const count = Object.keys(probed).filter(function (id) {
        return !!probed[id];
      }).length;
      probeCounterText.textContent = count + ' / ' + UNCHARTED_SYSTEMS.length + ' probes dispatched';
    }

    function createSignalEl(sys) {
      const box = document.createElement('div');
      box.className = 'radar-signal';
      box.innerHTML =
        '<div class="radar-signal-head">' +
          makeIconSvg('radio') +
          '<span>Incoming Signal</span>' +
        '</div>' +
        '<div class="radar-signal-title"></div>' +
        '<p class="radar-signal-text"></p>';
      box.querySelector('.radar-signal-title').textContent = sys.signalTitle || (sys.name + ' Signal');
      box.querySelector('.radar-signal-text').textContent = sys.signal || sys.tagline;
      return box;
    }

    function renderGrid() {
      const items =
        activeSector === 'All'
          ? UNCHARTED_SYSTEMS
          : UNCHARTED_SYSTEMS.filter(function (s) {
              return s.sector === activeSector;
            });

      const fragment = document.createDocumentFragment();

      for (let i = 0; i < items.length; i += 1) {
        const sys = items[i];
        const isProbed = !!probed[sys.id];

        const cell = document.createElement('article');
        cell.className = 'radar-cell';
        cell.setAttribute('data-sys-id', sys.id);
        cell.style.setProperty('--cell-accent', sys.accent);

        cell.innerHTML =
          '<div class="radar-cell-top">' +
            '<div class="radar-identity">' +
              '<span class="radar-icon">' + makeIconSvg(sys.icon) + '</span>' +
              '<div>' +
                '<div class="radar-name"></div>' +
                '<div class="radar-meta">' +
                  '<span class="radar-codename"></span>' +
                  '<span class="radar-focus"></span>' +
                '</div>' +
              '</div>' +
            '</div>' +
            '<button type="button" class="probe-btn" data-probe-id="' + sys.id + '" aria-pressed="' + (isProbed ? 'true' : 'false') + '">' +
              makeIconSvg(isProbed ? 'check' : 'radar') +
              '<span>' + (isProbed ? 'Probed' : 'Send Probe') + '</span>' +
            '</button>' +
          '</div>' +
          '<p class="radar-tagline"></p>';

        cell.querySelector('.radar-name').textContent = sys.name;
        cell.querySelector('.radar-codename').textContent = sys.codename;
        cell.querySelector('.radar-focus').textContent = sys.focusTag;
        cell.querySelector('.radar-tagline').textContent = sys.tagline;

        if (isProbed) {
          cell.appendChild(createSignalEl(sys));
        }

        fragment.appendChild(cell);
      }

      grid.innerHTML = '';
      grid.appendChild(fragment);
      updateProbeCounter();
    }

    grid.addEventListener('click', function (e) {
      const btn = e.target.closest('.probe-btn');
      if (!btn) return;
      const id = btn.getAttribute('data-probe-id');
      if (!id) return;
      const sys = UNCHARTED_SYSTEMS.find(function (item) {
        return item.id === id;
      });
      if (!sys) return;

      probed[id] = !probed[id];
      if (!probed[id]) delete probed[id];
      saveProbes();

      const active = !!probed[id];
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      btn.innerHTML = makeIconSvg(active ? 'check' : 'radar') + '<span>' + (active ? 'Probed' : 'Send Probe') + '</span>';

      const cell = btn.closest('.radar-cell');
      if (cell) {
        const existingSignal = cell.querySelector('.radar-signal');
        if (active && !existingSignal) {
          cell.appendChild(createSignalEl(sys));
        } else if (!active && existingSignal) {
          existingSignal.parentNode.removeChild(existingSignal);
        }
      }

      updateProbeCounter();
    });

    const tabButtons = Array.prototype.slice.call(tabsWrap.querySelectorAll('.sector-tab'));

    function selectSector(sector) {
      activeSector = sector;
      for (let i = 0; i < tabButtons.length; i += 1) {
        const isCurrent = tabButtons[i].getAttribute('data-sector') === sector;
        tabButtons[i].setAttribute('aria-selected', isCurrent ? 'true' : 'false');
      }
      renderGrid();
    }

    tabsWrap.addEventListener('click', function (e) {
      const btn = e.target.closest('.sector-tab');
      if (!btn) return;
      selectSector(btn.getAttribute('data-sector') || 'All');
    });

    tabsWrap.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      const idx = tabButtons.indexOf(document.activeElement);
      if (idx === -1) return;
      e.preventDefault();
      const nextIdx = (idx + (e.key === 'ArrowRight' ? 1 : -1) + tabButtons.length) % tabButtons.length;
      tabButtons[nextIdx].focus();
      selectSector(tabButtons[nextIdx].getAttribute('data-sector') || 'All');
    });

    renderGrid();
  }

  /* ==========================================================================
     5. Interactive Grade-Level Maturity Bands Switcher
     ========================================================================== */
  function initGradeBandSwitcher() {
    const tabsWrap = document.getElementById('gradeTabs');
    const summaryEl = document.getElementById('gradeSummary');
    const physicsEl = document.getElementById('gradePhysicsText');
    const historyEl = document.getElementById('gradeHistoryText');
    if (!tabsWrap || !summaryEl || !physicsEl || !historyEl) return;

    const tabs = Array.prototype.slice.call(tabsWrap.querySelectorAll('.grade-tab'));

    function selectBand(bandId) {
      const data = GRADE_BRIEFS[bandId] || GRADE_BRIEFS.explorer;
      for (let i = 0; i < tabs.length; i += 1) {
        tabs[i].setAttribute('aria-selected', tabs[i].getAttribute('data-band') === bandId ? 'true' : 'false');
      }
      summaryEl.textContent = data.summary;
      physicsEl.textContent = data.physics;
      historyEl.textContent = data.history;
    }

    tabsWrap.addEventListener('click', function (e) {
      const btn = e.target.closest('.grade-tab');
      if (!btn) return;
      selectBand(btn.getAttribute('data-band'));
    });

    tabsWrap.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      const idx = tabs.indexOf(document.activeElement);
      if (idx === -1) return;
      e.preventDefault();
      const nextIdx = (idx + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
      tabs[nextIdx].focus();
      selectBand(tabs[nextIdx].getAttribute('data-band'));
    });
  }

  /* ==========================================================================
     6. Mobile Drawer & Copy Build Commands
     ========================================================================== */
  function initChromeControls() {
    const toggle = document.getElementById('navToggle');
    const drawer = document.getElementById('mobileDrawer');

    if (toggle && drawer) {
      function setOpen(open) {
        toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        drawer.hidden = !open;
        drawer.classList.toggle('is-open', open);
      }

      toggle.addEventListener('click', function () {
        setOpen(drawer.hidden);
      });

      drawer.addEventListener('click', function (e) {
        if (e.target.tagName === 'A') {
          setOpen(false);
        }
      });

      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && !drawer.hidden) {
          setOpen(false);
          toggle.focus();
        }
      });
    }

    const copyBtn = document.getElementById('copyBuildCmd');
    const copyLabel = document.getElementById('copyBuildLabel');
    const codeText =
      'git clone https://github.com/cored3sign/nova-quest.git\n' +
      'cd nova-quest\n' +
      'npm install\n' +
      'npm run dev\n' +
      'npm run build:all';

    if (copyBtn && copyLabel) {
      let resetTimer = 0;

      function showCopied() {
        copyLabel.textContent = 'Copied';
        window.clearTimeout(resetTimer);
        resetTimer = window.setTimeout(function () {
          copyLabel.textContent = 'Copy';
        }, 2000);
      }

      copyBtn.addEventListener('click', function () {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(codeText).then(showCopied).catch(fallbackCopy);
        } else {
          fallbackCopy();
        }
      });

      function fallbackCopy() {
        try {
          const ta = document.createElement('textarea');
          ta.value = codeText;
          ta.setAttribute('readonly', '');
          ta.style.position = 'fixed';
          ta.style.opacity = '0';
          document.body.appendChild(ta);
          ta.select();
          document.execCommand('copy');
          document.body.removeChild(ta);
          showCopied();
        } catch (_err) {
          copyLabel.textContent = 'Select code';
        }
      }
    }
  }

  /* ==========================================================================
     Boot
     ========================================================================== */
  document.addEventListener('DOMContentLoaded', function () {
    initHeroOrbitCanvas();
    initUnchartedExplorer();
    initGradeBandSwitcher();
    initChromeControls();
  });
})();
