import { Check, X, Quote } from 'lucide-react';
import { Card } from "@/components/ui/card";
import { motion } from 'framer-motion';

export default function ProblemSolverBar() {
  const comparisonData = [
    { feature: "Cost", diy: "$0 - $200", virdix: "$349", attorney: "$5,000+" },
    { feature: "Time investment", diy: "15-30 hours of confusion", virdix: "30-45 minutes guided", attorney: "Weeks of waiting" },
    { feature: "Acceptance rate", diy: "High rejection rate", virdix: "95% acceptance rate", attorney: "High acceptance rate" },
    { feature: "Expertise", diy: "Stressful guesswork", virdix: "AI-powered guidance", attorney: "Professional expertise" },
    { feature: "Legal review", diy: "No legal review", virdix: "Court-tested templates", attorney: "Full legal review" },
  ];

  const additionalFeatures = [
    { feature: "Complex legal language", diy: false, virdix: true, virdixLabel: "Plain English", attorney: false, attorneyLabel: "Legal jargon" },
    { feature: "Support", diy: false, diyLabel: "You're on your own", virdix: true, virdixLabel: "Step-by-step guidance", attorney: false, attorneyLabel: "Limited communication" },
  ];

  return (
    <section 
      className="py-20 md:py-32 px-6 md:px-20 bg-gradient-to-b from-slate-50 via-blue-50/30 to-background"
    >
      <div className="max-w-[1280px] mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-foreground leading-tight">
            Don't go alone. Don't overpay.
          </h2>
        </div>

        {/* Comparison Table */}
        <div className="max-w-6xl mx-auto mb-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
            {/* DIY Column */}
            <motion.div 
              className="bg-white dark:bg-slate-900 rounded-2xl p-6 md:p-8 border border-gray-200 dark:border-gray-800 shadow-lg hover-elevate" 
              data-testid="comparison-diy"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0 }}
            >
              <h3 className="text-2xl font-bold text-foreground mb-6 text-center mt-2">DIY with forms</h3>
              <div className="space-y-4">
                {comparisonData.map((item, index) => (
                  <div key={index} className="py-3 border-b border-slate-100 dark:border-slate-800 last:border-0">
                    <div className="text-xs uppercase text-muted-foreground mb-1 font-semibold">{item.feature}</div>
                    <div className="text-sm text-foreground">{item.diy}</div>
                  </div>
                ))}
                {additionalFeatures.map((item, index) => (
                  <div key={`add-${index}`} className="py-3 border-b border-slate-100 dark:border-slate-800 last:border-0">
                    <div className="flex items-center gap-2">
                      <X className="w-5 h-5 text-red-500 flex-shrink-0" />
                      <span className="text-sm text-foreground">{item.diyLabel || item.feature}</span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Virdix Column - Highlighted */}
            <motion.div 
              className="bg-white dark:bg-slate-900 rounded-2xl p-6 md:p-8 border-2 border-blue-500 dark:border-blue-600 relative shadow-lg hover-elevate"
              data-testid="comparison-virdix"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div 
                className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 inline-flex items-center justify-center px-6 py-2 rounded-full text-sm font-bold text-white shadow-lg"
                style={{ background: 'linear-gradient(to right, #FFC850, #FAAE1A)' }}
                data-testid="badge-best-value"
              >
                BEST VALUE
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-6 text-center">Virdix</h3>
              <div className="space-y-4">
                {comparisonData.map((item, index) => (
                  <div key={index} className="py-3 border-b border-slate-100 dark:border-slate-800 last:border-0">
                    <div className="text-xs uppercase text-muted-foreground mb-1 font-semibold">{item.feature}</div>
                    <div className="text-sm font-semibold text-foreground">{item.virdix}</div>
                  </div>
                ))}
                {additionalFeatures.filter(item => item.virdix === true).map((item, index) => (
                  <div key={`add-${index}`} className="py-3 border-b border-slate-100 dark:border-slate-800 last:border-0">
                    <div className="flex items-center gap-2">
                      <Check className="w-5 h-5 text-green-600 flex-shrink-0" />
                      <span className="text-sm font-semibold text-foreground">{item.virdixLabel}</span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Attorney Column */}
            <motion.div 
              className="bg-white dark:bg-slate-900 rounded-2xl p-6 md:p-8 border border-gray-200 dark:border-gray-800 shadow-lg hover-elevate" 
              data-testid="comparison-attorney"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <h3 className="text-2xl font-bold text-foreground mb-6 text-center mt-2">Hire an attorney</h3>
              <div className="space-y-4">
                {comparisonData.map((item, index) => (
                  <div key={index} className="py-3 border-b border-slate-100 dark:border-slate-800 last:border-0">
                    <div className="text-xs uppercase text-muted-foreground mb-1 font-semibold">{item.feature}</div>
                    <div className="text-sm text-foreground">{item.attorney}</div>
                  </div>
                ))}
                {additionalFeatures.map((item, index) => (
                  <div key={`add-${index}`} className="py-3 border-b border-slate-100 dark:border-slate-800 last:border-0">
                    <div className="flex items-center gap-2">
                      <X className="w-5 h-5 text-red-500 flex-shrink-0" />
                      <span className="text-sm text-foreground">{item.attorneyLabel || item.feature}</span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Customer Quote */}
        <Card className="max-w-4xl mx-auto p-8 md:p-10 bg-white dark:bg-slate-900 border border-gray-200 dark:border-gray-800 shadow-lg" data-testid="customer-quote">
          <div className="flex flex-col items-center text-center">
            <Quote className="w-12 h-12 text-blue-500 mb-6" />
            <blockquote className="text-xl md:text-2xl text-foreground mb-6 leading-relaxed italic">
              "I tried filling out the forms myself and got rejected twice. Virdix got it right the first time—and saved me $4,000."
            </blockquote>
            <cite className="text-base text-muted-foreground font-semibold not-italic">
              — Jennifer M., Sacramento County
            </cite>
          </div>
        </Card>
      </div>
    </section>
  );
}
