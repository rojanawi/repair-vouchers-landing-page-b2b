import { Zap, Shield, Globe, BarChart3 } from 'lucide-react';

const benefits = [
  {
    icon: Zap,
    metric: '2–3 mo',
    title: 'Rapid Deployment',
    description:
      'Launch a branded municipal or corporate voucher program in weeks rather than a 12–18 month custom IT build.',
  },
  {
    icon: Globe,
    metric: '100%',
    title: 'Zero Shop Integration',
    description:
      'Works with every local repair shop and second-hand store from day one—no shop pre-registration bottleneck, no POS hardware.',
  },
  {
    icon: Shield,
    metric: 'FADP / GDPR',
    title: 'Built-in Compliance',
    description:
      'Non-custodial payouts, line-item & registry checks, duplicate-receipt detection, and Swiss/EU data residency by design.',
  },
  {
    icon: BarChart3,
    metric: 'CO₂e',
    title: 'Transparent CO₂e Ledger',
    description:
      'Every validated repair logs methodology-backed lifecycle carbon avoidance for council briefings and voluntary ESG reports.',
  },
];

export default function Benefits() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white border-y border-stone-200/80">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x lg:divide-stone-200">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div
                key={index}
                className="lg:px-8 first:lg:pl-0 last:lg:pr-0 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-lg bg-[#FAF9F6] border border-stone-200 flex items-center justify-center">
                      <Icon className="text-[#0F3D2E]" size={20} />
                    </div>
                    <span className="font-mono-num text-xs font-semibold tracking-wider uppercase text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded">
                      {benefit.metric}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-950 mb-2">{benefit.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{benefit.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
