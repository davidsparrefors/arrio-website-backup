

## SEO Indexing and Performance Improvements

### Current State

The site has a solid foundation: canonical URLs on every page, a sitemap, and robots.txt. However, several gaps hurt indexing and Core Web Vitals scores.

### Issues Found

**Indexing problems:**
1. Every page serves the same `<title>` and `<meta description>` from `index.html` -- Google sees duplicate metadata across all routes
2. Sitemap is missing `/privacy` and `/terms` pages
3. Sitemap has no `<lastmod>`, `<changefreq>`, or `<priority>` hints
4. OG image uses a relative path (`/og-image.png`) instead of an absolute URL -- social crawlers may not resolve it
5. No `og:url` meta tag
6. No structured data (JSON-LD) for Organization or WebSite schema -- misses rich result opportunities and knowledge panel eligibility

**Performance problems (Core Web Vitals / Page Experience):**
7. Hero and blog images have no `loading="lazy"` attribute -- all images load eagerly even below the fold
8. Images have no explicit `width`/`height` attributes -- causes Cumulative Layout Shift (CLS)
9. No `<link rel="preconnect">` for Google Analytics or Clarity domains (loaded after consent, but when they do load, the connection handshake adds latency)

---

### Plan

#### 1. Create a `usePageMeta` hook
A new hook (`src/hooks/usePageMeta.ts`) that dynamically sets per-page `<title>`, `<meta name="description">`, `og:title`, `og:description`, and `og:url` in the document head. This replaces the current `useCanonical` hook (which only sets the canonical link) with a more complete solution that still includes canonical URL management.

#### 2. Add per-page metadata to every route
Each page component will call `usePageMeta` with its specific title and description:

| Page | Title | Description (abbreviated) |
|---|---|---|
| `/` | Arrio: Software Visibility in the AI Era | Navigating the Organisational Transformation... |
| `/work` | Our Work - Arrio | A curated selection of projects... |
| `/services` | Services - Arrio | Our range of services... |
| `/about` | About - Arrio | Learn about the team... |
| `/contact` | Contact - Arrio | Get in touch with Arrio... |
| `/blog` | Insights - Arrio | Architecture, design, and experience... |
| `/blog/:id` | [Post Title] - Arrio | [Post excerpt] |
| `/privacy` | Privacy Policy - Arrio | How Arrio collects and uses data... |
| `/terms` | Terms of Service - Arrio | Terms governing use of arrio.ai... |
| `404` | Page Not Found - Arrio | The page you're looking for... |

#### 3. Fix OG image URLs
Change `content="/og-image.png"` to `content="https://arrio.ai/og-image.png"` in `index.html`, and add `og:url` meta tag.

#### 4. Update sitemap
Add `/privacy` and `/terms` URLs. Add `<lastmod>` dates and `<priority>` values (homepage 1.0, main pages 0.8, blog posts 0.6, legal pages 0.3).

#### 5. Add JSON-LD structured data
Add an `Organization` and `WebSite` schema script to `index.html`:
- Organization: name, url, logo, contactPoint, sameAs (LinkedIn)
- WebSite: name, url

#### 6. Image performance optimizations
- Add `loading="lazy"` to all below-the-fold images (blog grids, project grids, blog post images)
- Keep hero image eager (it's above the fold)
- Add explicit `width` and `height` attributes where possible to prevent CLS
- Add `decoding="async"` to offscreen images

#### 7. Add preconnect hints
Add `<link rel="preconnect">` for `https://www.googletagmanager.com` and `https://www.clarity.ms` in `index.html` so that when consent is given, the TLS handshake is already done.

---

### Technical Details

**Files to create:**
- `src/hooks/usePageMeta.ts` -- new hook replacing `useCanonical`, sets title, description, canonical, og:title, og:description, og:url

**Files to modify:**
- `index.html` -- absolute OG image URL, og:url tag, JSON-LD script, preconnect hints
- `public/sitemap.xml` -- add missing pages, lastmod, priority
- `src/pages/Index.tsx` -- switch to `usePageMeta`
- `src/pages/Work.tsx` -- switch to `usePageMeta`
- `src/pages/Services.tsx` -- switch to `usePageMeta`
- `src/pages/About.tsx` -- switch to `usePageMeta`
- `src/pages/Contact.tsx` -- switch to `usePageMeta`
- `src/pages/Blog.tsx` -- switch to `usePageMeta`
- `src/pages/BlogPost.tsx` -- switch to `usePageMeta` with dynamic post title/description
- `src/pages/PrivacyPolicy.tsx` -- add `usePageMeta`
- `src/pages/TermsOfService.tsx` -- add `usePageMeta`
- `src/pages/NotFound.tsx` -- add `usePageMeta` (with noindex meta)
- `src/components/LandingHero.tsx` -- add `decoding="async"` to hero background
- `src/pages/Work.tsx` -- add `loading="lazy"` and dimensions to project images
- `src/pages/Blog.tsx` -- add `loading="lazy"` and dimensions to blog images
- `src/pages/BlogPost.tsx` -- add `loading="lazy"` to related post images

**File to delete (optional):**
- `src/hooks/useCanonical.ts` -- replaced by `usePageMeta`

