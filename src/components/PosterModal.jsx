import React, { useRef, useState } from 'react';
import { X, Download, Share2, MapPin, Compass, Flame, Trophy } from 'lucide-react';
import { toPng } from 'html-to-image';
import confetti from 'canvas-confetti';

export default function PosterModal({ isOpen, onClose, routeData, paceMinutes }) {
  const cardRef = useRef(null);
  const [isExporting, setIsExporting] = useState(false);
  const [customTitle, setCustomTitle] = useState(routeData.name || 'El Cajon GPS Art Run');

  if (!isOpen) return null;

  const dist = routeData.distanceMiles || 3.42;
  const duration = Math.round(dist * paceMinutes);
  const calories = Math.round(dist * 105);

  const handleDownloadImage = async () => {
    if (!cardRef.current) return;
    setIsExporting(true);
    try {
      // Trigger confetti celebration
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });

      const dataUrl = await toPng(cardRef.current, { cacheBust: true, pixelRatio: 2 });
      const link = document.createElement('a');
      link.download = `${customTitle.toLowerCase().replace(/[^a-z0-9]/g, '-')}-artwork.png`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error('Failed to export image poster:', err);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-dark-800 border border-slate-700 rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="p-4 border-b border-slate-700 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Trophy className="w-5 h-5 text-amber-400" />
            <h3 className="font-extrabold text-sm text-white">GPS Art Poster Card</h3>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-700 hover:bg-slate-600 text-slate-300 flex items-center justify-center transition-all"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body / Canvas Render */}
        <div className="p-6 overflow-y-auto flex flex-col items-center">
          {/* Printable Card */}
          <div
            ref={cardRef}
            className="w-full bg-gradient-to-br from-dark-900 via-dark-950 to-black p-6 rounded-3xl border border-brand-500/30 shadow-2xl relative overflow-hidden text-white flex flex-col justify-between aspect-[4/5]"
          >
            {/* Background Map Graphic Accents */}
            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#ea580c_1px,transparent_1px)] [background-size:16px_16px]" />

            {/* Top Card Badge */}
            <div className="relative z-10 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-brand-500 flex items-center justify-center font-black text-xs text-white">
                  EC
                </div>
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-brand-400 block">
                    EL CAJON CITY GRID
                  </span>
                  <span className="text-xs font-bold text-slate-300">GPS Art Series</span>
                </div>
              </div>
              <Compass className="w-6 h-6 text-brand-500" />
            </div>

            {/* Center Visual Art Display */}
            <div className="relative z-10 my-4 flex-1 flex flex-col items-center justify-center p-4 border border-brand-500/20 rounded-2xl bg-dark-900/60 backdrop-blur-sm">
              <svg className="w-full h-44 overflow-visible" viewBox="0 0 200 150">
                <defs>
                  <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="3" result="blur" />
                    <feComposite in="SourceGraphic" in2="blur" operator="over" />
                  </filter>
                </defs>
                {/* Simulated GPS Art Polyline */}
                <path
                  d="M 30,100 C 40,20 100,10 170,50 C 130,140 70,120 30,100 Z"
                  fill="none"
                  stroke="#ea580c"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  filter="url(#glow)"
                />
                <circle cx="30" cy="100" r="5" fill="#22c55e" />
                <circle cx="30" cy="100" r="10" fill="#22c55e" opacity="0.3" />
              </svg>
              <span className="text-[11px] font-mono text-slate-400 mt-2">
                Figure: <span className="text-amber-400 font-bold">{routeData.shape || 'Custom Shape'}</span>
              </span>
            </div>

            {/* Bottom Title & Stats Banner */}
            <div className="relative z-10 space-y-3">
              <div>
                <input
                  type="text"
                  value={customTitle}
                  onChange={(e) => setCustomTitle(e.target.value)}
                  className="bg-transparent text-xl font-extrabold text-white tracking-tight w-full outline-none focus:border-b border-brand-500 font-sans"
                />
                <p className="text-xs text-slate-400 font-mono">El Cajon, California • United States</p>
              </div>

              <div className="grid grid-cols-3 gap-2 pt-3 border-t border-slate-800 text-center">
                <div>
                  <span className="text-[9px] uppercase font-mono text-slate-400 block">Distance</span>
                  <span className="text-lg font-black text-brand-500">{dist.toFixed(2)} mi</span>
                </div>
                <div>
                  <span className="text-[9px] uppercase font-mono text-slate-400 block">Time</span>
                  <span className="text-lg font-black text-white">{duration} min</span>
                </div>
                <div>
                  <span className="text-[9px] uppercase font-mono text-slate-400 block">Calories</span>
                  <span className="text-lg font-black text-amber-400">{calories} kcal</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Modal Footer Actions */}
        <div className="p-4 border-t border-slate-700 flex gap-3">
          <button
            onClick={handleDownloadImage}
            disabled={isExporting}
            className="flex-1 py-3 rounded-xl font-extrabold text-xs uppercase tracking-wider bg-gradient-to-r from-brand-500 to-amber-500 hover:from-brand-600 hover:to-amber-600 text-white shadow-lg shadow-brand-500/20 transition-all flex items-center justify-center gap-2"
          >
            <Download className="w-4 h-4" />
            <span>{isExporting ? 'Generating PNG...' : 'Download Image Card'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
