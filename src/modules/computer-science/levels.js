/**
 * CIPHER — Computer Science & Logic Deep Curriculum (4 Layers · 10 Modules · 40 Check-In Questions)
 * Grade-band adaptive (Explorer Gr 5–6 -> Scholar Gr 11–12) with foundational conceptual clarity,
 * objective engineering balance on crypto & AI, and Computing Origin flashbacks. Zero test-prep clutter.
 */
import { CS_COMICS } from './comics.js';

export const CS_WORLDS = [
  {
    id: 1,
    name: 'World 1 · Silicon & Low-Level Foundations',
    sub: 'Binary Bits, Logic Gates, Assembly & CPU Cycles',
    accent: '#38BDF8',
    badge: 'SILICON'
  },
  {
    id: 2,
    name: 'World 2 · Programming Languages & Algorithms',
    sub: 'Abstractions, Sorting Speed & Graph Pathfinding',
    accent: '#2DD4BF',
    badge: 'CODE'
  },
  {
    id: 3,
    name: 'World 3 · Cryptography & Digital Ledgers',
    sub: 'Public-Key Secrets, Blockchains & Digital Receipts',
    accent: '#F59E0B',
    badge: 'LEDGER'
  },
  {
    id: 4,
    name: 'World 4 · Artificial Intelligence & Machine Learning',
    sub: 'Training Weights, Neural Layers & Modern LLMs',
    accent: '#A78BFA',
    badge: 'NEURAL'
  }
];

export const CS_LEVELS = [
  {
    id: 1,
    world: 1,
    worldName: 'World 1 · Silicon & Low-Level Foundations',
    worldSub: 'Binary Bits, Logic Gates, Assembly & CPU Cycles',
    accent: '#38BDF8',
    icon: 'binary',
    title: 'Binary & Logic Gates',
    subtitle: 'Discover how simple ON/OFF electrical switches and tiny logic gates team up to count, decide, and power every digital device.',
    unlockReward: {
      key: 'nova',
      icon: 'sparkles',
      title: 'Coach Nova Unlocked!',
      desc: 'Meet your curious Computer Science & Logic guide! Ask Coach Nova anytime for clear analogies, architecture breakdowns, or spoiler-free hints.'
    },
    comic: CS_COMICS[1],
    gradeBriefs: {
      explorer: 'Flip glowing ON/OFF switches to build numbers in binary and see how AND, OR, XOR, and NOT gates act like tiny electronic rule-keepers!',
      voyager: 'Convert between decimal and base-2 binary place values and trace how truth tables predict the output of chained logic gates.',
      navigator: 'Combine Boolean algebra (AND, OR, XOR, NOT) into multi-gate circuits like half-adders and analyze how bit-width determines maximum representable values.',
      scholar: 'Connect Boolean logic to functional completeness (NAND/NOR universality), binary arithmetic with carry propagation, and CMOS transistor switching.'
    },
    realWorld: 'Every text message you send, every pixel glowing on your screen, and every sound wave in your headphones is ultimately encoded as rapid streams of 0s and 1s flowing through billions of logic gates!',
    commonTrap: {
      myth: 'Computers secretly understand base-10 decimal digits and human letters directly inside their wires.',
      truth: 'Hardware wires only distinguish two reliable voltage levels (OFF = 0, ON = 1) — everything else is a clever human-designed code built on top of bits!'
    },
    missionText: 'Toggle binary input switches and select logic gates in the 3D Silicon Gate Lab to light up the target circuit output!',
    formula: {
      eq: 'Value = Σ bᵢ · 2ⁱ    |    Sum = A ⊕ B,  Carry = A · B',
      plain: 'Each binary slot moving right-to-left doubles in value (1, 2, 4, 8, 16…), and logic gates combine bits cleanly: AND needs both 1, OR needs either 1, XOR needs inputs to differ, and NOT flips the bit!',
      units: [
        { sym: 'Bit (0/1)', name: 'Binary Digit', desc: 'A single ON/OFF electrical state — 8 bits grouped together form 1 Byte' },
        { sym: 'AND / OR', name: 'Decision Gates', desc: 'AND outputs 1 only if both inputs are 1; OR outputs 1 if at least one input is 1' },
        { sym: 'XOR / NOT', name: 'Adder & Inverter', desc: 'XOR outputs 1 when inputs differ (binary sum without carry); NOT flips 0 ↔ 1' }
      ],
      whatIf: 'What if you add 1 extra bit to a 4-bit counter (going from 4 bits to 5 bits)? You do not just add 1 more value — you DOUBLE the total number of distinct patterns from 16 (2⁴) to 32 (2⁵)!'
    },
    history: {
      era: '1937 CE',
      who: 'Claude Shannon (MIT Master’s Thesis)',
      story: 'At just 21 years old, Claude Shannon realized that George Boole’s 19th-century TRUE/FALSE algebra mapped directly onto electrical relay switches — launching the entire digital computer age in a single thesis!'
    },
    quiz: [
      {
        id: 'c1q1',
        q: 'What decimal number is represented by the 4-bit binary code 1011 (using place values 8, 4, 2, 1)?',
        opts: [
          '11, because 8 + 0 + 2 + 1 = 11',
          '7, because 4 + 2 + 1 = 7',
          '13, because 8 + 4 + 1 = 13'
        ],
        ans: 0,
        hint: 'Line up the place values 8, 4, 2, 1 directly above 1, 0, 1, 1 and add only the slots switched ON (1)!',
        exp: 'Clean binary decode! The 8, 2, and 1 switches are ON while 4 is OFF, giving 8 + 2 + 1 = 11.',
        boss: false
      },
      {
        id: 'c1q2',
        q: 'An AND gate receives inputs A = 1 and B = 0. What is its output?',
        opts: [
          '1, because at least one input is ON',
          '0, because an AND gate requires BOTH inputs to be 1',
          '2, because it adds the signals'
        ],
        ans: 1,
        hint: 'Think of two light switches wired in a row — if either switch is OFF, can current pass through?',
        exp: 'Exactly right! AND is strict: both A AND B must be 1 for the output to light up 1.',
        boss: false
      },
      {
        id: 'c1q3',
        q: 'How does an XOR ("exclusive OR") gate behave when BOTH inputs are 1 (A = 1, B = 1)?',
        opts: [
          'It outputs 1, just like a normal OR gate',
          'It outputs 0, because XOR only outputs 1 when the two inputs are DIFFERENT',
          'It short-circuits and outputs nothing'
        ],
        ans: 1,
        hint: 'XOR asks: "Is ONE input ON, or the OTHER — but NOT both?"',
        exp: 'Spot on! XOR outputs 1 for (1,0) and (0,1), and 0 when both inputs match — which makes it the exact Sum bit of a binary adder!',
        boss: false
      },
      {
        id: 'c1q4',
        q: 'SILICON BOSS: A Half-Adder circuit feeds inputs A = 1 and B = 1 into both an XOR gate (Sum) and an AND gate (Carry). What 2-bit binary result (Carry, Sum) does it produce?',
        opts: [
          'Carry = 0, Sum = 1 (binary 01)',
          'Carry = 1, Sum = 0 (binary 10, which equals decimal 2)',
          'Carry = 1, Sum = 1 (binary 11, which equals decimal 3)'
        ],
        ans: 1,
        hint: 'Evaluate XOR(1, 1) for the Sum bit and AND(1, 1) for the Carry bit — just like adding 1 + 1 in binary!',
        exp: 'Hardware Architect! XOR(1,1) = 0 and AND(1,1) = 1, yielding binary 10 (decimal 2) — pure math born from two tiny gates!',
        boss: true
      }
    ]
  },

  {
    id: 2,
    world: 1,
    worldName: 'World 1 · Silicon & Low-Level Foundations',
    worldSub: 'Binary Bits, Logic Gates, Assembly & CPU Cycles',
    accent: '#38BDF8',
    icon: 'cpu',
    title: 'Assembly & The CPU Cycle',
    subtitle: 'Step inside the processor to watch Fetch, Decode, and Execute bring Assembly instructions to life across registers and RAM.',
    unlockReward: {
      key: 'vault',
      icon: 'book-open',
      title: 'Cipher Codex Unlocked!',
      desc: 'Every core architecture you master now lives in your Cipher Codex — complete with key components and "What If?" thought experiments.'
    },
    comic: CS_COMICS[2],
    gradeBriefs: {
      explorer: 'Follow a glowing instruction packet through the CPU’s 3-beat dance — Fetch, Decode, Execute — and see how tiny Registers work like a super-fast desk!',
      voyager: 'Trace simple Assembly programs (LOAD, ADD, STORE) step by step across the Program Counter, CPU registers, ALU, and main RAM.',
      navigator: 'Explain the stored-program Von Neumann architecture, the speed hierarchy between registers/cache/RAM, and how mnemonics map 1-to-1 to machine opcodes.',
      scholar: 'Analyze instruction pipelines, memory-bus bottlenecks (the Von Neumann bottleneck), branching via PC updates, and RISC vs. CISC instruction design trade-offs.'
    },
    realWorld: 'A modern laptop or phone CPU completes over 3 billion clock ticks per second — executing LOAD, ADD, and STORE instructions so rapidly that 3D worlds and video calls feel effortlessly smooth!',
    commonTrap: {
      myth: 'The CPU does math directly inside giant RAM sticks and understands English words like LOAD.',
      truth: 'The CPU pulls data into ultra-fast on-chip Registers first, and an Assembler translates human-friendly Assembly words like LOAD into pure binary opcodes before the CPU runs them!'
    },
    missionText: 'Step the 3D CPU through Fetch, Decode, and Execute cycles to load values from RAM, add them in the ALU, and store the final result!',
    formula: {
      eq: 'FETCH (RAM → IR)  →  DECODE (Opcode)  →  EXECUTE (ALU / Registers)',
      plain: 'The Program Counter points to the next instruction in RAM; the CPU fetches it, decodes which operation and registers it names, executes it in the ALU, and steps forward to repeat!',
      units: [
        { sym: 'PC', name: 'Program Counter', desc: 'A special register holding the memory address of the next instruction to fetch' },
        { sym: 'R1, R2', name: 'CPU Registers', desc: 'Tiny ultra-fast on-chip storage slots sitting right beside the ALU' },
        { sym: 'ALU', name: 'Arithmetic Logic Unit', desc: 'The silicon math-and-logic engine built from logic gates that adds, compares, and shifts bits' }
      ],
      whatIf: 'What if a CPU had NO registers and had to walk all the way across the motherboard to RAM for every single arithmetic step? Programs would run dozens to hundreds of times slower!'
    },
    history: {
      era: '1945 CE',
      who: 'John von Neumann & the ENIAC Team',
      story: 'Early computers had to be physically rewired with plugboards to run a new task! The stored-program architecture changed history by storing BOTH program instructions and data together inside memory — letting one machine run any software!'
    },
    quiz: [
      {
        id: 'c2q1',
        q: 'In what exact order does a CPU repeat its fundamental instruction cycle?',
        opts: [
          'Execute → Fetch → Decode',
          'Fetch → Decode → Execute',
          'Store → Compile → Reboot'
        ],
        ans: 1,
        hint: 'First grab the instruction from memory, then figure out what it means, then carry it out!',
        exp: 'Spot on! Fetch grabs the instruction from RAM, Decode interprets the opcode, and Execute performs the work in silicon.',
        boss: false
      },
      {
        id: 'c2q2',
        q: 'Why do CPUs keep a small set of Registers (like R1, R2, R3) right on the processor chip instead of doing everything directly in RAM?',
        opts: [
          'Registers are dramatically faster because electricity travels micrometers on-chip instead of across external memory buses',
          'RAM cannot store numbers larger than 10',
          'Registers are only used to display colors on the monitor'
        ],
        ans: 0,
        hint: 'Compare grabbing a pencil from your own desk versus walking to a giant warehouse down the street!',
        exp: 'Exact engineering trade-off! Registers are tiny in capacity but blazingly fast, keeping the ALU fed every clock tick.',
        boss: false
      },
      {
        id: 'c2q3',
        q: 'Look at this short Assembly sequence: LOAD R1, 6; LOAD R2, 9; ADD R3, R1, R2; STORE R3, [0x20]. What value gets written into RAM address [0x20]?',
        opts: [
          '6',
          '15',
          '54'
        ],
        ans: 1,
        hint: 'Trace R1 and R2 into the ADD instruction, then see what R3 holds when STORE runs!',
        exp: 'Clean trace! R1 gets 6, R2 gets 9, ADD puts 6 + 9 = 15 into R3, and STORE saves 15 into RAM slot [0x20].',
        boss: false
      },
      {
        id: 'c2q4',
        q: 'SILICON BOSS: How does an Assembly loop (like repeating a countdown 10 times) make the CPU jump back to an earlier instruction instead of marching straight off the end of memory?',
        opts: [
          'It physically spins the RAM chip backward',
          'A conditional branch instruction updates the Program Counter (PC) to the loop’s starting memory address',
          'It deletes every previous instruction from RAM'
        ],
        ans: 1,
        hint: 'Remember which special register tells the Fetch stage WHICH memory address to read next!',
        exp: 'CPU Cycle Master! Loops and if-statements work in hardware simply by conditionally changing the Program Counter (PC) to jump to a new instruction address!',
        boss: true
      }
    ]
  },

  {
    id: 3,
    world: 2,
    worldName: 'World 2 · Programming Languages & Algorithms',
    worldSub: 'Abstractions, Sorting Speed & Graph Pathfinding',
    accent: '#2DD4BF',
    icon: 'layers',
    title: 'Python, C# & High-Level Languages',
    subtitle: 'Climb the software abstraction ladder from raw machine code up to compiled C# and readable Python — powered by variables, loops, and functions.',
    unlockReward: {
      key: 'profile',
      icon: 'trophy',
      title: 'Hero Profile & Computing Origins Unlocked!',
      desc: 'Track your Star mastery across every Layer, earn secret logic badges, and unlock Computing Origin Flashbacks inside every module!'
    },
    comic: CS_COMICS[3],
    gradeBriefs: {
      explorer: 'Climb the coding ladder from 0s and 1s up to friendly languages like Python and C#, and see how variables, loops, and functions act like universal Lego bricks!',
      voyager: 'Compare how compiled languages (C#, C++) and interpreted languages (Python) translate human-readable code into CPU instructions.',
      navigator: 'Trace how variables, control-flow loops, and reusable functions decompose complex tasks while compilers, bytecode VMs, and interpreters manage hardware details.',
      scholar: 'Contrast ahead-of-time compilation (C++), managed JIT runtimes (C#/.NET CLR), and bytecode interpretation (CPython), evaluating runtime speed, memory safety, and developer ergonomics.'
    },
    realWorld: 'Unity 3D games often run on C#, NASA data pipelines and AI tools run heavily on Python, and web apps run on JavaScript — yet every single one translates down to the same CPU instructions underneath!',
    commonTrap: {
      myth: 'Python and C# are completely different worlds — if you learn one, you have to start from zero to learn another.',
      truth: 'High-level languages share the exact same core mental models (variables, conditionals, loops, functions) — mostly the punctuation and speed trade-offs change!'
    },
    missionText: 'Trace a high-level program down the 3D Abstraction Stack from Python/C# through compilation and Assembly all the way to silicon execution!',
    formula: {
      eq: 'High-Level (Python / C#)  →  Compiler / Interpreter  →  Machine Code (0s & 1s)',
      plain: 'Abstraction hides messy hardware details behind clean human concepts (variables, loops, functions) so you can express big ideas once and let translation tools generate the CPU instructions!',
      units: [
        { sym: 'Compiler', name: 'Ahead-of-Time / JIT Translator', desc: 'Translates whole source files (like C++ or C#) into optimized executable code before or during run' },
        { sym: 'Interpreter', name: 'Line-by-Line Runner', desc: 'Reads and executes high-level code (like Python) directly for rapid experimentation' },
        { sym: 'var / loop / fn', name: 'Universal Building Blocks', desc: 'Variables hold state, loops repeat work, and functions bundle reusable logic' }
      ],
      whatIf: 'What if programmers had to rewrite every app from scratch in Assembly for every different phone and laptop chip? High-level languages let ONE readable program compile for many different CPUs!'
    },
    history: {
      era: '1952 CE',
      who: 'Grace Hopper (First Compiler & COBOL Pioneer)',
      story: 'When Grace Hopper built the first compiler (A-0), skeptics told her computers could only do arithmetic — not translate English-like programs! She proved them wrong and made software accessible to millions of creators.'
    },
    quiz: [
      {
        id: 'c3q1',
        q: 'Which list correctly orders the software abstraction ladder from CLOSEST to silicon hardware up to MOST human-readable?',
        opts: [
          'Python → C# → Assembly → Binary Machine Code',
          'Binary Machine Code → Assembly → Compiled Languages (C++/C#) → High-Level Interpreted (Python)',
          'Assembly → Python → Binary Machine Code → C#'
        ],
        ans: 1,
        hint: 'Start at pure 0s and 1s inside the CPU and climb upward step by step toward plain English-like code!',
        exp: 'Clean stack order! Each layer up hides more hardware bookkeeping so humans can build bigger, safer systems faster.',
        boss: false
      },
      {
        id: 'c3q2',
        q: 'Why might a studio choose a compiled language like C# or C++ for a high-frame-rate 3D game engine, while a data scientist chooses Python for quick AI prototypes?',
        opts: [
          'Compiled languages optimize heavily for raw execution speed, while Python prioritizes rapid, readable iteration and rich libraries',
          'Python cannot perform multiplication or loops',
          'C# only works without a CPU'
        ],
        ans: 0,
        hint: 'Think of the classic engineering trade-off between upfront translation speed vs. fast human experimentation!',
        exp: 'Real-world engineering sense! Every language makes smart trade-offs — great engineers pick the right tool for the job.',
        boss: false
      },
      {
        id: 'c3q3',
        q: 'In both Python and C#, why do programmers package repeated steps into a named Function (like calculate_score(hits, bonus))?',
        opts: [
          'Because CPUs refuse to run more than 5 lines of code',
          'To reuse one tested recipe in many places, avoid copy-paste bugs, and make complex code easy to read',
          'To slow the program down so humans can watch it'
        ],
        ans: 1,
        hint: 'Imagine fixing a bug in 1 function versus hunting down 20 copy-pasted copies of the same formula!',
        exp: 'Abstraction superpower! Functions turn messy repetition into clean, reusable, testable building blocks.',
        boss: false
      },
      {
        id: 'c3q4',
        q: 'CODE BOSS: Trace this language-neutral loop: start with total = 0; repeat for n = 1, 2, 3, 4: set total = total + n. What is the final value of total?',
        opts: [
          '4',
          '10, because 0 + 1 + 2 + 3 + 4 = 10',
          '24, because it multiplies 1 × 2 × 3 × 4'
        ],
        ans: 1,
        hint: 'Walk through the variable box step by step: after n=1 total is 1; after n=2 total is 3; keep going to n=4!',
        exp: 'Loop Tracer! Tracing state step-by-step (0 → 1 → 3 → 6 → 10) works identically whether the syntax is Python, C#, or JavaScript!',
        boss: true
      }
    ]
  },

  {
    id: 4,
    world: 2,
    worldName: 'World 2 · Programming Languages & Algorithms',
    worldSub: 'Abstractions, Sorting Speed & Graph Pathfinding',
    accent: '#2DD4BF',
    icon: 'chart-column',
    title: 'Algorithms & Sorting Showdown',
    subtitle: 'Race step-by-step sorting strategies head-to-head and see why an O(n log n) algorithm crushes O(n²) as data scales up.',
    unlockReward: {
      key: 'store',
      icon: 'store',
      title: 'Starlight Supply Store Unlocked!',
      desc: 'Spend the Starlight you earn from mastering modules on cosmic themes, glowing data trails, and lab upgrades!'
    },
    comic: CS_COMICS[4],
    gradeBriefs: {
      explorer: 'Watch colorful data towers race to sort themselves — comparing neighbor-by-neighbor Bubble Sort against lightning-fast split-and-zip Merge Sort!',
      voyager: 'Count comparisons and swaps to understand why divide-and-conquer sorting scales dramatically better than nested-loop sorting.',
      navigator: 'Analyze time complexity with Big-O notation — comparing O(n²) Bubble Sort, O(n log n) Merge/Quick Sort, and O(log n) Binary Search on sorted data.',
      scholar: 'Connect recurrence relations like T(n) = 2T(n/2) + O(n) to the O(n log n) comparison-sorting lower bound, worst-case vs. average-case pivots, and space-time trade-offs.'
    },
    realWorld: 'Every time you sort products by price, rank a global game leaderboard, or search a billion-contact phonebook in milliseconds, efficient sorting and searching algorithms are doing the heavy lifting!',
    commonTrap: {
      myth: 'If an algorithm feels fast on 20 items during testing, it will stay fast on 1,000,000 items.',
      truth: 'Quadratic O(n²) work explodes by 2,500,000,000× when input grows 50,000× — smart algorithmic scaling (like O(n log n)) beats faster hardware every time!'
    },
    missionText: 'Launch the 3D Sorting Showdown Lab to race Bubble Sort against Merge/Quick Sort and observe how comparison counts diverge as array size n grows!',
    formula: {
      eq: 'Bubble Sort: O(n²)    vs.    Merge / Quick Sort: O(n log n)',
      plain: 'Big-O measures how fast an algorithm’s step count grows as the number of items n gets huge. Splitting problems in half (log₂ n levels) keeps total work dramatically lower than comparing every pair (n²)!',
      units: [
        { sym: 'n', name: 'Input Size', desc: 'How many items (cards, songs, users) the algorithm must process' },
        { sym: 'O(n²)', name: 'Quadratic Growth', desc: 'Doubling n quadruples the work — fine for tiny lists, painfully slow at scale' },
        { sym: 'O(n log n)', name: 'Linearithmic Growth', desc: 'Divide-and-conquer sweet spot used by Merge Sort, Timsort, and Quick Sort' }
      ],
      whatIf: 'What if you double the size of a list from n = 1,000 to n = 2,000? An O(n²) sort needs ~4× as many steps, whereas an O(n log n) sort needs only a bit over 2× as many steps!'
    },
    history: {
      era: '1945 CE',
      who: 'John von Neumann (Merge Sort)',
      story: 'To test whether the new EDVAC stored-program computer could handle non-military data processing, von Neumann wrote out Merge Sort by hand in 23 pages of code — giving computer science its first classic O(n log n) sorting algorithm!'
    },
    quiz: [
      {
        id: 'c4q1',
        q: 'How does Bubble Sort organize an unsorted list of numbers?',
        opts: [
          'It repeatedly steps through adjacent pairs and swaps them if they are out of order, bubbling larger values to the end',
          'It splits the list into halves and merges sorted sublists',
          'It guesses a random order until the list looks sorted'
        ],
        ans: 0,
        hint: 'Picture heavy bubbles floating one step at a time past their immediate neighbors!',
        exp: 'Exactly right! Bubble Sort is super easy to understand, but comparing neighbors pass after pass leads to O(n²) work.',
        boss: false
      },
      {
        id: 'c4q2',
        q: 'Why is Merge Sort (O(n log n)) dramatically faster than Bubble Sort (O(n²)) on a list of 100,000 items?',
        opts: [
          'Merge Sort skips half the items and leaves them unsorted',
          'Merge Sort uses Divide and Conquer — splitting the list into halves repeatedly (only ~17 levels deep) and zipping sorted halves back together',
          'Merge Sort only works on lists of 10 items'
        ],
        ans: 1,
        hint: 'Think of how many times you can cut 100,000 in half before reaching size 1 (~17 times) versus 100,000 × 100,000!',
        exp: 'Divide-and-Conquer power! Cutting the problem in half keeps the number of merge passes logarithmic (~17 instead of 100,000).',
        boss: false
      },
      {
        id: 'c4q3',
        q: 'If an O(n²) algorithm takes 1 second to sort 1,000 items, roughly how long will it take to sort 10,000 items (10× larger input)?',
        opts: [
          'About 10 seconds',
          'About 100 seconds, because (10)² = 100× more work',
          'About 2 seconds'
        ],
        ans: 1,
        hint: 'Plug 10× into n²: squaring a 10× jump multiplies the steps by 10 × 10!',
        exp: 'Big-O intuition nailed! Quadratic growth squares every scale-up factor — 10× more items means ~100× more steps.',
        boss: false
      },
      {
        id: 'c4q4',
        q: 'CODE BOSS: Once a list of 1,000,000 names is sorted alphabetically, Binary Search checks the middle name and throws away half the list every guess. Roughly how many guesses does it take in the worst case?',
        opts: [
          'About 500,000 guesses',
          'About 20 guesses, because 2²⁰ ≈ 1,048,576 (O(log n))',
          'About 1,000 guesses'
        ],
        ans: 1,
        hint: 'Ask: how many times can you halve 1,000,000 before only 1 name remains? (2¹⁰ = 1,024, so 2²⁰ ≈ 1 million!)',
        exp: 'Algorithm Strategist! Sorting pays off hugely because Binary Search finds any item among a million in at most 20 steps!',
        boss: true
      }
    ]
  },

  {
    id: 5,
    world: 2,
    worldName: 'World 2 · Programming Languages & Algorithms',
    worldSub: 'Abstractions, Sorting Speed & Graph Pathfinding',
    accent: '#2DD4BF',
    icon: 'network',
    title: 'Graphs, Networks & Pathfinding',
    subtitle: 'Map cities, routers, and friendships as connected nodes and edges — then unleash BFS and Dijkstra to discover the shortest route.',
    comic: CS_COMICS[5],
    gradeBriefs: {
      explorer: 'Explore glowing constellations of cities and pathways, watching ripple waves (BFS) and smart cost-trackers (Dijkstra) find the fastest path home!',
      voyager: 'Model connected networks with nodes and weighted edges, and compare fewest-hop BFS routing against lowest-cost Dijkstra pathfinding.',
      navigator: 'Trace Breadth-First Search queues and Dijkstra’s greedy priority-queue relaxation to compute optimal shortest paths in unweighted and non-negative weighted graphs.',
      scholar: 'Analyze graph representations (adjacency lists vs. matrices), Dijkstra’s O((V + E) log V) complexity, why negative edge weights break greedy relaxation, and how heuristics extend Dijkstra into A*.'
    },
    realWorld: 'GPS navigation apps avoiding rush-hour traffic, internet routers forwarding your video packets across continents, and game characters navigating 3D obstacles all run on graph pathfinding!',
    commonTrap: {
      myth: 'The path with the fewest hops (edges) is always the fastest route on a map.',
      truth: 'When edges have different weights (like traffic or highway speed), a 3-hop highway route can easily beat a 1-hop gridlocked street!'
    },
    missionText: 'Launch the 3D Network Pathfinding Lab to toggle road weights and run BFS or Dijkstra from Start to Destination!',
    formula: {
      eq: 'G = (V, E)    |    Relax: dist[v] = min(dist[v], dist[u] + weight(u, v))',
      plain: 'A graph stores Nodes (V) and Edges (E). Dijkstra’s algorithm always locks in the closest unvisited node u, then checks whether stepping through u offers a cheaper path to any neighbor v!',
      units: [
        { sym: 'V (Nodes)', name: 'Vertices / Nodes', desc: 'Points in the network — intersections, web routers, cities, or people' },
        { sym: 'E (Edges)', name: 'Links / Connections', desc: 'Paths linking two nodes, optionally carrying a travel cost (weight)' },
        { sym: 'BFS / Dijkstra', name: 'Shortest-Path Engines', desc: 'BFS finds fewest hops (unweighted); Dijkstra finds lowest total weight (non-negative)' }
      ],
      whatIf: 'What if an internet cable snaps and one edge disappears from the graph? Routers automatically update their graph tables and Dijkstra recomputes a brand-new shortest detour in milliseconds!'
    },
    history: {
      era: '1956 CE',
      who: 'Edsger W. Dijkstra (Amsterdam)',
      story: 'Legend has it Dijkstra designed his famous shortest-path algorithm in just 20 minutes over coffee at an Amsterdam café — without pencil or paper — to demonstrate a brand-new Dutch computer routing between cities!'
    },
    quiz: [
      {
        id: 'c5q1',
        q: 'In a graph representing the global Internet, what do the Nodes (vertices) and Edges represent?',
        opts: [
          'Nodes are routers/devices, and Edges are the fiber-optic or wireless links connecting them',
          'Nodes are battery percentages, and Edges are screen brightness levels',
          'Nodes are only sorted numbers, and Edges are minus signs'
        ],
        ans: 0,
        hint: 'Think of the dots as places or machines, and the lines connecting them as pathways!',
        exp: 'Clean graph model! Turning real-world systems into Nodes and Edges lets one algorithm solve maps, networks, and puzzles alike.',
        boss: false
      },
      {
        id: 'c5q2',
        q: 'When every connection in a subway map counts as 1 equal hop, why is Breadth-First Search (BFS) guaranteed to find the fewest-stop route?',
        opts: [
          'It picks random tunnels until it gets lucky',
          'It explores outward layer by layer — visiting all 1-hop stations, then all 2-hop stations, and so on',
          'It always dives down the longest tunnel first'
        ],
        ans: 1,
        hint: 'Picture circular ripples spreading smoothly across a pond from the starting station!',
        exp: 'Ripple logic! Because BFS checks every k-hop node before any (k+1)-hop node, the very first time it reaches the goal is guaranteed fewest hops.',
        boss: false
      },
      {
        id: 'c5q3',
        q: 'From Node A to Node D, a direct road costs 14 minutes. An alternate route goes A → B (3 min), B → C (4 min), C → D (5 min). Which path does Dijkstra’s algorithm pick?',
        opts: [
          'Direct A → D (14 min) because it has fewer hops',
          'A → B → C → D (12 min total), because Dijkstra minimizes total edge weight, not hop count',
          'Neither — Dijkstra cannot handle 3-hop paths'
        ],
        ans: 1,
        hint: 'Add up the travel times along the multi-hop detour: 3 + 4 + 5 = ?',
        exp: 'Exact Dijkstra decision! 3 + 4 + 5 = 12 minutes beats the jammed 14-minute direct road.',
        boss: false
      },
      {
        id: 'c5q4',
        q: 'CODE BOSS: In Dijkstra’s algorithm, you have settled the shortest distance to node U as 7. Node U connects to neighbor V via an edge of weight 4, and V’s current best known distance is 15. What does the relaxation step do?',
        opts: [
          'Keeps V at 15 because 15 is larger',
          'Updates V’s shortest distance to 11 (7 + 4) and records U as V’s new best predecessor',
          'Resets U’s distance back to 0'
        ],
        ans: 1,
        hint: 'Compare the new candidate route through U (7 + 4) against V’s old record (15) — pick the smaller total!',
        exp: 'Pathfinding Master! Relaxation (`min(15, 7 + 4) = 11`) is the heartbeat of Dijkstra — constantly tightening routes until the true optimum locks in!',
        boss: true
      }
    ]
  },

  {
    id: 6,
    world: 3,
    worldName: 'World 3 · Cryptography & Digital Ledgers',
    worldSub: 'Public-Key Secrets, Blockchains & Digital Receipts',
    accent: '#F59E0B',
    icon: 'key-round',
    title: 'Encryption & Public-Key Secrets',
    subtitle: 'Unlock the math behind symmetric ciphers, public/private key pairs, and the HTTPS padlock protecting your messages across public networks.',
    comic: CS_COMICS[6],
    gradeBriefs: {
      explorer: 'Discover how secret codes scramble messages into unreadable static, and how a clever "open padlock" trick lets strangers send secrets safely across the open Internet!',
      voyager: 'Contrast symmetric encryption (one shared key) with asymmetric public-key cryptography (matched public/private key pair) in everyday HTTPS browsing.',
      navigator: 'Explain how hybrid TLS/HTTPS combines asymmetric key exchange and digital certificates with fast symmetric session ciphers (like AES) to provide confidentiality and authentication.',
      scholar: 'Analyze trapdoor one-way functions (modular exponentiation, prime factorization, elliptic curves), Diffie-Hellman key exchange, and digital signature verification.'
    },
    realWorld: 'Every time you log in to school email, buy a game online, or video-chat a friend, public-key handshakes and symmetric encryption keep Wi-Fi snoops from reading a single byte!',
    commonTrap: {
      myth: 'If someone intercepts your Public Key, they can use it to unlock and read all your private messages.',
      truth: 'Your Public Key ONLY locks messages (or verifies signatures) — mathematically, only your closely guarded Private Key can unlock what your Public Key locked!'
    },
    missionText: 'Run the 3D Cipher & Public-Key Lab to lock a secret payload with a recipient’s Public Key and verify that only the matching Private Key unlocks it!',
    formula: {
      eq: 'Ciphertext = Encrypt(Message, PublicKey)  →  Message = Decrypt(Ciphertext, PrivateKey)',
      plain: 'Symmetric encryption shares one fast secret key, while Asymmetric cryptography splits the key into a public padlock anyone can lock and a private key only the owner can open!',
      units: [
        { sym: 'Symmetric', name: 'One Shared Key', desc: 'Blazingly fast (like AES) for bulk data once both sides safely share the same secret key' },
        { sym: 'Public Key', name: 'Open Padlock', desc: 'Shared freely with the world so anyone can encrypt a message meant only for you' },
        { sym: 'Private Key', name: 'Secret Unlocker', desc: 'Kept strictly secret on your device to decrypt incoming messages or sign outgoing ones' }
      ],
      whatIf: 'What if HTTPS tried to use ONLY symmetric encryption without a public-key handshake? You would have to mail every website a physical USB drive with your secret key before you could safely visit it!'
    },
    history: {
      era: '1976–1977 CE',
      who: 'Diffie, Hellman, Rivest, Shamir & Adleman (RSA)',
      story: 'For thousands of years, spies had to meet in secret to exchange codebooks. Public-key cryptography shattered that barrier — proving two strangers can agree on a secret right in front of eavesdroppers using one-way math!'
    },
    quiz: [
      {
        id: 'c6q1',
        q: 'What is the main limitation of using ONLY symmetric encryption (one shared secret key) between two strangers over the open Internet?',
        opts: [
          'Symmetric encryption is too slow for modern computers',
          'The key-exchange problem: how do you send the shared secret key over a public network without an eavesdropper copying it first?',
          'Symmetric encryption only works on numbers, not letters'
        ],
        ans: 1,
        hint: 'If a snoop is listening on the Wi-Fi from the very first packet, what happens if you send the secret key in plain view?',
        exp: 'Key insight! Symmetric ciphers like AES are super fast, which is why we pair them with Public-Key handshakes to safely establish the shared key!',
        boss: false
      },
      {
        id: 'c6q2',
        q: 'Maya wants to send Liam a private message using Public-Key cryptography. Which key does Maya use to ENCRYPT the message, and which key does Liam use to DECRYPT it?',
        opts: [
          'Maya encrypts with Liam’s Public Key; Liam decrypts with Liam’s Private Key',
          'Maya encrypts with Liam’s Private Key; Liam decrypts with Maya’s Public Key',
          'Both use Maya’s Public Key'
        ],
        ans: 0,
        hint: 'Picture Liam mailing Maya his open padlock — she snaps it shut, and only Liam holds the key to open it!',
        exp: 'Padlock analogy mastered! Anyone can lock with Liam’s Public Key, yet only Liam’s Private Key can unlock it.',
        boss: false
      },
      {
        id: 'c6q3',
        q: 'Why does HTTPS use a HYBRID design (asymmetric handshake first, then symmetric encryption for the session)?',
        opts: [
          'Asymmetric math solves safe key exchange over public wires, and symmetric encryption then encrypts large web pages and videos much faster',
          'Symmetric encryption cannot protect text',
          'Web browsers can only run asymmetric math for 2 seconds'
        ],
        ans: 0,
        hint: 'Combine the superpower of Public-Key setup with the raw speed of Symmetric encryption!',
        exp: 'Best of both worlds! Public-key crypto safely establishes a fresh session key, and symmetric AES streams your video at gigabit speed.',
        boss: false
      },
      {
        id: 'c6q4',
        q: 'LEDGER BOSS: If you sign a digital message using YOUR OWN Private Key, what can anyone in the world prove by checking it with your Public Key?',
        opts: [
          'That the message is completely hidden from everyone',
          'Authenticity & integrity: the message truly came from the holder of your Private Key and was not altered in transit',
          'That your Public Key is now secret'
        ],
        ans: 1,
        hint: 'If your Public Key successfully verifies a signature, who is the ONLY person who could have created it?',
        exp: 'Cryptography Master! Digital signatures flip the padlock trick around — proving identity and tamper-free integrity across software updates, HTTPS certificates, and ledgers!',
        boss: true
      }
    ]
  },

  {
    id: 7,
    world: 3,
    worldName: 'World 3 · Cryptography & Digital Ledgers',
    worldSub: 'Public-Key Secrets, Blockchains & Digital Receipts',
    accent: '#F59E0B',
    icon: 'lock',
    title: 'Cryptocurrencies, Blockchains & NFTs',
    subtitle: 'Look calmly under the hood of cryptographic hashes, tamper-evident blockchains, consensus trade-offs, cryptocurrencies, and NFT receipts.',
    comic: CS_COMICS[7],
    gradeBriefs: {
      explorer: 'Discover how digital fingerprints (hashes) chain ledger pages together so nobody can secretly rewrite history, and learn what cryptocurrencies and NFTs actually are under the hood!',
      voyager: 'Trace how hash pointers make blockchains tamper-evident, compare Proof of Work vs. Proof of Stake consensus, and see how NFTs act as unique ledger receipts.',
      navigator: 'Evaluate how decentralized ledgers achieve tamper-evidence without a central authority, weighing real engineering trade-offs: energy/throughput, key custody, and off-chain NFT metadata.',
      scholar: 'Analyze cryptographic hash properties (collision resistance, preimage resistance), Byzantine fault-tolerant consensus trade-offs, smart-contract execution, and decentralized vs. centralized database fit.'
    },
    realWorld: 'Cryptographic hashes secure far more than cryptocurrencies — software developers use hash chains every single day in Git version control to verify every line of code ever committed!',
    commonTrap: {
      myth: 'An NFT stores the actual artwork file permanently inside the blockchain, and blockchains are automatically safer than every other system.',
      truth: 'Most NFTs are verifiable ledger receipts pointing to an external URL or content hash (if that host vanishes, the link can break!), and losing a wallet’s private key means no bank can recover your funds.'
    },
    missionText: 'Inspect the 3D Hash-Chain Ledger Lab: tamper with an older block’s data to watch the avalanche break downstream hashes, then re-seal the chain!',
    formula: {
      eq: 'BlockHashₙ = SHA256(PrevHashₙ₋₁ + Transactions + Nonce)',
      plain: 'Each block hashes the previous block’s fingerprint together with its own transactions. Changing even one digit in an old block completely scrambles its hash — snapping every link that follows!',
      units: [
        { sym: 'Hash', name: 'Cryptographic Fingerprint', desc: 'A one-way fixed-length digest where a 1-bit input change scrambles the entire output' },
        { sym: 'Consensus', name: 'PoW / PoS Agreement', desc: 'Rules letting independent nodes agree on the valid chain (mining puzzles in PoW vs. staked validators in PoS)' },
        { sym: 'NFT', name: 'Non-Fungible Token', desc: 'A unique, verifiable ledger entry (receipt) referencing a specific asset — unlike fungible coins where 1 coin = 1 coin' }
      ],
      whatIf: 'What if someone edits a transaction in Block #2 of a 100-block blockchain? Block #2’s hash changes immediately, so Block #3’s stored PrevHash no longer matches — alerting every honest node on the network!'
    },
    history: {
      era: '1991 & 2008 CE',
      who: 'Haber & Stornetta (Hash Chains) · Satoshi Nakamoto (Bitcoin)',
      story: 'Researchers Stuart Haber and W. Scott Stornetta invented cryptographically linked timestamp chains in 1991 to stop digital documents from being backdated — a core building block later combined with peer-to-peer consensus in 2008!'
    },
    quiz: [
      {
        id: 'c7q1',
        q: 'What happens to a cryptographic hash (like SHA-256) if you change a single letter or digit inside a 10-page document?',
        opts: [
          'Only the last character of the hash changes slightly',
          'The avalanche effect scrambles the entire hash into a completely unpredictable new fingerprint',
          'The hash stays identical as long as the document length is the same'
        ],
        ans: 1,
        hint: 'Remember the two boxes in the comic: changing "Pay Sam 5" to "Pay Sam 6"!',
        exp: 'Avalanche effect! That extreme sensitivity is what makes cryptographic hashes instant tamper-detectors.',
        boss: false
      },
      {
        id: 'c7q2',
        q: 'Why does altering an old transaction in Block #2 of a blockchain break Blocks #3, #4, and every block after it?',
        opts: [
          'Because each block includes the previous block’s hash inside its own header, creating an interlocking chain',
          'Because blockchains automatically delete themselves every midnight',
          'Because only Block #1 can store numbers'
        ],
        ans: 0,
        hint: 'Look at the PrevHash field sitting inside Block #3 — where did that fingerprint come from?',
        exp: 'Tamper-evident design! Changing Block #2 invalidates its hash, which instantly mismatches Block #3’s PrevHash and cascades down the chain.',
        boss: false
      },
      {
        id: 'c7q3',
        q: 'How does Proof of Stake (PoS) differ from Proof of Work (PoW) as a blockchain consensus mechanism?',
        opts: [
          'PoW uses energy-intensive computational puzzles to pick block producers, while PoS selects validators based on locked-up stake — using vastly less electricity',
          'PoS does not use cryptography or hashes at all',
          'PoW requires a single central bank to approve every block'
        ],
        ans: 0,
        hint: 'Compare racing specialized mining computers against putting up collateral to validate honestly!',
        exp: 'Balanced technical clarity! Both solve decentralized agreement, with real trade-offs between hardware/energy cost (PoW) and capital-based validation rules (PoS).',
        boss: false
      },
      {
        id: 'c7q4',
        q: 'LEDGER BOSS: Which statement gives the most accurate, balanced description of an NFT (Non-Fungible Token)?',
        opts: [
          'An NFT prevents anyone on the Internet from ever right-clicking or copying an image',
          'An NFT is a unique, verifiable digital receipt on a blockchain ledger — usually pointing to off-chain metadata/files, so long-term value still depends on link durability and wallet key security',
          'An NFT is identical to a fungible dollar bill where any two tokens are interchangeable'
        ],
        ans: 1,
        hint: 'Separate the verifiable ledger receipt (on-chain) from the media file it points to (often off-chain) and key custody!',
        exp: 'Clear-eyed Technologist! Understanding NFTs as verifiable digital receipts — along with off-chain link and private-key trade-offs — cuts straight through hype and confusion!',
        boss: true
      }
    ]
  },

  {
    id: 8,
    world: 4,
    worldName: 'World 4 · Artificial Intelligence & Machine Learning',
    worldSub: 'Training Weights, Neural Layers & Modern LLMs',
    accent: '#A78BFA',
    icon: 'target',
    title: 'How Machine Learning Learns',
    subtitle: 'Flip traditional programming upside down: feed examples, measure error with a loss function, roll downhill with gradient descent, and guard against overfitting.',
    comic: CS_COMICS[8],
    gradeBriefs: {
      explorer: 'Watch a model learn from glowing data dots by rolling a ball down "Error Mountain" — and discover why memorizing practice answers fails on brand-new puzzles!',
      voyager: 'Connect training data, features, tunable weights, loss functions, and gradient descent steps, and test generalization on unseen data.',
      navigator: 'Explain supervised learning optimization: minimizing a loss surface via gradient descent (and learning-rate trade-offs) while balancing underfitting and overfitting using train/test splits.',
      scholar: 'Analyze empirical risk minimization, gradient vectors ∇L(w), bias-variance trade-offs, regularization penalties, and why training data bias directly propagates into learned model predictions.'
    },
    realWorld: 'Spam filters blocking junk email, medical scanners flagging early X-ray anomalies, and music apps recommending new songs all learn tunable weights from massive sets of examples!',
    commonTrap: {
      myth: 'A model that scores 100% on its training data is automatically the smartest, most accurate model.',
      truth: '100% training accuracy often signals Overfitting — the model memorized random quirks in practice data instead of learning the real pattern that generalizes to unseen test data!'
    },
    missionText: 'Steer the 3D Gradient Descent Lab: tune learning rate and step downhill along the glowing loss valley without overshooting or overfitting!',
    formula: {
      eq: 'w_new = w_old − η · (∂Loss / ∂w)',
      plain: 'Measure how wrong the model’s predictions are (Loss), check which direction slopes downhill (Gradient), and nudge each weight slightly downhill by step size η (Learning Rate)!',
      units: [
        { sym: 'Features & w', name: 'Inputs & Learned Weights', desc: 'Measurable clues (features) multiplied by adjustable importance numbers (weights)' },
        { sym: 'Loss', name: 'Error Score', desc: 'Measures the gap between the model’s prediction and the true answer — lower is better' },
        { sym: 'η (LR)', name: 'Learning Rate', desc: 'Step size during Gradient Descent: too tiny crawls slowly; too huge bounces past the valley!' }
      ],
      whatIf: 'What if you train a fruit-classifier only on red apples and yellow bananas, then show it a green Granny Smith apple? Because its training data lacked green apples, it may misclassify — proving model quality depends deeply on diverse training data!'
    },
    history: {
      era: '1959 CE',
      who: 'Arthur Samuel (Checkers Program)',
      story: 'IBM engineer Arthur Samuel coined the phrase "Machine Learning" while building a checkers program that played thousands of games against itself — adjusting its own scoring weights until it beat its own creator!'
    },
    quiz: [
      {
        id: 'c8q1',
        q: 'How does Machine Learning fundamentally differ from classic rule-based programming?',
        opts: [
          'Classic programming hand-writes explicit rules; Machine Learning feeds training examples and lets optimization tune weights to discover patterns',
          'Machine Learning does not use computers or math',
          'Classic programming cannot use variables or loops'
        ],
        ans: 0,
        hint: 'Compare typing "if temperature > 30 then..." by hand versus feeding 10,000 labeled weather examples!',
        exp: 'Core paradigm shift! ML shines when exact hand-written rules are too messy (like recognizing faces or speech).',
        boss: false
      },
      {
        id: 'c8q2',
        q: 'During Gradient Descent, what is the job of the Loss Function?',
        opts: [
          'To delete old files from RAM',
          'To measure how wrong the model’s current predictions are so gradient descent knows which way lowers the error',
          'To permanently freeze all weights at zero'
        ],
        ans: 1,
        hint: 'Picture rolling downhill on Error Mountain — how do you know whether a step went lower or higher?',
        exp: 'Exact compass! Without a Loss Function scoring error, the model would have no idea whether a weight tweak helped or hurt.',
        boss: false
      },
      {
        id: 'c8q3',
        q: 'A student’s ML model gets 99.8% accuracy on its Training Data, but drops to 58% accuracy on brand-new Test Data. What happened?',
        opts: [
          'Perfect generalization',
          'Overfitting — the model memorized specific noise in the training examples instead of learning the underlying pattern',
          'The CPU ran out of binary digits'
        ],
        ans: 1,
        hint: 'Remember memorizing practice answers word-for-word without learning the real concept!',
        exp: 'Spot-on diagnosis! Always evaluate on a held-out Test Set — true learning means generalizing to examples the model has never seen.',
        boss: false
      },
      {
        id: 'c8q4',
        q: 'NEURAL BOSS: What typically happens during Gradient Descent if you set the Learning Rate (step size η) WAY too large?',
        opts: [
          'The weights overshoot across the bottom of the loss valley and bounce wildly instead of settling at the minimum',
          'The model immediately reaches zero error on every dataset',
          'The training data automatically doubles in size'
        ],
        ans: 0,
        hint: 'Imagine taking giant 50-meter leaps trying to step into a 2-meter-wide valley!',
        exp: 'Optimization Pro! Too-small learning rates crawl; too-large learning rates overshoot and diverge — tuning step size keeps descent smooth!',
        boss: true
      }
    ]
  },

  {
    id: 9,
    world: 4,
    worldName: 'World 4 · Artificial Intelligence & Machine Learning',
    worldSub: 'Training Weights, Neural Layers & Modern LLMs',
    accent: '#A78BFA',
    icon: 'brain',
    title: 'Inside a Neural Network',
    subtitle: 'Wire artificial neurons into deep layers — combining weighted sums, non-linear activations, and backpropagation to recognize patterns from pixels to speech.',
    comic: CS_COMICS[9],
    gradeBriefs: {
      explorer: 'Light up glowing artificial neurons in 3D layers and watch simple clues team up from raw pixels into full shapes and patterns!',
      voyager: 'Compute a neuron’s weighted sum plus bias, apply an activation function like ReLU, and trace how stacked hidden layers build complex detectors.',
      navigator: 'Explain why non-linear activations (ReLU/sigmoid) are essential for deep layers and how forward propagation pairs with backpropagation to update weights across layers.',
      scholar: 'Connect multi-layer perceptrons to universal function approximation, chain-rule gradient flow in backpropagation, vanishing gradients, and specialized architectures (CNNs for vision).'
    },
    realWorld: 'Live speech-to-text captions, instant photo translation on your phone camera, and AlphaFold predicting 3D protein structures for medicine all run on deep neural networks!',
    commonTrap: {
      myth: 'Artificial neural networks think and feel identically to a biological human brain.',
      truth: 'Neural networks are loosely inspired by interconnected neurons, yet under the hood they are pure high-speed matrix multiplications and calculus-driven weight updates — powerful pattern matchers, not conscious minds!'
    },
    missionText: 'Adjust neuron weights and biases in the 3D Neural Layer Lab so the glowing signal path activates the correct output node!',
    formula: {
      eq: 'y = Activation( w₁x₁ + w₂x₂ + … + b )    |    ReLU(z) = max(0, z)',
      plain: 'Each artificial neuron multiplies every incoming signal by a learned weight, adds a bias threshold, and applies a non-linear activation (like ReLU) so stacked layers can carve curved, complex patterns!',
      units: [
        { sym: 'w, b', name: 'Weights & Bias', desc: 'Tunable numbers controlling how strongly each input votes and how easily the neuron fires' },
        { sym: 'ReLU', name: 'Activation Function', desc: 'A non-linear bend (zero if negative, linear if positive) that lets deep networks learn curves' },
        { sym: 'Backprop', name: 'Backpropagation', desc: 'Sends error gradients backward from output to input layers using the chain rule so every weight improves' }
      ],
      whatIf: 'What if you removed all non-linear Activation Functions from a 100-layer neural network? Stacking linear equations without a bend collapses mathematically into ONE single flat straight line — losing all deep pattern power!'
    },
    history: {
      era: '1958 & 1986 CE',
      who: 'Frank Rosenblatt (Perceptron) · Rumelhart, Hinton & Williams (Backprop)',
      story: 'Frank Rosenblatt built the first trainable electronic Perceptron in 1958, and in 1986 researchers popularized Backpropagation — unlocking multi-layer "deep learning" that sparked today’s AI revolution!'
    },
    quiz: [
      {
        id: 'c9q1',
        q: 'An artificial neuron receives inputs x₁ = 2 (weight w₁ = 3) and x₂ = 4 (weight w₂ = −1), with bias b = 1. What is its weighted sum z = w₁x₁ + w₂x₂ + b before activation?',
        opts: [
          'z = 3, because (3×2) + (−1×4) + 1 = 6 − 4 + 1 = 3',
          'z = 11, because 6 + 4 + 1 = 11',
          'z = 0'
        ],
        ans: 0,
        hint: 'Multiply each input by its matching weight first (6 and −4), add them together, then add the bias +1!',
        exp: 'Clean neuron math! 6 + (−4) + 1 = 3, and passing 3 through ReLU(3) outputs 3 (firing!).',
        boss: false
      },
      {
        id: 'c9q2',
        q: 'Why do neural networks need a non-linear Activation Function (like ReLU) between layers?',
        opts: [
          'Without non-linearity, stacking any number of layers collapses into one simple straight-line model unable to learn complex curves',
          'To make the computer screen brighter',
          'To convert Python into Assembly'
        ],
        ans: 0,
        hint: 'What happens if you plug a straight line into another straight line? You only ever get another straight line!',
        exp: 'Deep learning essential! Non-linear bends like ReLU(z) = max(0, z) let stacked layers sculpt arbitrarily rich boundaries.',
        boss: false
      },
      {
        id: 'c9q3',
        q: 'In an image-recognition deep neural network, what do the middle ("Hidden") layers typically learn to detect?',
        opts: [
          'Early hidden layers detect simple edges and colors, while deeper layers combine those into eyes, wheels, and full objects',
          'They stay completely empty and unused',
          'They only store the file name of the photo'
        ],
        ans: 0,
        hint: 'Think of building a castle from tiny bricks → walls → towers → full castle!',
        exp: 'Hierarchical feature learning! Each layer builds richer concepts out of the simpler patterns spotted by the layer before it.',
        boss: false
      },
      {
        id: 'c9q4',
        q: 'NEURAL BOSS: After a neural network makes a wrong prediction during training, what is Backpropagation’s exact job?',
        opts: [
          'It erases the entire network and starts from random numbers again',
          'It traces how much each weight across every layer contributed to the error and nudges those weights in the direction that lowers loss',
          'It changes the true answer label to match the wrong guess'
        ],
        ans: 1,
        hint: 'Forward pass guesses; backward pass assigns credit for the error so every weight knows which way to adjust!',
        exp: 'Deep Learning Architect! Backpropagation + Gradient Descent is the credit-assignment engine that trains millions to billions of weights in harmony!',
        boss: true
      }
    ]
  },

  {
    id: 10,
    world: 4,
    worldName: 'World 4 · Artificial Intelligence & Machine Learning',
    worldSub: 'Training Weights, Neural Layers & Modern LLMs',
    accent: '#A78BFA',
    icon: 'sparkles',
    title: 'How Modern AI & LLMs Work',
    subtitle: 'Demystify modern Large Language Models: tokens, vector embeddings, Transformer self-attention, next-token probabilities, and sharp AI literacy.',
    comic: CS_COMICS[10],
    gradeBriefs: {
      explorer: 'Peek inside a modern AI chatbot to see how it slices words into Tokens, shines Attention spotlights across sentences, predicts the next likely word, and why humans still need to fact-check!',
      voyager: 'Follow text from tokenization and meaning-map embeddings through Transformer Self-Attention to next-token probability sampling, and practice spotting AI hallucinations.',
      navigator: 'Explain how Transformer self-attention resolves long-range context, how temperature controls next-token sampling, and why statistical prediction creates both strong fluency and hallucination risks.',
      scholar: 'Connect subword tokenization, high-dimensional semantic embeddings, scaled dot-product attention softmax(QKᵀ/√d)V, autoregressive decoding, and verification practices (RAG, grounding, critical evaluation).'
    },
    realWorld: 'Modern AI assistants can brainstorm stories, explain tricky code, and translate languages in seconds — yet doctors, engineers, and students still verify every critical fact because fluent text is never automatic proof of truth!',
    commonTrap: {
      myth: 'An LLM looks up verified answers from a giant built-in encyclopedia and always knows when it is right.',
      truth: 'An LLM generates text one token at a time by predicting statistically likely continuations — so it can sound 100% confident while inventing a fake citation or math slip ("hallucination"). Always verify important claims!'
    },
    missionText: 'Explore the 3D Transformer Attention Lab: inspect token embeddings, shine Self-Attention beams across context words, and tune Temperature to watch next-token probabilities shift!',
    formula: {
      eq: 'Tokens → Embeddings → Self-Attention → P(next_token | context)',
      plain: 'An LLM converts text into token IDs and meaning vectors, uses Transformer Self-Attention to connect related words across the whole prompt, and outputs a probability distribution for the very next token!',
      units: [
        { sym: 'Token', name: 'Text Piece', desc: 'A word, word-part, or punctuation mark converted into a numeric ID (~¾ of an English word)' },
        { sym: 'Embedding', name: 'Meaning Vector', desc: 'Coordinates in high-dimensional space where related concepts (like rocket & starship) sit close together' },
        { sym: 'Attention', name: 'Context Spotlight', desc: 'Lets every token dynamically weigh which other tokens in the prompt matter most right now' }
      ],
      whatIf: 'What if you turn an LLM’s Temperature dial all the way down near 0 versus turning it high? Low temperature picks the safest, most predictable top tokens; higher temperature spreads probability to bolder, more creative — and sometimes wilder — choices!'
    },
    history: {
      era: '2017 CE',
      who: 'Vaswani et al. ("Attention Is All You Need")',
      story: 'Researchers introduced the Transformer architecture, replacing slow word-by-word reading with parallel Self-Attention across entire passages at once — paving the way for every modern Large Language Model!'
    },
    quiz: [
      {
        id: 'c10q1',
        q: 'In a Large Language Model, what is the role of Vector Embeddings?',
        opts: [
          'They place tokens as points in a high-dimensional meaning map where related concepts sit close together',
          'They encrypt the user’s Wi-Fi password',
          'They sort words strictly by alphabetical length'
        ],
        ans: 0,
        hint: 'Remember the Meaning Map in the comic: "rocket" and "starship" clustered together, far from "apple" and "peach"!',
        exp: 'Semantic geometry! Turning tokens into meaning vectors lets neural layers compute relationships and analogies mathematically.',
        boss: false
      },
      {
        id: 'c10q2',
        q: 'In the sentence "The rover stopped near the crater because it needed solar power," how does Transformer Self-Attention figure out what "it" refers to?',
        opts: [
          'It guesses the very last noun automatically',
          'It computes high attention weights linking the token "it" directly back to "The rover" across the sentence',
          'It ignores pronouns completely'
        ],
        ans: 1,
        hint: 'Picture glowing spotlight arcs connecting related words across the whole prompt simultaneously!',
        exp: 'Attention breakthrough! Self-Attention lets every word gather context from the exact other words that clarify its meaning.',
        boss: false
      },
      {
        id: 'c10q3',
        q: 'Why can a modern LLM sometimes produce a "hallucination" — a confident, beautifully written paragraph containing a made-up historical quote or wrong citation?',
        opts: [
          'Because its core engine predicts statistically plausible next tokens rather than consulting a guaranteed truth oracle',
          'Because it ran out of vowels',
          'Because its monitor cable is loose'
        ],
        ans: 0,
        hint: 'Remember the golden AI literacy rule: fluent, plausible continuation ≠ verified fact!',
        exp: 'Essential AI literacy! LLMs are incredible thinking partners, and pairing their fluency with human fact-checking gives you the best of both worlds.',
        boss: false
      },
      {
        id: 'c10q4',
        q: 'SYNTHESIS BOSS: Looking across the entire CIPHER Star System — from binary logic gates and CPU cycles up through algorithms, cryptography, neural networks, and modern LLMs — what single principle connects ALL of Computer Science?',
        opts: [
          'Layered abstraction: simple, reliable rules (0/1 switches, clean algorithms, mathematical weights) stack together to create extraordinary intelligence and tools',
          'Computers work by mysterious magic that humans cannot inspect or verify',
          'Only the newest AI layer matters, and binary hardware is no longer used'
        ],
        ans: 0,
        hint: 'Even a billion-parameter AI transformer still runs every multiplication as 0s and 1s pulsing through silicon logic gates!',
        exp: 'CIPHER Luminary! Every modern marvel — from encrypted web apps to AI transformers — is built from transparent, understandable layers stacked cleanly atop 0s and 1s!',
        boss: true
      }
    ]
  }
];

export function getCSLevelById(id) {
  const num = Number(id);
  return CS_LEVELS.find((lv) => lv.id === num);
}
