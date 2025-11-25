import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";

const faqs = [
  {
    category: "Getting Started",
    questions: [
      {
        q: "How is Virdix different from just filling out blank court forms?",
        a: "Most DIY legal services just give you blank forms and make you figure out what to write. The hardest part isn't filling in blanks—it's knowing WHAT to say, HOW to say it, and how to organize your story so judges actually take it seriously. Virdix's AI asks you hundreds of specific questions about your situation, then organizes your answers into a professionally formatted declaration. We remove inflammatory language, structure information chronologically, and present your facts in the tone and format judges expect. You provide all the substance—we just organize and format it correctly. It's like having a legal assistant who knows exactly how declarations should look and sound."
      },
      {
        q: "What is Virdix and how does it work?",
        a: "Virdix is an online platform that helps you prepare professional family court documents without an attorney. You answer simple questions through our guided interview, and we generate state-specific, court-ready documents customized to your situation. The entire process takes 30-60 minutes."
      },
      {
        q: "Do I need a lawyer to use Virdix?",
        a: "No, Virdix is designed for people who want to represent themselves (called 'pro se' representation). Our system guides you through the process in plain English, no legal knowledge required. However, we cannot provide legal advice, so if you have complex legal questions, you should consult with an attorney."
      },
      {
        q: "Is Virdix available in my state?",
        a: "Yes! Virdix serves all 50 states. Our documents are customized to meet the specific requirements and formats used by family courts in your state and county."
      }
    ]
  },
  {
    category: "Documents & Process",
    questions: [
      {
        q: "What documents will I receive?",
        a: "You'll receive a complete package of all forms needed for your case type, including the main petition or motion, financial affidavits, service documents, and any supporting forms required by your state. We also provide detailed filing instructions specific to your county."
      },
      {
        q: "How long does it take to complete the questionnaire?",
        a: "Most people complete the questionnaire in 30-60 minutes. You can save your progress at any time and return later to finish. There's no time limit—work at your own pace."
      },
      {
        q: "Can I make changes to my documents after they're generated?",
        a: "Yes! Depending on your plan, you can access your documents for 30-365 days and make revisions as needed. Simply log into your account, update your answers, and generate new documents."
      },
      {
        q: "Are your documents accepted by courts?",
        a: "Yes. Our documents are based on official court forms and attorney-drafted templates. They meet all formatting and content requirements for family courts. Thousands of families have successfully filed Virdix documents across the country."
      }
    ]
  },
  {
    category: "Pricing & Payment",
    questions: [
      {
        q: "How much does Virdix cost?",
        a: "We offer three plans: Single Document ($99), Complete Case ($199 - most popular), and Annual Access ($299). All plans include state-specific forms, filing instructions, and support. See our pricing page for detailed comparisons."
      },
      {
        q: "Are there any hidden fees?",
        a: "No hidden fees ever. The price you see is what you pay. Note that court filing fees (paid directly to the court) are separate and vary by state and case type. We provide information about these fees in your documents."
      },
      {
        q: "Do you offer refunds?",
        a: "Yes, we offer a 30-day satisfaction guarantee. If you're not completely satisfied with your documents, contact us for a full refund—no questions asked."
      },
      {
        q: "Can I get a fee waiver for court costs?",
        a: "Court filing fees are separate from Virdix fees and are paid directly to the court. Most courts offer fee waivers for those who qualify based on income. We include fee waiver forms and instructions in your document package if available in your state."
      }
    ]
  },
  {
    category: "Legal Questions",
    questions: [
      {
        q: "Is Virdix a law firm?",
        a: "No, Virdix is a document preparation service, not a law firm. We provide the tools and templates to create legal documents, but we cannot give legal advice, represent you in court, or tell you what legal decisions to make."
      },
      {
        q: "What if I have legal questions about my case?",
        a: "While we can help you understand our forms and the document preparation process, we cannot provide legal advice. If you have questions about your legal rights, what you should ask for, or how to handle specific legal situations, please consult with a licensed attorney in your state."
      },
      {
        q: "Will someone represent me in court?",
        a: "No, Virdix provides document preparation only. If you need representation in court, you'll need to hire an attorney. However, many family court cases can be successfully handled without an attorney if you have proper documents—which is what we provide."
      }
    ]
  },
  {
    category: "Filing & Court Process",
    questions: [
      {
        q: "How do I file my documents with the court?",
        a: "We provide detailed, step-by-step filing instructions specific to your county. Generally, you'll print and sign your documents, make copies, and file them with your local family court. Some courts also accept electronic filing. Our instructions include addresses, hours, and everything you need to know."
      },
      {
        q: "What happens after I file?",
        a: "After filing, you'll need to serve the other party (deliver copies of the documents to them) according to your state's rules. Then there will be a court hearing where a judge will review your case. We provide information about what to expect throughout this process."
      },
      {
        q: "How long does the court process take?",
        a: "This varies by state, county, and case complexity. Simple uncontested cases might take 30-90 days, while contested cases can take 6-12 months or longer. Your court will provide specific timelines when you file."
      }
    ]
  },
  {
    category: "Support & Help",
    questions: [
      {
        q: "What kind of support do you provide?",
        a: "We offer email support for all customers (with response within 24 hours) and live chat during business hours. Our support team can help you understand our platform, answer questions about the forms, and guide you through the document preparation process."
      },
      {
        q: "What if I get stuck on a question?",
        a: "Each question in our interview includes helpful explanations and examples. You can also contact our support team for help understanding what information is needed. Additionally, you can save your progress and return later after gathering information."
      },
      {
        q: "Can you review my documents before I file?",
        a: "Our support team can help ensure you've completed all required fields and that your documents are formatted correctly. However, we cannot review your documents for legal accuracy or advise you on whether your requests are appropriate—that would constitute legal advice, which we cannot provide."
      }
    ]
  }
];

export default function FAQ() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="py-20 bg-stone-50 dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-3xl lg:text-5xl font-bold text-foreground mb-6">
              Frequently Asked Questions
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Find answers to common questions about Virdix, our documents, and the court filing process.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Sections */}
      <section className="py-20 bg-white dark:bg-slate-900/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-12">
            {faqs.map((section) => (
              <div key={section.category}>
                <h2 className="text-2xl font-bold text-foreground mb-6">
                  {section.category}
                </h2>
                <Accordion type="single" collapsible className="space-y-4">
                  {section.questions.map((faq, index) => (
                    <AccordionItem
                      key={index}
                      value={`${section.category}-${index}`}
                      className="bg-card border rounded-lg px-6"
                    >
                      <AccordionTrigger 
                        data-testid={`accordion-${section.category.toLowerCase().replace(/\s+/g, '-')}-${index}`}
                        className="text-left font-semibold text-foreground hover:text-primary"
                      >
                        {faq.q}
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-foreground leading-relaxed pt-2">
                        {faq.a}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Still Have Questions */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Still Have Questions?
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Our support team is here to help. Contact us and we'll get back to you within 24 hours.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              asChild
              data-testid="link-contact-us"
            >
              <a href="/contact">
                Contact Us
              </a>
            </Button>
            <Button
              asChild
              variant="secondary"
              data-testid="link-email-support"
            >
              <a href="mailto:support@virdix.com">
                Email Support
              </a>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
