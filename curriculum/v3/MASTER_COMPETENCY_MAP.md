# V3.0 Master Competency Map — draft A01/A02
Status: PROPOSED; not approved, not authored lessons, not production. Owner removed the 84-day time limit for V3 design; V2 history, records and gates unchanged. 73 competency nodes are a design decomposition, not a final lesson count. Every node has a tangible work output and check; each will be split into appropriate sublessons after semantic crosswalk. Core path does not require optional dependencies. No new paid service or mandatory tool installation.

## L01 — Digital foundations
| ID | Class | Prerequisites | Capability | Digital task/output | Verification target |
|---|---|---|---|---|---|
| F01 | CORE | none | อธิบายปัญหาและผู้ใช้ | สร้าง product brief ใน README แบบสั้น | ระบุผู้ใช้ ปัญหา ผลลัพธ์ และสิ่งที่ยังไม่รู้ โดยไม่แต่งข้อมูล |
| F02 | CORE | F01 | ใช้ไฟล์และโฟลเดอร์ | สร้าง workspace แยกและไฟล์จริงบนอุปกรณ์ | เปิด อ่าน เปลี่ยนชื่อสำเนา ระบุ path และกู้ไฟล์ทดลองได้ |
| F03 | CORE | F02 | เข้าใจเครื่องและ runtime | ตรวจ OS, CPU, RAM, storage, process และ runtime ที่มี | แยกไฟล์โปรแกรมกับ process; แสดงผลตรวจจริง ไม่สมมติ version |
| F04 | CORE | F02 | จัดการความปลอดภัยขั้นต้น | สร้าง .gitignore และข้อมูลทดลองที่ไม่มี secret | ตรวจรายการไฟล์ก่อนแชร์; แยก public/private และสิทธิ์คำสั่ง |
| F05 | CORE | F01, F02 | สื่อสารกับ AI แบบมีขอบเขต | สร้าง task brief พร้อมสิ่งที่ไม่ให้แก้และเกณฑ์รับงาน | ให้ AI เสนอแผนก่อน build; ผู้เรียนปฏิเสธคำสั่งเสี่ยงพร้อมเหตุผล |
| F06 | CORE | F02, F04 | ใช้งาน Git ขั้นแรก | สร้าง repo เรียนรู้และ commit README/ไฟล์ทดลอง | อ่าน status/diff/SHA; กู้ไฟล์ทดลองจาก revision; ไม่แตะ production |

## L02 — First WebApp
| ID | Class | Prerequisites | Capability | Digital task/output | Verification target |
|---|---|---|---|---|---|
| P01 | CORE | F01, F02, F05 | เปิดหน้าเว็บแรก | สร้าง HTML ที่แสดงโจทย์ของตน | เปิด browser จริง แก้ข้อความแล้วเห็นผล; ระบุไฟล์ที่เปลี่ยน |
| P02 | CORE | P01 | จัดหน้าจอและอ่านโครงสร้าง | แก้ CSS และ HTML semantic | ตรวจบนมือถือและ keyboard; แยก style จากเนื้อหา |
| P03 | CORE | P01 | เข้าใจ input/output | สร้างฟอร์มและปุ่ม JS เบื้องต้น | ทำนายค่าและทดลองแก้ข้อความ/ตัวเลข; อธิบาย event |
| P04 | CORE | P02, P03 | สร้าง interactive utility | เครื่องคำนวณหรือรายการค้นหาขนาดเล็ก | ทดสอบ normal/empty/invalid; ระบุจุดที่ยังไม่มี validation |
| P05 | CORE | F06, P04 | ส่งมอบเว็บรุ่นแรก | commit และเปิด local preview หรือ static URL ที่ได้รับอนุญาต | readback SHA และผลบนอุปกรณ์; ไม่อ้าง deploy หากยังไม่ทำ |
| P06 | CORE | P04, F05 | กำหนด requirement และ MVP | แก้ README ด้วย user story และ acceptance ตัวอย่าง | เลือกฟีเจอร์เดียวและ non-goals; ผู้ใช้ทดลองตามเกณฑ์ได้ |
| P07 | CORE | P05, P06 | บันทึก state และส่งต่องาน | CONTEXT/AGENTS/SESSION_STATE เท่าที่จำเป็นใน repo เดิม | AI ต่างตัวรับโจทย์จาก commit จริง; ระบุ unknown และไม่เริ่มใหม่ |

## L03 — Programming comprehension
| ID | Class | Prerequisites | Capability | Digital task/output | Verification target |
|---|---|---|---|---|---|
| C01 | CORE | P03 | เข้าใจค่าข้อมูลและนิพจน์ | แก้สูตร ตัวแปร ชนิดข้อมูล ใน utility เดิม | ทำนาย 3 input รวม edge case แล้วเทียบผลจริง |
| C02 | CORE | C01 | เงื่อนไขและ validation | ตัวตรวจข้อมูลที่ผิดรูปแบบ | เคสถูก/ผิด/ว่าง; บอกเหตุผลแต่ละ branch |
| C03 | CORE | C02 | arrays objects loops | รายการสินค้า/เอกสารที่กรองได้ | trace ลูปและจำนวนผล; empty/multiple match |
| C04 | CORE | C03 | functions modules | แยก logic ออกจาก UI และเรียกซ้ำ | เปลี่ยนฟังก์ชันเดียวโดยผลที่ไม่เกี่ยวข้องไม่เปลี่ยน |
| C05 | CORE | C04, F06 | debugging และ unit test | bug fix พร้อม failing test ก่อนและ pass หลัง | อ่าน stack/console, ทำซ้ำ bug ใหม่และทดสอบ regression |
| C06 | CORE | C03, F03 | Python และ JSON/file IO | script อ่าน JSON ไทยและสร้างผลลัพธ์แยก | จัดการไฟล์หาย/JSON ผิด; ต้นฉบับไม่ถูกเขียนทับ |

## L04 — Frontend engineering
| ID | Class | Prerequisites | Capability | Digital task/output | Verification target |
|---|---|---|---|---|---|
| W01 | CORE | P02, C02 | DOM และ event/form | ฟอร์มค้นหาและแสดงผลแบบ dynamic | trace input→event→DOM; ไม่ submit ซ้ำ |
| W02 | CORE | P01, F03 | HTTP URL status JSON | local HTTP lab และอ่าน Network จริง | แยก 200/404/500/connection failure; trace request/response |
| W03 | CORE | W01, W02, C04 | Fetch และ asynchronous UI | เว็บอ่าน JSON ผ่าน endpoint ที่อนุญาต | loading/empty/error/success; ตรวจ response และ stale result |
| W04 | CORE | P02, W01 | design system accessibility | ปรับ component สี spacing focus และ reduced motion | ทดสอบ mobile/keyboard; ตรวจ contrast; ไม่บังคับ animation |
| W05 | CORE | C04 | TypeScript | สร้าง type ข้อมูลและ boundary validation | typecheck จับ type mismatch; ไม่ถือ type เป็น runtime validation |
| W06 | CORE | W03, W05 | React components/state | SearchBar/ResultCard/Reader และ state | อธิบาย props/state/event; ทดสอบเปลี่ยน query และ no result |
| W07 | CORE | W06, W04 | routing และ Next.js | search/detail URL พร้อม 404 | เปิด direct URL/reload; เปรียบเทียบ client/server rendering ตามที่ใช้จริง |

## L05 — Backend and database
| ID | Class | Prerequisites | Capability | Digital task/output | Verification target |
|---|---|---|---|---|---|
| B01 | CORE | W02, C04 | Backend runtime และ API contract | Node endpoint แบบอ่านอย่างเดียว | เรียกจริงด้วย browser/API client; status/schema ตรง contract |
| B02 | CORE | B01, C02 | server validation และ error | API รับ input และตอบ error ที่ปลอดภัย | reject invalid payload; ไม่เปิด stack/secret; อ่าน log |
| B03 | CORE | C03 | ERD และ relational design | schema ลูกค้า/เอกสารและความสัมพันธ์ | อธิบาย PK/FK/unique; ปฏิเสธ orphan และ duplicate |
| B04 | CORE | B03 | SQL CRUD JOIN index | รัน SQL ใน local PostgreSQL sandbox | อ่านกลับ rows; เทียบ JOIN; ดู query plan เบื้องต้น |
| B05 | CORE | B04, F06 | migration และ transaction | versioned migration จาก schema v1 เป็น v2 | สำรองก่อน ทดสอบ fresh/upgrade, rollback/recovery; ไม่เดา DDL |
| B06 | CORE | F03, B01 | Docker image/container/network/volume | รัน API container และ local DB | ตรวจ process/port/volume; restart แล้วอ่านข้อมูลกลับ |
| B07 | CORE | B06, B05 | Docker Compose | รัน app+db ด้วย compose config | health/readiness, restart persistence, logs; ไม่ลบ volume จริง |
| B08 | CORE | B02, B04, W03, B07 | full-stack vertical slice | UI→API→DB→UI พร้อม readback | ข้อมูลเข้า DB จริง; negative test; อธิบาย boundary ทั้งสาม |

## L06 — Business application
| ID | Class | Prerequisites | Capability | Digital task/output | Verification target |
|---|---|---|---|---|---|
| S01 | CORE | B08, F04 | Supabase local/hosted boundaries | เลือก local stack หรือ project ที่ได้รับอนุญาต | ระบุ target, key type, schema และค่าใช้จ่ายก่อนใช้ |
| S02 | CORE | S01, B02 | authentication/session | login/logout ผ่านระบบ auth ที่อนุญาต | ทดสอบ valid/invalid/expired; ไม่เก็บรหัสผ่าน plaintext |
| S03 | CORE | S02, B03 | authorization/RLS | user A/B และ reviewer role sandbox | A อ่านของ B ไม่ได้; client แก้ role ไม่ได้; logout/revoke |
| S04 | CORE | S03, B05 | business rules และ CRUD | ระบบสินค้า/ลูกค้า/ใบเสนอราคา | ทดสอบราคาคลาดเคลื่อนและสิทธิ์; server authoritative |
| S05 | CORE | S04, B05 | credit ledger และ idempotency | ธุรกรรมเครดิตจำลอง พร้อม request ID และ ledger | ส่งซ้ำ/concurrent/failed request; ไม่หักซ้ำ; ledger reconcile |
| S06 | CORE | S03, B07 | file storage และ secrets | private attachment flow ด้วยข้อมูลสมมติ | สิทธิ์ file path และ key exposure test; จำกัดขนาด |
| S07 | OPTION | S04 | GAS/Workspace automation | form→sheet→quote workflow ด้วย test account | ตรวจ duplicate/permission/quota/trigger; ไม่ส่งเมลจริงโดยพลการ |
| S08 | CORE | S03, S05, S06, W07 | business WebApp acceptance | multi-user full-stack slice | UAT บัญชี A/B, data readback, error และ transaction integrity |

## L07 — Data engineering
| ID | Class | Prerequisites | Capability | Digital task/output | Verification target |
|---|---|---|---|---|---|
| D01 | CORE | W02, F04 | source investigation และสิทธิ์ | source map ของแหล่งที่อนุญาต | แยก observed/inferred/unknown; stop เมื่อสิทธิ์ไม่ชัด |
| D02 | CORE | D01, C06, W03 | HTML DOM JSON extraction | extractor สำหรับ fixture หรือ source ที่อนุญาต | raw hash, exact readback; ไม่เดา hidden API |
| D03 | CORE | D02 | native OCS adapter | ดึงเอกสาร native ที่ได้รับอนุญาตหนึ่งรายการ | เทียบ section/version/footnote และ source bytes; ไม่ใช้ PDF/OCR |
| D04 | CORE | D02 | native Deka adapter | ดึงข้อความฎีกาที่อนุญาตหนึ่งรายการ | เทียบข้อความและ metadata; ตัด private data จากหลักฐาน |
| D05 | CORE | D02, B05 | ETL validation และ recovery | parser, quarantine และ reversible import | แยก raw/derived; idempotent import; rollback/resume; coverage |
| D06 | CORE | D05, C06 | Unicode และ Thai NLP | ชุดทดสอบการตัดคำ/พจนานุกรมไทย | ข้อความต้นฉบับไม่เปลี่ยน; เปรียบเทียบ gold cases |
| D07 | CORE | D06, B04 | exact/keyword search | ค้นเลขมาตรา/เลขฎีกาและคำสำคัญ | พบเลขตรง/ไม่พบ/คำซ้ำ; เทียบ source identity |
| D08 | CORE | D05, D07, S03 | data platform acceptance | source→raw→parser→DB→search→reader | ตรวจ provenance ทุกผล; OCS/Deka จริงต้องผ่าน D03/D04 ตาม scope; blocked แยก |

## L08 — AI application
| ID | Class | Prerequisites | Capability | Digital task/output | Verification target |
|---|---|---|---|---|---|
| A01 | CORE | W03, F05 | LLM context/token/uncertainty | ทดสอบคำตอบกับข้อมูลสมมติและ schema | แยก deterministic กับ probabilistic; ไม่เชื่อคำตอบ AI เป็นหลักฐาน |
| A02 | CORE | D07, A01 | embedding/model selection | สร้าง vector sample และ model card decision | เทียบ dimension/locale/license/cost; baseline lexical |
| A03 | CORE | A02, B04 | hybrid retrieval/rerank | ค้นด้วย keyword+vector ใน local dataset | เปรียบเทียบ fixed query set; source/version ตรวจได้ |
| A04 | CORE | A03, D08 | RAG และ citation | grounded answer interface | มีหลักฐานหรือ abstain; แยก retrieval miss กับ hallucination |
| A05 | CORE | A04, C05 | AI evaluation | ชุด eval แยก dev/holdout และ error taxonomy | วัด retrieval/answer/safety/cost; rerun baseline; human check |
| A06 | CORE | A01, B02, S03 | tool calling และ bounded workflow | tool contract + allowlist + retry/stop | ทดสอบ malformed output, timeout, denied action; no secret leak |
| A07 | OPTION | A04, A06 | low-code AI Workflow | เทียบ Dify/visual workflow กับ code บนข้อมูลทดลอง | ตรวจ license และ model cost; เปรียบเทียบผลเดียวกัน; ไม่แทน core |
| A08 | CORE | A05, A06, S05 | AI product integration | AI answer pipeline พร้อม request correlation และ simulated credit | คำขอเดียวไม่หักซ้ำ; citation/abstain; trace จาก UI ถึง model |

## L09 — Large-system reliability
| ID | Class | Prerequisites | Capability | Digital task/output | Verification target |
|---|---|---|---|---|---|
| R01 | CORE | B08, C05 | architecture/dependency/refactoring | as-built diagram + smallest safe patch | trace module boundary; behavior regression ก่อน/หลัง |
| R02 | CORE | S08, R01 | logging/observability | request ID trace + structured logs | ทำซ้ำ bug และตามรอยถึงต้นเหตุ; redaction |
| R03 | CORE | R02, S05 | queues/concurrency/cache | background job ที่ retry อย่างจำกัด | duplicate/timeout/restart; no double effect; cache invalidation |
| R04 | CORE | C05, S08 | integration/E2E/CI | GitHub Actions และ Playwright flow | CI fail ตาม bug ที่ตั้งใจ; fix and rerun; negative cases |
| R05 | CORE | R04, S03, F04 | threat modeling/supply chain | permission review และ security fix | A/B isolation, injection fixture, secret review; no unauthorized scan |
| R06 | CORE | R02, R04 | performance/load/cost | profiling และ benchmark ก่อน/หลัง | ใช้ workload เดิม; report p50/p95, error, cost observed/unknown |
| R07 | CORE | B07, B05, R04 | backup/restore/release | กู้ repo และ DB ใน sandbox; staging release | hash/readback และ rollback; ไม่ถือ backup file เป็น restore |
| R08 | CORE | R05, R06, R07 | production-oriented acceptance | release candidate ตาม SLO/permission/cost | runbook, UAT, recovery, explicit limits; ไม่รับรอง scale ที่ไม่ทดสอบ |
| R09 | OPTION | R08 | Kubernetes/operators/agent infrastructure | local cluster experiment เฉพาะเมื่อ justified | resource/restart/isolation; no cloud obligation |

## L10 — Independent engineering
| ID | Class | Prerequisites | Capability | Digital task/output | Verification target |
|---|---|---|---|---|---|
| X01 | CORE | P07, R04, R05 | multi-AI/harness/skills/MCP | reviewed skill หรือ manual workflow พร้อม context handoff | verify provenance/permissions, stop condition, compare same task |
| X02 | CORE | R08, X01 | independent design and implementation | เริ่มโจทย์ WebApp ใหม่หรือขยายระบบเดิมตาม scope | ผู้เรียนเลือก architecture และอธิบาย code diff; tests and UAT |
| X03 | CORE | X02 | independent maintenance | unseen bug + change request + safe rollback | diagnose without AI first; evidence-driven challenge; repeat tests |
| X04 | CORE | X03 | human acceptance and handoff | working release + concise portfolio + handoff | independent reviewer verifies artifact, comprehension and maintenance; no self-certification |
| X05 | OPTION | W04, P05 | digital content portfolio | diagram/explainer/video จากผลิตภัณฑ์จริง | ตรวจ factual accuracy/rights/accessibility; no new paid service |
| X06 | OPTION | W07, S03 | PWA/native/desktop | เลือก platform ตาม requirement แล้วรัน prototype จริง | device-specific test, offline/privacy; ไม่บังคับทุก stack |

## Design rules
One learner-owned sandbox app grows through vertical slices; domain choices include quotation or legal reader. Real source acquisition only with permission; generic learner can use separately labeled fixture for engineering, not claim actual OCS/Deka acceptance. Mobile-first planning/read/edit; real browser/local PC/GitHub where needed. Never run destructive commands on real work. AI can assist syntax and planning; for each work product learners independently trace, modify, diagnose and justify. A human verifies at milestone gates using actual outputs. Security, testing, Git, user needs and AI review recur from first level; deep specialization comes later. Formal grading separate from formative practice. No routine extra evidence files.

## Graph checks performed in authoring script
73 unique nodes, 140 directed prerequisite links, 68 CORE and 5 OPTIONAL; no missing references, no cycles, no CORE dependency on OPTIONAL. Checks are structural only; teaching order, scope, assessment validity and all 571 individual semantics still require human and source review. Topological order available in JSON. Legacy candidate map covers 571 IDs exactly once using day-level mapping; NOT claim semantic equivalence or complete competency coverage.
