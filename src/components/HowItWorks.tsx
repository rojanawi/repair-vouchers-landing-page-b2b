import { Upload, CheckCircle, Banknote } from 'lucide-react';

const steps = [
  {
    icon: Upload,
    title: 'User uploads receipt',
    description: 'AI-powered OCR extracts data automatically from receipts in 4 languages with 95%+ accuracy'
  },
  {
    icon: CheckCircle,
    title: 'Platform validates',
    description: 'Automated fraud detection verifies business legitimacy and prevents duplicate claims'
  },
  {
    icon: Banknote,
    title: 'Instant reimbursement',
    description: 'Users receive payment and admins see real-time CO₂ impact in the dashboard'
  }
];

export default function HowItWorks() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4">How it works</h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Three simple steps from receipt to reimbursement with full transparency
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={index} className="relative">
                <div className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition-shadow h-full">
                  <div className="flex items-center justify-center w-16 h-16 bg-emerald-600 text-white rounded-full text-2xl font-bold mb-6">
                    {index + 1}
                  </div>

                  <div className="w-12 h-12 bg-emerald-50 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="text-emerald-600" size={24} />
                  </div>

                  <h3 className="text-2xl font-semibold text-slate-900 mb-3">{step.title}</h3>
                  <p className="text-slate-600 leading-relaxed">{step.description}</p>
                </div>

                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2 text-emerald-600">
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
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
