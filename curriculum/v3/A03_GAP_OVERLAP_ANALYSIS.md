# A03 — Gap & Overlap Analysis (draft)
Baseline: roadmap.html at ccfd9ca8d5a5e5d5e497ca990ef96325a336d69b, all 571 original titles and scope labels retrieved; no full legacy lesson-by-lesson source/evidence audit. Crosswalk manually assigned candidate group per original title, preserving original class and text. Title-level mapping is not equivalence, deletion, or proof each detailed learning objective appears in new index. Full lesson text only exists for authored subset D001–D007. 
## Structural findings and proposed decisions
| Finding | Evidence / source | Proposed design change | Still to verify |
|---|---|---|---|
| Requirements too late in first-webapp sequence | prior graph P06 depended on P04 | P06 before P01; early README with actual user story, acceptance and architecture sketch | teach novice without document overload |
| Legal acquisition should not gate all learners | prior D03/D04 CORE though D08 only requires D05/D07/S03 | D03/D04 LEGAL specialty; require them conditionally for actual OCS/Deka claim | domain review; source rights |
| Large system reliability lacked mandatory concurrency/queue check | prior R08 excluded R03 | add R03 prerequisite for R08 | test in real local stack |
| Readability before framework | D008–D014 and D022–D026 | guided small web first, code comprehension then TS/React; revisit actual output | pilot whether P03/P04 overwhelm beginner |
| Repeated Git/handoff work | D005,D007,D027,D073,D082,D083 | deliberate spiral F06 basic→P07 context→R04 review→X01 orchestration→X04 final; not merge away skill | check original sublesson intents |
| Repeated validation | D009,D016,D035,D041,D071 | boundary-specific C02/W01/B02/R04 rather than repeated explanation | explicit tests per layer |
| Real state vs AI assertion | D007.04,D007.06,D042.05,D082 | F05/P07/R01/R02/X03 anti-loop and evidence | independent reviewer |
| Duplicate AI answers/credit charge | owner-reported Thai Legal failures; D034.04 idempotency baseline | S05 ledger/request ID, A08 one logical request, R02 trace, R03 concurrency | no real billing; exact accounting invariants |
| Data fidelity | D057–D070 original legal data objectives | raw bytes/version/offset, quarantine, gold set, retrieve vs generate | source-specific integrity/legal review |
| Early security | D005.08,D038,D075 | F04 minimal data safety early, server validation, A/B policy, R05 full review | secure auth and threat tests |
| Tool inflation | D028.03, D050–D056, D065 ext, D081 ext; registry | optional GAS, platform, Dify, K8s, media; no mandatory installs; data and AI specialization | learner route choices |
| Content/media | user-supplied diagrams/video tools | X05 elective, diagrams in P06/R01 | no additional burden or paid render |
| Performance | D076, fast-anything/Rust Anything concepts | profile baseline before optimization; measure behavior | no unverified benchmark |
| Unseen independent task | original G01–G12, PRIMM | C05/X03/X04 mastery and transfer, not self-tick | rubric, scoring reliability, assessor load |
## Residual gaps requiring next workset
- Granularity: proposed practical lesson rows are design targets, not authored exercises. Original 571 labels mapped to group, but exact sublesson-to-new-row coverage remains open. In particular original extensions (WSL, Codespaces, OAuth, Scrapy/lxml, subword/POS/NER, vector indexing, model routing, Electron packaging), detailed GAS service names and optional platform stacks require explicit extension catalog or retirement decision with rationale. No lost legacy records.
- F01–F12 failure-case gates and G01–G12 original rubrics preserved, not yet mapped criterion by criterion to new gates. No automatic credit transfer.
- Prerequisite graph validates structure, not pedagogical validity. Add source link and device/runtime to each authored lesson; before teaching check version, permission, real evidence, safe commands and failure recovery. 
- MilerDev channel inventory still blocked; only accessible samples and repository materials available. No claim all videos or books read.
- R01 source review continues; C03 lab standard and assessment framework, source-specific crosswalk and validation of legacy coverage before consolidated approval.
