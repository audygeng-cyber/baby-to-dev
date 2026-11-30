# Week 1 Final Quality Audit — BTD-84-G01-011
Date: 2026-11-30 Asia/Bangkok. Baseline 39bd735b3de6c919a58e8e0459bfe1e82a1091da.
## Verified baseline
Actions run 46328534812: chromium job 141552781455 BROWSER_SMOKE_PASS=26, D004_HTTP_SMOKE_PASS=3, D005_GIT_SMOKE_PASS=3; Windows job 141552781124 WINDOWS_LAB_SMOKE_PASS=2. Pages 46328534100 success. 34 test groups, not 34 independent learner skills. Compared original Week01 source to actual day data: 52/52 ordered IDs exact, 44/44 D002–D007 core paragraphs exact; D001 embedded source and required tasks present but authored lesson presentation adapted. Roadmap 84 days, 571 unique IDs; CORE 459, LAB 91, EXTENSION 21; no type mismatches for Week01. G01 rubric 15/20/10/15/10/15/10/5; original 7 questions and mandatory preserved. No learner evidence received.
## Findings and corrective actions
| ID | Gate | Severity | Finding | Correction / status |
|---|---|---|---|---|
| W1-01 | WQ09 | HIGH | D001–003 Web assessment options reordered relative to separate V1.1 PDF keys (D001 4/8, D002 4/7, D003 2/7 positions differ); same base ID. | Keep original web questions and existing answers; add warning to compare meaning and exact revision, not old A/B/C letters. Private matching reviewer key still required; pilot scoring NOT VERIFIED. No answer letters published. |
| W1-02 | WQ07 | MEDIUM | Roadmap lacked search/sublesson links; day sections lacked stable URL deep links. | Added search, 52 implemented lesson links, anchors for all plan IDs, valid section hash navigation with storage compatibility. New CI pending. |
| W1-03 | WQ10 | HIGH | Prior browser tests local checkout only; direct public URL failed from assistant web environment. | Added live-pages CI with bounded retry, exact checkout byte checks for 16 files and two viewport browser checks; pending. Inaccessible from assistant is not proof site is down. |
| W1-04 | WQ03 | MEDIUM | Handoff export required AI review fields before sending initial handoff, circular workflow. | Initial export requires core fields only; missing later evidence labeled NOT PROVIDED, final submission still requires all fields. New CI pending. |
| W1-05 | WQ08 | MEDIUM | D001 imported submissions could bypass prerequisite/previous lesson chain; import size unbounded. | Normalize chain and limit import to 2 MB; existing storage key/schema/embedded data retained; CI pending. |
| W1-06 | WQ02 | MEDIUM | Reference URLs inherited without comprehensive fresh verification. | Opened 8 references covering all seven days, see list; remaining links and exhaustive claim review pending. |
| W1-07 | WQ04/WQ05 | MEDIUM | Two Chromium viewport checks not physical mobile/keyboard/accessibility/copy/Thai full verification. | Remain PARTIAL. Actual device and learner tests needed. |
| W1-08 | WQ09 | MEDIUM | D004–006 full-day LDQS assessments not located; canonical Q1–3 and mandatory criteria retained. | No fabricated exam or score. G01 canonical unchanged. |
| W1-09 | WQ03/WQ11 | HIGH | Learner real Task Manager, DevTools, GitHub cross-device, cross-provider AI, VS Code GUI and full G01 unavailable. | BLOCKED for learner acceptance until real evidence; CI cannot substitute. No D008. |
## WQ status (after source changes, new CI not yet verified)
WQ01 PASS (ID/type mapping); WQ02 PARTIAL (8 sources, not all); WQ03 PARTIAL (actual CI labs, learner/manual pending); WQ04 PARTIAL (viewport, physical/keyboard/accessibility pending); WQ05 PARTIAL (Thai source checks, copy and full display pending); WQ06 PARTIAL (static safe patterns, no exhaustive security audit); WQ07 PATCHED / CI PENDING; WQ08 PATCHED / CI PENDING (prior save/export/import tests pass); WQ09 PARTIAL / REVIEW HOLD (answer key mismatch; canonical G01 retained); WQ10 PARTIAL / LIVE CI PENDING; WQ11 PARTIAL (no new paid services, no billing review, privacy/real vs fixture boundary); WQ12 PASS for baseline commit/log/readback, new commit evidence pending readback.
## References opened 2026-11-30
- https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works
- https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_automatic_variables
- https://code.visualstudio.com/docs/terminal/getting-started
- https://developer.chrome.com/docs/devtools/network
- https://docs.python.org/3/library/http.server.html
- https://git-scm.com/docs/git-pull
- https://www.gov.uk/service-manual/agile-delivery/writing-user-stories
- https://csrc.nist.gov/projects/ssdf
Scope: source opened and topic matched; not claim-by-claim verification. Python http.server explicitly not production. No publication of separate key.
## G01 release gate
Learner NOT ASSESSED; G01 NOT VERIFIED. Week 1 software candidate only; do not expand D008. Obtain real learner evidence from D001–007, private matching assessment review and independent reviewer verdict. Current review UI only records user-entered scores; no authentication or automatic certification. No paid hosting migration or Thai Legal edits.
## Correction verification — BTD-84-G01-012 (2026-11-30)
Verified main at d1f3777deaf2e6be4b83ed8bfb7e37ec28fa4b8b; read commit and changed files. Actions [46329327170](https://github.com/audygeng-cyber/baby-to-dev/actions/runs/46329327170) completed SUCCESS: chromium job 141555247229 BROWSER_SMOKE_PASS=28, D004_HTTP_SMOKE_PASS=3, D005_GIT_SMOKE_PASS=3; Windows job 141555247520 WINDOWS_LAB_SMOKE_PASS=2; live-pages job 141555247437 LIVE_MATCH_ATTEMPT=1 unmatched=empty, LIVE_BYTES_MATCH=16 and LIVE_PAGES_SMOKE_PASS=2 (390/1280). Pages [46329326326](https://github.com/audygeng-cyber/baby-to-dev/actions/runs/46329326326) SUCCESS. Total 38 test groups, not 38 learner skills. Live test visits all seven day pages and search/deep link, not all UI actions on deployed origin. Local tests confirm regression, including W1-02, W1-04, W1-05 corrections. Actual public website verified from hosted runner, not physical device. W1-03 corrected. No source changes in this closeout.
### Assessment reconciliation (W1-01)
Read original separate D001/D002/D003 Answer_Key_V1.1 PDFs and corresponding current web questions; semantic comparison 22/22 items, 10 differing option positions (4/4/2). Prepared separate reviewer-only Markdown reconciliation pinned to web blobs; no answer letters or private key published to this repository. Author review only, independent reviewer sign-off pending; do not score by old letters. D004–006 full-day LDQS assessment/key unavailable; canonical Q1–3 and §8 retained. G01 rubric and 7 questions unchanged.
### Remaining 18 reference URLs opened on 2026-11-30
- https://support.microsoft.com/en-us/accessibility/windows/use-a-screen-reader-to-navigate-windows-support-tools
- https://learn.microsoft.com/en-us/windows/wsl/about
- https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/get-location
- https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/get-content
- https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/set-content
- https://code.visualstudio.com/docs/editing/getting-started/editor-tutorial
- https://code.visualstudio.com/docs/python/python-tutorial
- https://docs.python.org/3/library/venv.html
- https://nodejs.org/en/learn/getting-started/introduction-to-nodejs
- https://docs.docker.com/get-started/ (redirects to Docker Learn)
- https://supabase.com/docs
- https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview
- https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status
- https://git-scm.com/book/en/v2
- https://docs.github.com/en/repositories/creating-and-managing-repositories/quickstart-for-repositories
- https://docs.github.com/en/codespaces/the-githubdev-web-based-editor
- https://www.gov.uk/service-manual/agile-delivery/agile-tools-techniques
- https://agilemanifesto.org/principles.html
Together with earlier eight opened URLs: 26/26 distinct day-level reference URLs accessible at audit, redirects accepted to corresponding official topics. This is availability/topic review, not exhaustive claim-by-claim or version-specific Windows PowerShell verification.
### Superseding gate matrix
| Gate | Latest status | Evidence / residual |
|---|---|---|
| WQ01 | PASS | 84/571, 52/52, 44/44 exact D002–007 core |
| WQ02 | PARTIAL | 26/26 official/reference links opened, exhaustive technical claim/version review open |
| WQ03 | PARTIAL | CI labs and corrected initial handoff; actual learner and other runtime/UI paths open |
| WQ04 | PARTIAL | 390/1280 local and live; physical devices, accessibility/keyboard review open |
| WQ05 | PARTIAL | Thai source and Markdown output; physical display/copy exhaustive review open |
| WQ06 | PARTIAL | reviewed safety patterns/guards; no exhaustive security audit |
| WQ07 | PASS (tested scope) | search/deep links and seven days live; no claim all possible queries tested |
| WQ08 | PARTIAL | import guard and local regression pass; real cross-device backup/restore learner evidence open |
| WQ09 | PARTIAL / REVIEW HOLD | 22 semantic mappings, private reviewer supplement; independent sign-off and D004–006 full-day exam availability open |
| WQ10 | PASS (tested scope) | 16 exact live files, 2 live viewport groups, deployment success |
| WQ11 | PARTIAL | no paid service added, no private learner evidence published, no billing verification |
| WQ12 | PASS for audited baseline | commit, readback, exact logs and source audit recorded |
Software Week 1 release candidate verified within stated tests; complete quality/learner acceptance remains OPEN. Do not label all WQ gates PASS.
### Learner acceptance checklist (not a new rubric)
1. D001 real Task Manager three-stage table, architecture/failure diagram, vision and independent answers.
2. D002 real sandbox path (redacted), readback from two paths, second.txt, command classification and Q1–3.
3. D003 actual workspace, runtime inventory, Hello before/after and two-line challenge.
4. D004 actual DevTools GET HTML/JSON, 404/500, failure explanation.
5. D005 actual private learning repo mobile-computer round-trip and matching SHA/file readback; keep credentials private.
6. D006 product-slice.md, criteria, dependencies, defer reason, actual AI review.
7. D007 architecture, F01, CURRENT/SESSION_STATE, independent Q1–Q7, actual other-AI and cross-device handoff.
Export evidence from each day, submit privately to reviewer; scores 80/100 minimum plus mandatory and safety. No learner evidence received, no real reviewer decision, G01 NOT VERIFIED. D008 remains blocked by curriculum gate. Physical device checks and private reviewer sign-off are not replaceable with more synthetic tests. No new paid services, no routine PDFs, no Thai Legal edits.
