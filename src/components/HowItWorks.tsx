import { Upload, ShieldCheck, Banknote } from 'lucide-react';

const steps = [
  {
    number: '01',
    icon: Upload,
    title: 'Citizen or employee uploads receipt',
    description:
      'After repairing an item at any local shop, the user snaps a photo of the receipt. Multilingual AI OCR extracts merchant, VAT/UID, item category, and total across German, French, Italian, and English.',
  },
  {
    number: '02',
    icon: ShieldCheck,
    title: 'Automated registry, line-item & fraud checks',
    description:
      'Repair Wallet verifies eligible repair line items alongside Zefix/VIES and local business directories (including small independent workshops without VAT IDs), while flagging duplicates and anomalous claims.',
  },
  {
    number: '03',
    icon: Banknote,
    title: 'Non-custodial payout export & live CO₂e ledger',
    description:
      'Approved claims export as ISO 20022 (pain.001) bank batch files for municipalities or monthly payroll files for employers—keeping 100% of funds in your own account alongside transparent CO₂e dashboards.',
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#FAF9F6]">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl mb-14">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-800 mb-3">
            Receipt-Based Architecture
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-950 mb-4">
            Three steps from paper receipt to verified climate impact.
          </h2>
          <p className="text-lg text-slate-600">
            By reimbursing consumers directly from their receipt, programs skip months of repair-shop
            onboarding and work nationwide from day one.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Editorial photography column */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl overflow-hidden shadow-lg border border-stone-200/80 bg-white">
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src="./images/receipt-scan.jpg"
                  alt="Person photographing a paper repair receipt with a smartphone beside a repaired laptop"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-5 bg-white border-t border-stone-100 flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Average processing time
                  </p>
                  <p className="font-mono-num text-xl font-bold text-slate-950 mt-0.5">
                    &lt; 12 seconds
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Supported languages
                  </p>
                  <p className="font-mono-num text-sm font-semibold text-emerald-800 mt-1">
                    DE · FR · IT · EN
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Steps column */}
          <div className="lg:col-span-7 space-y-6">
            {steps.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.number}
                  className="bg-white rounded-2xl p-6 sm:p-7 border border-stone-200/90 shadow-sm hover:shadow-md transition-shadow flex gap-5"
                >
                  <div className="flex-shrink-0 flex flex-col items-center">
                    <span className="font-mono-num text-xs font-bold text-emerald-800 bg-emerald-50 border border-emerald-200/70 px-2.5 py-1 rounded-md mb-3">
                      {step.number}
                    </span>
                    <div className="w-10 h-10 rounded-lg bg-[#0F3D2E] text-white flex items-center justify-center">
                      <Icon size={19} />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-950 mb-2">{step.title}</h3>
                    <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
