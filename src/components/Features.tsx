import {
  Scan,
  Building2,
  AlertTriangle,
  CreditCard,
  LayoutDashboard,
  Smartphone,
  BarChart3,
} from 'lucide-react';

const features = [
  {
    icon: Scan,
    title: 'Multilingual Receipt OCR',
    tag: 'DE · FR · IT · EN',
    description:
      'AI-powered extraction parses merchant names, UID/VAT numbers, line items, and totals across four languages with 95%+ accuracy.',
  },
  {
    icon: Building2,
    title: 'Merchant & Line-Item Verification',
    tag: 'Zefix · VIES · AI',
    description:
      'Verifies both registered firms and small independent workshops without VAT IDs, while separating genuine repair labor/parts from new retail goods.',
  },
  {
    icon: AlertTriangle,
    title: 'Fraud & Duplicate Screening',
    tag: 'Risk Engine',
    description:
      'Image hashing, per-citizen budget caps, and merchant anomaly scoring stop duplicate or collusive submissions before payout export.',
  },
  {
    icon: CreditCard,
    title: 'Non-Custodial Payout Exports',
    tag: 'ISO 20022 · Payroll',
    description:
      'Exports ISO 20022 (pain.001) bank batches for municipalities and monthly HR payroll CSVs—keeping client funds completely off Repair Wallet’s balance sheet.',
  },
  {
    icon: LayoutDashboard,
    title: 'Program Admin Console',
    tag: 'Governance',
    description:
      'Configure reimbursement ratios (e.g., 50% up to CHF 200), eligible categories, budget alerts, and manual audit queues from one console.',
  },
  {
    icon: Smartphone,
    title: 'White-Label Citizen & Employee Portal',
    tag: 'Mobile Web · PWA',
    description:
      'Fully branded mobile-first web experience carrying your municipal coat of arms or corporate identity—zero app-store download friction.',
  },
  {
    icon: BarChart3,
    title: 'Policy & Voluntary ESG CO₂e Reporting',
    tag: 'Audit-Ready',
    description:
      'Translate every repaired laptop, appliance, commuter bicycle, or garment into transparent LCA-backed CO₂e avoidance figures for council or voluntary ESG reports.',
  },
];

export default function Features() {
  return (
    <section id="product" className="py-24 px-4 sm:px-6 lg:px-8 bg-white border-t border-stone-200/80">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-800 mb-3">
              Platform Capabilities
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-950">
              Everything required to run a compliant voucher scheme.
            </h2>
          </div>
          <p className="text-base sm:text-lg text-slate-600 max-w-md">
            Built specifically for European public procurement standards and corporate sustainability
            &amp; HR workflows.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            const isWide = index === features.length - 1;
            return (
              <div
                key={feature.title}
                className={`group p-7 rounded-2xl border transition-all ${
                  isWide
                    ? 'md:col-span-2 lg:col-span-3 lg:flex lg:items-center lg:justify-between lg:gap-10 bg-[#0F3D2E] text-white border-[#0F3D2E] shadow-md'
                    : 'border-stone-200/90 bg-[#FAF9F6]/60 hover:bg-white hover:border-emerald-700/40 hover:shadow-md'
                }`}
              >
                <div className={isWide ? 'lg:flex lg:items-center lg:gap-6' : ''}>
                  <div className="flex items-center justify-between mb-5 lg:mb-4">
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center transition-colors ${
                        isWide
                          ? 'bg-emerald-800/70 text-emerald-200'
                          : 'bg-white border border-stone-200 text-[#0F3D2E] group-hover:bg-[#0F3D2E] group-hover:text-white group-hover:border-[#0F3D2E]'
                      }`}
                    >
                      <Icon size={21} />
                    </div>
                    {!isWide && (
                      <span className="font-mono-num text-[11px] font-medium uppercase tracking-wider text-slate-500">
                        {feature.tag}
                      </span>
                    )}
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5 mb-2">
                      <h3
                        className={`font-bold ${
                          isWide ? 'text-white text-xl' : 'text-slate-950 text-lg'
                        }`}
                      >
                        {feature.title}
                      </h3>
                      {isWide && (
                        <span className="font-mono-num text-[11px] font-semibold uppercase tracking-wider whitespace-nowrap flex-shrink-0 bg-emerald-800/80 text-emerald-100 px-2.5 py-0.5 rounded">
                          {feature.tag}
                        </span>
                      )}
                    </div>
                    <p
                      className={`leading-relaxed ${
                        isWide ? 'text-emerald-100/90 max-w-2xl text-base' : 'text-slate-600 text-sm'
                      }`}
                    >
                      {feature.description}
                    </p>
                  </div>
                </div>

                {isWide && (
                  <div className="mt-6 lg:mt-0 flex-shrink-0 grid grid-cols-2 gap-4 bg-white/10 rounded-xl p-4 border border-white/15">
                    <div>
                      <div className="font-mono-num text-xl sm:text-2xl font-bold text-white">LCA-Backed</div>
                      <div className="text-xs text-emerald-200 mt-0.5">CO₂e avoidance factors</div>
                    </div>
                    <div>
                      <div className="font-mono-num text-xl sm:text-2xl font-bold text-white">CSV / PDF</div>
                      <div className="text-xs text-emerald-200 mt-0.5">Instant audit export</div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
