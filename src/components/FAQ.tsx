import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: 'Who pays for the repairs?',
    answer: 'Your organization (government or corporation) funds the voucher program budget. Users receive reimbursements up to the amount you specify (e.g., 50-100% of repair costs). Repair shops receive full payment directly from customers, and Repair Wallet handles the reimbursement to users.'
  },
  {
    question: 'How do shops get reimbursed?',
    answer: 'Shops receive payment directly from customers at the time of service—there is no commission or delayed payment from Repair Wallet. The platform reimburses users after receipt validation, making it zero-friction for repair businesses to participate.'
  },
  {
    question: 'Is the platform GDPR compliant?',
    answer: 'Yes. Repair Wallet is designed GDPR-native from day one. We implement data minimization, user consent management, and secure data handling. All personal data is encrypted and stored within EU-compliant infrastructure. Privacy policy and data processing agreements are provided.'
  },
  {
    question: 'Can we customize the platform for our brand?',
    answer: 'Absolutely. Repair Wallet offers white-label customization including your logo, colors, domain name, and branded mobile apps. Users see your organization branding, not Repair Wallet branding.'
  },
  {
    question: 'What if our employees or citizens want to use shops outside Switzerland?',
    answer: 'The platform currently supports Swiss and Austrian businesses through Zefix and VIES verification. We can expand to additional EU countries based on your program requirements. Receipt OCR works across 4 languages (German, French, Italian, English).'
  },
  {
    question: 'How long does deployment take?',
    answer: 'Government programs typically launch in 2–3 months including setup, configuration, and pilot testing. Corporate programs can deploy in 1–2 months. Custom builds typically take 12–18 months in comparison.'
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4">Frequently asked questions</h2>
          <p className="text-xl text-slate-600">
            Common questions about implementation and compliance
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="border border-slate-200 rounded-lg overflow-hidden">
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex justify-between items-center p-6 text-left hover:bg-slate-50 transition-colors"
              >
                <span className="font-semibold text-slate-900 pr-8">{faq.question}</span>
                <ChevronDown
                  className={`text-slate-400 flex-shrink-0 transition-transform ${openIndex === index ? 'rotate-180' : ''}`}
                  size={20}
                />
              </button>

              {openIndex === index && (
                <div className="px-6 pb-6">
                  <p className="text-slate-600 leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
