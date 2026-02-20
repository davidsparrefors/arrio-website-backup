import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { BookOpen, ChevronDown, ChevronRight, Play, ImageIcon, Menu, X, Info, Code } from "lucide-react";
import { usePageMeta } from "@/hooks/usePageMeta";
import LandingNavigation from "@/components/LandingNavigation";
import LandingFooter from "@/components/LandingFooter";
import { cn } from "@/lib/utils";

// ─── Data ───────────────────────────────────────────────────────────────────

interface SubSection {
  id: string;
  label: string;
}

interface Section {
  id: string;
  label: string;
  subsections: SubSection[];
}

const sections: Section[] = [
  {
    id: "getting-started",
    label: "Getting Started",
    subsections: [
      { id: "what-is-arrio", label: "What is Arrio?" },
      { id: "quick-start", label: "Quick Start Guide" },
      { id: "key-concepts", label: "Key Concepts" },
    ],
  },
  {
    id: "platform-overview",
    label: "Platform Overview",
    subsections: [
      { id: "dashboard", label: "Dashboard" },
      { id: "ai-visibility", label: "AI Visibility Tracking" },
      { id: "citations", label: "Citations & Mentions" },
    ],
  },
  {
    id: "integrations",
    label: "Integrations",
    subsections: [
      { id: "connecting-tools", label: "Connecting your tools" },
      { id: "api-access", label: "API Access" },
      { id: "webhooks", label: "Webhooks" },
    ],
  },
  {
    id: "account-settings",
    label: "Account & Settings",
    subsections: [
      { id: "managing-account", label: "Managing your account" },
      { id: "billing", label: "Billing & Plans" },
      { id: "team-permissions", label: "Team & Permissions" },
    ],
  },
  {
    id: "security-compliance",
    label: "Security & Compliance",
    subsections: [
      { id: "data-handling", label: "Data handling" },
      { id: "certifications", label: "Certifications" },
      { id: "gdpr-privacy", label: "GDPR & Privacy" },
    ],
  },
];

// ─── Content Blocks ──────────────────────────────────────────────────────────

function VideoPlaceholder() {
  return (
    <div className="my-6 rounded-lg border-2 border-dashed border-border bg-muted flex flex-col items-center justify-center gap-3 py-12">
      <div className="rounded-full bg-background border border-border p-3">
        <Play className="h-6 w-6 text-muted-foreground" />
      </div>
      <p className="text-sm text-muted-foreground font-medium">Video coming soon</p>
    </div>
  );
}

function ImagePlaceholder() {
  return (
    <div className="my-6 rounded-lg border-2 border-dashed border-border bg-muted flex flex-col items-center justify-center gap-3 py-10">
      <ImageIcon className="h-8 w-8 text-muted-foreground" />
      <p className="text-sm text-muted-foreground">Screenshot / diagram coming soon</p>
    </div>
  );
}

function InfoCallout({ text }: { text: string }) {
  return (
    <div className="my-4 flex gap-3 rounded-lg border border-primary/20 bg-primary/5 p-4">
      <Info className="h-5 w-5 text-primary mt-0.5 shrink-0" />
      <p className="text-sm text-foreground/80">{text}</p>
    </div>
  );
}

function CodeBlock({ placeholder }: { placeholder: string }) {
  return (
    <pre className="my-4 rounded-lg border border-border bg-muted px-5 py-4 text-sm text-muted-foreground overflow-x-auto font-mono">
      <Code className="inline h-4 w-4 mr-2 align-middle" />
      {placeholder}
    </pre>
  );
}

function SectionContent({ section, subsection }: { section: Section; subsection: SubSection }) {
  return (
    <section id={subsection.id} className="mb-16 scroll-mt-24">
      <p className="text-xs font-medium uppercase tracking-widest text-primary mb-2">
        {section.label}
      </p>
      <h2 className="text-2xl md:text-3xl font-semibold text-foreground mb-4">
        {subsection.label}
      </h2>
      <p className="text-muted-foreground leading-relaxed mb-6">
        More information coming soon. This section will cover everything you need to know about{" "}
        <span className="text-foreground font-medium">{subsection.label.toLowerCase()}</span> within
        the Arrio platform. Check back soon for detailed guides, examples, and best practices.
      </p>
      <InfoCallout text="This section is currently being written. Content will be available shortly." />
      <VideoPlaceholder />
      <ImagePlaceholder />
      <CodeBlock placeholder="# Code examples will appear here" />
    </section>
  );
}

// ─── Sidebar ─────────────────────────────────────────────────────────────────

function Sidebar({
  activeId,
  onSelect,
}: {
  activeId: string;
  onSelect: (id: string) => void;
}) {
  const [openSections, setOpenSections] = useState<Record<string, boolean>>(
    Object.fromEntries(sections.map((s) => [s.id, true]))
  );

  const toggleSection = (id: string) => {
    setOpenSections((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <nav aria-label="Documentation navigation" className="py-6">
      <div className="flex items-center gap-2 px-4 mb-6">
        <BookOpen className="h-4 w-4 text-primary" />
        <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
          Documentation
        </span>
      </div>

      {sections.map((section) => (
        <div key={section.id} className="mb-1">
          {/* Section header */}
          <button
            onClick={() => toggleSection(section.id)}
            className="w-full flex items-center justify-between px-4 py-2 text-sm font-semibold text-foreground hover:bg-muted rounded-md transition-colors"
          >
            <span>{section.label}</span>
            <ChevronDown
              className={cn(
                "h-3.5 w-3.5 text-muted-foreground transition-transform duration-200",
                openSections[section.id] && "rotate-180"
              )}
            />
          </button>

          {/* Subsections */}
          {openSections[section.id] && (
            <div className="ml-4 mt-0.5 border-l border-border pl-3 flex flex-col gap-0.5">
              {section.subsections.map((sub) => (
                <button
                  key={sub.id}
                  onClick={() => onSelect(sub.id)}
                  className={cn(
                    "w-full text-left px-3 py-1.5 text-sm rounded-md transition-colors",
                    activeId === sub.id
                      ? "bg-primary/10 text-primary font-medium"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted"
                  )}
                >
                  <ChevronRight className="inline h-3 w-3 mr-1 opacity-50" />
                  {sub.label}
                </button>
              ))}
            </div>
          )}
        </div>
      ))}
    </nav>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function Documentation() {
  usePageMeta({
    path: "/documentation",
    title: "Documentation - Arrio",
    description: "In-depth guides and reference documentation for the Arrio platform.",
    noindex: true,
  });

  const [activeId, setActiveId] = useState<string>("what-is-arrio");
  const [mobileOpen, setMobileOpen] = useState(false);
  const observerRef = useRef<IntersectionObserver | null>(null);

  // Scroll-spy via IntersectionObserver
  useEffect(() => {
    const allSubIds = sections.flatMap((s) => s.subsections.map((sub) => sub.id));

    observerRef.current = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length > 0) {
          // pick the topmost visible section
          const topEntry = visible.sort(
            (a, b) => a.boundingClientRect.top - b.boundingClientRect.top
          )[0];
          setActiveId(topEntry.target.id);
        }
      },
      { rootMargin: "-20% 0px -60% 0px", threshold: 0 }
    );

    allSubIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observerRef.current?.observe(el);
    });

    return () => observerRef.current?.disconnect();
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      setActiveId(id);
    }
    setMobileOpen(false);
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <LandingNavigation />

      {/* Mobile sidebar toggle */}
      <div className="md:hidden fixed top-[72px] left-0 right-0 z-40 border-b border-border bg-background/95 backdrop-blur-sm px-4 py-3 flex items-center justify-between">
        <span className="text-sm font-semibold text-foreground">Documentation</span>
        <button
          onClick={() => setMobileOpen((v) => !v)}
          className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          aria-label="Toggle documentation menu"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          <span>{mobileOpen ? "Close" : "Menu"}</span>
        </button>
      </div>

      {/* Mobile sidebar drawer */}
      {mobileOpen && (
        <div className="md:hidden fixed top-[120px] left-0 right-0 bottom-0 z-30 bg-background border-t border-border overflow-y-auto">
          <Sidebar activeId={activeId} onSelect={scrollToSection} />
        </div>
      )}

      {/* Main layout */}
      <div className="flex flex-1 pt-[72px] md:pt-[72px]">
        {/* Desktop sidebar */}
        <aside className="hidden md:block w-64 shrink-0 border-r border-border sticky top-[72px] h-[calc(100vh-72px)] overflow-y-auto">
          <Sidebar activeId={activeId} onSelect={scrollToSection} />
        </aside>

        {/* Content */}
        <main
          id="main-content"
          className="flex-1 px-6 md:px-12 lg:px-16 pt-10 md:pt-14 pb-24 mt-[48px] md:mt-0 max-w-3xl"
        >
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex items-center gap-1.5 flex-wrap">
              <li>
                <Link
                  to="/"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded"
                >
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5 text-arrio-forest/40" />
              </li>
              <li>
                <span className="text-sm text-foreground font-medium" aria-current="page">
                  Documentation
                </span>
              </li>
            </ol>
          </nav>

          {/* Page intro */}
          <div className="mb-12">
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
              Arrio Documentation
            </h1>
            <p className="text-muted-foreground leading-relaxed">
              Welcome to the Arrio docs. Find guides, references, and everything you need to get the
              most out of the platform. Content is being added — check back soon.
            </p>
          </div>

          {/* All sections */}
          {sections.map((section) =>
            section.subsections.map((sub) => (
              <SectionContent key={sub.id} section={section} subsection={sub} />
            ))
          )}
        </main>
      </div>

      <LandingFooter />
    </div>
  );
}
