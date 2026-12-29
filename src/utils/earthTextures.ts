import * as THREE from 'three';

export type GlobeLayer = 'standard' | 'weather' | 'klima' | 'tektonik' | 'gradnetz';

// Deterministic pseudo-random helper for crisp repeatable organic detail
function hash2(x: number, y: number): number {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
  return n - Math.floor(n);
}

function smoothNoise(x: number, y: number): number {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;
  const ux = fx * fx * (3 - 2 * fx);
  const uy = fy * fy * (3 - 2 * fy);
  const a = hash2(ix, iy);
  const b = hash2(ix + 1, iy);
  const c = hash2(ix, iy + 1);
  const d = hash2(ix + 1, iy + 1);
  return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
}

function fbm(x: number, y: number, octaves = 4): number {
  let val = 0;
  let amp = 0.5;
  let freq = 1;
  for (let i = 0; i < octaves; i++) {
    val += amp * smoothNoise(x * freq, y * freq);
    freq *= 2.02;
    amp *= 0.5;
  }
  return val;
}

// Subdivide & perturb polygon edges so coastlines look naturally organic
function organicCoastline(pts: [number, number][], seed: number): [number, number][] {
  const out: [number, number][] = [];
  for (let i = 0; i < pts.length; i++) {
    const p1 = pts[i];
    const p2 = pts[(i + 1) % pts.length];
    const dist = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
    const steps = Math.max(2, Math.min(8, Math.floor(dist / 3.5)));
    for (let s = 0; s < steps; s++) {
      const t = s / steps;
      const lon = p1[0] + (p2[0] - p1[0]) * t;
      const lat = p1[1] + (p2[1] - p1[1]) * t;
      if (s === 0) {
        out.push([lon, lat]);
      } else {
        const n1 = (hash2(lon * 0.7 + seed, lat * 0.7) - 0.5) * 1.4;
        const n2 = (hash2(lat * 0.9, lon * 0.9 + seed) - 0.5) * 1.1;
        out.push([lon + n1, lat + n2]);
      }
    }
  }
  return out;
}

// Richer continent polygons [lon, lat][]
const CONTINENTS_RAW: { pts: [number, number][]; base: string; seed: number }[] = [
  // North America
  {
    seed: 1,
    base: '#4e884b',
    pts: [
      [-168, 66], [-156, 71], [-134, 69], [-110, 68], [-94, 64], [-82, 62], [-78, 52],
      [-64, 58], [-55, 52], [-66, 44], [-74, 40], [-76, 35], [-81, 25], [-83, 30],
      [-90, 29], [-97, 26], [-96, 19], [-88, 21], [-83, 10], [-78, 8], [-86, 11],
      [-93, 15], [-105, 19], [-112, 27], [-117, 32], [-124, 40], [-125, 49], [-136, 57],
      [-152, 60], [-164, 55]
    ]
  },
  // Cuba / Caribbean hint
  { seed: 2, base: '#4c904a', pts: [[-84, 22], [-75, 20], [-76, 21.5], [-83, 23]] },
  // Greenland
  {
    seed: 3,
    base: '#dde7ee',
    pts: [[-52, 60], [-42, 60], [-30, 68], [-18, 74], [-24, 82], [-54, 81], [-64, 76], [-56, 67]]
  },
  // South America
  {
    seed: 4,
    base: '#3f8444',
    pts: [
      [-78, 9], [-71, 12], [-61, 10], [-50, 1], [-35, -6], [-38, -15], [-42, -23],
      [-48, -28], [-54, -35], [-63, -42], [-68, -54], [-74, -52], [-73, -38],
      [-71, -18], [-81, -5], [-79, 2]
    ]
  },
  // Europe
  {
    seed: 5,
    base: '#5a9451',
    pts: [
      [-9, 37], [-9, 43], [-2, 43], [-4, 48], [2, 51], [8, 54], [10, 57], [5, 60],
      [11, 65], [18, 69], [30, 70], [42, 67], [55, 68], [60, 58], [52, 47], [42, 43],
      [38, 45], [30, 46], [28, 41], [23, 38], [20, 40], [14, 45], [18, 40], [15, 38],
      [11, 44], [6, 43], [2, 42], [-5, 36]
    ]
  },
  // UK & Ireland
  { seed: 6, base: '#55924d', pts: [[-6, 50], [1.5, 51], [0, 55], [-4, 58], [-6, 56], [-5, 52]] },
  { seed: 7, base: '#589850', pts: [[-10, 51.5], [-6.5, 52], [-6.5, 54.5], [-9.5, 54.5]] },
  // Iceland
  { seed: 8, base: '#9cb5a4', pts: [[-24, 64], [-14, 66], [-14, 63], [-23, 63]] },
  // Africa
  {
    seed: 9,
    base: '#7b944e',
    pts: [
      [-17, 15], [-13, 28], [-6, 35], [10, 37], [15, 32], [25, 32], [33, 31],
      [42, 13], [51, 12], [44, 2], [40, -11], [35, -24], [28, -33], [18, -34],
      [13, -18], [9, -2], [8, 5], [-8, 5], [-16, 11]
    ]
  },
  // Madagascar
  { seed: 10, base: '#528b4c', pts: [[44, -25], [47, -25], [50, -14], [47, -13], [44, -19]] },
  // Asia
  {
    seed: 11,
    base: '#689352',
    pts: [
      [36, 36], [42, 43], [52, 47], [60, 58], [62, 68], [85, 73], [115, 74], [145, 72],
      [172, 66], [160, 58], [142, 54], [135, 44], [128, 35], [122, 31], [118, 23],
      [108, 20], [109, 12], [103, 2], [99, 14], [91, 22], [80, 8], [72, 20],
      [66, 25], [56, 26], [59, 22], [44, 13], [35, 29]
    ]
  },
  // Japan
  { seed: 12, base: '#528f4d', pts: [[130, 32], [136, 34], [141, 38], [145, 44], [140, 42], [134, 36]] },
  // SE Asia islands (Sumatra, Java, Borneo, Philippines)
  { seed: 13, base: '#347d42', pts: [[96, 5], [105, -6], [115, -8], [117, -6], [106, -3], [98, 4]] },
  { seed: 14, base: '#327c40', pts: [[109, 1], [116, 6], [118, 1], [115, -3], [110, -2]] },
  { seed: 15, base: '#3b8447', pts: [[120, 18], [124, 13], [126, 7], [122, 7], [119, 14]] },
  // Australia
  {
    seed: 16,
    base: '#bf874c',
    pts: [
      [114, -22], [123, -16], [132, -12], [142, -11], [147, -19], [153, -28],
      [150, -37], [140, -38], [131, -32], [115, -34], [113, -26]
    ]
  },
  // New Zealand
  { seed: 17, base: '#498b49', pts: [[167, -46], [174, -41], [178, -37], [174, -36], [170, -43]] },
  // Antarctica
  {
    seed: 18,
    base: '#e5eef4',
    pts: [[-180, -71], [-120, -74], [-60, -64], [0, -70], [60, -68], [120, -67], [180, -71], [180, -90], [-180, -90]]
  }
];

const CONTINENTS_ORGANIC = CONTINENTS_RAW.map((c) => ({
  base: c.base,
  pts: organicCoastline(c.pts, c.seed)
}));

function drawPolygonPath(ctx: CanvasRenderingContext2D, pts: [number, number][], W: number, H: number) {
  ctx.beginPath();
  for (let i = 0; i < pts.length; i++) {
    const x = ((pts[i][0] + 180) / 360) * W;
    const y = ((90 - pts[i][1]) / 180) * H;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
}

export interface RealisticEarthMaps {
  colorMap: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
  specularMap: THREE.CanvasTexture;
  cloudMap: THREE.CanvasTexture;
}

export function createEarthColorTexture(layer: GlobeLayer): THREE.CanvasTexture {
  const W = 2048;
  const H = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d')!;

  const toX = (lon: number) => ((lon + 180) / 360) * W;
  const toY = (lat: number) => ((90 - lat) / 180) * H;

  // 1. Deep realistic bathymetric ocean gradient
  const oceanGrad = ctx.createLinearGradient(0, 0, 0, H);
  oceanGrad.addColorStop(0, '#0f3954');
  oceanGrad.addColorStop(0.22, '#0b4a6e');
  oceanGrad.addColorStop(0.5, '#0a5a7f');
  oceanGrad.addColorStop(0.78, '#0b4a6e');
  oceanGrad.addColorStop(1, '#0f3954');
  ctx.fillStyle = oceanGrad;
  ctx.fillRect(0, 0, W, H);

  // Subtle oceanic ridge & trench depth shading
  for (let i = 0; i < 42; i++) {
    const x = hash2(i, 3) * W;
    const y = hash2(i, 9) * H;
    const r = 70 + hash2(i, 15) * 180;
    const g = ctx.createRadialGradient(x, y, 4, x, y, r);
    g.addColorStop(0, i % 2 === 0 ? 'rgba(6, 40, 62, 0.22)' : 'rgba(26, 128, 158, 0.14)');
    g.addColorStop(1, 'rgba(10, 80, 110, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // 2. Turquoise shallow continental shelves (glow behind every continent!)
  ctx.save();
  ctx.shadowColor = 'rgba(34, 184, 207, 0.65)';
  ctx.shadowBlur = 22;
  for (const c of CONTINENTS_ORGANIC) {
    drawPolygonPath(ctx, c.pts, W, H);
    ctx.fillStyle = '#1888a4';
    ctx.fill();
  }
  ctx.restore();

  // 3. Detailed Landmasses clipped so biome gradients stay cleanly inside coastlines!
  ctx.save();
  for (const c of CONTINENTS_ORGANIC) {
    drawPolygonPath(ctx, c.pts, W, H);
    ctx.fillStyle = c.base;
    ctx.fill();
  }

  // Clip all interior terrain & biome painting to the union of continents
  ctx.beginPath();
  for (const c of CONTINENTS_ORGANIC) {
    for (let i = 0; i < c.pts.length; i++) {
      const x = ((c.pts[i][0] + 180) / 360) * W;
      const y = ((90 - c.pts[i][1]) / 180) * H;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
  }
  ctx.clip();

  const paintBiome = (lon: number, lat: number, rx: number, ry: number, colorInner: string, colorOuter: string) => {
    const cx = toX(lon);
    const cy = toY(lat);
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(1, ry / rx);
    const g = ctx.createRadialGradient(0, 0, rx * 0.12, 0, 0, rx);
    g.addColorStop(0, colorInner);
    g.addColorStop(1, colorOuter);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, rx, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };

  // Lush equatorial rainforests
  paintBiome(-62, -4, 155, 78, 'rgba(22, 92, 42, 0.92)', 'rgba(22, 92, 42, 0)'); // Amazon
  paintBiome(20, 0, 95, 58, 'rgba(26, 98, 46, 0.88)', 'rgba(26, 98, 46, 0)'); // Congo
  paintBiome(108, 2, 110, 65, 'rgba(24, 96, 44, 0.8)', 'rgba(24, 96, 44, 0)'); // SE Asia

  // Arid golden deserts (Sahara, Arabia, Gobi, SW USA, Outback, Kalahari)
  paintBiome(12, 23, 210, 74, 'rgba(217, 178, 108, 0.96)', 'rgba(217, 178, 108, 0)'); // Sahara
  paintBiome(46, 23, 92, 52, 'rgba(214, 172, 102, 0.94)', 'rgba(214, 172, 102, 0)'); // Arabia
  paintBiome(96, 41, 130, 44, 'rgba(198, 166, 110, 0.82)', 'rgba(198, 166, 110, 0)'); // Gobi / Central Asia
  paintBiome(132, -25, 118, 56, 'rgba(198, 128, 72, 0.88)', 'rgba(198, 128, 72, 0)'); // Outback
  paintBiome(-112, 33, 68, 44, 'rgba(202, 160, 102, 0.78)', 'rgba(202, 160, 102, 0)'); // SW USA
  paintBiome(20, -23, 55, 38, 'rgba(204, 170, 104, 0.72)', 'rgba(204, 170, 104, 0)'); // Kalahari

  // Mountain ranges with rocky brown & white alpine ridges
  const paintMountains = (pts: [number, number][], width: number) => {
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    pts.forEach(([lo, la], i) => (i === 0 ? ctx.moveTo(toX(lo), toY(la)) : ctx.lineTo(toX(lo), toY(la))));
    ctx.strokeStyle = 'rgba(124, 96, 70, 0.78)';
    ctx.lineWidth = width;
    ctx.stroke();
    ctx.strokeStyle = 'rgba(244, 247, 250, 0.58)';
    ctx.lineWidth = width * 0.3;
    ctx.stroke();
    ctx.restore();
  };

  paintMountains([[-122, 54], [-114, 45], [-107, 36], [-103, 25]], 22); // Rockies
  paintMountains([[-76, 5], [-74, -12], [-70, -28], [-71, -48]], 18); // Andes
  paintMountains([[6, 45.5], [10, 46.8], [14.5, 47.2]], 13); // Alps
  paintMountains([[68, 35], [78, 33], [88, 28], [97, 28]], 26); // Himalayas
  paintMountains([[60, 66], [59, 58], [58, 52]], 12); // Ural

  // Arctic tundra & northern snow dusting
  const northFrost = ctx.createLinearGradient(0, 0, 0, H * 0.2);
  northFrost.addColorStop(0, 'rgba(240, 246, 250, 0.95)');
  northFrost.addColorStop(0.65, 'rgba(220, 232, 236, 0.32)');
  northFrost.addColorStop(1, 'rgba(220, 232, 236, 0)');
  ctx.fillStyle = northFrost;
  ctx.fillRect(0, 0, W, H * 0.2);

  // Subtle terrain micro-variation speckles for natural satellite feel
  for (let i = 0; i < 1400; i++) {
    const x = hash2(i, 1) * W;
    const y = hash2(i, 2) * H;
    const r = 3 + hash2(i, 4) * 11;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.045)' : 'rgba(20,30,20,0.055)';
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // Crisp subtle shoreline contour
  for (const c of CONTINENTS_ORGANIC) {
    drawPolygonPath(ctx, c.pts, W, H);
    ctx.strokeStyle = 'rgba(20, 45, 58, 0.45)';
    ctx.lineWidth = 1.6;
    ctx.stroke();
  }

  // Highlight Germany outline subtly
  ctx.strokeStyle = 'rgba(255, 247, 210, 0.9)';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  [
    [6, 51], [8.5, 54.8], [14, 54], [14.8, 51], [13.5, 48.5], [10, 47.4], [7.5, 47.6], [6, 51]
  ].forEach(([lo, la], i) => (i === 0 ? ctx.moveTo(toX(lo), toY(la)) : ctx.lineTo(toX(lo), toY(la))));
  ctx.stroke();

  // 4. Educational Overlay Layers
  if (layer === 'klima') {
    const drawBand = (latTop: number, latBot: number, color: string, label: string) => {
      const y1 = toY(latTop);
      const y2 = toY(latBot);
      ctx.fillStyle = color;
      ctx.fillRect(0, y1, W, y2 - y1);
      ctx.fillStyle = 'rgba(255,255,255,0.92)';
      ctx.font = 'bold 26px sans-serif';
      for (const lon of [-120, 14, 118]) {
        ctx.fillText(label, toX(lon) - 70, (y1 + y2) / 2 + 8);
      }
    };
    drawBand(90, 66.5, 'rgba(56, 189, 248, 0.44)', 'POLARE ZONE');
    drawBand(66.5, 42, 'rgba(34, 197, 94, 0.34)', 'GEMÄSSIGTE ZONE');
    drawBand(42, 23.5, 'rgba(245, 158, 11, 0.42)', 'SUBTROPEN');
    drawBand(23.5, -23.5, 'rgba(239, 68, 68, 0.36)', 'TROPISCHE ZONE');
    drawBand(-23.5, -42, 'rgba(245, 158, 11, 0.42)', 'SUBTROPEN');
    drawBand(-42, -66.5, 'rgba(34, 197, 94, 0.34)', 'GEMÄSSIGTE ZONE');
    drawBand(-66.5, -90, 'rgba(56, 189, 248, 0.44)', 'POLARE ZONE');
  }

  if (layer === 'tektonik') {
    const plates: [number, number][][] = [
      [[-18, 72], [-20, 64], [-30, 50], [-32, 35], [-42, 18], [-25, 0], [-14, -20], [-12, -45]],
      [[-165, 55], [-135, 56], [-124, 42], [-118, 34], [-105, 18], [-82, 5], [-74, -18], [-74, -48]],
      [[165, 56], [146, 44], [141, 36], [131, 28], [125, 12], [128, -5], [150, -10], [176, -38]],
      [[-8, 36], [12, 38], [24, 36], [42, 39], [65, 34], [85, 29], [100, 12], [115, -8]]
    ];
    for (const line of plates) {
      ctx.save();
      ctx.strokeStyle = 'rgba(255, 84, 24, 0.55)';
      ctx.lineWidth = 20;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      line.forEach(([lo, la], i) => (i === 0 ? ctx.moveTo(toX(lo), toY(la)) : ctx.lineTo(toX(lo), toY(la))));
      ctx.stroke();

      ctx.strokeStyle = '#fff3d6';
      ctx.lineWidth = 5;
      ctx.setLineDash([14, 10]);
      ctx.stroke();
      ctx.restore();
    }
  }

  // Coordinate grid
  const isGrid = layer === 'gradnetz';
  ctx.strokeStyle = isGrid ? 'rgba(255, 255, 255, 0.6)' : 'rgba(255, 255, 255, 0.14)';
  ctx.lineWidth = isGrid ? 2.2 : 1;
  for (let lat = -60; lat <= 60; lat += 30) {
    if (lat === 0) continue;
    ctx.beginPath();
    ctx.moveTo(0, toY(lat));
    ctx.lineTo(W, toY(lat));
    ctx.stroke();
  }
  for (let lon = -150; lon <= 180; lon += 30) {
    if (lon === 0) continue;
    ctx.beginPath();
    ctx.moveTo(toX(lon), 0);
    ctx.lineTo(toX(lon), H);
    ctx.stroke();
  }

  // Equator & Prime Meridian
  ctx.strokeStyle = isGrid || layer === 'klima' ? '#ff6b4a' : 'rgba(255, 130, 90, 0.45)';
  ctx.lineWidth = isGrid || layer === 'klima' ? 4 : 1.8;
  ctx.beginPath();
  ctx.moveTo(0, toY(0));
  ctx.lineTo(W, toY(0));
  ctx.stroke();

  ctx.strokeStyle = isGrid ? '#38bdf8' : 'rgba(125, 211, 252, 0.35)';
  ctx.lineWidth = isGrid ? 4 : 1.8;
  ctx.beginPath();
  ctx.moveTo(toX(0), 0);
  ctx.lineTo(toX(0), H);
  ctx.stroke();

  if (isGrid) {
    ctx.fillStyle = '#fffdf8';
    ctx.font = 'bold 22px monospace';
    for (let lon = -150; lon <= 150; lon += 30) {
      const lbl = lon === 0 ? '0°' : `${Math.abs(lon)}°${lon > 0 ? 'O' : 'W'}`;
      ctx.fillText(lbl, toX(lon) + 6, toY(0) - 8);
    }
    for (let lat = -60; lat <= 60; lat += 30) {
      if (lat === 0) continue;
      const lbl = `${Math.abs(lat)}°${lat > 0 ? 'N' : 'S'}`;
      ctx.fillText(lbl, toX(0) + 8, toY(lat) - 6);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

export function createEarthBumpAndSpecMaps(): { bumpMap: THREE.CanvasTexture; specularMap: THREE.CanvasTexture } {
  const W = 1024;
  const H = 512;
  const toX = (lon: number) => ((lon + 180) / 360) * W;
  const toY = (lat: number) => ((90 - lat) / 180) * H;

  // Bump map: oceans dark (0), land elevated (125), mountains bright (255)
  const bCanvas = document.createElement('canvas');
  bCanvas.width = W;
  bCanvas.height = H;
  const bctx = bCanvas.getContext('2d')!;
  bctx.fillStyle = '#080808';
  bctx.fillRect(0, 0, W, H);

  for (const c of CONTINENTS_ORGANIC) {
    drawPolygonPath(bctx, c.pts, W, H);
    bctx.fillStyle = '#7c7c7c';
    bctx.fill();
  }

  // Mountain elevation ridges
  const ridge = (pts: [number, number][], w: number) => {
    bctx.save();
    bctx.lineCap = 'round';
    bctx.lineJoin = 'round';
    bctx.beginPath();
    pts.forEach(([lo, la], i) => (i === 0 ? bctx.moveTo(toX(lo), toY(la)) : bctx.lineTo(toX(lo), toY(la))));
    bctx.strokeStyle = '#ffffff';
    bctx.lineWidth = w;
    bctx.shadowColor = '#ffffff';
    bctx.shadowBlur = 8;
    bctx.stroke();
    bctx.restore();
  };
  ridge([[-122, 54], [-114, 45], [-107, 36]], 12);
  ridge([[-76, 5], [-74, -12], [-70, -28], [-71, -48]], 10);
  ridge([[6, 45.5], [10, 46.8], [14.5, 47.2]], 8);
  ridge([[68, 35], [78, 33], [88, 28], [97, 28]], 16);

  // Specular map: oceans bright (shiny water), land dark (matte terrain)
  const sCanvas = document.createElement('canvas');
  sCanvas.width = W;
  sCanvas.height = H;
  const sctx = sCanvas.getContext('2d')!;
  sctx.fillStyle = '#9aa8b2';
  sctx.fillRect(0, 0, W, H);
  for (const c of CONTINENTS_ORGANIC) {
    drawPolygonPath(sctx, c.pts, W, H);
    sctx.fillStyle = '#121212';
    sctx.fill();
  }

  const bumpMap = new THREE.CanvasTexture(bCanvas);
  const specularMap = new THREE.CanvasTexture(sCanvas);
  return { bumpMap, specularMap };
}

export function createCloudTexture(): THREE.CanvasTexture {
  const W = 1024;
  const H = 512;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, W, H);

  // Soft swirling weather systems & cloud wisps
  for (let i = 0; i < 190; i++) {
    const cx = hash2(i, 31) * W;
    const cy = 28 + hash2(i, 47) * (H - 56);
    const rx = 24 + hash2(i, 53) * 84;
    const ry = 8 + hash2(i, 61) * 26;
    const alpha = 0.08 + hash2(i, 71) * 0.16;

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate((hash2(i, 83) - 0.5) * 0.4);
    ctx.scale(1, ry / rx);
    const g = ctx.createRadialGradient(0, 0, rx * 0.1, 0, 0, rx);
    g.addColorStop(0, `rgba(255, 255, 255, ${alpha})`);
    g.addColorStop(0.6, `rgba(245, 250, 255, ${alpha * 0.55})`);
    g.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, rx, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Magma convection texture for glowing lava, magma chamber & Earth mantle
export function createMagmaTexture(brightCore = false): THREE.CanvasTexture {
  const S = 512;
  const canvas = document.createElement('canvas');
  canvas.width = S;
  canvas.height = S;
  const ctx = canvas.getContext('2d')!;
  const img = ctx.createImageData(S, S);
  const d = img.data;

  for (let y = 0; y < S; y++) {
    for (let x = 0; x < S; x++) {
      const n = fbm(x * 0.022, y * 0.022, 4);
      const ridge = 1 - Math.abs(n * 2 - 1);
      const glow = Math.pow(ridge, 2.2);
      const idx = (y * S + x) * 4;
      if (brightCore) {
        d[idx] = Math.min(255, Math.floor(215 + glow * 40));
        d[idx + 1] = Math.min(255, Math.floor(110 + glow * 135));
        d[idx + 2] = Math.min(255, Math.floor(15 + glow * 110));
      } else {
        d[idx] = Math.min(255, Math.floor(110 + glow * 145));
        d[idx + 1] = Math.min(255, Math.floor(24 + glow * 145));
        d[idx + 2] = Math.min(255, Math.floor(6 + glow * 38));
      }
      d[idx + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Volcanic basalt rock + vegetated foothills texture
export function createVolcanoSlopeTexture(isSchicht: boolean): THREE.CanvasTexture {
  const S = 512;
  const canvas = document.createElement('canvas');
  canvas.width = S;
  canvas.height = S;
  const ctx = canvas.getContext('2d')!;
  const img = ctx.createImageData(S, S);
  const d = img.data;

  for (let y = 0; y < S; y++) {
    const v = 1 - y / S; // 0 = base, 1 = summit
    for (let x = 0; x < S; x++) {
      const n = fbm(x * 0.04, y * 0.04, 4);
      const gully = Math.sin((x / S) * Math.PI * 24 + n * 3.5) * 0.5 + 0.5;
      const idx = (y * S + x) * 4;

      let r = 68;
      let g = 58;
      let b = 52;

      if (v < 0.24) {
        // Lush green foothills blending into dark volcanic soil
        const blend = v / 0.24;
        r = 52 * (1 - blend) + 74 * blend;
        g = 96 * (1 - blend) + 64 * blend;
        b = 48 * (1 - blend) + 56 * blend;
      } else if (isSchicht && v > 0.78 && gully > 0.45) {
        // Light ash/snow streaks near high crater rim
        r = 152;
        g = 144;
        b = 138;
      } else {
        // Basalt rock + ash striations
        const shade = (isSchicht ? 58 : 42) + n * 48 + gully * 18;
        r = shade * 1.06;
        g = shade * 0.94;
        b = shade * 0.88;
      }

      d[idx] = Math.min(255, Math.max(0, Math.floor(r)));
      d[idx + 1] = Math.min(255, Math.max(0, Math.floor(g)));
      d[idx + 2] = Math.min(255, Math.max(0, Math.floor(b)));
      d[idx + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export interface RealEarthTextures {
  dayMap: THREE.Texture;
  normalMap: THREE.Texture;
  specularMap: THREE.Texture;
  cloudMap: THREE.Texture;
}

export function loadRealEarthTextures(maxAnisotropy = 8): RealEarthTextures {
  const loader = new THREE.TextureLoader();

  const dayMap = loader.load('/textures/earth_day.jpg');
  dayMap.colorSpace = THREE.SRGBColorSpace;
  dayMap.anisotropy = maxAnisotropy;

  const normalMap = loader.load('/textures/earth_normal.jpg');
  normalMap.anisotropy = maxAnisotropy;

  const specularMap = loader.load('/textures/earth_specular.jpg');
  specularMap.anisotropy = maxAnisotropy;

  const cloudMap = loader.load('/textures/earth_clouds.png');
  cloudMap.colorSpace = THREE.SRGBColorSpace;
  cloudMap.anisotropy = maxAnisotropy;

  return { dayMap, normalMap, specularMap, cloudMap };
}

// Crisp transparent educational overlay sphere (keeps real NASA Earth sharp underneath!)
export function createGlobeOverlayTexture(layer: GlobeLayer): THREE.CanvasTexture | null {
  if (layer === 'standard' || layer === 'weather') return null;

  const W = 2048;
  const H = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, W, H);

  const toX = (lon: number) => ((lon + 180) / 360) * W;
  const toY = (lat: number) => ((90 - lat) / 180) * H;

  if (layer === 'klima') {
    const drawBand = (latTop: number, latBot: number, color: string, label: string) => {
      const y1 = toY(latTop);
      const y2 = toY(latBot);
      ctx.fillStyle = color;
      ctx.fillRect(0, y1, W, y2 - y1);
      ctx.save();
      ctx.fillStyle = 'rgba(255, 255, 255, 0.94)';
      ctx.shadowColor = 'rgba(0,0,0,0.75)';
      ctx.shadowBlur = 8;
      ctx.font = 'bold 26px sans-serif';
      for (const lon of [-120, 14, 118]) {
        ctx.fillText(label, toX(lon) - 72, (y1 + y2) / 2 + 8);
      }
      ctx.restore();
    };
    drawBand(90, 66.5, 'rgba(56, 189, 248, 0.34)', 'POLARE ZONE');
    drawBand(66.5, 42, 'rgba(34, 197, 94, 0.25)', 'GEMÄSSIGTE ZONE');
    drawBand(42, 23.5, 'rgba(245, 158, 11, 0.32)', 'SUBTROPEN');
    drawBand(23.5, -23.5, 'rgba(239, 68, 68, 0.28)', 'TROPISCHE ZONE');
    drawBand(-23.5, -42, 'rgba(245, 158, 11, 0.32)', 'SUBTROPEN');
    drawBand(-42, -66.5, 'rgba(34, 197, 94, 0.25)', 'GEMÄSSIGTE ZONE');
    drawBand(-66.5, -90, 'rgba(56, 189, 248, 0.34)', 'POLARE ZONE');

    // Tropics & Polar circles
    ctx.save();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.72)';
    ctx.lineWidth = 2.5;
    ctx.setLineDash([12, 10]);
    for (const lat of [66.5, 23.5, -23.5, -66.5]) {
      ctx.beginPath();
      ctx.moveTo(0, toY(lat));
      ctx.lineTo(W, toY(lat));
      ctx.stroke();
    }
    ctx.setLineDash([]);
    ctx.strokeStyle = '#ff6b4a';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(0, toY(0));
    ctx.lineTo(W, toY(0));
    ctx.stroke();
    ctx.restore();
  }

  if (layer === 'tektonik') {
    const plates: [number, number][][] = [
      // Mid-Atlantic Ridge (through Iceland!)
      [[-18, 74], [-20, 64], [-30, 50], [-32, 35], [-42, 18], [-25, 0], [-14, -20], [-12, -48]],
      // East Pacific / West Americas Ring of Fire
      [[-168, 54], [-136, 56], [-124, 42], [-118, 34], [-105, 18], [-82, 5], [-74, -18], [-74, -50]],
      // West Pacific / Japan / Indonesia / NZ Ring of Fire
      [[165, 56], [146, 44], [141, 36], [131, 28], [125, 12], [128, -5], [150, -10], [176, -40]],
      // Alpine-Himalayan belt
      [[-8, 36], [12, 38], [24, 36], [42, 39], [65, 34], [85, 29], [100, 12], [116, -8]]
    ];
    for (const line of plates) {
      ctx.save();
      ctx.strokeStyle = 'rgba(255, 72, 18, 0.72)';
      ctx.shadowColor = 'rgba(255, 90, 20, 0.95)';
      ctx.shadowBlur = 14;
      ctx.lineWidth = 14;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      line.forEach(([lo, la], i) => (i === 0 ? ctx.moveTo(toX(lo), toY(la)) : ctx.lineTo(toX(lo), toY(la))));
      ctx.stroke();

      ctx.shadowBlur = 0;
      ctx.strokeStyle = '#fff5d6';
      ctx.lineWidth = 4;
      ctx.setLineDash([14, 10]);
      ctx.stroke();
      ctx.restore();
    }
  }

  if (layer === 'gradnetz') {
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.45)';
    ctx.lineWidth = 1.8;
    for (let lat = -75; lat <= 75; lat += 15) {
      if (lat === 0) continue;
      ctx.beginPath();
      ctx.moveTo(0, toY(lat));
      ctx.lineTo(W, toY(lat));
      ctx.stroke();
    }
    for (let lon = -165; lon <= 180; lon += 15) {
      if (lon === 0) continue;
      ctx.beginPath();
      ctx.moveTo(toX(lon), 0);
      ctx.lineTo(toX(lon), H);
      ctx.stroke();
    }
    // Equator
    ctx.strokeStyle = '#ff6b4a';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(0, toY(0));
    ctx.lineTo(W, toY(0));
    ctx.stroke();

    // Prime Meridian
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(toX(0), 0);
    ctx.lineTo(toX(0), H);
    ctx.stroke();

    ctx.save();
    ctx.fillStyle = '#fffdf8';
    ctx.shadowColor = 'rgba(0,0,0,0.9)';
    ctx.shadowBlur = 5;
    ctx.font = 'bold 22px monospace';
    for (let lon = -150; lon <= 150; lon += 30) {
      const lbl = lon === 0 ? '0°' : `${Math.abs(lon)}°${lon > 0 ? 'O' : 'W'}`;
      ctx.fillText(lbl, toX(lon) + 6, toY(0) - 8);
    }
    for (let lat = -60; lat <= 60; lat += 30) {
      if (lat === 0) continue;
      const lbl = `${Math.abs(lat)}°${lat > 0 ? 'N' : 'S'}`;
      ctx.fillText(lbl, toX(0) + 8, toY(lat) - 6);
    }
    ctx.restore();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

// Soft radial sprite texture for realistic billowing smoke or glowing sparks
export function createSoftParticleTexture(mode: 'smoke' | 'spark'): THREE.CanvasTexture {
  const S = 128;
  const canvas = document.createElement('canvas');
  canvas.width = S;
  canvas.height = S;
  const ctx = canvas.getContext('2d')!;
  const g = ctx.createRadialGradient(S / 2, S / 2, 2, S / 2, S / 2, S / 2);

  if (mode === 'smoke') {
    g.addColorStop(0, 'rgba(92, 86, 84, 0.88)');
    g.addColorStop(0.45, 'rgba(66, 63, 66, 0.62)');
    g.addColorStop(0.75, 'rgba(48, 48, 54, 0.25)');
    g.addColorStop(1, 'rgba(40, 40, 48, 0)');
  } else {
    g.addColorStop(0, 'rgba(255, 252, 220, 1)');
    g.addColorStop(0.3, 'rgba(255, 168, 38, 0.92)');
    g.addColorStop(0.65, 'rgba(235, 64, 18, 0.45)');
    g.addColorStop(1, 'rgba(200, 30, 0, 0)');
  }

  ctx.fillStyle = g;
  ctx.fillRect(0, 0, S, S);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
