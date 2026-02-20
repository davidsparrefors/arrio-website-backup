
## Blog Pages — `/blog` and `/blog/:id`

### Your CMS Question — How Blog Management Works

There are two realistic options for managing blog content in this project:

**Option A — File-based (recommended for now)**
Blog posts live in `src/data/blogPosts.ts` as a structured TypeScript data file. To add or edit a post, you either:
- Tell me in chat ("Add a blog post about X") and I write it for you directly
- Switch to the Code Editor view in Lovable and edit the file yourself

This is clean, version-controlled, fast, and costs zero extra infrastructure. It works well for a low-to-medium publishing cadence.

**Option B — Database-backed CMS (for scale)**
Posts could be stored in the Lovable Cloud database with a simple admin dashboard (protected by a password/login) where you fill in a form and publish. This is more work to set up but gives a non-technical interface. Worth doing when you have a steady publishing cadence or multiple authors.

For now, the plan uses Option A — the file-based approach — which is already half-built. We'll clean up the data structure, replace the sample architecture content with Arrio-relevant placeholder posts, and wire up the `/blog` and `/blog/:id` routes properly. The data file is structured so it's trivially easy to add a new post later.

---

### What Already Exists (and needs updating)

- `src/pages/Blog.tsx` — exists, fully built with category filtering, grid layout, newsletter section
- `src/pages/BlogPost.tsx` — exists, fully built with ReactMarkdown rendering, related posts, author block
- `src/data/blogPosts.ts` — exists with 3 sample architecture posts (wrong content for Arrio)

Both page files are styled for an architecture firm, not Arrio. They use `Navigation` (wrong component — should be `LandingNavigation`) and lack brand colour alignment. The data has wrong categories, topics, and images.

---

### Changes Overview

**1. Update `src/data/blogPosts.ts`**
Replace the 3 architecture placeholder posts with 3 Arrio-relevant placeholder posts covering realistic topics. New categories: `AI STRATEGY`, `DUE DILIGENCE`, `ENTERPRISE SOFTWARE`. Each post will have a proper structure with placeholder markdown body content ready to be replaced. Images will use a neutral placeholder rather than wrong architecture photos.

New placeholder posts:
- **"What AI Visibility Actually Means for Enterprise Software Teams"** — Category: AI STRATEGY
- **"Five Red Flags in Software Due Diligence That M&A Teams Miss"** — Category: DUE DILIGENCE
- **"How to Measure Vendor AI Adoption Without Asking the Vendor"** — Category: ENTERPRISE SOFTWARE

**2. Rewrite `src/pages/Blog.tsx`**
- Swap `Navigation` → `LandingNavigation` + `LandingFooter` for consistent site framing
- Update category filters to match new categories (`ALL`, `AI STRATEGY`, `DUE DILIGENCE`, `ENTERPRISE SOFTWARE`)
- Align hero section styling with brand patterns: `arrio-base-purple` hero, `arrio-forest` accents, `arrio-sage/10` section backgrounds
- Remove the newsletter section (not needed — CTA button is the contact mechanism)
- Add a clean CTA block at the bottom consistent with other pages
- Apply `usePageMeta` with `noindex: true`

**3. Rewrite `src/pages/BlogPost.tsx`**
- Swap `Navigation` → `LandingNavigation` + `LandingFooter`
- Align typography and colour tokens with the brand (headings in `arrio-base-purple`, accents in `arrio-forest`)
- Author block: replace generic placeholder with a cleaner Arrio-branded format
- Related posts section: keep but re-style
- Apply `usePageMeta` with `noindex: true`

**4. Update `src/App.tsx`**
Replace:
```tsx
<Route path="/blog" element={<InactivePage path="/blog" title="Insights" />} />
<Route path="/blog/:id" element={<InactivePage path="/blog" title="Blog Post" />} />
```
With:
```tsx
<Route path="/blog" element={<Blog />} />
<Route path="/blog/:id" element={<BlogPost />} />
```

---

### Adding New Blog Posts (How-To)

Once live, adding a new post is a single step — append an entry to the `blogPosts` array in `src/data/blogPosts.ts`:

```
{
  id: "my-post-slug",          // becomes the URL: /blog/my-post-slug
  title: "Post Title",
  excerpt: "Short summary shown on the blog listing card.",
  content: `# Post Title\n\nWrite your full post in markdown here.`,
  author: "Author Name",
  date: "2026-02-20",
  readTime: "5 min read",
  category: "AI STRATEGY",     // must match one of the filter categories
  image: "/path/to/image.jpg"  // or a URL
}
```

You can either do this yourself in the code editor, or just tell me the post content and I'll add it for you.

---

### Technical Details

**Files to modify:**
- `src/data/blogPosts.ts` — replace sample content with 3 Arrio-relevant placeholder posts
- `src/pages/Blog.tsx` — full rewrite for brand alignment, correct nav/footer, updated categories
- `src/pages/BlogPost.tsx` — full rewrite for brand alignment, correct nav/footer
- `src/App.tsx` — activate the two blog routes

**Styling patterns (consistent with About/Services):**
- `LandingNavigation` + `LandingFooter` wrappers
- `bg-arrio-base-purple` hero with white text
- `arrio-forest` for category badges and accent lines
- `arrio-sage/10` for alternating section backgrounds
- `max-w-7xl mx-auto` containers
- `noindex: true` on both pages

**No new dependencies** — `react-markdown` is already installed.
