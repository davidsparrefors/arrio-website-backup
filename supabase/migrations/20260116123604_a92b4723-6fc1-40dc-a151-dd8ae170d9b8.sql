-- Ensure RLS is enabled on the waitlist_signups table
ALTER TABLE public.waitlist_signups ENABLE ROW LEVEL SECURITY;

-- Drop any existing SELECT policies to ensure no public read access
DROP POLICY IF EXISTS "Anyone can view waitlist" ON public.waitlist_signups;
DROP POLICY IF EXISTS "Public read access" ON public.waitlist_signups;