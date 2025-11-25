import { Button } from "@/components/ui/button";
import { CheckCircle } from "lucide-react";
import parentImage from '@assets/Stressed-lawyer-with-head-bowe-flop-600x400-1_1763055082264.jpg';
import courtroomImage from '@assets/generated_images/Professional_courtroom_interior_c77cf3d1.png';
import aiChecklistImage from '@assets/generated_images/Clean_checklist_document_icon_a843d231.png';

export default function ContestedCasesSection() {
  return (
    <section className="pt-6 pb-20 px-4 sm:px-6 lg:px-8 bg-stone-50 dark:bg-slate-950">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-8 items-stretch">
          {/* Left Column: Large Hero Image with Overlay Text */}
          <div className="relative rounded-lg overflow-hidden order-2 lg:order-1 flex flex-col">
            <img 
              src={courtroomImage}
              alt="Professional courtroom"
              className="absolute inset-0 w-full h-full object-cover"
              data-testid="img-courtroom"
            />
            <div className="absolute inset-0 bg-slate-900/70"></div>
            
            {/* Text Overlay - Top Left */}
            <div className="relative z-10 p-10">
              <h2 className="text-3xl lg:text-5xl font-bold text-white mb-4 leading-tight">
                Most custody cases are contested.
              </h2>
              <p className="text-lg text-white/90 mb-6 max-w-md">
                72% of families face disagreements. Most platforms abandon you at this point. Virdix was built for contested cases.
              </p>
              <Button 
                size="lg"
                className="font-semibold"
                data-testid="button-learn-more"
                onClick={() => window.location.href = 'https://virdix-backend-hayley51123.replit.app'}
              >
                Learn more
              </Button>
            </div>
          </div>

          {/* Right Column: Two Stacked Cards */}
          <div className="order-1 lg:order-2 space-y-6 flex flex-col">
            {/* Card 1: Product-style card with image on top */}
            <div className="bg-slate-50 dark:bg-slate-900 rounded-lg overflow-hidden p-6 border border-gray-200 dark:border-gray-800 shadow-md" data-testid="card-contested-problem">
              <div className="bg-white dark:bg-slate-800 rounded-lg overflow-hidden mb-4">
                <img 
                  src={parentImage}
                  alt="Parent dealing with custody documents"
                  className="w-full h-auto"
                  data-testid="img-parent-stressed"
                />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2" data-testid="heading-contested">
                You can't afford $15,000 in attorney fees. You also can't afford to lose.
              </h3>
              <p className="text-sm text-muted-foreground mb-4">
                90% of people representing themselves give up mid-process. Get professional-quality documents without the price tag.
              </p>
              <Button 
                variant="outline"
                size="sm"
                className="font-semibold"
                data-testid="button-get-help"
                onClick={() => window.location.href = 'https://virdix-backend-hayley51123.replit.app'}
              >
                Start now
              </Button>
            </div>

            {/* Card 2: AI Declaration Builder - TurboTax Checklist Style */}
            <div className="bg-slate-50 dark:bg-slate-900 rounded-lg p-6 border border-gray-200 dark:border-gray-800 shadow-md" data-testid="card-declaration-builder">
              <div className="flex items-start gap-6">
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-foreground mb-2" data-testid="heading-declaration">
                    AI Declaration Builder
                  </h3>
                  <p className="text-sm text-muted-foreground mb-3">
                    Turn your story into professional court documents. No legal degree required.
                  </p>
                  <button 
                    className="text-sm font-semibold text-primary hover:underline"
                    data-testid="button-start-declaration"
                    onClick={() => window.location.href = 'https://virdix-backend-hayley51123.replit.app'}
                  >
                    See how it works →
                  </button>
                </div>
                <img 
                  src={aiChecklistImage}
                  alt="AI Declaration Builder"
                  className="w-32 h-32 object-contain flex-shrink-0"
                  data-testid="img-ai-checklist"
                />
              </div>
            </div>
          </div>
        </div>

        {/* What's Included Card - Full Width Below */}
        <div className="mt-6">
          <div className="bg-slate-50 dark:bg-slate-900 rounded-lg p-6 border border-gray-200 dark:border-gray-800 shadow-md" data-testid="card-what-you-get">
            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
              <div className="flex-1">
                <h3 className="text-lg font-bold text-foreground mb-4">
                  What Virdix prepares for you:
                </h3>
                <div className="grid sm:grid-cols-2 gap-x-8 gap-y-3">
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <div className="text-sm font-semibold text-foreground">Complete court-ready declarations</div>
                      <div className="text-xs text-muted-foreground">Professionally formatted and organized</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <div className="text-sm font-semibold text-foreground">All required forms for your county</div>
                      <div className="text-xs text-muted-foreground">Custody, support, visitation—everything you need</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <div className="text-sm font-semibold text-foreground">Filing instructions step-by-step</div>
                      <div className="text-xs text-muted-foreground">Where to go, what to bring, how to serve</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <div className="text-sm font-semibold text-foreground">Unlimited revisions until filed</div>
                      <div className="text-xs text-muted-foreground">Update anytime during your access period</div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="text-right flex-shrink-0 lg:pt-8">
                <div className="text-2xl font-bold text-foreground">$349</div>
                <div className="text-xs text-muted-foreground">vs. $5,000+ attorney</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
