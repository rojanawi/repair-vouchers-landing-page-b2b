import { Award, TrendingUp, Users } from 'lucide-react';

const metrics = [
  {
    icon: Users,
    value: '33,000+',
    label: 'Repairs processed',
    detail: 'Validated consumer claims across local independent repair shops',
  },
  {
    icon: TrendingUp,
    value: '3,000+ t',
    label: 'CO₂e prevented',
    detail: 'Measured lifecycle emissions avoided by extending product life',
  },
  {
    icon: Award,
    value: '80%',
    label: 'Shop satisfaction',
    detail: 'High artisan adoption with zero commission or payment delay',
  },
];

export default function Proof() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[#0F3D2E] text-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-12 items-start mb-16">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-300 mb-3">
              Field-Validated Blueprint
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
              Proven at national scale in Europe.
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-4 text-emerald-100/90 text-base sm:text-lg leading-relaxed">
            <p>
              Austria&apos;s nationwide <strong className="text-white font-semibold">Reparaturbonus</strong>{' '}
              proved that voucher-backed repair incentives shift consumer behavior at scale while
              channeling direct revenue to independent local repair workshops.
            </p>
            <p>
              Repair Wallet productizes this model into a modern white-label platform—giving
              Swiss cantons, EU municipalities, and enterprise ESG teams the same impact in a
              fraction of the time and budget.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {metrics.map((metric) => {
            const Icon = metric.icon;
            return (
              <div
                key={metric.label}
                className="rounded-2xl bg-white/[0.06] border border-white/15 p-7 sm:p-8"
              >
                <div className="w-11 h-11 rounded-xl bg-emerald-400/15 text-emerald-300 flex items-center justify-center mb-6">
                  <Icon size={22} />
                </div>
                <div className="font-mono-num text-4xl sm:text-5xl font-bold text-white mb-2">
                  {metric.value}
                </div>
                <div className="text-base font-semibold text-emerald-200 mb-2">{metric.label}</div>
                <p className="text-sm text-emerald-100/75 leading-relaxed">{metric.detail}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
