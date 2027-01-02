/* ==========================================================================
   AULIÉ PATISSERIE — Interactive 3D Atelier Kitchen (Three.js)
   100% Client-Side & GitHub Pages Compatible
   ========================================================================== */

import * as THREE from 'three';
import { OrbitControls } from './vendor/OrbitControls.js';

const STATIONS = {
  overview: {
    id: 'overview',
    num: '00',
    eyebrow: 'ARCHITECTURAL OVERVIEW',
    title: 'AULIÉ Flagship Atelier Kitchen',
    temp: '21°C · Salon',
    time: '05:00 – 20:00',
    description:
      'Explore our open-concept Parisian patisserie kitchen in Duri Kosambi, Jakarta Barat. Drag to orbit 360°, scroll to zoom, or select any numbered station to glide inside our daily small-batch craft.',
    highlights: [
      '24-Hour Cold-Proofed French Butter Brioche',
      'Fresh Morning & Afternoon Batches (09:00 & 14:00)',
      'Hand-Glazed to Order with Whole Ingredients',
    ],
    ctaLabel: 'Preview Kunafa Pistachio',
    ctaProduct: 'kunafa-pistachio',
    secondaryHref: 'menu.html',
    secondaryLabel: 'Full Menu',
    camPos: [8.1, 6.3, 8.8],
    target: [-0.2, 1.05, -0.2],
  },
  proofing: {
    id: 'proofing',
    num: '01',
    eyebrow: 'STATION 01 · FERMENTATION',
    title: '24-Hour Cold Proofing Cabinet',
    temp: '4°C · 75% RH',
    time: 'Rested 24 Hours',
    description:
      'Every AULIÉ donut begins a day ahead. Cultured Normandy-style butter brioche dough rests slowly inside our climate-controlled brass proofing chamber, creating a featherlight, never-greasy crumb.',
    highlights: [
      'Slow 24-hour cold retardation at 4°C',
      'Deep natural butter aroma without shortcuts',
      'Airy cloud-soft crumb that stays tender all day',
    ],
    ctaLabel: 'Read Our Story',
    ctaHref: 'story.html',
    secondaryHref: 'menu.html',
    secondaryLabel: 'View Creations',
    camPos: [-0.6, 2.55, 0.45],
    target: [-3.55, 1.45, -3.35],
    pinPos: [-3.55, 3.05, -3.35],
  },
  oven: {
    id: 'oven',
    num: '02',
    eyebrow: 'STATION 02 · ARTISAN HEARTH',
    title: 'Golden Deck Oven & Salt Bread Hearth',
    temp: '210°C · Stone Deck',
    time: '09:00 & 14:00 Drops',
    description:
      'Our deep-burgundy double-deck hearth bakes butter-laminated Fleur de Sel and Black Truffle Salt Bread directly on heated stone, caramelizing the base to crisp golden perfection.',
    highlights: [
      'Stone-deck caramelization with cultured butter core',
      'Finished warm with Guérande fleur de sel & Maldon flakes',
      'Small batches pulled fresh at 09:00 and 14:00 daily',
    ],
    ctaLabel: 'Preview Butter Salt Bread (Rp 17K)',
    ctaProduct: 'salt-bread-butter',
    secondaryProduct: 'salt-bread-truffle',
    secondaryLabel: 'Truffle Salt (Rp 22K)',
    camPos: [0.55, 2.5, 0.95],
    target: [0.45, 1.38, -3.2],
    pinPos: [0.45, 2.95, -3.2],
  },
  glazing: {
    id: 'glazing',
    num: '03',
    eyebrow: 'STATION 03 · FINISHING ISLAND',
    title: 'Marble Glazing & Kunafa Island',
    temp: '19°C · Travertine',
    time: 'Glazed to Order',
    description:
      'At the heart of the atelier, our pastry chefs dip pillowy brioche rings into stone-ground pistachio crème and 70% dark chocolate ganache, crowning each piece with crispy toasted kunafa and almond slivers.',
    highlights: [
      'Roasted Bronte-style pistachio crème & toasted kataifi',
      '70% single-origin dark chocolate ganache & toasted almonds',
      'Zero artificial essences — pure patisserie balance',
    ],
    ctaLabel: 'Preview Kunafa Pistachio (Rp 29K)',
    ctaProduct: 'kunafa-pistachio',
    secondaryProduct: 'choco-bomb',
    secondaryLabel: 'Choco Bomb (Rp 29K)',
    camPos: [2.45, 2.55, 3.05],
    target: [-0.2, 1.05, 0.15],
    pinPos: [-0.2, 2.05, 0.15],
  },
  salon: {
    id: 'salon',
    num: '04',
    eyebrow: 'STATION 04 · SALON DE THÉ',
    title: 'Display Cloches & Espresso Bar',
    temp: '93°C · Espresso',
    time: 'Open 09:00 – 20:00',
    description:
      'Freshly dressed creations rest beneath crystal glass cloches beside our brushed-brass espresso bar, where single-origin Ethiopian café crème and first-harvest Uji matcha are poured to pair.',
    highlights: [
      'Single-Origin Café Crème (Rp 22K) & Uji Matcha (Rp 28K)',
      'French Earl Grey & House Madagascar Vanilla Bean Latte',
      'Warm travertine counter designed for unhurried mornings',
    ],
    ctaLabel: 'Add Café Crème (Rp 22K)',
    ctaQuickAdd: 'cafe-creme',
    secondaryHref: 'menu.html',
    secondaryLabel: 'All Pairings',
    camPos: [0.35, 2.5, 3.65],
    target: [3.35, 1.28, 0.65],
    pinPos: [3.35, 2.38, 0.65],
  },
  coffret: {
    id: 'coffret',
    num: '05',
    eyebrow: 'STATION 05 · BESPOKE GIFTING',
    title: 'Satin-Ribbon Coffret Bar',
    temp: 'Hand-Tied',
    time: 'Same-Day Close 15:00',
    description:
      'Each AULIÉ Signature Coffret is curated by hand in warm ivory keepsake boxes, nestled with six artisan creations and finished with our signature champagne satin bow for thoughtful gifting.',
    highlights: [
      'AULIÉ Signature Coffret Box of 6 (Rp 155K)',
      'Custom handwritten gift card & champagne satin ribbon',
      'Curated Jakarta courier delivery or Duri Kosambi pickup',
    ],
    ctaLabel: 'Preview Signature Coffret (Rp 155K)',
    ctaProduct: 'signature-coffret',
    secondaryHref: 'contact.html',
    secondaryLabel: 'Bespoke Inquiry',
    camPos: [-0.55, 2.45, 4.45],
    target: [-3.35, 1.05, 1.85],
    pinPos: [-3.35, 2.05, 1.85],
  },
};

const MOODS = {
  predawn: {
    bg: 0xeae2d9,
    fog: 0xeae2d9,
    ambientColor: 0xcbd5f0,
    ambientInt: 0.45,
    sunColor: 0x9db4e2,
    sunInt: 0.65,
    sunPos: [-9, 5.5, 3.5],
    pendantInt: 2.8,
    ovenGlowInt: 3.1,
    proofGlowInt: 1.5,
    windowColor: 0x8ea6d8,
    beamOpacity: 0.05,
    statusText: '05:00 · Pre-Dawn Cold Proof & Hearth Warm-Up',
  },
  morning: {
    bg: 0xf4eee4,
    fog: 0xf4eee4,
    ambientColor: 0xfff6ea,
    ambientInt: 0.85,
    sunColor: 0xffe4bc,
    sunInt: 2.15,
    sunPos: [-10, 7.8, 4.2],
    pendantInt: 1.45,
    ovenGlowInt: 2.2,
    proofGlowInt: 0.9,
    windowColor: 0xfff1d6,
    beamOpacity: 0.14,
    statusText: '09:00 · First Morning Batch Freshly Glazed',
  },
  afternoon: {
    bg: 0xf0e5d7,
    fog: 0xf0e5d7,
    ambientColor: 0xffe9d2,
    ambientInt: 0.72,
    sunColor: 0xffc482,
    sunInt: 1.85,
    sunPos: [-8.5, 5.2, 6.2],
    pendantInt: 2.1,
    ovenGlowInt: 2.6,
    proofGlowInt: 1.0,
    windowColor: 0xffddb2,
    beamOpacity: 0.11,
    statusText: '14:00 · Afternoon Salt Bread & Glazing Drop',
  },
};

/* Procedural Canvas Textures (Zero external image downloads needed) */
function createHerringboneTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#e5d6c1';
  ctx.fillRect(0, 0, 512, 512);

  const plankW = 64;
  const plankH = 22;
  for (let y = -64; y < 576; y += plankH) {
    for (let x = -64; x < 576; x += plankW) {
      const shade = ((x * 7 + y * 13) % 5) - 2;
      const r = 226 + shade * 4;
      const g = 211 + shade * 4;
      const b = 190 + shade * 3;
      ctx.fillStyle = `rgb(${r},${g},${b})`;
      ctx.fillRect(x + 1, y + 1, plankW - 2, plankH - 2);
      ctx.strokeStyle = 'rgba(130, 105, 82, 0.14)';
      ctx.lineWidth = 1;
      ctx.strokeRect(x + 0.5, y + 0.5, plankW - 1, plankH - 1);
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3.5, 3.0);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createMarbleTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#f5efe6';
  ctx.fillRect(0, 0, 512, 512);

  for (let i = 0; i < 38; i++) {
    ctx.beginPath();
    let x = Math.random() * 512;
    let y = Math.random() * 512;
    ctx.moveTo(x, y);
    for (let s = 0; s < 6; s++) {
      x += (Math.random() - 0.3) * 110;
      y += (Math.random() - 0.4) * 90;
      ctx.lineTo(x, y);
    }
    ctx.strokeStyle = `rgba(182, 165, 144, ${0.07 + Math.random() * 0.11})`;
    ctx.lineWidth = 1 + Math.random() * 3.5;
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createBrandPlaqueTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 160;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#f4ede3';
  ctx.fillRect(0, 0, 512, 160);

  ctx.strokeStyle = '#c8af8c';
  ctx.lineWidth = 3;
  ctx.strokeRect(10, 10, 492, 140);

  ctx.fillStyle = '#5c1a29';
  ctx.font = '500 54px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('A U L I É', 256, 68);

  ctx.fillStyle = '#8c7b73';
  ctx.font = '500 18px sans-serif';
  ctx.fillText('P A T I S S E R I E   ·   A T E L I E R', 256, 118);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/* Helper to build a detailed miniature 3D Donut */
function createDonutMesh(glazeColor, toppingType, scale = 1) {
  const group = new THREE.Group();
  const doughMat = new THREE.MeshStandardMaterial({
    color: 0xdca565,
    roughness: 0.72,
    metalness: 0.02,
  });
  const dough = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.075, 16, 28), doughMat);
  dough.rotation.x = Math.PI / 2;
  dough.castShadow = true;
  dough.receiveShadow = true;
  group.add(dough);

  const glazeMat = new THREE.MeshStandardMaterial({
    color: glazeColor,
    roughness: toppingType === 'choco' ? 0.18 : 0.32,
    metalness: 0.05,
  });
  const glaze = new THREE.Mesh(
    new THREE.TorusGeometry(0.158, 0.068, 14, 26),
    glazeMat
  );
  glaze.rotation.x = Math.PI / 2;
  glaze.position.y = 0.026;
  glaze.scale.set(1.02, 1.02, 0.72);
  group.add(glaze);

  // Sprinkle / Kunafa / Almond details
  const accentColor =
    toppingType === 'pistachio'
      ? 0xc8963e
      : toppingType === 'choco'
      ? 0xe8d4b4
      : toppingType === 'rose'
      ? 0xa82542
      : 0xd9a14a;
  const crumbMat = new THREE.MeshStandardMaterial({ color: accentColor, roughness: 0.65 });
  const crumbGeo =
    toppingType === 'pistachio'
      ? new THREE.CylinderGeometry(0.008, 0.008, 0.065, 5)
      : new THREE.BoxGeometry(0.032, 0.01, 0.018);

  for (let i = 0; i < 14; i++) {
    const angle = (i / 14) * Math.PI * 2 + (i % 2) * 0.15;
    const rad = 0.13 + (i % 3) * 0.022;
    const crumb = new THREE.Mesh(crumbGeo, crumbMat);
    crumb.position.set(Math.cos(angle) * rad, 0.072, Math.sin(angle) * rad);
    crumb.rotation.set(Math.random() * 0.8, angle + 0.6, Math.random() * 1.4);
    group.add(crumb);
  }

  group.scale.setScalar(scale);
  return group;
}

/* Helper to build a golden crescent Salt Bread (Shio Pan) */
function createSaltBreadMesh(isTruffle = false, scale = 1) {
  const group = new THREE.Group();
  const breadMat = new THREE.MeshStandardMaterial({
    color: isTruffle ? 0x8f633d : 0xd5974e,
    roughness: 0.62,
  });

  const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.075, 0.19, 8, 14), breadMat);
  body.rotation.z = Math.PI / 2;
  body.scale.set(1, 1, 0.78);
  body.castShadow = true;
  group.add(body);

  // Sea salt or chive crystals
  const speckMat = new THREE.MeshStandardMaterial({
    color: isTruffle ? 0x4c7c3e : 0xfbf7f0,
    roughness: 0.3,
  });
  const speckGeo = new THREE.BoxGeometry(0.016, 0.012, 0.016);
  for (let i = 0; i < 7; i++) {
    const s = new THREE.Mesh(speckGeo, speckMat);
    s.position.set((i - 3) * 0.032, 0.068, ((i % 3) - 1) * 0.022);
    s.rotation.y = i;
    group.add(s);
  }

  group.scale.setScalar(scale);
  return group;
}

function initAtelier3D() {
  const container = document.getElementById('atelier-3d-stage');
  if (!container) return;

  const loadingEl = document.getElementById('atelier-3d-loading');
  const pinsLayer = document.getElementById('atelier-pins-layer');

  // Check WebGL availability
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  } catch {
    if (loadingEl) {
      loadingEl.innerHTML =
        '<p class="atelier-fallback-msg">WebGL 3D is unavailable in this browser. Explore our creations in the <a href="menu.html" style="text-decoration:underline">Signature Menu</a>.</p>';
    }
    return;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(container.clientWidth, container.clientHeight);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.06;
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(MOODS.morning.bg);
  scene.fog = new THREE.FogExp2(MOODS.morning.fog, 0.026);

  const camera = new THREE.PerspectiveCamera(
    38,
    container.clientWidth / container.clientHeight,
    0.1,
    80
  );
  camera.position.set(...STATIONS.overview.camPos);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.06;
  controls.minDistance = 3.2;
  controls.maxDistance = 17.5;
  controls.maxPolarAngle = Math.PI * 0.475;
  controls.minPolarAngle = 0.22;
  controls.target.set(...STATIONS.overview.target);

  // Shared Materials
  const floorTex = createHerringboneTexture();
  const marbleTex = createMarbleTexture();
  const plaqueTex = createBrandPlaqueTexture();

  const plasterMat = new THREE.MeshStandardMaterial({ color: 0xf4ede3, roughness: 0.9 });
  const trimMat = new THREE.MeshStandardMaterial({ color: 0xe6dac9, roughness: 0.78 });
  const travertineMat = new THREE.MeshStandardMaterial({
    map: marbleTex,
    color: 0xf8f3eb,
    roughness: 0.34,
    metalness: 0.04,
  });
  const oakMat = new THREE.MeshStandardMaterial({ color: 0xcab08f, roughness: 0.72 });
  const brassMat = new THREE.MeshStandardMaterial({
    color: 0xd4b483,
    roughness: 0.28,
    metalness: 0.82,
  });
  const burgundyMat = new THREE.MeshStandardMaterial({
    color: 0x6b1d2e,
    roughness: 0.4,
    metalness: 0.14,
  });
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    roughness: 0.08,
    metalness: 0.05,
    transmission: 0.72,
    transparent: true,
    opacity: 0.38,
    ior: 1.45,
  });
  const ceramicMat = new THREE.MeshStandardMaterial({ color: 0xfdfaf5, roughness: 0.24 });

  // Lights
  const ambientLight = new THREE.AmbientLight(MOODS.morning.ambientColor, MOODS.morning.ambientInt);
  scene.add(ambientLight);

  const hemiLight = new THREE.HemisphereLight(0xfffaf2, 0xd8c7b0, 0.52);
  scene.add(hemiLight);

  const sunLight = new THREE.DirectionalLight(MOODS.morning.sunColor, MOODS.morning.sunInt);
  sunLight.position.set(...MOODS.morning.sunPos);
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.width = 2048;
  sunLight.shadow.mapSize.height = 2048;
  sunLight.shadow.camera.near = 2;
  sunLight.shadow.camera.far = 28;
  sunLight.shadow.camera.left = -8.5;
  sunLight.shadow.camera.right = 8.5;
  sunLight.shadow.camera.top = 8.5;
  sunLight.shadow.camera.bottom = -8.5;
  sunLight.shadow.bias = -0.0005;
  scene.add(sunLight);

  const fillLight = new THREE.DirectionalLight(0xfff0dc, 0.42);
  fillLight.position.set(8, 6, 7);
  scene.add(fillLight);

  // =========================================================================
  // 1. ARCHITECTURAL SHELL (Plinth, Floor, Cutaway Walls, Arched Window)
  // =========================================================================
  const shellGroup = new THREE.Group();
  scene.add(shellGroup);

  // Ground shadow catcher plane outside plinth
  const outerGround = new THREE.Mesh(
    new THREE.PlaneGeometry(60, 60),
    new THREE.ShadowMaterial({ opacity: 0.1 })
  );
  outerGround.rotation.x = -Math.PI / 2;
  outerGround.position.y = -0.44;
  outerGround.receiveShadow = true;
  shellGroup.add(outerGround);

  // Honed Travertine Plinth
  const plinth = new THREE.Mesh(new THREE.BoxGeometry(11.6, 0.42, 9.6), trimMat);
  plinth.position.set(0, -0.22, 0);
  plinth.receiveShadow = true;
  plinth.castShadow = true;
  shellGroup.add(plinth);

  // Subtle brass plinth accent band
  const plinthTrim = new THREE.Mesh(new THREE.BoxGeometry(11.66, 0.045, 9.66), brassMat);
  plinthTrim.position.set(0, -0.03, 0);
  shellGroup.add(plinthTrim);

  // Herringbone Floor
  const floor = new THREE.Mesh(
    new THREE.BoxGeometry(11.0, 0.04, 9.0),
    new THREE.MeshStandardMaterial({ map: floorTex, roughness: 0.65 })
  );
  floor.position.set(0, 0.0, 0);
  floor.receiveShadow = true;
  shellGroup.add(floor);

  // Back Wall (z = -4.5)
  const backWall = new THREE.Mesh(new THREE.BoxGeometry(11.3, 4.35, 0.28), plasterMat);
  backWall.position.set(0, 2.18, -4.5);
  backWall.receiveShadow = true;
  backWall.castShadow = true;
  shellGroup.add(backWall);

  // Wall Molding Panel & Baseboard (Back Wall)
  const backBaseboard = new THREE.Mesh(new THREE.BoxGeometry(11.0, 0.22, 0.06), trimMat);
  backBaseboard.position.set(0, 0.12, -4.34);
  shellGroup.add(backBaseboard);

  // Brand Plaque ("AULIÉ PATISSERIE") centered high on back wall
  const plaque = new THREE.Mesh(
    new THREE.BoxGeometry(2.85, 0.88, 0.06),
    new THREE.MeshStandardMaterial({ map: plaqueTex, roughness: 0.55 })
  );
  plaque.position.set(0.45, 3.62, -4.33);
  shellGroup.add(plaque);

  // Vintage Arched Brass Mirror on back-right wall
  const mirrorGroup = new THREE.Group();
  mirrorGroup.position.set(3.85, 2.25, -4.33);
  const mirrorFrame = new THREE.Mesh(new THREE.BoxGeometry(1.35, 1.85, 0.07), brassMat);
  mirrorGroup.add(mirrorFrame);
  const mirrorGlass = new THREE.Mesh(
    new THREE.PlaneGeometry(1.2, 1.7),
    new THREE.MeshStandardMaterial({ color: 0xe9dfd2, metalness: 0.92, roughness: 0.08 })
  );
  mirrorGlass.position.z = 0.04;
  mirrorGroup.add(mirrorGlass);
  shellGroup.add(mirrorGroup);

  // Left Wall (x = -5.5) with Parisian Window Frame & Sunlight Glow
  const leftWallBack = new THREE.Mesh(new THREE.BoxGeometry(0.28, 4.35, 3.0), plasterMat);
  leftWallBack.position.set(-5.5, 2.18, -3.14);
  leftWallBack.receiveShadow = true;
  leftWallBack.castShadow = true;
  shellGroup.add(leftWallBack);

  const leftWallFront = new THREE.Mesh(new THREE.BoxGeometry(0.28, 4.35, 2.5), plasterMat);
  leftWallFront.position.set(-5.5, 2.18, 3.38);
  leftWallFront.receiveShadow = true;
  leftWallFront.castShadow = true;
  shellGroup.add(leftWallFront);

  const leftWallBottom = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.95, 3.8), plasterMat);
  leftWallBottom.position.set(-5.5, 0.48, 0.25);
  leftWallBottom.receiveShadow = true;
  shellGroup.add(leftWallBottom);

  const leftWallTop = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.72, 3.8), plasterMat);
  leftWallTop.position.set(-5.5, 4.0, 0.25);
  shellGroup.add(leftWallTop);

  // Parisian Window Mullions + Glowing Sky Pane
  const windowPaneMat = new THREE.MeshBasicMaterial({
    color: MOODS.morning.windowColor,
    transparent: true,
    opacity: 0.62,
  });
  const windowPane = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 2.75), windowPaneMat);
  windowPane.rotation.y = Math.PI / 2;
  windowPane.position.set(-5.52, 2.3, 0.25);
  shellGroup.add(windowPane);

  const mullionPositionsZ = [-1.52, -0.32, 0.88, 2.02];
  mullionPositionsZ.forEach((z) => {
    const bar = new THREE.Mesh(new THREE.BoxGeometry(0.14, 2.76, 0.07), brassMat);
    bar.position.set(-5.48, 2.3, z);
    shellGroup.add(bar);
  });
  [0.95, 1.88, 2.78, 3.64].forEach((y) => {
    const bar = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.07, 3.62), brassMat);
    bar.position.set(-5.48, y, 0.25);
    shellGroup.add(bar);
  });

  // Soft Volumetric Sunbeam Slanted from Window onto Glazing Island
  const sunBeamMat = new THREE.MeshBasicMaterial({
    color: 0xffe9c2,
    transparent: true,
    opacity: MOODS.morning.beamOpacity,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const sunBeam = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 3.2), sunBeamMat);
  sunBeam.position.set(-2.9, 1.75, 0.35);
  sunBeam.rotation.y = Math.PI * 0.04;
  sunBeam.rotation.x = -0.34;
  sunBeam.rotation.z = -0.45;
  shellGroup.add(sunBeam);

  // Hanging Brass Globe Pendants over Center Island
  const pendantLights = [];
  const pendantRail = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 3.2, 12), brassMat);
  pendantRail.rotation.z = Math.PI / 2;
  pendantRail.position.set(-0.2, 4.18, 0.15);
  shellGroup.add(pendantRail);

  [-1.25, -0.2, 0.85].forEach((px) => {
    const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.78, 8), brassMat);
    rod.position.set(px, 3.79, 0.15);
    shellGroup.add(rod);

    const cap = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.12, 16), brassMat);
    cap.position.set(px, 3.4, 0.15);
    shellGroup.add(cap);

    const globe = new THREE.Mesh(
      new THREE.SphereGeometry(0.17, 18, 18),
      new THREE.MeshStandardMaterial({
        color: 0xfff8ec,
        emissive: 0xffd599,
        emissiveIntensity: 0.9,
        roughness: 0.2,
      })
    );
    globe.position.set(px, 3.24, 0.15);
    shellGroup.add(globe);

    const pt = new THREE.PointLight(0xffd79e, MOODS.morning.pendantInt, 6.8, 1.6);
    pt.position.set(px, 3.05, 0.15);
    scene.add(pt);
    pendantLights.push(pt);
  });

  // Track interactive station root groups for raycasting
  const clickableGroups = [];
  const registerClickable = (group, stationId) => {
    group.userData.stationId = stationId;
    group.traverse((child) => {
      if (child.isMesh) {
        child.userData.stationId = stationId;
      }
    });
    clickableGroups.push(group);
  };

  // =========================================================================
  // STATION 01: 24-HOUR COLD PROOFING CABINET
  // =========================================================================
  const proofingGroup = new THREE.Group();
  proofingGroup.position.set(-3.55, 0, -3.55);
  scene.add(proofingGroup);

  const proofBody = new THREE.Mesh(new THREE.BoxGeometry(1.75, 2.72, 0.92), ceramicMat);
  proofBody.position.y = 1.36;
  proofBody.castShadow = true;
  proofBody.receiveShadow = true;
  proofingGroup.add(proofBody);

  // Brass top crown & burgundy digital header strip
  const proofHeader = new THREE.Mesh(new THREE.BoxGeometry(1.79, 0.26, 0.96), burgundyMat);
  proofHeader.position.y = 2.62;
  proofingGroup.add(proofHeader);

  const proofTempBadge = new THREE.Mesh(
    new THREE.BoxGeometry(0.46, 0.12, 0.04),
    new THREE.MeshBasicMaterial({ color: 0xf0d6ad })
  );
  proofTempBadge.position.set(0, 2.62, 0.49);
  proofingGroup.add(proofTempBadge);

  // Recessed interior chamber
  const proofBack = new THREE.Mesh(
    new THREE.BoxGeometry(1.52, 2.26, 0.72),
    new THREE.MeshStandardMaterial({ color: 0xf6efe4, roughness: 0.5 })
  );
  proofBack.position.set(0, 1.32, 0.06);
  proofingGroup.add(proofBack);

  // 4 Racks with gently rising brioche dough rounds!
  const doughBalls = [];
  const doughRawMat = new THREE.MeshStandardMaterial({ color: 0xf4e3be, roughness: 0.8 });
  [0.52, 1.02, 1.52, 2.02].forEach((ry) => {
    const tray = new THREE.Mesh(new THREE.BoxGeometry(1.38, 0.035, 0.62), brassMat);
    tray.position.set(0, ry, 0.12);
    proofingGroup.add(tray);

    for (let dx = -0.45; dx <= 0.46; dx += 0.3) {
      for (let dz = -0.14; dz <= 0.15; dz += 0.28) {
        const ball = new THREE.Mesh(new THREE.SphereGeometry(0.105, 14, 12), doughRawMat);
        ball.scale.set(1, 0.65, 1);
        ball.position.set(dx, ry + 0.075, 0.12 + dz);
        proofingGroup.add(ball);
        doughBalls.push(ball);
      }
    }
  });

  // Glass front door + brass frame & handle
  const proofDoor = new THREE.Mesh(new THREE.BoxGeometry(1.58, 2.28, 0.04), glassMat);
  proofDoor.position.set(0, 1.32, 0.47);
  proofingGroup.add(proofDoor);

  const proofHandle = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.58, 10), brassMat);
  proofHandle.position.set(0.68, 1.4, 0.53);
  proofingGroup.add(proofHandle);

  const proofGlow = new THREE.PointLight(0xffe9c7, MOODS.morning.proofGlowInt, 3.2);
  proofGlow.position.set(-3.55, 1.85, -3.15);
  scene.add(proofGlow);

  registerClickable(proofingGroup, 'proofing');

  // =========================================================================
  // STATION 02: GOLDEN DECK OVEN & SALT BREAD HEARTH
  // =========================================================================
  const ovenGroup = new THREE.Group();
  ovenGroup.position.set(0.45, 0, -3.48);
  scene.add(ovenGroup);

  const ovenStand = new THREE.Mesh(new THREE.BoxGeometry(2.78, 0.78, 1.12), trimMat);
  ovenStand.position.y = 0.39;
  ovenStand.castShadow = true;
  ovenStand.receiveShadow = true;
  ovenGroup.add(ovenStand);

  const ovenBody = new THREE.Mesh(new THREE.BoxGeometry(2.82, 1.56, 1.15), burgundyMat);
  ovenBody.position.y = 1.56;
  ovenBody.castShadow = true;
  ovenBody.receiveShadow = true;
  ovenGroup.add(ovenBody);

  // Brass Exhaust Hood above oven
  const hood = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 1.48, 0.62, 4), brassMat);
  hood.rotation.y = Math.PI / 4;
  hood.position.set(0, 2.75, 0.05);
  hood.scale.set(1.38, 1, 0.62);
  hood.castShadow = true;
  ovenGroup.add(hood);

  // Two glowing oven hearth decks + baking Salt Bread inside!
  const hearthMat = new THREE.MeshStandardMaterial({
    color: 0xffb766,
    emissive: 0xff8c2b,
    emissiveIntensity: 1.15,
    roughness: 0.3,
  });

  [1.18, 1.92].forEach((dy, deckIdx) => {
    const frame = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.52, 0.08), brassMat);
    frame.position.set(-0.18, dy, 0.56);
    ovenGroup.add(frame);

    const hearthGlow = new THREE.Mesh(new THREE.PlaneGeometry(1.92, 0.38), hearthMat);
    hearthGlow.position.set(-0.18, dy, 0.61);
    ovenGroup.add(hearthGlow);

    // Handle bar
    const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 1.75, 10), brassMat);
    bar.rotation.z = Math.PI / 2;
    bar.position.set(-0.18, dy - 0.22, 0.67);
    ovenGroup.add(bar);

    // Fresh salt bread resting just in front / on hearth ledge
    for (let sx = -0.7; sx <= 0.35; sx += 0.36) {
      const sb = createSaltBreadMesh(deckIdx === 1, 0.72);
      sb.position.set(sx, dy - 0.06, 0.64);
      ovenGroup.add(sb);
    }

    // Brass control dials on right panel
    [0.08, -0.1].forEach((oy) => {
      const dial = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.05, 16), brassMat);
      dial.rotation.x = Math.PI / 2;
      dial.position.set(1.12, dy + oy, 0.59);
      ovenGroup.add(dial);
    });
  });

  const ovenGlowLight = new THREE.PointLight(0xff9c45, MOODS.morning.ovenGlowInt, 4.6, 1.6);
  ovenGlowLight.position.set(0.35, 1.55, -2.55);
  scene.add(ovenGlowLight);

  registerClickable(ovenGroup, 'oven');

  // =========================================================================
  // STATION 03: MARBLE GLAZING & KUNAFA FINISHING ISLAND (Hero Center)
  // =========================================================================
  const islandGroup = new THREE.Group();
  islandGroup.position.set(-0.2, 0, 0.15);
  scene.add(islandGroup);

  const islandBase = new THREE.Mesh(new THREE.BoxGeometry(3.65, 0.88, 1.62), oakMat);
  islandBase.position.y = 0.44;
  islandBase.castShadow = true;
  islandBase.receiveShadow = true;
  islandGroup.add(islandBase);

  // Brass toe-kick & decorative vertical ribbing
  const islandKick = new THREE.Mesh(new THREE.BoxGeometry(3.69, 0.08, 1.66), brassMat);
  islandKick.position.y = 0.04;
  islandGroup.add(islandKick);

  for (let rx = -1.65; rx <= 1.66; rx += 0.22) {
    const slat = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.72, 1.66), trimMat);
    slat.position.set(rx, 0.46, 0);
    islandGroup.add(slat);
  }

  // Thick Honed Travertine Countertop
  const islandTop = new THREE.Mesh(new THREE.BoxGeometry(3.92, 0.11, 1.84), travertineMat);
  islandTop.position.y = 0.935;
  islandTop.castShadow = true;
  islandTop.receiveShadow = true;
  islandGroup.add(islandTop);

  // Rotating Showcase Pedestal with Kunafa Pistachio Donut
  const turntable = new THREE.Group();
  turntable.position.set(-0.15, 0.99, 0.08);
  const standFoot = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.2, 0.16, 20), brassMat);
  standFoot.position.y = 0.08;
  turntable.add(standFoot);
  const standPlate = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.4, 0.045, 28), travertineMat);
  standPlate.position.y = 0.18;
  standPlate.receiveShadow = true;
  turntable.add(standPlate);

  const heroDonut = createDonutMesh(0x889d57, 'pistachio', 1.38);
  heroDonut.position.y = 0.29;
  turntable.add(heroDonut);
  islandGroup.add(turntable);

  // Wooden Finishing Tray on left with 4 assorted signature donuts
  const trayBoard = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.04, 0.86), oakMat);
  trayBoard.position.set(-1.18, 1.01, -0.04);
  trayBoard.receiveShadow = true;
  islandGroup.add(trayBoard);

  const trayDonuts = [
    { x: -1.44, z: -0.22, color: 0x889d57, type: 'pistachio' },
    { x: -0.92, z: -0.22, color: 0x3b2119, type: 'choco' },
    { x: -1.44, z: 0.16, color: 0xebb9c3, type: 'rose' },
    { x: -0.92, z: 0.16, color: 0x3b2119, type: 'choco' },
  ];
  trayDonuts.forEach((d) => {
    const dm = createDonutMesh(d.color, d.type, 0.96);
    dm.position.set(d.x, 1.09, d.z);
    islandGroup.add(dm);
  });

  // Pistachio Crème & Dark Ganache Ceramic Bowls on right side of island
  const bowlSpecs = [
    { x: 0.82, z: -0.28, fill: 0x8ca259 },
    { x: 1.34, z: -0.18, fill: 0x381d15 },
    { x: 1.06, z: 0.34, fill: 0xd6a54b }, // Crispy Kunafa bowl
  ];
  bowlSpecs.forEach((b) => {
    const bowl = new THREE.Mesh(
      new THREE.CylinderGeometry(0.22, 0.15, 0.16, 20),
      ceramicMat
    );
    bowl.position.set(b.x, 1.07, b.z);
    bowl.castShadow = true;
    islandGroup.add(bowl);

    const fill = new THREE.Mesh(
      new THREE.CylinderGeometry(0.19, 0.19, 0.04, 18),
      new THREE.MeshStandardMaterial({ color: b.fill, roughness: 0.35 })
    );
    fill.position.set(b.x, 1.14, b.z);
    islandGroup.add(fill);
  });

  // Warm Salt Bread cooling rack on far right of island
  const coolRack = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.03, 0.56), brassMat);
  coolRack.position.set(1.48, 1.01, 0.42);
  islandGroup.add(coolRack);
  const sb1 = createSaltBreadMesh(false, 0.92);
  sb1.position.set(1.36, 1.09, 0.42);
  sb1.rotation.y = 0.25;
  islandGroup.add(sb1);
  const sb2 = createSaltBreadMesh(true, 0.92);
  sb2.position.set(1.62, 1.09, 0.42);
  sb2.rotation.y = -0.2;
  islandGroup.add(sb2);

  registerClickable(islandGroup, 'glazing');

  // =========================================================================
  // STATION 04: SALON DE THÉ DISPLAY & ESPRESSO BAR
  // =========================================================================
  const salonGroup = new THREE.Group();
  salonGroup.position.set(3.45, 0, 0.65);
  scene.add(salonGroup);

  const salonBase = new THREE.Mesh(new THREE.BoxGeometry(1.68, 0.94, 3.55), trimMat);
  salonBase.position.y = 0.47;
  salonBase.castShadow = true;
  salonBase.receiveShadow = true;
  salonGroup.add(salonBase);

  const salonTop = new THREE.Mesh(new THREE.BoxGeometry(1.86, 0.1, 3.72), travertineMat);
  salonTop.position.y = 0.99;
  salonTop.castShadow = true;
  salonTop.receiveShadow = true;
  salonGroup.add(salonTop);

  // Brass & Burgundy Artisanal Espresso Machine
  const espresso = new THREE.Group();
  espresso.position.set(0.18, 1.04, -0.92);
  const espBody = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.64, 0.96), burgundyMat);
  espBody.position.y = 0.34;
  espBody.castShadow = true;
  espresso.add(espBody);

  const espTop = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.08, 1.0), brassMat);
  espTop.position.y = 0.68;
  espresso.add(espTop);

  // Brass group head & cups
  const groupHead = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.18, 0.52), brassMat);
  groupHead.position.set(-0.44, 0.44, 0);
  espresso.add(groupHead);

  const dripTray = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.06, 0.84), brassMat);
  dripTray.position.set(-0.46, 0.04, 0);
  espresso.add(dripTray);

  [-0.18, 0.18].forEach((cz) => {
    const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.05, 0.11, 14), ceramicMat);
    cup.position.set(-0.46, 0.13, cz);
    espresso.add(cup);
  });
  salonGroup.add(espresso);

  // Two Glass Cloche Donut Pedestals
  [
    { z: 0.38, color: 0x889d57, type: 'pistachio' },
    { z: 1.24, color: 0xebb9c3, type: 'rose' },
  ].forEach((cl) => {
    const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.22, 0.18, 22), ceramicMat);
    ped.position.set(-0.18, 1.13, cl.z);
    salonGroup.add(ped);

    const d = createDonutMesh(cl.color, cl.type, 0.92);
    d.position.set(-0.18, 1.28, cl.z);
    salonGroup.add(d);

    const dome = new THREE.Mesh(
      new THREE.SphereGeometry(0.31, 22, 16, 0, Math.PI * 2, 0, Math.PI / 2),
      glassMat
    );
    dome.position.set(-0.18, 1.22, cl.z);
    salonGroup.add(dome);

    const knob = new THREE.Mesh(new THREE.SphereGeometry(0.042, 12, 12), brassMat);
    knob.position.set(-0.18, 1.55, cl.z);
    salonGroup.add(knob);
  });

  // Matcha Chawan bowl
  const matchaBowl = new THREE.Mesh(
    new THREE.CylinderGeometry(0.14, 0.09, 0.13, 18),
    new THREE.MeshStandardMaterial({ color: 0x4b3f39, roughness: 0.65 })
  );
  matchaBowl.position.set(-0.22, 1.11, -0.22);
  salonGroup.add(matchaBowl);
  const matchaTea = new THREE.Mesh(
    new THREE.CylinderGeometry(0.12, 0.12, 0.02, 16),
    new THREE.MeshStandardMaterial({ color: 0x6f8c46, roughness: 0.3 })
  );
  matchaTea.position.set(-0.22, 1.16, -0.22);
  salonGroup.add(matchaTea);

  registerClickable(salonGroup, 'salon');

  // =========================================================================
  // STATION 05: SATIN-RIBBON COFFRET PACKAGING BAR
  // =========================================================================
  const coffretGroup = new THREE.Group();
  coffretGroup.position.set(-3.35, 0, 1.85);
  scene.add(coffretGroup);

  const packBase = new THREE.Mesh(new THREE.BoxGeometry(2.25, 0.86, 1.48), oakMat);
  packBase.position.y = 0.43;
  packBase.castShadow = true;
  packBase.receiveShadow = true;
  coffretGroup.add(packBase);

  const packTop = new THREE.Mesh(new THREE.BoxGeometry(2.42, 0.09, 1.64), travertineMat);
  packTop.position.y = 0.905;
  packTop.castShadow = true;
  packTop.receiveShadow = true;
  coffretGroup.add(packTop);

  // Open Luxury Ivory Keepsake Coffret with 6 Mini Donuts
  const openBox = new THREE.Group();
  openBox.position.set(-0.34, 0.95, 0.08);
  openBox.rotation.y = 0.14;
  const boxBottom = new THREE.Mesh(new THREE.BoxGeometry(0.98, 0.16, 0.68), ceramicMat);
  boxBottom.position.y = 0.08;
  boxBottom.castShadow = true;
  openBox.add(boxBottom);

  const boxLid = new THREE.Mesh(new THREE.BoxGeometry(0.98, 0.05, 0.68), ceramicMat);
  boxLid.position.set(0, 0.44, -0.44);
  boxLid.rotation.x = -1.15;
  boxLid.castShadow = true;
  openBox.add(boxLid);

  const sixFlavors = [
    { x: -0.28, z: -0.15, c: 0x889d57, t: 'pistachio' },
    { x: 0.0, z: -0.15, c: 0x3b2119, t: 'choco' },
    { x: 0.28, z: -0.15, c: 0xebb9c3, t: 'rose' },
    { x: -0.28, z: 0.15, c: 0xd69643, t: 'caramel' },
    { x: 0.0, z: 0.15, c: 0xf6ebd2, t: 'vanilla' },
    { x: 0.28, z: 0.15, c: 0x889d57, t: 'pistachio' },
  ];
  sixFlavors.forEach((f) => {
    const mini = createDonutMesh(f.c, f.t, 0.62);
    mini.position.set(f.x, 0.17, f.z);
    openBox.add(mini);
  });
  coffretGroup.add(openBox);

  // Stacked Closed Ivory Gift Coffrets with Champagne Satin Ribbons & Bow
  const ribbonMat = new THREE.MeshStandardMaterial({
    color: 0xd5bfa0,
    roughness: 0.35,
    metalness: 0.18,
  });
  [0, 0.23].forEach((by, i) => {
    const closedBox = new THREE.Group();
    closedBox.position.set(0.64, 0.95 + by, -0.12);
    closedBox.rotation.y = i === 0 ? -0.08 : 0.06;

    const b = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.22, 0.56), ceramicMat);
    b.position.y = 0.11;
    b.castShadow = true;
    closedBox.add(b);

    const ribX = new THREE.Mesh(new THREE.BoxGeometry(0.78, 0.235, 0.075), ribbonMat);
    ribX.position.y = 0.11;
    closedBox.add(ribX);

    const ribZ = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.235, 0.58), ribbonMat);
    ribZ.position.y = 0.11;
    closedBox.add(ribZ);

    if (i === 1) {
      // Top champagne satin bow loops
      const loopL = new THREE.Mesh(new THREE.TorusGeometry(0.085, 0.022, 10, 18), ribbonMat);
      loopL.position.set(-0.08, 0.26, 0);
      loopL.rotation.set(0.4, 0.3, 0.4);
      closedBox.add(loopL);

      const loopR = new THREE.Mesh(new THREE.TorusGeometry(0.085, 0.022, 10, 18), ribbonMat);
      loopR.position.set(0.08, 0.26, 0);
      loopR.rotation.set(0.4, -0.3, -0.4);
      closedBox.add(loopR);
    }

    coffretGroup.add(closedBox);
  });

  // Champagne Ribbon Spool on front right
  const spool = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.2, 18), ribbonMat);
  spool.position.set(0.72, 1.05, 0.46);
  spool.castShadow = true;
  coffretGroup.add(spool);

  registerClickable(coffretGroup, 'coffret');

  // =========================================================================
  // ANIMATED STEAM / AROMA PARTICLES (Oven + Espresso Bar)
  // =========================================================================
  const steamParticles = [];
  const steamMat = new THREE.MeshBasicMaterial({
    color: 0xffffff,
    transparent: true,
    opacity: 0.24,
    depthWrite: false,
  });
  const steamGeo = new THREE.SphereGeometry(0.075, 8, 8);

  const createSteamColumn = (x, y, z, count) => {
    for (let i = 0; i < count; i++) {
      const p = new THREE.Mesh(steamGeo, steamMat.clone());
      p.userData = {
        baseX: x + (Math.random() - 0.5) * 0.4,
        baseY: y,
        baseZ: z + (Math.random() - 0.5) * 0.25,
        phase: Math.random() * Math.PI * 2,
        speed: 0.38 + Math.random() * 0.26,
      };
      scene.add(p);
      steamParticles.push(p);
    }
  };
  createSteamColumn(0.35, 1.8, -2.8, 9); // Oven hearth steam
  createSteamColumn(3.15, 1.38, -0.25, 6); // Espresso bar steam

  // =========================================================================
  // FLOATING 2D STATION PINS PROJECTED FROM 3D COORDINATES
  // =========================================================================
  const pinElements = {};
  if (pinsLayer) {
    Object.values(STATIONS).forEach((st) => {
      if (!st.pinPos) return;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'atelier-pin';
      btn.dataset.station = st.id;
      btn.innerHTML = `<span class="atelier-pin__num">${st.num}</span><span class="atelier-pin__label">${st.title}</span>`;
      btn.addEventListener('click', () => focusStation(st.id));
      pinsLayer.appendChild(btn);
      pinElements[st.id] = {
        el: btn,
        vec: new THREE.Vector3(...st.pinPos),
      };
    });
  }

  // =========================================================================
  // CAMERA FLY-TO, INSPECTOR PANEL & INTERACTION LOGIC
  // =========================================================================
  let activeStationId = 'overview';
  let autoOrbit = false;
  let camAnim = null;

  const targetCamPos = new THREE.Vector3();
  const targetLookAt = new THREE.Vector3();

  function updateInspector(stationId) {
    const st = STATIONS[stationId] || STATIONS.overview;
    const set = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    };

    set('inspector-eyebrow', st.eyebrow);
    set('inspector-title', st.title);
    set('inspector-temp', st.temp);
    set('inspector-time', st.time);
    set('inspector-desc', st.description);

    const listEl = document.getElementById('inspector-highlights');
    if (listEl) {
      listEl.innerHTML = st.highlights.map((h) => `<li>${h}</li>`).join('');
    }

    const actionsEl = document.getElementById('inspector-actions');
    if (actionsEl) {
      const primaryBtn = st.ctaHref
        ? `<a href="${st.ctaHref}" class="btn btn--burgundy btn--sm">${st.ctaLabel}</a>`
        : st.ctaQuickAdd
        ? `<button type="button" class="btn btn--burgundy btn--sm" data-3d-quick-add="${st.ctaQuickAdd}">${st.ctaLabel}</button>`
        : `<button type="button" class="btn btn--burgundy btn--sm" data-3d-product="${st.ctaProduct}">${st.ctaLabel}</button>`;

      const secondaryBtn = st.secondaryHref
        ? `<a href="${st.secondaryHref}" class="btn btn--outline btn--sm">${st.secondaryLabel}</a>`
        : st.secondaryProduct
        ? `<button type="button" class="btn btn--outline btn--sm" data-3d-product="${st.secondaryProduct}">${st.secondaryLabel}</button>`
        : '';

      actionsEl.innerHTML = primaryBtn + secondaryBtn;

      actionsEl.querySelectorAll('[data-3d-product]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (window.AulieApp) {
            window.AulieApp.openProductModal(btn.getAttribute('data-3d-product'));
          }
        });
      });

      actionsEl.querySelectorAll('[data-3d-quick-add]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (window.AulieApp) {
            window.AulieApp.addToBag(btn.getAttribute('data-3d-quick-add'), 1);
            window.AulieApp.showToast('Added Single-Origin Café Crème to your bag');
          }
        });
      });
    }

    // Highlight active pills & pins
    document.querySelectorAll('[data-station-select]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.getAttribute('data-station-select') === stationId);
    });
    Object.entries(pinElements).forEach(([id, item]) => {
      item.el.classList.toggle('is-active', id === stationId);
    });
  }

  function focusStation(stationId) {
    const st = STATIONS[stationId] || STATIONS.overview;
    activeStationId = st.id;
    autoOrbit = false;
    const autoBtn = document.getElementById('atelier-auto-orbit');
    if (autoBtn) autoBtn.classList.remove('is-active');

    targetCamPos.set(...st.camPos);
    targetLookAt.set(...st.target);
    camAnim = { progress: 0 };
    updateInspector(st.id);
  }

  function setMood(moodKey) {
    const m = MOODS[moodKey] || MOODS.morning;
    scene.background.setHex(m.bg);
    scene.fog.color.setHex(m.fog);
    ambientLight.color.setHex(m.ambientColor);
    ambientLight.intensity = m.ambientInt;
    sunLight.color.setHex(m.sunColor);
    sunLight.intensity = m.sunInt;
    sunLight.position.set(...m.sunPos);
    pendantLights.forEach((pt) => {
      pt.intensity = m.pendantInt;
    });
    ovenGlowLight.intensity = m.ovenGlowInt;
    proofGlow.intensity = m.proofGlowInt;
    windowPaneMat.color.setHex(m.windowColor);
    sunBeamMat.opacity = m.beamOpacity;

    document.querySelectorAll('[data-mood-select]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.getAttribute('data-mood-select') === moodKey);
    });
    const statusEl = document.getElementById('atelier-mood-status');
    if (statusEl) statusEl.textContent = m.statusText;
  }

  // Bind UI Controls
  document.querySelectorAll('[data-station-select]').forEach((btn) => {
    btn.addEventListener('click', () => {
      focusStation(btn.getAttribute('data-station-select'));
    });
  });

  document.querySelectorAll('[data-mood-select]').forEach((btn) => {
    btn.addEventListener('click', () => {
      setMood(btn.getAttribute('data-mood-select'));
    });
  });

  // Timeline cards below 3D stage synchronize lighting + camera fly-to!
  document.querySelectorAll('[data-timeline-jump]').forEach((card) => {
    card.addEventListener('click', () => {
      const station = card.getAttribute('data-timeline-jump');
      const mood = card.getAttribute('data-timeline-mood');
      if (mood) setMood(mood);
      if (station) focusStation(station);
      container.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  });

  const autoBtn = document.getElementById('atelier-auto-orbit');
  if (autoBtn) {
    autoBtn.addEventListener('click', () => {
      autoOrbit = !autoOrbit;
      autoBtn.classList.toggle('is-active', autoOrbit);
      if (autoOrbit) camAnim = null;
    });
  }

  // Raycasting click on 3D meshes (distinguish click vs drag)
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  let downPos = { x: 0, y: 0 };

  renderer.domElement.addEventListener('pointerdown', (e) => {
    downPos = { x: e.clientX, y: e.clientY };
    camAnim = null; // Allow user to take control immediately
  });

  renderer.domElement.addEventListener('pointerup', (e) => {
    const dist = Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y);
    if (dist > 6) return; // Was an orbit drag, not a click

    const rect = renderer.domElement.getBoundingClientRect();
    pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(clickableGroups, true);
    if (hits.length > 0) {
      const stId = hits[0].object.userData.stationId;
      if (stId && STATIONS[stId]) {
        focusStation(stId);
      }
    }
  });

  // Hover cursor feedback over 3D stations
  renderer.domElement.addEventListener('pointermove', (e) => {
    const rect = renderer.domElement.getBoundingClientRect();
    pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(clickableGroups, true);
    renderer.domElement.style.cursor = hits.length > 0 ? 'pointer' : 'grab';
  });

  // Responsive resize
  const handleResize = () => {
    const w = container.clientWidth;
    const h = container.clientHeight;
    if (!w || !h) return;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  };
  window.addEventListener('resize', handleResize);

  // Initialize default UI state & check URL hash (e.g. atelier.html#glazing)
  const initialHash = window.location.hash.replace('#', '');
  setMood('morning');
  if (initialHash && STATIONS[initialHash]) {
    focusStation(initialHash);
  } else {
    updateInspector('overview');
  }
  if (loadingEl) {
    loadingEl.classList.add('is-hidden');
  }

  // Animation Loop
  const clock = new THREE.Clock();
  const projVec = new THREE.Vector3();

  function animate() {
    requestAnimationFrame(animate);
    const t = clock.getElapsedTime();

    // Smooth camera fly-to lerp
    if (camAnim) {
      camera.position.lerp(targetCamPos, 0.065);
      controls.target.lerp(targetLookAt, 0.075);
      if (
        camera.position.distanceTo(targetCamPos) < 0.03 &&
        controls.target.distanceTo(targetLookAt) < 0.03
      ) {
        camAnim = null;
      }
    }

    controls.autoRotate = autoOrbit;
    controls.autoRotateSpeed = 0.85;
    controls.update();

    // Gentle signature donut turntable rotation
    turntable.rotation.y = t * 0.42;

    // Gentle dough breathing inside proofing cabinet
    const proofBreath = 1 + Math.sin(t * 1.4) * 0.045;
    doughBalls.forEach((b, i) => {
      const s = 1 + Math.sin(t * 1.2 + i * 0.3) * 0.04;
      b.scale.set(s, 0.65 * proofBreath, s);
    });

    // Oven hearth warm subtle flicker
    hearthMat.emissiveIntensity = 1.05 + Math.sin(t * 3.1) * 0.12;

    // Rising steam particles
    steamParticles.forEach((p) => {
      const u = p.userData;
      const cycle = ((t * u.speed + u.phase) % 2.4) / 2.4;
      p.position.set(
        u.baseX + Math.sin(t * 1.5 + u.phase) * 0.09,
        u.baseY + cycle * 1.05,
        u.baseZ + Math.cos(t * 1.2 + u.phase) * 0.06
      );
      const scale = 0.6 + cycle * 1.1;
      p.scale.setScalar(scale);
      p.material.opacity = Math.sin(cycle * Math.PI) * 0.24;
    });

    // Project 3D pins onto 2D stage overlay
    const w = container.clientWidth;
    const h = container.clientHeight;
    Object.values(pinElements).forEach(({ el, vec }) => {
      projVec.copy(vec).project(camera);
      const visible = projVec.z < 1 && projVec.x > -1.05 && projVec.x < 1.05 && projVec.y > -1.05 && projVec.y < 1.05;
      if (!visible) {
        el.style.opacity = '0';
        el.style.pointerEvents = 'none';
      } else {
        const sx = (projVec.x * 0.5 + 0.5) * w;
        const sy = (-projVec.y * 0.5 + 0.5) * h;
        el.style.opacity = '1';
        el.style.pointerEvents = 'auto';
        el.style.transform = `translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0) translate(-50%, -50%)`;
      }
    });

    renderer.render(scene, camera);
  }

  animate();
}

document.addEventListener('DOMContentLoaded', initAtelier3D);
