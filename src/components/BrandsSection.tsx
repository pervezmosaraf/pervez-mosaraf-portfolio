import React from 'react';

export const BrandsSection: React.FC = () => {
  const featuredCompanies = [
    {
      name: 'Kurkuri Ltd.',
      subtitle: 'Where Dreams and Reality Meet',
      logo: '/brands/kurkuri.png',
      imgClass: 'max-h-20 sm:max-h-24',
    },
    {
      name: 'Shikkha Squared',
      subtitle: 'O & A Level · Cambridge & Edexcel',
      logo: '/brands/shikkha-squared.png',
      imgClass: 'max-h-20 sm:max-h-24',
    },
    {
      name: 'Micronetbd',
      subtitle: 'Client Partner',
      logo: '/brands/micronetbd.png',
      imgClass: 'max-h-14 sm:max-h-16',
    },
    {
      name: 'Zenbitx LLC',
      subtitle: 'Client Partner',
      logo: '/brands/zenbitx.png',
      imgClass: 'max-h-16 sm:max-h-20',
    },
  ];

  const brands = [
    { name: 'KURKURI LTD.', tag: 'Partner' },
    { name: 'SHIKKHA SQUARED', tag: 'Education' },
    { name: 'MICRONETBD', tag: 'Partner' },
    { name: 'ZENBITX LLC', tag: 'Partner' },
    { name: 'PIXIVOICE', tag: 'AI SaaS' },
    { name: 'HUMANXLAB', tag: 'AI Automation' },
    { name: 'PIXIZEN STUDIO', tag: 'Real Estate' },
  ];

  const stats = [
    { value: '500+', label: 'Projects Delivered', accent: false },
    { value: '50+', label: 'Global Clients', accent: true },
    { value: '3.5+ YRS', label: 'Industry Experience', accent: false },
  ];

  const marqueeBrands = [...brands, ...brands, ...brands, ...brands];

  return (
    <section className="relative py-20 bg-black section-divider overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-10">
        <p className="eyebrow mb-3">Trusted By</p>
        <h2 className="font-display font-black uppercase text-2xl sm:text-4xl tracking-[-0.03em] leading-[1.02]">
          <span className="block text-white">Brands &amp; Creators</span>
          <span className="block text-flame-gradient">I&apos;ve Worked With</span>
        </h2>
      </div>

      {/* Featured Company Logo Cards (Kurkuri Ltd., Shikkha Squared, Micronetbd, Zenbitx LLC) */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 mb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {featuredCompanies.map((company) => (
            <div
              key={company.name}
              className="card-obsidian rounded-2xl p-3.5 sm:p-4 flex flex-col gap-3 group hover:-translate-y-0.5"
            >
              <div className="w-full h-28 sm:h-32 rounded-xl bg-white flex items-center justify-center p-4 overflow-hidden">
                <img
                  src={company.logo}
                  alt={company.name}
                  className={`${company.imgClass} w-auto max-w-full object-contain group-hover:scale-105 transition-transform duration-300`}
                />
              </div>
              <div className="text-center px-1 pb-0.5">
                <h3 className="font-display font-bold text-xs uppercase text-white tracking-tight group-hover:text-flame transition-colors">
                  {company.name}
                </h3>
                <p className="font-sans text-[10px] text-ink-400 mt-0.5 leading-snug line-clamp-1">
                  {company.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Subtle Brand Name Strip */}
      <div className="relative overflow-hidden py-3 mb-12">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-black to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-black to-transparent z-10" />
        <div className="flex items-center gap-4 w-max animate-marquee-slow pause-marquee">
          {marqueeBrands.map((brand, idx) => (
            <div
              key={`${brand.name}-${idx}`}
              className="px-6 py-2.5 rounded-lg bg-[#0A0A0C] border border-white/[0.06] flex items-center gap-3 shrink-0"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-flame/80" />
              <span className="font-display font-bold text-xs tracking-wider text-ink-300 uppercase">
                {brand.name}
              </span>
              <span className="font-sans text-[10px] text-ink-500 uppercase tracking-widest">
                {brand.tag}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* 3 Compact Dark Stat Cards */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 grid grid-cols-1 sm:grid-cols-3 gap-3.5">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="card-obsidian rounded-xl py-4 px-6 text-center"
          >
            <div
              className={`font-display font-black text-xl sm:text-2xl tracking-tight ${
                stat.accent ? 'text-flame' : 'text-white'
              }`}
            >
              {stat.value}
            </div>
            <div className="font-sans text-[10px] font-semibold uppercase tracking-[0.18em] text-ink-400 mt-1">
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
