/**
 * CIPHER — Computer Science & Logic Visual Explainer Comics (Levels 1–10, 3 panels each)
 * Every SVG uses viewBox="0 0 320 180", CIPHER night palette tokens,
 * and globally unique <defs> IDs (-c{level}p{panel}) so SVGs never collide.
 */

export const CS_COMICS = {
  1: [
    {
      title: 'Two States Rule Every Chip',
      text: 'Inside every phone, console, and supercomputer, electricity only needs to answer one tiny question: is voltage ON (1) or OFF (0)? Each switch is called a bit — the smallest atom of digital information!',
      caption: 'A bit stores 0 (OFF) or 1 (ON). Grouping bits into powers of 2 lets computers represent any number, letter, or pixel.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Four binary switches showing 1 0 1 1 equal to 11 in decimal" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <linearGradient id="on-c1p1" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#38BDF8"/>
      <stop offset="100%" stop-color="#0284C7"/>
    </linearGradient>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>
  <rect x="18" y="14" width="136" height="24" rx="8" fill="#141B33" stroke="#38BDF8" stroke-width="1.2"/>
  <text x="86" y="30" text-anchor="middle" fill="#38BDF8" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Binary 1011 = 11</text>
  <rect x="176" y="14" width="126" height="24" rx="8" fill="#141B33" stroke="#818CF8" stroke-width="1.2"/>
  <text x="239" y="30" text-anchor="middle" fill="#818CF8" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">8 + 0 + 2 + 1</text>
  <!-- 4 Bit Cards -->
  <rect x="24" y="54" width="58" height="82" rx="10" fill="url(#on-c1p1)"/>
  <text x="53" y="76" text-anchor="middle" fill="#0B1020" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">2³ = 8</text>
  <text x="53" y="114" text-anchor="middle" fill="#0B1020" font-size="30" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">1</text>
  <rect x="94" y="54" width="58" height="82" rx="10" fill="#141B33" stroke="#334155" stroke-width="1.5"/>
  <text x="123" y="76" text-anchor="middle" fill="#94A3B8" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">2² = 4</text>
  <text x="123" y="114" text-anchor="middle" fill="#64748B" font-size="30" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">0</text>
  <rect x="164" y="54" width="58" height="82" rx="10" fill="url(#on-c1p1)"/>
  <text x="193" y="76" text-anchor="middle" fill="#0B1020" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">2¹ = 2</text>
  <text x="193" y="114" text-anchor="middle" fill="#0B1020" font-size="30" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">1</text>
  <rect x="234" y="54" width="58" height="82" rx="10" fill="url(#on-c1p1)"/>
  <text x="263" y="76" text-anchor="middle" fill="#0B1020" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">2⁰ = 1</text>
  <text x="263" y="114" text-anchor="middle" fill="#0B1020" font-size="30" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">1</text>
  <text x="160" y="162" text-anchor="middle" fill="#E2E8F0" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="600">Each step left doubles the place value: 1 → 2 → 4 → 8</text>
</svg>`
    },
    {
      title: 'Logic Gates Make Decisions',
      text: 'Wire tiny transistor switches together and you get Logic Gates — miniature decision-makers! An AND gate lights up only if BOTH inputs are 1; an OR gate lights up if AT LEAST ONE input is 1; a NOT gate flips 1 to 0.',
      caption: 'AND, OR, XOR, and NOT gates turn raw electrical signals into pure yes/no Boolean logic.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="AND, OR, and XOR logic gates with binary inputs and outputs" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <linearGradient id="gate-c1p2" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#1E293B"/>
      <stop offset="100%" stop-color="#0F172A"/>
    </linearGradient>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>
  <!-- AND Gate -->
  <line x1="22" y1="42" x2="54" y2="42" stroke="#38BDF8" stroke-width="2.5"/>
  <line x1="22" y1="62" x2="54" y2="62" stroke="#38BDF8" stroke-width="2.5"/>
  <path d="M54,32 H80 A20,20 0 0 1 80,72 H54 Z" fill="url(#gate-c1p2)" stroke="#38BDF8" stroke-width="2"/>
  <text x="74" y="56" text-anchor="middle" fill="#38BDF8" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">AND</text>
  <line x1="100" y1="52" x2="136" y2="52" stroke="#34D399" stroke-width="2.5"/>
  <text x="16" y="45" fill="#38BDF8" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">1</text>
  <text x="16" y="65" fill="#38BDF8" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">1</text>
  <circle cx="144" cy="52" r="8" fill="#34D399"/>
  <text x="144" y="56" text-anchor="middle" fill="#0B1020" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">1</text>
  <!-- XOR Gate -->
  <line x1="176" y1="42" x2="206" y2="42" stroke="#38BDF8" stroke-width="2.5"/>
  <line x1="176" y1="62" x2="206" y2="62" stroke="#38BDF8" stroke-width="2.5"/>
  <path d="M202,32 Q212,52 202,72" fill="none" stroke="#F59E0B" stroke-width="2"/>
  <path d="M208,32 Q218,52 208,72 H228 Q248,72 256,52 Q248,32 228,32 Z" fill="url(#gate-c1p2)" stroke="#F59E0B" stroke-width="2"/>
  <text x="230" y="56" text-anchor="middle" fill="#F59E0B" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">XOR</text>
  <line x1="256" y1="52" x2="288" y2="52" stroke="#64748B" stroke-width="2.5"/>
  <text x="170" y="45" fill="#38BDF8" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">1</text>
  <text x="170" y="65" fill="#38BDF8" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">1</text>
  <circle cx="296" cy="52" r="8" fill="#1E293B" stroke="#64748B" stroke-width="1.5"/>
  <text x="296" y="56" text-anchor="middle" fill="#94A3B8" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">0</text>
  <!-- Summary Truth Strip -->
  <rect x="20" y="102" width="280" height="58" rx="10" fill="#141B33" stroke="#818CF8" stroke-width="1.2"/>
  <text x="160" y="124" text-anchor="middle" fill="#E2E8F0" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">AND: both 1  ·  OR: either 1  ·  XOR: inputs differ</text>
  <text x="160" y="145" text-anchor="middle" fill="#94A3B8" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif">NOT flips any single bit: 1 → 0 and 0 → 1</text>
</svg>`
    },
    {
      title: 'Gates Combine Into Math',
      text: 'Here is the magic trick of silicon: connect just one XOR gate and one AND gate to the same two bits, and you have built a Half-Adder! XOR outputs the Sum bit, and AND outputs the Carry bit.',
      caption: 'Chaining simple logic gates together builds adders, memory, and entire processors out of 0s and 1s.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Half-adder circuit combining an XOR gate for sum and an AND gate for carry" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <linearGradient id="add-c1p3" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#38BDF8"/>
      <stop offset="100%" stop-color="#2DD4BF"/>
    </linearGradient>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>
  <text x="160" y="24" text-anchor="middle" fill="#E2E8F0" font-size="11.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Half-Adder: 1 + 1 = 10 (binary 2!)</text>
  <!-- Inputs A and B -->
  <circle cx="38" cy="64" r="12" fill="#38BDF8"/>
  <text x="38" y="68" text-anchor="middle" fill="#0B1020" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">A=1</text>
  <circle cx="38" cy="120" r="12" fill="#38BDF8"/>
  <text x="38" y="124" text-anchor="middle" fill="#0B1020" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">B=1</text>
  <!-- Wires -->
  <path d="M50,64 H120 M80,64 V112 H120" fill="none" stroke="#38BDF8" stroke-width="2"/>
  <path d="M50,120 H120 M96,120 V74 H120" fill="none" stroke="#818CF8" stroke-width="2"/>
  <!-- XOR box -->
  <rect x="120" y="50" width="66" height="36" rx="8" fill="#141B33" stroke="#F59E0B" stroke-width="2"/>
  <text x="153" y="72" text-anchor="middle" fill="#F59E0B" font-size="12" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">XOR</text>
  <!-- AND box -->
  <rect x="120" y="102" width="66" height="36" rx="8" fill="#141B33" stroke="#2DD4BF" stroke-width="2"/>
  <text x="153" y="124" text-anchor="middle" fill="#2DD4BF" font-size="12" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">AND</text>
  <!-- Outputs -->
  <line x1="186" y1="68" x2="226" y2="68" stroke="#F59E0B" stroke-width="2.5"/>
  <rect x="226" y="52" width="76" height="32" rx="8" fill="#141B33" stroke="#F59E0B" stroke-width="1.5"/>
  <text x="264" y="72" text-anchor="middle" fill="#F59E0B" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">SUM = 0</text>
  <line x1="186" y1="120" x2="226" y2="120" stroke="#2DD4BF" stroke-width="2.5"/>
  <rect x="226" y="104" width="76" height="32" rx="8" fill="url(#add-c1p3)"/>
  <text x="264" y="124" text-anchor="middle" fill="#0B1020" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">CARRY = 1</text>
  <text x="160" y="164" text-anchor="middle" fill="#94A3B8" font-size="10" font-family="Plus Jakarta Sans, sans-serif">Billions of these tiny gates run your entire computer!</text>
</svg>`
    }
  ],

  2: [
    {
      title: 'The Heartbeat of the CPU',
      text: 'A Central Processing Unit (CPU) is not magical — it simply runs the same three-beat rhythm billions of times every second: FETCH the next instruction from RAM, DECODE what it asks, and EXECUTE it in silicon!',
      caption: 'Fetch → Decode → Execute is the relentless heartbeat powering every program ever written.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Fetch Decode Execute cycle diagram in three glowing stages" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <marker id="arr-c2p1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#38BDF8"/>
    </marker>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>
  <text x="160" y="24" text-anchor="middle" fill="#E2E8F0" font-size="11.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">The CPU Clock Cycle (Billions/sec)</text>
  <rect x="18" y="54" width="80" height="62" rx="10" fill="#141B33" stroke="#38BDF8" stroke-width="2"/>
  <text x="58" y="80" text-anchor="middle" fill="#38BDF8" font-size="12" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">1. FETCH</text>
  <text x="58" y="98" text-anchor="middle" fill="#94A3B8" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif">Read RAM</text>
  <line x1="98" y1="85" x2="118" y2="85" stroke="#38BDF8" stroke-width="2" marker-end="url(#arr-c2p1)"/>
  <rect x="120" y="54" width="80" height="62" rx="10" fill="#141B33" stroke="#818CF8" stroke-width="2"/>
  <text x="160" y="80" text-anchor="middle" fill="#818CF8" font-size="12" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">2. DECODE</text>
  <text x="160" y="98" text-anchor="middle" fill="#94A3B8" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif">Parse opcode</text>
  <line x1="200" y1="85" x2="220" y2="85" stroke="#38BDF8" stroke-width="2" marker-end="url(#arr-c2p1)"/>
  <rect x="222" y="54" width="80" height="62" rx="10" fill="#141B33" stroke="#2DD4BF" stroke-width="2"/>
  <text x="262" y="80" text-anchor="middle" fill="#2DD4BF" font-size="11.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">3. EXECUTE</text>
  <text x="262" y="98" text-anchor="middle" fill="#94A3B8" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif">Run in ALU</text>
  <path d="M262,116 V142 H58 V120" fill="none" stroke="#38BDF8" stroke-width="1.8" stroke-dasharray="4 3" marker-end="url(#arr-c2p1)"/>
  <text x="160" y="160" text-anchor="middle" fill="#CBD5E1" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="600">Program Counter (PC) advances to the next instruction</text>
</svg>`
    },
    {
      title: 'Registers: The CPU’s Workbench',
      text: 'Main memory (RAM) holds billions of bytes, like a giant warehouse down the street. To work fast, the CPU keeps a tiny handful of ultra-fast scratchpads right on the chip called Registers (R1, R2, R3).',
      caption: 'Registers hold active numbers right beside the Arithmetic Logic Unit (ALU) for instant calculation.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="CPU Registers R1 and R2 feeding into the ALU with RAM connected" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <linearGradient id="alu-c2p2" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#38BDF8"/>
      <stop offset="100%" stop-color="#818CF8"/>
    </linearGradient>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>
  <!-- RAM block -->
  <rect x="16" y="34" width="76" height="114" rx="10" fill="#141B33" stroke="#64748B" stroke-width="1.5"/>
  <text x="54" y="54" text-anchor="middle" fill="#CBD5E1" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">RAM</text>
  <rect x="24" y="64" width="60" height="20" rx="4" fill="#0B1020"/>
  <text x="54" y="78" text-anchor="middle" fill="#94A3B8" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif">[0x10]: 7</text>
  <rect x="24" y="90" width="60" height="20" rx="4" fill="#0B1020"/>
  <text x="54" y="104" text-anchor="middle" fill="#94A3B8" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif">[0x14]: 5</text>
  <rect x="24" y="116" width="60" height="20" rx="4" fill="#0B1020"/>
  <text x="54" y="130" text-anchor="middle" fill="#34D399" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif">[0x18]: 12</text>
  <!-- CPU Container -->
  <rect x="114" y="24" width="190" height="132" rx="12" fill="#141B33" stroke="#38BDF8" stroke-width="1.8"/>
  <text x="209" y="42" text-anchor="middle" fill="#38BDF8" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">CPU CHIP</text>
  <rect x="128" y="54" width="68" height="28" rx="6" fill="#0B1020" stroke="#38BDF8" stroke-width="1.2"/>
  <text x="162" y="72" text-anchor="middle" fill="#E2E8F0" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">R1 = 7</text>
  <rect x="128" y="90" width="68" height="28" rx="6" fill="#0B1020" stroke="#818CF8" stroke-width="1.2"/>
  <text x="162" y="108" text-anchor="middle" fill="#E2E8F0" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">R2 = 5</text>
  <rect x="218" y="64" width="72" height="54" rx="10" fill="url(#alu-c2p2)"/>
  <text x="254" y="88" text-anchor="middle" fill="#0B1020" font-size="12" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">ALU</text>
  <text x="254" y="106" text-anchor="middle" fill="#0B1020" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">7 + 5 = 12</text>
  <line x1="92" y1="74" x2="128" y2="68" stroke="#38BDF8" stroke-width="1.8"/>
  <line x1="92" y1="100" x2="128" y2="104" stroke="#818CF8" stroke-width="1.8"/>
  <line x1="196" y1="68" x2="218" y2="82" stroke="#38BDF8" stroke-width="1.8"/>
  <line x1="196" y1="104" x2="218" y2="98" stroke="#818CF8" stroke-width="1.8"/>
  <text x="209" y="144" text-anchor="middle" fill="#94A3B8" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif">Registers are ~100x faster than RAM!</text>
</svg>`
    },
    {
      title: 'Assembly Speaks Directly to Silicon',
      text: 'Humans struggle to read raw binary like 10110001. Assembly language gives every CPU machine instruction a short nickname: LOAD pulls data from RAM, ADD sums two registers, and STORE saves the result back!',
      caption: 'Each line of Assembly maps 1-to-1 to a single binary machine-code opcode the CPU executes directly.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Assembly code LOAD ADD STORE translating directly to binary machine code" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <linearGradient id="asm-c2p3" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#38BDF8"/>
      <stop offset="100%" stop-color="#2DD4BF"/>
    </linearGradient>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>
  <rect x="16" y="20" width="144" height="128" rx="10" fill="#141B33" stroke="#38BDF8" stroke-width="1.5"/>
  <text x="88" y="39" text-anchor="middle" fill="#38BDF8" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">ASSEMBLY</text>
  <text x="28" y="66" fill="#2DD4BF" font-size="10.5" font-family="monospace" font-weight="700">LOAD  R1, [0x10]</text>
  <text x="28" y="92" fill="#2DD4BF" font-size="10.5" font-family="monospace" font-weight="700">LOAD  R2, [0x14]</text>
  <text x="28" y="118" fill="#F59E0B" font-size="10.5" font-family="monospace" font-weight="700">ADD   R3, R1, R2</text>
  <text x="28" y="140" fill="#A78BFA" font-size="10.5" font-family="monospace" font-weight="700">STORE R3, [0x18]</text>
  <rect x="180" y="20" width="124" height="128" rx="10" fill="#141B33" stroke="#818CF8" stroke-width="1.5"/>
  <text x="242" y="39" text-anchor="middle" fill="#818CF8" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">MACHINE CODE</text>
  <text x="242" y="66" text-anchor="middle" fill="#CBD5E1" font-size="10" font-family="monospace">0001 0001 0010</text>
  <text x="242" y="92" text-anchor="middle" fill="#CBD5E1" font-size="10" font-family="monospace">0001 0010 0100</text>
  <text x="242" y="118" text-anchor="middle" fill="#F59E0B" font-size="10" font-family="monospace">0010 0011 0110</text>
  <text x="242" y="140" text-anchor="middle" fill="#A78BFA" font-size="10" font-family="monospace">0011 0011 1000</text>
  <line x1="160" y1="84" x2="180" y2="84" stroke="url(#asm-c2p3)" stroke-width="2.5"/>
  <text x="160" y="168" text-anchor="middle" fill="#94A3B8" font-size="10" font-family="Plus Jakarta Sans, sans-serif">Assembler translates mnemonics 1-to-1 into raw bits</text>
</svg>`
    }
  ],

  3: [
    {
      title: 'The Abstraction Ladder',
      text: 'Writing an entire video game in Assembly would take years! High-level languages like Python, C#, and C++ let you write human-readable ideas, while compilers and interpreters translate them down to CPU machine code.',
      caption: 'Every programming language sits on an abstraction stack — trading manual hardware control for human speed and clarity.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Four-layer abstraction stack from Python down to C#, Assembly, and Binary Machine Code" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <linearGradient id="top-c3p1" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#2DD4BF"/>
      <stop offset="100%" stop-color="#38BDF8"/>
    </linearGradient>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>
  <rect x="34" y="16" width="252" height="32" rx="8" fill="url(#top-c3p1)"/>
  <text x="160" y="36" text-anchor="middle" fill="#0B1020" font-size="11.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">Python / JavaScript  (High-Level · Interpreted)</text>
  <rect x="48" y="56" width="224" height="32" rx="8" fill="#141B33" stroke="#818CF8" stroke-width="1.8"/>
  <text x="160" y="76" text-anchor="middle" fill="#818CF8" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">C# / C++ / Rust  (Compiled · Fast)</text>
  <rect x="64" y="96" width="192" height="30" rx="8" fill="#141B33" stroke="#F59E0B" stroke-width="1.5"/>
  <text x="160" y="115" text-anchor="middle" fill="#F59E0B" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Assembly  (LOAD · ADD · STORE)</text>
  <rect x="82" y="134" width="156" height="30" rx="8" fill="#141B33" stroke="#38BDF8" stroke-width="1.5"/>
  <text x="160" y="153" text-anchor="middle" fill="#38BDF8" font-size="10.5" font-family="monospace" font-weight="700">01011001 · Silicon CPU</text>
</svg>`
    },
    {
      title: 'Compiled vs. Interpreted',
      text: 'A Compiler (used by C++ and C#) translates your entire program into fast machine instructions BEFORE you press play. An Interpreter (like standard Python) reads and executes your code line by line on the fly!',
      caption: 'Compilers optimize upfront for maximum speed; interpreters prioritize instant iteration and flexibility.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Side by side comparison of Compiled C# workflow versus Interpreted Python workflow" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <linearGradient id="comp-c3p2" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#818CF8"/>
      <stop offset="100%" stop-color="#6366F1"/>
    </linearGradient>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>
  <!-- Compiled Card -->
  <rect x="16" y="20" width="138" height="140" rx="12" fill="#141B33" stroke="#818CF8" stroke-width="1.6"/>
  <text x="85" y="42" text-anchor="middle" fill="#818CF8" font-size="11.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">COMPILED (C# / C++)</text>
  <rect x="30" y="54" width="110" height="24" rx="6" fill="#0B1020"/>
  <text x="85" y="70" text-anchor="middle" fill="#E2E8F0" font-size="10" font-family="Plus Jakarta Sans, sans-serif">Full Source Code</text>
  <text x="85" y="92" text-anchor="middle" fill="#818CF8" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">↓ Translate All ↓</text>
  <rect x="30" y="102" width="110" height="24" rx="6" fill="url(#comp-c3p2)"/>
  <text x="85" y="118" text-anchor="middle" fill="#0B1020" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">Fast Machine Binary</text>
  <text x="85" y="148" text-anchor="middle" fill="#94A3B8" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif">Great for 3D games</text>
  <!-- Interpreted Card -->
  <rect x="166" y="20" width="138" height="140" rx="12" fill="#141B33" stroke="#2DD4BF" stroke-width="1.6"/>
  <text x="235" y="42" text-anchor="middle" fill="#2DD4BF" font-size="11.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">INTERPRETED (Python)</text>
  <rect x="180" y="54" width="110" height="24" rx="6" fill="#0B1020"/>
  <text x="235" y="70" text-anchor="middle" fill="#E2E8F0" font-size="10" font-family="Plus Jakarta Sans, sans-serif">Line 1 → Line 2 → …</text>
  <text x="235" y="92" text-anchor="middle" fill="#2DD4BF" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">↓ Run On The Fly ↓</text>
  <rect x="180" y="102" width="110" height="24" rx="6" fill="#2DD4BF"/>
  <text x="235" y="118" text-anchor="middle" fill="#0B1020" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">Instant Output</text>
  <text x="235" y="148" text-anchor="middle" fill="#94A3B8" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif">Great for AI &amp; scripts</text>
</svg>`
    },
    {
      title: 'Three Building Blocks Everywhere',
      text: 'Whether you write Python, C#, or JavaScript, almost every program is built from the same three Lego bricks: Variables store values, Loops repeat actions, and Functions package reusable recipes!',
      caption: 'Learn variables, loops, and functions once, and you can pick up almost any programming language on Earth.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Variables, Loops, and Functions shown as three connected code blocks" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <linearGradient id="fn-c3p3" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#2DD4BF"/>
      <stop offset="100%" stop-color="#34D399"/>
    </linearGradient>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>
  <rect x="16" y="28" width="90" height="112" rx="10" fill="#141B33" stroke="#38BDF8" stroke-width="1.6"/>
  <text x="61" y="50" text-anchor="middle" fill="#38BDF8" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">VARIABLE</text>
  <text x="61" y="82" text-anchor="middle" fill="#E2E8F0" font-size="10.5" font-family="monospace">score = 0</text>
  <text x="61" y="116" text-anchor="middle" fill="#94A3B8" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif">Named box</text>
  <text x="61" y="129" text-anchor="middle" fill="#94A3B8" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif">in memory</text>

  <rect x="115" y="28" width="90" height="112" rx="10" fill="#141B33" stroke="#F59E0B" stroke-width="1.6"/>
  <text x="160" y="50" text-anchor="middle" fill="#F59E0B" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">LOOP</text>
  <text x="160" y="78" text-anchor="middle" fill="#E2E8F0" font-size="10" font-family="monospace">for i in 5:</text>
  <text x="160" y="94" text-anchor="middle" fill="#F59E0B" font-size="10" font-family="monospace">score += 1</text>
  <text x="160" y="122" text-anchor="middle" fill="#94A3B8" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif">Repeats work</text>

  <rect x="214" y="28" width="90" height="112" rx="10" fill="#141B33" stroke="#2DD4BF" stroke-width="1.6"/>
  <text x="259" y="50" text-anchor="middle" fill="#2DD4BF" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">FUNCTION</text>
  <rect x="224" y="64" width="70" height="24" rx="6" fill="url(#fn-c3p3)"/>
  <text x="259" y="80" text-anchor="middle" fill="#0B1020" font-size="10" font-family="monospace" font-weight="800">boost(x)</text>
  <text x="259" y="116" text-anchor="middle" fill="#94A3B8" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif">Reusable</text>
  <text x="259" y="129" text-anchor="middle" fill="#94A3B8" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif">mini-machine</text>
  <text x="160" y="164" text-anchor="middle" fill="#CBD5E1" font-size="10" font-family="Plus Jakarta Sans, sans-serif">Different syntax, same universal logic!</text>
</svg>`
    }
  ],

  4: [
    {
      title: 'What Is an Algorithm?',
      text: 'An algorithm is a clear, step-by-step recipe that turns an input into a guaranteed answer. Two algorithms can solve the exact same problem — like sorting cards — yet one can be a million times faster than the other!',
      caption: 'Algorithms are recipes for problem-solving; choosing a smarter recipe beats buying a faster computer.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Unsorted bars transforming through an algorithm into neatly sorted ascending bars" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <linearGradient id="bar-c4p1" x1="0" y1="1" x2="0" y2="0">
      <stop offset="0%" stop-color="#2DD4BF"/>
      <stop offset="100%" stop-color="#38BDF8"/>
    </linearGradient>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>
  <text x="72" y="28" text-anchor="middle" fill="#94A3B8" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">UNSORTED</text>
  <rect x="26" y="64" width="16" height="72" rx="4" fill="#F59E0B"/>
  <rect x="48" y="106" width="16" height="30" rx="4" fill="#F59E0B"/>
  <rect x="70" y="48" width="16" height="88" rx="4" fill="#F59E0B"/>
  <rect x="92" y="88" width="16" height="48" rx="4" fill="#F59E0B"/>
  <rect x="128" y="76" width="64" height="32" rx="8" fill="#141B33" stroke="#2DD4BF" stroke-width="1.6"/>
  <text x="160" y="96" text-anchor="middle" fill="#2DD4BF" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">SORT →</text>
  <text x="248" y="28" text-anchor="middle" fill="#2DD4BF" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">SORTED</text>
  <rect x="206" y="106" width="16" height="30" rx="4" fill="url(#bar-c4p1)"/>
  <rect x="228" y="88" width="16" height="48" rx="4" fill="url(#bar-c4p1)"/>
  <rect x="250" y="64" width="16" height="72" rx="4" fill="url(#bar-c4p1)"/>
  <rect x="272" y="48" width="16" height="88" rx="4" fill="url(#bar-c4p1)"/>
  <text x="160" y="162" text-anchor="middle" fill="#CBD5E1" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif">Same output — wildly different step counts!</text>
</svg>`
    },
    {
      title: 'Bubble Sort vs. Divide & Conquer',
      text: 'Bubble Sort compares neighbors one pair at a time — simple, but slow when the list grows! Merge Sort splits the list in half over and over, sorts tiny halves, and zips them back together in record time.',
      caption: 'Divide-and-conquer algorithms cut huge problems in half at every step, dramatically slashing comparisons.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Merge Sort splitting an array into halves and merging them in order" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <linearGradient id="mrg-c4p2" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#38BDF8"/>
      <stop offset="100%" stop-color="#2DD4BF"/>
    </linearGradient>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>
  <text x="160" y="22" text-anchor="middle" fill="#2DD4BF" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">MERGE SORT: SPLIT → SORT → ZIP</text>
  <!-- Top row -->
  <rect x="92" y="34" width="136" height="26" rx="6" fill="#141B33" stroke="#F59E0B" stroke-width="1.5"/>
  <text x="160" y="51" text-anchor="middle" fill="#F59E0B" font-size="11" font-family="monospace" font-weight="700">[ 8, 3, 6, 2 ]</text>
  <!-- Split lines -->
  <line x1="130" y1="60" x2="90" y2="78" stroke="#64748B" stroke-width="1.6"/>
  <line x1="190" y1="60" x2="230" y2="78" stroke="#64748B" stroke-width="1.6"/>
  <rect x="44" y="78" width="92" height="24" rx="6" fill="#141B33" stroke="#38BDF8" stroke-width="1.5"/>
  <text x="90" y="94" text-anchor="middle" fill="#38BDF8" font-size="11" font-family="monospace" font-weight="700">[ 3, 8 ]</text>
  <rect x="184" y="78" width="92" height="24" rx="6" fill="#141B33" stroke="#38BDF8" stroke-width="1.5"/>
  <text x="230" y="94" text-anchor="middle" fill="#38BDF8" font-size="11" font-family="monospace" font-weight="700">[ 2, 6 ]</text>
  <!-- Merge lines -->
  <line x1="90" y1="102" x2="130" y2="124" stroke="#2DD4BF" stroke-width="2"/>
  <line x1="230" y1="102" x2="190" y2="124" stroke="#2DD4BF" stroke-width="2"/>
  <rect x="86" y="124" width="148" height="28" rx="8" fill="url(#mrg-c4p2)"/>
  <text x="160" y="142" text-anchor="middle" fill="#0B1020" font-size="11.5" font-family="monospace" font-weight="800">[ 2, 3, 6, 8 ]</text>
  <text x="160" y="170" text-anchor="middle" fill="#94A3B8" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif">Halving repeatedly keeps work at O(n log n)!</text>
</svg>`
    },
    {
      title: 'Why Big-O Matters at Scale',
      text: 'For 10 items, Bubble Sort (O(n²)) and Merge Sort (O(n log n)) both feel instant. For 1,000,000 songs in a playlist, O(n²) takes a trillion steps while O(n log n) finishes in ~20 million — 50,000 times faster!',
      caption: 'Big-O notation describes how an algorithm’s work grows as the input size n gets huge.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Growth curve comparing steep O(n squared) against flat O(n log n)" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <linearGradient id="bigo-c4p3" x1="0" y1="1" x2="1" y2="0">
      <stop offset="0%" stop-color="#F59E0B"/>
      <stop offset="100%" stop-color="#F43F5E"/>
    </linearGradient>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>
  <!-- Axes -->
  <line x1="42" y1="146" x2="294" y2="146" stroke="#475569" stroke-width="1.5"/>
  <line x1="42" y1="146" x2="42" y2="24" stroke="#475569" stroke-width="1.5"/>
  <text x="292" y="162" text-anchor="end" fill="#94A3B8" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif">Items (n) →</text>
  <text x="36" y="34" text-anchor="end" fill="#94A3B8" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif">Steps</text>
  <!-- O(n^2) curve -->
  <path d="M42,146 Q126,140 184,26" fill="none" stroke="url(#bigo-c4p3)" stroke-width="3"/>
  <text x="190" y="38" fill="#F43F5E" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">O(n²) Bubble Sort</text>
  <!-- O(n log n) curve -->
  <path d="M42,146 Q160,126 286,96" fill="none" stroke="#2DD4BF" stroke-width="3"/>
  <text x="206" y="88" fill="#2DD4BF" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">O(n log n) Merge</text>
  <!-- O(log n) curve -->
  <path d="M42,146 Q120,136 286,132" fill="none" stroke="#38BDF8" stroke-width="2" stroke-dasharray="4 3"/>
  <text x="220" y="126" fill="#38BDF8" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">O(log n) Binary Search</text>
</svg>`
    }
  ],

  5: [
    {
      title: 'Everything Connected Is a Graph',
      text: 'Road maps, social networks, subway lines, and the entire Internet share one secret mathematical shape: a Graph! Places or devices are Nodes (vertices), and connections between them are Edges.',
      caption: 'Graphs model any connected network using Nodes (dots) and Edges (links), optionally carrying travel weights.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Weighted network graph with nodes A through E and cost labels on edges" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <linearGradient id="node-c5p1" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#2DD4BF"/>
      <stop offset="100%" stop-color="#38BDF8"/>
    </linearGradient>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>
  <!-- Edges -->
  <line x1="60" y1="90" x2="144" y2="44" stroke="#475569" stroke-width="2.2"/>
  <line x1="60" y1="90" x2="144" y2="136" stroke="#2DD4BF" stroke-width="3"/>
  <line x1="144" y1="44" x2="254" y2="90" stroke="#475569" stroke-width="2.2"/>
  <line x1="144" y1="136" x2="254" y2="90" stroke="#2DD4BF" stroke-width="3"/>
  <line x1="144" y1="44" x2="144" y2="136" stroke="#475569" stroke-width="1.8" stroke-dasharray="4 3"/>
  <!-- Edge Weights -->
  <text x="96" y="58" fill="#94A3B8" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">6</text>
  <text x="96" y="128" fill="#2DD4BF" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">2</text>
  <text x="206" y="58" fill="#94A3B8" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">5</text>
  <text x="206" y="128" fill="#2DD4BF" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">3</text>
  <!-- Nodes -->
  <circle cx="60" cy="90" r="16" fill="url(#node-c5p1)"/>
  <text x="60" y="94" text-anchor="middle" fill="#0B1020" font-size="12" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">A</text>
  <circle cx="144" cy="44" r="15" fill="#141B33" stroke="#818CF8" stroke-width="2"/>
  <text x="144" y="48" text-anchor="middle" fill="#818CF8" font-size="12" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">B</text>
  <circle cx="144" cy="136" r="15" fill="#141B33" stroke="#2DD4BF" stroke-width="2.2"/>
  <text x="144" y="140" text-anchor="middle" fill="#2DD4BF" font-size="12" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">C</text>
  <circle cx="254" cy="90" r="16" fill="url(#node-c5p1)"/>
  <text x="254" y="94" text-anchor="middle" fill="#0B1020" font-size="12" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">D</text>
  <text x="160" y="170" text-anchor="middle" fill="#CBD5E1" font-size="10" font-family="Plus Jakarta Sans, sans-serif">Shortest weighted route A → C → D costs 2 + 3 = 5</text>
</svg>`
    },
    {
      title: 'BFS Ripples Out Layer by Layer',
      text: 'When every hop costs the same (like subway stops), Breadth-First Search (BFS) expands outward like ripples in a pond — checking all 1-hop neighbors, then all 2-hop neighbors, guaranteeing the fewest-hop path!',
      caption: 'BFS explores level by level using a queue, finding the fewest-edge route in unweighted graphs.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Breadth-First Search expanding concentric rings from start node" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <radialGradient id="rip-c5p2" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#38BDF8" stop-opacity="0.35"/>
      <stop offset="100%" stop-color="#38BDF8" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>
  <circle cx="160" cy="90" r="74" fill="url(#rip-c5p2)" stroke="#38BDF8" stroke-opacity="0.35" stroke-dasharray="4 3"/>
  <circle cx="160" cy="90" r="44" fill="none" stroke="#2DD4BF" stroke-width="1.6" stroke-dasharray="4 3"/>
  <circle cx="160" cy="90" r="14" fill="#38BDF8"/>
  <text x="160" y="94" text-anchor="middle" fill="#0B1020" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">0</text>
  <circle cx="116" cy="90" r="10" fill="#141B33" stroke="#2DD4BF" stroke-width="2"/>
  <text x="116" y="94" text-anchor="middle" fill="#2DD4BF" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">1</text>
  <circle cx="204" cy="90" r="10" fill="#141B33" stroke="#2DD4BF" stroke-width="2"/>
  <text x="204" y="94" text-anchor="middle" fill="#2DD4BF" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">1</text>
  <circle cx="160" cy="46" r="10" fill="#141B33" stroke="#2DD4BF" stroke-width="2"/>
  <text x="160" y="50" text-anchor="middle" fill="#2DD4BF" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">1</text>
  <circle cx="234" cy="90" r="10" fill="#141B33" stroke="#F59E0B" stroke-width="2"/>
  <text x="234" y="94" text-anchor="middle" fill="#F59E0B" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">2</text>
  <text x="160" y="168" text-anchor="middle" fill="#CBD5E1" font-size="10" font-family="Plus Jakarta Sans, sans-serif">BFS visits Wave 0 → Wave 1 → Wave 2 in order</text>
</svg>`
    },
    {
      title: 'Dijkstra Finds the Smartest Route',
      text: 'Real roads have traffic jams and highways! Dijkstra’s Algorithm tracks the lowest total travel cost to every intersection, always expanding the cheapest unvisited node next until it locks in the true fastest route.',
      caption: 'Dijkstra’s algorithm powers GPS navigation and internet packet routing across weighted networks.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Dijkstra shortest path avoiding a heavy traffic edge to pick a lower total cost route" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <linearGradient id="rt-c5p3" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#34D399"/>
      <stop offset="100%" stop-color="#38BDF8"/>
    </linearGradient>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>
  <!-- Slow direct road -->
  <line x1="48" y1="92" x2="272" y2="92" stroke="#F43F5E" stroke-width="2" stroke-dasharray="5 4"/>
  <rect x="128" y="78" width="64" height="22" rx="6" fill="#141B33" stroke="#F43F5E" stroke-width="1.2"/>
  <text x="160" y="93" text-anchor="middle" fill="#F43F5E" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Jam: 18 min</text>
  <!-- Fast multi-hop route -->
  <polyline points="48,92 120,38 200,38 272,92" fill="none" stroke="url(#rt-c5p3)" stroke-width="3.5"/>
  <text x="76" y="56" fill="#34D399" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">3m</text>
  <text x="160" y="28" text-anchor="middle" fill="#34D399" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">4m</text>
  <text x="246" y="56" fill="#34D399" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">3m</text>
  <circle cx="48" cy="92" r="14" fill="#38BDF8"/>
  <text x="48" y="96" text-anchor="middle" fill="#0B1020" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">START</text>
  <circle cx="272" cy="92" r="14" fill="#34D399"/>
  <text x="272" y="96" text-anchor="middle" fill="#0B1020" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">GOAL</text>
  <rect x="44" y="132" width="232" height="28" rx="8" fill="#141B33" stroke="#34D399" stroke-width="1.2"/>
  <text x="160" y="150" text-anchor="middle" fill="#34D399" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">3 hops (10 min) beats 1 jammed hop (18 min)!</text>
</svg>`
    }
  ],

  6: [
    {
      title: 'Scrambling Secrets on a Public Wire',
      text: 'When you send a message across the Internet, it hops through dozens of public routers. Encryption scrambles readable Plaintext into unreadable Ciphertext using a secret Key — so eavesdroppers only see digital static!',
      caption: 'Symmetric encryption uses one shared secret key to lock and unlock messages at blazing speed.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Plaintext encrypted with a key into ciphertext and decrypted back" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <linearGradient id="key-c6p1" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#F59E0B"/>
      <stop offset="100%" stop-color="#FBBF24"/>
    </linearGradient>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>
  <rect x="16" y="54" width="76" height="54" rx="10" fill="#141B33" stroke="#38BDF8" stroke-width="1.6"/>
  <text x="54" y="76" text-anchor="middle" fill="#38BDF8" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">PLAINTEXT</text>
  <text x="54" y="96" text-anchor="middle" fill="#E2E8F0" font-size="11" font-family="monospace" font-weight="700">"HELLO"</text>
  <rect x="116" y="50" width="88" height="62" rx="10" fill="#141B33" stroke="#F59E0B" stroke-width="2"/>
  <text x="160" y="74" text-anchor="middle" fill="#F59E0B" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">CIPHERTEXT</text>
  <text x="160" y="96" text-anchor="middle" fill="#FBBF24" font-size="11" font-family="monospace" font-weight="700">"9#xK!q"</text>
  <rect x="228" y="54" width="76" height="54" rx="10" fill="#141B33" stroke="#34D399" stroke-width="1.6"/>
  <text x="266" y="76" text-anchor="middle" fill="#34D399" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">DECODED</text>
  <text x="266" y="96" text-anchor="middle" fill="#E2E8F0" font-size="11" font-family="monospace" font-weight="700">"HELLO"</text>
  <line x1="92" y1="81" x2="116" y2="81" stroke="url(#key-c6p1)" stroke-width="2.5"/>
  <line x1="204" y1="81" x2="228" y2="81" stroke="url(#key-c6p1)" stroke-width="2.5"/>
  <rect x="96" y="132" width="128" height="26" rx="8" fill="url(#key-c6p1)"/>
  <text x="160" y="149" text-anchor="middle" fill="#0B1020" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">Same Secret Key</text>
</svg>`
    },
    {
      title: 'The Padlock Trick: Public-Key Crypto',
      text: 'How do two strangers share a secret over a public network? Asymmetric (Public-Key) cryptography splits the key into a matched pair: hand your OPEN Padlock (Public Key) to the world, and keep the ONLY unlocking key (Private Key) hidden!',
      caption: 'Anyone can encrypt with your Public Key, but only your matching Private Key can decrypt it.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Public key locking a message box and private key unlocking it" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <linearGradient id="pub-c6p2" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#38BDF8"/>
      <stop offset="100%" stop-color="#2DD4BF"/>
    </linearGradient>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>
  <!-- Public Key -->
  <rect x="20" y="34" width="122" height="96" rx="12" fill="#141B33" stroke="#38BDF8" stroke-width="1.8"/>
  <text x="81" y="56" text-anchor="middle" fill="#38BDF8" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">PUBLIC KEY</text>
  <circle cx="81" cy="86" r="18" fill="url(#pub-c6p2)"/>
  <text x="81" y="90" text-anchor="middle" fill="#0B1020" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">LOCK</text>
  <text x="81" y="118" text-anchor="middle" fill="#94A3B8" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif">Shared openly</text>
  <!-- Private Key -->
  <rect x="178" y="34" width="122" height="96" rx="12" fill="#141B33" stroke="#F59E0B" stroke-width="1.8"/>
  <text x="239" y="56" text-anchor="middle" fill="#F59E0B" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">PRIVATE KEY</text>
  <circle cx="239" cy="86" r="18" fill="#F59E0B"/>
  <text x="239" y="90" text-anchor="middle" fill="#0B1020" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">OPEN</text>
  <text x="239" y="118" text-anchor="middle" fill="#94A3B8" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif">Never shared!</text>
  <line x1="142" y1="82" x2="178" y2="82" stroke="#E2E8F0" stroke-width="2" stroke-dasharray="4 3"/>
  <text x="160" y="158" text-anchor="middle" fill="#CBD5E1" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="600">Easy to lock one way — impossible to reverse without Private Key</text>
</svg>`
    },
    {
      title: 'How HTTPS Guards Every Visit',
      text: 'Every time you see the padlock in your browser, your device and the website use Public-Key math to safely agree on a fresh one-time Session Key — then switch to blazing-fast symmetric encryption for the rest of your visit!',
      caption: 'HTTPS combines Public-Key handshakes (for safe setup) with Symmetric encryption (for high-speed privacy).',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="HTTPS handshake between browser and server establishing an encrypted tunnel" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <linearGradient id="tls-c6p3" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#34D399"/>
      <stop offset="100%" stop-color="#38BDF8"/>
    </linearGradient>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>
  <rect x="18" y="42" width="76" height="84" rx="10" fill="#141B33" stroke="#38BDF8" stroke-width="1.6"/>
  <text x="56" y="80" text-anchor="middle" fill="#38BDF8" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">YOUR</text>
  <text x="56" y="96" text-anchor="middle" fill="#38BDF8" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">DEVICE</text>
  <rect x="226" y="42" width="76" height="84" rx="10" fill="#141B33" stroke="#A78BFA" stroke-width="1.6"/>
  <text x="264" y="80" text-anchor="middle" fill="#A78BFA" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">WEB</text>
  <text x="264" y="96" text-anchor="middle" fill="#A78BFA" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">SERVER</text>
  <!-- Step 1 -->
  <line x1="94" y1="62" x2="226" y2="62" stroke="#F59E0B" stroke-width="2" stroke-dasharray="4 3"/>
  <text x="160" y="54" text-anchor="middle" fill="#F59E0B" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">1. Public-Key Handshake</text>
  <!-- Step 2 -->
  <rect x="98" y="84" width="124" height="28" rx="14" fill="url(#tls-c6p3)"/>
  <text x="160" y="102" text-anchor="middle" fill="#0B1020" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">2. Encrypted Tunnel</text>
  <text x="160" y="156" text-anchor="middle" fill="#CBD5E1" font-size="10" font-family="Plus Jakarta Sans, sans-serif">Private messages + verified server identity!</text>
</svg>`
    }
  ],

  7: [
    {
      title: 'Digital Fingerprints: Cryptographic Hashes',
      text: 'A cryptographic hash function (like SHA-256) turns any data — a word, a song, or a ledger page — into a unique fixed-length fingerprint. Change even ONE tiny character, and the entire fingerprint scrambles completely!',
      caption: 'Hashes are one-way digital fingerprints: easy to verify, impossible to forge backward.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="One character change in input completely changing the SHA-256 hash output" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <linearGradient id="hsh-c7p1" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#F59E0B"/>
      <stop offset="100%" stop-color="#38BDF8"/>
    </linearGradient>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>
  <text x="160" y="24" text-anchor="middle" fill="#F59E0B" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">AVALANCHE EFFECT (HASHING)</text>
  <rect x="18" y="42" width="112" height="36" rx="8" fill="#141B33" stroke="#38BDF8" stroke-width="1.5"/>
  <text x="74" y="64" text-anchor="middle" fill="#E2E8F0" font-size="10.5" font-family="monospace">"Pay Sam 5"</text>
  <line x1="130" y1="60" x2="158" y2="60" stroke="#38BDF8" stroke-width="2"/>
  <rect x="158" y="42" width="144" height="36" rx="8" fill="#141B33" stroke="#34D399" stroke-width="1.5"/>
  <text x="230" y="64" text-anchor="middle" fill="#34D399" font-size="10.5" font-family="monospace" font-weight="700">9f3a8c1b...</text>

  <rect x="18" y="96" width="112" height="36" rx="8" fill="#141B33" stroke="#F43F5E" stroke-width="1.5"/>
  <text x="74" y="118" text-anchor="middle" fill="#F43F5E" font-size="10.5" font-family="monospace">"Pay Sam 6"</text>
  <line x1="130" y1="114" x2="158" y2="114" stroke="#F43F5E" stroke-width="2"/>
  <rect x="158" y="96" width="144" height="36" rx="8" fill="#141B33" stroke="#F43F5E" stroke-width="1.5"/>
  <text x="230" y="118" text-anchor="middle" fill="#F43F5E" font-size="10.5" font-family="monospace" font-weight="700">2e7d04aa...</text>
  <text x="160" y="160" text-anchor="middle" fill="#CBD5E1" font-size="10" font-family="Plus Jakarta Sans, sans-serif">Change 1 digit → 100% new fingerprint instantly!</text>
</svg>`
    },
    {
      title: 'Chaining Blocks Into a Tamper-Evident Ledger',
      text: 'A Blockchain is a shared notebook of transactions grouped into Blocks. Each block stamps the previous block’s Hash inside its header — so tampering with an old page breaks every link down the chain!',
      caption: 'Hash-chaining makes past ledger entries tamper-evident across thousands of independent computers.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Three linked blocks in a blockchain showing previous hash pointers" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <linearGradient id="blk-c7p2" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#1E293B"/>
      <stop offset="100%" stop-color="#0F172A"/>
    </linearGradient>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>
  <!-- Block 1 -->
  <rect x="14" y="40" width="84" height="86" rx="10" fill="url(#blk-c7p2)" stroke="#F59E0B" stroke-width="1.8"/>
  <text x="56" y="58" text-anchor="middle" fill="#F59E0B" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">BLOCK #1</text>
  <text x="56" y="78" text-anchor="middle" fill="#94A3B8" font-size="8.5" font-family="monospace">Prev: 0000</text>
  <text x="56" y="96" text-anchor="middle" fill="#E2E8F0" font-size="8.5" font-family="monospace">Tx: A→B 4</text>
  <text x="56" y="114" text-anchor="middle" fill="#34D399" font-size="8.5" font-family="monospace">Hash: 7a1f</text>
  <line x1="98" y1="83" x2="118" y2="83" stroke="#34D399" stroke-width="2.5"/>
  <!-- Block 2 -->
  <rect x="118" y="40" width="84" height="86" rx="10" fill="url(#blk-c7p2)" stroke="#38BDF8" stroke-width="1.8"/>
  <text x="160" y="58" text-anchor="middle" fill="#38BDF8" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">BLOCK #2</text>
  <text x="160" y="78" text-anchor="middle" fill="#34D399" font-size="8.5" font-family="monospace">Prev: 7a1f</text>
  <text x="160" y="96" text-anchor="middle" fill="#E2E8F0" font-size="8.5" font-family="monospace">Tx: B→C 2</text>
  <text x="160" y="114" text-anchor="middle" fill="#38BDF8" font-size="8.5" font-family="monospace">Hash: c92b</text>
  <line x1="202" y1="83" x2="222" y2="83" stroke="#38BDF8" stroke-width="2.5"/>
  <!-- Block 3 -->
  <rect x="222" y="40" width="84" height="86" rx="10" fill="url(#blk-c7p2)" stroke="#A78BFA" stroke-width="1.8"/>
  <text x="264" y="58" text-anchor="middle" fill="#A78BFA" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">BLOCK #3</text>
  <text x="264" y="78" text-anchor="middle" fill="#38BDF8" font-size="8.5" font-family="monospace">Prev: c92b</text>
  <text x="264" y="96" text-anchor="middle" fill="#E2E8F0" font-size="8.5" font-family="monospace">Tx: C→D 1</text>
  <text x="264" y="114" text-anchor="middle" fill="#A78BFA" font-size="8.5" font-family="monospace">Hash: 4e8d</text>
  <text x="160" y="156" text-anchor="middle" fill="#CBD5E1" font-size="10" font-family="Plus Jakarta Sans, sans-serif">Edit Block #1 → Blocks #2 and #3 break immediately!</text>
</svg>`
    },
    {
      title: 'Consensus, Crypto & NFT Receipts',
      text: 'Without a central bank, nodes agree on the true ledger using Consensus (Proof of Work puzzles or Proof of Stake validators). Cryptocurrencies track fungible balances, while an NFT is a unique digital receipt pointing to an item — with real trade-offs like key security and off-chain links!',
      caption: 'Blockchains trade central speed for shared verification; NFTs store verifiable ledger receipts, usually pointing to external files.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Comparison of fungible cryptocurrency tokens versus unique NFT ledger receipt with off-chain link" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <linearGradient id="nft-c7p3" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#F59E0B"/>
      <stop offset="100%" stop-color="#A78BFA"/>
    </linearGradient>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>
  <rect x="16" y="24" width="136" height="118" rx="12" fill="#141B33" stroke="#F59E0B" stroke-width="1.6"/>
  <text x="84" y="46" text-anchor="middle" fill="#F59E0B" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">CRYPTOCURRENCY</text>
  <circle cx="64" cy="82" r="14" fill="#F59E0B"/>
  <text x="64" y="86" text-anchor="middle" fill="#0B1020" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">1</text>
  <text x="84" y="86" text-anchor="middle" fill="#E2E8F0" font-size="12" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">=</text>
  <circle cx="104" cy="82" r="14" fill="#F59E0B"/>
  <text x="104" y="86" text-anchor="middle" fill="#0B1020" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">1</text>
  <text x="84" y="118" text-anchor="middle" fill="#94A3B8" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif">Fungible (interchangeable)</text>

  <rect x="168" y="24" width="136" height="118" rx="12" fill="#141B33" stroke="#A78BFA" stroke-width="1.6"/>
  <text x="236" y="46" text-anchor="middle" fill="#A78BFA" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">NFT RECEIPT</text>
  <rect x="192" y="62" width="88" height="36" rx="8" fill="url(#nft-c7p3)"/>
  <text x="236" y="84" text-anchor="middle" fill="#0B1020" font-size="10" font-family="monospace" font-weight="800">Token #409</text>
  <text x="236" y="116" text-anchor="middle" fill="#94A3B8" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif">Unique ID + metadata link</text>
  <text x="160" y="164" text-anchor="middle" fill="#CBD5E1" font-size="9.8" font-family="Plus Jakarta Sans, sans-serif">Key trade-off: lose your private key and no bank can reset it!</text>
</svg>`
    }
  ],

  8: [
    {
      title: 'Learning Patterns From Examples',
      text: 'In classic programming, humans type every rule by hand. In Machine Learning, you feed a model thousands of labeled examples (Training Data) and let math discover the hidden pattern on its own!',
      caption: 'Machine Learning flips programming: give Data + Answers, and the computer learns the Rules (weights).',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Scatter plot with a fitted decision line separating two classes of data points" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <linearGradient id="ml-c8p1" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#A78BFA"/>
      <stop offset="100%" stop-color="#38BDF8"/>
    </linearGradient>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>
  <rect x="24" y="20" width="272" height="122" rx="10" fill="#141B33" stroke="#334155" stroke-width="1.2"/>
  <!-- Blue dots (Class A) -->
  <circle cx="66" cy="54" r="6" fill="#38BDF8"/>
  <circle cx="94" cy="44" r="6" fill="#38BDF8"/>
  <circle cx="118" cy="68" r="6" fill="#38BDF8"/>
  <circle cx="80" cy="84" r="6" fill="#38BDF8"/>
  <circle cx="148" cy="48" r="6" fill="#38BDF8"/>
  <!-- Amber dots (Class B) -->
  <circle cx="188" cy="116" r="6" fill="#F59E0B"/>
  <circle cx="222" cy="98" r="6" fill="#F59E0B"/>
  <circle cx="248" cy="120" r="6" fill="#F59E0B"/>
  <circle cx="262" cy="82" r="6" fill="#F59E0B"/>
  <circle cx="154" cy="124" r="6" fill="#F59E0B"/>
  <!-- Learned Boundary -->
  <line x1="74" y1="136" x2="246" y2="26" stroke="url(#ml-c8p1)" stroke-width="3"/>
  <text x="160" y="164" text-anchor="middle" fill="#CBD5E1" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="600">Model tunes weights to draw the cleanest boundary!</text>
</svg>`
    },
    {
      title: 'Gradient Descent: Rolling Down Error Mountain',
      text: 'How does a model improve? A Loss Function measures how wrong its guesses are. Gradient Descent takes small downhill steps on the error landscape — nudging weights bit by bit until the error hits rock bottom!',
      caption: 'Training means repeating: Predict → Measure Loss → Step Downhill (Gradient Descent).',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Ball rolling downhill along a U-shaped loss curve toward minimum error" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <linearGradient id="gd-c8p2" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#F43F5E"/>
      <stop offset="50%" stop-color="#34D399"/>
      <stop offset="100%" stop-color="#F43F5E"/>
    </linearGradient>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>
  <text x="160" y="24" text-anchor="middle" fill="#A78BFA" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">LOSS LANDSCAPE (GRADIENT DESCENT)</text>
  <!-- U-shaped loss curve -->
  <path d="M40,44 Q160,188 280,44" fill="none" stroke="url(#gd-c8p2)" stroke-width="3.5"/>
  <!-- Steps rolling down -->
  <circle cx="76" cy="74" r="6" fill="#F59E0B" fill-opacity="0.55"/>
  <circle cx="110" cy="102" r="7" fill="#F59E0B" fill-opacity="0.8"/>
  <circle cx="160" cy="116" r="9" fill="#34D399"/>
  <text x="160" y="144" text-anchor="middle" fill="#34D399" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">Lowest Error (Best Weights)</text>
  <text x="160" y="166" text-anchor="middle" fill="#94A3B8" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif">Learning rate sets step size — too huge overshoots!</text>
</svg>`
    },
    {
      title: 'Overfitting vs. Generalization',
      text: 'Imagine memorizing every practice question word-for-word without learning the idea — you would ace practice and flop on new questions! That is Overfitting. Good ML generalizes smoothly to brand-new Test Data.',
      caption: 'Always test on unseen data: a smooth general rule beats a wiggly curve that memorized noise.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Comparison of smooth generalizing curve versus jagged overfitting curve" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <linearGradient id="gen-c8p3" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#34D399"/>
      <stop offset="100%" stop-color="#38BDF8"/>
    </linearGradient>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>
  <!-- Good fit -->
  <rect x="16" y="24" width="136" height="118" rx="10" fill="#141B33" stroke="#34D399" stroke-width="1.6"/>
  <text x="84" y="44" text-anchor="middle" fill="#34D399" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">GENERALIZES</text>
  <path d="M30,120 Q84,96 138,62" fill="none" stroke="url(#gen-c8p3)" stroke-width="2.8"/>
  <circle cx="44" cy="112" r="4" fill="#E2E8F0"/><circle cx="74" cy="96" r="4" fill="#E2E8F0"/><circle cx="104" cy="86" r="4" fill="#E2E8F0"/><circle cx="128" cy="68" r="4" fill="#E2E8F0"/>
  <text x="84" y="134" text-anchor="middle" fill="#94A3B8" font-size="9" font-family="Plus Jakarta Sans, sans-serif">Works on NEW data</text>
  <!-- Overfit -->
  <rect x="168" y="24" width="136" height="118" rx="10" fill="#141B33" stroke="#F43F5E" stroke-width="1.6"/>
  <text x="236" y="44" text-anchor="middle" fill="#F43F5E" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">OVERFITS</text>
  <path d="M182,120 L196,92 L214,124 L236,64 L258,112 L276,58 L290,94" fill="none" stroke="#F43F5E" stroke-width="2.4"/>
  <circle cx="196" cy="92" r="4" fill="#E2E8F0"/><circle cx="214" cy="124" r="4" fill="#E2E8F0"/><circle cx="236" cy="64" r="4" fill="#E2E8F0"/><circle cx="276" cy="58" r="4" fill="#E2E8F0"/>
  <text x="236" y="134" text-anchor="middle" fill="#94A3B8" font-size="9" font-family="Plus Jakarta Sans, sans-serif">Memorizes random noise</text>
  <text x="160" y="164" text-anchor="middle" fill="#CBD5E1" font-size="10" font-family="Plus Jakarta Sans, sans-serif">Split data into Training + unseen Test sets!</text>
</svg>`
    }
  ],

  9: [
    {
      title: 'One Artificial Neuron Is Simple Math',
      text: 'Inspired loosely by brain cells, an artificial neuron takes inputs, multiplies each by an importance Weight, adds a Bias, and passes the total through an Activation Function to decide how strongly to fire!',
      caption: 'Output = Activation(w₁x₁ + w₂x₂ + b). Weights control which clues matter most.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Single artificial neuron computing weighted sum plus bias and activation" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <linearGradient id="neu-c9p1" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#A78BFA"/>
      <stop offset="100%" stop-color="#6366F1"/>
    </linearGradient>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>
  <circle cx="42" cy="54" r="14" fill="#141B33" stroke="#38BDF8" stroke-width="2"/>
  <text x="42" y="58" text-anchor="middle" fill="#38BDF8" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">x₁</text>
  <circle cx="42" cy="116" r="14" fill="#141B33" stroke="#2DD4BF" stroke-width="2"/>
  <text x="42" y="120" text-anchor="middle" fill="#2DD4BF" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">x₂</text>
  <line x1="56" y1="54" x2="132" y2="82" stroke="#38BDF8" stroke-width="2.5"/>
  <text x="92" y="58" fill="#38BDF8" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">× w₁</text>
  <line x1="56" y1="116" x2="132" y2="88" stroke="#2DD4BF" stroke-width="2.5"/>
  <text x="92" y="122" fill="#2DD4BF" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">× w₂</text>
  <circle cx="160" cy="85" r="28" fill="url(#neu-c9p1)"/>
  <text x="160" y="82" text-anchor="middle" fill="#0B1020" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">Σ + b</text>
  <text x="160" y="96" text-anchor="middle" fill="#0B1020" font-size="9" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">ReLU</text>
  <line x1="188" y1="85" x2="236" y2="85" stroke="#34D399" stroke-width="3"/>
  <rect x="236" y="67" width="66" height="36" rx="10" fill="#141B33" stroke="#34D399" stroke-width="1.8"/>
  <text x="269" y="89" text-anchor="middle" fill="#34D399" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">FIRE!</text>
  <text x="160" y="158" text-anchor="middle" fill="#CBD5E1" font-size="10" font-family="Plus Jakarta Sans, sans-serif">Activation adds non-linearity so networks learn curves!</text>
</svg>`
    },
    {
      title: 'Deep Layers Build Hierarchy',
      text: 'Stack neurons into Input, Hidden, and Output layers and magic emerges! In image recognition, Layer 1 spots simple edges, Layer 2 combines edges into ears or wheels, and the Output layer recognizes a cat or a bicycle!',
      caption: 'Hidden layers transform raw pixels or audio waves into progressively richer concepts.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Three-layer neural network with input, hidden, and output layers connected by weights" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <linearGradient id="lay-c9p2" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#38BDF8"/>
      <stop offset="50%" stop-color="#A78BFA"/>
      <stop offset="100%" stop-color="#34D399"/>
    </linearGradient>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>
  <!-- Connections -->
  <g stroke="#475569" stroke-width="1.2" stroke-opacity="0.7">
    <line x1="56" y1="48" x2="160" y2="38"/><line x1="56" y1="48" x2="160" y2="84"/><line x1="56" y1="48" x2="160" y2="130"/>
    <line x1="56" y1="90" x2="160" y2="38"/><line x1="56" y1="90" x2="160" y2="84"/><line x1="56" y1="90" x2="160" y2="130"/>
    <line x1="56" y1="132" x2="160" y2="38"/><line x1="56" y1="132" x2="160" y2="84"/><line x1="56" y1="132" x2="160" y2="130"/>
    <line x1="160" y1="38" x2="264" y2="66"/><line x1="160" y1="84" x2="264" y2="66"/><line x1="160" y1="130" x2="264" y2="66"/>
    <line x1="160" y1="38" x2="264" y2="112"/><line x1="160" y1="84" x2="264" y2="112"/><line x1="160" y1="130" x2="264" y2="112"/>
  </g>
  <!-- Highlighted active path -->
  <line x1="56" y1="48" x2="160" y2="84" stroke="url(#lay-c9p2)" stroke-width="2.5"/>
  <line x1="160" y1="84" x2="264" y2="66" stroke="url(#lay-c9p2)" stroke-width="2.5"/>
  <!-- Nodes -->
  <circle cx="56" cy="48" r="10" fill="#38BDF8"/><circle cx="56" cy="90" r="10" fill="#38BDF8"/><circle cx="56" cy="132" r="10" fill="#38BDF8"/>
  <circle cx="160" cy="38" r="10" fill="#A78BFA"/><circle cx="160" cy="84" r="10" fill="#A78BFA"/><circle cx="160" cy="130" r="10" fill="#A78BFA"/>
  <circle cx="264" cy="66" r="11" fill="#34D399"/><circle cx="264" cy="112" r="11" fill="#141B33" stroke="#34D399" stroke-width="2"/>
  <text x="56" y="164" text-anchor="middle" fill="#38BDF8" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">INPUT</text>
  <text x="160" y="164" text-anchor="middle" fill="#A78BFA" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">HIDDEN LAYERS</text>
  <text x="264" y="164" text-anchor="middle" fill="#34D399" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">OUTPUT</text>
</svg>`
    },
    {
      title: 'Backpropagation: Learning From Mistakes',
      text: 'When the output layer makes a wrong guess, Backpropagation sends an error signal BACKWARD through every layer — telling each weight whether to nudge slightly higher or lower next round!',
      caption: 'Forward pass makes a prediction; backward pass (backpropagation) assigns credit and adjusts weights.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Forward prediction pass and backward backpropagation error adjustment arrows" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <marker id="fwd-c9p3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#38BDF8"/>
    </marker>
    <marker id="bwd-c9p3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#F59E0B"/>
    </marker>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>
  <rect x="20" y="64" width="76" height="52" rx="10" fill="#141B33" stroke="#38BDF8" stroke-width="1.6"/>
  <text x="58" y="94" text-anchor="middle" fill="#38BDF8" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">DATA</text>
  <rect x="122" y="64" width="76" height="52" rx="10" fill="#141B33" stroke="#A78BFA" stroke-width="1.6"/>
  <text x="160" y="94" text-anchor="middle" fill="#A78BFA" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">WEIGHTS</text>
  <rect x="224" y="64" width="76" height="52" rx="10" fill="#141B33" stroke="#34D399" stroke-width="1.6"/>
  <text x="262" y="94" text-anchor="middle" fill="#34D399" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">GUESS</text>
  <!-- Forward -->
  <path d="M58,56 Q160,18 262,56" fill="none" stroke="#38BDF8" stroke-width="2.5" marker-end="url(#fwd-c9p3)"/>
  <text x="160" y="32" text-anchor="middle" fill="#38BDF8" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">1. Forward Pass (Predict)</text>
  <!-- Backward -->
  <path d="M262,124 Q160,162 58,124" fill="none" stroke="#F59E0B" stroke-width="2.5" stroke-dasharray="5 3" marker-end="url(#bwd-c9p3)"/>
  <text x="160" y="162" text-anchor="middle" fill="#F59E0B" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">2. Backprop (Tune Weights From Error)</text>
</svg>`
    }
  ],

  10: [
    {
      title: 'Tokens & Meaning Maps (Embeddings)',
      text: 'Large Language Models do not read words the way eyes do. First they slice text into pieces called Tokens, then place each token on a giant multi-dimensional Meaning Map (Vector Embeddings) where related ideas sit close together!',
      caption: 'Tokens turn text into IDs; embeddings place words with similar meaning into nearby vector neighborhoods.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Text split into tokens and mapped to nearby meaning vectors" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <linearGradient id="tok-c10p1" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#A78BFA"/>
      <stop offset="100%" stop-color="#38BDF8"/>
    </linearGradient>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>
  <!-- Token chips -->
  <rect x="22" y="22" width="60" height="26" rx="6" fill="#141B33" stroke="#38BDF8" stroke-width="1.5"/>
  <text x="52" y="39" text-anchor="middle" fill="#38BDF8" font-size="10.5" font-family="monospace" font-weight="700">"Star"</text>
  <rect x="90" y="22" width="60" height="26" rx="6" fill="#141B33" stroke="#A78BFA" stroke-width="1.5"/>
  <text x="120" y="39" text-anchor="middle" fill="#A78BFA" font-size="10.5" font-family="monospace" font-weight="700">"ship"</text>
  <rect x="158" y="22" width="60" height="26" rx="6" fill="#141B33" stroke="#2DD4BF" stroke-width="1.5"/>
  <text x="188" y="39" text-anchor="middle" fill="#2DD4BF" font-size="10.5" font-family="monospace" font-weight="700">"orbits"</text>
  <rect x="226" y="22" width="72" height="26" rx="6" fill="#141B33" stroke="#F59E0B" stroke-width="1.5"/>
  <text x="262" y="39" text-anchor="middle" fill="#F59E0B" font-size="10.5" font-family="monospace" font-weight="700">"planet"</text>
  <!-- Embedding Space -->
  <rect x="24" y="64" width="272" height="86" rx="12" fill="#141B33" stroke="url(#tok-c10p1)" stroke-width="1.4"/>
  <circle cx="88" cy="96" r="5" fill="#38BDF8"/><text x="98" y="100" fill="#E2E8F0" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif">rocket</text>
  <circle cx="72" cy="122" r="5" fill="#38BDF8"/><text x="82" y="126" fill="#E2E8F0" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif">starship</text>
  <circle cx="210" cy="98" r="5" fill="#F59E0B"/><text x="220" y="102" fill="#E2E8F0" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif">apple</text>
  <circle cx="222" cy="124" r="5" fill="#F59E0B"/><text x="232" y="128" fill="#E2E8F0" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif">peach</text>
  <text x="160" y="170" text-anchor="middle" fill="#94A3B8" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif">Similar meanings cluster together in Vector Space</text>
</svg>`
    },
    {
      title: 'Self-Attention Connects Context',
      text: 'The word "bank" means something totally different next to "river" versus "deposit." A Transformer’s Self-Attention mechanism shines bright spotlight beams between related words across the whole prompt at once!',
      caption: 'Self-Attention weighs which other tokens matter most for understanding every single word in context.',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Self-attention arcs connecting the pronoun it to robot in a sentence" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <linearGradient id="att-c10p2" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#A78BFA"/>
      <stop offset="100%" stop-color="#38BDF8"/>
    </linearGradient>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>
  <text x="160" y="24" text-anchor="middle" fill="#A78BFA" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">TRANSFORMER SELF-ATTENTION</text>
  <!-- Attention arcs -->
  <path d="M254,100 Q164,28 74,100" fill="none" stroke="url(#att-c10p2)" stroke-width="3.5"/>
  <path d="M254,100 Q204,64 156,100" fill="none" stroke="#475569" stroke-width="1.5" stroke-dasharray="3 3"/>
  <text x="164" y="54" text-anchor="middle" fill="#38BDF8" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">High Attention (0.86)</text>
  <!-- Words -->
  <rect x="24" y="102" width="84" height="32" rx="8" fill="#141B33" stroke="#38BDF8" stroke-width="2"/>
  <text x="66" y="122" text-anchor="middle" fill="#38BDF8" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">The robot</text>
  <rect x="118" y="102" width="80" height="32" rx="8" fill="#141B33" stroke="#475569" stroke-width="1.5"/>
  <text x="158" y="122" text-anchor="middle" fill="#94A3B8" font-size="11" font-family="Plus Jakarta Sans, sans-serif">stopped so</text>
  <rect x="208" y="102" width="88" height="32" rx="8" fill="#141B33" stroke="#A78BFA" stroke-width="2"/>
  <text x="252" y="122" text-anchor="middle" fill="#A78BFA" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">it charged</text>
  <text x="160" y="162" text-anchor="middle" fill="#CBD5E1" font-size="10" font-family="Plus Jakarta Sans, sans-serif">Attention links "it" directly back to "The robot"!</text>
</svg>`
    },
    {
      title: 'Next-Token Probabilities & AI Literacy',
      text: 'At its core, an LLM predicts a probability ranking for the very next token — one piece at a time! That makes it an incredible brainstorming and coding partner, yet it can also sound confident while inventing false facts (hallucinations).',
      caption: 'LLMs predict likely next tokens — always verify important facts, citations, and math with trusted sources!',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="Next-token probability bars showing top candidate words and a verify facts reminder" class="w-full h-44 rounded-2xl bg-night border border-white/5">
  <defs>
    <linearGradient id="prb-c10p3" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#34D399"/>
      <stop offset="100%" stop-color="#38BDF8"/>
    </linearGradient>
  </defs>
  <rect width="320" height="180" fill="#0B1020"/>
  <text x="160" y="24" text-anchor="middle" fill="#E2E8F0" font-size="11" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">"The Mars rover landed on the ___"</text>
  <!-- Probability bars -->
  <text x="24" y="56" fill="#34D399" font-size="10.5" font-family="monospace" font-weight="700">surface</text>
  <rect x="92" y="44" width="168" height="16" rx="5" fill="url(#prb-c10p3)"/>
  <text x="268" y="56" fill="#34D399" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">68%</text>

  <text x="24" y="84" fill="#38BDF8" font-size="10.5" font-family="monospace" font-weight="700">crater</text>
  <rect x="92" y="72" width="64" height="16" rx="5" fill="#38BDF8"/>
  <text x="164" y="84" fill="#38BDF8" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">22%</text>

  <text x="24" y="112" fill="#A78BFA" font-size="10.5" font-family="monospace" font-weight="700">planet</text>
  <rect x="92" y="100" width="32" height="16" rx="5" fill="#A78BFA"/>
  <text x="132" y="112" fill="#A78BFA" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="800">10%</text>

  <rect x="20" y="134" width="280" height="28" rx="8" fill="#141B33" stroke="#F59E0B" stroke-width="1.3"/>
  <text x="160" y="152" text-anchor="middle" fill="#F59E0B" font-size="10" font-family="Plus Jakarta Sans, sans-serif" font-weight="700">Plausible ≠ Proven — always verify key facts!</text>
</svg>`
    }
  ]
};
