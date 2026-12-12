-- Câu kiểm tra ngắn trong bài thu hoạch. Bài cũ (trước khi có câu này) để trống.
alter table public.workshop_surveys
  add column if not exists check_answer text not null default ''
  check (check_answer in ('', 'giam_gia', 'hoi_nguoi_mua', 'quang_cao'));
