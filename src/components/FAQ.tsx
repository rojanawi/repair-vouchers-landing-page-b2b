import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: 'Who pays for the repairs?',
    answer:
      'Your organization (government or corporation) funds the voucher program budget. Users receive reimbursements up to the rules you configure (for example, 50% of repair costs up to CHF 200). Repair shops are paid directly by the customer at the counter, and Repair Wallet reimburses the user.',
  },
  {
    question: 'Do local repair shops need to sign up or install software?',
    answer:
      'No. That is the core advantage of the receipt-based model: shops receive full payment immediately from customers with zero commission, zero delayed settlements, and zero POS integration. Every licensed repair business in your region works from day one.',
  },
  {
    question: 'Is the platform GDPR and Swiss FADP compliant?',
    answer:
      'Yes. Repair Wallet is engineered GDPR- and Swiss FADP-native with data minimization, encrypted storage in EU/Swiss data centers, explicit user consent flows, and standard Data Processing Agreements (DPAs) ready for procurement review.',
  },
  {
    question: 'Can we white-label the portal and mobile app?',
    answer:
      'Yes. We configure your domain, logo, color palette, email templates, and mobile branding so citizens or employees interact exclusively with your municipal or corporate program identity.',
  },
  {
    question: 'Which countries and languages are supported?',
    answer:
      'We verify merchants automatically via Zefix (Switzerland) and VIES (EU), and our receipt OCR supports German, French, Italian, and English out of the box—with straightforward expansion to additional European registers.',
  },
  {
    question: 'How quickly can we launch?',
    answer:
      'Corporate programs typically go live in 1–2 months; municipal and cantonal programs launch in 2–3 months including configuration, branding, and pilot testing—compared to 12–18 months for custom builds.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white border-t border-stone-200/80">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-800 mb-3">
            Implementation &amp; Compliance
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-950 mb-4">
            Frequently asked questions
          </h2>
          <p className="text-lg text-slate-600">
            Key details on program funding, shop friction, data residency, and launch timelines.
          </p>
        </div>

        <div className="divide-y divide-stone-200 border-y border-stone-200">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={faq.question}>
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  className="w-full flex justify-between items-center py-6 text-left group"
                >
                  <span className="font-semibold text-base sm:text-lg text-slate-950 pr-8 group-hover:text-emerald-800 transition-colors">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`text-slate-400 flex-shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-emerald-800' : ''
                    }`}
                    size={20}
                  />
                </button>

                {isOpen && (
                  <div className="pb-6 pr-8">
                    <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                      {faq.answer}
                    </p>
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
