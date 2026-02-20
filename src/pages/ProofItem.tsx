import { useParams, Link } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import { ChevronRight, Quote } from "lucide-react";
import LandingNavigation from "@/components/LandingNavigation";
import LandingFooter from "@/components/LandingFooter";
import { proofItems } from "@/data/proofItems";
import { usePageMeta } from "@/hooks/usePageMeta";

// ─── Helpers ────────────────────────────────────────────────────────────────

function Initials({ name, size = "lg" }: { name?: string; size?: "sm" | "lg" }) {
  const initials = name
    ? name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .slice(0, 2)
    : "?";
  const dim = size === "lg" ? "w-20 h-20" : "w-12 h-12";
  const text = size === "lg" ? "text-2xl" : "text-base";
  return (
    <div
      className={`${dim} rounded-full bg-arrio-sage/20 border border-arrio-sage/30 flex items-center justify-center shrink-0`}
    >
      <span className={`${text} font-medium text-arrio-forest`}>{initials}</span>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────

const ProofItem = () => {
  const { id } = useParams<{ id: string }>();
  const item = proofItems.find((p) => p.id === id);

  usePageMeta({
    path: `/proof/${id}`,
    title: item
      ? `${item.clientName} — ${item.headline} | Arrio`
      : "Story Not Found — Arrio",
    description: item?.summary ?? "The client story you're looking for could not be found.",
    noindex: true,
  });

  // ── Not found ──────────────────────────────────────────────────────────────
  if (!item) {
    return (
      <div className="min-h-screen bg-background">
        <LandingNavigation />
        <div className="pt-48 pb-32">
          <div className="container mx-auto px-6 max-w-4xl text-center">
            <h1 className="text-4xl md:text-5xl font-light text-arrio-base-purple mb-8">
              Story Not Found
            </h1>
            <Link
              to="/proof"
              className="inline-flex items-center gap-2 text-xs tracking-widest text-arrio-forest font-medium hover:text-arrio-base-purple transition-colors duration-300"
            >
              ← BACK TO PROOF
            </Link>
          </div>
        </div>
        <LandingFooter />
      </div>
    );
  }

  const typeLabel =
    item.type === "case-study"
      ? "CASE STUDY"
      : item.type === "testimonial"
      ? "TESTIMONIAL"
      : "CASE STUDY + TESTIMONIAL";

  const relatedItems = proofItems
    .filter((p) => p.id !== item.id && p.industry === item.industry)
    .slice(0, 2);

  return (
    <div className="min-h-screen bg-background">
      <LandingNavigation />

      {/* ── Hero ──────────────────────────────────────────────────────────── */}
      <section className="bg-arrio-base-purple pt-40 pb-24">
        <div className="container mx-auto px-6 max-w-4xl">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-12">
            <ol className="flex items-center gap-1.5 text-xs tracking-widest font-medium">
              <li>
                <Link to="/" className="text-white/50 hover:text-white transition-colors duration-200">Home</Link>
              </li>
              <li><ChevronRight className="w-3 h-3 text-white/30" /></li>
              <li>
                <Link to="/proof" className="text-white/50 hover:text-white transition-colors duration-200">Proof</Link>
              </li>
              <li><ChevronRight className="w-3 h-3 text-white/30" /></li>
              <li aria-current="page" className="text-white truncate max-w-[200px] md:max-w-none">{item.clientName}</li>
            </ol>
          </nav>

          {/* Meta badges */}
          <div className="flex flex-wrap items-center gap-3 mb-8">
            <span className="text-xs tracking-widest text-arrio-forest font-medium bg-arrio-forest/10 px-3 py-1 rounded">
              {item.industry}
            </span>
            <span className="text-xs tracking-widest text-arrio-sage/70 font-medium bg-white/5 px-3 py-1 rounded">
              {typeLabel}
            </span>
            {item.tags?.map((tag) => (
              <span
                key={tag}
                className="text-xs tracking-widest text-white/50 font-medium bg-white/5 px-3 py-1 rounded"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Client name + headline */}
          <p className="text-arrio-sage text-sm font-medium tracking-widest mb-4">
            {item.clientName.toUpperCase()}
          </p>
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-light text-white mb-8 leading-tight">
            {item.headline}
          </h1>

          {/* Pull quote */}
          <div className="border-l-2 border-arrio-forest pl-8 mt-10">
            <p className="text-xl md:text-2xl font-light text-white/80 leading-relaxed italic">
              "{item.quote}"
            </p>
          </div>
        </div>
      </section>

      {/* ── Person Attribution ─────────────────────────────────────────────── */}
      {item.personName && (
        <section className="py-12 border-b border-border">
          <div className="container mx-auto px-6 max-w-4xl">
            <div className="flex items-center gap-6">
              {item.personPhoto ? (
                <img
                  src={item.personPhoto}
                  alt={item.personName}
                  className="w-20 h-20 rounded-full object-cover border border-border"
                />
              ) : (
                <Initials name={item.personName} size="lg" />
              )}
              <div>
                <p className="text-xl font-light text-arrio-base-purple">{item.personName}</p>
                {item.personRole && (
                  <p className="text-sm text-muted-foreground mt-1">{item.personRole}</p>
                )}
                {item.clientName && (
                  <p className="text-sm text-arrio-forest mt-0.5">{item.clientName}</p>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ── Stats Strip ───────────────────────────────────────────────────── */}
      {item.stats && item.stats.length > 0 && (
        <section className="py-16 border-b border-border bg-arrio-sage/5">
          <div className="container mx-auto px-6 max-w-4xl">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
              {item.stats.map((stat) => (
                <div key={stat.label} className="text-center md:text-left">
                  <p className="text-4xl md:text-5xl font-light text-arrio-forest mb-2">
                    {stat.value}
                  </p>
                  <p className="text-sm text-muted-foreground leading-snug">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Video Embed ───────────────────────────────────────────────────── */}
      {item.videoUrl && (
        <section className="py-20">
          <div className="container mx-auto px-6 max-w-4xl">
            <div className="relative w-full aspect-video rounded-md overflow-hidden border border-border">
              <iframe
                src={item.videoUrl}
                title={item.videoCaption ?? `${item.clientName} — video`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="absolute inset-0 w-full h-full"
              />
            </div>
            {item.videoCaption && (
              <p className="mt-4 text-sm text-muted-foreground text-center">{item.videoCaption}</p>
            )}
          </div>
        </section>
      )}

      {/* ── Narrative Body ────────────────────────────────────────────────── */}
      {item.bodyContent && (
        <article className="py-20">
          <div className="container mx-auto px-6 max-w-3xl">
            <div className="prose prose-lg max-w-none">
              <ReactMarkdown
                components={{
                  h1: ({ children }) => (
                    <h1 className="text-3xl md:text-4xl font-light text-arrio-base-purple mb-8 mt-12 leading-tight">
                      {children}
                    </h1>
                  ),
                  h2: ({ children }) => (
                    <h2 className="text-2xl md:text-3xl font-light text-arrio-base-purple mb-6 mt-10 leading-snug">
                      {children}
                    </h2>
                  ),
                  h3: ({ children }) => (
                    <h3 className="text-lg md:text-xl font-medium text-arrio-base-purple mb-4 mt-8">
                      {children}
                    </h3>
                  ),
                  p: ({ children }) => (
                    <p className="mb-6 text-muted-foreground leading-relaxed text-base">
                      {children}
                    </p>
                  ),
                  ul: ({ children }) => (
                    <ul className="ml-6 mb-6 space-y-2 list-disc">{children}</ul>
                  ),
                  ol: ({ children }) => (
                    <ol className="ml-6 mb-6 space-y-2 list-decimal">{children}</ol>
                  ),
                  li: ({ children }) => (
                    <li className="text-muted-foreground text-base leading-relaxed">{children}</li>
                  ),
                  strong: ({ children }) => (
                    <strong className="text-arrio-base-purple font-medium">{children}</strong>
                  ),
                  blockquote: ({ children }) => (
                    <blockquote className="border-l-2 border-arrio-forest pl-6 my-8 italic text-muted-foreground">
                      {children}
                    </blockquote>
                  ),
                }}
              >
                {item.bodyContent}
              </ReactMarkdown>
            </div>
          </div>
        </article>
      )}

      {/* ── Large Blockquote ──────────────────────────────────────────────── */}
      <section className="py-24 bg-arrio-sage/10">
        <div className="container mx-auto px-6 max-w-4xl text-center">
          <Quote className="w-12 h-12 text-arrio-sage mx-auto mb-8" />
          <p className="text-2xl md:text-3xl lg:text-4xl font-light text-arrio-base-purple leading-relaxed italic mb-10">
            "{item.quote}"
          </p>
          {item.personName && (
            <div className="flex items-center justify-center gap-3">
              <Initials name={item.personName} size="sm" />
              <div className="text-left">
                <p className="text-sm font-medium text-arrio-base-purple">{item.personName}</p>
                {item.personRole && (
                  <p className="text-xs text-muted-foreground">{item.personRole}</p>
                )}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ── Related Items ─────────────────────────────────────────────────── */}
      {relatedItems.length > 0 && (
        <section className="py-20">
          <div className="container mx-auto px-6 max-w-7xl">
            <p className="text-xs tracking-widest text-arrio-forest font-medium mb-4">MORE FROM ARRIO</p>
            <h3 className="text-2xl font-light text-arrio-base-purple mb-12">Related stories</h3>
            <div className="grid md:grid-cols-2 gap-8">
              {relatedItems.map((related) => (
                <Link
                  key={related.id}
                  to={`/proof/${related.id}`}
                  className="group border border-border p-8 hover:border-arrio-forest/40 transition-colors duration-300"
                >
                  <span className="text-xs tracking-widest text-arrio-forest font-medium block mb-4">
                    {related.industry.toUpperCase()}
                  </span>
                  <h4 className="text-lg font-light text-arrio-base-purple group-hover:text-arrio-forest transition-colors duration-300 mb-3 leading-snug">
                    {related.headline}
                  </h4>
                  <p className="text-sm text-muted-foreground line-clamp-2 italic">
                    "{related.quote}"
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── CTA ───────────────────────────────────────────────────────────── */}
      <section className="py-20 bg-arrio-base-purple">
        <div className="container mx-auto px-6 max-w-7xl text-center">
          <h2 className="text-3xl md:text-4xl font-light text-white mb-4">
            Want results like these?
          </h2>
          <p className="text-white/60 mb-10 text-lg max-w-xl mx-auto">
            Tell us what you're trying to understand about your software.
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

export default ProofItem;
