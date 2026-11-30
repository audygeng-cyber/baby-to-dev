-- BTD V2-002 / dedicated Baby to Dev project only. Not applied to hosted DB.
-- Apply once through migrations in a fresh dedicated Supabase project after review.
begin;
create schema btd_private;
revoke all on schema btd_private from public, anon, authenticated;
create table public.btd_profiles (
 id uuid primary key references auth.users(id) on delete restrict,
 role text not null check (role in ('learner','reviewer','admin')),
 display_name text not null check (length(display_name) between 1 and 100),
 active boolean not null default true
);
create table public.btd_enrollments (
 learner_id uuid primary key references public.btd_profiles(id) on delete restrict,
 reviewer_id uuid references public.btd_profiles(id) on delete restrict,
 active boolean not null default true,
 check (reviewer_id is null or reviewer_id <> learner_id)
);
create index btd_enrollments_reviewer_idx on public.btd_enrollments(reviewer_id) where active;
create table public.btd_lesson_progress (
 learner_id uuid not null references public.btd_enrollments(learner_id) on delete restrict,
 day smallint not null check (day between 1 and 84),
 curriculum text not null check (curriculum = 'V1.2-R2'),
 revision integer not null check (revision > 0),
 payload jsonb not null check (jsonb_typeof(payload) = 'object' and octet_length(payload::text) <= 65536),
 updated_at timestamptz not null default now(),
 primary key (learner_id,day)
);
create table public.btd_submissions (
 id uuid primary key default gen_random_uuid(),
 learner_id uuid not null references public.btd_enrollments(learner_id) on delete restrict,
 day smallint not null check (day between 1 and 84),
 curriculum text not null check (curriculum = 'V1.2-R2'),
 draft_revision integer not null check (draft_revision > 0),
 request_id uuid not null,
 payload jsonb not null check (jsonb_typeof(payload) = 'object' and octet_length(payload::text) <= 65536),
 submitted_at timestamptz not null default now(),
 unique(learner_id,request_id),
 unique(learner_id,day,draft_revision)
);
create index btd_submissions_queue_idx on public.btd_submissions(learner_id,submitted_at desc);
create table public.btd_reviews (
 id uuid primary key default gen_random_uuid(),
 submission_id uuid not null references public.btd_submissions(id) on delete restrict,
 reviewer_id uuid not null references public.btd_profiles(id) on delete restrict,
 request_id uuid not null,
 score smallint check(score between 0 and 100),
 decision text not null check(decision in ('reviewed','needs_revision')),
 feedback text not null check(length(btrim(feedback)) between 1 and 4000),
 created_at timestamptz not null default now(),
 unique(reviewer_id,request_id)
);
create index btd_reviews_submission_idx on public.btd_reviews(submission_id,created_at desc);
-- No client writes to gate_results until mandatory/rubric workflow is implemented.
create table public.btd_gate_results (
 learner_id uuid not null references public.btd_enrollments(learner_id) on delete restrict,
 gate smallint not null check(gate between 1 and 12),
 score smallint check(score between 0 and 100),
 status text not null default 'NOT VERIFIED' check(status in ('NOT VERIFIED','BLOCKED','NOT MET','VERIFIED')),
 reviewer_id uuid references public.btd_profiles(id) on delete restrict,
 evidence jsonb not null default '{}'::jsonb check(jsonb_typeof(evidence)='object' and octet_length(evidence::text)<=16384),
 reviewed_at timestamptz,
 primary key(learner_id,gate),
 check(status <> 'VERIFIED' or (score is not null and score >= 80 and reviewer_id is not null and reviewed_at is not null))
);
-- Placeholder for formal assessment; no official question or key seeded.
create table btd_private.question_keys (
 question_id text not null,
 version text not null,
 correct_options text[] not null check(cardinality(correct_options)>0),
 primary key(question_id,version)
);
alter table btd_private.question_keys enable row level security;
revoke all on table btd_private.question_keys from public,anon,authenticated;
-- All actor identity is obtained from trusted auth context, never client supplied.
create function btd_private.actor_role() returns text
language sql stable security definer set search_path = ''
as $$
 select p.role from public.btd_profiles p
 where p.id=auth.uid() and p.active
 and coalesce(auth.jwt()->>'is_anonymous','false')='false'
$$;
create function btd_private.can_read_learner(target uuid) returns boolean
language sql stable security definer set search_path = ''
as $$
 select coalesce(exists (
 select 1 from public.btd_enrollments e
 where e.learner_id=target and e.active
 and ((e.learner_id=auth.uid() and btd_private.actor_role()='learner')
 or (e.reviewer_id=auth.uid() and btd_private.actor_role()='reviewer'))
 ),false)
$$;
revoke all on function btd_private.actor_role() from public,anon,authenticated;
revoke all on function btd_private.can_read_learner(uuid) from public,anon,authenticated;
grant execute on function btd_private.actor_role(), btd_private.can_read_learner(uuid) to authenticated;
-- No schema USAGE for client roles; policy calls use resolved function OIDs.
alter table public.btd_profiles enable row level security;
alter table public.btd_enrollments enable row level security;
alter table public.btd_lesson_progress enable row level security;
alter table public.btd_submissions enable row level security;
alter table public.btd_reviews enable row level security;
alter table public.btd_gate_results enable row level security;
revoke all on table public.btd_profiles,public.btd_enrollments,public.btd_lesson_progress,public.btd_submissions,public.btd_reviews,public.btd_gate_results from public,anon,authenticated;
grant select on table public.btd_profiles,public.btd_enrollments,public.btd_lesson_progress,public.btd_submissions,public.btd_reviews,public.btd_gate_results to authenticated;
create policy btd_profiles_read on public.btd_profiles for select to authenticated using (
 btd_private.actor_role() is not null and (id=(select auth.uid()) or (role='learner' and btd_private.can_read_learner(id)))
);
create policy btd_enrollment_read on public.btd_enrollments for select to authenticated using (btd_private.can_read_learner(learner_id));
create policy btd_draft_owner_read on public.btd_lesson_progress for select to authenticated using (
 learner_id=(select auth.uid()) and btd_private.actor_role()='learner' and btd_private.can_read_learner(learner_id)
);
create policy btd_submitted_read on public.btd_submissions for select to authenticated using (btd_private.can_read_learner(learner_id));
create policy btd_review_read on public.btd_reviews for select to authenticated using (
 exists(select 1 from public.btd_submissions s where s.id=submission_id and btd_private.can_read_learner(s.learner_id))
);
create policy btd_gate_read on public.btd_gate_results for select to authenticated using (btd_private.can_read_learner(learner_id));
-- Trusted RPCs are intentionally exposed. Each rechecks actor and enrollment.
-- Enrollment row lock serializes writes for one learner and coordinates revocation.
create function public.btd_save_draft(p_day integer,p_expected_revision integer,p_payload jsonb)
returns integer language plpgsql security definer set search_path = '' as $$
declare actor uuid:=auth.uid(); current_rev integer;
begin
 if btd_private.actor_role() is distinct from 'learner' then raise exception 'learner required' using errcode='42501'; end if;
 perform 1 from public.btd_enrollments e where e.learner_id=actor and e.active for update;
 if not found then raise exception 'active enrollment required' using errcode='42501'; end if;
 if p_day is null or p_day not between 1 and 84 or p_expected_revision is null or p_expected_revision<0 or p_payload is null or jsonb_typeof(p_payload)<>'object' or octet_length(p_payload::text)>65536 then
 raise exception 'invalid draft' using errcode='22023'; end if;
 select d.revision into current_rev from public.btd_lesson_progress d where d.learner_id=actor and d.day=p_day;
 if coalesce(current_rev,0)<>p_expected_revision then raise exception 'revision conflict' using errcode='40001'; end if;
 if current_rev is null then
 insert into public.btd_lesson_progress(learner_id,day,curriculum,revision,payload) values(actor,p_day,'V1.2-R2',1,p_payload);
 return 1;
 else
 update public.btd_lesson_progress set revision=current_rev+1,payload=p_payload,updated_at=now() where learner_id=actor and day=p_day;
 return current_rev+1;
 end if;
end $$;
create function public.btd_submit(p_day integer,p_revision integer,p_request_id uuid)
returns uuid language plpgsql security definer set search_path = '' as $$
declare actor uuid:=auth.uid(); prior public.btd_submissions%rowtype; draft public.btd_lesson_progress%rowtype; new_id uuid;
begin
 if btd_private.actor_role() is distinct from 'learner' then raise exception 'learner required' using errcode='42501'; end if;
 perform 1 from public.btd_enrollments e where e.learner_id=actor and e.active for update;
 if not found then raise exception 'active enrollment required' using errcode='42501'; end if;
 if p_day is null or p_day not between 1 and 84 or p_revision is null or p_revision<1 or p_request_id is null then raise exception 'invalid submission' using errcode='22023'; end if;
 select * into prior from public.btd_submissions s where s.learner_id=actor and s.request_id=p_request_id;
 if found then
 if prior.day<>p_day or prior.draft_revision<>p_revision then raise exception 'request conflict' using errcode='22023'; end if;
 return prior.id;
 end if;
 select * into prior from public.btd_submissions s where s.learner_id=actor and s.day=p_day and s.draft_revision=p_revision;
 if found then return prior.id; end if;
 select * into draft from public.btd_lesson_progress d where d.learner_id=actor and d.day=p_day;
 if not found or draft.revision<>p_revision then raise exception 'revision conflict' using errcode='40001'; end if;
 insert into public.btd_submissions(learner_id,day,curriculum,draft_revision,request_id,payload)
 values(actor,p_day,draft.curriculum,p_revision,p_request_id,draft.payload) returning id into new_id;
 return new_id;
end $$;
create function public.btd_review(p_submission_id uuid,p_request_id uuid,p_score integer,p_decision text,p_feedback text)
returns uuid language plpgsql security definer set search_path = '' as $$
declare actor uuid:=auth.uid(); target uuid; prior public.btd_reviews%rowtype; new_id uuid;
begin
 if btd_private.actor_role() is distinct from 'reviewer' then raise exception 'reviewer required' using errcode='42501'; end if;
 select s.learner_id into target from public.btd_submissions s where s.id=p_submission_id;
 perform 1 from public.btd_enrollments e where e.learner_id=target and e.reviewer_id=actor and e.active for update;
 if not found then raise exception 'assignment required' using errcode='42501'; end if;
 if p_request_id is null or p_decision is null or p_decision not in ('reviewed','needs_revision') or p_feedback is null or length(btrim(p_feedback)) not between 1 and 4000 or (p_score is not null and p_score not between 0 and 100) then raise exception 'invalid review' using errcode='22023'; end if;
 -- A replay with a changed payload is rejected; an identical replay returns the same review.
 insert into public.btd_reviews(submission_id,reviewer_id,request_id,score,decision,feedback)
 values(p_submission_id,actor,p_request_id,p_score,p_decision,p_feedback)
 on conflict(reviewer_id,request_id) do nothing returning id into new_id;
 if new_id is not null then return new_id; end if;
 select * into prior from public.btd_reviews v where v.reviewer_id=actor and v.request_id=p_request_id;
 if prior.submission_id is distinct from p_submission_id or prior.score is distinct from p_score or prior.decision is distinct from p_decision or prior.feedback is distinct from p_feedback then raise exception 'request conflict' using errcode='22023'; end if;
 return prior.id;
end $$;
revoke all on function public.btd_save_draft(integer,integer,jsonb),public.btd_submit(integer,integer,uuid),public.btd_review(uuid,uuid,integer,text,text) from public,anon,authenticated;
grant execute on function public.btd_save_draft(integer,integer,jsonb),public.btd_submit(integer,integer,uuid),public.btd_review(uuid,uuid,integer,text,text) to authenticated;
commit;
