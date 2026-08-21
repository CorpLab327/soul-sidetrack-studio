CREATE TABLE public.quiz_results (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text NOT NULL,
  result_type text NOT NULL,
  match_type text,
  language text NOT NULL DEFAULT 'zh',
  opted_in boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now()
);

GRANT INSERT ON public.quiz_results TO anon;
GRANT SELECT, INSERT ON public.quiz_results TO authenticated;
GRANT ALL ON public.quiz_results TO service_role;

ALTER TABLE public.quiz_results ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit quiz result"
ON public.quiz_results FOR INSERT TO anon, authenticated
WITH CHECK (true);

CREATE POLICY "Admins can view quiz results"
ON public.quiz_results FOR SELECT TO authenticated
USING (public.has_role(auth.uid(), 'admin'));

CREATE TABLE public.quiz_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  event text NOT NULL,
  result_type text,
  language text,
  created_at timestamptz NOT NULL DEFAULT now()
);

GRANT INSERT ON public.quiz_events TO anon;
GRANT SELECT, INSERT ON public.quiz_events TO authenticated;
GRANT ALL ON public.quiz_events TO service_role;

ALTER TABLE public.quiz_events ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can log quiz event"
ON public.quiz_events FOR INSERT TO anon, authenticated
WITH CHECK (true);

CREATE POLICY "Admins can view quiz events"
ON public.quiz_events FOR SELECT TO authenticated
USING (public.has_role(auth.uid(), 'admin'));