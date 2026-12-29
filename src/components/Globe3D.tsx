import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import {
  BookOpen,
  CheckCircle2,
  Cloud,
  Compass,
  Dices,
  Globe,
  History,
  Landmark,
  Layers,
  MapPin,
  Pause,
  Play,
  RotateCcw,
  Search,
  Sparkles,
  Tag,
  Thermometer,
  X,
  ZoomIn,
  ZoomOut
} from 'lucide-react';
import { GLOBE_PLACES, GlobePlace } from '../data/globeData';
import {
  ALL_COUNTRIES,
  CONTINENT_COLORS,
  CONTINENT_LIST,
  Continent,
  CountryEntry
} from '../data/allCountries';
import {
  createGlobeOverlayTexture,
  GlobeLayer,
  loadRealEarthTextures
} from '../utils/earthTextures';
import {
  fetchGlobalWeatherHubs,
  GlobeWeatherHub,
  tempToColor,
  WEATHER_HUB_IDS
} from '../utils/weatherApi';
import { useLang } from '../i18n/LanguageContext';
import { getLocalizedCountryName, getWmoWeatherInfo } from '../i18n/translations';
import { WeatherPanel } from './WeatherPanel';
import { GeoFactAssistant } from './GeoFactAssistant';

interface Props {
  onReward: (xp: number, reason: string, badgeId?: string) => void;
  onOpenTopic: (topicId: string) => void;
}

type GlobeMode = 'countries' | 'highlights' | 'search';

const GLOBE_RADIUS = 2.12;
const LABEL_POOL_SIZE = 28;

const PRIORITY_IDS = new Set([
  'de', 'fr', 'gb', 'es', 'it', 'pl', 'se', 'no', 'is', 'gr', 'ru', 'ua', 'tr',
  'us', 'ca', 'mx', 'br', 'ar', 'pe', 'cl', 'co',
  'eg', 'za', 'ke', 'ng', 'ma', 'et', 'mg',
  'cn', 'jp', 'in', 'id', 'th', 'sa', 'ir', 'kz', 'kr', 'vn',
  'au', 'nz', 'fj'
]);

function latLonToVec3(lat: number, lon: number, radius: number): THREE.Vector3 {
  const phi = ((lon + 180) * Math.PI) / 180;
  const theta = ((90 - lat) * Math.PI) / 180;
  return new THREE.Vector3(
    -radius * Math.cos(phi) * Math.sin(theta),
    radius * Math.cos(theta),
    radius * Math.sin(phi) * Math.sin(theta)
  );
}

function formatCoords(lat: number, lon: number) {
  return `${Math.abs(Math.round(lat))}°${lat >= 0 ? 'N' : 'S'} / ${Math.abs(Math.round(lon))}°${lon >= 0 ? 'O' : 'W'}`;
}

export const Globe3D: React.FC<Props> = ({ onReward, onOpenTopic }) => {
  const { lang, t, continentName, countryName } = useLang();

  const mountRef = useRef<HTMLDivElement | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const overlayMeshRef = useRef<THREE.Mesh | null>(null);
  const cloudMeshRef = useRef<THREE.Mesh | null>(null);
  const flyTargetRef = useRef<THREE.Vector3 | null>(null);

  const countryHeadMeshRef = useRef<THREE.InstancedMesh | null>(null);
  const countryHitMeshRef = useRef<THREE.InstancedMesh | null>(null);
  const countryStemMeshRef = useRef<THREE.InstancedMesh | null>(null);
  const highlightGroupRef = useRef<THREE.Group | null>(null);
  const pulseRingRef = useRef<THREE.Mesh | null>(null);

  const labelPoolRef = useRef<(HTMLButtonElement | null)[]>([]);
  const labelItemIdRef = useRef<string[]>(Array(LABEL_POOL_SIZE).fill(''));

  const [mode, setMode] = useState<GlobeMode>('countries');
  const [layer, setLayer] = useState<GlobeLayer>('standard');
  const [showClouds, setShowClouds] = useState(true);
  const [showLabels, setShowLabels] = useState(true);
  const [autoSpin, setAutoSpin] = useState(true);

  const [continentFilter, setContinentFilter] = useState<'Alle' | Continent>('Alle');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCountry, setSelectedCountry] = useState<CountryEntry>(
    () => ALL_COUNTRIES.find((c) => c.id === 'de') ?? ALL_COUNTRIES[0]
  );
  const [visitedCountries, setVisitedCountries] = useState<string[]>(['de']);

  // Live weather map hubs for 3D globe weather overlay
  const [weatherHubs, setWeatherHubs] = useState<Record<string, GlobeWeatherHub>>({});

  const [selectedPlace, setSelectedPlace] = useState<GlobePlace>(GLOBE_PLACES[0]);
  const [questAnswers, setQuestAnswers] = useState<Record<string, number>>({});
  const [searchTargetIdx, setSearchTargetIdx] = useState(4);
  const [searchFound, setSearchFound] = useState<string[]>([]);
  const [searchFeedback, setSearchFeedback] = useState<{ ok: boolean; msg: string } | null>(null);
  const [hoverInfo, setHoverInfo] = useState<{ name: string; x: number; y: number } | null>(null);

  // Live refs for 60fps loop
  const langRef = useRef(lang);
  langRef.current = lang;
  const layerRef = useRef(layer);
  layerRef.current = layer;
  const weatherHubsRef = useRef(weatherHubs);
  weatherHubsRef.current = weatherHubs;
  const modeRef = useRef(mode);
  modeRef.current = mode;
  const autoSpinRef = useRef(autoSpin);
  autoSpinRef.current = autoSpin;
  const showLabelsRef = useRef(showLabels);
  showLabelsRef.current = showLabels;
  const continentRef = useRef(continentFilter);
  continentRef.current = continentFilter;
  const selectedCountryRef = useRef(selectedCountry);
  selectedCountryRef.current = selectedCountry;
  const selectedPlaceRef = useRef(selectedPlace);
  selectedPlaceRef.current = selectedPlace;
  const searchTargetRef = useRef(GLOBE_PLACES[searchTargetIdx]);
  searchTargetRef.current = GLOBE_PLACES[searchTargetIdx];

  // Fetch live global weather hubs once on mount for the 3D Live Weather layer!
  useEffect(() => {
    const hubCountries = WEATHER_HUB_IDS.map((id) => ALL_COUNTRIES.find((c) => c.id === id)).filter(
      (c): c is CountryEntry => Boolean(c)
    );
    fetchGlobalWeatherHubs(hubCountries.map((c) => ({ id: c.id, lat: c.lat, lon: c.lon })))
      .then((list) => {
        const byId: Record<string, GlobeWeatherHub> = {};
        list.forEach((h) => {
          byId[h.countryId] = h;
        });
        setWeatherHubs(byId);
      })
      .catch(() => {
        // silently ignore if offline
      });
  }, []);

  const filteredCountries = useMemo(() => {
    const base =
      continentFilter === 'Alle'
        ? ALL_COUNTRIES
        : ALL_COUNTRIES.filter((c) => c.continent === continentFilter);
    return [...base].sort((a, b) =>
      getLocalizedCountryName(a.id, a.name, lang).localeCompare(
        getLocalizedCountryName(b.id, b.name, lang),
        lang
      )
    );
  }, [continentFilter, lang]);

  // Trilingual search (matches DE, RU, EN country names + capital!)
  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return ALL_COUNTRIES.filter((c) => {
      const deName = c.name.toLowerCase();
      const ruName = getLocalizedCountryName(c.id, c.name, 'ru').toLowerCase();
      const enName = getLocalizedCountryName(c.id, c.name, 'en').toLowerCase();
      const cap = c.capital.toLowerCase();
      return deName.includes(q) || ruName.includes(q) || enName.includes(q) || cap.includes(q);
    }).slice(0, 8);
  }, [searchQuery]);

  const flyToLatLon = (lat: number, lon: number, targetDist = 3.55) => {
    const dir = latLonToVec3(lat, lon, 1).normalize();
    flyTargetRef.current = dir.multiplyScalar(targetDist);
    setAutoSpin(false);
  };

  const handleSelectCountry = (country: CountryEntry, closeZoom = false) => {
    setSelectedCountry(country);
    setSearchQuery('');
    const dist = closeZoom ? 2.74 : 3.45;
    flyToLatLon(country.lat, country.lon, dist);
    if (!visitedCountries.includes(country.id)) {
      const nextCount = visitedCountries.length + 1;
      setVisitedCountries((prev) => (prev.includes(country.id) ? prev : [...prev, country.id]));
      if (nextCount === 3) {
        onReward(25, '3 Länder & Hauptstädte auf dem 3D-Globus erkundet!', 'globus-kapitaen');
      } else if (nextCount === 10) {
        onReward(35, '10 Länder auf der ganzen Welt entdeckt!');
      } else if (nextCount === 25) {
        onReward(50, '25 Länder bereist – echter Weltentdecker!');
      }
    }
  };

  const handleSelectPlace = (place: GlobePlace, fly = true) => {
    if (modeRef.current === 'search') {
      const target = searchTargetRef.current;
      if (place.id === target.id) {
        setSelectedPlace(place);
        if (fly) flyToLatLon(place.lat, place.lon, 4.1);
        setSearchFeedback({
          ok: true,
          msg: `Volltreffer! Du hast ${place.name} (${place.region}) auf dem 3D-Globus gefunden!`
        });
        if (!searchFound.includes(place.id)) {
          setSearchFound((prev) => (prev.includes(place.id) ? prev : [...prev, place.id]));
          onReward(30, `3D-Globus-Suchspiel: ${place.name} entdeckt!`, 'globus-kapitaen');
        }
      } else {
        setSearchFeedback({
          ok: false,
          msg: `Das war ${place.name} (${place.region}). Dreh den Globus weiter und versuch es nochmal!`
        });
      }
      return;
    }

    setSelectedPlace(place);
    if (fly) flyToLatLon(place.lat, place.lon, 3.85);
  };

  const handleSelectCountryRef = useRef(handleSelectCountry);
  handleSelectCountryRef.current = handleSelectCountry;
  const handleSelectPlaceRef = useRef(handleSelectPlace);
  handleSelectPlaceRef.current = handleSelectPlace;

  const countryVectors = useMemo(
    () =>
      ALL_COUNTRIES.map((c) => ({
        country: c,
        surface: latLonToVec3(c.lat, c.lon, GLOBE_RADIUS),
        head: latLonToVec3(c.lat, c.lon, GLOBE_RADIUS + 0.068),
        labelPos: latLonToVec3(c.lat, c.lon, GLOBE_RADIUS + 0.088),
        normal: latLonToVec3(c.lat, c.lon, 1).normalize()
      })),
    []
  );

  const highlightVectors = useMemo(
    () =>
      GLOBE_PLACES.map((p) => ({
        place: p,
        labelPos: latLonToVec3(p.lat, p.lon, GLOBE_RADIUS + 0.16),
        normal: latLonToVec3(p.lat, p.lon, 1).normalize()
      })),
    []
  );

  // Build Photorealistic Three.js Globe Scene
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 520;
    const isNarrow = width < 520;
    const camera = new THREE.PerspectiveCamera(isNarrow ? 47 : 39, width / height, 0.05, 100);
    camera.position.copy(latLonToVec3(46, 12, isNarrow ? 5.65 : 5.05));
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
    controls.minDistance = 2.42;
    controls.maxDistance = 8.4;
    controls.zoomSpeed = 1.05;
    controlsRef.current = controls;

    controls.addEventListener('start', () => {
      flyTargetRef.current = null;
    });

    scene.add(new THREE.HemisphereLight(0xe0f2fe, 0x1e3a5f, 1.08));
    const sunLight = new THREE.DirectionalLight(0xfffaf0, 2.35);
    sunLight.position.set(7.5, 5.0, 7.5);
    scene.add(sunLight);
    const rimLight = new THREE.DirectionalLight(0x38bdf8, 0.72);
    rimLight.position.set(-8, -2, -6);
    scene.add(rimLight);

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
    scene.add(new THREE.Points(starGeo, new THREE.PointsMaterial({ size: 0.08, vertexColors: true, transparent: true, opacity: 0.82 })));

    const { dayMap, normalMap, specularMap, cloudMap } = loadRealEarthTextures(maxAniso);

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

    const overlayGeo = new THREE.SphereGeometry(GLOBE_RADIUS * 1.004, 72, 54);
    const overlayMat = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.94, depthWrite: false });
    const overlayMesh = new THREE.Mesh(overlayGeo, overlayMat);
    overlayMesh.visible = false;
    scene.add(overlayMesh);
    overlayMeshRef.current = overlayMesh;

    const cloudGeo = new THREE.SphereGeometry(GLOBE_RADIUS * 1.012, 72, 54);
    const cloudMat = new THREE.MeshPhongMaterial({ map: cloudMap, transparent: true, opacity: 0.65, depthWrite: false });
    const cloudMesh = new THREE.Mesh(cloudGeo, cloudMat);
    scene.add(cloudMesh);
    cloudMeshRef.current = cloudMesh;

    const innerAtmoGeo = new THREE.SphereGeometry(GLOBE_RADIUS * 1.016, 72, 54);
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
          gl_FragColor = vec4(0.36, 0.76, 1.0, glow * 0.76);
        }
      `,
      blending: THREE.AdditiveBlending,
      transparent: true,
      depthWrite: false
    });
    scene.add(new THREE.Mesh(innerAtmoGeo, innerAtmoMat));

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

    const count = ALL_COUNTRIES.length;
    const headGeo = new THREE.SphereGeometry(0.018, 12, 12);
    const headMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0x333333,
      emissiveIntensity: 0.55,
      roughness: 0.25
    });
    const countryHeads = new THREE.InstancedMesh(headGeo, headMat, count);
    countryHeads.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    scene.add(countryHeads);
    countryHeadMeshRef.current = countryHeads;

    const stemGeo = new THREE.CylinderGeometry(0.004, 0.0025, 0.068, 6);
    const stemMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.85 });
    const countryStems = new THREE.InstancedMesh(stemGeo, stemMat, count);
    countryStems.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    scene.add(countryStems);
    countryStemMeshRef.current = countryStems;

    const hitGeo = new THREE.SphereGeometry(0.065, 8, 8);
    const hitMat = new THREE.MeshBasicMaterial({ visible: false });
    const countryHits = new THREE.InstancedMesh(hitGeo, hitMat, count);
    countryHits.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    scene.add(countryHits);
    countryHitMeshRef.current = countryHits;

    const highlightGroup = new THREE.Group();
    scene.add(highlightGroup);
    highlightGroupRef.current = highlightGroup;

    const ringGeo = new THREE.RingGeometry(0.036, 0.064, 32);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xfef08a,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.96
    });
    const pulseRing = new THREE.Mesh(ringGeo, ringMat);
    scene.add(pulseRing);
    pulseRingRef.current = pulseRing;

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let downPos = { x: 0, y: 0 };

    const raycastTarget = (clientX: number, clientY: number): { kind: 'country'; country: CountryEntry } | { kind: 'place'; place: GlobePlace } | null => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);

      if (modeRef.current === 'countries') {
        const hits = raycaster.intersectObject(countryHits, false);
        if (hits.length > 0 && hits[0].instanceId !== undefined) {
          const c = ALL_COUNTRIES[hits[0].instanceId];
          if (c && (continentRef.current === 'Alle' || c.continent === continentRef.current)) {
            const camDir = camera.position.clone().normalize();
            if (countryVectors[hits[0].instanceId].normal.dot(camDir) > 0.05) {
              return { kind: 'country', country: c };
            }
          }
        }
        return null;
      }

      const hitTargets: THREE.Object3D[] = [];
      highlightGroup.children.forEach((child) => {
        if (child.visible) {
          const hm = child.getObjectByName('hit');
          if (hm) hitTargets.push(hm);
        }
      });
      const hits = raycaster.intersectObjects(hitTargets, false);
      if (hits.length > 0) {
        const pid = hits[0].object.userData.placeId as string;
        const p = GLOBE_PLACES.find((x) => x.id === pid);
        if (p) return { kind: 'place', place: p };
      }
      return null;
    };

    const onPointerDown = (e: PointerEvent) => {
      downPos = { x: e.clientX, y: e.clientY };
    };

    const onPointerUp = (e: PointerEvent) => {
      if (Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y) > 8) return;
      const res = raycastTarget(e.clientX, e.clientY);
      if (!res) return;
      if (res.kind === 'country') {
        handleSelectCountryRef.current(res.country, false);
      } else {
        handleSelectPlaceRef.current(res.place, true);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      const res = raycastTarget(e.clientX, e.clientY);
      if (res) {
        renderer.domElement.style.cursor = 'pointer';
        let label = '';
        if (res.kind === 'country') {
          const locName = getLocalizedCountryName(res.country.id, res.country.name, langRef.current);
          const hub = weatherHubsRef.current[res.country.id];
          const wStr = hub
            ? ` · ${getWmoWeatherInfo(hub.weatherCode, hub.isDay, langRef.current).icon} ${Math.round(hub.temperature)}°C`
            : '';
          label = `${locName} · ${res.country.capital}${wStr}`;
        } else {
          label = modeRef.current === 'search' ? '❓' : `${res.place.name} · ${res.place.region}`;
        }
        setHoverInfo({ name: label, x: e.clientX - rect.left, y: e.clientY - rect.top });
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

    const projVec = new THREE.Vector3();
    const camDir = new THREE.Vector3();
    let animId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      cloudMesh.rotation.y = t * 0.011;

      if (flyTargetRef.current) {
        camera.position.lerp(flyTargetRef.current, 0.09);
        camera.position.setLength(
          THREE.MathUtils.lerp(camera.position.length(), flyTargetRef.current.length(), 0.09)
        );
        if (camera.position.distanceTo(flyTargetRef.current) < 0.03) {
          flyTargetRef.current = null;
        }
      } else if (autoSpinRef.current) {
        const angle = 0.0016;
        const x = camera.position.x;
        const z = camera.position.z;
        camera.position.x = x * Math.cos(angle) - z * Math.sin(angle);
        camera.position.z = x * Math.sin(angle) + z * Math.cos(angle);
      }

      const right = new THREE.Vector3().crossVectors(camera.up, camera.position).normalize();
      sunLight.position
        .copy(camera.position)
        .normalize()
        .multiplyScalar(7.5)
        .addScaledVector(right, -3.8)
        .add(new THREE.Vector3(0, 2.8, 0));

      const camDist = camera.position.length();
      controls.rotateSpeed = THREE.MathUtils.clamp((camDist - 2.15) * 0.34, 0.14, 0.85);

      if (pulseRingRef.current) {
        const s = 1 + Math.sin(t * 4.5) * 0.3;
        pulseRingRef.current.scale.set(s, s, s);
      }

      controls.update();
      renderer.render(scene, camera);

      // --- Smart 3D Label / Live Weather Badge Projection ---
      const cw = container.clientWidth || 640;
      const ch = container.clientHeight || 520;
      camDir.copy(camera.position).normalize();
      const isWeatherLayer = layerRef.current === 'weather';
      const labelsEnabled = (showLabelsRef.current || isWeatherLayer) && modeRef.current !== 'search';

      const placed: { x: number; y: number }[] = [];
      const minDX = isWeatherLayer ? (cw < 500 ? 78 : 96) : (cw < 500 ? 64 : 80);
      const minDY = cw < 500 ? 22 : 25;
      let poolIdx = 0;

      if (labelsEnabled) {
        if (modeRef.current === 'countries') {
          const activeCont = continentRef.current;
          const selId = selectedCountryRef.current.id;
          const isZoomedClose = camDist < 3.6;
          const curLang = langRef.current;
          const hubsMap = weatherHubsRef.current;

          const candidates: { id: string; text: string; color: string; x: number; y: number; dot: number; score: number; isSel: boolean; isWeather: boolean }[] = [];

          for (const item of countryVectors) {
            const c = item.country;
            if (activeCont !== 'Alle' && c.continent !== activeCont) continue;
            const hub = hubsMap[c.id];
            if (isWeatherLayer && !hub && c.id !== selId) continue;

            const dot = item.normal.dot(camDir);
            if (dot < 0.24) continue;

            projVec.copy(item.labelPos).project(camera);
            if (projVec.z > 1) continue;
            const sx = (projVec.x * 0.5 + 0.5) * cw;
            const sy = (-projVec.y * 0.5 + 0.5) * ch;
            if (sx < 28 || sx > cw - 28 || sy < 44 || sy > ch - 52) continue;

            const isSel = c.id === selId;
            const locName = getLocalizedCountryName(c.id, c.name, curLang);
            const isPriority = PRIORITY_IDS.has(c.id);

            let text = locName;
            let color = CONTINENT_COLORS[c.continent];
            let weatherBadge = false;

            if (isWeatherLayer && hub) {
              const wInfo = getWmoWeatherInfo(hub.weatherCode, hub.isDay, curLang);
              text = `${wInfo.icon} ${Math.round(hub.temperature)}° ${c.capital.split(' (')[0]}`;
              color = tempToColor(hub.temperature);
              weatherBadge = true;
            }

            const score = (isSel ? 100 : 0) + (weatherBadge ? 8 : 0) + (isPriority && !isZoomedClose ? 2.5 : 0) + dot * 3.0;
            candidates.push({ id: c.id, text, color, x: sx, y: sy, dot, score, isSel, isWeather: weatherBadge });
          }

          candidates.sort((a, b) => b.score - a.score);

          for (const cand of candidates) {
            if (poolIdx >= LABEL_POOL_SIZE) break;
            if (!cand.isSel) {
              let collides = false;
              for (const p of placed) {
                if (Math.abs(cand.x - p.x) < minDX && Math.abs(cand.y - p.y) < minDY) {
                  collides = true;
                  break;
                }
              }
              if (collides) continue;
            }
            placed.push({ x: cand.x, y: cand.y });
            const el = labelPoolRef.current[poolIdx];
            if (el) {
              labelItemIdRef.current[poolIdx] = `c:${cand.id}`;
              el.style.transform = `translate3d(${cand.x.toFixed(1)}px, ${(cand.y - 10).toFixed(1)}px, 0) translate(-50%, -100%)`;
              el.style.opacity = String(Math.min(1, (cand.dot - 0.24) * 4));
              el.style.pointerEvents = 'auto';
              el.className = `globe-pin-label ${cand.isSel ? 'selected' : ''} ${cand.isWeather ? 'weather-badge-pin' : ''}`;
              const dotSpan = el.firstElementChild as HTMLElement | null;
              const txtSpan = el.lastElementChild as HTMLElement | null;
              if (dotSpan) dotSpan.style.background = cand.color;
              if (txtSpan && txtSpan.textContent !== cand.text) txtSpan.textContent = cand.text;
            }
            poolIdx++;
          }
        } else {
          const selId = selectedPlaceRef.current.id;
          for (const item of highlightVectors) {
            if (poolIdx >= LABEL_POOL_SIZE) break;
            const dot = item.normal.dot(camDir);
            if (dot < 0.22) continue;
            projVec.copy(item.labelPos).project(camera);
            const sx = (projVec.x * 0.5 + 0.5) * cw;
            const sy = (-projVec.y * 0.5 + 0.5) * ch;
            const isSel = item.place.id === selId;
            const el = labelPoolRef.current[poolIdx];
            if (el) {
              labelItemIdRef.current[poolIdx] = `p:${item.place.id}`;
              el.style.transform = `translate3d(${sx.toFixed(1)}px, ${(sy - 12).toFixed(1)}px, 0) translate(-50%, -100%)`;
              el.style.opacity = String(Math.min(1, (dot - 0.22) * 3.5));
              el.style.pointerEvents = 'auto';
              el.className = `globe-pin-label ${isSel ? 'selected' : ''}`;
              const dotSpan = el.firstElementChild as HTMLElement | null;
              const txtSpan = el.lastElementChild as HTMLElement | null;
              const shortName = item.place.name.split(' &')[0].split(' (')[0];
              if (dotSpan) dotSpan.style.background = item.place.pinColor;
              if (txtSpan && txtSpan.textContent !== shortName) txtSpan.textContent = shortName;
            }
            poolIdx++;
          }
        }
      }

      for (let i = poolIdx; i < LABEL_POOL_SIZE; i++) {
        const el = labelPoolRef.current[i];
        if (el) {
          el.style.opacity = '0';
          el.style.pointerEvents = 'none';
        }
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
      headGeo.dispose();
      headMat.dispose();
      stemGeo.dispose();
      stemMat.dispose();
      hitGeo.dispose();
      hitMat.dispose();
      renderer.dispose();
    };
  }, [countryVectors, highlightVectors]);

  // Update transparent educational overlay sphere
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

  // Toggle clouds visibility (keep clouds ON during both Satellite & Live Weather!)
  useEffect(() => {
    if (cloudMeshRef.current) {
      cloudMeshRef.current.visible = showClouds && (layer === 'standard' || layer === 'weather');
    }
  }, [showClouds, layer]);

  // Update 196 InstancedMesh country pins (temperature-colored in Live Weather layer!)
  useEffect(() => {
    const heads = countryHeadMeshRef.current;
    const stems = countryStemMeshRef.current;
    const hits = countryHitMeshRef.current;
    const hlGroup = highlightGroupRef.current;
    const ring = pulseRingRef.current;

    const isCountries = mode === 'countries';
    const isWeatherLayer = layer === 'weather';

    if (heads && stems && hits) {
      heads.visible = isCountries;
      stems.visible = isCountries;
      hits.visible = isCountries;

      if (isCountries) {
        const dummy = new THREE.Object3D();
        const up = new THREE.Vector3(0, 1, 0);
        const col = new THREE.Color();

        countryVectors.forEach((item, idx) => {
          const visible = continentFilter === 'Alle' || item.country.continent === continentFilter;
          const isSel = item.country.id === selectedCountry.id;
          const hub = weatherHubs[item.country.id];

          if (!visible) {
            dummy.position.set(0, 0, 0);
            dummy.scale.set(0, 0, 0);
            dummy.updateMatrix();
            heads.setMatrixAt(idx, dummy.matrix);
            stems.setMatrixAt(idx, dummy.matrix);
            hits.setMatrixAt(idx, dummy.matrix);
            return;
          }

          dummy.position.copy(item.head);
          dummy.quaternion.identity();
          const sc = isSel ? 1.55 : isWeatherLayer && hub ? 1.35 : 1.0;
          dummy.scale.set(sc, sc, sc);
          dummy.updateMatrix();
          heads.setMatrixAt(idx, dummy.matrix);

          if (isSel) {
            col.set('#fef08a');
          } else if (isWeatherLayer && hub) {
            col.set(tempToColor(hub.temperature));
          } else {
            col.set(CONTINENT_COLORS[item.country.continent]);
          }
          heads.setColorAt(idx, col);

          dummy.position.copy(item.normal.clone().multiplyScalar(GLOBE_RADIUS + 0.034));
          dummy.quaternion.setFromUnitVectors(up, item.normal);
          dummy.scale.set(1, isSel ? 1.3 : 1, 1);
          dummy.updateMatrix();
          stems.setMatrixAt(idx, dummy.matrix);

          dummy.position.copy(item.head);
          dummy.quaternion.identity();
          dummy.scale.set(1, 1, 1);
          dummy.updateMatrix();
          hits.setMatrixAt(idx, dummy.matrix);
        });

        heads.instanceMatrix.needsUpdate = true;
        if (heads.instanceColor) heads.instanceColor.needsUpdate = true;
        stems.instanceMatrix.needsUpdate = true;
        hits.instanceMatrix.needsUpdate = true;
      }
    }

    if (hlGroup) {
      hlGroup.visible = !isCountries;
      while (hlGroup.children.length > 0) {
        hlGroup.remove(hlGroup.children[0]);
      }
      if (!isCountries) {
        GLOBE_PLACES.forEach((place) => {
          const pinContainer = new THREE.Group();
          const surfacePos = latLonToVec3(place.lat, place.lon, GLOBE_RADIUS);
          const normal = surfacePos.clone().normalize();
          const headPos = normal.clone().multiplyScalar(GLOBE_RADIUS + 0.14);
          const isSelected = selectedPlace.id === place.id && mode === 'highlights';
          const colorHex = mode === 'search' ? '#fbbf24' : place.pinColor;

          const stem = new THREE.Mesh(
            new THREE.CylinderGeometry(0.008, 0.005, 0.14, 10),
            new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xffffff, emissiveIntensity: 0.4 })
          );
          stem.position.copy(normal.clone().multiplyScalar(GLOBE_RADIUS + 0.07));
          stem.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), normal);
          pinContainer.add(stem);

          const head = new THREE.Mesh(
            new THREE.SphereGeometry(isSelected ? 0.052 : 0.04, 16, 16),
            new THREE.MeshStandardMaterial({
              color: new THREE.Color(colorHex),
              emissive: new THREE.Color(colorHex),
              emissiveIntensity: isSelected ? 0.85 : 0.45,
              roughness: 0.2
            })
          );
          head.position.copy(headPos);
          pinContainer.add(head);

          const hit = new THREE.Mesh(
            new THREE.SphereGeometry(0.14, 10, 10),
            new THREE.MeshBasicMaterial({ visible: false })
          );
          hit.name = 'hit';
          hit.position.copy(headPos);
          hit.userData = { placeId: place.id };
          pinContainer.add(hit);

          hlGroup.add(pinContainer);
        });
      }
    }

    if (ring) {
      if (mode === 'search') {
        ring.visible = false;
      } else {
        const lat = isCountries ? selectedCountry.lat : selectedPlace.lat;
        const lon = isCountries ? selectedCountry.lon : selectedPlace.lon;
        const pos = latLonToVec3(lat, lon, GLOBE_RADIUS + 0.018);
        const normal = pos.clone().normalize();
        ring.visible = true;
        ring.position.copy(pos);
        ring.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), normal);
      }
    }
  }, [mode, layer, continentFilter, selectedCountry, selectedPlace, countryVectors, weatherHubs]);

  const zoomCamera = (factor: number) => {
    const cam = cameraRef.current;
    if (!cam) return;
    cam.position.setLength(THREE.MathUtils.clamp(cam.position.length() * factor, 2.42, 8.4));
  };

  const resetToEurope = () => {
    flyToLatLon(48, 12, 4.9);
  };

  const handleRandomCountry = () => {
    const pool = filteredCountries.length > 0 ? filteredCountries : ALL_COUNTRIES;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    handleSelectCountry(pick, true);
  };

  const handlePoolLabelClick = (idx: number) => {
    const token = labelItemIdRef.current[idx];
    if (!token) return;
    if (token.startsWith('c:')) {
      const id = token.slice(2);
      const found = ALL_COUNTRIES.find((c) => c.id === id);
      if (found) handleSelectCountry(found, false);
    } else if (token.startsWith('p:')) {
      const id = token.slice(2);
      const found = GLOBE_PLACES.find((p) => p.id === id);
      if (found) handleSelectPlace(found, true);
    }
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

  // Weather target follows active selection (selected country OR selected highlight!)
  const weatherTarget =
    mode === 'countries'
      ? {
          isoId: selectedCountry.id,
          nameDe: selectedCountry.name,
          capital: selectedCountry.capital.split(' (')[0],
          climateZone: selectedCountry.climateZone,
          lat: selectedCountry.lat,
          lon: selectedCountry.lon
        }
      : {
          isoId: 'de',
          nameDe: selectedPlace.region,
          capital: selectedPlace.name.split(' &')[0],
          climateZone: selectedPlace.climateZone,
          lat: selectedPlace.lat,
          lon: selectedPlace.lon
        };

  return (
    <div style={{ display: 'grid', gap: '1.25rem' }}>
      {/* Top Mode, Search & Layer Bar */}
      <div className="atlas-card" style={{ padding: '1rem 1.25rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.85rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Globe size={20} color="var(--ocean)" />
              <h2 style={{ fontSize: '1.42rem' }}>{t('globeHeading', { count: ALL_COUNTRIES.length })}</h2>
            </div>
            <p style={{ margin: '0.2rem 0 0', color: 'var(--ink-soft)', fontSize: '0.88rem' }}>
              {t('globeSub')}
            </p>
          </div>

          <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
            <button
              className={`subtab-btn ${mode === 'countries' ? 'active' : ''}`}
              style={{ padding: '0.48rem 0.85rem', fontSize: '0.84rem' }}
              onClick={() => {
                setMode('countries');
                setSearchFeedback(null);
              }}
            >
              <Globe size={15} /> {t('modeCountries', { count: ALL_COUNTRIES.length })} ({visitedCountries.length})
            </button>
            <button
              className={`subtab-btn ${mode === 'highlights' ? 'active' : ''}`}
              style={{ padding: '0.48rem 0.85rem', fontSize: '0.84rem' }}
              onClick={() => {
                setMode('highlights');
                setSearchFeedback(null);
              }}
            >
              <Compass size={15} /> {t('modeHighlights')}
            </button>
            <button
              className={`subtab-btn ${mode === 'search' ? 'active' : ''}`}
              style={{ padding: '0.48rem 0.85rem', fontSize: '0.84rem' }}
              onClick={() => {
                setMode('search');
                setSearchFeedback(null);
                setAutoSpin(false);
              }}
            >
              <Search size={15} /> {t('modeSearch')} ({searchFound.length})
            </button>
          </div>
        </div>

        {/* Trilingual Search Input + Random button */}
        {mode === 'countries' && (
          <div className="country-search-bar-row">
            <div className="country-search-box">
              <Search size={16} color="var(--ink-muted)" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t('searchPlaceholder')}
                aria-label={t('searchPlaceholder')}
              />
              {searchQuery && (
                <button className="clear-search-btn" onClick={() => setSearchQuery('')} aria-label="Clear search">
                  <X size={15} />
                </button>
              )}

              {searchResults.length > 0 && (
                <div className="country-search-dropdown">
                  {searchResults.map((c) => (
                    <button
                      key={c.id}
                      className="country-search-item"
                      onClick={() => handleSelectCountry(c, true)}
                    >
                      <span>
                        <span className="globe-pin-dot" style={{ background: CONTINENT_COLORS[c.continent], display: 'inline-block', marginRight: 7 }} />
                        <strong>{countryName(c.id, c.name)}</strong>
                        <span style={{ color: 'var(--ink-muted)', marginLeft: 6 }}>· {c.capital}</span>
                      </span>
                      <span className="grade-pill" style={{ fontSize: '0.7rem', padding: '0.12rem 0.45rem' }}>
                        {continentName(c.continent)}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button className="btn-ocean" style={{ padding: '0.52rem 0.9rem', fontSize: '0.84rem' }} onClick={handleRandomCountry}>
              <Dices size={16} /> {t('randomCountry')}
            </button>
          </div>
        )}

        {/* Layer Switcher (with NEW Live Weather 3D layer!) + Continent Filter */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.65rem', marginTop: '0.8rem', paddingTop: '0.8rem', borderTop: '1px dashed var(--parchment-border)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '0.78rem', fontWeight: 800, color: 'var(--ink-muted)' }}>
              <Layers size={14} style={{ verticalAlign: 'middle', marginRight: 3 }} /> {t('layerLabel')}
            </span>
            {(
              [
                ['standard', t('layerStandard')],
                ['weather', t('layerWeather')],
                ['klima', t('layerKlima')],
                ['tektonik', t('layerTektonik')],
                ['gradnetz', t('layerGradnetz')]
              ] as [GlobeLayer, string][]
            ).map(([key, label]) => (
              <button
                key={key}
                className={`city-chip ${layer === key ? 'active' : ''}`}
                style={{ padding: '0.32rem 0.7rem', fontSize: '0.79rem' }}
                onClick={() => setLayer(key)}
              >
                {label}
              </button>
            ))}
          </div>

          {mode === 'countries' && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.32rem', flexWrap: 'wrap' }}>
              <button
                className="btn-outline"
                style={{
                  padding: '0.28rem 0.6rem',
                  fontSize: '0.76rem',
                  background: continentFilter === 'Alle' ? 'var(--ocean-soft)' : undefined,
                  borderColor: continentFilter === 'Alle' ? 'var(--ocean)' : undefined
                }}
                onClick={() => setContinentFilter('Alle')}
              >
                {t('allLabel')} ({ALL_COUNTRIES.length})
              </button>
              {CONTINENT_LIST.map((cont) => {
                const count = ALL_COUNTRIES.filter((c) => c.continent === cont).length;
                const active = continentFilter === cont;
                return (
                  <button
                    key={cont}
                    className="btn-outline"
                    style={{
                      padding: '0.28rem 0.58rem',
                      fontSize: '0.76rem',
                      background: active ? 'var(--ocean-soft)' : undefined,
                      borderColor: active ? CONTINENT_COLORS[cont] : undefined
                    }}
                    onClick={() => {
                      setContinentFilter(cont);
                      const first = ALL_COUNTRIES.find((c) => c.continent === cont);
                      if (first) flyToLatLon(first.lat, first.lon, 4.7);
                    }}
                  >
                    <span className="globe-pin-dot" style={{ background: CONTINENT_COLORS[cont] }} />
                    {continentName(cont)} ({count})
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Main 3D Stage + Inspector Split */}
      <div className="globe-layout">
        <div className="globe-stage-card">
          <div ref={mountRef} className="globe-canvas-wrap" />

          {/* Smart 3D Labels & Live Weather Badges */}
          <div className="globe-labels-layer">
            {Array.from({ length: LABEL_POOL_SIZE }).map((_, idx) => (
              <button
                key={idx}
                ref={(el) => {
                  labelPoolRef.current[idx] = el;
                }}
                className="globe-pin-label"
                style={{ opacity: 0, pointerEvents: 'none' }}
                onClick={() => handlePoolLabelClick(idx)}
              >
                <span className="globe-pin-dot" />
                <span />
              </button>
            ))}
          </div>

          {hoverInfo && (
            <div
              className="globe-tooltip"
              style={{ left: Math.min(hoverInfo.x + 14, 380), top: Math.max(12, hoverInfo.y - 36) }}
            >
              {hoverInfo.name}
            </div>
          )}

          <div className="globe-hud-top">
            <span className="hud-desktop-hint">{t('hudDesktop')}</span>
            <span className="hud-mobile-hint">{t('hudMobile')}</span>
          </div>

          {/* Temperature Legend when Live Weather Layer is active */}
          {layer === 'weather' && (
            <div className="weather-legend-pill">
              <span style={{ color: '#38bdf8' }}>● ≤0°</span>
              <span style={{ color: '#06b6d4' }}>● 10°</span>
              <span style={{ color: '#22c55e' }}>● 20°</span>
              <span style={{ color: '#f59e0b' }}>● 29°</span>
              <span style={{ color: '#ef4444' }}>● 30°+</span>
            </div>
          )}

          <div className="globe-hud-bottom">
            <button className="hud-btn" onClick={() => setAutoSpin((v) => !v)}>
              {autoSpin ? <Pause size={14} /> : <Play size={14} />}
              <span>{autoSpin ? t('btnStop') : t('btnSpin')}</span>
            </button>
            <button className="hud-btn" onClick={() => setShowClouds((v) => !v)}>
              <Cloud size={14} />
              <span>{showClouds ? t('btnCloudsOn') : t('btnCloudsOff')}</span>
            </button>
            {mode !== 'search' && (
              <button className="hud-btn" onClick={() => setShowLabels((v) => !v)}>
                <Tag size={14} />
                <span>{showLabels ? t('btnNamesOn') : t('btnNamesOff')}</span>
              </button>
            )}
            <button className="hud-btn" onClick={() => zoomCamera(0.8)} aria-label="Zoom In">
              <ZoomIn size={15} />
            </button>
            <button className="hud-btn" onClick={() => zoomCamera(1.22)} aria-label="Zoom Out">
              <ZoomOut size={15} />
            </button>
            <button className="hud-btn" onClick={resetToEurope}>
              <RotateCcw size={14} /> {t('btnEurope')}
            </button>
          </div>
        </div>

        {/* Right Panel: Country Inspector OR Highlights OR Search Mission */}
        <div className="atlas-card" style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          {mode === 'countries' && (
            <>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.5rem' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.78rem', fontWeight: 800, color: 'var(--ocean)' }}>
                    <span className="globe-pin-dot" style={{ background: CONTINENT_COLORS[selectedCountry.continent] }} />
                    {continentName(selectedCountry.continent)} · {formatCoords(selectedCountry.lat, selectedCountry.lon)}
                  </div>
                  <h3 style={{ fontSize: '1.5rem', marginTop: '0.18rem' }}>
                    {countryName(selectedCountry.id, selectedCountry.name)}
                  </h3>
                  {lang !== 'de' && (
                    <div style={{ fontSize: '0.76rem', color: 'var(--ink-muted)', fontWeight: 600 }}>
                      DE: {selectedCountry.name}
                    </div>
                  )}
                </div>
                <button
                  className="btn-ocean"
                  style={{ padding: '0.42rem 0.72rem', fontSize: '0.78rem', flexShrink: 0 }}
                  onClick={() => flyToLatLon(selectedCountry.lat, selectedCountry.lon, 2.74)}
                >
                  <ZoomIn size={14} /> {t('btnZoomClose')}
                </button>
              </div>

              {/* Capital & Climate Banner */}
              <div
                style={{
                  background: 'linear-gradient(135deg, #0d545c 0%, #1d6452 100%)',
                  color: '#fffdf8',
                  borderRadius: '14px',
                  padding: '0.9rem 1.05rem',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: '0.5rem'
                }}
              >
                <div>
                  <div style={{ fontSize: '0.72rem', fontWeight: 800, color: '#fde68a', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                    <Landmark size={13} style={{ verticalAlign: 'middle', marginRight: 4 }} />
                    {t('capitalTitle')}
                  </div>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.28rem', fontWeight: 800, marginTop: '0.1rem' }}>
                    {selectedCountry.capital}
                  </div>
                </div>
                <span
                  style={{
                    fontSize: '0.76rem',
                    fontWeight: 700,
                    background: 'rgba(255,255,255,0.16)',
                    border: '1px solid rgba(255,255,255,0.28)',
                    padding: '0.28rem 0.65rem',
                    borderRadius: '999px'
                  }}
                >
                  <Thermometer size={12} style={{ verticalAlign: 'middle', marginRight: 4 }} />
                  {selectedCountry.climateZone}
                </span>
              </div>

              {/* Interesting Fact about the Capital */}
              <div
                style={{
                  background: 'var(--parchment-bg)',
                  border: '1.5px solid var(--parchment-border)',
                  borderRadius: '13px',
                  padding: '0.9rem 1rem'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.4rem', marginBottom: '0.3rem', flexWrap: 'wrap' }}>
                  <div style={{ fontSize: '0.78rem', fontWeight: 800, color: 'var(--ocean-dark)', textTransform: 'uppercase' }}>
                    <Sparkles size={13} style={{ verticalAlign: 'middle', marginRight: 4, color: 'var(--gold)' }} />
                    {t('capitalFactTitle')} {selectedCountry.capital.split(' (')[0]}
                  </div>
                  {lang !== 'de' && <span className="grade-pill" style={{ fontSize: '0.66rem', padding: '0.1rem 0.42rem' }}>DE</span>}
                </div>
                <p style={{ margin: 0, fontSize: '0.91rem', color: 'var(--ink)' }}>{selectedCountry.capitalFact}</p>
              </div>

              {/* Historical Fact */}
              <div className="merke-box" style={{ margin: 0, padding: '0.9rem 1rem' }}>
                <div className="merke-title" style={{ fontSize: '0.92rem', marginBottom: '0.3rem' }}>
                  <History size={16} />
                  {t('historyFactTitle')}
                </div>
                <p style={{ margin: 0, fontSize: '0.89rem', color: '#422006' }}>{selectedCountry.historyFact}</p>
              </div>

              <div style={{ display: 'flex', gap: '0.5rem', marginTop: 'auto', flexWrap: 'wrap' }}>
                <button className="btn-outline" style={{ flex: 1, justifyContent: 'center', fontSize: '0.82rem' }} onClick={handleRandomCountry}>
                  <Dices size={15} /> {t('nextRandomCountry')}
                </button>
                <button
                  className="btn-outline"
                  style={{ flex: 1, justifyContent: 'center', fontSize: '0.82rem' }}
                  onClick={() => onOpenTopic(selectedCountry.continent === 'Europa' ? 'europa' : 'klima')}
                >
                  <BookOpen size={15} /> {t('openMatchingChapter')}
                </button>
              </div>
            </>
          )}

          {mode === 'highlights' && (
            <>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.5rem' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.78rem', fontWeight: 800, color: 'var(--ocean)' }}>
                    <MapPin size={14} /> {selectedPlace.region}
                  </div>
                  <h3 style={{ fontSize: '1.42rem', marginTop: '0.15rem' }}>{selectedPlace.name}</h3>
                </div>
                <span className="mono grade-pill">{formatCoords(selectedPlace.lat, selectedPlace.lon)}</span>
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
                  <div className="kpi-value" style={{ fontSize: '0.86rem' }}>{selectedPlace.statValue}</div>
                </div>
              </div>

              <div style={{ background: 'var(--parchment-bg)', border: '1px solid var(--parchment-border)', borderRadius: '12px', padding: '0.85rem 1rem' }}>
                <div style={{ fontSize: '0.78rem', fontWeight: 800, color: 'var(--terracotta)', textTransform: 'uppercase', marginBottom: '0.3rem' }}>
                  Was passiert hier? ({selectedPlace.climateZone})
                </div>
                <p style={{ margin: 0, fontSize: '0.89rem', color: 'var(--ink)' }}>{selectedPlace.whatHappensHere}</p>
              </div>

              <div style={{ background: '#fff', border: '1.5px solid var(--parchment-border)', borderRadius: '12px', padding: '0.8rem 0.9rem' }}>
                <div style={{ fontSize: '0.78rem', fontWeight: 800, color: 'var(--gold)', marginBottom: '0.3rem' }}>
                  <Sparkles size={13} style={{ verticalAlign: 'middle', marginRight: 4 }} />
                  Vor-Ort-Quiz (+20 XP)
                </div>
                <div style={{ fontWeight: 700, fontSize: '0.86rem', marginBottom: '0.45rem' }}>{selectedPlace.miniQuestion}</div>
                <div className="option-list" style={{ margin: 0, gap: '0.35rem' }}>
                  {selectedPlace.miniOptions.map((opt, i) => {
                    const showRight = questAnswered && i === selectedPlace.miniCorrect;
                    const showWrong = questAnswered && currentQuestAnswer === i && !questOk;
                    return (
                      <button
                        key={i}
                        disabled={questAnswered}
                        onClick={() => handleQuestAnswer(i)}
                        className={`option-btn ${showRight ? 'correct' : ''} ${showWrong ? 'wrong' : ''}`}
                        style={{ padding: '0.48rem 0.7rem', fontSize: '0.82rem' }}
                      >
                        <span>{opt}</span>
                        {showRight && <CheckCircle2 size={15} color="#15803d" />}
                      </button>
                    );
                  })}
                </div>
                {questAnswered && (
                  <div className={`feedback-banner ${questOk ? 'ok' : 'err'}`} style={{ fontSize: '0.81rem', padding: '0.55rem 0.7rem' }}>
                    {selectedPlace.miniExplanation}
                  </div>
                )}
              </div>

              <button className="btn-outline" style={{ justifyContent: 'center', marginTop: 'auto' }} onClick={() => onOpenTopic(selectedPlace.linkedTopicId)}>
                <BookOpen size={15} /> {t('openMatchingChapter')} →
              </button>
            </>
          )}

          {mode === 'search' && (
            <>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
                <span className="grade-pill" style={{ background: '#fef3c7', borderColor: '#eab308', color: '#854d0e' }}>
                  🎯 3D-Mission {searchTargetIdx + 1} / {GLOBE_PLACES.length}
                </span>
                <span className="done-pill">{searchFound.length} ✓</span>
              </div>

              <div style={{ background: 'linear-gradient(135deg, #0d545c 0%, #1d6452 100%)', color: '#fffdf8', borderRadius: '14px', padding: '1.1rem' }}>
                <div style={{ fontSize: '0.78rem', fontWeight: 800, color: '#fde68a', textTransform: 'uppercase' }}>
                  3D-Globus-Suchspiel
                </div>
                <p style={{ margin: '0.45rem 0 0', fontSize: '1.02rem', fontWeight: 700, lineHeight: 1.45 }}>
                  {GLOBE_PLACES[searchTargetIdx].searchClue}
                </p>
              </div>

              {searchFeedback && (
                <div className={`feedback-banner ${searchFeedback.ok ? 'ok' : 'err'}`} style={{ marginTop: 0 }}>
                  {searchFeedback.msg}
                </div>
              )}

              <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
                <button
                  className="btn-ocean"
                  onClick={() => {
                    setSearchTargetIdx((i) => (i + 1) % GLOBE_PLACES.length);
                    setSearchFeedback(null);
                  }}
                >
                  Nächstes Ziel →
                </button>
                <button
                  className="btn-outline"
                  onClick={() => {
                    const target = GLOBE_PLACES[searchTargetIdx];
                    flyToLatLon(target.lat, target.lon, 4.1);
                    setSearchFeedback({ ok: true, msg: `Kamera fliegt zu ${target.name} – klicke auf den Pin vor dir!` });
                  }}
                >
                  💡 Tipp: Hinfliegen
                </button>
              </div>
            </>
          )}
        </div>
      </div>

      {/* DEDICATED LIVE WEATHER & 5-DAY FORECAST BLOCK */}
      <WeatherPanel
        countryIsoId={weatherTarget.isoId}
        countryNameDe={weatherTarget.nameDe}
        capitalName={weatherTarget.capital}
        climateZone={weatherTarget.climateZone}
        lat={weatherTarget.lat}
        lon={weatherTarget.lon}
        onActivateWeatherLayer={() => {
          setMode('countries');
          setLayer('weather');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      {/* FREE GUARDED AI COUNTRY & CONTINENT FACT ASSISTANT */}
      <GeoFactAssistant
        countryIsoId={selectedCountry.id}
        countryNameDe={selectedCountry.name}
        capitalName={selectedCountry.capital.split(' (')[0]}
        continentDe={selectedCountry.continent}
        climateZone={selectedCountry.climateZone}
        capitalFact={selectedCountry.capitalFact}
        historyFact={selectedCountry.historyFact}
      />

      {/* Scrollable A–Z Country Explorer Ribbon */}
      {mode === 'countries' ? (
        <div className="atlas-card" style={{ padding: '0.95rem 1.15rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.65rem' }}>
            <div style={{ fontSize: '0.84rem', fontWeight: 800, color: 'var(--ink)' }}>
              🌍 {t('countryListHeading')} ({continentFilter === 'Alle' ? t('allLabel') : continentName(continentFilter)}: {filteredCountries.length}) – {t('countryListHint')}
            </div>
            <span className="done-pill">{visitedCountries.length} / {ALL_COUNTRIES.length} {t('visitedBadge')}</span>
          </div>
          <div className="country-az-grid">
            {filteredCountries.map((c) => {
              const active = c.id === selectedCountry.id;
              const visited = visitedCountries.includes(c.id);
              return (
                <button
                  key={c.id}
                  className={`country-az-chip ${active ? 'active' : ''}`}
                  onClick={() => handleSelectCountry(c, true)}
                >
                  <span className="globe-pin-dot" style={{ background: active ? '#fde047' : CONTINENT_COLORS[c.continent] }} />
                  <span>{visited && !active ? '✓ ' : ''}{countryName(c.id, c.name)}</span>
                </button>
              );
            })}
          </div>
        </div>
      ) : mode === 'highlights' ? (
        <div className="atlas-card" style={{ padding: '0.95rem 1.15rem' }}>
          <div style={{ fontSize: '0.82rem', fontWeight: 800, color: 'var(--ink-muted)', marginBottom: '0.6rem' }}>
            {t('modeHighlights')}:
          </div>
          <div className="chip-row">
            {GLOBE_PLACES.map((p) => (
              <button
                key={p.id}
                className={`city-chip ${p.id === selectedPlace.id ? 'active' : ''}`}
                style={{ fontSize: '0.8rem', padding: '0.36rem 0.72rem' }}
                onClick={() => handleSelectPlace(p, true)}
              >
                {p.name}
              </button>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
};
