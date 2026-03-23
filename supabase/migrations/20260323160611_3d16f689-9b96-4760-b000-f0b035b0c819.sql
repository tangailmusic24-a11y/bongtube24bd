ALTER TABLE public.content_requests ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Authenticated users can create requests" ON public.content_requests;
DROP POLICY IF EXISTS "Users can create own requests" ON public.content_requests;

CREATE POLICY "Users can create own requests"
ON public.content_requests
FOR INSERT
WITH CHECK (auth.uid() = user_id);