alter table public.sessions add column if not exists timed_mode boolean not null default false;
alter table public.sessions add column if not exists active_activity text;

create table if not exists public.workshop_rounds (
 session_id uuid not null references public.sessions(id) on delete cascade,
 activity text not null check(activity in ('solve','validate','learn')),
 started_at timestamptz not null default now(),
 ends_at timestamptz not null,
 status text not null default 'open' check(status in ('open','closed')),
 primary key(session_id,activity)
);
create table if not exists public.round_receipts (
 session_id uuid not null references public.sessions(id) on delete cascade,
 team_no smallint not null check(team_no between 1 and 5),
 activity text not null check(activity in ('solve','validate','learn')),
 submission_id uuid not null references public.submissions(id) on delete cascade,
 submitted_at timestamptz not null default now(),
 partial boolean not null default false,
 primary key(session_id,team_no,activity)
);
alter table public.workshop_rounds enable row level security;
alter table public.round_receipts enable row level security;

create or replace function public.control_workshop_round(p_session uuid,p_activity text,p_action text,p_minutes integer)
returns jsonb language plpgsql security invoker set search_path=public as $$
declare s public.sessions; r public.workshop_rounds; previous text;
begin
 select * into s from public.sessions where id=p_session for update;
 if s.status<>'open' then raise exception 'Phòng đã đóng.'; end if;
 if p_activity not in ('solve','validate','learn') then raise exception 'Bài không hợp lệ.'; end if;
 if p_action not in ('start','extend','end') then raise exception 'Thao tác không hợp lệ.'; end if;
 if p_action<>'end' and (p_minutes<1 or p_minutes>60) then raise exception 'Chọn từ 1 đến 60 phút.'; end if;
 select * into r from public.workshop_rounds where session_id=p_session and activity=p_activity for update;
 if p_action='start' then
   if r.session_id is not null then
     if s.active_activity=p_activity and r.status='open' and r.ends_at>now() then return to_jsonb(r); end if;
     raise exception 'Bài đã mở. Dùng Gia hạn nếu cần làm tiếp.';
   end if;
   if exists(select 1 from public.workshop_rounds where session_id=p_session and status='open' and ends_at>now()) then raise exception 'Hãy chốt bài hiện tại trước khi mở bài mới.'; end if;
   previous:=case p_activity when 'validate' then 'solve' when 'learn' then 'validate' else null end;
   if previous is not null and not exists(select 1 from public.workshop_rounds where session_id=p_session and activity=previous) then raise exception 'Mở lần lượt BẬT, NGHĨ rồi HỌC.'; end if;
   insert into public.workshop_rounds(session_id,activity,ends_at) values(p_session,p_activity,now()+make_interval(mins=>p_minutes)) returning * into r;
 else
   if r.session_id is null then raise exception 'Bài chưa mở.'; end if;
   if p_action='extend' then
     if s.active_activity is distinct from p_activity then raise exception 'Chỉ gia hạn bài hiện tại.'; end if;
     update public.workshop_rounds set ends_at=greatest(ends_at,now())+make_interval(mins=>p_minutes),status='open' where session_id=p_session and activity=p_activity returning * into r;
   else
     update public.workshop_rounds set ends_at=least(ends_at,now()),status='closed' where session_id=p_session and activity=p_activity returning * into r;
   end if;
 end if;
 update public.sessions set timed_mode=true,active_activity=p_activity where id=p_session;
 return to_jsonb(r);
end $$;

create or replace function public.submit_workshop_round(
 p_session uuid,p_team smallint,p_activity text,p_submission uuid,
 p_problem text,p_context text,p_prompt text,p_before text,p_after text,p_question text,p_partial boolean
) returns jsonb language plpgsql security invoker set search_path=public as $$
declare s public.sessions; r public.workshop_rounds; receipt public.round_receipts; sub_id uuid; after_text text;
begin
 select * into s from public.sessions where id=p_session for update;
 if p_team<1 or p_team>5 then raise exception 'Nhóm không hợp lệ.'; end if;
 select * into r from public.workshop_rounds where session_id=p_session and activity=p_activity for update;
 select * into receipt from public.round_receipts where session_id=p_session and team_no=p_team and activity=p_activity;
 -- Retried requests return the original receipt, even if the next round has started.
 if receipt.submission_id is not null and (not receipt.partial or r.status<>'open' or r.ends_at<=now()) then
   return jsonb_build_object('ok',true,'submission_id',receipt.submission_id,'already_submitted',true,'partial',receipt.partial);
 end if;
 if s.status<>'open' then raise exception 'Phòng đã đóng.'; end if;
 if r.session_id is null then raise exception 'Chờ người điều phối mở bài.'; end if;
 if now()>r.ends_at+interval '30 seconds' then raise exception 'Đã chốt nhận bài. Nhờ người điều phối gia hạn nếu cần.'; end if;
 if length(trim(p_before))<3 then raise exception 'Chưa có ý ban đầu để nộp.'; end if;
 if not p_partial and length(trim(p_after))<3 then raise exception 'Ghi một câu sau AI hoặc nộp phần đang viết.'; end if;
 after_text:=case when p_partial then '[NỘP DỞ] Nhóm mới ghi ý ban đầu, chưa hoàn tất câu trả lời sau AI.' else left(p_after,500) end;
 if receipt.submission_id is not null then sub_id:=receipt.submission_id;
 elsif p_submission is not null then
   select id into sub_id from public.submissions where id=p_submission and session_id=p_session and team_no=p_team and activity_type=p_activity;
   if sub_id is null then raise exception 'Bài không thuộc nhóm hoặc chặng này.'; end if;
 else
   select id into sub_id from public.submissions where session_id=p_session and team_no=p_team and activity_type=p_activity order by created_at desc limit 1;
 end if;
 if sub_id is null then
   insert into public.submissions(session_id,team_no,activity_type,problem,user_description,prompt,answer)
   values(p_session,p_team,p_activity,left(p_problem,700),left(p_context,500),left(p_prompt,1800),'Bản nộp trước khi hoàn tất trao đổi AI.') returning id into sub_id;
 end if;
 update public.submissions set chosen_solution=after_text,evaluation=jsonb_build_object('assumptions',left(p_before,300),'useful',after_text,'verify',left(p_question,300),'next_steps','','submission_state',case when p_partial then 'partial' else 'final' end) where id=sub_id;
 insert into public.round_receipts(session_id,team_no,activity,submission_id,partial)
 values(p_session,p_team,p_activity,sub_id,p_partial)
 on conflict(session_id,team_no,activity) do update set partial=excluded.partial,submitted_at=now();
 return jsonb_build_object('ok',true,'submission_id',sub_id,'already_submitted',false,'partial',p_partial);
end $$;
revoke all on function public.control_workshop_round(uuid,text,text,integer) from public,anon,authenticated;
revoke all on function public.submit_workshop_round(uuid,smallint,text,uuid,text,text,text,text,text,text,boolean) from public,anon,authenticated;
grant execute on function public.control_workshop_round(uuid,text,text,integer) to service_role;
grant execute on function public.submit_workshop_round(uuid,smallint,text,uuid,text,text,text,text,text,text,boolean) to service_role;
