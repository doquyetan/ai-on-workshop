-- Phiếu ra về gộp vào bài thu hoạch: chủ đề muốn trao đổi tiếp và nhu cầu tham gia buổi sau.
alter table public.workshop_surveys
  add column if not exists next_topic text not null default ''
  check (next_topic in ('', 'kiem_chung', 'marketing_ai', 'hoc_nhom_ai', 'khac')),
  add column if not exists want_next text not null default ''
  check (want_next in ('', 'co', 'co_the', 'khong'));
