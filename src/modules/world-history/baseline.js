/**
 * CHRONOS — World History Baseline Star Chart Calibration (6 diagnostic questions across Eras 1–4)
 * Probes core historical cause-and-effect so learners start right at their true learning edge.
 */

export const HISTORY_BASELINE = [
  {
    id: 'his-b1',
    world: 1,
    levelId: 1,
    minGrade: 'explorer',
    topic: 'River Surplus & Early Cities',
    q: 'Why did the first giant cities (like Uruk and Memphis) grow beside major river valleys instead of deep deserts?',
    opts: [
      'Annual floods left fertile silt for reliable food surpluses that freed people to specialize in city jobs',
      'Rivers were the only places where ancient people could find iron ore',
      'Riverbanks prevented kings from ever collecting taxes'
    ],
    ans: 0,
    tip: 'Fertile floodplain silt + irrigation created food surplus, letting artisans, scribes, and builders thrive!'
  },
  {
    id: 'his-b2',
    world: 2,
    levelId: 3,
    minGrade: 'voyager',
    topic: 'Classical Democracy & Citizenship',
    q: 'What is the most historically accurate description of Classical Athenian Democracy?',
    opts: [
      'Every adult man and woman in Athens voted equally on every law',
      'Free adult male Athenian citizens debated and voted directly, while women, enslaved people, and foreigners were excluded',
      'Citizens elected a single lifelong emperor to write all decrees'
    ],
    ans: 1,
    tip: 'Athens invented direct citizen self-rule while still restricting voting rights to roughly 15–20% of residents.'
  },
  {
    id: 'his-b3',
    world: 2,
    levelId: 4,
    minGrade: 'voyager',
    topic: 'Silk Road Relay Networks',
    q: 'How did the ancient Silk Roads actually operate between Han China and the Roman Mediterranean?',
    opts: [
      'One straight Roman highway where the same caravan walked all 4,000 miles nonstop',
      'A shifting web of overland relay hubs and Indian Ocean monsoon sea lanes moving both goods and ideas like papermaking',
      'A secret military tunnel used only for gold coins'
    ],
    ans: 1,
    tip: 'Silk Road trade was a giant relay network linking oasis towns and monsoon ports — spreading paper and beliefs alongside silk!'
  },
  {
    id: 'his-b4',
    world: 3,
    levelId: 6,
    minGrade: 'navigator',
    topic: 'Golden Ages & Afro-Eurasian Science',
    q: 'Why do historians today challenge calling 600–1450 CE a global "Dark Age"?',
    opts: [
      'Baghdad, Córdoba, Timbuktu, India, and Song China achieved major breakthroughs in algebra, optics, compasses, and printing',
      'Europe had already built steam railroads by 800 CE',
      'No empires rose or fell anywhere in Afro-Eurasia during that era'
    ],
    ans: 0,
    tip: 'Across the Islamic Golden Age, Mali’s Timbuktu, and Song China, libraries and science flourished!'
  },
  {
    id: 'his-b5',
    world: 3,
    levelId: 7,
    minGrade: 'navigator',
    topic: 'Columbian Exchange & Global Impact',
    q: 'How did the post-1492 Columbian Exchange affect populations differently on opposite sides of the Atlantic?',
    opts: [
      'Both hemispheres experienced identical population declines from cold weather',
      'Calorie-rich American crops like potatoes boosted Afro-Eurasian populations, while Old World diseases devastated Indigenous peoples in the Americas',
      'Only gold coins crossed the Atlantic; crops and animals stayed put'
    ],
    ans: 1,
    tip: 'American crops fueled Afro-Eurasian growth while virgin-soil epidemics caused catastrophic Indigenous losses in the Americas.'
  },
  {
    id: 'his-b6',
    world: 4,
    levelId: 9,
    minGrade: 'scholar',
    topic: 'Enlightenment Checks & Modern Shifts',
    q: 'Why did Montesquieu’s separation of powers become a cornerstone of modern constitutional revolutions?',
    opts: [
      'Dividing legislative, executive, and judicial roles lets each branch check the others so no single ruler seizes unchecked authority',
      'It guaranteed that hereditary monarchs would keep absolute power forever',
      'It eliminated the need for written constitutions or courts'
    ],
    ans: 0,
    tip: 'Balanced branches plus citizen consent (the Social Contract) flipped government from divine right to constitutional rights!'
  }
];
