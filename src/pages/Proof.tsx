import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Quote, ChevronRight } from "lucide-react";
import LandingNavigation from "@/components/LandingNavigation";
import LandingFooter from "@/components/LandingFooter";
import { proofItems, type ProofItem } from "@/data/proofItems";
import { usePageMeta } from "@/hooks/usePageMeta";

type FilterType = "ALL" | "CASE STUDIES" | "TESTIMONIALS";
const FILTERS: FilterType[] = ["ALL", "CASE STUDIES", "TESTIMONIALS"];

function typeLabel(type: ProofItem["type"]): string {
  if (type === "case-study") return "CASE STUDY";
  if (type === "testimonial") return "TESTIMONIAL";
  return "CASE STUDY + TESTIMONIAL";
}

function typeMatches(item: ProofItem, filter: FilterType): boolean {
  if (filter === "ALL") return true;
  if (filter === "CASE STUDIES") return item.type === "case-study" || item.type === "both";
  if (filter === "TESTIMONIALS") return item.type === "testimonial" || item.type === "both";
  return true;
}

// Initials avatar fallback
function Initials({ name, size = "lg" }: { name?: string; size?: "sm" | "lg" }) {
  const initials = name
    ? name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .slice(0, 2)
    : "?";
  const dim = size === "lg" ? "w-16 h-16" : "w-10 h-10";
  const text = size === "lg" ? "text-xl" : "text-sm";
  return (
    <div
      className={`${dim} rounded-full bg-arrio-sage/20 border border-arrio-sage/30 flex items-center justify-center shrink-0`}
    >
      <span className={`${text} font-medium text-arrio-forest`}>{initials}</span>
    </div>
  );
}

const Proof = () => {
  usePageMeta({
    path: "/proof",
    title: "Client Proof — Arrio",
    description:
      "Customer testimonials and case studies from Arrio. See what our clients achieve through software visibility.",
    noindex: true,
  });

  const [activeFilter, setActiveFilter] = useState<FilterType>("ALL");

  const featured = proofItems.filter((i) => i.featured);
  const filtered = proofItems.filter((i) => typeMatches(i, activeFilter));

  return (
    <div className="min-h-screen bg-background">
      <LandingNavigation />

      {/* ── Hero ── */}
      <section className="bg-arrio-base-purple pt-40 pb-24">
        <div className="container mx-auto px-6 max-w-7xl">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex items-center gap-1.5 text-xs tracking-widest font-medium">
              <li>
                <Link to="/" className="text-white/50 hover:text-white transition-colors duration-200">Home</Link>
              </li>
              <li><ChevronRight className="w-3 h-3 text-white/30" /></li>
              <li aria-current="page" className="text-white">Proof</li>
            </ol>
          </nav>
          <p className="text-sm tracking-widest text-arrio-sage mb-6">PROOF</p>
          <div className="w-12 h-0.5 bg-arrio-forest mb-8" />
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-light text-white mb-8 leading-tight max-w-3xl">
            What our clients achieve.
          </h1>
          <p className="text-white/60 text-lg max-w-xl leading-relaxed">
            Case studies and testimonials from organisations that have made their software legible — and acted on what they found.
          </p>
        </div>
      </section>

      {/* ── Featured Spotlight ── */}
      {featured.length > 0 && (
        <section className="py-24 bg-arrio-sage/5 border-b border-border">
          <div className="container mx-auto px-6 max-w-7xl">
            <p className="text-xs tracking-widest text-arrio-forest font-medium mb-12">FEATURED STORIES</p>
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
              {featured.map((item) => (
                <Link
                  key={item.id}
                  to={`/proof/${item.id}`}
                  className="group flex flex-col border border-border bg-background p-10 hover:border-arrio-forest/40 transition-colors duration-300"
                >
                  {/* Industry tag */}
                  <span className="text-xs tracking-widest text-arrio-forest font-medium mb-6">
                    {item.industry.toUpperCase()}
                  </span>

                  {/* Large quote */}
                  <div className="mb-8">
                    <Quote className="w-8 h-8 text-arrio-sage mb-4" />
                    <p className="text-xl md:text-2xl font-light text-arrio-base-purple leading-relaxed">
                      {item.quote}
                    </p>
                  </div>

                  {/* Person attribution */}
                  {item.personName && (
                    <div className="flex items-center gap-4 mb-8">
                      {item.personPhoto ? (
                        <img
                          src={item.personPhoto}
                          alt={item.personName}
                          className="w-12 h-12 rounded-full object-cover"
                        />
                      ) : (
                        <Initials name={item.personName} size="sm" />
                      )}
                      <div>
                        <p className="text-sm font-medium text-arrio-base-purple">{item.personName}</p>
                        {item.personRole && (
                          <p className="text-xs text-muted-foreground">{item.personRole}</p>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Stats preview */}
                  {item.stats && item.stats.length > 0 && (
                    <div className="flex flex-wrap gap-8 mb-8 pt-6 border-t border-border">
                      {item.stats.slice(0, 3).map((stat) => (
                        <div key={stat.label}>
                          <p className="text-2xl font-light text-arrio-forest">{stat.value}</p>
                          <p className="text-xs text-muted-foreground mt-1">{stat.label}</p>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Read more */}
                  <div className="mt-auto flex items-center gap-2 text-xs tracking-widest text-arrio-forest font-medium group-hover:gap-3 transition-all duration-300">
                    READ FULL STORY
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Filter Bar ── */}
      <section className="py-10 border-b border-border">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="flex flex-wrap gap-8">
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className={`text-xs tracking-widest font-medium transition-colors duration-300 relative pb-1 ${
                  activeFilter === f
                    ? "text-arrio-forest"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {f}
                <span
                  className={`absolute bottom-0 left-0 w-full h-px bg-arrio-forest transition-transform duration-300 origin-left ${
                    activeFilter === f ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── All Items Grid ── */}
      <section className="py-24">
        <div className="container mx-auto px-6 max-w-7xl">
          {filtered.length === 0 ? (
            <p className="text-muted-foreground text-lg">No entries in this category yet.</p>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-12">
              {filtered.map((item) => (
                <article key={item.id} className="group flex flex-col border border-border hover:border-arrio-forest/40 transition-colors duration-300">
                  <Link to={`/proof/${item.id}`} className="flex flex-col h-full p-8">
                    {/* Header row */}
                    <div className="flex items-start justify-between mb-6">
                      <div>
                        <span className="text-xs tracking-widest text-arrio-forest font-medium">
                          {item.industry.toUpperCase()}
                        </span>
                        <div className="mt-2">
                          <span className="text-xs tracking-widest text-muted-foreground font-medium bg-muted px-2 py-0.5 rounded">
                            {typeLabel(item.type)}
                          </span>
                        </div>
                      </div>
                      {item.logo ? (
                        <img
                          src={item.logo}
                          alt={`${item.clientName} logo`}
                          className="h-8 object-contain opacity-60 group-hover:opacity-100 transition-opacity duration-300"
                        />
                      ) : (
                        <div className="h-8 flex items-center">
                          <span className="text-xs font-medium text-muted-foreground tracking-wide">
                            {item.clientName}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Headline */}
                    <h2 className="text-lg font-light text-arrio-base-purple mb-4 leading-snug group-hover:text-arrio-forest transition-colors duration-300">
                      {item.headline}
                    </h2>

                    {/* Quote excerpt */}
                    <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3 mb-6 italic">
                      "{item.quote}"
                    </p>

                    {/* Stats strip (if any) */}
                    {item.stats && item.stats.length > 0 && (
                      <div className="flex flex-wrap gap-6 mb-6 pt-4 border-t border-border">
                        {item.stats.slice(0, 2).map((stat) => (
                          <div key={stat.label}>
                            <p className="text-xl font-light text-arrio-forest">{stat.value}</p>
                            <p className="text-xs text-muted-foreground mt-0.5">{stat.label}</p>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Attribution */}
                    {item.personName && (
                      <div className="flex items-center gap-3 mt-auto pt-4 border-t border-border">
                        <Initials name={item.personName} size="sm" />
                        <div>
                          <p className="text-xs font-medium text-arrio-base-purple">{item.personName}</p>
                          {item.personRole && (
                            <p className="text-xs text-muted-foreground">{item.personRole}</p>
                          )}
                        </div>
                      </div>
                    )}

                    {/* Read more */}
                    <div className="mt-6 text-xs tracking-widest text-arrio-forest font-medium border-b border-arrio-forest/40 pb-0.5 w-fit group-hover:border-arrio-forest transition-colors duration-300">
                      READ MORE
                    </div>
                  </Link>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 bg-arrio-base-purple">
        <div className="container mx-auto px-6 max-w-7xl text-center">
          <h2 className="text-3xl md:text-4xl font-light text-white mb-4">
            Want results like these?
          </h2>
          <p className="text-white/60 mb-10 text-lg max-w-xl mx-auto">
            Tell us what you're trying to understand about your software — we'll tell you if we can help.
          </p>
          <a
            href="mailto:david@arrio.ai"
            className="inline-block bg-arrio-forest text-white px-8 py-3.5 rounded-md text-sm font-medium hover:bg-arrio-forest/90 transition-colors"
          >
            Get in touch
          </a>
        </div>
      </section>

      <LandingFooter />
    </div>
  );
};

export default Proof;
