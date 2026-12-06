-- 004: Add major (chuyên ngành) column to prompt_scores.
-- Run this in the Supabase SQL Editor or via `supabase db push --remote`.

alter table public.prompt_scores
  add column if not exists major text not null default '';
