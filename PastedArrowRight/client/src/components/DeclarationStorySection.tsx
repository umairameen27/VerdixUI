import { ArrowRight, CheckCircle } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { motion } from 'framer-motion';
import professionalDocImage from '@assets/generated_images/Professional_court_declaration_document_136ea355.png';

export default function DeclarationStorySection() {
  return (
    <section className="pt-8 md:pt-12 pb-12 md:pb-16 px-6 md:px-8 bg-gradient-to-b from-background to-slate-50 dark:to-slate-900/30">
      <div className="max-w-7xl mx-auto">
        {/* The Result */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="bg-white dark:bg-slate-900 rounded-2xl p-8 md:p-12 border border-gray-200 dark:border-gray-800 shadow-lg hover-elevate"
          data-testid="card-declaration"
        >
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            <div>
              <h3 className="text-xl md:text-2xl font-bold text-foreground mb-4 leading-tight">
                The Difference? A Declaration Courts Actually Read
              </h3>
              <p className="text-base text-muted-foreground mb-8 leading-relaxed">
                Our AI doesn't just format your words—it transforms them into the professional, chronological, fact-based narrative judges expect to see.
              </p>
              <div className="space-y-5 mb-8">
                <div className="flex items-start gap-4">
                  <div className="w-5 h-5 rounded-full bg-blue-100 dark:bg-blue-900/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <CheckCircle className="text-blue-600 dark:text-blue-400" size={14} strokeWidth={2} />
                  </div>
                  <span className="text-base text-foreground leading-relaxed">Removes emotional language</span>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-5 h-5 rounded-full bg-blue-100 dark:bg-blue-900/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <CheckCircle className="text-blue-600 dark:text-blue-400" size={14} strokeWidth={2} />
                  </div>
                  <span className="text-base text-foreground leading-relaxed">Adds specific dates and times</span>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-5 h-5 rounded-full bg-blue-100 dark:bg-blue-900/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <CheckCircle className="text-blue-600 dark:text-blue-400" size={14} strokeWidth={2} />
                  </div>
                  <span className="text-base text-foreground leading-relaxed">Organizes events chronologically</span>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-5 h-5 rounded-full bg-blue-100 dark:bg-blue-900/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <CheckCircle className="text-blue-600 dark:text-blue-400" size={14} strokeWidth={2} />
                  </div>
                  <span className="text-base text-foreground leading-relaxed">Formats to court standards</span>
                </div>
              </div>
              <Button 
                size="lg" 
                className="font-semibold shadow-lg w-full sm:w-auto"
                data-testid="button-start-declaration-story"
                onClick={() => window.location.href = 'https://virdix-backend-hayley51123.replit.app'}
              >
                Build My Declaration Now
                <ArrowRight size={20} className="ml-2" />
              </Button>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-lg border border-gray-200 dark:border-gray-700">
              <img 
                src={professionalDocImage} 
                alt="Professional court-ready declaration created by Virdix"
                className="w-full h-full object-cover"
                data-testid="img-professional-doc"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
