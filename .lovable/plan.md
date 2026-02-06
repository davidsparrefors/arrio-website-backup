

## SEO Fixes: Sitemap, Robots.txt, and Canonical Tags

### 1. Create XML Sitemap (`public/sitemap.xml`)

A static XML sitemap listing all public routes with `https://arrio.ai` as the base URL:

- `https://arrio.ai/`
- `https://arrio.ai/work`
- `https://arrio.ai/services`
- `https://arrio.ai/about`
- `https://arrio.ai/contact`
- `https://arrio.ai/blog`
- `https://arrio.ai/blog/sustainable-architecture-future`
- `https://arrio.ai/blog/minimalism-modern-living`
- `https://arrio.ai/blog/urban-planning-community-spaces`

### 2. Update `public/robots.txt`

Add a `Sitemap` directive at the bottom:

```
Sitemap: https://arrio.ai/sitemap.xml
```

### 3. Add Dynamic Canonical Tags

Create a small `useCanonical` hook that sets a `<link rel="canonical" href="https://arrio.ai/...">` tag in the document head based on the current route. This hook will be called in each page component (Index, Work, Services, About, Contact, Blog, BlogPost).

### Technical Details

**New files:**
- `public/sitemap.xml` -- static XML sitemap
- `src/hooks/useCanonical.ts` -- hook that updates `<link rel="canonical">` in `<head>`

**Modified files:**
- `public/robots.txt` -- add sitemap directive
- `src/pages/Index.tsx` -- add `useCanonical("/")`
- `src/pages/Work.tsx` -- add `useCanonical("/work")`
- `src/pages/Services.tsx` -- add `useCanonical("/services")`
- `src/pages/About.tsx` -- add `useCanonical("/about")`
- `src/pages/Contact.tsx` -- add `useCanonical("/contact")`
- `src/pages/Blog.tsx` -- add `useCanonical("/blog")`
- `src/pages/BlogPost.tsx` -- add `useCanonical(\`/blog/${id}\`)`

**Note:** When new blog posts are added in the future, the sitemap will need to be updated manually since it's a static file. If blog content becomes dynamic (from a database), the sitemap could be generated via a backend function instead.
