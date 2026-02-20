import { useState } from "react";
import { Link } from "react-router-dom";
import LandingNavigation from "@/components/LandingNavigation";
import LandingFooter from "@/components/LandingFooter";
import { blogPosts } from "@/data/blogPosts";
import { usePageMeta } from "@/hooks/usePageMeta";
import { ChevronRight } from "lucide-react";

const CATEGORIES = ["ALL", "AI STRATEGY", "DUE DILIGENCE", "ENTERPRISE SOFTWARE"];

const Blog = () => {
  usePageMeta({
    path: "/blog",
    title: "Insights - Arrio",
    description: "Perspectives on AI visibility, software due diligence, and enterprise software strategy from the Arrio team.",
    noindex: true,
  });

  const [activeCategory, setActiveCategory] = useState("ALL");

  const filteredPosts =
    activeCategory === "ALL"
      ? blogPosts
      : blogPosts.filter((post) => post.category === activeCategory);

  return (
    <div className="min-h-screen bg-background">
      <LandingNavigation />

      {/* Hero */}
      <section className="bg-arrio-base-purple pt-40 pb-24">
        <div className="container mx-auto px-6 max-w-7xl">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex items-center gap-1.5 text-xs tracking-widest font-medium">
              <li>
                <Link to="/" className="text-white/50 hover:text-white transition-colors duration-200">Home</Link>
              </li>
              <li><ChevronRight className="w-3 h-3 text-white/30" /></li>
              <li aria-current="page" className="text-white">Insights</li>
            </ol>
          </nav>
          <p className="text-sm tracking-widest text-arrio-sage mb-6">INSIGHTS</p>
          <div className="w-12 h-0.5 bg-arrio-forest mb-8" />
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-light text-white mb-8 leading-tight max-w-3xl">
            Perspectives on software and AI.
          </h1>
          <p className="text-white/60 text-lg max-w-xl leading-relaxed">
            Analysis on AI visibility, due diligence, and what it takes to make enterprise software legible.
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-10 border-b border-border">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="flex flex-wrap gap-8">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`text-xs tracking-widest font-medium transition-colors duration-300 relative pb-1 ${
                  activeCategory === category
                    ? "text-arrio-forest"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {category}
                <span
                  className={`absolute bottom-0 left-0 w-full h-px bg-arrio-forest transition-transform duration-300 origin-left ${
                    activeCategory === category
                      ? "scale-x-100"
                      : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Posts Grid */}
      <section className="py-24">
        <div className="container mx-auto px-6 max-w-7xl">
          {filteredPosts.length === 0 ? (
            <p className="text-muted-foreground text-lg">No posts in this category yet.</p>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-16">
              {filteredPosts.map((post) => (
                <article key={post.id} className="group flex flex-col">
                  <Link to={`/blog/${post.id}`} className="block flex-1">
                    {/* Image */}
                    <div className="relative overflow-hidden mb-6 aspect-[16/9]">
                      <img
                        src={post.image}
                        alt={post.title}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-arrio-base-purple/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      {/* Category badge */}
                      <div className="absolute top-4 left-4 bg-arrio-base-purple/90 backdrop-blur-sm px-3 py-1">
                        <span className="text-xs text-arrio-sage font-medium tracking-wider">
                          {post.category}
                        </span>
                      </div>
                    </div>

                    {/* Meta */}
                    <div className="flex items-center text-xs text-muted-foreground space-x-3 mb-4 tracking-wide">
                      <span>{post.date}</span>
                      <span>·</span>
                      <span>{post.readTime}</span>
                      <span>·</span>
                      <span>{post.author}</span>
                    </div>

                    {/* Title */}
                    <h2 className="text-xl font-light text-arrio-base-purple mb-4 leading-snug group-hover:text-arrio-forest transition-colors duration-300">
                      {post.title}
                    </h2>

                    {/* Excerpt */}
                    <p className="text-muted-foreground leading-relaxed line-clamp-3 text-sm mb-6">
                      {post.excerpt}
                    </p>

                    {/* Read more */}
                    <span className="text-xs tracking-widest text-arrio-forest font-medium border-b border-arrio-forest/40 pb-0.5 group-hover:border-arrio-forest transition-colors duration-300">
                      READ MORE
                    </span>
                  </Link>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-arrio-base-purple">
        <div className="container mx-auto px-6 max-w-7xl text-center">
          <h2 className="text-3xl md:text-4xl font-light text-white mb-4">
            Want to talk about what you're seeing?
          </h2>
          <p className="text-white/60 mb-10 text-lg max-w-xl mx-auto">
            If any of these topics resonate, we'd like to hear about your context.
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

export default Blog;
