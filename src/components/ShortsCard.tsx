import React, { useState, useRef } from 'react';
import { Play, Eye, Sparkles } from 'lucide-react';
import type { ProjectItem } from '../types';

interface ShortsCardProps {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
}

export const ShortsCard: React.FC<ShortsCardProps> = ({ project, onSelect }) => {
  const [isHovered, setIsHovered] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const handleMouseEnter = () => {
    setIsHovered(true);
    if (project.videoType === 'mp4' && videoRef.current) {
      videoRef.current.play().catch(() => {});
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    if (project.videoType === 'mp4' && videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  };

  return (
    <div
      onClick={() => onSelect(project)}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="group relative cursor-pointer flex flex-col items-center"
    >
      {/* Smartphone-inspired bezel shell with 60% Midnight Navy & 30% Ocean Blue Border */}
      <div className="relative w-full aspect-[9/16] rounded-2xl sm:rounded-3xl overflow-hidden bg-dark-900 border-2 border-ocean group-hover:border-accent shadow-xl transition-all duration-300 transform group-hover:-translate-y-1.5">
        
        {/* Dynamic Video or Thumbnail */}
        {project.videoType === 'mp4' ? (
          <video
            ref={videoRef}
            src={project.videoUrl}
            poster={project.thumbnailUrl}
            muted
            loop
            playsInline
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
        ) : (
          <img
            src={project.thumbnailUrl}
            alt={project.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            loading="lazy"
          />
        )}

        {/* Top bar indicators */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none z-10">
          <span className="px-2 py-0.5 rounded-full bg-dark-950 text-[10px] font-bold uppercase tracking-wider text-accent border border-ocean font-sans">
            {project.category === 'motion'
              ? 'Animation'
              : project.category === 'ai'
                ? 'AI Reel'
                : project.title.toLowerCase().includes('real estate')
                  ? 'Real Estate'
                  : '9:16 Reel'}
          </span>
          {project.retentionRate && (
            <span className="px-2 py-0.5 rounded-full bg-dark-950 text-[10px] font-bold text-emerald-400 border border-emerald-500/40 font-sans">
              {project.retentionRate}
            </span>
          )}
        </div>

        {/* Center Hover Action Button with Solid 10% Accent (#55D0EC) */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className={`w-14 h-14 rounded-full bg-accent text-dark-950 flex items-center justify-center shadow-xl transition-all duration-300 ${
            isHovered ? 'scale-110 opacity-100' : 'scale-90 opacity-0 group-hover:opacity-100'
          }`}>
            <Play className="w-6 h-6 fill-dark-950 text-dark-950 translate-x-[1.5px]" />
          </div>
        </div>

        {/* Solid Bottom Details Bar */}
        <div className="absolute bottom-0 left-0 right-0 bg-dark-950/95 border-t border-ocean/60 p-3 z-10 pointer-events-none">
          <div className="text-[11px] font-semibold text-sand-400 mb-1 line-clamp-1 font-sans">
            {project.client}
          </div>
          <h4 className="text-white font-display font-bold text-sm sm:text-base leading-tight line-clamp-2 mb-2 group-hover:text-accent transition-colors">
            {project.title}
          </h4>

          {/* Metrics bar */}
          <div className="flex items-center justify-between text-[11px] pt-1.5 border-t border-ocean/40 text-sand-300 font-sans">
            <span className="flex items-center gap-1 font-semibold text-white">
              <Eye className="w-3.5 h-3.5 text-accent" /> {project.views}
            </span>
            <span className="flex items-center gap-1 text-[10px] text-sand-400">
              <Sparkles className="w-3 h-3 text-accent" /> Viral Cut
            </span>
          </div>
        </div>

      </div>

      {/* Software pills under the card */}
      <div className="w-full flex items-center justify-center gap-1.5 mt-2.5">
        {project.softwareUsed.slice(0, 2).map((s) => (
          <span key={s} className="px-2 py-0.5 rounded text-[10px] bg-dark-900 text-sand-300 border border-ocean/60 font-sans">
            {s}
          </span>
        ))}
      </div>
    </div>
  );
};
