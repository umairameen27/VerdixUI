import { ArrowRight, CheckCircle, Star, Sparkles } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import parentChildImage from '@assets/generated_images/Confident_parent_with_child_at_courthouse_9dba23f4.png';

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-stone-50 dark:bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-8 lg:pt-20 lg:pb-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400 px-4 py-2 rounded-full text-sm font-semibold mb-6" data-testid="badge-announcement">
              <Sparkles size={16} />
              Now Available in All 58 California Counties
            </div>
            
            <h1 className="text-3xl lg:text-5xl font-bold text-foreground mb-6 leading-tight" data-testid="text-hero-title">
              Family court is hard. Virdix makes it simple.
            </h1>
            
            <p className="text-lg lg:text-xl text-muted-foreground mb-8 leading-relaxed" data-testid="text-hero-subheader">
              Navigate contested custody, support, and divorce cases without a $5,000 retainer.
            </p>

            {/* Mobile Image - shown only on mobile */}
            <div className="lg:hidden relative mb-8" data-testid="hero-image-container-mobile">
              <div className="rounded-lg overflow-hidden shadow-md">
                <img 
                  src={parentChildImage} 
                  alt="Confident parent with child at courthouse, ready to file with Virdix"
                  className="w-full h-auto"
                  data-testid="hero-parent-child-image-mobile"
                />
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <Button 
                size="lg"
                variant="default"
                className="font-semibold text-lg"
                data-testid="button-start-filing-hero"
                onClick={() => window.location.href = 'https://virdix-backend-hayley51123.replit.app'}
              >
                Start My Filing
                <ArrowRight size={20} className="ml-2" />
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="font-semibold text-lg"
                data-testid="button-watch-video"
                onClick={() => window.location.href = 'https://virdix-backend-hayley51123.replit.app'}
              >
                Watch How It Works
              </Button>
            </div>

            <div className="rounded-lg p-6 mb-6 bg-white dark:bg-slate-900 border border-stone-200 dark:border-gray-800 shadow-md" data-testid="pricing-comparison">
              <div className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-3">
                Typical Cost with Virdix
              </div>
              <div className="text-5xl font-bold text-foreground mb-4" data-testid="text-virdix-price">
                $349
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-base text-muted-foreground">vs. Average attorney:</span>
                <span className="text-2xl font-bold text-muted-foreground line-through">$5,000+</span>
                <span className="text-lg font-semibold text-green-600 dark:text-green-500" data-testid="text-savings">Save 96%</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6">
              <div className="flex items-center gap-2" data-testid="badge-trust">
                <CheckCircle size={18} className="text-green-600 flex-shrink-0" />
                <span className="!text-sm text-foreground font-medium">Built for parents. Approved by courts.</span>
              </div>
              <div className="flex items-center gap-1.5" data-testid="rating-stars">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} className="fill-yellow-400 text-yellow-400" />
                ))}
                <span className="!text-sm text-foreground font-medium ml-2">Trusted by 10,000+ families</span>
              </div>
            </div>
          </div>

          <div className="hidden lg:block relative" data-testid="hero-image-container">
            {/* Parent/Child Image - Desktop version */}
            <div className="rounded-lg overflow-hidden shadow-md">
              <img 
                src={parentChildImage} 
                alt="Confident parent with child at courthouse, ready to file with Virdix"
                className="w-full h-auto"
                data-testid="hero-parent-child-image"
              />
            </div>
            
            {/* Trust Badge */}
            <Card className="absolute -bottom-6 -right-6 shadow-md p-4 bg-white dark:bg-slate-900 border border-gray-100 dark:border-gray-800" data-testid="hero-trust-badge">
              <div className="flex items-center gap-1.5 mb-2">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={20} className="fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-sm text-foreground font-semibold">Trusted by 10,000+ families</p>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
