import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { FileText, MessageSquare, CheckCircle, Download, Shield, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function HowItWorks() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="py-20 bg-stone-50 dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-3xl lg:text-5xl font-bold text-foreground mb-6">
              Simple Process, Professional Results
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Get court-ready documents in three easy steps. No law degree required.
            </p>
          </div>
        </div>
      </section>

      {/* Main Process Steps */}
      <section className="py-20 bg-white dark:bg-slate-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-20">
            {/* Step 1 */}
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-flex items-center gap-2 bg-accent text-primary px-4 py-2 rounded-full font-semibold mb-4">
                  <span className="flex items-center justify-center w-6 h-6 bg-primary text-white rounded-full text-sm">1</span>
                  Step One
                </div>
                <h2 className="text-3xl lg:text-5xl font-bold text-foreground mb-6">
                  Answer Simple Questions
                </h2>
                <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                  Our intelligent interview system asks you plain-English questions about your situation. No legal jargon—just straightforward questions like "Where do your children currently live?" and "What parenting schedule would you prefer?"
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                    <span className="text-muted-foreground">Questions tailored to your state and case type</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                    <span className="text-muted-foreground">Helpful explanations and examples for every question</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                    <span className="text-muted-foreground">Save and return anytime—your progress is automatically saved</span>
                  </li>
                </ul>
              </div>
              <div className="bg-card p-8 rounded-2xl border shadow-lg">
                <div className="space-y-4">
                  <div className="p-4 bg-muted/30 rounded-lg border">
                    <p className="font-medium text-foreground mb-2">Where do your children currently live?</p>
                    <div className="text-sm text-muted-foreground">123 Main Street, City, State 12345</div>
                  </div>
                  <div className="p-4 bg-muted/30 rounded-lg border">
                    <p className="font-medium text-foreground mb-2">What is your relationship to the children?</p>
                    <div className="text-sm text-muted-foreground">Biological parent</div>
                  </div>
                  <div className="p-4 bg-accent/50 rounded-lg border-2 border-primary">
                    <p className="font-medium text-foreground mb-2">What parenting schedule would you prefer?</p>
                    <div className="text-sm text-primary">Currently answering...</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Step 2 */}
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="order-2 md:order-1 bg-card p-8 rounded-2xl border shadow-lg">
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-muted/30 rounded-lg">
                    <div className="flex items-center gap-3">
                      <FileText className="w-5 h-5 text-primary" />
                      <span className="font-medium text-foreground">Reviewing your information...</span>
                    </div>
                    <CheckCircle className="w-5 h-5 text-green-600" />
                  </div>
                  <div className="flex items-center justify-between p-4 bg-muted/30 rounded-lg">
                    <div className="flex items-center gap-3">
                      <FileText className="w-5 h-5 text-primary" />
                      <span className="font-medium text-foreground">Generating documents...</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
                      <div className="w-2 h-2 bg-primary rounded-full animate-pulse delay-75"></div>
                      <div className="w-2 h-2 bg-primary rounded-full animate-pulse delay-150"></div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-muted/30 rounded-lg opacity-50">
                    <div className="flex items-center gap-3">
                      <FileText className="w-5 h-5 text-muted-foreground" />
                      <span className="font-medium text-muted-foreground">Applying state-specific rules...</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="order-1 md:order-2">
                <div className="inline-flex items-center gap-2 bg-accent text-primary px-4 py-2 rounded-full font-semibold mb-4">
                  <span className="flex items-center justify-center w-6 h-6 bg-primary text-white rounded-full text-sm">2</span>
                  Step Two
                </div>
                <h2 className="text-3xl lg:text-5xl font-bold text-foreground mb-6">
                  We Generate Your Documents
                </h2>
                <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                  Our system takes your answers and automatically creates professional, court-ready documents tailored to your state's specific requirements and formats.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                    <span className="text-muted-foreground">Attorney-drafted templates ensure accuracy</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                    <span className="text-muted-foreground">State-specific formats and legal language</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                    <span className="text-muted-foreground">All required forms and supporting documents included</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Step 3 */}
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-flex items-center gap-2 bg-accent text-primary px-4 py-2 rounded-full font-semibold mb-4">
                  <span className="flex items-center justify-center w-6 h-6 bg-primary text-white rounded-full text-sm">3</span>
                  Step Three
                </div>
                <h2 className="text-3xl lg:text-5xl font-bold text-foreground mb-6">
                  File with Confidence
                </h2>
                <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                  Download your completed documents and follow our step-by-step filing instructions. We provide everything you need to successfully file with your local court.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                    <span className="text-muted-foreground">PDF documents ready to print and sign</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                    <span className="text-muted-foreground">Filing instructions specific to your county</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                    <span className="text-muted-foreground">Helpful tips for court procedures and next steps</span>
                  </li>
                </ul>
              </div>
              <div className="bg-card p-8 rounded-2xl border shadow-lg">
                <div className="space-y-4">
                  <div className="flex items-center gap-3 p-4 bg-green-50 rounded-lg border border-green-200">
                    <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-foreground">Documents ready!</p>
                      <p className="text-sm text-muted-foreground">3 forms generated</p>
                    </div>
                  </div>
                  <Button data-testid="button-download-documents" className="w-full">
                    <Download className="w-5 h-5 mr-2" />
                    Download All Documents
                  </Button>
                  <div className="p-4 bg-muted/30 rounded-lg">
                    <h4 className="font-medium text-foreground mb-2">Next Steps:</h4>
                    <ol className="text-sm text-muted-foreground space-y-1 list-decimal list-inside">
                      <li>Print and sign all documents</li>
                      <li>Make 3 copies of each form</li>
                      <li>File at your county courthouse</li>
                    </ol>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Additional Features */}
      <section className="py-20 bg-stone-50 dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl lg:text-5xl font-bold text-foreground mb-12 text-center">
            What Makes Virdix Different
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-card p-8 rounded-xl border">
              <Clock className="w-10 h-10 text-primary mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-3">Save Time</h3>
              <p className="text-muted-foreground">
                Complete in 30-60 minutes what would take weeks of research and courthouse visits.
              </p>
            </div>
            <div className="bg-card p-8 rounded-xl border">
              <Shield className="w-10 h-10 text-primary mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-3">Court-Approved</h3>
              <p className="text-muted-foreground">
                Our documents meet court requirements and are accepted by family courts nationwide.
              </p>
            </div>
            <div className="bg-card p-8 rounded-xl border">
              <MessageSquare className="w-10 h-10 text-primary mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-3">Expert Support</h3>
              <p className="text-muted-foreground">
                Get help from our knowledgeable support team whenever you need assistance.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
