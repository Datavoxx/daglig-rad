CREATE OR REPLACE FUNCTION public.owns_project(_project_id uuid)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (SELECT 1 FROM public.projects p WHERE p.id = _project_id
    AND (p.user_id = auth.uid() OR p.user_id = public.get_employer_id(auth.uid())))
$$;
REVOKE EXECUTE ON FUNCTION public.owns_project(uuid) FROM public, anon;
GRANT EXECUTE ON FUNCTION public.owns_project(uuid) TO authenticated, service_role;

CREATE OR REPLACE FUNCTION public.validate_attendance_token(_project_id uuid, _token text)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (SELECT 1 FROM public.attendance_qr_tokens WHERE project_id = _project_id AND token = _token)
$$;
GRANT EXECUTE ON FUNCTION public.validate_attendance_token(uuid, text) TO anon, authenticated, service_role;

DROP POLICY IF EXISTS "Anyone can read tokens for validation" ON public.attendance_qr_tokens;
DROP POLICY IF EXISTS "Anyone can validate tokens" ON public.employee_invitations;

DROP POLICY IF EXISTS "Allow all access to project_share_links" ON public.project_share_links;
CREATE POLICY "Owners manage project share links" ON public.project_share_links FOR ALL TO authenticated
  USING (public.owns_project(project_id)) WITH CHECK (public.owns_project(project_id));

DROP POLICY IF EXISTS "Allow all access to plan_share_links" ON public.plan_share_links;
CREATE POLICY "Owners manage plan share links" ON public.plan_share_links FOR ALL TO authenticated
  USING (public.owns_project(project_id)) WITH CHECK (public.owns_project(project_id));

DROP POLICY IF EXISTS "Allow all access to project_pricing_settings" ON public.project_pricing_settings;
CREATE POLICY "Owners manage project pricing" ON public.project_pricing_settings FOR ALL TO authenticated
  USING (public.owns_project(project_id)) WITH CHECK (public.owns_project(project_id));

DROP POLICY IF EXISTS "Allow all access to report_pdfs" ON public.report_pdfs;
CREATE POLICY "Owners manage report pdfs" ON public.report_pdfs FOR ALL TO authenticated
  USING (EXISTS (SELECT 1 FROM public.daily_reports d WHERE d.id = daily_report_id AND public.owns_project(d.project_id)))
  WITH CHECK (EXISTS (SELECT 1 FROM public.daily_reports d WHERE d.id = daily_report_id AND public.owns_project(d.project_id)));

DROP POLICY IF EXISTS "Allow all access to share_links" ON public.share_links;
DROP POLICY IF EXISTS "Anyone can view share links by token" ON public.share_links;
CREATE POLICY "Owners manage report share links" ON public.share_links FOR ALL TO authenticated
  USING (EXISTS (SELECT 1 FROM public.daily_reports d WHERE d.id = daily_report_id AND public.owns_project(d.project_id)))
  WITH CHECK (EXISTS (SELECT 1 FROM public.daily_reports d WHERE d.id = daily_report_id AND public.owns_project(d.project_id)));

DROP POLICY IF EXISTS "Allow all access to inspection_files" ON public.inspection_files;
CREATE POLICY "Owners manage inspection files" ON public.inspection_files FOR ALL TO authenticated
  USING (EXISTS (SELECT 1 FROM public.inspections i WHERE i.id = inspection_id AND public.owns_project(i.project_id)))
  WITH CHECK (EXISTS (SELECT 1 FROM public.inspections i WHERE i.id = inspection_id AND public.owns_project(i.project_id)));

DROP POLICY IF EXISTS "Allow all access to inspection_share_links" ON public.inspection_share_links;
CREATE POLICY "Owners manage inspection share links" ON public.inspection_share_links FOR ALL TO authenticated
  USING (EXISTS (SELECT 1 FROM public.inspections i WHERE i.id = inspection_id AND public.owns_project(i.project_id)))
  WITH CHECK (EXISTS (SELECT 1 FROM public.inspections i WHERE i.id = inspection_id AND public.owns_project(i.project_id)));

DROP POLICY IF EXISTS "Allow all access to estimate_share_links" ON public.estimate_share_links;
CREATE POLICY "Owners manage estimate share links" ON public.estimate_share_links FOR ALL TO authenticated
  USING (EXISTS (SELECT 1 FROM public.project_estimates e WHERE e.id = estimate_id AND (e.user_id = auth.uid() OR e.user_id = public.get_employer_id(auth.uid()))))
  WITH CHECK (EXISTS (SELECT 1 FROM public.project_estimates e WHERE e.id = estimate_id AND (e.user_id = auth.uid() OR e.user_id = public.get_employer_id(auth.uid()))));

-- Storage: project-files (path = <project_id>/...)
DROP POLICY IF EXISTS "Authenticated users can upload project files" ON storage.objects;
DROP POLICY IF EXISTS "Users can update own project files" ON storage.objects;
DROP POLICY IF EXISTS "Users can delete own project files" ON storage.objects;
CREATE POLICY "Project owners upload project files" ON storage.objects FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'project-files' AND public.owns_project(((storage.foldername(name))[1])::uuid));
CREATE POLICY "Project owners update project files" ON storage.objects FOR UPDATE TO authenticated
  USING (bucket_id = 'project-files' AND public.owns_project(((storage.foldername(name))[1])::uuid));
CREATE POLICY "Project owners delete project files" ON storage.objects FOR DELETE TO authenticated
  USING (bucket_id = 'project-files' AND public.owns_project(((storage.foldername(name))[1])::uuid));

-- Storage: report-pdfs and inspection-files (path = <user_id>/...)
DROP POLICY IF EXISTS "Users can upload pdfs" ON storage.objects;
DROP POLICY IF EXISTS "Users can delete own pdfs" ON storage.objects;
DROP POLICY IF EXISTS "Anyone can upload inspection files" ON storage.objects;
DROP POLICY IF EXISTS "Anyone can update inspection files" ON storage.objects;
DROP POLICY IF EXISTS "Anyone can delete inspection files" ON storage.objects;
CREATE POLICY "Owners write own report pdfs" ON storage.objects FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'report-pdfs' AND (storage.foldername(name))[1] = auth.uid()::text);
CREATE POLICY "Owners delete own report pdfs" ON storage.objects FOR DELETE TO authenticated
  USING (bucket_id = 'report-pdfs' AND (storage.foldername(name))[1] = auth.uid()::text);
CREATE POLICY "Owners write own inspection files" ON storage.objects FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'inspection-files' AND (storage.foldername(name))[1] = auth.uid()::text);
CREATE POLICY "Owners update own inspection files" ON storage.objects FOR UPDATE TO authenticated
  USING (bucket_id = 'inspection-files' AND (storage.foldername(name))[1] = auth.uid()::text);
CREATE POLICY "Owners delete own inspection files" ON storage.objects FOR DELETE TO authenticated
  USING (bucket_id = 'inspection-files' AND (storage.foldername(name))[1] = auth.uid()::text);