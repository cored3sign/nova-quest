/**
 * FOUNDATION — Engineering & Architecture Grade-Band Extensions
 * - ENG_SCHOLAR_EXTENSIONS: Optional 5th analytical synthesis question per Build (1..10)
 *   for Scholar (Grades 11–12) learners.
 * - ENG_EXPLORER_TIPS: Warm, story-first framing tips for Explorer (Grades 5–6) learners.
 */

export const ENG_SCHOLAR_EXTENSIONS = {
  1: {
    id: 'eng-s1',
    q: 'SCHOLAR SYNTHESIS: Why must a slender steel column under pure compression be checked against Euler buckling even when its axial stress σ = F / A is well below yield strength?',
    opts: [
      'Because slender compression members can suddenly bow sideways and collapse elastically at a critical load P_cr = π²EI / (KL)² far below material crushing strength',
      'Because steel has zero compressive strength at room temperature',
      'Because tension cables buckle more easily than slender columns'
    ],
    ans: 0,
    hint: 'Push straight down on a long plastic ruler — does it crush into dust first, or snap sideways?',
    exp: 'Structural mechanics rigor! Buckling depends on stiffness (E), cross-section moment of inertia (I), and effective length squared (KL)² — making bracing essential in tall truss columns.',
    scholar: true
  },
  2: {
    id: 'eng-s2',
    q: 'SCHOLAR SYNTHESIS: What special curve matches an inverted hanging chain so that an arch carrying only its own uniform weight experiences ZERO bending moment?',
    opts: [
      'A catenary curve — flipping pure tension in a hanging chain upside down yields pure axial compression everywhere along the arch',
      'A sharp triangle with 90-degree corners',
      'A flat horizontal line'
    ],
    ans: 0,
    hint: 'Hang a loose necklace by both ends — its natural curve has zero bending; flip it upside down mathematically!',
    exp: 'Robert Hooke’s 1675 insight ("as hangs the flexible chain, so stands the inverted arch") still shapes icons like the St. Louis Gateway Arch.',
    scholar: true
  },
  3: {
    id: 'eng-s3',
    q: 'SCHOLAR SYNTHESIS: A human forearm lifting a dumbbell acts as a third-class lever (effort muscle pulls between the elbow fulcrum and the hand load). Why did evolution favor this seemingly low-MA design?',
    opts: [
      'Because MA < 1 trades higher muscle force for much greater hand speed and range of motion from a tiny muscle contraction',
      'Because third-class levers create free energy',
      'Because elbows cannot pivot in tension'
    ],
    ans: 0,
    hint: 'A bicep only shortens by a few centimeters, yet your hand swings across half a meter rapidly!',
    exp: 'Biomechanics elegance! Not every lever wants MA > 1 — sometimes maximizing speed and reach at the tip is the smarter design trade-off.',
    scholar: true
  },
  4: {
    id: 'eng-s4',
    q: 'SCHOLAR SYNTHESIS: Why do wind turbines place a high-ratio gearbox (often ~1:90 step-up) between the slow-spinning rotor blades and the electrical generator?',
    opts: [
      'Because huge blades turn slowly (~15 RPM) with massive torque, whereas compact electrical generators work far more efficiently at ~1,200–1,800 RPM',
      'To slow the generator down to 1 rotation per hour',
      'Because gearboxes increase wind speed directly'
    ],
    ans: 0,
    hint: 'Think of converting colossal low-speed torque into high-speed spin at constant power P = τ · ω!',
    exp: 'Drivetrain engineering! Stepping speed UP lowers torque proportionally, letting wind farms use dramatically smaller, lighter generators.',
    scholar: true
  },
  5: {
    id: 'eng-s5',
    q: 'SCHOLAR SYNTHESIS: In solar-heavy electrical grids, what creates the famous "duck curve" challenge for grid operators around sunset?',
    opts: [
      'Solar generation plunges rapidly just as evening home demand climbs, forcing steep ramping of battery storage or flexible dispatchable generators',
      'Solar panels output twice as much power after midnight',
      'Batteries lose all capacity during sunny noon hours'
    ],
    ans: 0,
    hint: 'Trace Solar Output minus Demand between 4 PM and 8 PM on a sunny day!',
    exp: 'Grid systems insight! Pairing daytime PV with multi-hour battery storage and smart demand response flattens the sunset ramp smoothly.',
    scholar: true
  },
  6: {
    id: 'eng-s6',
    q: 'SCHOLAR SYNTHESIS: In steady, inviscid pipe flow described by Bernoulli’s equation (P + ½ρv² + ρgh = constant), when water accelerates through a horizontal narrow constriction, what happens to its static pressure P?',
    opts: [
      'Static pressure P drops because kinetic energy density (½ρv²) rises to keep total energy constant',
      'Static pressure P triples immediately',
      'Static pressure P always equals zero'
    ],
    ans: 0,
    hint: 'On a horizontal pipe, ρgh stays constant — if speed v jumps UP, what must P do to keep P + ½ρv² balanced?',
    exp: 'Bernoulli clarity! This Venturi pressure drop drives airplane lift, carburetors, and precision flow meters.',
    scholar: true
  },
  7: {
    id: 'eng-s7',
    q: 'SCHOLAR SYNTHESIS: In a PID controller subject to actuator saturation (e.g., a heater already stuck at 100% max output), what problem does "integral windup" cause?',
    opts: [
      'The integral term keeps accumulating huge error while the actuator is maxed out, causing massive delayed overshoot once the target is finally reached',
      'The sensor freezes at zero forever',
      'The derivative gain automatically turns negative'
    ],
    ans: 0,
    hint: 'Picture holding the gas pedal on the floor while stuck in traffic — what happens when the integral memory forgets the pedal was already maxed?',
    exp: 'Real-world control mastery! Production controllers always include anti-windup clamping so recovery stays crisp and safe.',
    scholar: true
  },
  8: {
    id: 'eng-s8',
    q: 'SCHOLAR SYNTHESIS: Why does an airtight building envelope with a Heat Recovery Ventilator (HRV) outperform a leaky drafty house in extreme winter climates?',
    opts: [
      'An HRV transfers ~70–90% of outgoing stale air’s heat directly into incoming fresh outdoor air, delivering healthy ventilation with minimal conductive/infiltration loss',
      'Sealing leaks prevents sunlight from entering windows',
      'Leaky houses automatically generate indoor warmth'
    ],
    ans: 0,
    hint: 'Compare throwing warm indoor air straight out cracks versus letting outgoing warmth preheat fresh incoming air through a heat exchanger!',
    exp: 'Passive House core principle! "Build tight, ventilate right" slashes energy waste while keeping indoor air crisp and healthy.',
    scholar: true
  },
  9: {
    id: 'eng-s9',
    q: 'SCHOLAR SYNTHESIS: Why do modern seismic building codes emphasize "ductility" in steel moment frames rather than relying purely on brittle high-strength stiffness?',
    opts: [
      'Ductile steel can bend and yield controllably during extreme rare quakes — absorbing massive seismic energy without sudden catastrophic collapse so occupants can evacuate safely',
      'Ductile buildings never experience any shaking',
      'Brittle concrete stretches farther than structural steel'
    ],
    ans: 0,
    hint: 'Compare bending a steel paperclip versus snapping a dry piece of chalk under a sudden overload!',
    exp: 'Life-safety philosophy! Ductility buys precious energy dissipation and warning before failure during beyond-design-basis earthquakes.',
    scholar: true
  },
  10: {
    id: 'eng-s10',
    q: 'SCHOLAR SYNTHESIS: When evaluating a new zero-carbon neighborhood, why do architects track BOTH "embodied carbon" and "operational carbon"?',
    opts: [
      'Embodied carbon covers emissions from manufacturing concrete, steel, and construction upfront, while operational carbon covers decades of heating, cooling, and electricity use — both count toward true lifecycle impact',
      'Only electricity bills matter after opening day',
      'Concrete emits zero carbon during cement manufacturing'
    ],
    ans: 0,
    hint: 'Think of a building’s total carbon receipt from quarry and steel mill all the way to year 50!',
    exp: 'Whole-life architecture mastery! Pairing mass timber or low-carbon concrete with passive solar cuts BOTH upfront and long-term emissions.',
    scholar: true
  }
};

export const ENG_EXPLORER_TIPS = {
  1: 'Imagine building with glowing toothpicks and marshmallows: squares squish flat sideways, while triangles lock super tight! Pull = Tension, Push = Compression.',
  2: 'Think of an arch like a team of stone blocks leaning shoulder-to-shoulder — the top keystone squeezes them all tight so they can leap over a river!',
  3: 'Simple machines are force-trading helpers: a long lever arm or extra pulley ropes let you pull MUCH softer, you just pull a little farther!',
  4: 'Picture a tiny gear spinning a giant gear — the giant one turns slower, like climbing a hill on a bike, with HUGE twisting muscle (torque)!',
  5: 'Solar panels are daytime teammates catching sunbeams, and batteries are cozy night tanks saving power so every light stays on after dark!',
  6: 'Squeeze a garden hose and water shoots faster — narrow pipes speed up flow, and pushing a tiny oil piston can lift a giant tractor shovel!',
  7: 'A smart feedback loop is like balancing a broomstick on your hand: peek at the lean (Error), push gently back, and brake before it tips the other way!',
  8: 'One clever roof overhang blocks high July sun while welcoming low January sun — and heavy stone floors act like gentle sunshine heat sponges!',
  9: 'Think of standing on a skateboard during a wiggle — rubber base pads let the ground slide underneath while a giant hanging pendulum calms skyscraper sway!',
  10: 'Great cities work like friendly puzzles: solar roofs, shaded parks, clean trains, and strong buildings all team up to keep people cool, safe, and happy!'
};
