import React from 'react';
import { Scissors, Layers, Volume2 } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const AboutSection: React.FC = () => {
  const pillars = [
    {
      number: '01',
      title: 'Retention Pacing',
      role: 'Storytelling Craft',
      desc: 'Tight cuts, scroll-stopping hooks, and dynamic rhythm built to keep viewers watching past the final frame.',
      icon: <Scissors className="w-6 h-6 text-flame" />,
    },
    {
      number: '02',
      title: 'Motion & UI',
      role: 'SaaS & VFX Design',
      desc: 'Crisp UI animations, kinetic typography, and AI-assisted visuals crafted for modern startups and creators.',
      icon: <Layers className="w-6 h-6 text-flame" />,
    },
    {
      number: '03',
      title: 'Sound & Color',
      role: 'Cinematic Finishing',
      desc: 'Layered Foley effects, balanced vocal mixes, and Rec.709 / filmic grading for polished broadcast quality.',
      icon: <Volume2 className="w-6 h-6 text-flame" />,
    },
  ];

  return (
    <section
      id="about"
      className="relative py-24 bg-black section-divider overflow-hidden"
    >
      {/* Subtle Ambient Ember Glow */}
      <div className="absolute inset-0 ember-glow-center pointer-events-none opacity-55" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading matching Reference Slice 6: "THE CORE BEHIND / ..." */}
        <div className="text-center mb-14">
          <p className="eyebrow mb-3">About The Editor</p>
          <h2 className="font-display font-black uppercase text-2xl sm:text-4xl lg:text-[2.75rem] tracking-[-0.03em] leading-[1.02]">
            <span className="block text-white">The Core Behind</span>
            <span className="block text-flame-gradient">The Craft</span>
          </h2>
          <p className="font-sans text-xs sm:text-sm text-ink-400 max-w-2xl mx-auto mt-4 leading-relaxed">
            {PERSONAL_INFO.bio}
          </p>
        </div>

        {/* 4-Card Dark Grid Echoing Reference Slice 6 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {/* Card 1: Pervez Real Portrait with Warm Cinematic Rim */}
          <div className="card-obsidian rounded-2xl overflow-hidden flex flex-col justify-between group">
            <div className="relative aspect-[4/4.6] overflow-hidden bg-[#140704]">
              <img
                src="/pervez.jpg"
                alt="Pervez Mosaraf - Video Editor & Motion Graphics Designer"
                className="w-full h-full object-cover object-top brightness-95 contrast-110 group-hover:scale-105 transition-transform duration-500"
              />
              {/* Warm amber-red ambient tint matching reference portraits */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(255,85,26,0.14) 0%, rgba(0,0,0,0.08) 55%, rgba(11,11,13,0.98) 100%)',
                }}
              />
            </div>
            <div className="p-4 text-center bg-[#0B0B0D]">
              <h3 className="font-display font-bold text-xs uppercase text-white tracking-tight">
                {PERSONAL_INFO.name}
              </h3>
              <p className="font-sans text-[9px] font-bold uppercase tracking-[0.18em] text-flame mt-1">
                Lead Editor &amp; Designer
              </p>
            </div>
          </div>

          {/* Cards 2-4: Core Craft Pillars */}
          {pillars.map((item) => (
            <div
              key={item.number}
              className="card-obsidian rounded-2xl overflow-hidden flex flex-col justify-between group"
            >
              <div className="relative flex-grow p-6 flex flex-col justify-between bg-gradient-to-b from-[#110806]/60 via-[#0B0B0D] to-[#0B0B0D] min-h-[220px]">
                <div className="flex items-center justify-between">
                  <span className="font-display font-black text-2xl text-white/15 group-hover:text-flame/40 transition-colors">
                    {item.number}
                  </span>
                  <div className="w-11 h-11 rounded-xl bg-flame/[0.1] border border-flame/25 flex items-center justify-center">
                    {item.icon}
                  </div>
                </div>
                <p className="font-sans text-xs text-ink-300 leading-relaxed mt-8">
                  {item.desc}
                </p>
              </div>
              <div className="p-4 text-center border-t border-white/[0.06] bg-[#0B0B0D]">
                <h3 className="font-display font-bold text-xs uppercase text-white tracking-tight">
                  {item.title}
                </h3>
                <p className="font-sans text-[9px] font-bold uppercase tracking-[0.18em] text-flame mt-1">
                  {item.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
