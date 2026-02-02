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