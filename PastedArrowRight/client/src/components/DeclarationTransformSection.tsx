import { ArrowRight, Sparkles, FileText, CheckCircle, AlertCircle } from 'lucide-react';
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from 'framer-motion';

export default function DeclarationTransformSection() {
  const userInput = `My ex keeps showing up late to pick up our daughter and it's SO frustrating!!! Last week he was 45 minutes late AGAIN and she was crying. He never follows the schedule and always has some excuse. This has been going on for months and I'm sick of it. He thinks he can just do whatever he wants!`;

  const professionalOutput = `The respondent has demonstrated a pattern of tardiness during scheduled custody exchanges over the past four months. On March 15, 2024, the respondent arrived 45 minutes past the agreed exchange time, causing distress to the minor child. Similar delays have occurred on February 8, 2024 (30 minutes late), February 22, 2024 (40 minutes late), and March 1, 2024 (35 minutes late). These repeated delays disrupt the minor's routine and create uncertainty regarding custody arrangements.`;

  return (
    <section className="py-20 md:py-24 px-6 md:px-8 bg-gradient-to-b from-background via-slate-50/50 dark:via-slate-900/30 to-background">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 px-4 py-2 rounded-full text-sm font-semibold mb-4" data-testid="badge-transform">
            <Sparkles size={16} />
            Our Secret Sauce
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 leading-tight" data-testid="text-transform-title">
            We translate emotional language into factual, courtroom-appropriate statements
          </h2>
          <p className="text-xl text-muted-foreground" data-testid="text-transform-subtitle">
            Watch how Virdix organizes your story
          </p>
        </div>

        {/* Visual Demonstration */}
        <div className="space-y-8 mb-12">
          {/* Step 1: User Input */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <div className="flex items-center justify-center w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 font-bold" data-testid="step-1">
                1
              </div>
              <h3 className="text-lg font-semibold text-foreground">Sarah answers in her own words</h3>
            </div>
            <Card className="p-6 bg-red-50 dark:bg-red-950/30 border-2 border-red-200 dark:border-red-900/50" data-testid="card-user-input">
              <div className="flex flex-wrap items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-red-100 dark:bg-red-900/40 flex items-center justify-center flex-shrink-0">
                  <AlertCircle className="text-red-600 dark:text-red-400" size={20} />
                </div>
                <div className="flex-1">
                  <p className="text-base text-foreground leading-relaxed italic">
                    "{userInput}"
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <span className="text-xs px-2 py-1 bg-red-200 dark:bg-red-900/50 text-red-800 dark:text-red-300 rounded-full">Emotional language</span>
                    <span className="text-xs px-2 py-1 bg-red-200 dark:bg-red-900/50 text-red-800 dark:text-red-300 rounded-full">No dates</span>
                    <span className="text-xs px-2 py-1 bg-red-200 dark:bg-red-900/50 text-red-800 dark:text-red-300 rounded-full">Unstructured</span>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Arrow/Transformation */}
          <motion.div
            className="flex justify-center"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="flex flex-col items-center gap-2" data-testid="transform-indicator">
              <div className="bg-blue-500 dark:bg-blue-600 text-white p-4 rounded-full">
                <Sparkles size={24} />
              </div>
              <ArrowRight size={32} className="text-blue-500 dark:text-blue-400 rotate-90" />
              <p className="text-sm font-semibold text-blue-700 dark:text-blue-300">Virdix AI organizing...</p>
            </div>
          </motion.div>

          {/* Step 2: Professional Output */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <div className="flex items-center justify-center w-10 h-10 rounded-full bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 font-bold" data-testid="step-2">
                2
              </div>
              <h3 className="text-lg font-semibold text-foreground">Virdix transforms it into a professional declaration</h3>
            </div>
            <Card className="p-6 bg-green-50 dark:bg-green-950/30 border-2 border-green-400 dark:border-green-900/50 shadow-lg" data-testid="card-professional-output">
              <div className="flex flex-wrap items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-green-100 dark:bg-green-900/40 flex items-center justify-center flex-shrink-0">
                  <FileText className="text-green-700 dark:text-green-400" size={20} />
                </div>
                <div className="flex-1">
                  <div className="text-xs uppercase text-green-700 dark:text-green-300 font-bold mb-2 flex flex-wrap items-center gap-2">
                    <CheckCircle size={14} />
                    Court-Ready Declaration
                  </div>
                  <p className="text-base text-foreground leading-relaxed font-serif">
                    {professionalOutput}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <span className="text-xs px-2 py-1 bg-green-200 dark:bg-green-900/50 text-green-800 dark:text-green-300 rounded-full">✓ Factual language</span>
                    <span className="text-xs px-2 py-1 bg-green-200 dark:bg-green-900/50 text-green-800 dark:text-green-300 rounded-full">✓ Specific dates</span>
                    <span className="text-xs px-2 py-1 bg-green-200 dark:bg-green-900/50 text-green-800 dark:text-green-300 rounded-full">✓ Chronological</span>
                    <span className="text-xs px-2 py-1 bg-green-200 dark:bg-green-900/50 text-green-800 dark:text-green-300 rounded-full">✓ Professional tone</span>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>

        {/* Explanation */}
        <motion.div
          className="bg-blue-50 dark:bg-blue-950/30 border-l-4 border-blue-500 dark:border-blue-600 p-6 md:p-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.6 }}
          data-testid="explanation-box"
        >
          <p className="text-lg text-foreground leading-relaxed">
            <strong className="text-blue-700 dark:text-blue-300">Here's the difference:</strong> Sarah doesn't need to know legal terminology—she just tells her story honestly. Virdix organizes her answers, removes emotional language, and formats everything into a professional declaration. The hardest part isn't filling in blanks—it's knowing WHAT to say, HOW to say it, and how to organize your story so judges actually take it seriously.
          </p>
        </motion.div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Button 
            size="lg" 
            className="font-semibold text-lg shadow-lg"
            data-testid="button-start-transform"
            onClick={() => window.location.href = 'https://virdix-backend-hayley51123.replit.app'}
          >
            Start Your Declaration
            <ArrowRight size={20} className="ml-2" />
          </Button>
        </div>
      </div>
    </section>
  );
}
