\set ON_ERROR_STOP on
begin;
insert into auth.users(id) values('00000000-0000-4000-8000-000000000001'),('00000000-0000-4000-8000-000000000002'),('00000000-0000-4000-8000-000000000003'),('00000000-0000-4000-8000-000000000004'),('00000000-0000-4000-8000-000000000005');
insert into public.btd_profiles(id,role,display_name) values
('00000000-0000-4000-8000-000000000001','learner','fixture A'),
('00000000-0000-4000-8000-000000000002','learner','fixture B'),
('00000000-0000-4000-8000-000000000003','reviewer','fixture R1'),
('00000000-0000-4000-8000-000000000004','reviewer','fixture R2'),
('00000000-0000-4000-8000-000000000005','admin','fixture admin');
insert into public.btd_enrollments(learner_id,reviewer_id) values
('00000000-0000-4000-8000-000000000001','00000000-0000-4000-8000-000000000003'),
('00000000-0000-4000-8000-000000000002','00000000-0000-4000-8000-000000000004');
insert into btd_private.question_keys values('FIXTURE-NOT-EXAM','R1',array['synthetic-option']);
insert into public.btd_gate_results(learner_id,gate) values('00000000-0000-4000-8000-000000000001',1);
-- Every assertion is executed with database role and synthetic identity, not just string inspection.
create schema btd_test;
grant usage on schema btd_test to anon,authenticated;
create function btd_test.ok(condition boolean,label text) returns void language plpgsql as $$
begin if condition is distinct from true then raise exception 'FAIL %',label; end if; raise notice 'PASS %',label; end $$;
create function btd_test.denied(statement text,state text,label text) returns void language plpgsql as $$
declare actual text;
begin
 begin execute statement; exception when others then get stacked diagnostics actual=returned_sqlstate; end;
 perform btd_test.ok(actual=state,label||' (expected '||state||', got '||coalesce(actual,'success')||')');
end $$;
set local role anon;
select btd_test.denied('select * from public.btd_profiles','42501','01 anon read denied');
select btd_test.denied($q$select public.btd_save_draft(1,0,'{}')$q$,'42501','02 anon RPC denied');
reset role;
set local role authenticated;
select set_config('request.jwt.claim.sub','00000000-0000-4000-8000-000000000001',true);
select btd_test.ok((select count(*)=1 from public.btd_profiles),'03 learner profile isolation');
select btd_test.denied($q$update public.btd_profiles set role='reviewer'$q$,'42501','04 no self promotion');
select btd_test.denied('update public.btd_enrollments set reviewer_id=null','42501','05 no reassignment');
select btd_test.denied('select * from btd_private.question_keys','42501','06 private key denied');
select btd_test.ok(public.btd_save_draft(1,0,'{"answer":"ภาษาไทย"}')=1,'07 create draft');
select btd_test.denied($q$select public.btd_save_draft(1,0,'{"answer":"stale"}')$q$,'40001','08 stale revision rejected');
select btd_test.ok((select payload->>'answer'='ภาษาไทย' and revision=1 from public.btd_lesson_progress),'09 conflict preserves exact Thai text');
select btd_test.denied($q$select public.btd_save_draft(85,0,'{}')$q$,'22023','10 invalid day denied');
select btd_test.denied($q$select public.btd_save_draft(2,0,jsonb_build_object('x',repeat('a',70000)))$q$,'22023','11 oversized payload denied');
select public.btd_submit(1,1,'11111111-1111-4111-8111-111111111111') as sid \gset
select btd_test.ok(public.btd_submit(1,1,'11111111-1111-4111-8111-111111111111')=:'sid'::uuid,'12 submission replay idempotent');
select btd_test.denied($q$select public.btd_submit(2,1,'11111111-1111-4111-8111-111111111111')$q$,'22023','13 request conflict rejected');
select btd_test.ok(public.btd_save_draft(1,1,'{"answer":"updated"}')=2,'14 optimistic update');
select btd_test.ok((select payload->>'answer'='ภาษาไทย' from public.btd_submissions where id=:'sid'),'15 immutable snapshot after draft change');
select btd_test.denied('delete from public.btd_submissions','42501','16 no direct submission mutation');
select btd_test.denied(format('select public.btd_review(%L,%L,100,%L,%L)',:'sid','22222222-2222-4222-8222-222222222222','reviewed','fake'),'42501','17 learner cannot grade');
select btd_test.denied($q$update public.btd_gate_results set status='VERIFIED',score=100$q$,'42501','18 no self gate pass');
select set_config('request.jwt.claim.sub','00000000-0000-4000-8000-000000000002',true);
select btd_test.ok((select count(*)=0 from public.btd_lesson_progress),'19 learner B cannot see A draft');
select btd_test.ok((select count(*)=0 from public.btd_submissions),'20 learner B cannot see A submission');
select btd_test.ok(public.btd_save_draft(1,0,'{"answer":"B"}')=1,'21 learner B own draft');
select public.btd_submit(1,1,'33333333-3333-4333-8333-333333333333') as sid_b \gset
select set_config('request.jwt.claim.sub','00000000-0000-4000-8000-000000000003',true);
select btd_test.ok((select count(*)=1 and bool_and(id=:'sid'::uuid) from public.btd_submissions),'22 reviewer assigned submission only');
select btd_test.ok((select count(*)=0 from public.btd_lesson_progress),'23 reviewer cannot see unsent drafts');
select btd_test.denied(format('select public.btd_review(%L,%L,80,%L,%L)',:'sid_b','44444444-4444-4444-8444-444444444444','reviewed','unassigned'),'42501','24 reviewer cannot grade B');
select btd_test.denied($q$select public.btd_save_draft(1,0,'{}')$q$,'42501','25 reviewer cannot save learner draft');
select btd_test.denied(format('select public.btd_review(%L,%L,101,%L,%L)',:'sid','55555555-5555-4555-8555-555555555555','reviewed','bad score'),'22023','26 invalid score denied');
select public.btd_review(:'sid','66666666-6666-4666-8666-666666666666',85,'reviewed','fixture feedback') as rid \gset
select btd_test.ok(public.btd_review(:'sid','66666666-6666-4666-8666-666666666666',85,'reviewed','fixture feedback')=:'rid'::uuid,'27 review idempotence');
select btd_test.denied(format('select public.btd_review(%L,%L,100,%L,%L)',:'sid','66666666-6666-4666-8666-666666666666','reviewed','changed'),'22023','28 review replay conflict');
select btd_test.denied('update public.btd_reviews set score=100','42501','29 direct review mutation denied');
select btd_test.denied($q$update public.btd_gate_results set status='VERIFIED',score=100$q$,'42501','30 reviewer cannot bypass gate');
select set_config('request.jwt.claim.sub','00000000-0000-4000-8000-000000000001',true);
select btd_test.ok((select count(*)=1 and bool_and(score=85) from public.btd_reviews),'31 learner sees assigned review');
select set_config('request.jwt.claim.sub','00000000-0000-4000-8000-000000000002',true);
select btd_test.ok((select count(*)=0 from public.btd_reviews),'32 learner B cannot see A review');
select set_config('request.jwt.claims','{"is_anonymous":true}',true);
select btd_test.ok((select count(*)=0 from public.btd_submissions),'33 anonymous Auth claim denied');
select btd_test.denied($q$select public.btd_save_draft(1,1,'{}')$q$,'42501','34 anonymous Auth RPC denied');
select set_config('request.jwt.claims','{}',true);
reset role;
update public.btd_enrollments set reviewer_id='00000000-0000-4000-8000-000000000004' where learner_id='00000000-0000-4000-8000-000000000001';
set local role authenticated;
select set_config('request.jwt.claim.sub','00000000-0000-4000-8000-000000000003',true);
select btd_test.ok((select count(*)=0 from public.btd_submissions),'35 reassigned reviewer loses read');
select btd_test.denied(format('select public.btd_review(%L,%L,85,%L,%L)',:'sid','77777777-7777-4777-8777-777777777777','reviewed','revoked'),'42501','36 reassigned reviewer loses write');
reset role;
update public.btd_profiles set active=false where id='00000000-0000-4000-8000-000000000001';
set local role authenticated;
select set_config('request.jwt.claim.sub','00000000-0000-4000-8000-000000000001',true);
select btd_test.ok((select count(*)=0 from public.btd_submissions),'37 inactive learner loses read');
select btd_test.denied($q$select public.btd_save_draft(1,2,'{}')$q$,'42501','38 inactive learner loses write');
reset role;
rollback;
\echo BTD_DATABASE_SECURITY_PASS=38 fixture assertions; stock PostgreSQL, synthetic auth claims; NOT hosted Supabase, learner evidence or production security certification
