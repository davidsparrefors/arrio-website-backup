import LandingNavigation from "@/components/LandingNavigation";
import LandingFooter from "@/components/LandingFooter";
import { Link } from "react-router-dom";
import { usePageMeta } from "@/hooks/usePageMeta";
import { Shield, Lock, FileText, CheckCircle, Mail, Clock, ChevronRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const complianceItems = [
  { name: "GDPR", description: "General Data Protection Regulation", status: "active" },
  { name: "ISO 27001", description: "Information Security Management", status: "planned" },
  { name: "SOC 2", description: "Service Organization Control 2", status: "planned" },
];

const certificates = [
  { name: "ISO 27001 Certificate", status: "coming-soon" },
  { name: "SOC 2 Type II Report", status: "coming-soon" },
  { name: "Penetration Test Summary", status: "coming-soon" },
  { name: "Data Processing Agreement (DPA)", status: "coming-soon" },
];

const securityPractices = [
  { icon: Shield, title: "Data encryption in transit and at rest", description: "All data is encrypted using TLS 1.2+ in transit and AES-256 at rest." },
  { icon: Lock, title: "Access control and authentication", description: "Role-based access control with multi-factor authentication enforced for all internal systems." },
  { icon: CheckCircle, title: "Regular security assessments", description: "Periodic vulnerability scans and penetration tests performed by independent third parties." },
  { icon: FileText, title: "Incident response procedures", description: "Documented incident response plan with defined escalation paths and notification timelines." },
  { icon: Clock, title: "Data retention and deletion policies", description: "Clear data retention schedules with automated deletion procedures upon contract termination." },
];

const subprocessors = [
  { name: "Lovable Cloud", purpose: "Hosting & backend infrastructure", location: "EU / US", link: "https://lovable.dev" },
  { name: "Cloudflare", purpose: "CDN, DDoS protection & security", location: "Global", link: "https://cloudflare.com" },
  { name: "Google Analytics", purpose: "Website analytics (consent-gated)", location: "US", link: "https://policies.google.com/privacy" },
  { name: "Microsoft Clarity", purpose: "Session analytics (consent-gated)", location: "US", link: "https://privacy.microsoft.com" },
];

const TrustCentre = () => {
  usePageMeta({
    path: "/trust",
    title: "Trust Centre - Arrio",
    description: "Arrio's security, compliance, and data protection practices. Certificates, subprocessors, and contact for security enquiries.",
    noindex: true,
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
              <li aria-current="page" className="text-foreground">Trust Centre</li>
            </ol>
          </nav>

          {/* Header */}
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-4">
              <Shield className="h-7 w-7 text-arrio-forest" />
              <h1 className="text-3xl md:text-4xl font-bold text-foreground">Trust Centre</h1>
            </div>
            <p className="text-muted-foreground leading-relaxed max-w-xl">
              Arrio is committed to the security and privacy of client data. This page provides a reference for our compliance frameworks, security practices, and the third-party services we use.
            </p>
          </div>

          <div className="space-y-10">

            {/* Compliance */}
            <section>
              <h2 className="text-lg font-semibold text-foreground mb-4">Compliance</h2>
              <div className="border border-border rounded-lg divide-y divide-border">
                {complianceItems.map((item) => (
                  <div key={item.name} className="flex items-center justify-between px-6 py-4">
                    <div>
                      <p className="font-medium text-foreground text-sm">{item.name}</p>
                      <p className="text-muted-foreground text-xs mt-0.5">{item.description}</p>
                    </div>
                    {item.status === "active" ? (
                      <Badge className="bg-arrio-forest/10 text-arrio-forest border-arrio-forest/20 hover:bg-arrio-forest/10 text-xs">
                        Active
                      </Badge>
                    ) : (
                      <Badge variant="outline" className="text-muted-foreground text-xs">
                        Planned
                      </Badge>
                    )}
                  </div>
                ))}
              </div>
            </section>

            {/* Resources / Certificates */}
            <section>
              <h2 className="text-lg font-semibold text-foreground mb-4">Resources & Certificates</h2>
              <div className="border border-border rounded-lg divide-y divide-border">
                {certificates.map((cert) => (
                  <div key={cert.name} className="flex items-center justify-between px-6 py-4">
                    <div className="flex items-center gap-3">
                      <FileText className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                      <span className="text-sm text-foreground">{cert.name}</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Lock className="h-3.5 w-3.5" />
                      <span className="text-xs">Coming soon</span>
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-xs text-muted-foreground mt-3">
                To request early access to any of these documents, please{" "}
                <a href="mailto:david@arrio.ai" className="text-arrio-forest hover:underline">contact us</a>.
              </p>
            </section>

            {/* Security Practices */}
            <section>
              <h2 className="text-lg font-semibold text-foreground mb-4">Security Practices</h2>
              <div className="border border-border rounded-lg divide-y divide-border">
                {securityPractices.map((practice) => (
                  <div key={practice.title} className="flex gap-4 px-6 py-4">
                    <practice.icon className="h-4 w-4 text-arrio-forest flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-foreground">{practice.title}</p>
                      <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">{practice.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Subprocessors */}
            <section>
              <h2 className="text-lg font-semibold text-foreground mb-4">Subprocessors</h2>
              <div className="border border-border rounded-lg overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-muted/40 hover:bg-muted/40">
                      <TableHead className="text-xs font-medium">Service</TableHead>
                      <TableHead className="text-xs font-medium">Purpose</TableHead>
                      <TableHead className="text-xs font-medium">Location</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {subprocessors.map((sp) => (
                      <TableRow key={sp.name}>
                        <TableCell className="text-sm font-medium py-3">
                          <a href={sp.link} target="_blank" rel="noopener noreferrer" className="text-arrio-forest hover:underline">
                            {sp.name}
                          </a>
                        </TableCell>
                        <TableCell className="text-sm text-muted-foreground py-3">{sp.purpose}</TableCell>
                        <TableCell className="text-sm text-muted-foreground py-3">{sp.location}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </section>

            {/* Contact */}
            <section className="border border-border rounded-lg p-6">
              <div className="flex items-start gap-3">
                <Mail className="h-4 w-4 text-arrio-forest flex-shrink-0 mt-0.5" />
                <div>
                  <h2 className="text-sm font-semibold text-foreground mb-1">Security & Compliance Enquiries</h2>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    For questions about our security posture, data handling, or to request compliance documentation, please reach out at{" "}
                    <a href="mailto:david@arrio.ai" className="text-arrio-forest hover:underline">david@arrio.ai</a>.
                  </p>
                </div>
              </div>
            </section>

          </div>

          {/* Footer links */}
          <div className="mt-12 pt-8 border-t border-border flex gap-6">
            <Link to="/privacy" className="text-arrio-forest hover:underline text-sm">
              Privacy Policy →
            </Link>
            <Link to="/terms" className="text-arrio-forest hover:underline text-sm">
              Terms of Service →
            </Link>
          </div>

        </div>
      </main>
      <LandingFooter />
    </div>
  );
};

export default TrustCentre;
