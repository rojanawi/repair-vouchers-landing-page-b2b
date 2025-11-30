import { Scan, Building2, AlertTriangle, CreditCard, LayoutDashboard, Smartphone, BarChart3 } from 'lucide-react';

const features = [
  {
    icon: Scan,
    title: 'Receipt Upload & OCR',
    description: 'AI-powered recognition supporting 4 languages with 95%+ accuracy target'
  },
  {
    icon: Building2,
    title: 'Business Verification',
    description: 'Automated validation using Zefix and VIES databases'
  },
  {
    icon: AlertTriangle,
    title: 'Fraud Detection',
    description: 'Smart rules engine detects duplicates and unusual patterns'
  },
  {
    icon: CreditCard,
    title: 'Automated Reimbursement',
    description: 'Instant payouts through Stripe and bank payment rails'
  },
  {
    icon: LayoutDashboard,
    title: 'Admin Dashboard',
    description: 'Real-time monitoring, analytics, and program management'
  },
  {
    icon: Smartphone,
    title: 'Mobile App',
    description: 'User-friendly iOS and Android apps for seamless experience'
  },
  {
    icon: BarChart3,
    title: 'CO₂ Reporting',
    description: 'CSRD-ready environmental impact tracking and export'
  }
];

export default function Features() {
  return (
    <section id="product" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4">Features & Capabilities</h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Everything you need to launch and manage a successful voucher program
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="group p-6 rounded-xl border border-slate-200 hover:border-emerald-500 transition-all bg-white hover:shadow-lg"
              >
                <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-emerald-600 transition-colors">
                  <Icon className="text-emerald-600 group-hover:text-white transition-colors" size={24} />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">{feature.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
