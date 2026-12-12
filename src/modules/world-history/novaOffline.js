/**
 * CHRONOS Offline Coach Nova — Grade-Adaptive Socratic World History Mentor
 * 100% offline, Chrome 69 / Safari 15 safe (no regex lookbehinds), concise
 * (max 2 short paragraphs), and strictly spoiler-free during Stage 3 check-ins.
 */
import { getHistoryLevelById } from './levels.js';

const GRADE_EXTEND = {
  explorer: {
    opener: 'Picture yourself stepping right into that scene:',
    nudge: 'What part of that story surprises you the most?',
    study: 'Great history explorers don’t just memorize dates — they turn every era into a story: WHO was there, WHAT problem they faced, and WHAT clever solution changed everything!\n\nTry telling the story of a level out loud in 3 sentences like a movie trailer — if you can explain why it happened, you already own it!'
  },
  voyager: {
    opener: 'Follow the cause-and-effect chain here:',
    nudge: 'How did one breakthrough here set up the next era?',
    study: 'To level up in middle-school history, stop memorizing isolated flashcards and start linking chains of Cause → Turning Point → Ripple Effect!\n\nWhenever you study a topic, ask two quick questions: "What problem sparked this change?" and "Who gained or lost when it happened?"'
  },
  navigator: {
    opener: 'Here is the core mechanism driving this turning point:',
    nudge: 'Can you spot what would have changed if one driver vanished?',
    study: 'The fastest way to turn a History B into an A is thinking in systems instead of raw dates! For every era, anchor three pillars: Geography/Tech (what made it possible), Institutions (who held power), and Unintended Consequences (like Silk Road plagues or industrial pollution).\n\nWhen an exam asks a tricky "why" question, connect two eras together — that conceptual bridge earns top marks every time!'
  },
  scholar: {
    opener: 'Analytical lens (evidence & structural trade-offs):',
    nudge: 'What primary evidence or counter-argument complicates the textbook summary?',
    study: 'For Honors/AP synthesis (DBQs and LEQs), pair structural causation with primary-source nuance: always ask whose voices are preserved in the archive (like Kushim’s tablets or Olympe de Gouges) and whose are excluded.\n\nFrame arguments around continuity vs. change over time (CCOT) — comparing how trade, state capacity, and ideology interact across regions separates a 5 from a 3!'
  }
};

function getBand(gradeLevel) {
  return GRADE_EXTEND[gradeLevel] || GRADE_EXTEND.navigator;
}

const HISTORY_LAB_COACH = {
  1: 'Watch the balance between your Irrigation Canals and Grain Storage! Open canals wide enough to turn the valley green without spilling into destructive floods, and build storage reserves so your settlement scales smoothly past 5,000 citizens.\n\nNotice how water control and surplus work together — too much flow floods crops, while too little stalls population growth.',
  2: 'Bronze requires global teamwork! First open BOTH the Copper and Tin trade routes so both metals reach your furnace, then dial the smelter mix into the 88–92% Copper / 8–12% Tin sweet spot.\n\nPure copper bends too softly and excess tin turns brittle — hit that ~90/10 window to forge durable Bronze!',
  3: 'Toggle your city-state government over to Direct Democracy so citizens gather on the Pnyx hill, then rally Assembly turnout until you clear at least 60% Quorum to pass the civic decree!\n\nCompare how Monarchy and Oligarchy concentrate decisions in tiny hands while Direct Democracy depends on active citizen participation.',
  4: 'Light up at least 3 Eurasian relay hubs along the Silk Road web so caravans and monsoon ships can carry BOTH Silk and Papermaking all the way from Chang’an west to Rome!\n\nWatch how each active oasis hub acts like a relay runner handing off cargo and technologies across continents.',
  5: 'Three engineering checks lock this Roman marvel in place: first tap Lock Keystone to seat the glowing crown wedge at the top of the arch, fine-tune the Aqueduct slope right between 0.3° and 0.7°, and tap Open Water Gate to release steady flow!\n\nToo flat (< 0.3°) and water stalls; too steep (> 0.7°) and rushing water surges over the walls — hold the gentle gravity sweet spot to fill Rome’s basin!',
  6: 'Aim your brass 3D Astrolabe sighting bar up at Polaris around 33° (±3°) — matching Baghdad’s real-world 33° N latitude! Then link all 3 Golden Age knowledge hubs across Afro-Eurasia.\n\nRemember the navigator’s rule: in the Northern Hemisphere, Polaris’s angle above the horizon equals your exact Latitude!',
  7: 'Dial your Departure Latitude into the 15°–28° N NE Trade Winds band and tap Set Sail to ride the Atlantic’s giant clockwise wind gyre west to the Americas and back east on the Westerlies!\n\nOnce your loop closes (or anytime), tap Exchange Map to reveal the two-way Columbian Exchange arcs showing how crops, livestock, and diseases reshaped both hemispheres.',
  8: 'Crank Steam Boiler Pressure and Rail Speed high enough to push Industrial Output to 80 or above — while keeping a sharp eye on the boiler safety gauge so pressure stays cleanly in the green!\n\nEarly industrial engineers faced this exact balancing act: maximizing rotary power and rail throughput without blowing a boiler.',
  9: 'Adjust Executive, Legislative, and Judicial powers so EVERY single pillar sits inside the healthy 25%–42% balance band! When no single branch dominates, watch the Constitutional Dome lock smoothly into stability.\n\nNotice how letting any branch surge past half tilts the entire constitutional structure toward unchecked rule.',
  10: 'Launch orbital relay satellites to bridge all 6 inhabited continents, then step forward through all 4 modern milestones (1900 Telegraph → 1945 UN → 1969 Moon → Global Net) to ignite the Connected Planet!\n\nWatch communication lag shrink from days and minutes down to instant light-speed pulses.'
};

const HISTORY_QUIZ_FALLBACK = {
  1: 'Trace the river-valley chain without skipping a link: fertile silt feeds reliable crops, extra stored grain frees people from farming all day, and shared canals require organized teamwork. Which option fits that chain?',
  2: 'Remember why Bronze Age states couldn’t stay isolated: copper and tin lived far apart, ~90/10 alloying fixed soft copper, and early clay tablets began as practical city tallies. Which choice matches the evidence?',
  3: 'Keep both sides of Classical Athens in mind: citizens voted directly on the Pnyx hill (rather than electing senators), yet women, enslaved people, and foreigners were excluded. Which option reflects that reality?',
  4: 'Picture the Silk Road as a multi-hub relay race on land AND monsoon seas — carrying lightweight valuables, world-changing paper technology, and unfortunately hitchhiking germs too!',
  5: 'Focus on Roman structural physics: curved stone arches turn downward weight into compression locked by the top center block, and aqueducts relied purely on a surveyed gentle gravity slope!',
  6: 'Zoom out to all of Afro-Eurasia (Baghdad, Timbuktu, Córdoba, Song China): Polaris’s horizon angle reveals North Latitude, and cross-cultural translation sparked algebra, optics, and compass navigation!',
  7: 'Link three drivers of 1450–1750: cheap movable print multiplied shared knowledge, clockwise Atlantic winds carried round-trip sails, and hemispheres swapped crops alongside devastating virgin-soil epidemics.',
  8: 'Weigh both sides of steam power: coal engines freed factories from rivers and fast railroads required synchronized clocks — driving huge output alongside urban crowding, pollution, and raw-material rivalries.',
  9: 'Contrast top-down royal command with bottom-up citizen consent: balanced branches prevent tyranny, and Haiti pushed universal liberty to abolish slavery across the Atlantic wave of revolutions.',
  10: 'Connect modern milestones: 1945 diplomacy aimed to prevent global war, light pulses through ocean-floor glass carry almost all global internet data, and expanding networks always demand wiser cooperation!'
};

const HISTORY_QUIZ_NUDGE_RULES = [
  {
    levelId: 1,
    match: ['river valleys', 'nile and tigris', 'earliest large cities'],
    reply: 'Picture what seasonal river floods leave behind once the water drains back: dark, nutrient-rich mud coating the valley floor!\n\nHow did that annual gift make farming wildly more reliable than dry deserts or rocky peaks?'
  },
  {
    levelId: 1,
    match: ['full-time potters', 'instead of farming'],
    reply: 'Ask a simple practical question: if a potter or brickmaker spends all week making jars instead of planting wheat, who grows their dinner?\n\nFarmers had to harvest and store EXTRA food beyond what their own families needed!'
  },
  {
    levelId: 1,
    match: ['large-scale irrigation', 'communities were organized'],
    reply: 'Imagine digging miles of canals and deciding which village opens its sluice gates first during a dry summer.\n\nCan hundreds of families pull that off randomly, or does it require shared rules, planners, and organized leadership?'
  },
  {
    levelId: 1,
    match: ['no sluice gates', 'zero extra grain', 'fierce flood'],
    reply: 'Look at BOTH missing safeguards in the question: zero flow control AND zero stored emergency reserves!\n\nWhen wild floodwaters rush unchecked across unguarded fields with empty granaries, what happens to the town’s harvest and survival?'
  },
  {
    levelId: 2,
    match: ['long-distance trade networks', 'invention of bronze'],
    reply: 'Check the two raw ingredients you needed to smelt Bronze in your lab: Copper and Tin!\n\nCould one valley usually dig up BOTH metals right in its own backyard, or did caravans have to fetch them from distant regions?'
  },
  {
    levelId: 2,
    match: ['100% pure copper', 'bronze mix'],
    reply: 'Recall the three strength cards in the Bronze comic: 100% pure copper vs. 90/10 Bronze vs. high-tin brittle mix!\n\nWhat physical flaw made pure unalloyed copper frustrating for heavy plows and axes?'
  },
  {
    levelId: 2,
    match: ['original everyday purpose', 'cuneiform writing', 'tablets from uruk'],
    reply: 'Think of Kushim — the oldest named person in human history! Was he writing superhero epics, or signing clay tallies of barley jars and shipments?\n\nPractical city business came centuries before literature!'
  },
  {
    levelId: 2,
    match: ['1200 bce', 'ironworking spread', 'trade lanes'],
    reply: 'When wars disrupted distant caravans around 1200 BCE, one scarce Bronze ingredient suddenly stopped arriving at city forges!\n\nIf you can no longer import rare tin, why would smiths pivot to a tougher metal whose ore sits right underground almost everywhere?'
  },
  {
    levelId: 3,
    match: ['direct democracy', 'representative democracy'],
    reply: 'Zoom in on the word "Direct"! In modern large countries, we elect representatives to vote on our behalf — what did Athenian citizens do on the Pnyx hillside instead?'
  },
  {
    levelId: 3,
    match: ['oligarchy', 'holds political power'],
    reply: 'Think back to the three power diagrams side by side: Monarchy (1 ruler), Democracy (citizen assembly), and the middle one ruled by a small elite council!\n\nWhich option matches "rule by the few"?'
  },
  {
    levelId: 3,
    match: ['share of people', 'actually held the right to vote'],
    reply: 'Count who was left OUT of the Athenian Assembly: women, enslaved workers, and foreign-born residents (metics)!\n\nOnce you exclude all three groups, roughly how small was the slice of free adult Athenian-born men left voting?'
  },
  {
    levelId: 3,
    match: ['daily payments', 'jury duty', 'pericles'],
    reply: 'Put yourself in the sandals of a poor Athenian potter or dockworker! If attending a full-day Assembly meeting meant losing a whole day’s wages, could you afford to show up without small public pay?\n\nWho would end up running every vote if only unpaid volunteers could attend?'
  },
  {
    levelId: 4,
    match: ['4,000+ miles', 'chang’an and rome'],
    reply: 'Imagine walking across burning deserts, icy mountain passes, and ten different languages by yourself! Instead of one lone traveler, picture a track relay team passing cargo from one regional merchant to the next.\n\nWhich option describes that oasis-to-oasis handoff?'
  },
  {
    levelId: 4,
    match: ['world-changing technology', 'westward', 'from china'],
    reply: 'Think of an everyday material sitting on desks in every school on Earth — invented in Han China and carried west through Samarkand and Baghdad to replace pricey animal skins!\n\nWhich invention matches that timeline (long before steam or satellites)?'
  },
  {
    levelId: 4,
    match: ['indian ocean maritime', 'camel caravans'],
    reply: 'Compare loading heavy sacks of pepper, pottery, and timber onto a single camel versus onto the wide cargo deck of a monsoon sailing ship!\n\nWhich mode of transport moves bulk goods faster and cheaper per pound?'
  },
  {
    levelId: 4,
    match: ['pax romana', 'what else unfortunately', 'trade boomed'],
    reply: 'When thousands of merchants, sailors, and ships connect crowded cities across Eurasia rapidly, not everything riding aboard is silk or spices!\n\nWhat microscopic hitchhikers spread along the exact same bustling trade lanes?'
  },
  {
    levelId: 5,
    match: ['wider gap', 'flat stone beam', 'semicircular stone arch'],
    reply: 'Stone is rock-solid when squeezed tightly together (compression) but cracks fast when stretched across a long flat span.\n\nHow does curving stones into a semicircle redirect downward weight safely into the thick side piers?'
  },
  {
    levelId: 5,
    match: ['powered the water', 'water flowing 50 miles', 'through a roman aqueduct'],
    reply: 'Remember the slope slider you tuned in the Roman Aqueduct lab (~0.3°–0.7° downhill)! Did the Romans plug in electric motors, or let one invisible natural force pull water gently downhill for 50 miles?'
  },
  {
    levelId: 5,
    match: ['wedge-shaped block', 'very top center', 'stone arch'],
    reply: 'Picture building both curved halves of a stone arch from the sides upward — until you drop that final wedge-shaped stone into the very top gap!\n\nWithout it locked tight, both sides fall inward; with it, what does the whole arch do?'
  },
  {
    levelId: 5,
    match: ['1 million residents', 'sewers', 'paved roads'],
    reply: 'Think of the two fast killers of any packed ancient city: contaminated water spreading disease, and local farms unable to feed a million mouths.\n\nHow did fresh aqueducts, drainage sewers, and paved supply roads solve BOTH problems at once?'
  },
  {
    levelId: 6,
    match: ['polaris', 'angle above the horizon', 'astrolabe'],
    reply: 'Remember Baghdad in the 3D Astrolabe lab: Baghdad sits at 33° North, and Polaris sits right at 33° above the northern horizon! At the North Pole (90° N), Polaris sits straight overhead at 90°.\n\nWhich map coordinate (North–South position) matches that angle?'
  },
  {
    levelId: 6,
    match: ['reject calling', 'dark age'],
    reply: 'Zoom your map camera out from Western Europe to look across Baghdad, Córdoba, Timbuktu, India, and Song China between 600 and 1450 CE!\n\nWas science frozen globally, or booming with libraries, optics, compasses, and universities?'
  },
  {
    levelId: 6,
    match: ['algebra', 'algorithm', '9th-century scholar'],
    reply: 'Say the word "algorithm" slowly out loud and compare it to the three names in the options! One of those three scholars worked at Baghdad’s House of Wisdom in the 800s CE (long after Caesar and long before James Watt).'
  },
  {
    levelId: 6,
    match: ['song china invented', 'mediterranean sailors'],
    reply: 'Connect Moon 4 (Eurasian Trade Webs) to Moon 6 (Golden Age Translation Hubs)! How did Chinese paper and magnetic compasses travel slowly westward across Asia and the Middle East over several centuries?'
  },
  {
    levelId: 7,
    match: ['gutenberg', 'movable-type', 'literacy'],
    reply: 'Compare one scribe spending six months hand-copying a single manuscript versus a metal-type press stamping out a thousand affordable, identical copies!\n\nHow does making books cheap and identical supercharge both reading and scientific debate?'
  },
  {
    levelId: 7,
    match: ['round-trip voyages', 'atlantic ocean'],
    reply: 'Picture the giant clockwise wind wheel spinning over the Atlantic Ocean! Ships couldn’t fight straight into headwinds — so which two planetary wind belts carried sails west in the south and back east further north?'
  },
  {
    levelId: 7,
    match: ['originated in the americas', 'afro-eurasian diets'],
    reply: 'Play a quick pre-1492 kitchen check: did ancient Romans eat tomato sauce, or medieval Irish farmers dig up potatoes, or ancient Europe have chocolate (cacao)?\n\nPick the group of crops that grew ONLY in the Americas before 1492!'
  },
  {
    levelId: 7,
    match: ['catastrophic losses', 'indigenous populations'],
    reply: 'Afro-Eurasian cities had lived closely packed beside domesticated pigs, cows, and horses for millennia — building partial immunities to deadly germs that had NEVER existed in the Americas.\n\nWhat happened when those Old World microbes arrived in populations with zero prior exposure?'
  },
  {
    levelId: 8,
    match: ['james watt', 'rotary steam engine', 'game-changer'],
    reply: 'Before Watt’s rotary engine, big textile mills relied on waterwheels — meaning you could ONLY build a factory right beside a fast-flowing river!\n\nWhat geographical freedom did burning coal for steam give factory builders?'
  },
  {
    levelId: 8,
    match: ['synchronized schedules', 'surprising everyday modern'],
    reply: 'Before express trains, every city set 12:00 noon whenever the sun peaked directly over its own town square — meaning neighboring cities were 10 or 15 minutes apart!\n\nWhat global clock system did railroads force nations to adopt so train schedules matched?'
  },
  {
    levelId: 8,
    match: ['both major sides', 'early 19th-century industrialization'],
    reply: 'Remember the dual-line chart from Panel 3: one emerald curve climbing up AND one coral curve climbing right beside it!\n\nLook for the choice that honestly includes BOTH booming factory production AND harsh social/environmental costs.'
  },
  {
    levelId: 8,
    match: ['overseas colonies', 'raw materials', 'cotton, rubber'],
    reply: 'Picture giant steam-powered mills spinning cotton cloth 50× faster than hand looms! They quickly outgrew what one small island nation could harvest or buy on its own.\n\nWhat twin economic hunger pushed industrial empires overseas?'
  },
  {
    levelId: 9,
    match: ['john locke', 'social contract', 'legitimate authority'],
    reply: 'Picture the flipped arrow in Panel 1! Absolutism said authority dropped down from a king’s royal bloodline — where did Enlightenment thinkers say rightful power comes from instead?'
  },
  {
    levelId: 9,
    match: ['montesquieu', 'dividing government authority', 'legislative, executive, and judicial'],
    reply: 'Remember your 3D Constitutional Dome! When lawmakers, leaders, and judges sit in three separate branches, each one can stop another from overstepping.\n\nWhat danger does splitting authority prevent?'
  },
  {
    levelId: 9,
    match: ['haitian revolution', 'uniquely groundbreaking'],
    reply: 'Think about the bold promise of "universal liberty" — and who actually extended that promise to end slavery and win independence in the Caribbean between 1791 and 1804!'
  },
  {
    levelId: 9,
    match: ['three continents', 'within 50 years', 'pamphlets'],
    reply: 'Put Moon 7 and Moon 9 together! How did fiery essays, constitutions, and news of revolutions leap so quickly from Philadelphia to Paris, Port-au-Prince, and Caracas in the late 1700s?'
  },
  {
    levelId: 10,
    match: ['united nations', '1945', 'world war ii'],
    reply: 'In 1945, humanity had just witnessed two catastrophic world wars in 30 years. Fifty nations gathered in San Francisco to build a standing diplomatic table.\n\nWhat was their core mission for future generations?'
  },
  {
    levelId: 10,
    match: ['95%', 'internet traffic', 'between continents'],
    reply: 'Don’t fall for the classic satellite myth! Almost all intercontinental streaming, emails, and websites flash at the speed of light through hair-thin glass tubes lying right on the ocean floor.\n\nWhich choice describes those underwater glass links?'
  },
  {
    levelId: 10,
    match: ['earthrise', 'apollo 11', 'perspective'],
    reply: 'Imagine seeing Earth for the first time from 240,000 miles away — a glowing blue marble floating alone in pitch-black space with zero country borders visible!\n\nHow did that iconic image shift how humans thought about our shared planet?'
  },
  {
    levelId: 10,
    match: ['all 10 moons', 'single repeating pattern', 'drives human history'],
    reply: 'Zoom out across the whole CHRONOS map: river canals, Bronze trade, Silk Road relays, printing presses, steam rails, and the global internet all expanded human connection!\n\nWhat paired opportunity AND responsibility appears every single time humanity connects wider?'
  }
];

function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function buildWordPatterns(exact = [], prefix = [], extra = []) {
  const exactRegs = exact.map((w) => new RegExp(`\\b${escapeRegex(w)}\\b`, 'i'));
  const prefixRegs = prefix.map((w) => new RegExp(`\\b${escapeRegex(w)}`, 'i'));
  return [...exactRegs, ...prefixRegs, ...extra];
}

const HISTORY_TOPIC_LIBRARY = [
  {
    levelId: 1,
    primary: buildWordPatterns(
      ['river', 'rivers', 'silt', 'floodplain', 'irrigation', 'canal', 'canals', 'surplus', 'ziggurat', 'uruk', 'mesopotamia', 'sumer', 'tigris', 'euphrates', 'nile', 'indus', 'granary', 'granaries', 'sluice'],
      ['specializ'],
      [/\bfirst\s+cit(?:y|ies)\b/i]
    ),
    secondary: buildWordPatterns(['flood', 'floods', 'grain', 'farming', 'city', 'cities']),
    reply: 'Early civilizations hugged big river valleys (Tigris-Euphrates, Nile, Indus, Yellow River) because seasonal floods dropped dark, fertile silt every year! Pairing silt with gated irrigation canals produced a food SURPLUS.\n\nOnce stored grain could feed non-farmers, people specialized as builders, potters, scribes, and leaders — sparking humanity’s very first cities!'
  },
  {
    levelId: 2,
    primary: buildWordPatterns(
      ['bronze', 'copper', 'tin', 'alloy', 'cuneiform', 'stylus', 'kushim', 'tablet', 'tablets', 'smelt', 'smelting', 'iron', 'ironworking', 'ledger', 'ledgers'],
      ['metallurg', 'scrib'],
      [/\b90\s*\/\s*10\b/, /\bbronze\s+age\b/i, /\bwriting\b/i]
    ),
    secondary: buildWordPatterns(['metal', 'forge', 'clay', 'receipt', 'receipts']),
    reply: 'Pure copper bends too softly, so ancient smiths mixed ~90% Copper with ~10% Tin to forge tough Bronze! Because copper and tin mines sat far apart, Bronze Age states depended on vast trade networks.\n\nTracking all those barley jars, copper ingots, and taxes on wet clay tablets sparked Cuneiform — proving writing began as practical accounting receipts before poetry!'
  },
  {
    levelId: 3,
    primary: buildWordPatterns(
      ['athens', 'athenian', 'polis', 'democracy', 'democratic', 'monarchy', 'oligarchy', 'pnyx', 'quorum', 'pericles', 'ostraka', 'ostracism', 'metics', 'bema', 'sparta', 'citizen', 'citizenship'],
      ['democra', 'assembl'],
      [/\bdirect\s+democracy\b/i]
    ),
    secondary: buildWordPatterns(['vote', 'voting', 'greece', 'greek', 'decree']),
    reply: 'Classical Athens tested a bold alternative to kings (Monarchy) and elite councils (Oligarchy): Direct Democracy, where citizens gathered on the Pnyx hill to debate and vote on laws themselves once Quorum was met!\n\nHonest nuance matters too: only free adult Athenian-born men (~15–20%) could vote — women, enslaved workers, and foreign residents (metics) were excluded.'
  },
  {
    levelId: 4,
    primary: buildWordPatterns(
      ['silk', 'silk road', 'silk roads', 'samarkand', 'kashgar', 'alexandria', 'monsoon', 'caravan', 'caravans', 'caravanserai', 'relay', 'papermaking', 'zhang qian', 'pax romana', 'han', 'spices', 'buddhism'],
      ['eurasi', 'maritim'],
      [/\bchang['’]?an\b/i]
    ),
    secondary: buildWordPatterns(['paper', 'trade', 'merchant', 'merchants', 'plague', 'rome']),
    reply: 'The Silk Road wasn’t one paved highway — it was a relay web of desert oasis hubs (Chang’an → Kashgar → Samarkand → Rome) PLUS Indian Ocean monsoon sea lanes! Goods changed hands dozens of times along the way.\n\nEven bigger than luxury silk or spices, those exact same merchant routes diffused world-changing ideas like papermaking, astronomy, and Buddhism across Afro-Eurasia!'
  },
  {
    levelId: 5,
    primary: buildWordPatterns(
      ['arch', 'arches', 'keystone', 'aqueduct', 'aqueducts', 'pozzolana', 'concrete', 'vitruvius', 'pont du gard', 'pantheon', 'sewer', 'sewers', 'compression', 'gradient', 'pier', 'piers'],
      ['architect', 'engineer'],
      [/\broman\s+(?:arch|aqueduct|road|concrete|engineer)/i]
    ),
    secondary: buildWordPatterns(['slope', 'gravity', 'water', 'bridge', 'bridges', 'roman', 'rome']),
    reply: 'Roman engineers turned structural physics into empire-building! A semicircular stone arch locked by its center Keystone redirects downward weight smoothly into compression down into solid side piers.\n\nMeanwhile, aqueducts ran purely on GRAVITY along an ultra-gentle ~0.3°–0.7° slope — delivering fresh mountain water over 50 miles so Rome could sustain over a million residents!'
  },
  {
    levelId: 6,
    primary: buildWordPatterns(
      ['astrolabe', 'polaris', 'latitude', 'baghdad', 'house of wisdom', 'timbuktu', 'cordoba', 'córdoba', 'song china', 'al-khwarizmi', 'khwarizmi', 'algebra', 'algorithm', 'algorithms', 'sankore', 'dark ages', 'dark age', 'golden age', 'golden ages'],
      ['manuscript', 'scholars', 'translat'],
      [/\b33°/, /\b0[-–]9\b/]
    ),
    secondary: buildWordPatterns(['medieval', 'library', 'libraries', 'islamic', 'mali', 'compass']),
    reply: 'Calling 600–1450 CE a global "Dark Age" misses half the planet! Baghdad’s House of Wisdom, Córdoba, Mali’s Timbuktu, and Song China sparked blazing Golden Ages in algebra (Al-Khwarizmi), optics, hospitals, compasses, and printing.\n\nAnd their pocket brass Astrolabe was pure sky geometry: sighting Polaris’s angle above the horizon gave travelers their exact North Latitude (33° in Baghdad)!'
  },
  {
    levelId: 7,
    primary: buildWordPatterns(
      ['gutenberg', 'printing press', 'movable type', 'gyre', 'trade winds', 'westerlies', 'columbian exchange', 'columbus', 'caravel', 'caravels', 'volta do mar', 'smallpox', 'potatoes', 'maize', 'cacao', 'tomatoes'],
      ['print', 'voyag', 'epidemic', 'navigat'],
      [/\b1492\b/, /\bflat\s+earth\b/i]
    ),
    secondary: buildWordPatterns(['compass', 'atlantic', 'ocean', 'press', 'crops', 'books', 'literacy']),
    reply: 'Two breakthroughs reshaped the planet around 1450–1500: movable-type presses multiplied affordable books (supercharging literacy and science), while compasses and the Atlantic’s clockwise wind gyre (Trade Winds west, Westerlies east) enabled round-trip ocean crossings!\n\nThe post-1492 Columbian Exchange transformed global diets with American potatoes and maize — while Old World epidemics devastated Indigenous populations lacking prior immunity.'
  },
  {
    levelId: 8,
    primary: buildWordPatterns(
      ['steam', 'watt', 'james watt', 'boiler', 'railroad', 'railroads', 'locomotive', 'locomotives', 'coal', 'factory', 'factories', 'time zones', 'time zone', 'sadler', 'urbanization', 'smokestack', 'imperialism', 'co2'],
      ['industrial', 'mechaniz'],
      [/\bchild\s+labor\b/i, /\bsteam\s+engine\b/i, /\bco[2₂]/i]
    ),
    secondary: buildWordPatterns(['gears', 'rail', 'trains', 'pollution', 'carbon', 'output']),
    reply: 'James Watt’s rotary steam engine turned coal heat into continuous spinning power — freeing factories from riverbanks and putting steam on iron rails! Railroads shrank days into hours and even forced nations to invent standardized Time Zones.\n\nIndustrialization brought huge jumps in affordable goods alongside crowded cities, child-labor reform fights, overseas resource rivalries, and the steep climb of fossil-fuel CO₂.'
  },
  {
    levelId: 9,
    primary: buildWordPatterns(
      ['enlightenment', 'social contract', 'locke', 'john locke', 'montesquieu', 'rousseau', 'checks and balances', 'separation of powers', 'constitution', 'constitutional', 'legislative', 'executive', 'judicial', 'haiti', 'haitian', 'toussaint', 'louverture', 'olympe', 'abolition', 'absolutism', 'divine right'],
      ['revolut', 'independ'],
      [/\b1776\b/, /\b1789\b/, /\b1804\b/, /\bnatural\s+rights\b/i]
    ),
    secondary: buildWordPatterns(['rights', 'liberty', 'freedom', 'pillars', 'dome', 'branches', 'king']),
    reply: 'Enlightenment thinkers flipped politics upside down: under Locke’s Social Contract, governments earn legitimacy from citizen consent, and Montesquieu’s three balanced branches (Legislative, Executive, Judicial) stop any leader from grabbing unchecked power!\n\nThose ideas sparked Atlantic waves across the U.S. (1776), France (1789), Latin America, and Haiti (1791–1804) — where formerly enslaved citizens abolished slavery and built the first independent Black republic.'
  },
  {
    levelId: 10,
    primary: buildWordPatterns(
      ['telegraph', 'united nations', 'un charter', 'apollo', 'moon landing', 'earthrise', 'fiber optic', 'fiber-optic', 'subsea', 'internet', 'satellite', 'satellites', 'globalization', 'multilateral', 'decolonization'],
      ['telecomm', 'interdepend'],
      [/\b1945\b/, /\b1969\b/, /\bconnected\s+planet\b/i]
    ),
    secondary: buildWordPatterns(['modern', 'global', 'planet', 'fiber', 'continents', 'climate']),
    reply: 'In one breathtaking century, humanity jumped from Morse-code telegraphs (1900) to United Nations diplomacy (1945), Apollo 11 on the Moon (1969), and instant light-speed networks connecting all 6 inhabited continents!\n\nFun fact: over 95% of international internet data actually flashes as laser light through ocean-floor fiber-optic glass cables, while orbital satellites add GPS and remote reach!'
  }
];

function findBestHistoryTopicReply(text, activeLevelId = 0) {
  let bestEntry = null;
  let bestScore = 0;
  let bestPrimaryHits = 0;

  for (const entry of HISTORY_TOPIC_LIBRARY) {
    let primaryHits = 0;
    let score = 0;
    for (const rx of entry.primary) {
      if (rx.test(text)) {
        primaryHits += 1;
        score += 4;
      }
    }
    for (const rx of entry.secondary) {
      if (rx.test(text)) score += 1;
    }
    if (score > 0 && activeLevelId && entry.levelId === activeLevelId) {
      score += 2;
    }
    if (score > bestScore) {
      bestScore = score;
      bestPrimaryHits = primaryHits;
      bestEntry = entry;
    }
  }

  return bestEntry
    ? { reply: bestEntry.reply, levelId: bestEntry.levelId, primaryHits: bestPrimaryHits }
    : null;
}

function adaptReplyForGrade(reply, gradeLevel, matchedLevelId) {
  const matchedLevel = matchedLevelId ? getHistoryLevelById(matchedLevelId) : null;
  const briefs = matchedLevel && matchedLevel.gradeBriefs ? matchedLevel.gradeBriefs : null;
  const parts = reply.split('\n\n');
  const p1 = parts[0];

  if (gradeLevel === 'explorer') {
    if (briefs && briefs.explorer) {
      return `${p1}\n\nExplorer takeaway: ${briefs.explorer}`;
    }
    return `${p1}\n\n${parts[1] || 'Imagine walking down that street yourself — what would you notice first?'}`;
  }
  if (gradeLevel === 'voyager') {
    if (briefs && briefs.voyager) {
      return `${p1}\n\nCause-and-effect spotlight: ${briefs.voyager}`;
    }
    return `${p1}\n\n${parts[1] || 'Cause-and-effect check: what happened right after this turning point?'}`;
  }
  if (gradeLevel === 'scholar' && briefs && briefs.scholar) {
    return `${p1}\n\nScholar lens: ${briefs.scholar}`;
  }
  return parts.slice(0, 2).join('\n\n');
}

function buildHistoryQuizHint(prompt, context) {
  const lowerPrompt = prompt.toLowerCase();
  const combined = `${context.quizQuestion || ''} ${prompt}`.toLowerCase();
  const activeLevelId = Number(context.levelId) || 0;
  const askedDirectAnswer = /\b(tell me the answer|just give|which option|is it a|is it b|is it c|what is the answer|answer please)\b/.test(lowerPrompt);

  const orderedRules = activeLevelId
    ? [
        ...HISTORY_QUIZ_NUDGE_RULES.filter((r) => r.levelId === activeLevelId),
        ...HISTORY_QUIZ_NUDGE_RULES.filter((r) => r.levelId !== activeLevelId)
      ]
    : HISTORY_QUIZ_NUDGE_RULES;

  let nudge = null;
  for (const rule of orderedRules) {
    if (rule.match.some((kw) => combined.includes(kw))) {
      nudge = rule.reply;
      break;
    }
  }

  if (!nudge) {
    nudge = HISTORY_QUIZ_FALLBACK[activeLevelId] ||
      'Zoom out and trace the cause-and-effect chain: what real problem were people trying to solve in this era, and which choice fits the geography and technology of that time?\n\nEliminate anything that belongs to a totally different century — which option clicks now?';
  }

  if (askedDirectAnswer) {
    const firstPara = nudge.split('\n\n')[0];
    return `I won’t spoil your detective moment by handing over the letter — you’re one clue away! Here is the key historical nudge:\n\n${firstPara}`;
  }
  return nudge;
}

function buildChronicleDecodeReply(prompt, context) {
  const activeLevelId = Number(context.levelId) || 0;
  const level = activeLevelId ? getHistoryLevelById(activeLevelId) : null;
  const topicMatch = findBestHistoryTopicReply(prompt, activeLevelId);
  if (topicMatch) {
    return adaptReplyForGrade(topicMatch.reply, context.gradeLevel, topicMatch.levelId);
  }
  if (level && level.formula) {
    return `Chronicle Turning Point for Moon ${level.id} (${level.title}): ${level.formula.eq}. ${level.formula.plain}\n\nWhat-If counterfactual: ${level.formula.whatIf}`;
  }
  return 'Every turning point in World History follows a readable chain: a Resource or Idea sparks a Shift, which creates both new Opportunities and fresh Challenges!\n\nAsk me about any era — from Uruk’s rivers and Roman arches to Baghdad’s House of Wisdom or Haiti’s revolution — and we’ll unpack the chain together.';
}

function countTotalStars(stars) {
  if (!stars || typeof stars !== 'object') return 0;
  return Object.values(stars).reduce((acc, v) => acc + (Number(v) || 0), 0);
}

export function getHistoryOfflineNovaReply(prompt, context = {}) {
  const cleanPrompt = String(prompt || '').trim();
  const lower = cleanPrompt.toLowerCase();
  const levelId = Number(context.levelId) || 0;
  const stage = Number(context.stage) || 0;
  const gradeLevel = context.gradeLevel || 'navigator';
  const band = getBand(gradeLevel);
  const level = levelId ? getHistoryLevelById(levelId) : null;

  // 1. Stage 3 Quiz Mode: Strictly spoiler-free Socratic nudges!
  if (stage === 3) {
    return buildHistoryQuizHint(cleanPrompt, context);
  }

  // 2. Stage 2 Live 3D History Scene Coaching
  const asksLabHelp = /\b(hint|stuck|help|mission|slider|how do i|what do i|beat|complete|target|star|lab|scene|try|next)\b/.test(lower);
  if (stage === 2 && levelId && HISTORY_LAB_COACH[levelId] && (asksLabHelp || cleanPrompt.length < 18)) {
    const liveNote = context.labState ? `Checking your live scene (${context.labState}): ` : '';
    const parts = HISTORY_LAB_COACH[levelId].split('\n\n');
    return `${liveNote}${parts[0]}\n\n${parts[1] || 'Adjust one lever at a time and watch how the historical model responds!'}`;
  }

  // 3. Turning-Point / Chronicle Decoding
  if (/\b(turning point|chronicle|codex|decode|what if|counterfactual|drivers|cause and effect)\b/.test(lower)) {
    return buildChronicleDecodeReply(cleanPrompt, context);
  }

  // 4. High-Confidence Primary History Topic Match (checked BEFORE generic study tips!)
  const topicMatch = findBestHistoryTopicReply(cleanPrompt, levelId);
  const explicitStudyAsk = /\b(memoriz[a-z]* dates|study tip|study tips|exam prep|how do i study|dbq|leq|essay|homework|b into an a|b to an a)\b/.test(lower);
  if (topicMatch && topicMatch.primaryHits > 0 && !explicitStudyAsk) {
    return adaptReplyForGrade(topicMatch.reply, gradeLevel, topicMatch.levelId);
  }

  // 5. Grade-Adapted History Study, Essay & Exam Coaching
  if (/\b(memoriz[a-z]* dates|study tip|study tips|exam prep|how do i study|confus[a-z]*|memoriz[a-z]*|study|exam|quiz|essay|dbq|leq|grade|b into an a|b to an a|primary source|homework)\b/.test(lower)) {
    return band.study;
  }

  // 6. Secondary / General Topic Matching across all 10 History Moons
  if (topicMatch) {
    return adaptReplyForGrade(topicMatch.reply, gradeLevel, topicMatch.levelId);
  }

  // 6. Warm Greetings / Thanks / Who is Coach Nova
  if (/^(hi|hey|hello|yo|sup|good morning|good evening|thanks|thank you|thx)\b/.test(lower) || /\bwho are you\b/.test(lower)) {
    const earned = countTotalStars(context.stars);
    const starNote = earned > 0 ? `You’ve already charted ${earned} stars across CHRONOS — awesome work!` : 'Ready to explore 5,500 years of human turning points together!';
    const invite = level
      ? `Want a crisp story breakdown for Moon ${level.id} (${level.title}), or a live walkthrough of its 3D scene?`
      : 'Ask me about river cities, Bronze trade, Athenian democracy, the Silk Road, Roman engineering, Baghdad’s Golden Age, the Columbian Exchange, steam factories, revolutions, or our connected planet!';
    return `Hey! I’m Coach Nova, your story-first World History guide. ${starNote}\n\n${invite}`;
  }

  // 7. Context-Aware Active Moon Fallback (tailored to gradeLevel!)
  if (level) {
    if (stage === 2 && HISTORY_LAB_COACH[level.id]) {
      const livePrefix = context.labState ? `Right now your 3D scene reads ${context.labState}. ` : '';
      return `${livePrefix}${HISTORY_LAB_COACH[level.id]}`;
    }
    const brief = (level.gradeBriefs && level.gradeBriefs[gradeLevel]) || level.formula.plain;
    return `${band.opener} In Moon ${level.id} (${level.title}), ${brief}\n\nWatch out for a famous myth too — ${level.commonTrap.truth} ${band.nudge}`;
  }

  // 8. Global Grade-Aware Fallback
  const goalLine = context.goal ? `We’re charting a strong path toward your goal ("${context.goal}")!` : 'Every great historian starts by asking "why did things change?" instead of memorizing dry lists of dates!';
  return `${goalLine} Ask me about any era in CHRONOS — from Uruk’s rivers and Bronze ledgers to Silk Road relays, Timbuktu’s libraries, the Columbian Exchange, steam railroads, or constitutional rights.\n\n${band.nudge}`;
}
