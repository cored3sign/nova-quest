/**
 * EQUINOX — Algebra & Functions Grade-Band Extensions
 * - ALGEBRA_SCHOLAR_EXTENSIONS: Optional 5th analytical synthesis question per Moon (1..10)
 *   for Scholar (Grades 11–12) learners.
 * - ALGEBRA_EXPLORER_TIPS: Warm, story-first framing tips for Explorer (Grades 5–6) learners.
 */

export const ALGEBRA_SCHOLAR_EXTENSIONS = {
  1: {
    id: 'alg-s1',
    q: 'SCHOLAR SYNTHESIS: Consider the literal equation a·x + b = c·x + d solved for x, yielding x = (d − b) / (a − c). What structural condition on the parameters makes the equation have NO solution versus INFINITELY MANY solutions?',
    opts: [
      'When a = c and b ≠ d there is no solution (contradiction); when a = c and b = d there are infinitely many solutions (identity)',
      'When a = 0 and c = 0 there is always one unique solution x = 1',
      'When b = d and a ≠ c there are infinitely many solutions'
    ],
    ans: 0,
    hint: 'Watch the denominator (a − c)! When a = c, the variable terms cancel completely, leaving the bare statement b = d.',
    exp: 'Clean structural insight! Dividing by (a − c) requires a ≠ c; when a = c, both sides have identical x-weights, so equality depends purely on whether b = d (always true) or b ≠ d (impossible).',
    scholar: true
  },
  2: {
    id: 'alg-s2',
    q: 'SCHOLAR SYNTHESIS: Two non-vertical lines have slopes m₁ and m₂. If the second line is rotated exactly 90° counterclockwise around the origin from the first (turning rise Δy and run Δx into rise Δx and run −Δy), what algebraic relation connects their slopes?',
    opts: [
      'm₁ · m₂ = 1 (they are exact reciprocals with the same sign)',
      'm₁ · m₂ = −1 (they are negative reciprocals)',
      'm₁ + m₂ = 0 (they are exact opposites)'
    ],
    ans: 1,
    hint: 'Start with slope m₁ = Δy / Δx, then compute the rotated slope m₂ = −Δx / Δy and multiply m₁ · m₂!',
    exp: 'Geometric proof in one line! Rotating a slope triangle by 90° swaps rise and run while flipping one sign, so m₂ = −1/m₁ and m₁ · m₂ = −1.',
    scholar: true
  },
  3: {
    id: 'alg-s3',
    q: 'SCHOLAR SYNTHESIS: Write a 2×2 linear system in matrix form [a b; c d][x; y] = [e; f]. When the determinant (ad − bc) equals zero, what happens geometrically to the two lines?',
    opts: [
      'They must cross at the origin (0, 0)',
      'They are either parallel (no solution) or identical (infinitely many solutions), because their slopes match',
      'They intersect at a perfect 90° right angle'
    ],
    ans: 1,
    hint: 'Rearrange ad − bc = 0 into a/b = c/d — notice that −a/b and −c/d are the exact slopes of the two lines!',
    exp: 'Linear algebra bridge unlocked! Zero determinant means the two row vectors are linearly dependent — geometrically, identical slopes with either zero or infinite intersections.',
    scholar: true
  },
  4: {
    id: 'alg-s4',
    q: 'SCHOLAR SYNTHESIS: In linear programming, a convex feasible Safe Zone is bounded by linear inequalities, and you want to maximize a linear objective P = 4x + 7y. Where is the maximum guaranteed to occur?',
    opts: [
      'Always at the exact geometric center of the shaded polygon',
      'At one of the corner vertices (or along an entire boundary edge connecting two optimal vertices)',
      'Strictly outside the feasible region where both constraints fail'
    ],
    ans: 1,
    hint: 'Slide a parallel contour line 4x + 7y = C upward until the very last moment it touches the shaded polygon!',
    exp: 'Fundamental Theorem of Linear Programming! Sliding a straight profit contour across a flat-sided convex region always exits at a vertex (or an entire edge if the contour matches that edge’s slope).',
    scholar: true
  },
  5: {
    id: 'alg-s5',
    q: 'SCHOLAR SYNTHESIS: Suppose f(x) = 3x − 2 and g(x) = x². Compare the composed machines f(g(x)) and g(f(x)). Does function composition commute in general?',
    opts: [
      'Yes — f(g(x)) and g(f(x)) always produce identical outputs for every x',
      'No — f(g(x)) = 3x² − 2 while g(f(x)) = (3x − 2)² = 9x² − 12x + 4, so the order of machines matters',
      'Only when x is a negative integer'
    ],
    ans: 1,
    hint: 'Test a single input like x = 2 through both pipelines: first square then triple-minus-2, versus first triple-minus-2 then square!',
    exp: 'Composition order matters! Just like putting on socks then shoes differs from shoes then socks, f(g(x)) and g(f(x)) are usually distinct functions (except for special pairs like inverses).',
    scholar: true
  },
  6: {
    id: 'alg-s6',
    q: 'SCHOLAR SYNTHESIS: Complete the square on general standard form y = ax² + bx + c (with a ≠ 0) to locate its exact vertex x-coordinate. Why does the vertex always sit at x = −b / (2a)?',
    opts: [
      'Because factoring out a gives a[(x + b/2a)² − (b² − 4ac)/4a²], which hits its turning point when the squared term equals zero',
      'Because b is always the y-intercept of the parabola',
      'Because the quadratic crosses the x-axis at −b/(2a)'
    ],
    ans: 0,
    hint: 'A real square (x + b/2a)² can never be negative — so its extreme value occurs right when the inside equals 0!',
    exp: 'Elegance of completing the square! Every quadratic shifts its turning point to x = −b/(2a), which is also the exact midpoint of its two roots (−b ± √Δ)/(2a).',
    scholar: true
  },
  7: {
    id: 'alg-s7',
    q: 'SCHOLAR SYNTHESIS: By Vieta’s formulas, if a monic quadratic x² + bx + c = 0 has roots r₁ and r₂, how do the sum (r₁ + r₂) and product (r₁ · r₂) relate directly to coefficients b and c?',
    opts: [
      'r₁ + r₂ = b and r₁ · r₂ = −c',
      'r₁ + r₂ = −b and r₁ · r₂ = c',
      'r₁ + r₂ = c and r₁ · r₂ = b'
    ],
    ans: 1,
    hint: 'Expand (x − r₁)(x − r₂) = x² − (r₁ + r₂)x + r₁r₂ and match each coefficient term by term!',
    exp: 'Vieta’s symmetry nailed! Expanding (x − r₁)(x − r₂) proves instantly that the middle coefficient is −(sum of roots) and the constant term is (product of roots) — even when roots are complex!',
    scholar: true
  },
  8: {
    id: 'alg-s8',
    q: 'SCHOLAR SYNTHESIS: As compounding frequency n grows toward infinity for a 100% nominal annual rate, the growth multiplier (1 + 1/n)^n approaches Euler’s constant e ≈ 2.71828. What makes y = e^x uniquely special in mathematics?',
    opts: [
      'Its instantaneous rate of change (slope) at every single point x equals its own height e^x',
      'It is the only exponential curve that eventually turns downward',
      'It crosses the y-axis at y = e instead of y = 1'
    ],
    ans: 0,
    hint: 'Think about why continuous growth uses base e: at any height y = e^x, how fast is it growing right at that instant?',
    exp: 'Calculus-ready insight! Base e is nature’s native exponential because the slope of y = e^x at every point is literally equal to y itself — proportional growth with proportionality constant 1.',
    scholar: true
  },
  9: {
    id: 'alg-s9',
    q: 'SCHOLAR SYNTHESIS: Using logarithm laws, rewrite log_b(M · N) and explain WHY logarithms turned daunting 17th-century astronomy multiplications into effortless additions.',
    opts: [
      'log_b(M · N) = log_b(M) · log_b(N), multiplying exponents directly',
      'log_b(M · N) = log_b(M) + log_b(N), because multiplying powers with the same base adds their exponents',
      'log_b(M · N) = log_b(M) − log_b(N), subtracting the larger exponent'
    ],
    ans: 1,
    hint: 'Write M = b^p and N = b^q, then multiply M · N = b^(p+q) — what is the exponent of the product?',
    exp: 'The product-to-sum miracle! Because b^p · b^q = b^(p+q), taking log_b turns giant multiplications into simple addition — the invention that Kepler said "doubled the life of astronomers."',
    scholar: true
  },
  10: {
    id: 'alg-s10',
    q: 'SCHOLAR SYNTHESIS: Compare the horizontal transformation f(2x − 6) with f(2(x − 3)). How far and in which direction does the graph of f(x) actually shift after compressing horizontally by ½?',
    opts: [
      'Right by 6 units, because −6 appears inside the parentheses',
      'Right by 3 units, because factoring out the horizontal scale gives 2(x − 3), setting the zero-shift at x = 3',
      'Left by 3 units, because multiplying by 2 flips the horizontal direction'
    ],
    ans: 1,
    hint: 'Ask which value of x makes the inside expression (2x − 6) equal to 0 — that x is where the parent’s origin lands!',
    exp: 'Master transformation precision! Always factor the horizontal coefficient inside f(b(x − h)): 2x − 6 = 2(x − 3) compresses width by ½ and shifts the anchor right by 3 units, not 6.',
    scholar: true
  }
};

export const ALGEBRA_EXPLORER_TIPS = {
  1: 'Picture a glowing cosmic seesaw with mystery x-crates on one side and star-stones on the other — keep both sides fair and the answer pops right out!',
  2: 'Imagine walking up or down a glowing skateboard ramp: count how far you step across (Run) and how high you climb (Rise)!',
  3: 'Picture two starships flying straight tracks across a map — the glowing spot where their beams cross is the secret coordinate they both share!',
  4: 'Think of inequalities like a force-field Safe Zone around a spaceship: any dot inside the glowing shield passes all the safety rules!',
  5: 'Imagine a friendly candy machine where every button you press gives one reliable snack — never two random snacks from the same button!',
  6: 'Picture tossing a glowing basketball through the air: its graceful rainbow curve is a parabola with a super-symmetric peak right in the middle!',
  7: 'Think of roots as the exact takeoff and landing pads where a rainbow arch touches the ground — factoring unlocks both spots like a pair of keys!',
  8: 'Imagine folding a magical glowing sheet in half over and over — multiplying by 2 each time starts tiny and then blasts off like a rocket!',
  9: 'Think of a logarithm as an exponent detective asking one friendly question: "How many times did we multiply the base to get here?"',
  10: 'Picture yourself in a Curve Sculpting Studio with three magic dials — glide left/right, lift up/down, and stretch or flip any shape you want!'
};
