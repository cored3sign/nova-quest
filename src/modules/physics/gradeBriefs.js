export const PHYSICS_GRADE_BRIEFS = {
  1: {
    explorer: 'Think of metric prefixes like LEGO bricks snapping in tidy stacks of 10, 100, and 1,000.',
    voyager: 'Powers of 10 let scientists jump from tiny sand grains to giant bridges just by shifting decimals.',
    navigator: 'Unit analysis is your #1 exam error-catcher: convert to SI base units (m, kg, s) before solving.',
    scholar: 'Dimensional homogeneity guarantees equation validity—every term on both sides must share identical SI dimensions.'
  },
  2: {
    explorer: 'If both tug-of-war teams pull equally, nobody moves differently—only an extra push changes motion!',
    voyager: 'Velocity tracks BOTH speed and direction; net force is what changes velocity.',
    navigator: 'Newton’s First Law says constant velocity needs zero net force—forces cause acceleration, not motion itself.',
    scholar: 'In inertial frames, ΣF = 0 implies dv/dt = 0; curved trajectories at constant speed still require centripetal net force.'
  },
  3: {
    explorer: 'Sideways glide and downward fall happen at the exact same time without messing with each other.',
    voyager: 'Gravity bends only the up-and-down motion, turning a straight throw into a smooth parabola.',
    navigator: 'Decompose launch speed into Vx = v cos θ (constant) and Vy = v sin θ − gt; 45° maximizes flat-ground range.',
    scholar: 'Independence of orthogonal axes yields R = (v₀² sin 2θ)/g, explaining why complementary angles (30° and 60°) share identical range.'
  },
  4: {
    explorer: 'Every invisible push—gravity, ramp support, and friction—can be drawn as an arrow to see who wins.',
    voyager: 'More mass resists acceleration more strongly; steeper ramps trade support force for sliding pull.',
    navigator: 'Resolve weight along the incline (mg sin θ) and perpendicular to it (mg cos θ) to solve equilibrium cleanly.',
    scholar: 'Static equilibrium demands ΣF∥ = 0 and ΣF⊥ = 0 simultaneously, with static friction bounded by |f_s| ≤ μ_s N.'
  },
  5: {
    explorer: 'Energy plays dress-up between height, speed, and warmth—it never vanishes into thin air!',
    voyager: 'At the bottom of a swing, height energy transforms into motion energy; drag turns motion into gentle heat.',
    navigator: 'Conservation of Energy lets you relate height and speed without tracking time: mgh + ½mv² + E_thermal = constant.',
    scholar: 'Non-conservative drag dissipates mechanical energy irreversibly into thermal entropy while preserving total system energy.'
  },
  6: {
    explorer: 'Heavy or fast things pack more "oomph"—when they bump, that total oomph is passed along.',
    voyager: 'Even when two objects crash and stick together, total momentum before equals total momentum after.',
    navigator: 'Use signed velocities (+ right, − left): momentum is conserved in all isolated collisions, while KE is conserved only when elastic.',
    scholar: 'Impulse-momentum pairs cancel internally by Newton’s 3rd Law (Δp_sys = 0); coefficient of restitution e quantifies KE retention.'
  },
  7: {
    explorer: 'Like a stadium wave, the ripple travels across the room while each dot just bobs up and down.',
    voyager: 'Faster shaking packs wave crests closer together; overlapping reflections create frozen still spots.',
    navigator: 'Wave speed depends on the medium, so v = f · λ ties higher frequency directly to shorter wavelength and quantized standing harmonics.',
    scholar: 'Fixed-end boundary conditions quantize allowed modes to L = n(λ/2), producing nodes where destructive interference persists.'
  },
  8: {
    explorer: 'Battery voltage is like water pressure pushing electrons around the loop, while resistors act like narrow pipes.',
    voyager: 'Higher voltage speeds up current; higher resistance slows it down and warms the resistor.',
    navigator: 'Apply Ohm’s Law (I = V/R) alongside electrical power (P = V·I = I²R) to balance safe current against thermal heating.',
    scholar: 'Ohmic conduction obeys V = IR linearly, while Joule dissipation P = V²/R = I²R governs thermal limits in resistive loads.'
  },
  9: {
    explorer: 'Light bends when it slows down in water or glass—and at wide angles it bounces inside like a mirror!',
    voyager: 'Measure every light angle from the imaginary 90° Normal line; denser materials bend light closer to it.',
    navigator: 'Snell’s Law (n₁ sin θ₁ = n₂ sin θ₂) predicts refraction and Total Internal Reflection whenever θ₁ exceeds θ_c = arcsin(n₂/n₁).',
    scholar: 'Phase-velocity reduction (v = c/n) drives wavefront refraction; TIR occurs exclusively from higher to lower index past sin θ_c = n₂/n₁.'
  },
  10: {
    explorer: 'An orbit is just falling toward a planet while zooming sideways so fast that you keep missing the ground!',
    voyager: 'Too slow crashes, too fast escapes into deep space, and the sweet-spot speed traces a smooth circle.',
    navigator: 'Gravity supplies centripetal force (GMm/r² = mv²/r), fixing circular speed at v = √(GM/r) and escape speed at √2 × v_circ.',
    scholar: 'Specific orbital energy ε = v²/2 − GM/r separates bound ellipses (ε < 0, eccentricity e < 1) from parabolic/hyperbolic escape (ε ≥ 0).'
  }
};
