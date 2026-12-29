import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { Pause, Play, Sparkles, Sun } from 'lucide-react';
import { MONTHS_FULL } from '../data/methodsData';
import { loadRealEarthTextures } from '../utils/earthTextures';

interface Props {
  onReward: (xp: number, reason: string, badgeId?: string) => void;
}

function getSeasonInfo(monthFloat: number) {
  // monthFloat: 0 = Jan, 5.5 = Jun 21, 11.5 = Dec 21
  const m = ((monthFloat % 12) + 12) % 12;
  if (m >= 2 && m < 5) {
    return {
      north: 'Frühling 🌸',
      south: 'Herbst 🍂',
      daylightDE: 'ca. 12 – 15 Std.',
      arctic: 'Sonne kehrt zurück',
      explain: 'Die Sonnenstrahlen treffen im März genau senkrecht auf den Äquator – Tag und Nacht sind überall auf der Erde fast gleich lang!'
    };
  }
  if (m >= 5 && m < 8) {
    return {
      north: 'Sommer ☀️',
      south: 'Winter ❄️',
      daylightDE: 'ca. 16 – 17 Std.',
      arctic: 'Mitternachtssonne (24 Std. hell!)',
      explain: 'Die Nordhalbkugel neigt sich zur Sonne! Deshalb stehen die Sonnenstrahlen in Deutschland steiler, die Tage sind lang und es ist warm – während in Australien Winter ist.'
    };
  }
  if (m >= 8 && m < 11) {
    return {
      north: 'Herbst 🍂',
      south: 'Frühling 🌸',
      daylightDE: 'ca. 10 – 12 Std.',
      arctic: 'Tage werden rasch kürzer',
      explain: 'Im September scheint die Sonne wieder senkrecht auf den Äquator. Auf der Nordhalbkugel werden die Tage kürzer, im Süden beginnt der Frühling.'
    };
  }
  return {
    north: 'Winter ❄️',
    south: 'Sommer ☀️',
    daylightDE: 'ca. 8 Std.',
    arctic: 'Polarnacht (24 Std. dunkel!)',
    explain: 'Jetzt ist die Nordhalbkugel von der Sonne weggeneigt! In Deutschland treffen die Strahlen flach ein → kalt & kurze Tage. In Sydney (Südhalbkugel) ist dagegen Hochsommer!'
  };
}

export const Seasons3D: React.FC<Props> = ({ onReward }) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [month, setMonth] = useState(5.5); // Start at June (Summer in DE)
  const [playing, setPlaying] = useState(true);
  const [rewarded, setRewarded] = useState(false);

  const monthRef = useRef(month);
  monthRef.current = month;
  const playingRef = useRef(playing);
  playingRef.current = playing;

  const season = getSeasonInfo(month);
  const displayMonthIdx = Math.floor(((month % 12) + 12) % 12);

  const handleManualMonth = (val: number) => {
    setPlaying(false);
    setMonth(val);
    if (!rewarded) {
      setRewarded(true);
      onReward(30, '3D-Sonne & Jahreszeiten interaktiv erforscht!', 'sonnen-profi');
    }
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const width = container.clientWidth || 640;
    const height = container.clientHeight || 430;
    const isNarrow = width < 520;

    const camera = new THREE.PerspectiveCamera(isNarrow ? 52 : 42, width / height, 0.1, 100);
    camera.position.set(0, 5.2, isNarrow ? 10.2 : 8.2);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.minDistance = 4.5;
    controls.maxDistance = 15;

    // Ambient + Sun PointLight
    scene.add(new THREE.AmbientLight(0xdbeafe, 0.55));
    const sunLight = new THREE.PointLight(0xfff5d6, 4.5, 40, 0.45);
    scene.add(sunLight);

    // Stars
    const starGeo = new THREE.BufferGeometry();
    const pts: number[] = [];
    for (let i = 0; i < 380; i++) {
      pts.push((Math.random() - 0.5) * 40, (Math.random() - 0.5) * 40, (Math.random() - 0.5) * 40);
    }
    starGeo.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
    scene.add(new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0xfef3c7, size: 0.08 })));

    // Sun Sphere + Halo
    const sunGeo = new THREE.SphereGeometry(1.1, 36, 28);
    const sunMat = new THREE.MeshBasicMaterial({ color: 0xfbbf24 });
    const sunMesh = new THREE.Mesh(sunGeo, sunMat);
    scene.add(sunMesh);

    const haloGeo = new THREE.SphereGeometry(1.32, 32, 24);
    const haloMat = new THREE.MeshBasicMaterial({ color: 0xf59e0b, transparent: true, opacity: 0.24 });
    scene.add(new THREE.Mesh(haloGeo, haloMat));

    // Orbit Ring
    const orbitR = 3.6;
    const orbitGeo = new THREE.RingGeometry(orbitR - 0.025, orbitR + 0.025, 96);
    const orbitMat = new THREE.MeshBasicMaterial({ color: 0x7dd3fc, side: THREE.DoubleSide, transparent: true, opacity: 0.45 });
    const orbitRing = new THREE.Mesh(orbitGeo, orbitMat);
    orbitRing.rotation.x = Math.PI / 2;
    scene.add(orbitRing);

    // Earth Pivot (moves along orbit, keeps CONSTANT axial tilt of 23.5° in space!)
    const earthPosGroup = new THREE.Group();
    scene.add(earthPosGroup);

    const earthTiltGroup = new THREE.Group();
    // Tilt Earth axis 23.5° towards +X so at angle=0 (right/+X = Dec) North tilts AWAY, at angle=PI (left/-X = Jun) North tilts TOWARD Sun!
    earthTiltGroup.rotation.z = -(23.5 * Math.PI) / 180;
    earthPosGroup.add(earthTiltGroup);

    // Real NASA Satellite Earth Sphere + Clouds + Red Equator Ring!
    const { dayMap, normalMap, specularMap, cloudMap } = loadRealEarthTextures(renderer.capabilities.getMaxAnisotropy());
    const earthMesh = new THREE.Mesh(
      new THREE.SphereGeometry(0.72, 48, 36),
      new THREE.MeshPhongMaterial({
        map: dayMap,
        normalMap,
        normalScale: new THREE.Vector2(0.9, 0.9),
        specularMap,
        specular: new THREE.Color(0x5cc4eb),
        shininess: 28
      })
    );
    earthTiltGroup.add(earthMesh);

    const earthClouds = new THREE.Mesh(
      new THREE.SphereGeometry(0.735, 40, 30),
      new THREE.MeshPhongMaterial({ map: cloudMap, transparent: true, opacity: 0.62, depthWrite: false })
    );
    earthTiltGroup.add(earthClouds);

    const eqRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.742, 0.012, 8, 64),
      new THREE.MeshBasicMaterial({ color: 0xff5a3d })
    );
    eqRing.rotation.x = Math.PI / 2;
    earthTiltGroup.add(eqRing);

    // Earth Axis Rod (shows 23.5° tilt super clearly!)
    const axisMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(0.02, 0.02, 2.05, 8),
      new THREE.MeshBasicMaterial({ color: 0xfef08a })
    );
    earthTiltGroup.add(axisMesh);

    // Red North Pole tip marker
    const northTip = new THREE.Mesh(
      new THREE.SphereGeometry(0.065, 12, 12),
      new THREE.MeshBasicMaterial({ color: 0xef4444 })
    );
    northTip.position.y = 1.03;
    earthTiltGroup.add(northTip);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 640;
      const h = container.clientHeight || 430;
      camera.fov = w < 520 ? 52 : 42;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    let animId = 0;
    const clock = new THREE.Clock();
    let uiSyncAcc = 0;

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const dt = Math.min(0.05, clock.getDelta());

      if (playingRef.current) {
        monthRef.current = (monthRef.current + dt * 0.9) % 12;
        uiSyncAcc += dt;
        if (uiSyncAcc > 0.12) {
          uiSyncAcc = 0;
          setMonth(monthRef.current);
        }
      }

      // Angle: month 11.5 (Dec 21) -> angle 0 (+X, North pole tilted away from sun)
      // month 5.5 (Jun 21) -> angle PI (-X, North pole tilted toward sun)
      const angle = ((monthRef.current - 11.5) / 12) * Math.PI * 2;
      earthPosGroup.position.set(Math.cos(angle) * orbitR, 0, Math.sin(angle) * orbitR);

      // Daily spin of Earth
      earthMesh.rotation.y += dt * 1.4;
      earthClouds.rotation.y += dt * 1.55;
      sunMesh.rotation.y += dt * 0.25;

      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', onResize);
      controls.dispose();
      dayMap.dispose();
      normalMap.dispose();
      specularMap.dispose();
      cloudMap.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div style={{ display: 'grid', gap: '1.25rem' }}>
      <div className="atlas-card" style={{ padding: '1rem 1.25rem' }}>
        <h3>3D-Sonne, Erde &amp; Jahreszeiten-Simulator</h3>
        <p style={{ margin: '0.2rem 0 0', color: 'var(--ink-soft)', fontSize: '0.9rem' }}>
          Warum gibt es Sommer und Winter? Die Erdachse ist um <strong>23,5° geneigt</strong> (gelbe Stange mit rotem Nordpol)! Schiebe die Monate und beobachte die Beleuchtung der Nord- und Südhalbkugel!
        </p>
      </div>

      <div className="globe-layout">
        <div className="globe-stage-card" style={{ background: 'radial-gradient(circle at 50% 45%, #162238 0%, #090d16 100%)' }}>
          <div ref={mountRef} className="globe-canvas-wrap lab-canvas-wrap" />

          <div className="globe-hud-top">
            <span>🔴 Roter Punkt = Nordpol · Rote Linie = Äquator · Ziehen zum Drehen</span>
          </div>

          <div className="globe-hud-bottom">
            <button className="hud-btn" onClick={() => setPlaying((p) => !p)}>
              {playing ? <Pause size={15} /> : <Play size={15} />}
              <span>{playing ? 'Anhalten' : 'Umlauf starten'}</span>
            </button>
          </div>
        </div>

        <div className="atlas-card" style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="grade-pill">
              <Sun size={14} style={{ verticalAlign: 'middle', marginRight: 4 }} /> Aktueller Monat
            </span>
            <strong style={{ fontFamily: 'var(--font-display)', fontSize: '1.35rem', color: 'var(--ocean-dark)' }}>
              {MONTHS_FULL[displayMonthIdx]}
            </strong>
          </div>

          <div>
            <input
              type="range"
              min={0}
              max={11.9}
              step={0.1}
              value={month}
              onChange={(e) => handleManualMonth(Number(e.target.value))}
              className="atlas-range"
              aria-label="Monat im Jahresumlauf wählen"
            />
            <div className="chip-row" style={{ marginTop: '0.55rem' }}>
              <button className="btn-outline" style={{ fontSize: '0.78rem', padding: '0.32rem 0.6rem' }} onClick={() => handleManualMonth(2.5)}>
                21. März (Frühling)
              </button>
              <button className="btn-outline" style={{ fontSize: '0.78rem', padding: '0.32rem 0.6rem' }} onClick={() => handleManualMonth(5.5)}>
                21. Juni (Sommer)
              </button>
              <button className="btn-outline" style={{ fontSize: '0.78rem', padding: '0.32rem 0.6rem' }} onClick={() => handleManualMonth(8.5)}>
                23. Sept. (Herbst)
              </button>
              <button className="btn-outline" style={{ fontSize: '0.78rem', padding: '0.32rem 0.6rem' }} onClick={() => handleManualMonth(11.5)}>
                21. Dez. (Winter)
              </button>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.6rem' }}>
            <div className="kpi-tile">
              <div className="kpi-label">Deutschland (Nord)</div>
              <div className="kpi-value" style={{ fontSize: '1rem' }}>{season.north}</div>
              <div style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>Tag: {season.daylightDE}</div>
            </div>
            <div className="kpi-tile">
              <div className="kpi-label">Sydney (Süd)</div>
              <div className="kpi-value" style={{ fontSize: '1rem' }}>{season.south}</div>
              <div style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>Immer genau umgekehrt!</div>
            </div>
          </div>

          <div className="kpi-tile" style={{ background: '#e3f3f4', borderColor: '#9bd1d6' }}>
            <div className="kpi-label" style={{ color: '#0a4e55' }}>Am Nordpolarkreis (z. B. Tromsø)</div>
            <div style={{ fontWeight: 800, color: '#0a4e55', marginTop: '0.15rem' }}>{season.arctic}</div>
          </div>

          <div className="operator-box" style={{ margin: 'auto 0 0', padding: '0.9rem 1rem' }}>
            <div style={{ fontWeight: 800, fontSize: '0.84rem', color: 'var(--ocean-dark)', marginBottom: '0.25rem' }}>
              <Sparkles size={14} style={{ verticalAlign: 'middle', marginRight: 4 }} />
              Warum passiert das?
            </div>
            <div style={{ fontSize: '0.88rem' }}>{season.explain}</div>
          </div>
        </div>
      </div>
    </div>
  );
};
