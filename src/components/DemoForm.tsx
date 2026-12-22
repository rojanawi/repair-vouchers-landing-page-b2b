import { useState, useEffect, FormEvent } from 'react';
import { Mail, Building, User, Globe, MessageSquare, CheckCircle2, Clock, Shield } from 'lucide-react';

interface DemoFormProps {
  initialInterest?: string;
}

export default function DemoForm({ initialInterest }: DemoFormProps) {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    organization: '',
    role: '',
    country: 'Switzerland',
    message: '',
    consent: false,
  });

  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialInterest) {
      setFormData((prev) => ({
        ...prev,
        message: prev.message || `Interested in: ${initialInterest}`,
      }));
    }
  }, [initialInterest]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const resetForm = () => {
    setSubmitted(false);
    setFormData({
      fullName: '',
      email: '',
      organization: '',
      role: '',
      country: 'Switzerland',
      message: '',
      consent: false,
    });
  };

  return (
    <section id="demo" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#FAF9F6] border-t border-stone-200/80">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Left editorial briefing column */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-800 mb-3">
              Schedule a Walkthrough
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-950 mb-5">
              See Repair Wallet running with real Swiss &amp; EU receipts.
            </h2>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-8">
              In a 30-minute tailored session, we&apos;ll walk through receipt extraction,
              merchant &amp; line-item checks, fraud controls, non-custodial payout exports, and
              CO₂e reporting—plus scope a pilot budget for your organization.
            </p>

            <div className="space-y-5 pt-6 border-t border-stone-200">
              <div className="flex gap-3.5">
                <div className="w-9 h-9 rounded-lg bg-white border border-stone-200 flex items-center justify-center flex-shrink-0">
                  <Clock size={18} className="text-[#0F3D2E]" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-950 text-sm">Response within 24 hours</h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                    Direct conversation with the product &amp; implementation team—no sales scripts.
                  </p>
                </div>
              </div>

              <div className="flex gap-3.5">
                <div className="w-9 h-9 rounded-lg bg-white border border-stone-200 flex items-center justify-center flex-shrink-0">
                  <Shield size={18} className="text-[#0F3D2E]" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-950 text-sm">
                    IVöB Procurement &amp; FADP/GDPR pack included
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                    Receive architecture overview, DPA summary, and pilot pricing sheet after the call.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right form column */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl shadow-sm border border-stone-200/90 p-7 sm:p-10">
              {submitted ? (
                <div className="text-center py-12">
                  <div className="inline-flex items-center justify-center w-14 h-14 bg-emerald-100 rounded-full mb-5">
                    <CheckCircle2 className="w-7 h-7 text-emerald-800" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-950 mb-2">
                    Demo request received
                  </h3>
                  <p className="text-slate-600 max-w-md mx-auto mb-6">
                    Thank you, {formData.fullName}. We&apos;ll reach out to{' '}
                    <span className="font-medium text-slate-900">{formData.email}</span> within one
                    business day to schedule your tailored walkthrough.
                  </p>
                  <button
                    onClick={resetForm}
                    className="text-sm font-semibold text-emerald-800 hover:text-emerald-950 underline underline-offset-4"
                  >
                    Submit another inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="fullName"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-2"
                      >
                        Full Name *
                      </label>
                      <div className="relative">
                        <User
                          className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                          size={18}
                        />
                        <input
                          type="text"
                          id="fullName"
                          required
                          value={formData.fullName}
                          onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                          className="w-full pl-10 pr-4 py-3 text-sm bg-[#FAF9F6] border border-stone-300 rounded-xl focus:bg-white focus:ring-2 focus:ring-emerald-800/20 focus:border-emerald-800 outline-none transition-all"
                          placeholder="Anna Keller"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-2"
                      >
                        Work Email *
                      </label>
                      <div className="relative">
                        <Mail
                          className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                          size={18}
                        />
                        <input
                          type="email"
                          id="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full pl-10 pr-4 py-3 text-sm bg-[#FAF9F6] border border-stone-300 rounded-xl focus:bg-white focus:ring-2 focus:ring-emerald-800/20 focus:border-emerald-800 outline-none transition-all"
                          placeholder="anna.keller@stadt.ch"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="organization"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-2"
                      >
                        Organization *
                      </label>
                      <div className="relative">
                        <Building
                          className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                          size={18}
                        />
                        <input
                          type="text"
                          id="organization"
                          required
                          value={formData.organization}
                          onChange={(e) =>
                            setFormData({ ...formData, organization: e.target.value })
                          }
                          className="w-full pl-10 pr-4 py-3 text-sm bg-[#FAF9F6] border border-stone-300 rounded-xl focus:bg-white focus:ring-2 focus:ring-emerald-800/20 focus:border-emerald-800 outline-none transition-all"
                          placeholder="City / Canton / Company"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="country"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-2"
                      >
                        Country *
                      </label>
                      <div className="relative">
                        <Globe
                          className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                          size={18}
                        />
                        <input
                          type="text"
                          id="country"
                          required
                          value={formData.country}
                          onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                          className="w-full pl-10 pr-4 py-3 text-sm bg-[#FAF9F6] border border-stone-300 rounded-xl focus:bg-white focus:ring-2 focus:ring-emerald-800/20 focus:border-emerald-800 outline-none transition-all"
                          placeholder="Switzerland"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="role"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-2"
                    >
                      Role *
                    </label>
                    <select
                      id="role"
                      required
                      value={formData.role}
                      onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                      className="w-full px-4 py-3 text-sm bg-[#FAF9F6] border border-stone-300 rounded-xl focus:bg-white focus:ring-2 focus:ring-emerald-800/20 focus:border-emerald-800 outline-none transition-all"
                    >
                      <option value="">Select your role</option>
                      <option value="government-policy">Environmental Policy Director</option>
                      <option value="government-innovation">Municipal Innovation Manager</option>
                      <option value="corporate-sustainability">Head of Sustainability / ESG</option>
                      <option value="corporate-hr">Head of People / HR</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-2"
                    >
                      Program Scope (optional)
                    </label>
                    <div className="relative">
                      <MessageSquare
                        className="absolute left-3.5 top-3.5 text-slate-400"
                        size={18}
                      />
                      <textarea
                        id="message"
                        rows={3}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full pl-10 pr-4 py-3 text-sm bg-[#FAF9F6] border border-stone-300 rounded-xl focus:bg-white focus:ring-2 focus:ring-emerald-800/20 focus:border-emerald-800 outline-none transition-all resize-none"
                        placeholder="Target launch window, estimated voucher volume, or questions..."
                      />
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      id="consent"
                      required
                      checked={formData.consent}
                      onChange={(e) => setFormData({ ...formData, consent: e.target.checked })}
                      className="mt-1 w-4 h-4 accent-[#0F3D2E] rounded"
                    />
                    <label htmlFor="consent" className="text-xs sm:text-sm text-slate-600">
                      I agree to the privacy policy and consent to be contacted regarding Repair
                      Wallet infrastructure and pilot programs. *
                    </label>
                  </div>

                  <button
                    id="submit-demo-btn"
                    type="submit"
                    className="w-full bg-[#0F3D2E] text-white py-3.5 rounded-xl hover:bg-emerald-900 transition-colors font-semibold text-base shadow-sm"
                  >
                    Request Demo
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
