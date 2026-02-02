

## Add Google Analytics 4 Tracking Tag

### What Will Change
The GA4 tracking code will be added to your website to track visitor analytics.

### File to Modify

**`index.html`**
- Add the Google tag script immediately after the opening `<head>` tag (line 3)
- This includes:
  - The async script loader for gtag.js
  - The configuration script with your tracking ID (G-95BPQ89DMG)

### Updated Structure
The head section will look like this:
```html
<head>
  <!-- Google tag (gtag.js) -->
  <script async src="https://www.googletagmanager.com/gtag/js?id=G-95BPQ89DMG"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'G-95BPQ89DMG');
  </script>
  <meta charset="UTF-8" />
  ... rest of head content
</head>
```

### Result
- GA4 will start tracking all page views on your site
- Data will appear in your Google Analytics dashboard (usually within 24-48 hours for initial data)
- Since this is a single-page React app, the basic pageview tracking will work automatically for the initial load

### Technical Note
For a React single-page application, the basic GA4 setup tracks the initial page load. If you later want to track navigation between different routes (like /about, /blog, etc.), additional configuration can be added to track those as virtual pageviews.

