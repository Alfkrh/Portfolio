-- Replace the UUID below with the Auth user ID configured in SUPABASE_OWNER_ID.
begin;
create table if not exists public.portfolio (
  version text primary key check (version in ('draft', 'published')),
  content jsonb not null check (jsonb_typeof(content) = 'object')
);
alter table public.portfolio enable row level security;
revoke all on public.portfolio from anon, authenticated;
grant select on public.portfolio to anon, authenticated;
grant insert, update, delete on public.portfolio to authenticated;
drop policy if exists published_read on public.portfolio;
create policy published_read on public.portfolio for select
  to anon, authenticated using (version = 'published');
do $$
declare
  owner_id uuid := '00000000-0000-0000-0000-000000000000';
begin
  if owner_id = '00000000-0000-0000-0000-000000000000' then
    raise exception 'Isi UUID pemilik dahulu';
  end if;
  drop policy if exists owner_access on public.portfolio;
  execute format(
    'create policy owner_access on public.portfolio for all to authenticated
      using ((select auth.uid()) = %L::uuid) with check ((select auth.uid()) = %L::uuid)',
    owner_id, owner_id
  );
end $$;
commit;
