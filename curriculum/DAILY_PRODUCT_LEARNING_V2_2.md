# Daily Product-Based Learning V2.2 — D001–D084
Owner direction: tangible useful work every day, not report production. Preserve 84 days/571 sublesson IDs, original mandatory labs and G01–G12. Daily output may be a working component, tested script, real configuration, validated dataset, design decision or actual handoff; not a new app every day. Days 1–7 authored already; D008–084 remain plan only until real G01. Every daily artifact is a target, not claimed learner result. No new site, routine PDF, duplicate daily evidence file or paid account. 
## Product workflow adapted from user description (original prompt image not supplied)
SCAN: Observe allowed UI or own app, document visible workflow and observed/inferred/unknown separately. No hidden backend claims. CUT: pick one user story and non-goals; justify simplest valuable slice. BUILD: independently implement with own code/design and lawful assets, reuse reviewed Skills when suitable; no proprietary source extraction, credential or branding copy, circumvention, or unauthorized scraping. TEST: run expected/actual positive/negative cases against requirement, not merely visual similarity. FIX: reproduce one actual failure, smallest change, rerun. Stop if permission/required tool missing; label BLOCKED; no invented result. Use same existing workspace and record short output/check automatically where supported, no extra mandatory file. Not necessarily every day all five steps: match task and existing prerequisite.
## Curriculum sources reviewed 2026-11-30
- [Cloudflare Skills](https://github.com/cloudflare/skills/blob/ff191de7d903788eceaf516a514ae7d3b56b924a/README.md) — D050, D078–079, D081: Read-only platform selection, Workers local request, KV/R2/D1/Durable Objects/Agents SDK and MCP capabilities as optional examples; no migration.
- [System Prompts Leaks (community; unverified)](https://github.com/asgeirtj/system_prompts_leaks/blob/6a053c2e4706d9df92b08a090fd8150ba87c56ae/README.md) — D007, D075, D081: Only source-literacy context. Do not use leaked prompts as authority, copy confidential prompts or attempt prompt extraction/bypass. Design original role/constraints/tool contracts from official docs.
- [Microsoft AI Agents for Beginners](https://github.com/microsoft/ai-agents-for-beginners/blob/3bee2ddf8e7aab27b17ef9e1d4a3f2c541a1913e/README.md) — D041, D068–070, D075, D081–082: README covers MAF and Foundry Agent Service V2, Azure account required for those examples; Thai translation verified. Local deterministic tool use first; no paid cloud mandatory.
- [AI Foundations for Software Engineers](https://github.com/loganthorneloe/ai-for-software-engineers/blob/be0823d719456412c0310792caf62c1eba6db302/README.md) — D064–070, D076, D078, D080: Pinned README has four categories and 12 resources; assumes programming experience. Optional ML/LLM/engineering depth; some books sold separately; no mandatory textbook.
- [Microsoft Thai translation](https://github.com/microsoft/ai-agents-for-beginners/blob/3bee2ddf8e7aab27b17ef9e1d4a3f2c541a1913e/translations/th/README.md)
- User-supplied five-command workflow: adapted as above, original prompt not supplied; no claim of reproduction.
- Prior 5 BASWE books, ECC and 10-source registry retained. The community prompt collection is separate from the trusted upstream tool registry. Star counts and marketing claims are not a quality gate.
## Daily output and concrete verification target
| Day | Actual deliverable target | Minimum concrete check (supplements original rubric; not replacement) |
|---|---|---|
| D001 | Product brief + resource inventory | เลือกปัญหาจริงหนึ่งข้อ; วัด CPU/RAM/Disk สามช่วงบน Windows และระบุ client/server/data + จุดผิดพลาด |
| D002 | Sandbox ไฟล์ทดลอง + command reference | สร้าง note.txt และ second.txt จริง; อ่านจากสอง CWD ได้ข้อความตรงกัน; ไม่แตะงานจริง |
| D003 | Hello JS/Python และ runtime inventory | รันด้วย runtime ที่มีจริง; เปลี่ยนข้อความแล้วรันซ้ำ; missing tool ระบุ BLOCKED |
| D004 | Local document HTTP reader | เรียก GET HTML/JSON; แยก 404/500 และ connection failure; ดู Network จริง |
| D005 | Private learning repo + commit สองอุปกรณ์ | มือถือแก้ไฟล์ คอมรับและส่งกลับ; เทียบ branch/SHA และเนื้อหา |
| D006 | Product Slice + backlog ของแอปค้นเอกสาร | กำหนดผู้ใช้ FR/NFR non-goals acceptance และ dependency; ตรวจวงจรและ AI review |
| D007 | Architecture + handoff ที่นำไปรับงานต่อได้ | AI ต่าง provider รับงานจาก SHA/context ที่ตรวจจริง; ผ่าน rubric และ mandatory G01 เดิม |
| D008 | Calculator JS | รับราคา/จำนวน/ส่วนลด; ทดสอบค่าปกติและขอบเขต |
| D009 | Document input validator | ข้อมูลถูก/ผิดและค่าว่างถูกจำแนกตามเกณฑ์ |
| D010 | Search/filter JS | ค้นรายการจำลองตรงเงื่อนไข; ทดสอบพบ/ไม่พบ |
| D011 | Reusable validation/search modules | เรียกจากสองจุดโดยไม่คัดลอก logic; ทดสอบผลเดิม |
| D012 | JSON reader + Python script | อ่านข้อมูลไทยและแยก JSON/object; ทดสอบข้อมูลผิดรูปแบบ |
| D013 | Python document reader | อ่านไฟล์ไทยจริง; จัดการไฟล์หายโดยไม่เขียนทับต้นฉบับ |
| D014 | Fixed program + regression tests | แก้ bug ใหม่และแสดง fail ก่อน fix/pass หลัง fix; G02 เดิม |
| D015 | หน้าเว็บไซต์ HTML | เปิดใน browser จริง; heading/link/selector ถูกต้อง |
| D016 | Search form | กรอก/ส่ง input; ปฏิเสธว่างและผิดรูปแบบ |
| D017 | CSS reader/search page | ข้อความไทยอ่านได้และ layout ไม่ซ้อน |
| D018 | Responsive website | ตรวจ 390/1280 และ keyboard focus; แก้ overflow ที่พบ |
| D019 | DOM interactive filter | event เปลี่ยนผลแสดงจริง; ทดสอบไม่มีผลลัพธ์ |
| D020 | JSON document reader | โหลดแหล่งที่อนุญาตหรือ fixture ที่ติดป้าย; เทียบข้อความและ source |
| D021 | Website vertical slice | เปิดบนมือถือ/คอม; search→reader และ error; G03 เดิม |
| D022 | Typed legal data models | type check ปฏิเสธตัวอย่างผิดชนิด |
| D023 | SearchBar/ResultCard/Reader components | แสดงข้อมูลและ empty state ตาม props |
| D024 | React filtering UI | เปลี่ยนประเภท/ปี; state และผล render ตรงกัน |
| D025 | Routed Next.js reader | เปิด search/detail ด้วย URL; กรณี ID ไม่พบ |
| D026 | API-connected UI | loading/success/empty/error ถูกแสดงแยกกัน |
| D027 | Reviewed reader patch | git apply --check ใน sandbox; เทียบ source และ diff |
| D028 | Frontend release candidate | search→result→reader; ส่ง commit และ G04 เดิม |
| D029 | Node document API | เรียก endpoint ได้ JSON; ทดสอบ ID ไม่พบ |
| D030 | Containerized API | build/run container จริง; request ผ่าน และ stop ได้ |
| D031 | Postgres schema + ERD | สร้าง local DB; query relation ของ document/version/section |
| D032 | Persistent CRUD dataset | เพิ่ม/อ่าน/แก้/ลบข้อมูลทดลอง; restart แล้วอ่านกลับ |
| D033 | SQL search query set | JOIN และจำนวนแถวตรงผลที่คาด; ตรวจรายการซ้ำ |
| D034 | Compose + migration | API/DB ทำงาน; import ซ้ำและ rollback ใน sandbox |
| D035 | DB→API→UI vertical slice | อ่านข้อมูลที่อนุญาตครบเส้นทาง; fixture ไม่แทน source จริง; G05 |
| D036 | Supabase environment map | ตรวจ local stack หรือ project ที่ได้รับอนุญาตจริงก่อนแก้ |
| D037 | Login/logout prototype | บัญชีทดลองเข้าสู่ระบบและออก; ปฏิเสธรหัสผิด |
| D038 | RLS policy + access tests | ผู้ใช้ A อ่านของ B ไม่ได้; reviewer ตามสิทธิ์ |
| D039 | Supabase-connected reader | UI และ query ตรงกัน; negative case |
| D040 | Business CRUD WebApp | สร้าง/ค้น/แก้/ลบ record ทดลอง และตรวจสิทธิ์ |
| D041 | Edge Function exercise | เรียก function จริง; secret อยู่ฝั่งที่ถูก; AI optional |
| D042 | Full-stack local demo | DB→API→search→reader; G06 เดิม; cloud/AI status แยก |
| D043 | GAS customer/product registry | เพิ่ม/อ่าน/แก้/ค้นใน Sheet ทดลอง |
| D044 | Form-to-Sheet automation | ส่ง form ทดลองและเทียบจำนวน record |
| D045 | Quotation generator | สร้างใบเสนอราคา PDF เมื่อเป็นผลผลิตจริง; จำนวน/ราคา/ภาษีตรงชุดทดสอบ |
| D046 | Email/schedule automation | ส่งถึงบัญชีทดสอบที่ยินยอม; ป้องกันซ้ำและปิด trigger |
| D047 | GAS quote WebApp | บันทึกและค้นใบเสนอราคาตามสิทธิ์ |
| D048 | Versioned deduplication script | ส่งซ้ำไม่เกิด record ซ้ำ; commit และอ่านกลับ |
| D049 | Business automation demo | form→quote→delivery ตามสิทธิ์; G07 เดิม |
| D050 | Platform decision matrix | เลือก Web/PWA/native/desktop หรือ cloud ตาม requirement/cost ที่ตรวจได้ |
| D051 | Installable PWA prototype | manifest และการติดตั้งใน browser ที่รองรับ; ระบุข้อจำกัด |
| D052 | Offline reader | ตัด network แล้วอ่านข้อมูล cache ที่อนุญาต; ไม่แสดง cache เป็น live |
| D053 | React Native mobile prototype | รันใน emulator/device ที่พร้อม; เปิด search/detail |
| D054 | Connected mobile reader | เรียก API และทดสอบ error; ไม่เก็บ token ใน storage ที่ไม่เหมาะสม |
| D055 | Electron desktop prototype | เปิดหน้าต่างและ local file ตามสิทธิ์; จำกัด renderer privileges |
| D056 | Cross-platform decision/demo | เทียบพฤติกรรมจริงและข้อจำกัด; G08 เดิม |
| D057 | Authorized source map | ระบุ URL/format/rights และ observed vs unknown; ไม่เดา backend |
| D058 | Python scraper + raw snapshot | ดึงแหล่งที่อนุญาต; hash และเทียบ raw; ไม่ใช้ PDF/OCR สำหรับ OCS/Deka |
| D059 | Dynamic source catalog/crawler | ตรวจ request ที่อนุญาต; ขอบเขต rate/stop/retry |
| D060 | OCS native adapter | รับ native structured text/JSON ที่อนุญาต; source byte hash และ section match |
| D061 | Deka judgment adapter | ดึงข้อความที่อนุญาต; metadata และ provenance; ไม่เผยข้อมูลส่วนตัว |
| D062 | Legal parser + integrity test | section/footnote/version ตรงต้นทาง; แยก derived |
| D063 | Recoverable ETL pipeline | นำเข้าซ้ำ/หยุด/เริ่มต่อ; ตรวจ readback และ coverage; G09 เดิม |
| D064 | Thai tokenizer + legal dictionary | เทียบคำศัพท์/การตัดคำกับ gold cases ที่ตรวจได้ |
| D065 | Small model experiment | เลือก model จาก license/model card; ทดลอง input/output ที่ได้รับอนุญาต |
| D066 | pgvector semantic search | เก็บ embedding ที่ dimension ถูก; เทียบ keyword baseline |
| D067 | Hybrid retrieval API | ค้นเลขและความหมาย; วัด retrieval และย้อน source/version |
| D068 | Grounded RAG reader | คำตอบมี citation จริงหรือ abstain; fixture/provider status แยก |
| D069 | Retrieval evaluation suite | ใช้ชุดเดิมและ held-out; วัด recall/precision และตรวจ citation/negative cases |
| D070 | Legal data-to-RAG demo | native source→reader→citation ตามสิทธิ์; G10 เดิม; blocker แยก |
| D071 | Regression test suite | เพิ่ม missing/invalid/boundary และบอกสิ่งที่ยังไม่ครอบคลุม |
| D072 | Playwright journey | ทดสอบ search/read/error จากผู้ใช้จริงใน browser runner |
| D073 | Reviewed PR + conflict fix | แก้ conflict ใน sandbox; diff และ recovery; agent optional |
| D074 | CI workflow | ทดลอง fail ที่ตั้งใจแล้วแก้; ตรวจ log จริง |
| D075 | Security fixes + denied cases | ทดสอบ permission/input/secret ปลอม; ไม่โจมตีระบบจริง |
| D076 | Measured performance fix | เทียบก่อน/หลังด้วยกรณีและ environment เดิม |
| D077 | Verified restore | กู้ repo/DB ไป sandbox; readback/hash และ G11 เดิม |
| D078 | Deployment configuration + architecture | ตรวจ environment boundary/secret/persistence; local preview ก่อน cloud |
| D079 | Deployment preview + HTTPS check | ตรวจ target และ URL ที่อนุญาต; hosted blocker แยก |
| D080 | Same-task cost/quality benchmark | เปรียบเทียบเวลา/รอบแก้/ผลตรวจรับจริง; ไม่เดาค่าใช้จ่าย |
| D081 | Bounded tool-use workflow | เลือก workflow หรือ agent; allowlist/stop/retry; ส่งงานข้าม AI และตรวจผล |
| D082 | Resume/handoff workflow | มือถือ→GitHub→PC→GitHub→AI; ตรวจ SHA ก่อนรับงาน |
| D083 | Release candidate + UAT fixes | ผู้ใช้ทดลองจริง; ทำซ้ำ bug และทดสอบหลังแก้ |
| D084 | Capstone ใช้งานได้ + portfolio | สาธิตงานจริง แก้ bug ใหม่ และ G12 ตาม rubric เดิม |
## Daily cycle
Open existing day → one concise concept/choice → build or improve today's artifact → run real check → fix one observed issue if needed → retain artifact/commit or result in existing workspace. Formative choice responses are automatic when enabled; real external labs require actual execution. Architecture/vision are legitimate early work products, not executable apps. No automatic PASS for filling fields, fixtures, AI claims or plan. Optional cloud alternative local preview when no approval; does not replace mandatory real work. Projects use isolated learning repository, not Thai Legal production. 
## Weekly cumulative slices
W1 product scope & reproducible workspace; W2 tested program; W3 working website; W4 React/Next reader; W5 containerized DB/API/reader; W6 authorized Supabase full stack; W7 business automation; W8 cross-platform prototypes; W9 authorized native legal pipeline; W10 grounded retrieval/RAG; W11 tested/secured/recoverable release; W12 deployed or approved local capstone, actual UAT and handoff. Each existing gate retained.
## Status
Roadmap now displays 84 specific artifact/check pairs; D001–007 intro shows the daily product target, no extra field or scoring. Future lesson bodies and cloud runtime not authored or deployed by this change. V2-005 formal assessment remains next. 

## Verified implementation
ac20c914a9cc520d663b43e290231e7370feb4dd run 46362175896: 52 groups passed (42 browser, 2 Windows, 3 HTTP, 3 Git, 2 live); 25 live files matched; Pages 46362175130 success. 84 daily product targets and 571 unique IDs read back. No learner acceptance.
