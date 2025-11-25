import { Card } from "@/components/ui/card";
import { Star } from 'lucide-react';

interface Testimonial {
  name: string;
  location: string;
  text: string;
  case: string;
}

const testimonials: Testimonial[] = [
  {
    name: "Sarah M.",
    location: "Orange County, CA",
    text: "I couldn't afford a $5,000 retainer. Virdix helped me prepare my custody papers for a fraction of the cost. The judge accepted everything I filed.",
    case: "Custody Case"
  },
  {
    name: "Michael T.",
    location: "Los Angeles, CA",
    text: "As a dad fighting for custody, I felt lost. Virdix walked me through every step. I got 50/50 custody of my daughters.",
    case: "Joint Custody"
  }
];

export default function TestimonialsSection() {
  return (
    <section className="py-20 bg-white dark:bg-slate-900/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-5xl font-bold text-foreground mb-4">
            Real Stories From Real Families
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Thousands of parents have successfully represented themselves with Virdix.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <Card 
              key={index} 
              className="p-8 bg-stone-50 dark:bg-slate-900 border border-stone-200 dark:border-gray-800 shadow-md rounded-lg"
              data-testid={`testimonial-card-${index}`}
            >
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              
              <p className="text-foreground mb-6 leading-relaxed">
                "{testimonial.text}"
              </p>
              
              <div className="bg-blue-50/60 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800 rounded-md px-4 py-3">
                <div className="font-semibold text-foreground">{testimonial.name}</div>
                <div className="text-sm text-muted-foreground">{testimonial.location}</div>
                <div className="text-sm text-primary mt-1 font-medium">{testimonial.case}</div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
