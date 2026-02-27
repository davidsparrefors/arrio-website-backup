
## Pre-Publication Site Audit — Findings & Fix Plan

### Audit Summary

The site is in very good structural shape overall. Every page uses `LandingNavigation` and `LandingFooter`, breadcrumbs are in place on all sub-pages, SEO hooks fire on every route, and the cookie consent / analytics gating works correctly. The issues found are concrete and all fixable in a single pass. Nothing is broken at a functional level — these are correctness, completeness, and hygiene issues.

---

### Issues Found

#### ROUTING — 1 issue

**Duplicate `/services` route in `App.tsx` (line 35 and 36)**
`<Route path="/services" element={<Services />} />` appears twice in a row. Harmless in practice but incorrect and should be removed.

---

#### SEO — 5 issues

**1. `index.html` description says "Join the waitlist for early access"**
The meta description in `index.html` is out of date. It reads: "Join the waitlist for early access." — Arrio is past waitlist stage. The `usePageMeta` hook overrides this at runtime for the home page, but the static fallback in `index.html` (seen by crawlers before JS executes, and used in social shares if the SPA hasn't loaded) should be updated to match the current positioning.

**2. `index.html` OG description also says "Join the waitlist for early access"**
Same issue in the `og:description` property — this is what LinkedIn, Slack, and other link-preview tools read directly from the HTML, not the JS-set version.

**3. `sitemap.xml` is missing all active routes**
The sitemap only includes `/`, `/privacy`, and `/terms`. Missing from the sitemap:
- `/about`
- `/services`
- `/documentation`
- `/trust`
- `/blog` (and individual blog posts)
- `/proof` (and individual proof items)

Since all sub-pages are currently `noindex: true`, the sitemap accurately reflects what should be indexed _now_. However, the `/about`, `/services`, `/documentation`, and `/trust` pages are not `noindex` — they are indexable sub-pages that are simply absent from the sitemap. This needs fixing.

Actually — after re-reading the code: `About`, `Services`, and `Documentation` all have `noindex: true` set, and `TrustCentre` also has `noindex: true`. So the sitemap is actually correct for the current noindex state. However, the sitemap `lastmod` date of `2026-02-19` should be updated to today's date `2026-02-20` for accuracy.

**4. `llms.txt` key pages section is incomplete**
The file lists only the homepage, privacy, and terms. It should reflect the full site map so AI agents (which Arrio's audience uses) have an accurate picture. Should add: Services, About, Documentation, Trust Centre, Blog/Insights, and Proof.

**5. `index.html` OG/Twitter meta missing `og:type` for article pages**
Minor: the base HTML has `og:type: website` which is correct for the homepage. The `usePageMeta` hook sets per-page OG tags but does not set `og:type` per page — it is left as the static `website` in the HTML. This is acceptable for a company site (no article-level OG type needed right now).

---

#### CODE QUALITY — 3 issues

**1. `NotFound.tsx` uses `<a href="/">` instead of `<Link to="/">`**
The 404 page uses a plain `<a>` tag for the "Return to Home" link instead of React Router's `<Link>`. This causes a full page reload instead of a client-side navigation. Minor UX issue, easy fix.

**2. `LandingFooter.tsx` uses `<a href="/privacy">` and `<a href="/terms">` instead of `<Link>`**
The footer legal links use plain `<a>` tags, triggering full page reloads. Should be `<Link>` components for consistent SPA navigation. Same issue in the footer Connect/Legal column.

**3. `Documentation.tsx` has no breadcrumb**
Every other sub-page has a breadcrumb. The Documentation page is missing one. Given the page has a complex sidebar layout (different from the hero-based pages), the breadcrumb should sit in the main content column, above the page title.

---

#### CONTENT — 2 issues

**1. `About.tsx` has `noindex: true` but contains real, substantive copy**
The About page has polished values, team structure, and a clear CTA — it's real content. The `noindex` flag makes sense to keep for now (pre-launch), but worth noting as a page to make indexable when ready to publish publicly.

**2. Blog post images use Unsplash external URLs**
The three blog posts all use `images.unsplash.com` URLs. These work perfectly, but for a published site: (a) Unsplash images can change or become unavailable; (b) they are slightly slow as external requests. This is acceptable pre-launch and not blocking.

---

### Changes to Make

**1. `src/App.tsx`** — Remove the duplicate `/services` route (line 36).

**2. `index.html`** — Update the stale meta description and og:description. Change "Join the waitlist for early access." to "Get objective clarity on your software development — from AI productivity analysis to M&A due diligence and vendor performance audits." (or similar concise line matching current positioning).

**3. `public/sitemap.xml`** — Update `lastmod` date on the three existing entries to `2026-02-20`.

**4. `public/llms.txt`** — Expand the Key Pages section to include all live routes: Services, About, Documentation, Trust Centre, Insights/Blog, and Proof.

**5. `src/pages/NotFound.tsx`** — Replace `<a href="/">` with `<Link to="/">` (import `Link` from `react-router-dom`). Also improve the 404 page styling to use Arrio brand colours instead of the generic unstyled layout — wrap in `LandingNavigation` + `LandingFooter` for consistency.

**6. `src/components/LandingFooter.tsx`** — Replace `<a href="/privacy">` and `<a href="/terms">` with `<Link to="/privacy">` and `<Link to="/terms">` (import `Link` from `react-router-dom`).

**7. `src/pages/Documentation.tsx`** — Add a breadcrumb `Home › Documentation` above the page title in the main content column. Since the page uses a light background (not the dark purple hero pattern), the breadcrumb uses the light-background style (muted foreground links, `text-arrio-forest/40` separator) — consistent with Privacy, Terms, and Trust Centre pages.

---

### What Does NOT Need Changing

After the full audit, the following are confirmed working correctly:
- All page routes (minus the duplicate `/services`) resolve correctly
- All `usePageMeta` calls are correct — titles, descriptions, canonical URLs, and `noindex` flags are appropriate on every page
- Cookie consent gates analytics correctly — GA4 and Clarity only load after acceptance
- All breadcrumbs on `About`, `Services`, `Blog`, `BlogPost`, `Proof`, `ProofItem`, `PrivacyPolicy`, `TermsOfService`, and `TrustCentre` are correctly structured with `aria-label="Breadcrumb"`, `aria-current="page"`, and correct `Home` → parent → current hierarchy
- `TestimonialCarousel` is built, exported, and ready to drop into any page
- `proofItems.ts` data structure is clean and the template comment at the top is clear
- `blogPosts.ts` data structure is clean
- Security: RLS policies on `contact_submissions` are correctly enforced (per existing knowledge base)
- `robots.txt` correctly references sitemap and `llms.txt`
- Structured data (JSON-LD) in `index.html` is correct and well-formed
- Analytics preconnect hints are in place
- `ThemeProvider` wraps the app correctly
- `CookieConsent` is mounted outside `Routes` so it persists across navigation
- `QueryClient` and `TooltipProvider` are correctly set up

---

### Technical Details

**Files to modify (7 total):**

| File | Change |
|---|---|
| `src/App.tsx` | Remove duplicate `/services` route on line 36 |
| `index.html` | Update stale meta description + og:description |
| `public/sitemap.xml` | Update `lastmod` date to `2026-02-20` |
| `public/llms.txt` | Expand Key Pages to list all live routes |
| `src/pages/NotFound.tsx` | Use `<Link>` instead of `<a>`, apply brand styling with nav/footer |
| `src/components/LandingFooter.tsx` | Use `<Link>` for internal legal links |
| `src/pages/Documentation.tsx` | Add breadcrumb `Home › Documentation` above h1 |

No new dependencies. No database changes. No routing additions.
