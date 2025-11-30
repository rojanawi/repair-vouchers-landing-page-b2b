import { Zap, Shield, Globe, TrendingUp } from 'lucide-react';

const benefits = [
  {
    icon: Zap,
    title: 'Quick Deploy',
    description: '2–3 months vs custom builds taking 12–18 months'
  },
  {
    icon: Shield,
    title: 'Built-in Compliance',
    description: 'Fraud prevention, GDPR-ready, and automated business verification'
  },
  {
    icon: Globe,
    title: 'Zero Integration',
    description: 'Works with any repair shop or second-hand store from day one'
  },
  {
    icon: TrendingUp,
    title: 'Real-time CO₂ Impact',
    description: 'Track environmental savings with instant reporting dashboards'
  }
];

export default function Benefits() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div
                key={index}
                className="group p-6 rounded-xl border border-slate-200 hover:border-emerald-500 hover:shadow-lg transition-all"
              >
                <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-emerald-600 transition-colors">
                  <Icon className="text-emerald-600 group-hover:text-white transition-colors" size={24} />
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">{benefit.title}</h3>
                <p className="text-slate-600 leading-relaxed">{benefit.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
