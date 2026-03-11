
-- Waitlist signups table with source tracking
CREATE TABLE public.waitlist_signups (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email TEXT NOT NULL,
    source_tag TEXT NOT NULL CHECK (source_tag IN ('hero', 'early_access', 'psychology', 'footer')),
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
    ip_address TEXT,
    UNIQUE (email, source_tag)
);

ALTER TABLE public.waitlist_signups ENABLE ROW LEVEL SECURITY;

-- Anyone can insert (public signup)
CREATE POLICY "Anyone can sign up for waitlist"
ON public.waitlist_signups FOR INSERT
WITH CHECK (true);

-- Only admins can read signups
CREATE POLICY "Admins can read waitlist signups"
ON public.waitlist_signups FOR SELECT TO authenticated
USING (public.has_role(auth.uid(), 'admin'));

-- Only admins can delete
CREATE POLICY "Admins can delete waitlist signups"
ON public.waitlist_signups FOR DELETE TO authenticated
USING (public.has_role(auth.uid(), 'admin'));
