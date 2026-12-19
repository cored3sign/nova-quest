/**
 * VALENCE — Chemistry Visual Explainer Comics (Levels 1–10, 3 panels each)
 * Every SVG uses viewBox="0 0 320 180", VALENCE night palette tokens,
 * and globally unique <defs> IDs (-ch{level}p{panel}) so SVGs never collide.
 */

export const CHEMISTRY_COMICS = {
  1: [
    {
      title: 'A Tiny, Mighty Core',
      text: 'Almost all of an atom’s mass sits in its tiny center — the nucleus — packed with positive protons and neutral neutrons. Light negative electrons whiz around outside in mostly empty space!',
      caption: 'Protons (+) and neutrons (0) anchor the nucleus; electrons (−) occupy surrounding shells.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Atom diagram with protons, neutrons, and orbiting electrons" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <radialGradient id="nuc-ch1p1" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#2DD4BF" stop-opacity="0.45"/>
      <stop offset="100%" stop-color="#0B1020" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>
  <circle cx="160" cy="84" r="70" fill="url(#nuc-ch1p1)"/>
  <ellipse cx="160" cy="84" rx="88" ry="30" fill="none" stroke="#38BDF8" stroke-width="1.2" stroke-opacity="0.6" transform="rotate(-18 160 84)"/>
  <ellipse cx="160" cy="84" rx="88" ry="30" fill="none" stroke="#38BDF8" stroke-width="1.2" stroke-opacity="0.6" transform="rotate(28 160 84)"/>
  <ellipse cx="160" cy="84" rx="54" ry="22" fill="none" stroke="#2DD4BF" stroke-width="1.2" stroke-opacity="0.7" transform="rotate(6 160 84)"/>
  <!-- Nucleus -->
  <circle cx="154" cy="80" r="8" fill="#F43F5E"/>
  <circle cx="166" cy="82" r="8" fill="#94A3B8"/>
  <circle cx="158" cy="91" r="8" fill="#94A3B8"/>
  <circle cx="165" cy="73" r="8" fill="#F43F5E"/>
  <text x="154" y="83" text-anchor="middle" fill="#fff" font-size="8" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">+</text>
  <text x="165" y="76" text-anchor="middle" fill="#fff" font-size="8" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">+</text>
  <!-- Electrons -->
  <circle cx="80" cy="108" r="5" fill="#38BDF8"/>
  <circle cx="240" cy="60" r="5" fill="#38BDF8"/>
  <circle cx="195" cy="126" r="5" fill="#38BDF8"/>
  <text x="20" y="26" fill="#F43F5E" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">● Proton (+)</text>
  <text x="20" y="42" fill="#94A3B8" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">● Neutron (0)</text>
  <text x="226" y="26" fill="#38BDF8" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">● Electron (−)</text>
  <text x="160" y="162" text-anchor="middle" fill="#E2E8F0" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="600">If an atom were a stadium, its nucleus would be a marble!</text>
</svg>`
    },
    {
      title: 'Protons Name the Element',
      text: 'Change the number of protons and you literally change the element! Six protons always means Carbon; eight always means Oxygen — no matter how many neutrons or electrons tag along.',
      caption: 'Atomic Number (Z) = number of protons = an element’s unchangeable ID card.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Three element cards comparing Hydrogen, Carbon, and Oxygen proton counts" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <linearGradient id="card-ch1p2" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#141B33"/>
      <stop offset="100%" stop-color="#0F172A"/>
    </linearGradient>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>
  <rect x="20" y="34" width="84" height="106" rx="12" fill="url(#card-ch1p2)" stroke="#38BDF8" stroke-width="1.5"/>
  <text x="32" y="54" fill="#38BDF8" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">Z = 1</text>
  <text x="62" y="96" text-anchor="middle" fill="#F8FAFC" font-size="34" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">H</text>
  <text x="62" y="122" text-anchor="middle" fill="#94A3B8" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="600">1 proton</text>
  <rect x="118" y="34" width="84" height="106" rx="12" fill="url(#card-ch1p2)" stroke="#2DD4BF" stroke-width="1.5"/>
  <text x="130" y="54" fill="#2DD4BF" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">Z = 6</text>
  <text x="160" y="96" text-anchor="middle" fill="#F8FAFC" font-size="34" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">C</text>
  <text x="160" y="122" text-anchor="middle" fill="#94A3B8" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="600">6 protons</text>
  <rect x="216" y="34" width="84" height="106" rx="12" fill="url(#card-ch1p2)" stroke="#F59E0B" stroke-width="1.5"/>
  <text x="228" y="54" fill="#F59E0B" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">Z = 8</text>
  <text x="258" y="96" text-anchor="middle" fill="#F8FAFC" font-size="34" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">O</text>
  <text x="258" y="122" text-anchor="middle" fill="#94A3B8" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="600">8 protons</text>
  <text x="160" y="162" text-anchor="middle" fill="#E2E8F0" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="600">Protons set the element; neutrons set the isotope mass</text>
</svg>`
    },
    {
      title: 'Shells & Isotopes',
      text: 'Electrons fill layered shells (2 in the first, 8 in the next) — and the outermost shell controls how the atom reacts. Extra neutrons keep the same element name while creating heavier isotopes like Carbon-14!',
      caption: 'Mass Number (A) = protons + neutrons; Charge = protons − electrons.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Bohr shell diagram of Carbon-12 and Carbon-14" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <linearGradient id="ring-ch1p3" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#2DD4BF"/>
      <stop offset="100%" stop-color="#38BDF8"/>
    </linearGradient>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>
  <!-- Carbon-12 -->
  <circle cx="92" cy="82" r="46" fill="none" stroke="url(#ring-ch1p3)" stroke-width="1.3" stroke-dasharray="4 3"/>
  <circle cx="92" cy="82" r="26" fill="none" stroke="#38BDF8" stroke-width="1.3"/>
  <circle cx="92" cy="82" r="14" fill="#1E293B" stroke="#F43F5E" stroke-width="1.5"/>
  <text x="92" y="85" text-anchor="middle" fill="#F8FAFC" font-size="8.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">6p 6n</text>
  <circle cx="92" cy="56" r="3.5" fill="#38BDF8"/><circle cx="92" cy="108" r="3.5" fill="#38BDF8"/>
  <circle cx="46" cy="82" r="3.5" fill="#2DD4BF"/><circle cx="138" cy="82" r="3.5" fill="#2DD4BF"/>
  <circle cx="92" cy="36" r="3.5" fill="#2DD4BF"/><circle cx="92" cy="128" r="3.5" fill="#2DD4BF"/>
  <text x="92" y="148" text-anchor="middle" fill="#2DD4BF" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Carbon-12 (stable)</text>
  <!-- Carbon-14 -->
  <circle cx="228" cy="82" r="46" fill="none" stroke="#A78BFA" stroke-width="1.3" stroke-dasharray="4 3"/>
  <circle cx="228" cy="82" r="26" fill="none" stroke="#38BDF8" stroke-width="1.3"/>
  <circle cx="228" cy="82" r="14" fill="#1E293B" stroke="#F59E0B" stroke-width="1.5"/>
  <text x="228" y="85" text-anchor="middle" fill="#F8FAFC" font-size="8.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">6p 8n</text>
  <circle cx="228" cy="56" r="3.5" fill="#38BDF8"/><circle cx="228" cy="108" r="3.5" fill="#38BDF8"/>
  <circle cx="182" cy="82" r="3.5" fill="#A78BFA"/><circle cx="274" cy="82" r="3.5" fill="#A78BFA"/>
  <circle cx="228" cy="36" r="3.5" fill="#A78BFA"/><circle cx="228" cy="128" r="3.5" fill="#A78BFA"/>
  <text x="228" y="148" text-anchor="middle" fill="#A78BFA" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Carbon-14 (+2 neutrons)</text>
  <text x="160" y="168" text-anchor="middle" fill="#E2E8F0" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="600">Same 6 protons = same element; extra neutrons = heavier isotope</text>
</svg>`
    }
  ],
  2: [
    {
      title: 'A Map of Repeating Patterns',
      text: 'The Periodic Table isn’t a random wall chart — it’s a cheat sheet! Rows (periods) add a new electron shell, while columns (groups) share the same number of outer valence electrons.',
      caption: 'Elements in the same vertical group act like chemical cousins.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Simplified periodic table grid highlighting rows and columns" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <linearGradient id="pt-ch2p1" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#2DD4BF"/>
      <stop offset="100%" stop-color="#38BDF8"/>
    </linearGradient>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>
  <text x="160" y="22" text-anchor="middle" fill="#2DD4BF" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">GROUPS (columns) = same valence electrons</text>
  <!-- Mini periodic grid -->
  <rect x="26" y="38" width="24" height="22" rx="4" fill="#2DD4BF" fill-opacity="0.85"/>
  <rect x="268" y="38" width="24" height="22" rx="4" fill="#A78BFA" fill-opacity="0.85"/>
  <rect x="26" y="64" width="24" height="22" rx="4" fill="#2DD4BF" fill-opacity="0.85"/>
  <rect x="54" y="64" width="24" height="22" rx="4" fill="#38BDF8" fill-opacity="0.55"/>
  <rect x="160" y="64" width="132" height="22" rx="4" fill="#1E293B" stroke="#38BDF8" stroke-width="1"/>
  <rect x="268" y="64" width="24" height="22" rx="4" fill="#A78BFA" fill-opacity="0.85"/>
  <rect x="26" y="90" width="24" height="22" rx="4" fill="#2DD4BF" fill-opacity="0.85"/>
  <rect x="54" y="90" width="24" height="22" rx="4" fill="#38BDF8" fill-opacity="0.55"/>
  <rect x="160" y="90" width="132" height="22" rx="4" fill="#1E293B" stroke="#38BDF8" stroke-width="1"/>
  <rect x="268" y="90" width="24" height="22" rx="4" fill="#A78BFA" fill-opacity="0.85"/>
  <rect x="26" y="116" width="266" height="22" rx="4" fill="#141B33" stroke="url(#pt-ch2p1)" stroke-width="1.2"/>
  <text x="160" y="131" text-anchor="middle" fill="#94A3B8" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">PERIOD 4 (rows add electron shells →)</text>
  <text x="38" y="152" text-anchor="middle" fill="#2DD4BF" font-size="8.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Group 1</text>
  <text x="278" y="152" text-anchor="middle" fill="#A78BFA" font-size="8.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Group 18</text>
  <text x="160" y="169" text-anchor="middle" fill="#E2E8F0" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="600">Position predicts bonding, size, and reactivity</text>
</svg>`
    },
    {
      title: 'Atomic Size Trends',
      text: 'Move LEFT to RIGHT across a row and atoms actually shrink because extra protons pull the same shell tighter! Move TOP to BOTTOM down a column and atoms balloon as new shells stack on.',
      caption: 'Right = smaller radius (stronger pull); Down = bigger radius (more shells).',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Circles showing atomic radius shrinking across a period and growing down a group" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <radialGradient id="rad-ch2p2" cx="35%" cy="35%" r="65%">
      <stop offset="0%" stop-color="#38BDF8"/>
      <stop offset="100%" stop-color="#0284C7"/>
    </radialGradient>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>
  <text x="160" y="22" text-anchor="middle" fill="#38BDF8" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Across a Period (stronger nuclear pull → smaller)</text>
  <circle cx="58" cy="60" r="22" fill="url(#rad-ch2p2)"/>
  <circle cx="118" cy="60" r="18" fill="url(#rad-ch2p2)"/>
  <circle cx="172" cy="60" r="14" fill="url(#rad-ch2p2)"/>
  <circle cx="220" cy="60" r="11" fill="url(#rad-ch2p2)"/>
  <circle cx="262" cy="60" r="8" fill="url(#rad-ch2p2)"/>
  <text x="58" y="96" text-anchor="middle" fill="#94A3B8" font-size="9" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Li</text>
  <text x="118" y="96" text-anchor="middle" fill="#94A3B8" font-size="9" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">B</text>
  <text x="172" y="96" text-anchor="middle" fill="#94A3B8" font-size="9" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">C</text>
  <text x="220" y="96" text-anchor="middle" fill="#94A3B8" font-size="9" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">O</text>
  <text x="262" y="96" text-anchor="middle" fill="#94A3B8" font-size="9" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">F</text>
  <line x1="36" y1="114" x2="284" y2="114" stroke="#1E293B" stroke-width="1"/>
  <text x="160" y="132" text-anchor="middle" fill="#2DD4BF" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Down a Group (new shells → larger)</text>
  <text x="160" y="156" text-anchor="middle" fill="#E2E8F0" font-size="12" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">Li  &lt;  Na  &lt;  K  &lt;  Rb</text>
</svg>`
    },
    {
      title: 'Electron Hunger & Reactivity',
      text: 'Alkali metals (Group 1) have 1 lonely outer electron they love to give away. Halogens (Group 17) need just 1 electron to feel full — making Fluorine the hungriest element on the map!',
      caption: 'Noble gases (Group 18) already have full outer shells, so they rarely react.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Comparison of alkali metal sodium, halogen fluorine, and noble gas neon" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <linearGradient id="bar-ch2p3" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#F59E0B"/>
      <stop offset="100%" stop-color="#2DD4BF"/>
    </linearGradient>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>
  <rect x="20" y="34" width="84" height="96" rx="10" fill="#141B33" stroke="#F59E0B" stroke-width="1.5"/>
  <text x="62" y="58" text-anchor="middle" fill="#F59E0B" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">Group 1 (Na)</text>
  <text x="62" y="84" text-anchor="middle" fill="#F8FAFC" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">1 outer e⁻</text>
  <text x="62" y="106" text-anchor="middle" fill="#94A3B8" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="600">Eager to give</text>
  <rect x="118" y="34" width="84" height="96" rx="10" fill="#141B33" stroke="#2DD4BF" stroke-width="1.5"/>
  <text x="160" y="58" text-anchor="middle" fill="#2DD4BF" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">Group 17 (F)</text>
  <text x="160" y="84" text-anchor="middle" fill="#F8FAFC" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">7 outer e⁻</text>
  <text x="160" y="106" text-anchor="middle" fill="#94A3B8" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="600">Eager to grab</text>
  <rect x="216" y="34" width="84" height="96" rx="10" fill="#141B33" stroke="#A78BFA" stroke-width="1.5"/>
  <text x="258" y="58" text-anchor="middle" fill="#A78BFA" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">Group 18 (Ne)</text>
  <text x="258" y="84" text-anchor="middle" fill="#F8FAFC" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Full shell</text>
  <text x="258" y="106" text-anchor="middle" fill="#94A3B8" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="600">Super calm</text>
  <rect x="44" y="144" width="232" height="8" rx="4" fill="url(#bar-ch2p3)"/>
  <text x="160" y="168" text-anchor="middle" fill="#E2E8F0" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="600">Electronegativity rises toward top-right (peak: Fluorine)</text>
</svg>`
    }
  ],
  3: [
    {
      title: 'Ionic: Transfer & Attract',
      text: 'When a metal meets a nonmetal, electrons jump completely across! Sodium gives 1 electron to Chlorine, forming Na⁺ and Cl⁻ ions that snap together into crisp table-salt crystals.',
      caption: 'Ionic bonds form between oppositely charged ions (metal + nonmetal).',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Sodium transferring an electron to Chlorine to form Na plus and Cl minus" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <marker id="arr-ch3p1" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
      <path d="M0,0 L0,6 L7,3 z" fill="#F59E0B"/>
    </marker>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>
  <circle cx="88" cy="86" r="34" fill="#141B33" stroke="#38BDF8" stroke-width="2"/>
  <text x="88" y="86" text-anchor="middle" fill="#F8FAFC" font-size="18" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">Na⁺</text>
  <text x="88" y="102" text-anchor="middle" fill="#38BDF8" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">lost 1 e⁻</text>
  <path d="M126,64 Q160,34 192,64" fill="none" stroke="#F59E0B" stroke-width="2.2" marker-end="url(#arr-ch3p1)"/>
  <circle cx="160" cy="40" r="6" fill="#F59E0B"/>
  <text x="160" y="30" text-anchor="middle" fill="#F59E0B" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">1 e⁻ jumps</text>
  <circle cx="232" cy="86" r="38" fill="#141B33" stroke="#2DD4BF" stroke-width="2"/>
  <text x="232" y="86" text-anchor="middle" fill="#F8FAFC" font-size="18" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">Cl⁻</text>
  <text x="232" y="102" text-anchor="middle" fill="#2DD4BF" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">gained 1 e⁻</text>
  <text x="160" y="156" text-anchor="middle" fill="#E2E8F0" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="600">Opposite charges lock together: Na⁺ + Cl⁻ → NaCl</text>
</svg>`
    },
    {
      title: 'Covalent: Share to Complete',
      text: 'Two nonmetals both want electrons, so neither gives in — instead they SHARE pairs between them! Single bonds share 2 electrons, double bonds share 4, and triple bonds share 6.',
      caption: 'Covalent bonds glue atoms into discrete molecules like H₂O, CO₂, and O₂.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Two nonmetal atoms sharing a pair of electrons in a covalent bond" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <radialGradient id="cov-ch3p2" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#2DD4BF" stop-opacity="0.3"/>
      <stop offset="100%" stop-color="#0B1020" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>
  <circle cx="160" cy="86" r="56" fill="url(#cov-ch3p2)"/>
  <circle cx="122" cy="86" r="46" fill="none" stroke="#38BDF8" stroke-width="2"/>
  <circle cx="198" cy="86" r="46" fill="none" stroke="#2DD4BF" stroke-width="2"/>
  <text x="102" y="91" text-anchor="middle" fill="#F8FAFC" font-size="16" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">H</text>
  <text x="218" y="91" text-anchor="middle" fill="#F8FAFC" font-size="16" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">H</text>
  <circle cx="160" cy="76" r="5" fill="#F59E0B"/>
  <circle cx="160" cy="96" r="5" fill="#F59E0B"/>
  <text x="160" y="28" text-anchor="middle" fill="#F59E0B" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Shared electron pair = Covalent bond</text>
  <text x="160" y="158" text-anchor="middle" fill="#E2E8F0" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="600">Both atoms count the shared electrons as part of their shell</text>
</svg>`
    },
    {
      title: 'Why Bonding Changes Properties',
      text: 'Salt crystals shatter and conduct electricity when dissolved in water because ions move freely. Sugar and wax are covalent — they stay soft, melt lower, and stay neutral molecules in water!',
      caption: 'Bond type directly explains melting point, hardness, and conductivity.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Comparison of ionic lattice vs covalent molecules" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <linearGradient id="split-ch3p3" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#38BDF8" stop-opacity="0.6"/>
      <stop offset="100%" stop-color="#2DD4BF" stop-opacity="0.6"/>
    </linearGradient>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>
  <line x1="160" y1="22" x2="160" y2="144" stroke="url(#split-ch3p3)" stroke-width="1.2"/>
  <text x="80" y="34" text-anchor="middle" fill="#38BDF8" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">IONIC (NaCl)</text>
  <circle cx="52" cy="68" r="10" fill="#38BDF8"/><circle cx="78" cy="68" r="10" fill="#2DD4BF"/><circle cx="104" cy="68" r="10" fill="#38BDF8"/>
  <circle cx="52" cy="94" r="10" fill="#2DD4BF"/><circle cx="78" cy="94" r="10" fill="#38BDF8"/><circle cx="104" cy="94" r="10" fill="#2DD4BF"/>
  <text x="80" y="130" text-anchor="middle" fill="#94A3B8" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="600">High melt · Crystal lattice</text>
  <text x="240" y="34" text-anchor="middle" fill="#2DD4BF" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">COVALENT (H₂O)</text>
  <circle cx="218" cy="82" r="10" fill="#F43F5E"/><circle cx="204" cy="92" r="6" fill="#E2E8F0"/><circle cx="232" cy="92" r="6" fill="#E2E8F0"/>
  <circle cx="268" cy="68" r="10" fill="#F43F5E"/><circle cx="254" cy="78" r="6" fill="#E2E8F0"/><circle cx="282" cy="78" r="6" fill="#E2E8F0"/>
  <text x="240" y="130" text-anchor="middle" fill="#94A3B8" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="600">Low melt · Separate molecules</text>
  <text x="160" y="164" text-anchor="middle" fill="#E2E8F0" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="600">Structure at the atomic scale drives properties you feel</text>
</svg>`
    }
  ],
  4: [
    {
      title: 'Electron Pairs Push Apart',
      text: 'Negative electron clouds repel each other like matching magnet poles! So bonds and lone pairs automatically spread out as far apart in 3D space as possible — that’s VSEPR theory.',
      caption: 'Valence Shell Electron Pair Repulsion builds every 3D molecular shape.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Three molecular shapes: linear, bent, and tetrahedral" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <linearGradient id="bg-ch4p1" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#141B33"/>
      <stop offset="100%" stop-color="#0B1020"/>
    </linearGradient>
  </defs>
  <rect width="320" height="180" fill="url(#bg-ch4p1)"/>
  <!-- Linear -->
  <line x1="28" y1="84" x2="92" y2="84" stroke="#94A3B8" stroke-width="3"/>
  <circle cx="28" cy="84" r="9" fill="#38BDF8"/><circle cx="60" cy="84" r="11" fill="#F43F5E"/><circle cx="92" cy="84" r="9" fill="#38BDF8"/>
  <text x="60" y="120" text-anchor="middle" fill="#38BDF8" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Linear (180°)</text>
  <!-- Bent -->
  <line x1="160" y1="74" x2="136" y2="100" stroke="#94A3B8" stroke-width="3"/>
  <line x1="160" y1="74" x2="184" y2="100" stroke="#94A3B8" stroke-width="3"/>
  <circle cx="160" cy="74" r="11" fill="#F43F5E"/><circle cx="136" cy="100" r="8" fill="#E2E8F0"/><circle cx="184" cy="100" r="8" fill="#E2E8F0"/>
  <text x="160" y="124" text-anchor="middle" fill="#2DD4BF" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Bent (104.5°)</text>
  <!-- Tetrahedral -->
  <line x1="258" y1="78" x2="258" y2="48" stroke="#94A3B8" stroke-width="2.5"/>
  <line x1="258" y1="78" x2="232" y2="98" stroke="#94A3B8" stroke-width="2.5"/>
  <line x1="258" y1="78" x2="284" y2="98" stroke="#94A3B8" stroke-width="2.5"/>
  <circle cx="258" cy="78" r="11" fill="#A78BFA"/>
  <circle cx="258" cy="48" r="7" fill="#E2E8F0"/><circle cx="232" cy="98" r="7" fill="#E2E8F0"/><circle cx="284" cy="98" r="7" fill="#E2E8F0"/>
  <text x="258" y="124" text-anchor="middle" fill="#A78BFA" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Tetrahedral (109.5°)</text>
  <text x="160" y="160" text-anchor="middle" fill="#E2E8F0" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="600">Bonds + lone pairs repel to maximize 3D distance</text>
</svg>`
    },
    {
      title: 'Why Water Is Bent',
      text: 'Oxygen in H₂O has two lone pairs sitting on top, shoving the two hydrogens down into a 104.5° bent shape. Because oxygen hogs electrons more strongly, one side becomes slightly negative (δ−) and the other slightly positive (δ+).',
      caption: 'A bent shape + unequal sharing makes water a famously polar molecule.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Polar water molecule showing delta minus on oxygen and delta plus on hydrogens" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <linearGradient id="dip-ch4p2" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#F43F5E" stop-opacity="0.35"/>
      <stop offset="100%" stop-color="#38BDF8" stop-opacity="0.35"/>
    </linearGradient>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>
  <circle cx="160" cy="84" r="56" fill="url(#dip-ch4p2)"/>
  <line x1="160" y1="74" x2="124" y2="112" stroke="#E2E8F0" stroke-width="4"/>
  <line x1="160" y1="74" x2="196" y2="112" stroke="#E2E8F0" stroke-width="4"/>
  <circle cx="160" cy="74" r="18" fill="#F43F5E"/>
  <text x="160" y="79" text-anchor="middle" fill="#fff" font-size="14" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">O</text>
  <circle cx="124" cy="112" r="13" fill="#38BDF8"/>
  <text x="124" y="117" text-anchor="middle" fill="#0B1020" font-size="12" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">H</text>
  <circle cx="196" cy="112" r="13" fill="#38BDF8"/>
  <text x="196" y="117" text-anchor="middle" fill="#0B1020" font-size="12" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">H</text>
  <text x="160" y="44" text-anchor="middle" fill="#FDA4AF" font-size="12" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">δ− (slightly negative)</text>
  <text x="108" y="138" text-anchor="middle" fill="#7DD3FC" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">δ+</text>
  <text x="212" y="138" text-anchor="middle" fill="#7DD3FC" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">δ+</text>
  <text x="160" y="164" text-anchor="middle" fill="#E2E8F0" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="600">Lone pairs bend H₂O, keeping its partial charges from canceling</text>
</svg>`
    },
    {
      title: 'Symmetry Can Cancel Polarity',
      text: 'Carbon dioxide (CO₂) has two polar bonds, yet it’s completely straight (180°) so the pulls cancel like a tied tug-of-war! Polar water dissolves polar salt, while nonpolar oil refuses to mix.',
      caption: 'Like dissolves like: polar with polar, nonpolar with nonpolar.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="CO2 tug of war canceling dipoles vs polar water" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <marker id="arL-ch4p3" markerWidth="6" markerHeight="6" refX="1" refY="3" orient="auto">
      <path d="M6,0 L0,3 L6,6 z" fill="#F59E0B"/>
    </marker>
    <marker id="arR-ch4p3" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
      <path d="M0,0 L6,3 L0,6 z" fill="#F59E0B"/>
    </marker>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>
  <text x="160" y="34" text-anchor="middle" fill="#2DD4BF" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">CO₂: Equal Opposite Pulls Cancel!</text>
  <line x1="90" y1="78" x2="230" y2="78" stroke="#94A3B8" stroke-width="5"/>
  <circle cx="90" cy="78" r="18" fill="#F43F5E"/>
  <text x="90" y="83" text-anchor="middle" fill="#fff" font-size="13" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">O</text>
  <circle cx="160" cy="78" r="18" fill="#334155" stroke="#E2E8F0" stroke-width="1.5"/>
  <text x="160" y="83" text-anchor="middle" fill="#fff" font-size="13" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">C</text>
  <circle cx="230" cy="78" r="18" fill="#F43F5E"/>
  <text x="230" y="83" text-anchor="middle" fill="#fff" font-size="13" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">O</text>
  <line x1="140" y1="112" x2="92" y2="112" stroke="#F59E0B" stroke-width="2.2" marker-end="url(#arL-ch4p3)"/>
  <line x1="180" y1="112" x2="228" y2="112" stroke="#F59E0B" stroke-width="2.2" marker-end="url(#arR-ch4p3)"/>
  <text x="160" y="138" text-anchor="middle" fill="#94A3B8" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Net Dipole = 0  →  Nonpolar Molecule</text>
  <text x="160" y="162" text-anchor="middle" fill="#E2E8F0" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="600">Shape decides whether bond dipoles cancel or add up</text>
</svg>`
    }
  ],
  5: [
    {
      title: 'Atoms Never Vanish',
      text: 'In every chemical reaction, atoms simply swap dance partners — none are created or destroyed. That’s the Law of Conservation of Mass, so every element count must match on both sides!',
      caption: 'Reactants (left) and Products (right) carry the exact same atoms.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Balanced equation 2H2 plus O2 yields 2H2O" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <linearGradient id="eq-ch5p1" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#F59E0B"/>
      <stop offset="100%" stop-color="#2DD4BF"/>
    </linearGradient>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>
  <rect x="20" y="42" width="122" height="72" rx="12" fill="#141B33" stroke="#F59E0B" stroke-width="1.5"/>
  <text x="81" y="72" text-anchor="middle" fill="#F8FAFC" font-size="18" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">2 H₂ + O₂</text>
  <text x="81" y="96" text-anchor="middle" fill="#F59E0B" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">4 H  ·  2 O</text>
  <text x="160" y="84" text-anchor="middle" fill="url(#eq-ch5p1)" font-size="22" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">→</text>
  <rect x="178" y="42" width="122" height="72" rx="12" fill="#141B33" stroke="#2DD4BF" stroke-width="1.5"/>
  <text x="239" y="72" text-anchor="middle" fill="#F8FAFC" font-size="18" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">2 H₂O</text>
  <text x="239" y="96" text-anchor="middle" fill="#2DD4BF" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">4 H  ·  2 O</text>
  <text x="160" y="142" text-anchor="middle" fill="#34D399" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">Total mass in = Total mass out</text>
  <text x="160" y="162" text-anchor="middle" fill="#E2E8F0" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="600">Balanced equations obey Conservation of Mass</text>
</svg>`
    },
    {
      title: 'Change Coefficients, Not Subscripts',
      text: 'Never alter the little subscripts inside a formula — turning H₂O into H₂O₂ changes harmless water into bleach-like hydrogen peroxide! Only adjust the big front coefficients.',
      caption: 'Coefficients scale whole molecules; subscripts define the molecule itself.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Comparing changing coefficient 2H2O versus changing subscript H2O2" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <linearGradient id="ok-ch5p2" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#14532D" stop-opacity="0.5"/>
      <stop offset="100%" stop-color="#0B1020"/>
    </linearGradient>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>
  <rect x="20" y="34" width="132" height="106" rx="12" fill="url(#ok-ch5p2)" stroke="#34D399" stroke-width="1.5"/>
  <text x="86" y="58" text-anchor="middle" fill="#34D399" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">YES: Coefficient</text>
  <text x="86" y="92" text-anchor="middle" fill="#F8FAFC" font-size="24" font-family="Plus Jakarta Sans, sans-serif" font-weight="800"><tspan fill="#34D399">2</tspan> H₂O</text>
  <text x="86" y="120" text-anchor="middle" fill="#94A3B8" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="600">Two water molecules</text>
  <rect x="168" y="34" width="132" height="106" rx="12" fill="#141B33" stroke="#F43F5E" stroke-width="1.5"/>
  <text x="234" y="58" text-anchor="middle" fill="#F43F5E" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">NO: Subscript</text>
  <text x="234" y="92" text-anchor="middle" fill="#F8FAFC" font-size="24" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">H₂O<tspan fill="#F43F5E">₂</tspan></text>
  <text x="234" y="120" text-anchor="middle" fill="#94A3B8" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="600">Hydrogen peroxide!</text>
  <text x="160" y="162" text-anchor="middle" fill="#E2E8F0" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="600">Changing a subscript builds a completely different chemical</text>
</svg>`
    },
    {
      title: 'Energy Follows the Bonds',
      text: 'Reactions release heat (exothermic, like a campfire) when new bonds form more tightly than old ones broke. They absorb heat (endothermic, like an ice pack) when breaking bonds costs more energy than forming them.',
      caption: 'Exothermic warms the room; endothermic cools the room.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Energy curves for exothermic vs endothermic reactions" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <linearGradient id="exo-ch5p3" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#F59E0B"/>
      <stop offset="100%" stop-color="#F43F5E"/>
    </linearGradient>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>
  <!-- Exothermic -->
  <path d="M24,66 Q68,26 100,90 T146,118" fill="none" stroke="url(#exo-ch5p3)" stroke-width="3"/>
  <text x="84" y="138" text-anchor="middle" fill="#F59E0B" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">Exothermic (ΔH &lt; 0)</text>
  <!-- Endothermic -->
  <path d="M174,116 Q220,30 250,62 T296,62" fill="none" stroke="#38BDF8" stroke-width="3"/>
  <text x="236" y="138" text-anchor="middle" fill="#38BDF8" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">Endothermic (ΔH &gt; 0)</text>
  <text x="160" y="162" text-anchor="middle" fill="#E2E8F0" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="600">Net energy flows out in exothermic; flows in for endothermic</text>
</svg>`
    }
  ],
  6: [
    {
      title: 'The pH Rainbow (0 to 14)',
      text: 'The pH scale measures how crowded a water solution is with hydrogen ions (H⁺). Below 7 is acidic (lemon juice, stomach acid), 7 is pure neutral water, and above 7 is basic (soap, baking soda).',
      caption: 'pH = −log₁₀[H⁺] — lower pH means MORE hydrogen ions!',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="pH scale bar from 0 acidic to 7 neutral to 14 basic" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <linearGradient id="ph-ch6p1" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#F43F5E"/>
      <stop offset="28%" stop-color="#F59E0B"/>
      <stop offset="50%" stop-color="#34D399"/>
      <stop offset="75%" stop-color="#38BDF8"/>
      <stop offset="100%" stop-color="#A78BFA"/>
    </linearGradient>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>
  <rect x="22" y="64" width="276" height="28" rx="14" fill="url(#ph-ch6p1)"/>
  <text x="36" y="83" fill="#0B1020" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">0</text>
  <text x="160" y="83" text-anchor="middle" fill="#0B1020" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">7</text>
  <text x="282" y="83" text-anchor="end" fill="#0B1020" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">14</text>
  <text x="58" y="48" text-anchor="middle" fill="#FDA4AF" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">ACIDIC (H⁺ rich)</text>
  <text x="160" y="48" text-anchor="middle" fill="#6EE7B7" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">NEUTRAL</text>
  <text x="260" y="48" text-anchor="middle" fill="#C4B5FD" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">BASIC (OH⁻ rich)</text>
  <text x="48" y="118" text-anchor="middle" fill="#94A3B8" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="600">Lemon (2)</text>
  <text x="160" y="118" text-anchor="middle" fill="#94A3B8" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="600">Water (7)</text>
  <text x="272" y="118" text-anchor="middle" fill="#94A3B8" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="600">Soap (10)</text>
  <text x="160" y="156" text-anchor="middle" fill="#E2E8F0" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="600">Every single pH step changes acidity by a factor of 10×</text>
</svg>`
    },
    {
      title: 'A 10× Jump Per Step',
      text: 'The pH scale is logarithmic, not a regular ruler! A liquid at pH 3 is not slightly stronger than pH 5 — it has 10 × 10 = 100 TIMES more hydrogen ions.',
      caption: 'ΔpH of 1 = 10×; ΔpH of 2 = 100×; ΔpH of 3 = 1,000×!',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Logarithmic bars showing pH 3 is 100 times more acidic than pH 5" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <linearGradient id="lg-ch6p2" x1="0" y1="1" x2="0" y2="0">
      <stop offset="0%" stop-color="#F59E0B"/>
      <stop offset="100%" stop-color="#F43F5E"/>
    </linearGradient>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>
  <rect x="48" y="34" width="52" height="100" rx="6" fill="url(#lg-ch6p2)"/>
  <text x="74" y="28" text-anchor="middle" fill="#F43F5E" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">100×</text>
  <text x="74" y="150" text-anchor="middle" fill="#E2E8F0" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">pH 3</text>
  <rect x="134" y="96" width="52" height="38" rx="6" fill="#F59E0B"/>
  <text x="160" y="90" text-anchor="middle" fill="#F59E0B" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">10×</text>
  <text x="160" y="150" text-anchor="middle" fill="#E2E8F0" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">pH 4</text>
  <rect x="220" y="122" width="52" height="12" rx="4" fill="#34D399"/>
  <text x="246" y="116" text-anchor="middle" fill="#34D399" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">1×</text>
  <text x="246" y="150" text-anchor="middle" fill="#E2E8F0" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">pH 5</text>
  <text x="160" y="170" text-anchor="middle" fill="#94A3B8" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="600">Two steps down in pH = 100× higher [H⁺] concentration</text>
</svg>`
    },
    {
      title: 'Acid + Base → Salt + Water',
      text: 'Mix an acid (H⁺) and a base (OH⁻) and they neutralize each other into harmless water (H₂O) plus an ionic salt! That’s how antacids calm an upset stomach in minutes.',
      caption: 'Neutralization pairs H⁺ + OH⁻ → H₂O.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Neutralization diagram HCl plus NaOH makes NaCl plus H2O" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <linearGradient id="nt-ch6p3" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#F43F5E"/>
      <stop offset="50%" stop-color="#34D399"/>
      <stop offset="100%" stop-color="#38BDF8"/>
    </linearGradient>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>
  <rect x="20" y="54" width="66" height="52" rx="10" fill="#141B33" stroke="#F43F5E" stroke-width="1.5"/>
  <text x="53" y="85" text-anchor="middle" fill="#FDA4AF" font-size="13" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">HCl</text>
  <text x="98" y="85" text-anchor="middle" fill="#E2E8F0" font-size="16" font-weight="800">+</text>
  <rect x="110" y="54" width="66" height="52" rx="10" fill="#141B33" stroke="#A78BFA" stroke-width="1.5"/>
  <text x="143" y="85" text-anchor="middle" fill="#C4B5FD" font-size="13" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">NaOH</text>
  <text x="190" y="85" text-anchor="middle" fill="url(#nt-ch6p3)" font-size="18" font-weight="800">→</text>
  <rect x="204" y="54" width="96" height="52" rx="10" fill="#141B33" stroke="#34D399" stroke-width="1.5"/>
  <text x="252" y="78" text-anchor="middle" fill="#6EE7B7" font-size="12.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">NaCl + H₂O</text>
  <text x="252" y="95" text-anchor="middle" fill="#94A3B8" font-size="9" font-family="Plus Jakarta Sans, sans-serif" font-weight="600">Salt + Water</text>
  <text x="160" y="148" text-anchor="middle" fill="#E2E8F0" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="600">Strong acid + equal strong base settles right near pH 7</text>
</svg>`
    }
  ],
  7: [
    {
      title: 'Temperature Is Particle Motion',
      text: 'Heat isn’t a magical invisible fluid — temperature measures the average kinetic energy of jiggling atoms and molecules! Faster particles mean higher temperature.',
      caption: 'Solid = vibrate in place; Liquid = slide past; Gas = zip freely.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Three boxes showing solid, liquid, and gas particle spacing" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <linearGradient id="st-ch7p1" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#38BDF8"/>
      <stop offset="50%" stop-color="#2DD4BF"/>
      <stop offset="100%" stop-color="#F59E0B"/>
    </linearGradient>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>
  <!-- Solid -->
  <rect x="20" y="38" width="80" height="80" rx="10" fill="#141B33" stroke="#38BDF8" stroke-width="1.5"/>
  <circle cx="44" cy="96" r="7" fill="#38BDF8"/><circle cx="60" cy="96" r="7" fill="#38BDF8"/><circle cx="76" cy="96" r="7" fill="#38BDF8"/>
  <circle cx="44" cy="80" r="7" fill="#38BDF8"/><circle cx="60" cy="80" r="7" fill="#38BDF8"/><circle cx="76" cy="80" r="7" fill="#38BDF8"/>
  <text x="60" y="136" text-anchor="middle" fill="#38BDF8" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">SOLID</text>
  <!-- Liquid -->
  <rect x="120" y="38" width="80" height="80" rx="10" fill="#141B33" stroke="#2DD4BF" stroke-width="1.5"/>
  <circle cx="140" cy="100" r="7" fill="#2DD4BF"/><circle cx="160" cy="96" r="7" fill="#2DD4BF"/><circle cx="180" cy="102" r="7" fill="#2DD4BF"/>
  <circle cx="148" cy="80" r="7" fill="#2DD4BF"/><circle cx="172" cy="82" r="7" fill="#2DD4BF"/>
  <text x="160" y="136" text-anchor="middle" fill="#2DD4BF" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">LIQUID</text>
  <!-- Gas -->
  <rect x="220" y="38" width="80" height="80" rx="10" fill="#141B33" stroke="#F59E0B" stroke-width="1.5"/>
  <circle cx="240" cy="58" r="6" fill="#F59E0B"/><circle cx="282" cy="64" r="6" fill="#F59E0B"/><circle cx="256" cy="96" r="6" fill="#F59E0B"/><circle cx="278" cy="102" r="6" fill="#F59E0B"/>
  <text x="260" y="136" text-anchor="middle" fill="#F59E0B" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">GAS</text>
  <rect x="40" y="150" width="240" height="6" rx="3" fill="url(#st-ch7p1)"/>
  <text x="160" y="170" text-anchor="middle" fill="#E2E8F0" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="600">Add kinetic energy → particles break free from neighbors</text>
</svg>`
    },
    {
      title: 'Why Boiling Stays Flat',
      text: 'While ice melts or water boils, the thermometer stops rising even with the stove on! All incoming energy goes into breaking attractions between molecules instead of speeding them up.',
      caption: 'Phase-change plateaus spend energy on attractions, not temperature.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Heating curve of water showing flat melting and boiling plateaus" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <linearGradient id="hc-ch7p2" x1="0" y1="1" x2="1" y2="0">
      <stop offset="0%" stop-color="#38BDF8"/>
      <stop offset="50%" stop-color="#2DD4BF"/>
      <stop offset="100%" stop-color="#F59E0B"/>
    </linearGradient>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>
  <line x1="36" y1="24" x2="36" y2="140" stroke="#475569" stroke-width="1.5"/>
  <line x1="36" y1="140" x2="296" y2="140" stroke="#475569" stroke-width="1.5"/>
  <polyline points="42,130 78,104 126,104 176,56 236,56 286,28" fill="none" stroke="url(#hc-ch7p2)" stroke-width="3.2" stroke-linejoin="round"/>
  <text x="102" y="96" text-anchor="middle" fill="#38BDF8" font-size="9" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Melting (0°C)</text>
  <text x="206" y="48" text-anchor="middle" fill="#F59E0B" font-size="9" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Boiling (100°C)</text>
  <text x="160" y="162" text-anchor="middle" fill="#E2E8F0" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="600">Plateaus = energy loosening intermolecular forces</text>
</svg>`
    },
    {
      title: 'Pressure & Collisions',
      text: 'Gas pressure comes from trillions of tiny particles bouncing off container walls. Squeeze the volume smaller or heat the gas faster, and collisions spike — that’s PV = nRT in action!',
      caption: 'Higher T or smaller V = more wall hits = higher pressure.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Gas container showing particle collisions creating pressure" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <linearGradient id="pv-ch7p3" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#F59E0B" stop-opacity="0.3"/>
      <stop offset="100%" stop-color="#0B1020"/>
    </linearGradient>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>
  <rect x="64" y="34" width="192" height="92" rx="12" fill="url(#pv-ch7p3)" stroke="#F59E0B" stroke-width="2"/>
  <circle cx="96" cy="64" r="6" fill="#F59E0B"/><circle cx="144" cy="96" r="6" fill="#38BDF8"/>
  <circle cx="192" cy="58" r="6" fill="#2DD4BF"/><circle cx="228" cy="98" r="6" fill="#F59E0B"/>
  <line x1="96" y1="64" x2="74" y2="50" stroke="#F59E0B" stroke-width="1.5"/>
  <line x1="228" y1="98" x2="250" y2="108" stroke="#F59E0B" stroke-width="1.5"/>
  <text x="160" y="84" text-anchor="middle" fill="#F8FAFC" font-size="18" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">PV = nRT</text>
  <text x="160" y="156" text-anchor="middle" fill="#E2E8F0" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="600">Halve the container volume → double the gas pressure</text>
</svg>`
    }
  ],
  8: [
    {
      title: 'Collisions Build Reactions',
      text: 'For molecules to react, they have to collide with TWO things: the right angle AND enough energy to clear the Activation Energy (Eₐ) hill. Weak bumps just bounce right off!',
      caption: 'More frequent, harder collisions = faster reaction rate.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Reaction energy hill showing activation energy barrier" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <linearGradient id="ea-ch8p1" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#A78BFA"/>
      <stop offset="100%" stop-color="#F59E0B"/>
    </linearGradient>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>
  <path d="M28,116 Q116,12 160,12 Q204,12 292,126" fill="none" stroke="url(#ea-ch8p1)" stroke-width="3.2"/>
  <line x1="160" y1="16" x2="160" y2="116" stroke="#94A3B8" stroke-width="1.3" stroke-dasharray="4 3"/>
  <text x="168" y="64" fill="#A78BFA" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">Eₐ Hill</text>
  <text x="56" y="138" text-anchor="middle" fill="#94A3B8" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Reactants</text>
  <text x="266" y="142" text-anchor="middle" fill="#94A3B8" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Products</text>
  <text x="160" y="164" text-anchor="middle" fill="#E2E8F0" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="600">Only collisions with energy ≥ Eₐ turn into products</text>
</svg>`
    },
    {
      title: 'Catalysts Carve a Tunnel',
      text: 'A catalyst speeds up a reaction WITHOUT getting used up! It offers an alternate shortcut with a much LOWER activation-energy hill — just like enzymes do inside your body.',
      caption: 'Catalysts lower Eₐ; they never change the starting or ending energy.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Comparison of tall uncatalyzed curve vs lower catalyzed curve" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <linearGradient id="cat-ch8p2" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#2DD4BF"/>
      <stop offset="100%" stop-color="#38BDF8"/>
    </linearGradient>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>
  <path d="M28,116 Q116,12 160,12 Q204,12 292,126" fill="none" stroke="#64748B" stroke-width="2.2" stroke-dasharray="5 4"/>
  <text x="160" y="28" text-anchor="middle" fill="#94A3B8" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Without catalyst</text>
  <path d="M28,116 Q116,58 160,58 Q204,58 292,126" fill="none" stroke="url(#cat-ch8p2)" stroke-width="3.2"/>
  <text x="160" y="80" text-anchor="middle" fill="#2DD4BF" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">With Catalyst (lower Eₐ!)</text>
  <text x="160" y="160" text-anchor="middle" fill="#E2E8F0" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="600">Catalysts are reusable helpers that lower the barrier</text>
</svg>`
    },
    {
      title: 'Four Speed Dials',
      text: 'Chemists control reaction speed with four dials: higher Temperature, higher Concentration, bigger Surface Area (crushing solids to powder), or adding a Catalyst.',
      caption: 'Crushing a sugar cube speeds dissolving by exposing way more surface.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Four speed dials: temperature, concentration, surface area, catalyst" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <linearGradient id="dl-ch8p3" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#1E293B"/>
      <stop offset="100%" stop-color="#0F172A"/>
    </linearGradient>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>
  <rect x="24" y="28" width="128" height="52" rx="10" fill="url(#dl-ch8p3)" stroke="#F59E0B" stroke-width="1.3"/>
  <text x="88" y="52" text-anchor="middle" fill="#F59E0B" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">1. Temperature</text>
  <text x="88" y="68" text-anchor="middle" fill="#94A3B8" font-size="9" font-family="Plus Jakarta Sans, sans-serif">Faster hits</text>
  <rect x="168" y="28" width="128" height="52" rx="10" fill="url(#dl-ch8p3)" stroke="#38BDF8" stroke-width="1.3"/>
  <text x="232" y="52" text-anchor="middle" fill="#38BDF8" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">2. Concentration</text>
  <text x="232" y="68" text-anchor="middle" fill="#94A3B8" font-size="9" font-family="Plus Jakarta Sans, sans-serif">More crowded</text>
  <rect x="24" y="92" width="128" height="52" rx="10" fill="url(#dl-ch8p3)" stroke="#2DD4BF" stroke-width="1.3"/>
  <text x="88" y="116" text-anchor="middle" fill="#2DD4BF" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">3. Surface Area</text>
  <text x="88" y="132" text-anchor="middle" fill="#94A3B8" font-size="9" font-family="Plus Jakarta Sans, sans-serif">More contact</text>
  <rect x="168" y="92" width="128" height="52" rx="10" fill="url(#dl-ch8p3)" stroke="#A78BFA" stroke-width="1.3"/>
  <text x="232" y="116" text-anchor="middle" fill="#A78BFA" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">4. Catalyst</text>
  <text x="232" y="132" text-anchor="middle" fill="#94A3B8" font-size="9" font-family="Plus Jakarta Sans, sans-serif">Lower Eₐ hill</text>
  <text x="160" y="166" text-anchor="middle" fill="#E2E8F0" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="600">All 4 dials raise successful collisions per second</text>
</svg>`
    }
  ],
  9: [
    {
      title: 'Two-Way Traffic Never Stops',
      text: 'Many reactions are reversible — products turn back into reactants! At dynamic equilibrium, BOTH directions keep running nonstop at the exact same speed, so amounts stay steady.',
      caption: 'Equal RATES — not necessarily equal AMOUNTS!',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Dynamic equilibrium showing equal forward and reverse arrows" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <linearGradient id="eqb-ch9p1" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#2DD4BF"/>
      <stop offset="100%" stop-color="#A78BFA"/>
    </linearGradient>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>
  <rect x="28" y="54" width="84" height="58" rx="12" fill="#141B33" stroke="#2DD4BF" stroke-width="1.5"/>
  <text x="70" y="88" text-anchor="middle" fill="#2DD4BF" font-size="13" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">A + B</text>
  <line x1="122" y1="74" x2="196" y2="74" stroke="#2DD4BF" stroke-width="2.5"/>
  <polygon points="196,68 206,74 196,80" fill="#2DD4BF"/>
  <line x1="198" y1="92" x2="124" y2="92" stroke="#A78BFA" stroke-width="2.5"/>
  <polygon points="124,86 114,92 124,98" fill="#A78BFA"/>
  <rect x="208" y="54" width="84" height="58" rx="12" fill="#141B33" stroke="#A78BFA" stroke-width="1.5"/>
  <text x="250" y="88" text-anchor="middle" fill="#A78BFA" font-size="13" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">C + D</text>
  <text x="160" y="138" text-anchor="middle" fill="url(#eqb-ch9p1)" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">Rate(forward) = Rate(reverse)</text>
  <text x="160" y="160" text-anchor="middle" fill="#E2E8F0" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="600">Like walking up a down escalator at matching speed</text>
</svg>`
    },
    {
      title: 'Le Chatelier Pushes Back',
      text: 'Poke a system at equilibrium and it shifts to undo your poke! Add extra reactant and it shifts forward to use it up; squeeze gas pressure higher and it shifts toward fewer gas moles.',
      caption: 'Stress the balance → equilibrium shifts to relieve the stress.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Balance seesaw shifting right when extra reactant is added" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <linearGradient id="lc-ch9p2" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#F59E0B"/>
      <stop offset="100%" stop-color="#2DD4BF"/>
    </linearGradient>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>
  <polygon points="160,96 144,132 176,132" fill="#334155"/>
  <line x1="60" y1="108" x2="260" y2="78" stroke="url(#lc-ch9p2)" stroke-width="5" stroke-linecap="round"/>
  <rect x="64" y="64" width="44" height="36" rx="6" fill="#F59E0B"/>
  <text x="86" y="87" text-anchor="middle" fill="#0B1020" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">+A</text>
  <path d="M126,56 Q164,42 204,54" fill="none" stroke="#2DD4BF" stroke-width="2.2"/>
  <polygon points="204,48 214,56 202,60" fill="#2DD4BF"/>
  <text x="164" y="38" text-anchor="middle" fill="#2DD4BF" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">Shifts RIGHT →</text>
  <text x="160" y="160" text-anchor="middle" fill="#E2E8F0" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="600">Adding reactant drives extra product until rates rematch</text>
</svg>`
    },
    {
      title: 'Catalysts Don’t Pick Sides',
      text: 'A catalyst speeds up BOTH the forward AND reverse reactions by the exact same amount! It gets you to equilibrium faster, yet never shifts where equilibrium lands.',
      caption: 'K = [Products] / [Reactants] depends only on temperature.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Reaction progress graph showing catalyst reaching same equilibrium faster" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <linearGradient id="k-ch9p3" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#38BDF8"/>
      <stop offset="100%" stop-color="#A78BFA"/>
    </linearGradient>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>
  <line x1="36" y1="28" x2="36" y2="136" stroke="#475569" stroke-width="1.5"/>
  <line x1="36" y1="136" x2="292" y2="136" stroke="#475569" stroke-width="1.5"/>
  <line x1="36" y1="68" x2="292" y2="68" stroke="#A78BFA" stroke-width="1.2" stroke-dasharray="4 4"/>
  <path d="M36,126 Q72,72 118,68 L288,68" fill="none" stroke="url(#k-ch9p3)" stroke-width="3"/>
  <path d="M36,126 Q130,86 218,68 L288,68" fill="none" stroke="#64748B" stroke-width="2" stroke-dasharray="4 3"/>
  <text x="108" y="58" fill="#2DD4BF" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Catalyzed (faster)</text>
  <text x="234" y="100" fill="#94A3B8" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Uncatalyzed</text>
  <text x="160" y="160" text-anchor="middle" fill="#E2E8F0" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="600">Same equilibrium level — just arrived much sooner!</text>
</svg>`
    }
  ],
  10: [
    {
      title: 'Carbon: The Ultimate Builder',
      text: 'Carbon has 4 valence electrons, letting it form four sturdy covalent bonds in straight chains, branches, or rings! That versatility builds everything from fuel to DNA.',
      caption: '4 covalent bonds make Carbon the backbone of organic chemistry.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Carbon chain backbone with four bonds per carbon" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <radialGradient id="c-ch10p1" cx="40%" cy="40%" r="60%">
      <stop offset="0%" stop-color="#A78BFA"/>
      <stop offset="100%" stop-color="#4C1D95"/>
    </radialGradient>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>
  <line x1="70" y1="90" x2="250" y2="90" stroke="#94A3B8" stroke-width="4"/>
  <line x1="70" y1="54" x2="70" y2="126" stroke="#94A3B8" stroke-width="2.5"/>
  <line x1="130" y1="54" x2="130" y2="126" stroke="#94A3B8" stroke-width="2.5"/>
  <line x1="190" y1="54" x2="190" y2="126" stroke="#94A3B8" stroke-width="2.5"/>
  <line x1="250" y1="54" x2="250" y2="126" stroke="#94A3B8" stroke-width="2.5"/>
  <circle cx="70" cy="90" r="14" fill="url(#c-ch10p1)"/><text x="70" y="95" text-anchor="middle" fill="#fff" font-size="11" font-weight="800">C</text>
  <circle cx="130" cy="90" r="14" fill="url(#c-ch10p1)"/><text x="130" y="95" text-anchor="middle" fill="#fff" font-size="11" font-weight="800">C</text>
  <circle cx="190" cy="90" r="14" fill="url(#c-ch10p1)"/><text x="190" y="95" text-anchor="middle" fill="#fff" font-size="11" font-weight="800">C</text>
  <circle cx="250" cy="90" r="14" fill="url(#c-ch10p1)"/><text x="250" y="95" text-anchor="middle" fill="#fff" font-size="11" font-weight="800">C</text>
  <circle cx="70" cy="54" r="7" fill="#38BDF8"/><circle cx="70" cy="126" r="7" fill="#38BDF8"/>
  <circle cx="130" cy="54" r="7" fill="#38BDF8"/><circle cx="130" cy="126" r="7" fill="#38BDF8"/>
  <circle cx="190" cy="54" r="7" fill="#38BDF8"/><circle cx="190" cy="126" r="7" fill="#38BDF8"/>
  <circle cx="250" cy="54" r="7" fill="#38BDF8"/><circle cx="250" cy="126" r="7" fill="#38BDF8"/>
  <text x="160" y="162" text-anchor="middle" fill="#E2E8F0" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="600">Every Carbon locks onto 4 bonds to fill its outer octet</text>
</svg>`
    },
    {
      title: 'Monomers Link into Polymers',
      text: 'Snap hundreds of identical small units (monomers) end-to-end and you build giant chains called polymers! Nylon jackets, plastic bottles, starch, and proteins are all polymers.',
      caption: 'Repeat a tiny monomer pattern → macro-scale material properties.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Monomers snapping together into a polymer chain" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <linearGradient id="pl-ch10p2" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#2DD4BF"/>
      <stop offset="50%" stop-color="#38BDF8"/>
      <stop offset="100%" stop-color="#A78BFA"/>
    </linearGradient>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>
  <circle cx="70" cy="48" r="10" fill="#2DD4BF"/>
  <circle cx="130" cy="48" r="10" fill="#38BDF8"/>
  <circle cx="190" cy="48" r="10" fill="#A78BFA"/>
  <circle cx="250" cy="48" r="10" fill="#2DD4BF"/>
  <text x="160" y="74" text-anchor="middle" fill="#94A3B8" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Separate Monomers ↓</text>
  <line x1="56" y1="108" x2="264" y2="108" stroke="url(#pl-ch10p2)" stroke-width="6" stroke-linecap="round"/>
  <circle cx="56" cy="108" r="12" fill="#2DD4BF"/>
  <circle cx="108" cy="108" r="12" fill="#38BDF8"/>
  <circle cx="160" cy="108" r="12" fill="#A78BFA"/>
  <circle cx="212" cy="108" r="12" fill="#2DD4BF"/>
  <circle cx="264" cy="108" r="12" fill="#38BDF8"/>
  <text x="160" y="140" text-anchor="middle" fill="#F8FAFC" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">Polymer Chain (flexible &amp; strong)</text>
  <text x="160" y="162" text-anchor="middle" fill="#E2E8F0" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="600">Cross-linking chains turns soft gel into tough rubber</text>
</svg>`
    },
    {
      title: 'Functional Groups Set the Job',
      text: 'Attach a small oxygen- or nitrogen-containing tag (a functional group) to a carbon chain and its personality flips! An –OH group makes alcohols water-friendly; –COOH makes organic acids.',
      caption: 'One small functional group steers solubility, scent, and reactivity.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Comparison of hydrocarbon, alcohol, and carboxylic acid functional groups" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <linearGradient id="fg-ch10p3" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#1E293B"/>
      <stop offset="100%" stop-color="#0F172A"/>
    </linearGradient>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>
  <rect x="20" y="40" width="84" height="90" rx="10" fill="url(#fg-ch10p3)" stroke="#38BDF8" stroke-width="1.4"/>
  <text x="62" y="72" text-anchor="middle" fill="#38BDF8" font-size="15" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">C–C</text>
  <text x="62" y="102" text-anchor="middle" fill="#94A3B8" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Alkane (fuel)</text>
  <rect x="118" y="40" width="84" height="90" rx="10" fill="url(#fg-ch10p3)" stroke="#2DD4BF" stroke-width="1.4"/>
  <text x="160" y="72" text-anchor="middle" fill="#2DD4BF" font-size="15" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">–OH</text>
  <text x="160" y="102" text-anchor="middle" fill="#94A3B8" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Alcohol</text>
  <rect x="216" y="40" width="84" height="90" rx="10" fill="url(#fg-ch10p3)" stroke="#F59E0B" stroke-width="1.4"/>
  <text x="258" y="72" text-anchor="middle" fill="#F59E0B" font-size="13.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">–COOH</text>
  <text x="258" y="102" text-anchor="middle" fill="#94A3B8" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Organic acid</text>
  <text x="160" y="158" text-anchor="middle" fill="#E2E8F0" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="600">Tiny molecular tags create medicine, flavor, and smart plastics</text>
</svg>`
    }
  ]
};
