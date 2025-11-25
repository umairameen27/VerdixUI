import { Link } from "wouter";
import logoUrl from "@assets/VIRDIX LOGO-2 copy_1763411525093.png";

export default function Footer() {
  return (
    <footer className="bg-background border-t border-border py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <Link href="/">
              <img 
                src={logoUrl} 
                alt="Virdix Logo" 
                className="h-8 w-auto mb-4"
              />
            </Link>
            <p className="text-muted-foreground text-sm">
              Making family court accessible for everyone.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold text-foreground mb-4">Product</h4>
            <ul className="space-y-2">
              <li>
                <Link 
                  href="/how-it-works" 
                  className="text-muted-foreground hover:text-foreground text-sm transition-colors"
                  data-testid="footer-link-how-it-works"
                >
                  How It Works
                </Link>
              </li>
              <li>
                <Link 
                  href="/case-types" 
                  className="text-muted-foreground hover:text-foreground text-sm transition-colors"
                  data-testid="footer-link-case-types"
                >
                  Case Types
                </Link>
              </li>
              <li>
                <Link 
                  href="/pricing" 
                  className="text-muted-foreground hover:text-foreground text-sm transition-colors"
                  data-testid="footer-link-pricing"
                >
                  Pricing
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold text-foreground mb-4">Support</h4>
            <ul className="space-y-2">
              <li>
                <Link 
                  href="/faq" 
                  className="text-muted-foreground hover:text-foreground text-sm transition-colors"
                  data-testid="footer-link-faq"
                >
                  FAQ
                </Link>
              </li>
              <li>
                <Link 
                  href="/contact" 
                  className="text-muted-foreground hover:text-foreground text-sm transition-colors"
                  data-testid="footer-link-contact"
                >
                  Contact Us
                </Link>
              </li>
              <li>
                <Link 
                  href="/about" 
                  className="text-muted-foreground hover:text-foreground text-sm transition-colors"
                  data-testid="footer-link-about"
                >
                  About
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold text-foreground mb-4">Legal</h4>
            <ul className="space-y-2">
              <li>
                <Link 
                  href="/privacy" 
                  className="text-muted-foreground hover:text-foreground text-sm transition-colors"
                  data-testid="footer-link-privacy"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link 
                  href="/terms" 
                  className="text-muted-foreground hover:text-foreground text-sm transition-colors"
                  data-testid="footer-link-terms"
                >
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
          <p>© 2025 Virdix. All rights reserved. Virdix is not a law firm and does not provide legal advice.</p>
        </div>
      </div>
    </footer>
  );
}
