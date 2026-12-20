import React, { useEffect, useState } from 'react';
import { X, Share2, Check, ExternalLink, Eye, TrendingUp, Sparkles } from 'lucide-react';
import type { ProjectItem } from '../types';

interface VideoModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const VideoModal: React.FC<VideoModalProps> = ({ project, onClose }) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const isVertical = project.format === '9:16';

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/95 backdrop-blur-xl transition-opacity"
        onClick={onClose}
      />

      {/* Modal Dialog */}
      <div
        className={`relative z-10 w-full ${
          isVertical ? 'max-w-4xl' : 'max-w-5xl'
        } bg-[#0B0B0D] border border-white/15 rounded-2xl shadow-2xl overflow-hidden my-auto`}
      >
        {/* Top bar */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/[0.08] bg-black">
          <div className="flex items-center gap-2.5">
            <span className="px-2.5 py-1 rounded text-[10px] font-bold uppercase tracking-[0.16em] font-sans bg-flame/[0.14] text-flame border border-flame/35">
              {isVertical ? '9:16 Vertical Reel' : '16:9 Widescreen'}
            </span>
            <span className="text-ink-600 hidden sm:inline">•</span>
            <span className="text-xs font-medium text-ink-400 hidden sm:inline font-sans">
              {project.client}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopyLink}
              className="p-2 text-ink-400 hover:text-white rounded-lg hover:bg-white/5 transition-colors flex items-center gap-1.5 text-xs font-sans cursor-pointer"
              title="Share project link"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span className="text-emerald-400 font-medium">Copied!</span>
                </>
              ) : (
                <>
                  <Share2 className="w-4 h-4" />
                  <span className="hidden sm:inline">Share</span>
                </>
              )}
            </button>
            <button
              onClick={onClose}
              className="p-2 text-ink-400 hover:text-white rounded-lg hover:bg-white/5 transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content Body */}
        <div className={`grid ${isVertical ? 'md:grid-cols-12' : 'grid-cols-1'} gap-6 p-4 sm:p-6`}>
          {/* Video Container */}
          <div className={`${isVertical ? 'md:col-span-5 flex justify-center' : 'w-full'}`}>
            <div
              className={`relative bg-black rounded-xl overflow-hidden shadow-2xl border border-white/10 ${
                isVertical ? 'w-[280px] sm:w-[320px] aspect-[9/16]' : 'w-full aspect-video'
              }`}
            >
              {project.videoType === 'youtube' ? (
                <iframe
                  src={`${project.videoUrl}?autoplay=1&rel=0&modestbranding=1`}
                  title={project.title}
                  className="w-full h-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <video
                  src={project.videoUrl}
                  poster={project.thumbnailUrl}
                  controls
                  autoPlay
                  loop
                  playsInline
                  className="w-full h-full object-cover"
                />
              )}
            </div>
          </div>

          {/* Project Details Panel */}
          <div className={`${isVertical ? 'md:col-span-7 flex flex-col justify-between' : 'w-full pt-2'}`}>
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="text-flame text-[10px] font-bold uppercase tracking-[0.2em] font-sans">
                  {project.category.toUpperCase()} SHOWCASE
                </span>
                <span className="text-ink-600">•</span>
                <span className="text-xs text-ink-400 font-sans">Client: {project.client}</span>
              </div>

              <h2 className="text-xl sm:text-2xl font-display font-bold uppercase text-white mb-3 tracking-tight">
                {project.title}
              </h2>

              <p className="text-ink-300 font-sans text-sm leading-relaxed mb-5">
                {project.description}
              </p>

              {project.metrics && (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 p-3.5 rounded-xl bg-black border border-white/[0.08] mb-5 font-sans">
                  {project.metrics.views && (
                    <div>
                      <div className="text-[10px] uppercase tracking-wider text-ink-500 flex items-center gap-1">
                        <Eye className="w-3 h-3 text-flame" /> Label
                      </div>
                      <div className="text-xs sm:text-sm font-bold text-white mt-0.5 font-display">
                        {project.metrics.views}
                      </div>
                    </div>
                  )}
                  {project.metrics.retention && (
                    <div>
                      <div className="text-[10px] uppercase tracking-wider text-ink-500 flex items-center gap-1">
                        <TrendingUp className="w-3 h-3 text-flame" /> Retention
                      </div>
                      <div className="text-xs sm:text-sm font-bold text-flame mt-0.5 font-display">
                        {project.metrics.retention}
                      </div>
                    </div>
                  )}
                  {project.metrics.subscribersGained && (
                    <div className="col-span-2 sm:col-span-1">
                      <div className="text-[10px] uppercase tracking-wider text-ink-500 flex items-center gap-1">
                        <Sparkles className="w-3 h-3 text-flame" /> Focus
                      </div>
                      <div className="text-xs sm:text-sm font-bold text-white mt-0.5 font-display">
                        {project.metrics.subscribersGained}
                      </div>
                    </div>
                  )}
                </div>
              )}

              <div className="mb-5">
                <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-ink-500 block mb-2 font-sans">
                  Software &amp; Stack
                </span>
                <div className="flex flex-wrap gap-1.5 font-sans">
                  {project.softwareUsed.map((tool) => (
                    <span
                      key={tool}
                      className="px-2.5 py-1 rounded bg-black border border-white/[0.08] text-xs font-medium text-ink-200"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-3 font-sans">
              <div className="text-xs text-ink-400">
                Want a similar video for your brand or channel?
              </div>
              <a
                href="#contact"
                onClick={onClose}
                className="btn-flame inline-flex items-center gap-1.5 text-[11px] px-5 py-2.5 rounded-md"
              >
                Hire For Similar Project
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
