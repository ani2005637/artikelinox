import * as THREE from 'three';

let cachedMaterials = null;

function createBrushedSteelTextures(seed = 1, size = 512) {
  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = size;
  colorCanvas.height = size;
  const cCtx = colorCanvas.getContext('2d');

  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = size;
  roughCanvas.height = size;
  const rCtx = roughCanvas.getContext('2d');

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext('2d');

  cCtx.fillStyle = '#d4dbe3';
  cCtx.fillRect(0, 0, size, size);

  rCtx.fillStyle = '#404040'; // crisp satin brushed sheen (~0.25)
  rCtx.fillRect(0, 0, size, size);

  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, size, size);

  // Anisotropic rolled sheet tonal banding
  for (let y = 0; y < size; y += 2) {
    const wave =
      Math.sin((y / size) * Math.PI * 8 + seed) * 7 +
      Math.cos((y / size) * Math.PI * 22 + seed * 1.7) * 3;
    const base = 212 + Math.round(wave);
    cCtx.fillStyle = `rgb(${base}, ${base + 3}, ${base + 6})`;
    cCtx.fillRect(0, y, size, 2);
  }

  let s = 2026 + seed * 131;
  const rand = () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };

  // Fine No. 4 satin directional hairline streaks (fast startup!)
  for (let i = 0; i < 2200; i++) {
    const y = rand() * size;
    const x = rand() * size;
    const len = 90 + rand() * 340;
    const thick = 0.55 + rand() * 1.15;
    const delta = (rand() - 0.5) * 48;

    const shade = Math.max(158, Math.min(250, Math.round(212 + delta)));
    cCtx.fillStyle = `rgba(${shade}, ${shade + 2}, ${shade + 5}, ${0.14 + rand() * 0.25})`;
    cCtx.fillRect(x, y, len, thick);
    if (x + len > size) cCtx.fillRect(x - size, y, len, thick);

    const rShade = Math.max(36, Math.min(112, Math.round(64 + (rand() - 0.5) * 52)));
    rCtx.fillStyle = `rgba(${rShade}, ${rShade}, ${rShade}, ${0.28 + rand() * 0.26})`;
    rCtx.fillRect(x, y, len, thick);
    if (x + len > size) rCtx.fillRect(x - size, y, len, thick);

    const bShade = Math.max(88, Math.min(170, Math.round(128 + delta * 0.9)));
    bCtx.fillStyle = `rgba(${bShade}, ${bShade}, ${bShade}, 0.35)`;
    bCtx.fillRect(x, y, len, thick);
    if (x + len > size) bCtx.fillRect(x - size, y, len, thick);
  }

  const configure = (canvas, isColor = false) => {
    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(1.5, 1.5);
    tex.anisotropy = 8;
    if (isColor) tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  };

  return {
    map: configure(colorCanvas, true),
    roughnessMap: configure(roughCanvas, false),
    bumpMap: configure(bumpCanvas, false),
  };
}

function createControllerDisplayTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#071113';
  ctx.fillRect(0, 0, 256, 128);

  ctx.strokeStyle = '#1d373d';
  ctx.lineWidth = 5;
  ctx.strokeRect(8, 8, 240, 112);

  // Indicators
  ctx.fillStyle = '#4ad295';
  ctx.beginPath();
  ctx.arc(36, 38, 6, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#2fa1a6';
  ctx.beginPath();
  ctx.arc(36, 66, 6, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#64c2c6';
  ctx.font = 'bold 14px monospace';
  ctx.fillText('COOLING', 54, 43);

  ctx.fillStyle = '#949a9d';
  ctx.font = 'bold 13px monospace';
  ctx.fillText('SET +2°C', 54, 71);

  ctx.fillStyle = '#73d4d8';
  ctx.font = 'bold 54px monospace';
  ctx.textAlign = 'right';
  ctx.fillText('2.0°', 228, 94);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createSoftGlowTexture() {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  const grad = ctx.createRadialGradient(size / 2, size / 2, 2, size / 2, size / 2, size / 2);
  grad.addColorStop(0, 'rgba(255,255,255,1)');
  grad.addColorStop(0.35, 'rgba(255,255,255,0.55)');
  grad.addColorStop(0.7, 'rgba(255,255,255,0.12)');
  grad.addColorStop(1, 'rgba(255,255,255,0)');

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createFloorPatternTexture() {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#0d1c1c';
  ctx.fillRect(0, 0, size, size);

  ctx.strokeStyle = 'rgba(32, 128, 136, 0.18)';
  ctx.lineWidth = 2;
  ctx.strokeRect(1, 1, size - 2, size - 2);

  ctx.strokeStyle = 'rgba(128, 128, 128, 0.08)';
  ctx.lineWidth = 1;
  for (let i = 1; i < 4; i++) {
    const p = (size / 4) * i;
    ctx.beginPath();
    ctx.moveTo(p, 0);
    ctx.lineTo(p, size);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, p);
    ctx.lineTo(size, p);
    ctx.stroke();
  }

  ctx.fillStyle = 'rgba(47, 161, 166, 0.55)';
  ctx.fillRect(0, 0, 14, 2);
  ctx.fillRect(0, 0, 2, 14);

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(14, 14);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

export function getKitchenMaterials() {
  if (cachedMaterials) return cachedMaterials;

  const steelTex = createBrushedSteelTextures(1, 512);
  const darkSteelTex = createBrushedSteelTextures(4, 256);
  const controllerTex = createControllerDisplayTexture();

  const brushedSteel = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#dde3eb'),
    map: steelTex.map,
    roughnessMap: steelTex.roughnessMap,
    bumpMap: steelTex.bumpMap,
    bumpScale: 0.0022,
    metalness: 1.0,
    roughness: 0.25,
    clearcoat: 0.22,
    clearcoatRoughness: 0.2,
    envMapIntensity: 1.35,
  });

  const brightSteel = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#f2f6fa'),
    roughnessMap: steelTex.roughnessMap,
    metalness: 1.0,
    roughness: 0.1,
    clearcoat: 0.45,
    clearcoatRoughness: 0.08,
    envMapIntensity: 1.6,
  });

  const darkSteel = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#5a6370'),
    map: darkSteelTex.map,
    roughnessMap: darkSteelTex.roughnessMap,
    metalness: 0.94,
    roughness: 0.34,
    envMapIntensity: 1.1,
  });

  const castIron = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#1c2026'),
    metalness: 0.62,
    roughness: 0.68,
  });

  const rubberGasket = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#13161b'),
    metalness: 0.08,
    roughness: 0.82,
  });

  const copperAccent = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#208088'),
    roughnessMap: steelTex.roughnessMap,
    metalness: 0.88,
    roughness: 0.22,
    clearcoat: 0.38,
    clearcoatRoughness: 0.14,
    envMapIntensity: 1.5,
  });

  const brassBurner = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#98a2a6'),
    metalness: 0.96,
    roughness: 0.24,
    envMapIntensity: 1.4,
  });

  const glassDark = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#273545'),
    metalness: 0.12,
    roughness: 0.06,
    transmission: 0.62,
    transparent: true,
    opacity: 0.68,
    ior: 1.5,
    thickness: 0.06,
  });

  const waterStream = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#a8dcff'),
    emissive: new THREE.Color('#3b8ec4'),
    emissiveIntensity: 0.45,
    metalness: 0.05,
    roughness: 0.04,
    transparent: true,
    opacity: 0.72,
    clearcoat: 1.0,
  });

  const iceMaterial = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#d2ecfa'),
    emissive: new THREE.Color('#4d8cb8'),
    emissiveIntensity: 0.22,
    metalness: 0.08,
    roughness: 0.12,
    clearcoat: 0.95,
    transparent: true,
    opacity: 0.86,
  });

  const ledWarm = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#7de2e6'),
    emissive: new THREE.Color('#2fa1a6'),
    emissiveIntensity: 2.8,
    roughness: 0.15,
    toneMapped: false,
  });

  const ledCool = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#bfe5ff'),
    emissive: new THREE.Color('#4da6ff'),
    emissiveIntensity: 2.2,
    roughness: 0.15,
    toneMapped: false,
  });

  const laserBeam = new THREE.MeshBasicMaterial({
    color: new THREE.Color('#84f2f6'),
    transparent: true,
    opacity: 0.96,
    toneMapped: false,
  });

  const espressoStream = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#3b2214'),
    emissive: new THREE.Color('#1e7e83'),
    emissiveIntensity: 0.28,
    roughness: 0.1,
    metalness: 0.15,
  });

  const controllerScreen = new THREE.MeshStandardMaterial({
    map: controllerTex,
    emissive: new THREE.Color('#2fa1a6'),
    emissiveMap: controllerTex,
    emissiveIntensity: 0.95,
    roughness: 0.18,
    metalness: 0.1,
  });

  const floorPattern = createFloorPatternTexture();
  const softGlowTex = createSoftGlowTexture();

  cachedMaterials = {
    brushedSteel,
    brightSteel,
    darkSteel,
    castIron,
    rubberGasket,
    copperAccent,
    brassBurner,
    glassDark,
    waterStream,
    iceMaterial,
    ledWarm,
    ledCool,
    laserBeam,
    espressoStream,
    controllerScreen,
    floorPattern,
    softGlowTex,
  };

  return cachedMaterials;
}
