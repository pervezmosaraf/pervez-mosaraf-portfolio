import React, { useState } from 'react';
import type { VideoCategory, ProjectItem } from '../types';
import { PROJECTS } from '../data/portfolioData';
import { YouTubeCard } from './YouTubeCard';
import { ShortsCard } from './ShortsCard';
import { Sparkles, Film, Smartphone, Layers, Bot, ArrowRight, ArrowLeft } from 'lucide-react';

interface PortfolioGridProps {
  onSelectProject: (project: ProjectItem) => void;
}

type CategoryId = Exclude<VideoCategory, 'all'>;

interface CategoryMeta {
  id: CategoryId;
  shortLabel: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  widescreenHeading: string;
  verticalHeading: string;
}

const CATEGORY_SECTIONS: CategoryMeta[] = [
  {
    id: 'motion',
    shortLabel: 'Motion Graphics',
    title: 'Motion Graphics & SaaS Explainers',
    description: 'SaaS product demos, UI motion graphics, kinetic typography, and animated explainers engineered for clarity and conversions.',
    icon: <Layers className="w-4 h-4" />,
    widescreenHeading: 'Widescreen Motion Graphics & SaaS Explainers (16:9)',
    verticalHeading: 'Vertical Motion Graphics & Explainer Shorts (9:16)',
  },
  {
    id: 'youtube',
    shortLabel: 'YouTube & Long-Form',
    title: 'YouTube & Long-Form Videos',
    description: 'High-retention 16:9 YouTube storytelling, commercial edits, and cinematic real estate walkthroughs.',
    icon: <Film className="w-4 h-4" />,
    widescreenHeading: 'Widescreen YouTube & Commercial Edits (16:9)',
    verticalHeading: 'Vertical Highlights (9:16)',
  },
  {
    id: 'ai',
    shortLabel: 'AI Video',
    title: 'AI Video & Generative Visuals',
    description: 'AI-generated commercial launch films, AI receptionist promos, voice assistant reels, and generative visual storytelling.',
    icon: <Bot className="w-4 h-4" />,
    widescreenHeading: 'Generative AI Video Productions (16:9)',
    verticalHeading: 'Vertical AI Launch Films & Assistant Reels (9:16)',
  },
  {
    id: 'reels',
    shortLabel: 'Shorts & Reels',
    title: 'Shorts & Reels',
    description: 'Scroll-stopping 9:16 vertical edits, real estate property reels, and viral short-form cuts with punchy sound design.',
    icon: <Smartphone className="w-4 h-4" />,
    widescreenHeading: 'Widescreen Highlights (16:9)',
    verticalHeading: 'Vertical Viral Shorts & Reels (9:16)',
  },
];

export const PortfolioGrid: React.FC<PortfolioGridProps> = ({ onSelectProject }) => {
  const [activeTab, setActiveTab] = useState<VideoCategory>('all');

  const getCategoryProjects = (categoryId: CategoryId) =>
    PROJECTS.filter((p) => p.category === categoryId);

  const filterTabs: { id: VideoCategory; label: string; icon: React.ReactNode; count: number }[] = [
    {
      id: 'all',
      label: 'All Work',
      icon: <Sparkles className="w-3.5 h-3.5" />,
      count: PROJECTS.length,
    },
    ...CATEGORY_SECTIONS.map((sec) => ({
      id: sec.id,
      label: sec.shortLabel,
      icon: sec.icon,
      count: getCategoryProjects(sec.id).length,
    })),
  ];

  const visibleSections =
    activeTab === 'all'
      ? CATEGORY_SECTIONS
      : CATEGORY_SECTIONS.filter((sec) => sec.id === activeTab);

  return (
    <section
      id="portfolio"
      className="relative py-24 bg-black section-divider overflow-hidden"
    >
      {/* Subtle Ambient Ember Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[360px] ember-glow-center pointer-events-none opacity-70" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading (Exact Reference Two-Line Format) */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <p className="eyebrow mb-3">Selected Work</p>
          <h2 className="font-display font-black uppercase text-3xl sm:text-5xl tracking-[-0.03em] leading-[1.0] mb-4">
            <span className="block text-white">Featured</span>
            <span className="block text-flame-gradient">Videos</span>
          </h2>
          <p className="font-sans text-xs sm:text-sm text-ink-400 leading-relaxed">
            All {PROJECTS.length} videos organized into separate category sections — click any card to watch.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 mb-8">
          {filterTabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-md text-[11px] font-sans font-semibold uppercase tracking-[0.12em] transition-all cursor-pointer ${
                  isActive
                    ? 'btn-flame border border-transparent'
                    : 'bg-[#0B0B0D] text-ink-300 border border-white/[0.08] hover:border-flame/50 hover:text-white'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
                <span
                  className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                    isActive ? 'bg-black/25 text-white' : 'bg-white/[0.06] text-ink-300'
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Quick Section Jump Links */}
        {activeTab === 'all' && (
          <div className="flex flex-wrap items-center justify-center gap-2 mb-14 text-[10px] font-sans text-ink-400">
            <span className="uppercase tracking-[0.18em] font-semibold mr-1">Jump to:</span>
            {CATEGORY_SECTIONS.map((sec, idx) => (
              <a
                key={sec.id}
                href={`#category-${sec.id}`}
                className="px-2.5 py-1 rounded bg-[#0B0B0D] border border-white/[0.07] text-ink-300 hover:border-flame/50 hover:text-flame transition-colors uppercase tracking-[0.12em]"
              >
                0{idx + 1}. {sec.shortLabel}
              </a>
            ))}
          </div>
        )}

        {/* Categorized Sections Stack */}
        <div className="space-y-20">
          {visibleSections.map((section) => {
            const categoryIndex = CATEGORY_SECTIONS.findIndex((s) => s.id === section.id);
            const items = getCategoryProjects(section.id);
            const horizontalProjects = items.filter((p) => p.format === '16:9');
            const verticalProjects = items.filter((p) => p.format === '9:16');
            const hasBothFormats = horizontalProjects.length > 0 && verticalProjects.length > 0;

            return (
              <div
                key={section.id}
                id={`category-${section.id}`}
                className="scroll-mt-24 pt-10 first:pt-0 border-t border-white/[0.07] first:border-t-0"
              >
                {/* Distinct Category Header Banner */}
                <div className="bg-[#0B0B0D] border border-white/[0.08] rounded-2xl p-5 sm:p-6 mb-7 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#FF6224] to-[#D93800] text-white flex items-center justify-center shrink-0 shadow-flame-sm">
                      {section.icon}
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1.5">
                        <span className="px-2 py-0.5 rounded bg-flame/[0.12] border border-flame/30 text-flame font-sans text-[9px] font-bold uppercase tracking-[0.18em]">
                          Category 0{categoryIndex + 1}
                        </span>
                        <span className="px-2 py-0.5 rounded bg-white/[0.04] border border-white/[0.07] text-ink-200 font-sans text-[10px] font-semibold">
                          {items.length} {items.length === 1 ? 'Video' : 'Videos'}
                        </span>
                        {horizontalProjects.length > 0 && (
                          <span className="px-2 py-0.5 rounded bg-white/[0.03] border border-white/[0.06] text-ink-400 font-sans text-[10px]">
                            {horizontalProjects.length} × 16:9
                          </span>
                        )}
                        {verticalProjects.length > 0 && (
                          <span className="px-2 py-0.5 rounded bg-white/[0.03] border border-white/[0.06] text-ink-400 font-sans text-[10px]">
                            {verticalProjects.length} × 9:16
                          </span>
                        )}
                      </div>
                      <h3 className="font-display font-bold text-lg sm:text-2xl uppercase tracking-tight text-white">
                        {section.title}
                      </h3>
                      <p className="font-sans text-xs text-ink-400 mt-1 max-w-2xl leading-relaxed">
                        {section.description}
                      </p>
                    </div>
                  </div>

                  <div className="shrink-0">
                    {activeTab === 'all' ? (
                      <button
                        onClick={() => setActiveTab(section.id)}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-white/[0.03] border border-white/10 hover:border-flame/50 text-[10px] font-sans font-semibold uppercase tracking-[0.14em] text-ink-200 hover:text-flame transition-colors cursor-pointer"
                      >
                        View Only {section.shortLabel}
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    ) : (
                      <button
                        onClick={() => setActiveTab('all')}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-white/[0.03] border border-white/10 hover:border-flame/50 text-[10px] font-sans font-semibold uppercase tracking-[0.14em] text-ink-200 hover:text-flame transition-colors cursor-pointer"
                      >
                        <ArrowLeft className="w-3.5 h-3.5" />
                        Show All Categories
                      </button>
                    )}
                  </div>
                </div>

                {/* Dense Cinematic Video Grid (Reference Slice 3) */}
                <div className="space-y-10">
                  {horizontalProjects.length > 0 && (
                    <div>
                      {hasBothFormats && (
                        <div className="flex items-center gap-2 mb-4 pb-2 border-b border-white/[0.06]">
                          <Film className="w-3.5 h-3.5 text-flame" />
                          <h4 className="font-sans font-bold text-xs uppercase tracking-[0.14em] text-ink-200">
                            {section.widescreenHeading}
                          </h4>
                          <span className="ml-auto font-sans text-[11px] text-ink-500">
                            {horizontalProjects.length} videos
                          </span>
                        </div>
                      )}
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                        {horizontalProjects.map((project) => (
                          <YouTubeCard
                            key={project.id}
                            project={project}
                            onSelect={onSelectProject}
                          />
                        ))}
                      </div>
                    </div>
                  )}

                  {verticalProjects.length > 0 && (
                    <div>
                      {hasBothFormats && (
                        <div className="flex items-center gap-2 mb-4 pb-2 border-b border-white/[0.06]">
                          <Smartphone className="w-3.5 h-3.5 text-flame" />
                          <h4 className="font-sans font-bold text-xs uppercase tracking-[0.14em] text-ink-200">
                            {section.verticalHeading}
                          </h4>
                          <span className="ml-auto font-sans text-[11px] text-ink-500">
                            {verticalProjects.length} videos
                          </span>
                        </div>
                      )}
                      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3.5 sm:gap-4">
                        {verticalProjects.map((project) => (
                          <ShortsCard
                            key={project.id}
                            project={project}
                            onSelect={onSelectProject}
                          />
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Centered Flame CTA (Reference Slice 3) */}
        <div className="mt-16 text-center">
          <a
            href="#contact"
            className="btn-flame inline-flex items-center gap-2 px-7 py-3 rounded-md text-xs"
          >
            Start A Video Project
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
};
