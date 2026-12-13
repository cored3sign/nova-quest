/**
 * Nova Quest — Uncharted Star System Probe Transmissions (25 Systems)
 * Warm, curiosity-first real-world signals and 1-question intuition riddles
 * for every uncharted subject in UNCHARTED_SYSTEMS (src/modules/registry.js).
 */

export const PROBE_TRANSMISSIONS = {
  // ---- MATH & LOGIC (5) ----
  'algebra-functions': {
    signalTitle: 'Pattern Engine Online',
    signal:
      'Functions turn real-world change—from rocket fuel burn and viral music streams to video-game jump arcs—into clear visual shapes you can predict and steer.',
    riddle: {
      q: 'A lily pad doubles in area every single day, covering an entire pond on Day 20. On which day was the pond exactly HALF covered?',
      opts: ['Day 10', 'Day 19', 'Day 15'],
      ans: 1,
      hint: 'Step backward just one day from Day 20—if it doubles each day, how full was the pond the day before it finished?',
      exp: 'Aha! Exponential growth surprises linear intuition: doubling from half-full to full takes just ONE final day, so Day 19 is the halfway mark!'
    }
  },

  'geometry-trig': {
    signalTitle: 'Space & Angle Beacon',
    signal:
      'From ancient pyramid builders and GPS satellites to 3D animated worlds, geometry and trigonometry use triangles and circles to measure heights you could never reach with a tape measure.',
    riddle: {
      q: 'On a sunny afternoon, a 2-meter-tall sign casts a 3-meter shadow. Right beside it, a tall tree casts a 15-meter shadow. How tall is the tree?',
      opts: ['10 meters', '14 meters', '22.5 meters'],
      ans: 0,
      hint: 'Compare the two shadows first: how many times longer is the tree’s 15-meter shadow than the sign’s 3-meter shadow?',
      exp: 'Similar triangles to the rescue! The tree’s shadow is 5× longer (15 ÷ 3 = 5), so the tree must be 5× taller than the 2 m sign—exactly 10 meters!'
    }
  },

  'precalc-calculus': {
    signalTitle: 'Curved Motion Signal',
    signal:
      'Calculus is the language of smooth change—it lets engineers zoom in on curves until they look straight, unlocking instant speeds, roller-coaster loops, and planetary trajectories.',
    riddle: {
      q: 'If you zoom in closer and closer on a smooth circle—10×, 1,000×, a million times—what shape does that tiny piece of the curve start to look like?',
      opts: ['A jagged zigzag triangle', 'A tighter spiral', 'A nearly straight line'],
      ans: 2,
      hint: 'Think about standing in your own yard on a giant round planet—why does the ground right beneath your feet look flat?',
      exp: 'You just uncovered the heart of derivatives! Zoom in closely enough on any smooth curve and it looks like a straight tangent line—turning tricky curves into clean slopes!'
    }
  },

  'probability-stats': {
    signalTitle: 'Chance & Signal Pulse',
    signal:
      'Probability and statistics help us hear real patterns inside noisy data—whether forecasting storm paths, designing safer medicines, or separating wild coincidences from true causes.',
    riddle: {
      q: 'You flip a fair coin four times in a row and get Heads, Heads, Heads, Heads. On the 5th flip, what is the chance of landing on Tails?',
      opts: [
        'Much higher than 50%—Tails is "overdue!"',
        'Exactly 50%—a fair coin has no memory',
        'Under 10%—the coin is stuck on a Heads streak'
      ],
      ans: 1,
      hint: 'Does a metal coin remember what happened on its previous four flips?',
      exp: 'Sharp statistical instinct! Independent events have zero memory, so every fair flip stays 50/50—dodging the famous "Gambler’s Fallacy"!'
    }
  },

  'computer-science': {
    signalTitle: 'Binary Logic Stream',
    signal:
      'Every video game, Mars rover, and music app runs on billions of tiny ON/OFF switches following clever step-by-step recipes called algorithms.',
    riddle: {
      q: 'You are hunting for one secret name inside a sorted alphabetical list of 1,000 names. If you always check the middle name and discard the half that can’t contain it, at most how many guesses do you need?',
      opts: ['At most 10 guesses', 'Around 500 guesses', 'Exactly 1,000 guesses'],
      ans: 0,
      hint: 'Each guess cuts the search pile in half: 1,000 → 500 → 250 → 125… count how few halvings shrink 1,000 all the way down to 1!',
      exp: 'That is Binary Search! Because 2¹⁰ = 1,024, halving the list each step finds ANY name out of 1,000 in at most 10 guesses—and out of a billion in at most 30!'
    }
  },

  // ---- SCIENCES (4) ----
  chemistry: {
    signalTitle: 'Molecular Bond Echo',
    signal:
      'Chemistry is nature’s creative kitchen—rearranging the exact same tiny atoms into sparkling diamonds, rising bread, glowing fireflies, and life-saving medicines.',
    riddle: {
      q: 'Soft gray pencil graphite and a blazing hard diamond are both made of 100% pure carbon atoms. Why do they behave so completely differently?',
      opts: [
        'Diamond carbon atoms are heavier than graphite atoms',
        'Diamonds are soaked in frozen liquid nitrogen',
        'Their carbon atoms are bonded in different 3D geometric patterns'
      ],
      ans: 2,
      hint: 'Imagine snapping identical LEGO bricks together—can two builds made of the same bricks have totally different strength depending on how they interlock?',
      exp: 'Structure is destiny in chemistry! Graphite stacks carbon in slippery flat sheets that glide onto paper, while diamond locks those exact same atoms into a rigid 3D lattice!'
    }
  },

  'biology-genetics': {
    signalTitle: 'Living Code Frequency',
    signal:
      'Inside nearly every microscopic cell in your body sits a coiled molecular instruction manual—DNA—written in just four chemical letters that build everything from redwoods to hummingbirds.',
    riddle: {
      q: 'A muscle cell in your arm and a nerve cell in your brain carry the exact same DNA blueprint. How do they look and act so differently?',
      opts: [
        'Brain cells throw away 90% of their DNA before birth',
        'Each cell switches ON only the specific genes needed for its job',
        'Muscle cells borrow DNA from the food you eat'
      ],
      ans: 1,
      hint: 'Picture DNA as a giant cookbook shared by two chefs—one runs a bakery and one runs a soup kitchen. Do both chefs cook every recipe in the book?',
      exp: 'Gene regulation at work! Almost every cell keeps the complete DNA cookbook, yet reads only the exact chapters needed to become a beating heart cell, leaf cell, or neuron!'
    }
  },

  'astronomy-planetary': {
    signalTitle: 'Deep-Sky Starlight',
    signal:
      'Telescopes are real-life time machines: because starlight takes years—or billions of years—to cross space, every glance at the night sky looks directly into cosmic history.',
    riddle: {
      q: 'Sunlight takes about 8 minutes to travel from the Sun to Earth. If a bright solar flare erupts on the Sun right now, when do we first see it from Earth?',
      opts: ['Instantly at the exact same second', '24 hours later at sunrise', 'About 8 minutes later'],
      ans: 2,
      hint: 'Even the fastest thing in the universe—light—still needs travel time to cross 150 million kilometers of space!',
      exp: 'Cosmic time travel! Light races at ~300,000 km/s, so we always see the Sun as it shone ~8 minutes ago—and distant galaxies as they looked millions of years in the past!'
    }
  },

  'earth-climate': {
    signalTitle: 'Planetary Pulse Relay',
    signal:
      'Earth is a dynamic living engine where slowly drifting continents, deep ocean currents, and a thin blanket of air constantly sculpt mountains, coastlines, and weather.',
    riddle: {
      q: 'Why do coastal cities beside the ocean usually have milder summers and gentler winters than inland cities at the exact same latitude?',
      opts: [
        'Ocean water absorbs and releases huge amounts of heat slowly, acting like a giant thermostat',
        'Oceans reflect 100% of sunlight away from nearby beaches',
        'Inland cities sit much closer to the Sun'
      ],
      ans: 0,
      hint: 'On a sunny beach afternoon, compare how fast dry sand heats up versus cool ocean water!',
      exp: 'Water’s high heat capacity is Earth’s climate buffer! Oceans soak up summer warmth without overheating and gently release stored heat all winter long.'
    }
  },

  // ---- LANGUAGES (6) ----
  spanish: {
    signalTitle: 'Hola · Sol Frequency',
    signal:
      'Spoken across more than 20 countries, Spanish sings with crisp, reliable vowels—what you see is how you say it—and shares thousands of friendly word cousins with English!',
    riddle: {
      q: 'Spanish hides vivid everyday stories inside its words! The word "paraguas" blends "parar" (to stop) and "aguas" (waters—think aquarium). If rain starts pouring on a sunlit plaza, what handy item is a "paraguas"?',
      opts: ['A glass of icy lemonade', 'An umbrella', 'A bicycle bell'],
      ans: 1,
      hint: 'Picture what you pop open above your head to "stop the waters" falling from the sky!',
      exp: '¡Exacto! "Parar" (stop) + "aguas" (waters) = paraguas (umbrella)—and once you spot roots like agua, everyday Spanish phrases click together effortlessly!'
    }
  },

  french: {
    signalTitle: 'Lumière Café Wave',
    signal:
      'French connects five continents with smooth, musical flow—and because French and English share centuries of intertwined history, you already recognize thousands of words like café, menu, ballet, and voyage!',
    riddle: {
      q: 'At a cozy neighborhood bakery, a friendly baker greets you in the morning with "Bonjour!"—literally "bon" (good) + "jour" (day, cousin of journal). If you stroll back after sunset and hear "Bonsoir!", what time of day is it?',
      opts: ['Early morning right at sunrise', 'Exactly noon at lunchtime', 'Evening as night begins'],
      ans: 2,
      hint: 'Compare the sunny greeting "Bonjour" with stepping back into the bakery after the sun has gone down!',
      exp: 'Magnifique! "Bon" (good) + "soir" (evening) gives Bonsoir—the warm French greeting that takes over as daylight fades (and "jour" even gave English the word journal, a daily log)!'
    }
  },

  german: {
    signalTitle: 'Brücke Word Blocks',
    signal:
      'German snaps short everyday words together like LEGO bricks to invent crystal-clear new ones—once you know a handful of core nouns, you can decode giant compound words on sight!',
    riddle: {
      q: 'German builds vivid compound words out of simple pieces. Knowing that "Hand" means hand and "Schuh" means shoe, what cozy winter item is a "Handschuh"?',
      opts: ['A warm glove', 'A woolly scarf', 'A pair of ice skates'],
      ans: 0,
      hint: 'Picture a snug little "shoe" tailored to slip over your fingers on a frosty morning!',
      exp: 'Wunderbar! A Handschuh ("hand-shoe") is a glove—just like Flugzeug ("fly-thing") is an airplane and Schildkröte ("shield-toad") is a turtle!'
    }
  },

  japanese: {
    signalTitle: 'Kizuna Rhythm Signal',
    signal:
      'Japanese blends two sleek phonetic scripts (Hiragana and Katakana) with expressive picture characters (Kanji)—and handy signpost particles let you build polite daily conversations with smooth rhythm!',
    riddle: {
      q: 'In everyday Japanese conversation, attaching "-san" (さん) after someone’s name—like Kenji-san or Maya-san—is a natural daily habit. What does "-san" signal?',
      opts: [
        'That the person must be over 80 years old',
        'Warm everyday respect, similar to "Mr./Ms." or polite friendliness',
        'That you are asking for directions to a train'
      ],
      ans: 1,
      hint: 'People use "-san" with classmates, neighbors, and shopkeepers of almost any age—though you never attach it to your own name!',
      exp: 'Sugoi! Adding -san shows effortless everyday respect for anyone you speak with—and Japanese uses clean syllable beats (like ko-n-ni-chi-wa) that make pronunciation crisp and musical!'
    }
  },

  latin: {
    signalTitle: 'Radix Living Bridge',
    signal:
      'Latin never truly vanished—it grew into Spanish, French, Italian, and Portuguese while supplying the living roots behind modern medicine (intravenous), space science (luminescence), and law (bona fide)!',
    riddle: {
      q: 'In Latin, "sub" means under (as in submarine) and "terra" means earth (alive in Spanish "tierra", French "terre", and English "terrain"). If geologists explore a "subterranean" river, where is it flowing?',
      opts: [
        'High above the clouds in the stratosphere',
        'Along a sunlit coral reef at sea level',
        'Deep underground beneath Earth’s surface'
      ],
      ans: 2,
      hint: 'Snap the two living Latin clues together: "sub-" (like subway) plus "terra" (like terrain or extraterrestrial)!',
      exp: 'Pure Latin decoding power! Sub (under) + terra (earth) unlocks subterranean on sight—and those exact living roots connect Romance languages directly to modern science and medicine!'
    }
  },

  'world-languages': {
    signalTitle: 'Rosetta Family Tree',
    signal:
      'More than 7,000 languages are spoken across Earth today, yet linguists can trace giant family trees showing how words for mother, water, and night traveled and evolved over millennia!',
    riddle: {
      q: 'Notice how the word for night echoes across English (night), Spanish (noche), German (Nacht), French (nuit), and Russian (noch). What does this striking resemblance reveal?',
      opts: [
        'Those languages branched from a shared ancient ancestor language family',
        'Every country signed a treaty in 1920 to copy English words',
        'Human vocal cords can only pronounce the letter N after sunset'
      ],
      ans: 0,
      hint: 'Imagine languages growing like branches on a giant family tree—cousins inherit similar traits from a shared ancestor!',
      exp: 'Linguist unlocked! Those matching cousins are "cognates" pointing back to Proto-Indo-European—a shared ancestral root spoken thousands of years ago whose descendants now span continents!'
    }
  },

  // ---- CULTURE & IDEAS (7) ----
  'cultural-anthropology': {
    signalTitle: 'Human Mosaic Signal',
    signal:
      'Cultural anthropology explores the dazzling ways human communities craft music, kinship, meals, and shelter—showing that our own "normal" is just one creative solution among thousands.',
    riddle: {
      q: 'Why do traditional stone-and-earth mountain homes in the high Andes look completely different from breezy bamboo stilt houses in tropical Southeast Asia?',
      opts: [
        'Pure random luck with zero link to local surroundings',
        'Clever local adaptation to climate, available materials, and community life',
        'One ancient worldwide building law'
      ],
      ans: 1,
      hint: 'Ask what materials grow nearby—and whether neighbors need to hold in chilly mountain warmth or invite monsoon breezes underneath!',
      exp: 'Cultural insight unlocked! Traditional architecture blends generations of smart environmental problem-solving with local artistry and shared community values.'
    }
  },

  'rhetoric-logic': {
    signalTitle: 'Clear Voice Beacon',
    signal:
      'Rhetoric and logic give you X-ray vision for everyday speeches, ads, and debates—helping you separate strong evidence from clever persuasion tricks and share your own ideas clearly.',
    riddle: {
      q: 'During a town debate about a new neighborhood bike lane, one speaker ignores the safety data and says, "Don’t listen to Maya—she wears weird shoes!" Which classic reasoning trap is that?',
      opts: [
        'Citing a controlled scientific study',
        'Building a step-by-step mathematical proof',
        'Attacking the person instead of addressing their argument (Ad Hominem)'
      ],
      ans: 2,
      hint: 'Notice what the speaker aimed at: Maya’s bike-lane evidence, or Maya herself?',
      exp: 'Fallacy spotted! Ad hominem (Latin for "to the person") dodges evidence by targeting the messenger—spotting it instantly makes every conversation sharper and fairer!'
    }
  },

  'philosophy-ethics': {
    signalTitle: 'First Principles Ping',
    signal:
      'Philosophy explores the thrilling big questions beneath every other subject—how we know what is true, what makes choices fair, and how humans should guide powerful inventions like AI.',
    riddle: {
      q: 'In the ancient "Ship of Theseus" thought experiment, sailors replace every wooden plank of a famous ship one by one over decades until none of the original wood remains. Why have thinkers debated this puzzle for 2,000 years?',
      opts: [
        'It probes what makes something the "same" identity over time—its parts or its continuing form and story',
        'Ancient carpenters forgot how to fasten oak planks together',
        'No wooden ship has ever lasted more than two weeks'
      ],
      ans: 0,
      hint: 'Even the cells in your own body renew over the years—yet you are still you! What deeper question does that spark?',
      exp: 'Welcome to philosophy! The Ship of Theseus asks whether identity lives in physical parts, continuous pattern, or shared memory—a puzzle that still pops up in biology and AI!'
    }
  },

  'us-gov-civics': {
    signalTitle: 'Civic Compass Signal',
    signal:
      'Civics reveals the living playbook of how communities turn disagreements into fair laws, protect individual liberties, and keep public power accountable to everyday citizens.',
    riddle: {
      q: 'Why do constitutional democracies divide authority between national and state/local governments (federalism), alongside separate lawmakers, executives, and independent courts?',
      opts: [
        'So nobody ever knows who repairs neighborhood roads',
        'To prevent unchecked power in one place and balance shared rights with local decision-making',
        'To eliminate voting in town and city elections'
      ],
      ans: 1,
      hint: 'Think of two goals working together: guarding shared rights nationwide while keeping everyday choices close to local communities!',
      exp: 'Civic architecture unlocked! Splitting power across levels and branches checks overreach while giving citizens multiple pathways to shape public life.'
    }
  },

  'world-religions': {
    signalTitle: 'Sacred Architecture Pulse',
    signal:
      'Studied through secular history and cultural literacy, world religions illuminate centuries of art, calendars, law, music, and architecture—from stupas and temples to synagogues, cathedrals, mosques, and gurdwaras.',
    gradeLens: {
      explorer: 'Explorer Lens (5–6): Discover colorful festivals, creation stories, sacred landmarks, and respectful curiosity about neighbors around the world.',
      voyager: 'Voyager Lens (7–8): Trace how trade routes, empires, and migration carried religions across continents and shaped art, calendars, and daily life.',
      navigator: 'Navigator Lens (9–10): Compare core historical texts, ethical frameworks, and how major traditions adapted across distinct cultural regions.',
      scholar: 'Scholar Lens (11–12): Analyze primary scriptures, syncretism, schisms, and the historical sociology of religious institutions objectively.'
    },
    riddle: {
      q: 'Historians note that ancient trade routes like the Silk Road and Indian Ocean monsoon network carried far more than silk and spices. How did those routes shape world religions?',
      opts: [
        'They kept every religion permanently sealed inside a single mountain valley',
        'Monks, scholars, and merchants carried ideas, texts, and art across continents—helping traditions like Buddhism and Islam spread and adapt locally',
        'They outlawed writing down any historical stories'
      ],
      ans: 1,
      hint: 'Think of travelers sharing manuscripts, music, and architectural styles whenever caravans met at oasis cities!',
      exp: 'Historical bridge decoded! Trade networks acted as humanity’s earliest cultural internet—carrying religious art, philosophy, and texts across Asia, Africa, and Europe.'
    }
  },

  'history-of-theism': {
    signalTitle: 'Axial Age Echo',
    signal:
      'Across tens of thousands of years, human ideas about the divine evolved alongside society itself—from hunter-gatherer animism and bronze-age pantheons to ethical monotheism, non-theistic philosophies, and secular humanism.',
    gradeLens: {
      explorer: 'Explorer Lens (5–6): Explore how ancient peoples looked up at stars, rivers, and seasons to tell wonder-filled stories explaining the natural world.',
      voyager: 'Voyager Lens (7–8): Follow the timeline from early nature spirits and city-state gods to universal ethical teachings during the classical era.',
      navigator: 'Navigator Lens (9–10): Compare animism, polytheism, henotheism, monotheism, and non-theistic traditions in their historical and social contexts.',
      scholar: 'Scholar Lens (11–12): Examine Karl Jaspers’ Axial Age thesis, state-religion entanglement, Enlightenment deism, and modern secular philosophy.'
    },
    riddle: {
      q: 'Historians call the era from roughly 800 to 200 BCE the "Axial Age" across China, India, Persia, Judea, and Greece. What major shift emerged independently across those regions?',
      opts: [
        'A turn from purely local ritual offerings toward universal ethics, inner conscience, and questions about justice and compassion',
        'The invention of modern printed newspapers',
        'The disappearance of all written languages'
      ],
      ans: 0,
      hint: 'Think of thinkers like Confucius, the Buddha, Hebrew prophets, and Socrates all asking how humans should live ethically!',
      exp: 'Deep history unlocked! During the Axial Age, diverse civilizations independently elevated personal ethics, empathy, and philosophical reflection to the center of spiritual thought.'
    }
  },

  'contemplative-traditions': {
    signalTitle: 'Stillness & Meaning Beacon',
    signal:
      'Long before modern psychology, contemplative traditions—from Buddhist mindfulness and Daoist harmony to Stoic journaling and Sufi poetry—crafted practical habits for attention, resilience, and wonder.',
    gradeLens: {
      explorer: 'Explorer Lens (5–6): Learn how breathing exercises, nature walks, music, and gratitude rituals help people feel calm and connected.',
      voyager: 'Voyager Lens (7–8): Explore how poetry, calligraphy, pilgrimage, and quiet reflection appear in traditions from Japan and India to Greece and Persia.',
      navigator: 'Navigator Lens (9–10): Compare historical contemplative practices—mindfulness, Daoist wu wei, Stoic reflection—and their ties to modern attention science.',
      scholar: 'Scholar Lens (11–12): Investigate comparative mysticism, phenomenology of attention, and secular empirical research on contemplative habits.'
    },
    riddle: {
      q: 'In classical Daoist philosophy, the concept of "wu wei" (often translated as "effortless action") uses water as its favorite metaphor. What does it encourage?',
      opts: [
        'Never lifting a finger or helping anyone ever again',
        'Working with natural patterns and timing smoothly—like a skilled swimmer moving with a current instead of thrashing against it',
        'Forcing every river to flow straight uphill'
      ],
      ans: 1,
      hint: 'Picture how water shapes canyons patiently without stiff rigidity—moving skillfully with the grain of a situation!',
      exp: 'Contemplative insight decoded! Wu wei isn’t laziness—it is calm, attentive skillfulness, an idea echoed across martial arts, ecology, and modern flow-state psychology.'
    }
  },

  // ---- ARTS, MIND & MAKING (6) ----
  'music-theory': {
    signalTitle: 'Harmonic Resonance Ping',
    signal:
      'Music theory turns sound into playable magic—uncovering the crisp ratios behind soaring film scores, infectious rhythms, and why certain notes blend together like sunlight.',
    riddle: {
      q: 'Pluck a guitar string and it rings at a musical pitch. Press your finger down at the EXACT midpoint (cutting the vibrating length in half) and pluck again—what musical jump do you hear?',
      opts: [
        'A much lower bass rumble',
        'Complete silence with zero vibration',
        'The exact same note one Octave higher (double the frequency!)'
      ],
      ans: 2,
      hint: 'Shorter strings vibrate faster—and cutting the length cleanly in half produces a pure 2-to-1 frequency ratio!',
      exp: 'Pythagoras would cheer! Halving a string doubles its vibration rate (2:1), jumping up one pure Octave—proof that music and wave physics speak the same language!'
    }
  },

  'visual-art-design': {
    signalTitle: 'Perspective Grid Flash',
    signal:
      'Visual art and spatial design unlock how human eyes read depth, shadow, and color—letting illustrators, architects, and game artists turn a flat canvas into an unforgettable 3D world.',
    riddle: {
      q: 'Stand in the middle of a long straight railroad track gazing toward the horizon. Even though the iron rails stay parallel in real life, how do you draw them to create realistic 3D depth on a flat page?',
      opts: [
        'Angle both rails inward so they meet at a single Vanishing Point on the horizon line',
        'Draw them curving farther apart near the horizon',
        'Keep them strictly parallel with zero tilt from bottom to top'
      ],
      ans: 0,
      hint: 'Picture how parallel road edges or long hallway walls appear to narrow together the farther away they stretch!',
      exp: 'Linear perspective unlocked! Renaissance designers formalized Vanishing Points so flat drawings open like windows into deep 3D space.'
    }
  },

  'psychology-mind': {
    signalTitle: 'Neural Spark Channel',
    signal:
      'Psychology explores the most fascinating lab you’ll ever own—your own mind—revealing how memory builds lasting skills, why illusions trick our eyes, and how tiny habits grow.',
    riddle: {
      q: 'Why does practicing a new song or skill for 20 minutes across five separate days build far stronger lasting memory than cramming for 100 minutes in a single evening?',
      opts: [
        'Brains can only store new skills on Mondays and Wednesdays',
        'Spaced practice plus sleep lets your brain strengthen and consolidate neural pathways between sessions',
        'Long sessions erase everything learned earlier that day'
      ],
      ans: 1,
      hint: 'Think about learning a trick or melody—why does it often feel smoother the morning after a good night’s sleep?',
      exp: 'That is the Spacing Effect! Giving your brain short active sessions separated by sleep cements lasting neural connections far deeper than marathoning all at once.'
    }
  },

  'economics-finance': {
    signalTitle: 'Compound Curve Relay',
    signal:
      'Economics is the science of everyday choices, incentives, and trade-offs—and understanding compound growth early in life is one of the quietest superpowers in the real world.',
    riddle: {
      q: 'Suppose you place $100 into a savings account earning 10% compound interest each year. After 2 full years without touching it, how much money is in the account?',
      opts: ['$110', '$120', '$121'],
      ans: 2,
      hint: 'After Year 1 you earn 10% of $100 ($10), reaching $110. In Year 2, you earn 10% of that NEW $110 balance!',
      exp: 'Compound magic! Year 2 adds 10% of $110 ($11), bringing you to $121—your interest starts earning interest of its own, snowballing faster every decade!'
    }
  },

  'entrepreneurship-business': {
    signalTitle: 'Venture Spark Beacon',
    signal:
      'Entrepreneurship turns empathy and creative curiosity into real products and services—teaching you how to listen to real people, build scrappy prototypes, and create lasting value.',
    riddle: {
      q: 'You invent a clever solar-powered backpack charger. Before spending your whole budget manufacturing 5,000 units in a factory, what is the smartest first move?',
      opts: [
        'Build a simple prototype and watch 15 real hikers or students try using it',
        'Keep the idea top-secret until all 5,000 backpacks are already shipped',
        'Spend the entire budget on a giant highway billboard first'
      ],
      ans: 0,
      hint: 'What if people love the solar panel but discover the zipper snags or the cable is too short—when is it easiest and cheapest to find out?',
      exp: 'Smart founder instinct! Testing a Minimum Viable Prototype with real users uncovers surprises early, turning rough ideas into inventions people genuinely love.'
    }
  },

  'engineering-architecture': {
    signalTitle: 'Structural Load Pulse',
    signal:
      'Engineering and architecture blend physics, geometry, and human empathy to transform steel, timber, circuits, and sunlight into soaring bridges, clean microgrids, and inspiring spaces.',
    riddle: {
      q: 'Look closely at steel bridges, radio towers, and bicycle frames: why do engineers build their skeletons out of TRIANGLES instead of open squares?',
      opts: [
        'Triangles use twice as much steel as open squares',
        'A triangle cannot flex or collapse without changing a side’s length, locking loads rigidly in place',
        'Open squares are banned by international bridge rules'
      ],
      ans: 1,
      hint: 'Picture pinning four craft sticks into a square versus three sticks into a triangle—which shape folds flat when you nudge its top corner sideways?',
      exp: 'Structural geometry in action! An open square tilts sideways into a flat diamond under push, while a triangle stays rock-rigid—letting lightweight trusses span huge rivers!'
    }
  }
};

export function getProbeTransmission(systemId) {
  return PROBE_TRANSMISSIONS[systemId] || null;
}
