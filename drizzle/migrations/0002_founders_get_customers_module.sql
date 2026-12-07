CREATE OR REPLACE FUNCTION public.handle_new_user()
 RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $function$
BEGIN
    INSERT INTO public.profiles (id, email, full_name, industry)
    VALUES (NEW.id, NEW.email, COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.email), NEW.raw_user_meta_data->>'industry');
    INSERT INTO public.user_roles (user_id, role, name)
    VALUES (NEW.id, 'founder', COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.email));
    INSERT INTO public.user_permissions (user_id, modules)
    VALUES (NEW.id, ARRAY['dashboard', 'estimates', 'customers', 'docs']);
    RETURN NEW;
END;
$function$;

UPDATE public.user_permissions up SET modules = array_append(up.modules, 'customers')
WHERE NOT ('customers' = ANY(up.modules))
  AND EXISTS (SELECT 1 FROM public.user_roles r WHERE r.user_id = up.user_id AND r.role = 'founder');