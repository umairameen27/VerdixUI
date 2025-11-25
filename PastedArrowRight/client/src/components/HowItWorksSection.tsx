import { useState } from 'react';
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { FileText, CheckCircle, Download, Sparkles } from 'lucide-react';

interface Step {
  number: string;
  title: string;
  description: string;
}

const steps: Step[] = [
  {
    number: "01",
    title: "Answer Simple Questions",
    description: "Our intelligent interview system asks you plain-English questions about your situation. No legal jargon—just straightforward questions tailored to your case."
  },
  {
    number: "02",
    title: "Write Your Declaration",
    description: "Our AI-powered assistant helps you craft a compelling declaration with timeline organization, ensuring your story is told clearly and effectively."
  },
  {
    number: "03",
    title: "We Generate Your Documents",
    description: "We automatically create all required county forms, your declaration, and organize your exhibits into a complete filing package."
  },
  {
    number: "04",
    title: "File with Confidence",
    description: "Download your completed documents and follow our step-by-step filing instructions specific to your county courthouse."
  }
];

export default function HowItWorksSection() {
  const [activeStep, setActiveStep] = useState(0);
  const [formName, setFormName] = useState(""); //todo: remove mock functionality

  return (
    <section className="py-20 bg-stone-50 dark:bg-slate-950" id="how-it-works">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16">
          <h2 className="text-3xl lg:text-5xl font-bold text-foreground mb-4">
            How it works
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl">
            We make navigating legal processes easier, whether you want to use our guided tools or choose an attorney to help you.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div className="space-y-4">
            {steps.map((step, index) => (
              <Card
                key={index}
                className={`p-6 cursor-pointer transition-all rounded-lg bg-slate-50 dark:bg-slate-900 border shadow-md ${
                  activeStep === index
                    ? 'border-primary'
                    : 'border-gray-200 dark:border-gray-800 hover-elevate'
                }`}
                onClick={() => setActiveStep(index)}
                data-testid={`step-card-${index}`}
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 font-bold ${
                      activeStep === index
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted text-muted-foreground'
                    }`}
                  >
                    {index + 1}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground mb-1">
                      {step.title}
                    </h3>
                    {activeStep === index && (
                      <p className="text-muted-foreground text-sm">
                        {step.description}
                      </p>
                    )}
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <div className="lg:sticky lg:top-24">
            <div className="bg-white dark:bg-slate-900/50 rounded-lg p-12 border border-stone-200 dark:border-gray-800 min-h-[500px] flex items-center justify-center">
              {activeStep === 0 && (
                <Card className="w-full max-w-sm p-8 bg-stone-50 dark:bg-slate-900 border border-stone-200 dark:border-gray-800 shadow-md rounded-lg">
                  <div className="space-y-6">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <div className="w-2 h-2 rounded-full bg-primary"></div>
                      Start your Custody Case
                    </div>
                    
                    <div>
                      <label className="text-sm font-medium text-foreground mb-2 block">
                        What's your case about?
                      </label>
                      <Input
                        type="text"
                        placeholder="e.g., Child custody and visitation"
                        value={formName}
                        onChange={(e) => setFormName(e.target.value)}
                        className="mb-4"
                        data-testid="input-case-type"
                      />
                    </div>

                    <Button 
                      className="w-full font-semibold"
                      data-testid="button-form-case"
                    >
                      Start My Case
                    </Button>
                  </div>
                </Card>
              )}

              {activeStep === 1 && (
                <Card className="w-full max-w-md p-6 bg-stone-50 dark:bg-slate-900 border border-stone-200 dark:border-gray-800 shadow-md rounded-lg">
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                      <Sparkles className="w-4 h-4 text-primary" />
                      AI Declaration Assistant
                    </div>
                    
                    <div>
                      <label className="text-xs font-medium text-muted-foreground mb-2 block">
                        Describe what happened on March 15, 2024:
                      </label>
                      <Textarea
                        placeholder="The other parent failed to return the children..."
                        className="min-h-[120px] text-sm"
                        data-testid="textarea-declaration"
                      />
                    </div>

                    <div className="bg-accent/50 border border-primary/20 rounded-lg p-3">
                      <div className="flex items-start gap-2">
                        <Sparkles className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                        <div className="text-xs text-muted-foreground">
                          <span className="font-medium text-foreground">AI Suggestion:</span> Consider adding specific times and any witness information to strengthen your statement.
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-xs text-muted-foreground pt-2">
                      <span>Timeline: March 2024</span>
                      <span>Event 3 of 8</span>
                    </div>
                  </div>
                </Card>
              )}

              {activeStep === 2 && (
                <Card className="w-full max-w-md bg-stone-50 dark:bg-slate-900 border border-stone-200 dark:border-gray-800 shadow-md rounded-lg overflow-hidden">
                  <div className="bg-primary p-4 text-primary-foreground">
                    <h3 className="font-semibold mb-1">Generating Documents</h3>
                    <p className="text-sm text-primary-foreground/80">Please wait...</p>
                  </div>
                  <div className="p-6 space-y-4">
                    <div className="flex items-start gap-3 p-3 bg-muted/30 rounded-lg">
                      <div className="w-10 h-10 bg-green-100 rounded flex items-center justify-center flex-shrink-0">
                        <CheckCircle className="text-green-600" size={20} />
                      </div>
                      <div className="flex-1">
                        <div className="font-medium text-sm text-foreground">County Forms (FL-100, FL-105, FL-110)</div>
                        <div className="text-xs text-muted-foreground">Auto-filled and ready</div>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 p-3 bg-muted/30 rounded-lg">
                      <div className="w-10 h-10 bg-green-100 rounded flex items-center justify-center flex-shrink-0">
                        <CheckCircle className="text-green-600" size={20} />
                      </div>
                      <div className="flex-1">
                        <div className="font-medium text-sm text-foreground">Your Declaration</div>
                        <div className="text-xs text-muted-foreground">Formatted and organized</div>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 p-3 bg-accent/50 border border-primary rounded-lg">
                      <div className="w-10 h-10 bg-primary/10 rounded flex items-center justify-center flex-shrink-0">
                        <FileText className="text-primary" size={20} />
                      </div>
                      <div className="flex-1">
                        <div className="font-medium text-sm text-foreground">Organizing Exhibits</div>
                        <div className="text-xs text-primary">Processing...</div>
                      </div>
                    </div>

                    <div className="border-t pt-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-foreground">Progress</span>
                        <span className="text-sm font-bold text-primary">85%</span>
                      </div>
                      <div className="h-2 bg-muted rounded-full overflow-hidden">
                        <div className="h-full bg-primary w-[85%] transition-all"></div>
                      </div>
                    </div>
                  </div>
                </Card>
              )}

              {activeStep === 3 && (
                <Card className="w-full max-w-md bg-stone-50 dark:bg-slate-900 border border-stone-200 dark:border-gray-800 shadow-md rounded-lg">
                  <div className="p-6 space-y-4">
                    <div className="flex items-center gap-3 p-4 bg-green-50 border border-green-200 rounded-lg">
                      <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0" />
                      <div>
                        <p className="font-medium text-foreground">Documents Ready!</p>
                        <p className="text-sm text-muted-foreground">Your complete filing package</p>
                      </div>
                    </div>
                    
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center justify-between p-2 bg-muted/30 rounded">
                        <span className="text-foreground">Complete Docket.pdf</span>
                        <span className="text-muted-foreground">2.4 MB</span>
                      </div>
                      <div className="text-xs text-muted-foreground pl-2">
                        Includes: All forms, declaration, and exhibits
                      </div>
                    </div>

                    <Button className="w-full font-semibold" data-testid="button-download">
                      <Download className="w-5 h-5 mr-2" />
                      Download Complete Package
                    </Button>

                    <div className="p-4 bg-muted/30 rounded-lg">
                      <h4 className="font-medium text-foreground mb-2 text-sm">Next Steps:</h4>
                      <ol className="text-sm text-muted-foreground space-y-1 list-decimal list-inside">
                        <li>Print and sign all documents</li>
                        <li>Make 3 copies of your complete docket</li>
                        <li>File at your county courthouse</li>
                      </ol>
                    </div>
                  </div>
                </Card>
              )}
            </div>

            <div className="mt-8 text-center">
              <div className="text-6xl font-bold text-foreground/10 mb-2">
                {steps[activeStep].number}
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-2">
                {steps[activeStep].title}
              </h3>
              <p className="text-muted-foreground max-w-md mx-auto">
                {steps[activeStep].description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
