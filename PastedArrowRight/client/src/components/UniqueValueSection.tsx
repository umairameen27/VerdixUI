import { Shield, AlertTriangle, CheckCircle, ArrowRight, Sparkles, X } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { motion } from 'framer-motion';
import virdixFullLogo from '@assets/Virdix-LOGO-final copy_1762993993442.png';

export default function UniqueValueSection() {
  return (
    <section className="py-20 px-6 md:px-8 bg-white dark:bg-slate-900/30">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-16">
          <div 
            className="inline-flex flex-wrap items-center gap-2 px-5 py-2 rounded-full text-sm font-semibold mb-6 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400" 
            data-testid="badge-unique"
          >
            <Sparkles size={16} />
            Why Virdix is Different
          </div>
          <h2 className="text-3xl lg:text-5xl font-bold text-foreground mb-6 leading-tight" data-testid="text-unique-title">
            The Only Platform Built for Real Family Court
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-4xl leading-relaxed">
            Other platforms only help with simple, uncontested filings. Virdix handles the contested, high-conflict cases that actually need help.
          </p>
        </div>

        {/* Comparison Grid */}
        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          {/* Other Platforms */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <Card className="p-8 md:p-10 h-full bg-stone-50 dark:bg-slate-900 border border-stone-200 dark:border-gray-800 shadow-md hover-elevate rounded-lg" data-testid="card-other-platforms">
              <div className="text-center mb-8">
                <div className="w-14 h-14 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center mx-auto mb-4">
                  <AlertTriangle className="text-gray-600 dark:text-gray-400" size={28} strokeWidth={1.5} />
                </div>
                <h3 className="text-xl md:text-2xl font-bold text-foreground">Other Platforms</h3>
              </div>

              <div className="space-y-5 mb-8">
                <div className="flex items-start gap-4">
                  <div className="w-5 h-5 rounded-full bg-red-100 dark:bg-red-900/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <X className="text-red-600 dark:text-red-400" size={14} strokeWidth={2} />
                  </div>
                  <p className="text-base text-foreground leading-relaxed">
                    <strong>Uncontested cases only</strong> — both parties must agree on everything
                  </p>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-5 h-5 rounded-full bg-red-100 dark:bg-red-900/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <X className="text-red-600 dark:text-red-400" size={14} strokeWidth={2} />
                  </div>
                  <p className="text-base text-foreground leading-relaxed">
                    <strong>No declaration help</strong> — just forms, no storytelling support
                  </p>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-5 h-5 rounded-full bg-red-100 dark:bg-red-900/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <X className="text-red-600 dark:text-red-400" size={14} strokeWidth={2} />
                  </div>
                  <p className="text-base text-foreground leading-relaxed">
                    <strong>Won't touch conflict</strong> — the moment there's disagreement, you need a lawyer
                  </p>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-5 h-5 rounded-full bg-red-100 dark:bg-red-900/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <X className="text-red-600 dark:text-red-400" size={14} strokeWidth={2} />
                  </div>
                  <p className="text-base text-foreground leading-relaxed">
                    <strong>Limited to simple divorces</strong> — no custody battles, no support disputes
                  </p>
                </div>
              </div>

              <div className="bg-white dark:bg-slate-800/50 p-6 rounded-lg border border-stone-200 dark:border-gray-700 text-center">
                <p className="text-sm text-muted-foreground mb-2">If your case has any conflict:</p>
                <p className="text-3xl font-bold text-foreground mb-1">$5,000 - $40,000</p>
                <p className="text-xs text-muted-foreground">Average attorney retainer</p>
              </div>
            </Card>
          </motion.div>

          {/* Virdix */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <Card 
              className="p-8 md:p-10 h-full bg-stone-50 dark:bg-slate-900 border-2 border-blue-500 dark:border-blue-600 shadow-md hover-elevate relative rounded-lg" 
              data-testid="card-virdix"
            >
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                <div className="bg-blue-600 text-white px-5 py-2 rounded-full text-xs font-bold shadow-sm">
                  RECOMMENDED
                </div>
              </div>
              
              <div className="text-center mb-8 mt-4">
                <div className="flex items-center justify-center mx-auto mb-4">
                  <img src={virdixFullLogo} alt="Virdix" className="h-10 w-auto object-contain" data-testid="img-virdix-logo" />
                </div>
              </div>

              <div className="space-y-5 mb-8">
                <div className="flex items-start gap-4">
                  <div className="w-5 h-5 rounded-full bg-green-100 dark:bg-green-900/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <CheckCircle className="text-green-600 dark:text-green-400" size={14} strokeWidth={2} />
                  </div>
                  <p className="text-base text-foreground leading-relaxed">
                    <strong>Uncontested AND contested cases</strong> — handles high-conflict situations
                  </p>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-5 h-5 rounded-full bg-green-100 dark:bg-green-900/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <CheckCircle className="text-green-600 dark:text-green-400" size={14} strokeWidth={2} />
                  </div>
                  <p className="text-base text-foreground leading-relaxed">
                    <strong>AI declaration builder</strong> — tells your story the way judges need to hear it
                  </p>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-5 h-5 rounded-full bg-green-100 dark:bg-green-900/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <CheckCircle className="text-green-600 dark:text-green-400" size={14} strokeWidth={2} />
                  </div>
                  <p className="text-base text-foreground leading-relaxed">
                    <strong>Built for disagreement</strong> — custody battles, support disputes, restraining orders
                  </p>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-5 h-5 rounded-full bg-green-100 dark:bg-green-900/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <CheckCircle className="text-green-600 dark:text-green-400" size={14} strokeWidth={2} />
                  </div>
                  <p className="text-base text-foreground leading-relaxed">
                    <strong>Complete case support</strong> — everything from initial filing through modifications
                  </p>
                </div>
              </div>

              <div className="bg-blue-50 dark:bg-blue-950/30 p-6 rounded-lg border border-blue-200 dark:border-blue-800 text-center">
                <p className="text-sm text-muted-foreground mb-2">Get the same results pro se:</p>
                <p className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-1">$349</p>
                <p className="text-xs text-muted-foreground">Save $4,651+ vs. attorney fees</p>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
