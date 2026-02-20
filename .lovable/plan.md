
## Changes Overview

### 1. Remove the `/work` route
Remove the single line in `src/App.tsx` registering `/work` as an `InactivePage`. Anyone navigating to `/work` will fall through to the `NotFound` page, which is the correct behaviour. The `InactivePage` import can also be removed since it will no longer be used.

---

### 2. Add breadcrumb navigation to all sub-pages

A breadcrumb will appear inside each page's hero section (or just below the navigation on lighter-coloured pages) — always left-aligned, always starting with a home link, and always using a `ChevronRight` separator. The pattern follows web best practice: the current page label is not a link (it is the active location), and preceding crumbs are clickable links back up the hierarchy.

**Breadcrumb anatomy:**

```text
Home  ›  Insights  ›  Post Title
```

- "Home" links to `/`
- Parent section links to its listing page (e.g. "Insights" → `/blog`)
- Current page label is text-only (no link), slightly dimmer

**Visual treatment:**
- On dark hero backgrounds (`arrio-base-purple`): white/50 text for inactive crumbs, white/80 for the separator, white for the current page
- On light backgrounds (Privacy, Terms, Trust Centre): `text-muted-foreground` for inactive, `text-foreground` for current, `text-arrio-forest/40` separator

---

### Pages to update and their breadcrumb trails

| Page | File | Breadcrumb |
|------|------|------------|
| About | `src/pages/About.tsx` | Home › About |
| Services | `src/pages/Services.tsx` | Home › Services |
| Blog listing | `src/pages/Blog.tsx` | Home › Insights |
| Blog post | `src/pages/BlogPost.tsx` | Home › Insights › [Post Title] |
| Proof listing | `src/pages/Proof.tsx` | Home › Proof |
| Proof item | `src/pages/ProofItem.tsx` | Home › Proof › [Client Name] |
| Privacy Policy | `src/pages/PrivacyPolicy.tsx` | Home › Privacy Policy |
| Terms of Service | `src/pages/TermsOfService.tsx` | Home › Terms of Service |
| Trust Centre | `src/pages/TrustCentre.tsx` | Home › Trust Centre |

---

### Implementation approach

Rather than importing the existing `src/components/ui/breadcrumb.tsx` (which is a fully generic, unstyled Radix-based component), the breadcrumb will be a small, self-contained inline pattern — just a `<nav aria-label="Breadcrumb">` with a flex row of crumb items separated by `ChevronRight` from `lucide-react`. This keeps it simple, readable, and avoids threading the unstyled Radix component through every page.

On dark purple hero sections, the breadcrumb sits just above the eyebrow label (replacing or sitting alongside the existing `BACK TO X` `ArrowLeft` link on `BlogPost` and `ProofItem` — the back link will be removed and the breadcrumb takes its place, since the breadcrumb already provides that navigation).

On light-background pages (Privacy, Terms, Trust Centre), the breadcrumb sits just below the `<main>` tag's top padding, before the `<h1>`.

---

### Technical Details

**Files to modify:**
- `src/App.tsx` — remove `/work` route and the `InactivePage` import
- `src/pages/About.tsx` — add breadcrumb to hero
- `src/pages/Services.tsx` — add breadcrumb to hero
- `src/pages/Blog.tsx` — add breadcrumb to hero
- `src/pages/BlogPost.tsx` — replace `ArrowLeft` back-link in hero with breadcrumb (Home › Insights › Post Title)
- `src/pages/Proof.tsx` — add breadcrumb to hero
- `src/pages/ProofItem.tsx` — replace `ArrowLeft` back-link in hero with breadcrumb (Home › Proof › Client Name)
- `src/pages/PrivacyPolicy.tsx` — add breadcrumb above `<h1>`
- `src/pages/TermsOfService.tsx` — add breadcrumb above `<h1>`
- `src/pages/TrustCentre.tsx` — add breadcrumb above `<h1>`

**Icons used:** `ChevronRight` from `lucide-react` (already installed and used across the project)

**Accessibility:** `<nav aria-label="Breadcrumb">` wrapper, `aria-current="page"` on the current crumb — follows WCAG 2.1 best practices

**No new dependencies** required.
