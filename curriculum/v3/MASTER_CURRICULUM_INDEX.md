# Master Curriculum Index V3 — draft C01/C02
Status: proposed, not approved or implemented. 243 proposed practical sublessons grouped under 73 existing competency IDs; counts may change after source and pilot review. No day quota. One task, digital result and minimum verification target each. Existing 571 legacy IDs remain intact; this is a candidate replacement learning route, not credit equivalence. Prerequisites are explicit, and level numbers are milestones not rigid scheduling. For a general WebApp use WEB path, DATA/AI when product needs them, LEGAL only when authorized, ELECTIVE as justified. Each lesson will get a plain Thai why/explanation, guided exercise, failure case, independent transfer and source citation at C03; not written yet. 
## L01 — Digital foundations
### F01 — อธิบายปัญหาและผู้ใช้ (WEB)
| Lesson | งานปฏิบัติ | ผลงาน | ตรวจรับ |
|---|---|---|---|
| F01.01 | ระบุปัญหาที่พบจริงและผู้ใช้หนึ่งประเภท | product brief | ผู้ใช้ ปัญหา ผลลัพธ์ แยกจากสมมติฐาน |
| F01.02 | เลือกงานหนึ่งอย่างที่ต้องทำให้ดีขึ้น | user journey ก่อน–หลัง | ระบุจุดเริ่ม สิ้นสุด และข้อจำกัด |
| F01.03 | กำหนดหลักฐานความสำเร็จที่วัดได้ | acceptance ใน brief | ผู้ใช้ทดลองตามเงื่อนไขได้ ไม่ใช้คำว่า "ดีขึ้น" ลอยๆ |

### F02 — ใช้ไฟล์และโฟลเดอร์ (WEB)
| Lesson | งานปฏิบัติ | ผลงาน | ตรวจรับ |
|---|---|---|---|
| F02.01 | สร้างโฟลเดอร์ทดลองและไฟล์ข้อความ | workspace จริง | เปิดไฟล์ถูก path และไม่แตะไฟล์งานจริง |
| F02.02 | เปลี่ยนนามสกุลและตรวจ absolute/relative path | ไฟล์สองแบบ | อธิบายว่า rename ไม่เท่ากับแปลง format |
| F02.03 | ใช้ editor/terminal อ่านและสร้างไฟล์ | ไฟล์จากคำสั่งจริง | ระบุ CWD, exit status และผลกระทบก่อนรัน |
| F02.04 | แก้ path ผิดใน sandbox | คำสั่งที่แก้แล้ว | ทำซ้ำ error แล้วอ่านไฟล์สำเร็จ |

### F03 — เข้าใจเครื่องและ runtime (WEB)
| Lesson | งานปฏิบัติ | ผลงาน | ตรวจรับ |
|---|---|---|---|
| F03.01 | สำรวจ OS และทรัพยากรอุปกรณ์ | inventory ที่ตรวจจริง | แยก CPU RAM storage process พร้อมค่าที่เห็น |
| F03.02 | เปิดปิดโปรแกรมและดู process | บันทึกผลสังเกต | อธิบายไฟล์โปรแกรมกับ process ต่างกัน |
| F03.03 | ตรวจ runtime และ PATH | ผล version และ executable path | แยกไม่ติดตั้งกับ PATH ผิด |
| F03.04 | รัน Hello ด้วย runtime ที่มี | โปรแกรมและ output | แก้ข้อความแล้วรันใหม่; ไม่มี runtime ให้ BLOCKED |
| F03.05 | ตรวจ dependency จาก manifest | รายการ dependency ของโปรแกรม | แยก runtime/library และ version ไม่รัน installer ไม่ทราบที่มา |

### F04 — จัดการความปลอดภัยขั้นต้น (WEB)
| Lesson | งานปฏิบัติ | ผลงาน | ตรวจรับ |
|---|---|---|---|
| F04.01 | จำแนก public/private/secret จากไฟล์ทดลอง | รายการข้อมูลที่แชร์ได้ | secret สมมติไม่อยู่ในชุดที่จะเผยแพร่ |
| F04.02 | สร้าง .gitignore และ .env.example | config ที่ไม่มีค่าลับ | ตรวจไฟล์ที่ถูกยกเว้นและไม่มี secret จริง |
| F04.03 | ประเมินคำสั่งอ่าน/เขียน/ลบ/เครือข่าย | task safety decision | ปฏิเสธคำสั่งทำลายนอก sandbox |

### F05 — สื่อสารกับ AI แบบมีขอบเขต (WEB)
| Lesson | งานปฏิบัติ | ผลงาน | ตรวจรับ |
|---|---|---|---|
| F05.01 | ให้ AI อธิบายข้อเสนอโดยไม่เขียนโค้ด | คำสั่งงานและคำอธิบาย | แยกสิ่งที่ AI ทราบกับคาดเดา |
| F05.02 | เปรียบเทียบคำตอบ AI กับหลักฐานจริง | decision note ใน brief | หาข้อขัดแย้งหนึ่งข้อและแก้ prompt ตามหลักฐาน |
| F05.03 | กำหนดขอบเขตไฟล์และ acceptance ก่อนแก้ | task specification | ระบุ non-goal, permission, stop condition |

### F06 — ใช้งาน Git ขั้นแรก (WEB)
| Lesson | งานปฏิบัติ | ผลงาน | ตรวจรับ |
|---|---|---|---|
| F06.01 | สร้าง repository และ commit ไฟล์ทดลอง | commit แรก | status และ SHA ตรวจได้ |
| F06.02 | แก้ไฟล์แล้วอ่าน diff ก่อน commit | reviewed commit | อธิบาย added/removed lines และผลที่ต้องการ |
| F06.03 | ทดลอง branch และกู้ไฟล์ใน sandbox | branch/restore ที่ตรวจได้ | ไฟล์ที่ไม่เกี่ยวข้องไม่เปลี่ยน |
| F06.04 | รับส่ง commit จากมือถือและคอม | repo sync | SHA และเนื้อหาตรงกัน; ไม่แทนด้วยสอง clone ถ้าโจทย์ต้องสองอุปกรณ์ |

## L02 — First WebApp
### P06 — กำหนด requirement และ MVP (WEB)
| Lesson | งานปฏิบัติ | ผลงาน | ตรวจรับ |
|---|---|---|---|
| P06.01 | เขียน user story และ functional requirement | README requirements | ผูกกับ F01 และระบุหนึ่งเส้นทางผู้ใช้ |
| P06.02 | จัด priority และ non-goals | MVP scope | เลือกหนึ่งฟีเจอร์ที่เล็กที่สุดและอธิบายสิ่งที่ยังไม่ทำ |
| P06.03 | ร่างหน้าจอและ data flow | wireframe/diagram | เส้นทาง input→output ครบและไม่เดา backend |
| P06.04 | ให้ AI ทวน requirement แล้วแก้จุดคลุมเครือ | accepted specification | ยืนยัน expected output และ test case ก่อน build |

### P01 — เปิดหน้าเว็บแรก (WEB)
| Lesson | งานปฏิบัติ | ผลงาน | ตรวจรับ |
|---|---|---|---|
| P01.01 | สร้าง index.html ที่แสดง product brief | HTML page | เปิดจริงใน browser |
| P01.02 | อ่าน tag/attribute และแก้ heading/link | หน้าเว็บที่แก้ไข | อธิบายโค้ดที่เปลี่ยนและตรวจ link |
| P01.03 | แก้ path asset ที่ผิด | หน้าเว็บโหลดทรัพยากร | เห็น failure แล้ว fix โดยไม่แก้ไฟล์อื่น |

### P02 — จัดหน้าจอและอ่านโครงสร้าง (WEB)
| Lesson | งานปฏิบัติ | ผลงาน | ตรวจรับ |
|---|---|---|---|
| P02.01 | จัด semantic structure และ selector | HTML/CSS แยกไฟล์ | selector ตรง element ที่ตั้งใจ |
| P02.02 | ทดลอง cascade และ box model | หน้าเว็บที่จัดรูปแบบ | ทำนายผลเมื่อสอง rule ชนกัน |
| P02.03 | ปรับ layout เบื้องต้นบนมือถือ | responsive page | ไม่ overflow ที่ viewport ทดสอบ |

### P03 — เข้าใจ input/output (WEB)
| Lesson | งานปฏิบัติ | ผลงาน | ตรวจรับ |
|---|---|---|---|
| P03.01 | สร้าง input label และปุ่ม | form จริง | กรอกและใช้งาน keyboard ได้ |
| P03.02 | ผูก event กับข้อความที่แสดง | interactive form | ทำนาย output แล้วเปลี่ยนค่าจริง |
| P03.03 | ทดลอง input ว่างและชนิดผิด | ผลทดลอง failure | แยก bug กับ requirement ที่ยังไม่ระบุ |

### P04 — สร้าง interactive utility (WEB)
| Lesson | งานปฏิบัติ | ผลงาน | ตรวจรับ |
|---|---|---|---|
| P04.01 | สร้าง utility จากสูตรหรือรายการของตน | calculator/search app | กรณีปกติตรง requirement |
| P04.02 | อ่านเส้นทาง input→function→output | annotated code หรือคำอธิบายสั้น | ชี้จุดที่ AI แก้และทำนายผล |
| P04.03 | เปลี่ยนเงื่อนไขหนึ่งอย่างและรันซ้ำ | utility รุ่นแก้ไข | กรณีเดิมยังทำงาน; เคสผิดปกติระบุชัด |

### P05 — ส่งมอบเว็บรุ่นแรก (WEB)
| Lesson | งานปฏิบัติ | ผลงาน | ตรวจรับ |
|---|---|---|---|
| P05.01 | เขียนวิธีเปิดโปรแกรมลง README | run instructions | คนอื่นเปิดตามขั้นตอนได้ |
| P05.02 | commit และเปิด preview หรือ deploy ที่อนุญาต | usable URL/local app | อ่านกลับ SHA และทดสอบจริง; แยก local/hosted |
| P05.03 | ทดลองใช้งานบนมือถือและแก้ข้อผิดพลาด | release candidate ขนาดเล็ก | ผู้ใช้ทำงานหลักสำเร็จ; ระบุข้อจำกัด |

### P07 — บันทึก state และส่งต่องาน (WEB)
| Lesson | งานปฏิบัติ | ผลงาน | ตรวจรับ |
|---|---|---|---|
| P07.01 | เขียน current state จาก Git และผลรัน | SESSION_STATE/README section | ระบุ SHA, observed result, known issue, next |
| P07.02 | กำหนด AI rules และ context เท่าที่จำเป็น | AGENTS/CONTEXT หรือส่วนใน README | ไม่มีไฟล์ซ้ำหน้าที่; ไม่ส่ง secret |
| P07.03 | ส่งต่อ AI อีกตัวด้วย task เดียว | verified handoff | AI ระบุ baseline และแก้ในขอบเขตโดยไม่เริ่มใหม่ |

## L03 — Programming comprehension
### C01 — เข้าใจค่าข้อมูลและนิพจน์ (WEB)
| Lesson | งานปฏิบัติ | ผลงาน | ตรวจรับ |
|---|---|---|---|
| C01.01 | แก้ตัวแปร const/let และชนิดข้อมูล | program snippet ใน utility | ทำนายผลและบอกชนิดก่อนรัน |
| C01.02 | ทดลอง operator และ string conversion | formula tests | แยก number/string และผลผิดปกติ |
| C01.03 | แก้สูตรด้วย input ใหม่ | updated utility | ค่าปกติและขอบเขตตรง expected |

### C02 — เงื่อนไขและ validation (WEB)
| Lesson | งานปฏิบัติ | ผลงาน | ตรวจรับ |
|---|---|---|---|
| C02.01 | ทดลอง comparison Boolean และ logical operator | truth table ที่รันจริง | ผลทุกกรณีตรงเงื่อนไข |
| C02.02 | เขียน if/else หรือ switch สำหรับ business rule | validation function | reject invalid/empty; normal ผ่าน |
| C02.03 | เปลี่ยนขอบเขตและเขียน boundary test | validation tests | ค่าขอบเขตสองฝั่งถูกต้อง |

### C03 — arrays objects loops (WEB)
| Lesson | งานปฏิบัติ | ผลงาน | ตรวจรับ |
|---|---|---|---|
| C03.01 | สร้าง array/object จากข้อมูลทดลอง | data list | อ่าน property และ index ถูกต้อง |
| C03.02 | รัน loop/map/filter/reduce ตามโจทย์ | filtered list/total | ทำนายจำนวนผลและผลรวม |
| C03.03 | เพิ่ม query ที่ไม่พบและข้อมูลซ้ำ | search utility | empty/duplicate handling ตรงข้อกำหนด |

### C04 — functions modules (WEB)
| Lesson | งานปฏิบัติ | ผลงาน | ตรวจรับ |
|---|---|---|---|
| C04.01 | แยกสูตรเป็น function parameter/return | reusable function | เรียกหลาย input ได้โดยไม่แก้ global |
| C04.02 | ทดลอง scope และ module import | สองไฟล์ที่ทำงานร่วมกัน | แก้ import ผิดแล้วรันได้ |
| C04.03 | แยก logic จาก UI | refactored utility | behavior เดิมผ่าน tests |

### C05 — debugging และ unit test (WEB)
| Lesson | งานปฏิบัติ | ผลงาน | ตรวจรับ |
|---|---|---|---|
| C05.01 | ทำให้ bug ที่ทราบเกิดซ้ำ | failing reproduction | expected/actual และ stack trace ตรวจได้ |
| C05.02 | ตั้ง breakpoint/console เพื่อหาต้นเหตุ | debug trace | อธิบายค่าที่ผิดและตำแหน่ง ไม่แก้สุ่ม |
| C05.03 | สร้าง assertion/test ก่อนแก้ | failing test | test ล้มเพราะ bug ที่ตั้งใจ ไม่ใช่ syntax ผิด |
| C05.04 | แก้เฉพาะจุดและทดสอบโจทย์ใหม่ | bug fix + regression | test เดิมและใหม่ผ่าน; ผู้เรียนอธิบาย diff |

### C06 — Python และ JSON/file IO (WEB)
| Lesson | งานปฏิบัติ | ผลงาน | ตรวจรับ |
|---|---|---|---|
| C06.01 | รัน Python และแยก list/dict | script จริง | อธิบายผล loop และ type |
| C06.02 | อ่าน JSON ภาษาไทยและ serialize | JSON output | เทียบข้อมูลอ่านกลับตรงต้นฉบับ |
| C06.03 | จัดการ path/encoding/exception | file reader | missing/invalid JSON แสดง error โดยไม่ทับ source |

## L04 — Frontend engineering
### W01 — DOM และ event/form (WEB)
| Lesson | งานปฏิบัติ | ผลงาน | ตรวจรับ |
|---|---|---|---|
| W01.01 | อ่าน DOM tree และ querySelector | DOM inspection | selector เลือก element ถูกต้อง |
| W01.02 | จัดการ form submit/event | search form | หนึ่ง event ต่อการกระทำ; prevent unintended submit |
| W01.03 | render ผลจาก array | dynamic list | normal/empty และแก้ stale UI |

### W02 — HTTP URL status JSON (WEB)
| Lesson | งานปฏิบัติ | ผลงาน | ตรวจรับ |
|---|---|---|---|
| W02.01 | แยก URL DNS/IP port และ client/server | network diagram จากสิ่งที่ตรวจได้ | อธิบาย origin/path/port ไม่เดาข้อมูล |
| W02.02 | รัน local HTTP endpoint และอ่าน headers | request/response trace | 200/404/500/connection failure แยกได้ |
| W02.03 | เปรียบเทียบ HTML กับ JSON ใน Network | response inspection | content-type/body และ method ตรงจริง |
| W02.04 | ทดลอง GET/POST และ HTTPS concept | HTTP contract example | ระบุ method, status, auth และขอบเขต transport |

### W03 — Fetch และ asynchronous UI (WEB)
| Lesson | งานปฏิบัติ | ผลงาน | ตรวจรับ |
|---|---|---|---|
| W03.01 | รัน Promise/async/await จาก endpoint ทดลอง | async reader | ทำนายลำดับ pending และ resolved |
| W03.02 | สร้าง fetch client พร้อม error handling | connected UI | loading/success/empty/error แยกจริง |
| W03.03 | ทดลอง request ช้าและเปลี่ยน query | stale-response fix | ผลเก่าไม่ทับคำค้นล่าสุด |
| W03.04 | ทดสอบ cancellation และ timeout | async regression | ไม่แสดง success เมื่อ request fail |

### W04 — design system accessibility (WEB)
| Lesson | งานปฏิบัติ | ผลงาน | ตรวจรับ |
|---|---|---|---|
| W04.01 | กำหนดสี ฟอนต์ spacing จากผู้ใช้จริง | design tokens | อ่านภาษาไทยง่าย และ contrast ผ่านเกณฑ์ที่เลือก |
| W04.02 | สร้าง responsive layout ด้วย Flex/Grid | responsive component | keyboard/focus และ viewport test |
| W04.03 | ตรวจ form error และ reduced motion | accessible UI | ไม่ใช้สีอย่างเดียวสื่อ error; reduced motion ทำงาน |
| W04.04 | ทำ UI audit แล้วแก้เฉพาะจุด | refined design | เปรียบเทียบก่อนหลังตาม task ไม่ใช่ความสวยลอยๆ |

### W05 — TypeScript (WEB)
| Lesson | งานปฏิบัติ | ผลงาน | ตรวจรับ |
|---|---|---|---|
| W05.01 | เพิ่ม primitive/interface ให้ model | typed model | type checker ปฏิเสธ input ผิด |
| W05.02 | ทดลอง union/optional/narrowing | typed parser | ครอบคลุม unknown และ missing value |
| W05.03 | เพิ่ม runtime validation ที่ API boundary | type + validator | JSON ผิดรูปไม่ผ่านแม้ compile ผ่าน |

### W06 — React components/state (WEB)
| Lesson | งานปฏิบัติ | ผลงาน | ตรวจรับ |
|---|---|---|---|
| W06.01 | สร้าง JSX component พร้อม props | reader component | แสดงข้อมูลสองชุดโดยไม่ copy logic |
| W06.02 | ใช้ list rendering และ key | result cards | เพิ่ม/ลบ/สลับโดย state ไม่เพี้ยน |
| W06.03 | สร้าง useState และ derived state | filter UI | เปลี่ยน query แล้วผลตรง |
| W06.04 | ตรวจ effect/dependency และ event | React integration fix | ไม่เกิด request ซ้ำจาก effect ที่ควบคุมผิด |

### W07 — routing และ Next.js (WEB)
| Lesson | งานปฏิบัติ | ผลงาน | ตรวจรับ |
|---|---|---|---|
| W07.01 | สร้าง route index/list/detail | Next app หรือ framework ที่ตกลง | direct URL/reload/404 ถูกต้อง |
| W07.02 | แยก server/client component และข้อมูล | routing demo | ไม่ส่ง secret ไป browser |
| W07.03 | build และรัน preview | frontend release | build และ user journey จริง; ไม่ถือ dev เป็น production |

## L05 — Backend and database
### B01 — Backend runtime และ API contract (WEB)
| Lesson | งานปฏิบัติ | ผลงาน | ตรวจรับ |
|---|---|---|---|
| B01.01 | ตรวจ Node/npm และ dependency lock | backend workspace | version/lockfile และ script ที่ใช้จริง |
| B01.02 | สร้าง server endpoint และ port | local API | เรียกจาก client ได้จริง |
| B01.03 | กำหนด REST method/status/response schema | API contract | success/error ตัวอย่างตรงสัญญา |
| B01.04 | เพิ่ม route/middleware ตามขอบเขต | API module | ทดสอบ route ไม่พบและ input ผิด |

### B02 — server validation และ error (WEB)
| Lesson | งานปฏิบัติ | ผลงาน | ตรวจรับ |
|---|---|---|---|
| B02.01 | validate input ฝั่ง server | validation middleware | client ข้าม validation ก็ยัง reject |
| B02.02 | สร้าง error response ที่ไม่เปิด secret | error handler | status เหมาะสมและ stack ไม่รั่ว |
| B02.03 | ทดลอง log กับ invalid request | diagnostic evidence | สัมพันธ์ error กับ request เดียว |

### B03 — ERD และ relational design (WEB)
| Lesson | งานปฏิบัติ | ผลงาน | ตรวจรับ |
|---|---|---|---|
| B03.01 | ออกแบบ entities และ PK/FK | ERD | cardinality และ keys มีเหตุผล |
| B03.02 | แยกข้อมูลซ้ำด้วย normalization | schema draft | ป้องกัน orphan/duplicate ตาม requirement |
| B03.03 | สร้าง constraints ใน DB ทดลอง | DDL + table | ทดสอบ unique/not null/FK fail จริง |

### B04 — SQL CRUD JOIN index (WEB)
| Lesson | งานปฏิบัติ | ผลงาน | ตรวจรับ |
|---|---|---|---|
| B04.01 | รัน SELECT/WHERE/ORDER | query set | ผลอ่านตรง expected records |
| B04.02 | ทำ INSERT UPDATE DELETE ใน sandbox | CRUD records | อ่านกลับและจำกัด WHERE ถูกต้อง |
| B04.03 | ใช้ JOIN/aggregate/subquery/CTE | report query | จำนวนแถว/ผลรวมถูก; อธิบาย intermediate |
| B04.04 | ใช้ parameterized query และ index | safe query/plan | input เป็นข้อมูลไม่ใช่ SQL; วัด plan ก่อนหลัง |

### B05 — migration และ transaction (WEB)
| Lesson | งานปฏิบัติ | ผลงาน | ตรวจรับ |
|---|---|---|---|
| B05.01 | อ่าน schema/migration history ก่อนเปลี่ยน | migration decision | ระบุ existing column และ impact |
| B05.02 | สร้าง migration เพิ่ม field ใน DB ทดลอง | migration version | fresh install และ upgrade สำเร็จ |
| B05.03 | ทดลอง transaction rollback และ upsert | transaction tests | fail ไม่ทิ้งข้อมูลครึ่งหนึ่ง; import ซ้ำไม่ซ้ำ |
| B05.04 | กู้ schema/data จากสำรองและตรวจ readback | recovery evidence | ไม่อ้าง rollback ที่ยังไม่ทดสอบ |

### B06 — Docker image/container/network/volume (WEB)
| Lesson | งานปฏิบัติ | ผลงาน | ตรวจรับ |
|---|---|---|---|
| B06.01 | สร้างและรัน image/container | Dockerfile + running container | inspect port/process และ stop ได้ |
| B06.02 | เชื่อม container กับ local DB ผ่าน network | network config | อธิบาย localhost กับ service name |
| B06.03 | ทดลอง volume และ restart | persisted data | readback ก่อนหลังตรง; ไม่ลบ volume จริง |

### B07 — Docker Compose (WEB)
| Lesson | งานปฏิบัติ | ผลงาน | ตรวจรับ |
|---|---|---|---|
| B07.01 | เขียน Compose ให้ app+db | compose.yaml | บริการขึ้นตาม dependency และ health |
| B07.02 | ดู logs/config และแก้ connection error | running stack | แยก readiness จาก process running |
| B07.03 | restart stack แล้วตรวจข้อมูล | persistent stack | ข้อมูลไม่หายและ config ไม่มี secret |

### B08 — full-stack vertical slice (WEB)
| Lesson | งานปฏิบัติ | ผลงาน | ตรวจรับ |
|---|---|---|---|
| B08.01 | เชื่อม UI→API→DB | full-stack vertical slice | บันทึกแล้วอ่านกลับจริง |
| B08.02 | ทดสอบ input ผิดและ DB unavailable | integration tests | UI ไม่รายงาน success เท็จ |
| B08.03 | อ่าน architecture/data flow จาก runtime | as-built map | ชี้ไฟล์และ boundaries ตามจริง |

## L06 — Business application
### S01 — Supabase local/hosted boundaries (WEB)
| Lesson | งานปฏิบัติ | ผลงาน | ตรวจรับ |
|---|---|---|---|
| S01.01 | สำรวจ Supabase local/hosted และ project config | environment map | ระบุ target และ cost/permission ก่อน write |
| S01.02 | ใช้ Dashboard/SQL editor/CLI ที่ได้รับอนุญาต | local schema inspection | ตรวจ schema จริงและ version |
| S01.03 | เชื่อม client/server ด้วย key ถูกชนิด | connection demo | publishable vs secret แยก; ไม่มี key ลับใน UI |

### S02 — authentication/session (WEB)
| Lesson | งานปฏิบัติ | ผลงาน | ตรวจรับ |
|---|---|---|---|
| S02.01 | สร้าง login/logout ผ่าน Auth ที่รองรับ | authentication flow | valid/invalid credentials แยก |
| S02.02 | อ่าน session/token expiry | session lab | expired token denied; ไม่บันทึก token ลง log |
| S02.03 | ทดสอบ signout และ account switch | auth regression | ข้อมูลบัญชีเดิมไม่ปรากฏผิดคน |

### S03 — authorization/RLS (WEB)
| Lesson | งานปฏิบัติ | ผลงาน | ตรวจรับ |
|---|---|---|---|
| S03.01 | กำหนด roles และ permissions | access matrix | user/reviewer/admin ไม่ได้สิทธิ์เกินงาน |
| S03.02 | เขียน RLS policy ใน sandbox | policy migration | A อ่านของ B ไม่ได้; anonymous denied |
| S03.03 | ทดสอบ direct API และ privilege escalation | negative access tests | เปลี่ยน role จาก client ไม่ได้ |

### S04 — business rules และ CRUD (WEB)
| Lesson | งานปฏิบัติ | ผลงาน | ตรวจรับ |
|---|---|---|---|
| S04.01 | ออกแบบ CRUD workflow และ business rules | business service | server validates ค่าที่ client ส่ง |
| S04.02 | สร้างรายการสินค้า/ลูกค้า พร้อม filter/pagination | business UI | sorting/filter/readback ถูกต้อง |
| S04.03 | เพิ่มการคำนวณเงินด้วยหน่วยที่กำหนด | quotation calculator | rounding และ validation ตาม requirement |

### S05 — credit ledger และ idempotency (WEB)
| Lesson | งานปฏิบัติ | ผลงาน | ตรวจรับ |
|---|---|---|---|
| S05.01 | สร้าง immutable simulated credit ledger | ledger schema | ยอดคงเหลือ reconcile จากรายการ |
| S05.02 | กำหนด request ID และ idempotency | transaction endpoint | same ID replay ไม่หักซ้ำ; payload conflict denied |
| S05.03 | ทดลอง concurrent requests และ insufficient balance | transaction test suite | atomic debit, no negative balance ตามกฎ |
| S05.04 | ทดลอง fail/refund/settle ใน sandbox | credit state machine | สถานะและ audit ตรง policy; ไม่ใช้เงินจริง |

### S06 — file storage และ secrets (WEB)
| Lesson | งานปฏิบัติ | ผลงาน | ตรวจรับ |
|---|---|---|---|
| S06.01 | แยก public/private storage | private file flow | A อ่าน B attachment ไม่ได้ |
| S06.02 | จำกัด file type/size/path และ secret | storage policy | reject invalid path; ไม่เปิด key ลับ |
| S06.03 | ทดสอบ download/deletion permission | storage tests | authorized only; ไม่ลบข้อมูลจริง |

### S07 — GAS/Workspace automation (ELECTIVE)
| Lesson | งานปฏิบัติ | ผลงาน | ตรวจรับ |
|---|---|---|---|
| S07.01 | สร้าง GAS sheet/form workflow ด้วยข้อมูลทดลอง | form→sheet | จำนวน record ตรงและ scope ชัด |
| S07.02 | สร้างใบเสนอราคาจาก template และ export เมื่อจำเป็น | digital quotation | ยอดตรง test case; ใช้ PDF เฉพาะผลผลิต |
| S07.03 | ทดลอง triggers/lock/quota ด้วยบัญชีอนุญาต | automation workflow | duplicate denied และปิด trigger ได้ |
| S07.04 | สร้าง GAS WebApp/Workspace integration แบบเลือกหนึ่ง | automation app | execution identity และ OAuth scopes ถูกต้อง |
| S07.05 | ทดสอบ email/webhook แบบอนุมัติก่อนส่ง | test delivery | ไม่ส่งจริงนอกบัญชีทดลอง; error/retry bounded |

### S08 — business WebApp acceptance (WEB)
| Lesson | งานปฏิบัติ | ผลงาน | ตรวจรับ |
|---|---|---|---|
| S08.01 | รวมระบบสมาชิก CRUD และสิทธิ์ | business webapp | สองบัญชีผ่าน user journey ตามสิทธิ์ |
| S08.02 | ทดสอบ ledger/storage/error ตาม scope | acceptance evidence | negative case ไม่หลุดสิทธิ์และข้อมูลคงอยู่ |
| S08.03 | ส่ง UAT ให้คนอื่นใช้และแก้ issue | reviewed release | ผู้ตรวจแยก software pass จาก learner mastery |

## L07 — Data engineering
### D01 — source investigation และสิทธิ์ (DATA)
| Lesson | งานปฏิบัติ | ผลงาน | ตรวจรับ |
|---|---|---|---|
| D01.01 | ตรวจนโยบายและสิทธิ์ source | source permission record | ไม่ดึงเมื่อสิทธิ์ไม่ชัด |
| D01.02 | สำรวจ HTML dynamic/Network/content type | source map | observed/unknown แยก; ไม่เดา hidden API |
| D01.03 | ตรวจ pagination และ rate policy | collection plan | ขอบเขตและ stop/retry ชัด |

### D02 — HTML DOM JSON extraction (DATA)
| Lesson | งานปฏิบัติ | ผลงาน | ตรวจรับ |
|---|---|---|---|
| D02.01 | ดึง response ที่อนุญาตหนึ่งรายการหรือ fixture | raw response + hash | เก็บ bytes ไม่เปลี่ยน; ระบุ mode |
| D02.02 | ใช้ DOM selector/XPath/JSON parser | extractor output | เทียบ fields กับ source จริงหรือ fixture |
| D02.03 | ทดลอง malformed response และ encoding | parser errors | reject/quarantine ไม่แต่งข้อความ |
| D02.04 | ทดลอง dynamic page ด้วย Playwright หากจำเป็น | observed extraction | รันจริงตามสิทธิ์; ไม่ bypass |

### D03 — native OCS adapter (LEGAL)
| Lesson | งานปฏิบัติ | ผลงาน | ตรวจรับ |
|---|---|---|---|
| D03.01 | สำรวจ OCS catalog และ native record | authorized source record | source ID URL version ตรงต้นทาง |
| D03.02 | แยกมาตรา/วรรค/เชิงอรรถ/ฉบับโดยรักษา raw | OCS adapter | เทียบทุก block ของตัวอย่างและ offsets |
| D03.03 | ตรวจ coverage/missingness | integrity evidence | ไม่ใช้ PDF/OCR; ข้อมูลขาดระบุ unknown |

### D04 — native Deka adapter (LEGAL)
| Lesson | งานปฏิบัติ | ผลงาน | ตรวจรับ |
|---|---|---|---|
| D04.01 | สำรวจ Deka catalog และข้อความสั้น/ยาว | source record | เลขฎีกา ปี metadata และสิทธิ์ถูก |
| D04.02 | แยกข้อความต้นฉบับกับ issue สรุป | Deka adapter | ไม่แต่งข้อความที่หาย; raw hash ตรง |
| D04.03 | ตรวจ coverage และ provenance | coverage report | ไม่อ้างครบทุกปีจากตัวอย่าง |

### D05 — ETL validation และ recovery (DATA)
| Lesson | งานปฏิบัติ | ผลงาน | ตรวจรับ |
|---|---|---|---|
| D05.01 | สร้าง parser/normalization แยก raw derived | versioned parser | offset/lineage/hash อ่านกลับได้ |
| D05.02 | นำเข้าด้วย dedup/upsert transaction | ETL pipeline | rerun ไม่สร้างซ้ำ; partial fail rollback |
| D05.03 | สร้าง checkpoint/retry/backoff ตาม policy | recoverable import | interrupt/resume ทดสอบจริง |
| D05.04 | ตรวจ incremental update และ quarantine | validated dataset | missing/changed version แยก; ไม่ทับ source |

### D06 — Unicode และ Thai NLP (DATA)
| Lesson | งานปฏิบัติ | ผลงาน | ตรวจรับ |
|---|---|---|---|
| D06.01 | ตรวจ Unicode และเลขไทย | normalization test | raw ไม่ถูกแก้; derived mapping ย้อนกลับ |
| D06.02 | ทดลอง word/sentence segmentation ภาษาไทย | tokenizer output | เทียบ gold cases ไม่ใช่ความเห็น AI |
| D06.03 | เพิ่ม custom dictionary พร้อม provenance | dictionary version | วัดผลก่อนหลังและแยกคำผิด |

### D07 — exact/keyword search (DATA)
| Lesson | งานปฏิบัติ | ผลงาน | ตรวจรับ |
|---|---|---|---|
| D07.01 | สร้าง exact ID search | exact query | มาตรา/เลขอ้างอิงตรง ไม่เดาผล |
| D07.02 | สร้าง keyword search พร้อม pagination | lexical search | normal/no hit/duplicate expected |
| D07.03 | เทียบ ranking กับชุด query คงที่ | search evaluation | ระบุ coverage และ error cases |

### D08 — data platform acceptance (DATA)
| Lesson | งานปฏิบัติ | ผลงาน | ตรวจรับ |
|---|---|---|---|
| D08.01 | รวม source→raw→DB→search→reader | data vertical slice | ย้อนกลับ source/version และ hash ได้ |
| D08.02 | ทดสอบ parser/DB readback และ missingness | data quality tests | ข้อมูลผิดถูก quarantine; no silent alteration |
| D08.03 | ตรวจ coverage และส่งตรวจ domain | data acceptance record | legal expert แยกจาก software pass; fixture ไม่แทน real source |

## L08 — AI application
### A01 — LLM context/token/uncertainty (AI)
| Lesson | งานปฏิบัติ | ผลงาน | ตรวจรับ |
|---|---|---|---|
| A01.01 | ทดลอง LLM output และ context ด้วยข้อมูลสมมติ | model experiment | แยก deterministic จาก probabilistic |
| A01.02 | เปรียบเทียบ prompt ที่มี/ไม่มีหลักฐาน | prompt test | ระบุ hallucination/uncertainty ไม่สรุปจากตัวอย่างเดียว |
| A01.03 | ตรวจ token/cost/privacy และ structured response | provider decision | ข้อมูลจริงไม่ส่งโดยพลการ; cost unknown เมื่อวัดไม่ได้ |

### A02 — embedding/model selection (AI)
| Lesson | งานปฏิบัติ | ผลงาน | ตรวจรับ |
|---|---|---|---|
| A02.01 | อ่าน model card/license และทดสอบ tokenizer | model selection note | ระบุภาษา/dimension/limits |
| A02.02 | สร้าง embedding จากข้อมูลทดลอง | embedding dataset | ตรวจ dimension และ input identity |
| A02.03 | เก็บ vector ใน pgvector และเปรียบเทียบ baseline | semantic search | exact/lexical baseline ยังตรวจได้ |

### A03 — hybrid retrieval/rerank (AI)
| Lesson | งานปฏิบัติ | ผลงาน | ตรวจรับ |
|---|---|---|---|
| A03.01 | แบ่ง chunk พร้อม metadata/offset | chunk store | ย้อนกลับ source/version และไม่ตัดหัวข้อสำคัญ |
| A03.02 | รวม lexical/vector retrieval | hybrid results | ชุด query เดิมเปรียบเทียบ top-k |
| A03.03 | ทดลอง rank fusion/rerank เมื่อจำเป็น | retrieval benchmark | ผลก่อนหลังและ cost observed; ไม่บังคับ reranker |

### A04 — RAG และ citation (AI)
| Lesson | งานปฏิบัติ | ผลงาน | ตรวจรับ |
|---|---|---|---|
| A04.01 | สร้าง context จาก evidence ที่ค้นได้ | context builder | source ID/version ตรงกับ passage |
| A04.02 | เรียก model ให้ตอบพร้อม citation/abstain | grounded answer | ไม่มีหลักฐานให้ไม่ตอบ; citation ย้อนกลับได้ |
| A04.03 | แยก retrieval miss กับ generation error | failure cases | พิสูจน์ตำแหน่งที่ผิดจาก trace |

### A05 — AI evaluation (AI)
| Lesson | งานปฏิบัติ | ผลงาน | ตรวจรับ |
|---|---|---|---|
| A05.01 | สร้าง labeled evaluation set และ holdout | eval dataset | separate dev/holdout; ไม่ปรับตาม holdout |
| A05.02 | วัด recall/precision และ citation accuracy | evaluation result | metric นิยามชัดและใช้ชุดเดิม |
| A05.03 | ตรวจ groundedness/safety/cost ด้วย human rubric | evaluation report | AI judge ไม่ใช่ ground truth; ข้อกฎหมายต้องตรวจโดยผู้มีความรู้ |
| A05.04 | เปรียบเทียบ model/setting แล้วตัดสินใจ | measured decision | รายงาน tradeoff และ unknown |

### A06 — tool calling และ bounded workflow (AI)
| Lesson | งานปฏิบัติ | ผลงาน | ตรวจรับ |
|---|---|---|---|
| A06.01 | นิยาม tool schema และ allowlist | bounded tool contract | invalid argument และ denied action rejected |
| A06.02 | สร้าง workflow แบบจำกัด retries/stop | agent prototype | timeout/loop bound ตรวจได้ |
| A06.03 | ทดสอบ prompt injection จากข้อมูลสมมติ | security fixture | untrusted input ไม่ขยายสิทธิ์ |
| A06.04 | เพิ่ม human confirmation ก่อนผลกระทบสำคัญ | approval step | ไม่ทำ action ก่อนผู้ใช้อนุมัติ |

### A07 — low-code AI Workflow (ELECTIVE)
| Lesson | งานปฏิบัติ | ผลงาน | ตรวจรับ |
|---|---|---|---|
| A07.01 | สร้าง visual workflow บน local sandbox | Dify หรือทางเลือก | ตรวจ license/model cost ก่อนใช้ |
| A07.02 | เปรียบเทียบผลกับ code workflow เดิม | comparison | same task/eval set; ไม่เพิ่มระบบโดยไม่มีเหตุผล |

### A08 — AI product integration (AI)
| Lesson | งานปฏิบัติ | ผลงาน | ตรวจรับ |
|---|---|---|---|
| A08.01 | สร้าง request lifecycle UI→retrieval→model→response | AI application slice | หนึ่ง logical request trace ได้ครบ |
| A08.02 | เชื่อม simulated ledger กับ request status | AI credit workflow | reserve/settle/retry/refund ตามกฎไม่ซ้ำ |
| A08.03 | ทดสอบ model failure และ concurrent request | AI integration tests | ไม่ส่งหลายผลสุดท้ายโดยไม่ตั้งใจ; no double charge |

## L09 — Large-system reliability
### R01 — architecture/dependency/refactoring (WEB)
| Lesson | งานปฏิบัติ | ผลงาน | ตรวจรับ |
|---|---|---|---|
| R01.01 | อ่าน as-built modules/dependencies จาก repo | architecture map | ไฟล์และ boundaries ตรง runtime |
| R01.02 | เลือกปัญหาเดียวและเปรียบเทียบ last-known-good diff | root cause hypothesis | observed vs unknown; ไม่เพิ่มระบบซ้อน |
| R01.03 | แยก module และแก้เฉพาะจุด | refactor patch | behavior equivalence และ regression |
| R01.04 | บันทึก tradeoff/ADR เมื่อมีการตัดสินใจสำคัญ | decision record | เหตุผลและทางเลือกตรวจย้อนกลับได้ |

### R02 — logging/observability (WEB)
| Lesson | งานปฏิบัติ | ผลงาน | ตรวจรับ |
|---|---|---|---|
| R02.01 | เพิ่ม request correlation และ redacted logs | traceable request | ตาม request ผ่าน UI/API/DB ได้ |
| R02.02 | ทำซ้ำ failure และวิเคราะห์ log | root-cause trace | แยก retry/duplicate UI/model variation |
| R02.03 | สร้าง health/metrics ที่มีความหมาย | observability view | ตรวจ failure จริงและไม่เก็บ PII/secret เกินจำเป็น |

### R03 — queues/concurrency/cache (WEB)
| Lesson | งานปฏิบัติ | ผลงาน | ตรวจรับ |
|---|---|---|---|
| R03.01 | สร้าง background job/state ที่จำกัด retries | queue worker | restart แล้วไม่สูญงานหรือทำผลข้างเคียงซ้ำ |
| R03.02 | ทดลอง concurrent updates และ lock | concurrency tests | invariant ไม่แตกภายใต้ load ที่กำหนด |
| R03.03 | เพิ่ม cache และ invalidation | cache behavior tests | stale/fresh แยกและไม่ข้ามสิทธิ์ |

### R04 — integration/E2E/CI (WEB)
| Lesson | งานปฏิบัติ | ผลงาน | ตรวจรับ |
|---|---|---|---|
| R04.01 | จำแนก unit integration E2E จากงานจริง | test suite | ทดสอบ boundary และ negative ไม่ใช่ mock อย่างเดียว |
| R04.02 | สร้าง Playwright journey พร้อม locator/assertion | browser regression | user flow จริงใน environment ที่ระบุ |
| R04.03 | สร้าง GitHub Actions workflow | CI run | ตั้งใจให้ fail แล้วแก้จน pass; อ่าน logs |
| R04.04 | ทดสอบ PR/merge/conflict/review ใน sandbox | reviewed change | อธิบาย diff และกู้จาก conflict โดยไม่ทำลายงาน |

### R05 — threat modeling/supply chain (WEB)
| Lesson | งานปฏิบัติ | ผลงาน | ตรวจรับ |
|---|---|---|---|
| R05.01 | สร้าง threat model และ permission review | risk map | จัดลำดับตาม data/action impact |
| R05.02 | ทดสอบ SQL injection/XSS/CSRF กับ sandbox | negative security tests | ใช้ fixture ที่อนุญาต; ตรวจ mitigation |
| R05.03 | ตรวจ dependencies/secret/skill provenance | security decision | ไม่ install unreviewed hook หรือเผย secret |
| R05.04 | ฝึก incident response/rotate/revoke แบบจำลอง | incident runbook | containment และ evidence preservation ชัด |

### R06 — performance/load/cost (WEB)
| Lesson | งานปฏิบัติ | ผลงาน | ตรวจรับ |
|---|---|---|---|
| R06.01 | กำหนด workload และวัด baseline | benchmark baseline | p50/p95 throughput/error และ environment ระบุ |
| R06.02 | ใช้ profiling/log/EXPLAIN หา bottleneck | measured hypothesis | ไม่ rewrite เพราะ AI คาดเดา |
| R06.03 | แก้ index/batch/cache เฉพาะส่วนที่มีหลักฐาน | optimized patch | ผลเหมือนเดิมและ benchmark ก่อนหลัง |
| R06.04 | วัด resource/quota/cost ต่อ accepted task | cost result | แยก metered cost จาก estimate/unknown |

### R07 — backup/restore/release (WEB)
| Lesson | งานปฏิบัติ | ผลงาน | ตรวจรับ |
|---|---|---|---|
| R07.01 | สำรอง Git/DB/raw/volume ตาม scope | backup set | hash และ version ตรวจได้; secret encrypted |
| R07.02 | กู้คืนไป sandbox และตรวจ readback | restore proof | RPO/RTO วัดหรือระบุ unknown; ไม่ถือไฟล์ backup เป็นผลกู้ |
| R07.03 | เตรียม staging deploy/DNS/TLS/health | deployment config | permission/cost gate; local alternative ระบุ |
| R07.04 | ทดสอบ rollback และ migration recovery | release recovery | กลับสู่รุ่นที่ใช้งานได้ตามเกณฑ์จริง |

### R08 — production-oriented acceptance (WEB)
| Lesson | งานปฏิบัติ | ผลงาน | ตรวจรับ |
|---|---|---|---|
| R08.01 | กำหนด SLO/capacity ตาม requirement | readiness criteria | ไม่ตั้งผู้ใช้ 1000 คนเท่ากับ concurrent 1000 |
| R08.02 | รัน integrated security/performance/recovery checks | release evidence | pass ตาม workload เท่านั้น |
| R08.03 | ให้ผู้ใช้ทดสอบและบันทึก known limits | release candidate | ไม่มีการรับรอง production ที่ยังไม่ผ่าน audit |

### R09 — Kubernetes/operators/agent infrastructure (ELECTIVE)
| Lesson | งานปฏิบัติ | ผลงาน | ตรวจรับ |
|---|---|---|---|
| R09.01 | รัน local cluster หากจำเป็น | Kubernetes sandbox | อธิบาย pod/service/deployment และ resource |
| R09.02 | ทดลอง reconcile operator ที่มีอยู่ | controller experiment | desired vs observed state; no paid infra |
| R09.03 | วัดเหตุผลการใช้ orchestration เทียบ Compose | architecture decision | เลือกไม่ใช้ได้เมื่อไม่คุ้ม |

## L10 — Independent engineering
### X01 — multi-AI/harness/skills/MCP (WEB)
| Lesson | งานปฏิบัติ | ผลงาน | ตรวจรับ |
|---|---|---|---|
| X01.01 | แยก planner/builder/reviewer และ context | multi-AI task | reviewer ตรวจหลักฐานไม่ใช่เชื่อ builder |
| X01.02 | ค้น Skill/MCP และตรวจ provenance/permissions | Reuse First decision | เลือกไม่ติดตั้งได้; untrusted instructions ไม่ใช่ authority |
| X01.03 | ทดลอง bounded workflow และส่งต่อข้าม AI | verified handoff | HEAD/readback/stop criteria จริง |
| X01.04 | เปรียบเทียบงานเดียวกันกับ/ไม่มี helper | benchmark | quality/time/cost ที่วัดได้จริง |

### X02 — independent design and implementation (WEB)
| Lesson | งานปฏิบัติ | ผลงาน | ตรวจรับ |
|---|---|---|---|
| X02.01 | กำหนดโจทย์ใหม่และ architecture ด้วยตนเอง | capstone specification | อธิบาย tradeoff และ non-goals |
| X02.02 | สร้าง vertical slice ทีละงาน | working product | ทุก change มี test และ diff ที่อธิบายได้ |
| X02.03 | ตรวจ dependency/security/data ตาม scope | reviewed product | เลือกไม่ใช้ AI/credit ถ้าไม่จำเป็น |

### X03 — independent maintenance (WEB)
| Lesson | งานปฏิบัติ | ผลงาน | ตรวจรับ |
|---|---|---|---|
| X03.01 | รับ unseen bug และวิเคราะห์ก่อนถาม AI | diagnosis | ทำนาย root cause พร้อม evidence |
| X03.02 | เพิ่มฟีเจอร์ใหม่ในระบบเดิม | maintenance release | regression และ minimal patch |
| X03.03 | ฝึก rollback และโต้แย้ง AI ข้อเสนอผิด | recovery/challenge proof | พิสูจน์การแก้และอธิบายเหตุผล |

### X04 — human acceptance and handoff (WEB)
| Lesson | งานปฏิบัติ | ผลงาน | ตรวจรับ |
|---|---|---|---|
| X04.01 | ทำ UAT และสาธิตงานให้ผู้ตรวจ | capstone demo | ผู้ตรวจทดสอบจริงและถาม code trace |
| X04.02 | จัด portfolio จาก artifact เดิม | README/runbook/user guide | ไม่สร้างรายงานซ้ำ; ผู้ใช้เปิดตามได้ |
| X04.03 | ส่งต่องานพร้อม status และ rollback path | verified handoff | reviewer ยืนยันตามเกณฑ์ ไม่ self-certify |

### X05 — digital content portfolio (ELECTIVE)
| Lesson | งานปฏิบัติ | ผลงาน | ตรวจรับ |
|---|---|---|---|
| X05.01 | เลือกชิ้นงานและสร้าง diagram จาก code จริง | SVG/diagram | ความสัมพันธ์ตรง source |
| X05.02 | สร้าง explainer หรือ video เมื่อมีเหตุผล | digital media | ตรวจข้อเท็จจริง ลิขสิทธิ์ accessibility/cost |

### X06 — PWA/native/desktop (ELECTIVE)
| Lesson | งานปฏิบัติ | ผลงาน | ตรวจรับ |
|---|---|---|---|
| X06.01 | เลือก PWA/native/desktop จาก requirement | platform decision | เทียบข้อจำกัด/maintenance ไม่บังคับทุก stack |
| X06.02 | สร้าง manifest/service worker หรือ prototype native | working prototype | device/installation/offline test จริง |
| X06.03 | ตรวจ API/storage/permissions และ update | platform regression | ไม่เก็บ secret ผิดที่; cache freshness ชัด |
## Route and prerequisite policy
Start with safe workspace and product problem, then specification P06 before P01. The first WebApp is a guided small vertical slice; C01–C06 then revisit its actual code for mastery. L06 is general business WebApp exit; L09–L10 can be completed without data/RAG tracks when product does not require them. For Thai Legal, D03/D04 are mandatory conditional checkpoints before claiming actual OCS/Deka coverage, and A08 precedes AI/credit acceptance; not prerequisites for other products. R08 needs R03. Full node and lesson dependencies are in JSON and CSV; preserve evidence from prior verified work, never grant equivalence automatically.
