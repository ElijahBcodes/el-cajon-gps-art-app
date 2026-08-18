import React from 'react';
import { Compass, MapPin, Download, Share2, Image, Layers, Sparkles } from 'lucide-react';

export default function Header({ 
  mapTheme, 
  setMapTheme, 
  onExportGPX, 
  onOpenPoster, 
  snappedCount,
  isSnapping 
}) {
  return (
    <header className="h-16 bg-dark-800/90 backdrop-blur-md border-b border-slate-800 px-4 md:px-6 flex items-center justify-between z-30 shrink-0 select-none">
      {/* Brand & Location Title */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-500 to-amber-500 flex items-center justify-center shadow-lg shadow-brand-500/20 ring-1 ring-white/20">
          <Compass className="w-6 h-6 text-white animate-pulse" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h1 className="font-extrabold text-lg tracking-tight text-white font-sans">
              GPS ART <span className="text-brand-500 font-normal">RUNNER</span>
            </h1>
            <span className="px-2 py-0.5 text-[10px] uppercase font-bold tracking-wider rounded-md bg-brand-500/10 text-brand-500 border border-brand-500/30">
              El Cajon Edition
            </span>
          </div>
          <p className="text-xs text-slate-400 flex items-center gap-1 font-mono">
            <MapPin className="w-3 h-3 text-brand-500" />
            <span>El Cajon City Grid • 32.7948° N, 116.9625° W</span>
          </p>
        </div>
      </div>

      {/* Map Theme Toggle & Actions */}
      <div className="flex items-center gap-2 md:gap-3">
        {/* Map Tile Theme Selector */}
        <div className="hidden sm:flex items-center bg-dark-900/80 p-1 rounded-xl border border-slate-700/60">
          <button
            onClick={() => setMapTheme('dark')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 ${
              mapTheme === 'dark'
                ? 'bg-brand-500 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            Dark Grid
          </button>
          <button
            onClick={() => setMapTheme('satellite')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 ${
              mapTheme === 'satellite'
                ? 'bg-brand-500 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Satellite
          </button>
          <button
            onClick={() => setMapTheme('voyager')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 ${
              mapTheme === 'voyager'
                ? 'bg-brand-500 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Clean Map
          </button>
        </div>

        {/* Poster Image Card */}
        <button
          onClick={onOpenPoster}
          className="px-3.5 py-2 rounded-xl text-xs font-bold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-all flex items-center gap-2 shadow-sm"
          title="Create Strava-style artwork card"
        >
          <Image className="w-4 h-4 text-amber-400" />
          <span className="hidden md:inline">Art Card</span>
        </button>

        {/* GPX Export Button */}
        <button
          onClick={onExportGPX}
          disabled={snappedCount < 2 || isSnapping}
          className={`px-4 py-2 rounded-xl text-xs font-extrabold transition-all flex items-center gap-2 shadow-lg ${
            snappedCount >= 2 && !isSnapping
              ? 'bg-gradient-to-r from-brand-500 to-amber-500 hover:from-brand-600 hover:to-amber-600 text-white shadow-brand-500/25 active:scale-95 cursor-pointer'
              : 'bg-slate-800 text-slate-500 border border-slate-700/50 cursor-not-allowed'
          }`}
        >
          <Download className="w-4 h-4" />
          <span>Export GPX</span>
        </button>
      </div>
    </header>
  );
}
