
## About Us Page — `/about`

### Overview

A new, standalone `/about` page replacing the current `InactivePage` placeholder at that route. The page uses `LandingNavigation` and `LandingFooter` for consistent framing. It follows a clean editorial layout — structured sections with tasteful image placeholders, Arrio brand colours, and no decorative excess. All copy and images are placeholder-ready; the user will fill them in later.

The page is **not linked** from anywhere. It replaces the `InactivePage` route entry in `App.tsx` and is set to `noindex: true` until ready to promote.

---

### Page Structure (top to bottom)

**1. Hero / Intro Block**
A full-width banner section with a dark `arrio-base-purple` background and large headline. A horizontal rule of `arrio-forest` green acts as a brand accent. Short placeholder intro copy sits below. This gives the page immediate visual weight without being distracting.

**2. Mission Statement — Two-Column**
Left: large pull-quote or mission statement placeholder in big light font.
Right: two short body paragraphs of placeholder copy explaining who Arrio is. Uses the same two-column grid pattern as `LandingOverview.tsx`.

**3. Image + Text Block (alternating layout)**
A simple two-column section: one side is a styled image placeholder (aspect-ratio 4:3 box with a soft `arrio-sage/20` background and an `Image` icon), the other side has a heading + body copy placeholder. This is the slot for a real team photo or office image later.

**4. Values / Principles — Three Cards**
A row of three simple cards, each with a small forest-green icon, a short title ("Clarity", "Integrity", "Partnership"), and a single placeholder sentence. Uses `border border-border rounded-lg p-6` consistent with TrustCentre cards.

**5. Team Section**
A clean grid of three person cards (3 columns on desktop, 1 on mobile). Each card has:
- A circular image placeholder (`bg-arrio-sage/20`, `rounded-full`, `User` icon)
- Name placeholder: "Team Member Name"
- Title placeholder: "Role / Title"
- Short bio placeholder sentence

This section is the most easily populated with real content later.

**6. Contact CTA Block**
A simple `arrio-base-purple` background strip with white text: "Want to know more?" and a mailto link button styled consistently with the landing page CTA (`bg-arrio-forest`).

---

### Technical Details

**Files to create:**
- `src/pages/About.tsx` — the full page component (note: `src/components/About.tsx` exists as a section component but there is no `src/pages/About.tsx` — confirmed by the existing route pointing to `InactivePage`)

**Files to modify:**
- `src/App.tsx` — replace:
  ```tsx
  <Route path="/about" element={<InactivePage path="/about" title="About" />} />
  ```
  with:
  ```tsx
  <Route path="/about" element={<About />} />
  ```

**Styling approach:**
- Hero uses `bg-arrio-base-purple` with white text, consistent with the footer
- Section backgrounds alternate between `bg-background` and `bg-arrio-sage/10` (same as `LandingOverview`) for visual rhythm
- Brand accent lines use `border-l-2 border-arrio-forest` (same pattern as `LandingOverview`)
- Image placeholders: `aspect-video rounded-lg bg-arrio-sage/20 flex items-center justify-center`
- Icons from lucide-react: `User`, `Image`, `Target`, `Shield`, `Handshake`
- All cards and section containers follow the `max-w-7xl mx-auto` convention

**SEO:**
- `usePageMeta` with `noindex: true`
- Title: `"About Us - Arrio"`
- Description: placeholder description about Arrio's mission

**No new dependencies** needed.
