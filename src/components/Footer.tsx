import React from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { ArrowUp, Mail, MapPin, MessageCircle } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Services', href: '#services' },
    { name: 'Work', href: '#portfolio' },
    { name: 'About', href: '#about' },
    { name: 'FAQ', href: '#faq' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <footer className="bg-black border-t border-white/[0.08] pt-16 pb-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Exact 3-Column Footer Layout (Reference Slice 7) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/[0.08]">
          {/* Col 1: Brand Identity */}
          <div className="md:col-span-5 space-y-4">
            <a href="#home" className="inline-flex items-center gap-2.5 group">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#FF6224] to-[#D93800] p-1.5 flex items-center justify-center shadow-flame-sm">
                <img
                  src="/logo.png"
                  alt="Pervez Mosaraf Logo"
                  className="w-full h-full object-contain brightness-0 invert"
                />
              </div>
              <div className="leading-none">
                <span className="font-display font-black text-sm text-white uppercase block tracking-tight">
                  {PERSONAL_INFO.name.split(' ')[0]}
                </span>
                <span className="font-sans text-[9px] font-bold uppercase tracking-[0.22em] text-flame block mt-0.5">
                  {PERSONAL_INFO.name.split(' ')[1] || 'Studio'}
                </span>
              </div>
            </a>

            <p className="font-sans text-[11px] font-bold uppercase tracking-[0.16em] text-flame">
              Crafting Stories That Hold Attention
            </p>
            <p className="font-sans text-xs text-ink-400 leading-relaxed max-w-sm">
              High-retention YouTube edits, SaaS product animations, viral 9:16 reels, and AI video productions built for brands and creators worldwide.
            </p>

            {/* Square Hairline Social Buttons */}
            <div className="flex items-center gap-2 pt-1">
              <a
                href={PERSONAL_INFO.socials.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-md bg-[#0B0B0D] border border-white/10 hover:border-flame text-ink-400 hover:text-flame flex items-center justify-center transition-colors"
                aria-label="YouTube"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>
              <a
                href={PERSONAL_INFO.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-md bg-[#0B0B0D] border border-white/10 hover:border-flame text-ink-400 hover:text-flame flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
              <a
                href={PERSONAL_INFO.socials.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-md bg-[#0B0B0D] border border-white/10 hover:border-flame text-ink-400 hover:text-flame flex items-center justify-center transition-colors"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="md:col-span-3">
            <h4 className="font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-white mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="font-sans text-xs text-ink-400 hover:text-flame transition-colors uppercase tracking-[0.12em]"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Get In Touch */}
          <div className="md:col-span-4">
            <h4 className="font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-white mb-4">
              Get In Touch
            </h4>
            <ul className="space-y-3 font-sans text-xs text-ink-400 mb-5">
              <li className="flex items-center gap-2.5">
                <Mail className="w-3.5 h-3.5 text-flame shrink-0" />
                <a
                  href={`mailto:${PERSONAL_INFO.socials.email}`}
                  className="hover:text-white transition-colors truncate"
                >
                  {PERSONAL_INFO.socials.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageCircle className="w-3.5 h-3.5 text-flame shrink-0" />
                <a
                  href={PERSONAL_INFO.socials.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  {PERSONAL_INFO.socials.whatsappNumber}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MapPin className="w-3.5 h-3.5 text-flame shrink-0" />
                <span>{PERSONAL_INFO.location}</span>
              </li>
            </ul>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-flame/40 bg-flame/[0.08] hover:bg-flame text-flame hover:text-white font-sans text-[10px] font-bold uppercase tracking-[0.16em] transition-all"
            >
              Book A Free Call
            </a>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-sans text-ink-500">
          <p>&copy; {new Date().getFullYear()} {PERSONAL_INFO.name}. All rights reserved.</p>
          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.16em] font-semibold text-ink-400 hover:text-flame transition-colors cursor-pointer"
          >
            Back To Top
            <span className="w-6 h-6 rounded bg-[#0B0B0D] border border-white/10 flex items-center justify-center">
              <ArrowUp className="w-3 h-3" />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
};
