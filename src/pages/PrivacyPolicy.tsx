import LandingNavigation from "@/components/LandingNavigation";
import LandingFooter from "@/components/LandingFooter";
import { Link } from "react-router-dom";
import { usePageMeta } from "@/hooks/usePageMeta";
import { ChevronRight } from "lucide-react";

const PrivacyPolicy = () => {
  usePageMeta({
    path: "/privacy",
    title: "Privacy Policy - Arrio",
    description: "How Arrio collects, uses, and protects your personal data. Covers analytics, cookies, and your rights under GDPR.",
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
              <li aria-current="page" className="text-foreground">Privacy Policy</li>
            </ol>
          </nav>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">Privacy Policy</h1>
          <p className="text-muted-foreground mb-10 text-sm">Last updated: February 19, 2026</p>

          <div className="prose prose-sm max-w-none space-y-8 text-foreground/80">
            <section>
              <h2 className="text-xl font-semibold text-foreground">1. Introduction</h2>
              <p>
                Arrio ("we", "us", or "our") operates the website arrio.lovable.app (the "Site"). 
                This Privacy Policy explains what personal data we collect, how we use it, and your rights regarding that data.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground">2. Data We Collect</h2>
              <h3 className="text-lg font-medium text-foreground mt-4">Information you provide</h3>
              <p>
                When you use our contact form, we collect your name, email address, and the message you submit. 
                This data is stored securely and used solely to respond to your inquiry.
              </p>
              <h3 className="text-lg font-medium text-foreground mt-4">Information collected automatically</h3>
              <p>
                With your consent, we use the following third-party analytics services that may collect data automatically:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  <strong>Google Analytics 4 (GA4)</strong> — collects anonymised usage data such as pages visited, 
                  session duration, device type, browser, approximate location (country/city level), and referral source. 
                  Google Analytics uses cookies to distinguish users. 
                  <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="text-arrio-forest hover:underline"> Google's Privacy Policy</a>.
                </li>
                <li>
                  <strong>Microsoft Clarity</strong> — collects behavioural data including clicks, scroll depth, 
                  and session recordings (with personal data masked). Clarity uses cookies to track sessions. 
                  <a href="https://privacy.microsoft.com/en-us/privacystatement" target="_blank" rel="noopener noreferrer" className="text-arrio-forest hover:underline"> Microsoft's Privacy Statement</a>.
                </li>
              </ul>
              <p className="mt-2">
                These analytics tools are <strong>only loaded after you provide consent</strong> via our cookie banner. 
                If you decline, no tracking cookies are set and no analytics data is collected.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground">3. Cookies</h2>
              <p>
                Cookies are small text files stored on your device. We use cookies exclusively for analytics purposes 
                (Google Analytics and Microsoft Clarity). We do not use advertising or marketing cookies.
              </p>
              <p>
                You can manage your cookie preferences at any time by clearing your browser's local storage 
                and revisiting the site, which will re-display the consent banner.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground">4. How We Use Your Data</h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>To respond to contact form submissions</li>
                <li>To understand how visitors use our Site (via analytics, with consent)</li>
                <li>To improve the Site's content and user experience</li>
              </ul>
              <p className="mt-2">We do not sell, rent, or share your personal data with third parties for marketing purposes.</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground">5. Data Retention</h2>
              <p>
                Contact form submissions are retained for as long as necessary to respond to and resolve your inquiry. 
                Analytics data is retained according to the default retention policies of Google Analytics and Microsoft Clarity.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground">6. Your Rights</h2>
              <p>
                Depending on your jurisdiction (e.g., under GDPR), you may have the right to:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Access the personal data we hold about you</li>
                <li>Request correction or deletion of your data</li>
                <li>Object to or restrict processing of your data</li>
                <li>Withdraw consent for analytics tracking at any time</li>
              </ul>
              <p className="mt-2">
                To exercise any of these rights, please contact us at{" "}
                <a href="mailto:david@arrio.ai" className="text-arrio-forest hover:underline">david@arrio.ai</a>.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground">7. Third-Party Services</h2>
              <p>
                Our Site may contain links to external websites. We are not responsible for the privacy practices 
                of those sites and encourage you to read their privacy policies.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground">8. Changes to This Policy</h2>
              <p>
                We may update this Privacy Policy from time to time. Changes will be posted on this page 
                with an updated "Last updated" date.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground">9. Contact Us</h2>
              <p>
                If you have questions about this Privacy Policy, please contact us at{" "}
                <a href="mailto:david@arrio.ai" className="text-arrio-forest hover:underline">david@arrio.ai</a>.
              </p>
            </section>
          </div>

          <div className="mt-12 pt-8 border-t border-border">
            <Link to="/terms" className="text-arrio-forest hover:underline text-sm">
              View Terms of Service →
            </Link>
          </div>
        </div>
      </main>
      <LandingFooter />
    </div>
  );
};

export default PrivacyPolicy;
