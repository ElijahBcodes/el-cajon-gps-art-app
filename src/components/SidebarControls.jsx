import React from 'react';
import { 
  Sparkles, 
  Shapes, 
  PenTool, 
  Navigation, 
  RotateCw, 
  Maximize2, 
  Heart, 
  Dog, 
  Star, 
  Crown, 
  Type, 
  Footprints,
  Clock,
  Flame,
  CheckCircle2,
  Trash2,
  Undo2,
  Zap,
  MapPin
} from 'lucide-react';
import { SHAPE_STENCILS, EL_CAJON_PRESETS, EL_CAJON_STREETS } from '../data/elCajonGrid';

const STENCIL_ICONS = {
  Heart: Heart,
  Dog: Dog,
  Star: Star,
  Crown: Crown,
  Type: Type,
  Footprints: Footprints
};

export default function SidebarControls({
  tab,
  setTab,
  activeStencil,
  setActiveStencil,
  scaleMiles,
  setScaleMiles,
  rotationDeg,
  setRotationDeg,
  activePreset,
  onSelectPreset,
  routeStats,
  paceMinutes,
  setPaceMinutes,
  freehandWaypoints,
  onClearWaypoints,
  onUndoWaypoint,
  onSnapCurrentPath,
  isSnapping
}) {

  // Calculate calories burned (~100 kcal per mile average)
  const caloriesBurned = Math.round(routeStats.distanceMiles * 105);

  return (
    <aside className="w-full md:w-96 bg-dark-800/95 backdrop-blur-xl border-r border-slate-800 flex flex-col h-full z-20 shrink-0 overflow-hidden shadow-2xl">
      {/* Tab Navigation Header */}
      <div className="grid grid-cols-4 p-2 bg-dark-900/90 border-b border-slate-800 gap-1">
        <button
          onClick={() => setTab('presets')}
          className={`py-2.5 px-1 rounded-xl text-xs font-bold transition-all flex flex-col items-center gap-1 ${
            tab === 'presets'
              ? 'bg-brand-500 text-white shadow-lg shadow-brand-500/20'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
          }`}
        >
          <Sparkles className="w-4 h-4" />
          <span>Presets</span>
        </button>

        <button
          onClick={() => setTab('stencils')}
          className={`py-2.5 px-1 rounded-xl text-xs font-bold transition-all flex flex-col items-center gap-1 ${
            tab === 'stencils'
              ? 'bg-brand-500 text-white shadow-lg shadow-brand-500/20'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
          }`}
        >
          <Shapes className="w-4 h-4" />
          <span>Stencils</span>
        </button>

        <button
          onClick={() => setTab('draw')}
          className={`py-2.5 px-1 rounded-xl text-xs font-bold transition-all flex flex-col items-center gap-1 ${
            tab === 'draw'
              ? 'bg-brand-500 text-white shadow-lg shadow-brand-500/20'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
          }`}
        >
          <PenTool className="w-4 h-4" />
          <span>Draw</span>
        </button>

        <button
          onClick={() => setTab('cue')}
          className={`py-2.5 px-1 rounded-xl text-xs font-bold transition-all flex flex-col items-center gap-1 ${
            tab === 'cue'
              ? 'bg-brand-500 text-white shadow-lg shadow-brand-500/20'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
          }`}
        >
          <Navigation className="w-4 h-4" />
          <span>Directions</span>
        </button>
      </div>

      {/* Main Tab Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-5">
        
        {/* TAB 1: PRESETS */}
        {tab === 'presets' && (
          <div className="space-y-4">
            <div>
              <h2 className="text-sm font-extrabold text-white uppercase tracking-wider font-sans">
                El Cajon GPS Art Catalog
              </h2>
              <p className="text-xs text-slate-400">
                Pre-drawn running routes snapped to the El Cajon street grid.
              </p>
            </div>

            <div className="space-y-3">
              {EL_CAJON_PRESETS.map((preset) => {
                const isSelected = activePreset?.id === preset.id;
                return (
                  <div
                    key={preset.id}
                    onClick={() => onSelectPreset(preset)}
                    className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-gradient-to-br from-dark-700 to-dark-800 border-brand-500 shadow-xl ring-1 ring-brand-500/50'
                        : 'bg-dark-900/60 border-slate-800 hover:border-slate-700 hover:bg-dark-900'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-brand-500 animate-ping" />
                        <h3 className="font-extrabold text-sm text-white">{preset.name}</h3>
                      </div>
                      <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded-full bg-slate-800 text-brand-500 border border-brand-500/30">
                        {preset.difficulty}
                      </span>
                    </div>

                    <p className="text-xs text-slate-300 mb-3 leading-relaxed">
                      {preset.description}
                    </p>

                    <div className="grid grid-cols-3 gap-2 py-2 px-3 rounded-xl bg-dark-900/90 border border-slate-800/80 text-xs">
                      <div>
                        <span className="text-[10px] text-slate-400 block uppercase font-mono">Distance</span>
                        <span className="font-extrabold text-brand-500">{preset.distanceMiles} mi</span>
                      </div>
                      <div>
                        <span className="text-[10px] text-slate-400 block uppercase font-mono">Est Time</span>
                        <span className="font-bold text-slate-200">{preset.estTimeMinutes} min</span>
                      </div>
                      <div>
                        <span className="text-[10px] text-slate-400 block uppercase font-mono">Climb</span>
                        <span className="font-bold text-slate-200">{preset.elevationGainFeet} ft</span>
                      </div>
                    </div>

                    <div className="mt-3 flex flex-wrap gap-1">
                      {preset.highlightStreets.map((st, i) => (
                        <span key={i} className="text-[10px] bg-slate-800/80 text-slate-400 px-2 py-0.5 rounded-md font-mono">
                          {st}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 2: STENCILS */}
        {tab === 'stencils' && (
          <div className="space-y-5">
            <div>
              <h2 className="text-sm font-extrabold text-white uppercase tracking-wider font-sans">
                Shape Stencil Generator
              </h2>
              <p className="text-xs text-slate-400">
                Choose a stencil, adjust size & rotation over El Cajon, then snap to real streets.
              </p>
            </div>

            {/* Stencil Grid */}
            <div className="grid grid-cols-3 gap-2">
              {SHAPE_STENCILS.map((st) => {
                const IconComponent = STENCIL_ICONS[st.icon] || Shapes;
                const isSelected = activeStencil?.id === st.id;
                return (
                  <button
                    key={st.id}
                    onClick={() => setActiveStencil(st)}
                    className={`p-3 rounded-xl border text-left transition-all flex flex-col items-center justify-center gap-2 ${
                      isSelected
                        ? 'bg-brand-500 text-white border-brand-400 shadow-lg shadow-brand-500/25 scale-[1.02]'
                        : 'bg-dark-900/60 border-slate-800 hover:border-slate-700 text-slate-300'
                    }`}
                  >
                    <IconComponent className="w-6 h-6" />
                    <span className="text-xs font-bold text-center">{st.name}</span>
                  </button>
                );
              })}
            </div>

            {/* Scale Slider */}
            <div className="space-y-2 bg-dark-900/60 p-3.5 rounded-2xl border border-slate-800">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-slate-300 flex items-center gap-1.5">
                  <Maximize2 className="w-3.5 h-3.5 text-brand-500" />
                  Shape Size (Radius)
                </span>
                <span className="font-mono text-brand-500 font-extrabold">{scaleMiles.toFixed(2)} mi</span>
              </div>
              <input
                type="range"
                min="0.3"
                max="3.0"
                step="0.1"
                value={scaleMiles}
                onChange={(e) => setScaleMiles(parseFloat(e.target.value))}
                className="w-full accent-brand-500 bg-slate-800 rounded-lg cursor-pointer"
              />
            </div>

            {/* Rotation Slider */}
            <div className="space-y-2 bg-dark-900/60 p-3.5 rounded-2xl border border-slate-800">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-slate-300 flex items-center gap-1.5">
                  <RotateCw className="w-3.5 h-3.5 text-amber-500" />
                  Rotation Angle
                </span>
                <span className="font-mono text-amber-500 font-extrabold">{rotationDeg}°</span>
              </div>
              <input
                type="range"
                min="0"
                max="360"
                step="5"
                value={rotationDeg}
                onChange={(e) => setRotationDeg(parseInt(e.target.value, 10))}
                className="w-full accent-amber-500 bg-slate-800 rounded-lg cursor-pointer"
              />
            </div>

            {/* Snap Button */}
            <button
              onClick={onSnapCurrentPath}
              disabled={isSnapping}
              className="w-full py-3.5 rounded-xl font-extrabold text-xs uppercase tracking-wider bg-gradient-to-r from-brand-500 to-amber-500 text-white shadow-xl shadow-brand-500/20 hover:from-brand-600 hover:to-amber-600 transition-all flex items-center justify-center gap-2 active:scale-95"
            >
              <Zap className="w-4 h-4 fill-white" />
              <span>Snap Stencil to El Cajon Roads</span>
            </button>
          </div>
        )}

        {/* TAB 3: FREEHAND DRAW */}
        {tab === 'draw' && (
          <div className="space-y-5">
            <div>
              <h2 className="text-sm font-extrabold text-white uppercase tracking-wider font-sans">
                Freehand Grid Drawing
              </h2>
              <p className="text-xs text-slate-400">
                Click anywhere on the El Cajon map to place turn points.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-dark-900/80 border border-slate-800 space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-300 font-bold">Placed Turn Points</span>
                <span className="font-mono text-brand-500 font-extrabold">{freehandWaypoints.length} points</span>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={onUndoWaypoint}
                  disabled={freehandWaypoints.length === 0}
                  className="flex-1 py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-xs font-bold text-slate-200 border border-slate-700 flex items-center justify-center gap-1.5"
                >
                  <Undo2 className="w-3.5 h-3.5" />
                  Undo
                </button>
                <button
                  onClick={onClearWaypoints}
                  disabled={freehandWaypoints.length === 0}
                  className="flex-1 py-2 px-3 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-400 disabled:opacity-40 text-xs font-bold border border-red-500/30 flex items-center justify-center gap-1.5"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Clear All
                </button>
              </div>
            </div>

            <button
              onClick={onSnapCurrentPath}
              disabled={freehandWaypoints.length < 2 || isSnapping}
              className={`w-full py-3.5 rounded-xl font-extrabold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-xl ${
                freehandWaypoints.length >= 2 && !isSnapping
                  ? 'bg-gradient-to-r from-brand-500 to-amber-500 text-white shadow-brand-500/20 hover:from-brand-600 hover:to-amber-600 active:scale-95'
                  : 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700'
              }`}
            >
              <Zap className="w-4 h-4 fill-current" />
              <span>Snap Drawn Path to Roads</span>
            </button>
          </div>
        )}

        {/* TAB 4: TURN-BY-TURN CUE SHEET */}
        {tab === 'cue' && (
          <div className="space-y-4">
            <div>
              <h2 className="text-sm font-extrabold text-white uppercase tracking-wider font-sans">
                Turn-by-Turn Cue Sheet
              </h2>
              <p className="text-xs text-slate-400">
                Step-by-step street instructions for running this picture.
              </p>
            </div>

            {routeStats.steps && routeStats.steps.length > 0 ? (
              <div className="space-y-2">
                {routeStats.steps.map((step, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-dark-900/80 border border-slate-800 flex items-start gap-3 text-xs">
                    <div className="w-6 h-6 rounded-full bg-brand-500/20 text-brand-500 font-mono font-bold flex items-center justify-center shrink-0 border border-brand-500/30">
                      {idx + 1}
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-slate-100">{step.instruction}</p>
                      <p className="text-[10px] text-slate-400 font-mono mt-0.5">{step.distanceMiles?.toFixed(2)} mi</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-6 rounded-2xl bg-dark-900/40 border border-slate-800/60 text-center">
                <Navigation className="w-8 h-8 text-slate-600 mx-auto mb-2" />
                <p className="text-xs text-slate-400 font-medium">Select a preset or snap a stencil to generate turn-by-turn directions.</p>
              </div>
            )}
          </div>
        )}

      </div>

      {/* Footer Metrics Card */}
      <div className="p-4 bg-dark-900 border-t border-slate-800 space-y-3 shrink-0">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-brand-500" />
            <span className="text-xs font-bold text-slate-300">Run Metrics</span>
          </div>
          {/* Custom Pace Slider Selector */}
          <div className="flex items-center gap-1.5 text-xs font-mono">
            <span className="text-slate-400 text-[10px]">Pace:</span>
            <span className="font-extrabold text-amber-400">{paceMinutes}:00 /mi</span>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 text-center">
          <div className="p-2 rounded-xl bg-dark-800 border border-slate-700/60">
            <span className="text-[10px] text-slate-400 uppercase font-mono block">Distance</span>
            <span className="text-base font-extrabold text-brand-500">
              {routeStats.distanceMiles.toFixed(2)} <span className="text-xs font-normal">mi</span>
            </span>
          </div>

          <div className="p-2 rounded-xl bg-dark-800 border border-slate-700/60">
            <span className="text-[10px] text-slate-400 uppercase font-mono block">Est Time</span>
            <span className="text-base font-bold text-slate-100">
              {Math.round(routeStats.distanceMiles * paceMinutes)} <span className="text-xs font-normal">min</span>
            </span>
          </div>

          <div className="p-2 rounded-xl bg-dark-800 border border-slate-700/60">
            <span className="text-[10px] text-slate-400 uppercase font-mono block">Est Energy</span>
            <span className="text-base font-bold text-amber-400">
              {caloriesBurned} <span className="text-xs font-normal">kcal</span>
            </span>
          </div>
        </div>
      </div>
    </aside>
  );
}
