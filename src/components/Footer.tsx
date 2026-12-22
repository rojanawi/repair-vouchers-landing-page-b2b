import { Linkedin, Github } from 'lucide-react';
import type { IndustryTab } from '../App';

interface FooterProps {
  onSelectSolution: (tab: IndustryTab) => void;
  onBookDemo: () => void;
  onOpenOnePager: () => void;
}

export default function Footer({
  onSelectSolution,
  onBookDemo,
  onOpenOnePager,
}: FooterProps) {
  return (
    <footer className="bg-slate-950 text-slate-300 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-slate-800/80">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-lg bg-emerald-800 flex items-center justify-center">
                <svg
                  className="w-4 h-4 text-emerald-100"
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
              <span className="text-lg font-bold text-white tracking-tight">Repair Wallet</span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              White-label receipt reimbursement infrastructure for European municipal and corporate
              circular-economy voucher programs.
            </p>
          </div>

          <div className="md:col-span-2">
            <h4 className="font-semibold text-sm text-white mb-4">Platform</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  onClick={() =>
                    document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })
                  }
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  How it works
                </button>
              </li>
              <li>
                <button
                  onClick={() =>
                    document.getElementById('product')?.scrollIntoView({ behavior: 'smooth' })
                  }
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Capabilities
                </button>
              </li>
              <li>
                <button
                  onClick={() =>
                    document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })
                  }
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Pricing
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenOnePager}
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Executive Brief
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="font-semibold text-sm text-white mb-4">Solutions</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  onClick={() => onSelectSolution('government')}
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Government
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectSolution('corporate')}
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Corporate Benefits
                </button>
              </li>
              <li>
                <button
                  onClick={onBookDemo}
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Book a Demo
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h4 className="font-semibold text-sm text-white mb-4">Compliance &amp; Trust</h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>GDPR &amp; Swiss FADP Native</li>
              <li>Swiss USG 20.433 &amp; EU R2R Aligned</li>
              <li>Non-Custodial ISO 20022 Payouts</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-xs sm:text-sm">
            &copy; 2026 Repair Wallet. Built for the European circular economy.
          </p>

          <div className="flex gap-3">
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 bg-slate-900 border border-slate-800 rounded-lg flex items-center justify-center text-slate-400 hover:text-white hover:border-slate-700 transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin size={17} />
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 bg-slate-900 border border-slate-800 rounded-lg flex items-center justify-center text-slate-400 hover:text-white hover:border-slate-700 transition-colors"
              aria-label="GitHub"
            >
              <Github size={17} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
