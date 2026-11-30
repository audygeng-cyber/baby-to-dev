# Baby to Dev — Master Learning Architecture R4 (candidate)
Design-only, owner requested next step 2026-11-30. Current live main 4e988a84f52644323720cc26ce875e94efcc464d; no website change until pilot approved. Prior 30 lessons are authored but learner reported confusion; pause A2-007. R4 is a design revision within V3, not a second live course.

## Product spine
Default worked example (not a confirmed owner choice): Member Management. Optional existing Quote Lab as alternate domain after explicit equivalence review. Every step improves the same project. Shared sample schema member_id (text, unique, nonempty), display_name (synthetic text), status (ACTIVE/INACTIVE). Stable source dataset, raw form responses separate from validated master. Start with 3 members (M001 A ACTIVE, M002 B ACTIVE, M003 C INACTIVE); expected counts total 3, active 2, inactive 1. Add M004 ACTIVE → 4/3/1. Blank ID and duplicate M001 rejected; raw submissions may contain both; manual validation first, automation later. Do not collect personal records. Versioned export and readback before platform switch. Later use membership registration/search/report/authorization; equivalent transactional invariant required for ledger-related objectives, not silently waived. Keep Quote Lab where exact monetary invariants are required.

## Learning routes
Common ON00 orientation introduces WHAT/WHY/WHERE and actual sample output. Route A recommended when Google account, PC browser and policy permit: Sheets → Forms → manual validation → Dashboard → optional read-only Apps Script. Route B if no Google access: local UTF-8 CSV → provided guided browser form/dashboard, actual file export/readback; no simulated external Google service. Both join at canonical CSV, wireframe and handoff. A dashboard does not require Apps Script. Optional A GAS units do not gate join or substitute original S07. Neither route earns existing competency/gate credit merely by following a demo. Early actual first artifact is data and project card; guided HTML sample provides motivation without pretending P01 mastery. Subsequent canonical 285 objectives remain pending semantic adaptation and preserve every original prerequisite. No fixed count or duration. Existing graph-level and lesson-level requirements retained; display milestone labels are thematic, not strict total ordering (e.g. W02 HTTP before some L03/L04 units, S07/A07 after their real dependencies). See mapped topological order.

## Product milestones
| Phase | Learner goal | Artifact | Guard |
|---|---|---|---|
| M00 | เริ่มต้นและรู้จักชิ้นงาน | project card + ภาพ input/process/output; ตัวอย่างทำงานได้ | ไม่ติดตั้งหรือเปิดบัญชีเพิ่มโดยพลการ |
| M01 | งานดิจิทัลรุ่นแรก | ทะเบียน + ฟอร์ม + dashboard; optional GAS mini-lab / local alternative | ทดลองด้วยข้อมูลสมมติ; no credit for original GAS/G01 |
| M02 | เครื่องมือพื้นฐานและ Git | workspace, runtime, AI spec, commit and sync | real device/permission evidence; retain F01–F06 prerequisites |
| M03 | WebApp แรก | HTML/CSS/form/validation/search or calculator/first release | first demo earlier is guided; P01–P07 assessed after original prerequisites |
| M04 | เข้าใจโปรแกรม | variables/functions/arrays/errors/tests; reusable business rules | C01–C06, independent change |
| M05 | Frontend | DOM/fetch/TypeScript/React/Next when needed | W01–W07; graph can interleave HTTP earlier |
| M06 | Backend + Database | API/SQL/migrations/Docker/Compose/full-stack slice | B01–B08; verify actual local persistence |
| M07 | ระบบธุรกิจ | Supabase/Auth/RLS/CRUD/storage and transactional invariant | S01–S06/S08; synthetic data, hosted permission separate |
| M08 | Automation แบบมีระบบ | GAS advanced or bounded n8n workflow | S07/A07 remain elective; explicit prerequisites, no auto-credit |
| M09 | Data Engineering | authorized source→validated dataset→search | D01–D08; legal OCS/Deka native only, no PDF/OCR |
| M10 | AI App | retrieval, citations, evaluation, bounded tool call | A01–A06/A08; refuse unsupported claims |
| M11 | Reliability | CI/security/observability/load/restore/release | R01–R09; Kubernetes elective; no unverified production claims |
| M12 | Independent delivery | new requirement, unseen defect, actual demo/handoff | X01–X06; preserve conditional platform/media scope |

## Standard lesson (progressive disclosure)
1 Story/continuity: last artifact, current pain, why new tool, visible target output.
2 Tool briefing: name, function, where to open, prerequisites/permissions, beginner glossary; use actual numbered screenshot for GUI steps (capture with test account, redact identity; annotate 1..n, OS/device/language/date/version, alt text; link authoritative guide; if unavailable use explicit textual instructions and mark screenshot pending; no invented UI).
3 Worked example with sample input→output and explanation BEFORE quiz/commands. Thai voice/readable text, video optional only when segment and relevance reviewed.
4 Guided lab: real actions in appropriate tool; every nonobvious step has purpose/expected observation. AI Browser optional helper (ChatGPT/Gemini/DeepSeek/other), prompt scoped, review and compare actual output, no forced subscription. Use PC/VS Code when appropriate; Google editor in early route; not artificially force terminal.
5 Safe error exercise: intentionally controlled input/error and recovery; no secret upload, no broad write/deploy. BLOCKED if permission/runtime/device missing.
6 Independent task: new variant, choose and explain without AI answer before trying.
7 Multiple-choice after explanation/practice, plausible distractors and feedback; no auto-credit.
8 Artifact/readback (reuse existing file or repo, no redundant report), learner explain why/how, next capability.
Use a short required path and expandable details, not arbitrary 3 steps or 20/70/10 quota. One active public UI after acceptance. Keep sources original wording authored independently.

## Tool progression
Browser + safe AI → Google editor or local file → VS Code/Terminal/Runtime/Git when required → HTML CSS JS → Node/TS/React/API as justified → Docker/Postgres/Supabase local → authorized hosted optional → n8n/GAS advanced when workflow requires → Python Thai NLP/search/OCS Deka native/Hugging Face/RAG → testing/security/backup. No API usage or paid features required in on-ramp; cost/quotas/permission must be checked by lesson. Apps Script-specific APIs need adapters if migrating to Node. No public form sharing, email, webhook, triggers, deployment or credentials during on-ramp. Mobile AI/browser planning + GitHub central and PC real execution; actual cross-device gate remains separate.

## Evidence
Author test verifies behavior only; novice UAT tests understanding. Each lab has expected vs observed, original/changed artifact, safe negative, independent transfer and explanation. G01 original 80/100 and mandatory real cross-device/AI/etc unchanged; G02–G12 exact rubrics remain incomplete. No automatic G01/legacy D008 pass. Preserve 571 legacy IDs and exact history, 285 candidate IDs, 394 edges, 73 groups. All mappings provisional; no new competency credit. Preserve legal source authorization/native fidelity and no PDF/OCR. No Thai Legal edits.
## Release gate
R4-01 design (this workset) → R4-02 orientation + first 3 small lessons, verified actual screenshots / sources / fixture as appropriate → R4-03 novice tries without coaching: can explain goal/tool/why before work; actual digital artifact and independent variant; collect exact confusion and fix → R4-04 revise 30 lessons and sequence only after pilot acceptance; one root UI, prior history retained, live smoke; R4-05 expand by product increments. If pilot fails, revise pilot not all lessons. No deploy or production data changes at R4-01.
