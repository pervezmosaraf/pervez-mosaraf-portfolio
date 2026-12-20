import React, { useState, useRef } from 'react';
import { BEFORE_AFTER_DATA } from '../data/portfolioData';
import { Sliders, CheckCircle, Zap } from 'lucide-react';

export const BeforeAfterSection: React.FC = () => {
  const [activePairIndex, setActivePairIndex] = useState(0);
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const currentPair = BEFORE_AFTER_DATA[activePairIndex];

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    handleMove(e.touches[0].clientX);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  return (
    <section
      id="before-after"
      className="relative py-24 bg-black section-divider overflow-hidden"
    >
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <p className="eyebrow mb-3">The Edit Magic</p>
          <h2 className="font-display font-black uppercase text-2xl sm:text-4xl lg:text-[2.75rem] tracking-[-0.03em] leading-[1.02] mb-4">
            <span className="block text-white">Interactive</span>
            <span className="block text-flame-gradient">Before &amp; After</span>
          </h2>
          <p className="font-sans text-ink-400 text-xs sm:text-sm leading-relaxed">
            Drag the slider to compare raw footage with the final color-graded master.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-2 mt-6">
            {BEFORE_AFTER_DATA.map((pair, idx) => (
              <button
                key={pair.id}
                onClick={() => setActivePairIndex(idx)}
                className={`px-4 py-2 rounded-md text-[11px] font-sans font-semibold uppercase tracking-[0.12em] transition-all cursor-pointer ${
                  activePairIndex === idx
                    ? 'btn-flame'
                    : 'bg-[#0B0B0D] text-ink-300 border border-white/[0.08] hover:border-flame/50 hover:text-white'
                }`}
              >
                Comparison #{idx + 1}: {pair.title.split(' ')[0]}
              </button>
            ))}
          </div>
        </div>

        <div className="max-w-5xl mx-auto">
          <div
            ref={containerRef}
            onMouseDown={() => setIsDragging(true)}
            onMouseUp={() => setIsDragging(false)}
            onMouseLeave={() => setIsDragging(false)}
            onMouseMove={handleMouseMove}
            onTouchMove={handleTouchMove}
            className="relative aspect-video rounded-2xl overflow-hidden shadow-2xl border border-white/10 select-none cursor-ew-resize bg-black"
          >
            <img
              src={currentPair.editedImage}
              alt="Final Edited Master"
              className="absolute inset-0 w-full h-full object-cover"
              draggable={false}
            />

            <div
              className="absolute inset-y-0 left-0 overflow-hidden"
              style={{ width: `${sliderPosition}%` }}
            >
              <img
                src={currentPair.rawImage}
                alt="Raw Camera Footage"
                className="absolute inset-y-0 left-0 w-full h-full object-cover max-w-none"
                style={{ width: containerRef.current ? `${containerRef.current.clientWidth}px` : '100%' }}
                draggable={false}
              />
              <div className="absolute top-4 left-4 z-20">
                <span className="px-2.5 py-1 rounded bg-black/85 text-[10px] font-sans font-bold text-ink-200 border border-white/15 uppercase tracking-[0.14em]">
                  Raw Footage
                </span>
              </div>
            </div>

            <div className="absolute top-4 right-4 z-20">
              <span className="px-2.5 py-1 rounded bg-gradient-to-r from-[#FF6224] to-[#DF3E04] text-white text-[10px] font-sans font-bold uppercase tracking-[0.14em] shadow-flame-sm">
                Final Master
              </span>
            </div>

            <div
              className="absolute inset-y-0 z-30 pointer-events-none"
              style={{ left: `${sliderPosition}%` }}
            >
              <div className="absolute inset-y-0 -translate-x-1/2 w-[2px] bg-flame shadow-[0_0_16px_rgba(255,85,26,0.9)]" />
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-black border-2 border-flame shadow-flame flex items-center justify-center text-flame pointer-events-auto">
                <Sliders className="w-4 h-4 rotate-90" />
              </div>
            </div>

            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 pointer-events-none">
              <span className="px-3.5 py-1.5 rounded-full bg-black/85 text-[10px] font-sans font-semibold uppercase tracking-[0.14em] text-ink-300 border border-white/10">
                Drag left / right to compare
              </span>
            </div>
          </div>

          <div className="card-obsidian rounded-xl p-5 mt-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div>
              <h3 className="text-white font-display font-bold text-sm sm:text-base uppercase tracking-tight">
                {currentPair.title}
              </h3>
              <p className="font-sans text-xs text-ink-400 mt-1">
                {currentPair.details}
              </p>
            </div>
            <div className="flex items-center gap-4 shrink-0 font-sans text-[11px] uppercase tracking-[0.12em]">
              <span className="flex items-center gap-1.5 text-flame font-semibold">
                <CheckCircle className="w-3.5 h-3.5" /> Broadcast Ready
              </span>
              <span className="flex items-center gap-1.5 text-ink-300 font-semibold">
                <Zap className="w-3.5 h-3.5 text-flame" /> 4K 10-Bit
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
