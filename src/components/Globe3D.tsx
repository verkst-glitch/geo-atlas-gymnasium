import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import {
  BookOpen,
  CheckCircle2,
  Cloud,
  Compass,
  Flame,
  Globe,
  Layers,
  MapPin,
  Pause,
  Play,
  RotateCcw,
  Search,
  Sparkles,
  Tag,
  Thermometer,
  ZoomIn,
  ZoomOut
} from 'lucide-react';
import { GLOBE_PLACES, GlobeCategory, GlobePlace } from '../data/globeData';
import {
  createGlobeOverlayTexture,
  GlobeLayer,
  loadRealEarthTextures
} from '../utils/earthTextures';

interface Props {
  onReward: (xp: number, reason: string, badgeId?: string) => void;
  onOpenTopic: (topicId: string) => void;
}

const GLOBE_RADIUS = 2.12;

function latLonToVec3(lat: number, lon: number, radius: number): THREE.Vector3 {
  const phi = ((lon + 180) * Math.PI) / 180;
  const theta = ((90 - lat) * Math.PI) / 180;
  return new THREE.Vector3(
    -radius * Math.cos(phi) * Math.sin(theta),
    radius * Math.cos(theta),
    radius * Math.sin(phi) * Math.sin(theta)
  );
}

export const Globe3D: React.FC<Props> = ({ onReward, onOpenTopic }) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const overlayMeshRef = useRef<THREE.Mesh | null>(null);
  const cloudMeshRef = useRef<THREE.Mesh | null>(null);
  const flyTargetRef = useRef<THREE.Vector3 | null>(null);
  const pinGroupRef = useRef<THREE.Group | null>(null);
  const pulseRingRef = useRef<THREE.Mesh | null>(null);
  const labelElsRef = useRef<Record<string, HTMLButtonElement | null>>({});

  const [layer, setLayer] = useState<GlobeLayer>('standard');
  const [showClouds, setShowClouds] = useState(true);
  const [showLabels, setShowLabels] = useState(true);
  const [category, setCategory] = useState<'alle' | GlobeCategory>('alle');
  const [autoSpin, setAutoSpin] = useState(true);
  const [gameMode, setGameMode] = useState<'explore' | 'search'>('explore');

  const [selectedPlace, setSelectedPlace] = useState<GlobePlace>(GLOBE_PLACES[0]);
  const [visitedIds, setVisitedIds] = useState<string[]>(['berlin']);
  const [hoverInfo, setHoverInfo] = useState<{ name: string; x: number; y: number } | null>(null);

  const [questAnswers, setQuestAnswers] = useState<Record<string, number>>({});
  const [searchTargetIdx, setSearchTargetIdx] = useState(4);
  const [searchFound, setSearchFound] = useState<string[]>([]);
  const [searchFeedback, setSearchFeedback] = useState<{ ok: boolean; msg: string } | null>(null);

  const autoSpinRef = useRef(autoSpin);
  autoSpinRef.current = autoSpin;
  const gameModeRef = useRef(gameMode);
  gameModeRef.current = gameMode;
  const showLabelsRef = useRef(showLabels);
  showLabelsRef.current = showLabels;
  const categoryRef = useRef(category);
  categoryRef.current = category;
  const searchTargetRef = useRef(GLOBE_PLACES[searchTargetIdx]);
  searchTargetRef.current = GLOBE_PLACES[searchTargetIdx];

  const visiblePlaces =
    category === 'alle' || gameMode === 'search'
      ? GLOBE_PLACES
      : GLOBE_PLACES.filter((p) => p.category === category);

  const flyToPlace = (place: GlobePlace) => {
    const dir = latLonToVec3(place.lat, place.lon, 1).normalize();
    const dist = cameraRef.current ? Math.max(4.2, Math.min(5.3, cameraRef.current.position.length())) : 4.75;
    flyTargetRef.current = dir.multiplyScalar(dist);
    setAutoSpin(false);
  };

  const handleSelectPlace = (place: GlobePlace, fly = true) => {
    if (gameModeRef.current === 'search') {
      const target = searchTargetRef.current;
      if (place.id === target.id) {
        setSelectedPlace(place);
        if (fly) flyToPlace(place);
        setSearchFeedback({
          ok: true,
          msg: `Volltreffer! Du hast ${place.name} (${place.region}) auf dem 3D-Globus gefunden!`
        });
        setSearchFound((prev) => {
          if (prev.includes(place.id)) return prev;
          const next = [...prev, place.id];
          onReward(30, `3D-Globus-Suchspiel: ${place.name} entdeckt!`, 'globus-kapitaen');
          return next;
        });
      } else {
        setSearchFeedback({
          ok: false,
          msg: `Das war ${place.name} (${place.region}). Dreh den Globus weiter und versuch es nochmal!`
        });
      }
      return;
    }

    setSelectedPlace(place);
    if (fly) flyToPlace(place);
    setVisitedIds((prev) => {
      if (prev.includes(place.id)) return prev;
      const next = [...prev, place.id];
      if (next.length === 3) {
        onReward(25, '3 Orte auf dem 3D-Globus erkundet!', 'globus-kapitaen');
      } else if (next.length === 6) {
        onReward(30, '6 Weltorte auf dem 3D-Globus erforscht!');
      }
      return next;
    });
  };

  const handleSelectPlaceRef = useRef(handleSelectPlace);
  handleSelectPlaceRef.current = handleSelectPlace;

  // Build Photorealistic NASA Three.js Earth Scene
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 520;
    const isNarrow = width < 520;
    const camera = new THREE.PerspectiveCamera(isNarrow ? 47 : 39, width / height, 0.1, 100);
    camera.position.copy(latLonToVec3(45, 11, isNarrow ? 5.65 : 5.15));
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.24;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const maxAniso = renderer.capabilities.getMaxAnisotropy();

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.065;
    controls.enablePan = false;
    controls.minDistance = 2.95;
    controls.maxDistance = 8.4;
    controlsRef.current = controls;

    controls.addEventListener('start', () => {
      flyTargetRef.current = null;
    });

    // Studio NASA Space Lighting (luminous daylight + soft space fill so Earth pops cleanly!)
    const hemiLight = new THREE.HemisphereLight(0xe0f2fe, 0x1e3a5f, 1.05);
    scene.add(hemiLight);

    const sunLight = new THREE.DirectionalLight(0xfffaf0, 2.35);
    sunLight.position.set(7.5, 5.0, 7.5);
    scene.add(sunLight);

    const rimLight = new THREE.DirectionalLight(0x38bdf8, 0.72);
    rimLight.position.set(-8, -2, -6);
    scene.add(rimLight);

    // Subtle Multi-Tone Deep Space Starfield
    const starGeo = new THREE.BufferGeometry();
    const starPos: number[] = [];
    const starColors: number[] = [];
    for (let i = 0; i < 900; i++) {
      const r = 20 + Math.random() * 22;
      const th = Math.random() * Math.PI * 2;
      const ph = Math.acos(2 * Math.random() - 1);
      starPos.push(r * Math.sin(ph) * Math.cos(th), r * Math.cos(ph), r * Math.sin(ph) * Math.sin(th));
      const tint = Math.random();
      if (tint > 0.8) starColors.push(0.8, 0.9, 1.0);
      else if (tint < 0.15) starColors.push(1.0, 0.92, 0.75);
      else starColors.push(1.0, 1.0, 1.0);
    }
    starGeo.setAttribute('position', new THREE.Float32BufferAttribute(starPos, 3));
    starGeo.setAttribute('color', new THREE.Float32BufferAttribute(starColors, 3));
    const starMat = new THREE.PointsMaterial({
      size: 0.08,
      vertexColors: true,
      transparent: true,
      opacity: 0.82
    });
    scene.add(new THREE.Points(starGeo, starMat));

    // Load Real NASA Blue Marble Satellite Maps!
    const { dayMap, normalMap, specularMap, cloudMap } = loadRealEarthTextures(maxAniso);

    // 1. Real Satellite Earth Sphere (high-subdivision 96×72 for razor-smooth horizon!)
    const earthGeo = new THREE.SphereGeometry(GLOBE_RADIUS, 96, 72);
    const earthMat = new THREE.MeshPhongMaterial({
      map: dayMap,
      normalMap,
      normalScale: new THREE.Vector2(1.2, 1.2),
      specularMap,
      specular: new THREE.Color(0x5cc4eb),
      shininess: 32
    });
    scene.add(new THREE.Mesh(earthGeo, earthMat));

    // 2. Transparent Educational Overlay Sphere (Klimazonen / Plattentektonik / Gradnetz)
    const overlayGeo = new THREE.SphereGeometry(GLOBE_RADIUS * 1.005, 72, 54);
    const overlayMat = new THREE.MeshBasicMaterial({
      transparent: true,
      opacity: 0.94,
      depthWrite: false
    });
    const overlayMesh = new THREE.Mesh(overlayGeo, overlayMat);
    overlayMesh.visible = false;
    scene.add(overlayMesh);
    overlayMeshRef.current = overlayMesh;

    // 3. Real Satellite Drifting Cloud Layer
    const cloudGeo = new THREE.SphereGeometry(GLOBE_RADIUS * 1.015, 72, 54);
    const cloudMat = new THREE.MeshPhongMaterial({
      map: cloudMap,
      transparent: true,
      opacity: 0.72,
      depthWrite: false
    });
    const cloudMesh = new THREE.Mesh(cloudGeo, cloudMat);
    scene.add(cloudMesh);
    cloudMeshRef.current = cloudMesh;

    // 4. Inner Rayleigh Horizon Scattering Haze (gives iconic blue atmospheric edge right on the Earth!)
    const innerAtmoGeo = new THREE.SphereGeometry(GLOBE_RADIUS * 1.018, 72, 54);
    const innerAtmoMat = new THREE.ShaderMaterial({
      vertexShader: `
        varying vec3 vNormal;
        varying vec3 vViewDir;
        void main() {
          vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
          vNormal = normalize(normalMatrix * normal);
          vViewDir = normalize(-mvPos.xyz);
          gl_Position = projectionMatrix * mvPos;
        }
      `,
      fragmentShader: `
        varying vec3 vNormal;
        varying vec3 vViewDir;
        void main() {
          float rim = 1.0 - max(0.0, dot(vNormal, vViewDir));
          float glow = pow(rim, 3.4);
          gl_FragColor = vec4(0.36, 0.76, 1.0, glow * 0.78);
        }
      `,
      blending: THREE.AdditiveBlending,
      transparent: true,
      depthWrite: false
    });
    scene.add(new THREE.Mesh(innerAtmoGeo, innerAtmoMat));

    // 5. Outer Atmospheric Halo into Space
    const outerAtmoGeo = new THREE.SphereGeometry(GLOBE_RADIUS * 1.11, 72, 54);
    const outerAtmoMat = new THREE.ShaderMaterial({
      vertexShader: `
        varying vec3 vNormal;
        varying vec3 vViewDir;
        void main() {
          vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
          vNormal = normalize(normalMatrix * normal);
          vViewDir = normalize(-mvPos.xyz);
          gl_Position = projectionMatrix * mvPos;
        }
      `,
      fragmentShader: `
        varying vec3 vNormal;
        varying vec3 vViewDir;
        void main() {
          float intensity = pow(max(0.0, 0.62 - dot(vNormal, -vViewDir)), 3.6);
          gl_FragColor = vec4(0.24, 0.68, 1.0, intensity * 0.85);
        }
      `,
      blending: THREE.AdditiveBlending,
      side: THREE.BackSide,
      transparent: true,
      depthWrite: false
    });
    scene.add(new THREE.Mesh(outerAtmoGeo, outerAtmoMat));

    // 3D Pins Group
    const pinGroup = new THREE.Group();
    scene.add(pinGroup);
    pinGroupRef.current = pinGroup;

    // Selection Pulse Ring
    const ringGeo = new THREE.RingGeometry(0.055, 0.095, 32);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xfef08a,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.94
    });
    const pulseRing = new THREE.Mesh(ringGeo, ringMat);
    scene.add(pulseRing);
    pulseRingRef.current = pulseRing;

    // Raycaster
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let downPos = { x: 0, y: 0 };

    const getHitPlace = (clientX: number, clientY: number): GlobePlace | null => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);

      const hitTargets: THREE.Object3D[] = [];
      pinGroup.children.forEach((child) => {
        if (child.visible) {
          const hitMesh = child.getObjectByName('hit');
          if (hitMesh) hitTargets.push(hitMesh);
        }
      });

      const hits = raycaster.intersectObjects(hitTargets, false);
      if (hits.length > 0) {
        const placeId = hits[0].object.userData.placeId as string;
        return GLOBE_PLACES.find((p) => p.id === placeId) ?? null;
      }
      return null;
    };

    const onPointerDown = (e: PointerEvent) => {
      downPos = { x: e.clientX, y: e.clientY };
    };

    const onPointerUp = (e: PointerEvent) => {
      if (Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y) > 8) return;
      const place = getHitPlace(e.clientX, e.clientY);
      if (place) handleSelectPlaceRef.current(place, true);
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      const place = getHitPlace(e.clientX, e.clientY);
      if (place) {
        renderer.domElement.style.cursor = 'pointer';
        setHoverInfo({
          name: gameModeRef.current === 'search' ? '❓ Klicke zum Prüfen!' : `${place.name} · ${place.region}`,
          x: e.clientX - rect.left,
          y: e.clientY - rect.top
        });
      } else {
        renderer.domElement.style.cursor = 'grab';
        setHoverInfo(null);
      }
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointerup', onPointerUp);
    renderer.domElement.addEventListener('pointermove', onPointerMove);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 640;
      const h = container.clientHeight || 520;
      camera.fov = w < 520 ? 47 : 39;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    // Precompute 3D label positions for fast 60fps screen projection
    const placeVecs = GLOBE_PLACES.map((p) => ({
      place: p,
      worldPos: latLonToVec3(p.lat, p.lon, GLOBE_RADIUS + 0.17),
      normal: latLonToVec3(p.lat, p.lon, 1).normalize()
    }));
    const projVec = new THREE.Vector3();
    const camDir = new THREE.Vector3();

    let animId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      // Gentle satellite cloud drift
      cloudMesh.rotation.y = t * 0.012;

      if (flyTargetRef.current) {
        camera.position.lerp(flyTargetRef.current, 0.085);
        camera.position.setLength(
          THREE.MathUtils.lerp(camera.position.length(), flyTargetRef.current.length(), 0.085)
        );
        if (camera.position.distanceTo(flyTargetRef.current) < 0.04) {
          flyTargetRef.current = null;
        }
      } else if (autoSpinRef.current) {
        const angle = 0.0018;
        const x = camera.position.x;
        const z = camera.position.z;
        camera.position.x = x * Math.cos(angle) - z * Math.sin(angle);
        camera.position.z = x * Math.sin(angle) + z * Math.cos(angle);
      }

      // Keep main sunlight gently biased to front-right of camera so user always sees rich daylight detail!
      const right = new THREE.Vector3().crossVectors(camera.up, camera.position).normalize();
      sunLight.position
        .copy(camera.position)
        .normalize()
        .multiplyScalar(7.5)
        .addScaledVector(right, -3.8)
        .add(new THREE.Vector3(0, 2.8, 0));

      if (pulseRingRef.current) {
        const s = 1 + Math.sin(t * 4.2) * 0.28;
        pulseRingRef.current.scale.set(s, s, s);
      }

      controls.update();
      renderer.render(scene, camera);

      // Project crisp 3D city labels onto canvas overlay
      const cw = container.clientWidth || 640;
      const ch = container.clientHeight || 520;
      camDir.copy(camera.position).normalize();
      const labelsEnabled = showLabelsRef.current && gameModeRef.current === 'explore';
      const activeCat = categoryRef.current;

      for (const item of placeVecs) {
        const el = labelElsRef.current[item.place.id];
        if (!el) continue;
        const catVisible = activeCat === 'alle' || item.place.category === activeCat;
        const dot = item.normal.dot(camDir);
        if (!labelsEnabled || !catVisible || dot < 0.22) {
          el.style.opacity = '0';
          el.style.pointerEvents = 'none';
          continue;
        }
        projVec.copy(item.worldPos).project(camera);
        const sx = (projVec.x * 0.5 + 0.5) * cw;
        const sy = (-projVec.y * 0.5 + 0.5) * ch;
        el.style.transform = `translate3d(${sx.toFixed(1)}px, ${(sy - 14).toFixed(1)}px, 0) translate(-50%, -100%)`;
        el.style.opacity = String(Math.min(1, (dot - 0.22) * 3.5));
        el.style.pointerEvents = 'auto';
      }
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', onResize);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      controls.dispose();
      dayMap.dispose();
      normalMap.dispose();
      specularMap.dispose();
      cloudMap.dispose();
      earthGeo.dispose();
      earthMat.dispose();
      overlayGeo.dispose();
      overlayMat.dispose();
      cloudGeo.dispose();
      cloudMat.dispose();
      innerAtmoGeo.dispose();
      innerAtmoMat.dispose();
      outerAtmoGeo.dispose();
      outerAtmoMat.dispose();
      renderer.dispose();
    };
  }, []);

  // Update transparent overlay sphere when layer changes (Earth stays real NASA Blue Marble!)
  useEffect(() => {
    const mesh = overlayMeshRef.current;
    if (!mesh) return;
    const mat = mesh.material as THREE.MeshBasicMaterial;
    const oldTex = mat.map;
    const nextTex = createGlobeOverlayTexture(layer);
    if (nextTex) {
      mat.map = nextTex;
      mat.needsUpdate = true;
      mesh.visible = true;
    } else {
      mat.map = null;
      mat.needsUpdate = true;
      mesh.visible = false;
    }
    if (oldTex) oldTex.dispose();
  }, [layer]);

  // Toggle clouds visibility
  useEffect(() => {
    if (cloudMeshRef.current) {
      cloudMeshRef.current.visible = showClouds && layer === 'standard';
    }
  }, [showClouds, layer]);

  // Rebuild crisp 3D pins
  useEffect(() => {
    const group = pinGroupRef.current;
    if (!group) return;

    while (group.children.length > 0) {
      group.remove(group.children[0]);
    }

    GLOBE_PLACES.forEach((place) => {
      const isVisible = category === 'alle' || gameMode === 'search' || place.category === category;
      const pinContainer = new THREE.Group();
      pinContainer.visible = isVisible;

      const surfacePos = latLonToVec3(place.lat, place.lon, GLOBE_RADIUS);
      const normal = surfacePos.clone().normalize();
      const headPos = normal.clone().multiplyScalar(GLOBE_RADIUS + 0.14);

      const isSelected = selectedPlace.id === place.id && gameMode === 'explore';
      const colorHex = gameMode === 'search' ? '#fbbf24' : place.pinColor;

      // Sleek beacon stem
      const stem = new THREE.Mesh(
        new THREE.CylinderGeometry(0.008, 0.005, 0.14, 10),
        new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xffffff, emissiveIntensity: 0.4 })
      );
      stem.position.copy(normal.clone().multiplyScalar(GLOBE_RADIUS + 0.07));
      stem.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), normal);
      pinContainer.add(stem);

      // Glowing Pin Sphere
      const head = new THREE.Mesh(
        new THREE.SphereGeometry(isSelected ? 0.056 : 0.042, 18, 18),
        new THREE.MeshStandardMaterial({
          color: new THREE.Color(colorHex),
          emissive: new THREE.Color(colorHex),
          emissiveIntensity: isSelected ? 0.85 : 0.45,
          roughness: 0.2,
          metalness: 0.15
        })
      );
      head.position.copy(headPos);
      pinContainer.add(head);

      // Surface ring marker
      const dot = new THREE.Mesh(
        new THREE.CircleGeometry(0.026, 16),
        new THREE.MeshBasicMaterial({ color: new THREE.Color(colorHex), side: THREE.DoubleSide })
      );
      dot.position.copy(normal.clone().multiplyScalar(GLOBE_RADIUS + 0.02));
      dot.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), normal);
      pinContainer.add(dot);

      // Hit sphere for effortless clicking
      const hit = new THREE.Mesh(
        new THREE.SphereGeometry(0.14, 10, 10),
        new THREE.MeshBasicMaterial({ visible: false })
      );
      hit.name = 'hit';
      hit.position.copy(headPos);
      hit.userData = { placeId: place.id };
      pinContainer.add(hit);

      group.add(pinContainer);
    });

    if (pulseRingRef.current) {
      if (gameMode === 'explore') {
        const pos = latLonToVec3(selectedPlace.lat, selectedPlace.lon, GLOBE_RADIUS + 0.022);
        const normal = pos.clone().normalize();
        pulseRingRef.current.visible = true;
        pulseRingRef.current.position.copy(pos);
        pulseRingRef.current.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), normal);
      } else {
        pulseRingRef.current.visible = false;
      }
    }
  }, [category, selectedPlace, gameMode]);

  const zoomCamera = (factor: number) => {
    const cam = cameraRef.current;
    if (!cam) return;
    cam.position.setLength(THREE.MathUtils.clamp(cam.position.length() * factor, 2.95, 8.4));
  };

  const resetToEurope = () => {
    flyTargetRef.current = latLonToVec3(48, 12, 5.0);
  };

  const currentQuestAnswer = questAnswers[selectedPlace.id];
  const questAnswered = currentQuestAnswer !== undefined;
  const questOk = currentQuestAnswer === selectedPlace.miniCorrect;

  const handleQuestAnswer = (idx: number) => {
    if (questAnswered) return;
    setQuestAnswers((prev) => ({ ...prev, [selectedPlace.id]: idx }));
    if (idx === selectedPlace.miniCorrect) {
      onReward(20, `3D-Globus-Frage zu ${selectedPlace.name} richtig gelöst!`, 'globus-kapitaen');
    }
  };

  const nextSearchTarget = () => {
    setSearchTargetIdx((i) => (i + 1) % GLOBE_PLACES.length);
    setSearchFeedback(null);
  };

  return (
    <div style={{ display: 'grid', gap: '1.25rem' }}>
      {/* Top Mode & Layer Bar */}
      <div className="atlas-card" style={{ padding: '1rem 1.25rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.85rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Globe size={20} color="var(--ocean)" />
              <h2 style={{ fontSize: '1.45rem' }}>Interaktiver 3D-Entdecker-Globus</h2>
            </div>
            <p style={{ margin: '0.2rem 0 0', color: 'var(--ink-soft)', fontSize: '0.9rem' }}>
              Fotorealistische 3D-Erde mit Satellitenbild, Gebirgsrelief, echten Wolken &amp; Atmosphäre – drehe sie frei und klicke auf Städte, Bundesländer &amp; Naturwunder!
            </p>
          </div>

          <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
            <button
              className={`subtab-btn ${gameMode === 'explore' ? 'active' : ''}`}
              style={{ padding: '0.52rem 0.9rem' }}
              onClick={() => {
                setGameMode('explore');
                setSearchFeedback(null);
              }}
            >
              <Compass size={16} /> Entdecker-Modus ({visitedIds.length}/{GLOBE_PLACES.length})
            </button>
            <button
              className={`subtab-btn ${gameMode === 'search' ? 'active' : ''}`}
              style={{ padding: '0.52rem 0.9rem' }}
              onClick={() => {
                setGameMode('search');
                setSearchFeedback(null);
                setAutoSpin(false);
              }}
            >
              <Search size={16} /> Globus-Suchspiel ({searchFound.length} gefunden)
            </button>
          </div>
        </div>

        {/* Layer Switcher */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.7rem', marginTop: '0.9rem', paddingTop: '0.85rem', borderTop: '1px dashed var(--parchment-border)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '0.8rem', fontWeight: 800, color: 'var(--ink-muted)', marginRight: '0.2rem' }}>
              <Layers size={14} style={{ verticalAlign: 'middle', marginRight: 3 }} /> 3D-Ebene:
            </span>
            {(
              [
                ['standard', '🌍 Satellit (NASA)'],
                ['klima', '☀️ Klimazonen'],
                ['tektonik', '🌋 Plattentektonik'],
                ['gradnetz', '🧭 Gradnetz']
              ] as [GlobeLayer, string][]
            ).map(([key, label]) => (
              <button
                key={key}
                className={`city-chip ${layer === key ? 'active' : ''}`}
                style={{ padding: '0.36rem 0.78rem', fontSize: '0.82rem' }}
                onClick={() => setLayer(key)}
              >
                {label}
              </button>
            ))}
          </div>

          {gameMode === 'explore' && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', flexWrap: 'wrap' }}>
              {(
                [
                  ['alle', 'Alle (16)'],
                  ['deutschland', 'Deutschland'],
                  ['europa', 'Europa'],
                  ['welt', 'Welt'],
                  ['naturwunder', 'Vulkane & Extreme']
                ] as ['alle' | GlobeCategory, string][]
              ).map(([cat, lbl]) => (
                <button
                  key={cat}
                  className="btn-outline"
                  style={{
                    padding: '0.3rem 0.65rem',
                    fontSize: '0.78rem',
                    background: category === cat ? 'var(--ocean-soft)' : undefined,
                    borderColor: category === cat ? 'var(--ocean)' : undefined,
                    color: category === cat ? 'var(--ocean-dark)' : undefined
                  }}
                  onClick={() => setCategory(cat)}
                >
                  {lbl}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Main 3D Stage + Inspector Split */}
      <div className="globe-layout">
        <div className="globe-stage-card">
          <div ref={mountRef} className="globe-canvas-wrap" />

          {/* Crisp 3D-Projected Floating City Labels */}
          <div className="globe-labels-layer">
            {GLOBE_PLACES.map((p) => {
              const isSel = selectedPlace.id === p.id;
              return (
                <button
                  key={p.id}
                  ref={(el) => {
                    labelElsRef.current[p.id] = el;
                  }}
                  className={`globe-pin-label ${isSel ? 'selected' : ''}`}
                  onClick={() => handleSelectPlace(p, true)}
                >
                  <span className="globe-pin-dot" style={{ background: p.pinColor }} />
                  {p.name.split(' &')[0].split(' (')[0]}
                </button>
              );
            })}
          </div>

          {hoverInfo && (
            <div
              className="globe-tooltip"
              style={{ left: Math.min(hoverInfo.x + 14, 420), top: Math.max(12, hoverInfo.y - 36) }}
            >
              {hoverInfo.name}
            </div>
          )}

          <div className="globe-hud-top">
            <span className="hud-desktop-hint">🖱️ Ziehen = 360° drehen · Scrollen = Zoom · Stadt anklicken</span>
            <span className="hud-mobile-hint">👆 Ziehen = 360° · 2 Finger = Zoom · Pin tippen</span>
          </div>

          <div className="globe-hud-bottom">
            <button className="hud-btn" onClick={() => setAutoSpin((v) => !v)} title="Auto-Drehung an/aus">
              {autoSpin ? <Pause size={15} /> : <Play size={15} />}
              <span>{autoSpin ? 'Stopp' : 'Drehen'}</span>
            </button>
            <button className="hud-btn" onClick={() => setShowClouds((v) => !v)} title="Satelliten-Wolken an/aus">
              <Cloud size={15} />
              <span>{showClouds ? 'Wolken: AN' : 'Wolken: AUS'}</span>
            </button>
            {gameMode === 'explore' && (
              <button className="hud-btn" onClick={() => setShowLabels((v) => !v)} title="Ortsnamen ein-/ausblenden">
                <Tag size={14} />
                <span>{showLabels ? 'Namen: AN' : 'Namen: AUS'}</span>
              </button>
            )}
            <button className="hud-btn" onClick={() => zoomCamera(0.84)} title="Hineinzoomen">
              <ZoomIn size={15} />
            </button>
            <button className="hud-btn" onClick={() => zoomCamera(1.18)} title="Herauszoomen">
              <ZoomOut size={15} />
            </button>
            <button className="hud-btn" onClick={resetToEurope} title="Auf Europa zentrieren">
              <RotateCcw size={15} /> Europa
            </button>
          </div>
        </div>

        {/* Right Panel */}
        <div className="atlas-card" style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
          {gameMode === 'search' ? (
            <>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
                <span className="grade-pill" style={{ background: '#fef3c7', borderColor: '#eab308', color: '#854d0e' }}>
                  🎯 3D-Suchmission {searchTargetIdx + 1} / {GLOBE_PLACES.length}
                </span>
                <span className="done-pill">{searchFound.length} gefunden</span>
              </div>

              <div
                style={{
                  background: 'linear-gradient(135deg, #0d545c 0%, #1d6452 100%)',
                  color: '#fffdf8',
                  borderRadius: '14px',
                  padding: '1.1rem'
                }}
              >
                <div style={{ fontSize: '0.78rem', fontWeight: 800, color: '#fde68a', textTransform: 'uppercase' }}>
                  Drehe den 3D-Globus &amp; klicke den richtigen Pin!
                </div>
                <p style={{ margin: '0.45rem 0 0', fontSize: '1.04rem', fontWeight: 700, lineHeight: 1.45 }}>
                  {GLOBE_PLACES[searchTargetIdx].searchClue}
                </p>
              </div>

              {searchFeedback && (
                <div className={`feedback-banner ${searchFeedback.ok ? 'ok' : 'err'}`} style={{ marginTop: 0 }}>
                  {searchFeedback.msg}
                </div>
              )}

              <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
                <button className="btn-ocean" onClick={nextSearchTarget}>
                  Nächstes Ziel auf dem Globus →
                </button>
                <button
                  className="btn-outline"
                  onClick={() => {
                    const target = GLOBE_PLACES[searchTargetIdx];
                    flyToPlace(target);
                    setSearchFeedback({
                      ok: true,
                      msg: `Kamera fliegt zu ${target.name} (${target.region}) – klicke jetzt auf den Pin vor dir!`
                    });
                  }}
                >
                  💡 Tipp: Kamera hinfliegen
                </button>
              </div>

              <div className="merke-box" style={{ margin: 'auto 0 0', padding: '0.9rem 1rem' }}>
                <strong>Spiel-Tipp:</strong> Schalte oben die Ebene <em>Gradnetz</em>, <em>Klimazonen</em> oder <em>Plattentektonik</em> an – die echte Satelliten-Erde bleibt dabei sichtbar!
              </div>
            </>
          ) : (
            <>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.5rem' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.78rem', fontWeight: 800, color: 'var(--ocean)' }}>
                    <MapPin size={14} /> {selectedPlace.region}
                  </div>
                  <h3 style={{ fontSize: '1.45rem', marginTop: '0.15rem' }}>{selectedPlace.name}</h3>
                </div>
                <span className="mono grade-pill">
                  {Math.abs(Math.round(selectedPlace.lat))}°{selectedPlace.lat >= 0 ? 'N' : 'S'} /{' '}
                  {Math.abs(Math.round(selectedPlace.lon))}°{selectedPlace.lon >= 0 ? 'O' : 'W'}
                </span>
              </div>

              <div className="globe-kpi-3">
                <div className="kpi-tile" style={{ padding: '0.55rem 0.65rem' }}>
                  <div className="kpi-label">Ø Temp.</div>
                  <div className="kpi-value" style={{ fontSize: '0.95rem', color: '#c84b31' }}>{selectedPlace.avgTemp}</div>
                </div>
                <div className="kpi-tile" style={{ padding: '0.55rem 0.65rem' }}>
                  <div className="kpi-label">Regen/Jahr</div>
                  <div className="kpi-value" style={{ fontSize: '0.95rem', color: '#0f6b74' }}>{selectedPlace.annualRain}</div>
                </div>
                <div className="kpi-tile" style={{ padding: '0.55rem 0.65rem' }}>
                  <div className="kpi-label">{selectedPlace.statLabel}</div>
                  <div className="kpi-value" style={{ fontSize: '0.88rem' }}>{selectedPlace.statValue}</div>
                </div>
              </div>

              <div style={{ background: 'var(--parchment-bg)', border: '1px solid var(--parchment-border)', borderRadius: '12px', padding: '0.85rem 1rem' }}>
                <div style={{ fontSize: '0.78rem', fontWeight: 800, color: 'var(--terracotta)', textTransform: 'uppercase', marginBottom: '0.3rem' }}>
                  <Thermometer size={13} style={{ verticalAlign: 'middle', marginRight: 4 }} />
                  Was passiert hier? ({selectedPlace.climateZone})
                </div>
                <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--ink)' }}>{selectedPlace.whatHappensHere}</p>
                <ul style={{ margin: '0.55rem 0 0', paddingLeft: '1.15rem', fontSize: '0.84rem', color: 'var(--ink-soft)' }}>
                  {selectedPlace.keyFacts.map((f, i) => (
                    <li key={i} style={{ marginBottom: '0.2rem' }}>{f}</li>
                  ))}
                </ul>
              </div>

              <div style={{ background: '#fff', border: '1.5px solid var(--parchment-border)', borderRadius: '12px', padding: '0.85rem 0.95rem' }}>
                <div style={{ fontSize: '0.78rem', fontWeight: 800, color: 'var(--gold)', marginBottom: '0.3rem' }}>
                  <Sparkles size={13} style={{ verticalAlign: 'middle', marginRight: 4 }} />
                  Vor-Ort-Quiz (+20 XP)
                </div>
                <div style={{ fontWeight: 700, fontSize: '0.88rem', marginBottom: '0.5rem' }}>{selectedPlace.miniQuestion}</div>
                <div className="option-list" style={{ margin: 0, gap: '0.38rem' }}>
                  {selectedPlace.miniOptions.map((opt, i) => {
                    const showRight = questAnswered && i === selectedPlace.miniCorrect;
                    const showWrong = questAnswered && currentQuestAnswer === i && !questOk;
                    return (
                      <button
                        key={i}
                        disabled={questAnswered}
                        onClick={() => handleQuestAnswer(i)}
                        className={`option-btn ${showRight ? 'correct' : ''} ${showWrong ? 'wrong' : ''}`}
                        style={{ padding: '0.52rem 0.75rem', fontSize: '0.83rem' }}
                      >
                        <span>{opt}</span>
                        {showRight && <CheckCircle2 size={15} color="#15803d" />}
                      </button>
                    );
                  })}
                </div>
                {questAnswered && (
                  <div className={`feedback-banner ${questOk ? 'ok' : 'err'}`} style={{ fontSize: '0.82rem', padding: '0.6rem 0.75rem' }}>
                    {selectedPlace.miniExplanation}
                  </div>
                )}
              </div>

              <button
                className="btn-outline"
                style={{ justifyContent: 'center', marginTop: 'auto' }}
                onClick={() => onOpenTopic(selectedPlace.linkedTopicId)}
              >
                <BookOpen size={15} /> Passendes Gymnasium-Kapitel lesen →
              </button>
            </>
          )}
        </div>
      </div>

      {/* Quick Fly-To Strip */}
      {gameMode === 'explore' && (
        <div className="atlas-card" style={{ padding: '1rem 1.2rem' }}>
          <div style={{ fontSize: '0.82rem', fontWeight: 800, color: 'var(--ink-muted)', marginBottom: '0.6rem' }}>
            <Flame size={14} style={{ verticalAlign: 'middle', marginRight: 4, color: 'var(--terracotta)' }} />
            Schnellflug auf dem 3D-Globus (klicke einen Ort an, um direkt hinzufliegen):
          </div>
          <div className="chip-row">
            {visiblePlaces.map((p) => {
              const active = p.id === selectedPlace.id;
              const visited = visitedIds.includes(p.id);
              return (
                <button
                  key={p.id}
                  className={`city-chip ${active ? 'active' : ''}`}
                  style={{ fontSize: '0.81rem', padding: '0.38rem 0.75rem' }}
                  onClick={() => handleSelectPlace(p, true)}
                >
                  {visited && !active ? '✓ ' : ''}
                  {p.name}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
