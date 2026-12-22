import { X, Download, Printer, CheckCircle2, ArrowRight } from 'lucide-react';

interface OnePagerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onBookDemo: () => void;
}

export default function OnePagerModal({ isOpen, onClose, onBookDemo }: OnePagerModalProps) {
  if (!isOpen) return null;

  const handleDownloadBrief = () => {
    const briefText = `REPAIR WALLET — EXECUTIVE BRIEF
White-Label Infrastructure for Circular Economy Voucher Programs
================================================================

1. OVERVIEW
Repair Wallet enables European municipalities, regional governments, and
corporations to launch receipt-based repair & second-hand voucher programs
in 2–3 months instead of 12–18 months of custom software development.

2. HOW IT WORKS
- Zero Shop Integration: Citizens/employees pay any local repair shop
  directly (incl. sole proprietors without VAT IDs) and upload their receipt.
- AI Receipt Validation: 4-language extraction (DE, FR, IT, EN) with 95%+
  target accuracy, Zefix/VIES & line-item repair checks, duplicate hashing,
  and anti-collusion velocity scoring.
- Non-Custodial Payout Exports: Bank-ready ISO 20022 (pain.001) XML batches
  for municipalities and monthly payroll CSVs for corporate HR—client funds
  stay 100% in the client's own account.

3. PROVEN PRECEDENT
Informed by Austria's Reparaturbonus (>1.5M vouchers redeemed 2022-2025) and
Thuringia, Germany (33,288 repairs, 2,971 tons CO2e avoided), solving the
shop-density bottleneck observed in closed-loop municipal pilots.

4. TYPICAL ENGAGEMENT
- 3-Month Pilot Program: CHF 15K-30K (under Swiss IVöB <CHF 150K direct award)
- Government & Public Annual License: CHF 30K-100K/yr + CHF 1.50-3.00/validated claim
- Corporate Benefits Program: CHF 800-4.5K/month (200-5,000+ employees)

Contact: Book a tailored 30-minute walkthrough at repairwallet.ch
`;
    const blob = new Blob([briefText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Repair-Wallet-Executive-Brief.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="one-pager-title"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-stone-200"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 sm:p-8 border-b border-stone-200 flex items-start justify-between gap-4 bg-[#FAF9F6]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-800 mb-1.5">
              Executive Brief · 2027
            </p>
            <h3 id="one-pager-title" className="text-2xl font-bold text-slate-950">
              Repair Wallet Infrastructure Overview
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-stone-200/60 transition-colors"
            aria-label="Close modal"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-6 text-sm text-slate-600">
          <p className="text-base text-slate-700 leading-relaxed">
            Repair Wallet provides turnkey, non-custodial white-label software for public and
            corporate repair subsidy programs—eliminating custom IT builds and shop-onboarding
            bottlenecks.
          </p>

          <div className="grid sm:grid-cols-3 gap-4">
            <div className="bg-[#FAF9F6] rounded-xl p-4 border border-stone-200/80">
              <div className="font-mono-num text-xl font-bold text-slate-950">60–70%</div>
              <div className="text-xs text-slate-500 mt-1">Lower cost vs. custom build</div>
            </div>
            <div className="bg-[#FAF9F6] rounded-xl p-4 border border-stone-200/80">
              <div className="font-mono-num text-xl font-bold text-slate-950">2–3 mo</div>
              <div className="text-xs text-slate-500 mt-1">Public program launch timeline</div>
            </div>
            <div className="bg-[#FAF9F6] rounded-xl p-4 border border-stone-200/80">
              <div className="font-mono-num text-xl font-bold text-slate-950">EU / CH</div>
              <div className="text-xs text-slate-500 mt-1">GDPR &amp; FADP compliant</div>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="font-bold text-slate-950 text-base">Core Capabilities Included</h4>
            {[
              'Multilingual AI receipt extraction (DE / FR / IT / EN) with 95%+ target accuracy',
              'Zefix/VIES + local directory & line-item checks (covers small shops without VAT IDs)',
              'Duplicate hashing, velocity & anti-collusion fraud engine before payout export',
              'Non-custodial ISO 20022 (pain.001) bank batches & HR payroll CSV exports',
              'Transparent LCA-backed CO₂e avoidance dashboards & CSV/PDF policy exports',
            ].map((item, idx) => (
              <div key={idx} className="flex items-start gap-2.5">
                <CheckCircle2 size={17} className="text-emerald-700 flex-shrink-0 mt-0.5" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="p-6 sm:p-8 border-t border-stone-200 bg-[#FAF9F6] flex flex-wrap items-center justify-between gap-3">
          <div className="flex gap-2.5">
            <button
              onClick={handleDownloadBrief}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white border border-stone-300 hover:border-slate-400 text-slate-800 font-semibold text-sm transition-colors"
            >
              <Download size={16} />
              Download (.txt)
            </button>
            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white border border-stone-300 hover:border-slate-400 text-slate-800 font-semibold text-sm transition-colors"
            >
              <Printer size={16} />
              Print
            </button>
          </div>

          <button
            onClick={onBookDemo}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0F3D2E] hover:bg-emerald-900 text-white font-semibold text-sm transition-colors"
          >
            Schedule Walkthrough
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
