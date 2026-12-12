/**
 * CHRONOS — World History Visual Explainer Comics (Levels 1-10, 3 panels each)
 * Every SVG uses viewBox="0 0 320 180", KINETIC/CHRONOS night palette tokens,
 * and globally unique <defs> IDs (-h{level}p{panel}) so SVGs never collide.
 */

export const HISTORY_COMICS = {
  1: [
    {
      title: 'Floodplain Silt',
      text: 'The earliest cities sprouted beside giant rivers like the Tigris, Euphrates, Nile, Indus, and Yellow River. Seasonal floods left behind dark, mineral-rich silt that turned dry valleys into breadbaskets!',
      caption: 'Predictable river floods renewed soil nutrients every year — making permanent farming possible.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="River valley depositing fertile green silt across desert land" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <linearGradient id="river-h1p1" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#38BDF8"/>
      <stop offset="100%" stop-color="#0284C7"/>
    </linearGradient>
    <linearGradient id="silt-h1p1" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#34D399" stop-opacity="0.32"/>
      <stop offset="50%" stop-color="#34D399" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#34D399" stop-opacity="0.32"/>
    </linearGradient>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>

  <!-- Dry Desert Dunes Background -->
  <path d="M 0 132 Q 60 116 125 130 T 255 126 T 320 134 L 320 180 L 0 180 Z" fill="#141B33"/>

  <!-- Fertile Floodplain Silt Ribbon -->
  <path d="M 18 168 Q 92 110 156 106 T 302 26" fill="none" stroke="url(#silt-h1p1)" stroke-width="62" stroke-linecap="round"/>
  <path d="M 18 168 Q 92 110 156 106 T 302 26" fill="none" stroke="#34D399" stroke-opacity="0.45" stroke-width="1.5" stroke-dasharray="5 4"/>

  <!-- Winding River Channel -->
  <path d="M 18 168 Q 92 110 156 106 T 302 26" fill="none" stroke="url(#river-h1p1)" stroke-width="20" stroke-linecap="round"/>
  <path d="M 28 160 Q 94 108 156 106 T 294 32" fill="none" stroke="#E0F2FE" stroke-opacity="0.45" stroke-width="2" stroke-dasharray="8 8"/>

  <!-- Golden Grain Clusters on Fertile Banks -->
  <g fill="#FBBF24">
    <circle cx="84" cy="86" r="3"/><circle cx="94" cy="82" r="3"/><circle cx="104" cy="88" r="3"/>
    <circle cx="192" cy="120" r="3"/><circle cx="204" cy="116" r="3"/><circle cx="214" cy="122" r="3"/>
    <circle cx="212" cy="54" r="3"/><circle cx="224" cy="48" r="3"/>
  </g>

  <!-- Callout Badges -->
  <rect x="14" y="14" width="142" height="26" rx="8" fill="#141B33" stroke="#38BDF8" stroke-width="1.2"/>
  <text x="85" y="31" text-anchor="middle" fill="#38BDF8" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">River Floods → Rich Silt</text>

  <rect x="158" y="140" width="148" height="26" rx="8" fill="#141B33" stroke="#34D399" stroke-width="1.2"/>
  <text x="232" y="157" text-anchor="middle" fill="#34D399" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Fertile Farming Valley</text>
</svg>`
    },
    {
      title: 'Taming Water with Canals',
      text: 'Floods were a double-edged sword: too little water withered crops, while wild floods washed away huts. Early engineers dug gated irrigation canals and dikes to guide river water safely to fields!',
      caption: 'Building and maintaining canals demanded teamwork — creating the earliest organized governments.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Overhead irrigation canal grid feeding farm plots with sluice gates" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <marker id="arr-sky-h1p2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#38BDF8"/>
    </marker>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>

  <!-- Main River on Left -->
  <rect x="20" y="16" width="32" height="148" rx="8" fill="#0284C7" fill-opacity="0.7" stroke="#38BDF8" stroke-width="2"/>
  <line x1="36" y1="30" x2="36" y2="146" stroke="#E0F2FE" stroke-opacity="0.6" stroke-width="2" stroke-dasharray="6 6" marker-end="url(#arr-sky-h1p2)"/>

  <!-- Branching Irrigation Canals -->
  <rect x="52" y="48" width="234" height="12" rx="4" fill="#38BDF8" fill-opacity="0.45" stroke="#38BDF8" stroke-width="1.4"/>
  <rect x="52" y="114" width="234" height="12" rx="4" fill="#38BDF8" fill-opacity="0.45" stroke="#38BDF8" stroke-width="1.4"/>

  <!-- Gold Sluice Control Gates -->
  <rect x="74" y="42" width="10" height="24" rx="3" fill="#FBBF24"/>
  <rect x="74" y="108" width="10" height="24" rx="3" fill="#FBBF24"/>
  <text x="114" y="34" text-anchor="middle" fill="#FBBF24" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Sluice Gates</text>

  <!-- Irrigated Crop Plots -->
  <g fill="#34D399" fill-opacity="0.22" stroke="#34D399" stroke-width="1.4">
    <rect x="108" y="68" width="52" height="38" rx="6"/>
    <rect x="172" y="68" width="52" height="38" rx="6"/>
    <rect x="236" y="68" width="50" height="38" rx="6"/>
  </g>
  <text x="134" y="91" text-anchor="middle" fill="#34D399" font-size="9.5" font-family="JetBrains Mono, monospace" font-weight="700">Wheat</text>
  <text x="198" y="91" text-anchor="middle" fill="#34D399" font-size="9.5" font-family="JetBrains Mono, monospace" font-weight="700">Barley</text>
  <text x="261" y="91" text-anchor="middle" fill="#34D399" font-size="9.5" font-family="JetBrains Mono, monospace" font-weight="700">Dates</text>

  <!-- Footer Balance Bar -->
  <rect x="66" y="142" width="232" height="24" rx="8" fill="#141B33" stroke="#FBBF24" stroke-opacity="0.6" stroke-width="1.2"/>
  <text x="182" y="158" text-anchor="middle" fill="#F1F5F9" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Balanced Flow = No Drought, No Flood!</text>
</svg>`
    },
    {
      title: 'Surplus Sparks First Cities',
      text: 'When stored grain could feed more people than the farmers alone, not everyone had to farm! Food surplus freed people to become builders, potters, scribes, and leaders inside growing cities.',
      caption: 'Food Surplus → Specialized Jobs → Monumental Cities like Ur, Uruk, and Mohenjo-Daro.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Food surplus supporting a stepped ziggurat city and specialized professions" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <marker id="arr-gold-h1p3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#FBBF24"/>
    </marker>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>

  <!-- Left: Stored Grain Silo -->
  <rect x="20" y="64" width="64" height="72" rx="10" fill="#141B33" stroke="#FBBF24" stroke-width="2"/>
  <path d="M 20 74 Q 52 44 84 74" fill="#FBBF24" fill-opacity="0.28" stroke="#FBBF24" stroke-width="2"/>
  <text x="52" y="98" text-anchor="middle" fill="#FBBF24" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">GRAIN</text>
  <text x="52" y="114" text-anchor="middle" fill="#34D399" font-size="9.5" font-family="JetBrains Mono, monospace" font-weight="700">SURPLUS</text>

  <!-- Arrow -->
  <line x1="90" y1="98" x2="116" y2="98" stroke="#FBBF24" stroke-width="2.8" marker-end="url(#arr-gold-h1p3)"/>

  <!-- Center: Stepped Ziggurat City -->
  <rect x="122" y="114" width="84" height="22" rx="3" fill="#1B2442" stroke="#F59E0B" stroke-width="1.6"/>
  <rect x="134" y="92" width="60" height="22" rx="3" fill="#1B2442" stroke="#F59E0B" stroke-width="1.6"/>
  <rect x="146" y="72" width="36" height="20" rx="3" fill="#F59E0B" fill-opacity="0.25" stroke="#FBBF24" stroke-width="1.8"/>
  <text x="164" y="56" text-anchor="middle" fill="#FBBF24" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">First Cities</text>

  <!-- Right: Specialized Roles -->
  <rect x="220" y="34" width="84" height="28" rx="8" fill="#141B33" stroke="#38BDF8" stroke-width="1.3"/>
  <text x="262" y="52" text-anchor="middle" fill="#38BDF8" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Artisans</text>

  <rect x="220" y="74" width="84" height="28" rx="8" fill="#141B33" stroke="#A78BFA" stroke-width="1.3"/>
  <text x="262" y="92" text-anchor="middle" fill="#A78BFA" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Scribes</text>

  <rect x="220" y="114" width="84" height="28" rx="8" fill="#141B33" stroke="#34D399" stroke-width="1.3"/>
  <text x="262" y="132" text-anchor="middle" fill="#34D399" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Builders</text>

  <!-- Footer -->
  <text x="160" y="164" text-anchor="middle" fill="#94A3B8" font-size="10" font-family="JetBrains Mono, monospace" font-weight="700">Surplus → Specialization → Civilization</text>
</svg>`
    }
  ],

  2: [
    {
      title: 'The Copper & Tin Puzzle',
      text: 'Pure copper bends too easily for plows or tools. Ancient smiths discovered adding ~10% tin forged tough Bronze — but copper and tin were rarely mined in the same country, forcing vast trade networks!',
      caption: 'Bronze could not exist in isolation: metalworkers depended on caravans spanning thousands of miles.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Trade map linking distant copper and tin mines to a bronze forge" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <marker id="arr-gold-h2p1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#F59E0B"/>
    </marker>
    <marker id="arr-sky-h2p1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#38BDF8"/>
    </marker>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>

  <!-- Subtle Cartographic Grid -->
  <g stroke="#1E2949" stroke-width="0.9">
    <line x1="0" y1="60" x2="320" y2="60"/><line x1="0" y1="120" x2="320" y2="120"/>
    <line x1="106" y1="0" x2="106" y2="180"/><line x1="214" y1="0" x2="214" y2="180"/>
  </g>

  <!-- Copper Mine Node (West) -->
  <circle cx="56" cy="54" r="24" fill="#141B33" stroke="#F59E0B" stroke-width="2.2"/>
  <text x="56" y="51" text-anchor="middle" fill="#F59E0B" font-size="11" font-family="JetBrains Mono, monospace" font-weight="700">Cu</text>
  <text x="56" y="65" text-anchor="middle" fill="#F1F5F9" font-size="9" font-family="Plus Jakarta Sans, sans-serif">Copper</text>
  <text x="56" y="92" text-anchor="middle" fill="#94A3B8" font-size="9" font-family="Plus Jakarta Sans, sans-serif">Cyprus / Oman</text>

  <!-- Tin Mine Node (Far East) -->
  <circle cx="264" cy="54" r="24" fill="#141B33" stroke="#38BDF8" stroke-width="2.2"/>
  <text x="264" y="51" text-anchor="middle" fill="#38BDF8" font-size="11" font-family="JetBrains Mono, monospace" font-weight="700">Sn</text>
  <text x="264" y="65" text-anchor="middle" fill="#F1F5F9" font-size="9" font-family="Plus Jakarta Sans, sans-serif">Tin</text>
  <text x="264" y="92" text-anchor="middle" fill="#94A3B8" font-size="9" font-family="Plus Jakarta Sans, sans-serif">Central Asia</text>

  <!-- Converging Trade Routes -->
  <path d="M 78 66 Q 112 96 136 116" fill="none" stroke="#F59E0B" stroke-width="2.8" stroke-dasharray="5 3" marker-end="url(#arr-gold-h2p1)"/>
  <path d="M 242 66 Q 208 96 184 116" fill="none" stroke="#38BDF8" stroke-width="2.8" stroke-dasharray="5 3" marker-end="url(#arr-sky-h2p1)"/>

  <!-- Central Bronze Forge Hub -->
  <rect x="108" y="114" width="104" height="48" rx="12" fill="#1B2442" stroke="#FBBF24" stroke-width="2.2"/>
  <text x="160" y="135" text-anchor="middle" fill="#FBBF24" font-size="11.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">BRONZE FORGE</text>
  <text x="160" y="151" text-anchor="middle" fill="#34D399" font-size="9.5" font-family="JetBrains Mono, monospace" font-weight="700">Trade Required!</text>
</svg>`
    },
    {
      title: 'The 90/10 Alloy Sweet Spot',
      text: 'Smelt roughly 90% Copper with 10% Tin and the metal transforms: much harder than copper alone, yet tough enough not to shatter like brittle high-tin mixes!',
      caption: 'Bronze tools cleared forests faster, carved stone cleaner, and equipped entire Bronze Age states.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Bronze alloy proportion bar showing 90 percent copper and 10 percent tin sweet spot" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <rect width="320" height="180" fill="#0B1020"/>

  <!-- Alloy Proportion Bar -->
  <text x="160" y="28" text-anchor="middle" fill="#F1F5F9" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Ideal Bronze Recipe (88–92% Cu · 8–12% Sn)</text>
  <rect x="28" y="42" width="234" height="30" rx="8" fill="#F59E0B" fill-opacity="0.85"/>
  <rect x="262" y="42" width="30" height="30" rx="6" fill="#38BDF8"/>
  <text x="145" y="61" text-anchor="middle" fill="#0B1020" font-size="11.5" font-family="JetBrains Mono, monospace" font-weight="700">~90% Copper (Cu)</text>
  <text x="277" y="61" text-anchor="middle" fill="#0B1020" font-size="9.5" font-family="JetBrains Mono, monospace" font-weight="700">10%</text>

  <!-- Three Strength Comparison Cards -->
  <rect x="18" y="94" width="86" height="66" rx="10" fill="#141B33" stroke="#94A3B8" stroke-opacity="0.5" stroke-width="1.2"/>
  <text x="61" y="114" text-anchor="middle" fill="#94A3B8" font-size="10" font-family="JetBrains Mono, monospace" font-weight="700">100% Cu</text>
  <text x="61" y="132" text-anchor="middle" fill="#FB7185" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Too Soft</text>
  <text x="61" y="148" text-anchor="middle" fill="#94A3B8" font-size="9" font-family="Plus Jakarta Sans, sans-serif">Bends easily</text>

  <rect x="116" y="88" width="88" height="76" rx="10" fill="#1B2442" stroke="#34D399" stroke-width="2"/>
  <text x="160" y="109" text-anchor="middle" fill="#FBBF24" font-size="10.5" font-family="JetBrains Mono, monospace" font-weight="700">90 / 10</text>
  <text x="160" y="129" text-anchor="middle" fill="#34D399" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">BRONZE!</text>
  <text x="160" y="147" text-anchor="middle" fill="#F1F5F9" font-size="9" font-family="Plus Jakarta Sans, sans-serif">Hard + Tough</text>

  <rect x="216" y="94" width="86" height="66" rx="10" fill="#141B33" stroke="#94A3B8" stroke-opacity="0.5" stroke-width="1.2"/>
  <text x="259" y="114" text-anchor="middle" fill="#38BDF8" font-size="10" font-family="JetBrains Mono, monospace" font-weight="700">30%+ Sn</text>
  <text x="259" y="132" text-anchor="middle" fill="#FB7185" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Brittle</text>
  <text x="259" y="148" text-anchor="middle" fill="#94A3B8" font-size="9" font-family="Plus Jakarta Sans, sans-serif">Cracks fast</text>
</svg>`
    },
    {
      title: 'Writing Started as Receipts!',
      text: 'Long before poems or epics, Mesopotamian scribes pressed reed styluses into wet clay to track grain harvests, copper shipments, and taxes — inventing Cuneiform, humanity’s earliest writing!',
      caption: 'Accounting sparked literacy: clay tablets turned fragile memories into permanent history.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Cuneiform clay accounting tablet with wedge marks and trade ledger translation" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <rect width="320" height="180" fill="#0B1020"/>

  <!-- Clay Tablet Silhouette -->
  <rect x="26" y="24" width="120" height="132" rx="14" fill="#2A1F18" stroke="#F59E0B" stroke-width="2"/>
  <line x1="38" y1="64" x2="134" y2="64" stroke="#F59E0B" stroke-opacity="0.45" stroke-width="1.2"/>
  <line x1="38" y1="106" x2="134" y2="106" stroke="#F59E0B" stroke-opacity="0.45" stroke-width="1.2"/>

  <!-- Geometric Cuneiform Wedge Marks -->
  <g fill="#FBBF24">
    <polygon points="44,40 54,44 44,48"/><polygon points="58,40 68,44 58,48"/><polygon points="72,40 82,44 72,48"/>
    <polygon points="94,38 98,52 90,52"/><polygon points="108,38 112,52 104,52"/>
    <polygon points="46,78 60,84 46,90"/><polygon points="68,76 74,94 62,94"/><polygon points="88,80 102,84 88,88"/>
    <polygon points="48,120 56,136 42,136"/><polygon points="68,122 84,128 68,134"/><polygon points="96,120 112,126 96,132"/>
  </g>
  <text x="86" y="170" text-anchor="middle" fill="#F59E0B" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Clay Tablet (Uruk)</text>

  <!-- Decoded Ledger Panel -->
  <rect x="164" y="28" width="138" height="124" rx="12" fill="#141B33" stroke="#38BDF8" stroke-opacity="0.6" stroke-width="1.4"/>
  <text x="233" y="48" text-anchor="middle" fill="#38BDF8" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">CUNEIFORM LEDGER</text>
  <text x="178" y="74" fill="#FBBF24" font-size="10" font-family="JetBrains Mono, monospace">▸ 30 Jars Barley</text>
  <text x="178" y="96" fill="#34D399" font-size="10" font-family="JetBrains Mono, monospace">▸ 12 Ingots Copper</text>
  <text x="178" y="118" fill="#A78BFA" font-size="10" font-family="JetBrains Mono, monospace">▸ 2 Sacks Tin</text>
  <text x="233" y="141" text-anchor="middle" fill="#94A3B8" font-size="9" font-family="Plus Jakarta Sans, sans-serif">Trade → Writing → Laws</text>
</svg>`
    }
  ],

  3: [
    {
      title: 'Three Ways to Rule a Polis',
      text: 'Ancient Greek city-states experimented boldly with government! Some obeyed a single king (Monarchy), others a small wealthy council (Oligarchy), while Athens tried Direct Democracy — rule by the citizens themselves.',
      caption: 'Greek "demos" (people) + "kratos" (power) gave the world the word Democracy.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Comparing Monarchy, Oligarchy, and Direct Democracy power structures" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <rect width="320" height="180" fill="#0B1020"/>

  <!-- Card 1: Monarchy -->
  <rect x="12" y="22" width="92" height="136" rx="12" fill="#141B33" stroke="#FBBF24" stroke-opacity="0.55" stroke-width="1.3"/>
  <text x="58" y="42" text-anchor="middle" fill="#FBBF24" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Monarchy</text>
  <circle cx="58" cy="70" r="11" fill="#FBBF24"/>
  <line x1="58" y1="81" x2="36" y2="114" stroke="#94A3B8" stroke-width="1.4"/>
  <line x1="58" y1="81" x2="58" y2="114" stroke="#94A3B8" stroke-width="1.4"/>
  <line x1="58" y1="81" x2="80" y2="114" stroke="#94A3B8" stroke-width="1.4"/>
  <circle cx="36" cy="118" r="4" fill="#64748B"/><circle cx="58" cy="118" r="4" fill="#64748B"/><circle cx="80" cy="118" r="4" fill="#64748B"/>
  <text x="58" y="146" text-anchor="middle" fill="#94A3B8" font-size="9.5" font-family="JetBrains Mono, monospace">Rule by 1</text>

  <!-- Card 2: Oligarchy -->
  <rect x="114" y="22" width="92" height="136" rx="12" fill="#141B33" stroke="#A78BFA" stroke-opacity="0.55" stroke-width="1.3"/>
  <text x="160" y="42" text-anchor="middle" fill="#A78BFA" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Oligarchy</text>
  <circle cx="138" cy="72" r="7.5" fill="#A78BFA"/>
  <circle cx="160" cy="66" r="7.5" fill="#A78BFA"/>
  <circle cx="182" cy="72" r="7.5" fill="#A78BFA"/>
  <line x1="138" y1="80" x2="140" y2="114" stroke="#94A3B8" stroke-width="1.4"/>
  <line x1="160" y1="74" x2="160" y2="114" stroke="#94A3B8" stroke-width="1.4"/>
  <line x1="182" y1="80" x2="180" y2="114" stroke="#94A3B8" stroke-width="1.4"/>
  <circle cx="140" cy="118" r="4" fill="#64748B"/><circle cx="160" cy="118" r="4" fill="#64748B"/><circle cx="180" cy="118" r="4" fill="#64748B"/>
  <text x="160" y="146" text-anchor="middle" fill="#94A3B8" font-size="9.5" font-family="JetBrains Mono, monospace">Rule by Few</text>

  <!-- Card 3: Democracy -->
  <rect x="216" y="22" width="92" height="136" rx="12" fill="#1B2442" stroke="#34D399" stroke-width="1.8"/>
  <text x="262" y="42" text-anchor="middle" fill="#34D399" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Democracy</text>
  <circle cx="262" cy="92" r="24" fill="none" stroke="#34D399" stroke-opacity="0.45" stroke-width="1.6" stroke-dasharray="3 3"/>
  <circle cx="262" cy="68" r="5" fill="#34D399"/><circle cx="283" cy="82" r="5" fill="#34D399"/>
  <circle cx="278" cy="108" r="5" fill="#34D399"/><circle cx="246" cy="108" r="5" fill="#34D399"/>
  <circle cx="241" cy="82" r="5" fill="#34D399"/><circle cx="262" cy="92" r="6" fill="#FBBF24"/>
  <text x="262" y="146" text-anchor="middle" fill="#34D399" font-size="9.5" font-family="JetBrains Mono, monospace" font-weight="700">Citizens Vote</text>
</svg>`
    },
    {
      title: 'The Pnyx Assembly & Quorum',
      text: 'In Classical Athens, citizens gathered directly on the rocky Pnyx hill to debate laws, budgets, and treaties — raising hands in open vote once enough citizens arrived to form a quorum!',
      caption: 'Direct Democracy meant citizens voted on laws themselves rather than electing representatives.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Athenian Pnyx assembly amphitheater and 60 percent quorum bar" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <rect width="320" height="180" fill="#0B1020"/>

  <!-- Quorum Progress Bar at Top -->
  <text x="160" y="22" text-anchor="middle" fill="#34D399" font-size="10.5" font-family="JetBrains Mono, monospace" font-weight="700">ASSEMBLY QUORUM: 60%+ NEEDED</text>
  <rect x="40" y="30" width="240" height="12" rx="6" fill="#141B33" stroke="#1E2949" stroke-width="1.2"/>
  <rect x="40" y="30" width="168" height="12" rx="6" fill="#34D399"/>
  <line x1="184" y1="26" x2="184" y2="46" stroke="#FBBF24" stroke-width="2"/>

  <!-- Semicircular Amphitheater Seating Arcs -->
  <path d="M 52 146 A 108 82 0 0 1 268 146" fill="none" stroke="#1E2949" stroke-width="12"/>
  <path d="M 80 146 A 80 60 0 0 1 240 146" fill="none" stroke="#1B2442" stroke-width="12"/>

  <!-- Citizen Dots Voting -->
  <g fill="#34D399">
    <circle cx="72" cy="112" r="4"/><circle cx="96" cy="88" r="4"/><circle cx="128" cy="72" r="4"/>
    <circle cx="160" cy="66" r="4"/><circle cx="192" cy="72" r="4"/><circle cx="224" cy="88" r="4"/>
    <circle cx="104" cy="118" r="4"/><circle cx="132" cy="96" r="4"/><circle cx="160" cy="90" r="4"/>
    <circle cx="188" cy="96" r="4"/><circle cx="216" cy="118" r="4"/>
  </g>
  <circle cx="248" cy="112" r="4" fill="#475569"/>

  <!-- Central Speaker Platform (Bema) -->
  <rect x="132" y="132" width="56" height="24" rx="6" fill="#141B33" stroke="#FBBF24" stroke-width="2"/>
  <text x="160" y="148" text-anchor="middle" fill="#FBBF24" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">BEMA</text>
  <text x="160" y="170" text-anchor="middle" fill="#94A3B8" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif">Open Debate · Direct Vote</text>
</svg>`
    },
    {
      title: 'Who Got a Voice?',
      text: 'Athenian democracy was revolutionary — yet strictly limited! Only free adult Athenian-born men could vote, leaving out women, enslaved people, and resident foreigners (metics).',
      caption: 'Honest history sees both sides: Athens pioneered self-rule while excluding ~80% of its population.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Population breakdown of Classical Athens showing voting citizens versus excluded groups" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <rect width="320" height="180" fill="#0B1020"/>

  <text x="160" y="26" text-anchor="middle" fill="#F1F5F9" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Classical Athens Population (~300,000)</text>

  <!-- Stacked Population Bar -->
  <rect x="24" y="42" width="54" height="36" rx="6" fill="#34D399"/>
  <rect x="82" y="42" width="214" height="36" rx="6" fill="#1B2442" stroke="#FB7185" stroke-width="1.6"/>
  <text x="51" y="64" text-anchor="middle" fill="#0B1020" font-size="10.5" font-family="JetBrains Mono, monospace" font-weight="700">~18%</text>
  <text x="189" y="64" text-anchor="middle" fill="#FB7185" font-size="10.5" font-family="JetBrains Mono, monospace" font-weight="700">~82% Excluded from Voting</text>

  <!-- Two Breakdown Cards -->
  <rect x="24" y="94" width="128" height="68" rx="10" fill="#141B33" stroke="#34D399" stroke-width="1.4"/>
  <text x="88" y="114" text-anchor="middle" fill="#34D399" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Voting Citizens</text>
  <text x="88" y="133" text-anchor="middle" fill="#F1F5F9" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif">Free adult men born</text>
  <text x="88" y="148" text-anchor="middle" fill="#F1F5F9" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif">to Athenian parents</text>

  <rect x="168" y="94" width="128" height="68" rx="10" fill="#141B33" stroke="#FB7185" stroke-width="1.4"/>
  <text x="232" y="114" text-anchor="middle" fill="#FB7185" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">No Voting Rights</text>
  <text x="232" y="133" text-anchor="middle" fill="#94A3B8" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif">Women · Enslaved people</text>
  <text x="232" y="148" text-anchor="middle" fill="#94A3B8" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif">Foreign residents (Metics)</text>
</svg>`
    }
  ],

  4: [
    {
      title: 'The Silk & Monsoon Web',
      text: 'The "Silk Road" wasn’t one paved highway — it was a sprawling web of desert caravan trails and Indian Ocean monsoon sea lanes linking Chang’an in China to Samarkand, Alexandria, and Rome!',
      caption: 'Overland caravans crossed deserts and passes while ocean ships rode seasonal monsoon winds.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Eurasian Silk Road overland and Indian Ocean monsoon trade routes" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <rect width="320" height="180" fill="#0B1020"/>

  <!-- Subtle Landmass Silhouettes -->
  <path d="M 16 44 Q 90 22 180 34 T 304 48 L 304 114 Q 240 120 194 98 T 84 114 L 16 106 Z" fill="#141B33"/>

  <!-- Overland Silk Route (Gold) -->
  <path d="M 276 68 Q 222 44 172 62 Q 116 78 44 58" fill="none" stroke="#FBBF24" stroke-width="3" stroke-dasharray="6 4"/>
  <!-- Maritime Monsoon Route (Cyan) -->
  <path d="M 276 74 Q 238 148 164 138 Q 112 130 92 104 Q 68 82 44 64" fill="none" stroke="#38BDF8" stroke-width="2.8" stroke-dasharray="4 4"/>

  <!-- Major Trade Hubs -->
  <circle cx="44" cy="58" r="6" fill="#FB7185" stroke="#F1F5F9" stroke-width="1.5"/>
  <text x="44" y="44" text-anchor="middle" fill="#FB7185" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Rome</text>

  <circle cx="96" cy="102" r="5.5" fill="#38BDF8" stroke="#F1F5F9" stroke-width="1.5"/>
  <text x="96" y="122" text-anchor="middle" fill="#38BDF8" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Alexandria</text>

  <circle cx="172" cy="62" r="6" fill="#A78BFA" stroke="#F1F5F9" stroke-width="1.5"/>
  <text x="172" y="48" text-anchor="middle" fill="#A78BFA" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Samarkand</text>

  <circle cx="276" cy="70" r="6.5" fill="#FBBF24" stroke="#F1F5F9" stroke-width="1.5"/>
  <text x="272" y="54" text-anchor="middle" fill="#FBBF24" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Chang’an</text>

  <!-- Legend Bar -->
  <rect x="26" y="148" width="268" height="22" rx="7" fill="#1B2442" stroke="#FBBF24" stroke-opacity="0.4" stroke-width="1"/>
  <text x="96" y="162" text-anchor="middle" fill="#FBBF24" font-size="9.5" font-family="JetBrains Mono, monospace" font-weight="700">-- Overland Silk</text>
  <text x="224" y="162" text-anchor="middle" fill="#38BDF8" font-size="9.5" font-family="JetBrains Mono, monospace" font-weight="700">-- Monsoon Sea</text>
</svg>`
    },
    {
      title: 'A Giant Relay Race',
      text: 'Almost no single merchant walked all 4,000 miles from China to Rome! Goods passed hand-to-hand through oasis hubs like Kashgar and Samarkand — with each relay merchant adding expertise and markup.',
      caption: 'Relay hubs sheltered travelers in caravanserai inns and turned local crafts into global treasures.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Relay merchant chain passing silk and paper across Eurasian hubs" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <marker id="arr-gold-h4p2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#FBBF24"/>
    </marker>
    <marker id="arr-violet-h4p2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#A78BFA"/>
    </marker>
    <marker id="arr-mint-h4p2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#34D399"/>
    </marker>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>

  <text x="160" y="26" text-anchor="middle" fill="#F1F5F9" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Relay Trade: Hand-to-Hand Across Continents</text>

  <!-- 4 Hub Circles -->
  <circle cx="42" cy="84" r="14" fill="#141B33" stroke="#FBBF24" stroke-width="2"/>
  <text x="42" y="88" text-anchor="middle" fill="#FBBF24" font-size="9.5" font-family="JetBrains Mono, monospace" font-weight="700">H1</text>
  <text x="42" y="114" text-anchor="middle" fill="#FBBF24" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif">Chang’an</text>

  <circle cx="120" cy="84" r="14" fill="#141B33" stroke="#A78BFA" stroke-width="2"/>
  <text x="120" y="88" text-anchor="middle" fill="#A78BFA" font-size="9.5" font-family="JetBrains Mono, monospace" font-weight="700">H2</text>
  <text x="120" y="114" text-anchor="middle" fill="#A78BFA" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif">Kashgar</text>

  <circle cx="198" cy="84" r="14" fill="#141B33" stroke="#34D399" stroke-width="2"/>
  <text x="198" y="88" text-anchor="middle" fill="#34D399" font-size="9.5" font-family="JetBrains Mono, monospace" font-weight="700">H3</text>
  <text x="198" y="114" text-anchor="middle" fill="#34D399" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif">Samarkand</text>

  <circle cx="276" cy="84" r="14" fill="#141B33" stroke="#FB7185" stroke-width="2"/>
  <text x="276" y="88" text-anchor="middle" fill="#FB7185" font-size="9.5" font-family="JetBrains Mono, monospace" font-weight="700">H4</text>
  <text x="276" y="114" text-anchor="middle" fill="#FB7185" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif">Rome</text>

  <!-- Relay Arcs -->
  <path d="M 56 72 Q 81 44 104 72" fill="none" stroke="#FBBF24" stroke-width="2.4" marker-end="url(#arr-gold-h4p2)"/>
  <path d="M 134 72 Q 159 44 182 72" fill="none" stroke="#A78BFA" stroke-width="2.4" marker-end="url(#arr-violet-h4p2)"/>
  <path d="M 212 72 Q 237 44 260 72" fill="none" stroke="#34D399" stroke-width="2.4" marker-end="url(#arr-mint-h4p2)"/>

  <!-- Footer Note -->
  <rect x="34" y="134" width="252" height="28" rx="8" fill="#141B33" stroke="#A78BFA" stroke-opacity="0.55" stroke-width="1.2"/>
  <text x="160" y="152" text-anchor="middle" fill="#F1F5F9" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="600">Each hub swaps pack animals, languages &amp; goods</text>
</svg>`
    },
    {
      title: 'Ideas Traveled with Silk',
      text: 'Caravans didn’t just carry silk bolts, spices, and Roman glass. Papermaking technology, Buddhism, astronomy, and medical recipes spread right alongside trade goods — permanently linking Afro-Eurasia!',
      caption: 'Trade networks acted like the ancient world’s internet, spreading technology and beliefs.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Two-way cultural and technological exchange between East and West" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <marker id="arr-gold-h4p3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#FBBF24"/>
    </marker>
    <marker id="arr-sky-h4p3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#38BDF8"/>
    </marker>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>

  <!-- West Card -->
  <rect x="16" y="28" width="96" height="92" rx="12" fill="#141B33" stroke="#38BDF8" stroke-width="1.5"/>
  <text x="64" y="48" text-anchor="middle" fill="#38BDF8" font-size="8.8" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">MEDITERRANEAN</text>
  <text x="64" y="70" text-anchor="middle" fill="#F1F5F9" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif">Blown Glass</text>
  <text x="64" y="86" text-anchor="middle" fill="#F1F5F9" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif">Gold Coins</text>
  <text x="64" y="102" text-anchor="middle" fill="#F1F5F9" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif">Olive Oil</text>

  <!-- East Card -->
  <rect x="208" y="28" width="96" height="92" rx="12" fill="#141B33" stroke="#FBBF24" stroke-width="1.5"/>
  <text x="256" y="48" text-anchor="middle" fill="#FBBF24" font-size="9" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">EAST &amp; S. ASIA</text>
  <text x="256" y="70" text-anchor="middle" fill="#F1F5F9" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif">Silk Textiles</text>
  <text x="256" y="86" text-anchor="middle" fill="#F1F5F9" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif">Papermaking</text>
  <text x="256" y="102" text-anchor="middle" fill="#F1F5F9" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif">Spices &amp; Tea</text>

  <!-- Two-Way Arrows -->
  <line x1="202" y1="58" x2="118" y2="58" stroke="#FBBF24" stroke-width="3" marker-end="url(#arr-gold-h4p3)"/>
  <line x1="118" y1="90" x2="202" y2="90" stroke="#38BDF8" stroke-width="3" marker-end="url(#arr-sky-h4p3)"/>

  <!-- Shared Ideas Footer -->
  <rect x="26" y="134" width="268" height="32" rx="10" fill="#1B2442" stroke="#A78BFA" stroke-width="1.5"/>
  <text x="160" y="154" text-anchor="middle" fill="#A78BFA" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Shared: Paper · Buddhism · Astronomy · Medicine</text>
</svg>`
    }
  ],

  5: [
    {
      title: 'The Keystone Compression Secret',
      text: 'Flat stone beams snap if you span a wide gap. Roman builders perfected the semicircular arch: wedge-shaped stones locked by a central Keystone channel gravity smoothly outward and down into sturdy piers!',
      caption: 'Without that center Keystone locked tight, an arch collapses; with it, weight makes the arch stronger!',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Roman stone arch showing golden keystone channeling compression down into twin piers" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <marker id="arr-coral-h5p1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#FB7185"/>
    </marker>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>

  <!-- Twin Stone Piers -->
  <rect x="64" y="106" width="38" height="62" rx="3" fill="#1B2442" stroke="#94A3B8" stroke-width="1.6"/>
  <rect x="218" y="106" width="38" height="62" rx="3" fill="#1B2442" stroke="#94A3B8" stroke-width="1.6"/>

  <!-- Arch Ring (Semicircular Voussoirs) -->
  <path d="M 83 106 A 77 77 0 0 1 237 106" fill="none" stroke="#1B2442" stroke-width="34"/>
  <path d="M 66 106 A 94 94 0 0 1 254 106" fill="none" stroke="#94A3B8" stroke-width="1.8"/>
  <path d="M 100 106 A 60 60 0 0 1 220 106" fill="none" stroke="#94A3B8" stroke-width="1.8"/>

  <!-- Golden Wedge Keystone at Top -->
  <polygon points="145,12 175,12 170,48 150,48" fill="#FBBF24" stroke="#FEF3C7" stroke-width="1.6"/>
  <text x="160" y="34" text-anchor="middle" fill="#0B1020" font-size="9" font-family="JetBrains Mono, monospace" font-weight="700">KEY</text>

  <!-- Compression Flow Arrows Down Both Sides -->
  <path d="M 142 32 Q 92 48 82 102" fill="none" stroke="#FB7185" stroke-width="2.6" marker-end="url(#arr-coral-h5p1)"/>
  <path d="M 178 32 Q 228 48 238 102" fill="none" stroke="#FB7185" stroke-width="2.6" marker-end="url(#arr-coral-h5p1)"/>

  <!-- Labels -->
  <text x="160" y="96" text-anchor="middle" fill="#FBBF24" font-size="9" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Keystone Locks Arch</text>
  <text x="160" y="114" text-anchor="middle" fill="#FB7185" font-size="9" font-family="Plus Jakarta Sans, sans-serif">Weight flows into piers ↓</text>
</svg>`
    },
    {
      title: 'Gravity-Fed Aqueducts',
      text: 'With zero electric pumps, Roman engineers delivered fresh mountain water over 50 miles into cities! Their secret was a razor-steady gentle slope (~0.3°–0.7° in Vitruvian test grades, and as flat as ~0.02° on long valley lines like Pont du Gard) carried across valleys on arched stone bridges.',
      caption: 'Too flat and water stagnates; too steep and rushing water erodes the stone channel!',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Roman aqueduct sloping gently at 0.5 degrees from mountain spring to city basin" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <marker id="arr-sky-h5p2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#38BDF8"/>
    </marker>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>

  <!-- Mountain Source (Left) -->
  <polygon points="0,164 0,48 54,48 82,164" fill="#141B33" stroke="#1E2949" stroke-width="1.5"/>
  <text x="36" y="40" text-anchor="middle" fill="#38BDF8" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Spring</text>

  <!-- Gently Sloping Water Channel (y=58 -> y=76) -->
  <polygon points="50,56 266,74 266,84 50,66" fill="#1B2442" stroke="#94A3B8" stroke-width="1.4"/>
  <line x1="54" y1="60" x2="256" y2="77" stroke="#38BDF8" stroke-width="4" marker-end="url(#arr-sky-h5p2)"/>

  <!-- Supporting Arched Arcade Piers -->
  <g fill="#1B2442" stroke="#94A3B8" stroke-width="1.3">
    <rect x="86" y="69" width="12" height="95"/>
    <rect x="142" y="74" width="12" height="90"/>
    <rect x="198" y="79" width="12" height="85"/>
  </g>
  <path d="M 98 98 A 22 22 0 0 1 142 98" fill="none" stroke="#94A3B8" stroke-width="2"/>
  <path d="M 154 102 A 22 22 0 0 1 198 102" fill="none" stroke="#94A3B8" stroke-width="2"/>

  <!-- City Basin (Right) -->
  <rect x="254" y="84" width="52" height="80" rx="6" fill="#141B33" stroke="#34D399" stroke-width="1.6"/>
  <rect x="258" y="114" width="44" height="46" rx="4" fill="#38BDF8" fill-opacity="0.45"/>
  <text x="280" y="102" text-anchor="middle" fill="#34D399" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Rome</text>

  <!-- Slope Callout Pill -->
  <rect x="92" y="18" width="154" height="24" rx="8" fill="#141B33" stroke="#FBBF24" stroke-width="1.3"/>
  <text x="169" y="34" text-anchor="middle" fill="#FBBF24" font-size="10" font-family="JetBrains Mono, monospace" font-weight="700">Slope: 0.3°–0.7° Gravity</text>
</svg>`
    },
    {
      title: 'Engineering Built Megacities',
      text: 'Reliable clean water plus Roman volcanic-ash concrete (which even hardened underwater!) enabled public fountains, baths, flushable sewers, and a city of one million people!',
      caption: 'Public infrastructure — roads, concrete, and aqueducts — held classical empires together for centuries.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Roman aqueduct water feeding fountains, baths, and a one-million citizen metropolis" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <rect width="320" height="180" fill="#0B1020"/>

  <!-- Central Reservoir Node -->
  <rect x="96" y="18" width="128" height="36" rx="10" fill="#1B2442" stroke="#38BDF8" stroke-width="1.8"/>
  <text x="160" y="40" text-anchor="middle" fill="#38BDF8" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Clean Water Supply</text>

  <!-- Distribution Lines -->
  <line x1="126" y1="54" x2="62" y2="86" stroke="#38BDF8" stroke-width="2"/>
  <line x1="160" y1="54" x2="160" y2="86" stroke="#38BDF8" stroke-width="2"/>
  <line x1="194" y1="54" x2="258" y2="86" stroke="#38BDF8" stroke-width="2"/>

  <!-- 3 Civic Outcomes -->
  <rect x="16" y="88" width="90" height="54" rx="10" fill="#141B33" stroke="#34D399" stroke-width="1.4"/>
  <text x="61" y="110" text-anchor="middle" fill="#34D399" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Fountains</text>
  <text x="61" y="128" text-anchor="middle" fill="#94A3B8" font-size="9" font-family="Plus Jakarta Sans, sans-serif">Fresh drinking</text>

  <rect x="115" y="88" width="90" height="54" rx="10" fill="#141B33" stroke="#FBBF24" stroke-width="1.4"/>
  <text x="160" y="110" text-anchor="middle" fill="#FBBF24" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Baths &amp; Sewers</text>
  <text x="160" y="128" text-anchor="middle" fill="#94A3B8" font-size="9" font-family="Plus Jakarta Sans, sans-serif">Public hygiene</text>

  <rect x="214" y="88" width="90" height="54" rx="10" fill="#141B33" stroke="#A78BFA" stroke-width="1.4"/>
  <text x="259" y="110" text-anchor="middle" fill="#A78BFA" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Concrete</text>
  <text x="259" y="128" text-anchor="middle" fill="#94A3B8" font-size="9" font-family="Plus Jakarta Sans, sans-serif">Domes &amp; ports</text>

  <text x="160" y="164" text-anchor="middle" fill="#F1F5F9" font-size="10" font-family="JetBrains Mono, monospace" font-weight="700">Result: 1,000,000+ Citizens in Ancient Rome</text>
</svg>`
    }
  ],

  6: [
    {
      title: 'Lights Across Afro-Eurasia',
      text: 'People sometimes call 600–1450 CE the "Dark Ages," yet across Baghdad, Córdoba, Timbuktu, and Song China it was a blazing Golden Age of libraries, hospitals, compasses, and universities!',
      caption: 'Knowledge flourished across Islamic, West African, and East Asian centers of scholarship.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Network of Golden Age scholarship hubs linking Cordoba, Timbuktu, Baghdad, and Song China" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <radialGradient id="hubglow-h6p1" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#FBBF24" stop-opacity="0.45"/>
      <stop offset="100%" stop-color="#FBBF24" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>

  <!-- Network Links -->
  <line x1="62" y1="62" x2="162" y2="76" stroke="#FBBF24" stroke-opacity="0.6" stroke-width="2" stroke-dasharray="4 3"/>
  <line x1="62" y1="62" x2="78" y2="128" stroke="#34D399" stroke-opacity="0.6" stroke-width="2" stroke-dasharray="4 3"/>
  <line x1="78" y1="128" x2="162" y2="76" stroke="#34D399" stroke-opacity="0.6" stroke-width="2" stroke-dasharray="4 3"/>
  <line x1="162" y1="76" x2="262" y2="72" stroke="#38BDF8" stroke-opacity="0.7" stroke-width="2" stroke-dasharray="4 3"/>

  <!-- Glows & Nodes -->
  <circle cx="162" cy="76" r="28" fill="url(#hubglow-h6p1)"/>
  <circle cx="62" cy="62" r="8" fill="#A78BFA" stroke="#F1F5F9" stroke-width="1.5"/>
  <text x="62" y="44" text-anchor="middle" fill="#A78BFA" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Córdoba</text>

  <circle cx="78" cy="128" r="8" fill="#34D399" stroke="#F1F5F9" stroke-width="1.5"/>
  <text x="78" y="149" text-anchor="middle" fill="#34D399" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Timbuktu</text>

  <circle cx="162" cy="76" r="10" fill="#FBBF24" stroke="#F1F5F9" stroke-width="1.8"/>
  <text x="162" y="56" text-anchor="middle" fill="#FBBF24" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Baghdad</text>
  <text x="162" y="102" text-anchor="middle" fill="#94A3B8" font-size="8.5" font-family="Plus Jakarta Sans, sans-serif">House of Wisdom</text>

  <circle cx="262" cy="72" r="9" fill="#38BDF8" stroke="#F1F5F9" stroke-width="1.5"/>
  <text x="262" y="54" text-anchor="middle" fill="#38BDF8" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Song China</text>
  <text x="262" y="96" text-anchor="middle" fill="#94A3B8" font-size="8.5" font-family="Plus Jakarta Sans, sans-serif">Compass · Print</text>

  <text x="160" y="168" text-anchor="middle" fill="#F1F5F9" font-size="9.5" font-family="JetBrains Mono, monospace" font-weight="700">600–1450 CE · Global Scholarship Network</text>
</svg>`
    },
    {
      title: 'The Astrolabe: Pocket Computer',
      text: 'Astronomers across Baghdad and Córdoba refined the brass Astrolabe! By sighting the North Star (Polaris) above the horizon, travelers measured their exact Latitude anywhere across sea or desert.',
      caption: 'Polaris sits ~33° above the horizon in Baghdad — matching Baghdad’s 33° N latitude!',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Brass astrolabe sighting Polaris at 33 degrees north latitude" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <rect width="320" height="180" fill="#0B1020"/>

  <!-- Polaris Star in Upper Right -->
  <circle cx="268" cy="36" r="5" fill="#FBBF24"/>
  <line x1="268" y1="24" x2="268" y2="48" stroke="#FBBF24" stroke-width="1.5"/>
  <line x1="256" y1="36" x2="280" y2="36" stroke="#FBBF24" stroke-width="1.5"/>
  <text x="268" y="18" text-anchor="middle" fill="#FBBF24" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Polaris ★</text>

  <!-- Brass Astrolabe Disc -->
  <circle cx="104" cy="112" r="52" fill="#141B33" stroke="#F59E0B" stroke-width="3"/>
  <circle cx="104" cy="112" r="42" fill="none" stroke="#FBBF24" stroke-opacity="0.45" stroke-width="1.2" stroke-dasharray="4 3"/>

  <!-- Horizon Reference Line -->
  <line x1="56" y1="112" x2="288" y2="112" stroke="#94A3B8" stroke-opacity="0.55" stroke-width="1.5" stroke-dasharray="5 4"/>
  <text x="266" y="126" text-anchor="middle" fill="#94A3B8" font-size="9" font-family="Plus Jakarta Sans, sans-serif">Horizon (0°)</text>

  <!-- Sighting Line & Alidade Pointer at ~33 deg -->
  <line x1="66" y1="130" x2="262" y2="39" stroke="#38BDF8" stroke-width="2.4" stroke-dasharray="5 3"/>
  <line x1="66" y1="130" x2="142" y2="94" stroke="#FBBF24" stroke-width="4" stroke-linecap="round"/>
  <circle cx="104" cy="112" r="5" fill="#F1F5F9"/>

  <!-- 33° Angle Arc -->
  <path d="M 186 112 A 82 82 0 0 0 176 78" fill="none" stroke="#34D399" stroke-width="2.2"/>
  <rect x="192" y="76" width="96" height="24" rx="7" fill="#141B33" stroke="#34D399" stroke-width="1.2"/>
  <text x="240" y="92" text-anchor="middle" fill="#34D399" font-size="10.5" font-family="JetBrains Mono, monospace" font-weight="700">33° = 33° N!</text>
</svg>`
    },
    {
      title: 'When Cultures Share Math',
      text: 'Baghdad’s House of Wisdom blended Indian numerals (0–9) with Greek geometry and Persian astronomy — giving the world Algebra (Al-Khwarizmi), optics, and medical encyclopedias!',
      caption: 'Human breakthroughs accelerate whenever diverse civilizations translate and build on each other’s ideas.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Flow of Indian numerals, Greek geometry, and Song paper combining in Baghdad to spark Algebra and global science" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <marker id="arr-mint-h6p3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#34D399"/>
    </marker>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>

  <!-- Input Sources -->
  <rect x="14" y="20" width="94" height="36" rx="8" fill="#141B33" stroke="#38BDF8" stroke-width="1.3"/>
  <text x="61" y="42" text-anchor="middle" fill="#38BDF8" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">India: 0–9 Digits</text>

  <rect x="14" y="72" width="94" height="36" rx="8" fill="#141B33" stroke="#A78BFA" stroke-width="1.3"/>
  <text x="61" y="94" text-anchor="middle" fill="#A78BFA" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Greece: Geometry</text>

  <rect x="14" y="124" width="94" height="36" rx="8" fill="#141B33" stroke="#F59E0B" stroke-width="1.3"/>
  <text x="61" y="146" text-anchor="middle" fill="#F59E0B" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">China: Paper</text>

  <!-- Synthesis Lines -->
  <line x1="108" y1="38" x2="144" y2="78" stroke="#38BDF8" stroke-width="2" marker-end="url(#arr-mint-h6p3)"/>
  <line x1="108" y1="90" x2="144" y2="90" stroke="#A78BFA" stroke-width="2" marker-end="url(#arr-mint-h6p3)"/>
  <line x1="108" y1="142" x2="144" y2="102" stroke="#F59E0B" stroke-width="2" marker-end="url(#arr-mint-h6p3)"/>

  <!-- Output Synthesis Hub -->
  <rect x="148" y="42" width="156" height="96" rx="14" fill="#1B2442" stroke="#34D399" stroke-width="2"/>
  <text x="226" y="66" text-anchor="middle" fill="#FBBF24" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Synthesis Breakthroughs</text>
  <text x="226" y="88" text-anchor="middle" fill="#34D399" font-size="10.5" font-family="JetBrains Mono, monospace" font-weight="700">Algebra · Algorithms</text>
  <text x="226" y="108" text-anchor="middle" fill="#F1F5F9" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif">Optics · Medical Manuals</text>
  <text x="226" y="126" text-anchor="middle" fill="#94A3B8" font-size="9" font-family="Plus Jakarta Sans, sans-serif">→ Sparked Renaissance</text>
</svg>`
    }
  ],

  7: [
    {
      title: 'The Printing Multiplier',
      text: 'Building on earlier Chinese and Korean movable type, Johannes Gutenberg’s 1440s metal press turned bookmaking from months of hand-copying into thousands of crisp pages — supercharging literacy and science!',
      caption: 'Cheap printed books let new maps, experiments, and debates spread across whole continents in weeks.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Comparison of hand-copied manuscript speed versus movable-type printing press output" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <rect width="320" height="180" fill="#0B1020"/>

  <!-- Baseline -->
  <line x1="28" y1="142" x2="292" y2="142" stroke="#1E2949" stroke-width="2"/>

  <!-- Bar 1: Hand Copying -->
  <rect x="52" y="124" width="64" height="18" rx="4" fill="#64748B"/>
  <text x="84" y="116" text-anchor="middle" fill="#94A3B8" font-size="10" font-family="JetBrains Mono, monospace" font-weight="700">1 Book</text>
  <text x="84" y="160" text-anchor="middle" fill="#94A3B8" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif">Hand Scribe</text>

  <!-- Bar 2: Movable Press -->
  <rect x="176" y="34" width="82" height="108" rx="6" fill="#FBBF24"/>
  <text x="217" y="24" text-anchor="middle" fill="#FBBF24" font-size="11" font-family="JetBrains Mono, monospace" font-weight="700">1,000+ Pages!</text>
  <text x="217" y="92" text-anchor="middle" fill="#0B1020" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">PRINTING</text>
  <text x="217" y="108" text-anchor="middle" fill="#0B1020" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">PRESS</text>
  <text x="217" y="160" text-anchor="middle" fill="#34D399" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Movable Type</text>
</svg>`
    },
    {
      title: 'Riding the Atlantic Gyre',
      text: 'Armed with magnetic compasses, astrolabes, and triangular lateen sails, navigators learned the Atlantic’s giant clockwise wind wheel: Trade Winds blow West near the tropics, while Westerlies carry ships East back home!',
      caption: 'Ocean voyages succeeded by reading planetary wind belts — not by fighting headwinds.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Atlantic Ocean clockwise wind gyre with Westerlies north and Trade Winds south" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <marker id="arr-sky-h7p2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#38BDF8"/>
    </marker>
    <marker id="arr-mint-h7p2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#34D399"/>
    </marker>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>

  <!-- Stylized Continents -->
  <path d="M 10 24 L 66 24 L 58 88 L 78 156 L 10 156 Z" fill="#141B33" stroke="#34D399" stroke-opacity="0.5" stroke-width="1.3"/>
  <text x="38" y="96" text-anchor="middle" fill="#34D399" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Americas</text>

  <path d="M 254 24 L 310 24 L 310 156 L 246 156 L 260 94 Z" fill="#141B33" stroke="#FBBF24" stroke-opacity="0.5" stroke-width="1.3"/>
  <text x="282" y="72" text-anchor="middle" fill="#FBBF24" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Europe</text>
  <text x="282" y="128" text-anchor="middle" fill="#F59E0B" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Africa</text>

  <!-- Clockwise Wind Gyre Arrows -->
  <path d="M 88 52 Q 160 28 232 52" fill="none" stroke="#38BDF8" stroke-width="3.2" marker-end="url(#arr-sky-h7p2)"/>
  <text x="160" y="32" text-anchor="middle" fill="#38BDF8" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Westerlies (Return East →)</text>

  <path d="M 232 128 Q 160 152 88 128" fill="none" stroke="#34D399" stroke-width="3.2" marker-end="url(#arr-mint-h7p2)"/>
  <text x="160" y="158" text-anchor="middle" fill="#34D399" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">← NE Trade Winds (Sail West)</text>

  <!-- Center Compass Rose -->
  <circle cx="160" cy="90" r="18" fill="#141B33" stroke="#FBBF24" stroke-width="1.6"/>
  <polygon points="160,74 164,90 160,106 156,90" fill="#FBBF24"/>
  <text x="160" y="68" text-anchor="middle" fill="#FBBF24" font-size="9" font-family="JetBrains Mono, monospace" font-weight="700">N</text>
</svg>`
    },
    {
      title: 'The Columbian Exchange',
      text: 'After 1492, the Eastern and Western Hemispheres swapped crops, animals, and microbes for the first time in millennia — transforming global food (potatoes, maize, wheat) while Old World diseases devastated Indigenous populations.',
      caption: 'The Columbian Exchange reshaped diets, ecosystems, and empires on every continent.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Columbian Exchange crops, livestock, and diseases moving between hemispheres" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <marker id="arr-mint-h7p3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#34D399"/>
    </marker>
    <marker id="arr-coral-h7p3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#FB7185"/>
    </marker>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>

  <!-- Americas Circle -->
  <circle cx="62" cy="90" r="42" fill="#141B33" stroke="#34D399" stroke-width="2"/>
  <text x="62" y="86" text-anchor="middle" fill="#34D399" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">AMERICAS</text>
  <text x="62" y="102" text-anchor="middle" fill="#94A3B8" font-size="8.5" font-family="Plus Jakarta Sans, sans-serif">West Hem.</text>

  <!-- Afro-Eurasia Circle -->
  <circle cx="258" cy="90" r="42" fill="#141B33" stroke="#FBBF24" stroke-width="2"/>
  <text x="258" y="86" text-anchor="middle" fill="#FBBF24" font-size="8.8" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">AFRO-EURASIA</text>
  <text x="258" y="102" text-anchor="middle" fill="#94A3B8" font-size="8.5" font-family="Plus Jakarta Sans, sans-serif">East Hem.</text>

  <!-- Top Arc: Americas -> Afro-Eurasia -->
  <path d="M 96 58 Q 160 22 224 58" fill="none" stroke="#34D399" stroke-width="2.6" marker-end="url(#arr-mint-h7p3)"/>
  <text x="160" y="28" text-anchor="middle" fill="#34D399" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Potatoes · Maize · Tomatoes</text>

  <!-- Bottom Arc: Afro-Eurasia -> Americas -->
  <path d="M 224 122 Q 160 158 96 122" fill="none" stroke="#FB7185" stroke-width="2.6" marker-end="url(#arr-coral-h7p3)"/>
  <text x="160" y="156" text-anchor="middle" fill="#FBBF24" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Horses · Wheat · Livestock</text>
  <text x="160" y="170" text-anchor="middle" fill="#FB7185" font-size="9" font-family="JetBrains Mono, monospace" font-weight="700">+ Old World Epidemics</text>
</svg>`
    }
  ],

  8: [
    {
      title: 'Coal Heat → Spinning Power',
      text: 'Before 1750, work ran on muscle, wind, or river water. James Watt’s improved steam engine turned coal heat into steady rotary power — letting factories run day and night far from any river!',
      caption: 'Unlocking fossil-fuel mechanical energy launched the Industrial Revolution.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Watt steam engine converting coal boiler heat into spinning flywheel torque" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <marker id="arr-sky-h8p1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#38BDF8"/>
    </marker>
    <marker id="arr-gold-h8p1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#FBBF24"/>
    </marker>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>

  <!-- Coal Firebox + Boiler (Left) -->
  <rect x="24" y="108" width="76" height="36" rx="6" fill="#FB7185" fill-opacity="0.28" stroke="#FB7185" stroke-width="1.8"/>
  <text x="62" y="130" text-anchor="middle" fill="#FB7185" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Coal Heat</text>

  <rect x="24" y="52" width="76" height="54" rx="10" fill="#141B33" stroke="#38BDF8" stroke-width="2"/>
  <text x="62" y="83" text-anchor="middle" fill="#38BDF8" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">BOILER</text>

  <!-- Steam Pipe to Piston -->
  <line x1="100" y1="74" x2="144" y2="74" stroke="#38BDF8" stroke-width="4" marker-end="url(#arr-sky-h8p1)"/>
  <text x="124" y="64" text-anchor="middle" fill="#38BDF8" font-size="9" font-family="JetBrains Mono, monospace">Steam</text>

  <!-- Piston Cylinder -->
  <rect x="148" y="48" width="38" height="72" rx="6" fill="#1B2442" stroke="#94A3B8" stroke-width="1.8"/>
  <rect x="154" y="76" width="26" height="14" rx="3" fill="#FBBF24"/>

  <!-- Crank Rod & Spinning Flywheel -->
  <line x1="186" y1="83" x2="246" y2="88" stroke="#F1F5F9" stroke-width="3.5"/>
  <circle cx="256" cy="92" r="34" fill="none" stroke="#FBBF24" stroke-width="5"/>
  <circle cx="256" cy="92" r="8" fill="#FBBF24"/>
  <line x1="256" y1="58" x2="256" y2="126" stroke="#FBBF24" stroke-opacity="0.5" stroke-width="2"/>
  <line x1="222" y1="92" x2="290" y2="92" stroke="#FBBF24" stroke-opacity="0.5" stroke-width="2"/>
  <path d="M 278 62 A 38 38 0 0 1 294 86" fill="none" stroke="#FBBF24" stroke-width="2" marker-end="url(#arr-gold-h8p1)"/>

  <text x="160" y="166" text-anchor="middle" fill="#34D399" font-size="10" font-family="JetBrains Mono, monospace" font-weight="700">Thermal Energy → Rotary Factory Power</text>
</svg>`
    },
    {
      title: 'Railroads Shrank the World',
      text: 'Putting steam engines on iron rails revolutionized transport! Trips that took days by horse coach collapsed to hours — linking coal mines, factory towns, and ocean ports into fast national markets.',
      caption: 'Railroads even forced countries to invent standardized Time Zones so trains wouldn’t collide!',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Comparing horse stagecoach days versus steam locomotive hours across steel rails" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <marker id="arr-gold-h8p2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#FBBF24"/>
    </marker>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>

  <!-- Top Bar: 1750 Coach -->
  <text x="24" y="34" fill="#94A3B8" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">1750 Horse Coach (200 mi)</text>
  <rect x="24" y="42" width="268" height="22" rx="6" fill="#1B2442" stroke="#94A3B8" stroke-width="1.3"/>
  <text x="158" y="57" text-anchor="middle" fill="#94A3B8" font-size="10" font-family="JetBrains Mono, monospace" font-weight="700">3–4 DAYS</text>

  <!-- Bottom Bar: 1850 Steam Rail -->
  <text x="24" y="90" fill="#34D399" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">1850 Steam Railroad (200 mi)</text>
  <rect x="24" y="98" width="68" height="22" rx="6" fill="#34D399"/>
  <text x="58" y="113" text-anchor="middle" fill="#0B1020" font-size="10" font-family="JetBrains Mono, monospace" font-weight="700">5 HRS!</text>

  <!-- Steel Rail Track Graphic -->
  <line x1="24" y1="146" x2="292" y2="146" stroke="#FBBF24" stroke-width="3" marker-end="url(#arr-gold-h8p2)"/>
  <g stroke="#94A3B8" stroke-width="2">
    <line x1="48" y1="140" x2="48" y2="152"/><line x1="88" y1="140" x2="88" y2="152"/>
    <line x1="128" y1="140" x2="128" y2="152"/><line x1="168" y1="140" x2="168" y2="152"/>
    <line x1="208" y1="140" x2="208" y2="152"/><line x1="248" y1="140" x2="248" y2="152"/>
  </g>
  <text x="160" y="168" text-anchor="middle" fill="#FBBF24" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Railroads created standard Time Zones &amp; rapid urbanization</text>
</svg>`
    },
    {
      title: 'Output Up, Smokestacks Rise',
      text: 'Industrial factories multiplied affordable goods, literacy, and urban jobs — while also triggering crowded tenements, child labor reforms, and the steep climb of global coal smoke and CO₂.',
      caption: 'Industrialization brought both unprecedented productivity and new social & environmental challenges.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Dual chart showing rising industrial output alongside rising carbon emissions from 1750 to 1900" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <rect width="320" height="180" fill="#0B1020"/>

  <!-- Axes -->
  <line x1="38" y1="24" x2="38" y2="144" stroke="#94A3B8" stroke-width="1.5"/>
  <line x1="38" y1="144" x2="294" y2="144" stroke="#94A3B8" stroke-width="1.5"/>
  <text x="48" y="160" fill="#94A3B8" font-size="9.5" font-family="JetBrains Mono, monospace">1750</text>
  <text x="158" y="160" text-anchor="middle" fill="#94A3B8" font-size="9.5" font-family="JetBrains Mono, monospace">1825</text>
  <text x="282" y="160" text-anchor="end" fill="#94A3B8" font-size="9.5" font-family="JetBrains Mono, monospace">1900</text>

  <!-- Industrial Output Curve (Emerald) -->
  <path d="M 42 136 Q 132 126 186 84 T 288 30" fill="none" stroke="#34D399" stroke-width="3.2"/>
  <circle cx="288" cy="30" r="4.5" fill="#34D399"/>

  <!-- Coal & Carbon Curve (Coral) -->
  <path d="M 42 140 Q 144 134 202 104 T 288 58" fill="none" stroke="#FB7185" stroke-width="2.8" stroke-dasharray="6 4"/>
  <circle cx="288" cy="58" r="4.5" fill="#FB7185"/>

  <!-- Legend Pills -->
  <rect x="52" y="24" width="136" height="22" rx="6" fill="#141B33" stroke="#34D399" stroke-width="1.2"/>
  <text x="120" y="39" text-anchor="middle" fill="#34D399" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">— Industrial Output</text>

  <rect x="52" y="52" width="136" height="22" rx="6" fill="#141B33" stroke="#FB7185" stroke-width="1.2"/>
  <text x="120" y="67" text-anchor="middle" fill="#FB7185" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">-- Coal Smoke &amp; CO₂</text>
</svg>`
    }
  ],

  9: [
    {
      title: 'Flipping the Pyramid',
      text: 'Enlightenment thinkers like Locke, Montesquieu, and Rousseau challenged "Divine Right" kings with a bold Social Contract: governments earn legitimacy from the consent of citizens to protect natural rights!',
      caption: 'Power flipped from top-down royal command to bottom-up consent of the governed.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Comparing top-down absolute monarchy against bottom-up social contract consent" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <marker id="arr-coral-h9p1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#FB7185"/>
    </marker>
    <marker id="arr-mint-h9p1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#34D399"/>
    </marker>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>

  <!-- Left: Divine Right -->
  <rect x="16" y="20" width="132" height="140" rx="12" fill="#141B33" stroke="#FB7185" stroke-opacity="0.6" stroke-width="1.4"/>
  <text x="82" y="39" text-anchor="middle" fill="#FB7185" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">OLD: ABSOLUTISM</text>
  <rect x="44" y="50" width="76" height="24" rx="6" fill="#FB7185" fill-opacity="0.25" stroke="#FB7185" stroke-width="1.3"/>
  <text x="82" y="66" text-anchor="middle" fill="#F1F5F9" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Monarch</text>
  <line x1="82" y1="78" x2="82" y2="112" stroke="#FB7185" stroke-width="3" marker-end="url(#arr-coral-h9p1)"/>
  <rect x="34" y="118" width="96" height="26" rx="6" fill="#1B2442"/>
  <text x="82" y="135" text-anchor="middle" fill="#94A3B8" font-size="10" font-family="Plus Jakarta Sans, sans-serif">Subjects Obey</text>

  <!-- Right: Social Contract -->
  <rect x="172" y="20" width="132" height="140" rx="12" fill="#1B2442" stroke="#34D399" stroke-width="1.8"/>
  <text x="238" y="39" text-anchor="middle" fill="#34D399" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">SOCIAL CONTRACT</text>
  <rect x="192" y="50" width="92" height="24" rx="6" fill="#141B33" stroke="#38BDF8" stroke-width="1.3"/>
  <text x="238" y="66" text-anchor="middle" fill="#38BDF8" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Government</text>
  <line x1="238" y1="114" x2="238" y2="80" stroke="#34D399" stroke-width="3" marker-end="url(#arr-mint-h9p1)"/>
  <rect x="188" y="118" width="100" height="26" rx="6" fill="#34D399" fill-opacity="0.22" stroke="#34D399" stroke-width="1.3"/>
  <text x="238" y="135" text-anchor="middle" fill="#34D399" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Citizen Consent</text>
</svg>`
    },
    {
      title: 'Checks & Balances Dome',
      text: 'How do you stop any one leader from seizing total power? Baron de Montesquieu proposed splitting authority across three balanced branches — Legislative, Executive, and Judicial — each checking the others!',
      caption: 'A stable constitutional dome rests evenly on three independent pillars (25%–42% each).',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Constitutional dome supported equally by Legislative, Executive, and Judicial pillars" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <rect width="320" height="180" fill="#0B1020"/>

  <!-- Constitutional Dome -->
  <path d="M 46 66 Q 160 4 274 66 Z" fill="#1B2442" stroke="#FBBF24" stroke-width="2.2"/>
  <text x="160" y="52" text-anchor="middle" fill="#FBBF24" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">CONSTITUTION</text>

  <!-- Three Balanced Pillars -->
  <rect x="46" y="72" width="66" height="72" rx="8" fill="#141B33" stroke="#38BDF8" stroke-width="1.6"/>
  <text x="79" y="102" text-anchor="middle" fill="#38BDF8" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Legislative</text>
  <text x="79" y="120" text-anchor="middle" fill="#94A3B8" font-size="8.5" font-family="Plus Jakarta Sans, sans-serif">Makes Laws</text>

  <rect x="127" y="72" width="66" height="72" rx="8" fill="#141B33" stroke="#34D399" stroke-width="1.6"/>
  <text x="160" y="102" text-anchor="middle" fill="#34D399" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Executive</text>
  <text x="160" y="120" text-anchor="middle" fill="#94A3B8" font-size="8.5" font-family="Plus Jakarta Sans, sans-serif">Enforces</text>

  <rect x="208" y="72" width="66" height="72" rx="8" fill="#141B33" stroke="#A78BFA" stroke-width="1.6"/>
  <text x="241" y="102" text-anchor="middle" fill="#A78BFA" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Judicial</text>
  <text x="241" y="120" text-anchor="middle" fill="#94A3B8" font-size="8.5" font-family="Plus Jakarta Sans, sans-serif">Reviews</text>

  <!-- Foundation Step -->
  <rect x="34" y="148" width="252" height="18" rx="5" fill="#1B2442" stroke="#FBBF24" stroke-opacity="0.5" stroke-width="1.2"/>
  <text x="160" y="160" text-anchor="middle" fill="#F1F5F9" font-size="9.5" font-family="JetBrains Mono, monospace" font-weight="700">No Single Branch Holds All Power!</text>
</svg>`
    },
    {
      title: 'Atlantic Waves of Freedom',
      text: 'Constitutional ideas crossed oceans rapidly! From the 1776 American and 1789 French revolutions to Haiti’s 1791–1804 abolition revolution and Latin American independence, people demanded rights and self-rule.',
      caption: 'Haiti became the first independent Black republic and the first nation forged by a successful revolt against slavery.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Timeline of connected Atlantic revolutions from 1776 to the 1820s" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <rect width="320" height="180" fill="#0B1020"/>

  <!-- Timeline Spine -->
  <line x1="28" y1="88" x2="292" y2="88" stroke="#34D399" stroke-width="3"/>

  <!-- 1776 USA -->
  <circle cx="52" cy="88" r="8" fill="#38BDF8" stroke="#F1F5F9" stroke-width="1.6"/>
  <text x="52" y="64" text-anchor="middle" fill="#38BDF8" font-size="10.5" font-family="JetBrains Mono, monospace" font-weight="700">1776</text>
  <text x="52" y="116" text-anchor="middle" fill="#F1F5F9" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">United</text>
  <text x="52" y="129" text-anchor="middle" fill="#F1F5F9" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">States</text>

  <!-- 1789 France -->
  <circle cx="124" cy="88" r="8" fill="#A78BFA" stroke="#F1F5F9" stroke-width="1.6"/>
  <text x="124" y="64" text-anchor="middle" fill="#A78BFA" font-size="10.5" font-family="JetBrains Mono, monospace" font-weight="700">1789</text>
  <text x="124" y="116" text-anchor="middle" fill="#F1F5F9" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">France</text>

  <!-- 1791-1804 Haiti -->
  <circle cx="196" cy="88" r="9" fill="#FBBF24" stroke="#F1F5F9" stroke-width="1.6"/>
  <text x="196" y="64" text-anchor="middle" fill="#FBBF24" font-size="10.5" font-family="JetBrains Mono, monospace" font-weight="700">1804</text>
  <text x="196" y="116" text-anchor="middle" fill="#FBBF24" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Haiti</text>
  <text x="196" y="129" text-anchor="middle" fill="#94A3B8" font-size="8.5" font-family="Plus Jakarta Sans, sans-serif">Abolition</text>

  <!-- 1820s Latin America -->
  <circle cx="268" cy="88" r="8" fill="#34D399" stroke="#F1F5F9" stroke-width="1.6"/>
  <text x="268" y="64" text-anchor="middle" fill="#34D399" font-size="10.5" font-family="JetBrains Mono, monospace" font-weight="700">1820s</text>
  <text x="268" y="116" text-anchor="middle" fill="#F1F5F9" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Latin</text>
  <text x="268" y="129" text-anchor="middle" fill="#F1F5F9" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">America</text>

  <text x="160" y="160" text-anchor="middle" fill="#94A3B8" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="600">Ideas of rights &amp; independence sparked across continents</text>
</svg>`
    }
  ],

  10: [
    {
      title: 'A Century of Acceleration',
      text: 'In barely one century, humanity leaped from Morse-code telegraphs (1900) to United Nations diplomacy (1945), Apollo 11 walking on the Moon (1969), and instant global fiber & satellite internet!',
      caption: 'Messages that once took months by ship now circle Earth in milliseconds.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Modern global milestones from 1900 telegraph to 1945 UN, 1969 Moon landing, and today's internet" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <rect width="320" height="180" fill="#0B1020"/>

  <!-- Ascending Milestone Track -->
  <path d="M 38 134 L 118 104 L 200 72 L 282 40" fill="none" stroke="#38BDF8" stroke-width="2.6"/>

  <!-- 1900 -->
  <circle cx="38" cy="134" r="6.5" fill="#F59E0B" stroke="#F1F5F9" stroke-width="1.5"/>
  <text x="48" y="156" text-anchor="middle" fill="#F59E0B" font-size="9.5" font-family="JetBrains Mono, monospace" font-weight="700">1900</text>
  <text x="48" y="168" text-anchor="middle" fill="#94A3B8" font-size="8.5" font-family="Plus Jakarta Sans, sans-serif">Telegraph</text>

  <!-- 1945 -->
  <circle cx="118" cy="104" r="6.5" fill="#A78BFA" stroke="#F1F5F9" stroke-width="1.5"/>
  <text x="118" y="126" text-anchor="middle" fill="#A78BFA" font-size="9.5" font-family="JetBrains Mono, monospace" font-weight="700">1945</text>
  <text x="118" y="138" text-anchor="middle" fill="#94A3B8" font-size="8.5" font-family="Plus Jakarta Sans, sans-serif">UN Charter</text>

  <!-- 1969 -->
  <circle cx="200" cy="72" r="7" fill="#34D399" stroke="#F1F5F9" stroke-width="1.5"/>
  <text x="200" y="96" text-anchor="middle" fill="#34D399" font-size="9.5" font-family="JetBrains Mono, monospace" font-weight="700">1969</text>
  <text x="200" y="108" text-anchor="middle" fill="#94A3B8" font-size="8.5" font-family="Plus Jakarta Sans, sans-serif">Apollo 11</text>

  <!-- Today -->
  <circle cx="282" cy="40" r="8" fill="#38BDF8" stroke="#F1F5F9" stroke-width="1.8"/>
  <text x="276" y="24" text-anchor="middle" fill="#38BDF8" font-size="10" font-family="JetBrains Mono, monospace" font-weight="700">TODAY</text>
  <text x="274" y="64" text-anchor="middle" fill="#F1F5F9" font-size="8.5" font-family="Plus Jakarta Sans, sans-serif">Global Net</text>
</svg>`
    },
    {
      title: 'Satellites & Subsea Fiber',
      text: 'Today, over 95% of international internet data races as light pulses through undersea fiber-optic cables while orbital satellites beam GPS, weather alerts, and broadband to all 6 inhabited continents!',
      caption: 'History’s old Silk Roads evolved into light-speed subsea cables and orbital relays.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Connected Earth linked by orbital satellite relays and subsea fiber optic arcs" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <radialGradient id="globe-h10p2" cx="40%" cy="35%" r="65%">
      <stop offset="0%" stop-color="#38BDF8"/>
      <stop offset="70%" stop-color="#1E3A8A"/>
      <stop offset="100%" stop-color="#0B1020"/>
    </radialGradient>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>

  <!-- Orbital Ring -->
  <ellipse cx="160" cy="90" rx="106" ry="44" fill="none" stroke="#FBBF24" stroke-opacity="0.5" stroke-width="1.6" stroke-dasharray="5 4"/>

  <!-- Earth Globe -->
  <circle cx="160" cy="90" r="46" fill="url(#globe-h10p2)" stroke="#38BDF8" stroke-width="1.8"/>

  <!-- Subsea Fiber Arcs across Globe -->
  <path d="M 126 78 Q 160 64 196 80" fill="none" stroke="#34D399" stroke-width="2"/>
  <path d="M 132 104 Q 160 116 192 98" fill="none" stroke="#34D399" stroke-width="2"/>

  <!-- 6 Continent Nodes -->
  <g fill="#34D399">
    <circle cx="130" cy="78" r="3.5"/><circle cx="138" cy="104" r="3.5"/><circle cx="164" cy="70" r="3.5"/>
    <circle cx="166" cy="98" r="3.5"/><circle cx="192" cy="80" r="3.5"/><circle cx="188" cy="108" r="3.5"/>
  </g>

  <!-- 3 Orbital Relay Satellites -->
  <rect x="52" y="76" width="12" height="8" rx="2" fill="#FBBF24"/>
  <rect x="256" y="76" width="12" height="8" rx="2" fill="#FBBF24"/>
  <rect x="154" y="128" width="12" height="8" rx="2" fill="#FBBF24"/>

  <!-- Laser Beams -->
  <line x1="64" y1="80" x2="128" y2="78" stroke="#FBBF24" stroke-opacity="0.65" stroke-width="1.4" stroke-dasharray="3 2"/>
  <line x1="256" y1="80" x2="194" y2="80" stroke="#FBBF24" stroke-opacity="0.65" stroke-width="1.4" stroke-dasharray="3 2"/>

  <text x="160" y="24" text-anchor="middle" fill="#34D399" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">6 Continents Linked at Light Speed</text>
</svg>`
    },
    {
      title: 'Writing the Next Chapter',
      text: 'Every ancient breakthrough — river teamwork, trade, printing, rights, and science — brought us to one shared planet. Solving climate, health, and AI ethics now depends on global collaboration!',
      caption: 'Understanding how humanity solved past turning points equips you to shape tomorrow.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Interlocking triad of global science, clean energy, and shared knowledge around Earth" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <rect width="320" height="180" fill="#0B1020"/>

  <!-- Triangle Connections -->
  <polygon points="160,36 74,132 246,132" fill="none" stroke="#38BDF8" stroke-opacity="0.45" stroke-width="2"/>

  <!-- Central Shared Planet Core -->
  <circle cx="160" cy="96" r="24" fill="#1B2442" stroke="#FBBF24" stroke-width="2"/>
  <text x="160" y="99" text-anchor="middle" fill="#FBBF24" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">EARTH</text>

  <!-- 3 Pillar Nodes -->
  <rect x="104" y="16" width="112" height="28" rx="8" fill="#141B33" stroke="#34D399" stroke-width="1.4"/>
  <text x="160" y="34" text-anchor="middle" fill="#34D399" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Clean Energy</text>

  <rect x="18" y="124" width="112" height="28" rx="8" fill="#141B33" stroke="#38BDF8" stroke-width="1.4"/>
  <text x="74" y="142" text-anchor="middle" fill="#38BDF8" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Global Science</text>

  <rect x="190" y="124" width="112" height="28" rx="8" fill="#141B33" stroke="#A78BFA" stroke-width="1.4"/>
  <text x="246" y="142" text-anchor="middle" fill="#A78BFA" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Shared Rights</text>

  <text x="160" y="170" text-anchor="middle" fill="#94A3B8" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="600">History isn’t over — your generation writes Era 5!</text>
</svg>`
    }
  ]
};
