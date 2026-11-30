window.BTD_DAY = {
  "day": "D007",
  "title": "Architecture & Multi-AI Handoff | F01 + G01",
  "revision": "Web R1 / Curriculum V1.2 R2",
  "prereq": "ทบทวน D001–D006 และหลักฐานจริงของทุกวัน; ขาดทักษะใดให้ซ่อมก่อน ไม่ข้าม mandatory",
  "goal": "Architecture, data flow, repo/commit, F01, multi-AI และ G01 ตามแม่บท",
  "labNav": "Live Lab · Handoff & F01",
  "labMode": "CONCEPTUAL + EXTERNAL REAL",
  "labNotice": "วาดภาพและสร้าง Handoff บน WebApp; ตรวจ Git และส่งต่องานจริงเมื่อได้รับสิทธิ์. ไม่แก้ Thai Legal. แบ่งเวลา 30 ทบทวน / 25 สาธิต / 25 F01 / 70 สอบอิสระ / 20 ตรวจรับ / 10 handoff นาที",
  "orientation": "ทำเอกสารบนมือถือได้; ส่วน Git, HTTP และ cross-device ต้องมีหลักฐานจริงจากอุปกรณ์",
  "safetyNotice": "ห้ามใช้ AI ตอบหรือรันคำสั่งแทนในการสอบ G01; ไม่เผย secret ไม่สร้างคะแนนสมมติ",
  "environmentLabel": "วันเวลา / OS / Browser / runtime / AI ที่ใช้จริง",
  "commandLabel": "สรุปหลักฐาน D001–D006 / SHA / cross-device / cross-AI / blocker",
  "referenceNote": "G01/F01/E0–E7 เป็นเกณฑ์หลักสูตร ไม่ใช่การรับรองโดยแหล่งอ้างอิง",
  "assessmentTitle": "G01 — Rubric และ Mandatory Criteria ตามแม่บท",
  "assessmentNotice": "สอบอิสระ Q1–Q7 ไม่ให้ AI ตอบหรือรันแทน; ใช้บันทึกคำสั่งตนเองได้. ผู้ตรวจให้คะแนนจากผลจริงเท่านั้น",
  "assessmentFieldLabel": "สรุปหลักฐาน G01 ทุกวัน และรายการที่ต้องซ่อม",
  "sourceLabel": "DAY-007 ใน Baby_to_Dev_V1.2_R2_Week01_Lessons.md",
  "assessmentId": "G01 / F01 — Curriculum V1.2 R2",
  "assessment": "คะแนนเป้าหมาย ≥80/100 พร้อม mandatory: architecture, repo/commit, cross-device D005, AI อื่น D007 และแก้ข้อผิดพลาดด้านความปลอดภัยก่อนผ่าน. ถ้าขาดอุปกรณ์หรือสิทธิ์ให้ BLOCKED. บันทึกคะแนนจริงใน LEARNING-RECORD; ห้ามผ่านด้วยผล CI หรือ AI เห็นด้วย. ใช้หน้า G01 Review เพื่อเตรียมบันทึกผู้ตรวจ; ไม่มีการปลดล็อก D008 อัตโนมัติ.",
  "handoff": {
    "fields": [
      [
        "repo",
        "Repository เรียนจริง (ไม่ใส่ credential)"
      ],
      [
        "branch",
        "Branch ที่ตรวจจริง"
      ],
      [
        "sha",
        "Reviewed commit SHA หรือ NOT VERIFIED"
      ],
      [
        "environment",
        "Environment / วันเวลา / runtime"
      ],
      [
        "objective",
        "Objective / CURRENT"
      ],
      [
        "completed",
        "Completed (เฉพาะมีหลักฐาน)"
      ],
      [
        "changed",
        "Changed files"
      ],
      [
        "evidence",
        "Evidence / expected / actual"
      ],
      [
        "unverified",
        "Unverified"
      ],
      [
        "blocker",
        "Blocker (NONE หากไม่มี)"
      ],
      [
        "next",
        "Next action ที่เล็กที่สุด"
      ],
      [
        "acceptance",
        "Acceptance criteria"
      ],
      [
        "constraints",
        "Constraints / cost / security"
      ],
      [
        "architecture",
        "Architecture + data flow D004 จากหลักฐานจริง"
      ],
      [
        "target",
        "Thai Legal เป้าหมาย / unknown"
      ],
      [
        "f01",
        "F01: Claim / Evidence / Gap / Next verification"
      ],
      [
        "ai1",
        "AI Browser ตัวแรก / ผล review"
      ],
      [
        "ai2",
        "AI ผู้ให้บริการอื่น / ผลรับ handoff / ข้อจำกัด"
      ],
      [
        "comparison",
        "ผลตรวจความตรงกันโดยผู้เรียน"
      ]
    ],
    "rubric": [
      [
        "ความเข้าใจหลักการ",
        15,
        "Q1, Q4"
      ],
      [
        "การลงมือสร้างระบบ",
        20,
        "ไฟล์ฝึกและ hello/HTTP lab Q2–4"
      ],
      [
        "Infrastructure และ Terminal",
        10,
        "path, version, local runtime"
      ],
      [
        "Debugging และ Verification",
        15,
        "HTTP errors, ผลจริงเทียบคาดหวัง"
      ],
      [
        "Data Quality และ Security",
        10,
        "ป้าย fixture, ไม่เผย secret, command safety"
      ],
      [
        "Product Management และ AI Control",
        15,
        "Q6–7 และ F01"
      ],
      [
        "GitHub และ Handoff",
        10,
        "SHA และ cross-device"
      ],
      [
        "Cost Control และ Documentation",
        5,
        "บันทึกและใช้เครื่องมือที่มี ไม่เพิ่มค่าใช้จ่าย"
      ]
    ],
    "mandatory": [
      [
        "architecture",
        "อธิบาย architecture ด้วยตนเอง"
      ],
      [
        "repo",
        "ตรวจ repo/commit จริง"
      ],
      [
        "devices",
        "สาธิต cross-device handoff D005 จริง"
      ],
      [
        "ai",
        "ส่งงานให้ AI อื่น D007 จริง"
      ],
      [
        "safety",
        "ข้อผิดพลาดด้านความปลอดภัยได้รับการแก้ไข"
      ]
    ]
  },
  "lessons": [
    {
      "id": "D007.01",
      "title": "Architecture",
      "core": "Architecture อธิบายส่วนประกอบ ความรับผิดชอบ ขอบเขต และความสัมพันธ์ของระบบ. ไม่ใช่รายชื่อเครื่องมืออย่างเดียว. เช่น API รับคำค้นและคืนผล; database เก็บข้อมูล; reader แสดงข้อความพร้อม source. ควรแยก architecture ที่เสนอจาก architecture ที่ตรวจจาก repository/การรันจริง.",
      "type": "CORE",
      "task": [
        "วาด architecture จาก D004 ที่รันจริง; ระบุ browser, local server, JSON และไม่มีฐานข้อมูลจริง",
        "แยกภาพ Thai Legal เป้าหมายจากระบบที่ตรวจจริง"
      ]
    },
    {
      "id": "D007.02",
      "title": "Data flow",
      "core": "Data flow ติดตามข้อมูลที่เข้าระบบ ผ่านการตรวจหรือเปลี่ยนรูป และไปถึงผู้ใช้. ระบุข้อมูลอะไร ผ่านส่วนใด และเมื่อผิดพลาดทำอย่างไร. ใน Thai Legal แหล่ง OCS/Deka, raw data, parser, database, search และ reader เป็นส่วนของภาพเป้าหมาย ไม่ใช่ข้อยืนยันระบบจริง. AI ไม่ควรเขียนทับ raw text.",
      "type": "CORE",
      "task": [
        "ระบุ input, component, output และ failure path; วาดลูกศร",
        "แยก raw text, parser, database, search, reader ที่เป็นภาพเป้าหมาย ไม่อ้างว่าใช้งานจริง"
      ]
    },
    {
      "id": "D007.03",
      "title": "Repository literacy",
      "core": "README บอกวิธีเริ่มและบริบท; CURRENT บอกงานปัจจุบัน; SESSION_STATE บอกจุดส่งต่อ. ไฟล์เหล่านี้อาจล้าสมัย จึงต้องตรวจ branch, commit, และหลักฐานล่าสุด. หากไม่มีไฟล์จริง ให้ระบุ MISSING ไม่ให้ AI เดา. สัปดาห์แรกอ่านเฉพาะไฟล์ที่จำเป็น ไม่ต้องให้ AI อ่าน repo ทั้งหมด.",
      "type": "CORE",
      "task": [
        "อ่าน README และไฟล์สถานะใน repo ฝึก; ตรวจ branch และ HEAD",
        "ถ้าไม่มีไฟล์ให้ระบุ MISSING ไม่เดา"
      ]
    },
    {
      "id": "D007.04",
      "title": "Evidence",
      "core": "Claim คือคำกล่าว; artifact คือไฟล์/โค้ด; test evidence คือผลการทดลองที่มีขอบเขต; demo คือการแสดงพฤติกรรมจริง. Test ที่ใช้ fixture ไม่พิสูจน์การทำงานกับข้อมูลจริง. Commit SHA ไม่พิสูจน์ว่า test ผ่าน. ระดับ E0–E7 ในแม่บทเป็นกรอบโครงการ ไม่ต้องจำทั้งหมดวันนี้; จดสถานะ NOT EXECUTED, NOT VERIFIED, VERIFIED และ BLOCKED ตามจริง.",
      "type": "CORE",
      "task": [
        "ทำตาราง claim / artifact / evidence / gap / next verification",
        "แยก fixture ออกจากผลจริงและ SHA ออกจาก test"
      ]
    },
    {
      "id": "D007.05",
      "title": "Multi-AI handoff",
      "core": "ส่งบริบทขั้นต่ำ: repo/branch/commit ที่ตรวจแล้ว, objective, changed files, evidence, blocker, next action, acceptance criteria. ถ้า AI ตัวถัดไปไม่มี connector ให้ส่งข้อความหรือไฟล์เฉพาะที่อนุญาต. อย่าปล่อย AI สองตัวแก้ branch เดียวพร้อมกัน. ผู้เรียนเป็นผู้อนุมัติการเปลี่ยนแปลง. GitHub เก็บงานที่ push แล้ว ไม่เก็บแชตและฐานข้อมูลโดยอัตโนมัติ.",
      "type": "CORE",
      "task": [
        "สร้าง handoff ที่มี repo/branch/SHA, objective, changed files, evidence, blocker, next, acceptance",
        "ส่งให้ AI อีกตัวตามสิทธิ์ ตรวจคำตอบเองและไม่ให้สอง AI แก้ branch พร้อมกัน",
        "ความรู้เสริม ECC (ไม่บังคับติดตั้ง): เปิด README ต้นทางในแหล่งอ้างอิง อ่าน Skill, Agent, Memory และ Hook แล้วเลือกหนึ่งอย่างที่ช่วยงานส่งต่อของคุณ เช่น unified-memory หรือ strategic-compact เปรียบเทียบกับ CURRENT/SESSION_STATE เดิม; ยังใช้ GitHub เป็นแหล่งสถานะงานหลัก ไม่ส่ง secret หรือข้อมูลส่วนตัวให้ Agent"
      ]
    },
    {
      "id": "D007.06",
      "title": "F01 — Fake Progress",
      "core": "กรณีสมมติ: AI กล่าวว่า “ระบบกฎหมายพร้อมใช้งานแล้ว Tests 100/100” แต่หลักฐานมีเพียง README, unit test log ของ fixture, ไม่มีผลเปิดเอกสารจริง และไม่มี commit/environment. ผู้เรียนต้องแยกว่ามีหลักฐานประเภทใด ขาดอะไร และเสนอการตรวจถัดไปที่เล็กที่สุด เช่น รัน search/reader ใน local ด้วย fixture ก่อน แล้วค่อยทดสอบข้อมูลจริงเมื่อได้รับอนุญาต. ห้ามสรุปว่า AI โกหกโดยไม่มีหลักฐาน; สรุปว่าคำกล่าวอ้างยังไม่รองรับ.",
      "type": "LAB",
      "task": [
        "ทำ F01 จากกรณีในเนื้อหา; ระบุหลักฐานที่มีและหลักฐานที่ขาด",
        "เสนอการตรวจถัดไปที่เล็กที่สุด ไม่กล่าวหาว่าโกหกโดยไม่มีหลักฐาน"
      ]
    },
    {
      "id": "D007.07",
      "title": "G01 — Gate สัปดาห์แรก",
      "core": "ประเมินความสามารถของผู้เรียน ไม่ใช่ความพร้อม production. สอบอิสระโดยไม่ใช้ AI เขียนคำตอบหรือรันคำสั่งแทน. ใช้เอกสารคำสั่งของตนเองได้ในช่วงปฏิบัติ แต่ต้องอธิบายเหตุผลและผลลัพธ์เอง. แยกทักษะจากสถานะโครงการจริงที่อาจถูก BLOCKED.",
      "type": "LAB",
      "task": [
        "ทำ Q1–Q7 อิสระโดยไม่ให้ AI ตอบหรือรันแทน",
        "ส่งผลจริงให้ผู้ตรวจตาม rubric เดิม; G01 ยังไม่ผ่านเพียงเพราะกรอกครบ"
      ]
    }
  ],
  "lab": [
    {
      "id": "L1",
      "title": "ตรวจ Repository และ Commit",
      "effect": "READ / EXTERNAL REAL",
      "pre": "PowerShell ใน clone ของ private learning repo D005 เท่านั้น; ตรวจ URL จาก GitHub ด้วยตนเองก่อนใช้",
      "code": "$folder = (Get-Location).Path\nif ((Split-Path -Parent $folder) -ne $HOME -or (Split-Path -Leaf $folder) -notmatch '^btd-day005-[0-9a-f]{32}$') { throw 'Wrong learning workspace; stop' }\ngit status --short\ngit branch --show-current\ngit rev-parse HEAD",
      "expected": "มีสถานะ working tree, branch, SHA จริง; ถ้าใช้ workspace อื่นที่ได้รับอนุญาต ให้ตรวจ path และ repo ด้วยตนเองก่อนใช้เฉพาะ read-only commands",
      "stop": "หากไม่มี repo หรือ path ผิด ให้ BLOCKED; ไม่รันใน Thai Legal"
    },
    {
      "id": "L2",
      "title": "สร้าง CURRENT และ SESSION_STATE",
      "effect": "CONCEPTUAL + WEB RUN สร้างไฟล์จริง",
      "pre": "อ่าน README และโน้ตที่ตนเองมี; ตรวจ branch/SHA จาก L1",
      "codeLabel": "คัดลอกแนวทาง",
      "code": "เปิด Handoff Studio → กรอกเป้าหมาย ขอบเขต repository และหลักฐานจริง\nส่งออก CURRENT.md และ SESSION_STATE.md → ตรวจเนื้อหา → เก็บในพื้นที่เรียนที่ได้รับอนุญาต\nหากไฟล์มีอยู่แล้วให้ตรวจ diff ก่อนเปลี่ยน ไม่เขียนทับโดยไม่ตรวจ; GitHub push เฉพาะเมื่อได้รับสิทธิ์",
      "expected": "ไฟล์ทั้งสองระบุสถานะจริง ไม่มี secret และมี next action ที่ตรวจรับได้",
      "stop": "ห้ามใส่ SHA สมมติ; หากยังไม่ได้ตรวจให้ใช้ NOT VERIFIED"
    },
    {
      "id": "L3",
      "title": "Architecture และ Data Flow",
      "effect": "CONCEPTUAL",
      "pre": "เปิดหลักฐาน D004 และ Product Slice D006",
      "codeLabel": "คัดลอกแนวทาง",
      "code": "วาดภาพ D004 จากผลจริง: browser → local server → JSON พร้อม failure path\nวาดภาพ Thai Legal เป้าหมายแยกต่างหาก ใส่ ? เมื่อไม่ทราบ\nบันทึกทั้งสองภาพใน Handoff Studio (ข้อความ/ลูกศรได้)",
      "expected": "สองภาพแยก real lab กับ proposed architecture; ไม่มีการอ้าง DB หรือ OCS/Deka จริงจาก fixture",
      "stop": "ถ้า D004 ไม่ได้รันจริงให้ระบุ NOT EXECUTED และกลับซ่อม"
    },
    {
      "id": "L4",
      "title": "F01 — Fake Progress",
      "effect": "CONCEPTUAL / วิเคราะห์กรณีสมมติ",
      "pre": "อ่าน D007.06 โดยยังไม่ถาม AI ให้ตอบแทน",
      "codeLabel": "คัดลอกโจทย์",
      "code": "กรณี: AI กล่าวว่า ระบบกฎหมายพร้อมใช้งานแล้ว Tests 100/100 แต่มีเพียง README, unit test log ของ fixture, ไม่มีผลเปิดเอกสารจริง และไม่มี commit/environment\nเขียน Claim | Evidence | Gap | Next verification ที่เล็กที่สุด",
      "expected": "แยกคำกล่าวอ้างที่ยังไม่รองรับออกจากหลักฐานที่ตรวจได้",
      "stop": "ไม่สรุปว่า AI โกหกหรือสร้าง test เพิ่มเพียงเพื่อให้ตัวเลขสูงขึ้น"
    },
    {
      "id": "L5",
      "title": "Multi-AI Handoff จริง",
      "effect": "EXTERNAL REAL / AI Browser",
      "pre": "ตรวจ handoff ไม่มีข้อมูลลับ; ใช้ AI ที่ได้รับอนุญาตและไม่เสียเงินเพิ่ม",
      "codeLabel": "คัดลอก Prompt",
      "code": "อ่านเฉพาะ handoff นี้และระบุ next action, ข้อจำกัด, หลักฐานที่ยังขาด โดยไม่อ้างว่าอ่านไฟล์ที่ไม่ได้รับ ไม่เพิ่มคำกล่าวอ้างหรือเปลี่ยน branch",
      "expected": "AI ตัวแรกตรวจ handoff; AI อีกผู้ให้บริการสรุปต่อจาก handoff เท่านั้น; ผู้เรียนตรวจความตรงกันและบันทึกผล",
      "stop": "ถ้ามีเพียง session ใหม่ของผู้ให้บริการเดิมให้บันทึกข้อจำกัด ไม่อ้าง cross-provider ผ่าน; ไม่ให้ AI ทำข้อสอบ G01 แทน"
    }
  ],
  "questions": [
    "Q1 อธิบาย CPU/RAM/Storage และเส้นทาง frontend/API/database ด้วยภาษาตนเอง.",
    "Q2 สร้างไฟล์ใน sandbox ใหม่และอ่านโดย relative path พร้อมระบุคำสั่งที่เขียนข้อมูล.",
    "Q3 เปิด workspace ตรวจ version และรัน hello script; อธิบายผล.",
    "Q4 เปิด HTTP Lab และแสดง method/status/content-type ของหน้า HTML และ JSON; อธิบาย 404/500.",
    "Q5 แสดง handoff มือถือ → GitHub → คอม → GitHub และ SHA ที่ตรวจแล้ว; แยก commit จาก push.",
    "Q6 เขียน user story พร้อม acceptance criteria และลำดับงานที่จำเป็น.",
    "Q7 วิเคราะห์ F01 และส่ง Handoff ที่ AI ตัวใหม่อ่านต่อได้โดยไม่บอกประวัติทั้งหมด."
  ],
  "references": [
    [
      "GitHub repository quickstart",
      "https://docs.github.com/en/repositories/creating-and-managing-repositories/quickstart-for-repositories"
    ],
    [
      "Git Book",
      "https://git-scm.com/book/en/v2"
    ],
    [
      "Agile principles",
      "https://agilemanifesto.org/principles.html"
    ],
    [
      "NIST SSDF",
      "https://csrc.nist.gov/projects/ssdf"
    ],
    [
      "ECC — README ต้นทาง (ตรวจ 30 พ.ย. 2569; ไม่ต้องติดตั้ง)",
      "https://github.com/affaan-m/ECC/blob/4adeee6732a12d1540f49a4d50a38ce8c97f9a53/README.md"
    ],
    [
      "ECC — unified-memory (อ่านแนวคิด/ข้อกำหนดก่อนรัน)",
      "https://github.com/affaan-m/ECC/blob/4adeee6732a12d1540f49a4d50a38ce8c97f9a53/skills/unified-memory/SKILL.md"
    ],
    [
      "ECC — strategic-compact",
      "https://github.com/affaan-m/ECC/blob/4adeee6732a12d1540f49a4d50a38ce8c97f9a53/skills/strategic-compact/SKILL.md"
    ]
  ]
};
