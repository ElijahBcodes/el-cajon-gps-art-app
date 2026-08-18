import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import SidebarControls from './components/SidebarControls';
import MapCanvas from './components/MapCanvas';
import PosterModal from './components/PosterModal';
import { EL_CAJON_CENTER, EL_CAJON_PRESETS, SHAPE_STENCILS } from './data/elCajonGrid';
import { projectStencilToCoords, calculatePathDistanceMiles } from './utils/stencilTransformer';
import { fetchOSRMRoute } from './utils/osrmRouting';
import { downloadGPXRoute } from './utils/gpxExporter';

export default function App() {
  const [mapTheme, setMapTheme] = useState('dark'); // dark, satellite, voyager
  const [tab, setTab] = useState('presets'); // presets, stencils, draw, cue
  
  // Active Route & Stencil State
  const [activePreset, setActivePreset] = useState(EL_CAJON_PRESETS[0]);
  const [activeStencil, setActiveStencil] = useState(SHAPE_STENCILS[0]);
  const [stencilCenter, setStencilCenter] = useState({ lat: EL_CAJON_CENTER.lat, lng: EL_CAJON_CENTER.lng });
  const [scaleMiles, setScaleMiles] = useState(0.8);
  const [rotationDeg, setRotationDeg] = useState(0);

  // Freehand Drawing State
  const [freehandWaypoints, setFreehandWaypoints] = useState([]);

  // Active Map Paths (Raw Stencil/Line vs Snapped Road Polyline)
  const [rawPath, setRawPath] = useState([]);
  const [snappedPath, setSnappedPath] = useState([]);
  const [isSnapping, setIsSnapping] = useState(false);

  // Route Stats & Cue Sheet
  const [routeStats, setRouteStats] = useState({
    name: EL_CAJON_PRESETS[0].name,
    shape: EL_CAJON_PRESETS[0].shape,
    distanceMiles: EL_CAJON_PRESETS[0].distanceMiles,
    steps: []
  });

  const [paceMinutes, setPaceMinutes] = useState(9); // default 9:00 min/mi
  const [isPosterOpen, setIsPosterOpen] = useState(false);

  // Initial Load: Set Default Preset Route
  useEffect(() => {
    if (activePreset) {
      setSnappedPath(activePreset.path);
      setRawPath(activePreset.waypoints.map(w => [w.lat, w.lng]));
      setRouteStats({
        name: activePreset.name,
        shape: activePreset.shape,
        distanceMiles: activePreset.distanceMiles,
        steps: activePreset.highlightStreets.map(s => ({
          instruction: `Run along ${s}`,
          streetName: s,
          distanceMiles: activePreset.distanceMiles / activePreset.highlightStreets.length
        }))
      });
    }
  }, []);

  // When switching presets
  const handleSelectPreset = (preset) => {
    setActivePreset(preset);
    setSnappedPath(preset.path);
    setRawPath(preset.waypoints.map(w => [w.lat, w.lng]));
    setRouteStats({
      name: preset.name,
      shape: preset.shape,
      distanceMiles: preset.distanceMiles,
      steps: preset.highlightStreets.map(s => ({
        instruction: `Run along ${s}`,
        streetName: s,
        distanceMiles: preset.distanceMiles / preset.highlightStreets.length
      }))
    });
  };

  // Update Raw Stencil Shape when stencil, scale, rotation, or center changes
  useEffect(() => {
    if (tab === 'stencils' && activeStencil) {
      const coords = projectStencilToCoords(
        activeStencil,
        stencilCenter.lat,
        stencilCenter.lng,
        scaleMiles,
        rotationDeg
      );
      setRawPath(coords);
    }
  }, [tab, activeStencil, stencilCenter, scaleMiles, rotationDeg]);

  // Handle Freehand Map Clicks
  const handleMapClick = (lat, lng) => {
    if (tab === 'draw') {
      const updated = [...freehandWaypoints, [lat, lng]];
      setFreehandWaypoints(updated);
      setRawPath(updated);
    }
  };

  const handleClearWaypoints = () => {
    setFreehandWaypoints([]);
    setRawPath([]);
    setSnappedPath([]);
    setRouteStats(prev => ({ ...prev, distanceMiles: 0, steps: [] }));
  };

  const handleUndoWaypoint = () => {
    const updated = freehandWaypoints.slice(0, -1);
    setFreehandWaypoints(updated);
    setRawPath(updated);
  };

  // Snap Current Raw Path / Stencil to El Cajon Road Network
  const handleSnapCurrentPath = async () => {
    const sourcePoints = rawPath.length > 0 ? rawPath : freehandWaypoints;
    if (!sourcePoints || sourcePoints.length < 2) return;

    setIsSnapping(true);
    try {
      const result = await fetchOSRMRoute(sourcePoints);
      if (result && result.path) {
        setSnappedPath(result.path);
        setRouteStats({
          name: activeStencil ? `El Cajon ${activeStencil.name} Run` : 'Custom El Cajon GPS Art Run',
          shape: activeStencil ? activeStencil.name : 'Custom Drawn',
          distanceMiles: result.distanceMiles,
          steps: result.steps || []
        });
        if (result.steps && result.steps.length > 0) {
          setTab('cue'); // Auto switch to directions tab
        }
      }
    } catch (err) {
      console.error('Road snapping error:', err);
    } finally {
      setIsSnapping(false);
    }
  };

  // GPX Download Trigger
  const handleExportGPX = () => {
    downloadGPXRoute({
      name: routeStats.name,
      description: `GPS Art Running Route snapped to El Cajon City Grid (${routeStats.distanceMiles.toFixed(2)} mi)`,
      path: snappedPath.length > 0 ? snappedPath : rawPath,
      waypoints: []
    });
  };

  return (
    <div className="flex flex-col h-screen w-screen overflow-hidden bg-dark-900 font-sans">
      {/* Top Navigation Bar */}
      <Header
        mapTheme={mapTheme}
        setMapTheme={setMapTheme}
        onExportGPX={handleExportGPX}
        onOpenPoster={() => setIsPosterOpen(true)}
        snappedCount={snappedPath.length}
        isSnapping={isSnapping}
      />

      {/* Main Workspace Layout */}
      <div className="flex-1 flex flex-col md:flex-row relative overflow-hidden">
        {/* Left Control Sidebar */}
        <SidebarControls
          tab={tab}
          setTab={setTab}
          activeStencil={activeStencil}
          setActiveStencil={setActiveStencil}
          scaleMiles={scaleMiles}
          setScaleMiles={setScaleMiles}
          rotationDeg={rotationDeg}
          setRotationDeg={setRotationDeg}
          activePreset={activePreset}
          onSelectPreset={handleSelectPreset}
          routeStats={routeStats}
          paceMinutes={paceMinutes}
          setPaceMinutes={setPaceMinutes}
          freehandWaypoints={freehandWaypoints}
          onClearWaypoints={handleClearWaypoints}
          onUndoWaypoint={handleUndoWaypoint}
          onSnapCurrentPath={handleSnapCurrentPath}
          isSnapping={isSnapping}
        />

        {/* Center Interactive Map Canvas */}
        <main className="flex-1 relative h-full">
          <MapCanvas
            mapTheme={mapTheme}
            rawPath={rawPath}
            snappedPath={snappedPath}
            mode={tab}
            onMapClick={handleMapClick}
            stencilCenter={stencilCenter}
            setStencilCenter={setStencilCenter}
            isSnapping={isSnapping}
          />
        </main>
      </div>

      {/* Poster Artwork Modal */}
      <PosterModal
        isOpen={isPosterOpen}
        onClose={() => setIsPosterOpen(false)}
        routeData={routeStats}
        paceMinutes={paceMinutes}
      />
    </div>
  );
}
