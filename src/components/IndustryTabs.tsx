import { useState } from 'react';
import { Building, Briefcase, Check } from 'lucide-react';

export default function IndustryTabs() {
  const [activeTab, setActiveTab] = useState<'government' | 'corporate'>('government');

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4">Built for your needs</h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Tailored solutions for government entities and corporations
          </p>
        </div>

        <div className="flex justify-center mb-8">
          <div className="inline-flex bg-white rounded-lg shadow-md p-1">
            <button
              onClick={() => setActiveTab('government')}
              className={`flex items-center gap-2 px-8 py-3 rounded-lg font-semibold transition-all ${
                activeTab === 'government'
                  ? 'bg-emerald-600 text-white shadow-md'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Building size={20} />
              Government
            </button>
            <button
              onClick={() => setActiveTab('corporate')}
              className={`flex items-center gap-2 px-8 py-3 rounded-lg font-semibold transition-all ${
                activeTab === 'corporate'
                  ? 'bg-emerald-600 text-white shadow-md'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Briefcase size={20} />
              Corporate
            </button>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
          {activeTab === 'government' ? (
            <div id="government">
              <h3 className="text-3xl font-bold text-slate-900 mb-6">Government & Public Entities</h3>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                Deploy EU-compliant repair voucher programs quickly and affordably while demonstrating measurable environmental impact.
              </p>

              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <div className="flex gap-3">
                  <Check className="text-emerald-600 flex-shrink-0 mt-1" size={20} />
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-1">Fast Deployment</h4>
                    <p className="text-slate-600 text-sm">Launch in 2–3 months vs 12–18 months for custom builds</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Check className="text-emerald-600 flex-shrink-0 mt-1" size={20} />
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-1">Cost Effective</h4>
                    <p className="text-slate-600 text-sm">60–70% cheaper than building custom infrastructure</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Check className="text-emerald-600 flex-shrink-0 mt-1" size={20} />
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-1">EU Compliance</h4>
                    <p className="text-slate-600 text-sm">Meets Right to Repair Directive 2024/1799 requirements</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Check className="text-emerald-600 flex-shrink-0 mt-1" size={20} />
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-1">Measurable Impact</h4>
                    <p className="text-slate-600 text-sm">Real-time CO₂ tracking and policy reporting tools</p>
                  </div>
                </div>
              </div>

              <div className="bg-emerald-50 rounded-xl p-6 border border-emerald-200">
                <h4 className="font-semibold text-slate-900 mb-2">Proven Model</h4>
                <p className="text-slate-700">
                  Based on Austria's Reparaturbonus program that processed 33,000+ repairs and prevented 3,000+ tons of CO₂ emissions.
                </p>
              </div>
            </div>
          ) : (
            <div id="corporate">
              <h3 className="text-3xl font-bold text-slate-900 mb-6">Corporate & B2B</h3>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                Offer meaningful employee benefits while meeting CSRD reporting requirements with quantified circular economy impact.
              </p>

              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <div className="flex gap-3">
                  <Check className="text-emerald-600 flex-shrink-0 mt-1" size={20} />
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-1">CSRD-Ready Reporting</h4>
                    <p className="text-slate-600 text-sm">Automated CO₂ tracking in required formats for ESG disclosure</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Check className="text-emerald-600 flex-shrink-0 mt-1" size={20} />
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-1">Employee Engagement</h4>
                    <p className="text-slate-600 text-sm">Authentic sustainability benefits that align with company values</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Check className="text-emerald-600 flex-shrink-0 mt-1" size={20} />
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-1">Zero Admin Overhead</h4>
                    <p className="text-slate-600 text-sm">Turnkey solution managed entirely by Repair Wallet</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Check className="text-emerald-600 flex-shrink-0 mt-1" size={20} />
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-1">Quick Launch</h4>
                    <p className="text-slate-600 text-sm">Deploy in 1–2 months with full HR system integration</p>
                  </div>
                </div>
              </div>

              <div className="bg-blue-50 rounded-xl p-6 border border-blue-200">
                <h4 className="font-semibold text-slate-900 mb-2">Perfect for Tech & Professional Services</h4>
                <p className="text-slate-700">
                  Companies with 500–5,000 employees looking to differentiate their benefits package and demonstrate authentic commitment to circular economy principles.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
