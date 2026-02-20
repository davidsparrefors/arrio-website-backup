
## Proof Page — `/proof` and `/proof/:id`

### Overview

A dedicated "proof" section — the social credibility layer of the site — covering customer testimonials and case studies in depth. The architecture mirrors the blog system exactly: a data file drives both a listing page and individual detail pages, with a reusable `TestimonialCarousel` component that can be dropped into the landing page or any other page.

The page is not linked anywhere and is set to `noindex: true` until you're ready to promote it.

---

### How Content Management Works

Same as the blog — file-based. All proof entries live in `src/data/proofItems.ts`. To add a new case or testimonial, either tell me the details in chat and I'll add it, or edit the file directly in the code editor.

Each entry is a single structured object. Because individual proof pages can contain both video and large quotes and numbers, each field is optional — you only populate what's relevant for that customer story.

---

### Data Structure — `src/data/proofItems.ts`

Each proof item will have:

```ts
{
  id: string                      // URL slug: /proof/my-client
  type: "case-study" | "testimonial" | "both"
  featured: boolean               // shown in the "featured" spotlight section
  industry: string                // e.g. "Financial Services"
  clientName: string              // e.g. "Global Investment Bank"
  logo?: string                   // path to client logo (optional)
  personName?: string             // name for the testimonial attribution
  personRole?: string             // e.g. "CTO, Acme Corp"
  personPhoto?: string            // circular portrait photo URL
  quote: string                   // the pull quote (used in carousel + listing)
  headline: string                // case study headline, e.g. "£2M in hidden dev spend uncovered"

  // --- Detail page fields ---
  summary: string                 // 1–2 sentence summary shown on listing cards
  videoUrl?: string               // YouTube/Vimeo embed URL (optional)
  videoCaption?: string
  stats?: Array<{                 // large impact numbers
    value: string                 // e.g. "£2M"
    label: string                 // e.g. "Hidden spend identified"
  }>
  bodyContent?: string            // full markdown narrative (same as blog)
  tags?: string[]                 // e.g. ["M&A", "Vendor Audit"]
}
```

Starting with 4 placeholder entries across the two types and three industries — ready to be replaced with real content.

---

### Page Structure

**`/proof` — Listing Page**

1. Hero (purple banner): eyebrow "PROOF" / large headline "What Our Clients Achieve"
2. Featured Section: 1–2 items with `featured: true` shown large with extra prominence — a big quote, the logo, the person photo, and a "Read the full story" link. This gives you a spotlight for your best case.
3. Filter bar: `ALL` / `CASE STUDIES` / `TESTIMONIALS` — same filter pattern as Blog
4. Grid of all proof items: cards showing logo (or placeholder), industry tag, quote excerpt, headline, person attribution and "Read more" link
5. CTA block (purple): mailto button

**`/proof/:id` — Individual Detail Page**

A flexible template with sections that render only when their data is populated:

1. Hero (purple): industry tag, client name, headline, and the core quote large and prominent
2. Person attribution block: circular photo placeholder, name, role, company
3. Stats strip (if `stats` has entries): large numbers side by side in `arrio-forest` colour — e.g. "£2M — Hidden spend identified", "40% — Productivity uplift measured"
4. Video embed section (if `videoUrl` present): full-width responsive iframe embed with caption
5. Full narrative body (if `bodyContent` present): rendered via `ReactMarkdown` with the same prose styling as `BlogPost`
6. A large blockquote section: the `quote` field displayed very large with a `"` mark, full width, centred on `arrio-sage/10` background
7. Back to proof link + CTA block

---

### Reusable Carousel Component — `src/components/TestimonialCarousel.tsx`

This is the key reusability feature. A standalone component that:
- Takes an optional `items` prop (defaults to all `proofItems` with a quote)
- Displays one testimonial at a time using the existing `embla-carousel-react` (already installed)
- Each slide shows: logo (or client name), circular person photo (or initials fallback), quote text, name, role
- Auto-advances every 5 seconds with pause-on-hover
- Dot indicators + prev/next arrows in brand colours
- Can be used on the landing page, services page, or anywhere else

Usage example (for the landing page later):
```tsx
import TestimonialCarousel from "@/components/TestimonialCarousel";
// Drop in anywhere:
<TestimonialCarousel />
// Or with specific items:
<TestimonialCarousel items={featuredItems} />
```

---

### Files to Create

- `src/data/proofItems.ts` — data file with interface + 4 placeholder entries
- `src/pages/Proof.tsx` — the `/proof` listing page
- `src/pages/ProofItem.tsx` — the `/proof/:id` detail page template
- `src/components/TestimonialCarousel.tsx` — the reusable carousel component

### Files to Modify

- `src/App.tsx` — add two new routes:
  ```tsx
  import Proof from "./pages/Proof";
  import ProofItem from "./pages/ProofItem";
  // ...
  <Route path="/proof" element={<Proof />} />
  <Route path="/proof/:id" element={<ProofItem />} />
  ```

---

### Technical Details

- `noindex: true` on both pages via `usePageMeta`
- `LandingNavigation` + `LandingFooter` wrappers consistent with all other pages
- Video embeds use a standard `<iframe>` with `aspect-video` container — supports YouTube and Vimeo URLs
- `ReactMarkdown` for body content (already installed, same as BlogPost)
- `embla-carousel-react` for the carousel (already installed)
- All brand tokens follow existing conventions: `arrio-base-purple`, `arrio-forest`, `arrio-sage`, `max-w-7xl`
- No new dependencies required
