import { Award, TrendingUp, Users } from 'lucide-react';

const metrics = [
  {
    icon: Users,
    value: '1.5M+',
    label: 'Vouchers in Austria',
    detail: 'Reparaturbonus proved mass consumer willingness to repair when subsidized',
  },
  {
    icon: TrendingUp,
    value: '2,970+ t',
    label: 'CO₂e avoided in Thuringia',
    detail: 'Measured across 33,288 subsidized repairs in Germany’s pioneer regional scheme',
  },
  {
    icon: Award,
    value: '100%',
    label: 'Day-one shop coverage',
    detail: 'Open-loop receipt validation removes the partner-registration bottleneck',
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
              Proven demand. Open-loop reach.
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-4 text-emerald-100/90 text-base sm:text-lg leading-relaxed">
            <p>
              Austria&apos;s nationwide <strong className="text-white font-semibold">Reparaturbonus</strong>{' '}
              and Germany&apos;s regional <strong className="text-white font-semibold">Thuringia</strong>{' '}
              pilot proved that repair vouchers shift consumer behavior at scale—while recent
              closed-loop city schemes highlighted how pre-registering shops creates neighborhood gaps.
            </p>
            <p>
              Repair Wallet combines proven incentive economics with open-loop receipt validation
              and strong fraud controls—giving Swiss cantons, EU municipalities, and employers
              day-one coverage without custom IT builds.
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
