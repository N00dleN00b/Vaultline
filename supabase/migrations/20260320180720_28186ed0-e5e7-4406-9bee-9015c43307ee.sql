-- Grant admin role to numa.rahman50@gmail.com
UPDATE public.user_roles 
SET role = 'admin' 
WHERE user_id = '8e7740a7-ce08-4a17-989c-16494cb714c9';

-- Add resume_url column to career_applications
ALTER TABLE public.career_applications ADD COLUMN IF NOT EXISTS resume_url text;

-- Create storage bucket for resumes
INSERT INTO storage.buckets (id, name, public) VALUES ('resumes', 'resumes', false)
ON CONFLICT (id) DO NOTHING;

-- Allow anyone to upload to resumes bucket (public form)
CREATE POLICY "Anyone can upload resumes" ON storage.objects
FOR INSERT TO anon, authenticated
WITH CHECK (bucket_id = 'resumes');

-- Allow admins to read resumes
CREATE POLICY "Admins can read resumes" ON storage.objects
FOR SELECT TO authenticated
USING (bucket_id = 'resumes' AND public.has_role(auth.uid(), 'admin'));
