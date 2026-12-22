import { Building, Briefcase, Check, ArrowRight } from 'lucide-react';
import type { IndustryTab } from '../App';

interface IndustryTabsProps {
  activeTab: IndustryTab;
  onTabChange: (tab: IndustryTab) => void;
  onRequestDemo: (interest: string) => void;
}

const solutions = {
  government: {
    id: 'government',
    eyebrow: 'Municipalities, Cantons & Ministries',
    title: 'Government & Public Programs',
    subtitle:
      'Deploy open-loop repair and second-hand subsidy schemes quickly and affordably—backing every local craft business from day one while keeping public funds in your own treasury.',
    image: './images/gov-city.jpg',
    imageAlt: 'Sunlit European neighborhood street with a local bicycle and appliance repair studio',
    imageCaption: 'Supports independent neighborhood repair shops with zero POS integration.',
    highlights: [
      {
        title: 'Fast Deployment',
        text: 'Launch in 2–3 months vs. 12–18 months for custom public-sector portals.',
      },
      {
        title: '60–70% Lower Total Cost',
        text: 'Shared infrastructure avoids bespoke engineering; pilots stay under IVöB direct-award limits.',
      },
      {
        title: 'Swiss USG 20.433 & EU R2R Aligned',
        text: 'Supports Swiss circular economy policy and post-2026 EU Right to Repair initiatives.',
      },
      {
        title: 'Non-Custodial Treasury Control',
        text: 'Exports ISO 20022 (pain.001) bank batches plus live budget burn and CO₂e dashboards.',
      },
    ],
    calloutTitle: 'Solving the shop-density bottleneck seen in closed-loop pilots',
    calloutText:
      'Austria’s Reparaturbonus (>1.5M vouchers) and Thuringia (33,288 repairs, 2,971 t CO₂e) proved demand, while closed-loop city portals with ~50 registered shops struggled to cover every district. Open-loop receipt validation covers 100% of local shops on day one.',
    ctaLabel: 'Discuss a public-sector pilot',
    ctaInterest: 'Government / Municipal Program',
  },
  corporate: {
    id: 'corporate',
    eyebrow: 'People, HR & Sustainability Teams',
    title: 'Corporate Benefits & Circular Impact',
    subtitle:
      'Give employees an authentic annual repair & second-hand allowance that strengthens employer brand while generating transparent, voluntary CO₂e impact data.',
    image: './images/workplace-team.jpg',
    imageAlt: 'Colleagues in a sunlit European timber office with a freshly repaired laptop and headphones',
    imageCaption: 'High-engagement green perk for 200–5,000+ employee organizations.',
    highlights: [
      {
        title: 'Transparent Voluntary Impact Reporting',
        text: 'LCA-backed CO₂e avoidance exports plus commuter bike/e-bike tracking supporting Scope 3 commuting goals.',
      },
      {
        title: 'Authentic Employee Engagement',
        text: 'Practical benefit covering laptops, bikes, appliances, footwear, and clothing.',
      },
      {
        title: 'Monthly Payroll-Ready Exports',
        text: 'Automated validation with payroll CSV exports flagged cleanly for Swiss Lohnausweis review.',
      },
      {
        title: '1–2 Month Turnkey Launch',
        text: 'Mobile-first web portal gets your branded employee benefit live within weeks.',
      },
    ],
    calloutTitle: 'Designed for Tech, Finance & Professional Services',
    calloutText:
      'Differentiate your employer brand with a tangible circular-economy perk employees actually use—additive to lunch/leisure platforms like Swibeco or Ben.',
    ctaLabel: 'Explore corporate benefits',
    ctaInterest: 'Corporate Circular Benefit Program',
  },
};

export default function IndustryTabs({
  activeTab,
  onTabChange,
  onRequestDemo,
}: IndustryTabsProps) {
  const current = solutions[activeTab];

  return (
    <section id="solutions" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#FAF9F6]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-800 mb-3">
              Tailored Deployments
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-950">
              Built for public policy and corporate ESG.
            </h2>
          </div>

          <div
            className="inline-flex bg-white border border-stone-200 rounded-xl p-1.5 shadow-sm self-start"
            role="tablist"
            aria-label="Solution sector"
          >
            <button
              role="tab"
              aria-selected={activeTab === 'government'}
              onClick={() => onTabChange('government')}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition-all ${
                activeTab === 'government'
                  ? 'bg-[#0F3D2E] text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-950'
              }`}
            >
              <Building size={17} />
              Government
            </button>
            <button
              role="tab"
              aria-selected={activeTab === 'corporate'}
              onClick={() => onTabChange('corporate')}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition-all ${
                activeTab === 'corporate'
                  ? 'bg-[#0F3D2E] text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-950'
              }`}
            >
              <Briefcase size={17} />
              Corporate
            </button>
          </div>
        </div>

        <div
          id={current.id}
          className="bg-white rounded-3xl border border-stone-200/90 shadow-sm overflow-hidden"
        >
          <div className="grid lg:grid-cols-12">
            {/* Editorial visual column */}
            <div className="lg:col-span-5 relative min-h-[280px] lg:min-h-full bg-stone-200">
              <img
                src={current.image}
                alt={current.imageAlt}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/15 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 text-white">
                <p className="text-xs uppercase tracking-[0.14em] text-emerald-200 font-semibold mb-1">
                  {current.eyebrow}
                </p>
                <p className="text-sm text-white/95 font-medium">{current.imageCaption}</p>
              </div>
            </div>

            {/* Content column */}
            <div className="lg:col-span-7 p-8 sm:p-10 lg:p-12">
              <h3 className="text-2xl sm:text-3xl font-bold text-slate-950 mb-4">
                {current.title}
              </h3>
              <p className="text-base sm:text-lg text-slate-600 mb-8 leading-relaxed">
                {current.subtitle}
              </p>

              <div className="grid sm:grid-cols-2 gap-5 mb-8">
                {current.highlights.map((item) => (
                  <div key={item.title} className="flex gap-3">
                    <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check size={13} strokeWidth={2.5} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-950 text-sm mb-1">{item.title}</h4>
                      <p className="text-slate-600 text-sm leading-relaxed">{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-[#FAF9F6] rounded-xl p-5 border border-stone-200/90 mb-7">
                <h4 className="font-semibold text-slate-950 text-sm mb-1">
                  {current.calloutTitle}
                </h4>
                <p className="text-sm text-slate-600 leading-relaxed">{current.calloutText}</p>
              </div>

              <button
                onClick={() => onRequestDemo(current.ctaInterest)}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F3D2E] hover:text-emerald-700 transition-colors group"
              >
                {current.ctaLabel}
                <ArrowRight
                  size={16}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
