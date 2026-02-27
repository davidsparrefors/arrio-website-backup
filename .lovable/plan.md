

## AI Discoverability and GEO Implementation

### Overview

Implement the full AI discoverability package: replace the existing `llms.txt` with the new version, add `llms-full.txt`, replace the JSON-LD structured data with the comprehensive Organization/Service/FAQ schemas, update `robots.txt` with AI crawler directives, and copy the logo SVG to the public directory for schema references.

---

### Changes

#### 1. Replace `public/llms.txt`

Replace the current file with the new spec-compliant version from the uploaded `llms.txt`. This version includes the full Arrio positioning, problem statement, technology details, company facts, and properly linked key pages. The URLs in the uploaded file reference pages like `/about`, `/approach`, `/executives`, and `/contact` — some of these don't exist as routes yet. Since the file serves as an AI-readable reference document (not user-facing navigation), it's fine to include aspirational URLs that will be created later. The pages that do exist (`/about`, `/services`, `/blog`, `/proof`, `/privacy`, `/terms`, `/trust`, `/documentation`) are correctly referenced.

#### 2. Create `public/llms-full.txt`

Deploy the expanded context file from the uploaded `llms-full.txt`. This is the deep-dive version for LLMs with larger context windows — includes the full problem framing, solution details, competitive positioning, pricing approach, ICP breakdown, and technology stack. Served as a static file at `arrio.ai/llms-full.txt`.

#### 3. Replace JSON-LD in `index.html`

Replace the existing simple Organization + WebSite schema (lines 27-52) with both uploaded schemas combined into a single `<script type="application/ld+json">` block:

- **Organization schema** (`schema-organization.json`): Rich entity data including founders (David Sparrefors, Johan Mardfelt), founding date, area served, services (POC/Baseline, Continuous Intelligence, M&A Due Diligence), knowledge topics, and keywords
- **FAQ schema** (`schema-faq.json`): Seven Q&A pairs targeting AI Overviews and zero-click results — covering what Arrio does, the AI Productivity Paradox, who it's for, how code is analysed, differentiation, data security, and engagement model

The logo URL in the Organization schema references `https://arrio.ai/logo.png`. Since we have an SVG logo, we'll copy the uploaded gradient SVG to `public/logo.svg` and update the schema reference to `https://arrio.ai/logo.svg`.

#### 4. Update `public/robots.txt`

Add explicit AI crawler permissions for GPTBot, ClaudeBot, PerplexityBot, and Google-Extended. Also add an `LLMs-Full` directive pointing to `/llms-full.txt`. The existing entries (Googlebot, Bingbot, Twitterbot, etc.) remain unchanged.

#### 5. Copy logo SVG to public directory

Copy the uploaded `arrio_logo_name_seperate_-_gradient_2-2.svg` to `public/logo.svg` so the Organization schema's logo URL (`https://arrio.ai/logo.svg`) resolves correctly.

---

### Files to create
- `public/llms-full.txt` — expanded LLM context file
- `public/logo.svg` — logo for schema reference (copied from upload)

### Files to modify
- `public/llms.txt` — replace with new spec-compliant version
- `public/robots.txt` — add AI crawler directives + llms-full.txt reference
- `index.html` — replace JSON-LD with comprehensive Organization + FAQ schemas

### No changes needed
- No new dependencies
- No route changes
- No component changes
- `sitemap.xml` already up to date from previous audit

---

### Technical Details

- The two JSON-LD schemas will be placed as separate `<script type="application/ld+json">` blocks in `<head>` (Google recommends one block per schema type for clarity)
- `llms.txt` and `llms-full.txt` are plain text files served from `/public` — Vite serves them as static assets with correct MIME types
- The FAQ schema targets Google AI Overviews — validated against the FAQPage spec
- After deployment, schemas can be validated at `https://search.google.com/test/rich-results` and `https://validator.schema.org/`
