import React from 'react';
import { TESTIMONIALS } from '../data/portfolioData';
import { Star, TrendingUp } from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  return (
    <section
      id="testimonials"
      className="relative py-24 bg-black section-divider overflow-hidden"
    >
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="eyebrow mb-3">Client Proof</p>
          <h2 className="font-display font-black uppercase text-2xl sm:text-4xl lg:text-[2.75rem] tracking-[-0.03em] leading-[1.02]">
            <span className="block text-white">Creator</span>
            <span className="block text-flame-gradient">Testimonials</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.id}
              className="card-obsidian rounded-2xl p-6 sm:p-7 flex flex-col justify-between group"
            >
              <div>
                {t.metricBadge && (
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-flame/[0.1] border border-flame/25 text-flame text-[10px] font-sans font-bold uppercase tracking-[0.12em] mb-5">
                    <TrendingUp className="w-3 h-3" />
                    {t.metricBadge}
                  </div>
                )}

                <div className="flex items-center gap-1 text-flame mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-flame" />
                  ))}
                </div>

                <p className="font-sans text-ink-300 text-xs sm:text-sm leading-relaxed mb-6">
                  &ldquo;{t.content}&rdquo;
                </p>
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-white/[0.07]">
                <img
                  src={t.avatarUrl}
                  alt={t.name}
                  className="w-10 h-10 rounded-lg object-cover grayscale contrast-125 group-hover:grayscale-0 border border-white/10 transition-all"
                />
                <div>
                  <h4 className="font-display font-bold text-xs uppercase text-white tracking-tight">
                    {t.name}
                  </h4>
                  <div className="text-[11px] text-ink-400 font-sans">
                    {t.role}
                  </div>
                  <div className="text-[10px] text-flame font-sans font-semibold uppercase tracking-[0.12em]">
                    {t.channelOrCompany}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
