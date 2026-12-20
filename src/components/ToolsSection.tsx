import React from 'react';

export const ToolsSection: React.FC = () => {
  const tools = [
    { name: 'Premiere Pro', role: 'Video Editing', code: 'Pr', bg: '#31004B', fg: '#C8A2FF', border: '#6A359C' },
    { name: 'After Effects', role: 'Motion & VFX', code: 'Ae', bg: '#1F004D', fg: '#9D9DFF', border: '#4F46E5' },
    { name: 'DaVinci', role: 'Color Grading', code: 'Dr', bg: '#16161C', fg: '#FF7066', border: '#3F3F46' },
    { name: 'CapCut Pro', role: 'Viral Captions', code: 'Cc', bg: '#141417', fg: '#FFFFFF', border: '#3F3F46' },
    { name: 'Photoshop', role: 'Thumbnails', code: 'Ps', bg: '#001E36', fg: '#31A8FF', border: '#0078D4' },
    { name: 'Illustrator', role: 'Vector Assets', code: 'Ai', bg: '#330000', fg: '#FF9A00', border: '#CC7A00' },
    { name: 'Runway AI', role: 'Generative AI', code: 'Rw', bg: '#0A2528', fg: '#5EEAD4', border: '#14B8A6' },
    { name: 'Google Flow', role: 'AI Filmmaking', code: 'Gf', bg: '#0D1E3A', fg: '#60A5FA', border: '#2563EB' },
    { name: 'Claude', role: 'Creative Scripting', code: 'Cl', bg: '#2B150C', fg: '#FF9266', border: '#D97757' },
    { name: 'ChatGPT', role: 'Story & Concepts', code: 'Gp', bg: '#06261E', fg: '#34D399', border: '#10A37F' },
  ];

  return (
    <section className="relative py-20 bg-black section-divider overflow-hidden">
      {/* Subtle Horizontal Ember Band Glow */}
      <div className="absolute inset-0 ember-glow-band pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <p className="eyebrow mb-3">My Stack</p>
          <h2 className="font-display font-black uppercase text-2xl sm:text-4xl tracking-[-0.03em] leading-[1.02]">
            <span className="block text-white">Editing &amp; AI Tools</span>
            <span className="block text-flame-gradient">I Work With</span>
          </h2>
        </div>

        {/* Balanced 5x2 Software & AI Stack Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 max-w-5xl mx-auto">
          {tools.map((tool) => (
            <div
              key={tool.name}
              className="bg-[#0B0B0D] border border-white/[0.08] hover:border-flame/45 rounded-xl px-3.5 py-2.5 flex items-center gap-3 transition-all hover:-translate-y-0.5"
            >
              <div
                className="w-9 h-9 rounded-lg flex items-center justify-center font-sans font-extrabold text-xs tracking-tight shrink-0"
                style={{
                  backgroundColor: tool.bg,
                  color: tool.fg,
                  border: `1px solid ${tool.border}`,
                }}
              >
                {tool.code}
              </div>
              <div className="text-left leading-tight min-w-0">
                <div className="font-display font-bold text-[11px] uppercase text-white tracking-tight truncate">
                  {tool.name}
                </div>
                <div className="font-sans text-[9px] font-semibold uppercase tracking-[0.12em] text-flame mt-0.5 truncate">
                  {tool.role}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
