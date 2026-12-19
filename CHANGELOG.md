# Changelog

## 7.0.0 — 2026-12-19 (Gonzo Arcade & Visual Overhaul)
- **Cinematic 3-Act 3D Hyperspace Warp Splash (`src/ui/splash.js`):** `< 5s` Unity-style intro featuring 14 glowing neon warp rings + streaking starlight, banking 3D **Nova Explorer Starship** performing a barrel-roll around a ringed PBR Hero Planet with twin flickering thruster plumes, expanding dual shockwave reveal, **LAUNCH ADVENTURE** CTA, and live damped touch/mouse camera parallax.
- **Playable 20-Second 3D Arcade Runner — "Star-Core Blitz" (`src/ui/arcadeChallenge.js`):** Full-viewport 3-lane holographic space runner launched from Quest Map (`Blitz`) or post-level Victory screen! Bank across lanes via swipe, tap, cockpit buttons, or Arrow/A-D keys; collect **Stardust Crystals** & **Supernova Orbs** to build **`×5 OVERDRIVE!`** combos; bounce off zero-stress **Magma Asteroids** with shield flash & screen shake; and bank bonus Stardust + XP with fireworks celebration.
- **Painted 16:9 World Vistas (`src/engine/worldVistas.js`, `public/img/worlds/*.jpg`):** Added 4 widescreen Nano Banana cosmic landscape vistas (*Physics*, *World History*, *Algebra & Functions*, *Psychology & Mind*) with Ken Burns drift + layered cosmic gradient fallbacks for the remaining 4 worlds (awaiting next image quota reset) across Level Launch Sheets, Victory, Vault/Codex, and Galaxy 3D Explorer.
- **Stage-1 3D Core Discovery Chest & Stage-3 Combo Fever Meter (`src/ui/levelPlayer.js`, `src/engine/state.js`):**
  - Tapping all 3 live-projected **3D Hotspot Pins** charges a persistent **`CORE 3/3 → +10 ✦`** Discovery Chest (`state.claimedCoreChests`) with fireworks, flying Stardust orbs, combo banner, and `SFX.chestOpen()`.
  - Live **Combo Fever Meter** (`×1 → ×2 → ×3 → OVERDRIVE!`) with escalating `SFX.combo()`, banner pops, Boss micro-shakes, and clean reset on misses.
- **Arcade Juice & Web Audio Synth Stingers (`src/engine/gameFeel.js`, `src/engine/sfx.js`):** Added `launchCelebrationFireworks`, `triggerScreenShake`, `showComboBanner`, `flyOrbToHeader`, and `SFX.combo()`, `SFX.chestOpen()`, `SFX.arcadeHit()`, and `SFX.warpDrop()`.
- **Formula Glyph Fix (from v6.0.1):** Included `src/engine/mathFormat.js` preventing tofu boxes on Android 9 & macOS across all 2,640 formula/unit/quiz strings.
- **Wave-3 Helium Audit Fixes:** Fixed `showComboBanner` / `flyOrbToHeader` signatures & header target ID in **Star-Core Blitz**, replaced `inset:0` in `playWarpTransition`, cloned shared `holo-grid` texture before scrolling, guarded `playTone()` on suspended `AudioContext`, separated `pointercancel`, added swept Z-collision to prevent asteroid tunneling, wired hardware Back button for `#arcadeOverlay`, persisted `claimedCoreChests` to block replay farming, reset `quizCombo` on wrong answers, and made World Vista banners resilient on 360px screens.

## 6.0.0 — 2026-12-19 (Nova Quest 2.0 — Total Unity-Style 3D Visual Overhaul)
- **Unity PBR Rendering Engine (`src/engine/pbrEngine.js`, `src/engine/renderer3d.js`):**
  - Procedural studio/cosmic environment reflections (`PMREMGenerator`) so every metallic & glossy material across all **80 3D labs** gleams with real specular depth.
  - `ACESFilmicToneMapping` (`1.18` exposure) + `THREE.sRGBEncoding`, volumetric additive bloom halo sprites (`createGlowSprite`), inverted nebula backdrop domes (`createCosmicBackdropDome`), and 6 crisp procedural surface textures (`planet-banded`, `planet-cyber`, `planet-crater`, `brushed-metal`, `nebula-dome`, `holo-grid`).
  - Safe Canvas2D fallback support for `Sprite` bloom halos and zero-cost skipping of backdrop domes.
- **Full-Viewport 3D Planetary Quest Map (`src/ui/questMap3d.js`, `src/ui/questMap.js`):**
  - Default Quest Map is now a live, full-screen **3D Star System Orbit Map** with a textured central Hero Planet, atmospheric rings, 10 orbiting Moons with 3D star satellites, pulsing beacon + hovering animated Explorer Rocket on the active Moon, raycast tap selection, floating projected badges, and a glassmorphic bottom Moon Dock (`3D | List` toggle preserved).
- **Unity-Grade Stage-1 3D Explainers with Live Hotspot Pins & Exploded View (`src/ui/explainer3d.js`, `src/ui/levelPlayer.js`):**
  - Multi-part textured PBR assemblies for all 8 Star Systems seated on a machined brushed-metal & holo-grid studio plinth.
  - **3 live-projected interactive 3D hotspot pins** per model (`1`, `2`, `3`) synced to a glassmorphic caption card, plus a tactile **Unity 3D Tool Dock** (`Explode`, `Hotspots`, `Spin`, `Pulse`).
- **Immersive Glassmorphic Mobile Game Shell (`index.html`, `src/styles/main.css`, `src/ui/galaxy3dBrowser.js`):**
  - Expanded desktop console shell (`max-width: 780px`), translucent `.unity-glass-hud` header & `.unity-dock` bottom nav across all 4 cosmic themes, beveled `.unity-currency-pill` capsules, `.cockpit-console` Stage-2 control deck, and enlarged 3D viewports.
  - Upgraded the 3D Galaxy Explorer with nebula backdrop dome, Sun bloom sprite, and textured PBR planets.
- **Wave-2 Helium Critique Fixes:** Guarded `sharedCache` textures against premature disposal on unmount, gated unused shadow-map depth passes, cleaned `galaxy3dBrowser.js` grid/overlay/z-clipping issues, fixed `hs.tip` / `arch.secondary` Stage-1 hotspot wiring, replaced `inset-0` overlays in `index.html` for Chrome 69 parity, tuned 360×640 Moto X4 moon badge clamping & tool dock layout, and added ARIA labels/states.

## 5.0.0 — 2026-12-19
- **Launched 7th & 8th Playable 3D Star Systems — Chemistry (`VALENCE`) & Engineering & Architecture (`FOUNDATION`):** Expanding Nova Quest to **8 Playable Star Systems (80 Interactive 3D Labs & Scenes, 240 Vector SVG Comics, 400 Questions, 32 Full-Bleed Nano Banana Persona Cards, 80 Earth History Relics)** + **22 Uncharted Deep Space Frontiers**:
  - **Chemistry (`VALENCE`):** Inside the Atom, Periodic Table Patterns, Ionic & Covalent Bonding, Molecular Shapes & VSEPR, Balancing Reactions, Acids/Bases & pH, States of Matter, Reaction Speed & Catalysts, Chemical Equilibrium, and Organic Chains & Allotropes. Guides: *ATOMOS*, *VALENCIA*, *TITRA*, *CATALYST*.
  - **Engineering & Architecture (`FOUNDATION`):** Tension/Compression & Trusses, Arches/Domes & Cantilevers, Levers/Pulleys & Advantage, Gear Ratios & Torque, Solar Microgrids, Fluid Flow & Hydraulics, Feedback Loops & Control, Passive Solar Design, Earthquake-Resilient Towers, and Sustainable City Masterplan. Guides: *TRUSS*, *COG*, *SOLARA*, *VITRUVIA*.
- **Easy / Play Mode Toggle (`state.easyMode`):** One-tap toggle in Quest Map, Stage 1, and Settings that reduces text density, opens lessons directly on an interactive 3D Concept Explainer, highlights the **3D Lab** quick-play CTA, and offers free 1-tap **Visual Clues** in Check-In.
- **Dimensional 3D Rendering Upgrade & Stage-1 3D Explainers (`src/engine/renderer3d.js`, `src/ui/explainer3d.js`):**
  - Studio hemisphere bounce + warm key + cyan fill + violet rim lighting, subtle WebGL `FogExp2` depth atmosphere, glowing floor horizon ring, ambient floating depth motes (halved in Eco mode, off in Reduce Motion), and frame-rate-independent spring-damped `attachTouchOrbit` with gentle intro dolly-in.
  - Brand-new spin-and-tap **Interactive 3D Concept Explainers** themed to all 8 Star Systems directly inside Stage 1 ("See It").
- **Dimensional UI Depth & Helium Critique Swarm Refinements:** Layered cosmic shadows and theme-aware `.stage-3d-frame` radial stage backdrops, inset specular highlights on `.btn-game` controls, Chrome 69 `top/right/bottom/left` replacements for `inset:`, Canvas2D `TorusGeometry` arc parity, gear `BufferGeometry` disposal, zero duplicate `GridHelper`s across all 20 new labs, and larger ≥38–44px mobile tap targets.

## 4.9.0 — 2026-12-15
- **Complete 9-Point Game-Feel & Motion Overhaul (guided by `HKUDS/Game-Anything`):**
  1. **Shared 3D Lab-Complete Celebration (`celebrateLabComplete`):** Expanding emerald ring, radial sparkle burst, and subtle canvas push across all **60 interactive 3D labs** while keeping HUD controls rock-steady.
  2. **Rolling Counters & Delta Chips (`tweenNumber`, `spawnFloatingReward`):** Header Stardust and Victory XP/Stardust roll smoothly over 480–580 ms with immediate signed delta chips (`+8 ✦`, `-40 ✦`), plus floating bursts in Outpost Store, Daily Spark, Baseline Calibration, and Probe Decodes.
  3. **Holographic Persona Card Reveal (`openPersonaRevealModal`):** Full-art trading-card reveal modal with rarity-tiered sparkle bursts and shimmering holo sweeps (continuous shimmer on Mythic cards).
  4. **Living World Briefings:** Slow Ken Burns drift on full-bleed Nano Banana character art, gentle breathing title bob, and interactive tap-to-finish typewriter speech bubbles.
  5. **Stage Crossfades & Staggered Entrances:** Smooth ease-in stage transitions (`stage-out`) plus staggered entrances for Quest Map nodes, Outpost Store items, and Quiz options.
  6. **Starfield Warp Transition (`playWarpTransition`):** Full-screen hyperspace starfield streak synchronized with `SFX.warp()` when warping between Star Systems.
  7. **Quest Map Rocket Marker:** Bobbing `"HERE"` Explorer Rocket marker orbiting the active playable Moon node plus a celebratory burst on newly unlocked Moons.
  8. **Quiz Answer Polish:** Instant pointer-down press state, popping `.check-pop` checkmark on correct answers, and dimmed unselected wrong options.
  9. **In-App Reduce Motion Setting:** Independent **Reduce Motion** toggle in Settings (persisted locally alongside OS `prefers-reduced-motion`) that calms all bursts, drift, and warp streaks while keeping every cue clear.

## 4.8.0 — 2026-12-15
- **Complete 24 / 24 Full-Bleed Nano Banana Artwork Roster:** Completed the final 10 painterly 3:4 RPG character illustrations (*ASTRID*, *NOVA-VII*, *QUANTA*, *AURA*, *PERSPECTA*, *HARMONY*, *BIT*, *SYNTAX*, *LEDGER-X*, and *TENSOR*). Every single World Briefing and Collectible Persona Card across all **6 Playable Star Systems** (`KINETIC`, `CHRONOS`, `EQUINOX`, `SYNAPSE`, `ATELIER`, `CIPHER`) now showcases full-bleed Nano Banana character art (~1.3 MB total, 100% offline).

## 4.7.0 — 2026-12-14
- **Full-Bleed Illustrated RPG World Briefings & Full-Art Trading Cards (`src/engine/personaCards.js`):** Replaced the empty dark World Briefing backdrop with dramatic full-bleed Nano Banana character art (and ornate celestial arch vistas for the remaining guides until the next Nano Banana quota batch), plus tall full-art collectible Persona Cards in Hero Profile.
- **Interactive Earth History Relics (`src/engine/earthRelics.js`):** Real-world Earth historical figures and milestones inside lesson panels and Real-World Connections now appear as glowing clickable links & discovery chips across all 60 Moons—tapping opens an ornate **Earth Relic Popup Reward** awarding `+8 ✦ Stardust` & `+10 XP` on first discovery, tracked in **Hero Profile → Badges → Earth History Relics (`X / 60`)**.

## 4.6.0 — 2026-12-14
- **Launched 6th Playable 3D Star System — Computer Science & Logic (`CIPHER`):** Expanding Nova Quest to **6 Playable Star Systems (60 Interactive 3D Labs & Scenes, 180 Vector SVG Comics, 240 Check-In Questions + 60 Scholar Extensions, 24 Collectible Persona Cards)** alongside **24 Uncharted Deep Space Frontiers**:
  - **Layer 1 · Silicon & Low-Level Foundations:** Binary & Logic Gates (4-bit circuit board + XOR gate) and Assembly & The CPU Cycle (3D registers `R0`/`R1`/`ACC` + Fetch-Decode-Execute).
  - **Layer 2 · Programming Languages & Algorithms:** Python, C# & High-Level Languages (4-tier abstraction tower), Algorithms & Sorting Showdown (`O(n²)` vs. `O(n log n)` 3D bar race), and Graphs, Networks & Pathfinding.
  - **Layer 3 · Cryptography & Digital Ledgers:** Encryption & Public-Key Secrets (Diffie-Hellman key exchange) and Cryptocurrencies, Blockchains & NFTs (tamper-evident 3D hash chain, PoW vs. PoS, and objective NFT ledger receipt trade-offs).
  - **Layer 4 · Artificial Intelligence & Machine Learning:** How Machine Learning Learns (3D gradient descent loss valley), Inside a Neural Network (2→3→1 synaptic lattice), and How Modern AI & LLMs Work (3D Token Constellation, Self-Attention beams, temperature, and critical AI literacy).
- Added 4 new Collectible Persona Cards (`BIT`, `SYNTAX`, `LEDGER-X`, `TENSOR`) bringing the album to **24 Persona Cards**, and updated the 3D Planetary System Explorer to orbit all 6 playable worlds smoothly.

## 4.5.0 — 2026-12-14
- **Illustrated Nano Banana Character Portraits (`public/img/personas/`):** Upgraded 14 Collectible Persona Cards across all 5 playable Star Systems (*LYRA*, *VOLT*, *ECHO*, *ORION*, *THALIA*, *KAZIM*, *VEX-9*, *VECTOR*, *PARABOLA*, *MIRAGE*, *MNEMO*, *PRISM*, *SERA*, and *CHROMA*) with rich painterly `384×384` offline character artwork (~708 KB total), framed inside luminous holographic Persona Cards across World Intros, Stage 1 guide chips, Victory drops, and the Hero Profile Collectible Album (remaining 6 cards retain custom SVG portraits until the next artwork batch).

## 4.4.0 — 2026-12-14
- **Integrated `HKUDS/Game-Anything` (`game-anything`, MIT):** Added `game-anything` as a project devDependency, authored [`ga.json`](ga.json), and added `npm run ga:doctor`, `npm run ga:verify`, and `npm run ga:serve` scripts.
- **Game-Anything Playability & Game-Feel Refinements:**
  - **Activity-First Quick Play:** Added a one-tap **3D Lab** quick-play button on Stage 1 so eager or replaying learners can jump straight into hands-on 3D experimentation.
  - **Start / Pause / Resume / Restart Flow in 3D Labs:** Added a crisp Pause (`II`), Resume, and Restart Lab overlay inside Stage 2 (`renderStage3DLab`).
  - **Tactile Game Feel & Combo Juice (`src/engine/gameFeel.js`):** Added floating reward popups (`+5 ✦ DIVE DEEPER`, `★ 3D MISSION COMPLETE!`, `COMBO ×2!`, `COMBO ×3!`) with rising musical chimes and automatic `prefers-reduced-motion` accessibility compliance.
  - **Last-5-Runs Settlement History:** Persisted the last 5 Moon runs per Star System and displayed them on the Victory settlement card so learners can track their star progression across replays.

## 4.3.0 — 2026-12-14
- **20 Collectible Persona Cards (`src/engine/personaCards.js`):** Added 4 distinct vector-illustrated guides per playable Star System (1 per World/Era/Realm/Domain/Studio across `KINETIC`, `CHRONOS`, `EQUINOX`, `SYNAPSE`, and `ATELIER`), complete with rarities (*Common* → *Mythic*), unique SVG portraits, and Earth connection lore (`+15 ✦` bonus Stardust on first collect).
- **Game-Style World Intro Dialogues (Speech Bubble + Tap to Continue):** Entering a new World now opens a snappy tap-to-continue character transmission with speech bubbles and Skip control—full 3-beat dialogue for *Explorer (5–6)*, 2 beats for *Voyager (7–8)*, 1 quick beat for *Navigator (9–10)*, and **zero characters** for *Scholar (11–12)*.
- **Slimmed-Down Stage 1 + "Dive Deeper (+5 ✦)" Drawer:** Replaced heavy default reading blocks with a fast, visual-first Stage 1 comic and an optional **"Dive Deeper"** drawer holding Mission Lens, Real-World Connection, Common Trap, and Time Machine lore—awarding `+5 ✦` Stardust on first explore per Moon.
- **Victory Character Comeback & Collectible Card Album:** Guides return on Victory to salute learners and drop their collectible Persona Card, viewable anytime in **Hero Profile → Badges → Collectible Persona Cards (`X / 20`)**.

## 4.2.0 — 2026-12-13
- **Cosmic MIDI-Style Synth Soundtrack (`state.music`):** Added a 100% offline procedural Web Audio MIDI sequencer with 5 serene, civilization-harmonized arpeggio scores (Cyber-Lattice, Observatory, Archive, Ethereal, and Resonance) that gently adapt to the active Star System and auto-pause in the background.
- **Ambient Space Hum (`state.ambient`):** Added a soft, LFO-modulated low-pass starship observatory atmosphere pad in the background.
- **Expanded Game Sound FX (`state.sound`):** Enriched existing UI/star chimes with harmonic overtones and added dedicated `warp()`, `probe()` sonar, and `panelFlip()` effects.
- **Independent Audio Controls in Settings:** Added a clean **Audio & Cosmic Soundtrack** panel in Settings allowing learners to independently toggle **Game Sound FX**, **Cosmic Synth Music**, and **Ambient Space Hum** ON or OFF (persisted locally across sessions).

## 4.1.0 — 2026-12-13
- **Interactive 3D Planetary System Browser:** Added a live orbitable, touch-tappable 3D Planetary System Explorer directly inside the Galaxy Switcher (`src/ui/galaxy3dBrowser.js`) with WebGL + Canvas 2D Safe 3D fallback, floating world labels, civilization-styled 3D planets for all 5 playable worlds, an outer belt of 25 color-harmonized uncharted frontiers, and one-tap **Warp Here** / **Send Probe** actions.
- **Planetary Civilization Archetypes & Color Harmonies (`src/engine/planetaryLore.js`):** Grouped all 30 Star Systems into 5 visually distinct civilization archetypes with cohesive color harmonies and miniature SVG planet emblems in the Galaxy Catalog:
  - *Cyber-Lattice Worlds* (Math & Logic — cyan/teal geometric grids & data rings)
  - *Observatory & Biosphere Worlds* (Sciences — emerald/sky atmospheres & orbital moons)
  - *Resonance Spire Worlds* (Languages — amber/coral twin acoustic rings)
  - *Living Archive & Lantern Worlds* (Culture & Ideas — gold/amethyst astrolabe orbits)
  - *Ethereal Atelier Worlds* (Arts, Mind & Making — rose/violet aurora halos)
- **Grade-Band Scaled Planetary Guides:** Added 5 original vector-illustrated planetary guides (*VEX-9*, *LYRA*, *ORION*, *SERA*, *KAIRO*) who gently connect cosmic concepts to real-world Earth history (*"On your home world, Earth..."*)—full presence for *Explorer (Grades 5–6)*, compact for *Voyager (Grades 7–8)*, sparse single-line cue for *Navigator (Grades 9–10)*, and **zero characters** for *Scholar (Grades 11–12)* while preserving the planetary color harmony.

## 4.0.0 — 2026-12-13
- **Promoted 3 Full Playable 3D Star Systems** from Uncharted Deep Space into live playable modules—expanding Nova Quest to **5 Playable Star Systems (50 Interactive 3D Labs & Scenes, 150 Vector SVG Comics, 200 Check-In Questions + 50 Scholar Extensions)** alongside **25 Uncharted Deep Space Frontiers**:
  - **Algebra & Functions (`EQUINOX`)** — 4 Realms, 10 Models, 10 interactive 3D Function Labs (Balance Scale, Slope Ski-Lift, Dual-Laser Systems, Feasible Region Inequalities, Function Portal & Vertical Line Test, Vertex-Form Parabola Arch, Area-Model Factoring, Exponential Super-Growth, Logarithms & Half-Life, and Function Transformations Studio), 30 SVG comics, 40 check-in questions, 6-Q Baseline Calibration, and 4-band offline Coach Nova.
  - **Psychology & How We Think (`SYNAPSE`)** — 4 Domains, 10 Labs, 10 interactive 3D Mind Labs (Optical Illusion Ames/Ponzo Chamber, Spotlight of Attention, Working Memory Chunking Vault, Ebbinghaus Forgetting Curve, Fast vs. Slow Thinking Switchboard, Confirmation Bias Evidence Prism, Habit Loop Flywheel, Yerkes-Dodson Stress & Flow Curve, Neuroplasticity Myelin Network, and Empathy Multi-Viewpoint Lighthouse), 30 SVG comics, 40 check-in questions, 6-Q Baseline Calibration, and 4-band offline Coach Nova.
  - **Visual Art & Spatial Design (`ATELIER`)** — 4 Studios, 10 Studies, 10 interactive 3D Studios (Chiaroscuro Light & Form, Value Contrast Stage, 3D HSV Color Sphere, Atmospheric Perspective Vista, One-Point Perspective Corridor, Two-Point Perspective City, Foreshortening & Camera Lens, Rule of Thirds Composition Frame, Negative Space Figure-Ground, and Architectural Spatial Harmony Pavilion), 30 SVG comics, 40 check-in questions, 6-Q Baseline Calibration, and 4-band offline Coach Nova.
- Wired **Explorer Spark** scaffolding tips and optional 5th **Scholar Extension** (`+25 ✦`) honors synthesis challenges across all 5 playable Star Systems (50 total levels).

## 3.5.0 — 2026-12-13
- Added 3 strictly secular, historical **Spirituality & World Religions** Star Systems to **Culture & Ideas (7)**—bringing the Nova Quest Galaxy to an even **30 Star Systems** (`2 Available to Visit` + `28 Uncharted Deep Space`):
  - **Comparative World Religions (`PANTHEON`)** — Secular history, symbols, sacred architecture, and living global traditions.
  - **History of Spiritual Thought & Theism (`MYTHOS`)** — Historical arc from prehistoric animism and polytheism to Axial Age ethics, monotheism, and modern secular humanism.
  - **Contemplative Traditions & Meaning (`LOTUS`)** — Mythology, ritual, sacred music, Daoism, Stoicism, and contemplative practices across cultures.
- Wired **Grade-Band Maturity Lenses** (`Explorer 5–6` → `Scholar 11–12`) directly into Probe Transmissions so learners see how each frontier adapts to their current maturity band.

## 3.4.0 — 2026-12-12
- Added **Interactive Probe Transmissions** across all 25 uncharted deep-space Star Systems: dispatching a probe expands an inline **Incoming Probe Transmission** with a warm real-world curiosity hook and a 1-question intuition riddle awarding `+10 ✦` Stardust and `+15 XP` on first decode (persisted in `decodedProbes` and `NOVA3:` cross-device sync codes).
- Added the **8th Hidden Secret Badge (`Deep-Space Scout`, `+75 ✦`)**, unlocked automatically upon dispatching probes to 3 uncharted Star Systems in the Galaxy Catalog.
- Added the **Next Horizons (Probed Frontiers)** shelf inside **Hero Profile → Mastery**, surfacing probed worlds, live `Decoded` status badges, and a quick **Explore Galaxy Catalog** action.
- Added **Real Grade-Scaled Check-In Depth**: friendly mint **Explorer Spark** conceptual scaffolding cards for Grades 5–6 (`explorer`) and an optional zero-stress 5th **Scholar Extension** honors challenge (`+25 ✦` / `+25 XP`) for Grades 11–12 (`scholar`) that never risks the 3-Star First-Try Crown.
- Expanded offline **Coach Nova** to full 4-band grade-level voice depth across both **Physics (`KINETIC`)** and **World History (`CHRONOS`)**, and upgraded the GitHub Pages showcase (`docs/`) with inline **Incoming Signal** teasers on all 25 uncharted probe cards.

## 3.3.1 — 2026-12-12
- Added **Latin (`RADIX`)** to the **Languages (6)** sector as a bridge between modern language learning (Romance & English etymological roots) and Latin's living practical role across contemporary science, medicine, biology, and law—bringing the Nova Quest Galaxy to **27 Star Systems** (`2 Available to Visit` + `25 Uncharted Deep Space`).

## 3.3.0 — 2026-12-12
- Added **Spanish (`SOL`)**, **French (`LUMIÈRE`)**, **German (`BRÜCKE`)**, and **Japanese (`KIZUNA`)** as approachable conversational fluency future Star Systems in a dedicated **Languages (5)** sector (alongside World Languages & Linguistics `ROSETTA`), expanding the Nova Quest Galaxy to **26 Star Systems** (`2 Available to Visit` + `24 Uncharted Deep Space`).
- Synced the static GitHub Pages project page (`docs/`), `README.md`, onboarding teaser, and raised `probedSystems` persistence capacity to 40 systems.

## 3.2.0 — 2026-12-12
- Expanded the Nova Quest Galaxy catalog to **22 Star Systems** (`2 Available to Visit` + `20 Uncharted Deep Space`), adding 10 interdisciplinary elective frontiers: World Languages & Linguistics, Cultural Anthropology, Music Theory & Acoustics, Visual Art & Spatial Design, Psychology & How We Think, Philosophy & Ethics, Entrepreneurship & Business, Astronomy & Planetary Science, Earth & Climate Systems, and Engineering & Architecture.
- Organized uncharted systems into 4 balanced filter sectors (*Math & Logic*, *Sciences*, *Culture & Ideas*, *Arts, Mind & Making*) with curiosity-first conceptual framing.
- Raised `probedSystems` persistence and cross-device sync capacity to 30 systems.

## 3.1.0 — 2026-12-12
- Added a choreographed **3D Animated Cosmic Splash Screen** (`3.6s` intro, hard `< 5s` wall-clock failsafe, tap-to-skip, reduced-motion support, and Canvas 2D Safe 3D fallback) with a centered **Get Started** play button.
- Added the **Uncharted Deep Space** galaxy catalog with interactive deep-space probe tracking (`Send Probe` / `Probe Sent`) persisted across sessions and cross-device sync codes.

## 3.0.0 — 2026-12-12
- Rebranded and refactored into **Nova Quest — Your Out-of-this-World Learning Tutor**, a lazy-loaded multi-module learning platform with automatic zero-loss migration from `kinetic_quest_v2`.
- Added the complete **World History (`CHRONOS`)** Star System: 4 Eras, 10 Moons, 30 bespoke SVG visual story diagrams, 10 interactive 3D Three.js scenes, 40 check-in questions, and a grade-aware offline Coach Nova tutor.
- Added **Grade-Level Maturity Bands** (*Explorer 5–6*, *Voyager 7–8*, *Navigator 9–10*, *Scholar 11–12*) and optional 6-question **Star Chart Baseline Calibration** per Star System mapping *Known*, *Focus Orbit*, and *Horizon* worlds.
- Added **Global One-Time Feature Unlocks**, **Stardust (`✦`) Economy**, **Cosmic Outpost Store** (Nova Hint Beacons, Orbital Streak Shields, Time Warp Passes, 6 Starship Emblems, 4 live Cosmos Themes, 3 Victory Burst FX), and **7 Hidden Secret Badges**.
- Added Chrome 69 / Android 9 WebView `Promise.allSettled` safety and `modulePreload: false`.

## 2.0.0 — 2026-12-11
- Built the offline-first **Physics (`KINETIC`)** Star System with 4 Worlds, 10 interactive 3D physics labs (including World 4: Circuits, Snell's Law Optics, and Orbital Gravity), 30 SVG story panels, 40 check-in questions, Daily Spark spaced repetition, and offline + optional BYOK Coach Nova AI.
- Built lean native **macOS** (`Swift + AppKit + WKWebView`, tuned for Intel Late 2013 iMac / GT 750M 1 GB on macOS Sonoma) and **Android 9+** (`Java 8 + WebView + pure Android SDK`, verified on Moto X4 API 28) wrappers with automatic Canvas 2D Safe 3D fallback.
