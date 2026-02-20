import { useParams, Link } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import LandingNavigation from "@/components/LandingNavigation";
import LandingFooter from "@/components/LandingFooter";
import { blogPosts } from "@/data/blogPosts";
import { usePageMeta } from "@/hooks/usePageMeta";
import { ChevronRight } from "lucide-react";

const BlogPost = () => {
  const { id } = useParams<{ id: string }>();
  const post = blogPosts.find((p) => p.id === id);

  usePageMeta({
    path: `/blog/${id}`,
    title: post ? `${post.title} - Arrio` : "Post Not Found - Arrio",
    description: post?.excerpt ?? "The blog post you're looking for could not be found.",
    noindex: true,
  });

  if (!post) {
    return (
      <div className="min-h-screen bg-background">
        <LandingNavigation />
        <div className="pt-48 pb-32">
          <div className="container mx-auto px-6 max-w-4xl text-center">
            <h1 className="text-4xl md:text-5xl font-light text-arrio-base-purple mb-8">
              Post Not Found
            </h1>
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-xs tracking-widest text-arrio-forest font-medium hover:text-arrio-base-purple transition-colors duration-300"
            >
              ← BACK TO INSIGHTS
            </Link>
          </div>
        </div>
        <LandingFooter />
      </div>
    );
  }

  const relatedPosts = blogPosts
    .filter((p) => p.id !== post.id && p.category === post.category)
    .slice(0, 2);

  return (
    <div className="min-h-screen bg-background">
      <LandingNavigation />

      <section className="bg-arrio-base-purple pt-40 pb-20">
        <div className="container mx-auto px-6 max-w-4xl">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-12">
            <ol className="flex items-center gap-1.5 text-xs tracking-widest font-medium">
              <li>
                <Link to="/" className="text-white/50 hover:text-white transition-colors duration-200">Home</Link>
              </li>
              <li><ChevronRight className="w-3 h-3 text-white/30" /></li>
              <li>
                <Link to="/blog" className="text-white/50 hover:text-white transition-colors duration-200">Insights</Link>
              </li>
              <li><ChevronRight className="w-3 h-3 text-white/30" /></li>
              <li aria-current="page" className="text-white truncate max-w-[200px] md:max-w-none">{post.title}</li>
            </ol>
          </nav>

          {/* Category + meta */}
          <div className="flex flex-wrap items-center gap-4 mb-8">
            <span className="text-xs tracking-widest text-arrio-forest font-medium bg-arrio-forest/10 px-3 py-1 rounded">
              {post.category}
            </span>
            <span className="text-white/50 text-xs">{post.date}</span>
            <span className="text-white/30 text-xs">·</span>
            <span className="text-white/50 text-xs">{post.readTime}</span>
            <span className="text-white/30 text-xs">·</span>
            <span className="text-white/50 text-xs">{post.author}</span>
          </div>

          <h1 className="text-3xl md:text-5xl lg:text-6xl font-light text-white mb-6 leading-tight">
            {post.title}
          </h1>
          <p className="text-white/60 text-lg leading-relaxed max-w-2xl">
            {post.excerpt}
          </p>
        </div>
      </section>

      {/* Featured Image */}
      <div className="container mx-auto px-6 max-w-4xl -mt-1">
        <div className="w-full aspect-[16/7] overflow-hidden">
          <img
            src={post.image}
            alt={post.title}
            loading="eager"
            decoding="async"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Article Body */}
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
              {post.content}
            </ReactMarkdown>
          </div>

          {/* Author block */}
          <div className="mt-16 pt-10 border-t border-border">
            <div className="flex items-center gap-5">
              <div className="w-14 h-14 rounded-full bg-arrio-sage/20 border border-arrio-sage/30 flex items-center justify-center shrink-0">
                <span className="text-arrio-forest font-medium text-lg">
                  {post.author.split(" ").map((n) => n[0]).join("")}
                </span>
              </div>
              <div>
                <p className="font-medium text-arrio-base-purple">{post.author}</p>
                <p className="text-sm text-muted-foreground">Arrio</p>
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* Related Posts */}
      {relatedPosts.length > 0 && (
        <section className="py-20 bg-arrio-sage/10">
          <div className="container mx-auto px-6 max-w-7xl">
            <p className="text-xs tracking-widest text-arrio-forest font-medium mb-4">MORE FROM ARRIO</p>
            <h3 className="text-2xl font-light text-arrio-base-purple mb-12">Related articles</h3>
            <div className="grid md:grid-cols-2 gap-10">
              {relatedPosts.map((related) => (
                <Link key={related.id} to={`/blog/${related.id}`} className="group flex flex-col">
                  <div className="aspect-[16/9] overflow-hidden mb-5">
                    <img
                      src={related.image}
                      alt={related.title}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <span className="text-xs tracking-widest text-arrio-forest font-medium mb-3">
                    {related.category}
                  </span>
                  <h4 className="text-lg font-light text-arrio-base-purple group-hover:text-arrio-forest transition-colors duration-300 mb-2 leading-snug">
                    {related.title}
                  </h4>
                  <p className="text-xs text-muted-foreground">
                    {related.date} · {related.readTime}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="py-20 bg-arrio-base-purple">
        <div className="container mx-auto px-6 max-w-7xl text-center">
          <h2 className="text-3xl md:text-4xl font-light text-white mb-4">
            Want to discuss what you're reading?
          </h2>
          <p className="text-white/60 mb-10 text-lg max-w-xl mx-auto">
            Reach out — we'd like to hear your perspective.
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

export default BlogPost;
