# Baby to Dev — Learn-by-Doing & Communication Standard V2.1
Approved direction: owner supplied 5 BASWE PDF guides and asked to improve hands-on content, communication and learning methods. This is a delivery amendment, not a replacement of Curriculum V1.2 R2, 84 days / 571 IDs / G01–G12. No new webapp, PDFs, paid API or mandatory daily reports. Preserve original learning records and real lab requirements.
## Source register (uploaded copies; not re-published)
| Source | Pages used | Adopted design |
|---|---|---|
| Everything to Know About RAG (92 pp) | 2–3, 8, 14, 22, 43–45, 48, 51, 79–80 | define before use, diagrams + observation, optional depth, cumulative project, retrieval and answer separate, before/after |
| Agentic Design Patterns (48 pp) | 2–4, 7–19, 27–28, 30–38, 40–47 | patterns before framework, bounded loop, tool contracts, state, failure cases, eval and rollout |
| Evaluation Field Guide (41 pp) | 2–9, contents p4 | fixed dataset → baseline → change → rerun → decide; task/quality/safety/operational metrics, written rubric and independent validation |
| System Design Interview Guide (102 pp) | 2–4, 6–8, 19–21 | requirements → simple end-to-end design → deep dive → tradeoffs → communication; revise decisions on evidence |
| 100 AI Engineering Interview Questions (80 pp) | 2, 4–6, 34–38, 48, 64 | assess what skill is tested, answer, follow-up; measurements, tradeoffs, failures |
Do not reproduce books, interview question banks or marketing/salary claims. Their advanced examples, performance/cost numbers and vendor advice are examples, not verified local targets. For OCS/Deka use authorized native structured text/JSON, no PDF/OCR acquisition. General RAG book PDF exercises are adapted to native text, not copied.
## Standard per sublesson
1. Goal in one plain Thai sentence; define new jargon at first mention, link back to glossary when repeated; show one meaningful diagram/example if helpful, not decoration.
2. Ask one prediction or choice/scenario (stable option IDs), explain the reason after checking. Public formative keys only; formal exam keys private. Never claim quiz alone proves coding skill.
3. Small practical task: tool, actual action, expected/actual, failure and safe stop. Use real Browser computation when possible; external work only when required, fixture explicitly labeled. Core learning first, advanced detail expandable.
4. Verify baseline then one change on same known cases, including negative and boundary case when appropriate; report actual score and denominator, not invented performance. For nondeterministic AI repeat tests and monitor held-out cases; never ship based only on score increase if safety regresses.
5. Communication: goal, choice and why, tradeoff, observed result and remaining uncertainty/next action. Short verbal self-practice or selection; do not require a new report. Preserve required actual evidence and original independent challenge; future shared database should store automatically with consent.
## 12-week crosswalk (planned for future lessons, not authored)
| Week / days | Practical output and source method |
|---|---|
| W01 D001–007 | computer/HTTP/Git/product slice; simple explanations, observed failure, before/after fixture, handoff and tradeoff |
| W02 D008–014 | small JS/Python behavior; predict output, run, change one variable, test same cases |
| W03 D015–021 | working HTML/CSS/DOM/Fetch site; inspect real requests, accessibility and error states |
| W04 D022–028 | TS/React/Next frontend slice; requirement → data flow → API states → tradeoff |
| W05 D029–035 | Node REST/Docker/Postgres; end-to-end request and transaction/rollback; fixed test cases |
| W06 D036–042 | Supabase Auth/RLS/CRUD/Search; learner/reviewer-like role isolation, denied cases, data readback |
| W07 D043–049 | GAS automation; input/output, repeat guard, quota/failure; PDF only where the actual D045 task requires it |
| W08 D050–056 | PWA/mobile/desktop; compare constraints, simplest platform first, measure offline/UX limits |
| W09 D057–063 | authorized OCS/Deka native ingestion, parser fidelity, metadata/lineage, exact source checks, recovery |
| W10 D064–070 | Thai segmentation, embeddings, hybrid/retrieval/reranking, grounded RAG; fixed Thai legal gold set, Recall@k/Precision@k, faithfulness, citation validation, abstention, separate retrieval/generation metrics |
| W11 D071–077 | evaluation-driven development, versioned regression/CI, access denial, negative tests, latency/cost, backup/restore |
| W12 D078–084 | deployment, operational measurement, choose workflow vs agent, bounded tool/routing/critic and handoff; architecture communication and actual capstone acceptance |
RAG project progression in W09–12: native source → plain keyword baseline → vector/hybrid/rerank only if measured benefit → cited answer / abstain → bounded agent only if needed → access, cost, monitoring. Keep OCS/Deka rights restrictions; no production claims. For AI-assisted work prefer deterministic workflow for fixed steps; use agents only where decisions vary, with bounded retries, tool allowlist, human approval for writes and trace evidence. 
## Implemented pilot (this commit)
All 52 Week01 practice panels now follow existing concept rather than preceding it, have concise task/observation and optional communication cue. D004.08 adds deterministic actual browser classifier on five labeled synthetic records, baseline A vs improved B; not a live HTTP run. No score/evidence migration, existing assessment and legacy records unchanged, no extra report. Browser/live CI pending. W02–12 crosswalk is guidance only; content not created before G01. V2-003 login/role remains next after CI and real hosted Auth/Data API security planning; no project provisioned.

## Verification
Commit 14a09f82ea9ad7c6a103846bd8eff4b385e01b6a CI 46347920941 SUCCESS: 34 browser + 2 Windows + 3 HTTP + 3 Git + 2 live groups; 20 exact deployed files; Pages 46347920402 SUCCESS. D004.08 fixed-case baseline 1/5, changed rule 5/5 in tested viewports; fixture only. Source files not republished.

## ECC optional extension
See [ECC Agent Harness reference](ECC_AGENT_HARNESS_EXTENSION.md). D007 optional concept; D073/075/080/081/082 planned skill selection, safety, measured benchmark and memory/handoff. No installation required and no additional rubric.

## Reuse First reference
[Ten upstream sources](AI_AGENT_SKILLS_REFERENCE_LIBRARY.md) support optional practical selection and verification within existing lesson IDs. Read pinned sources and use baseline comparison when relevant.

## Daily Product V2.2
See DAILY_PRODUCT_LEARNING_V2_2.md: 84 artifact/verification targets and four reviewed source references, five-command workflow adapted from owner description. D001–007 intro and roadmap updated; future content remains planned.
