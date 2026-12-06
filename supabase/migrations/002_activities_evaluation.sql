-- 002: Add activity type, user description, and evaluation fields.
-- Run this AFTER 001_init.sql in the Supabase SQL Editor.

alter table public.submissions
  add column if not exists activity_type text not null default 'solve',
  add column if not exists user_description text not null default '',
  add column if not exists chosen_solution text not null default '',
  add column if not exists evaluation jsonb;

do $$ begin
  alter table public.submissions
    add constraint chk_activity_type check (activity_type in ('solve','learn'));
exception when duplicate_object then null;
end $$;

do $$ begin
  alter table public.submissions
    add constraint chk_user_desc_len check (char_length(user_description) <= 500);
exception when duplicate_object then null;
end $$;

do $$ begin
  alter table public.submissions
    add constraint chk_chosen_sol_len check (char_length(chosen_solution) <= 500);
exception when duplicate_object then null;
end $$;
