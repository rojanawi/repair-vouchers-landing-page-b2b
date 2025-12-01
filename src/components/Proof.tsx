import { Award, TrendingUp, Users } from 'lucide-react';

export default function Proof() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4">Proven at scale</h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Built on the success of Austria's Reparaturbonus program
          </p>
        </div>

        <div className="bg-gradient-to-br from-emerald-50 to-blue-50 rounded-2xl shadow-xl p-8 md:p-12 mb-12">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-600 rounded-full mb-4">
                <Users className="text-white" size={32} />
              </div>
              <div className="text-4xl font-bold text-slate-900 mb-2">33,000+</div>
              <div className="text-slate-600 font-medium">Repairs processed</div>
            </div>

            <div>
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 rounded-full mb-4">
                <TrendingUp className="text-white" size={32} />
              </div>
              <div className="text-4xl font-bold text-slate-900 mb-2">3,000+</div>
              <div className="text-slate-600 font-medium">Tons CO₂ prevented</div>
            </div>

            <div>
              <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-600 rounded-full mb-4">
                <Award className="text-white" size={32} />
              </div>
              <div className="text-4xl font-bold text-slate-900 mb-2">80%</div>
              <div className="text-slate-600 font-medium">Shop satisfaction rate</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-8">
          <h3 className="text-2xl font-bold text-slate-900 mb-4">Austrian Reparaturbonus Case Study</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            Austria's nationwide repair voucher program demonstrated the viability of the receipt-based reimbursement model at scale. The program successfully processed tens of thousands of repair vouchers, prevented significant CO₂ emissions, and achieved high satisfaction rates among both citizens and repair shops.
          </p>
          <p className="text-slate-600 leading-relaxed">
            Repair Wallet builds on this proven foundation, making the infrastructure accessible to any government or corporation through a white-label platform that's faster to deploy and more cost-effective than custom builds.
          </p>
        </div>
      </div>
    </section>
  );
}
