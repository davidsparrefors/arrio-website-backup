import LandingNavigation from "@/components/LandingNavigation";
import LandingFooter from "@/components/LandingFooter";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { usePageMeta } from "@/hooks/usePageMeta";
import { BarChart2, Search, Users, TrendingUp, ChevronRight, Building2, Briefcase, Target, Zap } from "lucide-react";

const Services = () => {
  usePageMeta({
    path: "/services",
    title: "Services - Arrio",
    description: "Arrio delivers objective software visibility for enterprise teams — from AI productivity analysis to M&A due diligence and vendor performance audits.",
    noindex: true,
  });

  const services = [
    {
      number: "01",
      icon: <BarChart2 className="w-6 h-6 text-arrio-forest" />,
      title: "AI Visibility Analysis",
      description:
        "Code-first productivity measurement that objectively quantifies the output and quality of internal engineering teams and external vendors — replacing subjective metrics with verifiable data.",
    },
    {
      number: "02",
      icon: <Search className="w-6 h-6 text-arrio-forest" />,
      title: "M&A Technical Due Diligence",
      description:
        "Audit-grade analysis of software assets ahead of acquisitions or investments. We surface hidden technical debt and validate whether engineering teams represent genuine value.",
    },
    {
      number: "03",
      icon: <Users className="w-6 h-6 text-arrio-forest" />,
      title: "Vendor Performance Audits",
      description:
        "Third-party spend accountability and benchmarking that ensures outsourced partners deliver high-value output rather than billable hours disconnected from business results.",
    },
    {
      number: "04",
      icon: <TrendingUp className="w-6 h-6 text-arrio-forest" />,
      title: "AI-Native Transformation Advisory",
      description:
        "Strategic guidance on adopting AI-native development practices, establishing verifiable productivity baselines, and decoupling headcount from revenue growth.",
    },
  ];

  const audiences = [
    {
      icon: <Building2 className="w-8 h-8 text-arrio-forest" />,
      title: "C-Level Executives",
      description:
        "Data-driven insights into real-world engineering productivity, transforming software development from an opaque cost centre into a predictable, high-leverage engine for business value. Make strategic investment decisions with confidence.",
    },
    {
      icon: <Briefcase className="w-8 h-8 text-arrio-forest" />,
      title: "Procurement Teams",
      description:
        "Full transparency to audit outsourced partners and ensure third-party spend translates into high-value results. Move beyond billable hours and hold vendors accountable to objective output benchmarks.",
    },
    {
      icon: <Target className="w-8 h-8 text-arrio-forest" />,
      title: "M&A & Due Diligence",
      description:
        "Audit-grade diligence that unmasks hidden technical debt and validates that software assets represent genuine value. Replace subjective management claims with objective, verifiable evidence before you transact.",
    },
    {
      icon: <Zap className="w-8 h-8 text-arrio-forest" />,
      title: "AI-Native Transformation Leaders",
      description:
        "Navigate the transition to AI-native development with verifiable productivity baselines. Effectively decouple headcount from revenue growth and demonstrate the real impact of AI adoption across your organisation.",
    },
  ];

  const steps = [
    {
      number: "1",
      title: "Scoping & Data Access",
      description:
        "We align on objectives, define the scope of analysis, and establish secure, read-only access to relevant code repositories and development data.",
    },
    {
      number: "2",
      title: "Analysis & Benchmarking",
      description:
        "Our code-first methodology analyses actual output against industry benchmarks, surfacing productivity patterns, quality signals, and anomalies.",
    },
    {
      number: "3",
      title: "Insight Delivery",
      description:
        "We deliver a structured report with actionable findings, executive-ready summaries, and clear recommendations tied to business outcomes.",
    },
  ];

  const caseStudies = [
    {
      industry: "Financial Services",
      headline: "Identifying £2M in Hidden Dev Spend",
      description:
        "A tier-1 bank engaged Arrio to audit their offshore development vendor ahead of a contract renewal. Our analysis uncovered significant productivity gaps and code quality issues that had been masked by high ticket volumes.",
      status: "Case study coming soon",
    },
    {
      industry: "Technology",
      headline: "De-risking a £40M Software Acquisition",
      description:
        "Pre-acquisition due diligence for a PE-backed technology group revealed critical technical debt concentrated in a legacy monolith — fundamentally changing the deal valuation and integration roadmap.",
      status: "Case study coming soon",
    },
    {
      industry: "Private Equity",
      headline: "Benchmarking Portfolio Engineering Teams",
      description:
        "A mid-market PE fund deployed Arrio across three portfolio companies to establish consistent productivity baselines and identify underperforming engineering investments before the hold period ended.",
      status: "Case study coming soon",
    },
  ];

  const testimonials = [
    {
      quote:
        "Placeholder testimonial — this is where a compelling quote from a satisfied client will appear. It should speak directly to the value Arrio delivered and the specific outcome achieved.",
      name: "Client Name",
      company: "Company / Role",
      placeholder: true,
    },
    {
      quote:
        "Placeholder testimonial — this is where a second client quote will sit. A strong testimonial references a concrete result, a before/after contrast, or a moment of decision-making clarity.",
      name: "Client Name",
      company: "Company / Role",
      placeholder: true,
    },
  ];

  return (
    <div className="min-h-screen">
      <LandingNavigation />

      {/* ── Hero ──────────────────────────────────────────────────────── */}
      <section className="bg-arrio-base-purple pt-40 pb-24">
        <div className="container mx-auto px-6 max-w-7xl">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex items-center gap-1.5 text-xs tracking-widest font-medium">
              <li>
                <Link to="/" className="text-white/50 hover:text-white transition-colors duration-200">Home</Link>
              </li>
              <li><ChevronRight className="w-3 h-3 text-white/30" /></li>
              <li aria-current="page" className="text-white">Services</li>
            </ol>
          </nav>
          <p className="text-sm tracking-widest text-arrio-sage mb-6">SERVICES</p>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-light text-white mb-8 leading-tight max-w-4xl">
            What We Do, and Who We Do It For
          </h1>
          <div className="w-16 h-0.5 bg-arrio-forest mb-8" />
          <p className="text-white/70 text-lg md:text-xl max-w-2xl leading-relaxed">
            Arrio delivers objective software visibility — replacing subjective activity metrics with 
            verifiable, code-first intelligence that enterprise leaders can act on with confidence.
          </p>
        </div>
      </section>

      {/* ── What We Do ────────────────────────────────────────────────── */}
      <section className="py-24 md:py-32 bg-background">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="mb-16">
            <p className="text-sm tracking-widest text-arrio-forest mb-4">WHAT WE DO</p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-light text-arrio-base-purple leading-tight max-w-2xl">
              Four Core Services
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-x-16 gap-y-12">
            {services.map((service) => (
              <div key={service.number} className="border-l-2 border-arrio-forest pl-8 py-2">
                <div className="flex items-center gap-3 mb-4">
                  {service.icon}
                  <span className="text-xs tracking-widest text-arrio-forest font-medium">
                    {service.number}
                  </span>
                </div>
                <h3 className="text-xl font-medium text-arrio-base-purple mb-3">
                  {service.title}
                </h3>
                <p className="text-arrio-base-purple/70 leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Who We Do It For ──────────────────────────────────────────── */}
      <section className="py-24 md:py-32 bg-arrio-sage/10">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="mb-16">
            <p className="text-sm tracking-widest text-arrio-forest mb-4">WHO WE SERVE</p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-light text-arrio-base-purple leading-tight max-w-2xl">
              Built for Leaders Who Need Clarity
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {audiences.map((audience, index) => (
              <div
                key={index}
                className="bg-background rounded-lg p-8 border border-arrio-forest/10"
              >
                <div className="mb-5">{audience.icon}</div>
                <h3 className="text-xl font-medium text-arrio-base-purple mb-4">
                  {audience.title}
                </h3>
                <p className="text-arrio-base-purple/70 leading-relaxed">
                  {audience.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How It Works ──────────────────────────────────────────────── */}
      <section className="py-24 md:py-32 bg-background">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="mb-16">
            <p className="text-sm tracking-widest text-arrio-forest mb-4">PROCESS</p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-light text-arrio-base-purple leading-tight max-w-2xl">
              How It Works
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 md:gap-4 relative">
            {steps.map((step, index) => (
              <div key={index} className="relative flex md:flex-col items-start gap-6 md:gap-0">
                {/* Step content */}
                <div className="flex flex-col">
                  {/* Circle + connector */}
                  <div className="flex items-center mb-6">
                    <div className="w-12 h-12 rounded-full bg-arrio-base-purple flex items-center justify-center text-white font-light text-lg flex-shrink-0">
                      {step.number}
                    </div>
                    {/* Connector line on desktop */}
                    {index < steps.length - 1 && (
                      <div className="hidden md:flex flex-1 items-center ml-4 flex-grow">
                        <div className="h-px bg-arrio-forest/30 flex-1" />
                        <ChevronRight className="w-4 h-4 text-arrio-forest/50 -ml-1" />
                      </div>
                    )}
                  </div>
                  <h3 className="text-lg font-medium text-arrio-base-purple mb-3">
                    {step.title}
                  </h3>
                  <p className="text-arrio-base-purple/70 leading-relaxed text-sm">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Case Studies ──────────────────────────────────────────────── */}
      <section className="py-24 md:py-32 bg-arrio-sage/10">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="mb-16">
            <p className="text-sm tracking-widest text-arrio-forest mb-4">CASE STUDIES</p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-light text-arrio-base-purple leading-tight max-w-2xl">
              Customer Stories
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {caseStudies.map((cs, index) => (
              <div
                key={index}
                className="bg-background rounded-lg p-8 border border-arrio-forest/10 flex flex-col"
              >
                <span className="text-xs tracking-widest text-arrio-forest font-medium uppercase mb-4 block">
                  {cs.industry}
                </span>
                <h3 className="text-xl font-medium text-arrio-base-purple mb-4 leading-snug">
                  {cs.headline}
                </h3>
                <p className="text-arrio-base-purple/70 leading-relaxed text-sm flex-1">
                  {cs.description}
                </p>
                <div className="mt-6 pt-6 border-t border-arrio-forest/10">
                  <span className="text-xs text-arrio-base-purple/40 italic">
                    {cs.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials ──────────────────────────────────────────────── */}
      <section className="py-24 md:py-32 bg-arrio-base-purple">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="mb-16">
            <p className="text-sm tracking-widest text-arrio-sage mb-4">TESTIMONIALS</p>
            <h2 className="text-3xl md:text-4xl font-light text-white leading-tight">
              What Our Clients Say
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {testimonials.map((t, index) => (
              <div
                key={index}
                className="bg-white/5 border border-white/10 rounded-lg p-10 flex flex-col"
              >
                <span className="text-5xl text-arrio-forest font-serif leading-none mb-6 block">
                  "
                </span>
                <p className="text-white/70 leading-relaxed text-lg flex-1 mb-8">
                  {t.quote}
                </p>
                <div className="border-t border-white/10 pt-6">
                  <p className="text-white font-medium">{t.name}</p>
                  <p className="text-white/50 text-sm mt-1">{t.company}</p>
                  {t.placeholder && (
                    <p className="text-white/25 text-xs mt-3 italic">— Placeholder testimonial</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────────────────────── */}
      <section
        className="py-24 md:py-32 relative overflow-hidden"
        style={{ background: "radial-gradient(circle at 0% 0%, #39977f 0%, #045695 35%, #1d1640 65%)" }}
      >
        <div className="container mx-auto px-6 max-w-4xl text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-light text-white mb-6 leading-tight">
            Ready to see what your software is really doing?
          </h2>
          <p className="text-lg text-white/80 mb-10 max-w-2xl mx-auto leading-relaxed">
            Let's talk about your organisation's specific needs and how Arrio can deliver clarity where you need it most.
          </p>
          <Button
            asChild
            size="lg"
            className="bg-arrio-forest hover:bg-arrio-forest/90 text-white px-10 py-6 text-lg"
          >
            <a href="mailto:david@arrio.ai?subject=Arrio%20Services%20Inquiry">
              Get in Touch
            </a>
          </Button>
        </div>
      </section>

      <LandingFooter />
    </div>
  );
};

export default Services;
