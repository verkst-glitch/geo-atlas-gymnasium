import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import * as maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';

// Point MapLibre v6 explicitly to the self-contained worker served from /public
maplibregl.setWorkerUrl('/maplibre-gl-worker.mjs');
import {
  BookOpen,
  CheckCircle2,
  Clapperboard,
  Compass,
  Dices,
  ExternalLink,
  Film,
  Globe,
  History,
  Landmark,
  Layers,
  Map as MapIcon,
  MapPin,
  Mountain,
  PanelLeftClose,
  PanelLeftOpen,
  RotateCcw,
  Search,
  Sparkles,
  Star,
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
import { MOVIE_LOCATIONS, MovieLocation } from '../data/movieLocations';
import {
  fetchGlobalWeatherHubs,
  GlobeWeatherHub,
  tempToColor,
  WEATHER_HUB_IDS
} from '../utils/weatherApi';
import {
  buildGoogleEarthUrl,
  CLIMATE_ZONES_GEOJSON,
  GRATICULE_GEOJSON,
  TECTONIC_PLATES_GEOJSON
} from '../utils/globeGeoJson';
import { useLang } from '../i18n/LanguageContext';
import { getLocalizedCountryName, getWmoWeatherInfo } from '../i18n/translations';
import { WeatherPanel } from './WeatherPanel';
import { GeoFactAssistant } from './GeoFactAssistant';

interface Props {
  onReward: (xp: number, reason: string, badgeId?: string) => void;
  onOpenTopic: (topicId: string) => void;
}

type GlobeMode = 'countries' | 'movies' | 'highlights' | 'search';
type MapLayer = 'standard' | 'movies' | 'weather' | 'klima' | 'tektonik' | 'gradnetz';

function formatCoords(lat: number, lon: number) {
  return `${Math.abs(lat).toFixed(1)}°${lat >= 0 ? 'N' : 'S'} / ${Math.abs(lon).toFixed(1)}°${lon >= 0 ? 'O' : 'W'}`;
}

export const Globe3D: React.FC<Props> = ({ onReward, onOpenTopic }) => {
  const { lang, t, continentName, countryName } = useLang();

  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const [mapReady, setMapReady] = useState(false);

  const selectedMarkerRef = useRef<maplibregl.Marker | null>(null);
  const movieMarkersRef = useRef<maplibregl.Marker[]>([]);
  const weatherMarkersRef = useRef<maplibregl.Marker[]>([]);

  const [mode, setMode] = useState<GlobeMode>('countries');
  const [layer, setLayer] = useState<MapLayer>('standard');
  const [showBorders, setShowBorders] = useState(true);
  const [terrain3d, setTerrain3d] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const [continentFilter, setContinentFilter] = useState<'Alle' | Continent>('Alle');
  const [searchQuery, setSearchQuery] = useState('');
  const [movieSearchQuery, setMovieSearchQuery] = useState('');

  const [selectedCountry, setSelectedCountry] = useState<CountryEntry>(
    () => ALL_COUNTRIES.find((c) => c.id === 'de') ?? ALL_COUNTRIES[0]
  );
  const [visitedCountries, setVisitedCountries] = useState<string[]>(['de']);

  const [selectedMovie, setSelectedMovie] = useState<MovieLocation>(MOVIE_LOCATIONS[0]);
  const [visitedMovies, setVisitedMovies] = useState<string[]>([MOVIE_LOCATIONS[0].id]);

  const [weatherHubs, setWeatherHubs] = useState<Record<string, GlobeWeatherHub>>({});

  const [selectedPlace, setSelectedPlace] = useState<GlobePlace>(GLOBE_PLACES[0]);
  const [questAnswers, setQuestAnswers] = useState<Record<string, number>>({});
  const [searchTargetIdx, setSearchTargetIdx] = useState(4);
  const [searchFound, setSearchFound] = useState<string[]>([]);
  const [searchFeedback, setSearchFeedback] = useState<{ ok: boolean; msg: string } | null>(null);
  const [hoverText, setHoverText] = useState<string | null>(null);

  // Refs for fresh state inside MapLibre event handlers
  const modeRef = useRef(mode);
  modeRef.current = mode;
  const langRef = useRef(lang);
  langRef.current = lang;
  const weatherHubsRef = useRef(weatherHubs);
  weatherHubsRef.current = weatherHubs;
  const searchTargetRef = useRef(GLOBE_PLACES[searchTargetIdx]);
  searchTargetRef.current = GLOBE_PLACES[searchTargetIdx];

  // Fetch live global weather hubs once on mount for the 3D Live Weather layer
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
        // Ignore gracefully if offline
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

  const filteredMovies = useMemo(() => {
    const q = movieSearchQuery.trim().toLowerCase();
    const base =
      continentFilter === 'Alle'
        ? MOVIE_LOCATIONS
        : MOVIE_LOCATIONS.filter((m) => m.continent === continentFilter);
    const searched = q
      ? base.filter((m) => {
          const allText = `${m.title.de} ${m.title.ru} ${m.title.en} ${m.locationName.de} ${m.locationName.ru} ${m.locationName.en} ${m.director} ${m.year}`.toLowerCase();
          return allText.includes(q);
        })
      : base;
    return [...searched].sort((a, b) => b.imdb - a.imdb || b.year - a.year);
  }, [continentFilter, movieSearchQuery]);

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

  const flyToLocation = useCallback(
    (lat: number, lon: number, zoom = 5.2, pitch = 0, bearing = 0) => {
      const map = mapRef.current;
      if (!map) return;
      map.flyTo({
        center: [lon, lat],
        zoom,
        pitch,
        bearing,
        duration: 1350,
        essential: true
      });
    },
    []
  );

  const handleSelectCountry = useCallback(
    (country: CountryEntry, closeZoom = false) => {
      setSelectedCountry(country);
      setSearchQuery('');
      if (closeZoom) {
        setTerrain3d(true);
        flyToLocation(country.lat, country.lon, 9.2, 46, -12);
      } else {
        flyToLocation(country.lat, country.lon, 4.6, 12, 0);
      }
      setVisitedCountries((prev) => {
        if (prev.includes(country.id)) return prev;
        const nextCount = prev.length + 1;
        if (nextCount === 3) {
          queueMicrotask(() =>
            onReward(25, '3 Länder & Hauptstädte auf dem 3D-Satelliten-Globus erkundet!', 'globus-kapitaen')
          );
        } else if (nextCount === 10) {
          queueMicrotask(() => onReward(35, '10 Länder auf der ganzen Welt entdeckt!'));
        } else if (nextCount === 25) {
          queueMicrotask(() => onReward(50, '25 Länder bereist – echter Weltentdecker!'));
        }
        return [...prev, country.id];
      });
    },
    [flyToLocation, onReward]
  );

  const handleSelectMovie = useCallback(
    (movie: MovieLocation, zoomClose = true) => {
      setMode('movies');
      setSelectedMovie(movie);
      setTerrain3d(true);
      const linkedCountry = ALL_COUNTRIES.find((c) => c.id === movie.countryIsoId);
      if (linkedCountry) {
        setSelectedCountry(linkedCountry);
      }
      flyToLocation(
        movie.lat,
        movie.lon,
        zoomClose ? movie.focusZoom : Math.min(6.5, movie.focusZoom),
        zoomClose ? 54 : 25,
        zoomClose ? -18 : 0
      );
      setVisitedMovies((prev) => {
        if (prev.includes(movie.id)) return prev;
        const nextCount = prev.length + 1;
        if (nextCount === 3) {
          queueMicrotask(() =>
            onReward(25, '3 Film-Drehorte (IMDb ≥ 8.0) auf dem 3D-Globus entdeckt!', 'globus-kapitaen')
          );
        }
        return [...prev, movie.id];
      });
    },
    [flyToLocation, onReward]
  );

  const handleSelectPlace = useCallback(
    (place: GlobePlace, fly = true) => {
      if (modeRef.current === 'search') {
        const target = searchTargetRef.current;
        if (place.id === target.id) {
          setSelectedPlace(place);
          if (fly) flyToLocation(place.lat, place.lon, 5.2, 24, 0);
          setSearchFeedback({
            ok: true,
            msg: `Volltreffer! Du hast ${place.name} (${place.region}) auf dem 3D-Globus gefunden!`
          });
          setSearchFound((prev) => {
            if (prev.includes(place.id)) return prev;
            queueMicrotask(() =>
              onReward(30, `3D-Globus-Suchspiel: ${place.name} entdeckt!`, 'globus-kapitaen')
            );
            return [...prev, place.id];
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
      if (fly) flyToLocation(place.lat, place.lon, 5.8, 30, 0);
    },
    [flyToLocation, onReward]
  );

  const handleSelectCountryRef = useRef(handleSelectCountry);
  handleSelectCountryRef.current = handleSelectCountry;
  const handleSelectMovieRef = useRef(handleSelectMovie);
  handleSelectMovieRef.current = handleSelectMovie;
  const handleSelectPlaceRef = useRef(handleSelectPlace);
  handleSelectPlaceRef.current = handleSelectPlace;

  // Build GeoJSON for all 196 countries
  const countriesGeoJson = useMemo(() => {
    const isWeather = layer === 'weather';
    return {
      type: 'FeatureCollection' as const,
      features: ALL_COUNTRIES.filter(
        (c) => continentFilter === 'Alle' || c.continent === continentFilter
      ).map((c) => {
        const hub = weatherHubs[c.id];
        const color =
          c.id === selectedCountry.id
            ? '#fde047'
            : isWeather && hub
              ? tempToColor(hub.temperature)
              : CONTINENT_COLORS[c.continent];
        return {
          type: 'Feature' as const,
          properties: {
            id: c.id,
            name: c.name,
            capital: c.capital,
            color,
            isSelected: c.id === selectedCountry.id ? 1 : 0,
            hasHub: isWeather && hub ? 1 : 0
          },
          geometry: {
            type: 'Point' as const,
            coordinates: [c.lon, c.lat]
          }
        };
      })
    };
  }, [continentFilter, layer, selectedCountry.id, weatherHubs]);

  // Build GeoJSON for the 16 curriculum highlights
  const highlightsGeoJson = useMemo(
    () => ({
      type: 'FeatureCollection' as const,
      features: GLOBE_PLACES.map((p) => ({
        type: 'Feature' as const,
        properties: {
          id: p.id,
          name: p.name,
          region: p.region,
          color: mode === 'search' ? '#fbbf24' : p.pinColor,
          isSelected: p.id === selectedPlace.id && mode === 'highlights' ? 1 : 0
        },
        geometry: {
          type: 'Point' as const,
          coordinates: [p.lon, p.lat]
        }
      }))
    }),
    [mode, selectedPlace.id]
  );

  const getFullGlobeZoom = useCallback(() => {
    const el = mapContainerRef.current;
    const w = el?.clientWidth || 820;
    const h = el?.clientHeight || 620;
    const minDim = Math.min(w, h);
    const ideal = Math.log2((minDim * 0.64) / 163);
    return Math.max(0.55, Math.min(1.55, Number(ideal.toFixed(2))));
  }, []);

  // Initialize MapLibre GL JS v6 HD 3D Satellite Globe
  useEffect(() => {
    const container = mapContainerRef.current;
    if (!container) return;

    const initialZoom = getFullGlobeZoom();

    const map = new maplibregl.Map({
      container,
      center: [16, 22],
      zoom: initialZoom,
      minZoom: 0.4,
      maxZoom: 17.5,
      pitch: 0,
      maxPitch: 75,
      attributionControl: { compact: true },
      style: {
        version: 8,
        projection: { type: 'globe' },
        sky: {
          'sky-color': '#0b2239',
          'sky-horizon-blend': 0.55,
          'horizon-color': '#38bdf8',
          'horizon-fog-blend': 0.4,
          'fog-color': '#1e3a5f',
          'fog-ground-blend': 0.55
        },
        sources: {
          'esri-satellite': {
            type: 'raster',
            tiles: [
              'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'
            ],
            tileSize: 256,
            maxzoom: 18,
            attribution: 'Satellite © Esri · 3D Terrain AWS Terrarium'
          },
          'esri-labels': {
            type: 'raster',
            tiles: [
              'https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}'
            ],
            tileSize: 256,
            maxzoom: 17
          },
          'terrain-dem': {
            type: 'raster-dem',
            tiles: [
              'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png'
            ],
            encoding: 'terrarium',
            tileSize: 256,
            maxzoom: 15
          },
          'climate-zones': {
            type: 'geojson',
            data: CLIMATE_ZONES_GEOJSON
          },
          'tectonic-plates': {
            type: 'geojson',
            data: TECTONIC_PLATES_GEOJSON
          },
          graticule: {
            type: 'geojson',
            data: GRATICULE_GEOJSON
          },
          countries: {
            type: 'geojson',
            data: countriesGeoJson
          },
          highlights: {
            type: 'geojson',
            data: highlightsGeoJson
          }
        },
        layers: [
          {
            id: 'satellite-base',
            type: 'raster',
            source: 'esri-satellite'
          },
          {
            id: 'climate-fill',
            type: 'fill',
            source: 'climate-zones',
            layout: { visibility: 'none' },
            paint: {
              'fill-color': ['get', 'fill'],
              'fill-opacity': 0.32
            }
          },
          {
            id: 'graticule-lines',
            type: 'line',
            source: 'graticule',
            layout: { visibility: 'none' },
            paint: {
              'line-color': [
                'match',
                ['get', 'kind'],
                'equator',
                '#ef4444',
                'meridian0',
                '#facc15',
                'tropic',
                '#fb923c',
                'rgba(186, 230, 253, 0.55)'
              ],
              'line-width': [
                'match',
                ['get', 'kind'],
                'equator',
                2.8,
                'meridian0',
                2.4,
                'tropic',
                1.7,
                1.0
              ]
            }
          },
          {
            id: 'tectonic-glow',
            type: 'line',
            source: 'tectonic-plates',
            layout: { visibility: 'none' },
            paint: {
              'line-color': '#f97316',
              'line-width': 6,
              'line-opacity': 0.45,
              'line-blur': 3
            }
          },
          {
            id: 'tectonic-core',
            type: 'line',
            source: 'tectonic-plates',
            layout: { visibility: 'none' },
            paint: {
              'line-color': '#fef08a',
              'line-width': 2.2,
              'line-dasharray': [2, 1.2]
            }
          },
          {
            id: 'reference-borders',
            type: 'raster',
            source: 'esri-labels',
            paint: {
              'raster-opacity': 0.92
            }
          },
          {
            id: 'countries-circle',
            type: 'circle',
            source: 'countries',
            paint: {
              'circle-radius': [
                'interpolate',
                ['linear'],
                ['zoom'],
                1.2,
                ['case', ['==', ['get', 'isSelected'], 1], 8.5, ['==', ['get', 'hasHub'], 1], 6.5, 4.3],
                6,
                ['case', ['==', ['get', 'isSelected'], 1], 10, ['==', ['get', 'hasHub'], 1], 7.8, 6.2],
                12,
                ['case', ['==', ['get', 'isSelected'], 1], 11.5, ['==', ['get', 'hasHub'], 1], 9, 8]
              ],
              'circle-color': ['get', 'color'],
              'circle-stroke-color': [
                'case',
                ['==', ['get', 'isSelected'], 1],
                '#0f172a',
                '#ffffff'
              ],
              'circle-stroke-width': [
                'case',
                ['==', ['get', 'isSelected'], 1],
                2.6,
                1.5
              ],
              'circle-opacity': 0.95
            }
          },
          {
            id: 'highlights-circle',
            type: 'circle',
            source: 'highlights',
            layout: { visibility: 'none' },
            paint: {
              'circle-radius': [
                'case',
                ['==', ['get', 'isSelected'], 1],
                10,
                7.5
              ],
              'circle-color': ['get', 'color'],
              'circle-stroke-color': '#ffffff',
              'circle-stroke-width': 2.4
            }
          }
        ]
      }
    });

    map.on('load', () => {
      try {
        map.setProjection({ type: 'globe' });
      } catch {
        // Projection already set via style
      }
      setMapReady(true);
    });

    // Ignore intermittent third-party tile fetch errors without crashing, log real style errors
    map.on('error', (ev: maplibregl.ErrorEvent) => {
      const msg = ev?.error?.message ?? '';
      if (msg && !msg.includes('Failed to fetch') && !msg.includes('AJAXError')) {
        console.warn('[Globe3D MapLibre]', msg);
      }
    });

    // Country click & hover
    map.on('click', 'countries-circle', (e: maplibregl.MapLayerMouseEvent) => {
      const feat = e.features?.[0];
      const id = feat?.properties?.id as string | undefined;
      if (!id) return;
      const found = ALL_COUNTRIES.find((c) => c.id === id);
      if (found) {
        handleSelectCountryRef.current(found, false);
      }
    });

    map.on('mouseenter', 'countries-circle', (e: maplibregl.MapLayerMouseEvent) => {
      map.getCanvas().style.cursor = 'pointer';
      const feat = e.features?.[0];
      const id = feat?.properties?.id as string | undefined;
      if (!id) return;
      const c = ALL_COUNTRIES.find((x) => x.id === id);
      if (!c) return;
      const locName = getLocalizedCountryName(c.id, c.name, langRef.current);
      const hub = weatherHubsRef.current[c.id];
      const wStr = hub
        ? ` · ${getWmoWeatherInfo(hub.weatherCode, hub.isDay, langRef.current).icon} ${Math.round(hub.temperature)}°C`
        : '';
      setHoverText(`${locName} · ${c.capital.split(' (')[0]}${wStr}`);
    });

    map.on('mouseleave', 'countries-circle', () => {
      map.getCanvas().style.cursor = '';
      setHoverText(null);
    });

    // Curriculum highlight click & hover
    map.on('click', 'highlights-circle', (e: maplibregl.MapLayerMouseEvent) => {
      const feat = e.features?.[0];
      const id = feat?.properties?.id as string | undefined;
      if (!id) return;
      const found = GLOBE_PLACES.find((p) => p.id === id);
      if (found) handleSelectPlaceRef.current(found, true);
    });

    map.on('mouseenter', 'highlights-circle', (e: maplibregl.MapLayerMouseEvent) => {
      map.getCanvas().style.cursor = 'pointer';
      const feat = e.features?.[0];
      const id = feat?.properties?.id as string | undefined;
      const p = GLOBE_PLACES.find((x) => x.id === id);
      if (!p) return;
      setHoverText(modeRef.current === 'search' ? '❓' : `${p.name} · ${p.region}`);
    });

    map.on('mouseleave', 'highlights-circle', () => {
      map.getCanvas().style.cursor = '';
      setHoverText(null);
    });

    mapRef.current = map;

    const handleResize = () => map.resize();
    window.addEventListener('resize', handleResize);
    const resizeObserver = new ResizeObserver(() => map.resize());
    resizeObserver.observe(container);

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener('resize', handleResize);
      selectedMarkerRef.current?.remove();
      selectedMarkerRef.current = null;
      movieMarkersRef.current.forEach((m) => m.remove());
      movieMarkersRef.current = [];
      weatherMarkersRef.current.forEach((m) => m.remove());
      weatherMarkersRef.current = [];
      map.remove();
      mapRef.current = null;
      setMapReady(false);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Update GeoJSON data sources when selection/filter/weather changes
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapReady) return;
    const cSrc = map.getSource('countries') as maplibregl.GeoJSONSource | undefined;
    if (cSrc) cSrc.setData(countriesGeoJson);
    const hSrc = map.getSource('highlights') as maplibregl.GeoJSONSource | undefined;
    if (hSrc) hSrc.setData(highlightsGeoJson);
  }, [mapReady, countriesGeoJson, highlightsGeoJson]);

  // Toggle map layers & 3D terrain
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapReady) return;

    const setVis = (id: string, visible: boolean) => {
      if (map.getLayer(id)) {
        map.setLayoutProperty(id, 'visibility', visible ? 'visible' : 'none');
      }
    };

    setVis('reference-borders', showBorders);
    setVis('climate-fill', layer === 'klima');
    setVis('tectonic-glow', layer === 'tektonik');
    setVis('tectonic-core', layer === 'tektonik');
    setVis('graticule-lines', layer === 'gradnetz' || layer === 'klima');

    const showCountriesDots = mode === 'countries';
    const showHighlightDots = mode === 'highlights' || mode === 'search';
    setVis('countries-circle', showCountriesDots);
    setVis('highlights-circle', showHighlightDots);

    try {
      if (terrain3d) {
        map.setTerrain({ source: 'terrain-dem', exaggeration: 1.5 });
      } else {
        map.setTerrain(null);
      }
    } catch {
      // Ignore if terrain source not yet loaded
    }
  }, [mapReady, mode, layer, showBorders, terrain3d]);

  // Manage clickable Movie Filming Location HTML markers (visible in Movies mode OR Movies layer!)
  useEffect(() => {
    const map = mapRef.current;
    movieMarkersRef.current.forEach((m) => m.remove());
    movieMarkersRef.current = [];
    if (!map || !mapReady) return;

    const showMovies = mode === 'movies' || layer === 'movies';
    if (!showMovies) return;

    const list =
      continentFilter === 'Alle'
        ? MOVIE_LOCATIONS
        : MOVIE_LOCATIONS.filter((m) => m.continent === continentFilter);

    list.forEach((movie) => {
      const isSelected = mode === 'movies' && selectedMovie.id === movie.id;
      const el = document.createElement('button');
      el.type = 'button';
      el.className = `movie-map-marker ${isSelected ? 'selected' : ''}`;
      el.title = `${movie.title[lang]} (${movie.year}) · IMDb ${movie.imdb.toFixed(1)}`;
      el.innerHTML = `<span class="movie-marker-icon">🎬</span><span class="movie-marker-score">${movie.imdb.toFixed(1)}</span>`;

      el.addEventListener('click', (ev) => {
        ev.stopPropagation();
        handleSelectMovieRef.current(movie, true);
      });
      el.addEventListener('mouseenter', () => {
        setHoverText(
          `🎬 ${movie.title[lang]} (${movie.year}) · ★ ${movie.imdb.toFixed(1)} · ${movie.locationName[lang]}`
        );
      });
      el.addEventListener('mouseleave', () => setHoverText(null));

      const marker = new maplibregl.Marker({ element: el, anchor: 'bottom' })
        .setLngLat([movie.lon, movie.lat])
        .addTo(map);
      movieMarkersRef.current.push(marker);
    });
  }, [mapReady, mode, layer, continentFilter, selectedMovie.id, lang]);

  // Manage Live Weather Hub Markers when layer === 'weather'
  useEffect(() => {
    const map = mapRef.current;
    weatherMarkersRef.current.forEach((m) => m.remove());
    weatherMarkersRef.current = [];
    if (!map || !mapReady || layer !== 'weather') return;

    Object.values(weatherHubs).forEach((hub) => {
      const c = ALL_COUNTRIES.find((x) => x.id === hub.countryId);
      if (!c) return;
      if (continentFilter !== 'Alle' && c.continent !== continentFilter) return;

      const wInfo = getWmoWeatherInfo(hub.weatherCode, hub.isDay, lang);
      const el = document.createElement('button');
      el.type = 'button';
      el.className = 'weather-map-marker';
      el.style.borderColor = tempToColor(hub.temperature);
      el.innerHTML = `<span>${wInfo.icon}</span><strong>${Math.round(hub.temperature)}°</strong><span class="weather-marker-city">${c.capital.split(' (')[0]}</span>`;

      el.addEventListener('click', (ev) => {
        ev.stopPropagation();
        setMode('countries');
        handleSelectCountryRef.current(c, false);
      });

      const marker = new maplibregl.Marker({ element: el, anchor: 'bottom' })
        .setLngLat([c.lon, c.lat])
        .addTo(map);
      weatherMarkersRef.current.push(marker);
    });
  }, [mapReady, layer, weatherHubs, continentFilter, lang]);

  // Active Pulsing Selection Pin (for selected Country or Curriculum Place)
  useEffect(() => {
    const map = mapRef.current;
    selectedMarkerRef.current?.remove();
    selectedMarkerRef.current = null;
    if (!map || !mapReady || mode === 'search' || mode === 'movies') return;

    const lat = mode === 'countries' ? selectedCountry.lat : selectedPlace.lat;
    const lon = mode === 'countries' ? selectedCountry.lon : selectedPlace.lon;
    const label =
      mode === 'countries'
        ? countryName(selectedCountry.id, selectedCountry.name)
        : selectedPlace.name.split(' &')[0];

    const el = document.createElement('div');
    el.className = 'selected-globe-pin';
    el.innerHTML = `<span class="selected-pin-badge">${label}</span><span class="selected-pin-pulse"></span>`;

    selectedMarkerRef.current = new maplibregl.Marker({ element: el, anchor: 'bottom' })
      .setLngLat([lon, lat])
      .addTo(map);
  }, [mapReady, mode, selectedCountry, selectedPlace, countryName]);

  const zoomStep = (delta: number) => {
    const map = mapRef.current;
    if (!map) return;
    map.easeTo({ zoom: Math.max(0.4, Math.min(17.5, map.getZoom() + delta)), duration: 350 });
  };

  const toggleTilt3D = () => {
    const map = mapRef.current;
    if (!map) return;
    const nextPitch = map.getPitch() > 25 ? 0 : 54;
    if (nextPitch > 0) setTerrain3d(true);
    map.easeTo({ pitch: nextPitch, duration: 550 });
  };

  const resetToEurope = () => {
    setTerrain3d(false);
    flyToLocation(22, 16, getFullGlobeZoom(), 0, 0);
  };

  const handleRandomCountry = () => {
    const pool = filteredCountries.length > 0 ? filteredCountries : ALL_COUNTRIES;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    handleSelectCountry(pick, true);
  };

  const handleRandomMovie = () => {
    const pool = filteredMovies.length > 0 ? filteredMovies : MOVIE_LOCATIONS;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    handleSelectMovie(pick, true);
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

  // Weather target follows active selection (Country, Movie Filming Spot, or Highlight!)
  const weatherTarget =
    mode === 'movies'
      ? {
          isoId: selectedMovie.countryIsoId,
          nameDe: selectedMovie.title[lang],
          capital: selectedMovie.locationName[lang].split(',')[0],
          climateZone:
            ALL_COUNTRIES.find((c) => c.id === selectedMovie.countryIsoId)?.climateZone ??
            'Globaler Drehort',
          lat: selectedMovie.lat,
          lon: selectedMovie.lon
        }
      : mode === 'countries'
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

  const movieCountryEntry =
    ALL_COUNTRIES.find((c) => c.id === selectedMovie.countryIsoId) ?? selectedCountry;
  const assistantCountry = mode === 'movies' ? movieCountryEntry : selectedCountry;

  return (
    <div style={{ display: 'grid', gap: '1.25rem' }}>
      {/* Google Earth Style Desktop Workspace: LEFT = All Controls & Inspector, RIGHT = Full Earth Globe */}
      <div className={`earth-workspace ${sidebarOpen ? '' : 'sidebar-collapsed'}`}>
        {/* LEFT SIDEBAR: All Selections, Search, Layers, Continents & Active Inspector */}
        {sidebarOpen && (
          <aside className="earth-sidebar atlas-card">
            {/* Compact Title */}
            <div className="earth-sidebar-head">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                <Globe size={19} color="var(--ocean)" />
                <h2 style={{ fontSize: '1.1rem', lineHeight: 1.2 }}>{t('globeHeading', { count: ALL_COUNTRIES.length })}</h2>
              </div>
              <p style={{ margin: '0.2rem 0 0', color: 'var(--ink-soft)', fontSize: '0.78rem', lineHeight: 1.35 }}>
                {t('globeSub')}
              </p>
            </div>

            {/* Mode Switcher */}
            <div className="earth-mode-grid">
              <button
                className={`earth-mode-btn ${mode === 'countries' ? 'active' : ''}`}
                onClick={() => {
                  setMode('countries');
                  setSearchFeedback(null);
                }}
              >
                <Globe size={14} />
                <span>{t('modeCountries', { count: ALL_COUNTRIES.length })}</span>
              </button>
              <button
                className={`earth-mode-btn movie-mode-tab ${mode === 'movies' ? 'active' : ''}`}
                onClick={() => {
                  setMode('movies');
                  setSearchFeedback(null);
                  handleSelectMovie(selectedMovie, true);
                }}
              >
                <Film size={14} />
                <span>{t('modeMovies')} ({MOVIE_LOCATIONS.length})</span>
              </button>
              <button
                className={`earth-mode-btn ${mode === 'highlights' ? 'active' : ''}`}
                onClick={() => {
                  setMode('highlights');
                  setSearchFeedback(null);
                }}
              >
                <Compass size={14} />
                <span>{t('modeHighlights')}</span>
              </button>
              <button
                className={`earth-mode-btn ${mode === 'search' ? 'active' : ''}`}
                onClick={() => {
                  setMode('search');
                  setSearchFeedback(null);
                }}
              >
                <Search size={14} />
                <span>{t('modeSearch')} ({searchFound.length})</span>
              </button>
            </div>

            {/* Trilingual Country Search Bar */}
            {mode === 'countries' && (
              <div className="earth-search-row">
                <div className="country-search-box" style={{ padding: '0.38rem 0.65rem' }}>
                  <Search size={15} color="var(--ink-muted)" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={t('searchPlaceholder')}
                    aria-label={t('searchPlaceholder')}
                    style={{ fontSize: '0.82rem' }}
                  />
                  {searchQuery && (
                    <button className="clear-search-btn" onClick={() => setSearchQuery('')} aria-label="Clear search">
                      <X size={14} />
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
                          <span className="grade-pill" style={{ fontSize: '0.68rem', padding: '0.1rem 0.4rem' }}>
                            {continentName(c.continent)}
                          </span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <button
                  className="btn-ocean"
                  style={{ padding: '0.44rem 0.65rem', fontSize: '0.78rem', flexShrink: 0 }}
                  onClick={handleRandomCountry}
                  title={t('randomCountry')}
                >
                  <Dices size={15} />
                </button>
              </div>
            )}

            {/* Movie Search Bar */}
            {mode === 'movies' && (
              <div className="earth-search-row">
                <div className="country-search-box" style={{ padding: '0.38rem 0.65rem' }}>
                  <Clapperboard size={15} color="var(--terracotta)" />
                  <input
                    type="text"
                    value={movieSearchQuery}
                    onChange={(e) => setMovieSearchQuery(e.target.value)}
                    placeholder={t('movieSearchPlaceholder')}
                    aria-label={t('movieSearchPlaceholder')}
                    style={{ fontSize: '0.82rem' }}
                  />
                  {movieSearchQuery && (
                    <button className="clear-search-btn" onClick={() => setMovieSearchQuery('')} aria-label="Clear movie search">
                      <X size={14} />
                    </button>
                  )}
                </div>
                <button
                  className="btn-ocean"
                  style={{ padding: '0.44rem 0.65rem', fontSize: '0.78rem', flexShrink: 0 }}
                  onClick={handleRandomMovie}
                  title={t('randomMovie')}
                >
                  <Dices size={15} />
                </button>
              </div>
            )}

            {/* 3D Layers & Continents */}
            <div className="earth-sidebar-section">
              <div className="earth-mini-label">
                <Layers size={12} /> {t('layerLabel')}
              </div>
              <div className="earth-chip-wrap">
                {(
                  [
                    ['standard', t('layerStandard')],
                    ['movies', t('layerMovies')],
                    ['weather', t('layerWeather')],
                    ['klima', t('layerKlima')],
                    ['tektonik', t('layerTektonik')],
                    ['gradnetz', t('layerGradnetz')]
                  ] as [MapLayer, string][]
                ).map(([key, label]) => (
                  <button
                    key={key}
                    className={`city-chip ${layer === key ? 'active' : ''}`}
                    style={{ padding: '0.24rem 0.56rem', fontSize: '0.73rem' }}
                    onClick={() => setLayer(key)}
                  >
                    {label}
                  </button>
                ))}
              </div>

              {(mode === 'countries' || mode === 'movies') && (
                <div className="earth-chip-wrap" style={{ marginTop: '0.45rem' }}>
                  <button
                    className="btn-outline"
                    style={{
                      padding: '0.2rem 0.48rem',
                      fontSize: '0.71rem',
                      background: continentFilter === 'Alle' ? 'var(--ocean-soft)' : undefined,
                      borderColor: continentFilter === 'Alle' ? 'var(--ocean)' : undefined
                    }}
                    onClick={() => setContinentFilter('Alle')}
                  >
                    {t('allLabel')} ({mode === 'movies' ? MOVIE_LOCATIONS.length : ALL_COUNTRIES.length})
                  </button>
                  {CONTINENT_LIST.map((cont) => {
                    const count =
                      mode === 'movies'
                        ? MOVIE_LOCATIONS.filter((m) => m.continent === cont).length
                        : ALL_COUNTRIES.filter((c) => c.continent === cont).length;
                    const active = continentFilter === cont;
                    return (
                      <button
                        key={cont}
                        className="btn-outline"
                        style={{
                          padding: '0.2rem 0.46rem',
                          fontSize: '0.71rem',
                          background: active ? 'var(--ocean-soft)' : undefined,
                          borderColor: active ? CONTINENT_COLORS[cont] : undefined
                        }}
                        onClick={() => {
                          setContinentFilter(cont);
                          if (mode === 'movies') {
                            const firstM = MOVIE_LOCATIONS.find((m) => m.continent === cont);
                            if (firstM) flyToLocation(firstM.lat, firstM.lon, 3.2, 18, 0);
                          } else {
                            const first = ALL_COUNTRIES.find((c) => c.continent === cont);
                            if (first) flyToLocation(first.lat, first.lon, 2.4, 0, 0);
                          }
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

            {/* Active Inspector Content directly inside the Left Sidebar */}
            <div className="earth-inspector-body">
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
                  onClick={() => {
                    setTerrain3d(true);
                    flyToLocation(selectedCountry.lat, selectedCountry.lon, 11.5, 52, -15);
                  }}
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

              {/* Direct Free Google Earth Web Deep-Link */}
              <a
                href={buildGoogleEarthUrl(selectedCountry.lat, selectedCountry.lon, 28000, 45)}
                target="_blank"
                rel="noopener noreferrer"
                className="google-earth-btn"
              >
                <Globe size={15} />
                <span>{t('openGoogleEarth')} ({selectedCountry.capital.split(' (')[0]})</span>
                <ExternalLink size={14} />
              </a>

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

          {/* MOVIE FILMING LOCATION INSPECTOR (IMDb >= 8.0, Year >= 2000) */}
          {mode === 'movies' && (
            <>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.5rem', flexWrap: 'wrap' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap' }}>
                  <span className="imdb-badge">
                    <Star size={13} fill="#1e293b" /> IMDb {selectedMovie.imdb.toFixed(1)}
                  </span>
                  <span className="grade-pill">{selectedMovie.year}</span>
                  <span className="done-pill">{t('movieRuleBadge')}</span>
                </div>
                <button
                  className="btn-ocean"
                  style={{ padding: '0.38rem 0.68rem', fontSize: '0.78rem' }}
                  onClick={() => handleSelectMovie(selectedMovie, true)}
                >
                  <ZoomIn size={14} /> {t('movieZoomCta')}
                </button>
              </div>

              <div>
                <h3 style={{ fontSize: '1.42rem', margin: 0 }}>{selectedMovie.title[lang]}</h3>
                <div style={{ fontSize: '0.8rem', color: 'var(--ink-soft)', marginTop: '0.2rem', fontWeight: 600 }}>
                  {t('movieDirectorLabel')}: <strong>{selectedMovie.director}</strong> · {continentName(selectedMovie.continent)}
                </div>
              </div>

              {/* Filming Location Banner */}
              <div
                style={{
                  background: 'linear-gradient(135deg, #1e293b 0%, #0f4c5c 100%)',
                  color: '#fffdf8',
                  borderRadius: '14px',
                  padding: '0.88rem 1rem',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: '0.5rem'
                }}
              >
                <div>
                  <div style={{ fontSize: '0.71rem', fontWeight: 800, color: '#fde047', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                    <MapPin size={12} style={{ verticalAlign: 'middle', marginRight: 4 }} />
                    {t('movieLocationTitle')}
                  </div>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.08rem', fontWeight: 800, marginTop: '0.12rem' }}>
                    {selectedMovie.locationName[lang]}
                  </div>
                </div>
                <span className="mono" style={{ fontSize: '0.74rem', background: 'rgba(255,255,255,0.14)', padding: '0.22rem 0.55rem', borderRadius: '999px' }}>
                  {formatCoords(selectedMovie.lat, selectedMovie.lon)}
                </span>
              </div>

              {/* Brief Plot Summary */}
              <div
                style={{
                  background: 'var(--parchment-bg)',
                  border: '1.5px solid var(--parchment-border)',
                  borderRadius: '13px',
                  padding: '0.85rem 1rem'
                }}
              >
                <div style={{ fontSize: '0.76rem', fontWeight: 800, color: 'var(--ocean-dark)', textTransform: 'uppercase', marginBottom: '0.28rem' }}>
                  <Film size={13} style={{ verticalAlign: 'middle', marginRight: 4 }} />
                  {t('moviePlotTitle')}
                </div>
                <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--ink)' }}>{selectedMovie.plot[lang]}</p>
              </div>

              {/* Real Filming History */}
              <div className="merke-box" style={{ margin: 0, padding: '0.88rem 1rem' }}>
                <div className="merke-title" style={{ fontSize: '0.9rem', marginBottom: '0.28rem' }}>
                  <Clapperboard size={16} />
                  {t('movieFilmingTitle')}
                </div>
                <p style={{ margin: 0, fontSize: '0.89rem', color: '#422006' }}>{selectedMovie.filmingHistory[lang]}</p>
              </div>

              {/* Google Earth Direct Link to the Filming Spot */}
              <a
                href={buildGoogleEarthUrl(selectedMovie.lat, selectedMovie.lon, 3500, 55)}
                target="_blank"
                rel="noopener noreferrer"
                className="google-earth-btn"
              >
                <Globe size={15} />
                <span>{t('openGoogleEarth')} ({selectedMovie.locationName[lang].split(',')[0]})</span>
                <ExternalLink size={14} />
              </a>

              <div style={{ display: 'flex', gap: '0.5rem', marginTop: 'auto', flexWrap: 'wrap' }}>
                <button className="btn-outline" style={{ flex: 1, justifyContent: 'center', fontSize: '0.82rem' }} onClick={handleRandomMovie}>
                  <Dices size={15} /> {t('randomMovie')}
                </button>
                <span className="done-pill" style={{ display: 'inline-flex', alignItems: 'center' }}>
                  🎬 {visitedMovies.length} / {MOVIE_LOCATIONS.length}
                </span>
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

              <a
                href={buildGoogleEarthUrl(selectedPlace.lat, selectedPlace.lon, 25000, 48)}
                target="_blank"
                rel="noopener noreferrer"
                className="google-earth-btn"
              >
                <Globe size={15} />
                <span>{t('openGoogleEarth')}</span>
                <ExternalLink size={14} />
              </a>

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
                    flyToLocation(target.lat, target.lon, 4.8, 22, 0);
                    setSearchFeedback({ ok: true, msg: `Kamera fliegt zu ${target.name} – klicke auf den Pin vor dir!` });
                  }}
                >
                  💡 Tipp: Hinfliegen
                </button>
              </div>
            </>
          )}
            </div>
          </aside>
        )}

        {/* RIGHT FULL-VIEWPORT 3D EARTH GLOBE (shows whole Earth sphere immediately!) */}
        <div className="earth-viewport globe-stage-card">
          <div ref={mapContainerRef} className="globe-canvas-wrap maplibre-globe-wrap" />

          {hoverText && <div className="globe-hover-pill">{hoverText}</div>}

          <div className="earth-hud-top-row">
            <button
              className="hud-btn earth-sidebar-toggle"
              onClick={() => setSidebarOpen((v) => !v)}
              title={t('btnToggleSidebar')}
            >
              {sidebarOpen ? <PanelLeftClose size={15} /> : <PanelLeftOpen size={15} />}
              <span>{t('btnToggleSidebar')}</span>
            </button>
            <div className="globe-hud-top earth-hud-inline">
              <span className="hud-desktop-hint">{t('hudDesktop')}</span>
              <span className="hud-mobile-hint">{t('hudMobile')}</span>
            </div>
          </div>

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
            <button
              className={`hud-btn ${terrain3d ? 'active' : ''}`}
              onClick={() => {
                const next = !terrain3d;
                setTerrain3d(next);
                const map = mapRef.current;
                if (map && next && map.getPitch() < 20) {
                  map.easeTo({ pitch: 48, duration: 500 });
                }
              }}
            >
              <Mountain size={14} />
              <span>{terrain3d ? t('btn3DTerrainOn') : t('btn3DTerrainOff')}</span>
            </button>
            <button
              className={`hud-btn ${showBorders ? 'active' : ''}`}
              onClick={() => setShowBorders((v) => !v)}
            >
              <MapIcon size={14} />
              <span>{showBorders ? t('btnBordersOn') : t('btnBordersOff')}</span>
            </button>
            <button className="hud-btn" onClick={toggleTilt3D}>
              <span>3D</span>
              <span>{t('btnTilt3D')}</span>
            </button>
            <button className="hud-btn" onClick={() => zoomStep(1.2)} aria-label="Zoom In">
              <ZoomIn size={15} />
            </button>
            <button className="hud-btn" onClick={() => zoomStep(-1.2)} aria-label="Zoom Out">
              <ZoomOut size={15} />
            </button>
            <button className="hud-btn" onClick={resetToEurope}>
              <RotateCcw size={14} /> {t('btnEurope')}
            </button>
          </div>
        </div>
      </div>

      {/* Movie Cards Explorer Strip (shown prominently in Movies mode AND quick preview in other modes!) */}
      {mode === 'movies' && (
        <div className="atlas-card" style={{ padding: '1rem 1.2rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.75rem' }}>
            <div style={{ fontSize: '0.86rem', fontWeight: 800, color: 'var(--ink)' }}>
              🎬 {t('movieListHeading', { count: filteredMovies.length })} – {t('movieListHint')}
            </div>
            <span className="imdb-badge">★ IMDb 8.0 – 9.0 · 2000–2024</span>
          </div>

          <div className="movie-cards-grid">
            {filteredMovies.map((movie) => {
              const active = movie.id === selectedMovie.id;
              return (
                <button
                  key={movie.id}
                  className={`movie-mini-card ${active ? 'active' : ''}`}
                  onClick={() => handleSelectMovie(movie, true)}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.4rem' }}>
                    <span className="imdb-badge" style={{ fontSize: '0.68rem', padding: '0.12rem 0.42rem' }}>
                      ★ {movie.imdb.toFixed(1)}
                    </span>
                    <span className="mono" style={{ fontSize: '0.72rem', fontWeight: 700, opacity: 0.78 }}>
                      {movie.year}
                    </span>
                  </div>
                  <div style={{ fontWeight: 800, fontSize: '0.86rem', marginTop: '0.32rem', lineHeight: 1.25 }}>
                    {movie.title[lang]}
                  </div>
                  <div style={{ fontSize: '0.74rem', opacity: 0.82, marginTop: '0.2rem' }}>
                    📍 {movie.locationName[lang]}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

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
        countryIsoId={assistantCountry.id}
        countryNameDe={assistantCountry.name}
        capitalName={assistantCountry.capital.split(' (')[0]}
        continentDe={assistantCountry.continent}
        climateZone={assistantCountry.climateZone}
        capitalFact={assistantCountry.capitalFact}
        historyFact={assistantCountry.historyFact}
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
