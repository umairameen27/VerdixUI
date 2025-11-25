import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Users, Target, Heart, Shield } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="py-20 bg-stone-50 dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-3xl lg:text-5xl font-bold text-foreground mb-6">
              Making Legal Help Accessible
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Virdix was founded on a simple belief: families shouldn't need to choose between legal representation and financial stability when navigating family court.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-white dark:bg-slate-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-5xl font-bold text-foreground mb-6">
                Our Mission
              </h2>
              <p className="text-lg text-muted-foreground mb-4 leading-relaxed">
                We're on a mission to democratize access to the family court system. Every parent deserves professional-quality legal documents, regardless of their financial situation.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                By leveraging technology and legal expertise, we've created a platform that guides families through the complex process of preparing court documents—at a fraction of traditional legal costs.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-stone-50 dark:bg-slate-900 p-6 rounded-lg border border-stone-200 dark:border-gray-800 shadow-md">
                <Target className="w-8 h-8 text-primary mb-3" />
                <h3 className="font-semibold text-foreground mb-2">Our Goal</h3>
                <p className="text-sm text-muted-foreground">Empower families with accessible legal tools</p>
              </div>
              <div className="bg-stone-50 dark:bg-slate-900 p-6 rounded-lg border border-stone-200 dark:border-gray-800 shadow-md">
                <Heart className="w-8 h-8 text-primary mb-3" />
                <h3 className="font-semibold text-foreground mb-2">Our Values</h3>
                <p className="text-sm text-muted-foreground">Compassion, integrity, and excellence</p>
              </div>
              <div className="bg-stone-50 dark:bg-slate-900 p-6 rounded-lg border border-stone-200 dark:border-gray-800 shadow-md">
                <Shield className="w-8 h-8 text-primary mb-3" />
                <h3 className="font-semibold text-foreground mb-2">Our Promise</h3>
                <p className="text-sm text-muted-foreground">Professional quality, always affordable</p>
              </div>
              <div className="bg-stone-50 dark:bg-slate-900 p-6 rounded-lg border border-stone-200 dark:border-gray-800 shadow-md">
                <Users className="w-8 h-8 text-primary mb-3" />
                <h3 className="font-semibold text-foreground mb-2">Our Impact</h3>
                <p className="text-sm text-muted-foreground">50,000+ families helped nationwide</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-stone-50 dark:bg-slate-950">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl lg:text-5xl font-bold text-foreground mb-8 text-center">
            Our Story
          </h2>
          <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
            <p>
              Virdix was born from a personal experience. Our founder, navigating their own family court case, was shocked to discover that hiring an attorney would cost $5,000-15,000—money that simply wasn't available. Yet representing themselves meant struggling through complex legal forms and procedures designed for lawyers.
            </p>
            <p>
              After successfully preparing their own documents through weeks of research and courthouse visits, they realized thousands of families face this same impossible choice every day. There had to be a better way.
            </p>
            <p>
              Working with family law attorneys and document preparation specialists, we built a platform that captures their expertise in an intelligent, easy-to-use system. What once took weeks of research now takes less than an hour, with professional results that courts accept.
            </p>
            <p>
              Today, Virdix serves families across all 50 states, helping them navigate child custody, child support, spousal support, and visitation matters with confidence and dignity.
            </p>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white dark:bg-slate-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl lg:text-5xl font-bold text-foreground mb-12 text-center">
            Why Families Choose Virdix
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-accent rounded-full mb-4">
                <Shield className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">Attorney-Reviewed</h3>
              <p className="text-muted-foreground">
                Every document template is created and reviewed by licensed family law attorneys to ensure accuracy and compliance.
              </p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-accent rounded-full mb-4">
                <Users className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">State-Specific</h3>
              <p className="text-muted-foreground">
                Our platform is customized for the unique rules and requirements of family courts in all 50 states.
              </p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-accent rounded-full mb-4">
                <Heart className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">Support Included</h3>
              <p className="text-muted-foreground">
                Get help when you need it with our friendly support team, available via email and chat during business hours.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
