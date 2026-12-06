-- 005: Editable facilitator script storage.
-- Run in Supabase SQL Editor.

create table if not exists public.scripts (
  id text primary key default 'default',
  blocks jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.scripts enable row level security;
create policy "No direct access" on public.scripts for all using (false);
