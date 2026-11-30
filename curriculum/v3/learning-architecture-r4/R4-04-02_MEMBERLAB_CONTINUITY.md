# R4-04.02 — MemberLab continuity and artifact handoff (design only)
2026-11-30. Owner approved R4-03C format/media and requested Pages publication. R4-04.01 audit: 472181470d8988f5abf066a0457840ad222b3db7. No new lessons, app changes or claimed learner achievement in this workset.

## Verified inputs
Read source 2210e466d69e1e0f5846f52d38fc1e0f483ed469: R4 HTML blob 4fee3d9eaf6d7993e19687022dd734bff71fcfdb, archive catalog d8db359fb5e9497cfbf639df5fd87c7d87ab81c3, IP01 rubric d89020d5303506298e67aee68717dc1a417a4a71. Design ONRAMP_SEQUENCE.json blob 998fd132bfea957fe73e298458de610f362f8589, architecture blob 015e17d2378ed6b78e3dedc530f4f2438a0543e0. Current route B ON00.01–04, ONB01.01–03 is published. Existing proposed join IDs ONJ01.01–03 are not authored, executed, published or added to canonical prerequisite graph. Original ONE_OF:ONA01.05|ONB01.03 remains; route A not implemented. G01/IP01 not waived.

## Actual file contract and provenance
| File | Actual origin | Reuse | Guard |
|---|---|---|---|
| members-sample.csv | R4 seed download | reference only | instructor sample, not learner original |
| members.csv | external editor, guided lesson 5 | original input retained | verify actual learner-created file |
| members-v2.csv | lesson 6 export | prior version | preserve original, do not overwrite |
| members-v3.csv | lesson 7 export | candidate baseline dataset | reconcile with summary from same in-memory state; do not mix guided and IP01 runs |
| dashboard-summary.txt | lesson 7 export | expected count readback | text exactly three count lines plus synthetic-data label; not proof of independent work |
| members-independent.csv | IP01 actual editor task | independent input separately retained | no substitution by guided file or AI-generated answer |
| project-card.txt | optional existing workTools export | source for user/problem/outcome/flow/plan/observed | optional fields may be empty; export not proof of correctness |
| memberlab-r4-checkpoint.json | existing backup | restore only to matching R4 schema via existing UI and consent | private; can contain notes/prompt/feedback; not public Git or mandatory handoff |
| r4-learner-feedback.txt | optional feedback export | revise teaching if needed | private; self-report not mastery |

Current CSV implementation is intentionally restricted: exact header member_id,display_name,status; ID regex M[0-9]{3} (includes M000); name regex [ก-๙A-Za-z0-9 ]{1,40}, trimmed, no commas/quotes; ACTIVE/INACTIVE exact; 1–1000 unique rows, import size <=200000 bytes. Import strips leading BOM, normalizes CRLF, strips trailing LF; not a general CSV parser and does not strictly reject invalid UTF-8 bytes beyond actual row validation. Require valid UTF-8 by external editor/readback; no claim of general CSV support. Auto-suggest ID searches M001–M999 only; do not assume all valid IDs can be generated automatically. CSV exports LF with trailing LF. Summary derives total/active/inactive from same rows, not from filtered view. These are observed source rules, not a new validator or changed requirement.

## Transition design (existing proposed IDs only)
| ID | Prior artifact | Learner action | Result reused | Acceptance and safe error |
|---|---|---|---|---|
| ONJ01.01 | ONB01.03 own export + matching summary; IP01 separate | open both in existing editor, verify header/encoding, count unique IDs and statuses by hand; make new baseline copy only in unused folder | members-baseline.csv + brief section containing schema and observed counts | original unchanged; report mismatch/duplicate/malformed file, return to source correction or BLOCKED; no fabricated rows |
| ONJ01.02 | baseline + brief/card | draw own add/filter/count interface as paper sketch digitized or plain text/SVG; explain input -> validation -> state -> displayed/exported output; view existing R4 as reference | own wireframe and data flow in brief, same dataset | identify HTML structure, CSS style, JS behavior; no claim R4 has backend/DB or that learner coded it; independently sketch an error state |
| ONJ01.03 | baseline + wireframe + brief | record completed/not yet implemented/next and relative file paths in same brief; keep local private copies; inventory tool availability without installation | one evolving brief/README, baseline + summary references | explain what was user-authored vs instructor demo; if missing files/PC/permissions mark NOT_SUBMITTED/BLOCKED, no auto-credit |

Route A branch remains design only; if later available it must export equivalent restricted schema and verify separately. Join is teaching continuity, not G01 or canonical competency prerequisite edit. Proposed join artifacts may be produced as part of a future approved lesson; do not require a redundant report. Learner evidence IP01 remains NOT_SUBMITTED; no AI solution prior to independent submission.

## F01 → P01 continuity proposal
- F01.01 reuse user/problem/outcome from project card if genuinely completed, refine into brief with assumptions and measurable outcome; if absent, create in own words. F01.02 expand journey before/after with duplicate/missing-data branch; F01.03 add normal/boundary/invalid acceptance cases (derive expected independently; observed only when run). No artificial calculator requirement for these transferable objectives; preserve Quote Lab for actual integer-money/transaction invariants elsewhere.
- F02.01 use existing approved private workspace if safe, or create a fresh development workspace and copy baseline/brief without overwrite. Keep original exports unmodified; only copy validated synthetic data. F02.02–04 use brief and notes for extensions/paths/shell/error-recovery, not real personal files.
- F04 security before sending actual data to AI or Git: redact, ignore private/secret, explicit allowed scope; F03 runtime and HTTP fixture only where applicable. HTTP fixture remains separate, not a MemberLab backend. F05 use real AI response only when allowed; F06 version controlled synthetic code/docs, actual Git/GitHub sync and two-device proof remain distinct.
- P06 turn the sketch into measurable requirements, MVP and spec; do not treat sketch as completed design assessment. P01.01 learner writes first HTML structure using MemberLab title/brief, opens and edits it in real browser. P01.02 adds links/sections/attributes and accessibility checks. No CSS/JS functionality credit until corresponding future IDs.

## Suggested workspace (design; do not create automatically)
MemberLab-Dev/brief.txt; samples/members-baseline.csv (copy only, synthetic); samples/dashboard-summary.txt (matching original summary copy); notes.txt (F02.03, choose unused name); index.html (only P01.01); private/ (local private evidence, exclude from Git). Use .gitignore/.env.example at F04.02 as specified; no real tokens. Do not move or rename original evidence. No user file writes or Git pushes without appropriate scope; only learner-controlled actions. Actual filename conflict requires explicit new name propagated to later tasks.

## Verification and limits
Document review only: 3 existing join proposals, 9 artifact types, exact original OR join/prerequisite strings checked against ONRAMP_SEQUENCE; seven published units and 30 archive IDs unchanged. No learner task executed, no new app/browser test or source validation beyond inspected code. No publication of this design as lesson, no new IDs, no grade or G01. Next R4-04.03: artifact/independent practice matrix for all existing 30 IDs, with real-device/blocked handling; then media plan, semantic review, consolidated approval. No paid service or Thai Legal edits.
