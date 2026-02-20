
## Documentation Page — `/documentation`

### Overview

A new `/documentation` route will be created as a standalone reference page — not linked from any navigation or footer yet. The page will follow the Notion-style documentation layout: a fixed left sidebar with a hierarchical menu of sections, and a main content area that scrolls through all content (or reacts to sidebar navigation). All content sections will contain placeholder text ("More information coming soon") ready to be filled in later. The page also supports video embeds and other rich content types via placeholder slots.

---

### Layout Architecture

The page uses a two-column layout:

```text
┌─────────────────────────────────────────────────────────┐
│  LandingNavigation (top bar, logo only)                 │
├──────────────────┬──────────────────────────────────────┤
│                  │                                       │
│  Left Sidebar    │  Main Content Area                   │
│  (fixed, 260px)  │  (scrollable)                        │
│                  │                                       │
│  • Section nav   │  Section heading                     │
│  • Subsections   │  Body text / content                 │
│  • Active state  │  Video placeholder                   │
│                  │  More content...                     │
│                  │                                       │
└──────────────────┴──────────────────────────────────────┘
```

On mobile, the sidebar collapses into a top dropdown/menu toggle so the page is still usable on small screens.

---

### Sidebar Navigation Structure

The left sidebar will contain these top-level sections, each expandable with subsections. All are placeholder content for now:

1. **Getting Started**
   - What is Arrio?
   - Quick Start Guide
   - Key Concepts

2. **Platform Overview**
   - Dashboard
   - AI Visibility Tracking
   - Citations & Mentions

3. **Integrations**
   - Connecting your tools
   - API Access
   - Webhooks

4. **Account & Settings**
   - Managing your account
   - Billing & Plans
   - Team & Permissions

5. **Security & Compliance**
   - Data handling
   - Certifications
   - GDPR & Privacy

---

### Main Content Sections

Each section will render:
- A large section heading
- A short body paragraph with placeholder "More information coming soon." text
- A **video placeholder** block (grey bordered box with a play icon and "Video coming soon" label) — ready to swap for a real `<iframe>` or `<video>` element later
- An **info card placeholder** for screenshots or diagrams

The active section in the sidebar highlights to match the user's scroll position (using `IntersectionObserver`) so it behaves like a real documentation site.

---

### Technical Details

**Files to create:**
- `src/pages/Documentation.tsx` — full page component

**Files to modify:**
- `src/App.tsx` — add `<Route path="/documentation" element={<Documentation />} />`

**Layout approach:**
- Uses `flex` layout: sidebar `w-64 shrink-0` fixed on the left, main content `flex-1 overflow-y-auto`
- Sidebar is `sticky top-[72px] h-[calc(100vh-72px)] overflow-y-auto` (below the nav bar)
- On mobile (`md:hidden`), the sidebar becomes a collapsible drawer triggered by a "Menu" button at the top of the page
- Active section tracking via `IntersectionObserver` watching `<section id="...">` elements

**Content support (placeholder-ready slots):**
- **Video block**: A styled `div` with a `Play` icon from lucide-react — easy to replace with `<iframe src="...">` when real videos are available
- **Image/screenshot block**: A placeholder `div` with `Image` icon
- **Code block**: A `<pre>` styled container for future code snippets
- **Info callout**: A highlighted `div` for tips and notes

**SEO:**
- `usePageMeta` with `noindex: true` — hidden from search engines until the page is ready to publish
- Title: `"Documentation - Arrio"`
- No links to this page from `LandingNavigation`, `LandingFooter`, or any existing page

**No new dependencies** — uses only existing lucide-react icons (`BookOpen`, `ChevronRight`, `Play`, `Image`, `Menu`, `X`, `ChevronDown`) and existing Tailwind/brand tokens.

**Route:** `/documentation` — accessible via direct URL only.
