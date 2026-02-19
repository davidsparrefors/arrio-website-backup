

## WCAG 2.2 Accessibility Improvements

### Issues Found and Fixes

#### 1. Missing `lang` attribute on `<html>` (WCAG 3.1.1 - Level A)
- Already present in `index.html` -- no change needed.

#### 2. Missing skip navigation link (WCAG 2.4.1 - Level A)
- Screen reader and keyboard users currently have no way to skip past the navigation to main content. Add a visually-hidden "Skip to main content" link at the top of the page.
- Add to `LandingNavigation.tsx` and ensure `<main>` tags have `id="main-content"`.

#### 3. Landmark roles and `<main>` tags (WCAG 1.3.1 - Level A)
- `Index.tsx` and `NotFound.tsx` are missing `<main>` landmarks. The legal pages already have them.
- Add `<main>` wrapper and `id="main-content"` to all pages.

#### 4. Navigation has no accessible label (WCAG 1.3.1)
- The `<nav>` in `LandingNavigation.tsx` has no `aria-label`. Add `aria-label="Main navigation"`.

#### 5. Hero background image has no accessible alternative (WCAG 1.1.1 - Level A)
- The hero background is decorative, so it should have `role="presentation"` or `aria-hidden="true"` on its container div.

#### 6. Cookie consent banner accessibility (WCAG 4.1.2 / 2.4.3)
- Missing `role="dialog"` and `aria-label` on the banner.
- Missing focus management -- when the banner appears, focus should move to it so keyboard users are aware of it.

#### 7. Color contrast issues (WCAG 1.4.3 - Level AA)
- `text-white/80` on the hero overlay and CTA section may fail the 4.5:1 contrast ratio. Change to `text-white/90` for body text.
- `text-white/60` on footer and the "Decline" button is too low contrast. Change to `text-white/70` minimum.
- `text-white/40` copyright text fails badly. Change to `text-white/60`.

#### 8. Focus indicators (WCAG 2.4.7 - Level AA)
- Links in the footer and legal pages rely on default browser focus, which can be invisible. Add a visible `focus-visible:outline` or `focus-visible:ring` utility to interactive elements.

#### 9. Error messages not linked to inputs (WCAG 1.3.1 / 3.3.1)
- In `ContactModal.tsx`, validation error messages are not associated with their inputs via `aria-describedby`. Add `aria-describedby` pointing to error message IDs, and `aria-invalid="true"` when fields have errors.

#### 10. `prefers-reduced-motion` for animations (WCAG 2.3.3 - Level AAA)
- The `reveal` and `reveal-delayed` CSS animations do not respect `prefers-reduced-motion`. Add a media query to disable them.

#### 11. Footer links missing accessible context
- "LinkedIn" link opens in a new tab but has no indication. Add `aria-label` or visible text like "(opens in new tab)".

---

### Technical Details

**Files to modify:**

| File | Changes |
|---|---|
| `src/components/LandingNavigation.tsx` | Add skip-nav link, `aria-label` on `<nav>`, make logo a link to home |
| `src/pages/Index.tsx` | Wrap content in `<main id="main-content">` |
| `src/pages/NotFound.tsx` | Add `<main>` landmark |
| `src/components/LandingHero.tsx` | `aria-hidden="true"` on decorative background div, improve contrast on subtitle text |
| `src/components/LandingCTA.tsx` | Improve text contrast |
| `src/components/LandingFooter.tsx` | Improve contrast on muted text, add "(opens in new tab)" indicator on external links, add `aria-label` on `<footer>` |
| `src/components/CookieConsent.tsx` | Add `role="dialog"`, `aria-label`, `aria-live="polite"`, focus management |
| `src/components/ContactModal.tsx` | Add `aria-describedby` and `aria-invalid` to form fields with errors |
| `src/index.css` | Add `prefers-reduced-motion` media query to disable reveal animations |

