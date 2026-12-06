create extension if not exists pgcrypto;

create table if not exists public.sessions (
  id uuid primary key default gen_random_uuid(),
  code text not null unique check (code ~ '^[A-Z0-9]{6,8}$'),
  status text not null default 'open' check (status in ('open','closed')),
  created_at timestamptz not null default now()
);

create table if not exists public.submissions (
  id uuid primary key default gen_random_uuid(),
  session_id uuid not null references public.sessions(id) on delete cascade,
  team_no smallint not null check (team_no between 1 and 5),
  problem text not null check (char_length(problem) between 8 and 700),
  prompt text not null check (char_length(prompt) between 12 and 1800),
  answer text not null default 'Đang xử lý…',
  created_at timestamptz not null default now()
);

create index if not exists submissions_session_created_idx on public.submissions(session_id, created_at desc);
create index if not exists submissions_session_team_idx on public.submissions(session_id, team_no);

-- All reads/writes go through the Edge Function, which uses a server-side key.
-- Do not add public table policies for this single-event prototype.
alter table public.sessions enable row level security;
alter table public.submissions enable row level security;
