import LandingNavigation from "@/components/LandingNavigation";
import LandingFooter from "@/components/LandingFooter";
import { Link } from "react-router-dom";
import { usePageMeta } from "@/hooks/usePageMeta";
import { ChevronRight } from "lucide-react";

const TermsOfService = () => {
  usePageMeta({
    path: "/terms",
    title: "Terms of Service - Arrio",
    description: "Terms governing use of the Arrio website. Covers intellectual property, disclaimers, and governing law.",
  });
  return (
    <div className="min-h-screen bg-background">
      <LandingNavigation />
      <main id="main-content" className="pt-32 pb-20">
        <div className="container mx-auto px-6 max-w-3xl">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex items-center gap-1.5 text-xs tracking-widest font-medium">
              <li>
                <Link to="/" className="text-muted-foreground hover:text-foreground transition-colors duration-200">Home</Link>
              </li>
              <li><ChevronRight className="w-3 h-3 text-arrio-forest/40" /></li>
              <li aria-current="page" className="text-foreground">Terms of Service</li>
            </ol>
          </nav>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">Terms of Service</h1>
          <p className="text-muted-foreground mb-10 text-sm">Last updated: February 19, 2026</p>

          <div className="prose prose-sm max-w-none space-y-8 text-foreground/80">
            <section>
              <h2 className="text-xl font-semibold text-foreground">1. Acceptance of Terms</h2>
              <p>
                By accessing and using the Arrio website (the "Site"), you agree to be bound by these Terms of Service. 
                If you do not agree, please do not use the Site.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground">2. Use of the Site</h2>
              <p>
                The Site is provided for informational purposes. You agree to use the Site only for lawful purposes 
                and in a manner that does not infringe the rights of others or restrict their use of the Site.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground">3. Intellectual Property</h2>
              <p>
                All content on the Site — including text, graphics, logos, images, and software — is the property 
                of Arrio or its licensors and is protected by applicable intellectual property laws. You may not 
                reproduce, distribute, or create derivative works from any content without prior written permission.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground">4. Contact Form Submissions</h2>
              <p>
                By submitting information through our contact form, you consent to us storing and using 
                your provided data (name, email, message) for the purpose of responding to your inquiry. 
                See our <Link to="/privacy" className="text-arrio-forest hover:underline">Privacy Policy</Link> for details.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground">5. Disclaimer of Warranties</h2>
              <p>
                The Site is provided "as is" and "as available" without warranties of any kind, either express or implied. 
                We do not guarantee that the Site will be uninterrupted, error-free, or free of harmful components.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground">6. Limitation of Liability</h2>
              <p>
                To the fullest extent permitted by law, Arrio shall not be liable for any indirect, incidental, 
                special, consequential, or punitive damages arising from your use of or inability to use the Site.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground">7. External Links</h2>
              <p>
                The Site may contain links to third-party websites. We are not responsible for the content 
                or practices of those websites and encourage you to review their terms and policies.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground">8. Changes to These Terms</h2>
              <p>
                We reserve the right to modify these Terms at any time. Changes will be effective when posted 
                on this page. Continued use of the Site constitutes acceptance of the updated Terms.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground">9. Governing Law</h2>
              <p>
                These Terms shall be governed by and construed in accordance with the laws of Sweden, 
                without regard to its conflict of law provisions.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground">10. Contact Us</h2>
              <p>
                If you have questions about these Terms, please contact us at{" "}
                <a href="mailto:david@arrio.ai" className="text-arrio-forest hover:underline">david@arrio.ai</a>.
              </p>
            </section>
          </div>

          <div className="mt-12 pt-8 border-t border-border">
            <Link to="/privacy" className="text-arrio-forest hover:underline text-sm">
              View Privacy Policy →
            </Link>
          </div>
        </div>
      </main>
      <LandingFooter />
    </div>
  );
};

export default TermsOfService;
