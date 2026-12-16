DROP POLICY "Anyone can submit quiz result" ON public.quiz_results;
CREATE POLICY "Anyone can submit quiz result" ON public.quiz_results
FOR INSERT TO anon, authenticated
WITH CHECK (
  char_length(email) <= 255
  AND email ~* '^[^@[:space:]]+@[^@[:space:]]+\.[^@[:space:]]+$'
  AND result_type ~ '^[EI][SN][TF][JP]$'
  AND (match_type IS NULL OR match_type ~ '^[EI][SN][TF][JP]$')
  AND language IN ('en', 'zh')
  AND created_at BETWEEN now() - interval '5 minutes' AND now() + interval '5 minutes'
);

DROP POLICY "Anyone can log quiz event" ON public.quiz_events;
CREATE POLICY "Anyone can log quiz event" ON public.quiz_events
FOR INSERT TO anon, authenticated
WITH CHECK (
  event ~ '^[a-z_]{1,40}$'
  AND (result_type IS NULL OR result_type ~ '^[EI][SN][TF][JP]$')
  AND (language IS NULL OR language IN ('en', 'zh'))
  AND created_at BETWEEN now() - interval '5 minutes' AND now() + interval '5 minutes'
);

DROP POLICY "Anyone can sign up for waitlist" ON public.waitlist_signups;
CREATE POLICY "Anyone can sign up for waitlist" ON public.waitlist_signups
FOR INSERT TO anon, authenticated
WITH CHECK (
  char_length(email) <= 255
  AND email ~* '^[^@[:space:]]+@[^@[:space:]]+\.[^@[:space:]]+$'
  AND source_tag IN ('hero', 'early_access', 'psychology', 'footer')
  AND ip_address IS NULL
  AND created_at BETWEEN now() - interval '5 minutes' AND now() + interval '5 minutes'
);