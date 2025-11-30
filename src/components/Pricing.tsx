import { Check } from 'lucide-react';

export default function Pricing() {
  const handlePilotClick = () => {
    const element = document.getElementById('demo');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4">Pricing</h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Flexible pricing designed for government budgets and corporate benefit programs
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-8 hover:shadow-xl transition-shadow">
            <h3 className="text-2xl font-bold text-slate-900 mb-2">Government & Public</h3>
            <div className="mb-6">
              <span className="text-4xl font-bold text-slate-900">CHF 30K–100K</span>
              <span className="text-slate-600 ml-2">per year</span>
            </div>

            <ul className="space-y-3 mb-8">
              <li className="flex gap-3">
                <Check className="text-emerald-600 flex-shrink-0 mt-1" size={20} />
                <span className="text-slate-700">Platform access and hosting</span>
              </li>
              <li className="flex gap-3">
                <Check className="text-emerald-600 flex-shrink-0 mt-1" size={20} />
                <span className="text-slate-700">CHF 0.20–0.50 per voucher processed</span>
              </li>
              <li className="flex gap-3">
                <Check className="text-emerald-600 flex-shrink-0 mt-1" size={20} />
                <span className="text-slate-700">White-label customization</span>
              </li>
              <li className="flex gap-3">
                <Check className="text-emerald-600 flex-shrink-0 mt-1" size={20} />
                <span className="text-slate-700">CO₂ reporting and policy dashboards</span>
              </li>
              <li className="flex gap-3">
                <Check className="text-emerald-600 flex-shrink-0 mt-1" size={20} />
                <span className="text-slate-700">GDPR compliance and security</span>
              </li>
            </ul>

            <button
              onClick={handlePilotClick}
              className="w-full bg-emerald-600 text-white py-3 rounded-lg hover:bg-emerald-700 transition-colors font-semibold"
            >
              Request pilot program
            </button>
          </div>

          <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-8 hover:shadow-xl transition-shadow">
            <h3 className="text-2xl font-bold text-slate-900 mb-2">Corporate</h3>
            <div className="mb-6">
              <span className="text-4xl font-bold text-slate-900">CHF 3K–15K</span>
              <span className="text-slate-600 ml-2">per month</span>
            </div>

            <ul className="space-y-3 mb-8">
              <li className="flex gap-3">
                <Check className="text-emerald-600 flex-shrink-0 mt-1" size={20} />
                <span className="text-slate-700">Platform and employee app access</span>
              </li>
              <li className="flex gap-3">
                <Check className="text-emerald-600 flex-shrink-0 mt-1" size={20} />
                <span className="text-slate-700">CSRD-ready ESG reporting</span>
              </li>
              <li className="flex gap-3">
                <Check className="text-emerald-600 flex-shrink-0 mt-1" size={20} />
                <span className="text-slate-700">HRIS integration support</span>
              </li>
              <li className="flex gap-3">
                <Check className="text-emerald-600 flex-shrink-0 mt-1" size={20} />
                <span className="text-slate-700">Real-time CO₂ impact dashboards</span>
              </li>
              <li className="flex gap-3">
                <Check className="text-emerald-600 flex-shrink-0 mt-1" size={20} />
                <span className="text-slate-700">Dedicated customer success manager</span>
              </li>
            </ul>

            <button
              onClick={handlePilotClick}
              className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold"
            >
              Request demo
            </button>
          </div>
        </div>

        <div className="mt-12 bg-emerald-50 rounded-xl p-8 border border-emerald-200 max-w-3xl mx-auto">
          <h3 className="text-2xl font-bold text-slate-900 mb-3">3-Month Pilot Program</h3>
          <p className="text-slate-700 mb-4 leading-relaxed">
            Start with a low-risk pilot for CHF 15K–30K. Perfect for municipalities and mid-sized corporations wanting to validate the program before committing to a full rollout.
          </p>
          <button
            onClick={handlePilotClick}
            className="bg-emerald-600 text-white px-8 py-3 rounded-lg hover:bg-emerald-700 transition-colors font-semibold"
          >
            Learn more about pilots
          </button>
        </div>
      </div>
    </section>
  );
}
