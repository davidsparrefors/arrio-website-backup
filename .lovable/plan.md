

## Fix Security Issues

This plan addresses all security vulnerabilities found in your project.

---

### Issue 1: Protect Waitlist Email Addresses (Critical)

**Problem:** Anyone can read all email addresses from the waitlist - competitors or spammers could steal your list.

**Solution:** Add a database policy that blocks public read access.

---

### Issue 2: Protect Contact Form Submissions (Critical)

**Problem:** Anyone can read customer names, emails, and private messages submitted through your contact form.

**Solution:** Add a database policy that blocks public read access.

---

### Issue 3: XSS Risk in Blog Content Rendering (Medium)

**Problem:** Blog posts use `dangerouslySetInnerHTML` with manual HTML construction. Currently safe since content is static, but risky if content becomes dynamic.

**Solution:** Replace the manual HTML parsing with `react-markdown`, a safe library that properly renders markdown without XSS risks.

---

### Issue 4: Console Error Logging in Production (Low)

**Problem:** Error details logged to browser console could expose technical information to attackers.

**Solution:** Wrap console.error statements so they only run in development mode.

---

### Technical Details

**Database Changes (SQL Migration):**
```sql
-- Block public read access to waitlist_signups
CREATE POLICY "No public read access to waitlist"
  ON public.waitlist_signups
  FOR SELECT
  USING (false);

-- Block public read access to contact_submissions
CREATE POLICY "No public read access to contact submissions"
  ON public.contact_submissions
  FOR SELECT
  USING (false);
```

**Files to Modify:**

1. **src/pages/BlogPost.tsx**
   - Install and use `react-markdown` library
   - Replace `dangerouslySetInnerHTML` with safe markdown rendering
   - Add custom styling components to match current design

2. **src/components/WaitlistModal.tsx**
   - Wrap `console.error` in development-only check

3. **src/components/ContactModal.tsx**
   - Wrap `console.error` in development-only check

4. **src/pages/NotFound.tsx**
   - Wrap `console.error` in development-only check

**New Dependency:**
- `react-markdown` - Safe markdown rendering library

---

### After Implementation

- Waitlist emails will be protected from public access
- Contact form submissions will be protected from public access
- Blog posts will render safely without XSS risks
- Error details will only appear in developer console during development

