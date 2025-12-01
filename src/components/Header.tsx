import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm shadow-sm z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <span className="text-2xl font-bold text-slate-900">Repair Wallet</span>
          </div>

          <nav className="hidden md:flex items-center space-x-8">
            <button onClick={() => scrollToSection('product')} className="text-slate-700 hover:text-slate-900 transition-colors">
              Product
            </button>
            <button onClick={() => scrollToSection('government')} className="text-slate-700 hover:text-slate-900 transition-colors">
              Government
            </button>
            <button onClick={() => scrollToSection('corporate')} className="text-slate-700 hover:text-slate-900 transition-colors">
              Corporate
            </button>
            <button onClick={() => scrollToSection('pricing')} className="text-slate-700 hover:text-slate-900 transition-colors">
              Pricing
            </button>
            <button onClick={() => scrollToSection('demo')} className="bg-emerald-600 text-white px-6 py-2 rounded-lg hover:bg-emerald-700 transition-colors font-medium">
              Book Demo
            </button>
          </nav>

          <button
            className="md:hidden text-slate-700"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-slate-200">
          <div className="px-4 py-4 space-y-3">
            <button onClick={() => scrollToSection('product')} className="block w-full text-left py-2 text-slate-700">
              Product
            </button>
            <button onClick={() => scrollToSection('government')} className="block w-full text-left py-2 text-slate-700">
              Government
            </button>
            <button onClick={() => scrollToSection('corporate')} className="block w-full text-left py-2 text-slate-700">
              Corporate
            </button>
            <button onClick={() => scrollToSection('pricing')} className="block w-full text-left py-2 text-slate-700">
              Pricing
            </button>
            <button onClick={() => scrollToSection('demo')} className="w-full bg-emerald-600 text-white px-6 py-2 rounded-lg hover:bg-emerald-700 transition-colors font-medium">
              Book Demo
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
