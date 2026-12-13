/**
 * SYNAPSE — Psychology & How We Think Visual Explainer Comics (Levels 1-10, 3 panels each)
 * Every SVG uses viewBox="0 0 320 180", SYNAPSE night palette tokens,
 * and globally unique <defs> IDs (-p{level}p{panel}) so SVGs never collide.
 */

export const PSYCHOLOGY_COMICS = {
  1: [
    {
      title: 'Eyes Capture, Brains Build',
      text: 'Your eyes do not work like a passive video camera! They send raw patterns of light to your visual cortex, which actively guesses 3D depth, distance, and meaning in a fraction of a second.',
      caption: 'Perception is an active brain construction — combining raw sensory input with your prior expectations.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Light entering an eye and transforming into an active brain model" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <linearGradient id="beam-p1p1" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#38BDF8" stop-opacity="0.15"/>
      <stop offset="100%" stop-color="#A78BFA" stop-opacity="0.85"/>
    </linearGradient>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>
  <path d="M 38 92 L 122 66 L 122 118 Z" fill="url(#beam-p1p1)"/>
  <circle cx="38" cy="92" r="14" fill="#141B33" stroke="#38BDF8" stroke-width="2"/>
  <circle cx="38" cy="92" r="5" fill="#38BDF8"/>
  <path d="M 118 92 Q 148 56 178 92 Q 148 128 118 92 Z" fill="#141B33" stroke="#E2E8F0" stroke-width="2"/>
  <circle cx="148" cy="92" r="11" fill="#38BDF8"/>
  <circle cx="148" cy="92" r="5" fill="#0B1020"/>
  <path d="M 180 92 L 214 92" stroke="#A78BFA" stroke-width="2.5" stroke-dasharray="5 4"/>
  <rect x="216" y="54" width="84" height="76" rx="18" fill="#141B33" stroke="#A78BFA" stroke-width="2"/>
  <path d="M 234 92 Q 246 72 258 92 T 282 92" fill="none" stroke="#A78BFA" stroke-width="2.5" stroke-linecap="round"/>
  <circle cx="240" cy="78" r="3" fill="#34D399"/>
  <circle cx="274" cy="106" r="3" fill="#F59E0B"/>
  <rect x="14" y="14" width="122" height="24" rx="8" fill="#141B33" stroke="#38BDF8" stroke-width="1.2"/>
  <text x="75" y="30" text-anchor="middle" fill="#38BDF8" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Raw Light Signals</text>
  <rect x="172" y="142" width="134" height="24" rx="8" fill="#141B33" stroke="#A78BFA" stroke-width="1.2"/>
  <text x="239" y="158" text-anchor="middle" fill="#A78BFA" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Brain Builds 3D Model</text>
</svg>`
    },
    {
      title: 'The Arrow-Fin Trick',
      text: 'Look at the famous Müller-Lyer illusion: both center lines are the exact same length, yet outward fins make the bottom bar look noticeably longer because your brain reads them like room corners!',
      caption: 'Context cues like fins and shadows can hijack your brain’s size estimator even when reality is identical.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Muller-Lyer optical illusion showing two equal lines with inward and outward fins" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <rect width="320" height="180" fill="#0B1020"/>
  <line x1="88" y1="36" x2="88" y2="146" stroke="#34D399" stroke-opacity="0.35" stroke-width="1.5" stroke-dasharray="4 4"/>
  <line x1="232" y1="36" x2="232" y2="146" stroke="#34D399" stroke-opacity="0.35" stroke-width="1.5" stroke-dasharray="4 4"/>
  <!-- Top bar: inward arrows -->
  <line x1="88" y1="64" x2="232" y2="64" stroke="#E2E8F0" stroke-width="3.5" stroke-linecap="round"/>
  <path d="M 106 50 L 88 64 L 106 78" fill="none" stroke="#A78BFA" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 214 50 L 232 64 L 214 78" fill="none" stroke="#A78BFA" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <!-- Bottom bar: outward fins -->
  <line x1="88" y1="118" x2="232" y2="118" stroke="#E2E8F0" stroke-width="3.5" stroke-linecap="round"/>
  <path d="M 70 104 L 88 118 L 70 132" fill="none" stroke="#F59E0B" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 250 104 L 232 118 L 250 132" fill="none" stroke="#F59E0B" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <rect x="92" y="14" width="136" height="22" rx="7" fill="#141B33" stroke="#34D399" stroke-width="1.2"/>
  <text x="160" y="29" text-anchor="middle" fill="#34D399" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Exact Same Length!</text>
  <text x="160" y="162" text-anchor="middle" fill="#94A3B8" font-size="10" font-family="Plus Jakarta Sans, sans-serif">Depth shortcuts bend what looks equal</text>
</svg>`
    },
    {
      title: 'Why Illusions Are Clues',
      text: 'Optical illusions are not bugs in a broken brain — they are glowing footprints of smart shortcuts that usually help us survive, judge distances fast, and spot patterns in dim light!',
      caption: 'Measuring with a ruler reveals where your brain’s fast visual shortcut diverges from physical reality.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Comparing top-down expectations and bottom-up sensory signals meeting in perception" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <rect width="320" height="180" fill="#0B1020"/>
  <rect x="20" y="26" width="120" height="44" rx="12" fill="#141B33" stroke="#38BDF8" stroke-width="1.5"/>
  <text x="80" y="45" text-anchor="middle" fill="#38BDF8" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Bottom-Up</text>
  <text x="80" y="60" text-anchor="middle" fill="#CBD5E1" font-size="9" font-family="Plus Jakarta Sans, sans-serif">Light, edges, color</text>
  <rect x="180" y="26" width="120" height="44" rx="12" fill="#141B33" stroke="#A78BFA" stroke-width="1.5"/>
  <text x="240" y="45" text-anchor="middle" fill="#A78BFA" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Top-Down</text>
  <text x="240" y="60" text-anchor="middle" fill="#CBD5E1" font-size="9" font-family="Plus Jakarta Sans, sans-serif">Memory &amp; context</text>
  <path d="M 80 70 L 146 106" stroke="#38BDF8" stroke-width="2.5" stroke-linecap="round"/>
  <path d="M 240 70 L 174 106" stroke="#A78BFA" stroke-width="2.5" stroke-linecap="round"/>
  <rect x="86" y="108" width="148" height="48" rx="14" fill="#141B33" stroke="#34D399" stroke-width="2"/>
  <text x="160" y="129" text-anchor="middle" fill="#34D399" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">What You Perceive</text>
  <text x="160" y="145" text-anchor="middle" fill="#E2E8F0" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif">Best-guess reality</text>
</svg>`
    }
  ],

  2: [
    {
      title: 'Attention Is a Spotlight',
      text: 'Millions of sights, sounds, and sensations hit your senses every second. To keep from drowning in noise, your brain aims a narrow spotlight of selective attention at one slice at a time!',
      caption: 'Everything inside the beam turns crisp; almost everything outside fades into the dark.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="A bright spotlight beam illuminating one target while other shapes stay dim" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <linearGradient id="spot-p2p1" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#A78BFA" stop-opacity="0.55"/>
      <stop offset="100%" stop-color="#A78BFA" stop-opacity="0.06"/>
    </linearGradient>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>
  <polygon points="160,22 98,158 222,158" fill="url(#spot-p2p1)"/>
  <circle cx="160" cy="24" r="10" fill="#A78BFA"/>
  <!-- Dim ignored objects -->
  <circle cx="52" cy="120" r="12" fill="#141B33" stroke="#475569" stroke-width="1.5"/>
  <rect x="252" y="108" width="24" height="24" rx="5" fill="#141B33" stroke="#475569" stroke-width="1.5"/>
  <!-- Bright focused object -->
  <circle cx="160" cy="118" r="18" fill="#1E293B" stroke="#38BDF8" stroke-width="3"/>
  <circle cx="160" cy="118" r="7" fill="#38BDF8"/>
  <text x="160" y="168" text-anchor="middle" fill="#A78BFA" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Selective Attention Spotlight</text>
</svg>`
    },
    {
      title: 'Inattentional Blindness',
      text: 'When you lock your spotlight tightly onto counting fast passes in a basketball game, a person in a gorilla suit can walk straight across the court and half of viewers never notice!',
      caption: 'Looking directly at something does not guarantee seeing it if your attention is busy elsewhere.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Target path highlighted while an unexpected bright shape passes unnoticed outside focus" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <rect width="320" height="180" fill="#0B1020"/>
  <circle cx="110" cy="86" r="42" fill="#141B33" stroke="#38BDF8" stroke-width="2" stroke-dasharray="6 4"/>
  <circle cx="94" cy="78" r="9" fill="#38BDF8"/>
  <circle cx="126" cy="96" r="9" fill="#38BDF8"/>
  <path d="M 94 78 L 126 96" stroke="#E0F2FE" stroke-width="2"/>
  <text x="110" y="146" text-anchor="middle" fill="#38BDF8" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Task Focus Zone</text>
  <rect x="204" y="54" width="84" height="64" rx="14" fill="#141B33" stroke="#FB7185" stroke-width="2" stroke-dasharray="4 3"/>
  <polygon points="246,66 260,96 232,96" fill="#FB7185" fill-opacity="0.8"/>
  <text x="246" y="111" text-anchor="middle" fill="#FB7185" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Missed Surprise!</text>
  <rect x="64" y="12" width="192" height="22" rx="7" fill="#141B33" stroke="#A78BFA" stroke-width="1.2"/>
  <text x="160" y="27" text-anchor="middle" fill="#E2E8F0" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Narrow Focus = Blind Spots</text>
</svg>`
    },
    {
      title: 'The Multitasking Myth',
      text: 'Humans rarely truly multitask on two thinking jobs. Instead, your brain rapidly toggles back and forth — paying a hidden "switch cost" in wasted time and missed details every single jump!',
      caption: 'Rapid task-switching feels busy, yet single-tasking finishes faster and with fewer errors.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Bar chart comparing steady single-task flow against fragmented multitasking with switch costs" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <rect width="320" height="180" fill="#0B1020"/>
  <text x="20" y="34" fill="#34D399" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Single-Tasking (Smooth Flow)</text>
  <rect x="20" y="42" width="128" height="24" rx="6" fill="#34D399"/>
  <rect x="152" y="42" width="128" height="24" rx="6" fill="#38BDF8"/>
  <text x="84" y="58" text-anchor="middle" fill="#0B1020" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Task A</text>
  <text x="216" y="58" text-anchor="middle" fill="#0B1020" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Task B</text>
  <text x="20" y="102" fill="#FB7185" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Task-Switching (Hidden Switch Tax)</text>
  <rect x="20" y="110" width="44" height="24" rx="5" fill="#34D399"/>
  <rect x="66" y="110" width="16" height="24" rx="4" fill="#FB7185"/>
  <rect x="84" y="110" width="44" height="24" rx="5" fill="#38BDF8"/>
  <rect x="130" y="110" width="16" height="24" rx="4" fill="#FB7185"/>
  <rect x="148" y="110" width="44" height="24" rx="5" fill="#34D399"/>
  <rect x="194" y="110" width="16" height="24" rx="4" fill="#FB7185"/>
  <rect x="212" y="110" width="44" height="24" rx="5" fill="#38BDF8"/>
  <rect x="258" y="110" width="42" height="24" rx="5" fill="#FB7185" fill-opacity="0.4" stroke="#FB7185" stroke-dasharray="3 2"/>
  <text x="160" y="162" text-anchor="middle" fill="#CBD5E1" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif">Red gaps = lost time refinding your place</text>
</svg>`
    }
  ],

  3: [
    {
      title: 'Your Mental Workbench',
      text: 'Working memory is your brain’s tiny live scratchpad — where you hold a phone number, a math step, or a sentence while you work on it. Most people only have about 4 active slots!',
      caption: 'Unlike long-term memory, your working-memory workbench fills up fast and drops extra items.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Four glowing working memory slots with extra items spilling over the edge" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <rect width="320" height="180" fill="#0B1020"/>
  <rect x="26" y="56" width="212" height="66" rx="14" fill="#141B33" stroke="#38BDF8" stroke-width="2"/>
  <rect x="38" y="70" width="40" height="38" rx="8" fill="#38BDF8" fill-opacity="0.25" stroke="#38BDF8" stroke-width="1.5"/>
  <rect x="88" y="70" width="40" height="38" rx="8" fill="#38BDF8" fill-opacity="0.25" stroke="#38BDF8" stroke-width="1.5"/>
  <rect x="138" y="70" width="40" height="38" rx="8" fill="#38BDF8" fill-opacity="0.25" stroke="#38BDF8" stroke-width="1.5"/>
  <rect x="188" y="70" width="40" height="38" rx="8" fill="#38BDF8" fill-opacity="0.25" stroke="#38BDF8" stroke-width="1.5"/>
  <text x="58" y="93" text-anchor="middle" fill="#E0F2FE" font-size="13" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">1</text>
  <text x="108" y="93" text-anchor="middle" fill="#E0F2FE" font-size="13" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">2</text>
  <text x="158" y="93" text-anchor="middle" fill="#E0F2FE" font-size="13" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">3</text>
  <text x="208" y="93" text-anchor="middle" fill="#E0F2FE" font-size="13" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">4</text>
  <!-- Spilling items -->
  <rect x="256" y="74" width="32" height="30" rx="7" fill="#FB7185" fill-opacity="0.25" stroke="#FB7185" stroke-width="1.5" transform="rotate(14 272 89)"/>
  <text x="272" y="93" text-anchor="middle" fill="#FB7185" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">5!</text>
  <text x="132" y="34" text-anchor="middle" fill="#38BDF8" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Working Memory ≈ 4 Active Slots</text>
  <text x="160" y="156" text-anchor="middle" fill="#94A3B8" font-size="10" font-family="Plus Jakarta Sans, sans-serif">Too many loose facts cause instant cognitive overload</text>
</svg>`
    },
    {
      title: 'The Superpower of Chunking',
      text: 'Try remembering C-A-T-D-O-G-S-U-N as 9 random letters — tough! Group them into 3 meaningful chunks (CAT · DOG · SUN) and they suddenly take just 3 slots on your workbench!',
      caption: 'Chunking packs small bits into meaningful bundles so your 4 slots hold far more information.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Nine scattered letters grouped into three neat meaningful chunks" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <rect width="320" height="180" fill="#0B1020"/>
  <text x="160" y="28" text-anchor="middle" fill="#94A3B8" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">9 Loose Letters (Overload!)</text>
  <text x="160" y="54" text-anchor="middle" fill="#FB7185" font-size="14" font-family="monospace" font-weight="700" letter-spacing="4">C A T D O G S U N</text>
  <path d="M 160 66 L 160 88" stroke="#34D399" stroke-width="2.5" stroke-linecap="round"/>
  <path d="M 152 80 L 160 89 L 168 80" fill="none" stroke="#34D399" stroke-width="2.5" stroke-linecap="round"/>
  <rect x="28" y="98" width="76" height="40" rx="10" fill="#141B33" stroke="#34D399" stroke-width="2"/>
  <rect x="122" y="98" width="76" height="40" rx="10" fill="#141B33" stroke="#38BDF8" stroke-width="2"/>
  <rect x="216" y="98" width="76" height="40" rx="10" fill="#141B33" stroke="#A78BFA" stroke-width="2"/>
  <text x="66" y="123" text-anchor="middle" fill="#34D399" font-size="14" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">CAT</text>
  <text x="160" y="123" text-anchor="middle" fill="#38BDF8" font-size="14" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">DOG</text>
  <text x="254" y="123" text-anchor="middle" fill="#A78BFA" font-size="14" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">SUN</text>
  <text x="160" y="162" text-anchor="middle" fill="#34D399" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">3 Meaningful Chunks = Easy Recall!</text>
</svg>`
    },
    {
      title: 'Offload & Organize',
      text: 'Great thinkers do not force their workbench to hold everything at once. Sketching diagrams, grouping steps, and connecting new ideas to long-term knowledge frees your working memory to solve!',
      caption: 'Clear the clutter on your scratchpad so your brain can focus on deep understanding.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Working memory linking cleanly to a huge long-term memory library" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <rect width="320" height="180" fill="#0B1020"/>
  <rect x="22" y="54" width="104" height="72" rx="14" fill="#141B33" stroke="#38BDF8" stroke-width="2"/>
  <text x="74" y="84" text-anchor="middle" fill="#38BDF8" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Working</text>
  <text x="74" y="99" text-anchor="middle" fill="#38BDF8" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Memory</text>
  <text x="74" y="114" text-anchor="middle" fill="#94A3B8" font-size="8.5" font-family="Plus Jakarta Sans, sans-serif">Tiny &amp; Fast</text>
  <path d="M 132 82 L 176 82" stroke="#34D399" stroke-width="2.5"/>
  <path d="M 176 98 L 132 98" stroke="#A78BFA" stroke-width="2.5"/>
  <rect x="182" y="34" width="116" height="112" rx="16" fill="#141B33" stroke="#A78BFA" stroke-width="2"/>
  <text x="240" y="68" text-anchor="middle" fill="#A78BFA" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Long-Term</text>
  <text x="240" y="84" text-anchor="middle" fill="#A78BFA" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Library</text>
  <line x1="204" y1="102" x2="276" y2="102" stroke="#334155" stroke-width="2"/>
  <line x1="204" y1="116" x2="264" y2="116" stroke="#334155" stroke-width="2"/>
  <line x1="204" y1="130" x2="270" y2="130" stroke="#334155" stroke-width="2"/>
  <text x="160" y="166" text-anchor="middle" fill="#CBD5E1" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif">Chunking bridges your scratchpad to lasting knowledge</text>
</svg>`
    }
  ],

  4: [
    {
      title: 'The Steep Drop of Forgetting',
      text: 'In 1885, Hermann Ebbinghaus memorized nonsense syllables and discovered a startling curve: without review, brand-new memories drop steeply within the first 24 hours!',
      caption: 'Forgetting is not failure — it is your brain clearing out signals that never proved useful again.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Ebbinghaus forgetting curve dropping steeply over time" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <rect width="320" height="180" fill="#0B1020"/>
  <line x1="42" y1="26" x2="42" y2="142" stroke="#475569" stroke-width="1.5"/>
  <line x1="42" y1="142" x2="294" y2="142" stroke="#475569" stroke-width="1.5"/>
  <path d="M 46 36 Q 82 118 148 128 T 288 136" fill="none" stroke="#FB7185" stroke-width="3.5" stroke-linecap="round"/>
  <circle cx="46" cy="36" r="4.5" fill="#38BDF8"/>
  <circle cx="110" cy="116" r="4.5" fill="#FB7185"/>
  <text x="58" y="34" fill="#38BDF8" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">100% Day 0</text>
  <text x="122" y="112" fill="#FB7185" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Rapid Drop!</text>
  <text x="168" y="162" text-anchor="middle" fill="#94A3B8" font-size="10" font-family="Plus Jakarta Sans, sans-serif">Time Without Review →</text>
</svg>`
    },
    {
      title: 'Spaced Repetition Resets',
      text: 'When you revisit an idea right before it fades — say Day 1, Day 3, and Day 7 — each retrieval sends a "KEEP THIS!" signal, making the forgetting curve flatter and stronger every single time!',
      caption: 'Short, spaced reviews crush one giant late-night cramming session.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Spaced review spikes flattening the forgetting curve over days" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <rect width="320" height="180" fill="#0B1020"/>
  <line x1="38" y1="26" x2="38" y2="142" stroke="#475569" stroke-width="1.5"/>
  <line x1="38" y1="142" x2="296" y2="142" stroke="#475569" stroke-width="1.5"/>
  <path d="M 42 36 Q 68 96 92 104 L 94 36 Q 134 74 172 80 L 174 36 Q 230 56 290 60" fill="none" stroke="#34D399" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="94" cy="36" r="4.5" fill="#F59E0B"/>
  <circle cx="174" cy="36" r="4.5" fill="#F59E0B"/>
  <text x="94" y="24" text-anchor="middle" fill="#F59E0B" font-size="9" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Review 1</text>
  <text x="174" y="24" text-anchor="middle" fill="#F59E0B" font-size="9" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Review 2</text>
  <text x="168" y="162" text-anchor="middle" fill="#34D399" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Each Spaced Recall Flattens the Curve!</text>
</svg>`
    },
    {
      title: 'Pulling Beats Re-Reading',
      text: 'Passively highlighting feels smooth, yet active retrieval — closing the book and pulling the answer out of your own head — is what physically strengthens memory pathways!',
      caption: 'A little healthy struggle during recall is the exact feeling of long-term memory locking in.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Comparing passive rereading with active retrieval practice" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <rect width="320" height="180" fill="#0B1020"/>
  <rect x="22" y="34" width="124" height="104" rx="14" fill="#141B33" stroke="#475569" stroke-width="1.5"/>
  <text x="84" y="60" text-anchor="middle" fill="#94A3B8" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Re-Reading</text>
  <rect x="44" y="74" width="80" height="12" rx="4" fill="#334155"/>
  <rect x="44" y="94" width="52" height="12" rx="4" fill="#334155"/>
  <text x="84" y="124" text-anchor="middle" fill="#FB7185" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif">Fades Quickly</text>
  <rect x="174" y="34" width="124" height="104" rx="14" fill="#141B33" stroke="#38BDF8" stroke-width="2"/>
  <text x="236" y="60" text-anchor="middle" fill="#38BDF8" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Active Recall</text>
  <circle cx="236" cy="92" r="16" fill="#38BDF8" fill-opacity="0.2" stroke="#38BDF8" stroke-width="2"/>
  <text x="236" y="97" text-anchor="middle" fill="#E0F2FE" font-size="14" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">?</text>
  <text x="236" y="124" text-anchor="middle" fill="#34D399" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Deeply Wired!</text>
  <text x="160" y="162" text-anchor="middle" fill="#CBD5E1" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif">Quizzing yourself builds stronger traces than staring</text>
</svg>`
    }
  ],

  5: [
    {
      title: 'Meet System 1: Fast Autopilot',
      text: 'What is 2 + 2? You answered before you even finished reading! System 1 is fast, automatic, intuitive, and effortless — great for recognizing a friend’s face or dodging a flying ball.',
      caption: 'Fast thinking handles thousands of snap judgments every day without draining mental energy.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Fast lane lightning arrow representing System 1 intuitive thinking" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <rect width="320" height="180" fill="#0B1020"/>
  <rect x="24" y="42" width="272" height="86" rx="18" fill="#141B33" stroke="#F59E0B" stroke-width="2"/>
  <polygon points="84,58 64,90 82,90 72,116 106,80 86,80" fill="#F59E0B"/>
  <text x="196" y="78" text-anchor="middle" fill="#F59E0B" font-size="13" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">SYSTEM 1 · FAST</text>
  <text x="196" y="98" text-anchor="middle" fill="#E2E8F0" font-size="10" font-family="Plus Jakarta Sans, sans-serif">Instant · Intuitive · Automatic</text>
  <text x="160" y="156" text-anchor="middle" fill="#CBD5E1" font-size="10" font-family="Plus Jakarta Sans, sans-serif">Great for 2 + 2 or reading emotions in a glance</text>
</svg>`
    },
    {
      title: 'Meet System 2: Slow Detective',
      text: 'Now try 17 × 24 in your head! Suddenly you pause, focus, and step through the math carefully. System 2 is deliberate, analytical, and effortful — your brain’s fact-checking detective.',
      caption: 'Slow thinking takes real effort, so your brain prefers to keep it resting until a puzzle calls for it.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Deliberate magnifying glass and gears representing System 2 analytical thinking" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <rect width="320" height="180" fill="#0B1020"/>
  <rect x="24" y="42" width="272" height="86" rx="18" fill="#141B33" stroke="#38BDF8" stroke-width="2"/>
  <circle cx="82" cy="82" r="18" fill="none" stroke="#38BDF8" stroke-width="3"/>
  <line x1="95" y1="95" x2="108" y2="108" stroke="#38BDF8" stroke-width="4" stroke-linecap="round"/>
  <text x="200" y="78" text-anchor="middle" fill="#38BDF8" font-size="13" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">SYSTEM 2 · SLOW</text>
  <text x="200" y="98" text-anchor="middle" fill="#E2E8F0" font-size="10" font-family="Plus Jakarta Sans, sans-serif">Careful · Logical · Step-by-Step</text>
  <text x="160" y="156" text-anchor="middle" fill="#CBD5E1" font-size="10" font-family="Plus Jakarta Sans, sans-serif">Needed for 17 × 24, tricky riddles, and big choices</text>
</svg>`
    },
    {
      title: 'When Autopilot Trips Up',
      text: 'A bat and ball cost $1.10 total; the bat costs $1.00 more than the ball. System 1 yells "10 cents!" — yet pausing for System 2 checks the math: $1.05 + $0.05 = $1.10!',
      caption: 'Wisdom isn’t turning off System 1 — it’s knowing WHEN to tap the brakes and call in System 2.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Fast intuitive guess crossed out and replaced by careful checked answer" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <rect width="320" height="180" fill="#0B1020"/>
  <rect x="22" y="38" width="124" height="92" rx="14" fill="#141B33" stroke="#FB7185" stroke-width="1.8"/>
  <text x="84" y="64" text-anchor="middle" fill="#FB7185" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Snap Guess</text>
  <text x="84" y="94" text-anchor="middle" fill="#E2E8F0" font-size="16" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">10¢</text>
  <text x="84" y="116" text-anchor="middle" fill="#94A3B8" font-size="9" font-family="Plus Jakarta Sans, sans-serif">$1.10 + $0.10 = $1.20!</text>
  <path d="M 152 84 L 168 84" stroke="#34D399" stroke-width="2.5"/>
  <rect x="174" y="38" width="124" height="92" rx="14" fill="#141B33" stroke="#34D399" stroke-width="2"/>
  <text x="236" y="64" text-anchor="middle" fill="#34D399" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Checked Math</text>
  <text x="236" y="94" text-anchor="middle" fill="#34D399" font-size="16" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">5¢</text>
  <text x="236" y="116" text-anchor="middle" fill="#CBD5E1" font-size="9" font-family="Plus Jakarta Sans, sans-serif">$1.05 + $0.05 = $1.10</text>
  <text x="160" y="158" text-anchor="middle" fill="#F59E0B" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Pause + Verify Beats Snap Traps!</text>
</svg>`
    }
  ],

  6: [
    {
      title: 'The Mental Echo Filter',
      text: 'Once we hold a favorite belief, our brain acts like a picky bouncer: it waves in evidence that agrees with us and quietly blocks or doubts clues that challenge our view!',
      caption: 'Confirmation bias makes us feel 100% certain even when we only looked at half the evidence.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="A mental filter funnel passing matching evidence while bouncing away contradicting evidence" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <rect width="320" height="180" fill="#0B1020"/>
  <!-- Incoming clues -->
  <circle cx="44" cy="54" r="10" fill="#34D399"/>
  <circle cx="44" cy="94" r="10" fill="#FB7185"/>
  <circle cx="44" cy="134" r="10" fill="#34D399"/>
  <!-- Filter wall -->
  <rect x="136" y="30" width="16" height="122" rx="6" fill="#141B33" stroke="#F59E0B" stroke-width="2"/>
  <path d="M 58 54 L 222 72" stroke="#34D399" stroke-width="2.5"/>
  <path d="M 58 134 L 222 108" stroke="#34D399" stroke-width="2.5"/>
  <path d="M 58 94 L 130 94 L 98 118" fill="none" stroke="#FB7185" stroke-width="2.5" stroke-dasharray="4 3"/>
  <rect x="228" y="60" width="74" height="60" rx="14" fill="#141B33" stroke="#34D399" stroke-width="2"/>
  <text x="265" y="88" text-anchor="middle" fill="#34D399" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">My Belief</text>
  <text x="265" y="104" text-anchor="middle" fill="#CBD5E1" font-size="8.5" font-family="Plus Jakarta Sans, sans-serif">Unchallenged</text>
  <text x="160" y="168" text-anchor="middle" fill="#F59E0B" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Confirmation Filter Blocks Disconfirming Clues</text>
</svg>`
    },
    {
      title: 'The 2-4-6 Number Test',
      text: 'Psychologist Peter Wason gave people "2, 4, 6" and asked them to guess his secret rule. Almost everyone tested "8, 10, 12" — never trying "1, 2, 3" to test if their guess was too narrow!',
      caption: 'Testing ONLY examples that fit your hunch never tells you when your rule is wrong.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="2 4 6 rule discovery showing narrow confirming test versus broad falsifying test" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <rect width="320" height="180" fill="#0B1020"/>
  <rect x="96" y="18" width="128" height="32" rx="10" fill="#141B33" stroke="#A78BFA" stroke-width="1.8"/>
  <text x="160" y="39" text-anchor="middle" fill="#E2E8F0" font-size="13" font-family="monospace" font-weight="700">2 · 4 · 6  ✓</text>
  <rect x="20" y="72" width="128" height="66" rx="12" fill="#141B33" stroke="#FB7185" stroke-width="1.5"/>
  <text x="84" y="94" text-anchor="middle" fill="#FB7185" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Confirming Test</text>
  <text x="84" y="114" text-anchor="middle" fill="#E2E8F0" font-size="12" font-family="monospace">8, 10, 12 ✓</text>
  <text x="84" y="130" text-anchor="middle" fill="#94A3B8" font-size="8.5" font-family="Plus Jakarta Sans, sans-serif">Still misses true rule!</text>
  <rect x="172" y="72" width="128" height="66" rx="12" fill="#141B33" stroke="#34D399" stroke-width="2"/>
  <text x="236" y="94" text-anchor="middle" fill="#34D399" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Falsifying Test</text>
  <text x="236" y="114" text-anchor="middle" fill="#E2E8F0" font-size="12" font-family="monospace">1, 2, 3 ✓</text>
  <text x="236" y="130" text-anchor="middle" fill="#34D399" font-size="8.5" font-family="Plus Jakarta Sans, sans-serif">Rule: Any rising trio!</text>
  <text x="160" y="162" text-anchor="middle" fill="#CBD5E1" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif">Trying to disprove your guess reveals the real truth</text>
</svg>`
    },
    {
      title: 'Scientist Mode: Seek Disproof',
      text: 'The antidote to bias isn’t pretending you have none — it is actively asking "What evidence would change my mind?" and inviting smart counter-examples before deciding!',
      caption: 'Curiosity beats certainty: testing both sides turns blind spots into clear vision.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Balanced scale weighing supporting clues and challenging clues equally" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <rect width="320" height="180" fill="#0B1020"/>
  <line x1="160" y1="44" x2="160" y2="132" stroke="#94A3B8" stroke-width="3"/>
  <line x1="76" y1="68" x2="244" y2="68" stroke="#38BDF8" stroke-width="3" stroke-linecap="round"/>
  <circle cx="160" cy="68" r="6" fill="#38BDF8"/>
  <rect x="40" y="84" width="72" height="34" rx="10" fill="#141B33" stroke="#34D399" stroke-width="1.8"/>
  <text x="76" y="105" text-anchor="middle" fill="#34D399" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Pro Clues</text>
  <rect x="208" y="84" width="72" height="34" rx="10" fill="#141B33" stroke="#F59E0B" stroke-width="1.8"/>
  <text x="244" y="105" text-anchor="middle" fill="#F59E0B" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Counter Clues</text>
  <rect x="122" y="132" width="76" height="10" rx="5" fill="#475569"/>
  <text x="160" y="164" text-anchor="middle" fill="#38BDF8" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Ask: "What Could Prove Me Wrong?"</text>
</svg>`
    }
  ],

  7: [
    {
      title: 'The 3-Step Habit Loop',
      text: 'Roughly 40% of your daily actions run on automatic habit loops! Every loop has three gears: a Cue (trigger), a Routine (the action you take), and a Reward (the payoff your brain craves).',
      caption: 'Once wired together, a cue fires the routine almost before conscious willpower wakes up.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Circular habit loop connecting Cue, Routine, and Reward" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <rect width="320" height="180" fill="#0B1020"/>
  <circle cx="160" cy="92" r="52" fill="none" stroke="#334155" stroke-width="3" stroke-dasharray="6 5"/>
  <rect x="118" y="20" width="84" height="30" rx="10" fill="#141B33" stroke="#38BDF8" stroke-width="2"/>
  <text x="160" y="39" text-anchor="middle" fill="#38BDF8" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">1. CUE</text>
  <rect x="206" y="106" width="92" height="30" rx="10" fill="#141B33" stroke="#F59E0B" stroke-width="2"/>
  <text x="252" y="125" text-anchor="middle" fill="#F59E0B" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">2. ROUTINE</text>
  <rect x="22" y="106" width="92" height="30" rx="10" fill="#141B33" stroke="#34D399" stroke-width="2"/>
  <text x="68" y="125" text-anchor="middle" fill="#34D399" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">3. REWARD</text>
  <text x="160" y="166" text-anchor="middle" fill="#CBD5E1" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif">Cue → Routine → Reward repeats automatically</text>
</svg>`
    },
    {
      title: 'Dopamine Anticipates',
      text: 'Surprising brain science: dopamine spikes most strongly when you spot the CUE and anticipate the reward — like hearing a phone notification ping — driving the urge to act!',
      caption: 'Your brain learns to crave the cue itself, which is why environment design matters so much.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Waveform showing dopamine spiking at the cue before the reward arrives" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <rect width="320" height="180" fill="#0B1020"/>
  <line x1="34" y1="136" x2="290" y2="136" stroke="#475569" stroke-width="1.5"/>
  <path d="M 38 124 L 84 124 L 106 44 L 128 118 L 210 118 L 226 98 L 244 124 L 286 124" fill="none" stroke="#F59E0B" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="106" cy="44" r="5" fill="#F59E0B"/>
  <text x="106" y="30" text-anchor="middle" fill="#F59E0B" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Cue Spike! (Craving)</text>
  <text x="226" y="88" text-anchor="middle" fill="#34D399" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Reward</text>
  <text x="160" y="160" text-anchor="middle" fill="#CBD5E1" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif">Spotting the trigger sparks the urge to run the routine</text>
</svg>`
    },
    {
      title: 'Rewire Instead of Erase',
      text: 'Trying to crush a habit with pure willpower rarely lasts. Instead, keep the same Cue and Reward, swap in a healthier Routine, and make good cues super visible while hiding bad ones!',
      caption: 'Small environment tweaks beat brute-force willpower every single week.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Swapping an unhelpful routine block for a healthy routine between the same cue and reward" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <rect width="320" height="180" fill="#0B1020"/>
  <rect x="18" y="64" width="66" height="44" rx="10" fill="#141B33" stroke="#38BDF8" stroke-width="1.8"/>
  <text x="51" y="90" text-anchor="middle" fill="#38BDF8" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Same Cue</text>
  <rect x="112" y="24" width="96" height="34" rx="9" fill="#141B33" stroke="#FB7185" stroke-width="1.5" stroke-dasharray="4 3"/>
  <text x="160" y="45" text-anchor="middle" fill="#FB7185" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif">Old Routine ✕</text>
  <rect x="112" y="72" width="96" height="40" rx="10" fill="#141B33" stroke="#34D399" stroke-width="2"/>
  <text x="160" y="96" text-anchor="middle" fill="#34D399" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">New Routine ✓</text>
  <rect x="236" y="64" width="66" height="44" rx="10" fill="#141B33" stroke="#A78BFA" stroke-width="1.8"/>
  <text x="269" y="90" text-anchor="middle" fill="#A78BFA" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Reward</text>
  <line x1="84" y1="88" x2="112" y2="88" stroke="#34D399" stroke-width="2"/>
  <line x1="208" y1="88" x2="236" y2="88" stroke="#34D399" stroke-width="2"/>
  <text x="160" y="156" text-anchor="middle" fill="#CBD5E1" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif">Keep the trigger &amp; payoff — upgrade the middle step!</text>
</svg>`
    }
  ],

  8: [
    {
      title: 'The Inverted-U Curve',
      text: 'Is stress always bad? Not quite! Psychologists Yerkes and Dodson mapped an upside-down U: zero challenge leaves us sleepy and bored, while moderate energizing arousal sparks peak focus!',
      caption: 'Too little arousal = drowsy drift; too much = panic overload; the middle = optimal flow.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Yerkes-Dodson inverted U curve showing peak performance at moderate arousal" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <rect width="320" height="180" fill="#0B1020"/>
  <line x1="36" y1="142" x2="292" y2="142" stroke="#475569" stroke-width="1.5"/>
  <path d="M 46 136 Q 160 -20 274 136" fill="none" stroke="#34D399" stroke-width="3.5" stroke-linecap="round"/>
  <circle cx="160" cy="58" r="6" fill="#34D399"/>
  <rect x="108" y="16" width="104" height="24" rx="8" fill="#141B33" stroke="#34D399" stroke-width="1.5"/>
  <text x="160" y="32" text-anchor="middle" fill="#34D399" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Peak Flow Zone</text>
  <text x="64" y="162" text-anchor="middle" fill="#94A3B8" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif">Bored</text>
  <text x="160" y="162" text-anchor="middle" fill="#34D399" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Energized</text>
  <text x="258" y="162" text-anchor="middle" fill="#FB7185" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif">Overloaded</text>
</svg>`
    },
    {
      title: 'Alarm vs. Thinking Brain',
      text: 'When stress spikes past your sweet spot, your brain’s rapid alarm center (amygdala) floods your body with adrenaline — temporarily dimming your prefrontal cortex’s calm problem-solving.',
      caption: 'That "blanking out" feeling under intense pressure is biology, not a lack of intelligence.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Amygdala alarm glowing red while prefrontal cortex dims during high stress" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <rect width="320" height="180" fill="#0B1020"/>
  <rect x="24" y="42" width="122" height="82" rx="14" fill="#141B33" stroke="#FB7185" stroke-width="2"/>
  <circle cx="85" cy="74" r="14" fill="#FB7185" fill-opacity="0.3" stroke="#FB7185" stroke-width="2"/>
  <text x="85" y="110" text-anchor="middle" fill="#FB7185" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Amygdala Alarm</text>
  <path d="M 150 83 L 172 83" stroke="#FB7185" stroke-width="2.5" stroke-dasharray="4 3"/>
  <rect x="176" y="42" width="122" height="82" rx="14" fill="#141B33" stroke="#475569" stroke-width="1.8"/>
  <text x="237" y="78" text-anchor="middle" fill="#94A3B8" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Prefrontal Cortex</text>
  <text x="237" y="96" text-anchor="middle" fill="#64748B" font-size="9" font-family="Plus Jakarta Sans, sans-serif">Temporarily Dimmed</text>
  <text x="160" y="156" text-anchor="middle" fill="#CBD5E1" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif">Extreme panic hijacks calm working memory</text>
</svg>`
    },
    {
      title: 'Dialing Back Into Flow',
      text: 'You hold real physiological brakes! Slow exhales (like 4-second inhale, 6-second exhale) and reframing butterflies as "my body is fueling up to help me" steer you right back to the peak!',
      caption: 'Reframing stress + slow breathing brings your thinking brain back online in seconds.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Calm breathing wave guiding arousal marker back to the green peak" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <rect width="320" height="180" fill="#0B1020"/>
  <path d="M 24 96 Q 64 46 104 96 T 184 96 T 264 96 T 304 96" fill="none" stroke="#38BDF8" stroke-width="3" stroke-linecap="round"/>
  <rect x="34" y="22" width="118" height="26" rx="8" fill="#141B33" stroke="#38BDF8" stroke-width="1.5"/>
  <text x="93" y="39" text-anchor="middle" fill="#38BDF8" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Slow Exhale Brake</text>
  <rect x="168" y="130" width="124" height="26" rx="8" fill="#141B33" stroke="#34D399" stroke-width="1.5"/>
  <text x="230" y="147" text-anchor="middle" fill="#34D399" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Back to Peak Flow!</text>
</svg>`
    }
  ],

  9: [
    {
      title: 'Neurons That Fire Together',
      text: 'Your brain is not carved in stone — it is a living forest of ~86 billion neurons! Every time you practice a skill, tiny connections called synapses fire together and gradually wire stronger.',
      caption: 'Neuroplasticity means your brain physically reshapes itself based on what you practice.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Glowing neural nodes connected by thickening glowing pathways" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <rect width="320" height="180" fill="#0B1020"/>
  <line x1="60" y1="90" x2="156" y2="56" stroke="#34D399" stroke-width="4" stroke-linecap="round"/>
  <line x1="156" y1="56" x2="260" y2="90" stroke="#34D399" stroke-width="4" stroke-linecap="round"/>
  <line x1="60" y1="90" x2="156" y2="124" stroke="#334155" stroke-width="1.5"/>
  <line x1="156" y1="124" x2="260" y2="90" stroke="#334155" stroke-width="1.5"/>
  <circle cx="60" cy="90" r="14" fill="#141B33" stroke="#38BDF8" stroke-width="2.5"/>
  <circle cx="156" cy="56" r="14" fill="#141B33" stroke="#34D399" stroke-width="2.5"/>
  <circle cx="156" cy="124" r="10" fill="#141B33" stroke="#475569" stroke-width="1.5"/>
  <circle cx="260" cy="90" r="14" fill="#141B33" stroke="#A78BFA" stroke-width="2.5"/>
  <text x="160" y="162" text-anchor="middle" fill="#34D399" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Practice Thickens Active Neural Highways</text>
</svg>`
    },
    {
      title: 'Mistakes Spark Growth',
      text: 'Brain scans reveal something awesome: when you make a mistake and reflect on why, your brain’s error-monitoring circuits light up brightly — triggering the exact signal that upgrades the pathway!',
      caption: 'Effortless wins barely change your brain; productive struggle with feedback builds new wiring.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Step-up progression from mistake to feedback to stronger neural link" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <rect width="320" height="180" fill="#0B1020"/>
  <rect x="20" y="96" width="76" height="40" rx="10" fill="#141B33" stroke="#F59E0B" stroke-width="1.8"/>
  <text x="58" y="120" text-anchor="middle" fill="#F59E0B" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">1. Mistake</text>
  <rect x="122" y="64" width="76" height="40" rx="10" fill="#141B33" stroke="#38BDF8" stroke-width="1.8"/>
  <text x="160" y="88" text-anchor="middle" fill="#38BDF8" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">2. Adjust</text>
  <rect x="224" y="32" width="76" height="40" rx="10" fill="#141B33" stroke="#34D399" stroke-width="2"/>
  <text x="262" y="56" text-anchor="middle" fill="#34D399" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">3. Rewire!</text>
  <path d="M 96 106 L 122 88" stroke="#94A3B8" stroke-width="2"/>
  <path d="M 198 74 L 224 56" stroke="#34D399" stroke-width="2"/>
  <text x="160" y="162" text-anchor="middle" fill="#CBD5E1" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif">Feedback + strategy turns stumbles into skill</text>
</svg>`
    },
    {
      title: 'The Power of "Yet"',
      text: 'Fixed mindset says "I’m just not a math person." Growth mindset adds one tiny, mighty word — "I haven’t mastered this YET" — plus new strategies, feedback, and spaced practice!',
      caption: 'Growth mindset is not just trying harder blindly; it is pairing belief in growth with smarter strategies.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Comparing a closed wall of fixed mindset with an open ascending bridge of not yet" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <rect width="320" height="180" fill="#0B1020"/>
  <rect x="24" y="42" width="118" height="84" rx="14" fill="#141B33" stroke="#475569" stroke-width="1.8"/>
  <text x="83" y="76" text-anchor="middle" fill="#94A3B8" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Fixed Mindset</text>
  <text x="83" y="98" text-anchor="middle" fill="#FB7185" font-size="10" font-family="Plus Jakarta Sans, sans-serif">"I can’t do this."</text>
  <rect x="172" y="42" width="124" height="84" rx="14" fill="#141B33" stroke="#34D399" stroke-width="2"/>
  <text x="234" y="74" text-anchor="middle" fill="#34D399" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Growth Mindset</text>
  <text x="234" y="96" text-anchor="middle" fill="#E2E8F0" font-size="10" font-family="Plus Jakarta Sans, sans-serif">"Not YET — let’s</text>
  <text x="234" y="110" text-anchor="middle" fill="#34D399" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">try a new angle!"</text>
  <text x="160" y="158" text-anchor="middle" fill="#38BDF8" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Strategy + Feedback + Practice = Plasticity</text>
</svg>`
    }
  ],

  10: [
    {
      title: 'Two Lenses, One Moment',
      text: 'The same event can look totally different from two seats! A teammate who snaps in frustration might look "rude" from across the room — yet up close, they may be exhausted and overwhelmed.',
      caption: 'Perspective-taking means stepping mentally into another person’s context before judging.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Two overlapping colored lenses illuminating a shared central event" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <rect width="320" height="180" fill="#0B1020"/>
  <circle cx="122" cy="86" r="46" fill="#38BDF8" fill-opacity="0.18" stroke="#38BDF8" stroke-width="2"/>
  <circle cx="198" cy="86" r="46" fill="#34D399" fill-opacity="0.18" stroke="#34D399" stroke-width="2"/>
  <text x="98" y="90" text-anchor="middle" fill="#38BDF8" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">My View</text>
  <text x="222" y="90" text-anchor="middle" fill="#34D399" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Their View</text>
  <text x="160" y="90" text-anchor="middle" fill="#E2E8F0" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Shared</text>
  <text x="160" y="160" text-anchor="middle" fill="#CBD5E1" font-size="10" font-family="Plus Jakarta Sans, sans-serif">Stepping into both lenses unlocks real understanding</text>
</svg>`
    },
    {
      title: 'The Attribution Shortcut',
      text: 'Watch out for the Fundamental Attribution Error! When WE arrive late, we blame traffic (the situation). When SOMEONE ELSE arrives late, our brain jumps to "they’re careless" (their character)!',
      caption: 'We see our own hidden circumstances clearly, but often miss the invisible pressures others carry.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Comparing situation blame for self versus personality blame for others" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <rect width="320" height="180" fill="#0B1020"/>
  <rect x="20" y="34" width="128" height="92" rx="14" fill="#141B33" stroke="#38BDF8" stroke-width="1.8"/>
  <text x="84" y="60" text-anchor="middle" fill="#38BDF8" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">When I’m Late</text>
  <text x="84" y="88" text-anchor="middle" fill="#E2E8F0" font-size="10" font-family="Plus Jakarta Sans, sans-serif">"Wild traffic!"</text>
  <text x="84" y="108" text-anchor="middle" fill="#34D399" font-size="9" font-family="Plus Jakarta Sans, sans-serif">(Situation)</text>
  <rect x="172" y="34" width="128" height="92" rx="14" fill="#141B33" stroke="#FB7185" stroke-width="1.8"/>
  <text x="236" y="60" text-anchor="middle" fill="#FB7185" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">When They’re Late</text>
  <text x="236" y="88" text-anchor="middle" fill="#E2E8F0" font-size="10" font-family="Plus Jakarta Sans, sans-serif">"So careless!"</text>
  <text x="236" y="108" text-anchor="middle" fill="#FB7185" font-size="9" font-family="Plus Jakarta Sans, sans-serif">(Character Trap)</text>
  <text x="160" y="158" text-anchor="middle" fill="#F59E0B" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Check Hidden Context Before Labeling!</text>
</svg>`
    },
    {
      title: 'Curious Questions Build Trust',
      text: 'True empathy blends two skills: understanding another person’s thoughts (cognitive empathy) and caring about how they feel. Asking curious questions instead of assuming turns conflict into teamwork!',
      caption: 'Understanding how minds work helps us think clearer — and treat each other kinder.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Two people connected by a glowing bridge of curious listening and shared trust" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <rect width="320" height="180" fill="#0B1020"/>
  <circle cx="64" cy="84" r="22" fill="#141B33" stroke="#A78BFA" stroke-width="2"/>
  <text x="64" y="88" text-anchor="middle" fill="#A78BFA" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">You</text>
  <circle cx="256" cy="84" r="22" fill="#141B33" stroke="#34D399" stroke-width="2"/>
  <text x="256" y="88" text-anchor="middle" fill="#34D399" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Peer</text>
  <path d="M 90 74 Q 160 40 230 74" fill="none" stroke="#38BDF8" stroke-width="2.5" stroke-linecap="round"/>
  <path d="M 230 94 Q 160 128 90 94" fill="none" stroke="#34D399" stroke-width="2.5" stroke-linecap="round"/>
  <text x="160" y="54" text-anchor="middle" fill="#38BDF8" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Curious Listening</text>
  <text x="160" y="122" text-anchor="middle" fill="#34D399" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Shared Context</text>
  <text x="160" y="160" text-anchor="middle" fill="#E2E8F0" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Empathy Turns Friction Into Collaboration</text>
</svg>`
    }
  ]
};
