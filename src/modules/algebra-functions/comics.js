/**
 * EQUINOX — Algebra & Functions Visual Explainer Comics (Levels 1–10, 3 panels each)
 * Every SVG uses viewBox="0 0 320 180", EQUINOX night palette tokens,
 * and globally unique <defs> IDs (-a{level}p{panel}) so SVGs never collide.
 */

export const ALGEBRA_COMICS = {
  1: [
    {
      title: 'The Mystery Box x',
      text: 'A variable like x is not a scary secret code — it is simply a glowing mystery crate holding an unknown number of star-stones. Whatever sits inside every x-crate on the same scale weighs the exact same amount!',
      caption: 'Variables are placeholders for unknown or changing quantities — every x in an equation holds the same value.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Mystery crates labeled x balanced against unit star weights" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <linearGradient id="box-a1p1" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#38BDF8"/>
      <stop offset="100%" stop-color="#0284C7"/>
    </linearGradient>
    <linearGradient id="beam-a1p1" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#38BDF8" stop-opacity="0.5"/>
      <stop offset="50%" stop-color="#E2E8F0"/>
      <stop offset="100%" stop-color="#34D399" stop-opacity="0.5"/>
    </linearGradient>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>
  <!-- Fulcrum and Balance Beam -->
  <polygon points="160,118 142,158 178,158" fill="#141B33" stroke="#38BDF8" stroke-width="1.5"/>
  <rect x="44" y="110" width="232" height="8" rx="4" fill="url(#beam-a1p1)"/>
  <!-- Left Pan: 2x + 3 -->
  <rect x="54" y="76" width="32" height="32" rx="6" fill="url(#box-a1p1)"/>
  <text x="70" y="97" text-anchor="middle" fill="#0B1020" font-size="16" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">x</text>
  <rect x="90" y="76" width="32" height="32" rx="6" fill="url(#box-a1p1)"/>
  <text x="106" y="97" text-anchor="middle" fill="#0B1020" font-size="16" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">x</text>
  <g fill="#F59E0B">
    <circle cx="132" cy="100" r="6"/><circle cx="132" cy="86" r="6"/><circle cx="146" cy="100" r="6"/>
  </g>
  <!-- Right Pan: 11 unit stones -->
  <g fill="#34D399">
    <circle cx="192" cy="100" r="6"/><circle cx="206" cy="100" r="6"/><circle cx="220" cy="100" r="6"/><circle cx="234" cy="100" r="6"/><circle cx="248" cy="100" r="6"/>
    <circle cx="192" cy="86" r="6"/><circle cx="206" cy="86" r="6"/><circle cx="220" cy="86" r="6"/><circle cx="234" cy="86" r="6"/><circle cx="248" cy="86" r="6"/>
    <circle cx="220" cy="72" r="6"/>
  </g>
  <!-- Badges -->
  <rect x="16" y="14" width="128" height="26" rx="8" fill="#141B33" stroke="#38BDF8" stroke-width="1.2"/>
  <text x="80" y="31" text-anchor="middle" fill="#38BDF8" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">2x + 3 = 11</text>
  <rect x="174" y="14" width="130" height="26" rx="8" fill="#141B33" stroke="#34D399" stroke-width="1.2"/>
  <text x="239" y="31" text-anchor="middle" fill="#34D399" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Perfect Level Beam</text>
</svg>`
    },
    {
      title: 'The Golden Rule of Equality',
      text: 'Think of the equals sign (=) as a cosmic balance fulcrum. If you lift 3 stones off the left pan, the beam tips — unless you lift the exact same 3 stones off the right pan too!',
      caption: 'Whatever operation you apply to one side of an equation, apply the exact same operation to the other side.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Removing three weights from both sides keeps the balance scale level" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <marker id="arr-a1p2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#F59E0B"/>
    </marker>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>
  <polygon points="160,122 144,160 176,160" fill="#141B33" stroke="#38BDF8" stroke-width="1.5"/>
  <rect x="44" y="114" width="232" height="8" rx="4" fill="#E2E8F0" fill-opacity="0.85"/>
  <!-- Left: 2x remaining, 3 floating up -->
  <rect x="58" y="80" width="32" height="32" rx="6" fill="#38BDF8"/>
  <text x="74" y="101" text-anchor="middle" fill="#0B1020" font-size="16" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">x</text>
  <rect x="96" y="80" width="32" height="32" rx="6" fill="#38BDF8"/>
  <text x="112" y="101" text-anchor="middle" fill="#0B1020" font-size="16" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">x</text>
  <g fill="#F59E0B" fill-opacity="0.45" stroke="#F59E0B" stroke-dasharray="3 2">
    <circle cx="136" cy="54" r="5"/><circle cx="148" cy="54" r="5"/><circle cx="142" cy="42" r="5"/>
  </g>
  <line x1="140" y1="88" x2="140" y2="64" stroke="#F59E0B" stroke-width="2" marker-end="url(#arr-a1p2)"/>
  <!-- Right: 8 remaining, 3 floating up -->
  <g fill="#34D399">
    <circle cx="194" cy="104" r="6"/><circle cx="208" cy="104" r="6"/><circle cx="222" cy="104" r="6"/><circle cx="236" cy="104" r="6"/>
    <circle cx="194" cy="90" r="6"/><circle cx="208" cy="90" r="6"/><circle cx="222" cy="90" r="6"/><circle cx="236" cy="90" r="6"/>
  </g>
  <g fill="#F59E0B" fill-opacity="0.45" stroke="#F59E0B" stroke-dasharray="3 2">
    <circle cx="256" cy="54" r="5"/><circle cx="268" cy="54" r="5"/><circle cx="262" cy="42" r="5"/>
  </g>
  <line x1="262" y1="88" x2="262" y2="64" stroke="#F59E0B" stroke-width="2" marker-end="url(#arr-a1p2)"/>
  <rect x="18" y="14" width="110" height="24" rx="7" fill="#141B33" stroke="#F59E0B" stroke-width="1.2"/>
  <text x="73" y="30" text-anchor="middle" fill="#F59E0B" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Subtract 3 Left</text>
  <rect x="188" y="14" width="114" height="24" rx="7" fill="#141B33" stroke="#F59E0B" stroke-width="1.2"/>
  <text x="245" y="30" text-anchor="middle" fill="#F59E0B" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Subtract 3 Right</text>
  <text x="160" y="174" text-anchor="middle" fill="#94A3B8" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">2x = 8  (Still Perfectly Balanced!)</text>
</svg>`
    },
    {
      title: 'Isolate & Verify',
      text: 'With 2 identical crates balancing 8 stones, split both sides evenly into 2 groups: each single x-crate holds 4 stones! Always plug x = 4 back into the original equation to watch the scale glow green.',
      caption: 'Undo addition/subtraction first, then undo multiplication/division — and always check by substituting back!',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Dividing both sides by 2 reveals x equals 4" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <linearGradient id="win-a1p3" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#34D399"/>
      <stop offset="100%" stop-color="#059669"/>
    </linearGradient>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>
  <!-- Left Card: x -->
  <rect x="28" y="48" width="96" height="84" rx="14" fill="#141B33" stroke="#38BDF8" stroke-width="1.5"/>
  <rect x="54" y="66" width="44" height="44" rx="8" fill="#38BDF8"/>
  <text x="76" y="95" text-anchor="middle" fill="#0B1020" font-size="22" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">x</text>
  <!-- Equals Glow -->
  <circle cx="160" cy="90" r="18" fill="#141B33" stroke="#34D399" stroke-width="1.5"/>
  <text x="160" y="96" text-anchor="middle" fill="#34D399" font-size="20" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">=</text>
  <!-- Right Card: 4 stones -->
  <rect x="196" y="48" width="96" height="84" rx="14" fill="#141B33" stroke="#34D399" stroke-width="1.5"/>
  <g fill="url(#win-a1p3)">
    <circle cx="228" cy="76" r="10"/><circle cx="260" cy="76" r="10"/>
    <circle cx="228" cy="104" r="10"/><circle cx="260" cy="104" r="10"/>
  </g>
  <rect x="64" y="14" width="192" height="24" rx="8" fill="#141B33" stroke="#34D399" stroke-width="1.2"/>
  <text x="160" y="30" text-anchor="middle" fill="#34D399" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Divide by 2 → x = 4</text>
  <text x="160" y="156" text-anchor="middle" fill="#E2E8F0" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Check: 2(4) + 3 = 8 + 3 = 11</text>
</svg>`
    }
  ],

  2: [
    {
      title: 'Rise Over Run',
      text: 'Slope (m) measures how steep a ramp or line climbs! Walk horizontally to the right (Run), then measure how far up or down you move (Rise). Dividing Rise by Run gives the exact steepness.',
      caption: 'Slope m = Δy / Δx tells you how much y changes for every +1 step in x.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Coordinate grid showing rise over run triangle along a sloped line" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <linearGradient id="line-a2p1" x1="0" y1="1" x2="1" y2="0">
      <stop offset="0%" stop-color="#38BDF8"/>
      <stop offset="100%" stop-color="#34D399"/>
    </linearGradient>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>
  <!-- Grid -->
  <g stroke="#1E293B" stroke-width="1">
    <line x1="40" y1="20" x2="40" y2="160"/><line x1="100" y1="20" x2="100" y2="160"/><line x1="160" y1="20" x2="160" y2="160"/><line x1="220" y1="20" x2="220" y2="160"/><line x1="280" y1="20" x2="280" y2="160"/>
    <line x1="20" y1="40" x2="300" y2="40"/><line x1="20" y1="80" x2="300" y2="80"/><line x1="20" y1="120" x2="300" y2="120"/><line x1="20" y1="160" x2="300" y2="160"/>
  </g>
  <!-- Rise/Run Triangle -->
  <polygon points="100,120 220,120 220,60" fill="#38BDF8" fill-opacity="0.14"/>
  <line x1="100" y1="120" x2="220" y2="120" stroke="#F59E0B" stroke-width="2.5" stroke-dasharray="5 3"/>
  <line x1="220" y1="120" x2="220" y2="60" stroke="#34D399" stroke-width="2.5" stroke-dasharray="5 3"/>
  <!-- Main Line -->
  <line x1="40" y1="150" x2="280" y2="30" stroke="url(#line-a2p1)" stroke-width="3.5" stroke-linecap="round"/>
  <circle cx="100" cy="120" r="5" fill="#F8FAFC" stroke="#38BDF8" stroke-width="2"/>
  <circle cx="220" cy="60" r="5" fill="#F8FAFC" stroke="#34D399" stroke-width="2"/>
  <text x="160" y="137" text-anchor="middle" fill="#F59E0B" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Run (Δx = +2)</text>
  <text x="262" y="94" text-anchor="middle" fill="#34D399" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Rise (+1)</text>
  <rect x="18" y="12" width="132" height="24" rx="7" fill="#141B33" stroke="#38BDF8" stroke-width="1.2"/>
  <text x="84" y="28" text-anchor="middle" fill="#38BDF8" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Slope m = Rise / Run</text>
</svg>`
    },
    {
      title: 'The Starting Anchor b',
      text: 'Where does your journey begin before you take a single step forward? That starting height on the vertical y-axis (where x = 0) is the y-intercept b!',
      caption: 'In y = mx + b, b sets the vertical starting point while m sets the steady rate of change.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Two parallel lines with different y-intercepts" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <rect width="320" height="180" fill="#0B1020"/>
  <!-- Axes -->
  <line x1="70" y1="18" x2="70" y2="162" stroke="#64748B" stroke-width="1.8"/>
  <line x1="30" y1="142" x2="296" y2="142" stroke="#64748B" stroke-width="1.8"/>
  <text x="60" y="28" fill="#94A3B8" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">y</text>
  <text x="288" y="156" fill="#94A3B8" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">x</text>
  <!-- Line 1: b = 0 -->
  <line x1="70" y1="142" x2="260" y2="78" stroke="#38BDF8" stroke-width="2.5" stroke-dasharray="6 4"/>
  <circle cx="70" cy="142" r="5" fill="#38BDF8"/>
  <!-- Line 2: b = +4 -->
  <line x1="70" y1="92" x2="260" y2="28" stroke="#34D399" stroke-width="3.5" stroke-linecap="round"/>
  <circle cx="70" cy="92" r="6" fill="#F59E0B" stroke="#F8FAFC" stroke-width="1.8"/>
  <rect x="86" y="74" width="96" height="22" rx="6" fill="#141B33" stroke="#F59E0B" stroke-width="1.2"/>
  <text x="134" y="89" text-anchor="middle" fill="#F59E0B" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Anchor (0, b)</text>
  <text x="236" y="24" text-anchor="middle" fill="#34D399" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">y = mx + b</text>
  <text x="236" y="102" text-anchor="middle" fill="#38BDF8" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">y = mx (b = 0)</text>
</svg>`
    },
    {
      title: 'Positive, Negative & Zero',
      text: 'Read every graph from left to right just like a comic! Climbing uphill means positive slope, sliding downhill means negative slope, and cruising completely flat means slope zero.',
      caption: 'Positive slopes rise right, negative slopes fall right, and horizontal lines have m = 0.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Three slope cards showing positive, zero, and negative slopes" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <rect width="320" height="180" fill="#0B1020"/>
  <!-- Card 1: Positive -->
  <rect x="14" y="24" width="90" height="132" rx="12" fill="#141B33" stroke="#34D399" stroke-width="1.4"/>
  <line x1="30" y1="112" x2="88" y2="54" stroke="#34D399" stroke-width="3.5" stroke-linecap="round"/>
  <text x="59" y="42" text-anchor="middle" fill="#34D399" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">m &gt; 0</text>
  <text x="59" y="142" text-anchor="middle" fill="#E2E8F0" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Climbing Up</text>
  <!-- Card 2: Zero -->
  <rect x="115" y="24" width="90" height="132" rx="12" fill="#141B33" stroke="#38BDF8" stroke-width="1.4"/>
  <line x1="130" y1="84" x2="190" y2="84" stroke="#38BDF8" stroke-width="3.5" stroke-linecap="round"/>
  <text x="160" y="42" text-anchor="middle" fill="#38BDF8" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">m = 0</text>
  <text x="160" y="142" text-anchor="middle" fill="#E2E8F0" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Flat Cruise</text>
  <!-- Card 3: Negative -->
  <rect x="216" y="24" width="90" height="132" rx="12" fill="#141B33" stroke="#F472B6" stroke-width="1.4"/>
  <line x1="232" y1="54" x2="290" y2="112" stroke="#F472B6" stroke-width="3.5" stroke-linecap="round"/>
  <text x="261" y="42" text-anchor="middle" fill="#F472B6" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">m &lt; 0</text>
  <text x="261" y="142" text-anchor="middle" fill="#E2E8F0" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Gliding Down</text>
</svg>`
    }
  ],

  3: [
    {
      title: 'Two Stories, One Map',
      text: 'A system of equations puts two separate linear rules on the exact same grid — like two spacecraft cruising on different flight plans or two bike-rental plans competing for the best deal!',
      caption: 'Each line holds every (x, y) pair that makes its own rule true.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Two colored linear paths crossing on a coordinate grid" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <rect width="320" height="180" fill="#0B1020"/>
  <g stroke="#1E293B" stroke-width="1">
    <line x1="60" y1="20" x2="60" y2="160"/><line x1="120" y1="20" x2="120" y2="160"/><line x1="180" y1="20" x2="180" y2="160"/><line x1="240" y1="20" x2="240" y2="160"/>
    <line x1="24" y1="50" x2="296" y2="50"/><line x1="24" y1="90" x2="296" y2="90"/><line x1="24" y1="130" x2="296" y2="130"/>
  </g>
  <line x1="36" y1="146" x2="284" y2="42" stroke="#38BDF8" stroke-width="3.5" stroke-linecap="round"/>
  <line x1="36" y1="42" x2="284" y2="138" stroke="#34D399" stroke-width="3.5" stroke-linecap="round"/>
  <circle cx="165" cy="92" r="8" fill="#F59E0B" fill-opacity="0.28"/>
  <circle cx="165" cy="92" r="4.5" fill="#F59E0B" stroke="#F8FAFC" stroke-width="1.6"/>
  <rect x="18" y="12" width="110" height="22" rx="6" fill="#141B33" stroke="#38BDF8" stroke-width="1.2"/>
  <text x="73" y="27" text-anchor="middle" fill="#38BDF8" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Path A: y = m₁x + b₁</text>
  <rect x="192" y="12" width="110" height="22" rx="6" fill="#141B33" stroke="#34D399" stroke-width="1.2"/>
  <text x="247" y="27" text-anchor="middle" fill="#34D399" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Path B: y = m₂x + b₂</text>
</svg>`
    },
    {
      title: 'The Golden Rendezvous',
      text: 'The exact spot where both lines cross is the solution (x, y) — the one magical coordinate that satisfies BOTH equations at the exact same moment!',
      caption: 'At the intersection point, both equations produce the exact same y for the same x.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Zoomed intersection point glowing where two lines meet" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <radialGradient id="glow-a3p2" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#F59E0B" stop-opacity="0.55"/>
      <stop offset="100%" stop-color="#F59E0B" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>
  <circle cx="160" cy="90" r="44" fill="url(#glow-a3p2)"/>
  <line x1="40" y1="150" x2="280" y2="30" stroke="#38BDF8" stroke-width="3.5"/>
  <line x1="40" y1="45" x2="280" y2="135" stroke="#34D399" stroke-width="3.5"/>
  <circle cx="160" cy="90" r="7" fill="#F59E0B" stroke="#F8FAFC" stroke-width="2"/>
  <rect x="92" y="136" width="136" height="28" rx="8" fill="#141B33" stroke="#F59E0B" stroke-width="1.3"/>
  <text x="160" y="154" text-anchor="middle" fill="#F59E0B" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Shared Solution (x, y)</text>
</svg>`
    },
    {
      title: 'One, Zero, or Infinite!',
      text: 'Different slopes always cross at 1 unique point. Identical slopes with different starts run parallel forever (0 solutions). Identical slope AND identical start overlap completely (infinite solutions)!',
      caption: 'Comparing slopes and intercepts immediately tells you how many solutions a linear system has.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Three cases of linear systems: one, zero, and infinite solutions" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <rect width="320" height="180" fill="#0B1020"/>
  <!-- 1 Solution -->
  <rect x="14" y="22" width="90" height="136" rx="12" fill="#141B33" stroke="#34D399" stroke-width="1.3"/>
  <line x1="28" y1="108" x2="90" y2="56" stroke="#38BDF8" stroke-width="2.6"/>
  <line x1="28" y1="58" x2="90" y2="106" stroke="#34D399" stroke-width="2.6"/>
  <circle cx="59" cy="82" r="4.5" fill="#F59E0B"/>
  <text x="59" y="42" text-anchor="middle" fill="#34D399" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">1 Solution</text>
  <text x="59" y="142" text-anchor="middle" fill="#94A3B8" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Crossing</text>
  <!-- 0 Solutions -->
  <rect x="115" y="22" width="90" height="136" rx="12" fill="#141B33" stroke="#F472B6" stroke-width="1.3"/>
  <line x1="129" y1="98" x2="191" y2="52" stroke="#38BDF8" stroke-width="2.6"/>
  <line x1="129" y1="118" x2="191" y2="72" stroke="#F472B6" stroke-width="2.6"/>
  <text x="160" y="42" text-anchor="middle" fill="#F472B6" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">0 Solutions</text>
  <text x="160" y="142" text-anchor="middle" fill="#94A3B8" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Parallel</text>
  <!-- Infinite -->
  <rect x="216" y="22" width="90" height="136" rx="12" fill="#141B33" stroke="#A78BFA" stroke-width="1.3"/>
  <line x1="230" y1="108" x2="292" y2="56" stroke="#A78BFA" stroke-width="5.5" stroke-opacity="0.45"/>
  <line x1="230" y1="108" x2="292" y2="56" stroke="#38BDF8" stroke-width="2" stroke-dasharray="5 3"/>
  <text x="261" y="42" text-anchor="middle" fill="#A78BFA" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">Infinite</text>
  <text x="261" y="142" text-anchor="middle" fill="#94A3B8" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Same Line</text>
</svg>`
    }
  ],

  4: [
    {
      title: 'Boundaries & Shaded Zones',
      text: 'Real-world engineering rarely demands one single exact number — usually you need "at least 20 watts" or "no more than 500 kg." Inequalities carve the plane into a whole glowing Safe Zone!',
      caption: 'A linear inequality shades an entire half-plane of valid solutions instead of a single thin line.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Shaded safe zone above a boundary line on a coordinate grid" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <linearGradient id="zone-a4p1" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#34D399" stop-opacity="0.34"/>
      <stop offset="100%" stop-color="#38BDF8" stop-opacity="0.12"/>
    </linearGradient>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>
  <polygon points="30,20 290,20 290,45 30,155" fill="url(#zone-a4p1)"/>
  <line x1="30" y1="155" x2="290" y2="45" stroke="#34D399" stroke-width="3.2" stroke-linecap="round"/>
  <circle cx="110" cy="70" r="5" fill="#34D399" stroke="#F8FAFC" stroke-width="1.5"/>
  <circle cx="210" cy="128" r="5" fill="#F472B6" stroke="#F8FAFC" stroke-width="1.5"/>
  <rect x="64" y="34" width="128" height="24" rx="7" fill="#141B33" stroke="#34D399" stroke-width="1.2"/>
  <text x="128" y="50" text-anchor="middle" fill="#34D399" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Safe Zone: y ≥ mx + b</text>
  <text x="234" y="148" text-anchor="middle" fill="#F472B6" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Outside</text>
</svg>`
    },
    {
      title: 'Solid vs. Dashed Borders',
      text: 'Look closely at the fence! A solid line (≤ or ≥) means points right ON the border are welcome inside the club. A dashed line (< or >) means you can get super close, but the border itself stays out!',
      caption: 'Solid boundary includes equality (≤, ≥); dashed boundary strictly excludes it (<, >).',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Comparison of solid inclusive boundary and dashed strict boundary" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <rect width="320" height="180" fill="#0B1020"/>
  <!-- Left: Solid -->
  <rect x="16" y="20" width="136" height="140" rx="12" fill="#141B33" stroke="#34D399" stroke-width="1.3"/>
  <polygon points="30,132 138,62 30,62" fill="#34D399" fill-opacity="0.22"/>
  <line x1="30" y1="132" x2="138" y2="62" stroke="#34D399" stroke-width="3.5"/>
  <circle cx="84" cy="97" r="5" fill="#34D399" stroke="#F8FAFC" stroke-width="1.5"/>
  <text x="84" y="42" text-anchor="middle" fill="#34D399" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">Solid (≤ or ≥)</text>
  <text x="84" y="148" text-anchor="middle" fill="#E2E8F0" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Border Included</text>
  <!-- Right: Dashed -->
  <rect x="168" y="20" width="136" height="140" rx="12" fill="#141B33" stroke="#38BDF8" stroke-width="1.3"/>
  <polygon points="182,132 290,62 182,62" fill="#38BDF8" fill-opacity="0.22"/>
  <line x1="182" y1="132" x2="290" y2="62" stroke="#38BDF8" stroke-width="3" stroke-dasharray="7 5"/>
  <circle cx="236" cy="97" r="5" fill="#0B1020" stroke="#38BDF8" stroke-width="2"/>
  <text x="236" y="42" text-anchor="middle" fill="#38BDF8" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">Dashed (&lt; or &gt;)</text>
  <text x="236" y="148" text-anchor="middle" fill="#E2E8F0" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Border Excluded</text>
</svg>`
    },
    {
      title: 'The Negative-Flip Reflex',
      text: 'Compare 2 and 5: clearly 2 < 5. Now multiply BOTH sides by −1! On the number line, −2 sits to the RIGHT of −5, so −2 > −5. Multiplying or dividing by a negative mirrors the number line and flips the sign!',
      caption: 'Multiplying or dividing an inequality by a negative number reverses the inequality direction.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Number line mirror showing 2 less than 5 flipping to negative 2 greater than negative 5" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <rect width="320" height="180" fill="#0B1020"/>
  <line x1="24" y1="96" x2="296" y2="96" stroke="#64748B" stroke-width="2"/>
  <line x1="160" y1="86" x2="160" y2="106" stroke="#E2E8F0" stroke-width="2"/>
  <text x="160" y="122" text-anchor="middle" fill="#94A3B8" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">0</text>
  <!-- Positive points -->
  <circle cx="204" cy="96" r="6" fill="#38BDF8"/>
  <text x="204" y="122" text-anchor="middle" fill="#38BDF8" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">+2</text>
  <circle cx="268" cy="96" r="6" fill="#34D399"/>
  <text x="268" y="122" text-anchor="middle" fill="#34D399" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">+5</text>
  <!-- Negative points -->
  <circle cx="116" cy="96" r="6" fill="#38BDF8"/>
  <text x="116" y="122" text-anchor="middle" fill="#38BDF8" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">-2</text>
  <circle cx="52" cy="96" r="6" fill="#34D399"/>
  <text x="52" y="122" text-anchor="middle" fill="#34D399" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">-5</text>
  <!-- Mirror Arcs -->
  <path d="M 204 82 Q 160 44 116 82" fill="none" stroke="#F59E0B" stroke-width="2" stroke-dasharray="4 3"/>
  <path d="M 268 82 Q 160 22 52 82" fill="none" stroke="#F472B6" stroke-width="2" stroke-dasharray="4 3"/>
  <rect x="26" y="138" width="122" height="26" rx="7" fill="#141B33" stroke="#F472B6" stroke-width="1.2"/>
  <text x="87" y="155" text-anchor="middle" fill="#F472B6" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">-2 &gt; -5 (Flipped!)</text>
  <rect x="172" y="138" width="122" height="26" rx="7" fill="#141B33" stroke="#34D399" stroke-width="1.2"/>
  <text x="233" y="155" text-anchor="middle" fill="#34D399" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">2 &lt; 5 (Original)</text>
</svg>`
    }
  ],

  5: [
    {
      title: 'The Input–Output Machine',
      text: 'A function f(x) is a reliable cosmic machine! Drop an input x into the top hopper, let the internal rule transform it, and catch the single predictable output f(x) at the bottom.',
      caption: 'f(x) is read "f of x" — it names the machine f and the input x, never f multiplied by x!',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Function machine taking input x=4 through rule 2x+1 to output 9" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <linearGradient id="mach-a5p1" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#A78BFA"/>
      <stop offset="100%" stop-color="#6366F1"/>
    </linearGradient>
    <marker id="arr-a5p1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#38BDF8"/>
    </marker>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>
  <!-- Input -->
  <rect x="20" y="68" width="66" height="44" rx="10" fill="#141B33" stroke="#38BDF8" stroke-width="1.5"/>
  <text x="53" y="86" text-anchor="middle" fill="#94A3B8" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">INPUT</text>
  <text x="53" y="103" text-anchor="middle" fill="#38BDF8" font-size="14" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">x = 4</text>
  <line x1="88" y1="90" x2="110" y2="90" stroke="#38BDF8" stroke-width="2.5" marker-end="url(#arr-a5p1)"/>
  <!-- Machine -->
  <rect x="114" y="48" width="92" height="84" rx="14" fill="url(#mach-a5p1)"/>
  <text x="160" y="80" text-anchor="middle" fill="#0B1020" font-size="12" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">f(x)</text>
  <text x="160" y="102" text-anchor="middle" fill="#F8FAFC" font-size="14" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">2x + 1</text>
  <line x1="208" y1="90" x2="230" y2="90" stroke="#34D399" stroke-width="2.5" marker-end="url(#arr-a5p1)"/>
  <!-- Output -->
  <rect x="234" y="68" width="66" height="44" rx="10" fill="#141B33" stroke="#34D399" stroke-width="1.5"/>
  <text x="267" y="86" text-anchor="middle" fill="#94A3B8" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">OUTPUT</text>
  <text x="267" y="103" text-anchor="middle" fill="#34D399" font-size="14" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">f(4) = 9</text>
  <text x="160" y="158" text-anchor="middle" fill="#CBD5E1" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">One Input → One Predictable Output</text>
</svg>`
    },
    {
      title: 'The Vertical Line Laser',
      text: 'How do you spot a true function on a graph? Sweep a glowing vertical laser across the x-axis! If the laser hits the curve at MOST once everywhere, every input has one loyal output — it passes!',
      caption: 'If any vertical line crosses a graph twice, one input tries to give two outputs — not a function.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Vertical line test comparing a valid wave function and a failing circle" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <rect width="320" height="180" fill="#0B1020"/>
  <!-- Left: Passes -->
  <rect x="16" y="18" width="136" height="144" rx="12" fill="#141B33" stroke="#34D399" stroke-width="1.3"/>
  <path d="M 30 112 Q 56 54 84 94 T 138 68" fill="none" stroke="#38BDF8" stroke-width="3" stroke-linecap="round"/>
  <line x1="84" y1="42" x2="84" y2="136" stroke="#34D399" stroke-width="1.8" stroke-dasharray="4 3"/>
  <circle cx="84" cy="94" r="5" fill="#34D399" stroke="#F8FAFC" stroke-width="1.5"/>
  <text x="84" y="34" text-anchor="middle" fill="#34D399" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">1 Hit: Function!</text>
  <!-- Right: Fails -->
  <rect x="168" y="18" width="136" height="144" rx="12" fill="#141B33" stroke="#F472B6" stroke-width="1.3"/>
  <circle cx="236" cy="92" r="34" fill="none" stroke="#A78BFA" stroke-width="3"/>
  <line x1="236" y1="42" x2="236" y2="138" stroke="#F472B6" stroke-width="1.8" stroke-dasharray="4 3"/>
  <circle cx="236" cy="58" r="5" fill="#F472B6" stroke="#F8FAFC" stroke-width="1.5"/>
  <circle cx="236" cy="126" r="5" fill="#F472B6" stroke="#F8FAFC" stroke-width="1.5"/>
  <text x="236" y="34" text-anchor="middle" fill="#F472B6" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">2 Hits: Not Function</text>
</svg>`
    },
    {
      title: 'Domain & Range Territory',
      text: 'Domain is the complete set of allowed inputs (x-values) your machine can safely accept without crashing. Range is the set of all possible outputs (y-values) it can produce!',
      caption: 'Domain = allowed x-inputs (left to right); Range = resulting y-outputs (bottom to top).',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Graph highlighting horizontal domain span and vertical range span" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <rect width="320" height="180" fill="#0B1020"/>
  <!-- Axes -->
  <line x1="56" y1="20" x2="56" y2="146" stroke="#64748B" stroke-width="1.6"/>
  <line x1="40" y1="136" x2="296" y2="136" stroke="#64748B" stroke-width="1.6"/>
  <!-- Highlighted Range bar -->
  <rect x="48" y="46" width="14" height="90" rx="4" fill="#34D399" fill-opacity="0.35"/>
  <!-- Highlighted Domain bar -->
  <rect x="56" y="130" width="210" height="12" rx="4" fill="#38BDF8" fill-opacity="0.35"/>
  <!-- Curve sqrt(x) -->
  <path d="M 56 136 Q 94 74 266 48" fill="none" stroke="#A78BFA" stroke-width="3.5" stroke-linecap="round"/>
  <circle cx="56" cy="136" r="5" fill="#F59E0B" stroke="#F8FAFC" stroke-width="1.5"/>
  <text x="166" y="164" text-anchor="middle" fill="#38BDF8" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">Domain: x ≥ 0 (Inputs)</text>
  <rect x="86" y="18" width="150" height="24" rx="7" fill="#141B33" stroke="#34D399" stroke-width="1.2"/>
  <text x="161" y="34" text-anchor="middle" fill="#34D399" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Range: y ≥ 0 (Outputs)</text>
</svg>`
    }
  ],

  6: [
    {
      title: 'Meet the Parabola',
      text: 'Multiply x by itself (x²) and straight lines suddenly bend into graceful U-shaped curves called parabolas! Every tossed basketball, water fountain arc, and satellite dish follows this exact quadratic geometry.',
      caption: 'Squaring x turns a constant rate into a steadily accelerating curve with a dramatic turning point.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Glowing purple parabola with vertex and axis of symmetry" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <rect width="320" height="180" fill="#0B1020"/>
  <!-- Axis of symmetry -->
  <line x1="160" y1="20" x2="160" y2="162" stroke="#F59E0B" stroke-width="1.6" stroke-dasharray="5 4"/>
  <line x1="36" y1="142" x2="284" y2="142" stroke="#475569" stroke-width="1.5"/>
  <!-- Parabola -->
  <path d="M 70 30 Q 160 248 250 30" fill="none" stroke="#A78BFA" stroke-width="3.6" stroke-linecap="round"/>
  <circle cx="160" cy="139" r="6" fill="#F59E0B" stroke="#F8FAFC" stroke-width="2"/>
  <rect x="18" y="14" width="114" height="24" rx="7" fill="#141B33" stroke="#A78BFA" stroke-width="1.2"/>
  <text x="75" y="30" text-anchor="middle" fill="#A78BFA" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">y = a(x - h)² + k</text>
  <rect x="188" y="138" width="114" height="24" rx="7" fill="#141B33" stroke="#F59E0B" stroke-width="1.2"/>
  <text x="245" y="154" text-anchor="middle" fill="#F59E0B" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Vertex (h, k)</text>
</svg>`
    },
    {
      title: 'Sculpting with a, h, and k',
      text: 'In vertex form y = a(x − h)² + k, each dial has one crystal-clear job: (h, k) glides the vertex anywhere on the map, while a flips the bowl up or down and squeezes it narrow or wide!',
      caption: 'a > 0 opens upward (valley minimum); a < 0 opens downward (mountain peak maximum).',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Upward narrow parabola compared with downward wide parabola" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <rect width="320" height="180" fill="#0B1020"/>
  <!-- Left: a > 0 -->
  <rect x="16" y="18" width="136" height="144" rx="12" fill="#141B33" stroke="#38BDF8" stroke-width="1.3"/>
  <path d="M 48 46 Q 84 196 120 46" fill="none" stroke="#38BDF8" stroke-width="3.2"/>
  <circle cx="84" cy="121" r="5" fill="#F59E0B"/>
  <text x="84" y="36" text-anchor="middle" fill="#38BDF8" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">a &gt; 0 (Smile)</text>
  <text x="84" y="148" text-anchor="middle" fill="#94A3B8" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Minimum Valley</text>
  <!-- Right: a < 0 -->
  <rect x="168" y="18" width="136" height="144" rx="12" fill="#141B33" stroke="#F472B6" stroke-width="1.3"/>
  <path d="M 184 128 Q 236 16 288 128" fill="none" stroke="#F472B6" stroke-width="3.2"/>
  <circle cx="236" cy="72" r="5" fill="#F59E0B"/>
  <text x="236" y="36" text-anchor="middle" fill="#F472B6" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">a &lt; 0 (Arch)</text>
  <text x="236" y="148" text-anchor="middle" fill="#94A3B8" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Maximum Peak</text>
</svg>`
    },
    {
      title: 'Perfect Mirror Symmetry',
      text: 'Every parabola is perfectly symmetric around the vertical mirror line x = h. Step 2 units right of the vertex and you hit the exact same height as stepping 2 units left!',
      caption: 'Mirror symmetry lets you predict half of any parabola instantly from the other half.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Symmetric mirror points on opposite sides of a parabola axis" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <rect width="320" height="180" fill="#0B1020"/>
  <line x1="160" y1="18" x2="160" y2="164" stroke="#F59E0B" stroke-width="2" stroke-dasharray="5 4"/>
  <path d="M 60 144 Q 160 -26 260 144" fill="none" stroke="#A78BFA" stroke-width="3.5" stroke-linecap="round"/>
  <!-- Mirror Pair -->
  <line x1="100" y1="92" x2="220" y2="92" stroke="#34D399" stroke-width="1.6" stroke-dasharray="4 3"/>
  <circle cx="100" cy="92" r="5.5" fill="#34D399" stroke="#F8FAFC" stroke-width="1.5"/>
  <circle cx="220" cy="92" r="5.5" fill="#34D399" stroke="#F8FAFC" stroke-width="1.5"/>
  <circle cx="160" cy="59" r="6" fill="#F59E0B" stroke="#F8FAFC" stroke-width="1.8"/>
  <text x="130" y="84" text-anchor="middle" fill="#34D399" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">-d</text>
  <text x="190" y="84" text-anchor="middle" fill="#34D399" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">+d</text>
  <rect x="84" y="142" width="152" height="24" rx="7" fill="#141B33" stroke="#F59E0B" stroke-width="1.2"/>
  <text x="160" y="158" text-anchor="middle" fill="#F59E0B" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Mirror Axis: x = h</text>
</svg>`
    }
  ],

  7: [
    {
      title: 'Where the Curve Meets Ground',
      text: 'The roots (or zeros) of a quadratic are the exact x-values where the parabola touches ground level (y = 0) — like the launch pad and landing spot of a bridge arch or water jet!',
      caption: 'Roots are the x-intercepts where f(x) = 0.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Parabola crossing the x-axis at two glowing root points" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <rect width="320" height="180" fill="#0B1020"/>
  <!-- Ground x-axis -->
  <line x1="24" y1="112" x2="296" y2="112" stroke="#64748B" stroke-width="2"/>
  <text x="284" y="104" fill="#94A3B8" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">y = 0</text>
  <!-- Parabola -->
  <path d="M 68 38 Q 160 226 252 38" fill="none" stroke="#A78BFA" stroke-width="3.5" stroke-linecap="round"/>
  <!-- Roots -->
  <circle cx="110" cy="112" r="6.5" fill="#34D399" stroke="#F8FAFC" stroke-width="2"/>
  <circle cx="210" cy="112" r="6.5" fill="#34D399" stroke="#F8FAFC" stroke-width="2"/>
  <rect x="64" y="132" width="84" height="24" rx="7" fill="#141B33" stroke="#34D399" stroke-width="1.2"/>
  <text x="106" y="148" text-anchor="middle" fill="#34D399" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Root x = r₁</text>
  <rect x="172" y="132" width="84" height="24" rx="7" fill="#141B33" stroke="#34D399" stroke-width="1.2"/>
  <text x="214" y="148" text-anchor="middle" fill="#34D399" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Root x = r₂</text>
</svg>`
    },
    {
      title: 'The Zero-Product Superpower',
      text: 'If two mystery numbers multiply to give ZERO, at least one of them MUST be zero! Factoring x² − 5x + 6 into (x − 2)(x − 3) = 0 instantly reveals both roots: x = 2 and x = 3!',
      caption: 'Factoring turns one tricky quadratic into two friendly mini-equations.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Factored quadratic splitting into two zero-product boxes" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <rect width="320" height="180" fill="#0B1020"/>
  <rect x="64" y="18" width="192" height="32" rx="9" fill="#141B33" stroke="#A78BFA" stroke-width="1.4"/>
  <text x="160" y="39" text-anchor="middle" fill="#E2E8F0" font-size="13" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">(x - 2)(x - 3) = 0</text>
  <!-- Branch Lines -->
  <line x1="126" y1="50" x2="86" y2="84" stroke="#38BDF8" stroke-width="2"/>
  <line x1="194" y1="50" x2="234" y2="84" stroke="#34D399" stroke-width="2"/>
  <!-- Left Factor -->
  <rect x="24" y="86" width="124" height="72" rx="12" fill="#141B33" stroke="#38BDF8" stroke-width="1.4"/>
  <text x="86" y="114" text-anchor="middle" fill="#94A3B8" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">x - 2 = 0</text>
  <text x="86" y="140" text-anchor="middle" fill="#38BDF8" font-size="16" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">x = 2</text>
  <!-- Right Factor -->
  <rect x="172" y="86" width="124" height="72" rx="12" fill="#141B33" stroke="#34D399" stroke-width="1.4"/>
  <text x="234" y="114" text-anchor="middle" fill="#94A3B8" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">x - 3 = 0</text>
  <text x="234" y="140" text-anchor="middle" fill="#34D399" font-size="16" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">x = 3</text>
</svg>`
    },
    {
      title: 'The Discriminant Detector',
      text: 'Inside the Quadratic Formula sits a built-in root scanner: Δ = b² − 4ac! Positive means 2 real crossings, zero means the vertex gently kisses the x-axis once, and negative means the curve floats cleanly above or below!',
      caption: 'b² − 4ac predicts whether a parabola has 2, 1, or 0 real x-intercepts before you even solve.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Three parabolas illustrating positive, zero, and negative discriminant" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <rect width="320" height="180" fill="#0B1020"/>
  <!-- 2 Roots -->
  <rect x="14" y="20" width="90" height="140" rx="12" fill="#141B33" stroke="#34D399" stroke-width="1.3"/>
  <line x1="24" y1="106" x2="94" y2="106" stroke="#475569" stroke-width="1.5"/>
  <path d="M 30 56 Q 59 156 88 56" fill="none" stroke="#34D399" stroke-width="2.6"/>
  <circle cx="46" cy="106" r="3.5" fill="#F59E0B"/><circle cx="72" cy="106" r="3.5" fill="#F59E0B"/>
  <text x="59" y="38" text-anchor="middle" fill="#34D399" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">Δ &gt; 0</text>
  <text x="59" y="146" text-anchor="middle" fill="#E2E8F0" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">2 Real Roots</text>
  <!-- 1 Root -->
  <rect x="115" y="20" width="90" height="140" rx="12" fill="#141B33" stroke="#38BDF8" stroke-width="1.3"/>
  <line x1="125" y1="106" x2="195" y2="106" stroke="#475569" stroke-width="1.5"/>
  <path d="M 131 54 Q 160 158 189 54" fill="none" stroke="#38BDF8" stroke-width="2.6"/>
  <circle cx="160" cy="106" r="4" fill="#F59E0B"/>
  <text x="160" y="38" text-anchor="middle" fill="#38BDF8" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">Δ = 0</text>
  <text x="160" y="146" text-anchor="middle" fill="#E2E8F0" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">1 Touch Root</text>
  <!-- 0 Real Roots -->
  <rect x="216" y="20" width="90" height="140" rx="12" fill="#141B33" stroke="#F472B6" stroke-width="1.3"/>
  <line x1="226" y1="118" x2="296" y2="118" stroke="#475569" stroke-width="1.5"/>
  <path d="M 232 48 Q 261 132 290 48" fill="none" stroke="#F472B6" stroke-width="2.6"/>
  <text x="261" y="38" text-anchor="middle" fill="#F472B6" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">Δ &lt; 0</text>
  <text x="261" y="146" text-anchor="middle" fill="#E2E8F0" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">0 Real Roots</text>
</svg>`
    }
  ],

  8: [
    {
      title: 'Adding vs. Multiplying',
      text: 'Linear growth adds the same fixed step every round (+2, +2, +2). Exponential growth MULTIPLIES by a steady factor every round (×2, ×2, ×2) — starting quietly before skyrocketing like a rocket!',
      caption: 'Repeated multiplication in y = a · b^x eventually overtakes any straight linear line.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Exponential curve surging upward past a steady linear line" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <rect width="320" height="180" fill="#0B1020"/>
  <line x1="40" y1="18" x2="40" y2="152" stroke="#64748B" stroke-width="1.6"/>
  <line x1="28" y1="146" x2="296" y2="146" stroke="#64748B" stroke-width="1.6"/>
  <!-- Linear line -->
  <line x1="40" y1="134" x2="284" y2="86" stroke="#38BDF8" stroke-width="2.6" stroke-dasharray="6 4"/>
  <!-- Exponential curve -->
  <path d="M 40 140 C 120 138 196 124 268 24" fill="none" stroke="#F59E0B" stroke-width="3.6" stroke-linecap="round"/>
  <rect x="56" y="20" width="124" height="24" rx="7" fill="#141B33" stroke="#F59E0B" stroke-width="1.2"/>
  <text x="118" y="36" text-anchor="middle" fill="#F59E0B" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Exponential: ×2</text>
  <rect x="176" y="106" width="112" height="24" rx="7" fill="#141B33" stroke="#38BDF8" stroke-width="1.2"/>
  <text x="232" y="122" text-anchor="middle" fill="#38BDF8" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Linear: +2</text>
</svg>`
    },
    {
      title: 'The Growth Factor b',
      text: 'In y = a · b^x, a is your starting colony size at x = 0. When the base b is greater than 1, the colony grows! When b sits between 0 and 1 (like 0.5), it gently shrinks toward zero without ever crossing below it.',
      caption: 'b > 1 means exponential growth; 0 < b < 1 means exponential decay approaching a horizontal asymptote.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Growth curve for b greater than 1 and decay curve for b between 0 and 1" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <rect width="320" height="180" fill="#0B1020"/>
  <!-- Asymptote -->
  <line x1="26" y1="142" x2="294" y2="142" stroke="#64748B" stroke-width="1.4" stroke-dasharray="4 4"/>
  <!-- Growth -->
  <path d="M 38 134 Q 112 128 152 30" fill="none" stroke="#34D399" stroke-width="3.4" stroke-linecap="round"/>
  <!-- Decay -->
  <path d="M 168 30 Q 208 128 282 136" fill="none" stroke="#F472B6" stroke-width="3.4" stroke-linecap="round"/>
  <rect x="24" y="16" width="118" height="24" rx="7" fill="#141B33" stroke="#34D399" stroke-width="1.2"/>
  <text x="83" y="32" text-anchor="middle" fill="#34D399" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">Growth (b &gt; 1)</text>
  <rect x="178" y="16" width="122" height="24" rx="7" fill="#141B33" stroke="#F472B6" stroke-width="1.2"/>
  <text x="239" y="32" text-anchor="middle" fill="#F472B6" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">Decay (0 &lt; b &lt; 1)</text>
  <text x="160" y="162" text-anchor="middle" fill="#94A3B8" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Horizontal Asymptote y = 0</text>
</svg>`
    },
    {
      title: 'The Power of Doubling Time',
      text: 'Fold a giant sheet of paper in half 10 times and it is 1,024 layers thick! Because every doubling multiplies EVERYTHING already built, compound interest, cell division, and viral sharing explode faster than intuition expects.',
      caption: 'Just 10 doublings turn 1 into 1,024 — small percentages compound dramatically over time!',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Bar chart showing doubling tower 1, 2, 4, 8, 16, 32, 64" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <linearGradient id="bar-a8p3" x1="0" y1="1" x2="0" y2="0">
      <stop offset="0%" stop-color="#38BDF8"/>
      <stop offset="100%" stop-color="#F59E0B"/>
    </linearGradient>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>
  <g fill="url(#bar-a8p3)">
    <rect x="34" y="140" width="26" height="6" rx="3"/>
    <rect x="72" y="136" width="26" height="10" rx="3"/>
    <rect x="110" y="128" width="26" height="18" rx="3"/>
    <rect x="148" y="114" width="26" height="32" rx="3"/>
    <rect x="186" y="86" width="26" height="60" rx="3"/>
    <rect x="224" y="34" width="26" height="112" rx="3"/>
  </g>
  <g fill="#E2E8F0" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700" text-anchor="middle">
    <text x="47" y="162">1</text><text x="85" y="162">2</text><text x="123" y="162">4</text>
    <text x="161" y="162">8</text><text x="199" y="162">16</text><text x="237" y="162">32</text>
  </g>
  <rect x="24" y="16" width="160" height="24" rx="7" fill="#141B33" stroke="#F59E0B" stroke-width="1.2"/>
  <text x="104" y="32" text-anchor="middle" fill="#F59E0B" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">2⁰ → 2¹ → 2² → 2⁵</text>
</svg>`
    }
  ],

  9: [
    {
      title: 'Logarithms Ask "What Exponent?"',
      text: 'A logarithm is simply the rewind button for exponents! When you see log₂(8), just ask: "2 to WHAT power gives 8?" Since 2³ = 8, the answer is cleanly 3!',
      caption: 'b^y = x and log_b(x) = y are the exact same relationship read forward and backward.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Loop connecting 2 to the power 3 equals 8 with log base 2 of 8 equals 3" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <rect width="320" height="180" fill="#0B1020"/>
  <rect x="24" y="34" width="118" height="48" rx="12" fill="#141B33" stroke="#F59E0B" stroke-width="1.5"/>
  <text x="83" y="64" text-anchor="middle" fill="#F59E0B" font-size="18" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">2³ = 8</text>
  <rect x="178" y="34" width="118" height="48" rx="12" fill="#141B33" stroke="#38BDF8" stroke-width="1.5"/>
  <text x="237" y="64" text-anchor="middle" fill="#38BDF8" font-size="16" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">log₂(8) = 3</text>
  <path d="M 146 48 Q 160 36 174 48" fill="none" stroke="#34D399" stroke-width="2.2"/>
  <path d="M 174 70 Q 160 82 146 70" fill="none" stroke="#A78BFA" stroke-width="2.2"/>
  <rect x="38" y="108" width="244" height="46" rx="12" fill="#141B33" stroke="#34D399" stroke-width="1.2"/>
  <text x="160" y="128" text-anchor="middle" fill="#34D399" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">Inverse Partners</text>
  <text x="160" y="145" text-anchor="middle" fill="#CBD5E1" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="600">A log always returns the EXPONENT!</text>
</svg>`
    },
    {
      title: 'Half-Life Clocks in Nature',
      text: 'Radioactive Carbon-14 atoms decay in predictable halving beats: after 1 half-life (5,730 years), 50% remains; after 2 half-lives, 25% remains. Logarithms let archaeologists read that atomic clock!',
      caption: 'Every half-life multiplies the remaining amount by ½ — logarithms solve for the exact elapsed time.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Half-life decay curve dropping from 100 percent to 50 percent to 25 percent to 12.5 percent" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <rect width="320" height="180" fill="#0B1020"/>
  <line x1="42" y1="24" x2="42" y2="148" stroke="#64748B" stroke-width="1.5"/>
  <line x1="36" y1="146" x2="294" y2="146" stroke="#64748B" stroke-width="1.5"/>
  <path d="M 42 36 Q 94 110 278 138" fill="none" stroke="#34D399" stroke-width="3.4" stroke-linecap="round"/>
  <!-- Half-life dots -->
  <circle cx="42" cy="36" r="5" fill="#F59E0B"/><text x="64" y="38" fill="#F59E0B" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">100%</text>
  <circle cx="110" cy="91" r="5" fill="#38BDF8"/><text x="132" y="86" fill="#38BDF8" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">50%</text>
  <circle cx="178" cy="118" r="5" fill="#A78BFA"/><text x="196" y="112" fill="#A78BFA" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">25%</text>
  <circle cx="246" cy="132" r="5" fill="#F472B6"/><text x="260" y="124" fill="#F472B6" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">12.5%</text>
  <text x="168" y="166" text-anchor="middle" fill="#94A3B8" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Elapsed Half-Lives (t / T½)</text>
</svg>`
    },
    {
      title: 'Taming Giant Scales',
      text: 'Earthquakes, sound decibels, and star brightness span millions of times in power! Logarithmic scales compress giant powers of 10 into tidy single steps (+1 on the Richter scale = 10× wave amplitude!).',
      caption: 'Logarithms turn giant multiplicative jumps (×10) into calm additive steps (+1).',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Logarithmic ruler compressing 1, 10, 100, 1000 into equal steps 0, 1, 2, 3" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <rect width="320" height="180" fill="#0B1020"/>
  <line x1="36" y1="92" x2="284" y2="92" stroke="#38BDF8" stroke-width="3" stroke-linecap="round"/>
  <g fill="#F59E0B">
    <circle cx="52" cy="92" r="6"/><circle cx="124" cy="92" r="6"/><circle cx="196" cy="92" r="6"/><circle cx="268" cy="92" r="6"/>
  </g>
  <g fill="#E2E8F0" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="800" text-anchor="middle">
    <text x="52" y="72">1</text><text x="124" y="72">10</text><text x="196" y="72">100</text><text x="268" y="72">1,000</text>
  </g>
  <g fill="#34D399" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="800" text-anchor="middle">
    <text x="52" y="118">log = 0</text><text x="124" y="118">log = 1</text><text x="196" y="118">log = 2</text><text x="268" y="118">log = 3</text>
  </g>
  <rect x="64" y="14" width="192" height="24" rx="7" fill="#141B33" stroke="#A78BFA" stroke-width="1.2"/>
  <text x="160" y="30" text-anchor="middle" fill="#A78BFA" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Every +1 Step = ×10 Power</text>
</svg>`
    }
  ],

  10: [
    {
      title: 'One Master Blueprint',
      text: 'Whether your parent curve is a V-shape |x|, a parabola x², or a wave sin(x), the EXACT same transformation studio controls all of them: g(x) = a · f(x − h) + k!',
      caption: 'Master one transformation blueprint and you can sculpt every function family in mathematics.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Master transformation equation g(x) = a f(x - h) + k with color-coded dials" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <rect width="320" height="180" fill="#0B1020"/>
  <rect x="28" y="36" width="264" height="52" rx="14" fill="#141B33" stroke="#38BDF8" stroke-width="1.5"/>
  <text x="160" y="69" text-anchor="middle" fill="#F8FAFC" font-size="19" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">g(x) = <tspan fill="#F472B6">a</tspan> · f(x - <tspan fill="#38BDF8">h</tspan>) + <tspan fill="#34D399">k</tspan></text>
  <!-- 3 Legend Pills -->
  <rect x="18" y="112" width="88" height="44" rx="10" fill="#141B33" stroke="#F472B6" stroke-width="1.2"/>
  <text x="62" y="131" text-anchor="middle" fill="#F472B6" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">a</text>
  <text x="62" y="147" text-anchor="middle" fill="#CBD5E1" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Stretch / Flip</text>
  <rect x="116" y="112" width="88" height="44" rx="10" fill="#141B33" stroke="#38BDF8" stroke-width="1.2"/>
  <text x="160" y="131" text-anchor="middle" fill="#38BDF8" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">h</text>
  <text x="160" y="147" text-anchor="middle" fill="#CBD5E1" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Left / Right</text>
  <rect x="214" y="112" width="88" height="44" rx="10" fill="#141B33" stroke="#34D399" stroke-width="1.2"/>
  <text x="258" y="131" text-anchor="middle" fill="#34D399" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">k</text>
  <text x="258" y="147" text-anchor="middle" fill="#CBD5E1" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Up / Down</text>
</svg>`
    },
    {
      title: 'Inside vs. Outside Shifts',
      text: 'Outside tweaks (+k) act right on the output height: +3 lifts the curve UP 3 units. Inside tweaks f(x − h) shift horizontally — and notice the minus sign: f(x − 3) moves RIGHT 3 because x = 3 now hits the old zero!',
      caption: 'Outside changes move vertically just as written; inside (x − h) shifts horizontally.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Parent curve shifted right by h and up by k" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <marker id="arr-a10p2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#F59E0B"/>
    </marker>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>
  <!-- Parent V curve -->
  <polyline points="56,74 106,134 156,74" fill="none" stroke="#64748B" stroke-width="2.5" stroke-dasharray="5 4"/>
  <!-- Shifted V curve -->
  <polyline points="154,32 204,92 254,32" fill="none" stroke="#34D399" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
  <!-- Shift Vector -->
  <line x1="106" y1="134" x2="200" y2="134" stroke="#38BDF8" stroke-width="2" marker-end="url(#arr-a10p2)"/>
  <line x1="204" y1="134" x2="204" y2="96" stroke="#34D399" stroke-width="2" marker-end="url(#arr-a10p2)"/>
  <text x="155" y="152" text-anchor="middle" fill="#38BDF8" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Right +h</text>
  <text x="234" y="118" text-anchor="middle" fill="#34D399" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Up +k</text>
</svg>`
    },
    {
      title: 'Stretch, Compress & Mirror',
      text: 'Dial |a| > 1 to stretch a curve tall and dramatic, dial 0 < |a| < 1 to flatten it gently, or flip a negative to reflect it upside-down across the horizontal mirror!',
      caption: 'Multiplying the output by a scales vertical amplitude and reflects across the x-axis when negative.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Wave stretched vertically and reflected across the x-axis" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <rect width="320" height="180" fill="#0B1020"/>
  <line x1="24" y1="90" x2="296" y2="90" stroke="#475569" stroke-width="1.5"/>
  <!-- Parent Wave -->
  <path d="M 36 90 Q 98 48 160 90 T 284 90" fill="none" stroke="#64748B" stroke-width="2" stroke-dasharray="5 4"/>
  <!-- Stretched Wave -->
  <path d="M 36 90 Q 98 16 160 90 T 284 90" fill="none" stroke="#38BDF8" stroke-width="3.2" stroke-linecap="round"/>
  <!-- Reflected Wave -->
  <path d="M 36 90 Q 98 164 160 90 T 284 90" fill="none" stroke="#F472B6" stroke-width="3.2" stroke-linecap="round"/>
  <rect x="20" y="14" width="120" height="22" rx="6" fill="#141B33" stroke="#38BDF8" stroke-width="1.2"/>
  <text x="80" y="29" text-anchor="middle" fill="#38BDF8" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">a = +2 (Stretch)</text>
  <rect x="180" y="144" width="120" height="22" rx="6" fill="#141B33" stroke="#F472B6" stroke-width="1.2"/>
  <text x="240" y="159" text-anchor="middle" fill="#F472B6" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">a = -2 (Flip)</text>
</svg>`
    }
  ]
};
