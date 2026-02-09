

## Fix Favicon for Google Search Results

Google requires favicons to be at least 48x48 pixels and prefers certain formats. The fix involves:

### Changes

1. **Copy the uploaded SVG logo to `public/favicon.svg`** -- SVG favicons are sharp at any size and well-supported by modern browsers and Google.

2. **Update `index.html`** -- Add the SVG favicon link alongside the existing PNG one:
   ```html
   <link rel="icon" type="image/svg+xml" href="/favicon.svg">
   <link rel="icon" type="image/png" href="/favicon.png">
   ```
   Browsers that support SVG will use it; others fall back to PNG.

### Important Note

After publishing, it can take **days to weeks** for Google to recrawl and update the favicon in search results. You can request a re-index via Google Search Console to speed this up.

