
-- Drop the overly permissive policies
DROP POLICY "Anyone can submit consultation" ON public.consultation_submissions;
DROP POLICY "Anyone can submit application" ON public.career_applications;

-- Recreate with basic validation (non-empty required fields)
CREATE POLICY "Public can submit consultation with valid data"
  ON public.consultation_submissions FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    length(name) > 0 AND length(name) <= 200
    AND length(email) > 0 AND length(email) <= 500
    AND length(inquiry_type) > 0 AND length(inquiry_type) <= 200
  );

CREATE POLICY "Public can submit application with valid data"
  ON public.career_applications FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    length(full_name) > 0 AND length(full_name) <= 200
    AND length(email) > 0 AND length(email) <= 500
    AND length(role_interest) > 0 AND length(role_interest) <= 200
  );
