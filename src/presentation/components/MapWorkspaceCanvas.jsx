import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { KORIDOR_COLORS } from '../../domain/entities/DesaPotensi';

export function MapWorkspaceCanvas({
  boundaryGeoJson,
  desaList = [],
  umkmList = [],
  layers = { boundary: true, potensi: true, umkm: true },
  basemap = 'osm',
  isEditMode = false,
  draftCoords = null,
  onSelectItem,
  onPickCoords
}) {
  const containerRef = useRef(null);
  const mapRef = useRef(null);
  const tileRef = useRef(null);
  const boundaryRef = useRef(null);
  const potensiRef = useRef(null);
  const umkmRef = useRef(null);
  const draftMarkerRef = useRef(null);

  useEffect(() => {
    if (mapRef.current || !containerRef.current) return;

    const map = L.map(containerRef.current, {
      center: [2.85, 117.35],
      zoom: 9
    });

    map.createPane('paneBoundary').style.zIndex = 350;
    map.createPane('panePotensi').style.zIndex = 450;
    map.createPane('paneUmkm').style.zIndex = 500;

    tileRef.current = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; OpenStreetMap contributors'
    }).addTo(map);

    boundaryRef.current = L.geoJSON(null, {
      pane: 'paneBoundary',
      style: {
        color: '#102a43',
        weight: 1.4,
        fillColor: '#0f766e',
        fillOpacity: 0.1
      },
      onEachFeature: (feature, layer) => {
        const label =
          feature?.properties?.Desa_Kelur ||
          feature?.properties?.NAMOBJ ||
          feature?.properties?.name ||
          'Batas Wilayah';
        layer.bindTooltip(label, { sticky: true });
      }
    });

    potensiRef.current = L.layerGroup([], { pane: 'panePotensi' });
    umkmRef.current = L.layerGroup([], { pane: 'paneUmkm' });
    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    if (tileRef.current) map.removeLayer(tileRef.current);

    const sources = {
      osm: {
        url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
        attr: '&copy; OpenStreetMap contributors'
      },
      carto: {
        url: 'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png',
        attr: '&copy; OpenStreetMap &copy; CARTO'
      },
      satellite: {
        url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
        attr: 'Tiles &copy; Esri'
      }
    };
    const chosen = sources[basemap] || sources.osm;
    tileRef.current = L.tileLayer(chosen.url, { maxZoom: 19, attribution: chosen.attr }).addTo(map);
  }, [basemap]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    const onClick = (e) => {
      if (isEditMode && onPickCoords) {
        onPickCoords({
          latitude: Number(e.latlng.lat.toFixed(6)),
          longitude: Number(e.latlng.lng.toFixed(6))
        });
      }
    };
    map.on('click', onClick);
    return () => map.off('click', onClick);
  }, [isEditMode, onPickCoords]);

  useEffect(() => {
    const map = mapRef.current;
    const layer = boundaryRef.current;
    if (!map || !layer) return;

    layer.clearLayers();
    if (boundaryGeoJson) layer.addData(boundaryGeoJson);

    if (layers.boundary && !map.hasLayer(layer)) layer.addTo(map);
    if (!layers.boundary && map.hasLayer(layer)) map.removeLayer(layer);
  }, [boundaryGeoJson, layers.boundary]);

  useEffect(() => {
    const map = mapRef.current;
    const group = potensiRef.current;
    if (!map || !group) return;

    group.clearLayers();
    if (layers.potensi) {
      desaList.forEach((d) => {
        const marker = L.circleMarker([d.latitude, d.longitude], {
          pane: 'panePotensi',
          radius: 7,
          color: '#ffffff',
          weight: 1.5,
          fillColor: KORIDOR_COLORS[d.koridor] || '#0f766e',
          fillOpacity: 0.92
        });
        marker.bindTooltip(`${d.desa_kelur} (${d.potensi_ut})`);
        marker.on('click', () => onSelectItem?.({ type: 'desa', item: d }));
        group.addLayer(marker);
      });
      if (!map.hasLayer(group)) group.addTo(map);
    } else if (map.hasLayer(group)) {
      map.removeLayer(group);
    }
  }, [desaList, layers.potensi, onSelectItem]);

  useEffect(() => {
    const map = mapRef.current;
    const group = umkmRef.current;
    if (!map || !group) return;

    group.clearLayers();
    if (layers.umkm) {
      umkmList.forEach((u) => {
        const marker = L.circleMarker([u.latitude, u.longitude], {
          pane: 'paneUmkm',
          radius: 6,
          color: '#ffffff',
          weight: 1.5,
          fillColor: '#102a43',
          fillOpacity: 0.95
        });
        marker.bindTooltip(`UMKM: ${u.nama_usaha}`);
        marker.on('click', () => onSelectItem?.({ type: 'umkm', item: u }));
        group.addLayer(marker);
      });
      if (!map.hasLayer(group)) group.addTo(map);
    } else if (map.hasLayer(group)) {
      map.removeLayer(group);
    }
  }, [umkmList, layers.umkm, onSelectItem]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    if (draftMarkerRef.current) {
      map.removeLayer(draftMarkerRef.current);
      draftMarkerRef.current = null;
    }

    if (draftCoords && Number.isFinite(draftCoords.latitude) && Number.isFinite(draftCoords.longitude)) {
      const marker = L.circleMarker([draftCoords.latitude, draftCoords.longitude], {
        pane: 'paneUmkm',
        radius: 10,
        color: '#ffffff',
        weight: 2.5,
        fillColor: '#ef4444',
        fillOpacity: 0.95
      }).addTo(map);
      draftMarkerRef.current = marker;
    }
  }, [draftCoords]);

  return <div ref={containerRef} className="leaflet-box" />;
}
