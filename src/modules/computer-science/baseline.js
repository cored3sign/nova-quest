/**
 * CIPHER — Computer Science & Logic Baseline Star Chart Calibration (6 diagnostic questions across Worlds 1–4)
 * Probes foundational computing intuition from binary & algorithms to cryptography & modern AI
 * so learners start right at their true edge.
 */

export const CS_BASELINE = [
  {
    id: 'cs-b1',
    world: 1,
    levelId: 1,
    minGrade: 'explorer',
    topic: 'Binary & Logic Gates',
    q: 'Using binary place values (8, 4, 2, 1), what decimal number does the 4-bit pattern 1101 represent?',
    opts: [
      '13, because 8 + 4 + 0 + 1 = 13',
      '11, because 8 + 2 + 1 = 11',
      '9, because 8 + 1 = 9'
    ],
    ans: 0,
    tip: 'Add every place value whose switch is ON (1): 8 + 4 + 1 = 13!'
  },
  {
    id: 'cs-b2',
    world: 1,
    levelId: 2,
    minGrade: 'voyager',
    topic: 'Assembly & The CPU Cycle',
    q: 'A CPU repeats the same three core steps billions of times each second to run any program. What is that cycle?',
    opts: [
      'Compile → Upload → Restart',
      'Fetch → Decode → Execute',
      'Encrypt → Hash → Broadcast'
    ],
    ans: 1,
    tip: 'First FETCH the instruction from RAM, then DECODE what opcode it asks for, then EXECUTE it in silicon!'
  },
  {
    id: 'cs-b3',
    world: 2,
    levelId: 4,
    minGrade: 'voyager',
    topic: 'Algorithms & Big-O Scaling',
    q: 'Bubble Sort takes O(n²) steps while Merge Sort takes O(n log n) steps. What happens when your list grows from 1,000 songs to 1,000,000 songs?',
    opts: [
      'Bubble Sort and Merge Sort still take almost the exact same time',
      'Merge Sort stays vastly faster because splitting lists in half keeps its work near O(n log n) while O(n²) explodes',
      'Bubble Sort becomes faster because it has simpler code'
    ],
    ans: 1,
    tip: 'Smart divide-and-conquer scaling (O(n log n)) crushes quadratic O(n²) growth as n gets large!'
  },
  {
    id: 'cs-b4',
    world: 2,
    levelId: 5,
    minGrade: 'navigator',
    topic: 'Graphs & Shortest Paths',
    q: 'On a weighted road network, a direct 1-hop street has heavy traffic (20 min), while a 3-hop bypass takes 4 + 5 + 4 = 13 min. Which route does Dijkstra’s algorithm select?',
    opts: [
      'The direct 1-hop street (20 min) because it has fewer intersections',
      'The 3-hop bypass (13 min) because Dijkstra minimizes total edge weight rather than hop count',
      'Neither — Dijkstra only works on straight lines'
    ],
    ans: 1,
    tip: 'BFS minimizes hop count on unweighted maps, whereas Dijkstra minimizes total travel cost on weighted graphs!'
  },
  {
    id: 'cs-b5',
    world: 3,
    levelId: 6,
    minGrade: 'navigator',
    topic: 'Public-Key Cryptography & Ledgers',
    q: 'In asymmetric (Public-Key) cryptography, Sam shares his Public Key openly online. If Maya encrypts a secret note with Sam’s Public Key, who can decrypt it?',
    opts: [
      'Anyone who also has Sam’s Public Key',
      'Only Sam, using his closely guarded matching Private Key',
      'Only Maya, using her browser history'
    ],
    ans: 1,
    tip: 'Picture a Public Key as an open padlock anyone can snap shut — only the owner’s Private Key can unlock it!'
  },
  {
    id: 'cs-b6',
    world: 4,
    levelId: 10,
    minGrade: 'scholar',
    topic: 'Machine Learning & Modern LLMs',
    q: 'Why can a Large Language Model (LLM) write a clear, confident paragraph that still contains a made-up historical quote or false citation ("hallucination")?',
    opts: [
      'Because LLMs predict statistically likely next tokens from learned patterns rather than querying a guaranteed truth database',
      'Because LLMs are unable to process English punctuation',
      'Because neural networks cannot use Transformer attention on history topics'
    ],
    ans: 0,
    tip: 'LLMs excel at language patterns via next-token probability prediction — always verify critical facts with trusted sources!'
  }
];
