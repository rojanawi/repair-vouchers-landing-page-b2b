import { ArrowRight, Download } from 'lucide-react';

export default function Hero() {
  const handleDemoClick = () => {
    const element = document.getElementById('demo');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-50 to-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-slate-900 leading-tight mb-6">
            Launch repair voucher programs in{' '}
            <span className="text-emerald-600">weeks, not years</span>
          </h1>

          <p className="text-xl sm:text-2xl text-slate-600 mb-10 leading-relaxed">
            White-label infrastructure for governments & corporations — AI-driven receipt validation, fraud prevention, and real-time CO₂ reporting.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              onClick={handleDemoClick}
              className="group bg-emerald-600 text-white px-8 py-4 rounded-lg hover:bg-emerald-700 transition-all font-semibold text-lg flex items-center gap-2 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
              Book a demo
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>

            <button className="group bg-white text-slate-700 px-8 py-4 rounded-lg border-2 border-slate-300 hover:border-emerald-600 transition-all font-semibold text-lg flex items-center gap-2 shadow-sm hover:shadow-md">
              <Download size={20} />
              Download one-pager
            </button>
          </div>

          <div className="mt-16 rounded-2xl overflow-hidden shadow-2xl border border-slate-200">
            <div className="bg-gradient-to-br from-emerald-50 to-blue-50 p-12 aspect-video flex items-center justify-center">
              <div className="text-center">
                <div className="inline-block p-6 bg-white rounded-xl shadow-lg mb-4">
                  <svg className="w-32 h-32 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <p className="text-slate-600 text-lg font-medium">Dashboard Preview</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
