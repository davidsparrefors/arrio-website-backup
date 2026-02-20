// ─────────────────────────────────────────────────────────────────────────────
// TestimonialCarousel — Reusable embla-carousel testimonial component
//
// Usage:
//   import TestimonialCarousel from "@/components/TestimonialCarousel";
//
//   // All items with a quote (default):
//   <TestimonialCarousel />
//
//   // Specific items only:
//   <TestimonialCarousel items={featuredProofItems} />
//
//   // Custom title:
//   <TestimonialCarousel title="What clients say" />
// ─────────────────────────────────────────────────────────────────────────────

import { useCallback, useEffect, useRef, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { Link } from "react-router-dom";
import { proofItems, type ProofItem } from "@/data/proofItems";

interface TestimonialCarouselProps {
  items?: ProofItem[];
  title?: string;
  showReadMore?: boolean;
  autoPlayInterval?: number; // ms, default 5000
}

function Initials({ name }: { name?: string }) {
  const initials = name
    ? name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .slice(0, 2)
    : "?";
  return (
    <div className="w-12 h-12 rounded-full bg-arrio-sage/20 border border-arrio-sage/40 flex items-center justify-center shrink-0">
      <span className="text-sm font-medium text-arrio-forest">{initials}</span>
    </div>
  );
}

const TestimonialCarousel = ({
  items,
  title,
  showReadMore = true,
  autoPlayInterval = 5000,
}: TestimonialCarouselProps) => {
  // Default: all items that have a quote
  const slides = items ?? proofItems.filter((i) => i.quote);

  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);
  const [isPaused, setIsPaused] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Sync selected index
  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    setScrollSnaps(emblaApi.scrollSnapList());
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi, onSelect]);

  // Auto-play
  useEffect(() => {
    if (!emblaApi || isPaused || slides.length <= 1) return;
    intervalRef.current = setInterval(() => {
      emblaApi.scrollNext();
    }, autoPlayInterval);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [emblaApi, isPaused, autoPlayInterval, slides.length]);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);
  const scrollTo = useCallback((i: number) => emblaApi?.scrollTo(i), [emblaApi]);

  if (slides.length === 0) return null;

  return (
    <section
      className="py-24 bg-arrio-base-purple"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="container mx-auto px-6 max-w-7xl">
        {/* Section header */}
        <div className="text-center mb-16">
          {title && (
            <p className="text-sm tracking-widest text-arrio-sage mb-4">{title.toUpperCase()}</p>
          )}
          {!title && (
            <p className="text-sm tracking-widest text-arrio-sage mb-4">CLIENT PROOF</p>
          )}
          <div className="w-12 h-0.5 bg-arrio-forest mx-auto" />
        </div>

        {/* Carousel */}
        <div className="relative">
          <div ref={emblaRef} className="overflow-hidden">
            <div className="flex">
              {slides.map((item) => (
                <div
                  key={item.id}
                  className="flex-none w-full min-w-0 px-4 md:px-16 lg:px-24"
                >
                  <div className="max-w-3xl mx-auto text-center">
                    {/* Large quote icon */}
                    <Quote className="w-10 h-10 text-arrio-forest mx-auto mb-8 opacity-60" />

                    {/* Quote text */}
                    <blockquote className="text-xl md:text-2xl lg:text-3xl font-light text-white leading-relaxed italic mb-12">
                      "{item.quote}"
                    </blockquote>

                    {/* Attribution */}
                    <div className="flex items-center justify-center gap-4 mb-8">
                      {item.personPhoto ? (
                        <img
                          src={item.personPhoto}
                          alt={item.personName ?? ""}
                          className="w-12 h-12 rounded-full object-cover border border-arrio-sage/30"
                        />
                      ) : (
                        <Initials name={item.personName} />
                      )}
                      <div className="text-left">
                        {item.personName && (
                          <p className="text-sm font-medium text-white">{item.personName}</p>
                        )}
                        {item.personRole && (
                          <p className="text-xs text-arrio-sage/70 mt-0.5">{item.personRole}</p>
                        )}
                        <p className="text-xs text-arrio-forest mt-0.5 font-medium">
                          {item.industry}
                        </p>
                      </div>
                    </div>

                    {/* Logo (if available) */}
                    {item.logo && (
                      <img
                        src={item.logo}
                        alt={`${item.clientName} logo`}
                        className="h-8 object-contain mx-auto opacity-50 mb-8"
                      />
                    )}

                    {/* Read more link */}
                    {showReadMore && (
                      <Link
                        to={`/proof/${item.id}`}
                        className="inline-flex items-center gap-2 text-xs tracking-widest text-arrio-sage hover:text-white transition-colors duration-300 font-medium border-b border-arrio-sage/40 hover:border-white pb-0.5"
                      >
                        READ FULL STORY
                      </Link>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Prev / Next arrows */}
          {slides.length > 1 && (
            <>
              <button
                onClick={scrollPrev}
                aria-label="Previous testimonial"
                className="absolute left-0 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center rounded-full border border-white/20 text-white/60 hover:text-white hover:border-white/40 transition-colors duration-300"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={scrollNext}
                aria-label="Next testimonial"
                className="absolute right-0 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center rounded-full border border-white/20 text-white/60 hover:text-white hover:border-white/40 transition-colors duration-300"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}
        </div>

        {/* Dot indicators */}
        {scrollSnaps.length > 1 && (
          <div className="flex justify-center gap-3 mt-12">
            {scrollSnaps.map((_, index) => (
              <button
                key={index}
                onClick={() => scrollTo(index)}
                aria-label={`Go to testimonial ${index + 1}`}
                className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                  index === selectedIndex
                    ? "bg-arrio-forest w-6"
                    : "bg-white/30 hover:bg-white/50"
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default TestimonialCarousel;
