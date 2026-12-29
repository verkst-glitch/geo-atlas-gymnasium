// GeoJSON generators for educational 3D MapLibre Globe overlays & Google Earth deep-links

export function buildGoogleEarthUrl(lat: number, lon: number, distanceMeters = 18000, tiltDeg = 48): string {
  return `https://earth.google.com/web/@${lat.toFixed(5)},${lon.toFixed(5)},400a,${Math.round(distanceMeters)}d,35y,0h,${tiltDeg}t,0r`;
}

function makeBandPolygon(southLat: number, northLat: number, zone: string, fill: string) {
  // Dense longitude vertices so the band wraps cleanly around the 3D globe sphere
  const ring: [number, number][] = [];
  for (let lon = -180; lon <= 180; lon += 10) ring.push([lon, southLat]);
  for (let lon = 180; lon >= -180; lon -= 10) ring.push([lon, northLat]);
  ring.push([-180, southLat]);
  return {
    type: 'Feature' as const,
    properties: { zone, fill },
    geometry: {
      type: 'Polygon' as const,
      coordinates: [ring]
    }
  };
}

export const CLIMATE_ZONES_GEOJSON = {
  type: 'FeatureCollection' as const,
  features: [
    makeBandPolygon(66.5, 85, 'Polare Zone (N)', '#38bdf8'),
    makeBandPolygon(42, 66.5, 'Gemäßigte Zone (N)', '#22c55e'),
    makeBandPolygon(23.5, 42, 'Subtropen (N)', '#f59e0b'),
    makeBandPolygon(-23.5, 23.5, 'Tropen', '#ef4444'),
    makeBandPolygon(-42, -23.5, 'Subtropen (S)', '#f59e0b'),
    makeBandPolygon(-66.5, -42, 'Gemäßigte Zone (S)', '#22c55e'),
    makeBandPolygon(-85, -66.5, 'Polare Zone (S)', '#38bdf8')
  ]
};

export const TECTONIC_PLATES_GEOJSON = {
  type: 'FeatureCollection' as const,
  features: [
    {
      type: 'Feature' as const,
      properties: { name: 'Mittelatlantischer Rücken' },
      geometry: {
        type: 'LineString' as const,
        coordinates: [
          [-18, 66], [-24, 58], [-32, 46], [-41, 30], [-45, 14],
          [-26, 2], [-14, -12], [-15, -34], [-10, -52]
        ]
      }
    },
    {
      type: 'Feature' as const,
      properties: { name: 'Pazifischer Feuerring (West)' },
      geometry: {
        type: 'LineString' as const,
        coordinates: [
          [176, -42], [174, -22], [154, -8], [134, -4], [125, 10],
          [122, 23], [140, 35], [146, 44], [160, 54], [178, 52]
        ]
      }
    },
    {
      type: 'Feature' as const,
      properties: { name: 'Pazifischer Feuerring (Ost / Anden & San Andreas)' },
      geometry: {
        type: 'LineString' as const,
        coordinates: [
          [-178, 52], [-154, 57], [-136, 56], [-125, 44], [-121, 35],
          [-110, 22], [-96, 14], [-82, 4], [-78, -14], [-72, -34], [-74, -52]
        ]
      }
    },
    {
      type: 'Feature' as const,
      properties: { name: 'Alpidisch-Himalayischer Gebirgsgürtel' },
      geometry: {
        type: 'LineString' as const,
        coordinates: [
          [-8, 36], [5, 37], [15, 38], [26, 37], [38, 38], [52, 34],
          [66, 31], [78, 31], [90, 28], [97, 18], [104, -5], [118, -9], [128, -6]
        ]
      }
    },
    {
      type: 'Feature' as const,
      properties: { name: 'Ostafrikanischer Grabenbruch' },
      geometry: {
        type: 'LineString' as const,
        coordinates: [
          [35, 30], [39, 18], [41, 10], [36, 0], [35, -10], [36, -20]
        ]
      }
    }
  ]
};

export function createGraticuleGeoJson() {
  const features: {
    type: 'Feature';
    properties: { kind: 'equator' | 'meridian0' | 'tropic' | 'grid' };
    geometry: { type: 'LineString'; coordinates: [number, number][] };
  }[] = [];

  // Parallels (latitude lines)
  const lats = [-66.5, -60, -30, -23.5, 0, 23.5, 30, 60, 66.5];
  for (const lat of lats) {
    const coords: [number, number][] = [];
    for (let lon = -180; lon <= 180; lon += 6) coords.push([lon, lat]);
    const kind =
      lat === 0 ? 'equator' : Math.abs(lat) === 23.5 || Math.abs(lat) === 66.5 ? 'tropic' : 'grid';
    features.push({
      type: 'Feature',
      properties: { kind },
      geometry: { type: 'LineString', coordinates: coords }
    });
  }

  // Meridians (longitude lines every 30°)
  for (let lon = -180; lon < 180; lon += 30) {
    const coords: [number, number][] = [];
    for (let lat = -84; lat <= 84; lat += 6) coords.push([lon, lat]);
    features.push({
      type: 'Feature',
      properties: { kind: lon === 0 ? 'meridian0' : 'grid' },
      geometry: { type: 'LineString', coordinates: coords }
    });
  }

  return { type: 'FeatureCollection' as const, features };
}

export const GRATICULE_GEOJSON = createGraticuleGeoJson();
