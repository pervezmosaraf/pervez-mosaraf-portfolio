import React from 'react';
import { Film, Smartphone, Layers, ArrowRight, Check } from 'lucide-react';

interface ServicesSectionProps {
  onSelectService?: (serviceTitle: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectService }) => {
  const services = [
    {
      id: 'video-editing',
      title: 'Video Editing',
      subtitle: 'YouTube & Long-Form 16:9',
      icon: <Film className="w-5 h-5 text-flame" />,
      features: [
        'High-retention narrative pacing',
        'Multi-cam & B-roll storytelling',
        'Commercial & real estate edits',
        'Vocal cleanup & sound design',
        'Cinematic Rec.709 color grading',
      ],
    },
    {
      id: 'shorts-reels',
      title: 'Shorts & Reels',
      subtitle: 'Viral Vertical 9:16 Content',
      icon: <Smartphone className="w-5 h-5 text-flame" />,
      features: [
        'Scroll-stopping 3-second hooks',
        'Kinetic animated captions',
        'Punch-in zooms & visual cues',
        'Foley, risers & beat-synced cuts',
        'Loop-engineered endings',
      ],
    },
    {
      id: 'motion-ai',
      title: 'Motion & AI',
      subtitle: 'SaaS Demos & Generative Films',
      icon: <Layers className="w-5 h-5 text-flame" />,
      features: [
        'SaaS promo & workflow explainers',
        'Clean UI & vector motion design',
        'AI launch films & product demos',
        'After Effects 2D / 3D VFX',
        '4K broadcast-ready delivery',
      ],
    },
  ];

  return (
    <section
      id="services"
      className="relative py-24 bg-black section-divider overflow-hidden"
    >
      {/* Subtle warm radial glow */}
      <div className="absolute inset-0 ember-glow-center pointer-events-none opacity-60" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-14">
          <p className="eyebrow mb-3">What I Offer</p>
          <h2 className="font-display font-black uppercase text-2xl sm:text-4xl lg:text-[2.75rem] tracking-[-0.03em] leading-[1.02]">
            <span className="block text-white">Services &amp;</span>
            <span className="block text-flame-gradient">Capabilities</span>
          </h2>
        </div>

        {/* Exact 3-Column Dark Cards with Stacked Feature Rows (Reference Slice 2) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {services.map((service) => (
            <div
              key={service.id}
              className="card-obsidian rounded-2xl p-6 flex flex-col justify-between group"
            >
              <div>
                {/* Header Row */}
                <div className="flex items-center justify-between gap-3 mb-6 pb-5 border-b border-white/[0.07]">
                  <div className="w-10 h-10 rounded-lg bg-flame/[0.1] border border-flame/25 flex items-center justify-center shrink-0 group-hover:bg-flame/[0.16] transition-colors">
                    {service.icon}
                  </div>
                  <div className="text-right">
                    <h3 className="font-display font-bold text-base uppercase tracking-tight text-white">
                      {service.title}
                    </h3>
                    <p className="font-sans text-[10px] uppercase tracking-[0.14em] text-ink-400 mt-0.5">
                      {service.subtitle}
                    </p>
                  </div>
                </div>

                {/* Stacked Dark Feature Rows */}
                <div className="space-y-2 mb-7">
                  {service.features.map((feat) => (
                    <div
                      key={feat}
                      className="flex items-center gap-3 px-3.5 py-2.5 rounded-lg bg-white/[0.03] border border-white/[0.06] group-hover:border-white/[0.09] transition-colors"
                    >
                      <span className="w-4 h-4 rounded-full bg-flame/15 border border-flame/35 flex items-center justify-center shrink-0">
                        <Check className="w-2.5 h-2.5 text-flame stroke-[3]" />
                      </span>
                      <span className="font-sans text-xs text-ink-200 leading-tight">
                        {feat}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Full-width Fiery Orange CTA Button */}
              <a
                href="#contact"
                onClick={() => onSelectService && onSelectService(service.title)}
                className="btn-flame w-full py-3 rounded-lg text-[11px] flex items-center justify-center gap-2"
              >
                Start A Project
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
