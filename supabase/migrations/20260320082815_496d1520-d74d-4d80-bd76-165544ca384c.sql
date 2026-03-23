
DROP POLICY "Anyone can create requests" ON public.content_requests;
CREATE POLICY "Authenticated users can create requests" ON public.content_requests FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);
