import Navigation from '@/components/Navigation';
import HeroSection from '@/components/HeroSection';
import ContestedCasesSection from '@/components/ContestedCasesSection';
import UniqueValueSection from '@/components/UniqueValueSection';
import HowItWorksSection from '@/components/HowItWorksSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import FAQSection from '@/components/FAQSection';
import CTASection from '@/components/CTASection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      {/* 1. We solve your problem (hero) */}
      <HeroSection />
      
      {/* 2. Your problem is common + secret sauce (declaration builder with TurboTax style) */}
      <ContestedCasesSection />
      
      {/* 3. Others can't help (differentiation) */}
      <UniqueValueSection />
      
      {/* 4. Here's how we help (how it works) */}
      <HowItWorksSection />
      
      {/* 5. Others succeeded with us (testimonials) */}
      <TestimonialsSection />
      
      {/* 6. Questions answered (FAQ) */}
      <FAQSection />
      
      {/* 7. Now start (final CTA) */}
      <CTASection />
      
      <Footer />
    </div>
  );
}
