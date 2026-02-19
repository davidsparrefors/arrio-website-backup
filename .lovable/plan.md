

## Add Privacy Policy, Terms of Service, and Cookie Consent Banner

### Why this is needed

Google Analytics (GA4) and Microsoft Clarity both set cookies and collect personal data (IP addresses, device info, browsing behavior, session recordings). Under GDPR, ePrivacy, and similar regulations, you must:

1. Disclose what data you collect and why (Privacy Policy)
2. Set terms of use for the website (Terms of Service)
3. Get consent before setting non-essential cookies (Cookie Consent Banner)

### What will be added

#### 1. Privacy Policy page (`src/pages/PrivacyPolicy.tsx`)

A standalone page at `/privacy` covering:
- What personal data is collected (name, email via contact form; analytics data via GA4 and Clarity)
- How cookies are used, specifically mentioning Google Analytics (GA4, ID: G-95BPQ89DMG) and Microsoft Clarity
- Data retention and sharing practices
- User rights (access, deletion, opt-out)
- Contact information (david@arrio.ai)

#### 2. Terms of Service page (`src/pages/TermsOfService.tsx`)

A standalone page at `/terms` covering:
- Acceptance of terms
- Use of the website
- Intellectual property
- Limitation of liability
- Governing law placeholder

#### 3. Cookie Consent Banner (`src/components/CookieConsent.tsx`)

A bottom-of-screen banner that:
- Appears on first visit (stored in localStorage)
- Explains cookies are used for analytics
- Offers "Accept" and "Decline" buttons
- When declined, prevents GA4 and Clarity scripts from running (by disabling them)
- Styled consistently with Arrio brand colors (base-purple background, sage accents)

#### 4. Footer links

Update `src/components/LandingFooter.tsx` to add a "Legal" column with links to `/privacy` and `/terms`.

#### 5. Routes

Update `src/App.tsx` to add routes for `/privacy` and `/terms`.

### Technical details

**Files to create:**
- `src/pages/PrivacyPolicy.tsx` -- full policy page with LandingNavigation and LandingFooter
- `src/pages/TermsOfService.tsx` -- full terms page with LandingNavigation and LandingFooter
- `src/components/CookieConsent.tsx` -- consent banner component

**Files to modify:**
- `src/App.tsx` -- add two new routes
- `src/components/LandingFooter.tsx` -- add Legal column with Privacy and Terms links
- `index.html` -- wrap GA4 and Clarity scripts so they only fire when consent is given (check localStorage for consent state, default to not loading until accepted)

**Cookie consent logic:**
- On page load, check `localStorage.getItem("cookie-consent")`
- If `"accepted"`: load GA4 and Clarity scripts dynamically
- If `"declined"` or not set: do not load tracking scripts
- The banner shows only when no choice has been made yet
- Accept/Decline buttons set the localStorage value and load/block scripts accordingly

