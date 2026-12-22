import { Check, ArrowRight } from 'lucide-react';

interface PricingProps {
  onSelectPlan: (interest: string) => void;
}

export default function Pricing({ onSelectPlan }: PricingProps) {
  return (
    <section id="pricing" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#FAF9F6]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-800 mb-3">
            Transparent Licensing
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-950 mb-4">
            Structured for public budgets and corporate rollouts.
          </h2>
          <p className="text-lg text-slate-600">
            Predictable annual or monthly licensing—never pay custom software development markups.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Government */}
          <div className="bg-white rounded-3xl border border-stone-200/90 p-8 sm:p-10 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-emerald-800 mb-2">
                Public Sector
              </p>
              <h3 className="text-2xl font-bold text-slate-950 mb-3">Government &amp; Municipal</h3>
              <div className="pb-6 mb-6 border-b border-stone-100">
                <span className="font-mono-num text-3xl sm:text-4xl font-bold text-slate-950">
                  CHF 30K–100K
                </span>
                <span className="text-slate-500 text-sm ml-2">/ year</span>
                <p className="text-xs text-slate-500 mt-1.5 font-mono-num">
                  + CHF 1.50–3.00 per validated claim (volume tiers available)
                </p>
              </div>

              <ul className="space-y-3.5 mb-8">
                {[
                  'Full white-label mobile-first web portal (PWA)',
                  '4-language AI extraction + Zefix/VIES & line-item checks',
                  'Anti-fraud, velocity scoring & manual audit queue',
                  'Non-custodial ISO 20022 (pain.001) bank batch exports',
                  'Swiss FADP/GDPR residency & IVöB-ready documentation',
                ].map((item) => (
                  <li key={item} className="flex gap-3 text-sm text-slate-700">
                    <Check className="text-emerald-700 flex-shrink-0 mt-0.5" size={18} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              onClick={() => onSelectPlan('Government & Public Annual License')}
              className="w-full inline-flex items-center justify-center gap-2 bg-[#0F3D2E] text-white py-3.5 rounded-xl hover:bg-emerald-900 transition-colors font-semibold text-sm"
            >
              Request government proposal
              <ArrowRight size={16} />
            </button>
          </div>

          {/* Corporate */}
          <div className="bg-white rounded-3xl border border-stone-200/90 p-8 sm:p-10 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
                People &amp; Sustainability
              </p>
              <h3 className="text-2xl font-bold text-slate-950 mb-3">Corporate Benefits</h3>
              <div className="pb-6 mb-6 border-b border-stone-100">
                <span className="font-mono-num text-3xl sm:text-4xl font-bold text-slate-950">
                  CHF 800–4.5K
                </span>
                <span className="text-slate-500 text-sm ml-2">/ month</span>
                <p className="text-xs text-slate-500 mt-1.5 font-mono-num">
                  Scaled for 200–5,000+ employees
                </p>
              </div>

              <ul className="space-y-3.5 mb-8">
                {[
                  'Branded employee benefit portal (zero app-store friction)',
                  'LCA-backed CO₂e dashboards & voluntary ESG exports',
                  'Commuter bike/e-bike category for Scope 3 Cat 7 support',
                  'Monthly payroll CSV export flagged for Lohnausweis review',
                  'Dedicated onboarding & employee launch communications kit',
                ].map((item) => (
                  <li key={item} className="flex gap-3 text-sm text-slate-700">
                    <Check className="text-emerald-700 flex-shrink-0 mt-0.5" size={18} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              onClick={() => onSelectPlan('Corporate Benefits Program')}
              className="w-full inline-flex items-center justify-center gap-2 bg-slate-900 text-white py-3.5 rounded-xl hover:bg-slate-800 transition-colors font-semibold text-sm"
            >
              Request corporate demo
              <ArrowRight size={16} />
            </button>
          </div>
        </div>

        {/* Pilot Banner */}
        <div className="mt-10 max-w-5xl mx-auto bg-white rounded-2xl p-7 sm:p-9 border border-stone-200/90 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-800 mb-2">
              Low-Risk Validation
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-slate-950 mb-2">
              Start with a 3-Month Pilot Program —{' '}
              <span className="font-mono-num text-emerald-800">CHF 15K–30K</span>
            </h3>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Validate citizen or employee adoption, verify extraction accuracy on local receipts,
              and present real CO₂e results—well below Swiss IVöB direct-award thresholds
              (&lt;CHF 150K) before committing to an annual rollout.
            </p>
          </div>
          <button
            onClick={() => onSelectPlan('3-Month Pilot Program (CHF 15K–30K)')}
            className="flex-shrink-0 inline-flex items-center justify-center gap-2 bg-[#FAF9F6] hover:bg-stone-100 text-slate-950 border border-stone-300 px-6 py-3.5 rounded-xl font-semibold text-sm transition-colors"
          >
            Scope a pilot
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}
