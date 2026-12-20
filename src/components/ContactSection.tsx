import React, { useState } from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { Send, MessageCircle, Mail, Calendar, CheckCircle, ArrowRight } from 'lucide-react';
import confetti from 'canvas-confetti';

interface ContactSectionProps {
  initialPackage?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ initialPackage }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    channelLink: '',
    projectType: initialPackage || 'Video Editing',
    budget: '$1,000 - $2,500 / mo',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    try {
      confetti({
        particleCount: 90,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#FF551A', '#FF8C55', '#FFFFFF'],
      });
    } catch {
      // ignore if canvas unavailable
    }
  };

  return (
    <section
      id="contact"
      className="relative py-28 bg-black section-divider overflow-hidden"
    >
      {/* Signature Centered Ember Glow (Reference Slice 7) */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[520px] ember-glow-center pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Giant CTA Headline (Exact Reference Slice 7) */}
        <div className="text-center mb-14">
          <p className="eyebrow mb-4">Get Started</p>
          <h2 className="font-display font-black uppercase text-3xl sm:text-5xl lg:text-6xl tracking-[-0.04em] leading-[0.98] mb-7">
            <span className="block text-white">Let&apos;s Work</span>
            <span className="block text-flame-gradient">Together</span>
          </h2>

          <div className="flex flex-wrap items-center justify-center gap-3 mb-5">
            <a
              href={PERSONAL_INFO.socials.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-flame px-7 py-3.5 rounded-md text-xs inline-flex items-center gap-2"
            >
              <MessageCircle className="w-4 h-4" />
              Book A Free Call
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
            <a
              href={`mailto:${PERSONAL_INFO.socials.email}`}
              className="px-6 py-3.5 rounded-md bg-[#0B0B0D] border border-white/15 hover:border-flame/50 text-white font-sans font-semibold text-xs uppercase tracking-[0.12em] inline-flex items-center gap-2 transition-colors"
            >
              <Mail className="w-4 h-4 text-flame" />
              Email Directly
            </a>
          </div>

          <p className="font-sans text-[10px] uppercase tracking-[0.2em] text-ink-500">
            Average reply time: 2–4 hours · Available worldwide
          </p>
        </div>

        {/* Sleek Dark Inquiry Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Direct Channels */}
          <div className="lg:col-span-4 space-y-3">
            <a
              href={PERSONAL_INFO.socials.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="card-obsidian rounded-xl p-4 flex items-center gap-3.5 group"
            >
              <div className="w-10 h-10 rounded-lg bg-flame/[0.1] border border-flame/25 flex items-center justify-center text-flame shrink-0">
                <MessageCircle className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <div className="font-display font-bold text-xs uppercase text-white group-hover:text-flame transition-colors">
                  WhatsApp
                </div>
                <div className="font-sans text-xs text-ink-400 truncate">
                  {PERSONAL_INFO.socials.whatsappNumber}
                </div>
              </div>
            </a>

            <a
              href={`mailto:${PERSONAL_INFO.socials.email}`}
              className="card-obsidian rounded-xl p-4 flex items-center gap-3.5 group"
            >
              <div className="w-10 h-10 rounded-lg bg-flame/[0.1] border border-flame/25 flex items-center justify-center text-flame shrink-0">
                <Mail className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <div className="font-display font-bold text-xs uppercase text-white group-hover:text-flame transition-colors">
                  Email
                </div>
                <div className="font-sans text-xs text-ink-400 truncate">
                  {PERSONAL_INFO.socials.email}
                </div>
              </div>
            </a>

            <a
              href={PERSONAL_INFO.socials.calendly}
              target="_blank"
              rel="noopener noreferrer"
              className="card-obsidian rounded-xl p-4 flex items-center gap-3.5 group"
            >
              <div className="w-10 h-10 rounded-lg bg-flame/[0.1] border border-flame/25 flex items-center justify-center text-flame shrink-0">
                <Calendar className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <div className="font-display font-bold text-xs uppercase text-white group-hover:text-flame transition-colors">
                  Strategy Call
                </div>
                <div className="font-sans text-xs text-ink-400 truncate">
                  15-min project chat
                </div>
              </div>
            </a>

            <div className="rounded-xl bg-[#0B0B0D] border border-white/[0.08] p-4">
              <div className="flex items-center gap-2 mb-1">
                <span className="w-2 h-2 rounded-full bg-flame animate-pulse" />
                <span className="font-sans text-[10px] font-bold uppercase tracking-[0.18em] text-flame">
                  Open For Bookings
                </span>
              </div>
              <p className="font-sans text-xs text-ink-400 leading-relaxed">
                Currently taking new monthly retainers and single video projects.
              </p>
            </div>
          </div>

          {/* Brief Form */}
          <div className="lg:col-span-8 bg-[#0B0B0D] border border-white/[0.08] rounded-2xl p-6 sm:p-7">
            {submitted ? (
              <div className="py-12 text-center space-y-4">
                <div className="w-14 h-14 rounded-full bg-flame/15 text-flame flex items-center justify-center mx-auto border border-flame/40">
                  <CheckCircle className="w-7 h-7" />
                </div>
                <h3 className="font-display font-bold text-xl uppercase text-white">
                  Brief Received
                </h3>
                <p className="font-sans text-ink-400 text-sm max-w-md mx-auto">
                  Thanks for reaching out. Pervez will review your project details and reply shortly.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-5 py-2.5 rounded-md border border-white/15 text-xs font-sans font-semibold uppercase tracking-[0.14em] text-ink-200 hover:border-flame cursor-pointer"
                >
                  Send Another Brief
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 font-sans">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-[0.18em] text-ink-400 mb-1.5">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Alex Carter"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-black border border-white/10 text-white placeholder-ink-600 text-sm focus:outline-none focus:border-flame transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-[0.18em] text-ink-400 mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="alex@brand.com"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-black border border-white/10 text-white placeholder-ink-600 text-sm focus:outline-none focus:border-flame transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-[0.18em] text-ink-400 mb-1.5">
                      Service Needed
                    </label>
                    <select
                      value={formData.projectType}
                      onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-black border border-white/10 text-white text-sm focus:outline-none focus:border-flame transition-colors"
                    >
                      <option value="Video Editing">Video Editing (16:9 YouTube)</option>
                      <option value="Shorts & Reels">Shorts &amp; Reels (9:16)</option>
                      <option value="Motion & AI">Motion Graphics, SaaS &amp; AI</option>
                      <option value="Monthly Retainer">Monthly Channel Retainer</option>
                      <option value="Other">Custom Project</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-[0.18em] text-ink-400 mb-1.5">
                      Channel / Link
                    </label>
                    <input
                      type="text"
                      value={formData.channelLink}
                      onChange={(e) => setFormData({ ...formData, channelLink: e.target.value })}
                      placeholder="youtube.com/@yourchannel"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-black border border-white/10 text-white placeholder-ink-600 text-sm focus:outline-none focus:border-flame transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-[0.18em] text-ink-400 mb-1.5">
                    Project Details
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Share your video goal, style reference, deadline, or footage link..."
                    className="w-full px-3.5 py-2.5 rounded-lg bg-black border border-white/10 text-white placeholder-ink-600 text-sm focus:outline-none focus:border-flame transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="btn-flame w-full py-3.5 rounded-lg text-xs inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  Submit Project Brief
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
