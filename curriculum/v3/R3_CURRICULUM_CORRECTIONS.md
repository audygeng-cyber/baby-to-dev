# R3 curriculum corrections — Workset 06 (proposal)
Parent 20ad7e32f3e668831af43ae4751e3bc23adc7654. Retain all 243 R2 IDs; add 42 proposed tasks, expand checks on 33 existing IDs. R3 285 lessons/73 groups; 391 lesson edges/148 group edges. Unique IDs, all prerequisites resolve, topological ordering valid, no later-level or WEB→non-WEB edge. Structural checks only.
All 183 flags have a disposition: 103 rows mapped to added lessons, 42 expanded criteria, 17 legacy gates, 20 retained extensions, 1 composite. Not proof of gap closure. Other 388 title/scope matches need full objective review. No credit conversion. 21 extensions retained in original catalog; 20 flagged explicitly addressed. Early local HTTP before P06.03; safe remote sync before F06.04; guided first app and handoff before C01.01; early review before W07.01. G01 original unchanged, NOT VERIFIED; D008 blocked. G02–G12 exact rubrics unavailable. S07/X06 elective only for proposed general route, no legacy G07/G08 waiver. X06 PWA/native/Electron branch selection not mandatory across all routes. D03/D04 LEGAL conditional for legal acquisition; no PDF/OCR. PDF for GAS quotation deliverable allowed. No install/payment approval.
## Added units
|ID|Level|Track|Task|Output|Check|
|---|---:|---|---|---|---|
| F03.06 | 1 | WEB | รัน HTTP ขั้นแรก | browser→local server→HTML/JSON trace | เปิด server จริง ตรวจ method/status/body, 200/404/500/connection failure; แยก API/DB ที่ยังไม่มี |
| F06.05 | 1 | WEB | รับส่ง Git อย่างปลอดภัย | สองสำเนาฝึกและ remote history | fetch อ่าน diff/status ก่อน pull/push; dirty tree และ stop ก่อนเขียนทับ |
| C06.04 | 3 | WEB | แยก Python function | สคริปต์ parameter/return | รันสอง input และเคสผิดชนิด; อธิบาย return และแก้เอง |
| C04.04 | 3 | WEB | เทียบ algorithm เบื้องต้น | สองวิธีค้นรายการและผลนับงาน | อธิบายขั้นตอน/Big-O จากขนาด input ไม่เดา benchmark |
| W01.04 | 4 | WEB | ตรวจ HTML source/DOM/XPath | ผลตรวจ node | เทียบ source กับ DOM หลัง JS; selector/XPath กรณีพบและไม่พบ |
| W03.05 | 4 | WEB | อ่านเอกสาร HTTP ด้วย Python Requests และเว็บ | reader หนึ่งรายการ/raw response | status/encoding/URL/text; authorized source แยก local fixture; failure ไม่อ้างสำเร็จ |
| W04.05 | 4 | WEB | ตรวจ SEO และโหลดเว็บ | metadata/ผลวัดโหลดจริง | title/meta/semantic/Network ก่อนหลังสภาพเดียวกัน ไม่อ้าง ranking |
| W05.04 | 4 | WEB | ออกแบบ type เอกสารหลายฉบับ | typed fixture Law/Section/Judgment/Version | type/JSON validation; สมมติไม่อ้างกฎหมายจริง |
| W06.05 | 4 | WEB | ประกอบ SearchBar ResultCard Reader | component tree/ผลค้น | query ปกติ/ว่าง/ไม่พบ; props ถูกต้อง stale state ไม่ทับ |
| W06.06 | 4 | WEB | reader แสดงลำดับข้อความและอ้างอิง | มาตรา/วรรค/เชิงอรรถ/source/version fixture | เปิด citation ตรง record/ฉบับ; original/derived แยก; missing ระบุข้อจำกัด ไม่ต้อง LLM |
| P07.04 | 2 | WEB | แก้ไฟล์จาก github.dev และส่งต่อ | diff/commit/handoff | editor ไม่ใช่ runtime; เปิด commit เดียวบนคอมจริง; ไม่มี secret |
| P07.05 | 2 | WEB | ตรวจความจำเป็น framework | decision note/diff | เทียบ requirement กับทางเลือกง่ายกว่า ปฏิเสธ dependency ไม่จำเป็น |
| B07.04 | 5 | WEB | ตรวจ Compose readiness/health check | Compose config/service logs | เริ่ม app เมื่อ DB พร้อม; ทำ service ไม่พร้อม สังเกต failure/recovery |
| S01.04 | 6 | WEB | ทดลอง Supabase Edge Function | local function/request log | valid/invalid/auth ตาม scope; AI จริงเฉพาะอนุญาต ไม่เผย key |
| S07.06 | 6 | ELECTIVE | Sheets automation bound/standalone | SpreadsheetApp/Range script | array batch/readback/type/required; authorized test account |
| S07.07 | 6 | ELECTIVE | FormApp/event payload | ฟอร์มทดลอง/field mapping | test response; missing/invalid field ไม่เขียนผิด; no PII |
| S07.08 | 6 | ELECTIVE | Docs/Drive template | ใบเสนอราคา/ไฟล์ sandbox | placeholder/ยอด/file ID/permission; PDF เฉพาะชิ้นงานใบเสนอราคา |
| S07.09 | 6 | ELECTIVE | simple/installable/time trigger และ lock | event log/dedup | identity/scope/quota; one submission one record เมื่อส่งซ้ำ; ปิด trigger หลังฝึก |
| S07.10 | 6 | ELECTIVE | PropertiesService/CacheService | config/state/cache observation | scope/expiry/cache miss ไม่ทำงานซ้ำ; no secret |
| S07.11 | 6 | ELECTIVE | GAS WebApp กรอก/ค้นใบเสนอราคา | HTML Service prototype/version/access | doGet/doPost/google.script.run; execution identity/denied access/version; deploy sandbox เฉพาะอนุญาต |
| S07.12 | 6 | ELECTIVE | MailApp/GmailApp attachment | test preview/send ledger | recipient authorized/one send/retry/error; no unauthorized real send |
| S07.13 | 6 | ELECTIVE | API ผ่าน UrlFetchApp | request/response/error trace | allowed endpoint/fixture status/timeout; no key exposure |
| X06.04 | 10 | ELECTIVE | PWA manifest/installability | manifest/icons/display/device observation | ตรวจ browser/platform จริง แยก unsupported |
| X06.05 | 10 | ELECTIVE | service worker/offline reader | cache/version/offline fallback | install/activate/fetch/offline/reconnect/update ไม่อ้างข้อมูลเก่าเป็นปัจจุบัน |
| X06.06 | 10 | ELECTIVE | React Native/Expo search-detail | View/Text/Pressable/navigation | เปิดจริงบน device/runtime; DOM/native/unsupported แยก no forced install |
| X06.07 | 10 | ELECTIVE | native network/storage | connected reader/bookmark | offline/error/local nonsecret/secure storage/permissions; no plaintext secret |
| X06.08 | 10 | ELECTIVE | Electron main/renderer prototype | sandbox desktop window | อธิบาย process boundary actual runtime เปิด fixture เท่านั้น |
| X06.09 | 10 | ELECTIVE | preload/IPC จำกัด | desktop reader เปิดไฟล์ sandbox | context isolation/allowed IPC/denied path; no unrestricted access |
| X06.10 | 10 | ELECTIVE | เทียบ prototype ตาม route | platform decision/demo | actual/blocked/maintenance; ไม่อ้างครบทุก platform |
| D02.05 | 7 | DATA | HTTP client/raw response | Requests bytes/URL/status; HTTPX ทางเลือก | byte/hash/metadata ก่อน parse; timeout/error ไม่เลี่ยง policy |
| D02.06 | 7 | DATA | BeautifulSoup/regex fixture | parser/expected fields | เทียบ DOM/text; regex เฉพาะ pattern; missing/error รายงาน |
| D03.04 | 7 | LEGAL | OCS native metadata/hierarchy/version | raw→structured record/source map | URL/ID/ฉบับ/วันที่/ภาคลักษณะหมวดส่วน/เชิงอรรถบทเฉพาะกาลแนบท้าย; unknown; no PDF/OCR |
| D03.05 | 7 | LEGAL | OCS adapter source comparison | native readback/section comparison | ข้อความ/โครงสร้างตรง authorized source; fixture ไม่แทนจริง; legal review แยก |
| D04.04 | 7 | LEGAL | Deka short/long/provenance | raw URL/date/ID/comparison | readback ทั้งสองชนิดตามต้นทาง; missing/blocked ไม่แต่ง |
| D05.05 | 7 | DATA | versioned parser/source offsets | raw/derived mapping/parser version | regex pattern มาตรา/เลขฎีกา; offsets ย้อน raw; unsupported รายงาน |
| D08.04 | 7 | DATA | SHA-256/verbatim fidelity | hash/readback/text/footnote comparison | hash ไม่รับรองตีความกฎหมาย; text/structure/ legal verification แยก; quarantine mismatch |
| D06.04 | 7 | DATA | PyThaiNLP และบริบทไทย | word/sentence cases/dictionary provenance | เทียบ engine/custom dictionary; กลุ่มคำ/ความหมายตามบริบท/แหล่งนิยามฉบับ; ไม่เหมารวมคำพ้อง |
| A02.04 | 8 | AI | Hugging Face model/dataset/tokenizer | model card/version/license/Transformers input-output/token IDs | identity/attention concept/Thai sample; no download ถ้า quota/permission ไม่พร้อม |
| A02.05 | 8 | AI | Sentence Transformers embedding | vector metadata/dimension tests | version/dimension ตรง mismatch reject; cosine/ranking fixed dataset |
| D07.04 | 7 | DATA | keyword/lexical BM25 | query/ranking comparison | คะแนนระดับแนวคิด same relevance labels; ไม่อ้างดีที่สุดโดยไม่วัด |
| A08.04 | 8 | AI | แยก model adapter/business logic | provider contract/config/fixture tests | เปลี่ยน adapter ไม่แก้ business rules; error/timeout/invalid schema; API เฉพาะสิทธิ์ |
| R07.05 | 9 | WEB | สำรอง repo/DB และ recovery | git bundle/pg_dump/encrypted manifest | refs/hash/restore sandbox; วัด RPO/RTO จริง; backup key แยก |
## Revised existing criteria
- F03.01: แผนภาพ input→processing→output; ตรวจ OS/CPU/RAM/storage/GPU จริง อธิบาย WSL ภาพรวม ไม่บังคับติดตั้ง
- P01.01: เทียบ website/WebApp/app จากพฤติกรรมจริง ไม่ใช้ชื่อเครื่องมือแทนความหมาย
- F02.03: แยก editor/extension/terminal/shell; เปรียบเทียบ PowerShell/Bash จากคำสั่งอ่านไฟล์จริง ตรวจ provenance/permission extension
- F03.05: แยก npm/pip/venv จาก manifest/executable จริง ไม่ติดตั้งอัตโนมัติ
- F06.01: แยก local Git/remote GitHub; repo ฝึก private เมื่ออนุญาต clone จริง ตรวจ remote/SHA
- F06.03: ตรวจ branch/upstream/remote; revert vs reset ในสำเนา ห้ามเขียนทับประวัติร่วม
- P06.01: แยก functional/nonfunctional requirement พร้อมเกณฑ์วัดได้
- P06.02: dependency/critical path/backlog ระบุงานที่พักได้และผลกระทบ
- C01.01: ทดสอบ number/string/boolean/null/undefined และอธิบายค่า
- C01.02: string/template literal จาก input ตรวจผลก่อนหลัง
- C06.01: รัน Python indentation/print/comment, string/number/boolean; syntax failure แล้วแก้
- C06.02: JS JSON.parse/stringify เทียบ Python json load/dump และ object/dict; malformed และ round trip ไทย
- C05.03: test จับพฤติกรรมผิดจริง; แสดง false pass แล้วแก้ assertion ให้ fail ก่อน fix
- P01.02: ตรวจ id/class/href/alt ใน DOM; รูปไม่โหลดและ alt มีความหมาย
- B06.01: Dockerfile/build context; build/run actual port ใน sandbox ไม่เผย secret
- B03.01: ERD fixture source/document/version/section/judgment พร้อม cardinality/PK/FK
- B03.03: CHECK/unique/not null/FK; negative insert/update ต้องถูกปฏิเสธ
- B06.03: named volume vs bind mount/path/permission; restart/readback
- B04.02: preview SELECT/WHERE และ transaction/rollback ก่อน UPDATE/DELETE disposable DB
- S02.01: signup/login/logout synthetic account ที่อนุญาต; provisioning policy/session expiry
- S08.03: actual/local/hosted/mock แยกสิ่งสาธิตกับสิ่งยังไม่ทดสอบ
- D05.03: crawler ขอบเขตเล็ก authorized pagination/dedup/checkpoint หยุด rate limit/permission block
- A04.02: prompt grounding แยก instruction/untrusted source; unsupported abstain/citation ตรงแหล่ง
- A05.03: ตรวจชื่อ/มาตรา/เลขฎีกา/ฉบับ/ตำแหน่งจาก source; entity mismatch แยก groundedness
- R04.01: fixture labels/risk-based matrix จริง/จำลอง/ไม่ทดสอบ; failure boundary
- R04.02: Playwright fixture/Given When Then journey; actual assertion ไม่ใช่ข้อความสถานะ
- R04.04: merge/rebase sandbox/conflict recovery; history/shared branch risk
- R07.04: tag/release candidate อ้าง commit readback/rollback
- X01.01: เลือก A0–A4 ตามงาน/evidence; ไม่บังคับซื้อ Agent
- R04.03: runner OS/runtime/version จาก logs; local/hosted/quota แยก
- R06.03: model cache/load เมื่ออยู่ใน scope; same workload ก่อนหลัง ไม่ cache private ข้าม actor
- R07.03: reverse proxy request path/route/health local sandbox; no production/DNS change
- R06.04: embedding/cache/repeat cost actual token/resource/quota; unknown ไม่เป็น observed
## Legacy gate obligations (summary, not new rubric)
- G01 (D007.07): 8 เกณฑ์เดิม 15/20/10/15/10/15/10/5 และ 5 mandatory checks; HTTP/architecture, repo/SHA, physical cross-device, other AI, safety; 80/100 เดิม
- G02 (D014.06): เขียน/debug โจทย์ใหม่โดยไม่ให้ Agent เฉลย; fail-before/fix-after regression; rubric เดิมยังต้องกู้
- G03 (D021.06): search→reader และ error จริงบนมือถือ/PC แยก real/mock; คงเกณฑ์เดิม
- G04 (D028.06): search→result→reader actual commit/diff/handoff/เหตุผลทางเลือก ไม่ใช่ preview อย่างเดียว
- G05 (D035.05, D035.06): DB→API→UI actual readback ตามสิทธิ์; blocker รายงานไม่เลี่ยง ไม่แทนจริงด้วย fixture
- G06 (D042.06): full-stack local DB→API→search→reader; staging/cloud/AI approval แยก
- G07 (D049.05, D049.06): form→quote→delivery permission/trigger/version; synthetic credential leak; ห้ามยกเลิก legacy gate ด้วย elective
- G08 (D056.06): PWA/core และ platform decision; เงื่อนไขเดิมและ blocked native/desktop แยก
- G09 (D063.09): authorized source→raw→DB→search→reader repeat/resume/exact readback; coverage denominator หรือ unknown
- G10 (D070.07): native legal source→reader→retrieval→answer/citation/refusal fixed/unseen evaluation; rights/legal review/blockers แยก
- G11 (D077.08): restore repo/DB sandbox จริง readback/hash/failure; backup file ไม่ใช่ pass
- G12 (D084.01, D084.02, D084.03, D084.08): independent architecture/data/parser/SQL/search/NLP/RAG/citation ตาม legacy scope human capstone; score vs readiness แยก no waiver
All new examples require exact primary references/version/permission and runnable positive/negative/independent tasks before authoring acceptance; not executed. No owner or independent reviewer approval.
