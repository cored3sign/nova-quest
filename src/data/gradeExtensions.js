/**
 * Nova Quest — Grade-Band Curriculum Extensions (v3.4.0)
 * - SCHOLAR_EXTENSIONS: Optional 5th analytical synthesis question per Moon/Level
 *   for Scholar (Grades 11–12) learners across Physics (1..10) & World History (1..10).
 * - EXPLORER_SCAFFOLD_TIPS: Ultra-warm, story-first framing sentences shown before
 *   the Check-In for Explorer (Grades 5–6) learners across all 20 levels.
 */

import {
  ALGEBRA_SCHOLAR_EXTENSIONS,
  ALGEBRA_EXPLORER_TIPS
} from '../modules/algebra-functions/gradeExtensions.js';
import {
  PSYCHOLOGY_SCHOLAR_EXTENSIONS,
  PSYCHOLOGY_EXPLORER_TIPS
} from '../modules/psychology-mind/gradeExtensions.js';
import {
  ART_SCHOLAR_EXTENSIONS,
  ART_EXPLORER_TIPS
} from '../modules/visual-art-design/gradeExtensions.js';
import {
  CS_SCHOLAR_EXTENSIONS,
  CS_EXPLORER_TIPS
} from '../modules/computer-science/gradeExtensions.js';
import {
  CHEMISTRY_SCHOLAR_EXTENSIONS,
  CHEMISTRY_EXPLORER_TIPS
} from '../modules/chemistry/gradeExtensions.js';
import {
  ENG_SCHOLAR_EXTENSIONS,
  ENG_EXPLORER_TIPS
} from '../modules/engineering-architecture/gradeExtensions.js';

export const SCHOLAR_EXTENSIONS = {
  physics: {
    1: {
      id: 'phy-s1',
      q: 'SCHOLAR SYNTHESIS: A candidate formula predicts wave speed on a taut string as v = √(T / μ), where tension T has SI units kg·m/s² and linear mass density μ has units kg/m. What units result inside the square root (T / μ), confirming dimensional homogeneity?',
      opts: [
        'm²/s², whose square root simplifies cleanly to m/s',
        'kg²/s², meaning mass cannot cancel out',
        'm/s², matching acceleration rather than speed'
      ],
      ans: 0,
      hint: 'Divide fractions by multiplying by the reciprocal: (kg·m/s²) × (m/kg), then cancel identical units top and bottom.',
      exp: 'Dimensional analysis verified! Canceling kg leaves m·m/s² = m²/s², and √(m²/s²) = m/s—proving both sides share identical SI velocity dimensions.',
      scholar: true
    },
    2: {
      id: 'phy-s2',
      q: 'SCHOLAR SYNTHESIS: A car rounds a flat circular track of fixed radius r at constant speed v. If the driver doubles speed to 2v around the exact same curve, how must the inward friction force supplying centripetal acceleration (a_c = v² / r) change to avoid skidding?',
      opts: [
        'It must double (2×) because momentum doubles',
        'It stays identical because the curve radius r did not change',
        'It must quadruple (4×) because centripetal net force scales with v²'
      ],
      ans: 2,
      hint: 'Check the exponent on speed inside F_c = m·v² / r when mass m and curve radius r stay fixed.',
      exp: 'Analytical scaling nailed! Even at steady speed, turning requires centripetal net force F_c = mv²/r—so doubling speed demands 2² = 4× as much inward tire grip.',
      scholar: true
    },
    3: {
      id: 'phy-s3',
      q: 'SCHOLAR SYNTHESIS: On level ground without air drag, horizontal range obeys R = (v₀² sin 2θ) / g. If two identical projectiles launch at equal speed v₀—one at 30° and one at 60°—how do their horizontal ranges and flight times compare?',
      opts: [
        'The 60° shot travels farther horizontally because it stays airborne longer',
        'Both land at the exact same horizontal range, while the 60° shot stays in the air longer',
        'Both share identical horizontal range AND identical flight time'
      ],
      ans: 1,
      hint: 'Compare sin(2 × 30°) with sin(2 × 60°) for range, then compare initial upward speed v₀·sin θ for hang time.',
      exp: 'Trigonometric symmetry! Since sin(60°) = sin(120°), complementary angles share equal flat-ground range—while 60° launches with a larger vertical component (v₀ sin 60°), staying aloft √3× longer.',
      scholar: true
    },
    4: {
      id: 'phy-s4',
      q: 'SCHOLAR SYNTHESIS: A block rests motionless on a rough incline of angle θ with static friction coefficient μ_s. Setting down-slope gravity (mg sin θ) equal to maximum static friction (μ_s·mg cos θ), what relation defines the steepest angle θ_max before slipping starts?',
      opts: [
        'tan(θ_max) = μ_s — completely independent of the block’s mass',
        'sin(θ_max) = m·μ_s — heavier blocks slip only at steeper angles',
        'cos(θ_max) = μ_s / g — slipping depends mainly on planetary gravity'
      ],
      ans: 0,
      hint: 'Cancel the shared factor (m·g) on both sides of mg·sin θ = μ_s·mg·cos θ, then divide both sides by cos θ.',
      exp: 'Clean vector component cancellation! Both m and g drop out, leaving sin θ / cos θ = tan θ_max = μ_s—so a 1 kg wood block and a 10 kg block of the same wood slip at the exact same tilt.',
      scholar: true
    },
    5: {
      id: 'phy-s5',
      q: 'SCHOLAR SYNTHESIS: Air drag gradually brings a swinging pendulum to rest while Total Energy (PE + KE + Thermal) remains strictly conserved. Why doesn’t the slightly warmer air spontaneously cool down to push the stopped pendulum back into high swings?',
      opts: [
        'Thermal energy uses a different SI unit than mechanical energy',
        'Total energy stays conserved, yet dispersing ordered motion into random thermal jiggling increases entropy irreversibly',
        'Gravity flips direction once kinetic energy reaches zero'
      ],
      ans: 1,
      hint: 'Pair the First Law (total energy quantity never shrinks) with the Second Law of Thermodynamics (energy quality and disorder).',
      exp: 'Thermodynamics meets mechanics! Conservation tracks total Joules, while entropy explains the arrow of time—why organized macroscopic motion disperses into disordered heat instead of spontaneously reassembling.',
      scholar: true
    },
    6: {
      id: 'phy-s6',
      q: 'SCHOLAR SYNTHESIS: A sphere of mass m moving at velocity v hits an identical stationary sphere (mass m) in a perfectly inelastic (restitution e = 0) collision, locking together at v/2. What fraction of the initial kinetic energy remains after impact?',
      opts: [
        '100% — because linear momentum is fully conserved',
        '25% — because final speed dropped by half while mass stayed fixed',
        '50% — final KE is ½(2m)(v/2)² = ¼mv², half of the initial ½mv²'
      ],
      ans: 2,
      hint: 'Substitute BOTH the combined mass (2m) and the new speed (v/2) into KE_final = ½·M_total·v_final², then compare to ½mv².',
      exp: 'Crisp collision derivation! Mass doubles (×2) while speed squared drops to ¼, leaving 2 × ¼ = ½ (50%) of initial kinetic energy—the other 50% converts into sound, deformation, and heat.',
      scholar: true
    },
    7: {
      id: 'phy-s7',
      q: 'SCHOLAR SYNTHESIS: A guitar string of length L fixed at both ends supports standing harmonics where L = n(λ/2) and f_n = n(v / 2L). If its fundamental tone (n = 1) rings at 220 Hz, what is the frequency of the 3rd harmonic (n = 3) and how many antinodes form?',
      opts: [
        '660 Hz with 3 antinodes between the fixed ends',
        '440 Hz with 2 antinodes between the fixed ends',
        '880 Hz with 6 antinodes between the fixed ends'
      ],
      ans: 0,
      hint: 'Plug n = 3 directly into f_n = n·f₁, and count how many half-wavelength arches fit across L = 3(λ/2).',
      exp: 'Quantized harmonic mastery! Fixed boundaries allow integer half-wavelength modes: n = 3 triples frequency to 3 × 220 Hz = 660 Hz and forms 3 oscillating antinodes between 4 nodes.',
      scholar: true
    },
    8: {
      id: 'phy-s8',
      q: 'SCHOLAR SYNTHESIS: Power grids deliver electrical power P = V·I across long cables of resistance R_wire, losing waste heat at P_loss = I²·R_wire. If transformers step line voltage UP by 10× (cutting current I to 1/10 for identical delivered power), how does resistive wire heating change?',
      opts: [
        'Wire heating rises 10× because voltage is ten times higher',
        'Wire heating drops to 1/100 (1%) because Joule dissipation scales with I²',
        'Wire heating stays identical because total delivered power did not change'
      ],
      ans: 1,
      hint: 'Substitute the reduced current (I / 10) into P_loss = I²·R_wire and remember to square the factor!',
      exp: 'Power-grid brilliance! Because resistive heating scales with current squared (I²R), stepping voltage up 10× cuts current to 1/10 and slashes line losses by 10² = 100×.',
      scholar: true
    },
    9: {
      id: 'phy-s9',
      q: 'SCHOLAR SYNTHESIS: A glass core (n₁ = 1.50) sits in air (n₂ = 1.00), then is submerged in water (n₂ = 1.33). Using sin(θ_c) = n₂ / n₁, how does submerging the glass in water change its Critical Angle θ_c for Total Internal Reflection?',
      opts: [
        'θ_c increases (from ~42° to ~62.5°), making TIR harder to trigger because n₂/n₁ moves closer to 1',
        'θ_c shrinks to ~20° because water slows light more than air',
        'θ_c stays unchanged because the glass index n₁ remained 1.50'
      ],
      ans: 0,
      hint: 'Compare the ratio n₂ / n₁ in air (1.00 / 1.50) versus water (1.33 / 1.50)—as sin(θ_c) approaches 1, does the angle grow wider or narrower?',
      exp: 'Optics precision! Raising the surrounding index n₂ pushes sin(θ_c) from 0.67 up to 0.89 (θ_c from ~42° to ~62.5°)—narrowing the refractive contrast weakens light trapping.',
      scholar: true
    },
    10: {
      id: 'phy-s10',
      q: 'SCHOLAR SYNTHESIS: Specific orbital energy is ε = ½v² − GM/r, where ε < 0 gives bound orbits and ε = 0 marks parabolic escape. Given circular speed obeys v_circ² = GM/r, by what factor must a circular-orbit satellite multiply its speed to reach escape velocity (ε = 0)?',
      opts: [
        '2× circular speed (doubling speed doubles kinetic energy)',
        '4× circular speed (to overcome inverse-square gravity)',
        '√2 ≈ 1.41× circular speed (raising ½v² from ½GM/r to full GM/r)'
      ],
      ans: 2,
      hint: 'Set ½·v_esc² − GM/r = 0 to solve for v_esc², compare it to v_circ² = GM/r, and take the square root!',
      exp: 'Astrodynamics mastery! Because kinetic energy scales as v², boosting speed by √2 (~1.414) doubles kinetic energy from ½(GM/r) to GM/r—lifting total orbital energy ε to zero for escape.',
      scholar: true
    }
  },

  'world-history': {
    1: {
      id: 'his-s1',
      q: 'SCHOLAR SYNTHESIS: Both Egypt’s Nile and Mesopotamia’s Tigris-Euphrates nurtured early urbanization, yet Egypt’s regular seasonal floods fostered a unified territorial monarchy while Mesopotamia’s unpredictable floods saw rival city-states. What does this contrast best show?',
      opts: [
        'Geography alone forces every society into an identical government',
        'Ecological rhythms shaped constraints and possibilities, while human agency built distinct institutional answers',
        'Mesopotamian communities never constructed irrigation levees or grain granaries'
      ],
      ans: 1,
      hint: 'Weigh environmental determinism against human agency: did rivers dictate one rigid template, or did societies adapt creatively to different flood risks?',
      exp: 'Historiographical nuance! Historians reject rigid environmental determinism—predictable Nile floods versus volatile Euphrates floods framed different problems, and human institutions shaped distinct political outcomes.',
      scholar: true
    },
    2: {
      id: 'his-s2',
      q: 'SCHOLAR SYNTHESIS: Late Bronze Age palace tablets (c. 1200 BCE) document empires trading Cypriot copper and Central Asian tin—yet nearly all surviving written records come from royal courts and temples. What twin lesson does this give historians?',
      opts: [
        'Long-distance trade created both state power and supply-chain fragility, while elite archives underrepresent ordinary non-literate households',
        'Bronze Age villages were completely self-sufficient and avoided foreign trade',
        'Because clay tablets focus on kings and tax tallies, ordinary farming families did not exist'
      ],
      ans: 0,
      hint: 'Combine two Scholar lenses: systemic trade interdependence AND archival source bias (whose voices survive on clay tablets?).',
      exp: 'Sharp source criticism! Interdependent tin supply chains magnified the shock of the Late Bronze Age Collapse, and pairing palace archives with everyday archaeology reveals the lives left off royal ledgers.',
      scholar: true
    },
    3: {
      id: 'his-s3',
      q: 'SCHOLAR SYNTHESIS: Classical Athens pioneered direct Assembly voting and lottery-selected juries (sortition), yet excluded ~80% of its residents and funded civic pay partly from Delian League imperial tribute. Why do historians avoid treating Athens as a direct blueprint for modern democracies?',
      opts: [
        'Athens lacked any written laws or public debates on the Pnyx',
        'Direct voting only functions inside hereditary monarchies',
        'Athenian citizen equality coexisted with slavery, gender exclusion, and empire—whereas modern constitutional republics prioritize universal suffrage and protected rights'
      ],
      ans: 2,
      hint: 'Hold both halves together: celebrate Athens’ real civic innovations while spotting which modern democratic safeguards were missing.',
      exp: 'Comparative clarity! Honoring Athenian breakthroughs in self-rule and sortition alongside its deep exclusions explains why modern republics built representative scale, abolition, universal suffrage, and rights charters.',
      scholar: true
    },
    4: {
      id: 'his-s4',
      q: 'SCHOLAR SYNTHESIS: Along the Silk Roads in Gandhara (modern Pakistan and Afghanistan), 2nd-century CE artists sculpted early human figures of the Buddha draped in flowing Greek-style robes inspired by Hellenistic sculpture. What historical process does this artwork illustrate?',
      opts: [
        'Strict cultural isolation enforced by imperial border garrisons',
        'Cultural syncretism—where trans-regional trade routes blended distinct artistic and spiritual traditions into new forms',
        'Evidence that Buddhism originated inside Classical Athens rather than South Asia'
      ],
      ans: 1,
      hint: 'Notice how South Asian spiritual heritage and Mediterranean artistic style fused creatively instead of erasing each other!',
      exp: 'Syncretism in stone! Gandharan Greco-Buddhist art reveals Silk Road relay cities as living cultural crucibles where merchants, monks, and artisans blended traditions across Afro-Eurasia.',
      scholar: true
    },
    5: {
      id: 'his-s5',
      q: 'SCHOLAR SYNTHESIS: Beyond marching legions, Rome invested heavily in paved highways, Mediterranean grain fleets (the annona), public baths, and gravity aqueducts across conquered provinces. How did this engineering web operate as imperial statecraft?',
      opts: [
        'It kept provincial cities strictly isolated from Mediterranean commerce',
        'It eliminated the need for agricultural labor across the Roman Empire',
        'It bound provincial elites and urban crowds into imperial prosperity—pairing soft-power legitimacy with rapid tax and military logistics'
      ],
      ans: 2,
      hint: 'Ask why many conquered towns enthusiastically adopted Roman baths, aqueducts, and roads—how does visible civic infrastructure stabilize an empire?',
      exp: 'Imperial systems analysis! Infrastructure sustained million-person urban density while projecting tangible civic rewards ("Romanization"), lowering rebellion costs alongside fast logistics.',
      scholar: true
    },
    6: {
      id: 'his-s6',
      q: 'SCHOLAR SYNTHESIS: During Baghdad’s 9th-century Translation Movement, Muslim, Christian, Jewish, and Zoroastrian scholars translated Greek, Persian, and Sanskrit works onto affordable rag paper—and actively tested and expanded them (as in Ibn al-Haytham’s experimental optics). Why does this overturn the cliché that medieval Islamic scholars merely "stored" Greek books?',
      opts: [
        'No Greek manuscripts were ever translated into Arabic during the Abbasid era',
        'Scholars were not passive caretakers—they synthesized multicultural sources, tested claims empirically, and forged new disciplines like algebra and modern optics',
        'Rag paper prevented mathematicians from recording diagrams or equations'
      ],
      ans: 1,
      hint: 'Contrast the passive image of a storage warehouse with what Al-Khwarizmi and Ibn al-Haytham actually created!',
      exp: 'Historiographical breakthrough! Rejecting the passive "storage" trope highlights Afro-Eurasian Golden Ages as dynamic engines of original math, medicine, optics, and manuscript commerce.',
      scholar: true
    },
    7: {
      id: 'his-s7',
      q: 'SCHOLAR SYNTHESIS: After 1545, Andean silver from Potosí flowed east across the Atlantic AND west via Manila galleons to Ming China for tax payments—just as American potatoes and maize reshaped Afro-Eurasian harvests. What unprecedented global milestone did this create?',
      opts: [
        'The first truly planetary economic and ecological circuit linking the Americas, Europe, Africa, and Asia simultaneously',
        'The complete end of long-distance ocean shipping across the Pacific',
        'Equal economic profits shared peacefully between Indigenous miners and imperial crowns'
      ],
      ans: 0,
      hint: 'Trace the combined arrows of silver and crops in the 1500s–1600s: for the first time in history, how many continents joined one single market?',
      exp: 'Global turning point! Potosí silver, Manila galleons, and Columbian crops welded the Eastern and Western Hemispheres into one interconnected economy—sparking demographic booms in Afro-Eurasia alongside coercive labor and ecological shock in the Americas.',
      scholar: true
    },
    8: {
      id: 'his-s8',
      q: 'SCHOLAR SYNTHESIS: Early coal-fired steam pumps burned so much fuel that they were only economical right beside Britain’s cheap coal pits—until James Watt’s separate condenser cut coal waste by ~75%. How did this thermodynamic leap reshape modern world history?',
      opts: [
        'It ended Britain’s use of fossil fuels before 1800',
        'It slowed textile output compared to hand-powered looms',
        'It made coal engines profitable far from mine shafts worldwide, accelerating global industrial divergence alongside long-term fossil-carbon lock-in'
      ],
      ans: 2,
      hint: 'Connect a 4× jump in thermal efficiency to where factories and railways could profitably expand—and what energy source global industry scaled around!',
      exp: 'Energy-history synthesis! Watt’s thermodynamic leap unlocked steam power across factories, rail, and shipping worldwide—fueling the Great Divergence in wealth while inaugurating the Anthropocene rise in atmospheric CO₂.',
      scholar: true
    },
    9: {
      id: 'his-s9',
      q: 'SCHOLAR SYNTHESIS: Both the 1776 U.S. Declaration and 1789 French Declaration proclaimed universal natural rights while initially tolerating slavery, whereas Saint-Domingue’s 1791–1804 Haitian Revolution abolished slavery immediately and declared Black citizenship. What does this comparison reveal about Enlightenment ideology?',
      opts: [
        'Enlightenment rights arguments remained strictly confined to European royal courts',
        'Once universal-rights language circulated across the Atlantic, enslaved and marginalized peoples wielded those very principles to expose contradictions and widen freedom beyond elite founders’ limits',
        'Constitutional checks and balances had zero connection to Enlightenment writers'
      ],
      ans: 1,
      hint: 'Consider how Haitian revolutionaries and writers like Olympe de Gouges turned the exact vocabulary of natural rights against exclusion!',
      exp: 'Atlantic revolutionary synthesis! Universalist ideas outgrow their original authors—formerly enslaved Haitians, abolitionists, and women’s-rights advocates pushed Enlightenment liberty toward genuine human equality.',
      scholar: true
    },
    10: {
      id: 'his-s10',
      q: 'SCHOLAR SYNTHESIS: Post-1945 institutions (Bretton Woods financial frameworks and the United Nations) paired with subsea fiber-optic networks have accelerated global science and trade—yet climate change, pandemics, and supply-chain shocks remain difficult to resolve. What core structural tension explains why?',
      opts: [
        'Ecological, health, and digital challenges cross borders instantaneously, while binding political sovereignty and enforcement still rest mainly with individual nation-states',
        'Subsea fiber-optic cables cannot carry scientific climate measurements across oceans',
        'Every nation-state permanently dissolved its domestic constitution in 1945'
      ],
      ans: 0,
      hint: 'Compare the borderless physics of the atmosphere, viruses, and light-speed data with the bordered map of national governments!',
      exp: 'Capstone global insight! Governing a tightly wired 21st-century planet means continuously bridging borderless shared challenges and sovereign national politics through adaptive multilateral cooperation.',
      scholar: true
    }
  },
  'algebra-functions': ALGEBRA_SCHOLAR_EXTENSIONS,
  'psychology-mind': PSYCHOLOGY_SCHOLAR_EXTENSIONS,
  'visual-art-design': ART_SCHOLAR_EXTENSIONS,
  'computer-science': CS_SCHOLAR_EXTENSIONS,
  chemistry: CHEMISTRY_SCHOLAR_EXTENSIONS,
  'engineering-architecture': ENG_SCHOLAR_EXTENSIONS
};

export const EXPLORER_SCAFFOLD_TIPS = {
  physics: {
    1: 'Picture yourself shrinking beside a tiny ant and zooming past a tall mountain—metric tens make every jump super clean!',
    2: 'Imagine cheering at a giant tug-of-war on slippery ice: only an uneven pull changes how something moves!',
    3: 'Picture tossing a basketball in slow motion: its sideways glide and downward drop are two friendly stories happening side by side.',
    4: 'Your force-vision goggles are on now—just picture which invisible arrow pushes each way on the glass ramp!',
    5: 'Think of energy like your favorite playground swing: height turns into speed and a tiny bit of warmth, never disappearing!',
    6: 'Picture bumping billiard balls or shopping carts: even after a big bump or sticky crash, total motion-oomph is always passed along!',
    7: 'Imagine doing "the wave" with friends at a stadium—the ripple races around while everyone stays right in their seat!',
    8: 'Picture electricity like water flowing through a glowing pipe loop: the battery pushes, and narrow resistors gently slow the stream.',
    9: 'Think of a laser beam like a marching band stepping onto muddy grass—slowing down bends the path, and wide angles bounce it inside!',
    10: 'Imagine tossing a snowball sideways so super fast from a mountaintop that it keeps curving right around Earth—you’re ready to orbit!'
  },
  'world-history': {
    1: 'Imagine standing beside a wide muddy river 5,000 years ago, watching extra stored grain turn a tiny village into a bustling city!',
    2: 'Picture ancient ships and camel caravans bringing shiny copper and tin together so smiths could forge tough bronze—and scribes could tally every jar!',
    3: 'Imagine climbing Athens’ sunny hillside to listen to neighbors debate ideas and vote by raising hands together!',
    4: 'Picture passing precious silk, spices, and new inventions along a giant relay team of desert caravans and ocean ships!',
    5: 'Imagine snapping the final wedge stone into a giant Roman arch and watching cool mountain water glide miles downhill all on its own!',
    6: 'Picture holding a sparkling brass star-finder under Baghdad’s night sky while libraries across Africa, Asia, and Spain share big discoveries!',
    7: 'Imagine fresh printed pages rolling off a press as sailing ships catch giant Atlantic wind loops linking two whole worlds!',
    8: 'Picture hissing steam spinning giant factory gears and iron locomotives racing across countries—bringing exciting speed alongside new puzzles to solve!',
    9: 'Imagine everyday citizens speaking up for fair rules and balancing government on three sturdy pillars so no one acts like an unchecked bully!',
    10: 'Picture blinking light beams zipping beneath Earth’s oceans and astronauts gazing back at our shared blue planet—every era led right to you!'
  },
  'algebra-functions': ALGEBRA_EXPLORER_TIPS,
  'psychology-mind': PSYCHOLOGY_EXPLORER_TIPS,
  'visual-art-design': ART_EXPLORER_TIPS,
  'computer-science': CS_EXPLORER_TIPS,
  chemistry: CHEMISTRY_EXPLORER_TIPS,
  'engineering-architecture': ENG_EXPLORER_TIPS
};

export function getScholarExtension(moduleId, levelId) {
  const mod = SCHOLAR_EXTENSIONS[moduleId];
  if (!mod) return null;
  return mod[Number(levelId)] || null;
}

export function getExplorerScaffoldTip(moduleId, levelId) {
  const mod = EXPLORER_SCAFFOLD_TIPS[moduleId];
  if (!mod) return null;
  return mod[Number(levelId)] || null;
}

export const getExplorerScaffold = getExplorerScaffoldTip;
