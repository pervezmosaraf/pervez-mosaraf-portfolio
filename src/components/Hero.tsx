import React from 'react';
import { ArrowRight, Play, Sparkles, Zap, Users } from 'lucide-react';

interface HeroProps {
  onOpenShowreel: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenShowreel }) => {
  const pillars = [
    {
      icon: <Sparkles className="w-4 h-4 text-flame" />,
      title: 'Precision Editing',
      caption: 'Every frame engineered for retention',
    },
    {
      icon: <Zap className="w-4 h-4 text-flame" />,
      title: 'Fast Turnaround',
      caption: '24–48h delivery for viral reels',
    },
    {
      icon: <Users className="w-4 h-4 text-flame" />,
      title: 'Client-First Vision',
      caption: 'Seamless Frame.io review workflow',
    },
  ];

  return (
    <section
      id="home"
      className="relative min-h-[90vh] flex flex-col items-center justify-center pt-32 pb-20 overflow-hidden bg-black"
    >
      {/* Signature Ambient Ember Glow */}
      <div className="absolute inset-0 ember-glow-hero pointer-events-none" />

      {/* Ultra-subtle fine grid texture */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center w-full">
        {/* Micro Eyebrow */}
        <p className="eyebrow mb-6 tracking-[0.3em] text-ink-300">
          Video Editor <span className="text-flame mx-1.5">&amp;</span> Motion Designer
        </p>

        {/* Massive Wide Stacked Display Headline (Reference Signature) */}
        <h1 className="font-display font-black uppercase tracking-[-0.04em] leading-[0.94] mb-6 select-none">
          <span className="block text-[clamp(2.8rem,9.2vw,7.4rem)] text-white">
            PERVEZ
          </span>
          <span className="block text-[clamp(2.6rem,8.6vw,6.9rem)] text-flame-gradient">
            MOSARAF
          </span>
        </h1>

        {/* Concise Subline */}
        <p className="font-sans text-[11px] sm:text-xs md:text-sm uppercase tracking-[0.22em] text-ink-400 max-w-2xl mx-auto mb-9 leading-relaxed">
          High-Retention YouTube Edits · SaaS Product Animations · Viral Reels &amp; AI Films
        </p>

        {/* Compact Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3.5 mb-16">
          <a
            href="#portfolio"
            className="btn-flame px-7 py-3.5 rounded-md text-xs inline-flex items-center gap-2"
          >
            Explore Videos
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
          <button
            onClick={onOpenShowreel}
            className="px-6 py-3.5 rounded-md border border-white/15 bg-white/[0.03] hover:border-flame/50 hover:bg-white/[0.06] text-white font-sans font-semibold text-xs uppercase tracking-[0.12em] inline-flex items-center gap-2 transition-all cursor-pointer"
          >
            <Play className="w-3.5 h-3.5 fill-flame text-flame" />
            Watch Showreel
          </button>
        </div>

        {/* 3 Vertical-Divider Value Pillars (Reference Hero Bottom Row) */}
        <div className="grid grid-cols-1 sm:grid-cols-3 max-w-3xl mx-auto pt-4 divide-y sm:divide-y-0 sm:divide-x divide-white/[0.1]">
          {pillars.map((pillar) => (
            <div
              key={pillar.title}
              className="px-6 py-5 sm:py-2 flex flex-col items-center text-center gap-2"
            >
              <div className="w-8 h-8 rounded-lg bg-flame/[0.08] border border-flame/25 flex items-center justify-center">
                {pillar.icon}
              </div>
              <h3 className="font-sans font-bold text-[11px] uppercase tracking-[0.18em] text-white">
                {pillar.title}
              </h3>
              <p className="font-sans text-[11px] text-ink-400 leading-snug max-w-[190px]">
                {pillar.caption}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
