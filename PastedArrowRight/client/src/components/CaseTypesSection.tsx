import { Card } from "@/components/ui/card";
import { ChevronRight } from 'lucide-react';

interface CaseType {
  name: string;
  description: string;
}

const caseTypes: CaseType[] = [
  { name: "Custody & Visitation", description: "Create parenting plans and custody agreements" },
  { name: "Child Support", description: "Calculate and request appropriate support" },
  { name: "Divorce & Separation", description: "File dissolution or legal separation paperwork" },
  { name: "Restraining Orders", description: "Get protection from domestic violence" },
  { name: "Property Division", description: "Divide assets and debts fairly" },
  { name: "Modifications", description: "Update existing court orders" }
];

export default function CaseTypesSection() {
  return (
    <section className="py-20 bg-slate-50" id="case-types">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            We Support All Family Law Cases
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            From custody disputes to divorce filings, we help with every aspect of California family court.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {caseTypes.map((caseType, index) => (
            <Card 
              key={index} 
              className="p-6 hover-elevate active-elevate-2 cursor-pointer transition-all group"
              data-testid={`case-type-card-${index}`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    {caseType.name}
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    {caseType.description}
                  </p>
                </div>
                <ChevronRight className="text-muted-foreground flex-shrink-0 mt-1 group-hover:translate-x-1 transition-transform" size={20} />
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
