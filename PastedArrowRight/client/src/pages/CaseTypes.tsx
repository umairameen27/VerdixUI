import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Users, DollarSign, Heart, Calendar, FileText, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const caseTypes = [
  {
    icon: Users,
    title: "Child Custody",
    description: "Establish or modify custody arrangements that serve your children's best interests.",
    details: [
      "Legal and physical custody determinations",
      "Joint vs. sole custody arrangements",
      "Custody modifications and relocation requests",
      "Grandparent custody petitions"
    ],
    color: "blue"
  },
  {
    icon: Calendar,
    title: "Parenting Time & Visitation",
    description: "Create clear schedules that work for your family and provide stability for your children.",
    details: [
      "Standard parenting time schedules",
      "Holiday and vacation schedules",
      "Supervised visitation arrangements",
      "Long-distance parenting plans"
    ],
    color: "purple"
  },
  {
    icon: DollarSign,
    title: "Child Support",
    description: "Calculate and establish fair child support based on your state's guidelines.",
    details: [
      "Initial child support orders",
      "Support modification requests",
      "Income withholding orders",
      "Arrears and enforcement"
    ],
    color: "green"
  },
  {
    icon: Heart,
    title: "Spousal Support",
    description: "Request or respond to spousal support matters with proper documentation.",
    details: [
      "Temporary support orders",
      "Permanent alimony determinations",
      "Support modification petitions",
      "Termination of support"
    ],
    color: "rose"
  }
];

export default function CaseTypes() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="py-20 bg-stone-50 dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-3xl lg:text-5xl font-bold text-foreground mb-6">
              We Handle All Family Court Cases
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Professional documents for every family law matter, customized to your state's requirements.
            </p>
          </div>
        </div>
      </section>

      {/* Main Case Types */}
      <section className="py-20 bg-white dark:bg-slate-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-16">
            {caseTypes.map((caseType, index) => {
              const Icon = caseType.icon;
              return (
                <div 
                  key={caseType.title}
                  className={`grid md:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'md:flex-row-reverse' : ''}`}
                >
                  <div className={index % 2 === 1 ? 'md:order-2' : ''}>
                    <div className={`inline-flex items-center justify-center w-14 h-14 bg-accent rounded-xl mb-4`}>
                      <Icon className={`w-7 h-7 text-primary`} />
                    </div>
                    <h2 className="text-3xl lg:text-5xl font-bold text-foreground mb-4">
                      {caseType.title}
                    </h2>
                    <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                      {caseType.description}
                    </p>
                    <Button 
                      data-testid={`button-start-${caseType.title.toLowerCase().replace(/\s+/g, '-')}`}
                    >
                      Start Your Case
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                  <div className={index % 2 === 1 ? 'md:order-1' : ''}>
                    <div className="bg-card p-8 rounded-2xl border shadow-lg">
                      <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                        <FileText className="w-5 h-5 text-primary" />
                        We Handle:
                      </h3>
                      <ul className="space-y-3">
                        {caseType.details.map((detail) => (
                          <li key={detail} className="flex items-start gap-3">
                            <ArrowRight className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                            <span className="text-muted-foreground">{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Comprehensive Coverage */}
      <section className="py-20 bg-stone-50 dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl lg:text-5xl font-bold text-foreground mb-6">
              Complete Document Packages
            </h2>
            <p className="text-lg text-muted-foreground">
              Each case type includes all the forms and documents you need, customized for your state and situation.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-card p-8 rounded-xl border">
              <h3 className="text-xl font-semibold text-foreground mb-4">Core Documents</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>• Petitions and complaints</li>
                <li>• Summons and service forms</li>
                <li>• Financial affidavits</li>
                <li>• Parenting plans</li>
              </ul>
            </div>
            <div className="bg-card p-8 rounded-xl border">
              <h3 className="text-xl font-semibold text-foreground mb-4">Supporting Forms</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>• Income verification forms</li>
                <li>• Child support worksheets</li>
                <li>• Property declarations</li>
                <li>• Notices and certificates</li>
              </ul>
            </div>
            <div className="bg-card p-8 rounded-xl border">
              <h3 className="text-xl font-semibold text-foreground mb-4">Filing Instructions</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>• Step-by-step filing guide</li>
                <li>• Court location information</li>
                <li>• Fee schedules and waivers</li>
                <li>• What to expect next</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white dark:bg-slate-900/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-5xl font-bold text-foreground mb-6">
            Not Sure Which Case Type You Need?
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Our system will help you determine exactly which documents you need based on your situation.
          </p>
          <Button 
            data-testid="button-get-started"
            size="lg"
          >
            Get Started Now
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
}
