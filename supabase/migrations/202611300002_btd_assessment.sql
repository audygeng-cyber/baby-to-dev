-- V2-005: versioned choice assessment; no official exam or key included.
begin;
create table btd_private.assessment_versions(
 assessment_id text not null check(assessment_id ~ '^[A-Za-z0-9_-]{1,60}$'),
 version integer not null check(version>0),
 day smallint not null check(day between 1 and 84),
 title text not null check(length(btrim(title)) between 1 and 200),
 state text not null default 'draft' check(state in ('draft','open','closed')),
 questions jsonb not null check(jsonb_typeof(questions)='array' and octet_length(questions::text)<=131072),
 primary key(assessment_id,version)
);
alter table btd_private.assessment_versions enable row level security;
revoke all on btd_private.assessment_versions from public,anon,authenticated;
-- A private version contains questions and keys together; the previous question_keys
-- placeholder is intentionally not populated or used by this migration.
create function btd_private.validate_assessment(qs jsonb) returns void
language plpgsql set search_path='' as $$
declare q jsonb; o jsonb; v jsonb; qids text[]:=array[]::text[]; opts text[]; keys text[]; qi text; oi text;
begin
 if jsonb_typeof(qs) is distinct from 'array' then raise exception 'invalid question list' using errcode='22023'; end if;
 if jsonb_array_length(qs) not between 1 and 60 then raise exception 'invalid question count' using errcode='22023'; end if;
 for q in select value from jsonb_array_elements(qs) loop
  if jsonb_typeof(q) is distinct from 'object' then raise exception 'invalid question' using errcode='22023'; end if;
  qi:=q->>'id';
  if jsonb_typeof(q->'id') is distinct from 'string' or qi !~ '^[A-Za-z0-9_-]{1,80}$' or qi=any(qids)
     or jsonb_typeof(q->'prompt') is distinct from 'string' or length(btrim(q->>'prompt')) not between 1 and 2000
     or coalesce(q->>'type','') not in ('single','multiple') or jsonb_typeof(q->'options') is distinct from 'array'
     or jsonb_typeof(q->'correct') is distinct from 'array' then raise exception 'invalid question' using errcode='22023'; end if;
  qids:=array_append(qids,qi);opts:=array[]::text[];keys:=array[]::text[];
  if jsonb_array_length(q->'options') not between 2 and 8 then raise exception 'invalid options' using errcode='22023'; end if;
  for o in select value from jsonb_array_elements(q->'options') loop
   if jsonb_typeof(o) is distinct from 'object' then raise exception 'invalid option' using errcode='22023'; end if;
   oi:=o->>'id';
   if jsonb_typeof(o->'id') is distinct from 'string' or oi !~ '^[A-Za-z0-9_-]{1,60}$' or oi=any(opts)
      or jsonb_typeof(o->'text') is distinct from 'string' or length(btrim(o->>'text')) not between 1 and 1000
      or (select count(*) from jsonb_object_keys(o))<>2 then raise exception 'invalid option' using errcode='22023'; end if;
   opts:=array_append(opts,oi);
  end loop;
  for v in select value from jsonb_array_elements(q->'correct') loop
   if jsonb_typeof(v) is distinct from 'string' then raise exception 'invalid key' using errcode='22023'; end if;
   oi:=v#>>'{}';
   if not oi=any(opts) or oi=any(keys) then raise exception 'invalid key' using errcode='22023'; end if;
   keys:=array_append(keys,oi);
  end loop;
  if cardinality(keys)<1 or cardinality(keys)>=cardinality(opts) or (q->>'type'='single' and cardinality(keys)<>1) then raise exception 'invalid key cardinality' using errcode='22023'; end if;
 end loop;
end $$;
create function btd_private.assessment_version_guard() returns trigger
language plpgsql set search_path='' as $$
begin
 if tg_op='DELETE' then
  if old.state<>'draft' then raise exception 'published version immutable' using errcode='55000'; end if;
  return old;
 end if;
 if tg_op='UPDATE' then
  if old.assessment_id is distinct from new.assessment_id or old.version is distinct from new.version then raise exception 'version identity immutable' using errcode='55000'; end if;
  if old.state<>'draft' and (old.day is distinct from new.day or old.title is distinct from new.title or old.questions is distinct from new.questions or (old.state='closed' and new.state<>'closed') or (old.state='open' and new.state='draft')) then raise exception 'published version immutable' using errcode='55000'; end if;
 end if;
 perform btd_private.validate_assessment(new.questions);
 return new;
end $$;
create trigger btd_assessment_guard before insert or update or delete on btd_private.assessment_versions for each row execute function btd_private.assessment_version_guard();
revoke all on function btd_private.validate_assessment(jsonb),btd_private.assessment_version_guard() from public,anon,authenticated;
create table public.btd_assessment_attempts(
 id uuid primary key default gen_random_uuid(),
 learner_id uuid not null references public.btd_enrollments(learner_id) on delete restrict,
 assessment_id text not null,
 version integer not null,
 day smallint not null check(day between 1 and 84),
 request_id uuid not null,
 answers jsonb not null check(jsonb_typeof(answers)='object' and octet_length(answers::text)<=32768),
 correct_count integer not null,
 question_count integer not null check(question_count between 1 and 60),
 submitted_at timestamptz not null default now(),
 check(correct_count between 0 and question_count),
 foreign key(assessment_id,version) references btd_private.assessment_versions(assessment_id,version) on delete restrict,
 unique(learner_id,assessment_id,version),
 unique(learner_id,request_id)
);
create index btd_assessment_attempts_learner_idx on public.btd_assessment_attempts(learner_id,submitted_at desc);
alter table public.btd_assessment_attempts enable row level security;
revoke all on public.btd_assessment_attempts from public,anon,authenticated;
grant select on public.btd_assessment_attempts to authenticated;
create policy btd_assessment_attempt_read on public.btd_assessment_attempts for select to authenticated using (btd_private.can_read_learner(learner_id));
create function public.btd_assessment_catalog() returns jsonb
language plpgsql stable security definer set search_path='' as $$
begin
 if btd_private.actor_role() is distinct from 'learner' or not btd_private.can_read_learner(auth.uid()) then raise exception 'learner required' using errcode='42501'; end if;
 return coalesce((select jsonb_agg(jsonb_build_object('assessment_id',v.assessment_id,'version',v.version,'day',v.day,'title',v.title,'question_count',jsonb_array_length(v.questions)) order by v.day,v.assessment_id,v.version)
 from btd_private.assessment_versions v where v.state='open' and not exists(select 1 from public.btd_assessment_attempts a where a.learner_id=auth.uid() and a.assessment_id=v.assessment_id and a.version=v.version)), '[]'::jsonb);
end $$;
create function public.btd_get_assessment(p_assessment_id text,p_version integer) returns jsonb
language plpgsql stable security definer set search_path='' as $$
declare v btd_private.assessment_versions%rowtype;
begin
 if btd_private.actor_role() is distinct from 'learner' or not btd_private.can_read_learner(auth.uid()) then raise exception 'learner required' using errcode='42501'; end if;
 select * into v from btd_private.assessment_versions where assessment_id=p_assessment_id and version=p_version and state='open';
 if not found then raise exception 'assessment not available' using errcode='22023'; end if;
 if exists(select 1 from public.btd_assessment_attempts a where a.learner_id=auth.uid() and a.assessment_id=p_assessment_id and a.version=p_version) then raise exception 'attempt already submitted' using errcode='55000'; end if;
 return jsonb_build_object('assessment_id',v.assessment_id,'version',v.version,'day',v.day,'title',v.title,'questions',
 (select jsonb_agg(jsonb_build_object('id',q->>'id','prompt',q->>'prompt','type',q->>'type','options',q->'options') order by ord) from jsonb_array_elements(v.questions) with ordinality as x(q,ord)));
end $$;
create function public.btd_grade_assessment(p_assessment_id text,p_version integer,p_request_id uuid,p_answers jsonb) returns jsonb
language plpgsql security definer set search_path='' as $$
declare actor uuid:=auth.uid(); v btd_private.assessment_versions%rowtype; prior public.btd_assessment_attempts%rowtype; q jsonb; sel jsonb; n integer:=0; total integer; actual text[]; expected text[];
begin
 if btd_private.actor_role() is distinct from 'learner' then raise exception 'learner required' using errcode='42501'; end if;
 perform 1 from public.btd_enrollments e where e.learner_id=actor and e.active for update;
 if not found then raise exception 'active enrollment required' using errcode='42501'; end if;
 if p_assessment_id is null or p_version is null or p_request_id is null or jsonb_typeof(p_answers) is distinct from 'object' or octet_length(p_answers::text)>32768 then raise exception 'invalid assessment payload' using errcode='22023'; end if;
 select * into prior from public.btd_assessment_attempts where learner_id=actor and request_id=p_request_id;
 if found then
  if prior.assessment_id is distinct from p_assessment_id or prior.version is distinct from p_version or prior.answers is distinct from p_answers then raise exception 'request conflict' using errcode='22023'; end if;
  return jsonb_build_object('id',prior.id,'correct_count',prior.correct_count,'question_count',prior.question_count);
 end if;
 if exists(select 1 from public.btd_assessment_attempts a where a.learner_id=actor and a.assessment_id=p_assessment_id and a.version=p_version) then raise exception 'attempt already submitted' using errcode='55000'; end if;
 select * into v from btd_private.assessment_versions where assessment_id=p_assessment_id and version=p_version and state='open' for share;
 if not found then raise exception 'assessment not available' using errcode='22023'; end if;
 total:=jsonb_array_length(v.questions);
 if (select count(*) from jsonb_object_keys(p_answers))<>total then raise exception 'incomplete assessment' using errcode='22023'; end if;
 for q in select value from jsonb_array_elements(v.questions) loop
  sel:=p_answers->(q->>'id');
  if jsonb_typeof(sel) is distinct from 'array' then raise exception 'invalid answer' using errcode='22023'; end if;
  if jsonb_array_length(sel) not between 1 and 8 or (q->>'type'='single' and jsonb_array_length(sel)<>1) then raise exception 'invalid answer cardinality' using errcode='22023'; end if;
  if exists(select 1 from jsonb_array_elements(sel) x(z) where jsonb_typeof(z)<>'string' or not exists(select 1 from jsonb_array_elements(q->'options') y(o) where o->>'id'=z#>>'{}')) then raise exception 'unknown option' using errcode='22023'; end if;
  select array_agg(z order by z) into actual from jsonb_array_elements_text(sel) x(z);
  if cardinality(actual)<>(select count(distinct z) from unnest(actual) x(z)) then raise exception 'duplicate option' using errcode='22023'; end if;
  select array_agg(z order by z) into expected from jsonb_array_elements_text(q->'correct') x(z);
  if actual=expected then n:=n+1; end if;
 end loop;
 insert into public.btd_assessment_attempts(learner_id,assessment_id,version,day,request_id,answers,correct_count,question_count)
 values(actor,p_assessment_id,p_version,v.day,p_request_id,p_answers,n,total) returning * into prior;
 return jsonb_build_object('id',prior.id,'correct_count',prior.correct_count,'question_count',prior.question_count);
end $$;
revoke all on function public.btd_assessment_catalog(),public.btd_get_assessment(text,integer),public.btd_grade_assessment(text,integer,uuid,jsonb) from public,anon,authenticated;
grant execute on function public.btd_assessment_catalog(),public.btd_get_assessment(text,integer),public.btd_grade_assessment(text,integer,uuid,jsonb) to authenticated;
commit;
