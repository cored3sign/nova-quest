/**
 * FOUNDATION — Engineering & Architecture Visual Explainer Comics (Levels 1–10, 3 panels each)
 * Every SVG uses viewBox="0 0 320 180", FOUNDATION blueprint night palette tokens,
 * and globally unique <defs> IDs (-e{level}p{panel}) so SVGs never collide.
 */

export const ENG_COMICS = {
  1: [
    {
      title: 'Pull vs. Push Inside Every Beam',
      text: 'Every structure is a silent tug-of-war! Tension stretches members apart like a tightrope, while Compression squeezes them together like a stack of bricks.',
      caption: 'Tension pulls outward; Compression pushes inward. Steel excels in tension, concrete and stone excel in compression.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Diagram comparing tension pulling a cable apart and compression squeezing a column" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <linearGradient id="ten-e1p1" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#38BDF8"/>
      <stop offset="100%" stop-color="#0EA5E9"/>
    </linearGradient>
    <linearGradient id="cmp-e1p1" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#FB7185"/>
      <stop offset="100%" stop-color="#E11D48"/>
    </linearGradient>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>
  <rect x="20" y="22" width="280" height="60" rx="10" fill="#141B33" stroke="#38BDF8" stroke-width="1.2"/>
  <text x="160" y="40" text-anchor="middle" fill="#38BDF8" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">TENSION (PULLING APART)</text>
  <rect x="86" y="50" width="148" height="16" rx="4" fill="url(#ten-e1p1)"/>
  <line x1="78" y1="58" x2="40" y2="58" stroke="#38BDF8" stroke-width="3"/>
  <polygon points="36,58 48,52 48,64" fill="#38BDF8"/>
  <line x1="242" y1="58" x2="280" y2="58" stroke="#38BDF8" stroke-width="3"/>
  <polygon points="284,58 272,52 272,64" fill="#38BDF8"/>

  <rect x="20" y="96" width="280" height="60" rx="10" fill="#141B33" stroke="#FB7185" stroke-width="1.2"/>
  <text x="160" y="114" text-anchor="middle" fill="#FB7185" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">COMPRESSION (PUSHING TOGETHER)</text>
  <rect x="92" y="124" width="136" height="16" rx="4" fill="url(#cmp-e1p1)"/>
  <line x1="40" y1="132" x2="80" y2="132" stroke="#FB7185" stroke-width="3"/>
  <polygon points="86,132 74,126 74,138" fill="#FB7185"/>
  <line x1="280" y1="132" x2="240" y2="132" stroke="#FB7185" stroke-width="3"/>
  <polygon points="234,132 246,126 246,138" fill="#FB7185"/>
  <text x="160" y="171" text-anchor="middle" fill="#94A3B8" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="600">Balanced internal forces keep bridges and towers standing still</text>
</svg>`
    },
    {
      title: 'Why Triangles Never Wobble',
      text: 'Push sideways on a square frame and its corners fold flat. Add one diagonal brace to form triangles, and every bar locks rigid without changing side lengths!',
      caption: 'A triangle is the only polygon that cannot change shape without stretching or snapping one of its sides.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Comparison of a wobbly square frame collapsing versus a rigid braced triangle" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <linearGradient id="bg-e1p2" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#1E293B"/>
      <stop offset="100%" stop-color="#0F172A"/>
    </linearGradient>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>
  <!-- Left: Collapsing Square -->
  <rect x="18" y="18" width="134" height="136" rx="10" fill="url(#bg-e1p2)" stroke="#FB7185" stroke-width="1"/>
  <text x="85" y="36" text-anchor="middle" fill="#FB7185" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">SQUARE: FOLDS</text>
  <polygon points="48,124 68,64 128,64 108,124" fill="none" stroke="#FB7185" stroke-width="4" stroke-linejoin="round"/>
  <circle cx="48" cy="124" r="5" fill="#E2E8F0"/>
  <circle cx="68" cy="64" r="5" fill="#E2E8F0"/>
  <circle cx="128" cy="64" r="5" fill="#E2E8F0"/>
  <circle cx="108" cy="124" r="5" fill="#E2E8F0"/>
  <line x1="28" y1="64" x2="54" y2="64" stroke="#F59E0B" stroke-width="2.5"/>
  <polygon points="58,64 50,59 50,69" fill="#F59E0B"/>
  <text x="85" y="143" text-anchor="middle" fill="#94A3B8" font-size="9" font-family="Plus Jakarta Sans, sans-serif">Joints pivot freely</text>

  <!-- Right: Rigid Braced Frame -->
  <rect x="168" y="18" width="134" height="136" rx="10" fill="url(#bg-e1p2)" stroke="#34D399" stroke-width="1"/>
  <text x="235" y="36" text-anchor="middle" fill="#34D399" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">TRIANGLE: LOCKED</text>
  <polygon points="198,124 198,64 268,64 268,124" fill="none" stroke="#38BDF8" stroke-width="4" stroke-linejoin="round"/>
  <line x1="198" y1="124" x2="268" y2="64" stroke="#34D399" stroke-width="4"/>
  <circle cx="198" cy="124" r="5" fill="#E2E8F0"/>
  <circle cx="198" cy="64" r="5" fill="#E2E8F0"/>
  <circle cx="268" cy="64" r="5" fill="#E2E8F0"/>
  <circle cx="268" cy="124" r="5" fill="#E2E8F0"/>
  <line x1="176" y1="64" x2="188" y2="64" stroke="#F59E0B" stroke-width="2.5"/>
  <polygon points="192,64 184,59 184,69" fill="#F59E0B"/>
  <text x="235" y="143" text-anchor="middle" fill="#34D399" font-size="9" font-family="Plus Jakarta Sans, sans-serif">Diagonal stops shear!</text>
  <text x="160" y="171" text-anchor="middle" fill="#E2E8F0" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="600">Geometry gives strength before you even add extra metal</text>
</svg>`
    },
    {
      title: 'How Trusses Span Wide Rivers',
      text: 'When a truck drives across a truss bridge, the top chord squeezes in compression, the bottom chord pulls in tension, and diagonal webs route the load safely to the piers!',
      caption: 'Trusses trade solid heavy beams for lightweight triangular networks that carry huge loads cleanly.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Warren truss bridge carrying a downward load with compression top chord and tension bottom chord" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <linearGradient id="sky-e1p3" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#0B1020"/>
      <stop offset="100%" stop-color="#141B33"/>
    </linearGradient>
  </defs>
  <rect width="320" height="180" fill="url(#sky-e1p3)"/>
  <!-- Downward Load Arrow -->
  <line x1="160" y1="16" x2="160" y2="50" stroke="#F59E0B" stroke-width="4"/>
  <polygon points="160,57 152,44 168,44" fill="#F59E0B"/>
  <text x="160" y="13" text-anchor="middle" fill="#F59E0B" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">BRIDGE LOAD</text>
  <!-- Truss Bridge -->
  <line x1="56" y1="68" x2="264" y2="68" stroke="#FB7185" stroke-width="5"/>
  <line x1="28" y1="126" x2="292" y2="126" stroke="#38BDF8" stroke-width="5"/>
  <polyline points="28,126 56,68 96,126 136,68 160,126 184,68 224,126 264,68 292,126" fill="none" stroke="#E2E8F0" stroke-width="3" stroke-linejoin="round"/>
  <!-- Piers -->
  <polygon points="28,126 16,154 40,154" fill="#334155" stroke="#94A3B8" stroke-width="1.5"/>
  <polygon points="292,126 280,154 304,154" fill="#334155" stroke="#94A3B8" stroke-width="1.5"/>
  <text x="160" y="62" text-anchor="middle" fill="#FB7185" font-size="8.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">COMPRESSION CHORD</text>
  <text x="160" y="142" text-anchor="middle" fill="#38BDF8" font-size="8.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">TENSION CHORD</text>
  <text x="160" y="170" text-anchor="middle" fill="#E2E8F0" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="600">Load splits along diagonals straight into both supports</text>
</svg>`
    }
  ],

  2: [
    {
      title: 'The Arch Turns Weight Into Squeeze',
      text: 'Stone snaps easily if you bend it, yet Roman aqueducts still stand 2,000 years later! An arch curves downward gravity into outward compression hugging every stone tight.',
      caption: 'The wedge-shaped keystone at the top locks the arch together purely through compression.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Stone arch redirecting vertical weight outward along compression curves into sturdy abutments" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <linearGradient id="arch-e2p1" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#F59E0B"/>
      <stop offset="100%" stop-color="#D97706"/>
    </linearGradient>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>
  <!-- Abutments -->
  <rect x="20" y="118" width="46" height="40" fill="#334155" stroke="#94A3B8" stroke-width="1.2"/>
  <rect x="254" y="118" width="46" height="40" fill="#334155" stroke="#94A3B8" stroke-width="1.2"/>
  <!-- Arch ring -->
  <path d="M66,140 A94,94 0 0 1 254,140" fill="none" stroke="#38BDF8" stroke-width="26"/>
  <path d="M66,140 A94,94 0 0 1 254,140" fill="none" stroke="#0B1020" stroke-width="20"/>
  <path d="M66,140 A94,94 0 0 1 254,140" fill="none" stroke="#64748B" stroke-width="16" stroke-dasharray="18 3"/>
  <!-- Keystone -->
  <polygon points="148,34 172,34 166,58 154,58" fill="url(#arch-e2p1)" stroke="#FDE68A" stroke-width="1.2"/>
  <text x="160" y="25" text-anchor="middle" fill="#F59E0B" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">KEYSTONE</text>
  <!-- Thrust Arrows -->
  <line x1="60" y1="138" x2="28" y2="148" stroke="#FB7185" stroke-width="3"/>
  <polygon points="24,149 34,141 36,152" fill="#FB7185"/>
  <line x1="260" y1="138" x2="292" y2="148" stroke="#FB7185" stroke-width="3"/>
  <polygon points="296,149 286,141 284,152" fill="#FB7185"/>
  <text x="160" y="170" text-anchor="middle" fill="#E2E8F0" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="600">Outward thrust pushes safely into heavy side abutments</text>
</svg>`
    },
    {
      title: 'Domes: Arches in Every Direction',
      text: 'Spin an arch 360 degrees and you get a dome! Thin shells distribute roof weight around rings in compression while an iron tension ring stops the rim from splaying.',
      caption: 'From the Pantheon to modern stadiums, domes cover massive pillar-free spaces with minimal material.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Cross-section of a dome showing compression ribs and an encircling tension ring at the base" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <radialGradient id="dome-e2p2" cx="50%" cy="20%" r="75%">
      <stop offset="0%" stop-color="#38BDF8" stop-opacity="0.35"/>
      <stop offset="100%" stop-color="#0F172A" stop-opacity="0.9"/>
    </radialGradient>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>
  <!-- Dome shell -->
  <path d="M56,126 A104,88 0 0 1 264,126 Z" fill="url(#dome-e2p2)" stroke="#38BDF8" stroke-width="3"/>
  <path d="M160,38 Q120,76 100,126" fill="none" stroke="#38BDF8" stroke-width="1.5" stroke-dasharray="4 3"/>
  <path d="M160,38 Q200,76 220,126" fill="none" stroke="#38BDF8" stroke-width="1.5" stroke-dasharray="4 3"/>
  <line x1="160" y1="38" x2="160" y2="126" stroke="#38BDF8" stroke-width="1.5" stroke-dasharray="4 3"/>
  <!-- Oculus -->
  <ellipse cx="160" cy="40" rx="18" ry="5" fill="#FDE68A" stroke="#F59E0B" stroke-width="1.5"/>
  <!-- Tension Ring -->
  <ellipse cx="160" cy="126" rx="104" ry="12" fill="none" stroke="#F59E0B" stroke-width="3.5"/>
  <text x="160" y="25" text-anchor="middle" fill="#FDE68A" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">OCULUS (RELIEVES TOP WEIGHT)</text>
  <text x="160" y="152" text-anchor="middle" fill="#F59E0B" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">TENSION RING STOPS OUTWARD SPREAD</text>
  <text x="160" y="170" text-anchor="middle" fill="#94A3B8" font-size="9" font-family="Plus Jakarta Sans, sans-serif">Zero center columns needed under the vaulted shell</text>
</svg>`
    },
    {
      title: 'Cantilevers Dare to Float',
      text: 'A cantilever anchors firmly at just one end — like a diving board or balcony. Its top edge pulls in tension while its bottom edge squeezes in compression!',
      caption: 'Double the overhang length and the bending moment at the anchor explodes by 2× for point loads (4× for even weight).',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Cantilever beam anchored in a wall showing top tension and bottom compression under an end load" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <linearGradient id="wall-e2p3" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#334155"/>
      <stop offset="100%" stop-color="#1E293B"/>
    </linearGradient>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>
  <!-- Fixed Anchor Wall -->
  <rect x="22" y="26" width="54" height="122" fill="url(#wall-e2p3)" stroke="#94A3B8" stroke-width="1.5"/>
  <!-- Cantilever Beam -->
  <rect x="76" y="76" width="196" height="24" rx="2" fill="#1E293B" stroke="#E2E8F0" stroke-width="1.5"/>
  <line x1="78" y1="80" x2="268" y2="80" stroke="#38BDF8" stroke-width="4"/>
  <line x1="78" y1="96" x2="268" y2="96" stroke="#FB7185" stroke-width="4"/>
  <!-- Load at Tip -->
  <line x1="258" y1="30" x2="258" y2="68" stroke="#F59E0B" stroke-width="4"/>
  <polygon points="258,74 250,62 266,62" fill="#F59E0B"/>
  <text x="168" y="68" text-anchor="middle" fill="#38BDF8" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">TOP: TENSION (STRETCHES)</text>
  <text x="168" y="118" text-anchor="middle" fill="#FB7185" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">BOTTOM: COMPRESSION (SQUEEZES)</text>
  <text x="49" y="92" text-anchor="middle" fill="#E2E8F0" font-size="9" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">ANCHOR</text>
  <text x="160" y="168" text-anchor="middle" fill="#E2E8F0" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="600">Maximum bending moment happens right at the anchored root</text>
</svg>`
    }
  ],

  3: [
    {
      title: 'Trade Distance for Force',
      text: 'Simple machines never create free energy — they trade distance for force! Push a long lever arm farther down, and the short arm lifts a heavy boulder easily.',
      caption: 'Mechanical Advantage = Output Force ÷ Input Force = Effort Arm ÷ Load Arm.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="First-class lever with long effort arm lifting a heavy weight on a short load arm" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <linearGradient id="beam-e3p1" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#F59E0B"/>
      <stop offset="100%" stop-color="#38BDF8"/>
    </linearGradient>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>
  <!-- Fulcrum -->
  <polygon points="214,108 192,146 236,146" fill="#334155" stroke="#F59E0B" stroke-width="2"/>
  <text x="214" y="138" text-anchor="middle" fill="#FDE68A" font-size="8.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">PIVOT</text>
  <!-- Lever Bar -->
  <line x1="46" y1="88" x2="274" y2="114" stroke="url(#beam-e3p1)" stroke-width="8" stroke-linecap="round"/>
  <!-- Heavy Load -->
  <rect x="252" y="78" width="38" height="32" rx="4" fill="#FB7185" stroke="#FFE4E6" stroke-width="1.2"/>
  <text x="271" y="98" text-anchor="middle" fill="#0B1020" font-size="9" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">300 N</text>
  <!-- Small Effort -->
  <line x1="56" y1="42" x2="56" y2="78" stroke="#34D399" stroke-width="3.5"/>
  <polygon points="56,84 49,72 63,72" fill="#34D399"/>
  <text x="56" y="34" text-anchor="middle" fill="#34D399" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">100 N EFFORT</text>
  <!-- Distance Labels -->
  <text x="130" y="74" text-anchor="middle" fill="#F59E0B" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">3 m effort arm</text>
  <text x="250" y="130" text-anchor="middle" fill="#38BDF8" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">1 m</text>
  <text x="160" y="168" text-anchor="middle" fill="#E2E8F0" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="600">3× longer lever arm gives 3× lifting force (MA = 3)</text>
</svg>`
    },
    {
      title: 'Pulleys Split the Load',
      text: 'One fixed pulley just reverses your pull direction. Add movable pulleys and each supporting rope segment shares the weight equally — cutting effort in half or quarters!',
      caption: 'Count the vertical rope strands pulling UP on the load to find the ideal Mechanical Advantage.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Comparison of 1-strand fixed pulley versus 2-strand movable pulley halving effort force" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <linearGradient id="wh-e3p2" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#38BDF8"/>
      <stop offset="100%" stop-color="#0284C7"/>
    </linearGradient>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>
  <!-- Left: Fixed Pulley -->
  <rect x="20" y="18" width="130" height="136" rx="10" fill="#141B33" stroke="#334155"/>
  <text x="85" y="34" text-anchor="middle" fill="#94A3B8" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">FIXED: MA = 1</text>
  <line x1="65" y1="60" x2="65" y2="108" stroke="#E2E8F0" stroke-width="2.5"/>
  <line x1="105" y1="60" x2="105" y2="108" stroke="#F59E0B" stroke-width="2.5"/>
  <circle cx="85" cy="60" r="20" fill="#0F172A" stroke="url(#wh-e3p2)" stroke-width="4"/>
  <rect x="49" y="108" width="32" height="24" rx="4" fill="#FB7185"/>
  <text x="65" y="124" text-anchor="middle" fill="#0B1020" font-size="8.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">100 N</text>
  <text x="115" y="124" text-anchor="middle" fill="#F59E0B" font-size="8.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">100 N</text>

  <!-- Right: Movable Pulley -->
  <rect x="170" y="18" width="130" height="136" rx="10" fill="#141B33" stroke="#34D399"/>
  <text x="235" y="34" text-anchor="middle" fill="#34D399" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">MOVABLE: MA = 2</text>
  <line x1="215" y1="44" x2="215" y2="96" stroke="#E2E8F0" stroke-width="2.5"/>
  <line x1="255" y1="44" x2="255" y2="96" stroke="#34D399" stroke-width="2.5"/>
  <circle cx="235" cy="96" r="20" fill="#0F172A" stroke="#34D399" stroke-width="4"/>
  <rect x="219" y="120" width="32" height="22" rx="4" fill="#FB7185"/>
  <text x="235" y="135" text-anchor="middle" fill="#0B1020" font-size="8.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">100 N</text>
  <text x="275" y="56" text-anchor="middle" fill="#34D399" font-size="9" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">50 N</text>
  <text x="160" y="170" text-anchor="middle" fill="#E2E8F0" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="600">2 upward strands share the load → pull half as hard</text>
</svg>`
    },
    {
      title: 'Work In Equals Work Out',
      text: 'Even with a clever pulley rig, you still pay the distance bill! Lifting a crate 1 meter using MA = 4 means pulling 4 meters of rope — friction takes a small extra cut.',
      caption: 'Conservation of energy holds for every machine: ideal Work In = Work Out (Force × Distance).',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Energy balance showing force times distance equals the same total work" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <linearGradient id="bar-e3p3" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#34D399"/>
      <stop offset="100%" stop-color="#38BDF8"/>
    </linearGradient>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>
  <text x="160" y="28" text-anchor="middle" fill="#F59E0B" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">WORK = FORCE × DISTANCE</text>
  <!-- Input bar -->
  <rect x="28" y="48" width="264" height="36" rx="8" fill="url(#bar-e3p3)"/>
  <text x="160" y="70" text-anchor="middle" fill="#0B1020" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">50 N  ×  4 m  =  200 J  (EASY PULL, LONG ROPE)</text>
  <text x="160" y="102" text-anchor="middle" fill="#94A3B8" font-size="14" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">=</text>
  <!-- Output bar -->
  <rect x="28" y="114" width="264" height="36" rx="8" fill="#FB7185"/>
  <text x="160" y="136" text-anchor="middle" fill="#0B1020" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">200 N  ×  1 m  =  200 J  (HEAVY LIFT, SHORT RISE)</text>
  <text x="160" y="170" text-anchor="middle" fill="#E2E8F0" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="600">Ideal machines reshape force and distance without creating energy</text>
</svg>`
    }
  ],

  4: [
    {
      title: 'Meshed Teeth Transfer Spin',
      text: 'When a small driver gear spins a big driven gear, the big gear turns slower — but with way more twisting force (torque)! That is how bicycles climb steep hills.',
      caption: 'Gear Ratio = Driven Teeth ÷ Driver Teeth. Ratio > 1 boosts torque and lowers speed.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Small 12-tooth driver gear meshing with a larger 36-tooth driven gear for 3 to 1 torque multiplication" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <linearGradient id="g1-e4p1" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#F59E0B"/>
      <stop offset="100%" stop-color="#B45309"/>
    </linearGradient>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>
  <!-- Small Gear -->
  <circle cx="96" cy="90" r="28" fill="#141B33" stroke="url(#g1-e4p1)" stroke-width="6" stroke-dasharray="9 5"/>
  <circle cx="96" cy="90" r="10" fill="#F59E0B"/>
  <text x="96" y="46" text-anchor="middle" fill="#F59E0B" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">DRIVER: 12 TEETH</text>
  <text x="96" y="138" text-anchor="middle" fill="#FDE68A" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">3× FASTER</text>
  <!-- Big Gear -->
  <circle cx="198" cy="90" r="56" fill="#141B33" stroke="#38BDF8" stroke-width="8" stroke-dasharray="11 6"/>
  <circle cx="198" cy="90" r="16" fill="#38BDF8"/>
  <text x="198" y="24" text-anchor="middle" fill="#38BDF8" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">DRIVEN: 36 TEETH</text>
  <text x="276" y="90" text-anchor="middle" fill="#34D399" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">3× TORQUE</text>
  <text x="276" y="104" text-anchor="middle" fill="#94A3B8" font-size="8.5" font-family="Plus Jakarta Sans, sans-serif">1× speed</text>
  <text x="160" y="170" text-anchor="middle" fill="#E2E8F0" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="600">Ratio 36 ÷ 12 = 3:1 (spins opposite direction)</text>
</svg>`
    },
    {
      title: 'Torque × Speed Stays Constant',
      text: 'Power is rotational speed multiplied by torque. Gear down for monstrous hill-climbing grip, or gear up (overdrive) for blistering top speed on flat roads!',
      caption: 'If torque triples through a 3:1 gear train, rotational speed (RPM) drops to one-third.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Comparison bars of low gear high torque versus high gear high speed at equal power" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <linearGradient id="trq-e4p2" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#F59E0B"/>
      <stop offset="100%" stop-color="#FB7185"/>
    </linearGradient>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>
  <text x="160" y="26" text-anchor="middle" fill="#E2E8F0" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">POWER  =  TORQUE (τ)  ×  SPEED (ω)</text>
  <!-- Low Gear -->
  <rect x="24" y="46" width="272" height="44" rx="8" fill="#141B33" stroke="#F59E0B"/>
  <text x="38" y="64" fill="#F59E0B" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">LOW GEAR (CLIMB)</text>
  <rect x="38" y="70" width="168" height="12" rx="4" fill="url(#trq-e4p2)"/>
  <rect x="212" y="70" width="46" height="12" rx="4" fill="#38BDF8"/>
  <text x="272" y="80" text-anchor="middle" fill="#94A3B8" font-size="8" font-family="Plus Jakarta Sans, sans-serif">τ ↑  ω ↓</text>
  <!-- High Gear -->
  <rect x="24" y="102" width="272" height="44" rx="8" fill="#141B33" stroke="#38BDF8"/>
  <text x="38" y="120" fill="#38BDF8" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">HIGH GEAR (CRUISE)</text>
  <rect x="38" y="126" width="46" height="12" rx="4" fill="url(#trq-e4p2)"/>
  <rect x="90" y="126" width="168" height="12" rx="4" fill="#38BDF8"/>
  <text x="272" y="136" text-anchor="middle" fill="#94A3B8" font-size="8" font-family="Plus Jakarta Sans, sans-serif">τ ↓  ω ↑</text>
  <text x="160" y="168" text-anchor="middle" fill="#34D399" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="600">Transmissions match engine power to terrain demand</text>
</svg>`
    },
    {
      title: 'Compound Gear Trains Multiply Big',
      text: 'Stacking two modest 4:1 stages on a shared shaft creates a giant 16:1 ratio! That lets compact robotic wrists lift heavy payloads without massive pizza-sized gears.',
      caption: 'Total Ratio of a compound train is the product of each stage: R_total = R1 × R2.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Two-stage compound gear train multiplying 4 to 1 twice to reach 16 to 1 total ratio" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <linearGradient id="st-e4p3" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#38BDF8"/>
      <stop offset="100%" stop-color="#34D399"/>
    </linearGradient>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>
  <rect x="24" y="54" width="76" height="58" rx="10" fill="#141B33" stroke="#F59E0B" stroke-width="1.8"/>
  <text x="62" y="79" text-anchor="middle" fill="#F59E0B" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">STAGE 1</text>
  <text x="62" y="98" text-anchor="middle" fill="#FDE68A" font-size="14" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">4 : 1</text>
  <text x="114" y="88" text-anchor="middle" fill="#E2E8F0" font-size="16" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">×</text>
  <rect x="128" y="54" width="76" height="58" rx="10" fill="#141B33" stroke="#38BDF8" stroke-width="1.8"/>
  <text x="166" y="79" text-anchor="middle" fill="#38BDF8" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">STAGE 2</text>
  <text x="166" y="98" text-anchor="middle" fill="#BAE6FD" font-size="14" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">4 : 1</text>
  <text x="216" y="88" text-anchor="middle" fill="#E2E8F0" font-size="16" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">=</text>
  <rect x="228" y="48" width="72" height="70" rx="10" fill="url(#st-e4p3)"/>
  <text x="264" y="78" text-anchor="middle" fill="#0B1020" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">TOTAL</text>
  <text x="264" y="102" text-anchor="middle" fill="#0B1020" font-size="18" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">16:1</text>
  <text x="160" y="148" text-anchor="middle" fill="#94A3B8" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif">Same direction spin restored with two meshing pairs!</text>
  <text x="160" y="168" text-anchor="middle" fill="#34D399" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="600">Compact robotics rely on compound multiplication</text>
</svg>`
    }
  ],

  5: [
    {
      title: 'Harvest Sun by Day, Store for Night',
      text: 'Solar panels surge at noon when clouds clear, but homes still need lights after sunset. Battery storage bridges the gap by soaking up surplus kilowatts!',
      caption: 'A microgrid balances Supply + Battery Discharge = Demand every single second.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Solar panel charging a battery bank and powering a home load in a microgrid" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <linearGradient id="sol-e5p1" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#34D399"/>
      <stop offset="100%" stop-color="#059669"/>
    </linearGradient>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>
  <!-- Sun -->
  <circle cx="58" cy="40" r="16" fill="#F59E0B"/>
  <!-- Solar Panel -->
  <polygon points="28,96 54,66 104,66 78,96" fill="#1E293B" stroke="#38BDF8" stroke-width="2"/>
  <line x1="66" y1="66" x2="40" y2="96" stroke="#38BDF8" stroke-width="1"/>
  <line x1="41" y1="81" x2="91" y2="81" stroke="#38BDF8" stroke-width="1"/>
  <text x="66" y="114" text-anchor="middle" fill="#38BDF8" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">SOLAR PV</text>
  <!-- Flow arrows -->
  <line x1="94" y1="84" x2="132" y2="84" stroke="#34D399" stroke-width="3"/>
  <polygon points="138,84 128,78 128,90" fill="#34D399"/>
  <!-- Battery -->
  <rect x="142" y="54" width="44" height="62" rx="6" fill="#141B33" stroke="#34D399" stroke-width="2"/>
  <rect x="155" y="48" width="18" height="6" rx="2" fill="#34D399"/>
  <rect x="148" y="68" width="32" height="42" rx="3" fill="url(#sol-e5p1)"/>
  <text x="164" y="132" text-anchor="middle" fill="#34D399" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">BATTERY</text>
  <!-- Arrow to Load -->
  <line x1="190" y1="84" x2="228" y2="84" stroke="#F59E0B" stroke-width="3"/>
  <polygon points="234,84 224,78 224,90" fill="#F59E0B"/>
  <!-- Home -->
  <polygon points="266,58 238,80 294,80" fill="#1E293B" stroke="#F59E0B" stroke-width="2"/>
  <rect x="246" y="80" width="40" height="34" fill="#1E293B" stroke="#F59E0B" stroke-width="2"/>
  <rect x="259" y="90" width="14" height="12" fill="#FDE68A"/>
  <text x="266" y="132" text-anchor="middle" fill="#F59E0B" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">LOAD</text>
  <text x="160" y="166" text-anchor="middle" fill="#E2E8F0" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="600">Stored kWh keeps lights on when sunlight fades</text>
</svg>`
    },
    {
      title: 'Power (kW) vs. Energy (kWh)',
      text: 'Power (kilowatts) is how FAST electricity flows right now — like water speed from a hose. Energy (kilowatt-hours) is the TOTAL amount saved in the tank!',
      caption: 'A 5 kW array running at full sun for 4 hours generates 5 × 4 = 20 kWh of energy.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Area chart showing solar power curve over daylight hours adding up to total kWh energy" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <linearGradient id="area-e5p2" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#34D399" stop-opacity="0.7"/>
      <stop offset="100%" stop-color="#34D399" stop-opacity="0.08"/>
    </linearGradient>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>
  <line x1="36" y1="136" x2="294" y2="136" stroke="#475569" stroke-width="1.5"/>
  <line x1="36" y1="30" x2="36" y2="136" stroke="#475569" stroke-width="1.5"/>
  <path d="M48,136 Q160,12 272,136 Z" fill="url(#area-e5p2)" stroke="#34D399" stroke-width="2.5"/>
  <line x1="36" y1="92" x2="294" y2="92" stroke="#F59E0B" stroke-width="2" stroke-dasharray="5 4"/>
  <text x="256" y="84" text-anchor="end" fill="#F59E0B" font-size="9" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">HOME DEMAND (kW)</text>
  <text x="160" y="108" text-anchor="middle" fill="#0B1020" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">SURPLUS → BATTERY</text>
  <text x="160" y="152" text-anchor="middle" fill="#94A3B8" font-size="9" font-family="Plus Jakarta Sans, sans-serif">6 AM          12 PM (PEAK)          6 PM</text>
  <text x="160" y="170" text-anchor="middle" fill="#E2E8F0" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="600">Area under the kW curve = total Energy (kWh) produced</text>
</svg>`
    },
    {
      title: 'Resilient Islands Stay Powered',
      text: 'When a storm snaps main utility wires, a smart microgrid can "island" itself — smoothly disconnecting to keep hospitals, water pumps, and homes running safely!',
      caption: 'Decentralized microgrids turn passive buildings into resilient energy teammates.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Microgrid ring safely disconnected from an offline main grid during a storm" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <radialGradient id="ring-e5p3" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#34D399" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#34D399" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>
  <circle cx="196" cy="88" r="64" fill="url(#ring-e5p3)" stroke="#34D399" stroke-width="2" stroke-dasharray="6 4"/>
  <rect x="28" y="64" width="66" height="46" rx="8" fill="#1E293B" stroke="#FB7185" stroke-width="1.5"/>
  <text x="61" y="84" text-anchor="middle" fill="#FB7185" font-size="9" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">MAIN GRID</text>
  <text x="61" y="99" text-anchor="middle" fill="#94A3B8" font-size="8.5" font-family="Plus Jakarta Sans, sans-serif">OFFLINE</text>
  <line x1="94" y1="88" x2="128" y2="88" stroke="#FB7185" stroke-width="2.5" stroke-dasharray="4 4"/>
  <line x1="106" y1="78" x2="118" y2="98" stroke="#FB7185" stroke-width="2.5"/>
  <text x="196" y="76" text-anchor="middle" fill="#34D399" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">ISLAND MODE</text>
  <text x="196" y="94" text-anchor="middle" fill="#E2E8F0" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif">Solar + Battery</text>
  <text x="196" y="109" text-anchor="middle" fill="#34D399" font-size="9" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">100% ONLINE</text>
  <text x="160" y="170" text-anchor="middle" fill="#E2E8F0" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="600">Smart switches isolate faults so critical services stay lit</text>
</svg>`
    }
  ],

  6: [
    {
      title: 'Squeeze a Pipe, Speed the Flow',
      text: 'Water cannot vanish inside a sealed pipe! Narrow the pipe width and the same flow must race faster — just like thumbing a garden hose to shoot water farther.',
      caption: 'Continuity Equation: A₁ · v₁ = A₂ · v₂ (Cross-sectional Area × Speed stays constant).',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Water pipe narrowing from wide slow flow to narrow fast flow demonstrating continuity" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <linearGradient id="wat-e6p1" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#0284C7"/>
      <stop offset="100%" stop-color="#38BDF8"/>
    </linearGradient>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>
  <path d="M24,48 L124,48 L176,72 L296,72 L296,108 L176,108 L124,132 L24,132 Z" fill="url(#wat-e6p1)" fill-opacity="0.35" stroke="#38BDF8" stroke-width="2.5"/>
  <!-- Slow arrows -->
  <line x1="42" y1="74" x2="80" y2="74" stroke="#E0F2FE" stroke-width="2.5"/>
  <polygon points="86,74 76,69 76,79" fill="#E0F2FE"/>
  <line x1="42" y1="106" x2="80" y2="106" stroke="#E0F2FE" stroke-width="2.5"/>
  <polygon points="86,106 76,101 76,111" fill="#E0F2FE"/>
  <!-- Fast arrows -->
  <line x1="186" y1="90" x2="278" y2="90" stroke="#34D399" stroke-width="3.5"/>
  <polygon points="286,90 272,83 272,97" fill="#34D399"/>
  <text x="74" y="38" text-anchor="middle" fill="#38BDF8" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">WIDE: SLOW v₁</text>
  <text x="236" y="60" text-anchor="middle" fill="#34D399" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">NARROW: FAST v₂</text>
  <text x="160" y="154" text-anchor="middle" fill="#F59E0B" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">A₁ · v₁  =  A₂ · v₂</text>
  <text x="160" y="170" text-anchor="middle" fill="#94A3B8" font-size="9" font-family="Plus Jakarta Sans, sans-serif">Half the area forces water to move twice as fast</text>
</svg>`
    },
    {
      title: 'Pascal’s Magic Fluid Multiplier',
      text: 'Press a tiny piston on sealed oil and that exact pressure shoots everywhere equally. Push a piston 4× wider on the other side, and it lifts 4× the weight!',
      caption: 'Pascal’s Law: P = F₁ / A₁ = F₂ / A₂ powers excavators, car brakes, and airplane flaps.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Hydraulic lift using small input piston to multiply force on a wide output piston" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <linearGradient id="oil-e6p2" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#F59E0B" stop-opacity="0.7"/>
      <stop offset="100%" stop-color="#B45309" stop-opacity="0.8"/>
    </linearGradient>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>
  <!-- Fluid U-chamber -->
  <path d="M58,82 L58,144 L264,144 L264,96 L186,96 L186,120 L92,120 L92,82 Z" fill="url(#oil-e6p2)" stroke="#F59E0B" stroke-width="2"/>
  <!-- Small piston -->
  <rect x="58" y="72" width="34" height="10" fill="#E2E8F0"/>
  <line x1="75" y1="30" x2="75" y2="66" stroke="#34D399" stroke-width="3.5"/>
  <polygon points="75,72 68,60 82,60" fill="#34D399"/>
  <text x="75" y="22" text-anchor="middle" fill="#34D399" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">50 N (A = 1)</text>
  <!-- Large piston -->
  <rect x="186" y="84" width="78" height="12" fill="#E2E8F0"/>
  <line x1="225" y1="78" x2="225" y2="42" stroke="#38BDF8" stroke-width="4.5"/>
  <polygon points="225,36 216,49 234,49" fill="#38BDF8"/>
  <text x="225" y="28" text-anchor="middle" fill="#38BDF8" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">200 N (A = 4)</text>
  <text x="160" y="138" text-anchor="middle" fill="#0B1020" font-size="9" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">EQUAL PRESSURE P EVERYWHERE</text>
  <text x="160" y="168" text-anchor="middle" fill="#E2E8F0" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="600">4× piston area creates 4× upward lifting force</text>
</svg>`
    },
    {
      title: 'Height & Pressure Trade Energy',
      text: 'Water towers sit high above towns so gravity builds steady pipe pressure automatically — no nonstop electricity needed to push water up to kitchen faucets!',
      caption: 'Every 10 meters of water elevation adds about 1 atmosphere (≈ 100 kPa) of static pressure.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Elevated water tower feeding homes through gravity pressure" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <linearGradient id="twr-e6p3" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#38BDF8"/>
      <stop offset="100%" stop-color="#0284C7"/>
    </linearGradient>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>
  <!-- Tower -->
  <rect x="44" y="26" width="64" height="36" rx="8" fill="url(#twr-e6p3)" stroke="#BAE6FD" stroke-width="1.5"/>
  <line x1="56" y1="62" x2="48" y2="138" stroke="#94A3B8" stroke-width="3"/>
  <line x1="96" y1="62" x2="104" y2="138" stroke="#94A3B8" stroke-width="3"/>
  <line x1="76" y1="62" x2="76" y2="138" stroke="#38BDF8" stroke-width="5"/>
  <line x1="76" y1="138" x2="262" y2="138" stroke="#38BDF8" stroke-width="5"/>
  <!-- Houses -->
  <rect x="176" y="106" width="32" height="30" fill="#1E293B" stroke="#34D399" stroke-width="1.5"/>
  <polygon points="192,90 172,106 212,106" fill="#1E293B" stroke="#34D399" stroke-width="1.5"/>
  <rect x="234" y="106" width="32" height="30" fill="#1E293B" stroke="#34D399" stroke-width="1.5"/>
  <polygon points="250,90 230,106 270,106" fill="#1E293B" stroke="#34D399" stroke-width="1.5"/>
  <!-- Height Arrow -->
  <line x1="26" y1="30" x2="26" y2="134" stroke="#F59E0B" stroke-width="2"/>
  <text x="16" y="84" text-anchor="middle" fill="#F59E0B" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">h</text>
  <text x="196" y="54" text-anchor="middle" fill="#F59E0B" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">P  =  ρ · g · h</text>
  <text x="196" y="70" text-anchor="middle" fill="#94A3B8" font-size="9" font-family="Plus Jakarta Sans, sans-serif">Gravity keeps town faucets steady</text>
  <text x="160" y="168" text-anchor="middle" fill="#E2E8F0" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="600">Elevation stores potential energy as ready-to-use pressure</text>
</svg>`
    }
  ],

  7: [
    {
      title: 'Measure, Compare, Correct',
      text: 'A thermostat, cruise control, and rocket autopilot all share one golden loop: measure the real state, subtract it from the target, and nudge the error back to zero!',
      caption: 'Closed-loop feedback constantly corrects disturbances without human babysitting.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Closed feedback control loop showing setpoint, error comparison, controller, plant, and sensor feedback" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <linearGradient id="lp-e7p1" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#38BDF8"/>
      <stop offset="100%" stop-color="#34D399"/>
    </linearGradient>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>
  <!-- Setpoint -->
  <text x="36" y="62" text-anchor="middle" fill="#F59E0B" font-size="9" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">TARGET</text>
  <line x1="16" y1="74" x2="68" y2="74" stroke="#F59E0B" stroke-width="2.5"/>
  <!-- Sum node -->
  <circle cx="80" cy="74" r="11" fill="#141B33" stroke="#E2E8F0" stroke-width="2"/>
  <text x="80" y="78" text-anchor="middle" fill="#E2E8F0" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">−</text>
  <!-- Controller -->
  <line x1="91" y1="74" x2="112" y2="74" stroke="#38BDF8" stroke-width="2.5"/>
  <rect x="114" y="54" width="70" height="40" rx="8" fill="url(#lp-e7p1)"/>
  <text x="149" y="78" text-anchor="middle" fill="#0B1020" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">CONTROLLER</text>
  <!-- Plant -->
  <line x1="184" y1="74" x2="206" y2="74" stroke="#34D399" stroke-width="2.5"/>
  <rect x="208" y="54" width="66" height="40" rx="8" fill="#141B33" stroke="#34D399" stroke-width="2"/>
  <text x="241" y="78" text-anchor="middle" fill="#34D399" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">SYSTEM</text>
  <!-- Output -->
  <line x1="274" y1="74" x2="306" y2="74" stroke="#34D399" stroke-width="2.5"/>
  <!-- Feedback path -->
  <polyline points="290,74 290,130 80,130 80,87" fill="none" stroke="#FB7185" stroke-width="2.5"/>
  <polygon points="80,85 75,95 85,95" fill="#FB7185"/>
  <rect x="148" y="118" width="72" height="24" rx="6" fill="#141B33" stroke="#FB7185" stroke-width="1.5"/>
  <text x="184" y="134" text-anchor="middle" fill="#FB7185" font-size="9" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">SENSOR</text>
  <text x="160" y="168" text-anchor="middle" fill="#E2E8F0" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="600">Error = Target − Measured drives every smooth correction</text>
</svg>`
    },
    {
      title: 'Meet P, I, and D',
      text: 'P pushes harder when error is big. I clears stubborn tiny leftovers over time. D acts like smart brakes — slowing down before you overshoot the target!',
      caption: 'PID controllers blend Present (P), Past (I), and Future trend (D) errors into one smooth signal.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Three response curves comparing slow response, oscillatory overshoot, and crisp damped PID response" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <linearGradient id="pid-e7p2" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#34D399"/>
      <stop offset="100%" stop-color="#38BDF8"/>
    </linearGradient>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>
  <!-- Target line -->
  <line x1="28" y1="68" x2="296" y2="68" stroke="#F59E0B" stroke-width="1.8" stroke-dasharray="5 4"/>
  <text x="292" y="61" text-anchor="end" fill="#F59E0B" font-size="9" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">TARGET SETPOINT</text>
  <!-- Axes -->
  <line x1="28" y1="142" x2="296" y2="142" stroke="#475569" stroke-width="1.5"/>
  <line x1="28" y1="26" x2="28" y2="142" stroke="#475569" stroke-width="1.5"/>
  <!-- Wild P overshoot -->
  <path d="M28,142 Q66,18 104,96 T180,62 T260,69" fill="none" stroke="#FB7185" stroke-width="2" stroke-dasharray="4 2"/>
  <!-- Tuned PID -->
  <path d="M28,142 C60,136 86,58 130,66 C168,72 220,68 292,68" fill="none" stroke="url(#pid-e7p2)" stroke-width="3.2"/>
  <text x="100" y="34" fill="#FB7185" font-size="8.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Too much P: wobbles</text>
  <text x="220" y="96" fill="#34D399" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">Tuned PID: crisp &amp; calm</text>
  <text x="160" y="168" text-anchor="middle" fill="#E2E8F0" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="600">Damping prevents endless bouncing around the goal</text>
</svg>`
    },
    {
      title: 'Why Stability Beats Raw Speed',
      text: 'Cranking gain too high turns a helper into a wild swing! Smart control engineers tune for fast settling with minimal overshoot so systems stay calm under surprise bumps.',
      caption: 'Negative feedback stabilizes; runaway positive feedback amplifies wobbles.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Three cards summarizing P, I, and D roles in a feedback controller" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <linearGradient id="c1-e7p3" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#1E293B"/>
      <stop offset="100%" stop-color="#0F172A"/>
    </linearGradient>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>
  <rect x="20" y="34" width="84" height="106" rx="10" fill="url(#c1-e7p3)" stroke="#38BDF8" stroke-width="1.8"/>
  <text x="62" y="68" text-anchor="middle" fill="#38BDF8" font-size="24" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">P</text>
  <text x="62" y="92" text-anchor="middle" fill="#E2E8F0" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">PRESENT</text>
  <text x="62" y="110" text-anchor="middle" fill="#94A3B8" font-size="8.5" font-family="Plus Jakarta Sans, sans-serif">Reacts to</text>
  <text x="62" y="122" text-anchor="middle" fill="#94A3B8" font-size="8.5" font-family="Plus Jakarta Sans, sans-serif">current gap</text>

  <rect x="118" y="34" width="84" height="106" rx="10" fill="url(#c1-e7p3)" stroke="#F59E0B" stroke-width="1.8"/>
  <text x="160" y="68" text-anchor="middle" fill="#F59E0B" font-size="24" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">I</text>
  <text x="160" y="92" text-anchor="middle" fill="#E2E8F0" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">PAST</text>
  <text x="160" y="110" text-anchor="middle" fill="#94A3B8" font-size="8.5" font-family="Plus Jakarta Sans, sans-serif">Clears steady</text>
  <text x="160" y="122" text-anchor="middle" fill="#94A3B8" font-size="8.5" font-family="Plus Jakarta Sans, sans-serif">drift error</text>

  <rect x="216" y="34" width="84" height="106" rx="10" fill="url(#c1-e7p3)" stroke="#34D399" stroke-width="1.8"/>
  <text x="258" y="68" text-anchor="middle" fill="#34D399" font-size="24" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">D</text>
  <text x="258" y="92" text-anchor="middle" fill="#E2E8F0" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">FUTURE</text>
  <text x="258" y="110" text-anchor="middle" fill="#94A3B8" font-size="8.5" font-family="Plus Jakarta Sans, sans-serif">Brakes fast</text>
  <text x="258" y="122" text-anchor="middle" fill="#94A3B8" font-size="8.5" font-family="Plus Jakarta Sans, sans-serif">overshoots</text>
  <text x="160" y="168" text-anchor="middle" fill="#E2E8F0" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="600">Together, P + I + D keep drones, ovens &amp; rovers rock-steady</text>
</svg>`
    }
  ],

  8: [
    {
      title: 'Block High Sun, Welcome Low Sun',
      text: 'Summer sun sits high in the sky; winter sun glides low! One smart roof overhang shades scorching summer rays while inviting cozy winter light deep inside.',
      caption: 'Passive solar architecture works with Earth’s seasonal tilt — zero moving motors required.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Passive solar house with roof overhang blocking high summer sun and admitting low winter sun" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <linearGradient id="win-e8p1" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#38BDF8" stop-opacity="0.6"/>
      <stop offset="100%" stop-color="#0284C7" stop-opacity="0.3"/>
    </linearGradient>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>
  <!-- House cross-section -->
  <rect x="44" y="76" width="128" height="66" fill="#141B33" stroke="#E2E8F0" stroke-width="2"/>
  <!-- Overhang Roof -->
  <line x1="36" y1="76" x2="210" y2="76" stroke="#FB7185" stroke-width="5"/>
  <!-- Window -->
  <rect x="166" y="88" width="10" height="44" fill="url(#win-e8p1)" stroke="#38BDF8" stroke-width="1.5"/>
  <!-- High Summer Sun -->
  <circle cx="256" cy="28" r="11" fill="#F59E0B"/>
  <line x1="246" y1="34" x2="196" y2="73" stroke="#F59E0B" stroke-width="2" stroke-dasharray="4 3"/>
  <text x="242" y="54" text-anchor="middle" fill="#F59E0B" font-size="8.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">SUMMER: SHADED</text>
  <!-- Low Winter Sun -->
  <circle cx="276" cy="92" r="11" fill="#38BDF8"/>
  <line x1="264" y1="96" x2="86" y2="136" stroke="#38BDF8" stroke-width="2.5"/>
  <text x="246" y="122" text-anchor="middle" fill="#38BDF8" font-size="8.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">WINTER: WARM</text>
  <rect x="52" y="132" width="108" height="10" fill="#FB7185" fill-opacity="0.7"/>
  <text x="106" y="114" text-anchor="middle" fill="#FFE4E6" font-size="8.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">THERMAL MASS</text>
  <text x="160" y="168" text-anchor="middle" fill="#E2E8F0" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="600">Fixed overhang geometry cuts heating &amp; cooling bills automatically</text>
</svg>`
    },
    {
      title: 'Thermal Mass Stores Daytime Warmth',
      text: 'Dense stone, brick, or concrete floors soak up winter sunshine like a gentle heat battery, then release cozy warmth slowly long after the sun sets.',
      caption: 'Pair thermal mass with airtight insulation so precious warmth stays indoors.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Temperature wave comparing wild outdoor swing versus calm indoor temperature buffered by thermal mass" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <linearGradient id="in-e8p2" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#34D399"/>
      <stop offset="100%" stop-color="#38BDF8"/>
    </linearGradient>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>
  <line x1="28" y1="142" x2="294" y2="142" stroke="#475569" stroke-width="1.5"/>
  <!-- Outdoor wild curve -->
  <path d="M28,126 Q90,26 160,84 T294,122" fill="none" stroke="#FB7185" stroke-width="2.5" stroke-dasharray="5 3"/>
  <!-- Indoor calm curve -->
  <path d="M28,96 Q110,76 178,86 T294,94" fill="none" stroke="url(#in-e8p2)" stroke-width="3.5"/>
  <text x="108" y="42" text-anchor="middle" fill="#FB7185" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">OUTDOOR SWING</text>
  <text x="220" y="76" text-anchor="middle" fill="#34D399" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">INDOOR COMFORT</text>
  <text x="160" y="168" text-anchor="middle" fill="#E2E8F0" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="600">Heavy floors smooth hot peaks and cold midnight dips</text>
</svg>`
    },
    {
      title: 'Cross-Breeze Beats Air Conditioning',
      text: 'Warm air rises naturally while cool air glides in low. Aligning low intake windows with high vents turns gentle pressure differences into free airflow!',
      caption: 'Stack ventilation draws hot air out the roof peak without spending a single watt.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Natural stack ventilation pulling cool air in low and exhausting warm air out the top" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <linearGradient id="air-e8p3" x1="0" y1="1" x2="0" y2="0">
      <stop offset="0%" stop-color="#38BDF8"/>
      <stop offset="100%" stop-color="#FB7185"/>
    </linearGradient>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>
  <!-- Building shell -->
  <path d="M84,136 L84,64 L160,34 L236,64 L236,136 Z" fill="#141B33" stroke="#94A3B8" stroke-width="2"/>
  <!-- Cool air in -->
  <line x1="28" y1="118" x2="112" y2="118" stroke="#38BDF8" stroke-width="3"/>
  <polygon points="118,118 106,112 106,124" fill="#38BDF8"/>
  <text x="54" y="108" text-anchor="middle" fill="#38BDF8" font-size="9" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">COOL IN</text>
  <!-- Warm rising airflow -->
  <path d="M126,118 Q160,118 160,72 L160,18" fill="none" stroke="url(#air-e8p3)" stroke-width="3.5"/>
  <polygon points="160,12 153,24 167,24" fill="#FB7185"/>
  <text x="206" y="34" text-anchor="middle" fill="#FB7185" font-size="9" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">HOT AIR OUT</text>
  <text x="160" y="168" text-anchor="middle" fill="#E2E8F0" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="600">Buoyancy + cross-breeze cool rooms naturally all summer</text>
</svg>`
    }
  ],

  9: [
    {
      title: 'When the Ground Shakes Sideways',
      text: 'Gravity pulls straight down, but earthquakes violently jerk foundations left and right! Tall buildings need flexible bones so inertia does not snap their lower floors.',
      caption: 'Base isolation pads let the Earth slide underneath while the building glides gently.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Comparison of rigid tower cracking versus base-isolated tower gliding calmly over rubber bearings" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <linearGradient id="tw-e9p1" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#38BDF8"/>
      <stop offset="100%" stop-color="#1E293B"/>
    </linearGradient>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>
  <!-- Left: Fixed base -->
  <text x="86" y="24" text-anchor="middle" fill="#FB7185" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">FIXED: WHIPLASH</text>
  <path d="M72,136 Q66,86 98,42 L118,42 Q90,86 96,136 Z" fill="#1E293B" stroke="#FB7185" stroke-width="2"/>
  <rect x="44" y="136" width="84" height="12" fill="#334155"/>
  <!-- Right: Base Isolated -->
  <text x="232" y="24" text-anchor="middle" fill="#34D399" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">BASE ISOLATED</text>
  <rect x="210" y="42" width="44" height="82" fill="url(#tw-e9p1)" stroke="#34D399" stroke-width="2"/>
  <!-- Isolator pads -->
  <rect x="210" y="124" width="12" height="12" rx="2" fill="#F59E0B"/>
  <rect x="242" y="124" width="12" height="12" rx="2" fill="#F59E0B"/>
  <rect x="190" y="136" width="84" height="12" fill="#334155"/>
  <line x1="184" y1="154" x2="278" y2="154" stroke="#F59E0B" stroke-width="2" stroke-dasharray="4 3"/>
  <text x="160" y="171" text-anchor="middle" fill="#E2E8F0" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="600">Flexible bearings uncouple the tower from shaking ground</text>
</svg>`
    },
    {
      title: 'Tuned Mass Dampers Swing Opposite',
      text: 'Inside skyscrapers like Taipei 101 hangs a giant steel pendulum! When wind or quakes push the tower right, the damper lags left — swallowing dangerous sway energy.',
      caption: 'A Tuned Mass Damper acts like a giant shock absorber tuned to the building’s natural sway.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Skyscraper top floors holding a giant hanging tuned mass damper swinging opposite to tower sway" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <radialGradient id="orb-e9p2" cx="40%" cy="35%" r="65%">
      <stop offset="0%" stop-color="#FDE68A"/>
      <stop offset="100%" stop-color="#D97706"/>
    </radialGradient>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>
  <!-- Tower Outline -->
  <rect x="116" y="26" width="88" height="124" rx="4" fill="#141B33" stroke="#38BDF8" stroke-width="2"/>
  <!-- Hanging cables -->
  <line x1="160" y1="26" x2="144" y2="86" stroke="#E2E8F0" stroke-width="2"/>
  <line x1="138" y1="86" x2="154" y2="86" stroke="#34D399" stroke-width="2.5"/>
  <!-- Giant gold pendulum sphere -->
  <circle cx="144" cy="96" r="18" fill="url(#orb-e9p2)" stroke="#F59E0B" stroke-width="2"/>
  <!-- Tower push right -->
  <line x1="56" y1="74" x2="104" y2="74" stroke="#FB7185" stroke-width="3"/>
  <polygon points="110,74 98,68 98,80" fill="#FB7185"/>
  <text x="68" y="64" text-anchor="middle" fill="#FB7185" font-size="9" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">SWAY →</text>
  <!-- Damper counter-force -->
  <line x1="256" y1="96" x2="214" y2="96" stroke="#34D399" stroke-width="3"/>
  <polygon points="208,96 220,90 220,102" fill="#34D399"/>
  <text x="256" y="84" text-anchor="middle" fill="#34D399" font-size="9" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">← COUNTER</text>
  <text x="160" y="168" text-anchor="middle" fill="#E2E8F0" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="600">Giant counter-weight cuts peak sway by up to 40%</text>
</svg>`
    },
    {
      title: 'Dodge Resonance Freq Matches',
      text: 'Every tower has a favorite rhythm it loves to sway at. If earthquake waves match that natural frequency, sway multiplies wildly — like pushing a swing at the exact peak!',
      caption: 'Engineers tune stiffness and mass so the tower’s natural period misses common quake waves.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Resonance peak curve showing danger zone where quake frequency matches building natural frequency" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <linearGradient id="pk-e9p3" x1="0" y1="1" x2="0" y2="0">
      <stop offset="0%" stop-color="#38BDF8"/>
      <stop offset="100%" stop-color="#FB7185"/>
    </linearGradient>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>
  <line x1="28" y1="138" x2="292" y2="138" stroke="#475569" stroke-width="1.5"/>
  <path d="M28,132 L98,128 Q160,12 222,128 L292,132" fill="url(#pk-e9p3)" fill-opacity="0.35" stroke="url(#pk-e9p3)" stroke-width="3"/>
  <text x="160" y="34" text-anchor="middle" fill="#FB7185" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">RESONANCE DANGER</text>
  <text x="64" y="120" text-anchor="middle" fill="#34D399" font-size="9" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">SAFE</text>
  <text x="258" y="120" text-anchor="middle" fill="#34D399" font-size="9" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">SAFE</text>
  <text x="160" y="152" text-anchor="middle" fill="#94A3B8" font-size="9" font-family="Plus Jakarta Sans, sans-serif">Wave Frequency  →  matches tower natural f₀</text>
  <text x="160" y="170" text-anchor="middle" fill="#E2E8F0" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="600">Dampers flatten the deadly resonance spike</text>
</svg>`
    }
  ],

  10: [
    {
      title: 'Cities Are Living Systems',
      text: 'A great city connects transit, clean energy, shaded streets, water capture, and housing into one balanced loop — where solving one problem helps solve three more!',
      caption: 'Green roofs cool buildings, absorb stormwater, and cut energy demand all at once.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Sustainable city skyline showing solar rooftops, transit loop, green parks, and water cycle" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <linearGradient id="ct-e10p1" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#34D399"/>
      <stop offset="100%" stop-color="#0EA5E9"/>
    </linearGradient>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>
  <!-- Buildings -->
  <rect x="44" y="64" width="42" height="72" rx="3" fill="#141B33" stroke="#38BDF8" stroke-width="1.5"/>
  <rect x="44" y="58" width="42" height="6" fill="#34D399"/>
  <rect x="100" y="42" width="52" height="94" rx="3" fill="#141B33" stroke="#F59E0B" stroke-width="1.5"/>
  <rect x="100" y="36" width="52" height="6" fill="#F59E0B"/>
  <rect x="166" y="76" width="44" height="60" rx="3" fill="#141B33" stroke="#34D399" stroke-width="1.5"/>
  <!-- Park & Tree -->
  <circle cx="244" cy="108" r="18" fill="#34D399" fill-opacity="0.8"/>
  <rect x="241" y="122" width="6" height="14" fill="#92400E"/>
  <circle cx="276" cy="114" r="12" fill="#2DD4BF" fill-opacity="0.8"/>
  <!-- Transit rail -->
  <line x1="20" y1="138" x2="300" y2="138" stroke="url(#ct-e10p1)" stroke-width="4"/>
  <text x="160" y="24" text-anchor="middle" fill="#34D399" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">SYSTEMS INTEGRATION</text>
  <text x="160" y="164" text-anchor="middle" fill="#E2E8F0" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="600">Energy + Transit + Water + Shade reinforce each other</text>
</svg>`
    },
    {
      title: 'Balance Every Trade-Off',
      text: 'No city has infinite money or space! Spend wisely on dense transit and passive housing to shrink commute energy, lower heat islands, and boost livability scores.',
      caption: 'Systems engineers optimize across Energy, Resilience, Livability, and Budget together.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Four sustainability meter bars showing balanced city performance across energy, transit, water, and resilience" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <linearGradient id="m-e10p2" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#38BDF8"/>
      <stop offset="100%" stop-color="#34D399"/>
    </linearGradient>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>
  <text x="160" y="28" text-anchor="middle" fill="#F59E0B" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">MASTERPLAN SCORECARD</text>
  <text x="30" y="58" fill="#E2E8F0" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">CLEAN ENERGY</text>
  <rect x="128" y="48" width="160" height="12" rx="6" fill="#1E293B"/>
  <rect x="128" y="48" width="136" height="12" rx="6" fill="url(#m-e10p2)"/>

  <text x="30" y="84" fill="#E2E8F0" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">TRANSIT ACCESS</text>
  <rect x="128" y="74" width="160" height="12" rx="6" fill="#1E293B"/>
  <rect x="128" y="74" width="128" height="12" rx="6" fill="#F59E0B"/>

  <text x="30" y="110" fill="#E2E8F0" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">WATER &amp; SHADE</text>
  <rect x="128" y="100" width="160" height="12" rx="6" fill="#1E293B"/>
  <rect x="128" y="100" width="144" height="12" rx="6" fill="#34D399"/>

  <text x="30" y="136" fill="#E2E8F0" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">RESILIENCE</text>
  <rect x="128" y="126" width="160" height="12" rx="6" fill="#1E293B"/>
  <rect x="128" y="126" width="132" height="12" rx="6" fill="#FB7185"/>
  <text x="160" y="168" text-anchor="middle" fill="#94A3B8" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="600">Real masterplans balance every goal instead of maxing just one</text>
</svg>`
    },
    {
      title: 'Design for People First',
      text: 'The smartest bridge or solar grid only succeeds if people love living beside it! Walkable blocks, sunlit parks, and safe transit turn engineering into lasting community.',
      caption: 'Human-centered architecture unites structural strength, sustainability, and daily joy.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Three overlapping circles linking Strength, Sustainability, and People in human-centered architecture" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <radialGradient id="c-e10p3" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#FDE68A" stop-opacity="0.45"/>
      <stop offset="100%" stop-color="#F59E0B" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>
  <circle cx="132" cy="76" r="46" fill="#38BDF8" fill-opacity="0.22" stroke="#38BDF8" stroke-width="2"/>
  <circle cx="188" cy="76" r="46" fill="#34D399" fill-opacity="0.22" stroke="#34D399" stroke-width="2"/>
  <circle cx="160" cy="112" r="46" fill="#FB7185" fill-opacity="0.22" stroke="#FB7185" stroke-width="2"/>
  <circle cx="160" cy="90" r="22" fill="url(#c-e10p3)"/>
  <text x="114" y="64" text-anchor="middle" fill="#38BDF8" font-size="9" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">STRENGTH</text>
  <text x="206" y="64" text-anchor="middle" fill="#34D399" font-size="9" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">CLIMATE</text>
  <text x="160" y="138" text-anchor="middle" fill="#FB7185" font-size="9" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">PEOPLE</text>
  <text x="160" y="93" text-anchor="middle" fill="#FDE68A" font-size="9" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">THRIVE</text>
  <text x="160" y="170" text-anchor="middle" fill="#E2E8F0" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="600">You are ready to design resilient, joyful cities of the future</text>
</svg>`
    }
  ]
};
