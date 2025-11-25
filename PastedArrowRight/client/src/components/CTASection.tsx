import { Button } from "@/components/ui/button";
import { ArrowRight } from 'lucide-react';

export default function CTASection() {
  return (
    <section className="py-20 bg-stone-50 dark:bg-slate-900/30" id="pricing">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl lg:text-5xl font-bold text-foreground mb-6">
          Ready to Get Started?
        </h2>
        <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
          Join thousands of families who have successfully prepared their court documents with Virdix. 
          Start your filing today and get court-ready documents in minutes.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button 
            size="lg"
            variant="default"
            className="font-semibold text-lg"
            data-testid="button-start-filing-cta"
            onClick={() => window.location.href = 'https://virdix-backend-hayley51123.replit.app'}
          >
            Start My Filing
            <ArrowRight size={20} className="ml-2" />
          </Button>
          <Button 
            size="lg" 
            variant="outline" 
            className="font-semibold text-lg"
            data-testid="button-learn-more"
            onClick={() => window.location.href = 'https://virdix-backend-hayley51123.replit.app'}
          >
            Learn More
          </Button>
        </div>
        <p className="text-sm text-muted-foreground mt-6">
          No credit card required to start. Pay only when you're ready to download your documents.
        </p>
      </div>
    </section>
  );
}
