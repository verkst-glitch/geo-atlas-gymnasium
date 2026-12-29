import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { Flame, Layers, Scissors, Sparkles, Zap } from 'lucide-react';
import {
  createMagmaTexture,
  createSoftParticleTexture,
  createVolcanoSlopeTexture,
  loadRealEarthTextures
} from '../utils/earthTextures';

interface Props {
  onReward: (xp: number, reason: string, badgeId?: string) => void;
}

type SceneMode = 'volcano' | 'earthCore';
type VolcanoType = 'schicht' | 'schild';

const VOLCANO_PARTS = [
  {
    id: 'kammer',
    title: 'Magmakammer',
    desc: 'In mehreren Kilometern Tiefe sammelt sich glühend heißes, geschmolzenes Gestein (Magma) unter enormem Druck.'
  },
  {
    id: 'schlot',
    title: 'Haupt- & Nebenschlot',
    desc: 'Durch den Hauptschlot steigt das Magma senkrecht zum Gipfel. Bei Schichtvulkanen drücken sich oft auch Seitenarme (Nebenschlote) durch den Berg.'
  },
  {
    id: 'krater',
    title: 'Krater & Lavasee',
    desc: 'Die trichterförmige Öffnung am Gipfel. Sobald Magma hier an die Erdoberfläche austritt, heißt es Lava!'
  },
  {
    id: 'wolke',
    title: 'Aschewolke & Bomben',
    desc: 'Bei explosiven Schichtvulkanen schießen glühende Lavabomben und riesige Aschewolken kilometerhoch – durch Reibung entstehen sogar echte Vulkanblitze!'
  },
  {
    id: 'lava',
    title: 'Lavastrom & Schichten',
    desc: 'Dünnflüssige Lava (Schildvulkan) fließt in weiten Flüssen den flachen Hang hinab. Zähflüssige Lava und Asche bilden steile Schichten (Schichtvulkan).'
  }
];

const EARTH_LAYERS = [
  {
    id: 'kruste',
    title: 'Erdkruste',
    depth: '0 – 70 km',
    temp: 'bis 1.000 °C',
    state: 'Festes Gestein',
    color: '#4d7c0f',
    desc: 'Die dünne äußere Haut der Erde (kontinentale & ozeanische Kruste) – dünner als eine Apfelschale im Vergleich zur Erde!'
  },
  {
    id: 'mantel',
    title: 'Erdmantel',
    depth: '70 – 2.900 km',
    temp: '1.000 – 3.700 °C',
    state: 'Fest bis zähflüssig',
    color: '#d9480f',
    desc: 'Glühend heißes Gestein mit langsamen Wärmeströmen (Konvektionsströme) – sie sind der Motor der Plattentektonik!'
  },
  {
    id: 'aussenkern',
    title: 'Äußerer Erdkern',
    depth: '2.900 – 5.100 km',
    temp: 'ca. 4.500 °C',
    state: 'Flüssiges Eisen & Nickel',
    color: '#f59e0b',
    desc: 'Das fließende flüssige Metall erzeugt das schützende Magnetfeld der Erde – deshalb zeigt jeder Kompass nach Norden!'
  },
  {
    id: 'innenkern',
    title: 'Innerer Erdkern',
    depth: '5.100 – 6.371 km',
    temp: 'über 5.500 °C',
    state: 'Festes Eisen & Nickel',
    color: '#fef08a',
    desc: 'So heiß wie die Oberfläche der Sonne, aber wegen des gigantischen Drucks aller darüber liegenden Schichten bleibt er fest!'
  }
];

// Create a crisp cross-section canvas texture showing realistic geological strata inside the volcano
function createCutawayStrataTexture(isSchicht: boolean): THREE.CanvasTexture {
  const W = 512;
  const H = 512;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d')!;

  // Deep bedrock base
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#5a4e46');
  g.addColorStop(0.55, '#463b34');
  g.addColorStop(1, '#2b221e');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // Diagonal strata layers dipping away from the center chimney
  const layers = isSchicht ? 14 : 9;
  for (let i = 0; i < layers; i++) {
    const yCenter = 30 + i * 32;
    ctx.strokeStyle =
      i % 2 === 0
        ? isSchicht
          ? 'rgba(182, 168, 156, 0.55)' // ash layer
          : 'rgba(105, 86, 76, 0.45)'
        : 'rgba(42, 34, 30, 0.65)'; // basalt lava rock layer
    ctx.lineWidth = isSchicht ? 12 : 16;
    ctx.beginPath();
    ctx.moveTo(0, yCenter + (isSchicht ? 150 : 65));
    ctx.quadraticCurveTo(W / 2, yCenter - 15, W, yCenter + (isSchicht ? 150 : 65));
    ctx.stroke();
  }

  // Sedimentary crust bands in lower underground section
  ctx.fillStyle = '#3b302a';
  ctx.fillRect(0, H * 0.68, W, H * 0.32);
  for (let y = H * 0.7; y < H; y += 22) {
    ctx.fillStyle = y % 44 === 0 ? 'rgba(120, 96, 78, 0.32)' : 'rgba(25, 18, 16, 0.38)';
    ctx.fillRect(0, y, W, 10);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Create Earth cutaway cross-section cap texture with realistic shells
function createEarthCutCapTexture(): THREE.CanvasTexture {
  const S = 512;
  const canvas = document.createElement('canvas');
  canvas.width = S;
  canvas.height = S;
  const ctx = canvas.getContext('2d')!;
  const cx = S / 2;
  const cy = S / 2;
  const R = S / 2;

  ctx.clearRect(0, 0, S, S);
  const drawCircle = (frac: number, inner: string, outer: string) => {
    const grad = ctx.createRadialGradient(cx, cy, R * frac * 0.1, cx, cy, R * frac);
    grad.addColorStop(0, inner);
    grad.addColorStop(1, outer);
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(cx, cy, R * frac, 0, Math.PI * 2);
    ctx.fill();
  };

  drawCircle(1.0, '#4d7c0f', '#2f5e39'); // Erdkruste
  drawCircle(0.94, '#ea580c', '#9a2c08'); // Erdmantel
  // Subtle mantle convection arcs
  ctx.strokeStyle = 'rgba(255, 185, 80, 0.22)';
  ctx.lineWidth = 8;
  for (let a = 0; a < 10; a++) {
    const ang = (a / 10) * Math.PI * 2;
    ctx.beginPath();
    ctx.arc(cx + Math.cos(ang) * R * 0.72, cy + Math.sin(ang) * R * 0.72, 28, 0, Math.PI * 2);
    ctx.stroke();
  }
  drawCircle(0.58, '#fde047', '#d97706'); // Äußerer Kern
  drawCircle(0.3, '#ffffff', '#fef08a'); // Innerer Kern

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

interface BombParticle {
  mesh: THREE.Mesh;
  glow: THREE.Sprite;
  vel: THREE.Vector3;
  life: number;
  maxLife: number;
}

interface SmokeParticle {
  sprite: THREE.Sprite;
  vel: THREE.Vector3;
  life: number;
  maxLife: number;
  baseScale: number;
}

export const VolcanoEarth3D: React.FC<Props> = ({ onReward }) => {
  const mountRef = useRef<HTMLDivElement | null>(null);

  const [sceneMode, setSceneMode] = useState<SceneMode>('volcano');
  const [volcanoType, setVolcanoType] = useState<VolcanoType>('schicht');
  const [cutaway, setCutaway] = useState(true);
  const [erupting, setErupting] = useState(true);
  const [pressure, setPressure] = useState(82);
  const [selectedVolcanoPart, setSelectedVolcanoPart] = useState(VOLCANO_PARTS[0]);
  const [selectedEarthLayer, setSelectedEarthLayer] = useState(EARTH_LAYERS[1]);
  const [rewarded, setRewarded] = useState(false);

  const eruptRef = useRef(erupting);
  eruptRef.current = erupting;
  const pressureRef = useRef(pressure);
  pressureRef.current = pressure;
  const volcanoTypeRef = useRef(volcanoType);
  volcanoTypeRef.current = volcanoType;

  const triggerReward = (msg: string) => {
    if (!rewarded) {
      setRewarded(true);
      onReward(35, msg, 'vulkan-forscher');
    }
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const width = container.clientWidth || 640;
    const height = container.clientHeight || 470;
    const isNarrow = width < 520;

    const camera = new THREE.PerspectiveCamera(isNarrow ? 50 : 42, width / height, 0.1, 100);
    camera.position.set(0.3, 3.35, isNarrow ? 8.6 : 7.6);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.075;
    controls.minDistance = 3.0;
    controls.maxDistance = 12.0;
    if (sceneMode === 'volcano') {
      controls.target.set(0, 0.7, 0);
    }

    // Dramatic lighting
    scene.add(new THREE.AmbientLight(0xdbeafe, 0.65));
    const sunLight = new THREE.DirectionalLight(0xfff5e0, 1.35);
    sunLight.position.set(7, 10, 8);
    scene.add(sunLight);
    const backLight = new THREE.DirectionalLight(0x60a5fa, 0.45);
    backLight.position.set(-7, 4, -6);
    scene.add(backLight);

    const magmaLight = new THREE.PointLight(0xff5200, 3.2, 12);
    magmaLight.position.set(0, 2.2, 1.1);
    scene.add(magmaLight);

    const lightningLight = new THREE.PointLight(0xc4b5fd, 0, 10);
    lightningLight.position.set(0.2, 3.6, 0.4);
    scene.add(lightningLight);

    const mainGroup = new THREE.Group();
    scene.add(mainGroup);

    const fxGroup = new THREE.Group();
    scene.add(fxGroup);

    const disposables: { dispose: () => void }[] = [];
    const magmaTex = createMagmaTexture(false);
    const brightMagmaTex = createMagmaTexture(true);
    const smokeTex = createSoftParticleTexture('smoke');
    const sparkTex = createSoftParticleTexture('spark');
    disposables.push(magmaTex, brightMagmaTex, smokeTex, sparkTex);

    const magmaMat = new THREE.MeshStandardMaterial({
      map: magmaTex,
      emissiveMap: magmaTex,
      emissive: new THREE.Color(0xff5500),
      emissiveIntensity: 1.55,
      roughness: 0.3
    });
    const brightMagmaMat = new THREE.MeshStandardMaterial({
      map: brightMagmaTex,
      emissiveMap: brightMagmaTex,
      emissive: new THREE.Color(0xffb703),
      emissiveIntensity: 1.35,
      roughness: 0.25
    });
    disposables.push(magmaMat, brightMagmaMat);

    // Lightning bolt line inside ash cloud
    const boltGeo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(0, 2.4, 0),
      new THREE.Vector3(0.35, 3.0, 0.15),
      new THREE.Vector3(-0.18, 3.4, -0.1),
      new THREE.Vector3(0.25, 4.0, 0.2)
    ]);
    const boltMat = new THREE.LineBasicMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0 });
    const lightningBolt = new THREE.Line(boltGeo, boltMat);
    fxGroup.add(lightningBolt);
    disposables.push(boltGeo, boltMat);

    if (sceneMode === 'volcano') {
      const isSchicht = volcanoType === 'schicht';
      const coneH = isSchicht ? 2.65 : 1.18;
      const coneR = isSchicht ? 2.35 : 3.1;
      const topR = isSchicht ? 0.34 : 0.48;
      const thetaStart = cutaway ? Math.PI : 0;
      const thetaLen = cutaway ? Math.PI : Math.PI * 2;

      // 1. Surrounding Ocean Ring for volcanic island context
      const seaGeo = new THREE.CylinderGeometry(4.4, 4.4, 0.12, 64, 1, false, thetaStart, thetaLen);
      const seaMat = new THREE.MeshPhongMaterial({
        color: 0x0e5e7a,
        specular: 0x7dd3fc,
        shininess: 60,
        transparent: true,
        opacity: 0.88,
        side: THREE.DoubleSide
      });
      const sea = new THREE.Mesh(seaGeo, seaMat);
      sea.position.y = -0.78;
      mainGroup.add(sea);
      disposables.push(seaGeo, seaMat);

      // 2. Island Terrain Foothills & Deep Crust Block
      const landGeo = new THREE.CylinderGeometry(3.55, 3.7, 0.55, 64, 1, false, thetaStart, thetaLen);
      const landMat = new THREE.MeshStandardMaterial({ color: 0x3b6b42, roughness: 0.9, side: THREE.DoubleSide });
      const land = new THREE.Mesh(landGeo, landMat);
      land.position.y = -0.68;
      mainGroup.add(land);

      const crustGeo = new THREE.CylinderGeometry(3.65, 3.65, 0.95, 64, 1, false, thetaStart, thetaLen);
      const crustMat = new THREE.MeshStandardMaterial({ color: 0x453932, roughness: 0.95, side: THREE.DoubleSide });
      const crust = new THREE.Mesh(crustGeo, crustMat);
      crust.position.y = -1.42;
      mainGroup.add(crust);
      disposables.push(landGeo, landMat, crustGeo, crustMat);

      // 3. Sculpted Realistic Volcano Mountain Mesh (organic ridges, gullies & concave slope!)
      const slopeTex = createVolcanoSlopeTexture(isSchicht);
      disposables.push(slopeTex);
      const coneGeo = new THREE.CylinderGeometry(topR, coneR, coneH, 84, 28, true, thetaStart, thetaLen);
      const posAttr = coneGeo.attributes.position;
      for (let i = 0; i < posAttr.count; i++) {
        const vx = posAttr.getX(i);
        const vy = posAttr.getY(i);
        const vz = posAttr.getZ(i);
        const hNorm = THREE.MathUtils.clamp((vy + coneH / 2) / coneH, 0, 1); // 0 = base, 1 = summit
        const angle = Math.atan2(vz, vx);
        const rOrig = Math.hypot(vx, vz);

        // Concave stratovolcano curve vs convex broad shield dome
        const profileCurve = isSchicht
          ? Math.pow(Math.max(0, 1 - hNorm), 1.32) * (coneR - topR) + topR
          : Math.pow(Math.max(0, 1 - hNorm * 0.96), 0.62) * (coneR - topR) + topR;

        // Organic mountain ridges & radial gullies (muted near cutaway seam so seam stays crisp!)
        const seamFactor = cutaway ? Math.min(1, Math.abs(vz) * 2.5) : 1;
        const ridge =
          (Math.sin(angle * 7 + hNorm * 2.2) * 0.1 +
            Math.cos(angle * 13 - hNorm * 4) * 0.055 +
            Math.sin(angle * 21 + hNorm * 6) * 0.025) *
          (1 - hNorm * 0.55) *
          seamFactor;

        const rNew = Math.max(0.18, profileCurve + ridge);
        const scale = rOrig > 0.001 ? rNew / rOrig : 1;
        // Jagged crater rim at summit
        const rimBump = hNorm > 0.93 ? Math.sin(angle * 6) * 0.07 * seamFactor : 0;
        posAttr.setXYZ(i, vx * scale, vy + rimBump, vz * scale);
      }
      coneGeo.computeVertexNormals();

      const coneMat = new THREE.MeshStandardMaterial({
        map: slopeTex,
        roughness: 0.88,
        metalness: 0.04,
        side: THREE.DoubleSide
      });
      const cone = new THREE.Mesh(coneGeo, coneMat);
      cone.position.y = -0.45 + coneH / 2;
      mainGroup.add(cone);
      disposables.push(coneGeo, coneMat);

      // Inner crater funnel bowl
      const bowlGeo = new THREE.CylinderGeometry(topR * 1.04, topR * 0.45, 0.34, 32, 1, true, thetaStart, thetaLen);
      const bowlMat = new THREE.MeshStandardMaterial({ color: 0x2c221e, roughness: 0.95, side: THREE.DoubleSide });
      const bowl = new THREE.Mesh(bowlGeo, bowlMat);
      bowl.position.y = -0.45 + coneH - 0.16;
      mainGroup.add(bowl);
      disposables.push(bowlGeo, bowlMat);

      // Little 3D Pine Trees on the green foothills for realistic scale!
      const treeGeo = new THREE.ConeGeometry(0.11, 0.32, 7);
      const treeMat = new THREE.MeshStandardMaterial({ color: 0x1f5c34, roughness: 0.9 });
      disposables.push(treeGeo, treeMat);
      for (let t = 0; t < 26; t++) {
        const ang = cutaway ? Math.PI + 0.18 + (t / 26) * (Math.PI - 0.36) : (t / 26) * Math.PI * 2;
        const dist = coneR + 0.25 + (t % 3) * 0.28;
        if (dist > 3.4) continue;
        const tree = new THREE.Mesh(treeGeo, treeMat);
        tree.position.set(Math.cos(ang) * dist, -0.25, Math.sin(ang) * dist);
        const s = 0.75 + (t % 4) * 0.15;
        tree.scale.set(s, s, s);
        mainGroup.add(tree);
      }

      // 4. Cutaway Geological Cross-Section Wall + Glowing Interior
      if (cutaway) {
        const strataTex = createCutawayStrataTexture(isSchicht);
        disposables.push(strataTex);

        // Build curved profile wall shape matching the volcano curve!
        const wallShape = new THREE.Shape();
        wallShape.moveTo(-3.65, -1.9);
        wallShape.lineTo(3.65, -1.9);
        wallShape.lineTo(3.65, -0.45);
        wallShape.lineTo(coneR, -0.45);
        for (let s = 1; s <= 14; s++) {
          const hNorm = s / 14;
          const r = isSchicht
            ? Math.pow(1 - hNorm, 1.32) * (coneR - topR) + topR
            : Math.pow(1 - hNorm * 0.96, 0.62) * (coneR - topR) + topR;
          wallShape.lineTo(r, -0.45 + hNorm * coneH);
        }
        wallShape.lineTo(-topR, -0.45 + coneH);
        for (let s = 13; s >= 0; s--) {
          const hNorm = s / 14;
          const r = isSchicht
            ? Math.pow(1 - hNorm, 1.32) * (coneR - topR) + topR
            : Math.pow(1 - hNorm * 0.96, 0.62) * (coneR - topR) + topR;
          wallShape.lineTo(-r, -0.45 + hNorm * coneH);
        }
        wallShape.lineTo(-3.65, -0.45);
        wallShape.closePath();

        const wallGeo = new THREE.ShapeGeometry(wallShape);
        // Normalize UVs cleanly onto [0,1]
        const uv = wallGeo.attributes.uv;
        const pos = wallGeo.attributes.position;
        for (let i = 0; i < pos.count; i++) {
          uv.setXY(i, (pos.getX(i) + 3.65) / 7.3, (pos.getY(i) + 1.9) / (coneH + 1.6));
        }
        const wallMat = new THREE.MeshStandardMaterial({ map: strataTex, roughness: 0.92, side: THREE.DoubleSide });
        const wall = new THREE.Mesh(wallGeo, wallMat);
        wall.position.z = 0.01;
        mainGroup.add(wall);
        disposables.push(wallGeo, wallMat);
      }

      // Glowing Magma Chamber (deep inside)
      const chamberGeo = new THREE.SphereGeometry(0.82, 28, 24);
      chamberGeo.scale(1.55, 0.68, 0.9);
      const chamber = new THREE.Mesh(chamberGeo, magmaMat);
      chamber.position.set(0, -1.32, cutaway ? 0.08 : 0);
      mainGroup.add(chamber);
      disposables.push(chamberGeo);

      // Main Schlot (conduit)
      const schlotH = coneH + 0.85;
      const schlotGeo = new THREE.CylinderGeometry(0.17, 0.25, schlotH, 18);
      const schlot = new THREE.Mesh(schlotGeo, magmaMat);
      schlot.position.set(0, -1.32 + schlotH / 2, cutaway ? 0.09 : 0);
      mainGroup.add(schlot);
      disposables.push(schlotGeo);

      // Side Vent (Nebenschlot) for Schichtvulkan!
      if (isSchicht && cutaway) {
        const sideCurve = new THREE.CatmullRomCurve3([
          new THREE.Vector3(0.05, 0.0, 0.1),
          new THREE.Vector3(0.55, 0.42, 0.1),
          new THREE.Vector3(1.12, 0.66, 0.1)
        ]);
        const sideGeo = new THREE.TubeGeometry(sideCurve, 16, 0.075, 10, false);
        mainGroup.add(new THREE.Mesh(sideGeo, magmaMat));
        disposables.push(sideGeo);
      }

      // Glowing Crater Lava Lake
      const poolGeo = new THREE.CylinderGeometry(topR * 0.88, topR * 0.6, 0.14, 24);
      const pool = new THREE.Mesh(poolGeo, brightMagmaMat);
      pool.position.set(0, -0.45 + coneH - 0.12, 0);
      mainGroup.add(pool);
      disposables.push(poolGeo);

      // Curved Glowing 3D Lava Rivers flowing down the mountain flanks!
      const streamAngles = isSchicht ? [-2.15, -1.15] : [-2.65, -2.05, -1.45, -0.85];
      streamAngles.forEach((ang, idx) => {
        const pts: THREE.Vector3[] = [];
        for (let s = 0; s <= 12; s++) {
          const t = s / 12;
          const hNorm = 1 - t * 0.94;
          const r =
            (isSchicht
              ? Math.pow(1 - hNorm, 1.32) * (coneR - topR) + topR
              : Math.pow(1 - hNorm * 0.96, 0.62) * (coneR - topR) + topR) + 0.04;
          const wiggle = Math.sin(t * 7 + idx * 2) * 0.12;
          pts.push(
            new THREE.Vector3(
              Math.cos(ang + wiggle) * r,
              -0.45 + hNorm * coneH - 0.04,
              Math.sin(ang + wiggle) * r
            )
          );
        }
        const curve = new THREE.CatmullRomCurve3(pts);
        const tubeGeo = new THREE.TubeGeometry(curve, 24, isSchicht ? 0.055 : 0.085, 8, false);
        mainGroup.add(new THREE.Mesh(tubeGeo, magmaMat));
        disposables.push(tubeGeo);
      });
    } else {
      // REALISTIC 3D EARTH CORE CUTAWAY!
      camera.position.set(3.8, 2.35, 4.35);
      mainGroup.rotation.y = Math.PI * 0.72; // Opens wedge immediately toward front camera!
      const sliceLen = cutaway ? Math.PI * 1.5 : Math.PI * 2;

      const { dayMap, normalMap, specularMap, cloudMap } = loadRealEarthTextures(renderer.capabilities.getMaxAnisotropy());
      const capTex = createEarthCutCapTexture();
      disposables.push(dayMap, normalMap, specularMap, cloudMap, capTex);

      // Outer Real NASA Satellite Crust with Continents, Normal Relief & Specular Oceans!
      const crustGeo = new THREE.SphereGeometry(2.14, 72, 54, 0, sliceLen);
      const crustMat = new THREE.MeshPhongMaterial({
        map: dayMap,
        normalMap,
        normalScale: new THREE.Vector2(1.1, 1.1),
        specularMap,
        specular: new THREE.Color(0x5cc4eb),
        shininess: 30,
        side: THREE.DoubleSide
      });
      mainGroup.add(new THREE.Mesh(crustGeo, crustMat));
      disposables.push(crustGeo, crustMat);

      // Subtle Satellite Cloud layer hugging the sliced Earth!
      const cutCloudGeo = new THREE.SphereGeometry(2.165, 56, 42, 0, sliceLen);
      const cutCloudMat = new THREE.MeshPhongMaterial({
        map: cloudMap,
        transparent: true,
        opacity: 0.55,
        depthWrite: false,
        side: THREE.DoubleSide
      });
      mainGroup.add(new THREE.Mesh(cutCloudGeo, cutCloudMat));
      disposables.push(cutCloudGeo, cutCloudMat);

      // Mantle with animated swirling magma texture!
      const mantleGeo = new THREE.SphereGeometry(2.01, 48, 36, 0, sliceLen);
      mainGroup.add(new THREE.Mesh(mantleGeo, magmaMat));
      disposables.push(mantleGeo);

      // Outer Core (molten golden iron)
      const outerGeo = new THREE.SphereGeometry(1.25, 40, 32, 0, sliceLen);
      mainGroup.add(new THREE.Mesh(outerGeo, brightMagmaMat));
      disposables.push(outerGeo);

      // Inner Core (radiant solid white-gold center sphere)
      const innerGeo = new THREE.SphereGeometry(0.64, 36, 28);
      const innerMat = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        emissive: 0xfef08a,
        emissiveIntensity: 1.5
      });
      mainGroup.add(new THREE.Mesh(innerGeo, innerMat));
      disposables.push(innerGeo, innerMat);

      // Crisp detailed cutaway caps
      if (cutaway) {
        const addCap = (rotY: number) => {
          const capGeo = new THREE.CircleGeometry(2.12, 48, -Math.PI / 2, Math.PI);
          const capMat = new THREE.MeshBasicMaterial({ map: capTex, side: THREE.DoubleSide });
          const cap = new THREE.Mesh(capGeo, capMat);
          cap.rotation.y = rotY;
          mainGroup.add(cap);
          disposables.push(capGeo, capMat);
        };
        addCap(0);
        addCap(-Math.PI / 2);
      }
    }

    // Realistic Eruption Particle Pools
    const bombs: BombParticle[] = [];
    const smokes: SmokeParticle[] = [];
    const bombGeo = new THREE.DodecahedronGeometry(0.068, 0);
    const bombMat = new THREE.MeshBasicMaterial({ color: 0xffb703 });
    disposables.push(bombGeo, bombMat);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 640;
      const h = container.clientHeight || 470;
      camera.fov = w < 520 ? 50 : 42;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    let animId = 0;
    const clock = new THREE.Clock();
    let bombAcc = 0;
    let smokeAcc = 0;
    let lightningTimer = 0;

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const dt = Math.min(0.05, clock.getDelta());
      const t = clock.getElapsedTime();

      // Scroll molten magma upward in real time!
      magmaTex.offset.y -= dt * (eruptRef.current ? 0.55 : 0.14);
      brightMagmaTex.offset.x += dt * 0.18;

      if (sceneMode === 'earthCore') {
        mainGroup.rotation.y += dt * 0.16;
        magmaLight.intensity = 2.0 + Math.sin(t * 3) * 0.35;
      } else {
        const isSchicht = volcanoTypeRef.current === 'schicht';
        const coneTopY = isSchicht ? 2.16 : 0.72;
        const pFactor = 0.45 + (pressureRef.current / 100) * 1.25;

        magmaLight.position.set(0, coneTopY + 0.5, 0.8);
        magmaLight.intensity = eruptRef.current ? 2.8 + Math.sin(t * 14) * 1.1 : 1.4;

        // Volcanic lightning flashes inside explosive ash column when pressure >= 78%
        if (eruptRef.current && isSchicht && pressureRef.current >= 78) {
          lightningTimer -= dt;
          if (lightningTimer <= 0) {
            lightningTimer = 1.6 + Math.random() * 2.4;
            lightningLight.intensity = 6.5;
            boltMat.opacity = 1;
            lightningBolt.rotation.y = Math.random() * Math.PI * 2;
          }
        }
        lightningLight.intensity *= 0.82;
        boltMat.opacity *= 0.8;

        if (eruptRef.current) {
          // Spawn glowing incandescent lava bombs + glow sprites
          bombAcc += dt * (isSchicht ? 30 : 24) * pFactor;
          while (bombAcc >= 1 && bombs.length < 75) {
            bombAcc -= 1;
            const mesh = new THREE.Mesh(bombGeo, bombMat);
            const glowMat = new THREE.SpriteMaterial({
              map: sparkTex,
              blending: THREE.AdditiveBlending,
              transparent: true,
              opacity: 0.92,
              depthWrite: false
            });
            const glow = new THREE.Sprite(glowMat);
            glow.scale.set(0.32, 0.32, 1);

            const sx = (Math.random() - 0.5) * 0.24;
            const sz = (Math.random() - 0.5) * 0.24;
            mesh.position.set(sx, coneTopY, sz);
            glow.position.copy(mesh.position);

            const ang = Math.random() * Math.PI * 2;
            const horiz = (isSchicht ? 0.45 + Math.random() * 1.15 : 0.85 + Math.random() * 1.55) * pFactor;
            const vy = (isSchicht ? 3.2 + Math.random() * 2.1 : 1.5 + Math.random() * 1.1) * pFactor;
            const vel = new THREE.Vector3(Math.cos(ang) * horiz, vy, Math.sin(ang) * horiz);

            fxGroup.add(mesh);
            fxGroup.add(glow);
            bombs.push({ mesh, glow, vel, life: 0, maxLife: 1.35 + Math.random() * 0.55 });
          }

          // Spawn volumetric billowing ash/steam clouds!
          smokeAcc += dt * (isSchicht ? 16 : 6) * pFactor;
          while (smokeAcc >= 1 && smokes.length < 48) {
            smokeAcc -= 1;
            const sMat = new THREE.SpriteMaterial({
              map: smokeTex,
              transparent: true,
              opacity: isSchicht ? 0.84 : 0.34,
              color: isSchicht ? new THREE.Color(0x524b4a) : new THREE.Color(0xe2e8f0),
              depthWrite: false
            });
            const sprite = new THREE.Sprite(sMat);
            sprite.position.set((Math.random() - 0.5) * 0.26, coneTopY + 0.12, (Math.random() - 0.5) * 0.26);
            const baseScale = isSchicht ? 0.55 + Math.random() * 0.35 : 0.42;
            sprite.scale.set(baseScale, baseScale, 1);

            const vel = new THREE.Vector3(
              0.24 + (Math.random() - 0.5) * 0.35, // gentle high-altitude wind drift!
              (isSchicht ? 1.45 + Math.random() * 0.85 : 0.85) * pFactor,
              (Math.random() - 0.5) * 0.35
            );
            fxGroup.add(sprite);
            smokes.push({ sprite, vel, life: 0, maxLife: isSchicht ? 2.8 : 1.9, baseScale });
          }
        }

        // Update Lava Bombs
        for (let i = bombs.length - 1; i >= 0; i--) {
          const b = bombs[i];
          b.life += dt;
          if (b.life >= b.maxLife) {
            fxGroup.remove(b.mesh);
            fxGroup.remove(b.glow);
            (b.glow.material as THREE.SpriteMaterial).dispose();
            bombs.splice(i, 1);
            continue;
          }
          b.vel.y -= 5.2 * dt;
          b.mesh.position.addScaledVector(b.vel, dt);
          b.mesh.rotation.x += dt * 4;
          b.mesh.rotation.y += dt * 3;
          b.glow.position.copy(b.mesh.position);

          const prog = b.life / b.maxLife;
          const sc = Math.max(0.15, 1 - prog * 0.8);
          b.mesh.scale.set(sc, sc, sc);
          b.glow.scale.set(0.36 * sc, 0.36 * sc, 1);
          (b.glow.material as THREE.SpriteMaterial).opacity = 1 - prog;
        }

        // Update Volumetric Ash Plume
        for (let i = smokes.length - 1; i >= 0; i--) {
          const s = smokes[i];
          s.life += dt;
          if (s.life >= s.maxLife) {
            fxGroup.remove(s.sprite);
            (s.sprite.material as THREE.SpriteMaterial).dispose();
            smokes.splice(i, 1);
            continue;
          }
          const prog = s.life / s.maxLife;
          s.vel.y *= 0.985;
          s.vel.x += dt * 0.16; // expands into umbrella anvil cloud!
          s.sprite.position.addScaledVector(s.vel, dt);
          const sc = s.baseScale * (1 + prog * 3.1);
          s.sprite.scale.set(sc, sc, 1);
          const mat = s.sprite.material as THREE.SpriteMaterial;
          mat.opacity = (isSchicht ? 0.82 : 0.35) * (1 - prog * prog);
          // Bottom of ash plume glows warm orange from crater fire!
          if (isSchicht && prog < 0.28) {
            mat.color.setHex(0x8c5642);
          } else if (isSchicht) {
            mat.color.setHex(0x474348);
          }
        }
      }

      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', onResize);
      controls.dispose();
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
    };
  }, [sceneMode, volcanoType, cutaway]);

  return (
    <div style={{ display: 'grid', gap: '1.25rem' }}>
      <div className="atlas-card" style={{ padding: '1rem 1.25rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
          <div>
            <h3>Realistisches 3D-Vulkan- &amp; Erdschalen-Labor</h3>
            <p style={{ margin: '0.2rem 0 0', color: 'var(--ink-soft)', fontSize: '0.9rem' }}>
              Erlebe Schicht- und Schildvulkane mit fließender Magma, Aschewolke, Lavabomben &amp; Vulkanblitzen – oder schneide die Erde in 3D bis zum glühenden Kern auf!
            </p>
          </div>
          <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
            <button className={`city-chip ${sceneMode === 'volcano' ? 'active' : ''}`} onClick={() => setSceneMode('volcano')}>
              🌋 3D-Vulkan-Simulator
            </button>
            <button
              className={`city-chip ${sceneMode === 'earthCore' ? 'active' : ''}`}
              onClick={() => {
                setSceneMode('earthCore');
                triggerReward('3D-Schalenbau der Erde aufgeschnitten!');
              }}
            >
              🪨 3D-Erde aufschneiden
            </button>
          </div>
        </div>
      </div>

      <div className="globe-layout">
        {/* 3D Interactive Stage */}
        <div className="globe-stage-card" style={{ background: 'radial-gradient(circle at 50% 35%, #23283d 0%, #0d121d 100%)' }}>
          <div ref={mountRef} className="globe-canvas-wrap lab-canvas-wrap" />

          <div className="globe-hud-top">
            <span>🖱️ Ziehen = 360° drehen · Scrollen = Zoom · {sceneMode === 'volcano' && pressure >= 78 && volcanoType === 'schicht' && erupting ? '⚡ Vulkanblitze aktiv!' : 'Echtzeit-3D'}</span>
          </div>

          <div className="globe-hud-bottom">
            <button
              className="hud-btn"
              onClick={() => {
                setCutaway((v) => !v);
                triggerReward('3D-Querschnitt im Vulkan-Labor erkundet!');
              }}
            >
              <Scissors size={15} /> {cutaway ? 'Schnitt: OFFEN' : 'Aufschneiden'}
            </button>
            {sceneMode === 'volcano' && (
              <>
                <button
                  className="hud-btn"
                  style={{ background: erupting ? '#c84b31' : undefined, borderColor: erupting ? '#fb923c' : undefined }}
                  onClick={() => {
                    setErupting((v) => !v);
                    triggerReward('3D-Vulkanausbruch gestartet!');
                  }}
                >
                  <Flame size={15} /> {erupting ? 'Ausbruch: AKTIV' : 'Ausbruch starten!'}
                </button>
                <button
                  className="hud-btn"
                  onClick={() => setVolcanoType((t) => (t === 'schicht' ? 'schild' : 'schicht'))}
                >
                  <Layers size={15} /> {volcanoType === 'schicht' ? 'Zu Schildvulkan' : 'Zu Schichtvulkan'}
                </button>
              </>
            )}
          </div>
        </div>

        {/* Interactive Inspector & Controls */}
        <div className="atlas-card" style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
          {sceneMode === 'volcano' ? (
            <>
              <div style={{ display: 'flex', gap: '0.45rem' }}>
                <button
                  className={`city-chip ${volcanoType === 'schicht' ? 'active' : ''}`}
                  style={{ flex: 1 }}
                  onClick={() => setVolcanoType('schicht')}
                >
                  Schichtvulkan (Vesuv)
                </button>
                <button
                  className={`city-chip ${volcanoType === 'schild' ? 'active' : ''}`}
                  style={{ flex: 1 }}
                  onClick={() => setVolcanoType('schild')}
                >
                  Schildvulkan (Hawaii)
                </button>
              </div>

              <div style={{ background: 'var(--parchment-bg)', padding: '0.85rem 1rem', borderRadius: '12px', border: '1px solid var(--parchment-border)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.84rem', fontWeight: 800, marginBottom: '0.35rem' }}>
                  <span>🔥 Magma-Druck &amp; Explosivität</span>
                  <span className="mono" style={{ color: 'var(--terracotta)' }}>
                    {pressure}% {pressure >= 78 && volcanoType === 'schicht' && <Zap size={13} style={{ verticalAlign: 'middle' }} />}
                  </span>
                </div>
                <input
                  type="range"
                  min={20}
                  max={100}
                  value={pressure}
                  onChange={(e) => {
                    setPressure(Number(e.target.value));
                    if (!erupting) setErupting(true);
                  }}
                  className="atlas-range"
                />
                <p style={{ margin: '0.5rem 0 0', fontSize: '0.85rem', color: 'var(--ink-soft)' }}>
                  {volcanoType === 'schicht'
                    ? 'Zähflüssige, gasreiche Lava staut sich im Schlot → riesige Aschewolke, glühende Lavabomben, Nebenschlot & ab 78 % Druck sogar echte Vulkanblitze!'
                    : 'Dünnflüssige, sehr heiße Basaltlava (1.200 °C) fließt in langen Lavaströmen über den flachen, breiten Schild ohne große Aschewolke!'}
                </p>
              </div>

              <div>
                <div style={{ fontSize: '0.8rem', fontWeight: 800, color: 'var(--ocean)', marginBottom: '0.45rem' }}>
                  <Sparkles size={14} style={{ verticalAlign: 'middle', marginRight: 4 }} />
                  Entdecke alle Bauteile des Vulkans:
                </div>
                <div className="chip-row" style={{ marginBottom: '0.65rem' }}>
                  {VOLCANO_PARTS.map((p) => (
                    <button
                      key={p.id}
                      className="btn-outline"
                      style={{
                        fontSize: '0.8rem',
                        padding: '0.35rem 0.7rem',
                        background: selectedVolcanoPart.id === p.id ? 'var(--terracotta-soft)' : undefined,
                        borderColor: selectedVolcanoPart.id === p.id ? 'var(--terracotta)' : undefined
                      }}
                      onClick={() => setSelectedVolcanoPart(p)}
                    >
                      {p.title}
                    </button>
                  ))}
                </div>
                <div className="operator-box" style={{ margin: 0, padding: '0.9rem 1rem' }}>
                  <strong>{selectedVolcanoPart.title}:</strong> {selectedVolcanoPart.desc}
                </div>
              </div>
            </>
          ) : (
            <>
              <h3 style={{ fontSize: '1.25rem' }}>Schalenbau der Erde (bis 6.371 km Tiefe)</h3>
              <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--ink-soft)' }}>
                Der 3D-Schnitt zeigt dir direkt die realistische Erdkruste, den glühenden Erdmantel und das heiße Eisen-Nickel-Zentrum! Klicke eine Schicht an:
              </p>

              <div style={{ display: 'grid', gap: '0.45rem' }}>
                {EARTH_LAYERS.map((layer) => {
                  const active = selectedEarthLayer.id === layer.id;
                  return (
                    <button
                      key={layer.id}
                      onClick={() => setSelectedEarthLayer(layer)}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '0.65rem 0.85rem',
                        borderRadius: '11px',
                        border: active ? `2px solid ${layer.color}` : '1.5px solid var(--parchment-border)',
                        background: active ? '#fffdf5' : '#fff',
                        textAlign: 'left',
                        fontWeight: 700
                      }}
                    >
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                        <span style={{ width: 14, height: 14, borderRadius: '50%', background: layer.color, border: '1px solid #334155' }} />
                        {layer.title}
                      </span>
                      <span className="mono" style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>{layer.depth}</span>
                    </button>
                  );
                })}
              </div>

              <div className="merke-box" style={{ margin: 'auto 0 0', padding: '0.9rem 1rem' }}>
                <div style={{ fontWeight: 800, marginBottom: '0.25rem' }}>
                  {selectedEarthLayer.title} · {selectedEarthLayer.temp} · {selectedEarthLayer.state}
                </div>
                <div style={{ fontSize: '0.88rem' }}>{selectedEarthLayer.desc}</div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
