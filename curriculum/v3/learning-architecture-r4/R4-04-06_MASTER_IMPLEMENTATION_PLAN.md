# Baby to Dev — R4-04 Master Implementation Plan
Date: 2026-12-01 · DESIGN COMPLETE / OWNER REVIEW PENDING

## ขอบเขต
ปรับรูปแบบบทเรียนเดิม 30 บทตาม R4-03C ที่อนุมัติแล้ว โดยใช้ MemberLab เป็นโครงการต่อเนื่องสำหรับทักษะทั่วไป และเก็บ Quote Lab สำหรับทักษะการคำนวณเงินโดยเฉพาะ ไม่เพิ่มรหัส ไม่เปลี่ยน 39 prerequisite edges ไม่เปลี่ยน 84 วัน/571 บทย่อยหรือ 285 candidate IDs/394 edges. 7 บท R4 ที่เผยแพร่ยังคงเดิม. ONJ01.01–03 เป็นข้อเสนอเดิมที่ยังไม่ได้สร้างและไม่ถือเป็น gate ใหม่; ต้องอนุมัติขอบเขตก่อนนำมาใช้.

## แผนปฏิบัติ
| ชุด | บทเรียนตามลำดับ | ชุดสื่อ | ผลงาน |
|---|---|---|---|
| B01 โจทย์และเกณฑ์ตรวจรับ | F01.01, F01.02, F01.03 | M01 | Brief, journey, measurable acceptance |
| B02 พื้นที่ทำงานและ Terminal | F02.01, F02.02, F02.03, F02.04 | M02, M03 | Workspace, file copies, terminal readback and safe path recovery |
| B03 ความปลอดภัยก่อนส่งข้อมูล | F04.01, F04.02, F04.03 | M04 | Sharing matrix, ignore proof, scoped command policy |
| B04 Runtime และ HTTP | F03.01, F03.02, F03.03, F03.04, F03.05, F03.06 | M05, M06, M07 | Environment/process/runtime, hello, manifest, HTTP trace |
| B05 AI Browser ตรวจสอบได้ | F05.01, F05.02, F05.03 | M08 | Prompt iterations, evidence matrix, task specification |
| B06 Git และ GitHub | F06.01, F06.02, F06.03, F06.05, F06.04 | M09, M10, M11 | Commit/clone, diff, branch recovery, sync, two-device handoff |
| B07 ออกแบบ MVP และ Specification | P06.01, P06.02, P06.03, P06.04 | M12 | FR/NFR, backlog, wireframe, reviewed spec |
| B08 สร้าง HTML ของตนเอง | P01.01, P01.02 | M13 | Own HTML displaying brief, links, DOM, keyboard and alt checks |

รายละเอียดรายบท: [JSON plan](R4-04-06_MASTER_IMPLEMENTATION_PLAN.json) รวม 30 บท, เกณฑ์เดิม, 18 addenda, งานอิสระ, source status, media และข้อจำกัดเครื่องมือ. เอกสาร R4-04.01–.05 เป็นแหล่งต้นฉบับที่ pin blob ไว้ใน JSON.

## เกณฑ์ก่อนลงมือและเผยแพร่
- **A0 Owner design decision — PENDING**: Approve bounded plan, not scores; explicitly resolve scope of three existing proposed JOIN units and whether to authorize candidate work after learner gates. Previous R4-03C format and Pages publication approval remain valid only for that scope.
- **A1 Pilot learner acceptance — NOT_SUBMITTED**: Real IP01 independent evidence, guided actual AI/PC and novice explanation; preserve distinction owner format approval versus mastery. Review private evidence against existing rubric, revise pilot if fails. Never simulate learner proof.
- **A2 Applicable G01 / legacy gate — UNVERIFIED**: Original 80/100 and mandatory evidence remain unchanged. Before expansion beyond D001–D007, verify original rubric. Map candidate work to legacy scope; do not create circular requirement that completing all new lessons is necessary before learning them. If gate unmet, restrict to approved existing-scope remediation; no automatic authorization to author or publish. Escalate any ambiguity to owner without claiming waiver.
- **B0 Per-batch authoring preflight — PENDING**: Owner authorization and applicable A1/A2 gates resolved for scope; check exact source revision, remaining source content and tool version, permissions, license/cost, artifacts/preconditions. Start B01 only; preserve graph, acceptance addenda, source history.
- **B1 Candidate authoring and media — PENDING**: One concise Thai guided path, optional detail, actual worked example, safe negative, independent variant, artifact readback, formative quiz, optional AI helper with scoped prompt. Record actual capture provenance; labeled simulation orientation only. Reuse 13 bundles as appropriate, Thai captions/text equivalent and original quiet music, no autoplay. Do not publish independent answer key. No required new tool install.
- **B2 Technical review — PENDING**: WQ01–WQ12 as applicable; actual command/browser/fixture checks and expected-vs-observed logs; Thai UTF-8, mobile/desktop 390/1280, keyboard/alt, no overflow, media load/pause and byte match, stable IDs/links, safe storage/export/import, private evidence, no hidden backend. Physical-device playback/audio remains separate. No PASS for NOT_RUN/BLOCKED.
- **B3 Learner trial and batch approval — PENDING**: Actual novice completes guided and independent work with explain-back. Distinguish instructor verification from learner mastery. Owner review before promotion; unresolved mandatory criteria prevent full acceptance. Preserve all original acceptance.
- **B4 GitHub Pages promotion — PENDING**: Only accepted authored batch, one root UI and old archive retained, isolated candidate branch first; compare pinned baseline, commit reviewed diff, deploy free Pages, actual CI/live logs and asset hashes, rollback by safe revert if necessary. No force push, no private learner evidence in public repo. No automatic release of later batches.

## งานค้างและข้อจำกัด
- IP01 และ guided AI/PC: NOT_SUBMITTED; G01 UNVERIFIED ไม่รับรองจาก owner format approval หรือ CI. ไม่เพิ่มหลักสูตรก่อนผ่าน gate ที่เกี่ยวข้อง และไม่ทำ prerequisite วน.
- 63 URL ไม่ซ้ำ: 27 ตรวจเฉพาะประเด็น, 3 เข้าถึงไม่ได้, 33 ยังไม่ได้ตรวจซ้ำ. 36 รายการต้องติดตาม และ 27 รายการต้องเช็ค claim/version เมื่อเขียนบทจริง.
- สื่อ 13 ชุดยังไม่ผลิต; ภาพจริงภายนอกและการใช้อุปกรณ์จริงยังค้าง; งบ 117 MB เป็นเพียงเป้าหมาย ไม่ใช่ขนาดที่วัดแล้ว.
- GitHub Pages เดิมผ่าน CI run 46465583713 และ deploy 46465583421 ที่ 2210e466; WebM ใน CI ปิดเสียง ส่วน MP4 ตรวจ bytes แต่ไม่ได้ยืนยัน playback ใน Chromium นั้น. รอบนี้ไม่แก้ app หรือ rerun CI ที่ไม่จำเป็น.
- รักษา Free Tier, ไม่ส่งหลักฐานส่วนตัวขึ้น public GitHub, ไม่แตะ Thai Legal.

## ขออนุมัติ
อนุมัติเฉพาะแผนปรับ 30 บทและการแบ่ง B01–B08 ตามลำดับ (เสนอให้เริ่ม B01 หลังเงื่อนไขข้างต้นครบ) ระบุแยกว่าต้องการใช้ ONJ01.01–03 เป็นบทเชื่อมหรือเพียงนำงานเดิมมาใช้ใน F01/F02; ไม่ถือเป็นการอนุมัติ G01 หรือการเผยแพร่บทใหม่โดยอัตโนมัติ.
