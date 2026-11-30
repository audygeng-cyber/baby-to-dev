# R4-03C independent practice and acceptance — IP01
Date: 2026-11-30. Documentation-only. Not a new lesson ID, not G01, not an official score. Source: a7d3936e7eb5b8d8a5ef2c519752b617dfc530a6; R4 HTML blob 12afdf37a78d95a8ed7b6f624642280678cbe60e. Pilot: https://audygeng-cyber.github.io/baby-to-dev/r4-pilot/

## Learner task (Thai)
เป้าหมาย: ใช้ความรู้จาก 7 บทกับข้อมูลใหม่ด้วยตนเอง ไม่ใช่คัดลอกตัวอย่างหรือให้ AI ตอบแทนระหว่างประเมิน
อุปกรณ์: มือถืออ่านโจทย์; Windows PC, VS Code ที่มีอยู่ หรือ Notepad, Browser สำหรับสร้าง/ตรวจไฟล์. ไม่ต้องติดตั้งหรือซื้ออะไรเพิ่ม. ถ้าไม่มี PC ให้บันทึก BLOCKED สำหรับงาน PC ไม่ใช้การจำลองแทน.
1. สร้างโฟลเดอร์ใหม่ MemberLab-Independent ในพื้นที่ส่วนตัว หากมีอยู่แล้วใช้ชื่อใหม่ ไม่ลบหรือเขียนทับงานเดิม.
2. สร้าง members-independent.csv แบบ UTF-8 ด้วยตนเอง: หัวตาราง member_id,display_name,status; 4 รายชื่อสมมติใหม่ที่ไม่ซ้ำกัน รหัส M ตามด้วยตัวเลข 3 หลัก ชื่อสมมติ 1–40 ตัวอักษรไทย/อังกฤษ/ตัวเลข/ช่องว่าง ไม่เว้นช่องว่างหัวท้ายและไม่ใช้จุลภาคหรือเครื่องหมายอัญประกาศในชื่อ. สถานะ ACTIVE 2 คน และ INACTIVE 2 คน. นี่เป็นรูปแบบ CSV จำกัดของห้องทดลอง ไม่ใช่ตัวอ่าน CSV ทั่วไป.
3. คาดการณ์จำนวนรวมและแต่ละสถานะก่อนนำเข้า; จดไว้ส่วนตัว.
4. เปิด R4 ผ่านเมนูบทที่ 7 (ONB01.03) เลือกไฟล์ที่สร้างเองและนำเข้า ตรวจข้อความและตัวเลขเทียบกับที่คาด. อย่าใช้ไฟล์ดาวน์โหลดตัวอย่างแทน. หากไฟล์ไม่ผ่าน แก้สำเนาของไฟล์เองแล้วลองอีกครั้ง.
5. ทดลองเพิ่มรหัสที่มีอยู่แล้วโดยกรอกชื่อและสถานะที่ถูกต้อง ตรวจข้อความปฏิเสธและยอดคงเดิม. ทดสอบเพิ่มเติมด้วยรหัสใหม่แต่ชื่อว่าง ต้องไม่เพิ่มจำนวน.
6. กรอกรหัสใหม่ที่ไม่ซ้ำ ชื่อสมมติ สถานะไม่ใช้งาน แล้วเพิ่มหนึ่งครั้ง. คาดการณ์และตรวจยอดทั้งสาม.
7. กรองเฉพาะไม่ใช้งาน เปรียบเทียบจำนวนแถวกับยอดรวม จากนั้นกลับทั้งหมด.
8. ดาวน์โหลด members-v3.csv และ dashboard-summary.txt เปิดอ่านตรวจความตรงกันทั้งสองไฟล์. Browser อาจเปลี่ยนชื่อหากไฟล์ซ้ำ ให้ย้ายไปโฟลเดอร์ฝึกโดยไม่ทับของเดิม. ถ้าต้องเรียนต่อ เก็บ checkpoint ด้วยปุ่มเดิมของ R4.
9. อธิบายเองว่า Filter ไม่ใช่ Delete, ทำไมต้องป้องกันรหัสซ้ำ, ข้อมูลมาจากไฟล์อย่างไร และเหตุใดโปรแกรมตัวอย่างนี้ยังไม่ใช่ WebApp ที่ผู้เรียนสร้างเอง.

## Evidence and acceptance (formative, no additional routine report)
ใช้ไฟล์ที่มีอยู่จริงจากงาน: members-independent.csv, members-v3.csv, dashboard-summary.txt; ส่งส่วนที่จำเป็นผ่านแชตส่วนตัวเท่านั้น. ใช้ช่องข้อสงสัยและ feedback export ที่มีอยู่หากต้องการ. ภาพหน้าจอจริงที่ตัดข้อมูลส่วนตัวออกหรือคำอธิบายผลจริงประกอบการตรวจ; ไม่ส่งรหัสผ่าน ชื่อจริง โฟลเดอร์ผู้ใช้ โทเคน หรือข้อมูลสมาชิกจริง. ไม่ commit หลักฐานส่วนตัวเข้า GitHub. Actual AI usage in ON00.03 is a separate guided task: provide sanitized question and short answer/own rule, or mark BLOCKED if unavailable; no AI solution before independent submission. Self-report alone is not verification.

Reviewer checks (all required for IP01 VERIFIED, no percentage/official grading):
A. Original file has exact header, four valid unique rows and 2/2 status split; learner-created provenance supported by actual PC evidence, not inferred from CSV bytes alone.
B. Prediction made before import and compared with observed counts; initial expected 4 total/2 ACTIVE/2 INACTIVE.
C. Duplicate and blank-name cases rejected without modifying total or original dataset; actual observed messages/results supplied.
D. Unique inactive member added: expected 5 total/2 ACTIVE/3 INACTIVE. Inactive filter expected 3 visible rows; total remains 5.
E. Exported CSV retains original four rows unchanged and adds exactly one valid inactive row; summary counts reconcile. Thai names remain readable.
F. Learner explanation demonstrates the four concepts in step 9; record assessor observations and gaps, not just selected quiz answers.
G. Evidence created on actual PC and browser; private handling. Guided AI task evidence separately reviewed for pilot scope.
Statuses NOT_SUBMITTED / NEEDS_FIX / BLOCKED / VERIFIED (per IP01 only). Missing evidence = NOT_SUBMITTED or BLOCKED; observed failure = NEEDS_FIX; no automatic pass. Preserve the original G01 threshold and gate; this is not a substitute. Current result NOT_SUBMITTED. User-facing acceptance task is not an official secret exam; do not treat public criteria as a secure answer key.

## Outstanding required instructional media
Previous audit identified three official screenshot references and two Thai video candidates; see tickets/CURRENT.md historical audit. Need genuine task-specific captures for Windows folder creation, editor new file/save UTF-8, and importing/exporting in R4 with numbered callouts/arrows. Use screenshots from actual tools with redacted paths/account info and appropriate reuse permission; no generated UI or claim of physical-device testing. Review Thai video audio/content or complete transcript with relevant timestamps, version, accuracy, safety, and permission/link-only usage; description alone is insufficient. No new screenshots or video review claimed here. No media integration or app changes until approved scope. Separate owner acceptance of seven lessons and media, not inferred from IP01.

## Sources
- https://github.com/audygeng-cyber/baby-to-dev/blob/a7d3936e7eb5b8d8a5ef2c519752b617dfc530a6/r4-pilot/index.html
- https://github.com/audygeng-cyber/baby-to-dev/blob/main/curriculum/WEBAPP_FIRST_STANDARD.md
- https://github.com/audygeng-cyber/baby-to-dev/actions/runs/46425389137 (technical evidence, not learner evidence)
No R4-04 or expansion until explicit acceptance. No app edit, paid services, data mutation, Thai Legal changes, or G01 pass.
