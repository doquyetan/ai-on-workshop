-- 006: Allow more activity types (market, validate).
-- Run in Supabase SQL Editor.

alter table public.submissions drop constraint if exists chk_activity_type;
alter table public.submissions
  add constraint chk_activity_type check (activity_type in ('solve','learn','market','validate'));
