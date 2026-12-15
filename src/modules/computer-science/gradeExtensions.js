/**
 * CIPHER — Computer Science & Logic Grade-Band Extensions
 * - CS_SCHOLAR_EXTENSIONS: Optional 5th analytical synthesis question per Module (1..10)
 *   for Scholar (Grades 11–12) learners.
 * - CS_EXPLORER_TIPS: Warm, story-first framing tips for Explorer (Grades 5–6) learners.
 */

export const CS_SCHOLAR_EXTENSIONS = {
  1: {
    id: 'cs-s1',
    q: 'SCHOLAR SYNTHESIS: Why is the NAND gate called "functionally complete" in digital circuit engineering?',
    opts: [
      'Because any Boolean logic gate (NOT, AND, OR, XOR) — and therefore any digital circuit — can be constructed exclusively out of NAND gates',
      'Because NAND gates consume zero electrical power',
      'Because NAND gates store decimal numbers without binary conversion'
    ],
    ans: 0,
    hint: 'Try wiring both inputs of a NAND gate together (NAND(A, A) = NOT A), then invert a NAND output to get AND — apply De Morgan’s Law for OR!',
    exp: 'Universal silicon elegance! Because NOT, AND, and OR can all be built purely from NAND gates, chip fabs can manufacture entire processors from one uniform transistor layout.',
    scholar: true
  },
  2: {
    id: 'cs-s2',
    q: 'SCHOLAR SYNTHESIS: In a classic Von Neumann architecture, instructions and data share the same memory bus. What bottleneck does this create, and how do modern CPUs mitigate it?',
    opts: [
      'The Von Neumann bottleneck: the CPU frequently stalls waiting on slower RAM fetches, mitigated using multi-level on-chip caches (L1/L2/L3) and instruction pipelining',
      'The CPU runs too slowly to read RAM, so modern computers removed RAM entirely',
      'Registers overflow whenever two integers are added'
    ],
    ans: 0,
    hint: 'Compare a 3+ GHz processor core against the much higher latency of external main RAM!',
    exp: 'Hardware architecture clarity! Multi-level on-chip caches keep frequently used instructions and data nanoseconds away, hiding main-memory latency.',
    scholar: true
  },
  3: {
    id: 'cs-s3',
    q: 'SCHOLAR SYNTHESIS: C# compiles to Intermediate Language (IL) executed by a Just-In-Time (JIT) runtime, whereas C++ compiles Ahead-Of-Time (AOT) directly to native machine code. What key advantage does JIT compilation offer?',
    opts: [
      'The runtime can optimize hot code paths dynamically for the exact host CPU while maintaining cross-platform bytecode portability and managed memory safety',
      'JIT removes the need for a CPU entirely',
      'C++ cannot run on modern operating systems'
    ],
    ans: 0,
    hint: 'Think of why languages like C# and Java ship portable intermediate bytecode that compiles to native instructions on the target machine!',
    exp: 'Runtime design mastery! AOT maximizes predictable startup and bare-metal control, while JIT runtimes trade a tiny warmup cost for portability, garbage collection, and runtime-guided optimization.',
    scholar: true
  },
  4: {
    id: 'cs-s4',
    q: 'SCHOLAR SYNTHESIS: Merge Sort satisfies the recurrence T(n) = 2T(n/2) + O(n). Why can NO general comparison-based sorting algorithm beat Ω(n log n) in the worst case?',
    opts: [
      'Because n items have n! possible orderings, and a binary decision tree of comparisons needs height at least log₂(n!) = Ω(n log n) to distinguish them all',
      'Because computers can only compare two numbers per second',
      'Because O(n²) is always smaller than O(n log n)'
    ],
    ans: 0,
    hint: 'Each yes/no comparison splits the remaining possible permutations at most in half — how many halvings does it take to narrow n! permutations down to 1?',
    exp: 'Information-theoretic lower bound! By Stirling’s approximation, log₂(n!) ≈ n log₂ n − 1.44n, proving Merge Sort is asymptotically optimal among comparison sorts.',
    scholar: true
  },
  5: {
    id: 'cs-s5',
    q: 'SCHOLAR SYNTHESIS: Why can standard Dijkstra’s algorithm fail to find the true shortest path if a graph contains NEGATIVE edge weights?',
    opts: [
      'Because Dijkstra greedily locks in the closest unvisited node assuming future edges can only increase total path cost — a later negative edge can unexpectedly undercut an already-settled node',
      'Because computers cannot subtract negative integers',
      'Because negative weights turn graphs into sorted arrays'
    ],
    ans: 0,
    hint: 'Once Dijkstra marks node X as "settled," it never revisits X — what if a longer path later hits a −100 edge leading into X?',
    exp: 'Algorithmic rigor! Dijkstra’s greedy invariant depends on non-negative weights; graphs with negative edges require Bellman-Ford (which also detects negative cycles).',
    scholar: true
  },
  6: {
    id: 'cs-s6',
    q: 'SCHOLAR SYNTHESIS: RSA public-key security relies on a mathematical "trapdoor" asymmetry. Which computational pair creates that trapdoor?',
    opts: [
      'Multiplying two giant prime numbers p · q is effortless, whereas factoring their product N = p · q back into p and q is computationally infeasible for classical computers',
      'Adding two numbers is slower than multiplying them',
      'Sorting a list takes longer than encrypting it'
    ],
    ans: 0,
    hint: 'Think of an easy forward direction (one multiplication) versus a brutally hard reverse direction (breaking a 600-digit number back into its two secret prime factors)!',
    exp: 'Trapdoor mathematics! That exponential gap between multiplying primes and factoring their product underpins RSA — while modern TLS increasingly pairs it with Elliptic Curve Cryptography (ECC) for smaller keys.',
    scholar: true
  },
  7: {
    id: 'cs-s7',
    q: 'SCHOLAR SYNTHESIS: When deciding whether a real-world system should use a public blockchain versus a standard database, what is the clearest engineering criterion?',
    opts: [
      'Use a blockchain only when multiple mutually untrusting parties need a shared, tamper-evident ledger without a single trusted operator — otherwise a standard database is faster, cheaper, and simpler',
      'Always use a blockchain for every app because blockchains are always faster than SQL databases',
      'Never use cryptographic hashes inside traditional software'
    ],
    ans: 0,
    hint: 'Ask the core architecture question: is there already a single trusted operator, or do independent parties need shared verification without a central referee?',
    exp: 'Senior systems judgment! Blockchains trade throughput and simplicity for decentralized trust; knowing when NOT to use a blockchain is just as important as knowing how hash chains work.',
    scholar: true
  },
  8: {
    id: 'cs-s8',
    q: 'SCHOLAR SYNTHESIS: In the bias-variance trade-off, how do underfitting and overfitting map to model error on unseen data?',
    opts: [
      'Underfitting has high bias (too simple to capture the real trend); overfitting has high variance (so overly flexible that it fits random noise in the training sample)',
      'Underfitting has high variance, and overfitting has zero training error because it ignores the training data',
      'Bias and variance only exist when training data has zero noise'
    ],
    ans: 0,
    hint: 'Picture a rigid straight line missing a curved trend (high bias) versus a wild degree-20 wiggle chasing every noisy dot (high variance)!',
    exp: 'Statistical learning cornerstone! Regularization, cross-validation, and diverse training data help models hit the sweet spot between high bias and high variance.',
    scholar: true
  },
  9: {
    id: 'cs-s9',
    q: 'SCHOLAR SYNTHESIS: Backpropagation computes ∂Loss/∂w for early layers by multiplying local derivatives backward via the Chain Rule. Why did replacing sigmoid activations with ReLU help train much deeper networks?',
    opts: [
      'Sigmoid derivatives shrink near 0 for large inputs (causing vanishing gradients across many layers), whereas ReLU keeps a constant derivative of 1 for positive activations',
      'ReLU eliminates the need for weights and biases completely',
      'Sigmoid cannot output numbers between 0 and 1'
    ],
    ans: 0,
    hint: 'Multiply 0.2 × 0.2 × 0.2 twenty times in a row — how much error signal reaches Layer 1 compared to multiplying by 1?',
    exp: 'Deep learning breakthrough! Keeping gradients healthy via ReLU (plus residual skip connections and normalization) unlocked networks hundreds of layers deep.',
    scholar: true
  },
  10: {
    id: 'cs-s10',
    q: 'SCHOLAR SYNTHESIS: In Transformer scaled dot-product attention, Attention(Q, K, V) = softmax((QKᵀ) / √d_k) V, why do we divide the dot products by √d_k before applying softmax?',
    opts: [
      'To keep dot-product magnitudes from growing too large in high dimensions, which would push softmax into near-zero-gradient saturation zones and stall learning',
      'To randomly erase half of the user’s prompt tokens',
      'Because computers cannot compute dot products without division'
    ],
    ans: 0,
    hint: 'When vector dimension d_k is large, Q · K has variance proportional to d_k — what happens to softmax when one logit is +50 and the rest are 0?',
    exp: 'Transformer mastery! Scaling by 1/√d_k stabilizes variance so softmax stays smooth and gradients flow cleanly during training — a tiny factor that powers giant modern models.',
    scholar: true
  }
};

export const CS_EXPLORER_TIPS = {
  1: 'Picture binary like a row of glowing light switches (8, 4, 2, 1) — flip the right switches ON to build any number, and let AND/OR/XOR gates act like tiny rule-keepers!',
  2: 'Imagine the CPU as a super-fast chef repeating a 3-beat dance: Fetch the next recipe card, Decode what it says, and Execute it right on the workbench!',
  3: 'Think of programming languages like a tall ladder: 0s and 1s sit at the bottom, while friendly languages like Python and C# sit near the top using variables, loops, and functions!',
  4: 'Picture sorting a messy deck of glowing cards: swapping neighbors one by one takes forever on big decks, while splitting the deck in half and zipping it back is lightning fast!',
  5: 'Imagine cities as glowing stars and roads as laser bridges — BFS spreads out like pond ripples, while Dijkstra always picks the lowest-cost trail around traffic!',
  6: 'Think of a Public Key like an open padlock you hand to anyone — they can snap a secret box shut for you, and ONLY your hidden Private Key can unlock it!',
  7: 'Picture a blockchain like a shared notebook where every page stamps a secret fingerprint of the page before it — change one old word and the whole chain flashes red!',
  8: 'Imagine teaching a robot by letting it roll a glowing marble down "Error Mountain" — every step downhill makes its guesses smarter, as long as it learns the real pattern instead of memorizing!',
  9: 'Picture a Neural Network as a team of glowing light-bulb detectives stacked in rows: the first row spots tiny edges, and later rows team up to recognize whole shapes!',
  10: 'Imagine an AI chatbot slicing sentences into word-puzzle Tokens, shining Attention spotlights between related words, and guessing the most likely next word — super helpful, yet always worth double-checking!'
};
