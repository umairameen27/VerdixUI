import { FileText, Shield, Clock, DollarSign, LucideIcon } from 'lucide-react';
import { Card } from "@/components/ui/card";

interface Feature {
  icon: LucideIcon;
  title: string;
  description: string;
}

const features: Feature[] = [
  {
    icon: FileText,
    title: "Court-Ready Documents",
    description: "Generate professionally formatted declarations and forms that meet court requirements."
  },
  {
    icon: Shield,
    title: "Step-by-Step Guidance",
    description: "Answer simple questions in plain English. We handle the legal complexity."
  },
  {
    icon: Clock,
    title: "Save Months of Time",
    description: "Complete what takes lawyers weeks in just 20-30 minutes."
  },
  {
    icon: DollarSign,
    title: "Affordable for Everyone",
    description: "Access professional-quality legal help for a fraction of attorney costs."
  }
];

export default function FeaturesSection() {
  return (
    <section className="py-20 bg-background" id="how-it-works">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Why Families Choose Virdix
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Professional legal document preparation made simple, affordable, and accessible for everyone.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card 
                key={index} 
                className="p-6 hover-elevate transition-shadow"
                data-testid={`feature-card-${index}`}
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Icon className="text-primary" size={24} />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground text-sm">
                  {feature.description}
                </p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
