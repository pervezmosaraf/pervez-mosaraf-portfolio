import React from 'react';
import { Target, Scissors, Volume2, CheckCircle2 } from 'lucide-react';

export const WorkflowSection: React.FC = () => {
  const processSteps = [
    {
      step: '01',
      title: 'Strategy & Hook',
      description: 'Analyzing raw footage to engineer a scroll-stopping 3–5 second hook that holds attention.',
      icon: <Target className="w-4 h-4 text-flame" />,
    },
    {
      step: '02',
      title: 'Rough Cut',
      description: 'Removing dead air and building tight narrative pacing tailored to YouTube or Reels.',
      icon: <Scissors className="w-4 h-4 text-flame" />,
    },
    {
      step: '03',
      title: 'Motion & SFX',
      description: 'Adding custom UI motion graphics, kinetic captions, Foley sound design, and color grading.',
      icon: <Volume2 className="w-4 h-4 text-flame" />,
    },
    {
      step: '04',
      title: '4K Delivery',
      description: 'Fast timestamped review via Frame.io, crisp revisions, and final master exports.',
      icon: <CheckCircle2 className="w-4 h-4 text-flame" />,
    },
  ];

  return (
    <section
      id="process"
      className="relative py-24 bg-black section-divider overflow-hidden"
    >
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="eyebrow mb-3">Production Roadmap</p>
          <h2 className="font-display font-black uppercase text-2xl sm:text-4xl lg:text-[2.75rem] tracking-[-0.03em] leading-[1.02]">
            <span className="block text-white">How It</span>
            <span className="block text-flame-gradient">Works</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
          {processSteps.map((step, index) => (
            <div
              key={step.step}
              className="card-obsidian rounded-2xl p-6 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <span className="font-display font-black text-2xl text-white/15 group-hover:text-flame transition-colors">
                    {step.step}
                  </span>
                  <div className="w-9 h-9 rounded-lg bg-flame/[0.1] border border-flame/25 flex items-center justify-center">
                    {step.icon}
                  </div>
                </div>
                <h3 className="font-display font-bold text-sm uppercase text-white mb-2 tracking-tight group-hover:text-flame transition-colors">
                  {step.title}
                </h3>
                <p className="font-sans text-xs text-ink-400 leading-relaxed">
                  {step.description}
                </p>
              </div>
              <div className="mt-6 pt-3 border-t border-white/[0.06] flex items-center justify-between text-[10px] font-sans uppercase tracking-[0.14em] text-ink-500">
                <span>Stage 0{index + 1}</span>
                <span className="w-1.5 h-1.5 rounded-full bg-flame/50 group-hover:bg-flame transition-colors" />
              </div>
            </div>
          ))}
        </div>

        {/* Sleek Flame Progress Bar */}
        <div className="bg-[#0B0B0D] border border-white/[0.08] rounded-xl p-4 sm:p-5 max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-2.5 text-[10px] font-sans font-semibold uppercase tracking-[0.16em] text-ink-400">
            <span className="text-flame">01 Ingestion</span>
            <span>02 Cut</span>
            <span>03 Motion &amp; SFX</span>
            <span className="text-white">04 Export</span>
          </div>
          <div className="w-full h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
            <div className="h-full w-full rounded-full bg-gradient-to-r from-[#D93800] via-[#FF551A] to-[#FFAE82]" />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 mt-3 text-[11px] font-sans text-ink-400">
            <span>Turnaround: 24–48h for shorts · 3–5 days for long-form</span>
            <span className="text-flame font-semibold">On-Time Delivery</span>
          </div>
        </div>
      </div>
    </section>
  );
};
