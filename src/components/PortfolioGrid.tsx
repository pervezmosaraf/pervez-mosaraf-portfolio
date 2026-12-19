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
    icon: <Layers className="w-5 h-5" />,
    widescreenHeading: 'Widescreen Motion Graphics & SaaS Explainers (16:9)',
    verticalHeading: 'Vertical Motion Graphics & Explainer Shorts (9:16)',
  },
  {
    id: 'youtube',
    shortLabel: 'YouTube & Long-Form',
    title: 'YouTube & Long-Form Videos',
    description: 'High-retention 16:9 YouTube storytelling, commercial edits, and cinematic real estate walkthroughs.',
    icon: <Film className="w-5 h-5" />,
    widescreenHeading: 'Widescreen YouTube & Commercial Edits (16:9)',
    verticalHeading: 'Vertical Highlights (9:16)',
  },
  {
    id: 'ai',
    shortLabel: 'AI Video',
    title: 'AI Video & Generative Visuals',
    description: 'AI-generated commercial launch films, AI receptionist promos, voice assistant reels, and generative visual storytelling.',
    icon: <Bot className="w-5 h-5" />,
    widescreenHeading: 'Generative AI Video Productions (16:9)',
    verticalHeading: 'Vertical AI Launch Films & Assistant Reels (9:16)',
  },
  {
    id: 'reels',
    shortLabel: 'Shorts & Reels',
    title: 'Shorts & Reels',
    description: 'Scroll-stopping 9:16 vertical edits, real estate property reels, and viral short-form cuts with punchy sound design.',
    icon: <Smartphone className="w-5 h-5" />,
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
      icon: sec.id === 'motion'
        ? <Layers className="w-3.5 h-3.5" />
        : sec.id === 'youtube'
          ? <Film className="w-3.5 h-3.5" />
          : sec.id === 'ai'
            ? <Bot className="w-3.5 h-3.5" />
            : <Smartphone className="w-3.5 h-3.5" />,
      count: getCategoryProjects(sec.id).length,
    })),
  ];

  const visibleSections = activeTab === 'all'
    ? CATEGORY_SECTIONS
    : CATEGORY_SECTIONS.filter((sec) => sec.id === activeTab);

  return (
    <section id="portfolio" className="py-24 relative overflow-hidden bg-dark-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-dark-900 border border-ocean text-accent text-xs font-semibold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            Curated Portfolio
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-white tracking-tight mb-4">
            Featured <span className="text-accent">Work</span>
          </h2>
          <p className="font-sans text-sand-300 text-sm sm:text-base leading-relaxed">
            Every video is organized below into its own category section — click any project to watch in full quality.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-10">
          {filterTabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-display font-semibold transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-accent text-dark-950 shadow-md scale-105 font-bold'
                    : 'bg-dark-900 text-sand-300 border border-ocean hover:text-white hover:border-accent'
                }`}
              >
                <span>{tab.icon}</span>
                <span>{tab.label}</span>
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-bold ${
                  isActive ? 'bg-dark-950/20 text-dark-950' : 'bg-dark-950/60 text-sand-300'
                }`}>
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Quick Section Jump Links when showing All Work */}
        {activeTab === 'all' && (
          <div className="flex flex-wrap items-center justify-center gap-2 mb-14 text-xs font-sans text-sand-400">
            <span className="uppercase tracking-wider text-[11px] font-semibold mr-1">Jump to section:</span>
            {CATEGORY_SECTIONS.map((sec, idx) => (
              <a
                key={sec.id}
                href={`#category-${sec.id}`}
                className="px-3 py-1 rounded-md bg-dark-900 border border-ocean/60 text-sand-300 hover:border-accent hover:text-accent transition-colors"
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
                className="scroll-mt-28 pt-10 first:pt-0 border-t border-ocean/50 first:border-t-0"
              >
                {/* Distinct Category Header Banner (Solid Colors Only) */}
                <div className="glass-panel rounded-2xl p-5 sm:p-6 border border-ocean mb-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-accent text-dark-950 flex items-center justify-center shrink-0">
                      {section.icon}
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1.5">
                        <span className="px-2 py-0.5 rounded bg-dark-950 border border-ocean text-accent font-mono text-[10px] font-bold uppercase tracking-wider">
                          Category 0{categoryIndex + 1}
                        </span>
                        <span className="px-2 py-0.5 rounded bg-dark-950 border border-ocean/60 text-sand-300 font-mono text-[10px] font-semibold">
                          {items.length} {items.length === 1 ? 'Video' : 'Videos'}
                        </span>
                        {horizontalProjects.length > 0 && (
                          <span className="px-2 py-0.5 rounded bg-dark-950 border border-ocean/60 text-sand-400 font-mono text-[10px]">
                            {horizontalProjects.length} × 16:9
                          </span>
                        )}
                        {verticalProjects.length > 0 && (
                          <span className="px-2 py-0.5 rounded bg-dark-950 border border-ocean/60 text-sand-400 font-mono text-[10px]">
                            {verticalProjects.length} × 9:16
                          </span>
                        )}
                      </div>
                      <h3 className="font-display font-bold text-2xl sm:text-3xl text-white">
                        {section.title}
                      </h3>
                      <p className="font-sans text-xs sm:text-sm text-sand-300 mt-1 max-w-2xl leading-relaxed">
                        {section.description}
                      </p>
                    </div>
                  </div>

                  <div className="shrink-0">
                    {activeTab === 'all' ? (
                      <button
                        onClick={() => setActiveTab(section.id)}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-dark-950 border border-ocean hover:border-accent text-xs font-display font-semibold text-sand-200 hover:text-accent transition-colors cursor-pointer"
                      >
                        View Only {section.shortLabel}
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    ) : (
                      <button
                        onClick={() => setActiveTab('all')}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-dark-950 border border-ocean hover:border-accent text-xs font-display font-semibold text-sand-200 hover:text-accent transition-colors cursor-pointer"
                      >
                        <ArrowLeft className="w-3.5 h-3.5" />
                        Show All Categories
                      </button>
                    )}
                  </div>
                </div>

                {/* Videos inside this Category */}
                <div className="space-y-12">
                  {horizontalProjects.length > 0 && (
                    <div>
                      {hasBothFormats && (
                        <div className="flex items-center gap-2.5 mb-5 pb-2.5 border-b border-ocean/50">
                          <Film className="w-4 h-4 text-accent" />
                          <h4 className="font-display font-bold text-base sm:text-lg text-white">
                            {section.widescreenHeading}
                          </h4>
                          <span className="ml-auto font-mono text-xs text-sand-400">
                            {horizontalProjects.length} videos
                          </span>
                        </div>
                      )}
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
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
                        <div className="flex items-center gap-2.5 mb-5 pb-2.5 border-b border-ocean/50">
                          <Smartphone className="w-4 h-4 text-accent" />
                          <h4 className="font-display font-bold text-base sm:text-lg text-white">
                            {section.verticalHeading}
                          </h4>
                          <span className="ml-auto font-mono text-xs text-sand-400">
                            {verticalProjects.length} videos
                          </span>
                        </div>
                      )}
                      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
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

      </div>
    </section>
  );
};
