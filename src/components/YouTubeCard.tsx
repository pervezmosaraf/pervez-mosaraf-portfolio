import React from 'react';
import { Play } from 'lucide-react';
import type { ProjectItem } from '../types';

interface YouTubeCardProps {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
}

export const YouTubeCard: React.FC<YouTubeCardProps> = ({ project, onSelect }) => {
  const categoryLabel =
    project.category === 'motion'
      ? 'Motion'
      : project.category === 'ai'
        ? 'AI Video'
        : 'YouTube';

  return (
    <div
      onClick={() => onSelect(project)}
      className="group card-obsidian rounded-xl overflow-hidden cursor-pointer flex flex-col h-full"
    >
      {/* 16:9 Thumbnail Container (Reference Slice 3 Style: Always-visible glowing orange play icon) */}
      <div className="relative aspect-video w-full overflow-hidden bg-black">
        <img
          src={project.thumbnailUrl}
          alt={project.title}
          className="w-full h-full object-cover brightness-[0.82] group-hover:brightness-95 group-hover:scale-105 transition-all duration-500"
          loading="lazy"
        />

        {/* Subtle bottom vignette */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-black/30 pointer-events-none" />

        {/* Top Floating Badges */}
        <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2 pointer-events-none">
          <span className="px-2 py-0.5 rounded bg-black/80 backdrop-blur-sm text-[9px] font-sans font-bold text-flame border border-white/10 uppercase tracking-[0.14em]">
            {categoryLabel}
          </span>
          {project.duration && (
            <span className="px-2 py-0.5 rounded bg-black/80 backdrop-blur-sm text-[10px] font-sans font-semibold text-ink-200 border border-white/10">
              {project.duration}
            </span>
          )}
        </div>

        {/* Always-Visible Centered Flame-Orange Play Button (Signature Reference Look) */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-gradient-to-br from-[#FF6526] to-[#DF3E04] flex items-center justify-center shadow-[0_0_24px_rgba(255,85,26,0.6)] group-hover:scale-110 transition-transform duration-300">
            <Play className="w-4 h-4 sm:w-5 sm:h-5 fill-white text-white translate-x-[1px]" />
          </div>
        </div>
      </div>

      {/* Compact Dark Metadata Strip */}
      <div className="p-3.5 sm:p-4 flex flex-col justify-between flex-grow bg-[#0B0B0D]">
        <div>
          <div className="text-[10px] font-sans font-semibold uppercase tracking-[0.14em] text-ink-500 mb-1 line-clamp-1">
            {project.client}
          </div>
          <h4 className="font-display font-bold text-xs sm:text-sm text-white group-hover:text-flame transition-colors line-clamp-2 leading-snug">
            {project.title}
          </h4>
        </div>

        <div className="flex items-center justify-between gap-2 mt-3 pt-2.5 border-t border-white/[0.06] text-[10px] font-sans">
          <span className="text-ink-400 line-clamp-1">{project.softwareUsed.slice(0, 2).join(' · ')}</span>
          {project.views && (
            <span className="text-flame font-semibold shrink-0">{project.views}</span>
          )}
        </div>
      </div>
    </div>
  );
};
