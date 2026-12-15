import * as THREE from 'three';
import { createLabContext, attachTouchOrbit } from '../../../engine/renderer3d.js';
import { SFX } from '../../../engine/sfx.js';
import { refreshIcons } from '../../../ui/icons.js';

export function mountSim(ctx) {
  const { canvas, hudEl, controlsEl, onMissionComplete, onLiveStateChange } = ctx;
  const lab = createLabContext(canvas);
  const { scene, camera } = lab;

  const orbit = attachTouchOrbit(camera, canvas, {
    radius: 12.6,
    theta: 0.25,
    phi: 1.1,
    target: new THREE.Vector3(0, 1.1, 0),
    minRadius: 6.5,
    maxRadius: 22
  });

  const floorGrid = new THREE.GridHelper(12, 12, 0x38bdf8, 0x1e293b);
  floorGrid.position.y = -0.02;
  scene.add(floorGrid);

  // --- 4-Block Cryptographic Hash Chain ---
  const blockX = [-3.3, -1.1, 1.1, 3.3];
  const blockMeshes = [];
  const blockMats = [];
  const linkMats = [];

  for (let i = 0; i < 4; i++) {
    const mat = new THREE.MeshStandardMaterial({
      color: 0x34d399,
      emissive: 0x059669,
      emissiveIntensity: 0.35,
      roughness: 0.3,
      metalness: 0.45
    });
    const cube = new THREE.Mesh(new THREE.BoxGeometry(1.35, 1.35, 1.35), mat);
    cube.position.set(blockX[i], 0.9, 0);
    scene.add(cube);
    blockMeshes.push(cube);
    blockMats.push(mat);

    if (i < 3) {
      const lMat = new THREE.MeshStandardMaterial({
        color: 0x38bdf8,
        emissive: 0x0284c7,
        emissiveIntensity: 0.55,
        roughness: 0.25
      });
      const link = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.95, 10), lMat);
      link.rotation.z = Math.PI * 0.5;
      link.position.set((blockX[i] + blockX[i + 1]) * 0.5, 0.9, 0);
      scene.add(link);
      linkMats.push(lMat);
    }
  }

  // Floating Holographic NFT Receipt Gem above Block #4
  const nftMat = new THREE.MeshStandardMaterial({
    color: 0xa78bfa,
    emissive: 0x7c3aed,
    emissiveIntensity: 0.7,
    roughness: 0.18,
    metalness: 0.35
  });
  const nftGem = new THREE.Mesh(new THREE.OctahedronGeometry(0.55, 0), nftMat);
  nftGem.position.set(3.3, 2.5, 0);
  nftGem.visible = false;
  scene.add(nftGem);

  const nftRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.75, 0.05, 8, 22),
    new THREE.MeshStandardMaterial({ color: 0xfbbf24, emissive: 0xb45309, emissiveIntensity: 0.55 })
  );
  nftRing.rotation.x = Math.PI * 0.5;
  nftRing.position.set(3.3, 2.5, 0);
  nftRing.visible = false;
  scene.add(nftRing);

  // --- Blockchain State ---
  let tampered = false;
  let testedTamper = false;
  let reMined = false;
  let nftMinted = false;
  let hashSig = '004a9f';
  let missionDone = false;

  function checkMission() {
    if (testedTamper && reMined && !tampered && nftMinted && !missionDone) {
      missionDone = true;
      SFX.correct();
      if (typeof onMissionComplete === 'function') {
        onMissionComplete('Ledger Auditor');
      }
    }
  }

  // --- HUD ---
  hudEl.innerHTML = `
    <span data-hud="chain" class="px-2.5 py-1 rounded-lg bg-mintPop/25 border border-mintPop/60 text-xs font-mono font-bold text-mintPop">Chain: VALID</span>
    <span data-hud="hash" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono text-skyPop">Hash #4: 004a9f</span>
    <span data-hud="nft" class="px-2.5 py-1 rounded-lg bg-night/85 border border-white/10 text-xs font-mono text-goldStar">NFT: Unminted</span>
  `;
  const hudChain = hudEl.querySelector('[data-hud="chain"]');
  const hudHash = hudEl.querySelector('[data-hud="hash"]');
  const hudNft = hudEl.querySelector('[data-hud="nft"]');

  // --- Controls ---
  controlsEl.innerHTML = `
    <div class="space-y-2.5">
      <div class="grid grid-cols-3 gap-1.5">
        <button type="button" data-ctrl="tamperBtn" class="btn-game btn-slate py-2 px-2 rounded-xl text-xs font-display font-bold border border-coralPop/50 text-coralPop">Tamper #2</button>
        <button type="button" data-ctrl="mineBtn" class="btn-game btn-cyan py-2 px-2 rounded-xl text-xs font-display font-bold">Re-Mine Chain</button>
        <button type="button" data-ctrl="nftBtn" class="btn-game btn-gold py-2 px-2 rounded-xl text-xs font-display font-bold">Mint NFT</button>
      </div>
      <div class="text-[11px] text-slate-400" data-ctrl="hint">1. Tamper Block #2 to see hashes break → 2. Re-Mine Chain → 3. Mint NFT Receipt</div>
    </div>
  `;
  refreshIcons(controlsEl);

  const tamperBtn = controlsEl.querySelector('[data-ctrl="tamperBtn"]');
  const mineBtn = controlsEl.querySelector('[data-ctrl="mineBtn"]');
  const nftBtn = controlsEl.querySelector('[data-ctrl="nftBtn"]');
  const hintEl = controlsEl.querySelector('[data-ctrl="hint"]');

  function reportLiveState() {
    if (typeof onLiveStateChange !== 'function') return;
    onLiveStateChange(
      `CS Level 7 (Blockchains & NFTs): Chain=${tampered ? 'BROKEN' : 'VALID'}, TestedTamper=${testedTamper}, ReMined=${reMined}, NFTMinted=${nftMinted}, Hash=${hashSig}.`
    );
  }

  function syncUI() {
    hudChain.textContent = tampered ? 'Chain: BROKEN!' : 'Chain: VALID';
    hudChain.className = tampered
      ? 'px-2.5 py-1 rounded-lg bg-coralPop/25 border border-coralPop/60 text-xs font-mono font-bold text-coralPop'
      : 'px-2.5 py-1 rounded-lg bg-mintPop/25 border border-mintPop/60 text-xs font-mono font-bold text-mintPop';
    hudHash.textContent = tampered ? 'Hash #4: MISMATCH' : `Hash #4: ${hashSig}`;
    hudNft.textContent = nftMinted ? 'NFT #042 Verified' : 'NFT: Unminted';
    nftBtn.textContent = nftMinted ? 'NFT Minted ✓' : 'Mint NFT';
  }

  function onTamper() {
    tampered = true;
    testedTamper = true;
    SFX.locked();
    hintEl.textContent = 'Block #2 altered! Downstream hashes #2→#3→#4 broke immediately. Tap Re-Mine Chain!';
    syncUI();
    reportLiveState();
  }

  function onMine() {
    if (!tampered) {
      SFX.tap();
      hintEl.textContent = testedTamper ? 'Chain is already verified! Mint the NFT Receipt to finish.' : 'Try tampering with Block #2 first to watch the avalanche effect!';
      return;
    }
    tampered = false;
    reMined = true;
    hashSig = '008c3e';
    SFX.tap();
    hintEl.textContent = nftMinted ? 'Chain re-mined & immutable NFT receipt verified!' : 'All 4 blocks re-mined with valid proofs! Now tap Mint NFT Receipt.';
    syncUI();
    checkMission();
    reportLiveState();
  }

  function onToggleNft() {
    if (tampered) {
      SFX.locked();
      hintEl.textContent = 'Cannot mint NFT onto a broken chain — Re-Mine Chain first!';
      return;
    }
    nftMinted = !nftMinted;
    SFX.tap();
    hintEl.textContent = nftMinted
      ? testedTamper && reMined
        ? 'Immutable NFT #042 receipt locked onto Block #4!'
        : 'NFT #042 minted! Also test Tamper #2 and Re-Mine Chain to audit the ledger.'
      : 'NFT receipt hidden. Tap Mint NFT to inspect on-chain token ownership.';
    syncUI();
    checkMission();
    reportLiveState();
  }

  tamperBtn.addEventListener('click', onTamper);
  mineBtn.addEventListener('click', onMine);
  nftBtn.addEventListener('click', onToggleNft);

  syncUI();
  reportLiveState();

  const colMint = new THREE.Color(0x34d399);
  const colMintEm = new THREE.Color(0x059669);
  const colCoral = new THREE.Color(0xfb7185);
  const colCoralEm = new THREE.Color(0x9f1239);
  const colCyan = new THREE.Color(0x38bdf8);
  const colCyanEm = new THREE.Color(0x0284c7);

  lab.startLoop((dt, elapsed) => {
    const smooth = 1 - Math.exp(-9 * dt);

    for (let i = 0; i < 4; i++) {
      const broken = tampered && i >= 1;
      blockMats[i].color.lerp(broken ? colCoral : colMint, smooth);
      blockMats[i].emissive.lerp(broken ? colCoralEm : colMintEm, smooth);
      blockMeshes[i].position.y = 0.9 + Math.sin(elapsed * 2.2 + i * 0.7) * 0.06;
      if (broken) {
        blockMeshes[i].rotation.z = Math.sin(elapsed * 14 + i) * 0.06;
      } else {
        blockMeshes[i].rotation.z += (0 - blockMeshes[i].rotation.z) * smooth;
      }
    }

    for (let i = 0; i < 3; i++) {
      const broken = tampered && i >= 0;
      linkMats[i].color.lerp(broken ? colCoral : colCyan, smooth);
      linkMats[i].emissive.lerp(broken ? colCoralEm : colCyanEm, smooth);
    }

    nftGem.visible = nftMinted && !tampered;
    nftRing.visible = nftMinted && !tampered;
    if (nftGem.visible) {
      nftGem.rotation.y = elapsed * 1.6;
      nftGem.position.y = 2.5 + Math.sin(elapsed * 3.2) * 0.12;
      nftRing.rotation.z = -elapsed * 1.2;
      nftRing.position.y = nftGem.position.y;
    }
  });

  function dispose() {
    tamperBtn.removeEventListener('click', onTamper);
    mineBtn.removeEventListener('click', onMine);
    nftBtn.removeEventListener('click', onToggleNft);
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
