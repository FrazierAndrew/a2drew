-- Visitor photo wall ("the fridge").
-- Run once in the Supabase dashboard: SQL Editor -> New query -> paste -> Run.
-- Visitors can add and view photos; only you (via the dashboard) can delete.

create table if not exists public.fridge_photos (
  id uuid primary key default gen_random_uuid(),
  path text not null unique check (path ~ '^[A-Za-z0-9-]{1,80}\.jpg$'),
  name text check (char_length(name) <= 30),
  created_at timestamptz not null default now()
);

alter table public.fridge_photos enable row level security;

drop policy if exists "fridge read" on public.fridge_photos;
create policy "fridge read" on public.fridge_photos
  for select to anon, authenticated using (true);

drop policy if exists "fridge add" on public.fridge_photos;
create policy "fridge add" on public.fridge_photos
  for insert to anon, authenticated with check (true);

grant select, insert on public.fridge_photos to anon, authenticated;

-- Public bucket: anyone can view; uploads capped at 1 MB, JPEG only.
-- (The site resizes every photo to a 720px JPEG before upload.)
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('fridge', 'fridge', true, 1048576, array['image/jpeg'])
on conflict (id) do update
  set public = true,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "fridge upload" on storage.objects;
create policy "fridge upload" on storage.objects
  for insert to anon, authenticated with check (bucket_id = 'fridge');
