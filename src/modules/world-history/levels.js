/**
 * CHRONOS — World History Deep Curriculum (4 Eras · 10 Moons · 40 Check-In Questions)
 * Grade-band adaptive (Explorer Gr 5-6 -> Scholar Gr 11-12) with Primary Source flashbacks.
 */
import { HISTORY_COMICS } from './comics.js';

export const HISTORY_WORLDS = [
  {
    id: 1,
    name: 'Era 1 · Cradles of Civilization',
    sub: '3500 BCE – 500 BCE · Rivers, Bronze & Writing',
    accent: '#F59E0B',
    badge: 'CRADLES'
  },
  {
    id: 2,
    name: 'Era 2 · Classical Crossroads',
    sub: '500 BCE – 600 CE · Democracy, Silk & Stone',
    accent: '#38BDF8',
    badge: 'CLASSICAL'
  },
  {
    id: 3,
    name: 'Era 3 · Worlds Collide & Ideas Awaken',
    sub: '600 CE – 1750 CE · Golden Ages & Ocean Voyages',
    accent: '#A78BFA',
    badge: 'AWAKENING'
  },
  {
    id: 4,
    name: 'Era 4 · Revolutions & The Modern World',
    sub: '1750 CE – Present · Steam, Rights & Global Net',
    accent: '#34D399',
    badge: 'MODERN'
  }
];

export const HISTORY_LEVELS = [
  {
    id: 1,
    world: 1,
    worldName: 'Era 1 · Cradles of Civilization',
    worldSub: '3500 BCE – 500 BCE · Rivers, Bronze & Writing',
    accent: '#F59E0B',
    icon: 'droplets',
    title: 'Rivers & First Cities',
    subtitle: 'How fertile floodplains and irrigation canals turned tiny farming villages into humanity’s first cities.',
    unlockReward: {
      key: 'nova',
      icon: 'sparkles',
      title: 'Coach Nova Unlocked!',
      desc: 'Meet your story-first learning guide! Ask Coach Nova anytime for vivid analogies, cause-and-effect breakdowns, or gentle hints.'
    },
    comic: HISTORY_COMICS[1],
    gradeBriefs: {
      explorer: 'Discover why ancient towns hugged muddy rivers and how extra food let people invent new jobs like pottery and building!',
      voyager: 'Trace the chain reaction from seasonal floodplain silt and gated irrigation canals to food surplus, job specialization, and urban states.',
      navigator: 'Analyze how hydraulic engineering in Mesopotamia, Egypt, the Indus, and Yellow River valleys created both agricultural surplus and centralized governance.',
      scholar: 'Evaluate environmental determinism versus human agency: how managing unpredictable floods (Tigris-Euphrates vs. Nile) shaped institutional authority and early urban stratification.'
    },
    realWorld: 'Most of the world’s largest cities today — from Cairo and Baghdad to Shanghai and New York — still sit beside waterways built for food supply, fresh water, and transport!',
    commonTrap: {
      myth: 'Ancient people settled near rivers just because they liked swimming and fishing.',
      truth: 'Annual river floods deposited fresh mineral-rich silt that naturally fertilized fields year after year, creating reliable grain surpluses capable of feeding thousands of non-farmers!'
    },
    missionText: 'Balance Irrigation Canals & Grain Storage to grow your river settlement to 5,000+ citizens without flooding!',
    formula: {
      eq: 'River Silt + Irrigation → Surplus → Cities',
      plain: 'When irrigation turns floodwater into extra stored grain (surplus), not everyone has to farm. People specialize as builders, artisans, scribes, and leaders — creating the first true cities!',
      units: [
        { sym: 'Silt', name: 'Floodplain Soil', desc: 'Mineral-rich mud dropped by seasonal floods that naturally renews farmland' },
        { sym: 'Canal', name: 'Irrigation Control', desc: 'Gated water channels balancing drought protection against destructive flooding' },
        { sym: 'Surplus', name: 'Stored Grain Reserve', desc: 'Extra food beyond farmers’ own needs that supports non-farming city specialists' }
      ],
      whatIf: 'What if river valleys had never produced a food surplus? Almost every human would still spend all day growing or foraging food — leaving zero time for cities, libraries, or full-time engineers!'
    },
    history: {
      era: 'c. 3200 BCE',
      who: 'Builders of Uruk (Sumer)',
      story: 'Along the Euphrates River in southern Iraq, Uruk grew from muddy reed villages into a walled metropolis of over 40,000 people — complete with monumental ziggurats, irrigated barley fields, and citywide grain rations.'
    },
    quiz: [
      {
        id: 'h1q1',
        q: 'Why did humanity’s earliest large cities develop specifically inside giant river valleys like the Nile and Tigris-Euphrates?',
        opts: [
          'River valleys had the tallest mountains for hiding',
          'Seasonal floods deposited fertile silt and supplied water for farming',
          'Rivers naturally contained melted bronze metal'
        ],
        ans: 1,
        hint: 'Think about what annual flooding left behind on the soil after the water receded!',
        exp: 'Spot on! Rich floodplain silt and steady water let farmers harvest reliable crops year after year.',
        boss: false
      },
      {
        id: 'h1q2',
        q: 'What key breakthrough allowed people in early river cities to become full-time potters, builders, and scribes instead of farming all day?',
        opts: ['A reliable food surplus stored in granaries', 'Discovering ocean steamships', 'Electing a parliament'],
        ans: 0,
        hint: 'If you aren’t growing your own dinner, what must the farmers produce extra of?',
        exp: 'Yes! Food surplus is the engine of job specialization — extra grain fed artisans, architects, and officials.',
        boss: false
      },
      {
        id: 'h1q3',
        q: 'How did building large-scale irrigation canals change how early human communities were organized?',
        opts: [
          'It ended the need for any laws or leaders',
          'It required coordinated teamwork, rules, and early organized governments',
          'It forced everyone to move back into caves'
        ],
        ans: 1,
        hint: 'Digging miles of canals and deciding who gets water first takes serious coordination!',
        exp: 'Exactly! Managing shared waterways and granaries spurred early laws, tax collection, and civic leadership.',
        boss: false
      },
      {
        id: 'h1q4',
        q: 'SYNTHESIS BOSS: A river valley town builds huge canals with NO sluice gates and stores zero extra grain. When an unusually fierce flood hits, what happens first?',
        opts: [
          'The settlement instantly doubles its population',
          'Uncontrolled water ruins fields and the town lacks food reserves to survive the crisis',
          'The river turns into salt water permanently'
        ],
        ans: 1,
        hint: 'Remember the two levers from your 3D river lab: controlling flow AND saving reserves for bad seasons!',
        exp: 'Historical systems thinking! Successful river civilizations survived by pairing flood control with emergency grain storage.',
        boss: true
      }
    ]
  },

  {
    id: 2,
    world: 1,
    worldName: 'Era 1 · Cradles of Civilization',
    worldSub: '3500 BCE – 500 BCE · Rivers, Bronze & Writing',
    accent: '#F59E0B',
    icon: 'anvil',
    title: 'Stone, Bronze & Writing',
    subtitle: 'How trading Copper and Tin sparked the Bronze Age — and how receipts invented human writing!',
    unlockReward: {
      key: 'vault',
      icon: 'book-open',
      title: 'Chronicle Codex Unlocked!',
      desc: 'Every major turning point you discover now lives in your Chronicle Codex — showing its cause, core drivers, and "What If?" counterfactual.'
    },
    comic: HISTORY_COMICS[2],
    gradeBriefs: {
      explorer: 'Learn the secret recipe that mixes soft copper and rare tin into super-strong bronze — and why the very first writing was a grocery receipt!',
      voyager: 'Connect metallurgy to early globalization: why Bronze Age kingdoms needed long-distance trade routes and clay accounting ledgers.',
      navigator: 'Examine how unequal geographic distribution of copper and tin forged interdependent Bronze Age trade networks and bureaucratic cuneiform record-keeping.',
      scholar: 'Assess systemic interdependence in the Late Bronze Age: how reliance on trans-regional tin supply chains created both unprecedented state power and structural fragility.'
    },
    realWorld: 'Every receipt, spreadsheet, and barcode scan today descends directly from Mesopotamian clay tablets invented 5,000 years ago to prevent trade arguments!',
    commonTrap: {
      myth: 'Ancient people invented writing primarily to write down poetry, myths, and royal stories.',
      truth: 'Over 80% of the earliest clay tablets from Uruk are everyday accounting receipts tracking barley jars, sheep herds, copper ingots, and taxes — literature came centuries later!'
    },
    missionText: 'Open both Copper & Tin trade routes and smelt an 88–92% Copper / 8–12% Tin alloy to forge Bronze!',
    formula: {
      eq: 'Copper + Tin Trade → Bronze + Clay Ledgers',
      plain: 'Because copper and tin rarely sit in the same region, forging strong ~90/10 Bronze forced ancient cities to trade across thousands of miles — and tracking all those goods sparked writing!',
      units: [
        { sym: 'Cu + Sn', name: 'Bronze Alloy (~90/10)', desc: 'Hard, durable metal formed by smelting ~90% Copper with ~10% Tin' },
        { sym: 'Trade', name: 'Long-Distance Supply', desc: 'Caravans and ships connecting Cyprus/Oman copper with Central Asian tin' },
        { sym: 'Ledger', name: 'Cuneiform Writing', desc: 'Wedge-shaped reed marks pressed in clay to track grain, metal, and laws' }
      ],
      whatIf: 'What if a Bronze Age empire’s tin trade route suddenly collapsed? Its smiths could only make soft pure-copper tools — one key factor behind the dramatic Late Bronze Age Collapse around 1200 BCE!'
    },
    history: {
      era: 'c. 3100 BCE',
      who: 'Kushim the Scribe (Uruk)',
      story: 'The oldest recorded human name in history doesn’t belong to a king or general — it belongs to "Kushim," an accountant who signed a Sumerian clay tablet certifying 29,086 measures of barley over 37 months!'
    },
    quiz: [
      {
        id: 'h2q1',
        q: 'Why did the invention of Bronze force ancient kingdoms to build long-distance trade networks?',
        opts: [
          'Bronze could only be melted near the North Pole',
          'Copper and tin deposits were rarely found together in the same region',
          'Kings outlawed making metal tools at home'
        ],
        ans: 1,
        hint: 'Remember the two ingredients on opposite sides of your trade map!',
        exp: 'Nailed it! Getting ~90% copper and ~10% tin into the same furnace required caravans and ships linking distant regions.',
        boss: false
      },
      {
        id: 'h2q2',
        q: 'What happens if a smith tries to use 100% pure copper instead of a ~90% copper / 10% tin bronze mix?',
        opts: [
          'Pure copper is too soft and bends easily under heavy use',
          'Pure copper explodes when touched by water',
          'Pure copper turns into glass'
        ],
        ans: 0,
        hint: 'Think of why mixing a small splash of tin transformed farming plows and tools!',
        exp: 'Spot on! Adding ~10% tin locks copper’s crystal structure, making tools vastly harder without turning brittle.',
        boss: false
      },
      {
        id: 'h2q3',
        q: 'According to archaeological tablets from Uruk, what was the ORIGINAL everyday purpose of early Cuneiform writing?',
        opts: [
          'Writing dramatic theater plays',
          'Tracking grain storage, livestock, taxes, and trade accounts',
          'Sending secret military codes by carrier pigeon'
        ],
        ans: 1,
        hint: 'Think of Kushim — the very first named person in human history had an everyday city job!',
        exp: 'True history! Accounting and trade ledgers came first; epics like Gilgamesh and written law codes followed later.',
        boss: false
      },
      {
        id: 'h2q4',
        q: 'SYNTHESIS BOSS: Around 1200 BCE, wars and raids cut Mediterranean trade lanes. Why did ironworking spread rapidly soon afterward?',
        opts: [
          'Iron ore was far more common locally than scarce imported tin',
          'Iron was lighter than feathers and floated on water',
          'People forgot how to dig clay for tablets'
        ],
        ans: 0,
        hint: 'If your distant tin caravan stops arriving, what kind of local metal would cities rush to master instead?',
        exp: 'Brilliant historical link! When Bronze Age tin networks fractured, widespread local iron ore ushered in the Iron Age.',
        boss: true
      }
    ]
  },

  {
    id: 3,
    world: 2,
    worldName: 'Era 2 · Classical Crossroads',
    worldSub: '500 BCE – 600 CE · Democracy, Silk & Stone',
    accent: '#38BDF8',
    icon: 'landmark',
    title: 'Athens, Polis & Democracy',
    subtitle: 'Step onto the Pnyx hill to compare Monarchy, Oligarchy, and Athens’ bold experiment in Direct Democracy.',
    unlockReward: {
      key: 'profile',
      icon: 'trophy',
      title: 'Hero Profile & Primary Archives Unlocked!',
      desc: 'Track your Star mastery across every Era, earn secret explorer badges, and unlock Primary Source Flashbacks inside every lesson!'
    },
    comic: HISTORY_COMICS[3],
    gradeBriefs: {
      explorer: 'Imagine a town where citizens gather on a sunny hillside to debate rules and vote by raising hands — and discover who got left out!',
      voyager: 'Compare Monarchy, Oligarchy, and Direct Democracy in the Greek polis while examining citizenship boundaries in Classical Athens.',
      navigator: 'Analyze how Athenian direct democracy operated via the Assembly (Ekklesia), quorum rules, and sortition — alongside its stark exclusions of women, metics, and enslaved people.',
      scholar: 'Critique classical civic ideology: contrast Periclean ideals of isonomia (equality before law) with Athens’ structural reliance on enslaved labor and Delian League imperial tribute.'
    },
    realWorld: 'Words like "democracy," "politics" (from polis), and "citizen" come straight from ancient Greece — and modern democracies still wrestle with fair voting access and representation!',
    commonTrap: {
      myth: 'Every adult living in ancient Athens had an equal vote in the democratic Assembly.',
      truth: 'Only free adult male citizens born to Athenian parents (~15–20% of the population) could vote; women, enslaved people, and resident foreigners (metics) were excluded!'
    },
    missionText: 'Switch to Direct Democracy and rally at least 60% assembly quorum to pass the civic decree!',
    formula: {
      eq: 'Polis Debate + Quorum → Citizen Self-Rule',
      plain: 'Instead of obeying a hereditary king (Monarchy) or wealthy elite (Oligarchy), Athenian citizens gathered in person to debate and vote directly on laws — though citizenship remained strictly limited.',
      units: [
        { sym: 'Polis', name: 'Greek City-State', desc: 'Independent urban community and surrounding farmland with its own laws' },
        { sym: 'Quorum', name: 'Assembly Threshold', desc: 'Minimum number of citizens required for a public vote to count legally' },
        { sym: 'Demos', name: 'Citizen Body', desc: 'Free adult Athenian-born men who voted directly on decrees and served on juries' }
      ],
      whatIf: 'What if a country of 300 million people tried Classical Athenian Direct Democracy today? Gathering everyone on one hill would be impossible — which is why modern large nations use Representative Democracy!'
    },
    history: {
      era: 'c. 431 BCE',
      who: 'Pericles & Athenian Ostraka',
      story: 'Archaeologists in Athens have dug up thousands of broken pottery shards ("ostraka") scratched with politicians’ names — citizens used them as ballots to temporarily exile leaders suspected of seeking tyranny!'
    },
    quiz: [
      {
        id: 'h3q1',
        q: 'How did Classical Athenian "Direct Democracy" differ from a modern Representative Democracy?',
        opts: [
          'Athenian citizens gathered to debate and vote on laws themselves instead of electing lawmakers',
          'Athens was ruled by an emperor for life',
          'Only philosophers were allowed to read the laws'
        ],
        ans: 0,
        hint: 'Focus on the word "Direct" — did citizens pick a senator, or raise their own hands on the hill?',
        exp: 'Exactly! Eligible citizens voted directly on war, budgets, and laws at the Pnyx assembly.',
        boss: false
      },
      {
        id: 'h3q2',
        q: 'In an Oligarchy, who holds political power over the city-state?',
        opts: ['Every resident equally', 'A small, wealthy or noble group of elites', 'A randomly chosen foreign traveler'],
        ans: 1,
        hint: 'Compare the three cards in the comic: Rule by 1, Rule by Few, Rule by Citizens!',
        exp: 'Spot on! "Oligos" means "few" in Greek — rule by a small privileged council (like classical Sparta’s elite elders).',
        boss: false
      },
      {
        id: 'h3q3',
        q: 'Roughly what share of people living in Classical Athens actually held the right to vote in the Assembly?',
        opts: [
          'Nearly 100% of all adults',
          'About 15–20% (free adult Athenian-born men only)',
          'Only people under age 18'
        ],
        ans: 1,
        hint: 'Remember who was left out: women, enslaved workers, and foreign-born residents!',
        exp: 'Balanced history! Athens invented bold citizen self-rule while still excluding roughly 80% of its residents.',
        boss: false
      },
      {
        id: 'h3q4',
        q: 'SYNTHESIS BOSS: Why did Classical Athens introduce small daily payments for jury duty (under Pericles) and later Assembly attendance?',
        opts: [
          'So poorer working citizens could afford to miss a day’s labor and still participate in politics',
          'Because Athens had run out of pottery shards',
          'To stop rich citizens from ever speaking'
        ],
        ans: 0,
        hint: 'Imagine you’re a poor carpenter — what happens to your family’s dinner if you skip work all day to attend an unpaid vote?',
        exp: 'Deep civic insight! Without pay for public service, only wealthy landowners could afford time off — turning democracy back into an informal oligarchy.',
        boss: true
      }
    ]
  },

  {
    id: 4,
    world: 2,
    worldName: 'Era 2 · Classical Crossroads',
    worldSub: '500 BCE – 600 CE · Democracy, Silk & Stone',
    accent: '#38BDF8',
    icon: 'compass',
    title: 'Roads of Empire & Silk',
    subtitle: 'Connect Eurasian caravan hubs and monsoon sea lanes moving silk, paper, spices, and world-changing ideas.',
    unlockReward: null,
    comic: HISTORY_COMICS[4],
    gradeBriefs: {
      explorer: 'Ride along camel caravans and sailing dhows carrying shiny Chinese silk, sweet spices, and brand-new inventions across Asia to Rome!',
      voyager: 'Map how overland Silk Roads and Indian Ocean monsoon sea lanes worked as relay networks exchanging both luxury goods and ideas.',
      navigator: 'Trace how state stability (Han China, Kushan, Parthian, Roman empires) enabled relay commerce, caravanserai infrastructure, and cultural diffusion of paper and Buddhism.',
      scholar: 'Analyze Afro-Eurasian integration (200 BCE–600 CE): economic specialization, transaction costs across intermediary hubs, and epidemiological side effects of trans-continental exchange.'
    },
    realWorld: 'Global container shipping and supply chains — where your phone’s parts pass through a dozen countries before reaching you — follow the exact same relay logic as the ancient Silk Roads!',
    commonTrap: {
      myth: 'The Silk Road was a single paved highway where Chinese merchants walked straight to Rome.',
      truth: 'It was a vast web of shifting desert trails AND ocean monsoon routes where goods changed hands in relay fashion across oasis hubs like Kashgar and Samarkand!'
    },
    missionText: 'Activate at least 3 Eurasian relay hubs so both Silk and Paper technology reach Rome from Chang’an!',
    formula: {
      eq: 'Relay Hubs + Stable Empires → Goods + Ideas',
      plain: 'When empires protected roads and ports, relay merchants carried lightweight high-value goods (silk, spices, glass) — and accidentally spread transformative ideas like papermaking and Buddhism!',
      units: [
        { sym: 'Relay', name: 'Oasis Trading Hubs', desc: 'Caravanserai towns like Samarkand where merchants swapped cargo and pack animals' },
        { sym: 'Monsoon', name: 'Seasonal Ocean Winds', desc: 'Predictable Indian Ocean winds carrying bulk spices and textiles by ship' },
        { sym: 'Diffusion', name: 'Spread of Ideas', desc: 'Technologies (paper, stirrups) and religions traveling alongside traders' }
      ],
      whatIf: 'What if papermaking had stayed locked inside Han China forever? Books across the Middle East and Europe would have stayed trapped on pricey animal-skin parchment, slowing literacy for centuries!'
    },
    history: {
      era: '138 BCE',
      who: 'Envoy Zhang Qian (Han Dynasty)',
      story: 'Sent west by Emperor Wu of Han to seek allies, diplomat Zhang Qian was captured for ten years yet escaped and brought back detailed maps of Central Asia — officially opening imperial Silk Road trade!'
    },
    quiz: [
      {
        id: 'h4q1',
        q: 'How did most silk and spices actually travel the 4,000+ miles between Chang’an and Rome?',
        opts: [
          'In a giant relay chain, changing merchants at oasis hubs like Kashgar and Samarkand',
          'By a single express Roman chariot making nonstop weekly trips',
          'Floating down a single river connecting China to Italy'
        ],
        ans: 0,
        hint: 'Think of passing a baton in a track race instead of one runner sprinting across an entire continent!',
        exp: 'Yes! Local experts guided caravans through their own familiar deserts, mountains, or seas and traded onward at hub cities.',
        boss: false
      },
      {
        id: 'h4q2',
        q: 'Besides luxury silk and spices, what world-changing technology spread westward along Eurasian trade routes from China?',
        opts: ['Steam locomotives', 'Papermaking', 'Satellite radio'],
        ans: 1,
        hint: 'Think of what replaced expensive animal-skin parchment and fragile papyrus scrolls!',
        exp: 'Spot on! Chinese papermaking reached Samarkand and Baghdad by the 700s CE and later transformed European printing.',
        boss: false
      },
      {
        id: 'h4q3',
        q: 'Why were Indian Ocean maritime routes just as vital as overland camel caravans?',
        opts: [
          'Ships riding predictable monsoon winds could haul heavier bulk cargo more cheaply than camels',
          'Ocean ships never needed sails or wind',
          'There were no cities anywhere near Central Asia'
        ],
        ans: 0,
        hint: 'Compare how much timber, pepper, or porcelain fits on one sailing ship versus one camel!',
        exp: 'Brilliant! Seasonal monsoon winds turned the Indian Ocean into a bustling superhighway for spices, ivory, and textiles.',
        boss: false
      },
      {
        id: 'h4q4',
        q: 'SYNTHESIS BOSS: Silk Road trade soared during the peaceful "Pax Romana" and Han stability, yet fell sharply when empires fractured. What else unfortunately traveled faster whenever trade boomed?',
        opts: [
          'Contagious epidemic diseases carried along the exact same merchant routes',
          'Volcanic eruptions following camel tracks',
          'Icebergs drifting into desert oases'
        ],
        ans: 0,
        hint: 'When thousands of travelers and port rats move quickly between distant cities, what invisible hitchhikers ride with them?',
        exp: 'AP-caliber connection! Connecting Afro-Eurasia enriched cultures AND enabled devastating plagues (like the Antonine Plague and later Black Death) to spread across empires.',
        boss: true
      }
    ]
  },

  {
    id: 5,
    world: 2,
    worldName: 'Era 2 · Classical Crossroads',
    worldSub: '500 BCE – 600 CE · Democracy, Silk & Stone',
    accent: '#38BDF8',
    icon: 'castle',
    title: 'Engineering the Ancient World',
    subtitle: 'Lock Roman arch keystones and tune gravity-fed aqueducts that powered classical megacities.',
    unlockReward: null,
    comic: HISTORY_COMICS[5],
    gradeBriefs: {
      explorer: 'Discover the magic wedge stone that holds giant Roman bridges up without glue — and how water slid 50 miles downhill with no electric pumps!',
      voyager: 'Explore how semicircular stone arches, hydraulic concrete, and gently sloped aqueducts solved real engineering limits of the ancient world.',
      navigator: 'Connect structural mechanics (compression arcs and volcanic pozzolana concrete) to Roman urbanization, public sanitation, and imperial administration.',
      scholar: 'Assess infrastructure as imperial statecraft: how Roman aqueducts, paved road networks, and standardized urban architecture projected soft power and sustained million-person urban density.'
    },
    realWorld: 'The concrete in Rome’s 1,900-year-old Pantheon dome and bridges like France’s Pont du Gard still stands today — and modern bridges still rely on compression arches!',
    commonTrap: {
      myth: 'Roman aqueducts needed giant mechanical water pumps to push river water across miles of hills and valleys.',
      truth: 'Aqueducts ran almost entirely on GRAVITY alone! Roman handbooks like Vitruvius recommended gentle drops around 0.3°–0.7° (our lab test grade), while long-valley lines like France’s Pont du Gard achieved an ultra-flat ~0.02° average slope!'
    },
    missionText: 'Lock the Arch Keystone, tune the Aqueduct slope to 0.3°–0.7°, and tap Open Water Gate so steady water fills the Roman city basin!',
    formula: {
      eq: 'Keystone Arch + Gentle Gravity Slope → Megacity Water',
      plain: 'Wedge-shaped arch stones channel heavy downward loads sideways into thick piers under compression, while a razor-steady gentle slope lets gravity deliver fresh mountain water over dozens of miles!',
      units: [
        { sym: 'Keystone', name: 'Crown Wedge Stone', desc: 'Center top block that locks an entire stone arch tight under compression' },
        { sym: '0.3°–0.7°', name: 'Vitruvian Test Grade', desc: 'Gentle downhill slope (with long-valley lines like Pont du Gard as flat as ~0.02°) preventing pooling and erosion' },
        { sym: 'Concrete', name: 'Volcanic Pozzolana', desc: 'Self-healing Roman mortar that hardened even underwater in harbors' }
      ],
      whatIf: 'What if an aqueduct builder made the slope 5° steep instead of ~0.5°? Rushing mountain water would blast through the mortar lining and collapse the channel — and arrive way below street level!'
    },
    history: {
      era: 'c. 19 BCE & c. 40–60 CE',
      who: 'Vitruvius, Agrippa & Pont du Gard Builders',
      story: 'Roman engineer Vitruvius wrote *De Architectura* recommending gentle ~0.3°–0.7° water grades alongside Agrippa’s c. 19 BCE Nîmes works; decades later (c. 40–60 CE), builders raised the three-story Pont du Gard — dropping only ~17 meters across 50 kilometers (~0.02° average slope)!'
    },
    quiz: [
      {
        id: 'h5q1',
        q: 'Why can a Roman semicircular stone arch span a much wider gap than a single flat stone beam?',
        opts: [
          'The arch curves downward weight outward into compression down into solid side piers',
          'Arched stones weigh less than flat stones',
          'Roman arches were secretly held up by hidden iron magnets'
        ],
        ans: 0,
        hint: 'Remember how stone is super strong when squeezed (compressed) but snaps easily when stretched!',
        exp: 'Nailed it! Redirecting weight into pure compression let Roman bridges and domes stand for two millennia.',
        boss: false
      },
      {
        id: 'h5q2',
        q: 'What powered the water flowing 50 miles through a Roman aqueduct from mountain springs to city fountains?',
        opts: [
          'Underground steam turbines',
          'Gravity alone along a carefully surveyed gentle downhill slope',
          'Thousands of oxen turning paddles every mile'
        ],
        ans: 1,
        hint: 'Check what angle slider you tuned in the 3D Roman Aqueduct lab!',
        exp: 'Spot on! Precision surveying tools (like the chorobates water-level) kept gravity doing all the work silently.',
        boss: false
      },
      {
        id: 'h5q3',
        q: 'What is the crucial job of the wedge-shaped block placed at the very top center of a stone arch?',
        opts: [
          'It is purely decorative carved artwork',
          'It locks all the surrounding wedge stones tight so the arch carries heavy loads',
          'It acts as a chimney for rain'
        ],
        ans: 1,
        hint: 'Without this central crown block locked in place, the left and right halves tilt inward and collapse!',
        exp: 'Yes! Locking the Keystone turns a fragile stack of wedges into a self-supporting structural bridge.',
        boss: false
      },
      {
        id: 'h5q4',
        q: 'SYNTHESIS BOSS: Why did Rome’s aqueducts, sewers, and paved roads allow the city to sustain over 1 million residents when most ancient cities stayed tiny?',
        opts: [
          'Clean drinking water, sanitation, and rapid grain transport reduced disease and famine in dense crowds',
          'Aqueducts blocked all rainfall from reaching the city',
          'Roads prevented anyone from ever leaving Rome'
        ],
        ans: 0,
        hint: 'Think of the two biggest threats to any packed ancient city: dirty water (disease) and running out of food!',
        exp: 'Urban history mastery! Reliable clean water, public sanitation, and road/port grain supply are what make true megacities livable.',
        boss: true
      }
    ]
  },

  {
    id: 6,
    world: 3,
    worldName: 'Era 3 · Worlds Collide & Ideas Awaken',
    worldSub: '600 CE – 1750 CE · Golden Ages & Ocean Voyages',
    accent: '#A78BFA',
    icon: 'telescope',
    title: 'Golden Ages of Knowledge',
    subtitle: 'Sight Polaris on a brass astrolabe and link Baghdad, Timbuktu, Córdoba, and Song China.',
    unlockReward: null,
    comic: HISTORY_COMICS[6],
    gradeBriefs: {
      explorer: 'Discover a pocket brass star-computer called an astrolabe — and visit giant medieval libraries in Baghdad, Timbuktu, and China!',
      voyager: 'Debunk the "Dark Ages" myth by tracing algebra, star navigation, compasses, and universities across Afro-Eurasia from 600 to 1450 CE.',
      navigator: 'Examine how cross-cultural translation in Baghdad’s House of Wisdom, Al-Andalus, Mali’s Timbuktu, and Song China synthesized Indian, Greek, Persian, and Chinese knowledge.',
      scholar: 'Evaluate historiography of the post-classical era: why Eurocentric "Dark Ages" framing obscures Afro-Eurasian scientific synthesis, paper-driven manuscript economies, and institutional patronage.'
    },
    realWorld: 'Every time you use digits 0–9, solve an "algebra" equation, or run a computer "algorithm" (named after Baghdad mathematician Al-Khwarizmi!), you are using gifts from this Golden Age!',
    commonTrap: {
      myth: 'Between the fall of Rome and the Renaissance, the entire world fell into a backwards "Dark Age" with no science.',
      truth: 'While Western Europe temporarily fragmented, Baghdad, Córdoba, Cairo, Timbuktu, India, and Song China experienced dazzling Golden Ages of algebra, optics, hospitals, magnetic compasses, and printing!'
    },
    missionText: 'Sight Polaris on the 3D Astrolabe (~33° ± 3° for Baghdad) and link all 3 Golden Age knowledge hubs!',
    formula: {
      eq: 'Translation + Paper + Patronage → Scientific Leap',
      plain: 'When cheap paper met multicultural hubs that welcomed Greek, Indian, Persian, African, and Chinese texts, scholars fused ideas into algebra, precise star navigation, and experimental optics!',
      units: [
        { sym: 'Astrolabe', name: 'Star Latitude Computer', desc: 'Brass sighting disc measuring Polaris’s altitude angle (= your North Latitude!)' },
        { sym: 'Al-Jabr', name: 'Algebra & Algorithms', desc: 'Systematic problem-solving methods pioneered by Al-Khwarizmi in Baghdad' },
        { sym: 'Hubs', name: 'Global Libraries', desc: 'Baghdad’s House of Wisdom, Timbuktu’s Sankore, Córdoba, and Song academies' }
      ],
      whatIf: 'What if medieval scholars in Baghdad and Córdoba hadn’t translated and preserved Greek science alongside Indian numerals? The European Renaissance would have lost centuries of foundational math and astronomy!'
    },
    history: {
      era: 'c. 820 CE & 1300s–1400s CE',
      who: 'Al-Khwarizmi & Timbuktu Scholars',
      story: 'In 9th-century Baghdad, Muhammad ibn Musa al-Khwarizmi wrote *Al-Jabr* — giving us both "algebra" and "algorithm." Centuries later in Mali, Timbuktu’s Sankore libraries housed hundreds of thousands of manuscripts traded at higher prices than gold!'
    },
    quiz: [
      {
        id: 'h6q1',
        q: 'In the Northern Hemisphere, what does measuring the North Star (Polaris)’s angle above the horizon with an astrolabe tell a traveler?',
        opts: [
          'Their exact North Latitude on Earth',
          'How deep the ocean is directly underneath them',
          'What year it currently is'
        ],
        ans: 0,
        hint: 'Remember Baghdad at ~33° N: Polaris shines ~33° up from the flat horizon!',
        exp: 'Spot on! At the North Pole (90° N), Polaris sits straight overhead (90°); at the Equator (0°), it sits on the horizon (0°).',
        boss: false
      },
      {
        id: 'h6q2',
        q: 'Why do modern historians reject calling 600–1450 CE a worldwide "Dark Age"?',
        opts: [
          'Electric streetlights were already invented in 700 CE',
          'Baghdad, Córdoba, Timbuktu, India, and Song China achieved major breakthroughs in math, optics, printing, and medicine',
          'No wars happened anywhere in the world during those centuries'
        ],
        ans: 1,
        hint: 'Zoom out beyond Western Europe to look at the rest of Afro-Eurasia!',
        exp: 'Exactly! Calling the era "dark" only looked at one corner of Europe while ignoring thriving Afro-Eurasian Golden Ages.',
        boss: false
      },
      {
        id: 'h6q3',
        q: 'The modern words "algebra" and "algorithm" come directly from the work of which 9th-century scholar at Baghdad’s House of Wisdom?',
        opts: ['Julius Caesar', 'Al-Khwarizmi', 'James Watt'],
        ans: 1,
        hint: 'Listen closely to the sound of "algorithm" — it’s a Latinized pronunciation of this mathematician’s name!',
        exp: 'Yes! Al-Khwarizmi’s treatise *Al-Jabr* and his guide to Indian 0–9 numerals transformed math worldwide.',
        boss: false
      },
      {
        id: 'h6q4',
        q: 'SYNTHESIS BOSS: Song China invented the magnetic compass, paper money, and movable type centuries before Europe. How did technologies like paper and compasses eventually reach Mediterranean sailors?',
        opts: [
          'Through overlapping Afro-Eurasian Silk Road, Indian Ocean, and Islamic trade and translation networks',
          'By radio broadcast across the Pacific Ocean',
          'They never left China until 1950'
        ],
        ans: 0,
        hint: 'Connect Moon 4 (Trade Webs) to Moon 6 (Knowledge Hubs) — ideas travel the same corridors as merchants!',
        exp: 'Big-picture mastery! Afro-Eurasian trade and scholarship links quietly set the stage for both the Renaissance and ocean exploration.',
        boss: true
      }
    ]
  },

  {
    id: 7,
    world: 3,
    worldName: 'Era 3 · Worlds Collide & Ideas Awaken',
    worldSub: '600 CE – 1750 CE · Golden Ages & Ocean Voyages',
    accent: '#A78BFA',
    icon: 'ship',
    title: 'Press, Compass & Ocean Voyages',
    subtitle: 'Multiply knowledge with movable type, ride the Atlantic wind gyre, and map the Columbian Exchange.',
    unlockReward: null,
    comic: HISTORY_COMICS[7],
    gradeBriefs: {
      explorer: 'See how the printing press turned books from rare treasures into everyday tools — and how ocean winds carried ships (and tomatoes and horses!) across the Atlantic!',
      voyager: 'Trace how printing, compasses, and Trade Wind gyres linked the Eastern and Western Hemispheres in the Columbian Exchange.',
      navigator: 'Analyze the technological enablers of Atlantic voyaging alongside the massive ecological, economic, and demographic shocks of the post-1492 Columbian Exchange.',
      scholar: 'Evaluate global ecological and demographic restructuring (1450–1750): print-driven scientific acceleration, wind-gyre maritime empires, silver circuits, and the Great Dying in the Americas.'
    },
    realWorld: 'Imagine Italian food with NO tomatoes, Irish farms with NO potatoes, or Swiss chocolate with NO cacao — every one of those crops came from the Americas via the Columbian Exchange!',
    commonTrap: {
      myth: 'Educated Europeans in 1492 thought Earth was flat until Columbus proved it was round.',
      truth: 'Ancient Greek and Islamic astronomers had known Earth was a sphere for ~2,000 years! Scholars argued with Columbus because he drastically underestimated Earth’s circumference — Asia was way farther west than he thought!'
    },
    missionText: 'Harness the Atlantic Trade Winds with the magnetic compass to complete a full oceanic loop & map the Columbian Exchange!',
    formula: {
      eq: 'Print + Compass + Wind Gyres → Global Exchange',
      plain: 'Movable-type presses spread maps and science rapidly while compasses and Atlantic wind belts connected Afro-Eurasia and the Americas permanently — reshaping crops, animals, and human populations.',
      units: [
        { sym: 'Press', name: 'Movable-Type Printing', desc: 'Reusable metal letters multiplying books and slashing costs across societies' },
        { sym: 'Gyre', name: 'Atlantic Wind Wheel', desc: 'Clockwise loop: NE Trade Winds blow West; northern Westerlies blow East' },
        { sym: 'Exchange', name: 'Columbian Exchange', desc: 'Two-way transfer of crops, livestock, peoples, and diseases after 1492' }
      ],
      whatIf: 'What if the Atlantic had no predictable clockwise wind gyre? Early sailing ships could have crossed one way and stayed stranded — regular round-trip ocean routes depended on catching both wind belts!'
    },
    history: {
      era: '1450s CE & 1492 CE',
      who: 'Johannes Gutenberg & Atlantic Navigators',
      story: 'Building on centuries of Asian paper and metal type traditions, Gutenberg’s Mainz press sparked a European print explosion (millions of books by 1500) just as Iberian caravels mapped the Volta do Mar — the sweeping Atlantic wind loop!'
    },
    quiz: [
      {
        id: 'h7q1',
        q: 'Why did Johannes Gutenberg’s 1440s movable-type printing press trigger such a dramatic jump in literacy and scientific progress?',
        opts: [
          'It turned months of expensive hand-copying into rapid, affordable printed books that anyone could share and check',
          'It forced every ruler to outlaw handwritten letters',
          'It automatically translated Latin into every spoken dialect'
        ],
        ans: 0,
        hint: 'Compare the cost and speed of one scribe copying a book by hand versus pressing 1,000 pages!',
        exp: 'Spot on! Cheaper, identical copies meant scientists across Europe could compare the exact same diagrams and data.',
        boss: false
      },
      {
        id: 'h7q2',
        q: 'How did 15th- and 16th-century sailing ships successfully make ROUND-TRIP voyages across the Atlantic Ocean?',
        opts: [
          'They rowed with oars straight west and straight back east',
          'They rode the clockwise Atlantic wind gyre: NE Trade Winds sailing West and northern Westerlies returning East',
          'They waited for the ocean to freeze solid'
        ],
        ans: 1,
        hint: 'Remember the giant circular wind wheel from your 3D ocean chart!',
        exp: 'Navigator mastery! Catching the "Volta do Mar" (turn of the sea) let sailing ships harness nature’s wind engine both ways.',
        boss: false
      },
      {
        id: 'h7q3',
        q: 'Which set of crops originated in the AMERICAS and transformed Afro-Eurasian diets through the Columbian Exchange?',
        opts: ['Wheat, rice, and horses', 'Potatoes, maize (corn), tomatoes, and cacao', 'Coffee, camels, and black pepper'],
        ans: 1,
        hint: 'Think of the foods that didn’t exist in Italy, Ireland, or China before 1492!',
        exp: 'Yes! Calorie-packed American crops like potatoes and maize actually triggered major population booms across Europe, Asia, and Africa.',
        boss: false
      },
      {
        id: 'h7q4',
        q: 'SYNTHESIS BOSS: While Afro-Eurasian populations grew from American crops like potatoes, why did Indigenous populations in the Americas suffer catastrophic losses after 1492?',
        opts: [
          'Indigenous societies lacked prior immunity to Afro-Eurasian epidemic diseases like smallpox and measles',
          'American soils stopped growing corn after 1500',
          'Atlantic winds blew away all freshwater rivers'
        ],
        ans: 0,
        hint: 'Remember why Afro-Eurasia had built up partial immunities over thousands of years living near domesticated livestock and dense trade webs!',
        exp: 'Critical historical nuance! Millennia of separation meant Native Americans faced devastating virgin-soil epidemics compounded by colonial conquest.',
        boss: true
      }
    ]
  },

  {
    id: 8,
    world: 4,
    worldName: 'Era 4 · Revolutions & The Modern World',
    worldSub: '1750 CE – Present · Steam, Rights & Global Net',
    accent: '#34D399',
    icon: 'factory',
    title: 'Steam, Gears & Factories',
    subtitle: 'Fire up Watt’s steam engine, race iron railroads, and weigh the Industrial Revolution’s breakthroughs and costs.',
    unlockReward: null,
    comic: HISTORY_COMICS[8],
    gradeBriefs: {
      explorer: 'Discover how boiling water with coal powered giant spinning factory gears and locomotives — turning days of travel into hours!',
      voyager: 'Trace how steam power, coal, and railroads transformed work from home workshops to factories while sparking urbanization and pollution.',
      navigator: 'Analyze the Industrial Revolution’s energy transition from organic muscle/water to fossil-fuel steam, examining productivity gains alongside labor reforms and rising carbon emissions.',
      scholar: 'Assess why industrialization began in 18th-century Britain (coal geography, high wages, capital, colonial markets) and evaluate its global divergence and Anthropocene climate impacts.'
    },
    realWorld: 'Everything from your school schedule and standardized time zones to power plants, mass-produced clothes, and today’s clean-energy transition began in the Industrial Revolution!',
    commonTrap: {
      myth: 'Standard time zones have always existed since ancient times.',
      truth: 'Before fast steam railroads in the 1800s, EVERY town set its own clock by the local midday sun! Railroads forced nations to invent standardized Time Zones so express trains wouldn’t collide!'
    },
    missionText: 'Tune Steam Boiler Pressure & Rail Speed to reach ≥ 80 Industrial Output while keeping boiler safety green!',
    formula: {
      eq: 'Coal + Steam Engine → Factories + Railroads + CO₂',
      plain: 'Converting stored coal heat into continuous rotary motion freed factories from rivers and put steam on iron rails — exploding output and urban growth while launching fossil-fuel carbon emissions.',
      units: [
        { sym: 'Steam', name: 'Watt Rotary Engine', desc: 'Separate-condenser engine turning coal heat into steady spinning mechanical torque' },
        { sym: 'Rail', name: 'Steel & Locomotives', desc: 'Fast overland transport shrinking travel days to hours and unifying national markets' },
        { sym: 'Trade-off', name: 'Growth vs. Safety', desc: 'Higher output brought cheaper goods AND triggered child-labor laws & climate shifts' }
      ],
      whatIf: 'What if steam engineers ignored boiler pressure safety to chase maximum speed? Over-pressurized early boilers exploded — teaching engineers that safety valves and worker protections are essential, not optional!'
    },
    history: {
      era: '1776 CE & 1832 CE',
      who: 'James Watt & Factory Reformers',
      story: 'Scottish instrument-maker James Watt’s separate condenser cut coal waste by ~75%, unleashing rotary steam power across Britain. Decades later, shocking child-worker testimonies in the 1832 Sadler Report forced Parliament to pass the first modern Factory Acts!'
    },
    quiz: [
      {
        id: 'h8q1',
        q: 'Why was James Watt’s improved rotary steam engine such a game-changer for 18th-century factories?',
        opts: [
          'Factories could now run reliably anywhere near coal and transport — no longer tied to fast-flowing rivers',
          'Steam engines ran silently with zero fuel',
          'Steam engines immediately replaced all schools with robots'
        ],
        ans: 0,
        hint: 'Before steam, waterwheels only turned when a factory sat right beside a rushing stream!',
        exp: 'Yes! Decoupling mechanical power from river geography let giant industrial cities explode near coal fields and ports.',
        boss: false
      },
      {
        id: 'h8q2',
        q: 'Which surprising everyday modern system was invented directly because fast steam railroads needed synchronized schedules?',
        opts: ['Standardized Time Zones', 'The Metric System', 'Sailing compasses'],
        ans: 0,
        hint: 'When two towns 100 miles apart had slightly different local noon times, train timetables turned chaotic!',
        exp: 'True story! "Railway Time" became the blueprint for global standardized Time Zones.',
        boss: false
      },
      {
        id: 'h8q3',
        q: 'Which pair accurately captures BOTH major sides of early 19th-century industrialization?',
        opts: [
          'Lower output and empty cities',
          'Massive increases in affordable manufactured goods alongside crowded cities, harsh factory labor, and rising coal smoke',
          'Total elimination of international trade'
        ],
        ans: 1,
        hint: 'Think of the dual rising curves in Panel 3 of the comic!',
        exp: 'Balanced analysis! Industrialization raised long-run living standards AND triggered fierce struggles for labor rights, public health, and cleaner air.',
        boss: false
      },
      {
        id: 'h8q4',
        q: 'SYNTHESIS BOSS: Why did industrial nations soon seek overseas colonies for raw materials like cotton, rubber, and minerals — and new buyers for factory goods?',
        opts: [
          'High-output steam factories consumed raw resources and produced goods faster than small home markets alone could supply or buy',
          'Factories could only operate below the equator',
          'European countries had run out of rain'
        ],
        ans: 0,
        hint: 'Picture a mega-factory churning out millions of yards of cloth — where do all the raw cotton bales come from, and who buys the surplus?',
        exp: 'Global history connection! Industrial productivity directly fueled 19th-century imperialism and reshaped global wealth gaps.',
        boss: true
      }
    ]
  },

  {
    id: 9,
    world: 4,
    worldName: 'Era 4 · Revolutions & The Modern World',
    worldSub: '1750 CE – Present · Steam, Rights & Global Net',
    accent: '#34D399',
    icon: 'gavel',
    title: 'Rights, Revolutions & Independence',
    subtitle: 'Balance the three pillars of constitutional government and trace Enlightenment waves across the Atlantic.',
    unlockReward: null,
    comic: HISTORY_COMICS[9],
    gradeBriefs: {
      explorer: 'Explore the bold idea that citizens — not kings — own the power, and how splitting government into three teams keeps anyone from acting like a bully!',
      voyager: 'Connect Enlightenment ideas (Social Contract, Natural Rights, Checks & Balances) to the American, French, Haitian, and Latin American revolutions.',
      navigator: 'Analyze how constitutional separation of powers and universal rights rhetoric clashed with slavery and gender exclusions, driving ongoing movements for abolition and suffrage.',
      scholar: 'Compare Atlantic revolutionary trajectories (1776–1825): evaluate how Saint-Domingue (Haiti) radicalized Enlightenment universalism beyond the compromises of the U.S. and French settlements.'
    },
    realWorld: 'Every courtroom trial, written constitution, free-speech debate, and balanced vote between lawmakers, presidents, and judges rests directly on Enlightenment checks and balances!',
    commonTrap: {
      myth: 'The American and French Revolutions instantly granted equal rights to everyone, and Haiti’s revolution was just a minor footnote.',
      truth: 'Early U.S. and French declarations left women and many enslaved people out — it was Haiti’s 1791–1804 revolution that pushed Enlightenment liberty to its logical conclusion by abolishing slavery and founding the first Black republic!'
    },
    missionText: 'Rebalance Executive, Legislative, and Judicial powers (each 25%–42%) to stabilize the Constitutional Dome!',
    formula: {
      eq: 'Social Contract + Checks & Balances → Constitutional Rights',
      plain: 'Enlightenment thinkers argued government earns authority only from citizen consent — and splitting power across Legislative, Executive, and Judicial branches prevents tyranny.',
      units: [
        { sym: 'Contract', name: 'Consent of the Governed', desc: 'John Locke’s principle that states exist to protect citizens’ natural rights' },
        { sym: '3 Pillars', name: 'Separation of Powers', desc: 'Montesquieu’s design dividing lawmaking, enforcement, and judicial review' },
        { sym: 'Waves', name: 'Atlantic Revolutions', desc: 'Connected independence and rights movements across the US, France, Haiti, and Latin America' }
      ],
      whatIf: 'What happens to a constitutional dome if one branch swells to 70% power while the courts and legislature shrink to 15%? Checks fail and democracy tilts back into one-person rule!'
    },
    history: {
      era: '1789 CE & 1801 CE',
      who: 'Olympe de Gouges & Toussaint Louverture',
      story: 'When France published its 1789 *Declaration of the Rights of Man*, playwright Olympe de Gouges boldly issued the *Declaration of the Rights of Woman* (1791) — while in Haiti, Toussaint Louverture led formerly enslaved citizens to permanently outlaw slavery in their 1801 constitution!'
    },
    quiz: [
      {
        id: 'h9q1',
        q: 'According to Enlightenment thinker John Locke’s "Social Contract," where does a government’s legitimate authority come from?',
        opts: [
          'Divine hereditary birthright of a king',
          'The consent of the governed to protect citizens’ natural rights',
          'Whoever owns the largest castle'
        ],
        ans: 1,
        hint: 'Remember the flipped arrow in Panel 1: does legitimacy flow downward from a crown or upward from citizens?',
        exp: 'Spot on! If a government violates citizens’ fundamental rights, Locke argued the people have the right to reform or replace it.',
        boss: false
      },
      {
        id: 'h9q2',
        q: 'Why did Montesquieu recommend dividing government authority into Legislative, Executive, and Judicial branches?',
        opts: [
          'So each branch checks the others and no single leader or group can seize unchecked power',
          'To make passing every minor traffic law take 100 years',
          'So kings could secretly control all three branches at once'
        ],
        ans: 0,
        hint: 'Picture your 3D Constitutional Dome — what happens when one pillar grows way taller than the other two?',
        exp: 'Yes! Separation of powers and checks & balances keep constitutional domes standing upright.',
        boss: false
      },
      {
        id: 'h9q3',
        q: 'What made the Haitian Revolution (1791–1804) uniquely groundbreaking among all the Atlantic revolutions?',
        opts: [
          'It was the first successful revolt by enslaved people that abolished slavery and founded an independent Black republic',
          'It restored a European king to the Caribbean',
          'It took place entirely before the invention of printing'
        ],
        ans: 0,
        hint: 'Think about how Haiti pushed the idea of universal liberty further than any other revolution of its era!',
        exp: 'Essential world history! Haiti forced the entire Atlantic world to confront the contradiction between "liberty" and slavery.',
        boss: false
      },
      {
        id: 'h9q4',
        q: 'SYNTHESIS BOSS: Why did Enlightenment pamphlets and constitutions spark revolutionary waves on THREE continents within 50 years instead of staying inside one country?',
        opts: [
          'Affordable print networks, Atlantic shipping, and shared grievances let revolutionary ideals spread rapidly across borders',
          'All three continents shared a single government television station',
          'Kings mailed revolutionary manifestos to each other for fun'
        ],
        ans: 0,
        hint: 'Combine Moon 7 (Print & Atlantic shipping) with Moon 9 (Rights & Revolutions)!',
        exp: 'Deep cross-era synthesis! Print culture and ocean trade turned local political debates into an unstoppable transatlantic age of revolutions.',
        boss: true
      }
    ]
  },

  {
    id: 10,
    world: 4,
    worldName: 'Era 4 · Revolutions & The Modern World',
    worldSub: '1750 CE – Present · Steam, Rights & Global Net',
    accent: '#34D399',
    icon: 'network',
    title: 'Connected Planet & Global Century',
    subtitle: 'Trace the leap from 1900 telegraphs and UN diplomacy to Apollo 11 and light-speed global networks.',
    unlockReward: null,
    comic: HISTORY_COMICS[10],
    gradeBriefs: {
      explorer: 'Zoom from old Morse-code wires to astronauts on the Moon and undersea light cables connecting kids on all 6 inhabited continents!',
      voyager: 'Connect four milestones — 1900 telegraph, 1945 UN diplomacy, 1969 Moon landing, and today’s internet — into the story of our interconnected planet.',
      navigator: 'Analyze how 20th- and 21st-century globalization compressed time and space through telecommunications, decolonization, international institutions, and shared environmental challenges.',
      scholar: 'Synthesize modern global interdependence (1900–Present): evaluate tensions between national sovereignty, multilateral diplomacy (UN), digital supply chains, and planetary climate stewardship.'
    },
    realWorld: 'You are living inside Moon 10 right now! The screen in your hands combines ancient math (0–9 & algebra), printing’s knowledge explosion, steam-age electrification, and light-speed subsea fiber.',
    commonTrap: {
      myth: 'Almost all international internet traffic travels wirelessly through satellites in outer space.',
      truth: 'Satellites are awesome for GPS and remote regions, yet over 95% of intercontinental internet data actually flashes as laser pulses through glass fiber-optic cables resting on the ocean floor!'
    },
    missionText: 'Launch orbital relays linking all 6 continents and advance through all 4 modern milestones to ignite the Connected Planet!',
    formula: {
      eq: 'Global Telecom + Diplomacy + Science → Shared Planet',
      plain: 'After devastating 20th-century world wars, humanity built multilateral diplomacy (the UN), stepped onto the Moon, and wired all six continents together — turning local challenges into shared planetary choices.',
      units: [
        { sym: '1945 UN', name: 'Multilateral Diplomacy', desc: 'Global forum founded after WWII to prevent catastrophic wars and uphold human rights' },
        { sym: '1969', name: 'Spaceflight & Earthrise', desc: 'Apollo missions giving humanity its first live view of Earth as one fragile borderless sphere' },
        { sym: 'Fiber/Orb', name: 'Light-Speed Networks', desc: 'Subsea glass cables and orbital satellites shrinking global messages to milliseconds' }
      ],
      whatIf: 'What if humanity had never created shared global standards (like internet protocols, aviation rules, and health alerts)? Planes couldn’t cross borders safely and messages would stop at every coastline!'
    },
    history: {
      era: '1945 CE & 1968–1969 CE',
      who: 'UN Charter Signers & Apollo Crews',
      story: 'In 1945, 50 nations signed the United Nations Charter vowing "to save succeeding generations from the scourge of war." Just 23 years later, Apollo 8’s *Earthrise* photograph showed humanity our entire blue home hanging alone in dark space — inspiring modern global environmentalism!'
    },
    quiz: [
      {
        id: 'h10q1',
        q: 'Why did 50 nations establish the United Nations in 1945 right after World War II?',
        opts: [
          'To create a permanent diplomatic forum to prevent global wars and promote human rights and cooperation',
          'To abolish all local languages worldwide',
          'To ban international trade across oceans'
        ],
        ans: 0,
        hint: 'Think about the catastrophe humanity had just survived in 1939–1945 and what nations vowed never to repeat!',
        exp: 'Spot on! Multilateral diplomacy gave countries a standing table to resolve disputes, coordinate vaccines, and draft human rights standards.',
        boss: false
      },
      {
        id: 'h10q2',
        q: 'How does more than 95% of today’s international internet traffic actually cross between continents?',
        opts: [
          'Via fleets of cargo airplanes carrying hard drives',
          'As laser light pulses racing through undersea fiber-optic glass cables',
          'By acoustic sonar waves bouncing off whales'
        ],
        ans: 1,
        hint: 'Remember the cool link to Physics Level 9 (Total Internal Reflection inside glass fibers)!',
        exp: 'Cross-subject genius! Subsea fiber-optic cables carry nearly all global internet bandwidth while satellites add GPS and remote coverage.',
        boss: false
      },
      {
        id: 'h10q3',
        q: 'How did the 1968 *Earthrise* photo and 1969 Apollo 11 Moon landing shift human perspective?',
        opts: [
          'Seeing Earth from space as one small, borderless blue sphere sparked global environmental awareness and scientific ambition',
          'It proved the Moon was made of solid bronze',
          'It ended all interest in exploring science'
        ],
        ans: 0,
        hint: 'Picture watching live television from 240,000 miles away as Earth rises over the gray lunar horizon!',
        exp: 'Yes! Viewing our planet as one shared spacecraft reshaped environmental protection and international space cooperation.',
        boss: false
      },
      {
        id: 'h10q4',
        q: 'SYNTHESIS BOSS: Looking across all 10 Moons — from Uruk’s irrigation canals to the Silk Road, printing press, and global internet — what single repeating pattern drives human history?',
        opts: [
          'Whenever humans expand networks that share food, goods, or ideas, innovation speeds up — while also requiring smarter cooperation to handle shared risks',
          'Technology always stops changing after 100 years',
          'Geography and environment never influence human choices'
        ],
        ans: 0,
        hint: 'Connect river canals, Silk Road plagues, printing revolutions, and today’s climate and internet!',
        exp: 'CHRONOS Master Historian! Every leap in connectivity expands human creativity AND demands wiser global stewardship.',
        boss: true
      }
    ]
  }
];

export function getHistoryLevelById(id) {
  const num = Number(id);
  return HISTORY_LEVELS.find((lv) => lv.id === num);
}
