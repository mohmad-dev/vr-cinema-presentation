/* =========================================================
   VR ODYSSEY — CONTINUOUS 3D EXHIBITION UNIVERSE (THREE.JS)
   One unbroken cosmic flight corridor with 11 story-matched,
   studio-lit PBR 3D exhibits, an elevated golden filament
   star rail, a radiant flying Hero Star, and full interactive
   360° orbit inspection + live demos on key stations.
   ========================================================= */
(function () {
  'use strict';

  function setSRGB(tex) {
    if (!tex) return tex;
    if ('colorSpace' in tex && THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
    else if (THREE.sRGBEncoding) tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  /* ---------- PROCEDURAL STUDIO & VFX TEXTURES ---------- */
  function createBokehTexture() {
    const c = document.createElement('canvas');
    c.width = 128; c.height = 128;
    const ctx = c.getContext('2d');
    const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0.0, 'rgba(255,255,255,1)');
    g.addColorStop(0.22, 'rgba(255,248,228,0.88)');
    g.addColorStop(0.54, 'rgba(255,216,155,0.22)');
    g.addColorStop(1.0, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 128);
    return new THREE.CanvasTexture(c);
  }

  function createStarFlareTexture() {
    const c = document.createElement('canvas');
    c.width = 256; c.height = 256;
    const ctx = c.getContext('2d');
    const cx = 128, cy = 128;
    const rg = ctx.createRadialGradient(cx, cy, 0, cx, cy, 124);
    rg.addColorStop(0.0, 'rgba(255,255,255,1)');
    rg.addColorStop(0.14, 'rgba(255,244,210,0.92)');
    rg.addColorStop(0.38, 'rgba(245,200,120,0.28)');
    rg.addColorStop(1.0, 'rgba(0,0,0,0)');
    ctx.fillStyle = rg;
    ctx.fillRect(0, 0, 256, 256);
    ctx.save();
    ctx.translate(cx, cy);
    for (let k = 0; k < 2; k++) {
      const grad = ctx.createLinearGradient(-122, 0, 122, 0);
      grad.addColorStop(0.0, 'rgba(255,255,255,0)');
      grad.addColorStop(0.45, 'rgba(255,246,220,0.58)');
      grad.addColorStop(0.5, 'rgba(255,255,255,1)');
      grad.addColorStop(0.55, 'rgba(255,246,220,0.58)');
      grad.addColorStop(1.0, 'rgba(255,255,255,0)');
      ctx.fillStyle = grad;
      ctx.fillRect(-122, -3.5, 244, 7);
      ctx.rotate(Math.PI / 2);
    }
    ctx.restore();
    return new THREE.CanvasTexture(c);
  }

  function createEdgeFeatherMask(strength = 0.14) {
    const c = document.createElement('canvas');
    c.width = 256; c.height = 144;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, 256, 144);
    const fx = Math.round(256 * strength);
    const fy = Math.round(144 * strength);
    const gL = ctx.createLinearGradient(0, 0, fx, 0);
    gL.addColorStop(0, '#000'); gL.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = gL; ctx.fillRect(0, 0, fx, 144);
    const gR = ctx.createLinearGradient(256, 0, 256 - fx, 0);
    gR.addColorStop(0, '#000'); gR.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = gR; ctx.fillRect(256 - fx, 0, fx, 144);
    const gT = ctx.createLinearGradient(0, 0, 0, fy);
    gT.addColorStop(0, '#000'); gT.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = gT; ctx.fillRect(0, 0, 256, fy);
    const gB = ctx.createLinearGradient(0, 144, 0, 144 - fy);
    gB.addColorStop(0, '#000'); gB.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = gB; ctx.fillRect(0, 144 - fy, 256, fy);
    return new THREE.CanvasTexture(c);
  }

  function createFlareTexture() {
    const c = document.createElement('canvas');
    c.width = 512; c.height = 64;
    const ctx = c.getContext('2d');
    const gx = ctx.createLinearGradient(0, 0, 512, 0);
    gx.addColorStop(0.0, 'rgba(0,0,0,0)');
    gx.addColorStop(0.32, 'rgba(245,208,138,0.16)');
    gx.addColorStop(0.5, 'rgba(255,244,218,0.78)');
    gx.addColorStop(0.68, 'rgba(245,208,138,0.16)');
    gx.addColorStop(1.0, 'rgba(0,0,0,0)');
    ctx.fillStyle = gx;
    ctx.fillRect(0, 24, 512, 16);
    const gy = ctx.createLinearGradient(0, 0, 0, 64);
    gy.addColorStop(0, 'rgba(0,0,0,1)');
    gy.addColorStop(0.5, 'rgba(0,0,0,0)');
    gy.addColorStop(1, 'rgba(0,0,0,1)');
    ctx.globalCompositeOperation = 'destination-out';
    ctx.fillStyle = gy;
    ctx.fillRect(0, 0, 512, 64);
    return new THREE.CanvasTexture(c);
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
    return new THREE.CanvasTexture(c);
  }

  function createFresnelTexture() {
    const c = document.createElement('canvas');
    c.width = 512; c.height = 512;
    const ctx = c.getContext('2d');
    const cx = 256, cy = 256;
    const bg = ctx.createRadialGradient(cx, cy, 4, cx, cy, 248);
    bg.addColorStop(0.0, '#ffffff'); bg.addColorStop(0.18, '#e0f2fe');
    bg.addColorStop(0.42, '#60a5fa'); bg.addColorStop(0.72, '#1d4ed8');
    bg.addColorStop(0.94, '#0f172a'); bg.addColorStop(1.0, '#020617');
    ctx.fillStyle = bg; ctx.fillRect(0, 0, 512, 512);
    for (let r = 16; r < 242; r += 7) {
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.strokeStyle = r % 14 === 0 ? 'rgba(255,255,255,0.44)' : 'rgba(15,23,42,0.45)';
      ctx.lineWidth = r % 14 === 0 ? 1.8 : 2.1;
      ctx.stroke();
    }
    return new THREE.CanvasTexture(c);
  }

  function createKnitTexture() {
    const c = document.createElement('canvas');
    c.width = 256; c.height = 256;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#252931'; ctx.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 256; y += 6) {
      for (let x = 0; x < 256; x += 6) {
        const odd = ((x / 6) + (y / 6)) % 2 === 0;
        ctx.fillStyle = odd ? '#383e49' : '#1b1e25';
        ctx.fillRect(x, y, 4, 4);
      }
    }
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(4, 3);
    return tex;
  }

  function createWoodTexture(baseHex, grainHex, repeat = 2) {
    const c = document.createElement('canvas');
    c.width = 256; c.height = 256;
    const ctx = c.getContext('2d');
    ctx.fillStyle = baseHex; ctx.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 256; y += 2) {
      const wave = Math.sin(y * 0.085) * 14 + Math.sin(y * 0.025) * 8;
      ctx.strokeStyle = grainHex; ctx.globalAlpha = 0.14 + (y % 6 === 0 ? 0.14 : 0.04);
      ctx.lineWidth = 1.2 + (y % 5 === 0 ? 1.0 : 0);
      ctx.beginPath(); ctx.moveTo(0, y);
      ctx.bezierCurveTo(85, y + wave * 0.35, 170, y - wave * 0.35, 256, y);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeat, repeat);
    return tex;
  }

  function createPlaqueTexture() {
    const c = document.createElement('canvas');
    c.width = 512; c.height = 128;
    const ctx = c.getContext('2d');
    const g = ctx.createLinearGradient(0, 0, 512, 128);
    g.addColorStop(0, '#be9349'); g.addColorStop(0.5, '#f0ce80'); g.addColorStop(1, '#996f2a');
    ctx.fillStyle = g; ctx.fillRect(0, 0, 512, 128);
    ctx.strokeStyle = '#4e3410'; ctx.lineWidth = 4; ctx.strokeRect(8, 8, 496, 112);
    [[22, 22], [490, 22], [22, 106], [490, 106]].forEach(([rx, ry]) => {
      ctx.beginPath(); ctx.arc(rx, ry, 5, 0, Math.PI * 2);
      ctx.fillStyle = '#3d280b'; ctx.fill();
    });
    ctx.fillStyle = '#140c02'; ctx.textAlign = 'center';
    ctx.font = 'bold 28px Georgia, serif'; ctx.fillText('THE SWORD OF DAMOCLES — 1968', 256, 54);
    ctx.font = 'bold 16px Consolas, monospace'; ctx.fillText('FIRST HEAD-MOUNTED VR DISPLAY', 256, 84);
    ctx.font = 'bold 14px Consolas, monospace'; ctx.fillText('IVAN SUTHERLAND & BOB SPROULL', 256, 108);
    return new THREE.CanvasTexture(c);
  }

  function createMeterTexture() {
    const c = document.createElement('canvas');
    c.width = 128; c.height = 128;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#e8e2d0'; ctx.fillRect(0, 0, 128, 128);
    ctx.strokeStyle = '#222'; ctx.lineWidth = 4; ctx.strokeRect(6, 6, 116, 116);
    ctx.beginPath(); ctx.arc(64, 92, 46, Math.PI * 1.18, Math.PI * 1.82); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(64, 92); ctx.lineTo(86, 48); ctx.strokeStyle = '#b91c1c'; ctx.stroke();
    return new THREE.CanvasTexture(c);
  }

  function createBlueprintTexture() {
    const c = document.createElement('canvas');
    c.width = 256; c.height = 320;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#e7dbc2'; ctx.fillRect(0, 0, 256, 320);
    ctx.strokeStyle = '#5e4b32'; ctx.lineWidth = 2; ctx.strokeRect(14, 14, 228, 292);
    ctx.beginPath(); ctx.arc(128, 128, 54, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeRect(64, 108, 128, 38);
    ctx.beginPath(); ctx.moveTo(128, 74); ctx.lineTo(192, 34);
    ctx.moveTo(50, 220); ctx.lineTo(206, 220);
    ctx.moveTo(50, 240); ctx.lineTo(188, 240);
    ctx.moveTo(50, 260); ctx.lineTo(170, 260); ctx.stroke();
    return new THREE.CanvasTexture(c);
  }

  function createCrtWireframeTexture() {
    const c = document.createElement('canvas');
    c.width = 256; c.height = 256;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#03130f'; ctx.fillRect(0, 0, 256, 256);
    ctx.strokeStyle = '#34d399'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(128, 128, 108, 0, Math.PI * 2); ctx.stroke();
    const a = [[78, 86], [148, 86], [148, 156], [78, 156]];
    const b = [[108, 66], [178, 66], [178, 136], [108, 136]];
    ctx.strokeStyle = '#6ee7b7'; ctx.lineWidth = 3.5;
    for (let i = 0; i < 4; i++) {
      const ni = (i + 1) % 4;
      ctx.beginPath(); ctx.moveTo(...a[i]); ctx.lineTo(...a[ni]); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(...b[i]); ctx.lineTo(...b[ni]); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(...a[i]); ctx.lineTo(...b[i]); ctx.stroke();
    }
    return new THREE.CanvasTexture(c);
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
    ctx.fillStyle = g; ctx.fillRect(0, 0, 64, 256);
    return new THREE.CanvasTexture(c);
  }

  function createCityWindowTexture() {
    const c = document.createElement('canvas');
    c.width = 128; c.height = 256;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#090f1d'; ctx.fillRect(0, 0, 128, 256);
    for (let y = 10; y < 246; y += 12) {
      for (let x = 8; x < 120; x += 12) {
        if (((x * 7 + y * 13) % 11) > 4) {
          ctx.fillStyle = (x + y) % 3 === 0 ? '#7dd3fc' : '#fde68a';
          ctx.globalAlpha = 0.55 + ((x * y) % 4) * 0.1;
          ctx.fillRect(x, y, 6, 4);
        }
      }
    }
    ctx.globalAlpha = 1;
    return new THREE.CanvasTexture(c);
  }

  function createLabelSprite(text, colorHex) {
    const c = document.createElement('canvas');
    c.width = 256; c.height = 88;
    const ctx = c.getContext('2d');
    ctx.fillStyle = 'rgba(7, 12, 24, 0.86)';
    if (ctx.roundRect) {
      ctx.beginPath(); ctx.roundRect(22, 16, 212, 56, 28); ctx.fill();
      ctx.strokeStyle = colorHex; ctx.lineWidth = 3; ctx.stroke();
    } else {
      ctx.fillRect(22, 16, 212, 56);
      ctx.strokeStyle = colorHex; ctx.lineWidth = 3; ctx.strokeRect(22, 16, 212, 56);
    }
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 34px "Segoe UI", Consolas, monospace';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(text, 128, 45);
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false }));
    sp.scale.set(1.16, 0.4, 1);
    return sp;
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
      const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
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
    envScene.background = new THREE.Color('#050812');
    [
      { pos: [0, 10, 5], rot: [Math.PI / 2.3, 0, 0], size: [16, 6], color: '#f8fafc' },
      { pos: [-10, 3, 6], rot: [0, Math.PI / 3, 0], size: [7, 11], color: '#bae6fd' },
      { pos: [10, 2, 5], rot: [0, -Math.PI / 2.5, 0], size: [7, 10], color: '#f5d08a' },
      { pos: [0, -9, 4], rot: [-Math.PI / 2.2, 0, 0], size: [14, 5], color: '#60a5fa' },
      { pos: [0, 4, -11], rot: [0, 0, 0], size: [14, 5], color: '#cbd5e1' }
    ].forEach((p) => {
      const m = new THREE.Mesh(
        new THREE.PlaneGeometry(p.size[0], p.size[1]),
        new THREE.MeshBasicMaterial({ color: p.color, side: THREE.DoubleSide })
      );
      m.position.set(...p.pos); m.rotation.set(...p.rot);
      envScene.add(m);
    });
    const rt = pmrem.fromScene(envScene, 0.04);
    pmrem.dispose();
    return rt.texture;
  }

  function createCurveStream(points3D, count, colorHex, bokehTex, size = 0.15, opacity = 0.65, jitter = 0.35, speed = 0.06) {
    const curve = new THREE.CatmullRomCurve3(points3D, true);
    const pos = new Float32Array(count * 3);
    const offsets = Array.from({ length: count }, (_, i) => ({
      u: i / count,
      ox: (Math.random() - 0.5) * jitter,
      oy: (Math.random() - 0.5) * jitter,
      oz: (Math.random() - 0.5) * jitter
    }));
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const mat = new THREE.PointsMaterial({
      color: new THREE.Color(colorHex), map: bokehTex, size,
      transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false
    });
    const pts = new THREE.Points(geo, mat);
    const tmp = new THREE.Vector3();
    const update = (t) => {
      const arr = geo.attributes.position.array;
      for (let i = 0; i < count; i++) {
        const o = offsets[i];
        const u = ((o.u + t * speed) % 1 + 1) % 1;
        curve.getPointAt(u, tmp);
        arr[i * 3] = tmp.x + o.ox;
        arr[i * 3 + 1] = tmp.y + o.oy;
        arr[i * 3 + 2] = tmp.z + o.oz;
      }
      geo.attributes.position.needsUpdate = true;
    };
    update(0);
    return { pts, mat, update };
  }

  window.initVRWorld = function initVRWorld(canvas, stations, onDemoFeedback) {
    if (!window.THREE || !canvas) return null;

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#03050b');
    scene.fog = new THREE.FogExp2('#03050b', 0.0225);

    const envTex = buildStudioEnvMap(renderer);
    if (envTex) scene.environment = envTex;

    const camera = new THREE.PerspectiveCamera(46, window.innerWidth / window.innerHeight, 0.1, 300);

    // Pre-build reusable textures
    const bokehTex = createBokehTexture();
    const starFlareTex = createStarFlareTexture();
    const flareTex = createFlareTexture();
    const radarTex = createRadarTexture();
    const fresnelTex = createFresnelTexture();
    const knitTex = createKnitTexture();
    const walnutTex = createWoodTexture('#5e3b24', '#261409', 2);
    const birchTex = createWoodTexture('#c79663', '#7a4f28', 3);
    const plaqueTex = createPlaqueTexture();
    const meterTex = createMeterTexture();
    const bpTex = createBlueprintTexture();
    const crtWireTex = createCrtWireframeTexture();
    const beamTex = createBeamTexture();
    const cityWinTex = createCityWindowTexture();
    const featherMask = createEdgeFeatherMask(0.14);
    const texLoader = new THREE.TextureLoader();

    // Camera-attached 3-point cinema lighting
    scene.add(new THREE.AmbientLight('#dbeafe', 0.65));
    const rigKey = new THREE.DirectionalLight('#fff6e8', 2.7);
    const rigRim = new THREE.PointLight('#60a5fa', 3.5, 50);
    const rigGold = new THREE.PointLight('#f5c068', 2.7, 45);
    scene.add(rigKey, rigRim, rigGold);

    // Shared Studio PBR Materials
    const goldMat = new THREE.MeshPhysicalMaterial({ color: '#ecc06f', emissive: '#5c3c0d', emissiveIntensity: 0.24, metalness: 0.95, roughness: 0.17, clearcoat: 0.4, envMapIntensity: 2.2 });
    const copperMat = new THREE.MeshPhysicalMaterial({ color: '#cc8049', emissive: '#451f0a', emissiveIntensity: 0.16, metalness: 0.92, roughness: 0.24, envMapIntensity: 1.9 });
    const titaniumMat = new THREE.MeshPhysicalMaterial({ color: '#d5dde7', metalness: 0.93, roughness: 0.2, clearcoat: 0.38, envMapIntensity: 2.15 });
    const obsidianMat = new THREE.MeshPhysicalMaterial({ color: '#101522', metalness: 0.78, roughness: 0.24, clearcoat: 0.72, envMapIntensity: 1.9 });
    const clearGlassMat = new THREE.MeshPhysicalMaterial({ color: '#d9eeff', metalness: 0.05, roughness: 0.04, clearcoat: 1.0, clearcoatRoughness: 0.02, transparent: true, opacity: 0.24, envMapIntensity: 2.8, side: THREE.DoubleSide, depthWrite: false });
    const sapphireGlassMat = new THREE.MeshPhysicalMaterial({ color: '#2563eb', emissive: '#1d4ed8', emissiveIntensity: 0.35, metalness: 0.1, roughness: 0.05, clearcoat: 1.0, transparent: true, opacity: 0.36, envMapIntensity: 2.8, side: THREE.DoubleSide, depthWrite: false });
    const cyanGlowMat = new THREE.MeshPhysicalMaterial({ color: '#7dd3fc', emissive: '#38bdf8', emissiveIntensity: 1.6, metalness: 0.18, roughness: 0.14 });
    const tealGlowMat = new THREE.MeshPhysicalMaterial({ color: '#5eead4', emissive: '#14b8a6', emissiveIntensity: 1.5, metalness: 0.18, roughness: 0.16 });
    const amberGlowMat = new THREE.MeshPhysicalMaterial({ color: '#fde68a', emissive: '#f59e0b', emissiveIntensity: 1.5, metalness: 0.22, roughness: 0.15 });
    const crimsonGlowMat = new THREE.MeshPhysicalMaterial({ color: '#fca5a5', emissive: '#ef4444', emissiveIntensity: 1.45, metalness: 0.2, roughness: 0.18 });

    // =========================================================
    // 1. CONTINUOUS 11-STATION FLIGHT CORRIDOR & STAR RAIL
    // =========================================================
    const NUM_STATIONS = stations.length;
    const STEP_Z = 38;
    const stationCenters = [];
    const camWaypoints = [];
    const lookWaypoints = [];
    const starWaypoints = [];

    for (let i = 0; i < NUM_STATIONS; i++) {
      const cx = Math.sin(i * 0.78) * 6.0;
      const cy = Math.cos(i * 0.65) * 1.7;
      const cz = -i * STEP_Z;
      stationCenters.push(new THREE.Vector3(cx, cy, cz));
      camWaypoints.push(new THREE.Vector3(cx, cy + 0.12, cz + 11.4));
      lookWaypoints.push(new THREE.Vector3(cx, cy, cz));

      const isCentered = (i === 8 || i === 10);
      starWaypoints.push(new THREE.Vector3(
        cx + (i === 0 ? 1.8 : (isCentered ? 0 : 2.9)),
        cy + (isCentered ? 3.25 : 3.15),
        cz + 0.65
      ));
    }

    const camCurve = new THREE.CatmullRomCurve3(camWaypoints);
    const lookCurve = new THREE.CatmullRomCurve3(lookWaypoints);
    const starCurve = new THREE.CatmullRomCurve3(starWaypoints);

    // Slender luminous golden constellation filament threading ABOVE all 11 stations
    scene.add(new THREE.Mesh(
      new THREE.TubeGeometry(starCurve, 300, 0.020, 8, false),
      new THREE.MeshBasicMaterial({ color: '#e8b86d', transparent: true, opacity: 0.28, blending: THREE.AdditiveBlending, depthWrite: false })
    ));
    scene.add(new THREE.Mesh(
      new THREE.TubeGeometry(starCurve, 260, 0.042, 8, false),
      new THREE.MeshBasicMaterial({ color: '#60a5fa', transparent: true, opacity: 0.10, blending: THREE.AdditiveBlending, depthWrite: false })
    ));

    // Constellation stop diamonds along the elevated star rail
    const nodeGeo = new THREE.OctahedronGeometry(0.11, 0);
    starWaypoints.forEach((wp) => {
      const node = new THREE.Mesh(nodeGeo, amberGlowMat);
      node.position.copy(wp);
      scene.add(node);
      const halo = new THREE.Sprite(new THREE.SpriteMaterial({
        map: bokehTex, color: '#fde68a', transparent: true, opacity: 0.45, blending: THREE.AdditiveBlending, depthWrite: false
      }));
      halo.scale.set(0.62, 0.62, 1);
      halo.position.copy(wp);
      scene.add(halo);
    });

    // Deep cosmic bokeh starfield spanning all stations
    const STAR_COUNT = 1400;
    const starPos = new Float32Array(STAR_COUNT * 3);
    const starCol = new Float32Array(STAR_COUNT * 3);
    const cGold = new THREE.Color('#f5d08a');
    const cCyan = new THREE.Color('#7dd3fc');
    const cWhite = new THREE.Color('#e2e8f0');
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
      size: 0.24, map: bokehTex, vertexColors: true, transparent: true, opacity: 0.68, blending: THREE.AdditiveBlending, depthWrite: false
    })));

    // =========================================================
    // 2. REFINED FLYING HERO STAR BEACON
    // =========================================================
    const heroStar = new THREE.Group();
    const starCore = new THREE.Mesh(new THREE.OctahedronGeometry(0.18, 1), new THREE.MeshBasicMaterial({ color: '#fffdf2' }));
    const starRingA = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.015, 14, 56), goldMat);
    const starRingB = new THREE.Mesh(new THREE.TorusGeometry(0.48, 0.011, 14, 56), cyanGlowMat);
    starRingB.rotation.x = Math.PI / 2.2;
    const starFlare = new THREE.Sprite(new THREE.SpriteMaterial({
      map: starFlareTex, color: '#ffe6a8', transparent: true, opacity: 0.96, blending: THREE.AdditiveBlending, depthWrite: false
    }));
    starFlare.scale.set(2.1, 2.1, 1);
    const starLight = new THREE.PointLight('#fde68a', 2.0, 16);
    heroStar.add(starCore, starRingA, starRingB, starFlare, starLight);
    scene.add(heroStar);

    const TRAIL_N = 28;
    const trailNodes = [];
    for (let i = 0; i < TRAIL_N; i++) {
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({
        map: bokehTex, color: i % 2 === 0 ? '#fde68a' : '#7dd3fc',
        transparent: true, opacity: (1 - i / TRAIL_N) * 0.56, blending: THREE.AdditiveBlending, depthWrite: false
      }));
      const sz = (1 - i / TRAIL_N) * 0.62 + 0.08;
      sp.scale.set(sz, sz, 1);
      sp.position.copy(starWaypoints[0]);
      scene.add(sp);
      trailNodes.push(sp);
    }
    const trailHistory = Array.from({ length: TRAIL_N }, () => starWaypoints[0].clone());

    // =========================================================
    // 3. BUILD ALL 11 STORY-MATCHED STUDIO-LIT 3D EXHIBITS
    // =========================================================
    const stationRoots = [];
    const stationSpinners = [];
    const stationUpdaters = [];
    const demoTriggers = {};
    const coverPlanes = {};

    function makeStationRoot(idx, centered = false, swayOnly = false) {
      const anchor = new THREE.Group();
      anchor.position.copy(stationCenters[idx]);
      anchor.userData.centered = centered;
      anchor.userData.swayOnly = swayOnly;
      const spinner = new THREE.Group();
      anchor.add(spinner);
      scene.add(anchor);
      stationRoots[idx] = anchor;
      stationSpinners[idx] = spinner;
      return spinner;
    }

    // --- STATION 01: MARS ASTRONAUT 3D DEPTH-PARALLAX DIORAMA (EXACT world-00.png!) ---
    {
      const anchor = new THREE.Group();
      anchor.position.copy(stationCenters[0]);
      anchor.userData.isDiorama = true;
      scene.add(anchor);
      stationRoots[0] = anchor;

      const marsGeo = new THREE.PlaneGeometry(21.4, 12.04, 48, 28);
      const pos = marsGeo.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const u = pos.getX(i) / 10.7; // -1..1
        const v = pos.getY(i) / 6.02; // -1..1
        // Gentle IMAX dome curvature + subtle canyon depth relief
        const domeZ = -0.32 * u * u - 0.14 * v * v;
        const relief = (Math.sin(u * 3.1) * 0.12 - (v < -0.15 ? 0.35 * (v + 0.15) : 0));
        pos.setZ(i, domeZ + relief);
      }
      marsGeo.computeVertexNormals();

      const marsTex = setSRGB(texLoader.load(stations[0].img));
      const marsMat = new THREE.MeshBasicMaterial({ map: marsTex, transparent: true, opacity: 1.0, depthWrite: true });
      const marsMesh = new THREE.Mesh(marsGeo, marsMat);
      marsMesh.position.set(0, 0, -1.05);
      anchor.add(marsMesh);
      coverPlanes[0] = { mesh: marsMesh, mat: marsMat };

      // Midground & foreground Mars amber ember/dust layers (3D depth parallax!)
      const dustMid = createCurveStream([
        new THREE.Vector3(-6.2, -2.6, 0.8),
        new THREE.Vector3(-0.6, -1.1, 1.3),
        new THREE.Vector3(5.6, -1.8, 0.6),
        new THREE.Vector3(2.4, 1.1, 0.3),
        new THREE.Vector3(-3.8, 0.6, 0.7)
      ], 110, '#F5B882', bokehTex, 0.14, 0.54, 1.2, 0.036);

      const dustFore = createCurveStream([
        new THREE.Vector3(6.5, -2.2, 2.4),
        new THREE.Vector3(1.5, -0.4, 2.8),
        new THREE.Vector3(-4.8, -1.6, 2.3),
        new THREE.Vector3(-1.2, 1.4, 2.1)
      ], 65, '#FFD9A8', bokehTex, 0.18, 0.38, 1.4, -0.028);

      anchor.add(dustMid.pts, dustFore.pts);
      stationUpdaters[0] = (t) => {
        dustMid.update(t);
        dustFore.update(t);
        marsMesh.rotation.y = -mouse.sx * 0.085;
        marsMesh.rotation.x = mouse.sy * 0.052;
        marsMesh.scale.setScalar(1.0 + Math.sin(t * 0.32) * 0.012);
      };
    }

    // --- STATION 02: INTERDIMENSIONAL 3D VR PORTAL GATEWAY ---
    {
      const g = makeStationRoot(1);
      // Soft atmospheric depth backing from world-01.png (low opacity behind true 3D portal!)
      const bgPlane = new THREE.Mesh(
        new THREE.PlaneGeometry(16, 9),
        new THREE.MeshBasicMaterial({ map: setSRGB(texLoader.load(stations[1].img)), alphaMap: featherMask, transparent: true, opacity: 0.22, depthWrite: false })
      );
      bgPlane.position.set(-0.3, 0, -2.4);
      stationRoots[1].add(bgPlane);

      const portal = new THREE.Group();
      portal.position.y = -0.1;
      const archOuter = new THREE.Mesh(new THREE.TorusGeometry(2.05, 0.16, 24, 96), obsidianMat);
      const archGold = new THREE.Mesh(new THREE.TorusGeometry(2.22, 0.042, 18, 96), goldMat);
      const archVortex = new THREE.Mesh(new THREE.TorusGeometry(1.88, 0.036, 18, 96), amberGlowMat);
      const portalGlass = new THREE.Mesh(new THREE.CircleGeometry(1.85, 64), sapphireGlassMat);

      const depthRings = [];
      for (let i = 0; i < 5; i++) {
        const dr = new THREE.Mesh(new THREE.TorusGeometry(1.5 - i * 0.24, 0.018, 12, 64), i % 2 === 0 ? amberGlowMat : cyanGlowMat);
        dr.position.z = -0.45 * i - 0.12;
        portal.add(dr);
        depthRings.push(dr);
      }

      const ped = new THREE.Mesh(new THREE.CylinderGeometry(1.85, 2.22, 0.24, 48), obsidianMat);
      ped.position.y = -2.18;
      const pedTrim = new THREE.Mesh(new THREE.TorusGeometry(1.88, 0.026, 12, 64), goldMat);
      pedTrim.rotation.x = Math.PI / 2; pedTrim.position.y = -2.06;

      const shards = [];
      for (let i = 0; i < 6; i++) {
        const sh = new THREE.Mesh(new THREE.OctahedronGeometry(0.14, 0), i % 2 === 0 ? goldMat : cyanGlowMat);
        portal.add(sh); shards.push(sh);
      }

      const coreGlow = new THREE.Sprite(new THREE.SpriteMaterial({
        map: bokehTex, color: '#fde68a', transparent: true, opacity: 0.48, blending: THREE.AdditiveBlending, depthWrite: false
      }));
      coreGlow.scale.set(3.8, 3.8, 1);

      portal.add(archOuter, archGold, archVortex, portalGlass, ped, pedTrim, coreGlow);
      g.add(portal);

      stationUpdaters[1] = (t) => {
        archGold.rotation.z = t * 0.18;
        archVortex.rotation.z = -t * 0.26;
        depthRings.forEach((dr, i) => {
          dr.position.z = -((t * 0.78 + i * 0.46) % 2.3) - 0.12;
          dr.scale.setScalar(Math.max(0.26, 1.0 - Math.abs(dr.position.z) * 0.28));
        });
        shards.forEach((sh, i) => {
          const a = t * 0.52 + (i / 6) * Math.PI * 2;
          sh.position.set(Math.cos(a) * 2.52, Math.sin(a * 1.4) * 1.2, Math.sin(a) * 1.3);
          sh.rotation.set(t + i, t * 0.8, 0);
        });
      };
    }

    // --- STATION 03: LIVE 3D "THE SWORD OF DAMOCLES" (1968) ---
    {
      const g = makeStationRoot(2);
      const museum = new THREE.Group();
      museum.position.set(0, -0.32, 0);
      museum.scale.setScalar(1.0);
      g.add(museum);

      const walnutMat = new THREE.MeshPhysicalMaterial({ color: '#6b4730', map: walnutTex, bumpMap: walnutTex, bumpScale: 0.025, metalness: 0.08, roughness: 0.54, clearcoat: 0.28 });
      const birchMat = new THREE.MeshPhysicalMaterial({ color: '#cc9b69', map: birchTex, bumpMap: birchTex, bumpScale: 0.032, metalness: 0.04, roughness: 0.65 });
      const steelMat = new THREE.MeshPhysicalMaterial({ color: '#c4cbd3', metalness: 0.92, roughness: 0.24, envMapIntensity: 2.0 });
      const darkIronMat = new THREE.MeshPhysicalMaterial({ color: '#272c33', metalness: 0.85, roughness: 0.36 });
      const brassMat = new THREE.MeshPhysicalMaterial({ color: '#dab05e', emissive: '#593b0e', emissiveIntensity: 0.18, metalness: 0.94, roughness: 0.2 });
      const leatherMat = new THREE.MeshPhysicalMaterial({ color: '#5c3621', roughness: 0.72 });
      const cableMat = new THREE.MeshPhysicalMaterial({ color: '#4e3a2b', roughness: 0.78 });
      const crtLensMat = new THREE.MeshPhysicalMaterial({
        color: '#0e2820', map: crtWireTex, emissive: '#34d399', emissiveMap: crtWireTex,
        emissiveIntensity: 0.9, roughness: 0.06, clearcoat: 1.0
      });

      const pLow = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.26, 2.78), walnutMat); pLow.position.set(0, -1.62, 0.05);
      const pUp = new THREE.Mesh(new THREE.BoxGeometry(2.96, 0.18, 2.56), walnutMat); pUp.position.set(0, -1.40, 0.05);
      const pTrim = new THREE.Mesh(new THREE.BoxGeometry(3.0, 0.035, 2.6), brassMat); pTrim.position.set(0, -1.49, 0.05);
      [[-1.35, 1.15], [1.35, 1.15], [-1.35, -1.05], [1.35, -1.05]].forEach(([fx, fz]) => {
        const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.16, 0.14, 16), brassMat);
        foot.position.set(fx, -1.80, fz); museum.add(foot);
      });
      const plaque = new THREE.Mesh(new THREE.BoxGeometry(1.78, 0.34, 0.035), new THREE.MeshPhysicalMaterial({ map: plaqueTex, metalness: 0.78, roughness: 0.26 })); plaque.position.set(0, -1.58, 1.44);
      const bpSheet = new THREE.Mesh(new THREE.PlaneGeometry(0.76, 0.94), new THREE.MeshStandardMaterial({ map: bpTex, roughness: 0.85 })); bpSheet.rotation.set(-Math.PI / 2, 0, -0.22); bpSheet.position.set(0.72, -1.305, 0.72);
      const leftBox = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.24, 0.44), steelMat); leftBox.position.set(-0.98, -1.19, 0.62);
      const meterFace = new THREE.Mesh(new THREE.PlaneGeometry(0.32, 0.28), new THREE.MeshStandardMaterial({ map: meterTex, roughness: 0.35 })); meterFace.rotation.x = -Math.PI / 2; meterFace.position.set(-0.98, -1.066, 0.62);
      const rightBoxA = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.22, 0.36), steelMat); rightBoxA.position.set(0.95, -1.20, 0.22);
      const rightBoxB = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.28, 0.44), darkIronMat); rightBoxB.position.set(1.06, -1.17, -0.26);
      museum.add(pLow, pUp, pTrim, plaque, bpSheet, leftBox, meterFace, rightBoxA, rightBoxB);
      [[0.86, 0.22], [1.02, 0.22], [0.98, -0.26], [1.14, -0.26]].forEach(([sx, sz]) => {
        const sw = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.024, 0.12, 10), brassMat);
        sw.position.set(sx, -1.03, sz); sw.rotation.z = 0.22; museum.add(sw);
      });

      const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.42, 0.62, 32), birchMat); neck.position.set(0, -1.02, -0.02);
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.68, 36, 36), birchMat); head.scale.set(0.86, 1.14, 0.96); head.position.set(0, -0.26, 0.02);
      const jaw = new THREE.Mesh(new THREE.SphereGeometry(0.42, 24, 24), birchMat); jaw.scale.set(0.82, 0.96, 0.92); jaw.position.set(0, -0.68, 0.14);
      const nose = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.34, 16), birchMat); nose.position.set(0, -0.35, 0.68); nose.rotation.x = 0.3;
      museum.add(neck, head, jaw, nose);
      [-1, 1].forEach((side) => {
        const ear = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.045, 10, 20), birchMat);
        ear.position.set(side * 0.58, -0.3, 0); ear.rotation.y = Math.PI / 2; museum.add(ear);
      });

      const browBand = new THREE.Mesh(new THREE.TorusGeometry(0.66, 0.068, 16, 48), leatherMat); browBand.rotation.x = Math.PI / 2; browBand.scale.set(0.92, 1.04, 1); browBand.position.set(0, -0.04, 0.02);
      const steelBand = new THREE.Mesh(new THREE.TorusGeometry(0.71, 0.032, 14, 48), steelMat); steelBand.rotation.x = Math.PI / 2; steelBand.scale.set(0.92, 1.04, 1); steelBand.position.set(0, -0.05, 0.02);
      const crownArch = new THREE.Mesh(new THREE.TorusGeometry(0.68, 0.062, 16, 40, Math.PI), leatherMat); crownArch.rotation.y = Math.PI / 2; crownArch.position.set(0, -0.02, 0.02);
      const sideArch = new THREE.Mesh(new THREE.TorusGeometry(0.69, 0.048, 16, 40, Math.PI), darkIronMat); sideArch.position.set(0, -0.01, 0.02);
      const bridgeBar = new THREE.Mesh(new THREE.BoxGeometry(1.58, 0.13, 0.18), steelMat); bridgeBar.position.set(0, -0.04, 0.68);
      const bridgeMount = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.24, 0.24), brassMat); bridgeMount.position.set(0, 0.12, 0.64);
      museum.add(browBand, steelBand, crownArch, sideArch, bridgeBar, bridgeMount);

      const crtGlowSprites = [];
      [-1, 1].forEach((side) => {
        const crtBarrel = new THREE.Mesh(new THREE.CylinderGeometry(0.23, 0.23, 0.84, 32), steelMat); crtBarrel.rotation.z = Math.PI / 2; crtBarrel.position.set(side * 0.9, -0.24, 0.66);
        const clampA = new THREE.Mesh(new THREE.TorusGeometry(0.245, 0.026, 12, 32), darkIronMat); clampA.rotation.y = Math.PI / 2; clampA.position.set(side * 0.66, -0.24, 0.66);
        const clampB = clampA.clone(); clampB.position.x = side * 1.12;
        const endCap = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.22, 0.08, 24), brassMat); endCap.rotation.z = Math.PI / 2; endCap.position.set(side * 1.33, -0.24, 0.66);
        const prism = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.30, 0.34), darkIronMat); prism.position.set(side * 0.34, -0.24, 0.68);
        const eyepieceRing = new THREE.Mesh(new THREE.CylinderGeometry(0.148, 0.158, 0.18, 24), darkIronMat); eyepieceRing.rotation.x = Math.PI / 2; eyepieceRing.position.set(side * 0.28, -0.24, 0.8);
        const eyepieceGlass = new THREE.Mesh(new THREE.CircleGeometry(0.13, 24), crtLensMat); eyepieceGlass.position.set(side * 0.28, -0.24, 0.892);
        const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: bokehTex, color: '#34d399', transparent: true, opacity: 0.34, blending: THREE.AdditiveBlending, depthWrite: false }));
        sp.scale.set(0.65, 0.65, 1); sp.position.set(side * 0.28, -0.24, 0.96);
        crtGlowSprites.push(sp);
        museum.add(crtBarrel, clampA, clampB, endCap, prism, eyepieceRing, eyepieceGlass, sp);
      });

      [
        [new THREE.Vector3(-1.26, -0.24, 0.6), new THREE.Vector3(-1.38, -0.78, 0.32), new THREE.Vector3(-1.22, -1.18, 0.42), new THREE.Vector3(-0.98, -1.2, 0.56)],
        [new THREE.Vector3(1.26, -0.24, 0.6), new THREE.Vector3(1.36, -0.68, 0.18), new THREE.Vector3(1.26, -1.16, 0.05), new THREE.Vector3(1.06, -1.18, -0.18)]
      ].forEach((pts) => museum.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 22, 0.032, 10, false), cableMat)));

      const crownCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.22, 0.14, 24), brassMat); crownCollar.position.set(0, 0.7, 0.02);
      const crownJoint = new THREE.Mesh(new THREE.SphereGeometry(0.13, 20, 20), steelMat); crownJoint.position.set(0, 0.84, 0.02);
      const frontLink = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.052, 0.88, 16), brassMat); frontLink.position.set(-0.22, 0.58, 0.5); frontLink.rotation.x = -0.28;
      const elbowJoint = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.28, 20), steelMat); elbowJoint.rotation.z = Math.PI / 2; elbowJoint.position.set(-0.22, 1.0, 0.36);
      const boom = new THREE.Group(); boom.position.set(-0.22, 1.0, 0.36); boom.rotation.set(-0.26, -0.18, -0.78);
      [-0.1, 0.1].forEach((oz) => {
        const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 2.35, 16), steelMat); rod.position.set(0, 1.1, oz);
        const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.056, 0.056, 0.56, 18), brassMat); sleeve.position.set(0, 1.25, oz);
        boom.add(rod, sleeve);
      });
      const cw = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.44, 24), brassMat); cw.position.set(0, 2.28, 0); boom.add(cw);
      const ceilingYoke = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.42, 0.24), steelMat); ceilingYoke.position.set(0.68, 2.18, -0.18);
      const ceilingPlate = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.06, 0.52), steelMat); ceilingPlate.position.set(0.68, 2.48, -0.18);
      museum.add(crownCollar, crownJoint, frontLink, elbowJoint, boom, ceilingYoke, ceilingPlate);

      let crtBoost = false;
      demoTriggers[2] = () => {
        crtBoost = !crtBoost;
        crtLensMat.emissiveIntensity = crtBoost ? 2.6 : 0.9;
        crtGlowSprites.forEach((s) => { s.material.opacity = crtBoost ? 0.94 : 0.34; s.scale.setScalar(crtBoost ? 1.18 : 0.65); });
        return {
          status: crtBoost ? '1968 Twin CRT Tubes Powered — Wireframe Cube Projection Active!' : '1968 CRT Lenses Returned to Gallery Standby Mode.',
          nextLabel: crtBoost ? 'Standby 1968 CRT Lenses' : 'Power On 1968 CRT Lenses',
          telemetry: crtBoost ? '1968 CRT · PHOSPHOR ONLINE' : 'ARCHIVE · 1962 → 1987'
        };
      };

      stationUpdaters[2] = (t) => {
        museum.position.y = -0.32 + Math.sin(t * 0.85) * 0.05;
        boom.rotation.x = -0.26 + Math.sin(t * 0.65) * 0.025;
      };
    }

    // --- STATION 04: FLAGSHIP 6-LAYER EXPLODED 3D VR HEADSET ---
    let vrExploded = false;
    let vrExplodeCur = 0.0;
    const vrLayerProg = [0, 0, 0, 0, 0, 0, 0];
    {
      const g = makeStationRoot(3);
      const poseGroup = new THREE.Group();
      poseGroup.rotation.set(0.24, -0.78, -0.09);
      poseGroup.scale.setScalar(1.08);
      g.add(poseGroup);

      const knitMat = new THREE.MeshPhysicalMaterial({ color: '#323741', map: knitTex, bumpMap: knitTex, bumpScale: 0.036, metalness: 0.05, roughness: 0.86 });
      const visorGlassMat = new THREE.MeshPhysicalMaterial({ color: '#060c18', metalness: 0.16, roughness: 0.03, clearcoat: 1.0, transparent: true, opacity: 0.78, envMapIntensity: 2.5, side: THREE.DoubleSide });
      const crystalMat = new THREE.MeshPhysicalMaterial({ color: '#bae6fd', emissive: '#2563eb', emissiveIntensity: 0.42, roughness: 0.03, clearcoat: 1.0, transparent: true, opacity: 0.72, envMapIntensity: 3.0 });
      const fresnelMat = new THREE.MeshPhysicalMaterial({ color: '#ffffff', map: fresnelTex, emissive: '#7dd3fc', emissiveMap: fresnelTex, emissiveIntensity: 2.1, roughness: 0.08 });
      const siliconMat = new THREE.MeshPhysicalMaterial({ color: '#0d2b26', metalness: 0.7, roughness: 0.22, clearcoat: 0.82 });
      const irLedMat = new THREE.MeshBasicMaterial({ color: '#a78bfa' });

      const layerVisor = new THREE.Group();
      layerVisor.add(new THREE.Mesh(bendVisorGeo(new THREE.ExtrudeGeometry(makeVisorContour(1.0, 1.0), { depth: 0.05, bevelEnabled: true, bevelThickness: 0.042, bevelSize: 0.034, bevelSegments: 7, curveSegments: 52 }), 0.24), visorGlassMat));
      const visorRim = bendVisorGeo(new THREE.ExtrudeGeometry(makeHollowVisorShape(1.028, 0.944), { depth: 0.12, bevelEnabled: true, bevelThickness: 0.024, bevelSize: 0.022, bevelSegments: 6, curveSegments: 52 }), 0.24);
      visorRim.translate(0, 0, -0.05); layerVisor.add(new THREE.Mesh(visorRim, titaniumMat));
      const crownWheel = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.115, 0.09, 24), titaniumMat);
      crownWheel.position.set(1.08, 0.82, -0.24 * 1.08 * 1.08 - 0.02); crownWheel.rotation.z = -0.34;
      const capBtn = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.052, 0.08), titaniumMat);
      capBtn.position.set(-1.04, 0.80, -0.24 * 1.04 * 1.04 - 0.02); capBtn.rotation.z = 0.34;
      layerVisor.add(crownWheel, capBtn);
      [[-0.95, -0.68], [-0.58, -0.72], [0.58, -0.72], [0.95, -0.68], [-1.36, -0.18], [1.36, -0.18]].forEach(([cx, cy]) => {
        const cr = new THREE.Mesh(new THREE.TorusGeometry(0.075, 0.017, 12, 24), titaniumMat);
        const cl = new THREE.Mesh(new THREE.CircleGeometry(0.064, 20), obsidianMat);
        const cz = -0.24 * cx * cx + 0.045;
        cr.position.set(cx, cy, cz); cl.position.set(cx, cy, cz + 0.012);
        layerVisor.add(cr, cl);
      });

      const layerGyro = new THREE.Group();
      const gyroR1 = new THREE.Mesh(new THREE.TorusGeometry(0.66, 0.018, 16, 72), goldMat);
      const gyroR2 = new THREE.Mesh(new THREE.TorusGeometry(0.78, 0.015, 16, 72), goldMat); gyroR2.rotation.x = Math.PI / 2.2;
      const gyroR3 = new THREE.Mesh(new THREE.TorusGeometry(0.90, 0.013, 16, 72), cyanGlowMat); gyroR3.rotation.y = Math.PI / 2.4;
      layerGyro.add(new THREE.Mesh(new THREE.SphereGeometry(0.45, 44, 44), crystalMat), gyroR1, gyroR2, gyroR3);

      const layerFrame = new THREE.Group();
      layerFrame.add(new THREE.Mesh(bendVisorGeo(new THREE.ExtrudeGeometry(makeHollowVisorShape(1.015, 0.835), { depth: 0.13, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.02, bevelSegments: 4, curveSegments: 44 }), 0.24), titaniumMat));
      [-0.86, 0.86].forEach((cx) => {
        const chip = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.15, 0.16), copperMat);
        chip.position.set(cx, -0.74, -0.24 * cx * cx + 0.06); layerFrame.add(chip);
      });
      [[-1.25, 0.48], [1.25, 0.48], [-1.32, -0.45], [1.32, -0.45]].forEach(([bx, by]) => {
        const sc = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.05, 10), goldMat);
        sc.rotation.x = Math.PI / 2; sc.position.set(bx, by, -0.24 * bx * bx + 0.15); layerFrame.add(sc);
      });

      const layerPcb = new THREE.Group();
      layerPcb.add(new THREE.Mesh(bendVisorGeo(new THREE.ExtrudeGeometry(makeHollowVisorShape(0.96, 0.84), { depth: 0.075, bevelEnabled: true, bevelThickness: 0.012, bevelSize: 0.012, bevelSegments: 3, curveSegments: 40 }), 0.23), obsidianMat));
      const r1Chip = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.18, 0.09), siliconMat); r1Chip.position.set(0, 0.74, 0.05);
      const r1Trim = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.036, 0.095), goldMat); r1Trim.position.set(0, 0.74, 0.05);
      layerPcb.add(r1Chip, r1Trim);

      const layerOptics = new THREE.Group();
      layerOptics.add(new THREE.Mesh(bendVisorGeo(new THREE.ExtrudeGeometry(makeHollowVisorShape(1.03, 0.865), { depth: 0.22, bevelEnabled: true, bevelThickness: 0.024, bevelSize: 0.022, bevelSegments: 5, curveSegments: 44 }), 0.23), titaniumMat));
      const beamMeshes = [];
      [-0.64, 0.64].forEach((lx) => {
        const lz = -0.22 * lx * lx - 0.04;
        const brl = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.52, 0.24, 40, 1, true), obsidianMat); brl.rotation.x = Math.PI / 2; brl.position.set(lx, -0.02, lz);
        const trm = new THREE.Mesh(new THREE.TorusGeometry(0.49, 0.026, 14, 48), titaniumMat); trm.position.set(lx, -0.02, lz + 0.11);
        const lns = new THREE.Mesh(new THREE.CircleGeometry(0.475, 48), fresnelMat); lns.position.set(lx, -0.02, lz + 0.10);
        for (let k = 0; k < 10; k++) {
          const a = (k / 10) * Math.PI * 2;
          const led = new THREE.Mesh(new THREE.SphereGeometry(0.017, 8, 8), irLedMat);
          led.position.set(lx + Math.cos(a) * 0.52, -0.02 + Math.sin(a) * 0.52, lz + 0.115);
          layerOptics.add(led);
        }
        const beam = new THREE.Mesh(
          new THREE.CylinderGeometry(0.16, 0.46, 2.9, 28, 1, true),
          new THREE.MeshBasicMaterial({ map: beamTex, color: '#7dd3fc', transparent: true, opacity: 0.52, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide })
        );
        beam.position.set(lx * 0.52, 0, lz + 1.5); beam.rotation.set(Math.PI / 2, 0, lx > 0 ? 0.16 : -0.16);
        beamMeshes.push(beam); layerOptics.add(brl, trm, lns, beam);
      });
      [-1, 1].forEach((side) => {
        const arm = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.24, 0.92), titaniumMat); arm.position.set(side * 1.66, -0.02, -0.58);
        const pod = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.105, 0.08, 20), obsidianMat); pod.rotation.z = Math.PI / 2; pod.position.set(side * 1.72, -0.02, -0.68);
        layerOptics.add(arm, pod);
      });

      const layerSeal = new THREE.Group();
      layerSeal.add(new THREE.Mesh(bendVisorGeo(new THREE.ExtrudeGeometry(makeHollowVisorShape(1.01, 0.85), { depth: 0.16, bevelEnabled: true, bevelThickness: 0.045, bevelSize: 0.036, bevelSegments: 5, curveSegments: 42 }), 0.21), knitMat));

      const layerStrap = new THREE.Group();
      const strapCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-1.58, -0.02, 0.16), new THREE.Vector3(-1.52, 0.06, -0.62),
        new THREE.Vector3(-0.85, 0.12, -1.16), new THREE.Vector3(0.0, 0.14, -1.28),
        new THREE.Vector3(0.85, 0.12, -1.16), new THREE.Vector3(1.52, 0.06, -0.62),
        new THREE.Vector3(1.58, -0.02, 0.16)
      ]);
      const strapBand = new THREE.Mesh(new THREE.TubeGeometry(strapCurve, 48, 0.16, 16, false), knitMat); strapBand.scale.set(1, 1.38, 1);
      const fitDial = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.1, 24), titaniumMat); fitDial.rotation.x = Math.PI / 2; fitDial.position.set(1.38, 0.04, -0.82);
      const topStrap = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([
        new THREE.Vector3(-1.26, 0.42, -0.15), new THREE.Vector3(-0.62, 1.05, -0.58),
        new THREE.Vector3(0.0, 1.18, -0.66), new THREE.Vector3(0.62, 1.05, -0.58),
        new THREE.Vector3(1.26, 0.42, -0.15)
      ]), 32, 0.075, 12, false), knitMat);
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
          status: vrExploded ? 'Exploded View Active — 6 Optical, Silicon & Acoustic Layers Revealed!' : 'Headset Assembled — Single Precision Unibody Chassis.',
          nextLabel: vrExploded ? 'Assemble 3D Headset' : 'Explode 3D Layers'
        };
      };

      stationUpdaters[3] = (t) => {
        const targetEx = vrExploded ? 1.0 : 0.0;
        vrExplodeCur += (targetEx - vrExplodeCur) * 0.07;
        layersSpec.forEach((sp, i) => {
          vrLayerProg[i] += (targetEx - vrLayerProg[i]) * (vrExploded ? sp.rate : 0.095);
          sp.obj.position.z = sp.as + (sp.ex - sp.as) * vrLayerProg[i];
        });
        layerGyro.scale.setScalar(0.28 + 0.72 * vrLayerProg[1]);
        layerGyro.visible = vrLayerProg[1] > 0.1;
        beamMeshes.forEach((bm) => { bm.scale.set(1, Math.max(0.05, vrExplodeCur), 1); bm.visible = vrExplodeCur > 0.1; });
        poseGroup.position.y = Math.sin(t * 1.1) * 0.06;
        gyroR1.rotation.z = t * 0.56; gyroR2.rotation.y = t * 0.72; gyroR3.rotation.x = -t * 0.48;
      };
    }

    // --- STATION 05: REAL 3D VR / AR / MR SCULPTURAL GLASS TRIPTYCH ---
    let orbFocusIdx = 0; // 0 = all, 1 = VR, 2 = AR, 3 = MR
    {
      const g = makeStationRoot(4, false, true); // swayOnly = true so orbs never overlap!
      const arcCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-1.85, -1.05, 0.1),
        new THREE.Vector3(0.15, 0.05, 0.35),
        new THREE.Vector3(1.95, 1.08, 0.0)
      ]);
      g.add(new THREE.Mesh(new THREE.TubeGeometry(arcCurve, 48, 0.018, 10, false), goldMat));

      // VR (Lower-Left): Glossy obsidian sphere + gold equatorial ring + 3D swirling golden galaxy spiral!
      const vrOrb = new THREE.Group(); vrOrb.position.set(-1.85, -1.05, 0.1);
      const vrShell = new THREE.Mesh(new THREE.SphereGeometry(0.68, 36, 36), obsidianMat);
      const vrEquatorial = new THREE.Mesh(new THREE.TorusGeometry(0.88, 0.032, 16, 64), goldMat); vrEquatorial.rotation.x = Math.PI / 2.25;
      const vrCore = new THREE.Sprite(new THREE.SpriteMaterial({ map: bokehTex, color: '#fff3c4', transparent: true, opacity: 0.72, blending: THREE.AdditiveBlending, depthWrite: false }));
      vrCore.scale.set(1.25, 1.25, 1);
      const galN = 260;
      const galPos = new Float32Array(galN * 3);
      for (let i = 0; i < galN; i++) {
        const arm = (i % 3) * ((Math.PI * 2) / 3);
        const r = 0.72 + Math.pow(Math.random(), 0.75) * 0.42;
        const angle = arm + r * 4.5 + (Math.random() - 0.5) * 0.35;
        galPos[i * 3] = Math.cos(angle) * r;
        galPos[i * 3 + 1] = (Math.random() - 0.5) * 0.16;
        galPos[i * 3 + 2] = Math.sin(angle) * r;
      }
      const galGeo = new THREE.BufferGeometry(); galGeo.setAttribute('position', new THREE.BufferAttribute(galPos, 3));
      const galaxy = new THREE.Points(galGeo, new THREE.PointsMaterial({ color: '#fcd34d', map: bokehTex, size: 0.15, transparent: true, opacity: 0.94, blending: THREE.AdditiveBlending, depthWrite: false }));
      galaxy.rotation.x = 0.52;
      const vrLabel = createLabelSprite('VR · WORLD', '#f2c97d'); vrLabel.position.y = -1.24;
      vrOrb.add(vrShell, vrEquatorial, vrCore, galaxy, vrLabel);

      // AR (Center): Luminous titanium & cyan double optical ring framing crystal octahedron + 6 translucent sapphire HUD tiles!
      const arOrb = new THREE.Group(); arOrb.position.set(0.15, 0.05, 0.35);
      const arOuterRing = new THREE.Mesh(new THREE.TorusGeometry(0.84, 0.022, 16, 64), titaniumMat);
      const arGlowRing = new THREE.Mesh(new THREE.TorusGeometry(0.72, 0.015, 16, 64), cyanGlowMat); arGlowRing.rotation.x = Math.PI / 2.6;
      const arCore = new THREE.Mesh(new THREE.OctahedronGeometry(0.34, 0), cyanGlowMat);
      const hexGroup = new THREE.Group();
      const hexGeo = new THREE.CylinderGeometry(0.24, 0.24, 0.026, 6);
      const hexEdgeGeo = new THREE.EdgesGeometry(hexGeo);
      const hexMat = new THREE.MeshBasicMaterial({ color: '#38bdf8', transparent: true, opacity: 0.24, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
      const hexEdgeMat = new THREE.LineBasicMaterial({ color: '#bae6fd', transparent: true, opacity: 0.9 });
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const tile = new THREE.Group();
        tile.add(new THREE.Mesh(hexGeo, hexMat), new THREE.LineSegments(hexEdgeGeo, hexEdgeMat));
        tile.position.set(Math.cos(a) * 1.04, Math.sin(a) * 0.46, Math.sin(a) * 0.72);
        tile.rotation.set(Math.PI / 2.2, a, 0.35);
        hexGroup.add(tile);
      }
      const arLabel = createLabelSprite('AR · LAYER', '#60a5fa'); arLabel.position.y = -1.24;
      arOrb.add(arOuterRing, arGlowRing, arCore, hexGroup, arLabel);

      // MR (Upper-Right): Interlocking obsidian & brushed-gold armillary gyroscope rings!
      const mrOrb = new THREE.Group(); mrOrb.position.set(1.95, 1.08, 0.0);
      const mrGroup = new THREE.Group();
      const mrObsRingA = new THREE.Mesh(new THREE.TorusGeometry(0.84, 0.075, 18, 64), obsidianMat);
      const mrObsRingB = new THREE.Mesh(new THREE.TorusGeometry(0.84, 0.07, 18, 64), obsidianMat); mrObsRingB.rotation.x = Math.PI / 2;
      const mrGoldRingA = new THREE.Mesh(new THREE.TorusGeometry(0.68, 0.04, 16, 64), goldMat); mrGoldRingA.rotation.y = Math.PI / 3;
      const mrGoldRingB = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.032, 16, 64), tealGlowMat); mrGoldRingB.rotation.set(0.6, 0.4, 0.9);
      const mrCore = new THREE.Mesh(new THREE.IcosahedronGeometry(0.28, 1), amberGlowMat);
      mrGroup.add(mrObsRingA, mrObsRingB, mrGoldRingA, mrGoldRingB, mrCore);
      const mrLabel = createLabelSprite('MR · FUSED', '#2dd4bf'); mrLabel.position.y = -1.24;
      mrOrb.add(mrGroup, mrLabel);

      g.add(vrOrb, arOrb, mrOrb);
      const orbs = [vrOrb, arOrb, mrOrb];
      const baseYs = [-1.05, 0.05, 1.08];
      const focusMeta = [
        { status: 'Showing Complete Reality Spectrum: VR · AR · MR.', tele: 'SPECTRUM · VR / AR / MR', next: 'Focus Orb: VR → AR → MR' },
        { status: 'VR Focus — Enclosed Digital Galaxy, Separated From Physical Reality.', tele: 'FOCUS · VIRTUAL REALITY', next: 'Focus Orb: AR' },
        { status: 'AR Focus — Holographic Hex Layers Floating Over Your Real Room.', tele: 'FOCUS · AUGMENTED REALITY', next: 'Focus Orb: MR' },
        { status: 'MR Focus — Physical & Digital Rings Fused & Interacting Together!', tele: 'FOCUS · MIXED REALITY', next: 'Show All 3 Orbs' }
      ];

      demoTriggers[4] = () => {
        orbFocusIdx = (orbFocusIdx + 1) % 4;
        const m = focusMeta[orbFocusIdx];
        return { focusIdx: orbFocusIdx, status: m.status, telemetry: m.tele, nextLabel: m.next };
      };

      stationUpdaters[4] = (t) => {
        galaxy.rotation.y = t * 0.45;
        arCore.rotation.y = t * 0.9; arCore.rotation.x = t * 0.4;
        hexGroup.rotation.y = t * 0.42;
        mrGroup.rotation.y = t * 0.36; mrGroup.rotation.x = Math.sin(t * 0.4) * 0.25;
        orbs.forEach((o, i) => {
          const ts = (orbFocusIdx === 0 || orbFocusIdx === i + 1) ? (orbFocusIdx === i + 1 ? 1.2 : 1.0) : 0.72;
          o.scale.lerp(new THREE.Vector3(ts, ts, ts), 0.1);
          o.position.y = baseYs[i] + Math.sin(t * 1.1 + i * 1.4) * 0.08;
        });
      };
    }

    // --- STATION 06: 3D ANATOMICAL HEART + MAYAN PYRAMID + AEROSPACE SHUTTLE ---
    {
      const g = makeStationRoot(5);
      // 1. MEDICINE — Translucent Glowing Cyan 3D Anatomical Heart
      const heartGroup = new THREE.Group();
      heartGroup.position.set(0.55, -0.08, 0.2);
      const heartMat = new THREE.MeshPhysicalMaterial({ color: '#38bdf8', emissive: '#0891b2', emissiveIntensity: 0.72, metalness: 0.15, roughness: 0.14, clearcoat: 1.0, transparent: true, opacity: 0.74 });
      const lVentricle = new THREE.Mesh(new THREE.SphereGeometry(0.66, 32, 32), heartMat); lVentricle.scale.set(0.84, 1.32, 0.86); lVentricle.position.set(-0.24, -0.18, 0); lVentricle.rotation.z = 0.24;
      const rVentricle = new THREE.Mesh(new THREE.SphereGeometry(0.54, 32, 32), heartMat); rVentricle.scale.set(0.88, 1.15, 0.84); rVentricle.position.set(0.28, -0.05, 0.1); rVentricle.rotation.z = -0.22;
      const atriumL = new THREE.Mesh(new THREE.SphereGeometry(0.36, 24, 24), heartMat); atriumL.position.set(-0.32, 0.56, -0.05);
      const atriumR = new THREE.Mesh(new THREE.SphereGeometry(0.34, 24, 24), heartMat); atriumR.position.set(0.30, 0.58, 0.04);
      const aorta = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([
        new THREE.Vector3(0.02, 0.48, 0.02), new THREE.Vector3(-0.08, 1.16, 0.06),
        new THREE.Vector3(0.34, 1.18, -0.12), new THREE.Vector3(0.46, 0.62, -0.22)
      ]), 24, 0.13, 14, false), heartMat);
      const vena = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.12, 0.72, 16), heartMat); vena.position.set(-0.46, 0.92, -0.1); vena.rotation.z = 0.15;
      const pulseCore = new THREE.Sprite(new THREE.SpriteMaterial({ map: bokehTex, color: '#fde68a', transparent: true, opacity: 0.72, blending: THREE.AdditiveBlending, depthWrite: false }));
      pulseCore.scale.set(1.6, 1.6, 1); pulseCore.position.set(0, 0.05, 0.25);
      heartGroup.add(lVentricle, rVentricle, atriumL, atriumR, aorta, vena, pulseCore);

      // Surgical HUD Reticle Rings around the heart
      const retOuter = new THREE.Mesh(new THREE.TorusGeometry(1.42, 0.015, 12, 80), tealGlowMat); retOuter.position.copy(heartGroup.position);
      const retInner = new THREE.Mesh(new THREE.TorusGeometry(1.16, 0.01, 12, 72), goldMat); retInner.position.copy(heartGroup.position); retInner.rotation.y = 0.35;

      // 2. EDUCATION — Floating Obsidian & Brushed-Gold Stepped Mayan Pyramid Hologram!
      const pyramid = new THREE.Group();
      pyramid.position.set(-1.75, 0.25, -0.85);
      for (let tier = 0; tier < 5; tier++) {
        const w = 1.42 - tier * 0.23;
        const stone = new THREE.Mesh(new THREE.BoxGeometry(w, 0.145, w), obsidianMat);
        stone.position.y = tier * 0.18;
        const goldRim = new THREE.Mesh(new THREE.BoxGeometry(w + 0.04, 0.032, w + 0.04), goldMat);
        goldRim.position.y = tier * 0.18 + 0.075;
        pyramid.add(stone, goldRim);
      }
      const temple = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.22, 0.28), amberGlowMat); temple.position.y = 1.0; pyramid.add(temple);

      // 3. TRAINING — Wide Inclined Aerospace Orbital Ring + Miniature Spacecraft Shuttle!
      const orbitRig = new THREE.Group();
      orbitRig.rotation.set(0.82, -0.25, -0.24);
      const trackOuter = new THREE.Mesh(new THREE.TorusGeometry(2.58, 0.055, 16, 100), obsidianMat);
      const trackGold = new THREE.Mesh(new THREE.TorusGeometry(2.65, 0.018, 12, 100), goldMat);
      const shuttlePivot = new THREE.Group();
      const shuttleBody = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.48, 12), titaniumMat); shuttleBody.rotation.x = Math.PI / 2;
      const shuttleGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: bokehTex, color: '#fde68a', transparent: true, opacity: 0.92, blending: THREE.AdditiveBlending, depthWrite: false }));
      shuttleGlow.scale.set(0.65, 0.65, 1); shuttleGlow.position.z = -0.26;
      const shuttle = new THREE.Group(); shuttle.add(shuttleBody, shuttleGlow); shuttle.position.set(2.58, 0, 0);
      shuttlePivot.add(shuttle);
      orbitRig.add(trackOuter, trackGold, shuttlePivot);

      g.add(heartGroup, retOuter, retInner, pyramid, orbitRig);

      let pulseBoost = false;
      demoTriggers[5] = () => {
        pulseBoost = !pulseBoost;
        return {
          status: pulseBoost ? 'Surgical Telemetry Overdrive — 72 BPM Heartbeat & Flight Sync Active!' : 'Telemetry Returned to Calm Rehearsal Mode.',
          nextLabel: pulseBoost ? 'Calm Rehearsal Mode' : 'Run Surgical Pulse Telemetry',
          telemetry: pulseBoost ? 'VITALS · 72 BPM LOCKED' : 'SIMULATION · ZERO RISK LAB'
        };
      };

      stationUpdaters[5] = (t) => {
        const beat = Math.pow(Math.max(0, Math.sin(t * (pulseBoost ? 4.2 : 2.6))), 6);
        heartGroup.scale.setScalar(1.0 + beat * (pulseBoost ? 0.14 : 0.065));
        pulseCore.scale.setScalar(1.5 + beat * 0.9);
        retOuter.rotation.z = t * 0.25; retInner.rotation.z = -t * 0.38;
        pyramid.rotation.y = t * 0.32;
        pyramid.position.y = 0.25 + Math.sin(t * 1.1) * 0.08;
        shuttlePivot.rotation.z = t * (pulseBoost ? 1.5 : 0.65);
      };
    }

    // --- STATION 07: 3D TACTICAL WAR-ROOM TERRAIN & HEX CYBER-DEFENSE DOME ---
    {
      const g = makeStationRoot(6);
      const warRoom = new THREE.Group();
      warRoom.position.y = -0.52;

      // Beveled octagonal tactical command table
      const tableBase = new THREE.Mesh(new THREE.CylinderGeometry(2.25, 2.52, 0.42, 8), obsidianMat); tableBase.position.y = -0.45;
      const tableTrim = new THREE.Mesh(new THREE.TorusGeometry(2.3, 0.032, 14, 8), goldMat); tableTrim.rotation.x = Math.PI / 2; tableTrim.position.y = -0.22;
      const sweepDisc = new THREE.Mesh(
        new THREE.PlaneGeometry(4.2, 4.2),
        new THREE.MeshBasicMaterial({ map: radarTex, transparent: true, opacity: 0.44, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide })
      );
      sweepDisc.rotation.x = -Math.PI / 2; sweepDisc.position.y = -0.21;

      // Displaced golden wireframe mountain terrain (Army!)
      const terGeo = new THREE.PlaneGeometry(3.4, 3.4, 24, 24);
      terGeo.rotateX(-Math.PI / 2);
      const tp = terGeo.attributes.position;
      for (let i = 0; i < tp.count; i++) {
        const x = tp.getX(i), z = tp.getZ(i);
        const r = Math.hypot(x, z);
        if (r > 1.75) { tp.setY(i, 0); continue; }
        const h = (Math.sin(x * 2.2) * Math.cos(z * 2.0) * 0.28 + Math.exp(-r * r * 1.1) * 0.56 + 0.14) * Math.max(0, 1 - r / 1.85);
        tp.setY(i, h);
      }
      terGeo.computeVertexNormals();
      const terrain = new THREE.Mesh(terGeo, new THREE.MeshBasicMaterial({ color: '#f5b856', wireframe: true, transparent: true, opacity: 0.72 }));
      terrain.position.y = -0.18;

      // 3 glowing tactical trajectory arcs leaping across mountain peaks
      [
        [new THREE.Vector3(-0.9, 0.1, 0.6), new THREE.Vector3(-0.2, 1.05, 0.1), new THREE.Vector3(0.65, 0.15, -0.5)],
        [new THREE.Vector3(0.8, 0.08, 0.7), new THREE.Vector3(0.25, 0.9, 0.25), new THREE.Vector3(-0.6, 0.12, -0.55)],
        [new THREE.Vector3(-0.1, 0.2, 0.95), new THREE.Vector3(0.0, 1.15, 0.0), new THREE.Vector3(0.1, 0.18, -0.85)]
      ].forEach((pts) => {
        warRoom.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 24, 0.015, 6, false), amberGlowMat));
      });

      // Translucent geodesic sapphire hex energy dome (Cyber Security!)
      const domeGeo = new THREE.SphereGeometry(1.98, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2);
      const domeShell = new THREE.Mesh(domeGeo, new THREE.MeshPhysicalMaterial({ color: '#38bdf8', emissive: '#0284c7', emissiveIntensity: 0.42, roughness: 0.1, transparent: true, opacity: 0.22, side: THREE.DoubleSide, depthWrite: false }));
      domeShell.position.y = -0.2;
      const domeEdges = new THREE.LineSegments(new THREE.EdgesGeometry(domeGeo), new THREE.LineBasicMaterial({ color: '#7dd3fc', transparent: true, opacity: 0.56 }));
      domeEdges.position.y = -0.2;

      // 2 Red Cyber-Attack Laser Beams striking the dome + blue deflection spark bursts!
      const laserMat = new THREE.MeshBasicMaterial({ color: '#ef4444', transparent: true, opacity: 0.85 });
      const l1 = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(2.85, 2.35, -0.2), new THREE.Vector3(1.18, 1.38, 0.0)]), 6, 0.022, 6, false), laserMat);
      const l2 = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(3.1, 1.45, 0.55), new THREE.Vector3(1.75, 0.72, 0.28)]), 6, 0.018, 6, false), laserMat);
      const sparkA = new THREE.Sprite(new THREE.SpriteMaterial({ map: bokehTex, color: '#7dd3fc', transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false }));
      sparkA.position.set(1.18, 1.38, 0.0); sparkA.scale.set(0.85, 0.85, 1);
      const sparkB = sparkA.clone(); sparkB.position.set(1.75, 0.72, 0.28); sparkB.scale.set(0.7, 0.7, 1);

      warRoom.add(tableBase, tableTrim, sweepDisc, terrain, domeShell, domeEdges, l1, l2, sparkA, sparkB);
      g.add(warRoom);

      let alertMode = false;
      demoTriggers[6] = () => {
        alertMode = !alertMode;
        domeShell.material.opacity = alertMode ? 0.42 : 0.22;
        domeShell.material.emissiveIntensity = alertMode ? 1.15 : 0.42;
        domeEdges.material.opacity = alertMode ? 0.96 : 0.56;
        return {
          status: alertMode ? 'Cyber Defense Drill Active — Shield Blocking Live Red-Team Lasers!' : 'Command Table Returned to Standard Patrol Scan.',
          nextLabel: alertMode ? 'End Cyber Defense Drill' : 'Trigger Cyber Defense Drill',
          telemetry: alertMode ? 'ALERT · BREACH BLOCKED' : 'COMMAND · TACTICAL GRID'
        };
      };

      stationUpdaters[6] = (t) => {
        sweepDisc.rotation.z = -t * (alertMode ? 2.6 : 0.9);
        const pulse = alertMode ? 0.45 : 0.16;
        sparkA.scale.setScalar(0.72 + Math.abs(Math.sin(t * 7.5)) * pulse);
        sparkB.scale.setScalar(0.62 + Math.abs(Math.cos(t * 8.2)) * pulse);
      };
    }

    // --- STATION 08: 3D GOLDEN AI BRAIN + VR RING + FACETED SAPPHIRE CYBER SHIELD ---
    {
      const g = makeStationRoot(7);
      // 1. Sculpted Luminous Golden 3D Brain (paired folded cortical hemispheres!)
      const brainGroup = new THREE.Group();
      const brainMat = new THREE.MeshPhysicalMaterial({ color: '#f6d280', emissive: '#b45309', emissiveIntensity: 0.75, metalness: 0.85, roughness: 0.22, clearcoat: 0.65 });
      [-1, 1].forEach((side) => {
        const hemiGeo = new THREE.SphereGeometry(0.76, 36, 28);
        const hp = hemiGeo.attributes.position;
        for (let i = 0; i < hp.count; i++) {
          const x = hp.getX(i), y = hp.getY(i), z = hp.getZ(i);
          const fold = Math.sin(x * 8.5 + y * 5.0) * 0.055 + Math.cos(z * 7.5 - x * 4.0) * 0.05;
          hp.setXYZ(i, x * 0.72 + fold * 0.4, y * 0.84 + fold * 0.35, z * 1.18 + fold * 0.45);
        }
        hemiGeo.computeVertexNormals();
        const hemi = new THREE.Mesh(hemiGeo, brainMat);
        hemi.position.x = side * 0.34;
        brainGroup.add(hemi);
      });
      const brainGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: bokehTex, color: '#fde68a', transparent: true, opacity: 0.65, blending: THREE.AdditiveBlending, depthWrite: false }));
      brainGlow.scale.set(3.2, 3.2, 1);

      // 160 pulsing golden synaptic spark nodes
      const synN = 160;
      const synPos = new Float32Array(synN * 3);
      for (let i = 0; i < synN; i++) {
        const th = Math.random() * Math.PI * 2;
        const ph = Math.acos(2 * Math.random() - 1);
        const r = 0.75 + Math.random() * 0.32;
        synPos[i * 3] = Math.sin(ph) * Math.cos(th) * r * 0.95;
        synPos[i * 3 + 1] = Math.cos(ph) * r * 0.78;
        synPos[i * 3 + 2] = Math.sin(ph) * Math.sin(th) * r * 1.1;
      }
      const synGeo = new THREE.BufferGeometry(); synGeo.setAttribute('position', new THREE.BufferAttribute(synPos, 3));
      const synapses = new THREE.Points(synGeo, new THREE.PointsMaterial({ color: '#fef08a', map: bokehTex, size: 0.12, transparent: true, opacity: 0.82, blending: THREE.AdditiveBlending, depthWrite: false }));
      brainGroup.add(brainGlow, synapses);

      // 2. Brushed-Gold Equatorial VR Horizon Ring
      const vrRingGroup = new THREE.Group();
      vrRingGroup.rotation.set(Math.PI / 2.25, 0.24, 0);
      vrRingGroup.add(
        new THREE.Mesh(new THREE.TorusGeometry(1.62, 0.068, 16, 96), goldMat),
        new THREE.Mesh(new THREE.TorusGeometry(1.42, 0.022, 12, 96), titaniumMat)
      );

      // 3. Faceted Translucent Sapphire Cyber Shield Dome
      const shieldGeo = new THREE.IcosahedronGeometry(2.35, 2);
      const shieldShell = new THREE.Mesh(shieldGeo, new THREE.MeshPhysicalMaterial({ color: '#38bdf8', emissive: '#1d4ed8', emissiveIntensity: 0.42, roughness: 0.08, transparent: true, opacity: 0.20, side: THREE.DoubleSide, depthWrite: false }));
      const shieldEdges = new THREE.LineSegments(new THREE.EdgesGeometry(shieldGeo), new THREE.LineBasicMaterial({ color: '#7dd3fc', transparent: true, opacity: 0.56 }));

      g.add(brainGroup, vrRingGroup, shieldShell, shieldEdges);

      let shieldActive = false;
      demoTriggers[7] = () => {
        shieldActive = !shieldActive;
        shieldShell.material.opacity = shieldActive ? 0.42 : 0.20;
        shieldShell.material.emissiveIntensity = shieldActive ? 1.15 : 0.42;
        shieldEdges.material.opacity = shieldActive ? 0.96 : 0.56;
        return {
          status: shieldActive ? 'Zero-Trust Cyber Shield Engaged — Identity & Biometrics Encrypted!' : 'Cyber Shield Returned to Passive Monitoring.',
          nextLabel: shieldActive ? 'Passive Shield Mode' : 'Engage Cyber Security Shield',
          telemetry: shieldActive ? 'SHIELD · ZERO-TRUST LOCK' : 'CONVERGENCE · VR + AI + CYBER'
        };
      };

      stationUpdaters[7] = (t) => {
        brainGroup.position.y = Math.sin(t * 1.1) * 0.06;
        synapses.rotation.y = t * 0.35;
        vrRingGroup.rotation.z = t * (shieldActive ? 0.65 : 0.22);
        shieldShell.rotation.y = t * (shieldActive ? 0.48 : 0.14);
        shieldEdges.rotation.y = shieldShell.rotation.y;
      };
    }

    // --- STATION 09: CENTERED 3D ARCHITECTURAL GOLD BALANCE SCALE ---
    {
      const g = makeStationRoot(8, true);
      const scale = new THREE.Group();
      scale.scale.setScalar(0.78);
      scale.position.y = -0.35;

      // Obsidian & gold fluted central monument pillar + base
      const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.22, 3.6, 8), obsidianMat);
      const collarTop = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.24, 0.28, 8), goldMat); collarTop.position.y = 1.6;
      const baseFoot = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.62, 0.32, 8), goldMat); baseFoot.position.y = -1.78;
      const fulcrum = new THREE.Mesh(new THREE.SphereGeometry(0.22, 24, 24), goldMat); fulcrum.position.y = 1.48;

      // Pivoting beveled gold crossbar + Left Crystal Pan (Pros) + Right Obsidian/Crimson Pan (Cons)
      const beamPivot = new THREE.Group();
      beamPivot.position.y = 1.48;
      const beam = new THREE.Mesh(new THREE.BoxGeometry(3.85, 0.18, 0.22), goldMat);
      const beamInlay = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.08, 0.24), obsidianMat);
      beamPivot.add(beam, beamInlay);

      function buildPan(xPos, isPros) {
        const panGroup = new THREE.Group();
        panGroup.position.set(xPos, 0, 0);
        // 3 fine suspension rods down to saucer
        for (let k = 0; k < 3; k++) {
          const a = (k / 3) * Math.PI * 2;
          const rod = new THREE.Mesh(
            new THREE.TubeGeometry(new THREE.CatmullRomCurve3([
              new THREE.Vector3(0, -0.05, 0),
              new THREE.Vector3(Math.cos(a) * 0.62, -1.72, Math.sin(a) * 0.62)
            ]), 4, 0.015, 6, false),
            goldMat
          );
          panGroup.add(rod);
        }
        const saucer = new THREE.Mesh(new THREE.CylinderGeometry(0.76, 0.56, 0.14, 32), goldMat);
        saucer.position.y = -1.76;
        panGroup.add(saucer);

        if (isPros) {
          // 5 glowing golden quartz crystal spires (Advantages!)
          const cMat = new THREE.MeshPhysicalMaterial({ color: '#fde68a', emissive: '#d97706', emissiveIntensity: 0.72, roughness: 0.08, clearcoat: 1.0, transparent: true, opacity: 0.9 });
          [[0, 0, 0.18, 0.88, 0], [-0.28, 0.12, 0.12, 0.56, 0.2], [0.26, -0.1, 0.13, 0.62, -0.22], [-0.14, -0.24, 0.11, 0.44, -0.16], [0.18, 0.22, 0.11, 0.48, 0.18]].forEach(([cx, cz, r, h, tilt]) => {
            const spire = new THREE.Mesh(new THREE.ConeGeometry(r, h, 6), cMat);
            spire.position.set(cx, -1.7 + h * 0.48, cz); spire.rotation.z = tilt; panGroup.add(spire);
          });
        } else {
          // Obsidian monolith weights + crimson dodecahedrons (Disadvantages!)
          const m1 = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.66, 0.32), obsidianMat); m1.position.set(-0.18, -1.36, -0.12);
          const m2 = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.48, 0.28), obsidianMat); m2.position.set(0.22, -1.45, -0.14);
          const r1 = new THREE.Mesh(new THREE.DodecahedronGeometry(0.24, 0), new THREE.MeshPhysicalMaterial({ color: '#b91c1c', emissive: '#7f1d1d', emissiveIntensity: 0.5, metalness: 0.55, roughness: 0.24 })); r1.position.set(0.18, -1.48, 0.24);
          const r2 = new THREE.Mesh(new THREE.DodecahedronGeometry(0.16, 0), new THREE.MeshPhysicalMaterial({ color: '#ef4444', emissive: '#991b1b', emissiveIntensity: 0.45, metalness: 0.5, roughness: 0.25 })); r2.position.set(-0.18, -1.55, 0.26);
          panGroup.add(m1, m2, r1, r2);
        }
        return panGroup;
      }

      const leftPan = buildPan(-1.72, true);
      const rightPan = buildPan(1.72, false);
      beamPivot.add(leftPan, rightPan);
      scale.add(pillar, collarTop, baseFoot, fulcrum, beamPivot);
      g.add(scale);

      stationUpdaters[8] = (t) => {
        const tilt = Math.sin(t * 1.1) * 0.055;
        beamPivot.rotation.z = tilt;
        // Keep both suspended pans perfectly vertical under gravity!
        leftPan.rotation.z = -tilt;
        rightPan.rotation.z = -tilt;
      };
    }

    // --- STATION 10: 3D DOMED FUTURISTIC GLASS METROPOLIS ---
    {
      const g = makeStationRoot(9);
      const city = new THREE.Group();
      city.position.y = -0.95;

      const baseDisk = new THREE.Mesh(new THREE.CylinderGeometry(2.75, 2.9, 0.2, 64), obsidianMat);
      const baseRing = new THREE.Mesh(new THREE.TorusGeometry(2.76, 0.032, 14, 80), goldMat);
      baseRing.rotation.x = Math.PI / 2; baseRing.position.y = 0.1;
      city.add(baseDisk, baseRing);

      const towerMat = new THREE.MeshPhysicalMaterial({ color: '#141c2c', map: cityWinTex, emissive: '#e8b86d', emissiveMap: cityWinTex, emissiveIntensity: 0.72, metalness: 0.85, roughness: 0.2 });
      const towerSpecs = [
        [0, 0, 0.54, 2.35], [-0.95, 0.35, 0.42, 1.85], [0.95, -0.25, 0.44, 2.05],
        [-1.55, -0.55, 0.34, 1.35], [1.45, 0.75, 0.36, 1.48], [0.22, -1.2, 0.38, 1.62],
        [-0.55, 1.25, 0.34, 1.22], [1.58, -0.88, 0.32, 1.02], [-1.18, -1.15, 0.3, 1.12], [0.65, 1.35, 0.32, 1.15]
      ];
      towerSpecs.forEach(([x, z, w, h]) => {
        const tm = new THREE.Mesh(new THREE.CylinderGeometry(w * 0.38, w * 0.62, h, 6), towerMat);
        tm.position.set(x, h / 2 + 0.1, z);
        const cap = new THREE.Mesh(new THREE.CylinderGeometry(w * 0.42, w * 0.42, 0.06, 6), goldMat);
        cap.position.set(x, h + 0.12, z);
        city.add(tm, cap);
      });

      // Curved glowing skybridge arcs between towers + flying light pods
      const bridges = [
        new THREE.CatmullRomCurve3([new THREE.Vector3(-0.95, 1.4, 0.35), new THREE.Vector3(-0.4, 1.65, 0.15), new THREE.Vector3(0, 1.8, 0)]),
        new THREE.CatmullRomCurve3([new THREE.Vector3(0, 1.5, 0), new THREE.Vector3(0.5, 1.58, -0.15), new THREE.Vector3(0.95, 1.68, -0.25)]),
        new THREE.CatmullRomCurve3([new THREE.Vector3(-1.45, 1.0, -0.45), new THREE.Vector3(-0.6, 1.2, -0.85), new THREE.Vector3(0.22, 1.25, -1.2)])
      ];
      const pods = [];
      bridges.forEach((crv) => {
        city.add(new THREE.Mesh(new THREE.TubeGeometry(crv, 18, 0.018, 6, false), cyanGlowMat));
        const pod = new THREE.Mesh(new THREE.SphereGeometry(0.06, 10, 10), amberGlowMat);
        city.add(pod); pods.push({ mesh: pod, curve: crv });
      });

      // Clean luminous golden-sapphire geodesic wireframe lattice enclosing the city cleanly
      const domeGeo = new THREE.SphereGeometry(2.74, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2);
      const domeRim = new THREE.Mesh(new THREE.TorusGeometry(2.74, 0.02, 12, 80), cyanGlowMat);
      domeRim.rotation.x = Math.PI / 2; domeRim.position.y = 0.12;
      city.add(
        domeRim,
        new THREE.LineSegments(new THREE.EdgesGeometry(domeGeo), new THREE.LineBasicMaterial({ color: '#fde68a', transparent: true, opacity: 0.36 }))
      );

      // Warm horizon sun floating behind the dome
      const sun = new THREE.Mesh(new THREE.SphereGeometry(0.45, 28, 28), amberGlowMat); sun.position.set(1.6, 3.05, -2.2);
      const sunHalo = new THREE.Sprite(new THREE.SpriteMaterial({ map: bokehTex, color: '#fde68a', transparent: true, opacity: 0.65, blending: THREE.AdditiveBlending, depthWrite: false }));
      sunHalo.scale.set(2.9, 2.9, 1); sunHalo.position.copy(sun.position);
      city.add(sun, sunHalo);
      g.add(city);

      stationUpdaters[9] = (t) => {
        city.rotation.y = t * 0.14;
        pods.forEach((p, i) => { p.mesh.position.copy(p.curve.getPointAt((t * 0.28 + i * 0.33) % 1)); });
      };
    }

    // --- STATION 11: CENTERED 3D TOTAL SOLAR ECLIPSE SOVEREIGN PORTAL ---
    {
      const g = makeStationRoot(10, true);
      const eclipseSphere = new THREE.Mesh(new THREE.SphereGeometry(2.02, 56, 56), new THREE.MeshBasicMaterial({ color: '#030408' }));
      const coronaGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: bokehTex, color: '#f5b856', transparent: true, opacity: 0.92, blending: THREE.AdditiveBlending, depthWrite: false }));
      coronaGlow.scale.set(7.6, 7.6, 1); coronaGlow.position.z = -0.3;

      const ringOuter = new THREE.Mesh(new THREE.TorusGeometry(3.45, 0.062, 24, 128), goldMat);
      const ringMid = new THREE.Mesh(new THREE.TorusGeometry(2.92, 0.04, 20, 110), titaniumMat);
      const ringInner = new THREE.Mesh(new THREE.TorusGeometry(2.38, 0.028, 18, 96), cyanGlowMat);
      const flare = new THREE.Sprite(new THREE.SpriteMaterial({ map: flareTex, color: '#ffe5a3', transparent: true, opacity: 0.52, blending: THREE.AdditiveBlending, depthWrite: false }));
      flare.scale.set(11.6, 1.1, 1); flare.position.z = 0.4;

      const embers = createCurveStream([
        new THREE.Vector3(-3.1, -1.6, 0.2), new THREE.Vector3(0, 2.8, -0.3),
        new THREE.Vector3(3.1, -0.4, 0.2), new THREE.Vector3(0, -2.6, -0.2)
      ], 90, '#fde68a', bokehTex, 0.14, 0.62, 0.85, 0.045);

      g.add(coronaGlow, eclipseSphere, ringOuter, ringMid, ringInner, flare, embers.pts);

      stationUpdaters[10] = (t) => {
        ringOuter.rotation.z = t * 0.14;
        ringMid.rotation.z = -t * 0.22; ringMid.rotation.x = Math.sin(t * 0.38) * 0.14;
        ringInner.rotation.z = t * 0.34;
        coronaGlow.scale.setScalar(7.4 + Math.sin(t * 1.45) * 0.45);
        flare.scale.x = 11.2 + Math.sin(t * 1.3) * 0.7;
        embers.update(t);
      };
    }

    // =========================================================
    // 4. CONTINUOUS SPLINE FLIGHT, DRAG 360° & 60FPS LOOP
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
      if (e.target.closest('button, a, .teleprompter-dock, .hud-pill, .glass-dock, .pure-cover-title')) return;
      if (e.button !== 0) return;
      isDragging = true; lastX = e.clientX; lastY = e.clientY;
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

      const deltaT = targetFlightT - flightT;
      flightT += deltaT * 0.085;
      const clampedT = Math.max(0, Math.min(1, flightT));

      camCurve.getPointAt(clampedT, tmpCam);
      lookCurve.getPointAt(clampedT, tmpLook);

      const vx = tmpCam.x - prevCamX;
      prevCamX = tmpCam.x;
      bankRoll += (Math.max(-0.075, Math.min(0.075, -vx * 0.22)) - bankRoll) * 0.08;

      camera.position.set(
        tmpCam.x + mouse.sx * 1.0,
        tmpCam.y - mouse.sy * 0.58 + (isMobile ? -0.35 : 0),
        tmpCam.z + (isMobile ? 2.5 : 0)
      );
      camera.lookAt(tmpLook.x, tmpLook.y + (isMobile ? -0.45 : 0), tmpLook.z);
      camera.rotation.z += bankRoll;

      rigKey.position.set(camera.position.x + 6, camera.position.y + 8, camera.position.z + 5);
      rigRim.position.set(camera.position.x - 8, camera.position.y + 2, camera.position.z - 4);
      rigGold.position.set(camera.position.x + 7, camera.position.y - 4, camera.position.z - 6);

      // Fly the radiant Hero Star along the elevated golden filament ABOVE every station!
      const leadT = Math.max(0, Math.min(1, clampedT + Math.sign(deltaT) * Math.min(0.032, Math.abs(deltaT) * 0.62)));
      starCurve.getPointAt(leadT, tmpStar);
      heroStar.position.lerp(new THREE.Vector3(
        tmpStar.x + Math.sin(t * 1.3) * 0.12,
        tmpStar.y + Math.cos(t * 1.7) * 0.1,
        tmpStar.z
      ), 0.15);
      starFlare.material.color.lerp(targetStarColor, 0.06);
      starRingA.rotation.x = t * 1.5; starRingA.rotation.y = t * 0.9;
      starRingB.rotation.z = -t * 1.85; starCore.rotation.y = t * 1.6;
      const pulseS = 1.95 + Math.sin(t * 3.0) * 0.22 + Math.min(0.65, Math.abs(deltaT) * 6);
      starFlare.scale.set(pulseS, pulseS, 1);

      for (let i = TRAIL_N - 1; i > 0; i--) {
        trailHistory[i].lerp(trailHistory[i - 1], 0.56);
        trailNodes[i].position.copy(trailHistory[i]);
      }
      trailHistory[0].copy(heroStar.position);
      trailNodes[0].position.copy(heroStar.position);

      if (!isDragging) autoSpinY += (currentStation === 2 || currentStation === 3) ? 0.004 : 0.002;
      const activeFloat = clampedT * (NUM_STATIONS - 1);

      for (let i = 0; i < NUM_STATIONS; i++) {
        const dist = Math.abs(i - activeFloat);
        const anchor = stationRoots[i];
        anchor.visible = dist < 1.18;
        if (!anchor.visible) continue;

        if (i === 0 && coverPlanes[0]) {
          coverPlanes[0].mat.opacity = Math.max(0, Math.min(1, 1.0 - Math.max(0, dist - 0.18) * 1.25));
        }

        const spinner = stationSpinners[i];
        if (spinner) {
          const isCentered = anchor.userData.centered;
          const swayOnly = anchor.userData.swayOnly;
          anchor.position.set(
            stationCenters[i].x + (isCentered ? 0 : (isMobile ? 0 : (i === 3 ? 2.95 : 3.28))),
            stationCenters[i].y + (isMobile ? 1.55 : 0),
            stationCenters[i].z
          );
          spinner.scale.setScalar(isMobile ? (i === 8 ? 0.55 : 0.6) : 1.0);

          if (i === currentStation) {
            if (swayOnly) {
              spinner.rotation.y = dragY + Math.sin(t * 0.45) * 0.14 + mouse.sx * 0.2;
            } else {
              spinner.rotation.y = dragY + (isCentered ? 0 : autoSpinY * (i === 2 || i === 3 ? 0.85 : 0.35)) + mouse.sx * 0.26;
            }
            spinner.rotation.x = dragX + mouse.sy * 0.14;
          }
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
        dragTargetX = 0; dragTargetY = 0;
        if (starColorHex) targetStarColor.set(starColorHex);
      },
      setExploded(val) {
        vrExploded = Boolean(val);
        if (onDemoFeedback) {
          onDemoFeedback({
            exploded: vrExploded,
            status: vrExploded ? 'Exploded View Active — 6 Optical, Silicon & Acoustic Layers Revealed!' : 'Headset Assembled — Single Precision Unibody Chassis.',
            nextLabel: vrExploded ? 'Assemble 3D Headset' : 'Explode 3D Layers'
          });
        }
      },
      resetExplodeImmediate() {
        vrExploded = false; vrExplodeCur = 0.0;
        for (let i = 0; i < vrLayerProg.length; i++) vrLayerProg[i] = 0;
      },
      focusOrb(idx) {
        orbFocusIdx = Math.max(0, Math.min(3, idx));
        const meta = [
          { status: 'Showing Complete Reality Spectrum: VR · AR · MR.', tele: 'SPECTRUM · VR / AR / MR', next: 'Focus Orb: VR → AR → MR' },
          { status: 'VR Focus — Enclosed Digital Galaxy, Separated From Physical Reality.', tele: 'FOCUS · VIRTUAL REALITY', next: 'Focus Orb: AR' },
          { status: 'AR Focus — Holographic Hex Layers Floating Over Your Real Room.', tele: 'FOCUS · AUGMENTED REALITY', next: 'Focus Orb: MR' },
          { status: 'MR Focus — Physical & Digital Rings Fused & Interacting Together!', tele: 'FOCUS · MIXED REALITY', next: 'Show All 3 Orbs' }
        ][orbFocusIdx];
        if (onDemoFeedback && meta) onDemoFeedback({ focusIdx: orbFocusIdx, status: meta.status, telemetry: meta.tele, nextLabel: meta.next });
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
