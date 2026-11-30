# S01 — WebApp reuse architecture (proposal)
Baseline 798581b9e192fdf9a8417d6f25ef2cb685f3d21b; frozen verified implementation 557f462348a87e986884612806cd87cd7178030c. Sources: MASTER_LAB_DESIGN.md, MASTER_ASSESSMENT_FRAMEWORK.md, LEGACY_GATE_CROSSWALK.md, ../UNIFIED_LEARNING_V2.md, ../BTD_V2_AUTH_PILOT.md, ../BTD_V2_AUTOSAVE_PILOT.md, ../BTD_V2_ASSESSMENT_PILOT.md. Design only.
## One product, one repository
Keep existing static WebApp/GitHub Pages and GitHub as source of truth. No new framework, hosting migration, paid API or installation approved. V3 candidate learning paths are a versioned curriculum catalog, not a new app; keep legacy D001–D084 IDs/routes, progress and 571 source labels accessible. Do not auto-convert mastery. No D008 legacy authoring until actual G01. Separate candidate preview from active curriculum; default remains V2.2.
| Current component | Proposed use | Acceptance before change |
|---|---|---|
| index.html, roadmap.html | continue legacy navigation; add explicit versioned route catalog when approved | legacy URLs and anchors intact; candidate distinct |
| day pages + assets/day.js, practice.js | reuse explanation/practice/evidence UI; versioned V3 lesson view | read/write/export compatibility; keyboard/Thai/mobile |
| week01-uat.html + assets/week01-uat.js | retain G01 private evidence recovery | old exports import and no auto pass |
| account.html + assets/account.js, cloud-learning.js | shared account, draft and submission workflow | actor isolation, stale revision, consent and network failure |
| assets/formal-assessment.js | retain separate formal choice pilot | no key exposure; practical mastery separate |
| assets/cloud-config.js | disabled by default | no credential form or network while disabled |
| supabase migrations/tests | preserve existing history; future additive schema only | actual local signed Auth/API and SQL regression |
| existing CI + Pages | reuse workflows, actual live-file readback | baseline and new cases verified; no green claim from plans |
## Logical flow
Versioned catalog -> lesson view -> practice / actual external task -> evidence draft -> explicit submit -> private reviewer -> decision -> permitted progression. Static catalog contains only public instruction, not learner records, hidden answers or unseen assessment variants. Existing account identity and RLS are candidate backend boundaries; no new user/service role from browser. Actual runtime stays in browser sandbox or learner PC. GitHub holds curriculum and learner-authorized product code, never private exam/evidence.
## Route conflict decisions proposed, not approved
G01 early architecture/HTTP and cross-AI handoff: include a limited early exposure in F03/P06/P07 (trace browser→server→data concept; actual repo/commit and other device/provider); full W02/X01 later. Exposure is not mastery credit. G04 early diff review in F06/P07/P05; full R04 later. Legacy G07 GAS and G08 PWA, G09/G10 legal/data/AI retain their actual original gate obligations. Proposed specialist/elective routes cannot waive them without explicit amendment. No prerequisite rewiring in this workset. Before approval map exact criteria, choose early exposure placement, and test graph and learner progression.
## Acceptance boundary
Existing G01–G12 remain authority; V3 milestone proposals are not automatic unlocks. Production, actual learner mastery, source completeness and hosting capacity unverified. Candidate architecture must be approved before implementation.
