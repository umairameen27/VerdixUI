import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

export default function Terms() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-accent/30 via-background to-muted/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-5xl lg:text-6xl font-bold text-foreground mb-6">
              Terms of Service
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Last updated: November 11, 2025
            </p>
          </div>
        </div>
      </section>

      {/* Terms Content */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">Agreement to Terms</h2>
                <p className="text-muted-foreground leading-relaxed">
                  By accessing or using Virdix ("Service"), you agree to be bound by these Terms of Service ("Terms"). If you do not agree to these Terms, you may not use our Service.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">Description of Service</h2>
                <p className="text-muted-foreground leading-relaxed mb-3">
                  Virdix provides online document preparation services for family court matters. Our Service:
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                  <li>Guides users through an interview process to collect necessary information</li>
                  <li>Generates customized legal documents based on user input</li>
                  <li>Provides filing instructions and support resources</li>
                  <li>Is NOT a law firm and does NOT provide legal advice</li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">Important Limitations</h2>
                
                <h3 className="text-xl font-semibold text-foreground mb-3 mt-6">We Are Not a Law Firm</h3>
                <p className="text-muted-foreground leading-relaxed mb-3">
                  Virdix is a document preparation service, not a law firm. We do not:
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                  <li>Provide legal advice or recommendations</li>
                  <li>Represent you in court or before any legal authority</li>
                  <li>Review your case for legal merit or strategy</li>
                  <li>Guarantee any particular outcome in your case</li>
                </ul>

                <h3 className="text-xl font-semibold text-foreground mb-3 mt-6">No Attorney-Client Relationship</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Use of our Service does not create an attorney-client relationship. If you need legal advice, you should consult with a licensed attorney in your jurisdiction.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">User Responsibilities</h2>
                <p className="text-muted-foreground leading-relaxed mb-3">
                  By using our Service, you agree to:
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                  <li>Provide accurate and complete information</li>
                  <li>Review all documents carefully before filing</li>
                  <li>Comply with all applicable laws and court rules</li>
                  <li>Not use the Service for any unlawful purpose</li>
                  <li>Maintain the confidentiality of your account credentials</li>
                  <li>Not share your account with others</li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">Accuracy of Information</h2>
                <p className="text-muted-foreground leading-relaxed">
                  You are solely responsible for the accuracy and completeness of the information you provide. Virdix generates documents based on your input and cannot verify the accuracy of your information. Inaccurate or incomplete information may result in documents that do not meet your needs or are rejected by the court.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">Payment and Refunds</h2>
                
                <h3 className="text-xl font-semibold text-foreground mb-3 mt-6">Payment</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Payment is required before you can download your completed documents. We accept major credit cards and process payments through secure third-party payment processors.
                </p>

                <h3 className="text-xl font-semibold text-foreground mb-3 mt-6">Refund Policy</h3>
                <p className="text-muted-foreground leading-relaxed">
                  We offer a 30-day satisfaction guarantee. If you are not satisfied with your documents, contact us within 30 days of purchase for a full refund. This guarantee does not cover court filing fees or any other third-party costs.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">Intellectual Property</h2>
                <p className="text-muted-foreground leading-relaxed">
                  All content on our Service, including templates, text, graphics, logos, and software, is the property of Virdix or its licensors and is protected by copyright and other intellectual property laws. You may not copy, modify, distribute, or create derivative works from our content without express written permission.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">User Content and License</h2>
                <p className="text-muted-foreground leading-relaxed">
                  You retain ownership of all information you provide through our Service. By using our Service, you grant Virdix a limited license to use your information solely to provide the Service and generate your documents. We will not use your personal case information for any other purpose without your consent.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">Disclaimers and Limitations of Liability</h2>
                
                <h3 className="text-xl font-semibold text-foreground mb-3 mt-6">Service "As Is"</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Our Service is provided "as is" and "as available" without warranties of any kind, either express or implied. We do not warrant that the Service will be uninterrupted, error-free, or completely secure.
                </p>

                <h3 className="text-xl font-semibold text-foreground mb-3 mt-6">No Guarantee of Results</h3>
                <p className="text-muted-foreground leading-relaxed">
                  We do not guarantee that your documents will be accepted by any court or that you will achieve your desired outcome. Legal proceedings are inherently uncertain and depend on many factors beyond our control.
                </p>

                <h3 className="text-xl font-semibold text-foreground mb-3 mt-6">Limitation of Liability</h3>
                <p className="text-muted-foreground leading-relaxed">
                  To the fullest extent permitted by law, Virdix shall not be liable for any indirect, incidental, special, consequential, or punitive damages, or any loss of profits or revenues, whether incurred directly or indirectly, or any loss of data, use, goodwill, or other intangible losses resulting from your use of the Service.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">Indemnification</h2>
                <p className="text-muted-foreground leading-relaxed">
                  You agree to indemnify and hold harmless Virdix, its officers, directors, employees, and agents from any claims, damages, losses, liabilities, and expenses (including attorney fees) arising from your use of the Service or violation of these Terms.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">Termination</h2>
                <p className="text-muted-foreground leading-relaxed">
                  We reserve the right to suspend or terminate your access to the Service at any time, with or without notice, for any reason, including violation of these Terms. Upon termination, your right to use the Service will immediately cease.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">Governing Law and Disputes</h2>
                <p className="text-muted-foreground leading-relaxed">
                  These Terms are governed by the laws of the State of New York, without regard to its conflict of law provisions. Any disputes arising from these Terms or use of the Service shall be resolved through binding arbitration in New York, NY, except that either party may seek injunctive relief in court.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">Changes to Terms</h2>
                <p className="text-muted-foreground leading-relaxed">
                  We may modify these Terms at any time. We will notify you of material changes by posting the updated Terms on our website and updating the "Last updated" date. Your continued use of the Service after changes constitutes acceptance of the modified Terms.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">Severability</h2>
                <p className="text-muted-foreground leading-relaxed">
                  If any provision of these Terms is found to be unenforceable or invalid, that provision will be limited or eliminated to the minimum extent necessary, and the remaining provisions will remain in full force and effect.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">Contact Information</h2>
                <p className="text-muted-foreground leading-relaxed">
                  If you have questions about these Terms, please contact us at:
                </p>
                <div className="mt-4 p-6 bg-muted/30 rounded-lg">
                  <p className="text-foreground font-semibold">Virdix Legal Services</p>
                  <p className="text-muted-foreground">Email: legal@virdix.com</p>
                  <p className="text-muted-foreground">Address: 123 Legal Plaza, Suite 400, New York, NY 10001</p>
                </div>
              </div>
            </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
