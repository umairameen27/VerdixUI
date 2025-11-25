import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface FAQ {
  q: string;
  a: string;
}

const faqs: FAQ[] = [
  {
    q: "How is Virdix different from just filling out blank court forms?",
    a: "Most DIY legal services just give you blank forms and make you figure out what to write. The hardest part isn't filling in blanks—it's knowing WHAT to say, HOW to say it, and how to organize your story so judges actually take it seriously. Virdix's AI asks you hundreds of specific questions about your situation, then organizes your answers into a professionally formatted declaration. We remove inflammatory language, structure information chronologically, and present your facts in the tone and format judges expect. You provide all the substance—we just organize and format it correctly. It's like having a legal assistant who knows exactly how declarations should look and sound."
  },
  {
    q: "Is Virdix a replacement for an attorney?",
    a: "No. Virdix is a document preparation service that helps you represent yourself in family court. We don't provide legal advice or represent you in court. However, for straightforward cases, many people successfully represent themselves with properly prepared documents. We recommend consulting an attorney if your case is complex or contested."
  },
  {
    q: "How much does Virdix cost?",
    a: "Pricing varies by service. Most document preparation packages range from $99-$399, compared to $3,000-$10,000+ for attorney representation. We show exact pricing before you start, with no hidden fees."
  },
  {
    q: "Will the court accept documents prepared by Virdix?",
    a: "Yes. We use official court forms and follow legal formatting requirements for California courts. Our documents are accepted at the same rate as attorney-prepared documents. We've helped thousands of people successfully file their paperwork."
  },
  {
    q: "What if I make a mistake?",
    a: "Our guided interview process includes validation and error-checking. If you realize you made a mistake after filing, we can help you prepare corrected documents or amendments. Most courts allow corrections, especially when caught early."
  },
  {
    q: "How long does it take?",
    a: "Most people complete their questionnaire in 20-40 minutes. You can save your progress and come back anytime. Once complete, you'll have your documents immediately - ready to print, sign, and file."
  },
  {
    q: "What counties/states do you support?",
    a: "We currently support all 58 California counties with county-specific forms and filing instructions. We're actively expanding to additional states. Check back soon or contact us about your state."
  },
  {
    q: "What if my case is complicated?",
    a: "Virdix works well for most standard family law situations. If your case involves significant assets, complex custody disputes, domestic violence, or other complications, we recommend consulting with an attorney. We can still help you prepare initial documents to save attorney time and costs."
  },
  {
    q: "Is my information secure?",
    a: "Absolutely. We use bank-level encryption to protect your data. Your information is stored securely and never shared with third parties. You can delete your account and data at any time."
  }
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 bg-white dark:bg-slate-950" id="faq">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-5xl font-bold text-foreground mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-muted-foreground">
            Everything you need to know about using Virdix.
          </p>
        </div>
        
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-stone-50 dark:bg-slate-900 rounded-lg border border-stone-200 dark:border-gray-800 overflow-hidden shadow-md"
              data-testid={`faq-item-${index}`}
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-4 flex items-center justify-between hover-elevate transition-colors text-left"
                data-testid={`faq-question-${index}`}
              >
                <span className="font-semibold text-foreground pr-8">
                  {faq.q}
                </span>
                <ChevronDown
                  className={`text-muted-foreground flex-shrink-0 transition-transform ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                  size={20}
                />
              </button>
              
              {openIndex === index && (
                <div 
                  className="px-6 pb-4 text-muted-foreground leading-relaxed"
                  data-testid={`faq-answer-${index}`}
                >
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
