
## Trust Centre Page — Implementation Plan

### Overview

A new `/trust` route will be created as a standalone, clean page. No links will be added to the landing page, navigation, or footer. The page is designed to be a professional reference document for compliance, certificates, and security practices — inspired by the p10y trust centre structure but adapted to Arrio's brand palette and minimalist style.

---

### Page Structure

The page will follow the same layout pattern as `PrivacyPolicy.tsx` — using `LandingNavigation` and `LandingFooter`, with a `usePageMeta` hook (marked `noindex: true` since it is not meant to be publicly promoted yet).

**Sections (top to bottom):**

1. **Header block** — Arrio logo area (via LandingNavigation), page title "Trust Centre", and a brief description paragraph about Arrio's commitment to security and compliance.

2. **Compliance** — A card listing current or planned compliance frameworks:
   - GDPR
   - ISO 27001 (planned / in progress)
   - SOC 2 (planned)
   Each item shown as a simple row with a badge/label and status indicator.

3. **Resources / Certificates** — A card with a list of document slots. Initially these will be placeholders (e.g. "ISO 27001 Certificate — coming soon") with a lock icon for items not yet uploaded. This section is designed for easy future editing when real certificates are added.

4. **Security Practices** — A simple section listing high-level security controls in a clean grid:
   - Data encryption in transit and at rest
   - Access control and authentication
   - Regular security assessments
   - Incident response procedures
   - Data retention and deletion policies

5. **Subprocessors** — A minimal table listing key third-party services used:
   - Lovable Cloud (hosting & backend)
   - Cloudflare (CDN & security)
   - Google Analytics (analytics, with consent)
   - Microsoft Clarity (session analytics, with consent)

6. **Contact** — A short block linking to `david@arrio.ai` for security or compliance questions, and a link to the Privacy Policy.

---

### Technical Details

**Files to create:**
- `src/pages/TrustCentre.tsx` — the full page component

**Files to modify:**
- `src/App.tsx` — add a route `<Route path="/trust" element={<TrustCentre />} />`

**Styling:**
- Uses existing Arrio brand tokens: `arrio-base-purple`, `arrio-forest`, `arrio-sage`, `arrio-blue`
- Cards use `border border-border rounded-lg p-6` consistent with existing UI
- No new dependencies needed — uses existing lucide-react icons (Shield, Lock, FileText, CheckCircle, Mail)
- Page is `noindex: true` so it won't appear in search results until intentionally promoted

**Route:** `/trust` — accessible directly via URL but not linked from any navigation or footer element.
