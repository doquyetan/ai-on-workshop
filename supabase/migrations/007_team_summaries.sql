-- Cached formative feedback, updated when a team saves its own reflection.
create table if not exists public.team_summaries (
  session_id uuid not null references public.sessions(id) on delete cascade,
  team_no smallint not null check (team_no between 1 and 5),
  rubric_version text not null default 'journey-v1',
  source_hash text not null,
  source_count smallint not null check (source_count between 1 and 3),
  status text not null check (status in ('pending','generating','ready','error')),
  attempts smallint not null default 1,
  summary jsonb,
  error text,
  updated_at timestamptz not null default now(),
  primary key (session_id, team_no)
);
alter table public.team_summaries enable row level security;

-- Atomic enqueue: same input is generated once, retries are bounded and delayed.
create or replace function public.enqueue_team_summary(
  p_session uuid, p_team smallint, p_hash text, p_count smallint
) returns setof public.team_summaries
language sql security invoker set search_path = public as $$
  insert into public.team_summaries as current
    (session_id,team_no,source_hash,source_count,status)
  values (p_session,p_team,p_hash,p_count,'pending')
  on conflict (session_id,team_no) do update set
    source_hash=excluded.source_hash,
    source_count=excluded.source_count,
    rubric_version='journey-v1',
    status='pending', error=null, updated_at=now(),
    attempts=case when current.source_hash<>excluded.source_hash then 1 else current.attempts+1 end
  where current.source_hash<>excluded.source_hash
    or (current.attempts<3 and (
      (current.status='error' and current.updated_at<now()-interval '30 seconds')
      or (current.status in ('pending','generating') and current.updated_at<now()-interval '120 seconds')
    ))
  returning *;
$$;
revoke all on function public.enqueue_team_summary(uuid,smallint,text,smallint) from public,anon,authenticated;
grant execute on function public.enqueue_team_summary(uuid,smallint,text,smallint) to service_role;
