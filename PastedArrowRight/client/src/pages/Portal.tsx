import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { FileText, Edit, Plus, Clock, CheckCircle, AlertCircle } from 'lucide-react';
import ProtectedRoute from '@/components/ProtectedRoute';
import { useAuth } from '@/contexts/AuthContext';

function PortalContent() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-stone-50 dark:bg-slate-950">
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl lg:text-4xl font-bold text-foreground mb-2">
            Welcome back, {user?.firstName || user?.username}!
          </h1>
          <p className="text-lg text-muted-foreground">
            Manage your cases and documents from your dashboard
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content - Cases */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-foreground">Your Cases</h2>
              <Button variant="default" className="font-semibold">
                <Plus size={18} className="mr-2" />
                Start New Case
              </Button>
            </div>

            {/* Case Card 1 */}
            <Card className="p-6 border border-stone-200 dark:border-gray-800">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <FileText size={20} className="text-blue-600" />
                    <h3 className="text-xl font-semibold text-foreground">Custody Modification</h3>
                  </div>
                  <p className="text-sm text-muted-foreground">Case #2024-001</p>
                </div>
                <span className="px-3 py-1 bg-yellow-100 dark:bg-yellow-900/20 text-yellow-700 dark:text-yellow-400 text-xs font-semibold rounded-full flex items-center gap-1">
                  <Clock size={14} />
                  In Progress
                </span>
              </div>

              <div className="mb-4">
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="text-muted-foreground">Progress</span>
                  <span className="font-semibold text-foreground">65%</span>
                </div>
                <Progress value={65} className="h-2" />
              </div>

              <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                <div>
                  <p className="text-muted-foreground mb-1">Started</p>
                  <p className="font-medium text-foreground">Jan 15, 2024</p>
                </div>
                <div>
                  <p className="text-muted-foreground mb-1">Last Updated</p>
                  <p className="font-medium text-foreground">2 days ago</p>
                </div>
              </div>

              <div className="flex gap-3">
                <Button variant="default" size="sm" className="font-semibold">
                  <Edit size={16} className="mr-2" />
                  Edit Questionnaire
                </Button>
                <Button variant="outline" size="sm" className="font-semibold">
                  <FileText size={16} className="mr-2" />
                  Edit Declaration
                </Button>
              </div>
            </Card>

            {/* Case Card 2 */}
            <Card className="p-6 border border-stone-200 dark:border-gray-800">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <FileText size={20} className="text-green-600" />
                    <h3 className="text-xl font-semibold text-foreground">Child Support Request</h3>
                  </div>
                  <p className="text-sm text-muted-foreground">Case #2023-045</p>
                </div>
                <span className="px-3 py-1 bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-400 text-xs font-semibold rounded-full flex items-center gap-1">
                  <CheckCircle size={14} />
                  Completed
                </span>
              </div>

              <div className="mb-4">
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="text-muted-foreground">Progress</span>
                  <span className="font-semibold text-foreground">100%</span>
                </div>
                <Progress value={100} className="h-2" />
              </div>

              <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                <div>
                  <p className="text-muted-foreground mb-1">Started</p>
                  <p className="font-medium text-foreground">Nov 20, 2023</p>
                </div>
                <div>
                  <p className="text-muted-foreground mb-1">Completed</p>
                  <p className="font-medium text-foreground">Dec 15, 2023</p>
                </div>
              </div>

              <div className="flex gap-3">
                <Button variant="outline" size="sm" className="font-semibold">
                  <FileText size={16} className="mr-2" />
                  View Documents
                </Button>
              </div>
            </Card>
          </div>

          {/* Sidebar - Quick Actions & Info */}
          <div className="space-y-6">
            {/* Account Info */}
            <Card className="p-6 border border-stone-200 dark:border-gray-800">
              <h3 className="text-lg font-semibold text-foreground mb-4">Account Information</h3>
              <div className="space-y-3 text-sm">
                <div>
                  <p className="text-muted-foreground mb-1">Name</p>
                  <p className="font-medium text-foreground">{user?.firstName} {user?.lastName}</p>
                </div>
                <div>
                  <p className="text-muted-foreground mb-1">Email</p>
                  <p className="font-medium text-foreground">{user?.email}</p>
                </div>
                <div>
                  <p className="text-muted-foreground mb-1">Username</p>
                  <p className="font-medium text-foreground">{user?.username}</p>
                </div>
                <div>
                  <p className="text-muted-foreground mb-1">Member Since</p>
                  <p className="font-medium text-foreground">January 2024</p>
                </div>
              </div>
              <Button variant="outline" className="w-full mt-4 font-semibold">
                Edit Profile
              </Button>
            </Card>

            {/* Quick Actions */}
            <Card className="p-6 border border-stone-200 dark:border-gray-800">
              <h3 className="text-lg font-semibold text-foreground mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <Button variant="outline" className="w-full justify-start font-semibold">
                  <Plus size={18} className="mr-2" />
                  Start Questionnaire
                </Button>
                <Button variant="outline" className="w-full justify-start font-semibold">
                  <FileText size={18} className="mr-2" />
                  Declaration Re-Writer
                </Button>
                <Button variant="outline" className="w-full justify-start font-semibold">
                  <AlertCircle size={18} className="mr-2" />
                  Get Help
                </Button>
              </div>
            </Card>

            {/* Recent Documents */}
            <Card className="p-6 border border-stone-200 dark:border-gray-800">
              <h3 className="text-lg font-semibold text-foreground mb-4">Recent Documents</h3>
              <div className="space-y-3 text-sm">
                <div className="flex items-center gap-3 p-2 rounded hover:bg-stone-100 dark:hover:bg-slate-900 cursor-pointer">
                  <FileText size={16} className="text-blue-600" />
                  <div className="flex-1">
                    <p className="font-medium text-foreground">FL-300 Declaration</p>
                    <p className="text-xs text-muted-foreground">Updated 2 days ago</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-2 rounded hover:bg-stone-100 dark:hover:bg-slate-900 cursor-pointer">
                  <FileText size={16} className="text-blue-600" />
                  <div className="flex-1">
                    <p className="font-medium text-foreground">Income & Expense</p>
                    <p className="text-xs text-muted-foreground">Updated 5 days ago</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-2 rounded hover:bg-stone-100 dark:hover:bg-slate-900 cursor-pointer">
                  <FileText size={16} className="text-blue-600" />
                  <div className="flex-1">
                    <p className="font-medium text-foreground">Custody Agreement</p>
                    <p className="text-xs text-muted-foreground">Updated 1 week ago</p>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default function Portal() {
  return (
    <ProtectedRoute>
      <PortalContent />
    </ProtectedRoute>
  );
}
