create or replace function public.canva_sync_stored_files()
returns table (name text, created_at timestamptz)
language sql
stable
security definer
set search_path = public, storage
as $$
  select o.name, o.created_at
  from storage.objects o
  where o.bucket_id = 'canva-sync'
  order by o.name
$$;

revoke execute on function public.canva_sync_stored_files() from public, anon, authenticated;
grant execute on function public.canva_sync_stored_files() to service_role;