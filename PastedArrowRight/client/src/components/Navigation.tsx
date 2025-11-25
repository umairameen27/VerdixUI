import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Menu, X, LogOut, User } from "lucide-react";
import logoUrl from "@assets/VIRDIX LOGO-2 copy_1763411525093.png";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";

export default function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { isAuthenticated, user, logout } = useAuth();
  const { toast } = useToast();

  const handleLogout = async () => {
    try {
      await logout();
      toast({
        title: "Logged out",
        description: "You've been successfully logged out.",
      });
    } catch (error) {
      toast({
        title: "Logout failed",
        description: "There was an error logging out. Please try again.",
        variant: "destructive",
      });
    }
  };

  return (
    <nav className="border-b border-border bg-background sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Link href="/" className="flex items-center gap-3">
              <img 
                src={logoUrl} 
                alt="Virdix Logo" 
                className="h-8 w-auto"
                data-testid="img-logo"
              />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            <Link 
              href="/about"
              className="text-muted-foreground hover-elevate px-3 py-2 rounded-md font-medium transition-colors"
              data-testid="link-about"
            >
              About
            </Link>
            <Link 
              href="/how-it-works"
              className="text-muted-foreground hover-elevate px-3 py-2 rounded-md font-medium transition-colors"
              data-testid="link-how-it-works"
            >
              How It Works
            </Link>
            <Link 
              href="/case-types"
              className="text-muted-foreground hover-elevate px-3 py-2 rounded-md font-medium transition-colors"
              data-testid="link-case-types"
            >
              Case Types
            </Link>
            <Link 
              href="/pricing"
              className="text-muted-foreground hover-elevate px-3 py-2 rounded-md font-medium transition-colors"
              data-testid="link-pricing"
            >
              Pricing
            </Link>
            <Link 
              href="/faq"
              className="text-muted-foreground hover-elevate px-3 py-2 rounded-md font-medium transition-colors"
              data-testid="link-faq"
            >
              FAQ
            </Link>
            <Link 
              href="/contact"
              className="text-muted-foreground hover-elevate px-3 py-2 rounded-md font-medium transition-colors"
              data-testid="link-contact"
            >
              Contact
            </Link>
          </div>

          {/* Desktop Action Buttons */}
          <div className="hidden md:flex items-center gap-4">
            {isAuthenticated ? (
              <>
                <Link 
                  href="/portal"
                  className="text-muted-foreground hover-elevate px-3 py-2 rounded-md font-medium transition-colors flex items-center gap-2"
                  data-testid="link-portal"
                >
                  <User size={18} />
                  {user?.firstName || user?.username}
                </Link>
                <Button 
                  variant="ghost" 
                  className="font-medium"
                  onClick={handleLogout}
                  data-testid="button-logout"
                >
                  <LogOut size={18} className="mr-2" />
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Button 
                  variant="ghost" 
                  className="font-medium"
                  data-testid="button-sign-in"
                  asChild
                >
                  <Link href="/sign-in">
                    Sign In
                  </Link>
                </Button>
                <Button 
                  variant="default"
                  className="font-semibold"
                  data-testid="button-start-filing"
                  asChild
                >
                  <Link href="/sign-up">
                    Start My Filing
                  </Link>
                </Button>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <Button 
              variant="ghost" 
              size="icon"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              data-testid="button-mobile-menu-toggle"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-border">
            <div className="flex flex-col space-y-2">
              <Link 
                href="/about"
                className="text-muted-foreground hover-elevate px-3 py-2 rounded-md font-medium transition-colors"
                data-testid="mobile-link-about"
                onClick={() => setMobileMenuOpen(false)}
              >
                About
              </Link>
              <Link 
                href="/how-it-works"
                className="text-muted-foreground hover-elevate px-3 py-2 rounded-md font-medium transition-colors"
                data-testid="mobile-link-how-it-works"
                onClick={() => setMobileMenuOpen(false)}
              >
                How It Works
              </Link>
              <Link 
                href="/case-types"
                className="text-muted-foreground hover-elevate px-3 py-2 rounded-md font-medium transition-colors"
                data-testid="mobile-link-case-types"
                onClick={() => setMobileMenuOpen(false)}
              >
                Case Types
              </Link>
              <Link 
                href="/pricing"
                className="text-muted-foreground hover-elevate px-3 py-2 rounded-md font-medium transition-colors"
                data-testid="mobile-link-pricing"
                onClick={() => setMobileMenuOpen(false)}
              >
                Pricing
              </Link>
              <Link 
                href="/faq"
                className="text-muted-foreground hover-elevate px-3 py-2 rounded-md font-medium transition-colors"
                data-testid="mobile-link-faq"
                onClick={() => setMobileMenuOpen(false)}
              >
                FAQ
              </Link>
              <Link 
                href="/contact"
                className="text-muted-foreground hover-elevate px-3 py-2 rounded-md font-medium transition-colors"
                data-testid="mobile-link-contact"
                onClick={() => setMobileMenuOpen(false)}
              >
                Contact
              </Link>
              <div className="pt-4 border-t border-border space-y-2">
                {isAuthenticated ? (
                  <>
                    <Button 
                      variant="ghost" 
                      className="w-full font-medium justify-start"
                      data-testid="mobile-link-portal"
                      onClick={() => setMobileMenuOpen(false)}
                      asChild
                    >
                      <Link href="/portal">
                        <User size={18} className="mr-2" />
                        {user?.firstName || user?.username}
                      </Link>
                    </Button>
                    <Button 
                      variant="ghost"
                      className="w-full font-medium justify-start"
                      data-testid="mobile-button-logout"
                      onClick={() => {
                        handleLogout();
                        setMobileMenuOpen(false);
                      }}
                    >
                      <LogOut size={18} className="mr-2" />
                      Logout
                    </Button>
                  </>
                ) : (
                  <>
                    <Button 
                      variant="ghost" 
                      className="w-full font-medium"
                      data-testid="mobile-button-sign-in"
                      onClick={() => setMobileMenuOpen(false)}
                      asChild
                    >
                      <Link href="/sign-in">
                        Sign In
                      </Link>
                    </Button>
                    <Button 
                      variant="default"
                      className="w-full font-semibold"
                      data-testid="mobile-button-start-filing"
                      onClick={() => setMobileMenuOpen(false)}
                      asChild
                    >
                      <Link href="/sign-up">
                        Start My Filing
                      </Link>
                    </Button>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
