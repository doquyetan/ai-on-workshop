-- Bài thu hoạch cuối chương trình: họ tên, ngành học, mức hiểu BẬT/NGHĨ/HỌC và hai câu mở.
create table if not exists public.workshop_surveys (
  id uuid primary key default gen_random_uuid(),
  session_id uuid not null references public.sessions(id) on delete cascade,
  student_name text not null check (char_length(student_name) between 2 and 60),
  major text not null check (char_length(major) between 2 and 80),
  levels jsonb not null,
  mindset text not null check (char_length(mindset) between 1 and 700),
  learning text not null check (char_length(learning) between 1 and 700),
  question text not null default '' check (char_length(question) <= 700),
  created_at timestamptz not null default now()
);
create index if not exists workshop_surveys_session_idx on public.workshop_surveys(session_id, created_at);
alter table public.workshop_surveys enable row level security;
