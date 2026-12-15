import * as THREE from 'three';
import { createLabContext, attachTouchOrbit } from '../../../engine/renderer3d.js';
import { SFX } from '../../../engine/sfx.js';
import { refreshIcons } from '../../../ui/icons.js';

export function mountSim(ctx) {
  const { canvas, hudEl, controlsEl, onMissionComplete, onLiveStateChange } = ctx;
  const lab = createLabContext(canvas);
  const { scene, camera } = lab;

  const orbit = attachTouchOrbit(camera, canvas, {
    radius: 12.2,
    theta: 0.2,
    phi: 1.12,
    target: new THREE.Vector3(0, 1.3, 0),
    minRadius: 6.5,
    maxRadius: 21
  });

  const floorGrid = new THREE.GridHelper(12, 12, 0x38bdf8, 0x1e293b);
  floorGrid.position.y = -0.02;
  scene.add(floorGrid);

  // --- Alice Vault (Left), Eve Eavesdropper (Center), Bob Vault (Right) ---
  function makeVault(x, color) {
    const g = new THREE.Group();
    g.position.set(x, 0, 0);
    scene.add(g);

    const base = new THREE.Mesh(
      new THREE.CylinderGeometry(1.15, 1.3, 0.35, 18),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.45, metalness: 0.45 })
    );
    base.position.y = 0.18;
    g.add(base);

    const bodyMat = new THREE.MeshStandardMaterial({
      color,
      emissive: 0x0f172a,
      emissiveIntensity: 0.4,
      roughness: 0.3,
      metalness: 0.45
    });
    const body = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.8, 1.5), bodyMat);
    body.position.y = 1.25;
    g.add(body);

    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 0.55,
      roughness: 0.2
    });
    const core = new THREE.Mesh(new THREE.SphereGeometry(0.46, 14, 10), coreMat);
    core.position.y = 2.65;
    g.add(core);

    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(0.68, 0.06, 8, 22),
      new THREE.MeshStandardMaterial({ color: 0xfbbf24, emissive: 0xb45309, emissiveIntensity: 0.4 })
    );
    ring.position.y = 2.65;
    g.add(ring);

    return { g, bodyMat, coreMat, core, ring };
  }

  const aliceVault = makeVault(-3.1, 0x334155);
  const bobVault = makeVault(3.1, 0x334155);

  // Eve's Interceptor Pod in the Center
  const eveMat = new THREE.MeshStandardMaterial({
    color: 0xfb7185,
    emissive: 0x881337,
    emissiveIntensity: 0.45,
    roughness: 0.35,
    metalness: 0.5
  });
  const evePod = new THREE.Mesh(new THREE.OctahedronGeometry(0.68, 0), eveMat);
  evePod.position.set(0, 1.5, 0);
  scene.add(evePod);

  // Public Channel Beam
  const channelMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0284c7,
    emissiveIntensity: 0.45
  });
  const channelBar = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 6.2, 10), channelMat);
  channelBar.rotation.z = Math.PI * 0.5;
  channelBar.position.set(0, 1.5, 0);
  scene.add(channelBar);

  // Flying Public Key Packets (A -> Bob, B -> Alice)
  const pktA = new THREE.Mesh(
    new THREE.SphereGeometry(0.2, 12, 8),
    new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 0.8 })
  );
  pktA.position.set(-3.1, 1.5, 0.25);
  scene.add(pktA);

  const pktB = new THREE.Mesh(
    new THREE.SphereGeometry(0.2, 12, 8),
    new THREE.MeshStandardMaterial({ color: 0xfbbf24, emissive: 0xb45309, emissiveIntensity: 0.8 })
  );
  pktB.position.set(3.1, 1.5, -0.25);
  scene.add(pktB);

  // --- Diffie-Hellman State (Public p=23, g=5) ---
  const P = 23;
  const G = 5;
  let privA = 6;
  let privB = 4;
  let exchanged = false;
  let locked = false;
  let exchangeAnim = 0;
  let missionDone = false;

  function modPow(base, exp, mod) {
    let res = 1;
    let b = base % mod;
    let e = exp;
    while (e > 0) {
      if (e % 2 === 1) res = (res * b) % mod;
      e = Math.floor(e / 2);
      b = (b * b) % mod;
    }
    return res;
  }

  function getKeys() {
    const pubA = modPow(G, privA, P);
    const pubB = modPow(G, privB, P);
    const secretA = modPow(pubB, privA, P);
    const secretB = modPow(pubA, privB, P);
    return { pubA, pubB, secretA, secretB };
  }

  // --- HUD ---
  hudEl.innerHTML = `
    <span data-hud="pub" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono text-skyPop">Public g=5, p=23</span>
    <span data-hud="eve" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono text-coralPop">Eve: Waiting</span>
    <span data-hud="sec" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono font-bold text-goldStar">Secret: Unlocked</span>
  `;
  const hudPub = hudEl.querySelector('[data-hud="pub"]');
  const hudEve = hudEl.querySelector('[data-hud="eve"]');
  const hudSec = hudEl.querySelector('[data-hud="sec"]');

  // --- Controls ---
  controlsEl.innerHTML = `
    <div class="space-y-2">
      <div class="grid grid-cols-2 gap-3 text-xs">
        <label class="space-y-1">
          <div class="flex justify-between font-mono text-slate-300"><span>Alice Private a</span><span data-val="a" class="text-skyPop font-bold">6</span></div>
          <input data-ctrl="slA" type="range" min="2" max="12" step="1" value="6" class="w-full accent-skyPop" />
        </label>
        <label class="space-y-1">
          <div class="flex justify-between font-mono text-slate-300"><span>Bob Private b</span><span data-val="b" class="text-goldStar font-bold">4</span></div>
          <input data-ctrl="slB" type="range" min="2" max="12" step="1" value="4" class="w-full accent-goldStar" />
        </label>
      </div>
      <div class="flex items-center gap-2">
        <button type="button" data-ctrl="exBtn" class="btn-game btn-cyan flex-1 py-2 px-3 rounded-xl text-xs font-display font-bold">1. Exchange Public Keys</button>
        <button type="button" data-ctrl="lockBtn" class="btn-game btn-gold flex-1 py-2 px-3 rounded-xl text-xs font-display font-bold">2. Lock Shared Secret</button>
      </div>
      <div class="text-[11px] text-slate-400" data-ctrl="hint">Choose private keys, exchange public mixes, then lock the shared emerald secret!</div>
    </div>
  `;
  refreshIcons(controlsEl);

  const slA = controlsEl.querySelector('[data-ctrl="slA"]');
  const slB = controlsEl.querySelector('[data-ctrl="slB"]');
  const valA = controlsEl.querySelector('[data-val="a"]');
  const valB = controlsEl.querySelector('[data-val="b"]');
  const exBtn = controlsEl.querySelector('[data-ctrl="exBtn"]');
  const lockBtn = controlsEl.querySelector('[data-ctrl="lockBtn"]');
  const hintEl = controlsEl.querySelector('[data-ctrl="hint"]');

  function reportLiveState() {
    if (typeof onLiveStateChange !== 'function') return;
    const k = getKeys();
    onLiveStateChange(
      `CS Level 6 (Public-Key Encryption): AlicePriv=${privA}, BobPriv=${privB}, PubA=${k.pubA}, PubB=${k.pubB}, Exchanged=${exchanged}, Locked=${locked}, SharedSecret=${locked ? k.secretA : 'NONE'}.`
    );
  }

  function syncUI() {
    const k = getKeys();
    valA.textContent = String(privA);
    valB.textContent = String(privB);
    lockBtn.disabled = !exchanged;
    lockBtn.style.opacity = exchanged ? '1' : '0.45';
    hudPub.textContent = exchanged ? `Sent A=${k.pubA}, B=${k.pubB}` : 'Public g=5, p=23';
    hudEve.textContent = locked ? 'Eve: #?@! (Blocked)' : exchanged ? `Eve sees ${k.pubA},${k.pubB} ≠ Secret` : 'Eve: Listening';
    hudSec.textContent = locked ? `Match: S=${k.secretA}` : 'Secret: Pending';
    hudSec.className = locked
      ? 'px-2.5 py-1 rounded-lg bg-mintPop/25 border border-mintPop/60 text-xs font-mono font-bold text-mintPop'
      : 'px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono font-bold text-goldStar';
  }

  function onSlider() {
    privA = Number(slA.value);
    privB = Number(slB.value);
    exchanged = false;
    locked = false;
    exchangeAnim = 0;
    hintEl.textContent = 'Private keys updated — tap Exchange Public Keys!';
    syncUI();
    reportLiveState();
  }

  function onExchange() {
    exchanged = true;
    locked = false;
    exchangeAnim = 1.0;
    SFX.tap();
    const k = getKeys();
    hintEl.textContent = `Public keys A=${k.pubA} and B=${k.pubB} crossed the channel! Eve cannot reverse them.`;
    syncUI();
    reportLiveState();
  }

  function onLock() {
    if (!exchanged) return;
    locked = true;
    const k = getKeys();
    hintEl.textContent = `Both vaults derived S=${k.secretA} independently! Eve sees only scrambled ciphertext.`;
    syncUI();
    if (!missionDone) {
      missionDone = true;
      SFX.correct();
      if (typeof onMissionComplete === 'function') {
        onMissionComplete('Cipher Guardian');
      }
    } else {
      SFX.tap();
    }
    reportLiveState();
  }

  slA.addEventListener('input', onSlider);
  slB.addEventListener('input', onSlider);
  exBtn.addEventListener('click', onExchange);
  lockBtn.addEventListener('click', onLock);

  syncUI();
  reportLiveState();

  const colCyan = new THREE.Color(0x38bdf8);
  const colGold = new THREE.Color(0xfbbf24);
  const colMint = new THREE.Color(0x34d399);
  const colCoral = new THREE.Color(0xfb7185);
  const colMintEm = new THREE.Color(0x059669);
  const colCyanEm = new THREE.Color(0x0284c7);

  lab.startLoop((dt, elapsed) => {
    const smooth = 1 - Math.exp(-8 * dt);

    if (exchangeAnim > 0) {
      exchangeAnim = Math.max(0, exchangeAnim - dt * 0.9);
      const t = 1 - exchangeAnim;
      pktA.position.x = -3.1 + 6.2 * t;
      pktB.position.x = 3.1 - 6.2 * t;
    } else {
      pktA.position.x = exchanged ? 3.1 : -3.1;
      pktB.position.x = exchanged ? -3.1 : 3.1;
    }

    aliceVault.ring.rotation.y = elapsed * (locked ? 2.4 : 0.8);
    aliceVault.ring.rotation.x = Math.PI * 0.35;
    bobVault.ring.rotation.y = -elapsed * (locked ? 2.4 : 0.8);
    bobVault.ring.rotation.x = Math.PI * 0.35;

    evePod.rotation.y = elapsed * 1.4;
    evePod.rotation.x = elapsed * 0.9;
    evePod.position.y = 1.5 + Math.sin(elapsed * 3) * 0.12;

    aliceVault.coreMat.color.lerp(locked ? colMint : colCyan, smooth);
    aliceVault.coreMat.emissive.lerp(locked ? colMintEm : colCyanEm, smooth);
    bobVault.coreMat.color.lerp(locked ? colMint : colGold, smooth);
    bobVault.coreMat.emissive.lerp(locked ? colMintEm : colCyanEm, smooth);
    channelMat.color.lerp(locked ? colMint : exchanged ? colGold : colCyan, smooth);
    eveMat.color.lerp(colCoral, smooth);
    eveMat.emissiveIntensity = locked ? 0.25 : 0.55 + Math.sin(elapsed * 5) * 0.2;
  });

  function dispose() {
    slA.removeEventListener('input', onSlider);
    slB.removeEventListener('input', onSlider);
    exBtn.removeEventListener('click', onExchange);
    lockBtn.removeEventListener('click', onLock);
    orbit.dispose();
    lab.dispose();
  }

  return {
    get isFallback() {
      return lab.isFallback;
    },
    dispose,
    resetCamera: () => orbit.reset()
  };
}
