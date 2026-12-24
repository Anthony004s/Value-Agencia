begin;
create or replace function public.is_manager() returns boolean language sql stable security definer set search_path='' as $$ select exists(select 1 from public.admin_users where user_id=auth.uid() and active and role='manager') $$;
revoke all on function public.is_manager() from public,anon;
grant execute on function public.is_manager() to authenticated;
commit;
