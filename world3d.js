/* =========================================================
   VR ODYSSEY — CONTINUOUS 3D CINEMA FLIGHT UNIVERSE
   Combines ALL 11 exact photorealistic 3D world artworks
   inside one unbroken WebGL spline corridor — with subtle
   3D depth parallax, matched non-intrusive 3D VFX, real-time
   rotatable 3D hero hardware (1968 Damocles + Exploded VR
   Headset), an elevated glowing trajectory rail, and a
   radiant flying Hero Star moving station to station!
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
    g.addColorStop(0.55, 'rgba(255,216,155,0.22)');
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
      const grad = ctx.createLinearGradient(-120, 0, 120, 0);
      grad.addColorStop(0.0, 'rgba(255,255,255,0)');
      grad.addColorStop(0.46, 'rgba(255,246,220,0.58)');
      grad.addColorStop(0.5, 'rgba(255,255,255,1)');
      grad.addColorStop(0.54, 'rgba(255,246,220,0.58)');
      grad.addColorStop(1.0, 'rgba(255,255,255,0)');
      ctx.fillStyle = grad;
      ctx.fillRect(-120, -4, 240, 8);
      ctx.rotate(Math.PI / 2);
    }
    ctx.restore();
    return new THREE.CanvasTexture(c);
  }

  function createEdgeFeatherMask(strength = 0.09) {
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
    gx.addColorStop(0.32, 'rgba(245,208,138,0.14)');
    gx.addColorStop(0.5, 'rgba(255,244,218,0.72)');
    gx.addColorStop(0.68, 'rgba(245,208,138,0.14)');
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
    for (let deg = 0; deg < 85; deg++) {
      const a0 = (deg * Math.PI) / 180;
      const a1 = ((deg + 1.5) * Math.PI) / 180;
      const alpha = Math.pow(1 - deg / 85, 2.1) * 0.58;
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
    ctx.fillStyle = '#140c02'; ctx.textAlign = 'center';
    ctx.font = 'bold 28px Georgia, serif'; ctx.fillText('THE SWORD OF DAMOCLES — 1968', 256, 54);
    ctx.font = 'bold 16px Consolas, monospace'; ctx.fillText('FIRST HEAD-MOUNTED VR DISPLAY', 256, 84);
    ctx.font = 'bold 14px Consolas, monospace'; ctx.fillText('IVAN SUTHERLAND & BOB SPROULL', 256, 108);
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
    envScene.background = new THREE.Color('#040711');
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
      m.position.set(...p.pos);
      m.rotation.set(...p.rot);
      envScene.add(m);
    });
    const rt = pmrem.fromScene(envScene, 0.04);
    pmrem.dispose();
    return rt.texture;
  }

  function createCurveStream(points3D, count, colorHex, bokehTex, size = 0.16, opacity = 0.65, jitter = 0.28, speed = 0.07) {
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
    renderer.toneMappingExposure = 1.12;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#03050b');
    scene.fog = new THREE.FogExp2('#03050b', 0.014);

    const envTex = buildStudioEnvMap(renderer);
    if (envTex) scene.environment = envTex;

    const camera = new THREE.PerspectiveCamera(46, window.innerWidth / window.innerHeight, 0.1, 300);

    // Pre-build reusable studio textures
    const bokehTex = createBokehTexture();
    const starFlareTex = createStarFlareTexture();
    const flareTex = createFlareTexture();
    const radarTex = createRadarTexture();
    const fresnelTex = createFresnelTexture();
    const knitTex = createKnitTexture();
    const walnutTex = createWoodTexture('#5e3b24', '#261409', 2);
    const birchTex = createWoodTexture('#c79663', '#7a4f28', 3);
    const plaqueTex = createPlaqueTexture();
    const crtWireTex = createCrtWireframeTexture();
    const beamTex = createBeamTexture();
    const edgeFeatherMask = createEdgeFeatherMask(0.08);
    const softCoverMask = createEdgeFeatherMask(0.025);

    const texLoader = new THREE.TextureLoader();

    // Camera-attached 3-point cinema lighting for the 3D hardware models
    scene.add(new THREE.AmbientLight('#dbeafe', 0.62));
    const rigKey = new THREE.DirectionalLight('#fff6e8', 2.6);
    const rigRim = new THREE.PointLight('#60a5fa', 3.4, 48);
    const rigGold = new THREE.PointLight('#f5c068', 2.6, 44);
    scene.add(rigKey, rigRim, rigGold);

    const goldMat = new THREE.MeshPhysicalMaterial({ color: '#ecc06f', emissive: '#5c3c0d', emissiveIntensity: 0.28, metalness: 0.95, roughness: 0.18, clearcoat: 0.35, envMapIntensity: 2.2 });
    const copperMat = new THREE.MeshPhysicalMaterial({ color: '#cc8049', metalness: 0.92, roughness: 0.24, envMapIntensity: 1.9 });
    const titaniumMat = new THREE.MeshPhysicalMaterial({ color: '#d5dde7', metalness: 0.93, roughness: 0.2, clearcoat: 0.38, envMapIntensity: 2.15 });
    const obsidianMat = new THREE.MeshPhysicalMaterial({ color: '#101521', metalness: 0.78, roughness: 0.26, clearcoat: 0.68, envMapIntensity: 1.8 });
    const cyanGlowMat = new THREE.MeshPhysicalMaterial({ color: '#7dd3fc', emissive: '#38bdf8', emissiveIntensity: 1.55, metalness: 0.18, roughness: 0.14 });
    const amberGlowMat = new THREE.MeshPhysicalMaterial({ color: '#fde68a', emissive: '#f59e0b', emissiveIntensity: 1.45, metalness: 0.22, roughness: 0.15 });

    // =========================================================
    // 1. CONTINUOUS 11-STATION FLIGHT CORRIDOR & STAR RAIL LINE
    // =========================================================
    const NUM_STATIONS = stations.length;
    const STEP_Z = 34;
    const stationCenters = [];
    const camWaypoints = [];
    const lookWaypoints = [];
    const starWaypoints = [];

    for (let i = 0; i < NUM_STATIONS; i++) {
      const cx = Math.sin(i * 0.78) * 6.0;
      const cy = Math.cos(i * 0.65) * 1.6;
      const cz = -i * STEP_Z;
      stationCenters.push(new THREE.Vector3(cx, cy, cz));
      camWaypoints.push(new THREE.Vector3(cx, cy + 0.08, cz + 11.4));
      lookWaypoints.push(new THREE.Vector3(cx, cy, cz));
      // Elevated luminous Star Rail floating gracefully ABOVE every station!
      starWaypoints.push(new THREE.Vector3(cx + (i === 0 ? 1.8 : 0.4), cy + 3.45, cz + 1.0));
    }

    const camCurve = new THREE.CatmullRomCurve3(camWaypoints);
    const lookCurve = new THREE.CatmullRomCurve3(lookWaypoints);
    const starCurve = new THREE.CatmullRomCurve3(starWaypoints);

    // Glowing golden flight trajectory rail threading ABOVE all 11 stations
    scene.add(new THREE.Mesh(
      new THREE.TubeGeometry(starCurve, 300, 0.025, 8, false),
      new THREE.MeshBasicMaterial({ color: '#f5d08a', transparent: true, opacity: 0.42, blending: THREE.AdditiveBlending, depthWrite: false })
    ));
    scene.add(new THREE.Mesh(
      new THREE.TubeGeometry(starCurve, 260, 0.07, 8, false),
      new THREE.MeshBasicMaterial({ color: '#60a5fa', transparent: true, opacity: 0.14, blending: THREE.AdditiveBlending, depthWrite: false })
    ));

    // Constellation stop diamonds along the elevated star rail
    const nodeGeo = new THREE.OctahedronGeometry(0.14, 0);
    starWaypoints.forEach((wp) => {
      const node = new THREE.Mesh(nodeGeo, amberGlowMat);
      node.position.copy(wp);
      scene.add(node);
      const nodeHalo = new THREE.Sprite(new THREE.SpriteMaterial({
        map: bokehTex, color: '#fde68a', transparent: true, opacity: 0.5, blending: THREE.AdditiveBlending, depthWrite: false
      }));
      nodeHalo.scale.set(0.75, 0.75, 1);
      nodeHalo.position.copy(wp);
      scene.add(nodeHalo);
    });

    // Deep cosmic bokeh starfield spanning the entire flight corridor
    const STAR_COUNT = 1200;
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
      size: 0.24, map: bokehTex, vertexColors: true, transparent: true, opacity: 0.65, blending: THREE.AdditiveBlending, depthWrite: false
    })));

    // =========================================================
    // 2. THE FLYING HERO STAR BEACON (Moves above along the line!)
    // =========================================================
    const heroStar = new THREE.Group();
    const starCore = new THREE.Mesh(new THREE.OctahedronGeometry(0.22, 1), new THREE.MeshBasicMaterial({ color: '#fffdf2' }));
    const starRingA = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.02, 14, 56), goldMat);
    const starRingB = new THREE.Mesh(new THREE.TorusGeometry(0.56, 0.013, 14, 56), cyanGlowMat);
    starRingB.rotation.x = Math.PI / 2.2;
    const starFlare = new THREE.Sprite(new THREE.SpriteMaterial({
      map: starFlareTex, color: '#ffe6a8', transparent: true, opacity: 0.96, blending: THREE.AdditiveBlending, depthWrite: false
    }));
    starFlare.scale.set(2.35, 2.35, 1);
    heroStar.add(starCore, starRingA, starRingB, starFlare);
    scene.add(heroStar);

    const TRAIL_N = 30;
    const trailNodes = [];
    for (let i = 0; i < TRAIL_N; i++) {
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({
        map: bokehTex, color: i % 2 === 0 ? '#fde68a' : '#7dd3fc',
        transparent: true, opacity: (1 - i / TRAIL_N) * 0.6, blending: THREE.AdditiveBlending, depthWrite: false
      }));
      const sz = (1 - i / TRAIL_N) * 0.7 + 0.08;
      sp.scale.set(sz, sz, 1);
      sp.position.copy(starWaypoints[0]);
      scene.add(sp);
      trailNodes.push(sp);
    }
    const trailHistory = Array.from({ length: TRAIL_N }, () => starWaypoints[0].clone());

    // =========================================================
    // 3. BUILD ALL 11 MATCHED 3D ARTWORK STAGES + BESPOKE 3D VFX
    // =========================================================
    const stationRoots = [];
    const stagePlanes = [];
    const stageMats = [];
    const hardwareGroups = {};
    const stationUpdaters = [];
    const demoTriggers = {};

    // Full-frame 16:9 cinema plane positioned inside the 3D world with subtle curved 3D parallax!
    const stageGeo = new THREE.PlaneGeometry(19.6, 11.025, 1, 1);

    for (let i = 0; i < NUM_STATIONS; i++) {
      const anchor = new THREE.Group();
      anchor.position.copy(stationCenters[i]);
      scene.add(anchor);
      stationRoots[i] = anchor;

      // Exact matching photorealistic cinema world artwork for this station!
      const tex = setSRGB(texLoader.load(stations[i].img));
      const isCover = (i === 0);
      const isHardwareHeroDefault = (i === 3); // Station 04 shows live exploded 3D headset by default!
      const mat = new THREE.MeshBasicMaterial({
        map: tex,
        alphaMap: isCover ? softCoverMask : edgeFeatherMask,
        transparent: true,
        opacity: isHardwareHeroDefault ? 0.0 : 1.0,
        depthWrite: false
      });
      const plane = new THREE.Mesh(stageGeo, mat);
      plane.position.set(0, 0, -0.55);
      anchor.add(plane);
      stagePlanes[i] = plane;
      stageMats[i] = mat;
    }

    // --- STATION 01 VFX (Mars Astronaut Cover — subtle 3D dust & sky halo glint!) ---
    {
      const g = stationRoots[0];
      const marsDust = createCurveStream([
        new THREE.Vector3(-5.8, -2.5, 1.4),
        new THREE.Vector3(-0.5, -1.0, 2.0),
        new THREE.Vector3(5.2, -1.6, 1.2),
        new THREE.Vector3(2.2, 1.2, 0.8),
        new THREE.Vector3(-3.5, 0.4, 1.1)
      ], 140, '#F5B882', bokehTex, 0.16, 0.62, 1.2, 0.045);
      g.add(marsDust.pts);
      stationUpdaters[0] = (t) => {
        marsDust.update(t);
      };
    }

    // --- STATION 02 VFX (Golden VR Portal — golden sparks streaming out of portal!) ---
    {
      const g = stationRoots[1];
      const portalDust = createCurveStream([
        new THREE.Vector3(3.1, 0.0, 0.6),
        new THREE.Vector3(4.6, 1.4, 1.2),
        new THREE.Vector3(2.8, 2.1, 0.8),
        new THREE.Vector3(1.1, 0.5, 1.3),
        new THREE.Vector3(2.5, -1.6, 0.9)
      ], 110, '#FDE68A', bokehTex, 0.18, 0.66, 0.6, 0.075);
      g.add(portalDust.pts);
      stationUpdaters[1] = (t) => portalDust.update(t);
    }

    // --- STATION 03 VFX (1962–1987 Museum Display + Toggleable Live 3D Sword of Damocles!) ---
    {
      const g = stationRoots[2];
      const museumDust = createCurveStream([
        new THREE.Vector3(0.4, -0.8, 0.8),
        new THREE.Vector3(3.2, 2.2, 0.9),
        new THREE.Vector3(6.2, 0.4, 0.7),
        new THREE.Vector3(2.8, -1.8, 0.8)
      ], 75, '#E8B86D', bokehTex, 0.14, 0.5, 0.75, 0.035);
      g.add(museumDust.pts);

      // Upgraded Live 3D Sword of Damocles (hidden until user clicks toggle button!)
      const damoclesWrap = new THREE.Group();
      damoclesWrap.position.set(3.2, -0.2, 0.35);
      damoclesWrap.visible = false;
      const museum = new THREE.Group();
      damoclesWrap.add(museum);

      const walnutMat = new THREE.MeshPhysicalMaterial({ color: '#6b4730', map: walnutTex, bumpMap: walnutTex, bumpScale: 0.025, metalness: 0.08, roughness: 0.54, clearcoat: 0.28 });
      const birchMat = new THREE.MeshPhysicalMaterial({ color: '#cc9b69', map: birchTex, bumpMap: birchTex, bumpScale: 0.032, metalness: 0.04, roughness: 0.65 });
      const steelMat = new THREE.MeshPhysicalMaterial({ color: '#c4cbd3', metalness: 0.92, roughness: 0.24, envMapIntensity: 2.0 });
      const darkIronMat = new THREE.MeshPhysicalMaterial({ color: '#272c33', metalness: 0.85, roughness: 0.36 });
      const brassMat = new THREE.MeshPhysicalMaterial({ color: '#dab05e', emissive: '#593b0e', emissiveIntensity: 0.18, metalness: 0.94, roughness: 0.2 });
      const leatherMat = new THREE.MeshPhysicalMaterial({ color: '#5c3621', roughness: 0.72 });
      const crtLensMat = new THREE.MeshPhysicalMaterial({ color: '#0e2820', map: crtWireTex, emissive: '#34d399', emissiveMap: crtWireTex, emissiveIntensity: 1.8, roughness: 0.06, clearcoat: 1.0 });

      const pLow = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.26, 2.78), walnutMat); pLow.position.set(0, -1.62, 0.05);
      const pUp = new THREE.Mesh(new THREE.BoxGeometry(2.96, 0.18, 2.56), walnutMat); pUp.position.set(0, -1.40, 0.05);
      const plaque = new THREE.Mesh(new THREE.BoxGeometry(1.78, 0.34, 0.035), new THREE.MeshPhysicalMaterial({ map: plaqueTex, metalness: 0.78, roughness: 0.26 })); plaque.position.set(0, -1.58, 1.44);
      const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.42, 0.62, 32), birchMat); neck.position.set(0, -1.02, -0.02);
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.68, 36, 36), birchMat); head.scale.set(0.86, 1.14, 0.96); head.position.set(0, -0.26, 0.02);
      const jaw = new THREE.Mesh(new THREE.SphereGeometry(0.42, 24, 24), birchMat); jaw.scale.set(0.82, 0.96, 0.92); jaw.position.set(0, -0.68, 0.14);
      const nose = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.34, 16), birchMat); nose.position.set(0, -0.35, 0.68); nose.rotation.x = 0.3;
      const brow = new THREE.Mesh(new THREE.TorusGeometry(0.66, 0.068, 16, 48), leatherMat); brow.rotation.x = Math.PI / 2; brow.scale.set(0.92, 1.04, 1); brow.position.set(0, -0.04, 0.02);
      const crown = new THREE.Mesh(new THREE.TorusGeometry(0.68, 0.062, 16, 40, Math.PI), leatherMat); crown.rotation.y = Math.PI / 2; crown.position.set(0, -0.02, 0.02);
      const bridge = new THREE.Mesh(new THREE.BoxGeometry(1.58, 0.13, 0.18), steelMat); bridge.position.set(0, -0.04, 0.68);
      museum.add(pLow, pUp, plaque, neck, head, jaw, nose, brow, crown, bridge);
      [-1, 1].forEach((side) => {
        const crt = new THREE.Mesh(new THREE.CylinderGeometry(0.23, 0.23, 0.84, 32), steelMat); crt.rotation.z = Math.PI / 2; crt.position.set(side * 0.9, -0.24, 0.66);
        const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.22, 0.08, 24), brassMat); cap.rotation.z = Math.PI / 2; cap.position.set(side * 1.33, -0.24, 0.66);
        const ring = new THREE.Mesh(new THREE.CylinderGeometry(0.148, 0.158, 0.18, 24), darkIronMat); ring.rotation.x = Math.PI / 2; ring.position.set(side * 0.28, -0.24, 0.8);
        const lens = new THREE.Mesh(new THREE.CircleGeometry(0.13, 24), crtLensMat); lens.position.set(side * 0.28, -0.24, 0.892);
        museum.add(crt, cap, ring, lens);
      });
      const boom = new THREE.Group(); boom.position.set(-0.22, 1.0, 0.36); boom.rotation.set(-0.26, -0.18, -0.78);
      [-0.1, 0.1].forEach((oz) => {
        const r = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 2.35, 16), steelMat); r.position.set(0, 1.1, oz);
        const s = new THREE.Mesh(new THREE.CylinderGeometry(0.056, 0.056, 0.56, 18), brassMat); s.position.set(0, 1.25, oz);
        boom.add(r, s);
      });
      const cw = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.44, 24), brassMat); cw.position.set(0, 2.28, 0);
      const frontL = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.052, 0.88, 16), brassMat); frontL.position.set(-0.22, 0.58, 0.5); frontL.rotation.x = -0.28;
      boom.add(cw); museum.add(boom, frontL);
      g.add(damoclesWrap);
      hardwareGroups[2] = damoclesWrap;

      let show3DDamocles = false;
      demoTriggers[2] = () => {
        show3DDamocles = !show3DDamocles;
        damoclesWrap.visible = show3DDamocles;
        stageMats[2].opacity = show3DDamocles ? 0.08 : 1.0;
        return {
          status: show3DDamocles
            ? 'Live 3D 1968 Sword of Damocles Active — Drag 360° to Inspect Twin CRT Lenses!'
            : 'Showing Full 1962–1987 Pioneers Museum Exhibition.',
          nextLabel: show3DDamocles ? 'Return to Pioneers Museum Photo' : 'Switch to Live 3D 1968 Damocles',
          telemetry: show3DDamocles ? 'LIVE 3D · 1968 CRT ACTIVE' : 'ARCHIVE · 1962 → 1987'
        };
      };

      stationUpdaters[2] = (t) => {
        museumDust.update(t);
        if (show3DDamocles) museum.position.y = Math.sin(t * 0.9) * 0.06;
      };
    }

    // --- STATION 04: FLAGSHIP LIVE 6-LAYER EXPLODED 3D VR HEADSET ---
    let vrExploded = false;
    let vrExplodeCur = 0.0;
    const vrLayerProg = [0, 0, 0, 0, 0, 0, 0];
    {
      const g = stationRoots[3];
      const hwWrap = new THREE.Group();
      hwWrap.position.set(3.0, -0.05, 0.65);
      g.add(hwWrap);
      hardwareGroups[3] = hwWrap;

      const poseGroup = new THREE.Group();
      poseGroup.rotation.set(0.24, -0.78, -0.09);
      poseGroup.scale.setScalar(1.06);
      hwWrap.add(poseGroup);

      const knitMat = new THREE.MeshPhysicalMaterial({ color: '#323741', map: knitTex, bumpMap: knitTex, bumpScale: 0.036, metalness: 0.05, roughness: 0.86 });
      const visorGlassMat = new THREE.MeshPhysicalMaterial({ color: '#060c18', metalness: 0.16, roughness: 0.03, clearcoat: 1.0, transparent: true, opacity: 0.78, envMapIntensity: 2.5, side: THREE.DoubleSide });
      const crystalMat = new THREE.MeshPhysicalMaterial({ color: '#bae6fd', emissive: '#2563eb', emissiveIntensity: 0.42, roughness: 0.03, clearcoat: 1.0, transparent: true, opacity: 0.72, envMapIntensity: 3.0 });
      const fresnelMat = new THREE.MeshPhysicalMaterial({ color: '#ffffff', map: fresnelTex, emissive: '#7dd3fc', emissiveMap: fresnelTex, emissiveIntensity: 2.1, roughness: 0.08 });
      const siliconMat = new THREE.MeshPhysicalMaterial({ color: '#0d2b26', metalness: 0.7, roughness: 0.22, clearcoat: 0.82 });
      const irLedMat = new THREE.MeshBasicMaterial({ color: '#a78bfa' });

      const layerVisor = new THREE.Group();
      layerVisor.add(new THREE.Mesh(bendVisorGeo(new THREE.ExtrudeGeometry(makeVisorContour(1.0, 1.0), { depth: 0.05, bevelEnabled: true, bevelThickness: 0.042, bevelSize: 0.034, bevelSegments: 7, curveSegments: 52 }), 0.24), visorGlassMat));
      const visorRim = bendVisorGeo(new THREE.ExtrudeGeometry(makeHollowVisorShape(1.028, 0.944), { depth: 0.12, bevelEnabled: true, bevelThickness: 0.024, bevelSize: 0.022, bevelSegments: 6, curveSegments: 52 }), 0.24);
      visorRim.translate(0, 0, -0.05);
      layerVisor.add(new THREE.Mesh(visorRim, titaniumMat));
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
        chip.position.set(cx, -0.74, -0.24 * cx * cx + 0.06);
        layerFrame.add(chip);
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
        beamMeshes.push(beam);
        layerOptics.add(brl, trm, lns, beam);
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
      const topStrap = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([
        new THREE.Vector3(-1.26, 0.42, -0.15), new THREE.Vector3(-0.62, 1.05, -0.58),
        new THREE.Vector3(0.0, 1.18, -0.66), new THREE.Vector3(0.62, 1.05, -0.58),
        new THREE.Vector3(1.26, 0.42, -0.15)
      ]), 32, 0.075, 12, false), knitMat);
      layerStrap.add(strapBand, topStrap);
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
        vrExplodeCur += (targetEx - vrExplodeCur) * 0.07;
        layersSpec.forEach((sp, i) => {
          vrLayerProg[i] += (targetEx - vrLayerProg[i]) * (vrExploded ? sp.rate : 0.095);
          sp.obj.position.z = sp.as + (sp.ex - sp.as) * vrLayerProg[i];
        });
        layerGyro.scale.setScalar(0.28 + 0.72 * vrLayerProg[1]);
        layerGyro.visible = vrLayerProg[1] > 0.1;
        beamMeshes.forEach((bm) => { bm.scale.set(1, Math.max(0.05, vrExplodeCur), 1); bm.visible = vrExplodeCur > 0.1; });
        poseGroup.position.y = Math.sin(t * 1.1) * 0.07;
        gyroR1.rotation.z = t * 0.56; gyroR2.rotation.y = t * 0.72; gyroR3.rotation.x = -t * 0.48;
      };
    }

    // --- STATION 05 VFX (VR · AR · MR exact glass orbs in world-04.png + Spotlight Halo!) ---
    {
      const g = stationRoots[4];
      const stream = createCurveStream([
        new THREE.Vector3(-0.2, -2.5, 0.5),
        new THREE.Vector3(2.8, -0.4, 0.6),
        new THREE.Vector3(6.2, 2.2, 0.5),
        new THREE.Vector3(3.1, 2.6, 0.7)
      ], 90, '#7DD3FC', bokehTex, 0.16, 0.55, 0.65, 0.055);
      // Soft targeting halo ring lining up with each of the 3 orbs in world-04.png!
      const spotRing = new THREE.Mesh(
        new THREE.TorusGeometry(1.72, 0.036, 16, 64),
        new THREE.MeshBasicMaterial({ color: '#fde68a', transparent: true, opacity: 0.0, blending: THREE.AdditiveBlending, depthWrite: false })
      );
      spotRing.position.z = 0.28;
      g.add(stream.pts, spotRing);

      const orbTargets = [
        { name: 'ALL', x: 0, y: 0, col: '#fde68a', op: 0.0, s: 1.0, status: 'Showing All 3 Realities — VR (Gold Galaxy), AR (Blue Hex), MR (Fused Rings).', tele: 'SPECTRUM · VR / AR / MR' },
        { name: 'VR', x: 0.24, y: -2.42, col: '#fbbf24', op: 0.78, s: 1.08, status: 'VR (Bottom Gold Sphere) — 100% Digital World, Separated From Reality.', tele: 'FOCUS · VIRTUAL REALITY' },
        { name: 'AR', x: 3.35, y: 0.18, col: '#7dd3fc', op: 0.78, s: 0.96, status: 'AR (Center Glass Sphere) — Holographic Layers Over Real Space.', tele: 'FOCUS · AUGMENTED REALITY' },
        { name: 'MR', x: 6.22, y: 2.22, col: '#fde68a', op: 0.78, s: 1.02, status: 'MR (Top Interlocking Sphere) — Physical & Digital Fused Together!', tele: 'FOCUS · MIXED REALITY' }
      ];
      let orbIdx = 0;
      demoTriggers[4] = () => {
        orbIdx = (orbIdx + 1) % orbTargets.length;
        const tgt = orbTargets[orbIdx];
        spotRing.material.color.set(tgt.col);
        return {
          status: tgt.status,
          telemetry: tgt.tele,
          nextLabel: orbIdx === 3 ? 'Show All 3 Orbs' : `Highlight Orb: ${orbTargets[(orbIdx + 1) % orbTargets.length].name}`
        };
      };
      stationUpdaters[4] = (t) => {
        stream.update(t);
        const tgt = orbTargets[orbIdx];
        spotRing.position.lerp(new THREE.Vector3(tgt.x, tgt.y, 0.28), 0.12);
        spotRing.material.opacity += (tgt.op - spotRing.material.opacity) * 0.12;
        spotRing.scale.setScalar(tgt.s + Math.sin(t * 2.5) * 0.04);
      };
    }

    // --- STATION 06 VFX (Heart + Mayan Pyramid + Orbital Flight Ring in world-05.png!) ---
    {
      const g = stationRoots[5];
      const heartRing = new THREE.Mesh(
        new THREE.TorusGeometry(2.05, 0.025, 16, 80),
        new THREE.MeshBasicMaterial({ color: '#5eead4', transparent: true, opacity: 0.36, blending: THREE.AdditiveBlending, depthWrite: false })
      );
      heartRing.position.set(4.02, -0.25, 0.28);
      const embers = createCurveStream([
        new THREE.Vector3(1.2, -2.0, 0.45),
        new THREE.Vector3(3.8, 1.8, 0.5),
        new THREE.Vector3(6.8, -0.4, 0.45),
        new THREE.Vector3(3.5, -2.1, 0.45)
      ], 75, '#5EEAD4', bokehTex, 0.15, 0.52, 0.65, 0.055);
      g.add(heartRing, embers.pts);

      let pulseBoost = false;
      demoTriggers[5] = () => {
        pulseBoost = !pulseBoost;
        return {
          status: pulseBoost ? 'Surgical Heartbeat Telemetry Active — 72 BPM Real-Time Sync!' : 'Telemetry Returned to Calm Rehearsal Mode.',
          nextLabel: pulseBoost ? 'Calm Rehearsal Mode' : 'Run Surgical Pulse Telemetry',
          telemetry: pulseBoost ? 'VITALS · 72 BPM LOCKED' : 'SIMULATION · ZERO RISK LAB'
        };
      };
      stationUpdaters[5] = (t) => {
        embers.update(t);
        const beat = pulseBoost ? Math.pow(Math.abs(Math.sin(t * 3.8)), 4) * 0.16 : Math.sin(t * 1.4) * 0.04;
        heartRing.scale.setScalar(1.0 + beat);
        heartRing.material.opacity = pulseBoost ? (0.45 + beat * 2.5) : 0.3;
      };
    }

    // --- STATION 07 VFX (Army Terrain + Hex Cyber Shield Table in world-06.png!) ---
    {
      const g = stationRoots[6];
      const sweepDisc = new THREE.Mesh(
        new THREE.PlaneGeometry(6.8, 6.8),
        new THREE.MeshBasicMaterial({ map: radarTex, transparent: true, opacity: 0.34, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide })
      );
      sweepDisc.position.set(3.2, -1.25, 0.32);
      sweepDisc.rotation.x = Math.PI / 2.28;
      g.add(sweepDisc);

      let alertMode = false;
      demoTriggers[6] = () => {
        alertMode = !alertMode;
        sweepDisc.material.opacity = alertMode ? 0.68 : 0.34;
        return {
          status: alertMode ? 'Tactical Threat Sweep Engaged — Hex Shield Deflecting Intrusion!' : 'Command Table Returned to Standard Patrol Scan.',
          nextLabel: alertMode ? 'Stand Down Patrol Scan' : 'Trigger Radar Threat Sweep',
          telemetry: alertMode ? 'ALERT · BREACH ISOLATED' : 'COMMAND · TACTICAL GRID'
        };
      };
      stationUpdaters[6] = (t) => {
        sweepDisc.rotation.z = -t * (alertMode ? 2.8 : 1.0);
      };
    }

    // --- STATION 08 VFX (Golden AI Brain + VR Ring + Hex Cyber Shield in world-07.png!) ---
    {
      const g = stationRoots[7];
      const shieldRim = new THREE.Mesh(
        new THREE.TorusGeometry(4.05, 0.028, 18, 110),
        new THREE.MeshBasicMaterial({ color: '#7dd3fc', transparent: true, opacity: 0.25, blending: THREE.AdditiveBlending, depthWrite: false })
      );
      shieldRim.position.set(3.18, -0.05, 0.25);
      const neuralSparks = createCurveStream([
        new THREE.Vector3(0.4, 0.6, 0.45),
        new THREE.Vector3(3.3, 2.2, 0.6),
        new THREE.Vector3(6.2, -0.4, 0.45),
        new THREE.Vector3(3.3, -2.0, 0.6)
      ], 105, '#FDE68A', bokehTex, 0.16, 0.62, 0.55, 0.075);
      g.add(shieldRim, neuralSparks.pts);

      let shieldActive = false;
      demoTriggers[7] = () => {
        shieldActive = !shieldActive;
        shieldRim.material.opacity = shieldActive ? 0.85 : 0.25;
        return {
          status: shieldActive ? 'Cyber Security Shield Overdrive — Identity & Biometrics Encrypted!' : 'Cyber Shield Returned to Passive Monitoring.',
          nextLabel: shieldActive ? 'Passive Shield Mode' : 'Engage Cyber Security Shield',
          telemetry: shieldActive ? 'SHIELD · ZERO-TRUST LOCK' : 'CONVERGENCE · VR + AI + CYBER'
        };
      };
      stationUpdaters[7] = (t) => {
        neuralSparks.update(t);
        shieldRim.scale.setScalar((shieldActive ? 1.04 : 1.0) + Math.sin(t * 2.2) * 0.02);
      };
    }

    // --- STATION 09 VFX (Architectural Gold Balance Scale in world-08.png!) ---
    {
      const g = stationRoots[8];
      const crystalMotes = createCurveStream([
        new THREE.Vector3(-4.2, -1.6, 0.4),
        new THREE.Vector3(-3.2, 0.4, 0.5),
        new THREE.Vector3(-4.8, 1.2, 0.35),
        new THREE.Vector3(-3.8, -0.6, 0.45)
      ], 48, '#FDE68A', bokehTex, 0.15, 0.52, 0.8, 0.04);
      g.add(crystalMotes.pts);
      stationUpdaters[8] = (t) => crystalMotes.update(t);
    }

    // --- STATION 10 VFX (Horizon 2035 Futuristic Domed Metropolis in world-09.png!) ---
    {
      const g = stationRoots[9];
      const sunMotes = createCurveStream([
        new THREE.Vector3(-1.5, -1.0, 0.5),
        new THREE.Vector3(2.8, 1.6, 0.65),
        new THREE.Vector3(6.4, 0.2, 0.5),
        new THREE.Vector3(1.8, -1.6, 0.45)
      ], 75, '#F5D08A', bokehTex, 0.16, 0.55, 0.85, 0.045);
      g.add(sunMotes.pts);
      stationUpdaters[9] = (t) => sunMotes.update(t);
    }

    // --- STATION 11 VFX (Solar Eclipse Finale in world-10.png!) ---
    {
      const g = stationRoots[10];
      const coronaRing = new THREE.Mesh(
        new THREE.TorusGeometry(2.95, 0.022, 18, 128),
        goldMat
      );
      coronaRing.position.z = 0.25;
      const flare = new THREE.Sprite(new THREE.SpriteMaterial({
        map: flareTex, color: '#fde68a', transparent: true, opacity: 0.42, blending: THREE.AdditiveBlending, depthWrite: false
      }));
      flare.scale.set(11.5, 1.15, 1);
      flare.position.z = 0.32;
      g.add(coronaRing, flare);
      stationUpdaters[10] = (t) => {
        coronaRing.rotation.z = t * 0.1;
        flare.scale.x = 11.2 + Math.sin(t * 1.35) * 0.8;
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

      // Smooth brisk camera flight along the 11-station spline!
      const deltaT = targetFlightT - flightT;
      flightT += deltaT * 0.085;
      const clampedT = Math.max(0, Math.min(1, flightT));

      camCurve.getPointAt(clampedT, tmpCam);
      lookCurve.getPointAt(clampedT, tmpLook);

      const vx = tmpCam.x - prevCamX;
      prevCamX = tmpCam.x;
      bankRoll += (Math.max(-0.075, Math.min(0.075, -vx * 0.22)) - bankRoll) * 0.08;

      camera.position.set(
        tmpCam.x + mouse.sx * 0.95,
        tmpCam.y - mouse.sy * 0.55,
        tmpCam.z + (isMobile ? 2.4 : 0)
      );
      camera.lookAt(tmpLook.x, tmpLook.y, tmpLook.z);
      camera.rotation.z += bankRoll;

      rigKey.position.set(camera.position.x + 6, camera.position.y + 8, camera.position.z + 5);
      rigRim.position.set(camera.position.x - 8, camera.position.y + 2, camera.position.z - 4);
      rigGold.position.set(camera.position.x + 7, camera.position.y - 4, camera.position.z - 6);

      // Fly the radiant Hero Star along the upper golden rail line!
      const leadT = Math.max(0, Math.min(1, clampedT + Math.sign(deltaT) * Math.min(0.032, Math.abs(deltaT) * 0.62)));
      starCurve.getPointAt(leadT, tmpStar);
      heroStar.position.lerp(new THREE.Vector3(
        tmpStar.x + Math.sin(t * 1.3) * 0.14,
        tmpStar.y + Math.cos(t * 1.7) * 0.12,
        tmpStar.z
      ), 0.15);
      starFlare.material.color.lerp(targetStarColor, 0.06);
      starRingA.rotation.x = t * 1.5; starRingA.rotation.y = t * 0.9;
      starRingB.rotation.z = -t * 1.85; starCore.rotation.y = t * 1.6;
      const pulseS = 2.05 + Math.sin(t * 3.0) * 0.24 + Math.min(0.65, Math.abs(deltaT) * 6);
      starFlare.scale.set(pulseS, pulseS, 1);

      for (let i = TRAIL_N - 1; i > 0; i--) {
        trailHistory[i].lerp(trailHistory[i - 1], 0.56);
        trailNodes[i].position.copy(trailHistory[i]);
      }
      trailHistory[0].copy(heroStar.position);
      trailNodes[0].position.copy(heroStar.position);

      if (!isDragging) autoSpinY += (currentStation === 2 || currentStation === 3) ? 0.0042 : 0.0018;
      const activeFloat = clampedT * (NUM_STATIONS - 1);

      for (let i = 0; i < NUM_STATIONS; i++) {
        const dist = Math.abs(i - activeFloat);
        const anchor = stationRoots[i];
        anchor.visible = dist < 1.35;
        if (!anchor.visible) continue;

        // Subtle 3D perspective depth-tilt on the matching photorealistic artwork plane!
        const plane = stagePlanes[i];
        if (plane) {
          plane.rotation.y = -mouse.sx * (i === 0 ? 0.08 : 0.055);
          plane.rotation.x = mouse.sy * (i === 0 ? 0.05 : 0.035);
          const breathe = 1.0 + Math.sin(t * 0.35 + i) * 0.015;
          plane.scale.setScalar(breathe * (isMobile ? 1.15 : 1.0));
          // Smooth flight fade except Station 04 (real-time exploded 3D VR headset)
          if (i !== 3 && !(i === 2 && hardwareGroups[2]?.visible)) {
            stageMats[i].opacity = Math.max(0, Math.min(1, 1.0 - Math.max(0, dist - 0.15) * 1.1));
          }
        }

        // Interactive 360° orbit for hardware heroes (Station 03 Damocles toggle & Station 04 VR Headset)
        const hw = hardwareGroups[i];
        if (hw && hw.visible && i === currentStation) {
          hw.position.set(isMobile ? 0 : (i === 3 ? 2.95 : 3.2), isMobile ? 1.3 : -0.08, 0.55);
          hw.scale.setScalar(isMobile ? 0.58 : 1.0);
          hw.rotation.y = dragY + autoSpinY * 0.85 + mouse.sx * 0.3;
          hw.rotation.x = dragX + mouse.sy * 0.16;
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
            status: vrExploded
              ? 'Exploded View Active — 6 Internal Optical, Silicon & Acoustic Layers Revealed!'
              : 'Headset Assembled — Single Precision Unibody Chassis.',
            nextLabel: vrExploded ? 'Assemble 3D Headset' : 'Explode 3D Layers'
          });
        }
      },
      resetExplodeImmediate() {
        vrExploded = false; vrExplodeCur = 0.0;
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
