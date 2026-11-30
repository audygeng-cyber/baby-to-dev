# Unified Interactive Learning & Assessment Architecture V2.0 — implementation contract
Owner direction: one existing Baby to Dev WebApp and repo, choice-first questions, learner/reviewer shared interface, automatic save and marking, no routine file handoff. Preserve 84/571 IDs, existing source, original G01–G12 rubric and required actual work until explicit curriculum assessment amendment. 70/20/10 is a target hypothesis, not approved grading weights or verified automation rate.
## Phase 1 (current): integrated formative practice
52 original sublesson IDs D001–007; one question per ID (single or exact-set multi), stable question/revision/option IDs; order shuffled once per question, choice and feedback persisted under BTD-Practice-W01-R1. Public explanations and answer rules are intentionally public for practice, NOT official assessment. Existing free-text/actual labs and formal exams remain accessible and unchanged; practice not substituted for mandatory. No hosted Auth/database yet. Existing D001/other evidence keys retained; Evidence Desk remains recovery path, not long-term normal workflow.
## Phase 2: single shared Supabase project (planned; not deployed)
GitHub Pages remains frontend. Supabase Auth + Postgres; existing repo, not Thai Legal database. One compact per learner/day draft JSON (optimistic revision), immutable submission attempts with curriculum/version and stable option IDs; score/feedback stored by trusted DB RPC/reviewer, not browser. No auto-upload legacy local data: explicit preview/consent, identity binding, idempotent import, preserve local backup. Tables profiles (roles admin-controlled, no self promotion), enrollments (reviewer assignment), lesson_progress (draft and revision), submissions (immutable submitted answers), reviews (reviewer/author/date), gate_results (reviewer decision and mandatory). For formal choice grading use private non-exposed question/key tables or schema + narrowly scoped server RPC; public question content excludes key, no key in JS/GitHub public; deny anon and client updates to scores/roles. RLS on all exposed tables; explicit grants, test student A/B isolation, reviewer assignment, denied role escalation, denied client score alteration, attempt idempotence, conflict and revocation. No service_role/secret key shipped. Use publishable key + signed user session only after security gates.
## Phase 3
Login + autosave + reviewer queue within existing WebApp, formal choice bank/versioning and transactional marking, then controlled pilot with 1/10/100 and synthetic 1000-user load; measure latency, database/index bytes, concurrency, quota and failure recovery. Real lab evidence only when necessary, concise fields and private attachment if justified. Do not require JSON/MD as routine submission; backup remains optional. No AI paid API.
## Cost and gate
Official Supabase sources checked 2026-11-30: https://supabase.com/docs/guides/database/postgres/row-level-security ; https://supabase.com/docs/guides/database/secure-data ; https://supabase.com/docs/guides/getting-started/api-keys ; https://supabase.com/pricing ; https://supabase.com/docs/guides/auth/architecture . Free plan advertises 500 MB DB and 50,000 MAU; capacity at 1000 users not verified; measure actual payload/index/attempts and egress. No new account/project/billing created. G01 learner NOT VERIFIED; D008 authoring blocked. Next implement real schema/role isolation test locally before provisioning/connecting approved Supabase project. No PDF, paid service or Thai Legal edits.

## V2-002 implementation
Migration and fixture isolation workflow added under supabase/. Six public btd_ tables plus empty private key table; actor-bound draft/save/submit/review RPC, no gate write. CI pending; hosted project not provisioned. See BTD_V2_DATABASE_SECURITY.md.

## Teaching refinement
See LEARN_BY_DOING_V2_1.md. V2-002 stock PostgreSQL 38/38 passed, hosted Auth/Data API still pending; next login and secure pilot. No automatic G01 certification.

## V2-003 account pilot
See BTD_V2_AUTH_PILOT.md. Real Auth/Data API workflow designed, cloud disabled by default; no persistent browser token or cloud sync yet.

## V2-004 autosave pilot
See BTD_V2_AUTOSAVE_PILOT.md. Account-scoped formative answers and revision-checked autosave + explicit local choice import + submission snapshot implemented; default disabled, new CI pending. No official grading or hosted deployment.

## V2-005 formal assessment pilot
See BTD_V2_ASSESSMENT_PILOT.md. Versioned private server-side marking, one attempt per version, aggregate score and same account UI; synthetic fixture only, CI pending, no G01 certification.
