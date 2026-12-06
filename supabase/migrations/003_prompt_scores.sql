-- 003: Prompt scoring table for individual student prompt evaluation.
-- Run this AFTER 002 in the Supabase SQL Editor or via `supabase db push --remote`.

create table if not exists public.prompt_scores (
  id uuid primary key default gen_random_uuid(),
  session_id uuid not null references public.sessions(id) on delete cascade,
  student_name text not null default '',
  prompt_text text not null,
  scores jsonb,
  feedback text not null default '',
  total_score integer not null default 0,
  created_at timestamptz not null default now()
);

alter table public.prompt_scores enable row level security;
create policy "No direct access" on public.prompt_scores for all using (false);

do $$ begin
  alter table public.prompt_scores
    add constraint chk_student_name_len check (char_length(student_name) <= 50);
exception when duplicate_object then null;
end $$;

do $$ begin
  alter table public.prompt_scores
    add constraint chk_prompt_text_len check (char_length(prompt_text) <= 2000);
exception when duplicate_object then null;
end $$;
