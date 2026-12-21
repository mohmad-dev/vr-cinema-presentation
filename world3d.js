/* =========================================================
   VR ODYSSEY — CONTINUOUS 3D FLIGHT UNIVERSE (THREE.JS)
   One unbroken cosmic 3D world with 11 studio-lit PBR hero
   monuments, a glowing elevated star-rail trajectory, and a
   radiant flying Hero Star beacon that glides from station
   to station ahead of the camera.
   ========================================================= */
(function () {
  'use strict';

  /* ---------- PROCEDURAL STUDIO TEXTURES ---------- */
  function createBokehTexture() {
    const c = document.createElement('canvas');
    c.width = 128; c.height = 128;
    const ctx = c.getContext('2d');
    const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0.0, 'rgba(255,255,255,1)');
    g.addColorStop(0.2, 'rgba(255,248,228,0.88)');
    g.addColorStop(0.52, 'rgba(255,216,155,0.24)');
    g.addColorStop(1.0, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 128);
    const tex = new THREE.CanvasTexture(c);
    tex.needsUpdate = true;
    return tex;
  }

  function createStarFlareTexture() {
    const c = document.createElement('canvas');
    c.width = 256; c.height = 256;
    const ctx = c.getContext('2d');
    const cx = 128, cy = 128;
    // Soft radial halo
    const rg = ctx.createRadialGradient(cx, cy, 0, cx, cy, 124);
    rg.addColorStop(0.0, 'rgba(255,255,255,1)');
    rg.addColorStop(0.14, 'rgba(255,244,210,0.92)');
    rg.addColorStop(0.38, 'rgba(245,200,120,0.28)');
    rg.addColorStop(1.0, 'rgba(0,0,0,0)');
    ctx.fillStyle = rg;
    ctx.fillRect(0, 0, 256, 256);
    // Crisp 4-point cinema star diffraction spikes
    ctx.save();
    ctx.translate(cx, cy);
    for (let k = 0; k < 2; k++) {
      const grad = ctx.createLinearGradient(-120, 0, 120, 0);
      grad.addColorStop(0.0, 'rgba(255,255,255,0)');
      grad.addColorStop(0.46, 'rgba(255,246,220,0.55)');
      grad.addColorStop(0.5, 'rgba(255,255,255,1)');
      grad.addColorStop(0.54, 'rgba(255,246,220,0.55)');
      grad.addColorStop(1.0, 'rgba(255,255,255,0)');
      ctx.fillStyle = grad;
      ctx.fillRect(-120, -4, 240, 8);
      ctx.rotate(Math.PI / 2);
    }
    ctx.restore();
    const tex = new THREE.CanvasTexture(c);
    tex.needsUpdate = true;
    return tex;
  }

  function createMarsTexture() {
    const c = document.createElement('canvas');
    c.width = 512; c.height = 256;
    const ctx = c.getContext('2d');
    const bg = ctx.createLinearGradient(0, 0, 0, 256);
    bg.addColorStop(0.0, '#d8c5b6');
    bg.addColorStop(0.1, '#c86a40');
    bg.addColorStop(0.5, '#a84426');
    bg.addColorStop(0.9, '#8b351e');
    bg.addColorStop(1.0, '#d8c8bc');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 512, 256);

    // Deterministic basalt dark basins & dusty ochre plains
    for (let i = 0; i < 65; i++) {
      const x = ((i * 73) % 512);
      const y = 26 + ((i * 119) % 204);
      const rx = 18 + (i % 6) * 14;
      const ry = 8 + (i % 4) * 7;
      ctx.fillStyle = i % 3 === 0 ? 'rgba(62, 22, 12, 0.28)' : 'rgba(232, 134, 82, 0.22)';
      ctx.beginPath();
      ctx.ellipse(x, y, rx, ry, (i % 5) * 0.2, 0, Math.PI * 2);
      ctx.fill();
    }
    // Fine craters
    for (let i = 0; i < 42; i++) {
      const x = (i * 137) % 512;
      const y = 24 + ((i * 89) % 208);
      const r = 3 + (i % 5) * 2.5;
      ctx.strokeStyle = 'rgba(255, 195, 150, 0.22)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = 'rgba(54, 18, 10, 0.25)';
      ctx.beginPath();
      ctx.arc(x + 1, y + 1, r * 0.72, 0, Math.PI * 2);
      ctx.fill();
    }
    // Polar caps subtle highlights
    ctx.fillStyle = 'rgba(248, 240, 234, 0.55)';
    ctx.fillRect(0, 0, 512, 11);
    ctx.fillRect(0, 246, 512, 10);

    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.needsUpdate = true;
    return tex;
  }

  function createFresnelTexture() {
    const c = document.createElement('canvas');
    c.width = 512; c.height = 512;
    const ctx = c.getContext('2d');
    const cx = 256, cy = 256;
    const bg = ctx.createRadialGradient(cx, cy, 4, cx, cy, 248);
    bg.addColorStop(0.0, '#ffffff');
    bg.addColorStop(0.18, '#e0f2fe');
    bg.addColorStop(0.42, '#60a5fa');
    bg.addColorStop(0.72, '#1d4ed8');
    bg.addColorStop(0.94, '#0f172a');
    bg.addColorStop(1.0, '#020617');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 512, 512);
    for (let r = 16; r < 242; r += 7) {
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.strokeStyle = r % 14 === 0 ? 'rgba(255,255,255,0.44)' : 'rgba(15,23,42,0.45)';
      ctx.lineWidth = r % 14 === 0 ? 1.8 : 2.1;
      ctx.stroke();
    }
    ctx.save();
    ctx.translate(cx, cy);
    for (let k = 0; k < 2; k++) {
      ctx.rotate(k === 0 ? -0.52 : 1.08);
      const sh = ctx.createLinearGradient(-240, 0, 240, 0);
      sh.addColorStop(0, 'rgba(255,255,255,0)');
      sh.addColorStop(0.5, 'rgba(224,242,254,0.38)');
      sh.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = sh;
      ctx.fillRect(-240, -24, 480, 48);
    }
    ctx.restore();
    const tex = new THREE.CanvasTexture(c);
    tex.needsUpdate = true;
    return tex;
  }

  function createKnitTexture() {
    const c = document.createElement('canvas');
    c.width = 256; c.height = 256;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#252931';
    ctx.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 256; y += 6) {
      for (let x = 0; x < 256; x += 6) {
        const odd = ((x / 6) + (y / 6)) % 2 === 0;
        ctx.fillStyle = odd ? '#383e49' : '#1b1e25';
        ctx.fillRect(x, y, 4, 4);
        ctx.fillStyle = odd ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.18)';
        ctx.fillRect(x + 1, y + 1, 2, 2);
      }
    }
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(4, 3);
    tex.needsUpdate = true;
    return tex;
  }

  function createWoodTexture(baseHex, grainHex, repeat = 2) {
    const c = document.createElement('canvas');
    c.width = 256; c.height = 256;
    const ctx = c.getContext('2d');
    ctx.fillStyle = baseHex;
    ctx.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 256; y += 2) {
      const wave = Math.sin(y * 0.085) * 14 + Math.sin(y * 0.025) * 8;
      ctx.strokeStyle = grainHex;
      ctx.globalAlpha = 0.14 + (y % 6 === 0 ? 0.14 : 0.04);
      ctx.lineWidth = 1.2 + (y % 5 === 0 ? 1.0 : 0);
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.bezierCurveTo(85, y + wave * 0.35, 170, y - wave * 0.35, 256, y);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeat, repeat);
    tex.needsUpdate = true;
    return tex;
  }

  function createPlaqueTexture() {
    const c = document.createElement('canvas');
    c.width = 512; c.height = 128;
    const ctx = c.getContext('2d');
    const g = ctx.createLinearGradient(0, 0, 512, 128);
    g.addColorStop(0, '#be9349');
    g.addColorStop(0.5, '#f0ce80');
    g.addColorStop(1, '#996f2a');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 512, 128);
    ctx.strokeStyle = '#4e3410';
    ctx.lineWidth = 4;
    ctx.strokeRect(8, 8, 496, 112);
    [[22, 22], [490, 22], [22, 106], [490, 106]].forEach(([rx, ry]) => {
      ctx.beginPath();
      ctx.arc(rx, ry, 5, 0, Math.PI * 2);
      ctx.fillStyle = '#3d280b';
      ctx.fill();
    });
    ctx.fillStyle = '#140c02';
    ctx.textAlign = 'center';
    ctx.font = 'bold 28px Georgia, serif';
    ctx.fillText('THE SWORD OF DAMOCLES — 1968', 256, 54);
    ctx.font = 'bold 16px Consolas, monospace';
    ctx.fillText('FIRST HEAD-MOUNTED VR DISPLAY', 256, 84);
    ctx.font = 'bold 14px Consolas, monospace';
    ctx.fillText('IVAN SUTHERLAND & BOB SPROULL', 256, 108);
    const tex = new THREE.CanvasTexture(c);
    tex.needsUpdate = true;
    return tex;
  }

  function createMeterTexture() {
    const c = document.createElement('canvas');
    c.width = 128; c.height = 128;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#e8e2d0';
    ctx.fillRect(0, 0, 128, 128);
    ctx.strokeStyle = '#222';
    ctx.lineWidth = 4;
    ctx.strokeRect(6, 6, 116, 116);
    ctx.beginPath();
    ctx.arc(64, 92, 46, Math.PI * 1.18, Math.PI * 1.82);
    ctx.strokeStyle = '#222';
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(64, 92);
    ctx.lineTo(86, 48);
    ctx.strokeStyle = '#b91c1c';
    ctx.lineWidth = 3;
    ctx.stroke();
    const tex = new THREE.CanvasTexture(c);
    tex.needsUpdate = true;
    return tex;
  }

  function createCrtWireframeTexture() {
    const c = document.createElement('canvas');
    c.width = 256; c.height = 256;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#03130f';
    ctx.fillRect(0, 0, 256, 256);
    ctx.strokeStyle = '#34d399';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(128, 128, 108, 0, Math.PI * 2);
    ctx.stroke();
    // Classic 1968 Sutherland wireframe cube inside CRT eyepiece
    const a = [[78, 86], [148, 86], [148, 156], [78, 156]];
    const b = [[108, 66], [178, 66], [178, 136], [108, 136]];
    ctx.strokeStyle = '#6ee7b7';
    ctx.lineWidth = 3.5;
    for (let i = 0; i < 4; i++) {
      const ni = (i + 1) % 4;
      ctx.beginPath(); ctx.moveTo(...a[i]); ctx.lineTo(...a[ni]); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(...b[i]); ctx.lineTo(...b[ni]); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(...a[i]); ctx.lineTo(...b[i]); ctx.stroke();
    }
    const tex = new THREE.CanvasTexture(c);
    tex.needsUpdate = true;
    return tex;
  }

  function createRadarTexture() {
    const c = document.createElement('canvas');
    c.width = 256; c.height = 256;
    const ctx = c.getContext('2d');
    const cx = 128, cy = 128, r = 122;
    for (let deg = 0; deg < 88; deg++) {
      const a0 = (deg * Math.PI) / 180;
      const a1 = ((deg + 1.5) * Math.PI) / 180;
      const alpha = Math.pow(1 - deg / 88, 2.0) * 0.65;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, r, a0, a1);
      ctx.closePath();
      ctx.fillStyle = `rgba(245, 178, 72, ${alpha.toFixed(4)})`;
      ctx.fill();
    }
    const tex = new THREE.CanvasTexture(c);
    tex.needsUpdate = true;
    return tex;
  }

  function createBeamTexture() {
    const c = document.createElement('canvas');
    c.width = 64; c.height = 256;
    const ctx = c.getContext('2d');
    const g = ctx.createLinearGradient(0, 0, 0, 256);
    g.addColorStop(0.0, 'rgba(255,255,255,0.0)');
    g.addColorStop(0.24, 'rgba(210,235,255,0.48)');
    g.addColorStop(0.75, 'rgba(130,195,255,0.14)');
    g.addColorStop(1.0, 'rgba(0,0,0,0.0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 64, 256);
    const tex = new THREE.CanvasTexture(c);
    tex.needsUpdate = true;
    return tex;
  }

  function createCityWindowTexture() {
    const c = document.createElement('canvas');
    c.width = 128; c.height = 256;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#090d16';
    ctx.fillRect(0, 0, 128, 256);
    for (let y = 10; y < 246; y += 12) {
      for (let x = 8; x < 120; x += 12) {
        const lit = ((x * 7 + y * 13) % 11) > 4;
        if (lit) {
          ctx.fillStyle = (x + y) % 3 === 0 ? '#7dd3fc' : '#fde68a';
          ctx.globalAlpha = 0.55 + ((x * y) % 4) * 0.1;
          ctx.fillRect(x, y, 6, 4);
        }
      }
    }
    ctx.globalAlpha = 1;
    const tex = new THREE.CanvasTexture(c);
    tex.needsUpdate = true;
    return tex;
  }

  function createLabelSprite(text, colorHex, bgHex) {
    const c = document.createElement('canvas');
    c.width = 256; c.height = 96;
    const ctx = c.getContext('2d');
    ctx.fillStyle = bgHex || 'rgba(5,9,18,0.86)';
    ctx.beginPath();
    ctx.roundRect(12, 16, 232, 64, 32);
    ctx.fill();
    ctx.strokeStyle = colorHex;
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.fillStyle = '#faf6ee';
    ctx.font = 'bold 38px Consolas, monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, 128, 50);
    const tex = new THREE.CanvasTexture(c);
    tex.needsUpdate = true;
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false }));
    sp.scale.set(1.18, 0.44, 1);
    return sp;
  }

  function createBlueprintTexture() {
    const c = document.createElement('canvas');
    c.width = 256; c.height = 320;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#e7dbc2';
    ctx.fillRect(0, 0, 256, 320);
    ctx.strokeStyle = '#5e4b32';
    ctx.lineWidth = 2;
    ctx.strokeRect(14, 14, 228, 292);
    ctx.beginPath();
    ctx.arc(128, 128, 54, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeRect(64, 108, 128, 38);
    ctx.beginPath();
    ctx.moveTo(128, 74); ctx.lineTo(192, 34);
    ctx.moveTo(50, 220); ctx.lineTo(206, 220);
    ctx.moveTo(50, 240); ctx.lineTo(188, 240);
    ctx.moveTo(50, 260); ctx.lineTo(170, 260);
    ctx.stroke();
    const tex = new THREE.CanvasTexture(c);
    tex.needsUpdate = true;
    return tex;
  }

  function makeVisorContour(sx = 1, sy = 1, asPath = false) {
    const shape = asPath ? new THREE.Path() : new THREE.Shape();
    shape.moveTo(0, 0.84 * sy);
    shape.bezierCurveTo(1.18 * sx, 0.86 * sy, 1.66 * sx, 0.46 * sy, 1.62 * sx, -0.08 * sy);
    shape.bezierCurveTo(1.58 * sx, -0.66 * sy, 1.18 * sx, -0.92 * sy, 0.66 * sx, -0.84 * sy);
    shape.bezierCurveTo(0.32 * sx, -0.78 * sy, 0.22 * sx, -0.36 * sy, 0, -0.36 * sy);
    shape.bezierCurveTo(-0.22 * sx, -0.36 * sy, -0.32 * sx, -0.78 * sy, -0.66 * sx, -0.84 * sy);
    shape.bezierCurveTo(-1.18 * sx, -0.92 * sy, -1.58 * sx, -0.66 * sy, -1.62 * sx, -0.08 * sy);
    shape.bezierCurveTo(-1.66 * sx, 0.46 * sy, -1.18 * sx, 0.86 * sy, 0, 0.84 * sy);
    return shape;
  }

  function makeHollowVisorShape(outerS = 1, innerS = 0.84) {
    const outer = makeVisorContour(outerS, outerS, false);
    outer.holes.push(makeVisorContour(innerS, innerS, true));
    return outer;
  }

  function bendVisorGeo(geo, k = 0.24) {
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const z = pos.getZ(i);
      pos.setZ(i, z - k * x * x - k * 0.12 * y * y);
    }
    pos.needsUpdate = true;
    geo.computeVertexNormals();
    return geo;
  }

  function buildStudioEnvMap(renderer) {
    if (!THREE.PMREMGenerator) return null;
    const pmrem = new THREE.PMREMGenerator(renderer);
    pmrem.compileEquirectangularShader();
    const envScene = new THREE.Scene();
    envScene.background = new THREE.Color('#040711');
    const panels = [
      { pos: [0, 10, 5], rot: [Math.PI / 2.3, 0, 0], size: [16, 6], color: '#f8fafc' },
      { pos: [-10, 3, 6], rot: [0, Math.PI / 3, 0], size: [7, 11], color: '#bae6fd' },
      { pos: [10, 2, 5], rot: [0, -Math.PI / 2.5, 0], size: [7, 10], color: '#f5d08a' },
      { pos: [0, -9, 4], rot: [-Math.PI / 2.2, 0, 0], size: [14, 5], color: '#60a5fa' },
      { pos: [0, 4, -11], rot: [0, 0, 0], size: [14, 5], color: '#cbd5e1' }
    ];
    panels.forEach((p) => {
      const m = new THREE.Mesh(
        new THREE.PlaneGeometry(p.size[0], p.size[1]),
        new THREE.MeshBasicMaterial({ color: p.color, side: THREE.DoubleSide })
      );
      m.position.set(...p.pos);
      m.rotation.set(...p.rot);
      envScene.add(m);
    });
    const rt = pmrem.fromScene(envScene, 0.04);
    pmrem.dispose();
    return rt.texture;
  }

  window.initVRWorld = function initVRWorld(canvas, onDemoFeedback) {
    if (!window.THREE || !canvas) return null;

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2('#03050b', 0.0175);

    const envTex = buildStudioEnvMap(renderer);
    if (envTex) scene.environment = envTex;

    const camera = new THREE.PerspectiveCamera(46, window.innerWidth / window.innerHeight, 0.1, 280);

    // Pre-build reusable textures
    const bokehTex = createBokehTexture();
    const starFlareTex = createStarFlareTexture();
    const marsTex = createMarsTexture();
    const fresnelTex = createFresnelTexture();
    const knitTex = createKnitTexture();
    const walnutTex = createWoodTexture('#5e3b24', '#261409', 2);
    const birchTex = createWoodTexture('#c79663', '#7a4f28', 3);
    const plaqueTex = createPlaqueTexture();
    const meterTex = createMeterTexture();
    const crtWireTex = createCrtWireframeTexture();
    const radarTex = createRadarTexture();
    const beamTex = createBeamTexture();
    const cityWinTex = createCityWindowTexture();
    const bpTex = createBlueprintTexture();

    // Camera-attached 3-point cinema lighting so every station gleams!
    scene.add(new THREE.AmbientLight('#dbeafe', 0.58));
    const rigKey = new THREE.DirectionalLight('#fff6e8', 2.5);
    const rigRim = new THREE.PointLight('#60a5fa', 3.4, 48);
    const rigGold = new THREE.PointLight('#f5c068', 2.6, 44);
    scene.add(rigKey, rigRim, rigGold);

    // Shared Studio PBR Materials
    const goldMat = new THREE.MeshPhysicalMaterial({ color: '#ecc06f', emissive: '#5c3c0d', emissiveIntensity: 0.24, metalness: 0.95, roughness: 0.17, clearcoat: 0.4, envMapIntensity: 2.2 });
    const copperMat = new THREE.MeshPhysicalMaterial({ color: '#cc8049', emissive: '#451f0a', emissiveIntensity: 0.18, metalness: 0.92, roughness: 0.24, envMapIntensity: 1.9 });
    const titaniumMat = new THREE.MeshPhysicalMaterial({ color: '#d5dde7', metalness: 0.93, roughness: 0.2, clearcoat: 0.38, envMapIntensity: 2.15 });
    const obsidianMat = new THREE.MeshPhysicalMaterial({ color: '#101521', metalness: 0.78, roughness: 0.26, clearcoat: 0.68, envMapIntensity: 1.8 });
    const sapphireGlassMat = new THREE.MeshPhysicalMaterial({ color: '#2563eb', emissive: '#1d4ed8', emissiveIntensity: 0.38, metalness: 0.1, roughness: 0.05, clearcoat: 1.0, transparent: true, opacity: 0.38, envMapIntensity: 2.8, side: THREE.DoubleSide });
    const cyanGlowMat = new THREE.MeshPhysicalMaterial({ color: '#7dd3fc', emissive: '#38bdf8', emissiveIntensity: 1.55, metalness: 0.18, roughness: 0.14 });
    const emeraldGlowMat = new THREE.MeshPhysicalMaterial({ color: '#6ee7b7', emissive: '#10b981', emissiveIntensity: 1.4, metalness: 0.18, roughness: 0.18 });
    const amberGlowMat = new THREE.MeshPhysicalMaterial({ color: '#fde68a', emissive: '#f59e0b', emissiveIntensity: 1.45, metalness: 0.22, roughness: 0.15 });
    const crimsonGlowMat = new THREE.MeshPhysicalMaterial({ color: '#fca5a5', emissive: '#ef4444', emissiveIntensity: 1.45, metalness: 0.2, roughness: 0.18 });
    const violetGlowMat = new THREE.MeshPhysicalMaterial({ color: '#ddd6fe', emissive: '#8b5cf6', emissiveIntensity: 1.45, metalness: 0.2, roughness: 0.16 });

    // =========================================================
    // 1. CONTINUOUS 11-STATION FLIGHT CORRIDOR & STAR RAIL LINE
    // =========================================================
    const NUM_STATIONS = 11;
    const STEP_Z = 32;
    const stationCenters = [];
    const camWaypoints = [];
    const lookWaypoints = [];
    const starWaypoints = [];

    for (let i = 0; i < NUM_STATIONS; i++) {
      const cx = Math.sin(i * 0.78) * 6.0;
      const cy = Math.cos(i * 0.65) * 1.9;
      const cz = -i * STEP_Z;
      const center = new THREE.Vector3(cx, cy, cz);
      stationCenters.push(center);
      camWaypoints.push(new THREE.Vector3(cx, cy + 0.15, cz + 11.4));
      lookWaypoints.push(new THREE.Vector3(cx, cy, cz));

      // Elevated luminous Star Rail floating gracefully ABOVE every station!
      const isCentered = (i === 8 || i === 10);
      starWaypoints.push(new THREE.Vector3(
        cx + (isCentered ? 0 : 3.2),
        cy + (i === 8 ? 3.25 : (i === 10 ? 3.15 : 2.9)),
        cz + 0.5
      ));
    }

    const camCurve = new THREE.CatmullRomCurve3(camWaypoints);
    const lookCurve = new THREE.CatmullRomCurve3(lookWaypoints);
    const starCurve = new THREE.CatmullRomCurve3(starWaypoints);

    // Primary glowing golden flight line threading ABOVE all 11 stations
    const railGeo = new THREE.TubeGeometry(starCurve, 300, 0.026, 8, false);
    const railMat = new THREE.MeshBasicMaterial({
      color: '#f5d08a', transparent: true, opacity: 0.34, blending: THREE.AdditiveBlending, depthWrite: false
    });
    scene.add(new THREE.Mesh(railGeo, railMat));

    // Delicate secondary cyan halo ribbon along the flight line
    const railGlowGeo = new THREE.TubeGeometry(starCurve, 260, 0.068, 8, false);
    const railGlowMat = new THREE.MeshBasicMaterial({
      color: '#60a5fa', transparent: true, opacity: 0.11, blending: THREE.AdditiveBlending, depthWrite: false
    });
    scene.add(new THREE.Mesh(railGlowGeo, railGlowMat));

    // Station node diamonds along the elevated star line so each station reads like a constellation stop!
    const nodeGeo = new THREE.OctahedronGeometry(0.14, 0);
    starWaypoints.forEach((wp) => {
      const node = new THREE.Mesh(nodeGeo, amberGlowMat);
      node.position.copy(wp);
      scene.add(node);
      const nodeHalo = new THREE.Sprite(new THREE.SpriteMaterial({
        map: bokehTex, color: '#fde68a', transparent: true, opacity: 0.45, blending: THREE.AdditiveBlending, depthWrite: false
      }));
      nodeHalo.scale.set(0.75, 0.75, 1);
      nodeHalo.position.copy(wp);
      scene.add(nodeHalo);
    });

    // Deep cosmic bokeh starfield spanning the entire 350-unit flight corridor
    const STAR_COUNT = 1500;
    const starPos = new Float32Array(STAR_COUNT * 3);
    const starCol = new Float32Array(STAR_COUNT * 3);
    const cGold = new THREE.Color('#f5d08a');
    const cCyan = new THREE.Color('#7dd3fc');
    const cWhite = new THREE.Color('#f1f5f9');
    for (let i = 0; i < STAR_COUNT; i++) {
      const pt = lookCurve.getPointAt(Math.random());
      starPos[i * 3] = pt.x + (Math.random() - 0.5) * 44;
      starPos[i * 3 + 1] = pt.y + (Math.random() - 0.5) * 28;
      starPos[i * 3 + 2] = pt.z + (Math.random() - 0.5) * 44;
      const pick = i % 3 === 0 ? cGold : (i % 3 === 1 ? cCyan : cWhite);
      starCol[i * 3] = pick.r; starCol[i * 3 + 1] = pick.g; starCol[i * 3 + 2] = pick.b;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    starGeo.setAttribute('color', new THREE.BufferAttribute(starCol, 3));
    scene.add(new THREE.Points(starGeo, new THREE.PointsMaterial({
      size: 0.25, map: bokehTex, vertexColors: true, transparent: true, opacity: 0.72, blending: THREE.AdditiveBlending, depthWrite: false
    })));

    // =========================================================
    // 2. THE FLYING HERO STAR BEACON ("GUIDING STAR")
    //    Glides along the upper trajectory line from station to station!
    // =========================================================
    const heroStar = new THREE.Group();
    const starCore = new THREE.Mesh(new THREE.OctahedronGeometry(0.22, 1), new THREE.MeshBasicMaterial({ color: '#fffdf2' }));
    const starRingA = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.02, 14, 56), goldMat);
    const starRingB = new THREE.Mesh(new THREE.TorusGeometry(0.56, 0.013, 14, 56), cyanGlowMat);
    starRingB.rotation.x = Math.PI / 2.2;
    const starFlare = new THREE.Sprite(new THREE.SpriteMaterial({
      map: starFlareTex, color: '#ffe6a8', transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: false
    }));
    starFlare.scale.set(2.2, 2.2, 1);
    const starLight = new THREE.PointLight('#fde68a', 2.4, 18);
    heroStar.add(starCore, starRingA, starRingB, starFlare, starLight);
    scene.add(heroStar);

    // Radiant comet wake trailing behind the flying Hero Star
    const TRAIL_N = 32;
    const trailNodes = [];
    for (let i = 0; i < TRAIL_N; i++) {
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({
        map: bokehTex, color: i % 2 === 0 ? '#fde68a' : '#7dd3fc',
        transparent: true, opacity: (1 - i / TRAIL_N) * 0.62, blending: THREE.AdditiveBlending, depthWrite: false
      }));
      const sz = (1 - i / TRAIL_N) * 0.72 + 0.08;
      sp.scale.set(sz, sz, 1);
      sp.position.copy(starWaypoints[0]);
      scene.add(sp);
      trailNodes.push(sp);
    }
    const trailHistory = Array.from({ length: TRAIL_N }, () => starWaypoints[0].clone());

    // =========================================================
    // 3. BUILD ALL 11 BESPOKE STUDIO-LIT PBR 3D MONUMENTS
    // =========================================================
    const stationRoots = [];
    const stationSpinners = [];
    const stationUpdaters = [];
    const demoTriggers = {};

    function makeStationRoot(idx, centered = false) {
      const anchor = new THREE.Group();
      anchor.position.copy(stationCenters[idx]);
      anchor.userData.centered = centered;
      const spinner = new THREE.Group();
      anchor.add(spinner);
      scene.add(anchor);
      stationRoots[idx] = anchor;
      stationSpinners[idx] = spinner;
      return spinner;
    }

    // --- STATION 01: PLANET MARS + ORBITAL VR TELEMETRY GIMBAL ---
    {
      const g = makeStationRoot(0);
      const marsGroup = new THREE.Group();
      marsGroup.position.y = -0.1;

      const mars = new THREE.Mesh(
        new THREE.SphereGeometry(1.72, 64, 64),
        new THREE.MeshStandardMaterial({ map: marsTex, roughness: 0.76, metalness: 0.08 })
      );
      const marsAtmo = new THREE.Mesh(
        new THREE.SphereGeometry(1.86, 48, 48),
        new THREE.MeshBasicMaterial({ color: '#f97316', transparent: true, opacity: 0.14, blending: THREE.AdditiveBlending, side: THREE.BackSide, depthWrite: false })
      );
      const glowHalo = new THREE.Sprite(new THREE.SpriteMaterial({
        map: bokehTex, color: '#ea580c', transparent: true, opacity: 0.34, blending: THREE.AdditiveBlending, depthWrite: false
      }));
      glowHalo.scale.set(5.4, 5.4, 1);

      // Brushed-gold orbital telemetry rings + tiny orbiting VR shuttle
      const ringA = new THREE.Mesh(new THREE.TorusGeometry(2.42, 0.024, 18, 100), goldMat);
      ringA.rotation.set(Math.PI / 2.35, 0.28, 0.15);
      const ringB = new THREE.Mesh(new THREE.TorusGeometry(2.75, 0.015, 16, 100), cyanGlowMat);
      ringB.rotation.set(-0.62, 0.4, 0.2);

      const shuttlePivot = new THREE.Group();
      shuttlePivot.rotation.set(Math.PI / 2.35, 0.28, 0.15);
      const shuttle = new THREE.Mesh(new THREE.OctahedronGeometry(0.14, 0), titaniumMat);
      shuttle.position.set(2.42, 0, 0);
      const shuttleGlow = new THREE.Sprite(new THREE.SpriteMaterial({
        map: bokehTex, color: '#fde68a', transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false
      }));
      shuttleGlow.scale.set(0.65, 0.65, 1);
      shuttleGlow.position.copy(shuttle.position);
      shuttlePivot.add(shuttle, shuttleGlow);

      marsGroup.add(mars, marsAtmo, glowHalo, ringA, ringB, shuttlePivot);
      g.add(marsGroup);

      stationUpdaters[0] = (t) => {
        mars.rotation.y = t * 0.14;
        ringA.rotation.z = t * 0.12;
        ringB.rotation.z = -t * 0.18;
        shuttlePivot.rotation.z = t * 0.55;
        marsGroup.position.y = -0.1 + Math.sin(t * 0.9) * 0.08;
      };
    }

    // --- STATION 02: THE INTERDIMENSIONAL VR PORTAL GATEWAY ---
    {
      const g = makeStationRoot(1);
      const portal = new THREE.Group();
      portal.position.y = -0.15;

      const archOuter = new THREE.Mesh(new THREE.TorusGeometry(2.05, 0.16, 24, 96), obsidianMat);
      const archGold = new THREE.Mesh(new THREE.TorusGeometry(2.22, 0.045, 18, 96), goldMat);
      const archCyan = new THREE.Mesh(new THREE.TorusGeometry(1.88, 0.032, 16, 96), cyanGlowMat);
      const portalGlass = new THREE.Mesh(new THREE.CircleGeometry(1.85, 64), sapphireGlassMat);

      // Nested depth rings pulling the eye straight INTO the virtual world
      const depthRings = [];
      for (let i = 0; i < 4; i++) {
        const dr = new THREE.Mesh(
          new THREE.TorusGeometry(1.45 - i * 0.28, 0.018, 12, 64),
          i % 2 === 0 ? amberGlowMat : cyanGlowMat
        );
        dr.position.z = -0.55 * i - 0.15;
        portal.add(dr);
        depthRings.push(dr);
      }

      // Base sculptural obsidian pedestal beneath gateway
      const ped = new THREE.Mesh(new THREE.CylinderGeometry(1.9, 2.25, 0.24, 48), obsidianMat);
      ped.position.y = -2.18;
      const pedTrim = new THREE.Mesh(new THREE.TorusGeometry(1.92, 0.028, 12, 64), goldMat);
      pedTrim.rotation.x = Math.PI / 2;
      pedTrim.position.y = -2.06;

      // Orbiting spatial interaction cubes
      const shards = [];
      for (let i = 0; i < 6; i++) {
        const sh = new THREE.Mesh(new THREE.OctahedronGeometry(0.15, 0), i % 2 === 0 ? goldMat : cyanGlowMat);
        portal.add(sh);
        shards.push(sh);
      }

      const coreGlow = new THREE.Sprite(new THREE.SpriteMaterial({
        map: bokehTex, color: '#fde68a', transparent: true, opacity: 0.48, blending: THREE.AdditiveBlending, depthWrite: false
      }));
      coreGlow.scale.set(3.8, 3.8, 1);

      portal.add(archOuter, archGold, archCyan, portalGlass, ped, pedTrim, coreGlow);
      g.add(portal);

      stationUpdaters[1] = (t) => {
        archGold.rotation.z = t * 0.2;
        archCyan.rotation.z = -t * 0.28;
        depthRings.forEach((dr, i) => {
          dr.position.z = -((t * 0.8 + i * 0.55) % 2.2) - 0.12;
          const sc = 1.0 - Math.abs(dr.position.z) * 0.26;
          dr.scale.setScalar(Math.max(0.28, sc));
        });
        shards.forEach((sh, i) => {
          const a = t * 0.55 + (i / 6) * Math.PI * 2;
          sh.position.set(Math.cos(a) * 2.55, Math.sin(a * 1.4) * 1.25, Math.sin(a) * 1.35);
          sh.rotation.set(t + i, t * 0.8, 0);
        });
      };
    }

    // --- STATION 03: 1968 "THE SWORD OF DAMOCLES" — UPGRADED MUSEUM ARTIFACT ---
    {
      const g = makeStationRoot(2);
      const museum = new THREE.Group();
      museum.position.set(0, -0.35, 0);
      museum.scale.setScalar(1.04);
      g.add(museum);

      const walnutMat = new THREE.MeshPhysicalMaterial({ color: '#6b4730', map: walnutTex, bumpMap: walnutTex, bumpScale: 0.025, metalness: 0.08, roughness: 0.54, clearcoat: 0.28 });
      const birchMat = new THREE.MeshPhysicalMaterial({ color: '#cc9b69', map: birchTex, bumpMap: birchTex, bumpScale: 0.032, metalness: 0.04, roughness: 0.65 });
      const steelMat = new THREE.MeshPhysicalMaterial({ color: '#c4cbd3', metalness: 0.92, roughness: 0.24, envMapIntensity: 2.0 });
      const darkIronMat = new THREE.MeshPhysicalMaterial({ color: '#272c33', metalness: 0.85, roughness: 0.36, envMapIntensity: 1.5 });
      const brassMat = new THREE.MeshPhysicalMaterial({ color: '#dab05e', emissive: '#593b0e', emissiveIntensity: 0.18, metalness: 0.94, roughness: 0.2, envMapIntensity: 2.15 });
      const leatherMat = new THREE.MeshPhysicalMaterial({ color: '#5c3621', metalness: 0.06, roughness: 0.72 });
      const cableMat = new THREE.MeshPhysicalMaterial({ color: '#4e3a2b', metalness: 0.2, roughness: 0.78 });
      const crtLensMat = new THREE.MeshPhysicalMaterial({
        color: '#0e2820', map: crtWireTex, emissive: '#34d399', emissiveMap: crtWireTex,
        emissiveIntensity: 0.9, metalness: 0.2, roughness: 0.06, clearcoat: 1.0, envMapIntensity: 2.5
      });

      // Stepped Walnut Museum Plinth + 4 Brass Feet + Plaque + Blueprint
      const plinthLower = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.26, 2.78), walnutMat);
      plinthLower.position.set(0, -1.62, 0.05);
      const plinthUpper = new THREE.Mesh(new THREE.BoxGeometry(2.96, 0.18, 2.56), walnutMat);
      plinthUpper.position.set(0, -1.40, 0.05);
      const plinthTrim = new THREE.Mesh(new THREE.BoxGeometry(3.0, 0.035, 2.6), brassMat);
      plinthTrim.position.set(0, -1.49, 0.05);
      [[-1.35, 1.15], [1.35, 1.15], [-1.35, -1.05], [1.35, -1.05]].forEach(([fx, fz]) => {
        const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.16, 0.14, 16), brassMat);
        foot.position.set(fx, -1.80, fz);
        museum.add(foot);
      });
      const plaque = new THREE.Mesh(new THREE.BoxGeometry(1.78, 0.34, 0.035), new THREE.MeshPhysicalMaterial({ map: plaqueTex, metalness: 0.78, roughness: 0.26 }));
      plaque.position.set(0, -1.58, 1.44);
      const bpSheet = new THREE.Mesh(new THREE.PlaneGeometry(0.76, 0.94), new THREE.MeshStandardMaterial({ map: bpTex, roughness: 0.85 }));
      bpSheet.rotation.set(-Math.PI / 2, 0, -0.22);
      bpSheet.position.set(0.72, -1.305, 0.72);
      museum.add(plinthLower, plinthUpper, plinthTrim, plaque, bpSheet);

      // Vintage Meter & Toggle Switch Boxes
      const leftBox = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.24, 0.44), steelMat);
      leftBox.position.set(-0.98, -1.19, 0.62);
      const meterFace = new THREE.Mesh(new THREE.PlaneGeometry(0.32, 0.28), new THREE.MeshStandardMaterial({ map: meterTex, roughness: 0.35 }));
      meterFace.rotation.x = -Math.PI / 2;
      meterFace.position.set(-0.98, -1.066, 0.62);
      const rightBoxA = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.22, 0.36), steelMat);
      rightBoxA.position.set(0.95, -1.20, 0.22);
      const rightBoxB = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.28, 0.44), darkIronMat);
      rightBoxB.position.set(1.06, -1.17, -0.26);
      museum.add(leftBox, meterFace, rightBoxA, rightBoxB);
      [[0.86, 0.22], [1.02, 0.22], [0.98, -0.26], [1.14, -0.26]].forEach(([sx, sz]) => {
        const sw = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.024, 0.12, 10), brassMat);
        sw.position.set(sx, -1.03, sz);
        sw.rotation.z = 0.22;
        museum.add(sw);
      });

      // Upgraded Birch Mannequin Head + Sculpted Brow Ridge + Ears
      const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.42, 0.62, 32), birchMat);
      neck.position.set(0, -1.02, -0.02);
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.68, 40, 40), birchMat);
      head.scale.set(0.86, 1.14, 0.96);
      head.position.set(0, -0.26, 0.02);
      const jaw = new THREE.Mesh(new THREE.SphereGeometry(0.42, 28, 28), birchMat);
      jaw.scale.set(0.82, 0.96, 0.92);
      jaw.position.set(0, -0.68, 0.14);
      const nose = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.34, 18), birchMat);
      nose.position.set(0, -0.35, 0.68);
      nose.rotation.x = 0.3;
      museum.add(neck, head, jaw, nose);
      [-1, 1].forEach((side) => {
        const ear = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.045, 10, 20), birchMat);
        ear.position.set(side * 0.58, -0.30, 0.0);
        ear.rotation.y = Math.PI / 2;
        museum.add(ear);
      });

      // Riveted Brown Leather Headband & Steel Frame
      const browBand = new THREE.Mesh(new THREE.TorusGeometry(0.66, 0.068, 16, 48), leatherMat);
      browBand.rotation.x = Math.PI / 2;
      browBand.scale.set(0.92, 1.04, 1.0);
      browBand.position.set(0, -0.04, 0.02);
      const steelBand = new THREE.Mesh(new THREE.TorusGeometry(0.71, 0.032, 14, 48), steelMat);
      steelBand.rotation.x = Math.PI / 2;
      steelBand.scale.set(0.92, 1.04, 1.0);
      steelBand.position.set(0, -0.05, 0.02);
      const crownArch = new THREE.Mesh(new THREE.TorusGeometry(0.68, 0.062, 16, 40, Math.PI), leatherMat);
      crownArch.rotation.y = Math.PI / 2;
      crownArch.position.set(0, -0.02, 0.02);
      const sideArch = new THREE.Mesh(new THREE.TorusGeometry(0.69, 0.048, 16, 40, Math.PI), darkIronMat);
      sideArch.position.set(0, -0.01, 0.02);
      museum.add(browBand, steelBand, crownArch, sideArch);

      // Twin Brushed-Steel CRT Barrels + Wireframe Phosphor Eyepieces
      const bridgeBar = new THREE.Mesh(new THREE.BoxGeometry(1.58, 0.13, 0.18), steelMat);
      bridgeBar.position.set(0, -0.04, 0.68);
      const bridgeMount = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.24, 0.24), brassMat);
      bridgeMount.position.set(0, 0.12, 0.64);
      museum.add(bridgeBar, bridgeMount);

      const crtGlowSprites = [];
      [-1, 1].forEach((side) => {
        const crtBarrel = new THREE.Mesh(new THREE.CylinderGeometry(0.23, 0.23, 0.84, 32), steelMat);
        crtBarrel.rotation.z = Math.PI / 2;
        crtBarrel.position.set(side * 0.90, -0.24, 0.66);
        const clampA = new THREE.Mesh(new THREE.TorusGeometry(0.245, 0.026, 12, 32), darkIronMat);
        clampA.rotation.y = Math.PI / 2;
        clampA.position.set(side * 0.66, -0.24, 0.66);
        const clampB = clampA.clone();
        clampB.position.x = side * 1.12;
        const endCap = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.22, 0.08, 24), brassMat);
        endCap.rotation.z = Math.PI / 2;
        endCap.position.set(side * 1.33, -0.24, 0.66);
        const prism = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.30, 0.34), darkIronMat);
        prism.position.set(side * 0.34, -0.24, 0.68);
        const eyepieceRing = new THREE.Mesh(new THREE.CylinderGeometry(0.148, 0.158, 0.18, 28), darkIronMat);
        eyepieceRing.rotation.x = Math.PI / 2;
        eyepieceRing.position.set(side * 0.28, -0.24, 0.80);
        const eyepieceGlass = new THREE.Mesh(new THREE.CircleGeometry(0.13, 28), crtLensMat);
        eyepieceGlass.position.set(side * 0.28, -0.24, 0.892);
        const sp = new THREE.Sprite(new THREE.SpriteMaterial({
          map: bokehTex, color: '#34d399', transparent: true, opacity: 0.35, blending: THREE.AdditiveBlending, depthWrite: false
        }));
        sp.scale.set(0.65, 0.65, 1);
        sp.position.set(side * 0.28, -0.24, 0.96);
        crtGlowSprites.push(sp);
        museum.add(crtBarrel, clampA, clampB, endCap, prism, eyepieceRing, eyepieceGlass, sp);
      });

      // Vintage Braided Cables
      [
        [new THREE.Vector3(-1.26, -0.24, 0.60), new THREE.Vector3(-1.38, -0.78, 0.32), new THREE.Vector3(-1.22, -1.18, 0.42), new THREE.Vector3(-0.98, -1.20, 0.56)],
        [new THREE.Vector3(1.26, -0.24, 0.60), new THREE.Vector3(1.36, -0.68, 0.18), new THREE.Vector3(1.26, -1.16, 0.05), new THREE.Vector3(1.06, -1.18, -0.18)]
      ].forEach((pts) => {
        museum.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 24, 0.032, 10, false), cableMat));
      });

      // Iconic Overhead Ceiling-Suspension Linkage ("Sword of Damocles")
      const rigGroup = new THREE.Group();
      const crownCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.22, 0.14, 24), brassMat);
      crownCollar.position.set(0, 0.70, 0.02);
      const crownJoint = new THREE.Mesh(new THREE.SphereGeometry(0.13, 20, 20), steelMat);
      crownJoint.position.set(0, 0.84, 0.02);
      const frontLink = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.052, 0.88, 16), brassMat);
      frontLink.position.set(-0.22, 0.58, 0.50);
      frontLink.rotation.x = -0.28;
      const elbowJoint = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.28, 20), steelMat);
      elbowJoint.rotation.z = Math.PI / 2;
      elbowJoint.position.set(-0.22, 1.00, 0.36);

      const boomGroup = new THREE.Group();
      boomGroup.position.set(-0.22, 1.00, 0.36);
      boomGroup.rotation.set(-0.26, -0.18, -0.78);
      [-0.10, 0.10].forEach((oz) => {
        const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 2.35, 16), steelMat);
        rod.position.set(0, 1.10, oz);
        const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.056, 0.056, 0.56, 18), brassMat);
        sleeve.position.set(0, 1.25, oz);
        boomGroup.add(rod, sleeve);
      });
      const counterweight = new THREE.Mesh(new THREE.CylinderGeometry(0.20, 0.20, 0.44, 28), brassMat);
      counterweight.position.set(0, 2.28, 0);
      boomGroup.add(counterweight);

      const ceilingYoke = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.42, 0.24), steelMat);
      ceilingYoke.position.set(0.68, 2.18, -0.18);
      const ceilingPlate = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.06, 0.52), steelMat);
      ceilingPlate.position.set(0.68, 2.48, -0.18);
      const wire = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(-0.22, 1.04, 0.36), new THREE.Vector3(0.28, 2.46, -0.14)]), 8, 0.012, 8, false), steelMat);
      rigGroup.add(crownCollar, crownJoint, frontLink, elbowJoint, boomGroup, ceilingYoke, ceilingPlate, wire);
      museum.add(rigGroup);

      let crtBoost = false;
      demoTriggers[2] = () => {
        crtBoost = !crtBoost;
        crtLensMat.emissiveIntensity = crtBoost ? 2.4 : 0.9;
        crtGlowSprites.forEach((s) => { s.material.opacity = crtBoost ? 0.92 : 0.35; s.scale.setScalar(crtBoost ? 1.15 : 0.65); });
        return {
          status: crtBoost
            ? '1968 Twin CRT Tubes Powered — Wireframe Cube Projection Active!'
            : '1968 CRT Lenses Returned to Gallery Standby Mode.',
          nextLabel: crtBoost ? 'Standby 1968 CRT Lenses' : 'Power On 1968 CRT Lenses',
          telemetry: crtBoost ? '1968 CRT · PHOSPHOR ONLINE' : 'ARCHIVE · 1962 → 1987'
        };
      };

      stationUpdaters[2] = (t) => {
        museum.position.y = -0.35 + Math.sin(t * 0.85) * 0.05;
        boomGroup.rotation.x = -0.26 + Math.sin(t * 0.65) * 0.025;
      };
    }

    // --- STATION 04: FLAGSHIP 6-LAYER EXPLODED 3D VR HEADSET (UPGRADED!) ---
    let vrExploded = false;
    let vrExplodeCur = 0.0;
    const vrLayerProg = [0, 0, 0, 0, 0, 0, 0];
    {
      const g = makeStationRoot(3);
      const poseGroup = new THREE.Group();
      poseGroup.rotation.set(0.24, -0.78, -0.09);
      poseGroup.scale.setScalar(1.08);
      g.add(poseGroup);

      const knitMat = new THREE.MeshPhysicalMaterial({ color: '#323741', map: knitTex, bumpMap: knitTex, bumpScale: 0.036, metalness: 0.05, roughness: 0.86, envMapIntensity: 0.8 });
      const visorGlassMat = new THREE.MeshPhysicalMaterial({ color: '#060c18', metalness: 0.16, roughness: 0.03, clearcoat: 1.0, clearcoatRoughness: 0.02, transparent: true, opacity: 0.78, envMapIntensity: 2.5, side: THREE.DoubleSide });
      const crystalMat = new THREE.MeshPhysicalMaterial({ color: '#bae6fd', emissive: '#2563eb', emissiveIntensity: 0.42, metalness: 0.08, roughness: 0.03, clearcoat: 1.0, transparent: true, opacity: 0.7, envMapIntensity: 3.0 });
      const fresnelMat = new THREE.MeshPhysicalMaterial({ color: '#ffffff', map: fresnelTex, emissive: '#7dd3fc', emissiveMap: fresnelTex, emissiveIntensity: 2.1, metalness: 0.1, roughness: 0.08 });
      const siliconMat = new THREE.MeshPhysicalMaterial({ color: '#0d2b26', metalness: 0.7, roughness: 0.22, clearcoat: 0.82 });
      const irLedMat = new THREE.MeshBasicMaterial({ color: '#a78bfa' });

      // LAYER 1 — Curved Smoked Sapphire Front Visor Glass + Titanium Trim + Cameras + Digital Crown
      const layerVisor = new THREE.Group();
      const visorGlassGeo = bendVisorGeo(new THREE.ExtrudeGeometry(makeVisorContour(1.0, 1.0), { depth: 0.05, bevelEnabled: true, bevelThickness: 0.042, bevelSize: 0.034, bevelSegments: 7, curveSegments: 52 }), 0.24);
      layerVisor.add(new THREE.Mesh(visorGlassGeo, visorGlassMat));
      const visorRimGeo = bendVisorGeo(new THREE.ExtrudeGeometry(makeHollowVisorShape(1.028, 0.944), { depth: 0.12, bevelEnabled: true, bevelThickness: 0.024, bevelSize: 0.022, bevelSegments: 6, curveSegments: 52 }), 0.24);
      visorRimGeo.translate(0, 0, -0.05);
      layerVisor.add(new THREE.Mesh(visorRimGeo, titaniumMat));

      const crownWheel = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.115, 0.09, 28), titaniumMat);
      crownWheel.position.set(1.08, 0.82, -0.24 * 1.08 * 1.08 - 0.02);
      crownWheel.rotation.z = -0.34;
      const captureBtn = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.052, 0.08), titaniumMat);
      captureBtn.position.set(-1.04, 0.80, -0.24 * 1.04 * 1.04 - 0.02);
      captureBtn.rotation.z = 0.34;
      layerVisor.add(crownWheel, captureBtn);

      [[-0.95, -0.68], [-0.58, -0.72], [0.58, -0.72], [0.95, -0.68], [-1.36, -0.18], [1.36, -0.18]].forEach(([cx, cy]) => {
        const camRing = new THREE.Mesh(new THREE.TorusGeometry(0.075, 0.017, 12, 24), titaniumMat);
        const camLens = new THREE.Mesh(new THREE.CircleGeometry(0.064, 20), obsidianMat);
        const cz = -0.24 * cx * cx + 0.045;
        camRing.position.set(cx, cy, cz);
        camLens.position.set(cx, cy, cz + 0.012);
        layerVisor.add(camRing, camLens);
      });

      // LAYER 2 — Refractive Crystal Optics Core + 3-Axis Gold Gyroscope
      const layerGyro = new THREE.Group();
      const crystalOrb = new THREE.Mesh(new THREE.SphereGeometry(0.45, 48, 48), crystalMat);
      const gyroR1 = new THREE.Mesh(new THREE.TorusGeometry(0.66, 0.018, 16, 72), goldMat);
      const gyroR2 = new THREE.Mesh(new THREE.TorusGeometry(0.78, 0.015, 16, 72), goldMat);
      gyroR2.rotation.x = Math.PI / 2.2;
      const gyroR3 = new THREE.Mesh(new THREE.TorusGeometry(0.90, 0.013, 16, 72), cyanGlowMat);
      gyroR3.rotation.y = Math.PI / 2.4;
      layerGyro.add(crystalOrb, gyroR1, gyroR2, gyroR3);

      // LAYER 3 — CNC Titanium Chassis + Copper Cooling Blocks + Gold Fasteners
      const layerFrame = new THREE.Group();
      layerFrame.add(new THREE.Mesh(bendVisorGeo(new THREE.ExtrudeGeometry(makeHollowVisorShape(1.015, 0.835), { depth: 0.13, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.02, bevelSegments: 4, curveSegments: 44 }), 0.24), titaniumMat));
      [-0.86, 0.86].forEach((cx) => {
        const chip = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.15, 0.16), copperMat);
        chip.position.set(cx, -0.74, -0.24 * cx * cx + 0.06);
        layerFrame.add(chip);
      });

      // LAYER 4 — Internal Silicon Board (R1 + M2 Chips)
      const layerPcb = new THREE.Group();
      layerPcb.add(new THREE.Mesh(bendVisorGeo(new THREE.ExtrudeGeometry(makeHollowVisorShape(0.96, 0.84), { depth: 0.075, bevelEnabled: true, bevelThickness: 0.012, bevelSize: 0.012, bevelSegments: 3, curveSegments: 40 }), 0.23), obsidianMat));
      const r1Chip = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.18, 0.09), siliconMat);
      r1Chip.position.set(0, 0.74, 0.05);
      const r1Trim = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.036, 0.095), goldMat);
      r1Trim.position.set(0, 0.74, 0.05);
      layerPcb.add(r1Chip, r1Trim);

      // LAYER 5 — Optical Housing + Dual Glowing Fresnel Lenses + IR LEDs + Audio Pods + Light Cones
      const layerOptics = new THREE.Group();
      layerOptics.add(new THREE.Mesh(bendVisorGeo(new THREE.ExtrudeGeometry(makeHollowVisorShape(1.03, 0.865), { depth: 0.22, bevelEnabled: true, bevelThickness: 0.024, bevelSize: 0.022, bevelSegments: 5, curveSegments: 44 }), 0.23), titaniumMat));
      const beamMeshes = [];
      [-0.64, 0.64].forEach((lx) => {
        const lz = -0.22 * lx * lx - 0.04;
        const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.52, 0.24, 40, 1, true), obsidianMat);
        barrel.rotation.x = Math.PI / 2;
        barrel.position.set(lx, -0.02, lz);
        const trim = new THREE.Mesh(new THREE.TorusGeometry(0.49, 0.026, 14, 48), titaniumMat);
        trim.position.set(lx, -0.02, lz + 0.11);
        const lens = new THREE.Mesh(new THREE.CircleGeometry(0.475, 48), fresnelMat);
        lens.position.set(lx, -0.02, lz + 0.10);
        for (let k = 0; k < 10; k++) {
          const a = (k / 10) * Math.PI * 2;
          const led = new THREE.Mesh(new THREE.SphereGeometry(0.017, 8, 8), irLedMat);
          led.position.set(lx + Math.cos(a) * 0.52, -0.02 + Math.sin(a) * 0.52, lz + 0.115);
          layerOptics.add(led);
        }
        const bMat = new THREE.MeshBasicMaterial({ map: beamTex, color: '#7dd3fc', transparent: true, opacity: 0.52, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
        const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.46, 3.0, 28, 1, true), bMat);
        beam.position.set(lx * 0.52, 0, lz + 1.55);
        beam.rotation.set(Math.PI / 2, 0, lx > 0 ? 0.16 : -0.16);
        beamMeshes.push(beam);
        layerOptics.add(barrel, trim, lens, beam);
      });

      // Sleek Sculpted Side Spatial Audio Pods
      [-1, 1].forEach((side) => {
        const arm = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.24, 0.92), titaniumMat);
        arm.position.set(side * 1.66, -0.02, -0.58);
        const pod = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.105, 0.08, 20), obsidianMat);
        pod.rotation.z = Math.PI / 2;
        pod.position.set(side * 1.72, -0.02, -0.68);
        layerOptics.add(arm, pod);
      });

      // LAYER 6A — Slimmer Contoured Charcoal Knit Light Seal
      const layerSeal = new THREE.Group();
      layerSeal.add(new THREE.Mesh(bendVisorGeo(new THREE.ExtrudeGeometry(makeHollowVisorShape(1.01, 0.85), { depth: 0.16, bevelEnabled: true, bevelThickness: 0.045, bevelSize: 0.036, bevelSegments: 5, curveSegments: 42 }), 0.21), knitMat));

      // LAYER 6B — Ergonomic Curved Wrap-Around Headstrap Arch + Rear Tension Dial (WAY cleaner than boxy ring!)
      const layerStrap = new THREE.Group();
      const strapCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-1.58, -0.02, 0.16),
        new THREE.Vector3(-1.52, 0.06, -0.62),
        new THREE.Vector3(-0.85, 0.12, -1.16),
        new THREE.Vector3(0.0, 0.14, -1.28),
        new THREE.Vector3(0.85, 0.12, -1.16),
        new THREE.Vector3(1.52, 0.06, -0.62),
        new THREE.Vector3(1.58, -0.02, 0.16)
      ]);
      const strapBand = new THREE.Mesh(new THREE.TubeGeometry(strapCurve, 48, 0.16, 16, false), knitMat);
      strapBand.scale.set(1, 1.38, 1);
      const fitDial = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.1, 24), titaniumMat);
      fitDial.rotation.x = Math.PI / 2;
      fitDial.position.set(1.38, 0.04, -0.82);
      const topStrapCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-1.26, 0.42, -0.15),
        new THREE.Vector3(-0.62, 1.05, -0.58),
        new THREE.Vector3(0.0, 1.18, -0.66),
        new THREE.Vector3(0.62, 1.05, -0.58),
        new THREE.Vector3(1.26, 0.42, -0.15)
      ]);
      const topStrap = new THREE.Mesh(new THREE.TubeGeometry(topStrapCurve, 32, 0.075, 12, false), knitMat);
      layerStrap.add(strapBand, fitDial, topStrap);

      poseGroup.add(layerVisor, layerGyro, layerFrame, layerPcb, layerOptics, layerSeal, layerStrap);

      const layersSpec = [
        { obj: layerVisor,  ex:  2.35, as:  0.48, rate: 0.095 },
        { obj: layerGyro,   ex:  1.48, as: -0.08, rate: 0.082 },
        { obj: layerFrame,  ex:  0.64, as:  0.12, rate: 0.075 },
        { obj: layerPcb,    ex: -0.14, as: -0.02, rate: 0.070 },
        { obj: layerOptics, ex: -1.04, as: -0.22, rate: 0.066 },
        { obj: layerSeal,   ex: -1.84, as: -0.48, rate: 0.060 },
        { obj: layerStrap,  ex: -2.42, as: -0.72, rate: 0.056 }
      ];

      demoTriggers[3] = () => {
        vrExploded = !vrExploded;
        return {
          exploded: vrExploded,
          status: vrExploded
            ? 'Exploded View Active — 6 Internal Optical, Silicon & Acoustic Layers Revealed!'
            : 'Headset Assembled — Single Precision Unibody Chassis.',
          nextLabel: vrExploded ? 'Assemble 3D Headset' : 'Explode 3D Layers'
        };
      };

      stationUpdaters[3] = (t) => {
        const targetEx = vrExploded ? 1.0 : 0.0;
        vrExplodeCur += (targetEx - vrExplodeCur) * 0.068;
        layersSpec.forEach((sp, i) => {
          vrLayerProg[i] += (targetEx - vrLayerProg[i]) * (vrExploded ? sp.rate : 0.095);
          sp.obj.position.z = sp.as + (sp.ex - sp.as) * vrLayerProg[i];
        });
        layerGyro.scale.setScalar(0.28 + 0.72 * vrLayerProg[1]);
        layerGyro.visible = vrLayerProg[1] > 0.1;
        beamMeshes.forEach((bm) => {
          bm.scale.set(1, Math.max(0.05, vrExplodeCur), 1);
          bm.visible = vrExplodeCur > 0.1;
        });
        poseGroup.position.y = Math.sin(t * 1.1) * 0.07;
        gyroR1.rotation.z = t * 0.56;
        gyroR2.rotation.y = t * 0.72;
        gyroR3.rotation.x = -t * 0.48;
      };
    }

    // --- STATION 05: VR · AR · MR — SCULPTURAL 3D REALITY TRIPTYCH ---
    {
      const g = makeStationRoot(4);
      const triGroup = new THREE.Group();

      // Curved golden bridge line connecting all 3 reality orbs cleanly in a front-facing diagonal arc
      const arcCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-1.95, 1.05, 0),
        new THREE.Vector3(0.15, 0.08, 0.35),
        new THREE.Vector3(1.88, -0.88, 0)
      ]);
      triGroup.add(new THREE.Mesh(new THREE.TubeGeometry(arcCurve, 48, 0.026, 10, false), goldMat));

      // VR Orb (Upper-Left): Sealed Dark Obsidian + Gold Equatorial Halo
      const vrOrb = new THREE.Group();
      vrOrb.position.set(-1.95, 1.05, 0);
      const vrCore = new THREE.Mesh(new THREE.SphereGeometry(0.62, 40, 40), obsidianMat);
      const vrRing = new THREE.Mesh(new THREE.TorusGeometry(0.82, 0.036, 16, 64), goldMat);
      vrRing.rotation.x = Math.PI / 2.2;
      const vrLabel = createLabelSprite('VR · 100%', '#e8b86d');
      vrLabel.position.y = -1.12;
      vrOrb.add(vrCore, vrRing, vrLabel);

      // AR Orb (Center): Translucent Sapphire Lens + Floating Hologram Crystal
      const arOrb = new THREE.Group();
      arOrb.position.set(0.15, 0.08, 0.35);
      const arGlass = new THREE.Mesh(new THREE.TorusGeometry(0.68, 0.056, 20, 64), sapphireGlassMat);
      const arHolo = new THREE.Mesh(new THREE.OctahedronGeometry(0.38, 0), cyanGlowMat);
      const arLabel = createLabelSprite('AR · LAYER', '#7dd3fc');
      arLabel.position.y = -1.12;
      arOrb.add(arGlass, arHolo, arLabel);

      // MR Orb (Lower-Right): Fused Interlocking Physical Gold + Digital Crystal Sphere
      const mrOrb = new THREE.Group();
      mrOrb.position.set(1.88, -0.88, 0);
      const mrGold = new THREE.Mesh(new THREE.TorusKnotGeometry(0.34, 0.095, 80, 14), goldMat);
      const mrShell = new THREE.Mesh(new THREE.SphereGeometry(0.64, 32, 32), sapphireGlassMat);
      const mrLabel = createLabelSprite('MR · FUSED', '#a78bfa');
      mrLabel.position.y = -1.12;
      mrOrb.add(mrGold, mrShell, mrLabel);

      triGroup.add(vrOrb, arOrb, mrOrb);
      g.add(triGroup);

      const orbs = [vrOrb, arOrb, mrOrb];
      const baseYs = [1.05, 0.08, -0.88];
      const focusInfo = [
        { name: 'ALL', status: 'Showing Complete Reality Spectrum: VR · AR · MR.', tele: 'SPECTRUM · VR / AR / MR' },
        { name: 'VR', status: 'VR Focus — Completely Enclosed Digital World (Zero Physical View).', tele: 'FOCUS · VIRTUAL REALITY' },
        { name: 'AR', status: 'AR Focus — Holographic Elements Layered Over Real Room.', tele: 'FOCUS · AUGMENTED REALITY' },
        { name: 'MR', status: 'MR Focus — Digital & Physical Worlds Interacting Together!', tele: 'FOCUS · MIXED REALITY' }
      ];
      let focusIdx = 0;
      demoTriggers[4] = () => {
        focusIdx = (focusIdx + 1) % focusInfo.length;
        return {
          status: focusInfo[focusIdx].status,
          telemetry: focusInfo[focusIdx].tele,
          nextLabel: focusIdx === 3 ? 'Show All 3 Realities' : `Cycle Focus: VR → AR → MR (${focusInfo[focusIdx].name})`
        };
      };

      stationUpdaters[4] = (t) => {
        vrRing.rotation.z = t * 0.8;
        arHolo.rotation.y = t * 1.1;
        arHolo.rotation.x = t * 0.45;
        mrGold.rotation.y = -t * 0.65;
        orbs.forEach((o, i) => {
          const targetS = (focusIdx === 0 || focusIdx === i + 1) ? (focusIdx === i + 1 ? 1.22 : 1.0) : 0.72;
          o.scale.lerp(new THREE.Vector3(targetS, targetS, targetS), 0.1);
          o.position.y = baseYs[i] + Math.sin(t * 1.05 + i * 1.3) * 0.09;
        });
      };
    }

    // --- STATION 06: HUMAN MASTERY — BIO-HELIX & ORBITAL TRAINING ---
    {
      const g = makeStationRoot(5);
      const helixGroup = new THREE.Group();
      const strands = [];
      for (let i = 0; i < 16; i++) {
        const y = (i - 7.5) * 0.24;
        const a = i * 0.48;
        const nA = new THREE.Mesh(new THREE.SphereGeometry(0.11, 18, 18), emeraldGlowMat);
        nA.position.set(Math.cos(a) * 0.78, y, Math.sin(a) * 0.78);
        const nB = new THREE.Mesh(new THREE.SphereGeometry(0.11, 18, 18), goldMat);
        nB.position.set(Math.cos(a + Math.PI) * 0.78, y, Math.sin(a + Math.PI) * 0.78);
        const rung = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 1.56, 8), cyanGlowMat);
        rung.position.y = y;
        rung.rotation.set(0, -a, Math.PI / 2);
        const row = new THREE.Group();
        row.add(nA, nB, rung);
        helixGroup.add(row);
        strands.push(row);
      }

      const outerGyro = new THREE.Mesh(new THREE.TorusGeometry(2.25, 0.028, 18, 100), goldMat);
      outerGyro.rotation.set(0.58, 0.22, 0);
      const shuttle = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.46, 16), titaniumMat);
      shuttle.rotation.z = -Math.PI / 2;
      const shuttlePivot = new THREE.Group();
      shuttlePivot.rotation.set(0.58, 0.22, 0);
      shuttle.position.set(2.25, 0, 0);
      shuttlePivot.add(shuttle);

      g.add(helixGroup, outerGyro, shuttlePivot);

      let pulseBoost = false;
      demoTriggers[5] = () => {
        pulseBoost = !pulseBoost;
        return {
          status: pulseBoost
            ? 'Surgical Telemetry Overdrive — Real-Time Vital Helix Sync Active!'
            : 'Telemetry Returned to Calm Rehearsal Mode.',
          nextLabel: pulseBoost ? 'Calm Rehearsal Mode' : 'Run Surgical Pulse Telemetry',
          telemetry: pulseBoost ? 'VITALS · 72 BPM LOCKED' : 'SIMULATION · ZERO RISK LAB'
        };
      };

      stationUpdaters[5] = (t) => {
        const sp = pulseBoost ? 1.45 : 0.45;
        helixGroup.rotation.y = t * sp;
        shuttlePivot.rotation.z = t * (pulseBoost ? 1.4 : 0.6);
        strands.forEach((row, i) => {
          const wave = 1 + Math.sin(t * (pulseBoost ? 5 : 2) + i * 0.45) * (pulseBoost ? 0.14 : 0.04);
          row.scale.set(wave, 1, wave);
        });
      };
    }

    // --- STATION 07: HIGH STAKES — TACTICAL COMMAND GLOBE & RADAR ---
    {
      const g = makeStationRoot(6);
      const cmdGroup = new THREE.Group();
      cmdGroup.position.y = -0.3;

      const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(2.15, 2.45, 0.3, 6), obsidianMat);
      pedestal.position.y = -1.45;
      const sweepDisc = new THREE.Mesh(
        new THREE.PlaneGeometry(4.4, 4.4),
        new THREE.MeshBasicMaterial({ map: radarTex, transparent: true, opacity: 0.72, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide })
      );
      sweepDisc.rotation.x = -Math.PI / 2;
      sweepDisc.position.y = -1.28;
      const outerRim = new THREE.Mesh(new THREE.TorusGeometry(2.22, 0.036, 16, 80), goldMat);
      outerRim.rotation.x = Math.PI / 2;
      outerRim.position.y = -1.28;

      const globe = new THREE.Mesh(new THREE.SphereGeometry(1.18, 40, 40), sapphireGlassMat);
      globe.position.y = 0.28;
      const globeCore = new THREE.Mesh(new THREE.IcosahedronGeometry(0.92, 1), new THREE.MeshBasicMaterial({ color: '#f59e0b', wireframe: true, transparent: true, opacity: 0.38 }));
      globeCore.position.y = 0.28;

      // Threat ping beacons
      const pings = [];
      [[0.82, 0.65, 0.56], [-0.74, 0.32, 0.85], [0.22, 1.05, -0.45], [-0.45, -0.25, -0.95]].forEach(([px, py, pz]) => {
        const b = new THREE.Mesh(new THREE.SphereGeometry(0.1, 14, 14), amberGlowMat);
        b.position.set(px, py + 0.28, pz);
        pings.push(b);
        cmdGroup.add(b);
      });

      cmdGroup.add(pedestal, sweepDisc, outerRim, globe, globeCore);
      g.add(cmdGroup);

      let alertMode = false;
      demoTriggers[6] = () => {
        alertMode = !alertMode;
        pings.forEach((p) => { p.material = alertMode ? crimsonGlowMat : amberGlowMat; });
        return {
          status: alertMode
            ? 'Tactical Threat Sweep Engaged — 4 Breach Vectors Tracked & Isolated!'
            : 'Command Globe Returned to Standard Patrol Scan.',
          nextLabel: alertMode ? 'Stand Down Patrol Scan' : 'Trigger Radar Threat Sweep',
          telemetry: alertMode ? 'ALERT · BREACH ISOLATED' : 'COMMAND · TACTICAL GRID'
        };
      };

      stationUpdaters[6] = (t) => {
        sweepDisc.rotation.z = -t * (alertMode ? 2.6 : 1.05);
        globeCore.rotation.y = t * 0.28;
        pings.forEach((p, i) => {
          const s = 0.85 + Math.abs(Math.sin(t * (alertMode ? 5 : 2) + i)) * (alertMode ? 0.65 : 0.28);
          p.scale.setScalar(s);
        });
      };
    }

    // --- STATION 08: THE SOVEREIGN TRINITY (VR + AI MIND + CYBER SHIELD) ---
    {
      const g = makeStationRoot(7);
      const vrWorld = new THREE.Mesh(new THREE.SphereGeometry(0.95, 48, 48), obsidianMat);
      const aiRingA = new THREE.Mesh(new THREE.TorusGeometry(1.42, 0.032, 16, 80), goldMat);
      const aiRingB = new THREE.Mesh(new THREE.TorusGeometry(1.58, 0.025, 16, 80), amberGlowMat);
      aiRingB.rotation.x = Math.PI / 2.2;
      const aiRingC = new THREE.Mesh(new THREE.TorusGeometry(1.74, 0.02, 16, 80), violetGlowMat);
      aiRingC.rotation.y = Math.PI / 2.4;

      const shieldShell = new THREE.Mesh(
        new THREE.IcosahedronGeometry(2.28, 1),
        new THREE.MeshPhysicalMaterial({ color: '#38bdf8', emissive: '#1d4ed8', emissiveIntensity: 0.4, metalness: 0.2, roughness: 0.08, transparent: true, opacity: 0.22, side: THREE.DoubleSide })
      );
      const shieldEdges = new THREE.LineSegments(
        new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(2.3, 1)),
        new THREE.LineBasicMaterial({ color: '#7dd3fc', transparent: true, opacity: 0.52 })
      );

      // Orbiting AI synapse nodes
      const nodes = [];
      for (let i = 0; i < 8; i++) {
        const n = new THREE.Mesh(new THREE.SphereGeometry(0.085, 14, 14), i % 2 === 0 ? amberGlowMat : violetGlowMat);
        nodes.push(n);
        g.add(n);
      }

      g.add(vrWorld, aiRingA, aiRingB, aiRingC, shieldShell, shieldEdges);

      let shieldActive = false;
      demoTriggers[7] = () => {
        shieldActive = !shieldActive;
        shieldShell.material.opacity = shieldActive ? 0.42 : 0.22;
        shieldShell.material.emissiveIntensity = shieldActive ? 1.15 : 0.4;
        shieldEdges.material.opacity = shieldActive ? 0.96 : 0.52;
        return {
          status: shieldActive
            ? 'Cyber Security Force-Field Engaged — Identity & Biometrics Encrypted!'
            : 'Cyber Shield Returned to Passive Monitoring.',
          nextLabel: shieldActive ? 'Passive Shield Mode' : 'Engage Cyber Security Shield',
          telemetry: shieldActive ? 'SHIELD · ZERO-TRUST LOCK' : 'CONVERGENCE · VR + AI + CYBER'
        };
      };

      stationUpdaters[7] = (t) => {
        aiRingA.rotation.z = t * 0.4;
        aiRingB.rotation.y = -t * 0.52;
        aiRingC.rotation.x = t * 0.35;
        shieldShell.rotation.y = t * (shieldActive ? 0.55 : 0.14);
        shieldEdges.rotation.y = shieldShell.rotation.y;
        nodes.forEach((n, i) => {
          const a = t * 0.72 + (i / 8) * Math.PI * 2;
          n.position.set(Math.cos(a) * 1.55, Math.sin(a * 1.5) * 0.78, Math.sin(a) * 1.55);
        });
      };
    }

    // --- STATION 09: CENTERED 3D BALANCE SCALE (ADVANTAGES VS DISADVANTAGES) ---
    {
      const g = makeStationRoot(8, true);
      const scaleGroup = new THREE.Group();
      scaleGroup.position.y = -1.6;
      const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.16, 2.2, 24), obsidianMat);
      const cap = new THREE.Mesh(new THREE.OctahedronGeometry(0.22, 1), goldMat); cap.position.y = 1.25;
      const beam = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.08, 0.12), goldMat); beam.position.y = 0.88;
      const prismL = new THREE.Mesh(new THREE.OctahedronGeometry(0.28, 0), amberGlowMat); prismL.position.set(-0.98, 0.42, 0);
      const ringR = new THREE.Mesh(new THREE.TorusGeometry(0.30, 0.036, 14, 48), crimsonGlowMat); ringR.position.set(0.98, 0.42, 0);
      scaleGroup.add(pillar, cap, beam, prismL, ringR);
      g.add(scaleGroup);
      stationUpdaters[8] = (t) => {
        beam.rotation.z = Math.sin(t * 1.15) * 0.06;
        cap.rotation.y = t * 0.7;
        prismL.rotation.y = -t * 0.85;
        ringR.rotation.x = t * 0.65;
      };
    }

    // --- STATION 10: HORIZON 2035 — FUTURISTIC SPATIAL METROPOLIS ---
    {
      const g = makeStationRoot(9);
      const city = new THREE.Group();
      city.position.y = -1.1;

      const baseDisk = new THREE.Mesh(new THREE.CylinderGeometry(2.7, 2.85, 0.18, 64), obsidianMat);
      const baseRing = new THREE.Mesh(new THREE.TorusGeometry(2.72, 0.03, 14, 80), goldMat);
      baseRing.rotation.x = Math.PI / 2;
      baseRing.position.y = 0.09;
      city.add(baseDisk, baseRing);

      const towerMat = new THREE.MeshPhysicalMaterial({ color: '#141c2c', map: cityWinTex, emissive: '#e8b86d', emissiveMap: cityWinTex, emissiveIntensity: 0.65, metalness: 0.85, roughness: 0.22 });
      const towerSpecs = [
        [0, 0, 0.56, 3.3], [-0.95, 0.35, 0.42, 2.45], [0.95, -0.25, 0.46, 2.75],
        [-1.55, -0.65, 0.36, 1.75], [1.45, 0.85, 0.38, 1.95], [0.25, -1.25, 0.4, 2.15],
        [-0.55, 1.35, 0.34, 1.55], [1.65, -0.95, 0.32, 1.35]
      ];
      towerSpecs.forEach(([x, z, w, h]) => {
        const tMesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, w), towerMat);
        tMesh.position.set(x, h / 2 + 0.09, z);
        const cap = new THREE.Mesh(new THREE.BoxGeometry(w * 1.04, 0.05, w * 1.04), goldMat);
        cap.position.set(x, h + 0.11, z);
        city.add(tMesh, cap);
      });

      const sun = new THREE.Mesh(new THREE.SphereGeometry(0.46, 32, 32), amberGlowMat);
      sun.position.set(0, 3.85, -1.2);
      const sunHalo = new THREE.Sprite(new THREE.SpriteMaterial({ map: bokehTex, color: '#fde68a', transparent: true, opacity: 0.65, blending: THREE.AdditiveBlending, depthWrite: false }));
      sunHalo.scale.set(2.8, 2.8, 1);
      sunHalo.position.copy(sun.position);
      const skyRing = new THREE.Mesh(new THREE.TorusGeometry(2.35, 0.02, 12, 80), cyanGlowMat);
      skyRing.rotation.x = Math.PI / 2;
      skyRing.position.y = 2.05;
      city.add(sun, sunHalo, skyRing);
      g.add(city);

      stationUpdaters[9] = (t) => {
        city.rotation.y = t * 0.14;
        skyRing.rotation.z = -t * 0.4;
      };
    }

    // --- STATION 11: GRAND SOVEREIGN PORTAL FINALE (CENTERED) ---
    {
      const g = makeStationRoot(10, true);
      const ringOuter = new THREE.Mesh(new THREE.TorusGeometry(3.45, 0.075, 24, 128), goldMat);
      const ringMid = new THREE.Mesh(new THREE.TorusGeometry(2.92, 0.045, 20, 110), titaniumMat);
      const ringInner = new THREE.Mesh(new THREE.TorusGeometry(2.42, 0.032, 18, 96), cyanGlowMat);
      const coreGlow = new THREE.Sprite(new THREE.SpriteMaterial({
        map: starFlareTex, color: '#ffe5a3', transparent: true, opacity: 0.56, blending: THREE.AdditiveBlending, depthWrite: false
      }));
      coreGlow.scale.set(6.4, 6.4, 1);
      g.add(ringOuter, ringMid, ringInner, coreGlow);

      stationUpdaters[10] = (t) => {
        ringOuter.rotation.z = t * 0.14;
        ringMid.rotation.z = -t * 0.22;
        ringMid.rotation.x = Math.sin(t * 0.38) * 0.14;
        ringInner.rotation.z = t * 0.34;
        coreGlow.scale.setScalar(6.1 + Math.sin(t * 1.45) * 0.48);
      };
    }

    // =========================================================
    // 4. CONTINUOUS SPLINE FLIGHT, STAR TRACKING & 60FPS LOOP
    // =========================================================
    let currentStation = 0;
    let flightT = 0.0;
    let targetFlightT = 0.0;
    let prevCamX = camWaypoints[0].x;
    let bankRoll = 0;
    let autoSpinY = 0;
    let isDragging = false, lastX = 0, lastY = 0;
    let dragTargetX = 0, dragTargetY = 0, dragX = 0, dragY = 0;
    const mouse = { x: 0, y: 0, sx: 0, sy: 0 };
    const startMs = Date.now();
    const targetStarColor = new THREE.Color('#FFD29D');

    window.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'touch') return;
      if (e.target.closest('button, a, .teleprompter-dock, .letterbox-top, .letterbox-bottom')) return;
      if (e.button !== 0) return;
      isDragging = true;
      lastX = e.clientX; lastY = e.clientY;
      document.body.classList.add('dragging-3d');
    });
    window.addEventListener('pointermove', (e) => {
      mouse.x = (e.clientX / window.innerWidth) - 0.5;
      mouse.y = (e.clientY / window.innerHeight) - 0.5;
      if (isDragging) {
        dragTargetY += (e.clientX - lastX) * 0.0085;
        dragTargetX = Math.max(-0.85, Math.min(0.85, dragTargetX + (e.clientY - lastY) * 0.0065));
        lastX = e.clientX; lastY = e.clientY;
      }
    }, { passive: true });
    const stopDrag = () => { isDragging = false; document.body.classList.remove('dragging-3d'); };
    window.addEventListener('pointerup', stopDrag);
    window.addEventListener('pointercancel', stopDrag);

    window.addEventListener('resize', () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    });

    const tmpCam = new THREE.Vector3();
    const tmpLook = new THREE.Vector3();
    const tmpStar = new THREE.Vector3();

    function animate() {
      requestAnimationFrame(animate);
      const t = (Date.now() - startMs) * 0.001;
      const isMobile = window.innerWidth <= 900;

      mouse.sx += (mouse.x - mouse.sx) * 0.055;
      mouse.sy += (mouse.y - mouse.sy) * 0.055;
      dragX += (dragTargetX - dragX) * 0.085;
      dragY += (dragTargetY - dragY) * 0.085;

      // Smooth continuous camera flight along the 11-station spline!
      const deltaT = targetFlightT - flightT;
      flightT += deltaT * 0.088;
      const clampedT = Math.max(0, Math.min(1, flightT));

      camCurve.getPointAt(clampedT, tmpCam);
      lookCurve.getPointAt(clampedT, tmpLook);

      const vx = tmpCam.x - prevCamX;
      prevCamX = tmpCam.x;
      bankRoll += (Math.max(-0.085, Math.min(0.085, -vx * 0.24)) - bankRoll) * 0.08;

      camera.position.set(
        tmpCam.x + mouse.sx * 1.1,
        tmpCam.y - mouse.sy * 0.68 + (isMobile ? -0.45 : 0),
        tmpCam.z + (isMobile ? 2.6 : 0)
      );
      camera.lookAt(tmpLook.x, tmpLook.y + (isMobile ? -0.55 : 0), tmpLook.z);
      camera.rotation.z += bankRoll;

      rigKey.position.set(camera.position.x + 6, camera.position.y + 8, camera.position.z + 5);
      rigRim.position.set(camera.position.x - 8, camera.position.y + 2, camera.position.z - 4);
      rigGold.position.set(camera.position.x + 7, camera.position.y - 4, camera.position.z - 6);

      // Fly the radiant Hero Star along the elevated line ABOVE every station!
      const leadT = Math.max(0, Math.min(1, clampedT + Math.sign(deltaT) * Math.min(0.032, Math.abs(deltaT) * 0.62)));
      starCurve.getPointAt(leadT, tmpStar);
      heroStar.position.lerp(new THREE.Vector3(
        tmpStar.x + Math.sin(t * 1.35) * 0.16,
        tmpStar.y + Math.cos(t * 1.75) * 0.14,
        tmpStar.z
      ), 0.15);
      starFlare.material.color.lerp(targetStarColor, 0.06);
      starRingA.rotation.x = t * 1.5;
      starRingA.rotation.y = t * 0.9;
      starRingB.rotation.z = -t * 1.85;
      starCore.rotation.y = t * 1.6;
      const pulseS = 2.05 + Math.sin(t * 3.0) * 0.25 + Math.min(0.65, Math.abs(deltaT) * 6);
      starFlare.scale.set(pulseS, pulseS, 1);

      // Update glowing comet wake behind the flying star
      for (let i = TRAIL_N - 1; i > 0; i--) {
        trailHistory[i].lerp(trailHistory[i - 1], 0.56);
        trailNodes[i].position.copy(trailHistory[i]);
      }
      trailHistory[0].copy(heroStar.position);
      trailNodes[0].position.copy(heroStar.position);

      if (!isDragging) autoSpinY += (currentStation === 2 || currentStation === 3) ? 0.0042 : 0.0022;
      const activeFloat = clampedT * (NUM_STATIONS - 1);

      for (let i = 0; i < NUM_STATIONS; i++) {
        const dist = Math.abs(i - activeFloat);
        const anchor = stationRoots[i];
        const spinner = stationSpinners[i];
        if (!anchor || !spinner) continue;
        anchor.visible = dist < 1.38;
        if (!anchor.visible) continue;

        const isCentered = anchor.userData.centered;
        anchor.position.set(
          stationCenters[i].x + (isCentered ? 0 : (isMobile ? 0 : (i === 3 ? 2.95 : 3.35))),
          stationCenters[i].y + (isMobile ? 1.55 : 0),
          stationCenters[i].z
        );
        spinner.scale.setScalar(isMobile ? 0.62 : 1.0);

        if (i === currentStation) {
          if (i === 4) {
            // Keep VR / AR / MR triptych facing forward with gentle cinema sway so zero orbs overlap!
            spinner.rotation.y = dragY + Math.sin(t * 0.45) * 0.14 + mouse.sx * 0.22;
          } else {
            spinner.rotation.y = dragY + (isCentered ? 0 : autoSpinY * (i === 2 || i === 3 ? 0.85 : 0.28)) + mouse.sx * 0.28;
          }
          spinner.rotation.x = dragX + mouse.sy * 0.16;
        }
        if (stationUpdaters[i]) stationUpdaters[i](t);
      }

      renderer.render(scene, camera);
    }
    animate();

    return {
      flyTo(stationIdx, starColorHex) {
        currentStation = Math.max(0, Math.min(NUM_STATIONS - 1, stationIdx));
        targetFlightT = currentStation / (NUM_STATIONS - 1);
        dragTargetX = 0;
        dragTargetY = 0;
        if (starColorHex) targetStarColor.set(starColorHex);
      },
      setExploded(val) {
        vrExploded = Boolean(val);
        if (onDemoFeedback) {
          onDemoFeedback({
            exploded: vrExploded,
            status: vrExploded
              ? 'Exploded View Active — 6 Internal Optical, Silicon & Acoustic Layers Revealed!'
              : 'Headset Assembled — Single Precision Unibody Chassis.',
            nextLabel: vrExploded ? 'Assemble 3D Headset' : 'Explode 3D Layers'
          });
        }
      },
      resetExplodeImmediate() {
        vrExploded = false;
        vrExplodeCur = 0.0;
        for (let i = 0; i < vrLayerProg.length; i++) vrLayerProg[i] = 0;
      },
      triggerDemo(stationIdx) {
        const fn = demoTriggers[stationIdx];
        if (!fn) return null;
        const res = fn();
        if (onDemoFeedback && res) onDemoFeedback(res);
        return res;
      }
    };
  };
})();
