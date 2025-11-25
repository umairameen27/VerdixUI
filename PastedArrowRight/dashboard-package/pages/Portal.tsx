import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Link } from "wouter";
import { FileText, Download, Plus, User, Settings, LogOut, ArrowRight, CheckCircle, Edit, FileEdit } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function Portal() {
  // Mock data - in production this would come from API
  const user = {
    name: "Sarah Johnson",
    email: "sarah.johnson@email.com",
    memberSince: "January 2024",
  };

  const cases = [
    {
      id: "1",
      title: "Custody Modification - Smith County",
      type: "Custody",
      status: "In Progress",
      lastUpdated: "2 days ago",
      progress: 65,
    },
    {
      id: "2",
      title: "Child Support Agreement - Los Angeles",
      type: "Child Support",
      status: "Ready to File",
      lastUpdated: "1 week ago",
      progress: 100,
    },
  ];

  const documents = [
    {
      id: "1",
      name: "FL-300 Request for Order",
      caseId: "1",
      dateCreated: "Jan 15, 2024",
      size: "2.4 MB",
    },
    {
      id: "2",
      name: "Declaration of Facts",
      caseId: "1",
      dateCreated: "Jan 14, 2024",
      size: "1.8 MB",
    },
    {
      id: "3",
      name: "Income and Expense Declaration",
      caseId: "2",
      dateCreated: "Jan 10, 2024",
      size: "1.2 MB",
    },
  ];

  return (
    <div className="min-h-screen bg-stone-50 dark:bg-slate-950">
      {/* Header */}
      <div className="bg-white dark:bg-slate-900 border-b border-stone-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl lg:text-3xl font-bold text-foreground mb-1" data-testid="heading-portal">
                My Cases
              </h1>
              <p className="text-sm text-muted-foreground">
                Manage your court documents and filings
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Button 
                variant="outline"
                size="default"
                data-testid="button-account-settings"
              >
                <Settings size={18} className="mr-2" />
                Settings
              </Button>
              <Button 
                variant="default"
                size="default"
                data-testid="button-new-case"
                onClick={() => window.location.href = 'https://virdix-backend-hayley51123.replit.app'}
              >
                <Plus size={18} className="mr-2" />
                New Case
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Active Cases Section */}
            <div>
              <h2 className="text-xl font-bold text-foreground mb-4" data-testid="heading-active-cases">
                Active Cases
              </h2>
              <div className="space-y-4">
                {cases.map((caseItem) => (
                  <Card 
                    key={caseItem.id}
                    className="p-6 shadow-md border border-stone-200 dark:border-gray-800 hover-elevate transition-all"
                    data-testid={`card-case-${caseItem.id}`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4">
                      <div className="flex-1">
                        <div className="flex items-start gap-3 mb-2">
                          <FileText className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                          <div>
                            <h3 className="text-lg font-semibold text-foreground mb-1" data-testid={`text-case-title-${caseItem.id}`}>
                              {caseItem.title}
                            </h3>
                            <div className="flex flex-wrap items-center gap-2">
                              <Badge variant="secondary" data-testid={`badge-case-type-${caseItem.id}`}>
                                {caseItem.type}
                              </Badge>
                              <Badge 
                                variant={caseItem.status === "Ready to File" ? "default" : "outline"}
                                data-testid={`badge-case-status-${caseItem.id}`}
                              >
                                {caseItem.status === "Ready to File" && <CheckCircle size={14} className="mr-1" />}
                                {caseItem.status}
                              </Badge>
                            </div>
                          </div>
                        </div>
                        <p className="text-sm text-muted-foreground ml-8">
                          Last updated {caseItem.lastUpdated}
                        </p>
                      </div>
                      <Button 
                        variant="outline" 
                        size="sm"
                        data-testid={`button-view-case-${caseItem.id}`}
                      >
                        View Case
                        <ArrowRight size={16} className="ml-2" />
                      </Button>
                    </div>
                    
                    {/* Progress Bar */}
                    <div className="ml-8 mb-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-medium text-muted-foreground">
                          Completion
                        </span>
                        <span className="text-xs font-bold text-foreground">
                          {caseItem.progress}%
                        </span>
                      </div>
                      <div className="w-full bg-stone-200 dark:bg-slate-800 rounded-full h-2">
                        <div 
                          className="bg-primary h-2 rounded-full transition-all"
                          style={{ width: `${caseItem.progress}%` }}
                          data-testid={`progress-case-${caseItem.id}`}
                        />
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="ml-8 flex flex-wrap items-center gap-3">
                      <Button 
                        variant="outline" 
                        size="sm"
                        data-testid={`button-edit-questionnaire-${caseItem.id}`}
                        onClick={() => window.location.href = 'https://virdix-backend-hayley51123.replit.app'}
                      >
                        <Edit size={16} className="mr-2" />
                        Edit Questionnaire
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm"
                        data-testid={`button-edit-declaration-${caseItem.id}`}
                        onClick={() => window.location.href = 'https://virdix-backend-hayley51123.replit.app'}
                      >
                        <FileEdit size={16} className="mr-2" />
                        Edit Declaration
                      </Button>
                    </div>
                  </Card>
                ))}
              </div>
            </div>

            {/* Recent Documents Section */}
            <div>
              <h2 className="text-xl font-bold text-foreground mb-4" data-testid="heading-recent-documents">
                Recent Documents
              </h2>
              <Card className="shadow-md border border-stone-200 dark:border-gray-800" data-testid="card-documents">
                <div className="divide-y divide-stone-200 dark:divide-gray-800">
                  {documents.map((doc) => (
                    <div 
                      key={doc.id}
                      className="p-4 hover-elevate transition-all"
                      data-testid={`row-document-${doc.id}`}
                    >
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex items-center gap-3 flex-1 min-w-0">
                          <FileText className="w-5 h-5 text-primary flex-shrink-0" />
                          <div className="flex-1 min-w-0">
                            <h4 className="text-sm font-semibold text-foreground truncate" data-testid={`text-doc-name-${doc.id}`}>
                              {doc.name}
                            </h4>
                            <p className="text-xs text-muted-foreground">
                              {doc.dateCreated} • {doc.size}
                            </p>
                          </div>
                        </div>
                        <Button 
                          variant="ghost" 
                          size="sm"
                          data-testid={`button-download-${doc.id}`}
                        >
                          <Download size={16} />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Account Info Card */}
            <Card className="p-6 shadow-md border border-stone-200 dark:border-gray-800" data-testid="card-account-info">
              <div className="flex items-start gap-3 mb-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <User className="w-6 h-6 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-base font-bold text-foreground mb-0.5 truncate" data-testid="text-user-name">
                    {user.name}
                  </h3>
                  <p className="text-sm text-muted-foreground truncate" data-testid="text-user-email">
                    {user.email}
                  </p>
                </div>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Member since</span>
                  <span className="font-medium text-foreground" data-testid="text-member-since">
                    {user.memberSince}
                  </span>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-stone-200 dark:border-gray-800">
                <Button 
                  variant="ghost" 
                  size="sm"
                  className="w-full justify-start text-muted-foreground hover:text-foreground"
                  data-testid="button-sign-out"
                  onClick={() => window.location.href = '/'}
                >
                  <LogOut size={16} className="mr-2" />
                  Sign Out
                </Button>
              </div>
            </Card>

            {/* Quick Actions Card */}
            <Card className="p-6 shadow-md border border-stone-200 dark:border-gray-800" data-testid="card-quick-actions">
              <h3 className="text-base font-bold text-foreground mb-4">
                Quick Actions
              </h3>
              <div className="space-y-2">
                <Button 
                  variant="outline" 
                  size="sm"
                  className="w-full justify-start"
                  data-testid="button-start-new-case"
                  onClick={() => window.location.href = 'https://virdix-backend-hayley51123.replit.app'}
                >
                  <Plus size={16} className="mr-2" />
                  Start New Case
                </Button>
                <Button 
                  variant="outline" 
                  size="sm"
                  className="w-full justify-start"
                  data-testid="button-start-questionnaire"
                  onClick={() => window.location.href = 'https://virdix-backend-hayley51123.replit.app'}
                >
                  <Edit size={16} className="mr-2" />
                  Start Questionnaire
                </Button>
                <Button 
                  variant="outline" 
                  size="sm"
                  className="w-full justify-start"
                  data-testid="button-declaration-rewriter"
                  onClick={() => window.location.href = 'https://virdix-backend-hayley51123.replit.app'}
                >
                  <FileEdit size={16} className="mr-2" />
                  Declaration Re-Writer
                </Button>
                <Button 
                  variant="outline" 
                  size="sm"
                  className="w-full justify-start"
                  data-testid="button-view-all-documents"
                >
                  <FileText size={16} className="mr-2" />
                  View All Documents
                </Button>
                <Button 
                  variant="outline" 
                  size="sm"
                  className="w-full justify-start"
                  data-testid="button-get-help"
                  asChild
                >
                  <Link href="/contact">
                    <User size={16} className="mr-2" />
                    Get Help
                  </Link>
                </Button>
              </div>
            </Card>

            {/* Support Card */}
            <Card className="p-6 shadow-md border border-stone-200 dark:border-gray-800 bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800" data-testid="card-support">
              <h3 className="text-base font-bold text-foreground mb-2">
                Need assistance?
              </h3>
              <p className="text-sm text-muted-foreground mb-4">
                Our support team is here to help you navigate your case.
              </p>
              <Button 
                variant="default" 
                size="sm"
                className="w-full"
                data-testid="button-contact-support"
                asChild
              >
                <Link href="/contact">
                  Contact Support
                </Link>
              </Button>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
