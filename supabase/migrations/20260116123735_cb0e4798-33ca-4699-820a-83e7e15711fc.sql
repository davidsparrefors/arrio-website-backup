-- Drop existing overly permissive INSERT policies
DROP POLICY IF EXISTS "Anyone can submit contact form" ON public.contact_submissions;
DROP POLICY IF EXISTS "Anyone can sign up for waitlist" ON public.waitlist_signups;

-- Create more specific INSERT policies that validate required fields
CREATE POLICY "Anyone can submit contact form with valid data"
ON public.contact_submissions
FOR INSERT
WITH CHECK (
  email IS NOT NULL AND 
  email <> '' AND 
  name IS NOT NULL AND 
  name <> '' AND 
  message IS NOT NULL AND 
  message <> ''
);

CREATE POLICY "Anyone can sign up for waitlist with valid email"
ON public.waitlist_signups
FOR INSERT
WITH CHECK (
  email IS NOT NULL AND 
  email <> ''
);