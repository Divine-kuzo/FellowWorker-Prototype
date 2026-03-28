-- ============================================================
-- FellowWorker database schema
-- Run this in your Supabase SQL editor
-- ============================================================

-- profiles (extends auth.users)
create table if not exists public.profiles (
  id          uuid primary key references auth.users(id) on delete cascade,
  full_name   text not null,
  role        text not null check (role in ('worker', 'employer', 'ngo', 'verifier')),
  phone       text,
  created_at  timestamptz default now()
);

-- worker_profiles (extended info for workers)
create table if not exists public.worker_profiles (
  id           uuid primary key references public.profiles(id) on delete cascade,
  bio          text,
  skills       text,
  region       text,
  availability text check (availability in ('full-time', 'part-time', 'weekends', 'contract')),
  created_at   timestamptz default now(),
  updated_at   timestamptz default now()
);

-- tasks (work log entries)
create table if not exists public.tasks (
  id              uuid primary key default gen_random_uuid(),
  worker_id       uuid not null references public.profiles(id) on delete cascade,
  title           text not null,
  category        text,
  description     text,
  location        text,
  duration_days   integer,
  verifier_email  text,
  status          text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  created_at      timestamptz default now(),
  updated_at      timestamptz default now()
);

-- verifications (per-task verification requests)
create table if not exists public.verifications (
  id               uuid primary key default gen_random_uuid(),
  task_id          uuid not null references public.tasks(id) on delete cascade,
  verifier_id      uuid references public.profiles(id) on delete set null,
  status           text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  rejection_reason text,
  responded_at     timestamptz,
  created_at       timestamptz default now()
);

-- trust_scores (one row per worker, recalculated on verification)
create table if not exists public.trust_scores (
  worker_id   uuid primary key references public.profiles(id) on delete cascade,
  score       numeric(5,2) not null default 0,
  updated_at  timestamptz default now()
);

-- ============================================================
-- Row Level Security
-- ============================================================

alter table public.profiles       enable row level security;
alter table public.worker_profiles enable row level security;
alter table public.tasks           enable row level security;
alter table public.verifications   enable row level security;
alter table public.trust_scores    enable row level security;

-- profiles: users read their own; employers/ngo/verifiers read all
create policy "profiles_self_read" on public.profiles
  for select using (auth.uid() = id);

create policy "profiles_self_insert" on public.profiles
  for insert with check (auth.uid() = id);

create policy "profiles_self_update" on public.profiles
  for update using (auth.uid() = id);

-- worker_profiles: workers manage their own; employers/ngo read all
create policy "worker_profiles_self_write" on public.worker_profiles
  for all using (auth.uid() = id);

create policy "worker_profiles_public_read" on public.worker_profiles
  for select using (true);

-- tasks: workers manage their own; verifiers read tasks assigned to them
create policy "tasks_worker_all" on public.tasks
  for all using (auth.uid() = worker_id);

create policy "tasks_verifier_read" on public.tasks
  for select using (
    exists (
      select 1 from public.verifications v
      where v.task_id = id and v.verifier_id = auth.uid()
    )
  );

create policy "tasks_employer_ngo_read" on public.tasks
  for select using (
    exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.role in ('employer', 'ngo')
    )
  );

-- verifications: verifiers manage their own; workers read theirs
create policy "verifications_verifier_all" on public.verifications
  for all using (auth.uid() = verifier_id);

create policy "verifications_worker_read" on public.verifications
  for select using (
    exists (
      select 1 from public.tasks t
      where t.id = task_id and t.worker_id = auth.uid()
    )
  );

-- trust_scores: workers read their own; employers/ngo read all
create policy "trust_scores_worker_read" on public.trust_scores
  for select using (auth.uid() = worker_id);

create policy "trust_scores_public_read" on public.trust_scores
  for select using (
    exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.role in ('employer', 'ngo', 'verifier')
    )
  );

-- ============================================================
-- Trust score recalculation function + trigger
-- ============================================================

create or replace function public.recalculate_trust_score()
returns trigger language plpgsql security definer as $$
declare
  v_worker_id   uuid;
  v_total       integer;
  v_approved    integer;
  v_new_score   numeric(5,2);
begin
  select t.worker_id into v_worker_id
  from public.tasks t
  where t.id = new.task_id;

  select
    count(*)                                     into v_total
  from public.verifications v
  join public.tasks t on t.id = v.task_id
  where t.worker_id = v_worker_id;

  select
    count(*)                                     into v_approved
  from public.verifications v
  join public.tasks t on t.id = v.task_id
  where t.worker_id = v_worker_id and v.status = 'approved';

  if v_total = 0 then
    v_new_score := 0;
  else
    v_new_score := round((v_approved::numeric / v_total::numeric) * 100, 2);
  end if;

  insert into public.trust_scores (worker_id, score, updated_at)
  values (v_worker_id, v_new_score, now())
  on conflict (worker_id) do update
    set score = excluded.score, updated_at = excluded.updated_at;

  -- update task status to match verification outcome
  if new.status = 'approved' then
    update public.tasks set status = 'approved' where id = new.task_id;
  elsif new.status = 'rejected' then
    update public.tasks set status = 'rejected' where id = new.task_id;
  end if;

  return new;
end;
$$;

drop trigger if exists on_verification_update on public.verifications;
create trigger on_verification_update
  after insert or update of status on public.verifications
  for each row execute function public.recalculate_trust_score();

-- ============================================================
-- Indexes
-- ============================================================

create index if not exists idx_tasks_worker_id        on public.tasks(worker_id);
create index if not exists idx_tasks_status           on public.tasks(status);
create index if not exists idx_verifications_task_id  on public.verifications(task_id);
create index if not exists idx_verifications_verifier on public.verifications(verifier_id);
create index if not exists idx_trust_scores_score     on public.trust_scores(score desc);
create index if not exists idx_worker_profiles_region on public.worker_profiles(region);
