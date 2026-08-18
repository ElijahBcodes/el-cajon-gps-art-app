import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import { EL_CAJON_CENTER } from '../data/elCajonGrid';

// Custom Leaflet Markers
const createCustomIcon = (color, text = '') => {
  return L.divIcon({
    className: 'custom-leaflet-marker',
    html: `
      <div style="
        background: ${color};
        width: 28px;
        height: 28px;
        border-radius: 50%;
        border: 2px solid white;
        box-shadow: 0 4px 12px rgba(0,0,0,0.6);
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        font-weight: 800;
        font-size: 11px;
        font-family: sans-serif;
      ">
        ${text}
      </div>
    `,
    iconSize: [28, 28],
    iconAnchor: [14, 14]
  });
};

const startIcon = createCustomIcon('#22c55e', 'S');
const finishIcon = createCustomIcon('#ef4444', 'F');
const waypointIcon = createCustomIcon('#ea580c', '•');

export default function MapCanvas({
  mapTheme,
  rawPath,
  snappedPath,
  mode,
  onMapClick,
  stencilCenter,
  setStencilCenter,
  isSnapping
}) {
  const mapRef = useRef(null);
  const leafletInstanceRef = useRef(null);
  const tileLayerRef = useRef(null);
  const rawPolylineRef = useRef(null);
  const snappedPolylineRef = useRef(null);
  const markersGroupRef = useRef(null);

  // Map Tile Providers
  const TILE_URLS = {
    dark: 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',
    satellite: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    voyager: 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png'
  };

  const ATTRIBUTIONS = {
    dark: '&copy; <a href="https://carto.com/">CARTO</a> &copy; OpenStreetMap',
    satellite: 'Tiles &copy; Esri &mdash; Source: Esri, i-cubed, USDA, USGS',
    voyager: '&copy; <a href="https://carto.com/">CARTO</a> &copy; OpenStreetMap'
  };

  // 1. Initialize Leaflet Map
  useEffect(() => {
    if (mapRef.current && !leafletInstanceRef.current) {
      const map = L.map(mapRef.current, {
        center: [EL_CAJON_CENTER.lat, EL_CAJON_CENTER.lng],
        zoom: EL_CAJON_CENTER.zoom,
        zoomControl: false
      });

      L.control.zoom({ position: 'bottomright' }).addTo(map);

      // Add Tile Layer
      tileLayerRef.current = L.tileLayer(TILE_URLS[mapTheme], {
        attribution: ATTRIBUTIONS[mapTheme],
        maxZoom: 19
      }).addTo(map);

      markersGroupRef.current = L.layerGroup().addTo(map);

      // Click listener for freehand waypoint drawing
      map.on('click', (e) => {
        if (onMapClick) {
          onMapClick(e.latlng.lat, e.latlng.lng);
        }
      });

      leafletInstanceRef.current = map;
    }
  }, []);

  // 2. Update Map Tile Theme
  useEffect(() => {
    if (leafletInstanceRef.current && tileLayerRef.current) {
      leafletInstanceRef.current.removeLayer(tileLayerRef.current);
      tileLayerRef.current = L.tileLayer(TILE_URLS[mapTheme], {
        attribution: ATTRIBUTIONS[mapTheme],
        maxZoom: 19
      }).addTo(leafletInstanceRef.current);
    }
  }, [mapTheme]);

  // 3. Draw & Update Polylines & Markers
  useEffect(() => {
    const map = leafletInstanceRef.current;
    if (!map) return;

    // Clear previous polylines & markers
    if (rawPolylineRef.current) map.removeLayer(rawPolylineRef.current);
    if (snappedPolylineRef.current) map.removeLayer(snappedPolylineRef.current);
    if (markersGroupRef.current) markersGroupRef.current.clearLayers();

    // Render Raw Ideal Stencil Line (Dotted cyan line)
    if (rawPath && rawPath.length > 1) {
      rawPolylineRef.current = L.polyline(rawPath, {
        color: '#06b6d4',
        weight: 3,
        dashArray: '6, 8',
        opacity: 0.7
      }).addTo(map);
    }

    // Render Snapped Street Polyline (Glowing Neon Orange line)
    if (snappedPath && snappedPath.length > 1) {
      snappedPolylineRef.current = L.polyline(snappedPath, {
        color: '#ea580c',
        weight: 6,
        opacity: 0.95,
        lineCap: 'round',
        lineJoin: 'round',
        className: 'glow-orange'
      }).addTo(map);

      // Add Start & Finish Markers
      const startPt = snappedPath[0];
      const finishPt = snappedPath[snappedPath.length - 1];

      L.marker(startPt, { icon: startIcon }).addTo(markersGroupRef.current).bindPopup('<b>Start Point</b><br>El Cajon Street Grid');
      
      if (snappedPath.length > 2) {
        L.marker(finishPt, { icon: finishIcon }).addTo(markersGroupRef.current).bindPopup('<b>Finish Point</b><br>El Cajon Street Grid');
      }

      // Add intermediate waypoint markers (every few points)
      const stepInterval = Math.max(1, Math.floor(snappedPath.length / 8));
      for (let i = stepInterval; i < snappedPath.length - stepInterval; i += stepInterval) {
        L.marker(snappedPath[i], { icon: waypointIcon }).addTo(markersGroupRef.current);
      }

      // Fit bounds cleanly
      const bounds = L.latLngBounds(snappedPath);
      map.fitBounds(bounds, { padding: [60, 60], maxZoom: 16, animate: true });
    }
  }, [rawPath, snappedPath]);

  return (
    <div className="relative w-full h-full">
      {/* Map Container */}
      <div ref={mapRef} className="w-full h-full z-10" />

      {/* Loading Overlay when Snapping Roads */}
      {isSnapping && (
        <div className="absolute top-4 left-1/2 -translate-x-1/2 z-20 bg-dark-800/90 backdrop-blur-md px-4 py-2 rounded-full border border-brand-500/40 shadow-xl flex items-center gap-3">
          <div className="w-4 h-4 border-2 border-brand-500 border-t-transparent rounded-full animate-spin" />
          <span className="text-xs font-bold text-slate-200">Snapping to El Cajon Roads...</span>
        </div>
      )}

      {/* Grid Quick Focus Indicator */}
      <div className="absolute bottom-6 left-6 z-20 hidden md:flex items-center gap-2 bg-dark-800/80 backdrop-blur-md px-3.5 py-2 rounded-xl border border-slate-700/60 shadow-lg text-xs font-mono text-slate-300">
        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
        <span>Center: <b>Downtown El Cajon Grid</b></span>
      </div>
    </div>
  );
}
