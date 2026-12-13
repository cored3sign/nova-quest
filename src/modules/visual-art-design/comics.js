/**
 * ATELIER — Visual Art & Spatial Design Visual Explainer Comics (Levels 1-10, 3 panels each)
 * Every SVG uses viewBox="0 0 320 180", night-studio palette tokens,
 * and globally unique <defs> IDs (-a{level}p{panel}) so SVGs never collide.
 */

export const ART_COMICS = {
  1: [
    {
      title: 'How Light Sculpts Form',
      text: 'A flat circle only looks like a round 3D sphere once light hits one side and rolls smoothly into shadow! Without light and value change, every 3D object flattens into a silhouette.',
      caption: 'Gradual light-to-dark shading turns a flat 2D shape into a convincing 3D form.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Comparison of a flat circle versus a lit 3D sphere" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <radialGradient id="sph-a1p1" cx="35%" cy="30%" r="68%">
      <stop offset="0%" stop-color="#FEF3C7"/>
      <stop offset="28%" stop-color="#FBBF24"/>
      <stop offset="68%" stop-color="#92400E"/>
      <stop offset="88%" stop-color="#1E293B"/>
      <stop offset="100%" stop-color="#475569"/>
    </radialGradient>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>
  <line x1="158" y1="20" x2="158" y2="162" stroke="#334155" stroke-width="1.2" stroke-dasharray="4 4"/>
  <!-- Left: Flat 2D Circle -->
  <circle cx="80" cy="94" r="42" fill="#64748B"/>
  <rect x="30" y="18" width="100" height="22" rx="7" fill="#141B33" stroke="#64748B" stroke-width="1"/>
  <text x="80" y="33" text-anchor="middle" fill="#CBD5E1" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Flat 2D Shape</text>
  <!-- Right: Lit 3D Sphere -->
  <circle cx="192" cy="38" r="10" fill="#FBBF24"/>
  <g stroke="#FBBF24" stroke-width="1.5" stroke-linecap="round" opacity="0.75">
    <line x1="204" y1="48" x2="218" y2="60"/>
    <line x1="207" y1="38" x2="222" y2="42"/>
    <line x1="196" y1="52" x2="204" y2="66"/>
  </g>
  <ellipse cx="262" cy="134" rx="44" ry="11" fill="#020617" opacity="0.85"/>
  <circle cx="242" cy="94" r="42" fill="url(#sph-a1p1)"/>
  <rect x="206" y="18" width="100" height="22" rx="7" fill="#141B33" stroke="#FBBF24" stroke-width="1.2"/>
  <text x="256" y="33" text-anchor="middle" fill="#FBBF24" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Lit 3D Form</text>
</svg>`
    },
    {
      title: 'The Five Parts of Shadow',
      text: 'Every lit curve reveals five zones: bright Highlight, smooth Halftone, darkest Core Shadow (where direct light stops), soft Reflected Light bouncing from the table, and a grounded Cast Shadow.',
      caption: 'Reflected light gently lifts the shadow edge so the darkest band is the core shadow.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Diagram labeling highlight, halftone, core shadow, reflected light, and cast shadow on a sphere" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <radialGradient id="sph-a1p2" cx="32%" cy="28%" r="72%">
      <stop offset="0%" stop-color="#FFFBEB"/>
      <stop offset="22%" stop-color="#FDE68A"/>
      <stop offset="52%" stop-color="#D97706"/>
      <stop offset="78%" stop-color="#0F172A"/>
      <stop offset="93%" stop-color="#334155"/>
      <stop offset="100%" stop-color="#475569"/>
    </radialGradient>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>
  <rect x="0" y="128" width="320" height="52" fill="#141B33"/>
  <ellipse cx="186" cy="138" rx="64" ry="14" fill="#020617" opacity="0.9"/>
  <circle cx="136" cy="92" r="46" fill="url(#sph-a1p2)"/>
  <!-- Labels & Leader Lines -->
  <g font-family="Plus Jakarta Sans, sans-serif" font-size="9.5" font-weight="700">
    <line x1="118" y1="68" x2="78" y2="38" stroke="#FEF3C7" stroke-width="1"/>
    <text x="12" y="34" fill="#FEF3C7">Highlight</text>
    <line x1="138" y1="76" x2="212" y2="42" stroke="#FBBF24" stroke-width="1"/>
    <text x="216" y="45" fill="#FBBF24">Halftone</text>
    <line x1="164" y1="102" x2="216" y2="86" stroke="#94A3B8" stroke-width="1"/>
    <text x="220" y="89" fill="#CBD5E1">Core Shadow</text>
    <line x1="158" y1="126" x2="216" y2="116" stroke="#38BDF8" stroke-width="1"/>
    <text x="220" y="119" fill="#38BDF8">Reflected Light</text>
    <line x1="205" y1="142" x2="226" y2="160" stroke="#FB7185" stroke-width="1"/>
    <text x="228" y="164" fill="#FB7185">Cast Shadow</text>
  </g>
</svg>`
    },
    {
      title: 'Light Direction Tells the Story',
      text: 'Move the key light and the entire mood transforms! High noon makes crisp short shadows, low side-lighting carves dramatic sculpture, and soft fill light keeps shadows airy and calm.',
      caption: 'Key light angle controls both where shadows fall and how dramatic a scene feels.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Three light directions casting different shadows from a cube" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <rect width="320" height="180" fill="#0B1020"/>
  <rect x="0" y="132" width="320" height="48" fill="#141B33"/>
  <!-- Panel A: Overhead -->
  <circle cx="58" cy="30" r="7" fill="#FBBF24"/>
  <polygon points="44,132 72,132 76,144 40,144" fill="#020617" opacity="0.8"/>
  <rect x="44" y="96" width="28" height="36" rx="2" fill="#94A3B8"/>
  <rect x="44" y="96" width="28" height="8" fill="#FEF3C7"/>
  <text x="58" y="164" text-anchor="middle" fill="#CBD5E1" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Overhead</text>
  <!-- Panel B: Side Dramatic -->
  <circle cx="122" cy="84" r="7" fill="#FBBF24"/>
  <polygon points="168,132 216,132 222,144 168,144" fill="#020617" opacity="0.88"/>
  <rect x="148" y="96" width="20" height="36" fill="#FDE68A"/>
  <rect x="168" y="96" width="12" height="36" fill="#1E293B"/>
  <text x="168" y="164" text-anchor="middle" fill="#FBBF24" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Side Key Light</text>
  <!-- Panel C: Rim / Backlight -->
  <circle cx="272" cy="70" r="14" fill="#FBBF24" opacity="0.28"/>
  <circle cx="272" cy="70" r="7" fill="#FEF3C7"/>
  <polygon points="244,144 292,144 282,132 254,132" fill="#020617" opacity="0.85"/>
  <rect x="256" y="96" width="28" height="36" rx="2" fill="#0F172A" stroke="#FEF3C7" stroke-width="1.6"/>
  <text x="270" y="164" text-anchor="middle" fill="#38BDF8" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Back Rim Light</text>
</svg>`
    }
  ],

  2: [
    {
      title: 'Value Beats Color for Clarity',
      text: 'Value means how light or dark a tone is, from pure white to deep black. Squint at any great painting or film still in grayscale — if the value pattern reads clearly, the composition works!',
      caption: 'Value is lightness vs. darkness — the structural skeleton beneath every color.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Nine-step grayscale value scale from dark to bright white" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <rect width="320" height="180" fill="#0B1020"/>
  <text x="160" y="34" text-anchor="middle" fill="#F8FAFC" font-size="11.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">The Value Scale (Dark → Light)</text>
  <!-- 9 Value Swatches -->
  <g transform="translate(22,52)">
    <rect x="0" y="0" width="28" height="68" rx="5" fill="#090D16" stroke="#334155" stroke-width="1"/>
    <rect x="31" y="0" width="28" height="68" rx="5" fill="#1E293B"/>
    <rect x="62" y="0" width="28" height="68" rx="5" fill="#334155"/>
    <rect x="93" y="0" width="28" height="68" rx="5" fill="#475569"/>
    <rect x="124" y="0" width="28" height="68" rx="5" fill="#64748B"/>
    <rect x="155" y="0" width="28" height="68" rx="5" fill="#94A3B8"/>
    <rect x="186" y="0" width="28" height="68" rx="5" fill="#CBD5E1"/>
    <rect x="217" y="0" width="28" height="68" rx="5" fill="#E2E8F0"/>
    <rect x="248" y="0" width="28" height="68" rx="5" fill="#F8FAFC"/>
  </g>
  <text x="36" y="146" text-anchor="middle" fill="#94A3B8" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Low Key</text>
  <text x="160" y="146" text-anchor="middle" fill="#CBD5E1" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Midtones</text>
  <text x="284" y="146" text-anchor="middle" fill="#FBBF24" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">High Key</text>
</svg>`
    },
    {
      title: 'Contrast Pulls the Eye First',
      text: 'Human eyes act like magnets for the sharpest light-against-dark jump in a picture. Place your brightest light right next to your deepest dark on the hero subject, and viewers look there instantly!',
      caption: 'Highest value contrast creates an unmistakable visual focal point.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Dark arched corridor framing a glowing bright focal doorway" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <radialGradient id="glow-a2p2" cx="50%" cy="50%" r="55%">
      <stop offset="0%" stop-color="#FFFBEB"/>
      <stop offset="55%" stop-color="#FBBF24" stop-opacity="0.7"/>
      <stop offset="100%" stop-color="#0B1020" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="320" height="180" fill="#0F172A"/>
  <!-- Mid-dark background shapes -->
  <rect x="18" y="24" width="60" height="132" rx="6" fill="#1E293B"/>
  <rect x="242" y="24" width="60" height="132" rx="6" fill="#1E293B"/>
  <!-- High contrast dark frame around bright focal subject -->
  <rect x="94" y="22" width="132" height="136" rx="12" fill="#020617"/>
  <circle cx="160" cy="88" r="56" fill="url(#glow-a2p2)"/>
  <circle cx="160" cy="88" r="24" fill="#FFFBEB"/>
  <!-- Eye gaze arrows -->
  <g stroke="#FBBF24" stroke-width="1.5" stroke-dasharray="4 3" opacity="0.85">
    <line x1="48" y1="88" x2="112" y2="88"/>
    <line x1="272" y1="88" x2="208" y2="88"/>
  </g>
  <rect x="96" y="148" width="128" height="22" rx="7" fill="#141B33" stroke="#FBBF24" stroke-width="1.2"/>
  <text x="160" y="163" text-anchor="middle" fill="#FBBF24" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Max Contrast = Focus</text>
</svg>`
    },
    {
      title: 'Three-Value Grouping',
      text: 'When every corner of a picture shouts with wild contrast, the eye gets exhausted. Great artists group background details into calm midtones and save extreme lights and darks for the star of the scene.',
      caption: 'Quiet midtones let your hero silhouette shine without visual clutter.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Comparison of cluttered contrast versus clear three-value hierarchy" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <rect width="320" height="180" fill="#0B1020"/>
  <!-- Left: Busy competing contrast -->
  <rect x="16" y="34" width="132" height="106" rx="10" fill="#141B33" stroke="#334155"/>
  <rect x="28" y="48" width="24" height="24" fill="#F8FAFC"/>
  <rect x="60" y="48" width="24" height="24" fill="#020617"/>
  <rect x="92" y="48" width="24" height="24" fill="#F8FAFC"/>
  <circle cx="82" cy="96" r="18" fill="#E2E8F0"/>
  <rect x="30" y="102" width="26" height="24" fill="#F8FAFC"/>
  <rect x="108" y="100" width="28" height="26" fill="#F8FAFC"/>
  <text x="82" y="158" text-anchor="middle" fill="#FB7185" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Everything Shouts</text>
  <!-- Right: Grouped calm hierarchy -->
  <rect x="172" y="34" width="132" height="106" rx="10" fill="#1E293B" stroke="#34D399" stroke-width="1.2"/>
  <rect x="184" y="48" width="24" height="24" fill="#334155"/>
  <rect x="216" y="48" width="24" height="24" fill="#293548"/>
  <rect x="248" y="48" width="24" height="24" fill="#334155"/>
  <rect x="184" y="102" width="26" height="24" fill="#293548"/>
  <rect x="262" y="100" width="28" height="26" fill="#334155"/>
  <circle cx="238" cy="94" r="22" fill="#020617"/>
  <circle cx="238" cy="94" r="14" fill="#FEF3C7"/>
  <text x="238" y="158" text-anchor="middle" fill="#34D399" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Clear Focal Hero</text>
</svg>`
    }
  ],

  3: [
    {
      title: 'Color Lives in Three Dimensions',
      text: 'A flat color wheel only shows Hue (the rainbow name like red or blue). Real color is a 3D sphere! Move around the equator for Hue, inward to the center for Saturation, and up or down for Value.',
      caption: 'Every color has three coordinates: Hue, Saturation (Chroma), and Value.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="3D Color Sphere showing Value axis, Saturation radius, and Hue equator" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <linearGradient id="hue-a3p1" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#FB7185"/>
      <stop offset="25%" stop-color="#FBBF24"/>
      <stop offset="50%" stop-color="#34D399"/>
      <stop offset="75%" stop-color="#38BDF8"/>
      <stop offset="100%" stop-color="#A78BFA"/>
    </linearGradient>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>
  <!-- Value Vertical Axis -->
  <line x1="160" y1="22" x2="160" y2="158" stroke="#CBD5E1" stroke-width="1.6"/>
  <circle cx="160" cy="24" r="6" fill="#F8FAFC"/>
  <circle cx="160" cy="156" r="6" fill="#0F172A" stroke="#64748B" stroke-width="1.2"/>
  <!-- Sphere Outline -->
  <circle cx="160" cy="90" r="56" fill="#141B33" fill-opacity="0.65" stroke="#475569" stroke-width="1.2"/>
  <!-- Hue Equator Ring -->
  <ellipse cx="160" cy="90" rx="56" ry="18" fill="none" stroke="url(#hue-a3p1)" stroke-width="5"/>
  <!-- Saturation Radius Arrow -->
  <line x1="160" y1="90" x2="210" y2="90" stroke="#FB7185" stroke-width="2"/>
  <circle cx="160" cy="90" r="5" fill="#64748B"/>
  <circle cx="212" cy="90" r="5" fill="#FB7185"/>
  <!-- Labels -->
  <text x="174" y="28" fill="#F8FAFC" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Value: Light</text>
  <text x="174" y="160" fill="#94A3B8" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Value: Dark</text>
  <text x="226" y="88" fill="#FB7185" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Saturation</text>
  <text x="226" y="101" fill="#94A3B8" font-size="8.5" font-family="Plus Jakarta Sans, sans-serif">(Gray → Vivid)</text>
  <text x="18" y="94" fill="#38BDF8" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Hue Equator</text>
</svg>`
    },
    {
      title: 'Harmonies That Sing Together',
      text: 'Colors opposite each other on the wheel (Complementary, like teal and coral) spark vivid electric energy. Neighbors (Analogous, like gold and rose) feel calm and unified, while Triads stay playful and balanced.',
      caption: 'Geometric relationships around the hue ring create distinct emotional moods.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Three color harmony wheel diagrams: Complementary, Analogous, and Triadic" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <rect width="320" height="180" fill="#0B1020"/>
  <!-- Complementary -->
  <circle cx="60" cy="82" r="36" fill="#141B33" stroke="#334155" stroke-width="2"/>
  <line x1="36" y1="58" x2="84" y2="106" stroke="#F8FAFC" stroke-width="1.6" stroke-dasharray="3 3"/>
  <circle cx="36" cy="58" r="8" fill="#FB7185"/>
  <circle cx="84" cy="106" r="8" fill="#38BDF8"/>
  <text x="60" y="142" text-anchor="middle" fill="#FB7185" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Complementary</text>
  <text x="60" y="156" text-anchor="middle" fill="#94A3B8" font-size="8.5" font-family="Plus Jakarta Sans, sans-serif">High Energy</text>
  <!-- Analogous -->
  <circle cx="160" cy="82" r="36" fill="#141B33" stroke="#334155" stroke-width="2"/>
  <path d="M 140 52 A 36 36 0 0 1 182 54" fill="none" stroke="#FBBF24" stroke-width="2"/>
  <circle cx="136" cy="56" r="8" fill="#FB7185"/>
  <circle cx="160" cy="46" r="8" fill="#FBBF24"/>
  <circle cx="184" cy="56" r="8" fill="#34D399"/>
  <text x="160" y="142" text-anchor="middle" fill="#FBBF24" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Analogous</text>
  <text x="160" y="156" text-anchor="middle" fill="#94A3B8" font-size="8.5" font-family="Plus Jakarta Sans, sans-serif">Calm Flow</text>
  <!-- Triadic -->
  <circle cx="260" cy="82" r="36" fill="#141B33" stroke="#334155" stroke-width="2"/>
  <polygon points="260,46 291,100 229,100" fill="none" stroke="#CBD5E1" stroke-width="1.4"/>
  <circle cx="260" cy="46" r="8" fill="#FBBF24"/>
  <circle cx="291" cy="100" r="8" fill="#38BDF8"/>
  <circle cx="229" cy="100" r="8" fill="#FB7185"/>
  <text x="260" y="142" text-anchor="middle" fill="#38BDF8" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Triadic</text>
  <text x="260" y="156" text-anchor="middle" fill="#94A3B8" font-size="8.5" font-family="Plus Jakarta Sans, sans-serif">Vibrant Balance</text>
</svg>`
    },
    {
      title: 'Warm vs. Cool Temperature',
      text: 'Warm hues (sunlit reds, oranges, golds) naturally feel close and inviting, while cool hues (twilight blues, violets, teals) feel calm and recede. Pair warm light with cool shadows for lifelike glow!',
      caption: 'Warm light paired with cool shadows makes scenes feel dimensional and alive.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Warm sunlight versus cool twilight shadows across a studio scene" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <linearGradient id="temp-a3p3" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#FB7185"/>
      <stop offset="45%" stop-color="#FBBF24"/>
      <stop offset="55%" stop-color="#38BDF8"/>
      <stop offset="100%" stop-color="#6366F1"/>
    </linearGradient>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>
  <rect x="24" y="34" width="272" height="22" rx="11" fill="url(#temp-a3p3)"/>
  <text x="72" y="25" text-anchor="middle" fill="#FBBF24" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Warm (Advances)</text>
  <text x="248" y="25" text-anchor="middle" fill="#38BDF8" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Cool (Recedes)</text>
  <!-- Warm-lit pillar with cool shadow -->
  <rect x="114" y="74" width="46" height="72" rx="4" fill="#FBBF24"/>
  <rect x="160" y="74" width="46" height="72" rx="4" fill="#1E3A8A"/>
  <text x="137" y="114" text-anchor="middle" fill="#0B1020" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">SUN</text>
  <text x="183" y="114" text-anchor="middle" fill="#BAE6FD" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">SKY</text>
  <text x="160" y="166" text-anchor="middle" fill="#CBD5E1" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Warm Light + Cool Shadow = Natural Glow</text>
</svg>`
    }
  ],

  4: [
    {
      title: 'Air Is Not Truly Invisible',
      text: 'Between your eyes and a distant mountain range sits miles of air filled with tiny dust and water droplets. That air scatters short blue light waves like a thin luminous veil!',
      caption: 'Miles of atmosphere scatter blue sky light between you and distant landforms.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Sunlight scattering blue haze across layers of mountains" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <linearGradient id="sky-a4p1" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#0F172A"/>
      <stop offset="100%" stop-color="#38BDF8" stop-opacity="0.45"/>
    </linearGradient>
  </defs>
  <rect width="320" height="180" fill="url(#sky-a4p1)"/>
  <!-- Far Mountain (hazy cool pale) -->
  <path d="M 0 112 L 58 66 L 118 96 L 194 52 L 266 94 L 320 74 L 320 180 L 0 180 Z" fill="#7DD3FC" opacity="0.45"/>
  <!-- Mid Mountain -->
  <path d="M 0 132 L 78 88 L 154 118 L 236 82 L 320 124 L 320 180 L 0 180 Z" fill="#1E3A8A" opacity="0.78"/>
  <!-- Near Mountain (dark crisp warm-tinted) -->
  <path d="M 0 154 L 62 116 L 138 148 L 228 118 L 320 152 L 320 180 L 0 180 Z" fill="#0B1020"/>
  <rect x="14" y="14" width="154" height="24" rx="7" fill="#141B33" stroke="#38BDF8" stroke-width="1.2"/>
  <text x="91" y="30" text-anchor="middle" fill="#38BDF8" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Farther = More Air Veil</text>
</svg>`
    },
    {
      title: 'The Three Rules of Depth',
      text: 'As mountains, trees, or skyscrapers recede into the distance, three shifts happen together: contrast softens, saturation fades toward the sky color, and sharp crisp edges dissolve into soft haze.',
      caption: 'Distance lowers contrast, cools saturation, and softens detail.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Three depth cards comparing foreground, midground, and background contrast and color" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <rect width="320" height="180" fill="#0B1020"/>
  <!-- Near Card -->
  <rect x="16" y="24" width="88" height="132" rx="10" fill="#141B33" stroke="#FBBF24" stroke-width="1.4"/>
  <polygon points="34,112 60,54 86,112" fill="#020617" stroke="#FBBF24" stroke-width="2"/>
  <text x="60" y="132" text-anchor="middle" fill="#FBBF24" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Foreground</text>
  <text x="60" y="146" text-anchor="middle" fill="#CBD5E1" font-size="8.2" font-family="Plus Jakarta Sans, sans-serif">High Contrast</text>
  <!-- Mid Card -->
  <rect x="116" y="24" width="88" height="132" rx="10" fill="#141B33" stroke="#38BDF8" stroke-width="1.2"/>
  <polygon points="136,112 160,64 184,112" fill="#1E3A8A" stroke="#60A5FA" stroke-width="1.2"/>
  <text x="160" y="132" text-anchor="middle" fill="#38BDF8" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Midground</text>
  <text x="160" y="146" text-anchor="middle" fill="#94A3B8" font-size="8.2" font-family="Plus Jakarta Sans, sans-serif">Softer Tone</text>
  <!-- Far Card -->
  <rect x="216" y="24" width="88" height="132" rx="10" fill="#141B33" stroke="#64748B" stroke-width="1"/>
  <polygon points="238,112 260,76 282,112" fill="#7DD3FC" opacity="0.4"/>
  <text x="260" y="132" text-anchor="middle" fill="#94A3B8" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Background</text>
  <text x="260" y="146" text-anchor="middle" fill="#64748B" font-size="8.2" font-family="Plus Jakarta Sans, sans-serif">Blends Into Sky</text>
</svg>`
    },
    {
      title: 'Leonardo’s Blue Horizon',
      text: 'Renaissance master Leonardo da Vinci observed that distant hills turn the color of the sky itself. In sunset gold or foggy mist, far ridges match whatever color fills the atmosphere!',
      caption: 'Distant silhouettes always shift toward the hue and value of the sky.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Split landscape comparing cool morning sky haze and warm golden sunset haze" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <linearGradient id="cool-a4p3" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#0C4A6E"/>
      <stop offset="100%" stop-color="#BAE6FD"/>
    </linearGradient>
    <linearGradient id="warm-a4p3" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#7C2D12"/>
      <stop offset="100%" stop-color="#FDE68A"/>
    </linearGradient>
  </defs>
  <rect x="0" y="0" width="160" height="180" fill="url(#cool-a4p3)"/>
  <path d="M 0 116 L 56 78 L 116 106 L 160 88 L 160 180 L 0 180 Z" fill="#38BDF8" opacity="0.55"/>
  <path d="M 0 144 L 68 112 L 160 142 L 160 180 L 0 180 Z" fill="#0F172A"/>
  <rect x="160" y="0" width="160" height="180" fill="url(#warm-a4p3)"/>
  <path d="M 160 98 L 222 72 L 278 104 L 320 84 L 320 180 L 160 180 Z" fill="#FBBF24" opacity="0.6"/>
  <path d="M 160 142 L 244 114 L 320 146 L 320 180 L 160 180 Z" fill="#1C1917"/>
  <line x1="160" y1="0" x2="160" y2="180" stroke="#F8FAFC" stroke-width="1.5"/>
  <rect x="18" y="14" width="108" height="22" rx="6" fill="#0B1020" opacity="0.8"/>
  <text x="72" y="29" text-anchor="middle" fill="#BAE6FD" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Blue Sky Haze</text>
  <rect x="194" y="14" width="108" height="22" rx="6" fill="#0B1020" opacity="0.8"/>
  <text x="248" y="29" text-anchor="middle" fill="#FDE68A" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Golden Sky Haze</text>
</svg>`
    }
  ],

  5: [
    {
      title: 'Your Eye Level Is the Horizon',
      text: 'The Horizon Line is not just where the ocean meets the sky — it is always at the exact height of the viewer’s eyes! Crouch down and the horizon drops; stand on a balcony and it rises with you.',
      caption: 'Horizon Line = Viewer Eye Level, indoors and outdoors alike.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Horizon line aligned directly with viewer eye level" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <rect width="320" height="180" fill="#0B1020"/>
  <rect x="0" y="92" width="320" height="88" fill="#141B33"/>
  <!-- Horizon Line -->
  <line x1="0" y1="92" x2="320" y2="92" stroke="#38BDF8" stroke-width="2" stroke-dasharray="6 4"/>
  <!-- Viewer Silhouette -->
  <circle cx="54" cy="92" r="10" fill="#FBBF24"/>
  <rect x="44" y="104" width="20" height="44" rx="6" fill="#FBBF24" opacity="0.85"/>
  <!-- Eye ray -->
  <line x1="66" y1="92" x2="290" y2="92" stroke="#FEF3C7" stroke-width="1.2" opacity="0.7"/>
  <!-- Vanishing Point Dot -->
  <circle cx="240" cy="92" r="6" fill="#FB7185"/>
  <rect x="148" y="54" width="144" height="24" rx="7" fill="#141B33" stroke="#38BDF8" stroke-width="1.2"/>
  <text x="220" y="70" text-anchor="middle" fill="#38BDF8" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Horizon = Eye Level</text>
</svg>`
    },
    {
      title: 'Parallel Lines Meet at One Point',
      text: 'Stand in the middle of a straight hallway or train track. Even though the left and right walls stay perfectly parallel in real 3D space, their edges appear to aim straight into one Vanishing Point!',
      caption: 'Orthogonal lines receding straight away from you converge at one Vanishing Point.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="One-point perspective corridor with rays converging to a central vanishing point" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <rect width="320" height="180" fill="#0B1020"/>
  <!-- Perspective Rays -->
  <g stroke="#38BDF8" stroke-width="1.3" opacity="0.7">
    <line x1="0" y1="0" x2="160" y2="90"/>
    <line x1="320" y1="0" x2="160" y2="90"/>
    <line x1="0" y1="180" x2="160" y2="90"/>
    <line x1="320" y1="180" x2="160" y2="90"/>
    <line x1="80" y1="180" x2="160" y2="90"/>
    <line x1="240" y1="180" x2="160" y2="90"/>
  </g>
  <!-- Corridor Frames -->
  <rect x="52" y="28" width="216" height="124" fill="none" stroke="#CBD5E1" stroke-width="1.8"/>
  <rect x="102" y="56" width="116" height="68" fill="none" stroke="#94A3B8" stroke-width="1.4"/>
  <rect x="134" y="74" width="52" height="32" fill="#141B33" stroke="#64748B" stroke-width="1.2"/>
  <!-- Horizon + VP -->
  <line x1="0" y1="90" x2="320" y2="90" stroke="#FBBF24" stroke-width="1" stroke-dasharray="4 4"/>
  <circle cx="160" cy="90" r="5.5" fill="#FB7185"/>
  <text x="160" y="20" text-anchor="middle" fill="#FB7185" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">1 Vanishing Point (VP)</text>
</svg>`
    },
    {
      title: 'Diminishing Size & Spacing',
      text: 'Equal floor tiles or arches appear smaller AND packed closer together as they approach the vanishing point. That predictable shrinking rhythm is what convinces your brain a flat screen has deep space!',
      caption: 'Objects of identical real size shrink smoothly toward the horizon.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Repeating pillars shrinking smoothly toward the vanishing point" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <rect width="320" height="180" fill="#0B1020"/>
  <line x1="0" y1="90" x2="320" y2="90" stroke="#334155" stroke-width="1" stroke-dasharray="4 4"/>
  <line x1="26" y1="18" x2="264" y2="90" stroke="#38BDF8" stroke-width="1.2" opacity="0.65"/>
  <line x1="26" y1="162" x2="264" y2="90" stroke="#38BDF8" stroke-width="1.2" opacity="0.65"/>
  <!-- Shrinking Pillars with decreasing spacing -->
  <rect x="34" y="24" width="14" height="132" rx="2" fill="#FBBF24"/>
  <rect x="92" y="42" width="11" height="96" rx="2" fill="#FBBF24" opacity="0.88"/>
  <rect x="138" y="56" width="8.5" height="68" rx="2" fill="#FBBF24" opacity="0.74"/>
  <rect x="174" y="66" width="6.5" height="48" rx="1.5" fill="#FBBF24" opacity="0.6"/>
  <rect x="202" y="74" width="5" height="32" rx="1" fill="#FBBF24" opacity="0.48"/>
  <rect x="223" y="80" width="3.5" height="20" rx="1" fill="#FBBF24" opacity="0.36"/>
  <circle cx="264" cy="90" r="5" fill="#FB7185"/>
  <text x="160" y="172" text-anchor="middle" fill="#CBD5E1" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Equal Real Gaps Appear Tighter Near the Horizon</text>
</svg>`
    }
  ],

  6: [
    {
      title: 'Turning the Corner Needs Two Points',
      text: 'The moment you turn a box or city building so a vertical corner faces you instead of a flat wall, left-facing walls aim toward a Left Vanishing Point and right-facing walls aim toward a Right Vanishing Point!',
      caption: 'Two-point perspective anchors every angled building corner between VP-Left and VP-Right.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Two-point perspective building corner converging to left and right vanishing points" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <rect width="320" height="180" fill="#0B1020"/>
  <!-- Horizon -->
  <line x1="12" y1="94" x2="308" y2="94" stroke="#FBBF24" stroke-width="1.2" stroke-dasharray="4 4"/>
  <!-- Construction Rays -->
  <g stroke="#38BDF8" stroke-width="1.1" opacity="0.55">
    <line x1="24" y1="94" x2="160" y2="36"/>
    <line x1="24" y1="94" x2="160" y2="148"/>
    <line x1="296" y1="94" x2="160" y2="36"/>
    <line x1="296" y1="94" x2="160" y2="148"/>
  </g>
  <!-- Building Left & Right Walls -->
  <polygon points="160,36 106,59 106,127 160,148" fill="#1E3A8A" stroke="#38BDF8" stroke-width="1.5"/>
  <polygon points="160,36 218,61 218,125 160,148" fill="#334155" stroke="#CBD5E1" stroke-width="1.5"/>
  <!-- VPs -->
  <circle cx="24" cy="94" r="5" fill="#FB7185"/>
  <circle cx="296" cy="94" r="5" fill="#FB7185"/>
  <text x="26" y="82" fill="#FB7185" font-size="9" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">VP-L</text>
  <text x="274" y="82" fill="#FB7185" font-size="9" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">VP-R</text>
</svg>`
    },
    {
      title: 'Verticals Stay Upright',
      text: 'In classic two-point perspective, only the horizontal rooflines and sidewalks angle toward VP-Left and VP-Right. Every vertical wall edge, doorframe, and lamppost stays straight up-and-down!',
      caption: 'Horizontal edges recede to VP-L and VP-R while vertical edges stay perpendicular.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="City block showing crisp parallel vertical edges and converging horizontal window rows" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <rect width="320" height="180" fill="#0B1020"/>
  <line x1="0" y1="114" x2="320" y2="114" stroke="#475569" stroke-width="1" stroke-dasharray="4 4"/>
  <!-- Building -->
  <polygon points="160,26 88,62 88,150 160,164" fill="#141B33" stroke="#38BDF8" stroke-width="1.5"/>
  <polygon points="160,26 232,62 232,150 160,164" fill="#1E293B" stroke="#FBBF24" stroke-width="1.5"/>
  <!-- Highlighted Upright Verticals -->
  <g stroke="#34D399" stroke-width="2.4">
    <line x1="88" y1="62" x2="88" y2="150"/>
    <line x1="160" y1="26" x2="160" y2="164"/>
    <line x1="232" y1="62" x2="232" y2="150"/>
  </g>
  <!-- Horizontal floor stripes receding -->
  <line x1="88" y1="90" x2="160" y2="70" stroke="#38BDF8" stroke-width="1.2"/>
  <line x1="160" y1="70" x2="232" y2="90" stroke="#FBBF24" stroke-width="1.2"/>
  <line x1="88" y1="120" x2="160" y2="118" stroke="#38BDF8" stroke-width="1.2"/>
  <line x1="160" y1="118" x2="232" y2="120" stroke="#FBBF24" stroke-width="1.2"/>
  <rect x="86" y="6" width="148" height="18" rx="6" fill="#141B33"/>
  <text x="160" y="18" text-anchor="middle" fill="#34D399" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Verticals Stay Plumb</text>
</svg>`
    },
    {
      title: 'Watch Your Vanishing Point Spacing',
      text: 'Push VP-Left and VP-Right too close together and buildings pinch into wild, fish-eye triangles! Give them generous breathing room wide apart on the horizon for natural, architectural street corners.',
      caption: 'Wide-spaced vanishing points prevent awkward geometric distortion.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Comparison of cramped distorted vanishing points versus wide natural vanishing points" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <rect width="320" height="180" fill="#0B1020"/>
  <!-- Left: Too Close (Distorted) -->
  <line x1="18" y1="92" x2="146" y2="92" stroke="#475569" stroke-width="1" stroke-dasharray="3 3"/>
  <circle cx="34" cy="92" r="4" fill="#FB7185"/>
  <circle cx="130" cy="92" r="4" fill="#FB7185"/>
  <polygon points="82,42 54,68 54,116 82,142" fill="#7F1D1D" stroke="#FB7185" stroke-width="1.3"/>
  <polygon points="82,42 110,68 110,116 82,142" fill="#450A0A" stroke="#FB7185" stroke-width="1.3"/>
  <text x="82" y="164" text-anchor="middle" fill="#FB7185" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">VPs Too Close (Pinched)</text>
  <!-- Right: Wide Apart (Natural) -->
  <line x1="168" y1="92" x2="314" y2="92" stroke="#475569" stroke-width="1" stroke-dasharray="3 3"/>
  <polygon points="242,46 196,62 196,124 242,140" fill="#1E3A8A" stroke="#34D399" stroke-width="1.3"/>
  <polygon points="242,46 288,62 288,124 242,140" fill="#141B33" stroke="#34D399" stroke-width="1.3"/>
  <text x="242" y="164" text-anchor="middle" fill="#34D399" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Wide VPs (Natural Box)</text>
</svg>`
    }
  ],

  7: [
    {
      title: 'Foreshortening: Overlap Beats Length',
      text: 'Point your arm straight at a friend’s camera: your hand looks huge while your forearm compresses into overlapping rings! Foreshortening happens whenever a form tilts directly toward or away from the viewer.',
      caption: 'Tilted forms appear shorter in length while near parts overlap far parts.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Comparison of a side-view cylinder and a strongly foreshortened cylinder pointing toward the viewer" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <rect width="320" height="180" fill="#0B1020"/>
  <!-- Left: Side Profile -->
  <rect x="26" y="70" width="96" height="36" rx="4" fill="#1E3A8A" stroke="#38BDF8" stroke-width="1.5"/>
  <ellipse cx="122" cy="88" rx="8" ry="18" fill="#38BDF8"/>
  <text x="74" y="136" text-anchor="middle" fill="#CBD5E1" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Side View (Full Length)</text>
  <!-- Right: Foreshortened Stacked Rings -->
  <ellipse cx="220" cy="88" rx="16" ry="20" fill="#1E293B" stroke="#64748B" stroke-width="1.4"/>
  <ellipse cx="234" cy="88" rx="22" ry="27" fill="#1E3A8A" stroke="#38BDF8" stroke-width="1.5"/>
  <ellipse cx="252" cy="88" rx="29" ry="35" fill="#0EA5E9" stroke="#E0F2FE" stroke-width="2"/>
  <text x="236" y="148" text-anchor="middle" fill="#FBBF24" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Foreshortened (Stacked)</text>
</svg>`
    },
    {
      title: 'Wide-Angle vs. Telephoto Lenses',
      text: 'A wide-angle lens (like 20 mm) exaggerates depth, making close objects feel heroic and huge while distant backgrounds rush away. A telephoto lens (like 100 mm) compresses space like stacked stage flats!',
      caption: 'Focal length changes how dramatically size drops off with distance.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Comparison of wide-angle dramatic depth versus telephoto compressed depth" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <rect width="320" height="180" fill="#0B1020"/>
  <!-- Wide Angle (20mm) -->
  <rect x="14" y="24" width="138" height="114" rx="10" fill="#141B33" stroke="#FB7185" stroke-width="1.2"/>
  <circle cx="58" cy="88" r="28" fill="#FB7185"/>
  <circle cx="122" cy="88" r="7" fill="#38BDF8"/>
  <text x="83" y="158" text-anchor="middle" fill="#FB7185" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Wide Lens (20 mm)</text>
  <!-- Telephoto (100mm) -->
  <rect x="168" y="24" width="138" height="114" rx="10" fill="#141B33" stroke="#38BDF8" stroke-width="1.2"/>
  <circle cx="212" cy="88" r="20" fill="#FB7185"/>
  <circle cx="264" cy="88" r="17" fill="#38BDF8"/>
  <text x="237" y="158" text-anchor="middle" fill="#38BDF8" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Telephoto (100 mm)</text>
</svg>`
    },
    {
      title: 'Camera Distance Does the Real Magic',
      text: 'Why do close-up phone selfies make noses look bigger? It is camera distance! Stepping close creates huge ratio differences between near and far parts; stepping back flattens those proportions cleanly.',
      caption: 'Perspective distortion comes from how close the camera stands to the subject.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Rays from a close camera versus a distant camera viewing two pillars" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <rect width="320" height="180" fill="#0B1020"/>
  <!-- Close Camera -->
  <circle cx="34" cy="56" r="6" fill="#FBBF24"/>
  <line x1="34" y1="56" x2="96" y2="28" stroke="#FBBF24" stroke-width="1.2" opacity="0.7"/>
  <line x1="34" y1="56" x2="96" y2="84" stroke="#FBBF24" stroke-width="1.2" opacity="0.7"/>
  <rect x="86" y="34" width="10" height="44" fill="#FB7185"/>
  <rect x="150" y="34" width="10" height="44" fill="#38BDF8"/>
  <text x="238" y="60" text-anchor="middle" fill="#FBBF24" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Close = Steep Angle</text>
  <!-- Far Camera -->
  <circle cx="34" cy="134" r="6" fill="#34D399"/>
  <line x1="34" y1="134" x2="210" y2="112" stroke="#34D399" stroke-width="1.2" opacity="0.7"/>
  <line x1="34" y1="134" x2="210" y2="156" stroke="#34D399" stroke-width="1.2" opacity="0.7"/>
  <rect x="180" y="114" width="10" height="40" fill="#FB7185"/>
  <rect x="244" y="114" width="10" height="40" fill="#38BDF8"/>
  <text x="244" y="170" text-anchor="middle" fill="#34D399" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Far = Gentle Parallel Rays</text>
</svg>`
    }
  ],

  8: [
    {
      title: 'The Rule of Thirds Power Points',
      text: 'Slice any frame into a 3×3 tic-tac-toe grid. Placing your hero subject slightly off-center at one of the four glowing intersections feels far more dynamic and alive than parking it dead-center!',
      caption: 'Four off-center grid intersections create natural visual momentum.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Rule of thirds 3x3 grid highlighting the four golden power intersections" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <rect width="320" height="180" fill="#0B1020"/>
  <rect x="30" y="20" width="260" height="140" rx="8" fill="#141B33" stroke="#334155" stroke-width="1.5"/>
  <!-- 3x3 Grid Lines -->
  <g stroke="#38BDF8" stroke-width="1.2" stroke-dasharray="4 4" opacity="0.8">
    <line x1="116" y1="20" x2="116" y2="160"/>
    <line x1="204" y1="20" x2="204" y2="160"/>
    <line x1="30" y1="67" x2="290" y2="67"/>
    <line x1="30" y1="113" x2="290" y2="113"/>
  </g>
  <!-- Four Power Intersections -->
  <circle cx="116" cy="67" r="7" fill="#FBBF24" opacity="0.35"/>
  <circle cx="116" cy="67" r="3.5" fill="#FBBF24"/>
  <circle cx="204" cy="67" r="10" fill="#34D399" opacity="0.3"/>
  <circle cx="204" cy="67" r="5" fill="#34D399"/>
  <circle cx="116" cy="113" r="7" fill="#FBBF24" opacity="0.35"/>
  <circle cx="116" cy="113" r="3.5" fill="#FBBF24"/>
  <circle cx="204" cy="113" r="7" fill="#FBBF24" opacity="0.35"/>
  <circle cx="204" cy="113" r="3.5" fill="#FBBF24"/>
  <text x="160" y="175" text-anchor="middle" fill="#34D399" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Place Your Subject on a Thirds Intersection</text>
</svg>`
    },
    {
      title: 'Visual Weight & Asymmetrical Balance',
      text: 'Composition works like an invisible seesaw! You do not need identical twins on left and right to feel balanced — one large quiet mass near the center can balance a small bright accent farther out.',
      caption: 'Asymmetrical balance pairs different shapes that carry equal visual weight.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Visual balance seesaw pairing one large calm shape near center with a small bright shape farther out" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <rect width="320" height="180" fill="#0B1020"/>
  <!-- Fulcrum -->
  <polygon points="160,122 142,152 178,152" fill="#334155"/>
  <!-- Level Beam -->
  <rect x="44" y="114" width="232" height="8" rx="4" fill="#CBD5E1"/>
  <!-- Large Quiet Mass Closer to Center -->
  <rect x="86" y="56" width="54" height="58" rx="8" fill="#475569" stroke="#94A3B8" stroke-width="1.5"/>
  <!-- Small Bright Accent Farther Out -->
  <circle cx="246" cy="96" r="18" fill="#FB7185" stroke="#FEF3C7" stroke-width="2"/>
  <text x="113" y="46" text-anchor="middle" fill="#CBD5E1" font-size="9" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Large + Calm</text>
  <text x="246" y="68" text-anchor="middle" fill="#FB7185" font-size="9" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Small + Vivid</text>
  <text x="160" y="170" text-anchor="middle" fill="#34D399" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Asymmetrical Balance = Lively Equilibrium</text>
</svg>`
    },
    {
      title: 'Leading Lines Guide the Gaze',
      text: 'Paths, railings, rivers, and light beams act like gentle tour guides across your canvas. Aim leading lines toward your main subject so the viewer’s eye glides right into the heart of the story.',
      caption: 'Leading lines steer attention smoothly through the frame to the focal point.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Curving leading path guiding the eye toward a glowing hero subject on a thirds point" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <rect width="320" height="180" fill="#0B1020"/>
  <rect x="20" y="18" width="280" height="144" rx="10" fill="#141B33" stroke="#334155"/>
  <!-- S-Curve Leading Path -->
  <path d="M 32 162 C 110 148, 86 106, 152 94 S 192 78, 214 68" fill="none" stroke="#38BDF8" stroke-width="6" stroke-linecap="round"/>
  <path d="M 32 162 C 110 148, 86 106, 152 94 S 192 78, 214 68" fill="none" stroke="#E0F2FE" stroke-width="1.5" stroke-dasharray="6 6"/>
  <!-- Focal Hero -->
  <circle cx="222" cy="64" r="18" fill="#FBBF24" opacity="0.25"/>
  <circle cx="222" cy="64" r="10" fill="#FBBF24"/>
  <text x="222" y="40" text-anchor="middle" fill="#FBBF24" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Focal Hero</text>
  <text x="96" y="138" fill="#38BDF8" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Leading Line</text>
</svg>`
    }
  ],

  9: [
    {
      title: 'Empty Space Is an Active Shape',
      text: 'The subject you draw is Positive Space (the figure). Everything surrounding it is Negative Space (the ground). Treating negative space as a carefully sculpted shape makes designs feel crisp and effortless!',
      caption: 'Negative space is not leftover emptiness — it frames and defines the subject.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Clear positive figure surrounded by intentional breathing negative space" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <rect width="320" height="180" fill="#0B1020"/>
  <rect x="24" y="20" width="272" height="140" rx="12" fill="#141B33" stroke="#34D399" stroke-width="1.4"/>
  <!-- Positive Figure (Stylized Vessel) -->
  <path d="M 134 46 L 186 46 L 174 72 C 194 90, 194 122, 174 138 L 146 138 C 126 122, 126 90, 146 72 Z" fill="#F8FAFC"/>
  <text x="160" y="102" text-anchor="middle" fill="#0B1020" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">FIGURE</text>
  <text x="72" y="96" text-anchor="middle" fill="#34D399" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Negative</text>
  <text x="72" y="109" text-anchor="middle" fill="#34D399" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Space</text>
  <text x="248" y="96" text-anchor="middle" fill="#34D399" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Negative</text>
  <text x="248" y="109" text-anchor="middle" fill="#34D399" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Space</text>
</svg>`
    },
    {
      title: 'Figure-Ground Reversal',
      text: 'When positive and negative shapes carry equal visual power, your brain flips playfully between two pictures at once — like the famous vase that suddenly turns into two facing silhouettes!',
      caption: 'Balanced figure-ground shapes let the viewer’s perception flip between two readings.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Rubin vase and facing profiles figure-ground optical illusion" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <rect width="320" height="180" fill="#0B1020"/>
  <rect x="64" y="20" width="192" height="140" rx="10" fill="#0F172A" stroke="#334155"/>
  <!-- Left & Right Dark Profiles framing Bright Central Vase -->
  <path d="M 118 28 L 202 28 C 194 48, 178 52, 180 68 C 182 80, 196 82, 194 94 C 192 104, 176 108, 182 124 C 188 136, 198 142, 202 152 L 118 152 C 122 142, 132 136, 138 124 C 144 108, 128 104, 126 94 C 124 82, 138 80, 140 68 C 142 52, 126 48, 118 28 Z" fill="#FBBF24"/>
  <text x="90" y="94" text-anchor="middle" fill="#38BDF8" font-size="9" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Face</text>
  <text x="160" y="94" text-anchor="middle" fill="#0B1020" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">Vase</text>
  <text x="230" y="94" text-anchor="middle" fill="#38BDF8" font-size="9" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Face</text>
</svg>`
    },
    {
      title: 'Breathing Room Creates Clarity',
      text: 'From iconic logos to calm museum posters, generous whitespace stops shapes from colliding. Giving each visual element clear margins lets viewers grasp your message in half a second!',
      caption: 'Generous margins turn crowded graphics into memorable, effortless design.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Comparison of a cramped card versus a spacious card with balanced negative space" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <rect width="320" height="180" fill="#0B1020"/>
  <!-- Cramped -->
  <rect x="18" y="24" width="126" height="114" rx="8" fill="#141B33" stroke="#FB7185"/>
  <rect x="22" y="28" width="118" height="32" fill="#475569"/>
  <rect x="22" y="64" width="56" height="32" fill="#64748B"/>
  <rect x="82" y="64" width="58" height="32" fill="#64748B"/>
  <rect x="22" y="100" width="118" height="34" fill="#475569"/>
  <text x="81" y="158" text-anchor="middle" fill="#FB7185" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Cramped &amp; Noisy</text>
  <!-- Spacious -->
  <rect x="176" y="24" width="126" height="114" rx="8" fill="#141B33" stroke="#34D399" stroke-width="1.3"/>
  <circle cx="239" cy="68" r="20" fill="#34D399"/>
  <rect x="206" y="104" width="66" height="10" rx="5" fill="#CBD5E1"/>
  <text x="239" y="158" text-anchor="middle" fill="#34D399" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Clear &amp; Iconic</text>
</svg>`
    }
  ],

  10: [
    {
      title: 'Proportion & Rhythm in Architecture',
      text: 'Step inside a great courtyard or pavilion and notice why it feels peaceful: columns repeat in a steady rhythm, heights relate harmoniously to widths, and openings frame views like living paintings.',
      caption: 'Human-scaled proportion and steady rhythm turn walls into welcoming space.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Architectural colonnade showing rhythmic spacing and golden-ratio proportions" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <rect width="320" height="180" fill="#0B1020"/>
  <!-- Roof Entablature -->
  <rect x="24" y="34" width="272" height="16" rx="3" fill="#CBD5E1"/>
  <!-- Rhythmic Columns -->
  <g fill="#94A3B8">
    <rect x="40" y="50" width="16" height="86"/>
    <rect x="102" y="50" width="16" height="86"/>
    <rect x="164" y="50" width="16" height="86"/>
    <rect x="226" y="50" width="16" height="86"/>
    <rect x="268" y="50" width="16" height="86"/>
  </g>
  <!-- Golden Ratio Arch Highlight -->
  <rect x="118" y="50" width="46" height="86" fill="#34D399" opacity="0.2" stroke="#34D399" stroke-width="1.4" stroke-dasharray="4 3"/>
  <!-- Base Plinth -->
  <rect x="20" y="136" width="280" height="14" rx="3" fill="#475569"/>
  <text x="160" y="168" text-anchor="middle" fill="#34D399" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Rhythm + Proportion = Spatial Calm</text>
</svg>`
    },
    {
      title: 'Sculpting Daylight Inside Space',
      text: 'Architects do not just build with stone, wood, and glass — they build with daylight! Skylights, deep eaves, and angled louvers bounce warm sunbeams across floors to mark the passing hours.',
      caption: 'Natural light transforms architectural geometry into living atmosphere.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Warm beam of daylight pouring through an architectural skylight into a calm room" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <linearGradient id="beam-a10p2" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FEF3C7" stop-opacity="0.72"/>
      <stop offset="100%" stop-color="#FBBF24" stop-opacity="0.06"/>
    </linearGradient>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>
  <!-- Pavilion Walls -->
  <rect x="28" y="26" width="264" height="128" fill="#141B33" stroke="#475569" stroke-width="2"/>
  <!-- Skylight Opening -->
  <rect x="78" y="22" width="54" height="8" fill="#FEF3C7"/>
  <!-- Diagonal Sunbeam -->
  <polygon points="78,30 132,30 246,154 150,154" fill="url(#beam-a10p2)"/>
  <!-- Floor Glow Pool -->
  <ellipse cx="198" cy="150" rx="52" ry="7" fill="#FBBF24" opacity="0.55"/>
  <text x="160" y="172" text-anchor="middle" fill="#FBBF24" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Daylight Reveals Volume &amp; Time</text>
</svg>`
    },
    {
      title: 'Every Principle Works Together',
      text: 'Light carves form, value guides focus, color sets temperature, perspective builds depth, and proportion balances negative space. Mastering how they harmonize lets you design worlds from scratch!',
      caption: 'Great visual and spatial design weaves light, color, depth, and balance into one voice.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Four interconnected studio pillars: Light, Color, Perspective, and Composition" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <rect width="320" height="180" fill="#0B1020"/>
  <!-- Connecting Web -->
  <g stroke="#475569" stroke-width="1.5">
    <line x1="88" y1="54" x2="232" y2="54"/>
    <line x1="88" y1="126" x2="232" y2="126"/>
    <line x1="88" y1="54" x2="88" y2="126"/>
    <line x1="232" y1="54" x2="232" y2="126"/>
    <line x1="88" y1="54" x2="232" y2="126"/>
    <line x1="232" y1="54" x2="88" y2="126"/>
  </g>
  <!-- Four Nodes -->
  <circle cx="88" cy="54" r="24" fill="#141B33" stroke="#FBBF24" stroke-width="2"/>
  <text x="88" y="57" text-anchor="middle" fill="#FBBF24" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Light</text>
  <circle cx="232" cy="54" r="24" fill="#141B33" stroke="#FB7185" stroke-width="2"/>
  <text x="232" y="57" text-anchor="middle" fill="#FB7185" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Color</text>
  <circle cx="88" cy="126" r="24" fill="#141B33" stroke="#38BDF8" stroke-width="2"/>
  <text x="88" y="129" text-anchor="middle" fill="#38BDF8" font-size="9" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Space</text>
  <circle cx="232" cy="126" r="24" fill="#141B33" stroke="#34D399" stroke-width="2"/>
  <text x="232" y="129" text-anchor="middle" fill="#34D399" font-size="9" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Balance</text>
  <!-- Center Unity Badge -->
  <circle cx="160" cy="90" r="18" fill="#F8FAFC"/>
  <text x="160" y="93" text-anchor="middle" fill="#0B1020" font-size="8.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">ATELIER</text>
</svg>`
    }
  ]
};
