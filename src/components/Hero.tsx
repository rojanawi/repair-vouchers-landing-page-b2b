import { useState } from 'react';
import { ArrowRight, FileText, CheckCircle2, ShieldCheck, Leaf } from 'lucide-react';

interface HeroProps {
  onBookDemo: () => void;
  onOpenOnePager: () => void;
}

const sampleClaims = [
  {
    id: 'espresso',
    label: 'Appliance Repair',
    shop: 'Atelier Helvetia GmbH',
    registry: 'Zefix UID CHE-284.910.442',
    city: 'Zürich, CH',
    item: 'Espresso Machine Pump & Seal',
    invoiceTotal: 'CHF 185.00',
    reimbursement: 'CHF 92.50',
    co2Saved: '42.4 kg CO₂e',
    ocrConfidence: '98.7%',
  },
  {
    id: 'laptop',
    label: 'Electronics',
    shop: 'AlpenFix Informatik AG',
    registry: 'Zefix UID CHE-412.605.118',
    city: 'Bern, CH',
    item: 'Laptop Battery & Display Hinge',
    invoiceTotal: 'CHF 240.00',
    reimbursement: 'CHF 120.00',
    co2Saved: '118.0 kg CO₂e',
    ocrConfidence: '99.2%',
  },
  {
    id: 'bike',
    label: 'Mobility',
    shop: 'Velo Werkstadt Wien',
    registry: 'VIES VAT ATU68419205',
    city: 'Vienna, AT',
    item: 'Drivetrain & Hydraulic Brake Overhaul',
    invoiceTotal: 'EUR 140.00',
    reimbursement: 'EUR 70.00',
    co2Saved: '34.8 kg CO₂e',
    ocrConfidence: '97.9%',
  },
];

export default function Hero({ onBookDemo, onOpenOnePager }: HeroProps) {
  const [selectedId, setSelectedId] = useState(sampleClaims[0].id);
  const activeClaim = sampleClaims.find((c) => c.id === selectedId) ?? sampleClaims[0];

  return (
    <section className="pt-28 pb-20 lg:pt-36 lg:pb-28 px-4 sm:px-6 lg:px-8 bg-[#FAF9F6]">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left editorial column */}
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-800 mb-5">
              Swiss &amp; EU Circular Economy Infrastructure
            </p>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.6rem] font-extrabold text-slate-950 leading-[1.08] tracking-[-0.03em] mb-6 text-balance">
              Launch repair voucher programs in weeks, not years.
            </h1>

            <p className="text-lg sm:text-xl text-slate-600 mb-9 leading-relaxed max-w-xl">
              White-label receipt reimbursement infrastructure for governments and corporations—with
              AI receipt validation, merchant &amp; line-item verification, fraud prevention, and
              transparent CO₂e impact reporting.
            </p>

            <div className="flex flex-col sm:flex-row gap-3.5 items-stretch sm:items-center mb-10">
              <button
                id="hero-book-demo-btn"
                onClick={onBookDemo}
                className="group inline-flex items-center justify-center gap-2 bg-[#0F3D2E] text-white px-7 py-3.5 rounded-lg hover:bg-emerald-900 transition-all font-semibold text-base shadow-sm hover:shadow-md"
              >
                Book a demo
                <ArrowRight
                  size={18}
                  className="group-hover:translate-x-0.5 transition-transform"
                />
              </button>

              <button
                id="hero-one-pager-btn"
                onClick={onOpenOnePager}
                className="inline-flex items-center justify-center gap-2 bg-white text-slate-800 px-7 py-3.5 rounded-lg border border-stone-300 hover:border-slate-400 hover:bg-stone-50 transition-all font-semibold text-base"
              >
                <FileText size={18} className="text-emerald-800" />
                Read executive brief
              </button>
            </div>

            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-stone-200/90 max-w-lg">
              <div>
                <div className="font-mono-num text-2xl sm:text-3xl font-semibold text-slate-950">
                  8 wks
                </div>
                <div className="text-xs sm:text-sm text-slate-500 mt-1">Average pilot launch</div>
              </div>
              <div>
                <div className="font-mono-num text-2xl sm:text-3xl font-semibold text-slate-950">
                  95%+
                </div>
                <div className="text-xs sm:text-sm text-slate-500 mt-1">4-language OCR accuracy</div>
              </div>
              <div>
                <div className="font-mono-num text-2xl sm:text-3xl font-semibold text-slate-950">
                  0 POS
                </div>
                <div className="text-xs sm:text-sm text-slate-500 mt-1">Shop hardware needed</div>
              </div>
            </div>
          </div>

          {/* Right visual & live verification showcase */}
          <div className="lg:col-span-6">
            <div className="relative">
              <div className="rounded-2xl overflow-hidden shadow-[0_24px_60px_-20px_rgba(15,61,46,0.22)] border border-stone-200/80 bg-white">
                <div className="relative aspect-[16/10] overflow-hidden bg-stone-200">
                  <img
                    src="./images/hero-workshop.jpg"
                    alt="Swiss repair artisan restoring a brushed-steel espresso machine in a sunlit workshop"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-slate-950/10 to-transparent" />
                  <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between text-white">
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.14em] text-emerald-200 font-semibold">
                        Live Claim Verification Engine
                      </p>
                      <p className="text-sm sm:text-base font-semibold text-white">
                        Receipt-based reimbursement—any local shop qualifies
                      </p>
                    </div>
                  </div>
                </div>

                {/* Interactive receipt inspection bar */}
                <div className="p-5 sm:p-6 bg-white">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-4 border-b border-stone-100">
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Sample validated claim
                    </span>
                    <div className="inline-flex bg-stone-100 rounded-lg p-0.5">
                      {sampleClaims.map((claim) => (
                        <button
                          key={claim.id}
                          onClick={() => setSelectedId(claim.id)}
                          className={`px-3 py-1 rounded-md text-xs font-semibold transition-all ${
                            selectedId === claim.id
                              ? 'bg-white text-slate-950 shadow-sm'
                              : 'text-slate-600 hover:text-slate-900'
                          }`}
                        >
                          {claim.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4 items-center">
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 size={16} className="text-emerald-700 flex-shrink-0" />
                        <span className="font-semibold text-slate-950 text-sm">
                          {activeClaim.shop}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 font-mono-num pl-6">
                        {activeClaim.registry} · {activeClaim.city}
                      </p>
                      <p className="text-xs text-slate-600 pl-6">{activeClaim.item}</p>
                    </div>

                    <div className="grid grid-cols-2 gap-3 bg-[#FAF9F6] rounded-xl p-3.5 border border-stone-200/70">
                      <div>
                        <div className="text-[11px] text-slate-500">Auto-Reimbursed</div>
                        <div className="font-mono-num text-base font-bold text-slate-950">
                          {activeClaim.reimbursement}
                        </div>
                        <div className="text-[11px] text-slate-400 font-mono-num">
                          of {activeClaim.invoiceTotal}
                        </div>
                      </div>
                      <div>
                        <div className="text-[11px] text-slate-500 flex items-center gap-1">
                          <Leaf size={11} className="text-emerald-700" />
                          Verified Impact
                        </div>
                        <div className="font-mono-num text-base font-bold text-emerald-800">
                          {activeClaim.co2Saved}
                        </div>
                        <div className="text-[11px] text-slate-400 font-mono-num flex items-center gap-1">
                          <ShieldCheck size={11} className="text-emerald-700" />
                          OCR {activeClaim.ocrConfidence}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
