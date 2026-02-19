
## Add `llms.txt` for AI Crawler Control

### What is `llms.txt`?

A plain-text file at the root of a website (like `robots.txt`) that tells AI models -- ChatGPT, Gemini, Claude, Perplexity, etc. -- exactly what your organisation does. When these models crawl or reference your site, they use this file to generate accurate, up-to-date answers about you.

### What will be created

**File: `public/llms.txt`**

A structured plain-text file following the emerging `llms.txt` standard, containing:

- **Company name and tagline**
- **What Arrio does** -- code-first software analytics for enterprise, shifting from subjective coder-first tracking to standardised code-first analysis
- **Who it serves** -- C-Level Executives, Procurement Teams, M&A / Technical Due Diligence, AI-Native Transformation leaders
- **Core offering** -- Proof-of-value analysis of software development organisations
- **Contact** -- david@arrio.ai
- **Key pages** with URLs (homepage, privacy, terms, blog)
- **Social links** (LinkedIn)

### Technical details

**File to create:**
- `public/llms.txt` -- placed in the public directory so it's served at `https://arrio.ai/llms.txt`

**File to modify:**
- `public/robots.txt` -- add a reference line pointing AI crawlers to the `llms.txt` file
- `public/sitemap.xml` -- no change needed (llms.txt is not an HTML page)

No code changes to React components are needed -- this is a static file served directly by the web server.
