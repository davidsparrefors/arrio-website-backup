
## Changes Overview

### 1. Remove `/contact` Route
The `/contact` route currently renders `InactivePage`. It will be removed entirely from `src/App.tsx`. Anyone visiting `/contact` will see the standard `NotFound` page instead, which is the correct behaviour. No other files reference this route in any meaningful navigation.

---

### 2. Build `/services` Page

A full-featured, brand-aligned Services page at the existing `/services` route, currently pointing to `InactivePage`. It will follow the same structure as `About.tsx` — using `LandingNavigation`, `LandingFooter`, `usePageMeta` with `noindex: true`, and the established brand token conventions.

---

### Page Structure (top to bottom)

**1. Hero Block**
Dark `arrio-base-purple` background, full-width banner with:
- Eyebrow label: `SERVICES`
- Large headline: "What We Do, and Who We Do It For"
- Short description placeholder

**2. What We Do — Service Cards**
Four service tiles in a 2×2 grid, one per core offering. Each card has a number label, title, description, and a forest-green accent border. Using the exact data already in `src/components/Services.tsx` as a foundation:
- **01 — AI Visibility Analysis**: Code-first productivity measurement for internal teams and vendors
- **02 — M&A Technical Due Diligence**: Audit-grade software asset valuation
- **03 — Vendor Performance Audits**: Third-party spend accountability and benchmarking
- **04 — AI-Native Transformation Advisory**: Strategic guidance on decoupling headcount from growth

**3. Who We Do It For — Audience Section**
A two-column grid of audience personas (same data as `LandingOverview` but expanded into a richer layout). Each persona gets a card with a bold title and a deeper description. Backgrounds alternate `bg-background` / `bg-arrio-sage/10` for visual rhythm. Personas:
- C-Level Executives
- Procurement Teams
- M&A & Due Diligence
- AI-Native Transformation Leaders

**4. How It Works — Three-Step Process**
A horizontal three-step strip on a light `arrio-sage/10` background:
1. Scoping & Data Access
2. Analysis & Benchmarking
3. Insight Delivery

Each step has a numbered circle, title, and short placeholder description. Arrows connect the steps on desktop.

**5. Case Studies / Customer Stories**
A section heading "Case Studies" with a `border-l-2 border-arrio-forest` accent. Three case study cards in a grid, each containing:
- Industry label (e.g. "Financial Services", "Technology", "Private Equity")
- Placeholder headline (e.g. "Identifying £2M in Hidden Dev Spend")
- Short paragraph placeholder
- A subtle `bg-arrio-sage/10` card background

All cards clearly marked as "Case study coming soon" placeholders for easy population later.

**6. Testimonials**
A `bg-arrio-base-purple` full-width section with two large testimonial quote cards side-by-side. Each contains:
- A large `"` quote mark in `arrio-forest`
- Placeholder quote text in white/70
- Placeholder name and company attribution
- Clearly marked as placeholders

**7. CTA Block**
Reuses the same CTA pattern as `LandingCTA.tsx`: gradient background, headline "Ready to see what your software is really doing?", and a mailto button linking to `david@arrio.ai`.

---

### Technical Details

**Files to create:**
- `src/pages/Services.tsx` — note: there is already a `src/pages/Services.tsx` in the codebase (shown in the initial file listing) but it currently renders a very minimal layout. This will be fully replaced.

**Files to modify:**
- `src/App.tsx`:
  - Remove the `/contact` route entirely
  - Replace `<Route path="/services" element={<InactivePage path="/services" title="Services" />} />` with `<Route path="/services" element={<Services />} />`
  - Add `import Services from "./pages/Services";`

**Styling:**
- Follows exactly the same patterns as `About.tsx` and `TrustCentre.tsx`
- `LandingNavigation` + `LandingFooter` wrappers
- `max-w-7xl mx-auto` containers
- `border-l-2 border-arrio-forest` accent marks
- `bg-arrio-sage/10` alternating section backgrounds
- `arrio-base-purple` for hero and testimonials backgrounds
- lucide-react icons: `BarChart2`, `Search`, `Users`, `TrendingUp`, `ChevronRight`, `Quote`

**SEO:**
- `noindex: true` — hidden from search engines
- Title: `"Services - Arrio"`

**No new dependencies** needed.
