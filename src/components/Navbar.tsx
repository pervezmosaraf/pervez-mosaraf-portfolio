import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface NavbarProps {
  onOpenShowreel: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenShowreel }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Services', href: '#services' },
    { name: 'Work', href: '#portfolio' },
    { name: 'About', href: '#about' },
    { name: 'FAQ', href: '#faq' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-3 sm:px-6 pt-3 sm:pt-4 pointer-events-none">
      <div
        className={`pointer-events-auto max-w-5xl mx-auto rounded-2xl transition-all duration-300 border ${
          isScrolled
            ? 'bg-[#09090B]/95 backdrop-blur-xl border-white/15 shadow-[0_12px_40px_rgba(0,0,0,0.85)]'
            : 'bg-[#09090B]/85 backdrop-blur-md border-white/10'
        }`}
      >
        <div className="px-4 sm:px-5 h-14 flex items-center justify-between gap-4">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-2.5 group shrink-0">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#FF6224] to-[#D93800] p-1.5 flex items-center justify-center shadow-flame-sm group-hover:scale-105 transition-transform">
              <img
                src="/logo.png"
                alt="Pervez Mosaraf Logo"
                className="w-full h-full object-contain brightness-0 invert"
              />
            </div>
            <div className="leading-none">
              <span className="font-display font-extrabold text-[12px] sm:text-[13px] tracking-tight text-white uppercase block">
                {PERSONAL_INFO.name.split(' ')[0]}
              </span>
              <span className="font-sans text-[9px] font-semibold tracking-[0.2em] text-flame uppercase block mt-0.5">
                {PERSONAL_INFO.name.split(' ')[1] || 'Studio'}
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link, idx) => (
              <a
                key={link.name}
                href={link.href}
                className={`font-sans text-[11px] font-semibold uppercase tracking-[0.16em] transition-colors ${
                  idx === 0 ? 'text-flame' : 'text-ink-300 hover:text-white'
                }`}
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Right CTA */}
          <div className="hidden sm:flex items-center gap-2.5 shrink-0">
            <button
              onClick={onOpenShowreel}
              className="px-3.5 py-1.5 rounded-md border border-white/15 bg-white/[0.03] hover:border-flame/50 text-[10px] font-sans font-semibold uppercase tracking-[0.14em] text-ink-200 hover:text-white transition-all cursor-pointer"
            >
              Showreel
            </button>
            <a
              href="#contact"
              className="btn-flame px-4 py-1.5 rounded-md text-[10px] inline-flex items-center gap-1"
            >
              Book A Call
            </a>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-ink-300 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-white/[0.08] px-5 py-5 space-y-4">
            <div className="flex flex-col space-y-2.5">
              {navLinks.map((link, idx) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`font-sans text-xs font-semibold uppercase tracking-[0.18em] py-1.5 ${
                    idx === 0 ? 'text-flame' : 'text-ink-200 hover:text-white'
                  }`}
                >
                  {link.name}
                </a>
              ))}
            </div>
            <div className="pt-3 border-t border-white/[0.08] flex flex-col gap-2.5">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenShowreel();
                }}
                className="w-full py-2.5 rounded-md border border-white/15 bg-white/[0.03] text-[11px] font-sans font-semibold uppercase tracking-[0.16em] text-ink-100 cursor-pointer"
              >
                Watch Showreel
              </button>
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="btn-flame w-full py-2.5 rounded-md text-[11px] flex items-center justify-center gap-1.5"
              >
                Book A Call
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
