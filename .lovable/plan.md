
## Remove Waitlist CTA and Keep Only "Contact Us"

### Overview

Remove all "Join the Waitlist" functionality from the site and drop the `waitlist_signups` database table. Replace the waitlist CTA buttons with "Contact Us" actions.

### Changes

#### 1. Drop the `waitlist_signups` table (database migration)
- Run `DROP TABLE public.waitlist_signups;` to remove the table and its RLS policies.

#### 2. Delete `src/components/WaitlistModal.tsx`
- No longer needed.

#### 3. Update `src/components/LandingHero.tsx`
- Remove `WaitlistModal` import and `waitlistOpen` state.
- Replace the "Join the Waitlist" button with a "Contact Us" button using `mailto:david@arrio.ai` (matching the existing "Contact Us" button pattern already in this component).
- Remove the `<WaitlistModal>` render.

#### 4. Update `src/components/LandingCTA.tsx`
- Remove `WaitlistModal` import and `waitlistOpen` state.
- Change the CTA button from "Join the Waitlist" to "Contact Us" linking to `mailto:david@arrio.ai`.
- Update supporting copy (remove "EARLY ACCESS", "Limited spots available for early partners" etc.) to reflect a general contact CTA.
- Remove the `<WaitlistModal>` render.

#### 5. Update `public/sitemap.xml`
- No changes needed (waitlist was never a route).

### Files summary

| Action | File |
|--------|------|
| DB migration | Drop `waitlist_signups` table |
| Delete | `src/components/WaitlistModal.tsx` |
| Edit | `src/components/LandingHero.tsx` |
| Edit | `src/components/LandingCTA.tsx` |
