/**
 * KINETIC Visual Explainer Comics (Levels 1-10, 3 panels each)
 * Every SVG uses viewBox="0 0 320 180", KINETIC palette tokens, and unique
 * <defs> IDs (-l{level}p{panel}) so multiple panels never collide in the DOM.
 */

export const COMICS = {
  1: [
    {
      title: 'The Measurement Mess',
      text: 'Long ago, every town had its own "foot" and "pound." Try building a bridge when two engineers disagree on how long one foot is!',
      caption: 'Mismatched local rulers caused real-world engineering chaos before universal SI units.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Comparing mismatched local rulers" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <pattern id="grid-l1p1" width="20" height="20" patternUnits="userSpaceOnUse">
      <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#1E2949" stroke-width="0.8"/>
    </pattern>
    <linearGradient id="goldbar-l1p1" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#FBBF24"/>
      <stop offset="100%" stop-color="#F59E0B"/>
    </linearGradient>
    <linearGradient id="coralbar-l1p1" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#FB7185"/>
      <stop offset="100%" stop-color="#F43F5E"/>
    </linearGradient>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>
  <rect width="320" height="180" fill="url(#grid-l1p1)" opacity="0.65"/>

  <!-- Mismatched Bridge Span -->
  <path d="M 28 58 Q 88 26 142 54" fill="none" stroke="#FBBF24" stroke-width="3.5" stroke-linecap="round"/>
  <path d="M 178 46 Q 236 22 292 58" fill="none" stroke="#FB7185" stroke-width="3.5" stroke-linecap="round"/>
  <rect x="139" y="24" width="42" height="18" rx="6" fill="#1B2442" stroke="#FB7185" stroke-width="1.2"/>
  <text x="160" y="36" text-anchor="middle" fill="#FB7185" font-size="9.5" font-family="JetBrains Mono, monospace" font-weight="700">GAP!</text>
  <line x1="142" y1="44" x2="142" y2="62" stroke="#FB7185" stroke-width="1.2" stroke-dasharray="3 2"/>
  <line x1="178" y1="44" x2="178" y2="62" stroke="#FB7185" stroke-width="1.2" stroke-dasharray="3 2"/>

  <!-- Town A Ruler -->
  <text x="28" y="88" fill="#FBBF24" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Town A "Foot"</text>
  <text x="148" y="88" text-anchor="end" fill="#94A3B8" font-size="10" font-family="JetBrains Mono, monospace">26 cm</text>
  <rect x="28" y="94" width="120" height="22" rx="5" fill="url(#goldbar-l1p1)"/>
  <g stroke="#0B1020" stroke-width="1.3" opacity="0.75">
    <line x1="48" y1="94" x2="48" y2="103"/><line x1="68" y1="94" x2="68" y2="106"/>
    <line x1="88" y1="94" x2="88" y2="103"/><line x1="108" y1="94" x2="108" y2="106"/>
    <line x1="128" y1="94" x2="128" y2="103"/>
  </g>

  <!-- Town B Ruler -->
  <text x="28" y="136" fill="#FB7185" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Town B "Foot"</text>
  <text x="206" y="136" text-anchor="end" fill="#94A3B8" font-size="10" font-family="JetBrains Mono, monospace">34 cm</text>
  <rect x="28" y="142" width="178" height="22" rx="5" fill="url(#coralbar-l1p1)"/>
  <g stroke="#0B1020" stroke-width="1.3" opacity="0.75">
    <line x1="58" y1="142" x2="58" y2="151"/><line x1="88" y1="142" x2="88" y2="154"/>
    <line x1="118" y1="142" x2="118" y2="151"/><line x1="148" y1="142" x2="148" y2="154"/>
    <line x1="178" y1="142" x2="178" y2="151"/>
  </g>

  <!-- Mismatch Callout -->
  <rect x="220" y="102" width="84" height="54" rx="10" fill="#141B33" stroke="#38BDF8" stroke-opacity="0.45" stroke-width="1.3"/>
  <text x="262" y="124" text-anchor="middle" fill="#F1F5F9" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Need 1</text>
  <text x="262" y="139" text-anchor="middle" fill="#38BDF8" font-size="10.5" font-family="JetBrains Mono, monospace" font-weight="700">SI System</text>
</svg>`
    },
    {
      title: 'Powers of 10 Magic',
      text: 'Scientists built the Metric System on clean powers of 10. Jumping from millimeters to meters to kilometers is just sliding the decimal point!',
      caption: 'Every metric step is a clean ×1,000 shift — zero weird fractions like 12 or 5,280.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Metric powers of 10 ladder" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <radialGradient id="glow-km-l1p2" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#FBBF24" stop-opacity="0.45"/>
      <stop offset="100%" stop-color="#FBBF24" stop-opacity="0"/>
    </radialGradient>
    <marker id="arr-sky-l1p2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#38BDF8"/>
    </marker>
    <marker id="arr-mint-l1p2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#34D399"/>
    </marker>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>

  <!-- Scale Axis -->
  <line x1="28" y1="96" x2="292" y2="96" stroke="#1E2949" stroke-width="2"/>

  <!-- 1 mm node -->
  <circle cx="54" cy="96" r="14" fill="#38BDF8" fill-opacity="0.14"/>
  <circle cx="54" cy="96" r="5" fill="#38BDF8"/>
  <text x="54" y="130" text-anchor="middle" fill="#38BDF8" font-size="12" font-family="JetBrains Mono, monospace" font-weight="700">1 mm</text>
  <text x="54" y="145" text-anchor="middle" fill="#94A3B8" font-size="9.5" font-family="JetBrains Mono, monospace">10⁻³ m</text>

  <!-- 1 m node -->
  <circle cx="152" cy="96" r="21" fill="#34D399" fill-opacity="0.18" stroke="#34D399" stroke-width="2"/>
  <circle cx="152" cy="96" r="8" fill="#34D399"/>
  <text x="152" y="130" text-anchor="middle" fill="#34D399" font-size="12" font-family="JetBrains Mono, monospace" font-weight="700">1 m</text>
  <text x="152" y="145" text-anchor="middle" fill="#94A3B8" font-size="9.5" font-family="JetBrains Mono, monospace">Base SI</text>

  <!-- 1 km node -->
  <circle cx="256" cy="96" r="38" fill="url(#glow-km-l1p2)"/>
  <circle cx="256" cy="96" r="30" fill="#FBBF24" fill-opacity="0.14" stroke="#FBBF24" stroke-width="2.2" stroke-dasharray="5 3"/>
  <circle cx="256" cy="96" r="14" fill="#FBBF24" fill-opacity="0.35" stroke="#FBBF24" stroke-width="1.5"/>
  <text x="256" y="138" text-anchor="middle" fill="#FBBF24" font-size="12" font-family="JetBrains Mono, monospace" font-weight="700">1 km</text>
  <text x="256" y="153" text-anchor="middle" fill="#94A3B8" font-size="9.5" font-family="JetBrains Mono, monospace">10³ m</text>

  <!-- Curved Multiplier Arcs -->
  <path d="M 62 78 Q 102 34 140 70" fill="none" stroke="#38BDF8" stroke-width="2.2" marker-end="url(#arr-sky-l1p2)"/>
  <rect x="74" y="34" width="54" height="19" rx="6" fill="#141B33" stroke="#38BDF8" stroke-width="1"/>
  <text x="101" y="47" text-anchor="middle" fill="#38BDF8" font-size="10.5" font-family="JetBrains Mono, monospace" font-weight="700">×1,000</text>

  <path d="M 164 70 Q 204 28 238 62" fill="none" stroke="#34D399" stroke-width="2.2" marker-end="url(#arr-mint-l1p2)"/>
  <rect x="176" y="30" width="54" height="19" rx="6" fill="#141B33" stroke="#34D399" stroke-width="1"/>
  <text x="203" y="43" text-anchor="middle" fill="#34D399" font-size="10.5" font-family="JetBrains Mono, monospace" font-weight="700">×1,000</text>

  <!-- Footer Banner -->
  <rect x="44" y="159" width="232" height="16" rx="5" fill="#141B33"/>
  <text x="160" y="170" text-anchor="middle" fill="#F1F5F9" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="600">Slide the decimal 3 spots each jump!</text>
</svg>`
    },
    {
      title: 'Units Hand You the Recipe',
      text: 'Even before you memorize a single equation, a unit like "meters per second" (m/s) literally whispers the formula: Distance divided by Time!',
      caption: 'Read the slash "/" as "divided by" — units are your built-in physics cheat sheet.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Decoding m/s unit recipe" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <marker id="arr-gold-l1p3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#FBBF24"/>
    </marker>
    <marker id="arr-mint-l1p3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#34D399"/>
    </marker>
    <marker id="arr-sky-l1p3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#38BDF8"/>
    </marker>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>

  <!-- Central Unit Pill -->
  <rect x="92" y="24" width="136" height="58" rx="14" fill="#141B33" stroke="#38BDF8" stroke-width="2"/>
  <text x="128" y="63" text-anchor="middle" fill="#34D399" font-size="30" font-family="JetBrains Mono, monospace" font-weight="700">m</text>
  <text x="160" y="63" text-anchor="middle" fill="#FBBF24" font-size="28" font-family="JetBrains Mono, monospace" font-weight="700">/</text>
  <text x="192" y="63" text-anchor="middle" fill="#38BDF8" font-size="30" font-family="JetBrains Mono, monospace" font-weight="700">s</text>

  <!-- Callout Lines -->
  <path d="M 122 86 L 76 116" fill="none" stroke="#34D399" stroke-width="2" marker-end="url(#arr-mint-l1p3)"/>
  <path d="M 160 86 L 160 116" fill="none" stroke="#FBBF24" stroke-width="2" marker-end="url(#arr-gold-l1p3)"/>
  <path d="M 198 86 L 244 116" fill="none" stroke="#38BDF8" stroke-width="2" marker-end="url(#arr-sky-l1p3)"/>

  <!-- Left Card: Distance -->
  <rect x="18" y="122" width="104" height="44" rx="10" fill="#1B2442" stroke="#34D399" stroke-opacity="0.6" stroke-width="1.3"/>
  <text x="70" y="140" text-anchor="middle" fill="#34D399" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Meters</text>
  <text x="70" y="156" text-anchor="middle" fill="#94A3B8" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif">Distance moved</text>

  <!-- Middle Card: Divide -->
  <rect x="130" y="122" width="60" height="44" rx="10" fill="#1B2442" stroke="#FBBF24" stroke-opacity="0.7" stroke-width="1.3"/>
  <text x="160" y="143" text-anchor="middle" fill="#FBBF24" font-size="16" font-family="JetBrains Mono, monospace" font-weight="700">÷</text>
  <text x="160" y="158" text-anchor="middle" fill="#94A3B8" font-size="9" font-family="Plus Jakarta Sans, sans-serif">"per"</text>

  <!-- Right Card: Time -->
  <rect x="198" y="122" width="104" height="44" rx="10" fill="#1B2442" stroke="#38BDF8" stroke-opacity="0.6" stroke-width="1.3"/>
  <text x="250" y="140" text-anchor="middle" fill="#38BDF8" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Seconds</text>
  <text x="250" y="156" text-anchor="middle" fill="#94A3B8" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif">Time elapsed</text>
</svg>`
    }
  ],

  2: [
    {
      title: 'Speed vs. Velocity',
      text: 'Cruise around a circular track at a steady 25 m/s. Your Speed never changes, yet your Velocity changes every instant because your DIRECTION keeps turning!',
      caption: 'Speed is a number; Velocity is Speed + Direction. Turning always changes velocity.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Circular track showing speed constant while velocity direction turns" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <marker id="arr-gold-l2p1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#FBBF24"/>
    </marker>
    <marker id="arr-sky-l2p1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#38BDF8"/>
    </marker>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>

  <!-- Circular Roadway -->
  <circle cx="155" cy="88" r="52" fill="none" stroke="#1B2442" stroke-width="20"/>
  <circle cx="155" cy="88" r="52" fill="none" stroke="#38BDF8" stroke-opacity="0.35" stroke-width="1.5" stroke-dasharray="6 5"/>
  <circle cx="155" cy="88" r="5" fill="#1E2949" stroke="#94A3B8" stroke-width="1.2"/>

  <!-- Rover Position 1 (East, heading South) -->
  <circle cx="207" cy="88" r="8" fill="#38BDF8" stroke="#F1F5F9" stroke-width="2"/>
  <line x1="207" y1="96" x2="207" y2="144" stroke="#FBBF24" stroke-width="3.2" marker-end="url(#arr-gold-l2p1)"/>
  <text x="218" y="132" fill="#FBBF24" font-size="10.5" font-family="JetBrains Mono, monospace" font-weight="700">v = 25 m/s ↓</text>

  <!-- Rover Position 2 (South, heading West) -->
  <circle cx="155" cy="140" r="7" fill="#38BDF8" fill-opacity="0.55" stroke="#38BDF8" stroke-width="1.8"/>
  <line x1="147" y1="140" x2="96" y2="140" stroke="#38BDF8" stroke-width="2.8" marker-end="url(#arr-sky-l2p1)"/>
  <text x="46" y="158" fill="#38BDF8" font-size="10.5" font-family="JetBrains Mono, monospace" font-weight="700">v = 25 m/s ←</text>

  <!-- Top Badges -->
  <rect x="14" y="14" width="112" height="24" rx="8" fill="#141B33" stroke="#38BDF8" stroke-opacity="0.6" stroke-width="1.2"/>
  <text x="70" y="30" text-anchor="middle" fill="#38BDF8" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Speed: Steady</text>

  <rect x="190" y="14" width="116" height="24" rx="8" fill="#141B33" stroke="#FBBF24" stroke-opacity="0.7" stroke-width="1.2"/>
  <text x="248" y="30" text-anchor="middle" fill="#FBBF24" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Velocity: Turning!</text>
</svg>`
    },
    {
      title: 'Balanced = Chill (F_net = 0)',
      text: 'When opposite pulls match equally, they cancel to zero net force. Zero net force means motion stays totally unchanged — resting stays resting, cruising stays cruising!',
      caption: 'Equal opposite forces cancel out: F_net = 0 N means zero change in velocity.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Balanced tug of war forces canceling to zero" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <marker id="arr-sky-l2p2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#38BDF8"/>
    </marker>
    <marker id="arr-gold-l2p2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#FBBF24"/>
    </marker>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>

  <!-- Track Surface -->
  <line x1="20" y1="112" x2="300" y2="112" stroke="#1E2949" stroke-width="3"/>
  <line x1="160" y1="30" x2="160" y2="112" stroke="#34D399" stroke-opacity="0.3" stroke-width="1.5" stroke-dasharray="4 4"/>

  <!-- Left Force Vector -->
  <line x1="126" y1="84" x2="36" y2="84" stroke="#38BDF8" stroke-width="5" stroke-linecap="round" marker-end="url(#arr-sky-l2p2)"/>
  <rect x="34" y="46" width="76" height="22" rx="6" fill="#141B33" stroke="#38BDF8" stroke-width="1.2"/>
  <text x="72" y="61" text-anchor="middle" fill="#38BDF8" font-size="11" font-family="JetBrains Mono, monospace" font-weight="700">−120 N</text>

  <!-- Right Force Vector -->
  <line x1="194" y1="84" x2="284" y2="84" stroke="#FBBF24" stroke-width="5" stroke-linecap="round" marker-end="url(#arr-gold-l2p2)"/>
  <rect x="210" y="46" width="76" height="22" rx="6" fill="#141B33" stroke="#FBBF24" stroke-width="1.2"/>
  <text x="248" y="61" text-anchor="middle" fill="#FBBF24" font-size="11" font-family="JetBrains Mono, monospace" font-weight="700">+120 N</text>

  <!-- Sled Block -->
  <rect x="130" y="62" width="60" height="44" rx="10" fill="#1B2442" stroke="#34D399" stroke-width="2.5"/>
  <text x="160" y="88" text-anchor="middle" fill="#F1F5F9" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">SLED</text>

  <!-- Result Pill -->
  <rect x="52" y="130" width="216" height="32" rx="10" fill="#141B33" stroke="#34D399" stroke-width="1.5"/>
  <text x="160" y="150" text-anchor="middle" fill="#34D399" font-size="12" font-family="JetBrains Mono, monospace" font-weight="700">F_net = 0 N · Steady Motion</text>
</svg>`
    },
    {
      title: 'Unbalanced = Action!',
      text: 'Objects do NOT need a push to keep moving — they only need an UNBALANCED net force to speed up, slow down, or change direction!',
      caption: 'When one pull wins the tug-of-war, the sled accelerates in the winning direction.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Unbalanced force accelerating sled to the right" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <marker id="arr-sky-l2p3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#38BDF8"/>
    </marker>
    <marker id="arr-gold-l2p3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#FBBF24"/>
    </marker>
    <marker id="arr-mint-l2p3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#34D399"/>
    </marker>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>

  <!-- Track and Speed Streaks -->
  <line x1="20" y1="114" x2="300" y2="114" stroke="#1E2949" stroke-width="3"/>
  <line x1="34" y1="74" x2="72" y2="74" stroke="#34D399" stroke-opacity="0.35" stroke-width="2" stroke-linecap="round"/>
  <line x1="46" y1="98" x2="86" y2="98" stroke="#34D399" stroke-opacity="0.25" stroke-width="2" stroke-linecap="round"/>

  <!-- Acceleration Arrow Above -->
  <line x1="114" y1="36" x2="218" y2="36" stroke="#34D399" stroke-width="3" marker-end="url(#arr-mint-l2p3)"/>
  <text x="166" y="26" text-anchor="middle" fill="#34D399" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Acceleration →</text>

  <!-- Short Left Force -->
  <line x1="106" y1="86" x2="64" y2="86" stroke="#38BDF8" stroke-width="4" marker-end="url(#arr-sky-l2p3)"/>
  <text x="64" y="64" text-anchor="middle" fill="#38BDF8" font-size="10.5" font-family="JetBrains Mono, monospace" font-weight="700">−40 N</text>

  <!-- Sled Block -->
  <rect x="110" y="64" width="60" height="44" rx="10" fill="#1B2442" stroke="#FBBF24" stroke-width="2.5"/>
  <text x="140" y="90" text-anchor="middle" fill="#F1F5F9" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">SLED</text>

  <!-- Long Winning Right Force -->
  <line x1="176" y1="86" x2="288" y2="86" stroke="#FBBF24" stroke-width="6" stroke-linecap="round" marker-end="url(#arr-gold-l2p3)"/>
  <text x="234" y="64" text-anchor="middle" fill="#FBBF24" font-size="11" font-family="JetBrains Mono, monospace" font-weight="700">+140 N</text>

  <!-- Result Pill -->
  <rect x="44" y="132" width="232" height="32" rx="10" fill="#141B33" stroke="#FBBF24" stroke-width="1.5"/>
  <text x="160" y="152" text-anchor="middle" fill="#FBBF24" font-size="12" font-family="JetBrains Mono, monospace" font-weight="700">F_net = +100 N → Speeding Up!</text>
</svg>`
    }
  ],

  3: [
    {
      title: 'Two Separate Worlds',
      text: 'Fire one sphere horizontally while dropping another straight down from the same ledge. Shockingly, they hit the ground at the EXACT same instant!',
      caption: 'Sideways speed never slows gravity — both spheres match height at every tick of time.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Dropped ball and launched ball landing at the same instant" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <marker id="arr-sky-l3p1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#38BDF8"/>
    </marker>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>

  <!-- Launch Platform and Ground -->
  <rect x="16" y="34" width="38" height="114" rx="4" fill="#141B33" stroke="#1E2949" stroke-width="1.5"/>
  <line x1="16" y1="148" x2="304" y2="148" stroke="#34D399" stroke-width="2.5"/>

  <!-- Equal-Time Horizontal Slice Guides (y proportional to t^2: 34, 46, 82, 142) -->
  <g stroke="#94A3B8" stroke-opacity="0.22" stroke-width="1" stroke-dasharray="4 4">
    <line x1="60" y1="46" x2="292" y2="46"/>
    <line x1="60" y1="82" x2="292" y2="82"/>
  </g>
  <text x="296" y="49" text-anchor="end" fill="#94A3B8" font-size="9" font-family="JetBrains Mono, monospace">t = 1</text>
  <text x="296" y="85" text-anchor="end" fill="#94A3B8" font-size="9" font-family="JetBrains Mono, monospace">t = 2</text>
  <text x="296" y="141" text-anchor="end" fill="#34D399" font-size="9" font-family="JetBrains Mono, monospace">t = 3</text>

  <!-- Vertical Drop Path -->
  <line x1="66" y1="34" x2="66" y2="142" stroke="#FBBF24" stroke-width="2.2" stroke-dasharray="4 4"/>
  <circle cx="66" cy="34" r="5" fill="#FBBF24"/>
  <circle cx="66" cy="46" r="4.5" fill="#FBBF24" opacity="0.65"/>
  <circle cx="66" cy="82" r="4.5" fill="#FBBF24" opacity="0.8"/>
  <circle cx="66" cy="142" r="7" fill="#FBBF24" stroke="#F1F5F9" stroke-width="1.5"/>

  <!-- Horizontal Launch Parabola -->
  <line x1="74" y1="34" x2="118" y2="34" stroke="#38BDF8" stroke-width="2.5" marker-end="url(#arr-sky-l3p1)"/>
  <path d="M 66 34 Q 162 34 258 142" fill="none" stroke="#38BDF8" stroke-width="2.8"/>
  <circle cx="130" cy="46" r="4.5" fill="#38BDF8" opacity="0.7"/>
  <circle cx="194" cy="82" r="4.5" fill="#38BDF8" opacity="0.85"/>
  <circle cx="258" cy="142" r="7" fill="#38BDF8" stroke="#F1F5F9" stroke-width="1.5"/>

  <!-- Bottom Banner -->
  <rect x="64" y="154" width="192" height="20" rx="6" fill="#141B33" stroke="#34D399" stroke-opacity="0.6" stroke-width="1"/>
  <text x="160" y="168" text-anchor="middle" fill="#34D399" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Exact Same Landing Time!</text>
</svg>`
    },
    {
      title: 'Gravity Only Pulls Down',
      text: 'Without air drag, NOTHING pushes a flying ball sideways. Horizontal speed (Vx) stays locked, while gravity smoothly bends vertical speed (Vy) into a parabola!',
      caption: 'At the peak, Vy briefly hits 0 m/s — yet Vx keeps gliding and gravity still pulls at 9.8 m/s².',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Projectile parabola showing constant Vx and changing Vy" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <marker id="arr-sky-l3p2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#38BDF8"/>
    </marker>
    <marker id="arr-coral-l3p2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#FB7185"/>
    </marker>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>

  <!-- Ground and Parabola -->
  <line x1="20" y1="152" x2="300" y2="152" stroke="#1E2949" stroke-width="2.5"/>
  <path d="M 32 150 Q 160 -20 288 150" fill="none" stroke="#38BDF8" stroke-opacity="0.55" stroke-width="2.5" stroke-dasharray="6 4"/>

  <!-- Point 1: Rising (x=86, y=97) -->
  <line x1="86" y1="97" x2="124" y2="97" stroke="#38BDF8" stroke-width="2.6" marker-end="url(#arr-sky-l3p2)"/>
  <line x1="86" y1="97" x2="86" y2="62" stroke="#FB7185" stroke-width="2.6" marker-end="url(#arr-coral-l3p2)"/>
  <circle cx="86" cy="97" r="6" fill="#F1F5F9"/>
  <text x="80" y="76" text-anchor="end" fill="#FB7185" font-size="9.5" font-family="JetBrains Mono, monospace" font-weight="700">Vy ↑</text>

  <!-- Point 2: Peak (x=160, y=65) -->
  <line x1="160" y1="65" x2="198" y2="65" stroke="#38BDF8" stroke-width="2.6" marker-end="url(#arr-sky-l3p2)"/>
  <circle cx="160" cy="65" r="7" fill="#34D399" stroke="#F1F5F9" stroke-width="1.8"/>
  <rect x="116" y="18" width="88" height="24" rx="8" fill="#141B33" stroke="#34D399" stroke-width="1.3"/>
  <text x="160" y="34" text-anchor="middle" fill="#34D399" font-size="10.5" font-family="JetBrains Mono, monospace" font-weight="700">Peak: Vy = 0</text>
  <text x="180" y="57" fill="#38BDF8" font-size="9.5" font-family="JetBrains Mono, monospace" font-weight="700">Vx</text>

  <!-- Point 3: Falling (x=234, y=97) -->
  <line x1="234" y1="97" x2="272" y2="97" stroke="#38BDF8" stroke-width="2.6" marker-end="url(#arr-sky-l3p2)"/>
  <line x1="234" y1="97" x2="234" y2="132" stroke="#FB7185" stroke-width="2.6" marker-end="url(#arr-coral-l3p2)"/>
  <circle cx="234" cy="97" r="6" fill="#F1F5F9"/>
  <text x="228" y="128" text-anchor="end" fill="#FB7185" font-size="9.5" font-family="JetBrains Mono, monospace" font-weight="700">Vy ↓</text>

  <!-- Gravity Legend -->
  <rect x="20" y="12" width="76" height="24" rx="7" fill="#141B33" stroke="#38BDF8" stroke-opacity="0.5" stroke-width="1"/>
  <text x="58" y="28" text-anchor="middle" fill="#38BDF8" font-size="9.5" font-family="JetBrains Mono, monospace" font-weight="700">Vx = Const</text>

  <rect x="224" y="12" width="78" height="24" rx="7" fill="#141B33" stroke="#FB7185" stroke-opacity="0.6" stroke-width="1"/>
  <text x="263" y="28" text-anchor="middle" fill="#FB7185" font-size="9.5" font-family="JetBrains Mono, monospace" font-weight="700">g = 9.8 ↓</text>
</svg>`
    },
    {
      title: 'The 45° Sweet Spot',
      text: 'Aim too high (70°) and you soar vertically but land short. Aim too low (20°) and you hit the ground too soon. Aim at 45° to balance hang-time and forward reach!',
      caption: 'Complementary angles like 70° and 20° land at the same spot — 45° maximizes range.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Projectile range comparison for 70, 45, and 20 degrees" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <rect width="320" height="180" fill="#0B1020"/>

  <!-- Ground and Target Ring -->
  <line x1="20" y1="150" x2="300" y2="150" stroke="#1E2949" stroke-width="2.5"/>
  <ellipse cx="276" cy="150" rx="14" ry="5" fill="#34D399" fill-opacity="0.25" stroke="#34D399" stroke-width="2"/>

  <!-- 70 deg high arc (lands at 194) -->
  <path d="M 36 150 Q 115 -42 194 150" fill="none" stroke="#A78BFA" stroke-width="2.2" stroke-dasharray="5 4"/>
  <text x="112" y="34" text-anchor="middle" fill="#A78BFA" font-size="10.5" font-family="JetBrains Mono, monospace" font-weight="700">70° (High)</text>

  <!-- 20 deg flat arc (lands at 194 too!) -->
  <path d="M 36 150 Q 115 108 194 150" fill="none" stroke="#FBBF24" stroke-width="2.2" stroke-dasharray="5 4"/>
  <text x="122" y="138" text-anchor="middle" fill="#FBBF24" font-size="10" font-family="JetBrains Mono, monospace" font-weight="700">20° (Flat)</text>

  <!-- 45 deg Max Range arc (lands at 276) -->
  <path d="M 36 150 Q 156 14 276 150" fill="none" stroke="#34D399" stroke-width="3.6"/>
  <circle cx="276" cy="150" r="4.5" fill="#34D399"/>

  <!-- Launch Origin and Angle Protractor -->
  <path d="M 58 150 A 22 22 0 0 0 51 134" fill="none" stroke="#34D399" stroke-width="1.6"/>
  <circle cx="36" cy="150" r="5" fill="#F1F5F9"/>

  <!-- 45° Badge -->
  <rect x="176" y="42" width="126" height="28" rx="9" fill="#141B33" stroke="#34D399" stroke-width="1.5"/>
  <text x="239" y="60" text-anchor="middle" fill="#34D399" font-size="11.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">45° = Max Range!</text>

  <!-- Shared landing note -->
  <circle cx="194" cy="150" r="3.5" fill="#FBBF24"/>
  <text x="194" y="168" text-anchor="middle" fill="#94A3B8" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif">70° &amp; 20° tie here</text>
</svg>`
    }
  ],

  4: [
    {
      title: 'X-Ray Vision for Forces',
      text: 'A Free-Body Diagram turns invisible pushes and pulls into clean arrows: Gravity pulls straight down, the Ramp pushes perpendicular (Normal), and your Push drives up the slope!',
      caption: 'Normal Force ALWAYS points 90° straight out of the surface — never straight up on a ramp.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Free-body diagram on a 25 degree inclined ramp" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <marker id="arr-coral-l4p1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#FB7185"/>
    </marker>
    <marker id="arr-mint-l4p1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#34D399"/>
    </marker>
    <marker id="arr-gold-l4p1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#FBBF24"/>
    </marker>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>

  <!-- Glass Ramp Triangle (25 deg slope) -->
  <polygon points="34,154 282,154 282,38" fill="#141B33" stroke="#1E2949" stroke-width="1.5"/>
  <line x1="34" y1="154" x2="282" y2="38" stroke="#38BDF8" stroke-width="4" stroke-linecap="round"/>

  <!-- Angle 25° Arc -->
  <path d="M 80 154 A 46 46 0 0 0 76 134" fill="none" stroke="#38BDF8" stroke-width="1.5"/>
  <text x="90" y="148" fill="#38BDF8" font-size="10.5" font-family="JetBrains Mono, monospace" font-weight="700">25°</text>

  <!-- Block tilted on ramp (center ~ 162, 79) -->
  <g transform="translate(162, 79) rotate(-25)">
    <rect x="-18" y="-15" width="36" height="30" rx="6" fill="#1B2442" stroke="#F1F5F9" stroke-width="2"/>
    <text x="0" y="4" text-anchor="middle" fill="#F1F5F9" font-size="9.5" font-family="JetBrains Mono, monospace" font-weight="700">5 kg</text>
    <!-- 90-degree square marker on Normal -->
    <polyline points="0,-24 8,-24 8,-15" fill="none" stroke="#34D399" stroke-width="1.3"/>
  </g>

  <!-- Gravity Vector (Straight Down) -->
  <line x1="162" y1="79" x2="162" y2="146" stroke="#FB7185" stroke-width="3.2" marker-end="url(#arr-coral-l4p1)"/>
  <text x="172" y="138" fill="#FB7185" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Gravity (Fg)</text>

  <!-- Normal Force Vector (Perpendicular out of 25° ramp: dx=-24, dy=-51) -->
  <line x1="162" y1="79" x2="136" y2="23" stroke="#34D399" stroke-width="3.2" marker-end="url(#arr-mint-l4p1)"/>
  <text x="26" y="34" fill="#34D399" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Normal (90°)</text>

  <!-- Applied Push Vector (Up Ramp) -->
  <line x1="162" y1="79" x2="224" y2="50" stroke="#FBBF24" stroke-width="3.2" marker-end="url(#arr-gold-l4p1)"/>
  <text x="200" y="30" fill="#FBBF24" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Push ↑</text>

  <!-- Center Dot -->
  <circle cx="162" cy="79" r="3.5" fill="#F1F5F9"/>
</svg>`
    },
    {
      title: 'F = m · a Intuition',
      text: 'Push an empty shopping cart and it rockets away. Push a packed cart with the EXACT same force and it barely budges. More mass means more inertia!',
      caption: 'Acceleration = Net Force ÷ Mass. Quadruple the mass with the same push → ¼ the acceleration.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Comparing acceleration of light and heavy masses under equal force" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <marker id="arr-sky-l4p2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#38BDF8"/>
    </marker>
    <marker id="arr-mint-l4p2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#34D399"/>
    </marker>
    <marker id="arr-gold-l4p2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#FBBF24"/>
    </marker>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>

  <!-- Divider -->
  <line x1="16" y1="90" x2="304" y2="90" stroke="#1E2949" stroke-width="1.5" stroke-dasharray="4 4"/>

  <!-- Top Lane: 1 kg Light Block -->
  <line x1="20" y1="50" x2="64" y2="50" stroke="#38BDF8" stroke-width="3.5" marker-end="url(#arr-sky-l4p2)"/>
  <text x="40" y="36" text-anchor="middle" fill="#38BDF8" font-size="10" font-family="JetBrains Mono, monospace" font-weight="700">20 N</text>
  <rect x="72" y="34" width="34" height="32" rx="7" fill="#1B2442" stroke="#34D399" stroke-width="2.2"/>
  <text x="89" y="54" text-anchor="middle" fill="#34D399" font-size="10.5" font-family="JetBrains Mono, monospace" font-weight="700">1kg</text>
  <line x1="114" y1="50" x2="278" y2="50" stroke="#34D399" stroke-width="4" marker-end="url(#arr-mint-l4p2)"/>
  <text x="196" y="38" text-anchor="middle" fill="#34D399" font-size="11" font-family="JetBrains Mono, monospace" font-weight="700">a = 20 m/s² (Fast!)</text>

  <!-- Bottom Lane: 4 kg Heavy Block -->
  <line x1="20" y1="134" x2="64" y2="134" stroke="#38BDF8" stroke-width="3.5" marker-end="url(#arr-sky-l4p2)"/>
  <text x="40" y="118" text-anchor="middle" fill="#38BDF8" font-size="10" font-family="JetBrains Mono, monospace" font-weight="700">20 N</text>
  <rect x="72" y="108" width="68" height="52" rx="9" fill="#1B2442" stroke="#FBBF24" stroke-width="2.4"/>
  <text x="106" y="138" text-anchor="middle" fill="#FBBF24" font-size="12" font-family="JetBrains Mono, monospace" font-weight="700">4 kg</text>
  <line x1="148" y1="134" x2="196" y2="134" stroke="#FBBF24" stroke-width="4" marker-end="url(#arr-gold-l4p2)"/>
  <text x="234" y="138" text-anchor="middle" fill="#FBBF24" font-size="11" font-family="JetBrains Mono, monospace" font-weight="700">a = 5 m/s²</text>
</svg>`
    },
    {
      title: 'Action ↔ Reaction Pairs',
      text: 'Forces ALWAYS arrive in equal, opposite pairs acting on two different objects. Rockets work in empty space by hurling gas downward so the gas hurls the rocket upward!',
      caption: 'Rockets never push on air — equal and opposite thrust works even better in the vacuum of space.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Rocket demonstrating Newton's third law action-reaction force pair" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <linearGradient id="plume-l4p3" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FBBF24"/>
      <stop offset="55%" stop-color="#FB7185"/>
      <stop offset="100%" stop-color="#FB7185" stop-opacity="0"/>
    </linearGradient>
    <marker id="arr-sky-l4p3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#38BDF8"/>
    </marker>
    <marker id="arr-coral-l4p3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#FB7185"/>
    </marker>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>

  <!-- Subtle Stars -->
  <g fill="#94A3B8" opacity="0.45">
    <circle cx="38" cy="28" r="1.4"/><circle cx="72" cy="144" r="1.2"/><circle cx="272" cy="36" r="1.5"/>
    <circle cx="290" cy="128" r="1.2"/><circle cx="240" cy="156" r="1.1"/><circle cx="48" cy="96" r="1"/>
  </g>

  <!-- Exhaust Plume -->
  <polygon points="146,112 174,112 167,164 153,164" fill="url(#plume-l4p3)" opacity="0.75"/>

  <!-- Geometric Rocket -->
  <path d="M 160 44 L 176 74 L 176 106 L 144 106 L 144 74 Z" fill="#1B2442" stroke="#F1F5F9" stroke-width="2"/>
  <polygon points="144,92 132,110 144,106" fill="#38BDF8"/>
  <polygon points="176,92 188,110 176,106" fill="#38BDF8"/>
  <circle cx="160" cy="78" r="6" fill="#38BDF8" stroke="#F1F5F9" stroke-width="1.5"/>

  <!-- Upward Thrust Arrow -->
  <line x1="160" y1="42" x2="160" y2="10" stroke="#38BDF8" stroke-width="4" marker-end="url(#arr-sky-l4p3)"/>

  <!-- Downward Exhaust Force Arrow -->
  <line x1="160" y1="112" x2="160" y2="148" stroke="#FB7185" stroke-width="4" marker-end="url(#arr-coral-l4p3)"/>

  <!-- Left and Right Equal-Length Callouts -->
  <rect x="16" y="22" width="114" height="42" rx="9" fill="#141B33" stroke="#38BDF8" stroke-opacity="0.7" stroke-width="1.2"/>
  <text x="73" y="40" text-anchor="middle" fill="#38BDF8" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Gas pushes</text>
  <text x="73" y="55" text-anchor="middle" fill="#F1F5F9" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Rocket UP ↑</text>

  <rect x="190" y="114" width="114" height="42" rx="9" fill="#141B33" stroke="#FB7185" stroke-opacity="0.7" stroke-width="1.2"/>
  <text x="247" y="132" text-anchor="middle" fill="#FB7185" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Rocket pushes</text>
  <text x="247" y="147" text-anchor="middle" fill="#F1F5F9" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Gas DOWN ↓</text>
</svg>`
    }
  ],

  5: [
    {
      title: 'Energy Is a Bank Account',
      text: 'Hold a pendulum up at the top of its swing. Speed is zero, so 100% of your energy sits in "Savings" — Violet Gravitational Potential Energy (PE = mgh)!',
      caption: 'Height stores Potential Energy. At the highest point of a swing, velocity briefly drops to zero.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Pendulum at top of swing with 100 percent potential energy" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <radialGradient id="bob-pe-l5p1" cx="35%" cy="35%" r="65%">
      <stop offset="0%" stop-color="#DDD6FE"/>
      <stop offset="55%" stop-color="#A78BFA"/>
      <stop offset="100%" stop-color="#6D28D9"/>
    </radialGradient>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>

  <!-- Ceiling and Pivot -->
  <line x1="94" y1="20" x2="190" y2="20" stroke="#94A3B8" stroke-width="3" stroke-linecap="round"/>
  <circle cx="142" cy="20" r="4.5" fill="#F1F5F9"/>

  <!-- Vertical Ref and Swing Arc -->
  <line x1="142" y1="20" x2="142" y2="146" stroke="#1E2949" stroke-width="1.5" stroke-dasharray="4 4"/>
  <path d="M 62 94 A 108 108 0 0 0 222 94" fill="none" stroke="#A78BFA" stroke-opacity="0.28" stroke-width="2" stroke-dasharray="5 4"/>

  <!-- Pendulum Rod and High Bob -->
  <line x1="142" y1="20" x2="66" y2="86" stroke="#94A3B8" stroke-width="3"/>
  <circle cx="66" cy="86" r="15" fill="url(#bob-pe-l5p1)" stroke="#EDE9FE" stroke-width="1.5"/>

  <!-- Height Measurement Bracket -->
  <line x1="66" y1="130" x2="152" y2="130" stroke="#94A3B8" stroke-opacity="0.35" stroke-width="1" stroke-dasharray="3 3"/>
  <line x1="40" y1="86" x2="40" y2="130" stroke="#A78BFA" stroke-width="2"/>
  <line x1="35" y1="86" x2="45" y2="86" stroke="#A78BFA" stroke-width="2"/>
  <line x1="35" y1="130" x2="45" y2="130" stroke="#A78BFA" stroke-width="2"/>
  <text x="24" y="112" text-anchor="middle" fill="#A78BFA" font-size="11" font-family="JetBrains Mono, monospace" font-weight="700">h</text>

  <!-- Mini Energy Meter Card -->
  <rect x="210" y="34" width="92" height="118" rx="12" fill="#141B33" stroke="#A78BFA" stroke-opacity="0.55" stroke-width="1.3"/>
  <text x="256" y="52" text-anchor="middle" fill="#F1F5F9" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Top: v = 0</text>
  <rect x="228" y="64" width="22" height="62" rx="4" fill="#A78BFA"/>
  <rect x="262" y="122" width="22" height="4" rx="2" fill="#38BDF8" opacity="0.4"/>
  <text x="239" y="142" text-anchor="middle" fill="#A78BFA" font-size="9.5" font-family="JetBrains Mono, monospace" font-weight="700">PE</text>
  <text x="273" y="142" text-anchor="middle" fill="#94A3B8" font-size="9.5" font-family="JetBrains Mono, monospace">KE</text>
</svg>`
    },
    {
      title: 'Bottom = Pure Speed (½mv²)',
      text: 'Swooping through the bottom, every Joule of height trades into Cyan Kinetic Energy (KE = ½mv²). Notice that square on v: double your speed means FOUR times the energy!',
      caption: 'Velocity is squared in KE = ½mv² — doubling speed quadruples stopping energy!',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Pendulum at bottom with maximum kinetic energy and v-squared scaling" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <radialGradient id="bob-ke-l5p2" cx="35%" cy="35%" r="65%">
      <stop offset="0%" stop-color="#E0F2FE"/>
      <stop offset="55%" stop-color="#38BDF8"/>
      <stop offset="100%" stop-color="#0284C7"/>
    </radialGradient>
    <marker id="arr-sky-l5p2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#38BDF8"/>
    </marker>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>

  <!-- Pivot and Bottom Swing -->
  <line x1="66" y1="20" x2="154" y2="20" stroke="#94A3B8" stroke-width="3" stroke-linecap="round"/>
  <circle cx="110" cy="20" r="4.5" fill="#F1F5F9"/>
  <path d="M 42 84 A 104 104 0 0 0 178 84" fill="none" stroke="#38BDF8" stroke-opacity="0.28" stroke-width="2" stroke-dasharray="5 4"/>
  <line x1="110" y1="20" x2="110" y2="124" stroke="#94A3B8" stroke-width="3"/>
  <circle cx="110" cy="124" r="15" fill="url(#bob-ke-l5p2)" stroke="#E0F2FE" stroke-width="1.5"/>

  <!-- Max Velocity Vector -->
  <line x1="128" y1="124" x2="188" y2="124" stroke="#38BDF8" stroke-width="4" marker-end="url(#arr-sky-l5p2)"/>
  <text x="110" y="158" text-anchor="middle" fill="#38BDF8" font-size="11" font-family="JetBrains Mono, monospace" font-weight="700">Bottom: Max KE</text>

  <!-- v^2 Insight Panel -->
  <rect x="200" y="26" width="106" height="128" rx="12" fill="#141B33" stroke="#38BDF8" stroke-opacity="0.6" stroke-width="1.3"/>
  <text x="253" y="45" text-anchor="middle" fill="#FBBF24" font-size="10.5" font-family="JetBrains Mono, monospace" font-weight="700">KE = ½mv²</text>

  <!-- 1x vs 4x Bar Visual -->
  <rect x="218" y="114" width="24" height="18" rx="4" fill="#38BDF8"/>
  <text x="230" y="109" text-anchor="middle" fill="#94A3B8" font-size="9.5" font-family="JetBrains Mono, monospace">1×</text>
  <text x="230" y="145" text-anchor="middle" fill="#F1F5F9" font-size="9.5" font-family="JetBrains Mono, monospace">1v</text>

  <rect x="262" y="60" width="24" height="72" rx="4" fill="#FBBF24"/>
  <text x="274" y="55" text-anchor="middle" fill="#FBBF24" font-size="10" font-family="JetBrains Mono, monospace" font-weight="700">4×!</text>
  <text x="274" y="145" text-anchor="middle" fill="#F1F5F9" font-size="9.5" font-family="JetBrains Mono, monospace">2v</text>
</svg>`
    },
    {
      title: 'Where Does "Lost" Energy Go?',
      text: 'When air drag slowly stops a swing, energy NEVER vanishes — it pays a friction tax warming the air and pivot as Thermal Energy while Total Energy stays locked!',
      caption: 'PE + KE + Heat always adds up to the exact same Total Energy ceiling.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Stacked energy bar chart showing total energy conserved as heat grows" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <rect width="320" height="180" fill="#0B1020"/>

  <!-- Constant Total Energy Ceiling Line -->
  <line x1="26" y1="42" x2="294" y2="42" stroke="#FBBF24" stroke-width="2" stroke-dasharray="6 4"/>
  <rect x="74" y="14" width="172" height="22" rx="7" fill="#141B33" stroke="#FBBF24" stroke-width="1.2"/>
  <text x="160" y="29" text-anchor="middle" fill="#FBBF24" font-size="10.5" font-family="JetBrains Mono, monospace" font-weight="700">E_total = CONSTANT</text>

  <!-- Baseline -->
  <line x1="26" y1="146" x2="294" y2="146" stroke="#1E2949" stroke-width="2"/>

  <!-- Column 1: Start (100% PE) -->
  <rect x="46" y="44" width="52" height="100" rx="6" fill="#A78BFA"/>
  <text x="72" y="98" text-anchor="middle" fill="#0B1020" font-size="11" font-family="JetBrains Mono, monospace" font-weight="700">PE</text>
  <text x="72" y="164" text-anchor="middle" fill="#94A3B8" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="600">Release</text>

  <!-- Column 2: Mid-Swing with Drag (PE + KE + Heat) -->
  <rect x="134" y="44" width="52" height="28" rx="4" fill="#FB7185"/>
  <rect x="134" y="74" width="52" height="44" rx="4" fill="#38BDF8"/>
  <rect x="134" y="120" width="52" height="24" rx="4" fill="#A78BFA"/>
  <text x="160" y="62" text-anchor="middle" fill="#0B1020" font-size="9.5" font-family="JetBrains Mono, monospace" font-weight="700">Heat</text>
  <text x="160" y="100" text-anchor="middle" fill="#0B1020" font-size="10" font-family="JetBrains Mono, monospace" font-weight="700">KE</text>
  <text x="160" y="136" text-anchor="middle" fill="#0B1020" font-size="9.5" font-family="JetBrains Mono, monospace" font-weight="700">PE</text>
  <text x="160" y="164" text-anchor="middle" fill="#94A3B8" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="600">Swinging</text>

  <!-- Column 3: Stopped (100% Thermal Energy) -->
  <rect x="222" y="44" width="52" height="100" rx="6" fill="#FB7185"/>
  <text x="248" y="98" text-anchor="middle" fill="#0B1020" font-size="11" font-family="JetBrains Mono, monospace" font-weight="700">HEAT</text>
  <text x="248" y="164" text-anchor="middle" fill="#94A3B8" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="600">Stopped</text>
</svg>`
    }
  ],

  6: [
    {
      title: 'Mass in Motion (p = m · v)',
      text: 'Momentum measures how hard it is to stop a moving object. A heavy, slow freight car and a tiny, blazing fastball can carry the exact same momentum!',
      caption: 'Momentum combines mass and velocity: 6 kg × 2 m/s equals 1.5 kg × 8 m/s.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Heavy slow object and light fast object with identical momentum" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <marker id="arr-gold-l6p1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#FBBF24"/>
    </marker>
    <marker id="arr-sky-l6p1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#38BDF8"/>
    </marker>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>

  <!-- Row 1: Heavy and Slow -->
  <circle cx="56" cy="54" r="24" fill="#1B2442" stroke="#FBBF24" stroke-width="2.5"/>
  <text x="56" y="58" text-anchor="middle" fill="#FBBF24" font-size="11" font-family="JetBrains Mono, monospace" font-weight="700">6 kg</text>
  <line x1="88" y1="54" x2="138" y2="54" stroke="#FBBF24" stroke-width="4" marker-end="url(#arr-gold-l6p1)"/>
  <text x="114" y="42" text-anchor="middle" fill="#FBBF24" font-size="10" font-family="JetBrains Mono, monospace" font-weight="700">2 m/s</text>

  <!-- Row 2: Light and Fast -->
  <circle cx="56" cy="126" r="13" fill="#1B2442" stroke="#38BDF8" stroke-width="2.5"/>
  <text x="56" y="130" text-anchor="middle" fill="#38BDF8" font-size="9" font-family="JetBrains Mono, monospace" font-weight="700">1.5</text>
  <line x1="78" y1="126" x2="196" y2="126" stroke="#38BDF8" stroke-width="4" marker-end="url(#arr-sky-l6p1)"/>
  <text x="136" y="114" text-anchor="middle" fill="#38BDF8" font-size="10" font-family="JetBrains Mono, monospace" font-weight="700">8 m/s</text>

  <!-- Right Side Conservation Match Badge -->
  <path d="M 206 54 L 216 54 L 216 126 L 206 126" fill="none" stroke="#A78BFA" stroke-width="2"/>
  <rect x="224" y="58" width="84" height="64" rx="12" fill="#141B33" stroke="#A78BFA" stroke-width="1.6"/>
  <text x="266" y="78" text-anchor="middle" fill="#94A3B8" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">SAME p!</text>
  <text x="266" y="99" text-anchor="middle" fill="#A78BFA" font-size="14" font-family="JetBrains Mono, monospace" font-weight="700">12</text>
  <text x="266" y="113" text-anchor="middle" fill="#94A3B8" font-size="9" font-family="JetBrains Mono, monospace">kg·m/s</text>
</svg>`
    },
    {
      title: 'Elastic Bounce vs. Sticky Crash',
      text: 'Pool balls bounce cleanly (100% Elastic). Coupling train cars lock together into one heavier combined mass moving slower (0% Inelastic / Sticky)!',
      caption: 'Elastic crashes bounce cleanly; sticky crashes combine both masses into one slower chunk.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Comparing elastic bounce and perfectly inelastic sticky collision" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <marker id="arr-sky-l6p2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#38BDF8"/>
    </marker>
    <marker id="arr-gold-l6p2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#FBBF24"/>
    </marker>
    <marker id="arr-violet-l6p2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#A78BFA"/>
    </marker>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>

  <!-- Top Row: 100% Elastic -->
  <rect x="14" y="12" width="110" height="20" rx="6" fill="#141B33" stroke="#34D399" stroke-opacity="0.6" stroke-width="1"/>
  <text x="69" y="25" text-anchor="middle" fill="#34D399" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">100% Elastic Bounce</text>
  <line x1="20" y1="68" x2="300" y2="68" stroke="#1E2949" stroke-width="2"/>
  <circle cx="118" cy="52" r="14" fill="#38BDF8" fill-opacity="0.35" stroke="#38BDF8" stroke-width="2"/>
  <text x="118" y="56" text-anchor="middle" fill="#F1F5F9" font-size="9" font-family="JetBrains Mono, monospace">v=0</text>
  <circle cx="182" cy="52" r="14" fill="#FBBF24" fill-opacity="0.3" stroke="#FBBF24" stroke-width="2"/>
  <line x1="202" y1="52" x2="282" y2="52" stroke="#FBBF24" stroke-width="3.6" marker-end="url(#arr-gold-l6p2)"/>
  <text x="242" y="42" text-anchor="middle" fill="#FBBF24" font-size="10" font-family="JetBrains Mono, monospace" font-weight="700">Full v →</text>

  <!-- Divider -->
  <line x1="16" y1="88" x2="304" y2="88" stroke="#1E2949" stroke-width="1.2" stroke-dasharray="4 4"/>

  <!-- Bottom Row: 0% Sticky -->
  <rect x="14" y="98" width="126" height="20" rx="6" fill="#141B33" stroke="#A78BFA" stroke-opacity="0.7" stroke-width="1"/>
  <text x="77" y="111" text-anchor="middle" fill="#A78BFA" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">0% Sticky (Inelastic)</text>
  <line x1="20" y1="162" x2="300" y2="162" stroke="#1E2949" stroke-width="2"/>
  <rect x="112" y="128" width="66" height="32" rx="16" fill="#A78BFA" fill-opacity="0.18" stroke="#A78BFA" stroke-width="1.8" stroke-dasharray="4 3"/>
  <circle cx="131" cy="144" r="13" fill="#38BDF8" fill-opacity="0.45" stroke="#38BDF8" stroke-width="2"/>
  <circle cx="159" cy="144" r="13" fill="#FBBF24" fill-opacity="0.45" stroke="#FBBF24" stroke-width="2"/>
  <line x1="184" y1="144" x2="236" y2="144" stroke="#A78BFA" stroke-width="3.6" marker-end="url(#arr-violet-l6p2)"/>
  <text x="218" y="133" text-anchor="middle" fill="#A78BFA" font-size="10" font-family="JetBrains Mono, monospace" font-weight="700">½ v →</text>
</svg>`
    },
    {
      title: 'The Unbreakable Rule',
      text: 'Even in a messy sticky crash where some Kinetic Energy turns into sound and heat, Total Momentum BEFORE always equals Total Momentum AFTER!',
      caption: 'Watch your signs! Moving right is positive (+), moving left is negative (−).',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Momentum conservation ledger before and after collision" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <rect width="320" height="180" fill="#0B1020"/>

  <!-- Before Box -->
  <rect x="18" y="26" width="122" height="92" rx="12" fill="#141B33" stroke="#38BDF8" stroke-width="1.6"/>
  <text x="79" y="45" text-anchor="middle" fill="#38BDF8" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">BEFORE CRASH</text>
  <text x="79" y="69" text-anchor="middle" fill="#F1F5F9" font-size="11" font-family="JetBrains Mono, monospace">2kg × 4m/s</text>
  <text x="79" y="86" text-anchor="middle" fill="#94A3B8" font-size="10" font-family="JetBrains Mono, monospace">+ 2kg × 0</text>
  <text x="79" y="108" text-anchor="middle" fill="#34D399" font-size="12.5" font-family="JetBrains Mono, monospace" font-weight="700">= +8 kg·m/s</text>

  <!-- Equals Badge -->
  <circle cx="160" cy="72" r="14" fill="#A78BFA"/>
  <text x="160" y="77" text-anchor="middle" fill="#0B1020" font-size="18" font-family="JetBrains Mono, monospace" font-weight="700">=</text>

  <!-- After Box -->
  <rect x="180" y="26" width="122" height="92" rx="12" fill="#141B33" stroke="#A78BFA" stroke-width="1.6"/>
  <text x="241" y="45" text-anchor="middle" fill="#A78BFA" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">AFTER CRASH</text>
  <text x="241" y="69" text-anchor="middle" fill="#F1F5F9" font-size="11" font-family="JetBrains Mono, monospace">4kg stuck</text>
  <text x="241" y="86" text-anchor="middle" fill="#94A3B8" font-size="10" font-family="JetBrains Mono, monospace">× 2 m/s</text>
  <text x="241" y="108" text-anchor="middle" fill="#34D399" font-size="12.5" font-family="JetBrains Mono, monospace" font-weight="700">= +8 kg·m/s</text>

  <!-- Sign Direction Rule Footer -->
  <rect x="34" y="134" width="252" height="30" rx="9" fill="#1B2442" stroke="#FBBF24" stroke-opacity="0.5" stroke-width="1.2"/>
  <text x="160" y="153" text-anchor="middle" fill="#FBBF24" font-size="10.5" font-family="JetBrains Mono, monospace" font-weight="700">Direction Signs:  ← (−)   |   (+) →</text>
</svg>`
    }
  ],

  7: [
    {
      title: 'Energy Moves, Matter Bobs',
      text: 'Think of "the wave" at a packed stadium: the ripple races all the way around the arena, yet every single fan stays right in their own seat!',
      caption: 'Waves carry energy across space while individual particles simply oscillate in place.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Transverse wave showing energy moving right while particles bob vertically" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <marker id="arr-sky-l7p1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#38BDF8"/>
    </marker>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>

  <!-- Energy Propagation Arrow -->
  <line x1="78" y1="26" x2="242" y2="26" stroke="#38BDF8" stroke-width="3" marker-end="url(#arr-sky-l7p1)"/>
  <text x="160" y="18" text-anchor="middle" fill="#38BDF8" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Wave Energy Travels →</text>

  <!-- Equilibrium Baseline -->
  <line x1="20" y1="92" x2="300" y2="92" stroke="#1E2949" stroke-width="1.5" stroke-dasharray="4 4"/>

  <!-- Smooth Sine Wave -->
  <path d="M 24 92 Q 56 36 88 92 T 152 92 T 216 92 T 280 92" fill="none" stroke="#A78BFA" stroke-width="3.6" stroke-linecap="round"/>

  <!-- Particle Beads + Vertical Bob Arrows -->
  <g>
    <line x1="56" y1="48" x2="56" y2="112" stroke="#34D399" stroke-opacity="0.45" stroke-width="1.5" stroke-dasharray="3 2"/>
    <circle cx="56" cy="64" r="6" fill="#34D399" stroke="#F1F5F9" stroke-width="1.5"/>

    <line x1="120" y1="74" x2="120" y2="136" stroke="#34D399" stroke-opacity="0.45" stroke-width="1.5" stroke-dasharray="3 2"/>
    <circle cx="120" cy="120" r="6" fill="#34D399" stroke="#F1F5F9" stroke-width="1.5"/>

    <line x1="184" y1="48" x2="184" y2="112" stroke="#34D399" stroke-opacity="0.45" stroke-width="1.5" stroke-dasharray="3 2"/>
    <circle cx="184" cy="64" r="6" fill="#34D399" stroke="#F1F5F9" stroke-width="1.5"/>

    <circle cx="248" cy="120" r="5" fill="#A78BFA"/>
  </g>

  <!-- Footer Pill -->
  <rect x="54" y="144" width="212" height="24" rx="8" fill="#141B33" stroke="#34D399" stroke-opacity="0.6" stroke-width="1.2"/>
  <text x="160" y="160" text-anchor="middle" fill="#34D399" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Particles only bob up &amp; down ↕</text>
</svg>`
    },
    {
      title: 'Higher Pitch = Shorter Wave',
      text: 'Shake a rope faster (higher Frequency f) while wave speed stays fixed, and the crests crowd closer together (shorter Wavelength λ)!',
      caption: 'Because v = f · λ, doubling frequency at the same speed always cuts wavelength in half.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Comparing low frequency long wavelength and high frequency short wavelength" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <rect width="320" height="180" fill="#0B1020"/>

  <!-- Top: Low Frequency -->
  <text x="20" y="24" fill="#38BDF8" font-size="10.5" font-family="JetBrains Mono, monospace" font-weight="700">Low f (1 Hz)</text>
  <line x1="20" y1="56" x2="300" y2="56" stroke="#1E2949" stroke-width="1.2" stroke-dasharray="4 4"/>
  <path d="M 24 56 Q 60 22 96 56 T 168 56 T 240 56 T 296 56" fill="none" stroke="#38BDF8" stroke-width="3"/>
  <!-- Wavelength Bracket -->
  <line x1="60" y1="30" x2="204" y2="30" stroke="#34D399" stroke-width="1.6"/>
  <line x1="60" y1="26" x2="60" y2="36" stroke="#34D399" stroke-width="1.6"/>
  <line x1="204" y1="26" x2="204" y2="36" stroke="#34D399" stroke-width="1.6"/>
  <text x="132" y="24" text-anchor="middle" fill="#34D399" font-size="10.5" font-family="JetBrains Mono, monospace" font-weight="700">Long λ</text>

  <!-- Divider -->
  <line x1="16" y1="90" x2="304" y2="90" stroke="#1E2949" stroke-width="1.2"/>

  <!-- Bottom: High Frequency (3x) -->
  <text x="20" y="109" fill="#FBBF24" font-size="10.5" font-family="JetBrains Mono, monospace" font-weight="700">High f (3 Hz)</text>
  <line x1="20" y1="140" x2="300" y2="140" stroke="#1E2949" stroke-width="1.2" stroke-dasharray="4 4"/>
  <path d="M 24 140 Q 36 108 48 140 T 72 140 T 96 140 T 120 140 T 144 140 T 168 140 T 192 140 T 216 140 T 240 140 T 264 140 T 288 140" fill="none" stroke="#FBBF24" stroke-width="2.6"/>
  <!-- Short Wavelength Bracket -->
  <line x1="132" y1="114" x2="180" y2="114" stroke="#FB7185" stroke-width="1.6"/>
  <line x1="132" y1="110" x2="132" y2="120" stroke="#FB7185" stroke-width="1.6"/>
  <line x1="180" y1="110" x2="180" y2="120" stroke="#FB7185" stroke-width="1.6"/>
  <text x="156" y="108" text-anchor="middle" fill="#FB7185" font-size="10.5" font-family="JetBrains Mono, monospace" font-weight="700">Short λ (⅓)</text>
</svg>`
    },
    {
      title: 'Frozen Standing Wave Nodes',
      text: 'When reflected waves overlap at just the right frequency on a guitar string, they form a Standing Wave with completely frozen spots called Nodes!',
      caption: 'Nodes stay perfectly still while Antinodes swing to maximum amplitude right between them.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Standing wave envelope highlighting crimson nodes and gold antinodes" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <rect width="320" height="180" fill="#0B1020"/>

  <!-- Baseline -->
  <line x1="28" y1="90" x2="292" y2="90" stroke="#1E2949" stroke-width="1.5" stroke-dasharray="4 4"/>

  <!-- Standing Wave Envelopes (3 loops: 28->116->204->292) -->
  <path d="M 28 90 Q 72 26 116 90 Q 160 154 204 90 Q 248 26 292 90" fill="none" stroke="#34D399" stroke-width="3.2"/>
  <path d="M 28 90 Q 72 154 116 90 Q 160 26 204 90 Q 248 154 292 90" fill="none" stroke="#34D399" stroke-opacity="0.5" stroke-width="2.2" stroke-dasharray="5 4"/>

  <!-- Antinode Amplitude Double-Arrow -->
  <line x1="160" y1="62" x2="160" y2="118" stroke="#FBBF24" stroke-width="2.4"/>
  <polygon points="160,55 155,64 165,64" fill="#FBBF24"/>
  <polygon points="160,125 155,116 165,116" fill="#FBBF24"/>

  <!-- Crimson Frozen Nodes -->
  <g>
    <circle cx="28" cy="90" r="6" fill="#FB7185" stroke="#F1F5F9" stroke-width="1.6"/>
    <circle cx="116" cy="90" r="6.5" fill="#FB7185" stroke="#F1F5F9" stroke-width="1.6"/>
    <circle cx="204" cy="90" r="6.5" fill="#FB7185" stroke="#F1F5F9" stroke-width="1.6"/>
    <circle cx="292" cy="90" r="6" fill="#FB7185" stroke="#F1F5F9" stroke-width="1.6"/>
  </g>

  <!-- Callout Badges -->
  <rect x="20" y="14" width="126" height="24" rx="8" fill="#141B33" stroke="#FB7185" stroke-width="1.2"/>
  <text x="83" y="30" text-anchor="middle" fill="#FB7185" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Nodes = Zero Motion</text>

  <rect x="166" y="142" width="134" height="24" rx="8" fill="#141B33" stroke="#FBBF24" stroke-width="1.2"/>
  <text x="233" y="158" text-anchor="middle" fill="#FBBF24" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Antinode = Max Swing</text>
</svg>`
    }
  ],

  8: [
    {
      title: 'Pressure vs. Bottleneck',
      text: 'Picture a closed water loop: Voltage (V) is the pump pressure pushing charge forward, Current (I) is the flow rate, and Resistance (R) is a tight bottleneck squeezing the pipe!',
      caption: 'Electrons need a closed loop — Voltage pushes them while Resistance holds them back.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Closed electric circuit with battery voltage push, flowing current, and resistor bottleneck" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <marker id="arr-sky-l8p1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#38BDF8"/>
    </marker>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>

  <!-- Closed Circuit Loop Wire -->
  <rect x="64" y="38" width="192" height="104" rx="16" fill="none" stroke="#38BDF8" stroke-opacity="0.55" stroke-width="3.5"/>

  <!-- Battery Cell (Left Side) -->
  <rect x="44" y="64" width="40" height="52" rx="8" fill="#141B33" stroke="#FBBF24" stroke-width="2"/>
  <line x1="54" y1="82" x2="74" y2="82" stroke="#FBBF24" stroke-width="3.5"/>
  <line x1="59" y1="96" x2="69" y2="96" stroke="#94A3B8" stroke-width="2.5"/>
  <text x="64" y="77" text-anchor="middle" fill="#FBBF24" font-size="9.5" font-family="JetBrains Mono, monospace" font-weight="700">+</text>
  <text x="64" y="110" text-anchor="middle" fill="#94A3B8" font-size="9.5" font-family="JetBrains Mono, monospace">−</text>
  <text x="24" y="94" text-anchor="middle" fill="#FBBF24" font-size="11" font-family="JetBrains Mono, monospace" font-weight="700">V</text>

  <!-- Resistor Zig-Zag Bottleneck (Right Side) -->
  <rect x="242" y="60" width="28" height="60" rx="6" fill="#0B1020"/>
  <polyline points="256,58 256,66 246,72 266,80 246,88 266,96 246,104 266,112 256,118 256,126" fill="none" stroke="#FB7185" stroke-width="3" stroke-linejoin="round"/>
  <text x="292" y="94" text-anchor="middle" fill="#FB7185" font-size="11" font-family="JetBrains Mono, monospace" font-weight="700">R</text>

  <!-- Flowing Charge Beads and Current Arrow -->
  <circle cx="116" cy="38" r="4.5" fill="#38BDF8"/>
  <circle cx="152" cy="38" r="4.5" fill="#38BDF8"/>
  <circle cx="188" cy="38" r="4.5" fill="#38BDF8"/>
  <line x1="126" y1="22" x2="196" y2="22" stroke="#38BDF8" stroke-width="2.6" marker-end="url(#arr-sky-l8p1)"/>
  <text x="160" y="15" text-anchor="middle" fill="#38BDF8" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Current (I) Flows →</text>

  <!-- Labels inside loop -->
  <rect x="98" y="72" width="124" height="38" rx="10" fill="#141B33" stroke="#34D399" stroke-opacity="0.6" stroke-width="1.2"/>
  <text x="160" y="88" text-anchor="middle" fill="#FBBF24" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">V pushes · R resists</text>
  <text x="160" y="103" text-anchor="middle" fill="#34D399" font-size="10.5" font-family="JetBrains Mono, monospace" font-weight="700">I = V ÷ R</text>
</svg>`
    },
    {
      title: "Ohm's Law Balance (I = V / R)",
      text: 'Current is a tug-of-war between Voltage and Resistance! Double the Voltage and Current doubles; double the Resistance and Current gets choked in half.',
      caption: 'Tune V and R together to hit the exact safe Current (Amps) a device needs.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Comparing Ohm's law current at 6V versus 12V across a 3 ohm resistor" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <marker id="arr-mint-l8p2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#34D399"/>
    </marker>
    <marker id="arr-coral-l8p2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#FB7185"/>
    </marker>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>

  <!-- Left Card: Safe 2.0 A -->
  <rect x="16" y="20" width="136" height="106" rx="14" fill="#141B33" stroke="#34D399" stroke-width="1.8"/>
  <text x="84" y="40" text-anchor="middle" fill="#34D399" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">SAFE TARGET</text>
  <text x="84" y="64" text-anchor="middle" fill="#F1F5F9" font-size="13" font-family="JetBrains Mono, monospace" font-weight="700">6 V ÷ 3 Ω</text>
  <line x1="42" y1="84" x2="122" y2="84" stroke="#34D399" stroke-width="3.2" marker-end="url(#arr-mint-l8p2)"/>
  <text x="84" y="110" text-anchor="middle" fill="#34D399" font-size="14" font-family="JetBrains Mono, monospace" font-weight="700">I = 2.0 A</text>

  <!-- Right Card: Double V = 4.0 A -->
  <rect x="168" y="20" width="136" height="106" rx="14" fill="#141B33" stroke="#FB7185" stroke-width="1.8"/>
  <text x="236" y="40" text-anchor="middle" fill="#FB7185" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">2× VOLTAGE</text>
  <text x="236" y="64" text-anchor="middle" fill="#F1F5F9" font-size="13" font-family="JetBrains Mono, monospace" font-weight="700">12 V ÷ 3 Ω</text>
  <line x1="186" y1="84" x2="284" y2="84" stroke="#FB7185" stroke-width="5.2" marker-end="url(#arr-coral-l8p2)"/>
  <text x="236" y="110" text-anchor="middle" fill="#FB7185" font-size="14" font-family="JetBrains Mono, monospace" font-weight="700">I = 4.0 A</text>

  <!-- Bottom Intuition Rule -->
  <rect x="24" y="140" width="272" height="26" rx="8" fill="#1B2442" stroke="#38BDF8" stroke-opacity="0.55" stroke-width="1.2"/>
  <text x="160" y="157" text-anchor="middle" fill="#38BDF8" font-size="10.5" font-family="JetBrains Mono, monospace" font-weight="700">↑ V raises I   ·   ↑ R lowers I</text>
</svg>`
    },
    {
      title: 'Resistor Heat (P = V · I)',
      text: 'As electrons squeeze through a resistor, they collide with atoms and turn electrical energy into warmth (Power = Voltage × Current). Too much current and components overheat!',
      caption: 'Power (Watts) = V × I — that is why toaster coils glow red and phones warm up during fast charging.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Resistor heating up under electrical power P equals V times I" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <radialGradient id="heatglow-l8p3" cx="50%" cy="55%" r="50%">
      <stop offset="0%" stop-color="#FB7185" stop-opacity="0.55"/>
      <stop offset="65%" stop-color="#FBBF24" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#0B1020" stop-opacity="0"/>
    </radialGradient>
    <marker id="arr-sky-l8p3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#38BDF8"/>
    </marker>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>

  <!-- Thermal Glow Halo -->
  <ellipse cx="160" cy="96" rx="92" ry="54" fill="url(#heatglow-l8p3)"/>

  <!-- Rising Heat Waves -->
  <g fill="none" stroke="#FB7185" stroke-width="2" stroke-linecap="round" opacity="0.85">
    <path d="M 128 66 Q 122 54 128 42 Q 134 32 128 22"/>
    <path d="M 160 62 Q 154 50 160 38 Q 166 28 160 18"/>
    <path d="M 192 66 Q 186 54 192 42 Q 198 32 192 22"/>
  </g>
  <text x="242" y="34" fill="#FB7185" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Heat (Watts)</text>

  <!-- Wire Leads and Current Arrows -->
  <line x1="20" y1="98" x2="96" y2="98" stroke="#38BDF8" stroke-width="3.5" marker-end="url(#arr-sky-l8p3)"/>
  <line x1="224" y1="98" x2="296" y2="98" stroke="#38BDF8" stroke-width="3.5" marker-end="url(#arr-sky-l8p3)"/>
  <text x="52" y="86" text-anchor="middle" fill="#38BDF8" font-size="10.5" font-family="JetBrains Mono, monospace" font-weight="700">I (A)</text>

  <!-- Resistor Capsule and Glowing Coil -->
  <rect x="98" y="76" width="124" height="44" rx="14" fill="#141B33" stroke="#FB7185" stroke-width="2.2"/>
  <polyline points="108,98 118,86 130,110 142,86 154,110 166,86 178,110 190,86 202,110 212,98" fill="none" stroke="#FBBF24" stroke-width="3" stroke-linejoin="round"/>

  <!-- Equation Footer -->
  <rect x="64" y="138" width="192" height="28" rx="9" fill="#141B33" stroke="#FBBF24" stroke-width="1.4"/>
  <text x="160" y="156" text-anchor="middle" fill="#FBBF24" font-size="12" font-family="JetBrains Mono, monospace" font-weight="700">P = V × I  (Watts)</text>
</svg>`
    }
  ],

  9: [
    {
      title: 'The Marching Band in Mud',
      text: 'Why does light bend when it enters glass or water? Picture a marching band walking at an angle from pavement into mud: the front corner slows down first, pivoting the entire row!',
      caption: 'Light slows down in glass and water — and that speed change bends the beam toward the Normal.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Wavefronts slowing down and pivoting as light enters glass from air" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <marker id="arr-gold-l9p1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#FBBF24"/>
    </marker>
    <marker id="arr-mint-l9p1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#34D399"/>
    </marker>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>

  <!-- Air (Top) and Glass (Bottom) -->
  <rect x="0" y="88" width="320" height="92" fill="#38BDF8" fill-opacity="0.14"/>
  <line x1="0" y1="88" x2="320" y2="88" stroke="#38BDF8" stroke-width="2"/>

  <!-- Medium Labels -->
  <text x="18" y="24" fill="#FBBF24" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Air · Fast (n = 1.0)</text>
  <text x="18" y="166" fill="#38BDF8" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Glass · Slower (n = 1.5)</text>

  <!-- Incoming Parallel Wavefronts (wide spacing) -->
  <g stroke="#FBBF24" stroke-opacity="0.7" stroke-width="2.2" stroke-linecap="round">
    <line x1="76" y1="48" x2="112" y2="18"/>
    <line x1="98" y1="68" x2="134" y2="38"/>
    <line x1="120" y1="88" x2="156" y2="58"/>
  </g>
  <line x1="88" y1="22" x2="154" y2="86" stroke="#FBBF24" stroke-width="3" marker-end="url(#arr-gold-l9p1)"/>

  <!-- Refracted Wavefronts (tighter spacing, steeper angle) -->
  <g stroke="#34D399" stroke-opacity="0.75" stroke-width="2.2" stroke-linecap="round">
    <line x1="138" y1="114" x2="178" y2="96"/>
    <line x1="148" y1="134" x2="188" y2="116"/>
    <line x1="158" y1="154" x2="198" y2="136"/>
  </g>
  <line x1="156" y1="88" x2="186" y2="162" stroke="#34D399" stroke-width="3" marker-end="url(#arr-mint-l9p1)"/>

  <!-- Annotation Pill -->
  <rect x="202" y="106" width="106" height="44" rx="9" fill="#141B33" stroke="#34D399" stroke-opacity="0.6" stroke-width="1.2"/>
  <text x="255" y="124" text-anchor="middle" fill="#34D399" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Slower side</text>
  <text x="255" y="139" text-anchor="middle" fill="#F1F5F9" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">pivots beam!</text>
</svg>`
    },
    {
      title: "Snell's Law Geometry",
      text: 'In optics, ALWAYS measure angles from the perpendicular Normal line! Entering a higher-index medium (larger n) slows light and shrinks the angle closer to the Normal.',
      caption: 'n₁ · sin(θ₁) = n₂ · sin(θ₂) — higher refractive index n always pairs with smaller angle θ.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Snell's law refraction diagram with normal line and angles theta 1 and theta 2" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <marker id="arr-gold-l9p2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#FBBF24"/>
    </marker>
    <marker id="arr-mint-l9p2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#34D399"/>
    </marker>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>

  <!-- Glass Half -->
  <rect x="0" y="90" width="320" height="90" fill="#38BDF8" fill-opacity="0.14"/>
  <line x1="0" y1="90" x2="320" y2="90" stroke="#38BDF8" stroke-width="2"/>

  <!-- Perpendicular Normal Line -->
  <line x1="146" y1="12" x2="146" y2="168" stroke="#94A3B8" stroke-width="1.6" stroke-dasharray="5 4"/>
  <text x="154" y="24" fill="#94A3B8" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Normal (90°)</text>

  <!-- Incident Ray (Air, 50 deg from normal) -->
  <line x1="60" y1="18" x2="144" y2="88" stroke="#FBBF24" stroke-width="3.2" marker-end="url(#arr-gold-l9p2)"/>
  <path d="M 146 54 A 36 36 0 0 0 118 67" fill="none" stroke="#FBBF24" stroke-width="2"/>
  <text x="122" y="48" fill="#FBBF24" font-size="11.5" font-family="JetBrains Mono, monospace" font-weight="700">θ₁</text>

  <!-- Refracted Ray (Glass, 31 deg from normal) -->
  <line x1="146" y1="90" x2="192" y2="166" stroke="#34D399" stroke-width="3.2" marker-end="url(#arr-mint-l9p2)"/>
  <path d="M 146 130 A 40 40 0 0 0 166 124" fill="none" stroke="#34D399" stroke-width="2"/>
  <text x="160" y="146" fill="#34D399" font-size="11.5" font-family="JetBrains Mono, monospace" font-weight="700">θ₂</text>

  <!-- Snell Equation Pill -->
  <rect x="200" y="24" width="108" height="46" rx="10" fill="#141B33" stroke="#38BDF8" stroke-width="1.4"/>
  <text x="254" y="43" text-anchor="middle" fill="#FBBF24" font-size="10.5" font-family="JetBrains Mono, monospace" font-weight="700">n₁·sin(θ₁)</text>
  <text x="254" y="60" text-anchor="middle" fill="#34D399" font-size="10.5" font-family="JetBrains Mono, monospace" font-weight="700">= n₂·sin(θ₂)</text>

  <text x="16" y="78" fill="#94A3B8" font-size="10" font-family="JetBrains Mono, monospace">n₁ = 1.0</text>
  <text x="16" y="108" fill="#38BDF8" font-size="10" font-family="JetBrains Mono, monospace">n₂ = 1.5</text>
</svg>`
    },
    {
      title: 'Total Internal Reflection!',
      text: 'Shine a laser from INSIDE glass or diamond toward air. Tilt past the Critical Angle and the light CANNOT escape — it bounces 100% cleanly inside, powering global fiber-optic internet!',
      caption: 'Beyond the Critical Angle (θ > θc), glass turns into a flawless mirror — zero light leaks out.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Total internal reflection inside a glass prism and fiber optic core" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <marker id="arr-coral-l9p3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#FB7185"/>
    </marker>
    <marker id="arr-gold-l9p3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#FBBF24"/>
    </marker>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>

  <!-- Fiber Optic Glass Channel -->
  <rect x="16" y="54" width="288" height="74" rx="10" fill="#38BDF8" fill-opacity="0.16" stroke="#38BDF8" stroke-width="2"/>
  <text x="160" y="34" text-anchor="middle" fill="#94A3B8" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Air Outside (n₂ = 1.0) · Light Trapped Inside!</text>

  <!-- Normal at Bounce 1 -->
  <line x1="112" y1="38" x2="112" y2="92" stroke="#94A3B8" stroke-opacity="0.6" stroke-width="1.3" stroke-dasharray="4 3"/>

  <!-- Bouncing Total Internal Reflection Laser -->
  <line x1="28" y1="116" x2="110" y2="56" stroke="#FB7185" stroke-width="3.2" marker-end="url(#arr-coral-l9p3)"/>
  <line x1="112" y1="54" x2="196" y2="126" stroke="#FBBF24" stroke-width="3.2" marker-end="url(#arr-gold-l9p3)"/>
  <line x1="198" y1="128" x2="288" y2="58" stroke="#FB7185" stroke-width="3.2" marker-end="url(#arr-coral-l9p3)"/>

  <!-- Reflection Flash Dots -->
  <circle cx="112" cy="54" r="4.5" fill="#FBBF24"/>
  <circle cx="198" cy="128" r="4.5" fill="#FBBF24"/>

  <!-- Angle Badge -->
  <rect x="64" y="142" width="192" height="26" rx="8" fill="#141B33" stroke="#FB7185" stroke-width="1.3"/>
  <text x="160" y="159" text-anchor="middle" fill="#FB7185" font-size="11" font-family="JetBrains Mono, monospace" font-weight="700">θ &gt; θc → 100% Reflection!</text>
</svg>`
    }
  ],

  10: [
    {
      title: "Newton's Cannonball",
      text: 'Fire a cannon sideways from a giant mountaintop. Too slow and it crashes. Just right, and it falls continuously while Earth curves away underneath it — that is an ORBIT!',
      caption: 'Orbiting satellites are in perpetual free-fall, moving sideways fast enough to keep missing Earth.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Newton's cannonball showing crash, circular orbit, and escape trajectories" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <radialGradient id="earth-l10p1" cx="40%" cy="35%" r="65%">
      <stop offset="0%" stop-color="#38BDF8"/>
      <stop offset="65%" stop-color="#1D4ED8"/>
      <stop offset="100%" stop-color="#0F172A"/>
    </radialGradient>
    <marker id="arr-mint-l10p1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#34D399"/>
    </marker>
    <marker id="arr-gold-l10p1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#FBBF24"/>
    </marker>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>

  <!-- Deep Space Stars -->
  <g fill="#94A3B8" opacity="0.5">
    <circle cx="28" cy="24" r="1.2"/><circle cx="294" cy="30" r="1.4"/><circle cx="38" cy="154" r="1.3"/>
    <circle cx="282" cy="156" r="1.1"/><circle cx="260" cy="84" r="1"/>
  </g>

  <!-- Circular Orbit Ring -->
  <circle cx="114" cy="98" r="62" fill="none" stroke="#34D399" stroke-width="2.8"/>

  <!-- Escape Trajectory -->
  <path d="M 114 36 Q 196 22 276 40" fill="none" stroke="#FBBF24" stroke-width="2.2" stroke-dasharray="5 4" marker-end="url(#arr-gold-l10p1)"/>

  <!-- Crash Trajectory -->
  <path d="M 114 36 Q 154 40 148 79" fill="none" stroke="#FB7185" stroke-width="2.2" stroke-dasharray="4 3"/>
  <circle cx="148" cy="79" r="3.5" fill="#FB7185"/>
  <line x1="150" y1="58" x2="198" y2="70" stroke="#FB7185" stroke-opacity="0.7" stroke-width="1.2" stroke-dasharray="2 2"/>

  <!-- Earth Sphere and Mountain Launch Peak -->
  <circle cx="114" cy="98" r="40" fill="url(#earth-l10p1)" stroke="#38BDF8" stroke-width="1.5"/>
  <path d="M 93 84 Q 106 72 122 84 Q 130 98 112 108 Q 97 104 93 84 Z" fill="#34D399" opacity="0.55"/>
  <polygon points="106,59 114,36 122,59" fill="#94A3B8"/>
  <circle cx="114" cy="36" r="4.5" fill="#F1F5F9"/>

  <!-- Orbiting Satellite Marker -->
  <circle cx="176" cy="98" r="5" fill="#34D399" stroke="#F1F5F9" stroke-width="1.5"/>
  <line x1="176" y1="105" x2="176" y2="130" stroke="#34D399" stroke-width="2.2" marker-end="url(#arr-mint-l10p1)"/>

  <!-- Legend Labels -->
  <text x="248" y="20" text-anchor="middle" fill="#FBBF24" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Too Fast → Escape</text>
  <text x="252" y="74" text-anchor="middle" fill="#FB7185" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Too Slow → Crash</text>
  <text x="228" y="118" text-anchor="middle" fill="#34D399" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Orbit!</text>
</svg>`
    },
    {
      title: 'The Inverse-Square Rule (1/r²)',
      text: 'Gravity stretches across the entire cosmos, but it weakens fast with distance: move TWICE as far from a planet’s center, and its pull drops to ONE-FOURTH!',
      caption: 'F = G·m₁·m₂ / r² — doubling distance r multiplies r² by 4, cutting gravity to 25%.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Inverse square law of gravity showing 100 percent force at r and 25 percent force at 2r" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <marker id="arr-coral-l10p2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#FB7185"/>
    </marker>
    <marker id="arr-gold-l10p2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#FBBF24"/>
    </marker>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>

  <!-- Distance Arcs centered on planet (58, 92) at exact r=110 and 2r=220 -->
  <path d="M 146 26 A 110 110 0 0 1 146 158" fill="none" stroke="#38BDF8" stroke-opacity="0.38" stroke-width="1.5" stroke-dasharray="4 4"/>
  <path d="M 262 10 A 220 220 0 0 1 262 174" fill="none" stroke="#A78BFA" stroke-opacity="0.38" stroke-width="1.5" stroke-dasharray="4 4"/>

  <!-- Planet -->
  <circle cx="58" cy="92" r="28" fill="#1B2442" stroke="#38BDF8" stroke-width="2.5"/>
  <text x="58" y="96" text-anchor="middle" fill="#38BDF8" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Planet</text>

  <!-- Satellite at Distance 1r (x=168) -->
  <circle cx="168" cy="92" r="7" fill="#F1F5F9" stroke="#FB7185" stroke-width="2"/>
  <line x1="158" y1="92" x2="98" y2="92" stroke="#FB7185" stroke-width="4.5" marker-end="url(#arr-coral-l10p2)"/>
  <text x="168" y="64" text-anchor="middle" fill="#38BDF8" font-size="11" font-family="JetBrains Mono, monospace" font-weight="700">1r</text>
  <rect x="128" y="106" width="80" height="22" rx="6" fill="#141B33" stroke="#FB7185" stroke-width="1.2"/>
  <text x="168" y="121" text-anchor="middle" fill="#FB7185" font-size="10.5" font-family="JetBrains Mono, monospace" font-weight="700">F = 100%</text>

  <!-- Satellite at Distance 2r (x=278) -->
  <circle cx="278" cy="92" r="7" fill="#F1F5F9" stroke="#FBBF24" stroke-width="2"/>
  <line x1="268" y1="92" x2="246" y2="92" stroke="#FBBF24" stroke-width="3.2" marker-end="url(#arr-gold-l10p2)"/>
  <text x="278" y="64" text-anchor="middle" fill="#A78BFA" font-size="11" font-family="JetBrains Mono, monospace" font-weight="700">2r</text>
  <rect x="234" y="106" width="76" height="22" rx="6" fill="#141B33" stroke="#FBBF24" stroke-width="1.2"/>
  <text x="272" y="121" text-anchor="middle" fill="#FBBF24" font-size="10.5" font-family="JetBrains Mono, monospace" font-weight="700">F = 25%</text>

  <!-- Formula Footer -->
  <rect x="74" y="146" width="172" height="24" rx="8" fill="#141B33" stroke="#38BDF8" stroke-opacity="0.5" stroke-width="1.2"/>
  <text x="160" y="162" text-anchor="middle" fill="#F1F5F9" font-size="11" font-family="JetBrains Mono, monospace" font-weight="700">F = G·m₁·m₂ / r²</text>
</svg>`
    },
    {
      title: 'Circular vs. Elliptical Orbits',
      text: 'At the exact orbital speed v = √(GM/r), you glide in a smooth circle at steady speed. Go slightly faster or slower and your path stretches into an ellipse — whipping fastest when closest!',
      caption: 'Circular orbits hold constant speed; elliptical orbits speed up at close approach and slow down far out.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Comparing circular orbit at constant speed with elliptical orbit varying speed" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <marker id="arr-sky-l10p3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#38BDF8"/>
    </marker>
    <marker id="arr-violet-l10p3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#A78BFA"/>
    </marker>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>

  <!-- Elliptical Orbit (focus near left planet at 104, 90) -->
  <ellipse cx="164" cy="90" rx="112" ry="62" fill="none" stroke="#A78BFA" stroke-width="2.4"/>

  <!-- Circular Orbit centered on planet, tangent to ellipse at periapsis (52, 90) -->
  <circle cx="104" cy="90" r="52" fill="none" stroke="#34D399" stroke-width="2.2" stroke-dasharray="6 4"/>

  <!-- Central Planet -->
  <circle cx="104" cy="90" r="18" fill="#1B2442" stroke="#FBBF24" stroke-width="2.2"/>
  <circle cx="104" cy="90" r="9" fill="#FBBF24" opacity="0.35"/>

  <!-- Periapsis (Closest = Fastest!) -->
  <circle cx="52" cy="90" r="6" fill="#38BDF8" stroke="#F1F5F9" stroke-width="1.5"/>
  <line x1="52" y1="82" x2="52" y2="34" stroke="#38BDF8" stroke-width="3.6" marker-end="url(#arr-sky-l10p3)"/>
  <text x="52" y="24" text-anchor="middle" fill="#38BDF8" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Close = Fast!</text>

  <!-- Apoapsis (Farthest = Slower) -->
  <circle cx="276" cy="90" r="6" fill="#A78BFA" stroke="#F1F5F9" stroke-width="1.5"/>
  <line x1="276" y1="98" x2="276" y2="124" stroke="#A78BFA" stroke-width="2.8" marker-end="url(#arr-violet-l10p3)"/>
  <text x="272" y="146" text-anchor="middle" fill="#A78BFA" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Far = Slow</text>

  <!-- Circular Label Badge -->
  <rect x="116" y="12" width="138" height="22" rx="7" fill="#141B33" stroke="#34D399" stroke-opacity="0.7" stroke-width="1.2"/>
  <text x="185" y="27" text-anchor="middle" fill="#34D399" font-size="10" font-family="JetBrains Mono, monospace" font-weight="700">Circle: v = √(GM/r)</text>
</svg>`
    }
  ]
};
