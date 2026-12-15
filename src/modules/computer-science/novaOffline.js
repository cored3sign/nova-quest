/**
 * CIPHER Offline Coach Nova — Grade-Adaptive Computer Science & Logic Mentor
 * 100% offline, Chrome 69 / Safari 15 safe (no regex lookbehinds), concise
 * (max 2 short paragraphs), joyful conceptual intuition, objective on crypto & AI,
 * and strictly spoiler-free during Stage 3 check-ins.
 */
import { getCSLevelById } from './levels.js';

const GRADE_EXTEND = {
  explorer: {
    opener: 'Picture how this tech works right under the hood:',
    nudge: 'What happens if you flip one switch or tweak one step in the lab?',
    study: 'The best way to master Computer Science is peeking beneath the magic! Every glowing app, game, or AI starts as simple ON/OFF switches stacked into clear building blocks.\n\nWhenever a new concept sounds fancy, trace ONE tiny example by hand — like 4 bits, 4 cards to sort, or 3 linked blocks — and the whole design clicks!'
  },
  voyager: {
    opener: 'Here is the clean layer-by-layer intuition behind this module:',
    nudge: 'Try tracing one small input from start to finish — what changes at each step?',
    study: 'Computer Science becomes effortless when you connect layers together: bits power logic gates, gates power CPU cycles, languages compile to CPUs, and algorithms + math power networks, encryption, and AI!\n\nAlways ask two questions: "What problem does this layer solve?" and "What trade-off does it make?"'
  },
  navigator: {
    opener: 'Here is the core computing architecture behind this module:',
    nudge: 'What invariant or trade-off makes this design work so reliably at scale?',
    study: 'Great computer scientists think in abstractions and trade-offs: speed vs. memory, O(n log n) vs. O(n²), symmetric speed vs. public-key setup, and model flexibility vs. overfitting.\n\nTest edge cases whenever you trace a circuit, algorithm, or neural layer — edge cases always reveal how the engine truly works!'
  },
  scholar: {
    opener: 'Systems & algorithmic lens (invariants, complexity & trade-offs):',
    nudge: 'How does this mechanism scale — and what boundary condition breaks its assumptions?',
    study: 'Deep CS fluency comes from connecting formal invariants across layers: Boolean completeness in silicon, cache/pipeline latency in CPUs, Ω(n log n) information bounds in sorting, trapdoor asymmetry in crypto, and gradient flow + attention scaling in deep learning.\n\nWhenever you inspect a system, probe its failure modes first — negative edges in Dijkstra, off-chain links in NFTs, or hallucinations in LLMs!'
  }
};

function getBand(gradeLevel) {
  return GRADE_EXTEND[gradeLevel] || GRADE_EXTEND.navigator;
}

const CS_LAB_COACH = {
  1: 'Flip the binary input switches (0 or 1) in the 3D Silicon Gate Lab and watch electricity flow into the active gate! Remember: AND lights up only when BOTH inputs are 1, OR lights up if EITHER is 1, XOR lights up when inputs DIFFER, and NOT flips the bit.\n\nFor binary numbers, add only the place values (8, 4, 2, 1) whose switches are turned ON!',
  2: 'Step through the CPU Clock Cycle one beat at a time: FETCH pulls the next instruction from RAM using the Program Counter (PC), DECODE identifies the Assembly opcode (LOAD, ADD, STORE), and EXECUTE runs it across the Registers and ALU!\n\nWatch how Registers R1–R3 sit right beside the ALU so the CPU avoids slow trips back to RAM on every step.',
  3: 'Follow a single human-readable idea down the 3D Abstraction Stack! Compare how a high-level Python or C# loop translates through a compiler or interpreter into Assembly mnemonics and finally into binary machine code.\n\nNotice that variables, loops, and functions express the same logic across languages — only the translation strategy and speed trade-offs change!',
  4: 'Launch the Sorting Showdown and watch the comparison counter climb! Notice how Bubble Sort swaps adjacent bars pass after pass (O(n²)), while Merge/Quick Sort divides the bars into smaller halves and finishes dramatically sooner (O(n log n)).\n\nCrank up the item count n to see why choosing a smarter algorithm crushes brute force at scale!',
  5: 'Inspect the 3D Network Graph! Every glowing sphere is a Node and every bridge is a weighted Edge. Toggle traffic weights and compare Breadth-First Search (fewest hops) against Dijkstra’s Algorithm (lowest total travel cost).\n\nWatch Dijkstra’s relaxation step: whenever a multi-hop detour totals less than a jammed direct link, the optimal route flips immediately!',
  6: 'Walk through the Public-Key Padlock flow in the 3D Cipher Lab! Anyone can lock a message using the recipient’s openly shared Public Key, producing scrambled Ciphertext safe on public wires.\n\nVerify that even the sender cannot unlock it with the Public Key — ONLY the matching Private Key decrypts the payload cleanly!',
  7: 'Explore the 3D Hash-Chain Ledger! First inspect how each valid block locks in the previous block’s cryptographic hash. Then edit a single character inside an older block and watch the avalanche effect snap every downstream hash link red!\n\nNotice the balanced trade-off too: tamper-evidence shines for shared trust, while key custody and off-chain NFT links still require careful real-world thinking.',
  8: 'Run Gradient Descent in the 3D Loss Landscape! Watch the glowing marker measure the Loss (error) and roll downhill step by step as weights update.\n\nTry adjusting the Learning Rate slider: too small crawls, too huge overshoots the valley — and check unseen Test Data to make sure your curve generalizes instead of overfitting!',
  9: 'Trace signals flowing left-to-right through the 3D Neural Network! Each neuron multiplies inputs by its weights, adds a bias, and passes through an Activation Function (like ReLU) before firing to the next layer.\n\nTrigger a training step to watch Backpropagation send error adjustments backward so every layer’s weights sharpen on the target pattern!',
  10: 'Inspect the 3D Transformer Lab! First watch text slice into Tokens and cluster by meaning in Embedding space, then trace bright Self-Attention beams connecting related words across the prompt.\n\nSlide the Temperature dial to watch next-token probabilities tighten or spread out — and remember: statistical next-token fluency is awesome for brainstorming, yet always worth fact-checking!'
};

const CS_QUIZ_FALLBACK = {
  1: 'Check binary place values from right to left (1, 2, 4, 8) and test the gate rule carefully: AND needs both 1, OR needs either 1, XOR needs inputs to differ, NOT flips the bit!',
  2: 'Trace the CPU heartbeat in order: FETCH from RAM via PC → DECODE the opcode → EXECUTE in the ALU using ultra-fast on-chip Registers!',
  3: 'Picture the abstraction ladder from silicon (0s & 1s) up to Assembly, compiled C#/C++, and interpreted Python — and trace variable state one loop iteration at a time!',
  4: 'Compare how work grows as n scales: Bubble Sort checks pairs in O(n²), divide-and-conquer Merge Sort splits halves in O(n log n), and Binary Search halves a sorted list in O(log n)!',
  5: 'Separate unweighted hop-counting (BFS ripples layer by layer) from weighted cost-minimizing (Dijkstra relaxes edges to keep the lowest total sum)!',
  6: 'Use the open padlock picture: Public Key locks (or verifies signatures), Private Key unlocks (or creates signatures), and HTTPS pairs a public-key handshake with fast symmetric encryption!',
  7: 'Anchor on three technical facts: 1-bit changes trigger a total hash avalanche, each block embeds PrevHash, and NFTs are verifiable ledger receipts (usually pointing to off-chain files)!',
  8: 'Keep the ML loop clear: Loss scores error, Gradient Descent steps downhill by Learning Rate η, and overfitting means memorizing training noise instead of generalizing to unseen Test Data!',
  9: 'Trace one neuron cleanly: weighted sum (w₁x₁ + w₂x₂ + b), non-linear Activation (like ReLU) so deep layers can curve, and Backpropagation to tune weights from error!',
  10: 'Follow the LLM pipeline: Tokens → Meaning-map Embeddings → Self-Attention context links → Next-Token probabilities — and remember plausible continuation ≠ guaranteed verified fact!'
};

const CS_QUIZ_NUDGE_RULES = [
  {
    levelId: 1,
    match: ['1011', 'decimal number', 'place values'],
    reply: 'Write 8, 4, 2, 1 directly above the four switches 1, 0, 1, 1!\n\nAdd ONLY the place values sitting under a 1 — leave out the slot under 0.'
  },
  {
    levelId: 1,
    match: ['and gate', 'a = 1 and b = 0'],
    reply: 'Picture two switches wired in a single line: BOTH switches must be ON for electricity to pass!\n\nIf A is 1 and B is 0, can the AND gate light up?'
  },
  {
    levelId: 1,
    match: ['xor', 'exclusive or', 'both inputs are 1'],
    reply: 'XOR asks whether the two inputs are DIFFERENT from each other!\n\nWhen A = 1 and B = 1, are they different or identical?'
  },
  {
    levelId: 1,
    match: ['half-adder', 'carry', 'sum'],
    reply: 'Run both gates on A = 1 and B = 1 separately: XOR(1, 1) gives the Sum bit, and AND(1, 1) gives the Carry bit!\n\nRead (Carry, Sum) together — just like adding 1 + 1 in binary!'
  },
  {
    levelId: 2,
    match: ['fundamental instruction cycle', 'exact order'],
    reply: 'Think like a chef with recipe cards: before you can understand or cook a step, what do you have to do first?\n\nGrab it from memory → figure out what it means → run it!'
  },
  {
    levelId: 2,
    match: ['registers', 'directly in ram'],
    reply: 'Compare grabbing a tool right on your workbench versus walking across town to a warehouse!\n\nWhat physical advantage do tiny on-chip Registers have over external RAM?'
  },
  {
    levelId: 2,
    match: ['load r1, 6', '0x20'],
    reply: 'Walk through the registers one line at a time: R1 gets 6, R2 gets 9, then ADD puts R1 + R2 into R3.\n\nWhat number is sitting inside R3 when STORE writes it to [0x20]?'
  },
  {
    levelId: 2,
    match: ['loop', 'jump back', 'program counter'],
    reply: 'Remember which special register tells the Fetch stage which memory address to grab next!\n\nHow can a branch instruction send execution back to the top of a loop?'
  },
  {
    levelId: 3,
    match: ['abstraction ladder', 'closest to silicon'],
    reply: 'Start right inside the silicon chip with raw 0s and 1s, then step upward one layer of human readability at a time!\n\nWhich layer sits directly above binary machine code?'
  },
  {
    levelId: 3,
    match: ['c#', 'python', 'game engine'],
    reply: 'Think about the classic trade-off between compilers and interpreters!\n\nWhich strength shines in a 3D game running at 120 FPS versus rapid AI experimentation?'
  },
  {
    levelId: 3,
    match: ['named function', 'calculate_score'],
    reply: 'Imagine you need the same scoring math in 15 places in your game, and later you want to tweak the formula!\n\nWhy is one reusable named Function way cleaner than copy-pasting?'
  },
  {
    levelId: 3,
    match: ['total = 0', 'n = 1, 2, 3, 4'],
    reply: 'Keep a tiny scratchpad for the box named `total`: start at 0, then add 1, then add 2, then add 3, then add 4!\n\nNotice the operator is `+`, not `×`.'
  },
  {
    levelId: 4,
    match: ['bubble sort', 'organize'],
    reply: 'Picture heavy bubbles slowly floating past their immediate next-door neighbor one swap at a time!\n\nDoes Bubble Sort split the list in half, or compare adjacent pairs repeatedly?'
  },
  {
    levelId: 4,
    match: ['merge sort', '100,000 items'],
    reply: 'Think of Divide and Conquer: how many times can you cut 100,000 in half before reaching size 1?\n\nRoughly 17 halving levels — way fewer passes than comparing every item with every other item!'
  },
  {
    levelId: 4,
    match: ['1,000 items', '10,000 items', '10× larger'],
    reply: 'When the input size multiplies by 10, plug that 10× factor straight into n²!\n\nWhat is 10 squared?'
  },
  {
    levelId: 4,
    match: ['binary search', '1,000,000 names'],
    reply: 'Every single guess cuts the remaining names cleanly in HALF! Recall 2¹⁰ = 1,024.\n\nSo how many halvings (2^k) does it take to shrink 1,000,000 down to 1?'
  },
  {
    levelId: 5,
    match: ['global internet', 'nodes', 'edges'],
    reply: 'In any graph, Nodes are the "places or things" and Edges are the "connections between them."\n\nOn the Internet, what are the machines and what are the cables/links?'
  },
  {
    levelId: 5,
    match: ['subway map', 'breadth-first search', 'bfs'],
    reply: 'Picture circular water ripples expanding outward from your starting station: Ring 1, then Ring 2, then Ring 3!\n\nWhy does visiting wave-by-wave guarantee the fewest stops?'
  },
  {
    levelId: 5,
    match: ['14 minutes', '3 min', '4 min', '5 min'],
    reply: 'Add up the three edge weights along the alternate path: 3 + 4 + 5.\n\nDoes Dijkstra care more about fewer hops or smaller total travel time?'
  },
  {
    levelId: 5,
    match: ['relaxation', 'weight 4', 'distance is 15'],
    reply: 'Compare the brand-new route through U (7 + 4) against V’s old best distance (15)!\n\nWhich number is smaller — and what should Dijkstra record?'
  },
  {
    levelId: 6,
    match: ['only symmetric', 'main limitation', 'key-exchange'],
    reply: 'Symmetric encryption is super fast, BUT both people must hold the exact same secret key first!\n\nWhat goes wrong if you send that secret key over public Wi-Fi in plain sight?'
  },
  {
    levelId: 6,
    match: ['maya', 'liam', 'encrypt', 'decrypt'],
    reply: 'Picture Liam’s open padlock (his Public Key) that anyone can snap shut!\n\nWhich key does Maya snap shut to lock the note for Liam, and which secret key does ONLY Liam hold to open it?'
  },
  {
    levelId: 6,
    match: ['hybrid', 'https'],
    reply: 'Public-key math is brilliant for safe setup but computationally heavier; symmetric encryption (like AES) is blazingly fast for bulk data!\n\nHow does HTTPS combine BOTH superpowers?'
  },
  {
    levelId: 6,
    match: ['sign a digital message', 'your own private key'],
    reply: 'Flip the padlock idea around! If everyone can verify a stamp using your Public Key, who is the ONLY person who holds the Private Key that could have created that stamp?'
  },
  {
    levelId: 7,
    match: ['sha-256', 'single letter', '10-page'],
    reply: 'Think of the Avalanche Effect from the comic: changing "Pay Sam 5" to "Pay Sam 6"!\n\nDoes the hash change by just 1 tiny letter, or scramble completely?'
  },
  {
    levelId: 7,
    match: ['block #2', 'blocks #3', 'break'],
    reply: 'Peek inside Block #3’s header — it stores a PrevHash field pointing straight back to Block #2’s fingerprint!\n\nWhat happens to that match the instant Block #2 changes?'
  },
  {
    levelId: 7,
    match: ['proof of stake', 'proof of work'],
    reply: 'Compare how each system chooses who adds the next block: racing energy-hungry mining hardware (PoW) versus validators locking up stake as collateral (PoS)!'
  },
  {
    levelId: 7,
    match: ['accurate, balanced description', 'nft'],
    reply: 'Separate hype from engineering reality: an NFT is a unique ledger receipt (not a copy-block on images!), and most NFTs point to off-chain files while relying on private-key security!'
  },
  {
    levelId: 8,
    match: ['rule-based programming', 'fundamentally differ'],
    reply: 'In classic code, a human writes explicit `if/else` rules. In Machine Learning, what do you feed the computer so math discovers the rules automatically?'
  },
  {
    levelId: 8,
    match: ['loss function', 'gradient descent'],
    reply: 'Imagine walking blindfolded down Error Mountain! What single number tells you whether your last step moved you closer to the bottom or higher up?'
  },
  {
    levelId: 8,
    match: ['99.8%', '58%', 'test data'],
    reply: 'Acing memorized practice questions while struggling on fresh test questions has a famous ML name!\n\nDid the model learn the general pattern, or memorize training noise?'
  },
  {
    levelId: 8,
    match: ['learning rate', 'way too large'],
    reply: 'Picture trying to step to the bottom of a narrow valley while taking giant 50-meter leaps!\n\nWill giant steps settle peacefully at the bottom, or overshoot right past it?'
  },
  {
    levelId: 9,
    match: ['w₁ = 3', 'w₂ = −1', 'weighted sum'],
    reply: 'Compute each input × weight pair carefully: (3 × 2) = 6 and (−1 × 4) = −4.\n\nAdd those two together, then don’t forget to add the bias b = +1!'
  },
  {
    levelId: 9,
    match: ['non-linear activation', 'relu'],
    reply: 'If you plug a straight line into another straight line, you still only get a straight line!\n\nWhy do deep layers need a bend like ReLU between them?'
  },
  {
    levelId: 9,
    match: ['hidden', 'image-recognition'],
    reply: 'Think of visual building blocks stacking up: raw pixels → simple edges → shapes like ears/wheels → whole objects!\n\nWhat are those middle Hidden layers learning?'
  },
  {
    levelId: 9,
    match: ['backpropagation', 'exact job'],
    reply: 'Forward pass makes a guess and measures the error; backward pass sends credit for that error back through the layers!\n\nWhat does Backpropagation adjust so the network improves next round?'
  },
  {
    levelId: 10,
    match: ['vector embeddings', 'role'],
    reply: 'Picture the Meaning Map from Panel 1: "rocket" and "starship" sit right next to each other, far away from "apple" and "peach"!\n\nHow do embeddings represent token meaning?'
  },
  {
    levelId: 10,
    match: ['rover stopped', 'self-attention', 'it'],
    reply: 'Picture glowing spotlight arcs linking words across the entire sentence simultaneously!\n\nWhich earlier phrase gives the pronoun "it" its meaning here?'
  },
  {
    levelId: 10,
    match: ['hallucination', 'made-up'],
    reply: 'Ask yourself what an LLM is actually optimizing at every single word: querying a guaranteed fact database, or predicting the most statistically plausible next token?'
  },
  {
    levelId: 10,
    match: ['entire cipher', 'single principle'],
    reply: 'Look all the way from Moon 1 (0/1 logic gates) to Moon 10 (AI transformers): every layer builds cleanly on top of the simpler, transparent layers beneath it!'
  }
];

const CS_TOPIC_KB = [
  {
    levelId: 1,
    primary: ['binary', 'bit', 'byte', 'logic gate', 'and gate', 'or gate', 'xor', 'not gate', 'half-adder', 'boolean'],
    secondary: ['0 and 1', 'switches', 'transistor', 'truth table', 'shannon', 'place value'],
    reply: 'Computers speak Binary because electrical circuits can tell OFF (0) from ON (1) with near-100% reliability! Each binary slot moving left doubles its value (1, 2, 4, 8, 16…), so `1011` equals 8 + 0 + 2 + 1 = 11.\n\nWire those bits into Logic Gates and silicon starts making decisions: AND needs both 1, OR needs either 1, XOR outputs 1 when inputs differ, and NOT flips the bit — combine just one XOR and one AND to build a binary Half-Adder!'
  },
  {
    levelId: 2,
    primary: ['cpu', 'assembly', 'fetch', 'decode', 'execute', 'register', 'registers', 'alu', 'program counter'],
    secondary: ['ram', 'opcode', 'von neumann', 'load', 'store', 'clock cycle', 'machine code'],
    reply: 'Every program you run boils down to the CPU’s 3-beat heartbeat: FETCH the next instruction from RAM (tracked by the Program Counter), DECODE its opcode, and EXECUTE it using ultra-fast on-chip Registers and the ALU!\n\nAssembly language gives raw binary instructions readable nicknames like `LOAD`, `ADD`, and `STORE` — mapping 1-to-1 to the exact silicon operations happening billions of times per second!'
  },
  {
    levelId: 3,
    primary: ['python', 'c#', 'c++', 'compiler', 'interpreter', 'abstraction', 'high-level', 'programming language'],
    secondary: ['variable', 'loop', 'function', 'bytecode', 'jit', 'grace hopper', 'syntax'],
    reply: 'Programming languages form an Abstraction Ladder from silicon 0s and 1s up through Assembly, compiled languages (C++, C#), and high-level interpreted languages (Python)! Compilers optimize whole programs upfront for raw speed, while interpreters run code interactively for rapid iteration.\n\nBest part: variables, loops, and functions work the exact same way conceptually across almost every language — learn the logic once and you can jump between languages with ease!'
  },
  {
    levelId: 4,
    primary: ['algorithm', 'sorting', 'bubble sort', 'merge sort', 'quick sort', 'big-o', 'o(n', 'binary search'],
    secondary: ['complexity', 'divide and conquer', 'logarithmic', 'quadratic', 'scaling', 'comparisons'],
    reply: 'An algorithm is a step-by-step recipe, and Big-O tells us how fast its step count grows when input size n gets huge! Bubble Sort compares adjacent neighbors in O(n²), which explodes on large lists, while Merge Sort splits lists in half and zips sorted halves back together in O(n log n).\n\nAnd once a list is sorted, Binary Search cuts the search space in half every step — finding 1 name among 1,000,000 in at most 20 guesses (O(log n))!'
  },
  {
    levelId: 5,
    primary: ['graph', 'graphs', 'pathfinding', 'dijkstra', 'bfs', 'breadth-first', 'nodes', 'edges'],
    secondary: ['shortest path', 'routing', 'gps', 'packets', 'weighted', 'network', 'relaxation'],
    reply: 'Any connected world — city roads, subway maps, or internet routers — can be modeled as a Graph of Nodes (places) and Edges (links)! When every hop costs the same, Breadth-First Search (BFS) ripples outward layer by layer to guarantee the fewest hops.\n\nWhen roads have different travel weights (like traffic jams), Dijkstra’s Algorithm tracks the cheapest total cost to every node and relaxes edges until it locks in the true fastest route!'
  },
  {
    levelId: 6,
    primary: ['encryption', 'cryptography', 'public key', 'private key', 'https', 'asymmetric', 'symmetric', 'cipher'],
    secondary: ['padlock', 'rsa', 'tls', 'aes', 'digital signature', 'plaintext', 'ciphertext', 'diffie'],
    reply: 'Symmetric encryption (like AES) uses one shared secret key at blazing speed, while Asymmetric (Public-Key) cryptography splits the key into a matched pair: an open padlock (Public Key) anyone can lock, and a secret Private Key only you can unlock!\n\nHTTPS combines both: it runs a Public-Key handshake to safely agree on a fresh session key over public Wi-Fi, then switches to fast symmetric encryption to guard your entire visit!'
  },
  {
    levelId: 7,
    primary: ['blockchain', 'cryptocurrency', 'crypto', 'nft', 'nfts', 'hash', 'sha-256', 'proof of work', 'proof of stake'],
    secondary: ['ledger', 'consensus', 'avalanche', 'mining', 'validator', 'fungible', 'off-chain'],
    reply: 'A blockchain is a shared, tamper-evident ledger built from cryptographic hashes: each block embeds the previous block’s hash fingerprint, so changing 1 digit in an old block triggers an avalanche that breaks every link after it! Consensus rules (energy-heavy Proof of Work vs. validator-based Proof of Stake) let independent nodes agree without a central operator.\n\nCryptocurrencies track fungible balances (1 coin = 1 coin), while an NFT is a unique digital receipt on the ledger — usually pointing to an external file, so smart users weigh real trade-offs like off-chain link durability and private-key custody!'
  },
  {
    levelId: 8,
    primary: ['machine learning', 'gradient descent', 'loss function', 'overfitting', 'generalization', 'training data', 'learning rate'],
    secondary: ['features', 'weights', 'test data', 'underfitting', 'bias-variance', 'supervised'],
    reply: 'Machine Learning flips classic coding: instead of hand-writing rules, you feed labeled Training Data and let optimization tune numeric weights! A Loss Function scores how wrong predictions are, and Gradient Descent rolls downhill step by step (sized by the Learning Rate η) to minimize error.\n\nAlways evaluate on unseen Test Data — a model scoring 99% on training examples yet failing on new inputs is Overfitting (memorizing noise instead of learning the real pattern)!'
  },
  {
    levelId: 9,
    primary: ['neural network', 'neuron', 'relu', 'activation', 'backpropagation', 'backprop', 'hidden layer', 'deep learning'],
    secondary: ['weighted sum', 'bias', 'perceptron', 'pixels', 'layers', 'chain rule'],
    reply: 'Each artificial neuron computes a weighted sum of its inputs plus a bias (`w₁x₁ + w₂x₂ + b`), then passes through a non-linear Activation Function like ReLU (`max(0, z)`) so stacked layers can carve curved, complex patterns instead of collapsing into one straight line!\n\nDuring training, a Forward Pass makes a guess and Backpropagation sends error gradients backward through every hidden layer so weights gradually sharpen into edge, shape, and object detectors!'
  },
  {
    levelId: 10,
    primary: ['llm', 'llms', 'transformer', 'self-attention', 'attention', 'token', 'tokens', 'embedding', 'embeddings', 'hallucination', 'chatgpt', 'ai'],
    secondary: ['temperature', 'next-token', 'probability', 'context', 'prompt', 'fact-check'],
    reply: 'Modern Large Language Models slice text into Tokens, place them on a high-dimensional Meaning Map (Vector Embeddings), and use Transformer Self-Attention to shine context beams between related words across your entire prompt — then predict a probability ranking for the very next token!\n\nThat statistical engine makes LLMs extraordinary brainstorming and coding partners, yet it also explains why they can "hallucinate" confident-sounding falsehoods: plausible next tokens are never automatic proof, so always verify key facts!'
  }
];

function findBestCSTopicReply(prompt, activeLevelId) {
  const lower = String(prompt || '').toLowerCase();
  let best = null;
  let bestScore = 0;

  for (let i = 0; i < CS_TOPIC_KB.length; i += 1) {
    const entry = CS_TOPIC_KB[i];
    let primaryHits = 0;
    let secondaryHits = 0;

    for (let j = 0; j < entry.primary.length; j += 1) {
      if (lower.indexOf(entry.primary[j]) !== -1) primaryHits += 1;
    }
    for (let j = 0; j < entry.secondary.length; j += 1) {
      if (lower.indexOf(entry.secondary[j]) !== -1) secondaryHits += 1;
    }

    if (primaryHits === 0 && secondaryHits === 0) continue;

    let score = primaryHits * 4 + secondaryHits * 1.5;
    if (activeLevelId && entry.levelId === activeLevelId) score += 1.25;

    if (score > bestScore) {
      bestScore = score;
      best = { reply: entry.reply, levelId: entry.levelId, primaryHits };
    }
  }
  return best;
}

function adaptReplyForGrade(baseReply, gradeLevel, levelId) {
  const band = getBand(gradeLevel);
  const level = levelId ? getCSLevelById(levelId) : null;
  if (gradeLevel === 'explorer' && level) {
    const parts = baseReply.split('\n\n');
    return `${parts[0]}\n\nReal-world spark: ${level.realWorld}`;
  }
  if (gradeLevel === 'scholar' && level && level.gradeBriefs && level.gradeBriefs.scholar) {
    const parts = baseReply.split('\n\n');
    return `${parts[0]}\n\n${band.opener} ${level.gradeBriefs.scholar}`;
  }
  return baseReply;
}

function buildCSQuizHint(prompt, context) {
  const activeLevelId = Number(context.levelId) || 0;
  const combined = `${prompt || ''} ${context.quizQuestion || ''}`.toLowerCase();
  const askedDirectAnswer = /\b(just tell me|give me the answer|what is the answer|which letter|which option|a b or c|tell me which one)\b/.test(
    String(prompt || '').toLowerCase()
  );

  let nudge = null;
  for (let i = 0; i < CS_QUIZ_NUDGE_RULES.length; i += 1) {
    const rule = CS_QUIZ_NUDGE_RULES[i];
    if (activeLevelId && rule.levelId !== activeLevelId) continue;
    let matched = false;
    for (let j = 0; j < rule.match.length; j += 1) {
      if (combined.indexOf(rule.match[j]) !== -1) {
        matched = true;
        break;
      }
    }
    if (matched) {
      nudge = rule.reply;
      break;
    }
  }

  if (!nudge) {
    nudge = CS_QUIZ_FALLBACK[activeLevelId] ||
      'Zoom out to the core architecture first: what input goes in, what rule or layer transforms it, and what comes out?\n\nEliminate any choice that breaks that core mechanism — which option clicks now?';
  }

  if (askedDirectAnswer) {
    const firstPara = nudge.split('\n\n')[0];
    return `I won’t spoil your lightbulb moment by handing over the letter — you’re one clue away! Here is the key conceptual nudge:\n\n${firstPara}`;
  }
  return nudge;
}

function buildArchitectureDecodeReply(prompt, context) {
  const activeLevelId = Number(context.levelId) || 0;
  const level = activeLevelId ? getCSLevelById(activeLevelId) : null;
  const topicMatch = findBestCSTopicReply(prompt, activeLevelId);
  if (topicMatch) {
    return adaptReplyForGrade(topicMatch.reply, context.gradeLevel, topicMatch.levelId);
  }
  if (level && level.formula) {
    return `Core Architecture for Module ${level.id} (${level.title}): ${level.formula.eq}. ${level.formula.plain}\n\nWhat-If insight: ${level.formula.whatIf}`;
  }
  return 'Every breakthrough in Computer Science stacks clean layers on top of simple, inspectable rules — from 0/1 logic gates and CPU cycles up to sorting algorithms, cryptography, neural networks, and modern LLMs!\n\nAsk me about any Module in CIPHER to decode its core architecture.';
}

function countTotalStars(stars) {
  if (!stars || typeof stars !== 'object') return 0;
  return Object.values(stars).reduce((acc, v) => acc + (Number(v) || 0), 0);
}

export function getCSOfflineNovaReply(userText, context = {}) {
  const cleanPrompt = String(userText || '').trim();
  const lower = cleanPrompt.toLowerCase();
  const levelId = Number(context.levelId) || 0;
  const stage = Number(context.stage) || 0;
  const gradeLevel = context.gradeLevel || 'navigator';
  const band = getBand(gradeLevel);
  const level = levelId ? getCSLevelById(levelId) : null;

  // 1. Stage 3 Quiz Mode: Strictly spoiler-free Socratic nudges!
  if (stage === 3) {
    return buildCSQuizHint(cleanPrompt, context);
  }

  // 2. Stage 2 Live 3D Tech Lab Coaching
  const asksLabHelp = /\b(hint|stuck|help|mission|slider|how do i|what do i|beat|complete|target|star|lab|scene|try|next)\b/.test(lower);
  if (stage === 2 && levelId && CS_LAB_COACH[levelId] && (asksLabHelp || cleanPrompt.length < 18)) {
    const liveNote = context.labState ? `Checking your live 3D Tech Lab (${context.labState}): ` : '';
    const parts = CS_LAB_COACH[levelId].split('\n\n');
    return `${liveNote}${parts[0]}\n\n${parts[1] || 'Tweak one parameter at a time and watch how the architecture responds!'}`;
  }

  // 3. Core Architecture / Cipher Codex Decoding
  if (/\b(core architecture|codex|decode|what if|components|formula|key components)\b/.test(lower)) {
    return buildArchitectureDecodeReply(cleanPrompt, context);
  }

  // 4. High-Confidence Primary CS Topic Match
  const topicMatch = findBestCSTopicReply(cleanPrompt, levelId);
  const explicitStudyAsk = /\b(study tip|study tips|how do i study|practice|learn faster|remember)\b/.test(lower);
  if (topicMatch && topicMatch.primaryHits > 0 && !explicitStudyAsk) {
    return adaptReplyForGrade(topicMatch.reply, gradeLevel, topicMatch.levelId);
  }

  // 5. Grade-Adapted Learning & Computing Intuition Coaching
  if (/\b(study tip|study tips|how do i study|confus[a-z]*|memoriz[a-z]*|study|homework|stuck on code|understand cs|learn coding)\b/.test(lower)) {
    return band.study;
  }

  // 6. Secondary Topic Matching across all 10 CS Modules
  if (topicMatch) {
    return adaptReplyForGrade(topicMatch.reply, gradeLevel, topicMatch.levelId);
  }

  // 7. Warm Greetings / Thanks / Who is Coach Nova
  if (/^(hi|hey|hello|yo|sup|good morning|good evening|thanks|thank you|thx)\b/.test(lower) || /\bwho are you\b/.test(lower)) {
    const earned = countTotalStars(context.stars);
    const starNote = earned > 0
      ? `You’ve already charted ${earned} stars across CIPHER — awesome momentum!`
      : 'Ready to peek under the hood of silicon, code, cryptography, and AI together!';
    const invite = level
      ? `Want an intuitive breakdown for Module ${level.id} (${level.title}), or a live walkthrough of its 3D Tech Lab?`
      : 'Ask me about binary logic gates, Assembly & CPUs, Python vs. C#, sorting algorithms, Dijkstra pathfinding, public-key encryption, blockchains & NFTs, machine learning, neural networks, or how LLMs work!';
    return `Hey! I’m Coach Nova, your Computer Science & Logic guide. ${starNote}\n\n${invite}`;
  }

  // 8. Context-Aware Active Module Fallback
  if (level) {
    if (stage === 2 && CS_LAB_COACH[level.id]) {
      const livePrefix = context.labState ? `Right now your 3D Tech Lab reads ${context.labState}. ` : '';
      return `${livePrefix}${CS_LAB_COACH[level.id]}`;
    }
    const brief = (level.gradeBriefs && level.gradeBriefs[gradeLevel]) || level.formula.plain;
    return `${band.opener} In Module ${level.id} (${level.title}), ${brief}\n\nWatch out for a common myth too — ${level.commonTrap.truth} ${band.nudge}`;
  }

  // 9. Global Grade-Aware Fallback
  const goalLine = context.goal
    ? `We’re building awesome momentum toward your goal ("${context.goal}")!`
    : 'Computer Science is all about stacking simple, clear ideas into extraordinary tools — never mysterious magic!';
  return `${goalLine} Ask me about any Module in CIPHER — from binary switches and CPU cycles to Python/C#, sorting speed, graph routing, public-key secrets, blockchains, neural networks, or modern AI.\n\n${band.nudge}`;
}
