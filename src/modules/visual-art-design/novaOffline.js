/**
 * ATELIER Offline Coach Nova — Grade-Adaptive Socratic Visual Art & Spatial Design Mentor
 * 100% offline, Chrome 69 / Safari 15 safe (no regex lookbehinds), concise
 * (max 2 short paragraphs), joyful curiosity tone, and strictly spoiler-free during Stage 3 check-ins.
 */
import { getArtLevelById } from './levels.js';

const GRADE_EXTEND = {
  explorer: {
    opener: 'Picture yourself right inside the studio:',
    nudge: 'What visual detail jumps out at your eyes first?',
    study: 'Great young artists train their eyes by noticing light, shapes, and empty space everywhere — from shadows on a coffee mug to hallways at school!\n\nTry the "squint test" on any drawing or poster: half-close your eyes and notice which bright spot and dark shadow stand out first!'
  },
  voyager: {
    opener: 'Look closely at how these visual elements work together:',
    nudge: 'What happens to the mood if you shift just one slider?',
    study: 'To level up your art and spatial intuition, build every scene in three clear layers: Big Value Shapes first, Perspective & Proportion second, and Color & Detail last!\n\nWhenever a sketch feels slightly off, check it in grayscale or trace the eye-level horizon line — those two checks solve almost every studio mystery.'
  },
  navigator: {
    opener: 'Here is the core visual principle shaping this study:',
    nudge: 'How would the composition shift if you changed one constraint?',
    study: 'Strong visual designers think in hierarchy instead of random decoration: separate light families from shadow families, reserve peak contrast and saturation for the focal hero, and anchor every form to a consistent horizon!\n\nTry sketching 60-second three-value thumbnails before rendering details — clear design reads at postage-stamp size.'
  },
  scholar: {
    opener: 'Perceptual & geometric lens:',
    nudge: 'How do optics, human visual perception, and spatial structure interact here?',
    study: 'At an advanced studio level, pair perceptual psychology with projective geometry: test luminance hierarchy independently of chroma, separate camera-distance foreshortening from focal-length framing, and orchestrate modular proportion alongside negative space.\n\nCritique every study by asking two questions: "Where does the viewer’s eye enter and rest?" and "Does every formal choice serve the spatial story?"'
  }
};

function getBand(gradeLevel) {
  return GRADE_EXTEND[gradeLevel] || GRADE_EXTEND.navigator;
}

const ART_LAB_COACH = {
  1: 'Orbit the Key Light angle and tune ambient bounce fill until your 3D forms show a clean bright highlight, a distinct core shadow band, and a grounded cast shadow!\n\nNotice how cranking fill light too high washes out the shadows, while one clear directional key light sculpts instant 3D volume.',
  2: 'Quiet down the background props into calm midtones and concentrate your sharpest light-against-dark value jump right on the focal hero!\n\nToggle grayscale check if available — when the hero reads unmistakably in black-and-white, your focal hierarchy is locked in.',
  3: 'Rotate around the 3D Color Sphere to pick a clear harmony (Complementary, Analogous, or Triadic), then balance Saturation and Value so calm muted tones let your vivid focal accent glow!\n\nTry pairing warm sunlit hues with slightly cooler shadows for lifelike studio depth.',
  4: 'Dial atmospheric haze density and ridge layering so the foreground stays crisp and dark-contrasted while midground and distant peaks step softly toward the horizon sky tint!\n\nRemember Leonardo’s observation: air acts like a luminous veil colored by the sky itself.',
  5: 'Adjust viewer eye-level height and align the corridor walls so every receding floor tile and ceiling rail converges straight into the central Vanishing Point on the Horizon Line!\n\nWatch how crouching drops the horizon and makes the ceiling soar overhead.',
  6: 'Space VP-Left and VP-Right generously apart along the horizon so your corner skyscraper reads bold and sturdy without fish-eye pinching, while keeping every vertical wall edge straight upright!\n\nCheck that left-side windows aim cleanly to VP-Left and right-side windows aim to VP-Right.',
  7: 'Rotate the 3D form toward the camera to watch foreshortening compress length into overlapping rings, then sweep focal length from wide-angle (20 mm) to telephoto (100 mm)!\n\nNotice how close wide-angle framing amplifies heroic depth while distant telephoto framing flattens proportions calmly.',
  8: 'Shift your focal sculpture onto one of the four glowing Rule of Thirds power points, then balance its visual weight asymmetrically across the invisible fulcrum!\n\nRemember: a small vivid high-contrast accent farther from center can balance a large quiet mass closer in.',
  9: 'Sculpt both the positive figure and the surrounding negative-space margins until the silhouette reads cleanly in half a second — or test the figure-ground balance where both shapes carry equal pull!\n\nGenerous breathing room turns crowded graphics into iconic design.',
  10: 'Harmonize column rhythm, proportional ratio, and skylight sun angle inside your 3D Atelier Pavilion until structure, negative space, and warm moving daylight sing together!\n\nNotice how steady column cadence and angled daylight transform solid stone into serene living space.'
};

const ART_QUIZ_FALLBACK = {
  1: 'Trace the five zones of a lit curve: highlight, halftone, darkest core shadow, gentle reflected bounce light from the table, and a grounded cast shadow. Which option matches how light sculpts 3D form?',
  2: 'Run the mental grayscale squint test: value means lightness vs. darkness, and the eye always jumps first to the sharpest light-against-dark contrast. Which choice creates clear focal hierarchy?',
  3: 'Picture the 3D Color Sphere: Hue around the equator, Saturation outward from neutral gray, and Value dark-to-light — plus warm sunlight paired with cool sky-lit shadows!',
  4: 'Stack the three aerial-perspective cues from front to back: near shapes keep crisp dark contrast, while distant ridges lose contrast, soften edges, and shift toward the sky color.',
  5: 'Anchor everything to one rule: the Horizon Line always equals viewer eye level, and parallel lines receding straight away converge to one Vanishing Point on that line!',
  6: 'Keep two-point street geometry crisp: left walls aim to VP-Left, right walls aim to VP-Right, vertical corners stay upright, and wide VP spacing avoids pinched distortion.',
  7: 'Pair overlap with camera geometry: foreshortened forms stack near rings over far rings, and close wide-angle distance exaggerates depth while distant telephoto views flatten proportions.',
  8: 'Think of composition like a lively seesaw on a 3×3 grid: thirds intersections add momentum, asymmetrical visual weight balances differently sized elements, and leading lines steer the eye.',
  9: 'Treat empty space as an active partner: generous negative space makes silhouettes iconic, and equal positive-negative contours spark playful figure-ground reversals.',
  10: 'Weave all four Atelier worlds together: rhythmic architectural cadence, human-scaled proportion, active interior negative space, and living daylight!'
};

const ART_QUIZ_NUDGE_RULES = [
  {
    levelId: 1,
    match: ['flat 2d circle', 'genuinely round', 'core shadow', 'back shadow edge', 'reflected'],
    reply: 'Picture light wrapping smoothly around a curved ball resting on a pale tabletop!\n\nWhat lifts the far underside edge slightly lighter than the core shadow band where direct rays stop?'
  },
  {
    levelId: 1,
    match: ['lowering a key light', 'cast shadow', 'oddly flat', 'five equally bright'],
    reply: 'Compare high-noon overhead sunlight with low golden-hour side light — and ask what happens when equal lamps shine from every direction at once!\n\nDoes clear 3D form need one unified key-light story or shadowless floodlight?'
  },
  {
    levelId: 2,
    match: ['term "value"', 'human eye naturally jump', 'background shapes', 'cyan hero', 'grayscale'],
    reply: 'Squint at the scene in pure black-and-white grayscale!\n\nRemember: bright colors sharing the same lightness blur together, while placing your sharpest light-against-dark jump on the hero against calm midtones guides the eye instantly.'
  },
  {
    levelId: 3,
    match: ['three coordinates', 'opposite each other', 'warm golden sunlight', 'coral-red lantern'],
    reply: 'Spin your mental 3D Color Sphere: Hue (rainbow), Saturation (gray to vivid), and Value (dark to light)!\n\nAlso remember that color is relative — quiet cool surroundings make a warm vivid accent glow far brighter than all-over neon.'
  },
  {
    levelId: 4,
    match: ['mountain range', 'depth plane', 'golden-orange sunset', 'five overlapping hills'],
    reply: 'Imagine miles of luminous air stacking between your eyes and distant ridges!\n\nAs distance grows, contrast softens, edges blur gently, and distant peaks shift toward whatever color fills the sky.'
  },
  {
    levelId: 5,
    match: ['vertical height of the horizon', 'train track', 'corridor arches', 'bookshelf sitting above'],
    reply: 'Remember the golden rule of perspective: Horizon Line = Viewer Eye Level!\n\nParallel receding rails meet at the Vanishing Point, gaps shrink toward the horizon, and anything sitting ABOVE your eyes shows its underside.'
  },
  {
    levelId: 6,
    match: ['switch from one-point', 'vertical wall edges', 'too close together', 'two parallel skyscrapers'],
    reply: 'Stand at a street corner where a vertical edge points toward you!\n\nHorizontal edges aim to VP-Left and VP-Right (shared by all parallel buildings), verticals stay plumb, and generous VP spacing keeps corners sturdy.'
  },
  {
    levelId: 7,
    match: ['foreshortened cylinder', 'wide-angle lens', 'portrait photographers', 'skateboarder'],
    reply: 'Separate the two spatial tools: overlapping rings sell foreshortening along a tilted axis, while stepping close with a wide lens exaggerates near-to-far size jumps compared to stepping back with a telephoto lens!'
  },
  {
    levelId: 8,
    match: ['rule of thirds', 'asymmetrical balance', 'leading lines', 'dark quiet mountain'],
    reply: 'Picture your frame as a balanced seesaw over a 3×3 grid!\n\nOff-center thirds intersections create movement, leading lines escort the gaze, and a small high-contrast vivid accent can balance a large quiet mass.'
  },
  {
    levelId: 9,
    match: ['negative space', 'rubin', 'generous open margins', 'music-festival poster'],
    reply: 'Think of empty space as active visual oxygen rather than leftover blank paper!\n\nWhen margins breathe, silhouettes read effortlessly — and when positive and negative contours carry equal strength, your brain flips between both readings.'
  },
  {
    levelId: 10,
    match: ['repeating columns', 'natural daylight', 'architectural design', 'all 10 studies'],
    reply: 'Step inside a sunlit colonnade or Roman dome: repeating structure sets calm rhythm, walls sculpt the livable open space inside, and moving sunbeams reveal volume across the hours!'
  }
];

const ART_TOPIC_KB = [
  {
    levelId: 1,
    primary: ['core shadow', 'chiaroscuro', 'reflected light', 'cast shadow', 'halftone', 'key light', 'bounce light'],
    secondary: ['shadow', 'shading', 'sphere', 'highlight', 'volume', '3d form', 'light'],
    reply: 'Light sculpts flat 2D shapes into solid 3D forms through five clear zones: Highlight, Halftone, darkest Core Shadow (where direct light stops), gentle Reflected Light bouncing from nearby surfaces, and a grounded Cast Shadow.\n\nKeeping one clear key-light direction separates light planes from shadow planes so every curve feels tangible!'
  },
  {
    levelId: 2,
    primary: ['value contrast', 'value scale', 'focal point', 'notan', 'low key', 'high key', 'grayscale'],
    secondary: ['contrast', 'value', 'focus', 'midtone', 'squint', 'silhouette'],
    reply: 'Value is how light or dark a tone is — independent of hue! Human eyes jump straight to the sharpest light-against-dark contrast in any picture.\n\nGroup background elements into calm midtones and save your strongest contrast jump for the focal hero, and your composition will read cleanly even in black-and-white!'
  },
  {
    levelId: 3,
    primary: ['color sphere', 'complementary', 'analogous', 'triadic', 'munsell', 'saturation', 'chroma', 'color harmony'],
    secondary: ['color', 'hue', 'warm', 'cool', 'palette', 'temperature'],
    reply: 'Color lives in three dimensions: Hue (rainbow family around the equator), Saturation/Chroma (muted gray center out to pure vivid pigment), and Value (dark-to-light axis).\n\nComplementary opposites spark electric energy, analogous neighbors feel serene, and pairing warm sunlight with cool sky-lit shadows makes scenes glow naturally!'
  },
  {
    levelId: 4,
    primary: ['atmospheric perspective', 'aerial perspective', 'haze', 'rayleigh', 'sky tint'],
    secondary: ['mountain', 'landscape', 'fog', 'mist', 'distant', 'depth', 'leonardo'],
    reply: 'Air is a luminous veil! As mountains or cities recede miles into the distance, scattered atmospheric light softens sharp edges, lowers value contrast, and shifts dark shadows toward the color of the sky.\n\nKeep foreground shapes crisp and rich, then step each farther ridge lighter and closer to the horizon hue for effortless mile-deep space!'
  },
  {
    levelId: 5,
    primary: ['one-point', 'one point', 'horizon line', 'vanishing point', 'orthogonal', 'brunelleschi'],
    secondary: ['corridor', 'hallway', 'eye level', 'train track', 'receding', 'perspective'],
    reply: 'In one-point perspective, the Horizon Line always sits at your exact Eye Level — even indoors! Parallel edges receding straight away from you converge to one Vanishing Point on that line.\n\nObjects above your horizon show their undersides, objects below show their tops, and equally spaced arches shrink and pack closer as they approach the horizon!'
  },
  {
    levelId: 6,
    primary: ['two-point', 'two point', 'vp-left', 'vp-right', 'plumb', 'three-point'],
    secondary: ['skyscraper', 'street corner', 'city', 'corner', 'verticals', 'pinched'],
    reply: 'Whenever a building or box turns so a vertical corner faces you, switch to two-point perspective! Left-facing horizontal edges aim to VP-Left, right-facing horizontal edges aim to VP-Right, and vertical corners stay straight upright.\n\nGive VP-Left and VP-Right generous breathing room apart on the horizon so corners stay sturdy instead of pinching!'
  },
  {
    levelId: 7,
    primary: ['foreshortening', 'wide-angle', 'wide angle', 'telephoto', 'focal length', 'mantegna'],
    secondary: ['camera', 'lens', 'overlap', 'portrait', 'selfie', '20 mm', '85 mm', '100 mm'],
    reply: 'Foreshortening happens whenever a form tilts toward or away from you: its apparent length compresses while nearer cross-sections overlap farther ones.\n\nMeanwhile, camera distance drives perspective drama — close wide-angle shots exaggerate near-to-far size jumps, while distant telephoto shots flatten proportions cleanly!'
  },
  {
    levelId: 8,
    primary: ['rule of thirds', 'visual balance', 'asymmetrical', 'visual weight', 'leading lines', 'hokusai'],
    secondary: ['thirds', 'balance', 'composition', 'symmetry', 'grid', 'seesaw', 'fulcrum'],
    reply: 'Composition works like an invisible seesaw on a 3×3 grid! Placing your hero on an off-center Rule of Thirds intersection creates lively energy instead of static dead-center stiffness.\n\nAsymmetrical balance pairs a large quiet mass against a smaller vivid accent farther out, while leading lines guide the viewer’s gaze straight to the focal point!'
  },
  {
    levelId: 9,
    primary: ['negative space', 'figure-ground', 'figure ground', 'rubin', 'escher', 'whitespace', 'gestalt'],
    secondary: ['empty space', 'margin', 'logo', 'clutter', 'poster', 'illusion', 'vase'],
    reply: 'Negative space is the open area around and between your main subject (positive figure) — and great designers sculpt it just as carefully as solid shapes!\n\nGenerous breathing room makes silhouettes instantly iconic, and balancing positive and negative contours equally creates clever figure-ground illusions like Rubin’s Vase.'
  },
  {
    levelId: 10,
    primary: ['architectural', 'spatial harmony', 'golden ratio', 'colonnade', 'pantheon', 'oculus', 'pavilion'],
    secondary: ['architecture', 'proportion', 'rhythm', 'daylight', 'skylight', 'building', 'column'],
    reply: 'Great architecture unites every visual principle into walk-through 3D space: human-scaled proportion brings calm, repeating columns create rhythmic cadence, walls sculpt welcoming interior volume, and skylights paint moving daylight across floors.\n\nLight, color, perspective, and balance all harmonize together!'
  }
];

function countKeywordHits(text, keywords) {
  let hits = 0;
  for (let i = 0; i < keywords.length; i += 1) {
    if (text.indexOf(keywords[i]) !== -1) hits += 1;
  }
  return hits;
}

function findBestArtTopicReply(cleanPrompt, activeLevelId) {
  const lower = cleanPrompt.toLowerCase();
  let best = null;
  let bestScore = 0;

  for (let i = 0; i < ART_TOPIC_KB.length; i += 1) {
    const entry = ART_TOPIC_KB[i];
    const primaryHits = countKeywordHits(lower, entry.primary);
    const secondaryHits = countKeywordHits(lower, entry.secondary);
    if (primaryHits === 0 && secondaryHits === 0) continue;

    let score = primaryHits * 5 + secondaryHits * 2;
    if (activeLevelId && entry.levelId === activeLevelId) {
      score += 1.5;
    }
    if (score > bestScore) {
      bestScore = score;
      best = { reply: entry.reply, levelId: entry.levelId, primaryHits };
    }
  }
  return best;
}

function adaptReplyForGrade(reply, gradeLevel, levelId) {
  const band = getBand(gradeLevel);
  const lv = levelId ? getArtLevelById(levelId) : null;
  if (gradeLevel === 'explorer' && lv && lv.gradeBriefs && lv.gradeBriefs.explorer) {
    return `${band.opener} ${reply}\n\nStudio Spark: ${lv.gradeBriefs.explorer}`;
  }
  if (gradeLevel === 'scholar' && lv && lv.gradeBriefs && lv.gradeBriefs.scholar) {
    return `${reply}\n\n${band.opener} ${lv.gradeBriefs.scholar}`;
  }
  return reply;
}

function buildArtQuizHint(cleanPrompt, context) {
  const levelId = Number(context.levelId) || 0;
  const qText = String(context.questionText || cleanPrompt || '').toLowerCase();

  for (let i = 0; i < ART_QUIZ_NUDGE_RULES.length; i += 1) {
    const rule = ART_QUIZ_NUDGE_RULES[i];
    if (levelId && rule.levelId !== levelId) continue;
    for (let j = 0; j < rule.match.length; j += 1) {
      if (qText.indexOf(rule.match[j]) !== -1) {
        return rule.reply;
      }
    }
  }

  if (levelId && ART_QUIZ_FALLBACK[levelId]) {
    return `No spoilers — let’s train your studio eye! ${ART_QUIZ_FALLBACK[levelId]}`;
  }

  return 'No spoilers during Check-Ins — trust your visual intuition! Picture the light direction, grayscale contrast, horizon height, or balance seesaw, and see which choice fits naturally.';
}

function buildPrincipleDecodeReply(cleanPrompt, context) {
  const levelId = Number(context.levelId) || 0;
  const level = levelId ? getArtLevelById(levelId) : null;
  const topicMatch = findBestArtTopicReply(cleanPrompt, levelId);

  if (topicMatch) {
    return adaptReplyForGrade(topicMatch.reply, context.gradeLevel, topicMatch.levelId);
  }
  if (level && level.formula) {
    return `Atelier Design Principle for Study ${level.id} (${level.title}): ${level.formula.eq}. ${level.formula.plain}\n\nWhat-If experiment: ${level.formula.whatIf}`;
  }
  return 'Every strong artwork or 3D space grows from four friendly pillars: Light sculpts form, Color & Atmosphere set mood and depth, Perspective anchors space, and Balance & Negative Space guide the eye!\n\nAsk me about any study — from chiaroscuro shadows and 3D color spheres to two-point cities or sunlit pavilions.';
}

function countTotalStars(stars) {
  if (!stars || typeof stars !== 'object') return 0;
  return Object.values(stars).reduce((acc, v) => acc + (Number(v) || 0), 0);
}

export function getArtOfflineNovaReply(userText, context = {}) {
  const cleanPrompt = String(userText || '').trim();
  const lower = cleanPrompt.toLowerCase();
  const levelId = Number(context.levelId) || 0;
  const stage = Number(context.stage) || 0;
  const gradeLevel = context.gradeLevel || 'navigator';
  const band = getBand(gradeLevel);
  const level = levelId ? getArtLevelById(levelId) : null;

  // 1. Stage 3 Quiz Mode: Strictly spoiler-free Socratic guidance
  if (stage === 3) {
    return buildArtQuizHint(cleanPrompt, context);
  }

  // 2. Stage 2 Live 3D Studio Coaching
  const asksLabHelp = /\b(hint|stuck|help|mission|slider|how do i|what do i|beat|complete|target|star|lab|studio|scene|try|next)\b/.test(lower);
  if (stage === 2 && levelId && ART_LAB_COACH[levelId] && (asksLabHelp || cleanPrompt.length < 18)) {
    const liveNote = context.labState ? `Checking your live 3D studio (${context.labState}): ` : '';
    const parts = ART_LAB_COACH[levelId].split('\n\n');
    return `${liveNote}${parts[0]}\n\n${parts[1] || 'Tweak one slider at a time and watch how light, depth, and balance respond!'}`;
  }

  // 3. Atelier Codex / Principle Decoding
  if (/\b(principle|codex|decode|what if|visual elements|design rule|atelier)\b/.test(lower)) {
    return buildPrincipleDecodeReply(cleanPrompt, context);
  }

  // 4. High-Confidence Primary Art & Spatial Design Topic Match
  const topicMatch = findBestArtTopicReply(cleanPrompt, levelId);
  const explicitPracticeAsk = /\b(practice tip|how do i practice|how do i improve|sketchbook|draw better|train my eye)\b/.test(lower);
  if (topicMatch && topicMatch.primaryHits > 0 && !explicitPracticeAsk) {
    return adaptReplyForGrade(topicMatch.reply, gradeLevel, topicMatch.levelId);
  }

  // 5. Grade-Adapted Studio Practice & Observation Coaching
  if (/\b(practice|sketchbook|draw better|improve|train my eye|beginner|where do i start|study tip|tips)\b/.test(lower)) {
    return band.study;
  }

  // 6. Secondary / General Topic Matching across all 10 Art Studies
  if (topicMatch) {
    return adaptReplyForGrade(topicMatch.reply, gradeLevel, topicMatch.levelId);
  }

  // 7. Warm Greetings / Thanks / Who is Coach Nova
  if (/^(hi|hey|hello|yo|sup|good morning|good evening|thanks|thank you|thx)\b/.test(lower) || /\bwho are you\b/.test(lower)) {
    const earned = countTotalStars(context.stars);
    const starNote = earned > 0
      ? `You’ve already earned ${earned} stars across ATELIER — awesome creative momentum!`
      : 'Ready to explore light, color, perspective, and spatial design together!';
    const invite = level
      ? `Want a crisp visual breakdown for Study ${level.id} (${level.title}), or a playful tip for its 3D studio?`
      : 'Ask me about core shadows, value contrast, the 3D color sphere, atmospheric haze, one- or two-point perspective, foreshortening, Rule of Thirds, negative space, or architectural harmony!';
    return `Hey! I’m Coach Nova, your creative guide aboard ATELIER. ${starNote}\n\n${invite}`;
  }

  // 8. Context-Aware Active Study Fallback
  if (level) {
    if (stage === 2 && ART_LAB_COACH[level.id]) {
      const livePrefix = context.labState ? `Right now your 3D studio shows ${context.labState}. ` : '';
      return `${livePrefix}${ART_LAB_COACH[level.id]}`;
    }
    const brief = (level.gradeBriefs && level.gradeBriefs[gradeLevel]) || level.formula.plain;
    return `${band.opener} In Study ${level.id} (${level.title}), ${brief}\n\nStudio myth-buster: ${level.commonTrap.truth} ${band.nudge}`;
  }

  // 9. Global Grade-Aware Fallback
  const goalLine = context.goal
    ? `We’re building crisp creative eyes toward your goal ("${context.goal}")!`
    : 'Every great artist and designer starts with joyful observation — noticing how light, color, depth, and empty space talk to our eyes!';
  return `${goalLine} Ask me about any study in ATELIER — from core shadows and 3D color spheres to street-corner perspective, foreshortening, negative space, or sunlit architecture.\n\n${band.nudge}`;
}
