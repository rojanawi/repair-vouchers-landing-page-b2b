import { Menu, X, ArrowUpRight } from 'lucide-react';
import { useState, useEffect } from 'react';
import type { IndustryTab } from '../App';

interface HeaderProps {
  onSelectSolution: (tab: IndustryTab) => void;
  onBookDemo: () => void;
}

export default function Header({ onSelectSolution, onBookDemo }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        scrolled
          ? 'bg-[#FAF9F6]/95 backdrop-blur-md border-b border-stone-200/80 shadow-[0_1px_12px_rgba(15,23,42,0.04)]'
          : 'bg-[#FAF9F6]/80 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <a
            href="#"
            className="flex items-center gap-3 group focus:outline-none"
            aria-label="Repair Wallet Home"
          >
            <div className="w-9 h-9 rounded-lg bg-[#0F3D2E] flex items-center justify-center shadow-sm group-hover:bg-emerald-800 transition-colors">
              <svg
                className="w-5 h-5 text-emerald-100"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                <path d="M3 3v5h5" />
                <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
                <path d="M16 16h5v5" />
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-bold tracking-tight text-slate-950 leading-none">
                Repair Wallet
              </span>
              <span className="text-[11px] font-medium text-slate-500 tracking-wide uppercase mt-0.5">
                Circular Infrastructure
              </span>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-8">
            <button
              onClick={() => scrollToSection('how-it-works')}
              className="text-sm font-medium text-slate-600 hover:text-slate-950 transition-colors"
            >
              How it works
            </button>
            <button
              onClick={() => scrollToSection('product')}
              className="text-sm font-medium text-slate-600 hover:text-slate-950 transition-colors"
            >
              Platform
            </button>
            <button
              onClick={() => onSelectSolution('government')}
              className="text-sm font-medium text-slate-600 hover:text-slate-950 transition-colors"
            >
              Government
            </button>
            <button
              onClick={() => onSelectSolution('corporate')}
              className="text-sm font-medium text-slate-600 hover:text-slate-950 transition-colors"
            >
              Corporate
            </button>
            <button
              onClick={() => scrollToSection('pricing')}
              className="text-sm font-medium text-slate-600 hover:text-slate-950 transition-colors"
            >
              Pricing
            </button>
            <button
              onClick={onBookDemo}
              className="inline-flex items-center gap-1.5 bg-[#0F3D2E] text-white px-5 py-2.5 rounded-lg hover:bg-emerald-900 transition-all text-sm font-semibold shadow-sm"
            >
              Book a Demo
              <ArrowUpRight size={16} />
            </button>
          </nav>

          <button
            className="md:hidden p-2 rounded-lg text-slate-700 hover:bg-stone-200/60 transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-[#FAF9F6] border-t border-stone-200 shadow-lg">
          <div className="px-4 py-5 space-y-2">
            <button
              onClick={() => scrollToSection('how-it-works')}
              className="block w-full text-left px-3 py-2.5 rounded-lg text-slate-700 font-medium hover:bg-stone-200/50"
            >
              How it works
            </button>
            <button
              onClick={() => scrollToSection('product')}
              className="block w-full text-left px-3 py-2.5 rounded-lg text-slate-700 font-medium hover:bg-stone-200/50"
            >
              Platform
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onSelectSolution('government');
              }}
              className="block w-full text-left px-3 py-2.5 rounded-lg text-slate-700 font-medium hover:bg-stone-200/50"
            >
              Government
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onSelectSolution('corporate');
              }}
              className="block w-full text-left px-3 py-2.5 rounded-lg text-slate-700 font-medium hover:bg-stone-200/50"
            >
              Corporate
            </button>
            <button
              onClick={() => scrollToSection('pricing')}
              className="block w-full text-left px-3 py-2.5 rounded-lg text-slate-700 font-medium hover:bg-stone-200/50"
            >
              Pricing
            </button>
            <div className="pt-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onBookDemo();
                }}
                className="w-full bg-[#0F3D2E] text-white px-5 py-3 rounded-lg hover:bg-emerald-900 transition-colors font-semibold text-sm"
              >
                Book a Demo
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
