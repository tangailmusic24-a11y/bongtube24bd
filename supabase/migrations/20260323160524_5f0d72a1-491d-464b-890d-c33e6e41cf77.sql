ALTER TABLE public.content_requests ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Requests are publicly readable" ON public.content_requests;
DROP POLICY IF EXISTS "Admins can read all requests" ON public.content_requests;
DROP POLICY IF EXISTS "Users can read own requests" ON public.content_requests;

CREATE POLICY "Admins can read all requests"
ON public.content_requests
FOR SELECT
USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Users can read own requests"
ON public.content_requests
FOR SELECT
USING (auth.uid() = user_id);