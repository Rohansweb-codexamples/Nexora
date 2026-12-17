-- Nexora starter database schema
-- Run this entire file in Supabase Dashboard > SQL Editor.
-- Row Level Security ensures each account can only access its own records.

create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.drive_folders (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  name text not null check (char_length(name) between 1 and 160),
  parent_id uuid references public.drive_folders(id) on delete cascade,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.drive_files (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  folder_id uuid references public.drive_folders(id) on delete set null,
  name text not null check (char_length(name) between 1 and 255),
  mime_type text,
  storage_path text,
  size_bytes bigint not null default 0,
  is_starred boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.drive_folders enable row level security;
alter table public.drive_files enable row level security;

create policy "Users can read their own profile" on public.profiles for select using (auth.uid() = id);
create policy "Users can create their own profile" on public.profiles for insert with check (auth.uid() = id);
create policy "Users can update their own profile" on public.profiles for update using (auth.uid() = id) with check (auth.uid() = id);

create policy "Users manage their own folders" on public.drive_folders for all using (auth.uid() = owner_id) with check (auth.uid() = owner_id);
create policy "Users manage their own files" on public.drive_files for all using (auth.uid() = owner_id) with check (auth.uid() = owner_id);

-- Create a private Storage bucket named "nexora-files" in Storage settings.
-- Storage object policies (for the private bucket):
create policy "Users upload into their own folder" on storage.objects for insert to authenticated
with check (bucket_id = 'nexora-files' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "Users read their own stored files" on storage.objects for select to authenticated
using (bucket_id = 'nexora-files' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "Users update their own stored files" on storage.objects for update to authenticated
using (bucket_id = 'nexora-files' and (storage.foldername(name))[1] = auth.uid()::text)
with check (bucket_id = 'nexora-files' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "Users delete their own stored files" on storage.objects for delete to authenticated
using (bucket_id = 'nexora-files' and (storage.foldername(name))[1] = auth.uid()::text);
