import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ProblemSolverBar from "@/components/ProblemSolverBar";
import { Check, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const plans = [
  {
    name: "Single Document",
    price: "99",
    description: "Perfect for simple cases with one primary issue",
    features: [
      "1 document package (custody, support, or visitation)",
      "State-specific forms and instructions",
      "Email support",
      "30-day access to documents",
      "Filing instructions included"
    ],
    cta: "Get Started",
    popular: false
  },
  {
    name: "Complete Case",
    price: "199",
    description: "Most popular - everything you need for your entire case",
    features: [
      "All document packages (custody, support, visitation)",
      "State-specific forms and instructions",
      "Priority email support",
      "90-day access to documents",
      "Filing instructions included",
      "Modification support for 1 year",
      "Document revision assistance"
    ],
    cta: "Get Started",
    popular: true
  },
  {
    name: "Annual Access",
    price: "299",
    description: "Best value for ongoing modifications and updates",
    features: [
      "Unlimited document packages",
      "All current and future case types",
      "Priority phone & email support",
      "1-year access to all documents",
      "Filing instructions included",
      "Unlimited modifications",
      "Document revision assistance",
      "Early access to new features"
    ],
    cta: "Get Started",
    popular: false
  }
];

export default function Pricing() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="py-20 bg-stone-50 dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-3xl lg:text-5xl font-bold text-foreground mb-6">
              Affordable Legal Documents
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Professional quality at a fraction of attorney costs. No hidden fees, no surprises.
            </p>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-20 bg-white dark:bg-slate-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`relative bg-card rounded-2xl border-2 ${
                  plan.popular ? 'border-primary shadow-xl' : 'border'
                } p-8`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="bg-primary text-white px-4 py-1 rounded-full text-sm font-semibold">
                      Most Popular
                    </span>
                  </div>
                )}
                
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-foreground mb-2">{plan.name}</h3>
                  <p className="text-muted-foreground mb-4">{plan.description}</p>
                  <div className="flex items-baseline justify-center gap-1">
                    <span className="text-5xl font-bold text-foreground">${plan.price}</span>
                  </div>
                </div>

                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  data-testid={`button-select-${plan.name.toLowerCase().replace(/\s+/g, '-')}`}
                  className="w-full"
                  variant={plan.popular ? 'default' : 'secondary'}
                >
                  {plan.cta}
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Don't Go Alone. Don't Overpay - Comparison Table */}
      <ProblemSolverBar />

      {/* Comparison */}
      <section className="py-20 bg-stone-50 dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-5xl font-bold text-foreground mb-4">
              Compare to Traditional Attorneys
            </h2>
            <p className="text-lg text-muted-foreground">
              Get the same quality documents at a fraction of the cost
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-card p-8 rounded-xl border">
              <h3 className="text-xl font-semibold text-foreground mb-4">Traditional Attorney</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Initial consultation</span>
                  <span className="font-semibold text-foreground">$250-500</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Document preparation</span>
                  <span className="font-semibold text-foreground">$2,000-5,000</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Court appearances</span>
                  <span className="font-semibold text-foreground">$3,000-10,000</span>
                </div>
                <div className="border-t-2 border pt-3 mt-3">
                  <div className="flex justify-between items-center">
                    <span className="font-semibold text-foreground">Total Cost</span>
                    <span className="text-2xl font-bold text-foreground">$5,250+</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-accent/50 p-8 rounded-xl border-2 border-primary">
              <h3 className="text-xl font-semibold text-foreground mb-4">Virdix</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Guided interview</span>
                  <span className="font-semibold text-foreground">Included</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">All documents</span>
                  <span className="font-semibold text-foreground">Included</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Filing instructions</span>
                  <span className="font-semibold text-foreground">Included</span>
                </div>
                <div className="border-t-2 border-primary pt-3 mt-3">
                  <div className="flex justify-between items-center">
                    <span className="font-semibold text-foreground">Total Cost</span>
                    <span className="text-2xl font-bold text-primary">$99-299</span>
                  </div>
                </div>
              </div>
              <div className="mt-4 p-3 bg-card rounded-lg">
                <p className="text-sm text-center font-semibold text-primary">
                  Save over 95% compared to hiring an attorney
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Money Back Guarantee */}
      <section className="py-20 bg-white dark:bg-slate-900/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-stone-50 dark:bg-slate-900 p-12 rounded-lg border-2 border-primary shadow-md">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              100% Satisfaction Guarantee
            </h2>
            <p className="text-lg text-muted-foreground mb-6">
              If you're not completely satisfied with your documents, we'll refund your purchase within 30 days—no questions asked.
            </p>
            <Button 
              data-testid="button-get-started-guarantee"
              size="lg"
            >
              Get Started Risk-Free
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
