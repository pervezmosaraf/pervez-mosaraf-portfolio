import React, { useState, useRef } from 'react';
import { Play } from 'lucide-react';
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

  const badgeText =
    project.category === 'motion'
      ? 'Motion'
      : project.category === 'ai'
        ? 'AI Video'
        : project.title.toLowerCase().includes('real estate')
          ? 'Real Estate'
          : '9:16 Reel';

  return (
    <div
      onClick={() => onSelect(project)}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="group relative cursor-pointer"
    >
      {/* Vertical 9:16 Frame (Exact Reference Slice 3 Density & Glowing Play Button) */}
      <div className="relative w-full aspect-[9/16] rounded-xl overflow-hidden bg-[#0B0B0D] border border-white/[0.08] group-hover:border-flame/60 shadow-[0_12px_30px_rgba(0,0,0,0.65)] transition-all duration-300 group-hover:-translate-y-1">
        {project.videoType === 'mp4' ? (
          <video
            ref={videoRef}
            src={project.videoUrl}
            poster={project.thumbnailUrl}
            muted
            loop
            playsInline
            className="w-full h-full object-cover brightness-[0.85] group-hover:brightness-100 group-hover:scale-105 transition-all duration-500"
          />
        ) : (
          <img
            src={project.thumbnailUrl}
            alt={project.title}
            className="w-full h-full object-cover brightness-[0.85] group-hover:brightness-100 group-hover:scale-105 transition-all duration-500"
            loading="lazy"
          />
        )}

        {/* Strong Cinematic Dark Scrim for High-Contrast Text over Bright Thumbnails */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.08) 32%, rgba(0,0,0,0.55) 66%, rgba(0,0,0,0.96) 100%)',
          }}
        />

        {/* Top Badges */}
        <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between gap-1.5 pointer-events-none z-10">
          <span className="px-2 py-0.5 rounded bg-black/80 backdrop-blur-sm text-[9px] font-sans font-bold uppercase tracking-[0.12em] text-flame border border-white/10">
            {badgeText}
          </span>
          {project.duration && (
            <span className="px-1.5 py-0.5 rounded bg-black/80 backdrop-blur-sm text-[9px] font-sans font-semibold text-ink-200 border border-white/10">
              {project.duration}
            </span>
          )}
        </div>

        {/* Always-Visible Centered Glowing Flame-Orange Play Button */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div
            className={`w-11 h-11 rounded-full bg-gradient-to-br from-[#FF6526] to-[#DF3E04] flex items-center justify-center shadow-[0_0_24px_rgba(255,85,26,0.65)] transition-transform duration-300 ${
              isHovered ? 'scale-110' : 'scale-100'
            }`}
          >
            <Play className="w-4 h-4 fill-white text-white translate-x-[1px]" />
          </div>
        </div>

        {/* Bottom Info */}
        <div className="absolute bottom-0 left-0 right-0 p-3 z-10 pointer-events-none">
          <div className="text-[9px] font-sans font-semibold uppercase tracking-[0.14em] text-ink-400 mb-0.5 line-clamp-1">
            {project.client}
          </div>
          <h4 className="font-display font-bold text-xs text-white leading-snug line-clamp-2 group-hover:text-flame transition-colors">
            {project.title}
          </h4>
        </div>
      </div>
    </div>
  );
};
