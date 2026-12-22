-- ═══════════════════════════════════════════════════════════════════════════
-- THE LIVING KNOWLEDGE PLATFORM — Supabase security hardening
--
-- The browser holds the public "anon" key (that is normal for Supabase), so
-- anyone can talk to the database directly, not only through our pages.
-- Every protection that matters has to live HERE, in Row Level Security,
-- not in the JavaScript.
--
-- How to use: open the Supabase dashboard → SQL Editor.
--   1. Run STEP 1 on its own and read what policies already exist.
--   2. Run STEP 2. It is safe to run more than once.
--   3. If STEP 1 showed older policies that are looser than these
--      (for example "true" for everyone), drop them by name.
-- ═══════════════════════════════════════════════════════════════════════════


-- ── STEP 1: look before changing anything ─────────────────────────────────
select tablename, policyname, cmd, roles, qual, with_check
from pg_policies
where schemaname in ('public', 'storage')
order by tablename, policyname;

select relname as table_name, relrowsecurity as rls_enabled
from pg_class
where relnamespace = 'public'::regnamespace
  and relkind = 'r'
order by relname;


-- ── STEP 2: hardening ─────────────────────────────────────────────────────

-- Helper: is the signed-in user an admin or owner?
-- security definer so it can read roles without tripping RLS on itself.
create or replace function public.lkp_is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role in ('admin', 'owner')
  );
$$;

revoke all on function public.lkp_is_admin() from public;
grant execute on function public.lkp_is_admin() to authenticated;


-- profiles: people can see and edit only their own row.
alter table public.profiles enable row level security;

drop policy if exists "lkp profiles select own" on public.profiles;
create policy "lkp profiles select own" on public.profiles
  for select to authenticated
  using (id = auth.uid() or public.lkp_is_admin());

drop policy if exists "lkp profiles insert own" on public.profiles;
create policy "lkp profiles insert own" on public.profiles
  for insert to authenticated
  with check (id = auth.uid());

drop policy if exists "lkp profiles update own" on public.profiles;
create policy "lkp profiles update own" on public.profiles
  for update to authenticated
  using (id = auth.uid())
  with check (id = auth.uid());


-- The most important rule: nobody can make themselves an admin from the
-- browser. A signed-in user's insert always gets role 'user', and an update
-- can never change role or email. Changes made from the SQL editor or with
-- the service key (where auth.uid() is null) are allowed, which is how an
-- owner promotes someone on purpose.
create or replace function public.lkp_protect_profile_columns()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if auth.uid() is not null and coalesce(auth.role(), '') <> 'service_role' then
    if tg_op = 'INSERT' then
      new.role := 'user';
      new.email := coalesce((select email from auth.users where id = auth.uid()), new.email);
    else
      new.role := old.role;
      new.email := old.email;
      new.id := old.id;
    end if;
  end if;
  return new;
end;
$$;

drop trigger if exists lkp_protect_profile_columns on public.profiles;
create trigger lkp_protect_profile_columns
  before insert or update on public.profiles
  for each row execute function public.lkp_protect_profile_columns();


-- Reading progress and reflections: only your own rows.
do $$
declare t text;
begin
  foreach t in array array['user_lesson_progress', 'user_lesson_reflections', 'lkp_user_progress'] loop
    if to_regclass('public.' || t) is not null then
      execute format('alter table public.%I enable row level security', t);
      execute format('drop policy if exists "lkp own rows" on public.%I', t);
      execute format(
        'create policy "lkp own rows" on public.%I for all to authenticated
           using (user_id = auth.uid()) with check (user_id = auth.uid())', t);
    end if;
  end loop;
end $$;


-- Avatars: anyone may view (the profile shows a public URL), but people can
-- only upload or replace files inside their own folder: <user id>/avatar.png
drop policy if exists "lkp avatars write own folder" on storage.objects;
create policy "lkp avatars write own folder" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'avatars' and (storage.foldername(name))[1] = auth.uid()::text);

drop policy if exists "lkp avatars update own folder" on storage.objects;
create policy "lkp avatars update own folder" on storage.objects
  for update to authenticated
  using (bucket_id = 'avatars' and (storage.foldername(name))[1] = auth.uid()::text)
  with check (bucket_id = 'avatars' and (storage.foldername(name))[1] = auth.uid()::text);

drop policy if exists "lkp avatars delete own folder" on storage.objects;
create policy "lkp avatars delete own folder" on storage.objects
  for delete to authenticated
  using (bucket_id = 'avatars' and (storage.foldername(name))[1] = auth.uid()::text);


-- ── STEP 3: check by hand ─────────────────────────────────────────────────
-- get_lkp_content(public_only) is called with public_only = false for
-- admins. The browser decides that, so a non-admin could send false too.
-- Open the function (Database → Functions → get_lkp_content) and make sure
-- it ignores public_only = false unless public.lkp_is_admin() is true.
-- The same goes for ensure_profile: it must only ever create the caller's
-- own row with role 'user'.
