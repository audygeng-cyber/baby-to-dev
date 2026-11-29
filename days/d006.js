window.BTD_DAY = {
  "day": "D006",
  "title": "Requirements, MVP & Critical Path",
  "revision": "Web R1 / Curriculum V1.2 R2",
  "prereq": "มี Product Vision จาก D001; ใช้มือถือหรือคอมได้ ไม่ต้องติดตั้งโปรแกรมเพิ่ม",
  "goal": "สร้าง Product Slice, 2 FR + 2 NFR, Scope, backlog 4–6 งาน, acceptance 3 กรณี และไฟล์ product-slice.md จริง",
  "labNav": "Live Lab · Product Slice",
  "labMode": "CONCEPTUAL + WEB RUN",
  "labNotice": "วันนี้สร้างเอกสารวิเคราะห์จริงบน WebApp ไม่ต้องรัน PowerShell; ทบทวนกับ AI Browser จริงตามแม่บท; การ push GitHub เป็นทางเลือก",
  "environmentLabel": "วันเวลา / Browser / AI ที่ใช้ทบทวน (ไม่ใส่ข้อมูลบัญชี)",
  "orientation": "ทำงานได้บนมือถือทั้งหมดในส่วนสร้างแผนและเอกสาร; GitHub เป็นทางเลือกเมื่อพร้อม",
  "safetyNotice": "ใช้ข้อมูลฝึกที่ได้รับอนุญาตเท่านั้น ไม่ส่งข้อมูลลับ ไม่แก้ Thai Legal และไม่อ้างผลที่ยังไม่ได้ทดสอบ",
  "commandLabel": "สรุป Product Slice / ลำดับ dependency / ผลตรวจจริง / สถานะ handoff",
  "referenceNote": "ลำดับ dependency ตรวจโครงสร้าง DAG เท่านั้น ไม่คำนวณ critical path ตามระยะเวลา ไม่รับรองคุณภาพ requirement อัตโนมัติ",
  "assessmentTitle": "เกณฑ์ตรวจรับจากแม่บท — ไม่ใช่ข้อสอบ LDQS เต็มวัน",
  "assessmentNotice": "ทำ Q1–Q3 และส่งหลักฐานจาก DAY-006; ไม่พบแบบประเมิน LDQS เต็มวันฉบับเดิม จึงไม่สร้างคะแนนหรืออ้างว่าเป็นชุดเดิม",
  "assessmentFieldLabel": "สรุปชิ้นงานจริง / เกณฑ์ตรวจรับ / ข้อจำกัดและเหตุผลพักงาน",
  "sourceLabel": "DAY-006 ใน Baby_to_Dev_V1.2_R2_Week01_Lessons.md",
  "assessmentId": "D006-CANONICAL-Q1-Q3 (local label)",
  "assessment": "เกณฑ์ §8: มี user story, scope/non-goals, acceptance criteria, ลำดับ dependency และเหตุผลพักงานอย่างน้อยหนึ่งรายการ; อธิบายว่าจำนวน ticket ไม่ใช่ความก้าวหน้าผลิตภัณฑ์; เก็บ product-slice.md และ next D007. ผลผู้เรียนยัง NOT ASSESSED.",
  "workspace": {
    "kind": "product-slice",
    "fields": [
      [
        "vision",
        "Product Vision จาก D001"
      ],
      [
        "user",
        "ผู้ใช้ / stakeholder"
      ],
      [
        "problem",
        "ปัญหาและหลักฐานหรือสมมติฐาน"
      ],
      [
        "story",
        "User story"
      ],
      [
        "fr1",
        "Functional requirement 1 + วิธีตรวจ"
      ],
      [
        "fr2",
        "Functional requirement 2 + วิธีตรวจ"
      ],
      [
        "nfr1",
        "Nonfunctional requirement 1 + วิธีตรวจ"
      ],
      [
        "nfr2",
        "Nonfunctional requirement 2 + วิธีตรวจ"
      ],
      [
        "scope",
        "Scope / vertical slice"
      ],
      [
        "nonGoals",
        "Non-goals / ข้อจำกัดและสิทธิ์"
      ],
      [
        "ac1",
        "Acceptance: พบ (เงื่อนไข / การกระทำ / expected)"
      ],
      [
        "ac2",
        "Acceptance: ไม่พบ (เงื่อนไข / การกระทำ / expected)"
      ],
      [
        "ac3",
        "Acceptance: เปิดอ่านตรงต้นทาง (เงื่อนไข / การกระทำ / expected)"
      ],
      [
        "defer",
        "งานที่พักได้และเหตุผล"
      ],
      [
        "aiReview",
        "ผลทบทวนจาก AI Browser จริงและการตัดสินใจของคุณ"
      ],
      [
        "handoff",
        "สถานะ local / NOT PUSHED / commit SHA ที่ตรวจจริง"
      ]
    ]
  },
  "lessons": [
    {
      "id": "D006.01",
      "title": "ผู้ใช้และปัญหา",
      "core": "Stakeholder คือผู้มีส่วนได้ส่วนเสีย เช่น ผู้ค้นคว้ากฎหมาย ผู้ตรวจความถูกต้อง และผู้ดูแลระบบ. ความต้องการของแต่ละคนอาจต่างกัน. เริ่มจากปัญหาที่ตรวจได้ เช่น ใช้เวลาค้นเอกสารและเปิดฉบับต้นทาง ไม่ใช่เริ่มจาก “ต้องใช้ AI 10 ตัว”. ยังไม่สมมติว่าผู้ใช้งานทุกคนต้องการสิ่งเดียวกัน.",
      "type": "CORE",
      "task": [
        "นำ Product Vision จาก D001 มาเปิดอ่าน เลือกผู้ใช้หนึ่งประเภทและปัญหาที่ตรวจสอบได้",
        "แยกสิ่งที่ทราบจากสมมติฐานที่ยังไม่ยืนยัน"
      ]
    },
    {
      "id": "D006.02",
      "title": "User story",
      "core": "รูปแบบหนึ่งคือ “ในฐานะ [ผู้ใช้] ฉันต้องการ [ความสามารถ] เพื่อ [ประโยชน์]”. ตัวอย่าง: ในฐานะผู้ค้นคว้า ฉันต้องการค้นเลขเอกสารและเปิดข้อความต้นทางเพื่อยืนยันแหล่งอ้างอิง. User story ไม่ใช่รายละเอียด implementation ทั้งหมด; ต้องหารือข้อกำหนดและเงื่อนไขตรวจรับ.",
      "type": "CORE",
      "task": [
        "เขียน User story ด้วยรูปแบบ ในฐานะ... ฉันต้องการ... เพื่อ...",
        "เขียนจากปัญหาของผู้ใช้ ไม่เริ่มจากชื่อเทคโนโลยี"
      ]
    },
    {
      "id": "D006.03",
      "title": "Requirement",
      "core": "Functional requirement บอกว่าระบบทำอะไร เช่น ค้นเอกสาร; nonfunctional requirement บอกคุณลักษณะ เช่น การรักษาต้นฉบับ ความปลอดภัย หรือเวลาในการตอบสนองที่วัดได้. อย่ากำหนดตัวเลขสมมติเป็นข้อเท็จจริง. หากไม่มีผลวัด ให้ระบุเป้าหมายทดลองและวิธีวัด.",
      "type": "CORE",
      "task": [
        "เขียน Functional requirement 2 ข้อ และ Nonfunctional requirement 2 ข้อ",
        "ระบุวิธีตรวจแต่ละข้อ ไม่เดาค่าประสิทธิภาพจริง"
      ]
    },
    {
      "id": "D006.04",
      "title": "Scope / Non-goals",
      "core": "Scope กำหนดสิ่งที่งานนี้ต้องส่งมอบ; non-goals คือสิ่งที่ตั้งใจไม่ทำในรอบนี้ ไม่ใช่ห้ามทำตลอดไป. ตัวอย่าง: รอบแรกใช้เอกสารฝึกหนึ่งรายการพร้อม source; ไม่รวม full corpus, AI สรุปกฎหมาย หรือ cloud migration. สิทธิ์เข้าถึงข้อมูลและ security เป็นข้อกำหนดที่ต้องรักษา ไม่ใช่ non-goal ที่ตัดได้ตามใจ.",
      "type": "CORE",
      "task": [
        "เขียน Scope และ Non-goals ของ vertical slice เล็กที่สุด",
        "ระบุข้อจำกัดสิทธิ์และ source integrity ไม่ตัด security"
      ]
    },
    {
      "id": "D006.05",
      "title": "Acceptance criteria",
      "core": "เงื่อนไขรับงานต้องสังเกตได้. แทน “ค้นหาได้ดี” ให้ระบุ “เมื่อมีเอกสาร DEMO-1 ในชุดทดลอง ค้น DEMO-1 แล้วได้หนึ่งรายการ; กดเปิดแล้วข้อความตรงกับ fixture และแสดงป้ายข้อมูลสมมติ; ค้น ID ที่ไม่มีก็แสดงไม่พบ”. เกณฑ์ตรวจรับแยกจากคำสั่ง implementation. ต้องรันหรือสาธิตจริงก่อนระบุ VERIFIED.",
      "type": "CORE",
      "task": [
        "สร้าง Acceptance Criteria 3 กรณี: พบ ไม่พบ เปิดอ่านตรงต้นทาง",
        "เขียน expected ที่ตรวจได้; ยังไม่ใช้ VERIFIED ถ้ายังไม่รัน"
      ]
    },
    {
      "id": "D006.06",
      "title": "MVP และ Priority",
      "core": "MVP คือผลิตภัณฑ์ขั้นต่ำที่ใช้ทดสอบสมมติฐานคุณค่ากับผู้ใช้ ไม่ใช่ระบบใหญ่ที่ลดคุณภาพทุกอย่าง. ในการเรียนเริ่มด้วย vertical slice: รับข้อมูลหนึ่งรายการ → ค้น → เปิดอ่าน. จัดความสำคัญจากผลต่อผู้ใช้ ความเสี่ยง dependency และต้นทุน. ไม่ตัด source integrity หรือสิทธิ์เพียงเพื่อให้เดโมเร็ว.",
      "type": "CORE",
      "task": [
        "กำหนด MVP และเหตุผลเลือก priority จากคุณค่า/ความเสี่ยง/ต้นทุน",
        "แยกสิ่งที่พักได้อย่างน้อยหนึ่งงาน"
      ]
    },
    {
      "id": "D006.07",
      "title": "Critical path และ Backlog",
      "core": "Backlog เป็นรายการงานที่อาจต้องทำ; dependency บอกว่างานใดต้องเสร็จก่อน. Critical path ในการจัดการโครงการหมายถึงเส้นงานที่กำหนดระยะเวลาขั้นต่ำภายใต้ dependency และระยะเวลา; ใน Lab ใช้แผนลำดับงานแบบง่ายโดยยังไม่คำนวณระยะเวลาจริง. Ticket จำนวนมากไม่เท่ากับผลลัพธ์. หากต้นทางถูกจำกัด ให้แจ้ง blocker และใช้ fixture เพื่อเรียนเท่านั้น.",
      "type": "CORE",
      "task": [
        "สร้าง backlog 4–6 งาน พร้อม dependency, ผลที่ตรวจได้, blocker และ priority",
        "ตรวจลำดับด้วยเครื่องมือใน Product Slice Studio; ยังไม่ใช่ CPM เพราะไม่มีระยะเวลา"
      ]
    }
  ],
  "lab": [
    {
      "id": "L1",
      "title": "กำหนดผู้ใช้ ปัญหา และ User Story",
      "effect": "CONCEPTUAL / สร้างเอกสารจริง",
      "pre": "เปิด Product Vision D001 หรือสำเนาที่ส่งออกไว้; ไม่เปิดข้อมูลลับ",
      "codeLabel": "คัดลอกแนวทาง",
      "code": "อ่าน Product Vision → ระบุผู้ใช้หนึ่งประเภท → ปัญหาหนึ่งข้อ → User story\nระบุสิ่งที่ยัง UNKNOWN; อย่าอ้างว่าผู้ใช้ยืนยันแล้วถ้ายังไม่มีหลักฐาน",
      "expected": "ผู้ใช้ ปัญหา และ User story ที่เชื่อมกับ Vision",
      "stop": "หาก Vision ยังไม่พร้อม ให้กลับ D001; ไม่ปลอมข้อมูลผู้ใช้"
    },
    {
      "id": "L2",
      "title": "Requirements และ Scope",
      "effect": "CONCEPTUAL",
      "pre": "มี User story จาก L1",
      "codeLabel": "คัดลอกแนวทาง",
      "code": "เขียน Functional 2 ข้อ และ Nonfunctional 2 ข้อ พร้อมวิธีตรวจ\nเขียน scope/non-goals; ใช้ fixture D004 ถ้ายังไม่มีสิทธิ์แหล่งจริง\nไม่ตัดความปลอดภัยหรือ source integrity",
      "expected": "ขอบเขตชัดเจนและข้อกำหนดที่ตรวจได้",
      "stop": "หาก requirement ขัดกัน ระบุ UNKNOWN และผู้มีอำนาจตัดสินใจ"
    },
    {
      "id": "L3",
      "title": "Backlog และลำดับ Dependency",
      "effect": "CONCEPTUAL + WEB RUN ตรวจโครงสร้าง dependency จริง",
      "pre": "มี Scope; ใช้ Product Slice Studio ในหน้าเว็บนี้",
      "codeLabel": "คัดลอกแนวทาง",
      "code": "สร้างงาน A–F จำนวน 4–6 งาน; ใส่ dependency เป็น ID คั่นด้วย comma เช่น A,B\nระบุผลที่ตรวจได้ blocker priority และเหตุผลพักงาน\nกดตรวจลำดับ; ถ้ามีวงจรหรืออ้างงานที่ไม่มี ให้แก้ก่อนส่งออก",
      "expected": "backlog 4–6 งานพร้อมลำดับที่ทำได้จริงตาม dependency; ไม่ใช่การคำนวณ critical path ด้วยระยะเวลา",
      "stop": "หาก dependency วนซ้ำหรือสิทธิ์ไม่ชัด ห้ามอ้างงานพร้อมหรือผ่าน"
    },
    {
      "id": "L4",
      "title": "Acceptance Criteria และ AI Review",
      "effect": "CONCEPTUAL + EXTERNAL REAL ทบทวนกับ AI Browser",
      "pre": "สร้าง backlog แล้ว; ส่งเฉพาะข้อมูลฝึกที่อนุญาต",
      "codeLabel": "คัดลอก Prompt",
      "code": "ตรวจ user story และ acceptance criteria นี้ว่า observable หรือไม่ เสนอคำถามที่ยังวัดไม่ได้และการแก้ที่จำเป็นเท่านั้น ไม่เพิ่มระบบโดยไม่มีเหตุผล แยกสมมติฐานและสิ่งที่ยังไม่ผ่านการทดสอบ",
      "expected": "เกณฑ์พบ/ไม่พบ/เปิดอ่านตรงต้นทาง และข้อเสนอแนะ AI ที่ผู้เรียนพิจารณาเอง",
      "stop": "ไม่ให้ AI ตัดสินแทนผู้ใช้หรืออ้างผลทดสอบที่ยังไม่ได้ทำ"
    },
    {
      "id": "L5",
      "title": "ส่งออก Product Slice และ Handoff",
      "effect": "WEB RUN สร้างไฟล์ Markdown จริง / GitHub เป็นทางเลือก",
      "pre": "กรอก Studio ครบและแก้ dependency ที่ไม่ถูกต้อง; ตรวจข้อมูลลับ",
      "codeLabel": "คัดลอกแนวทาง",
      "code": "ส่งออก product-slice.md จาก Studio → อ่านไฟล์ที่ได้\nถ้า GitHub พร้อม ให้ตรวจ diff และ commit เฉพาะไฟล์ที่ได้รับอนุญาตใน repo ฝึก\nถ้าไม่พร้อมให้เก็บ local และระบุ NOT PUSHED",
      "expected": "ไฟล์ product-slice.md จริงและสถานะ handoff; next D007",
      "stop": "ไม่เขียนทับไฟล์เดิมหรือ push โดยไม่ตรวจ; ไม่แก้ repo Thai Legal"
    }
  ],
  "questions": [
    "Q1: เขียน user story และ acceptance criteria สำหรับระบบใบเสนอราคา 1 เรื่อง",
    "Q2: ในงานค้นเอกสาร เลือกงานหนึ่งที่พักไว้ได้และเหตุผล",
    "Q3: สมมติสิทธิ์ OCS ยังไม่ชัดเจน งานใดทำต่อใน sandbox ได้ และสถานะจริงควรเป็นอะไร?"
  ],
  "references": [
    [
      "GOV.UK Writing user stories",
      "https://www.gov.uk/service-manual/agile-delivery/writing-user-stories"
    ],
    [
      "Agile tools and techniques",
      "https://www.gov.uk/service-manual/agile-delivery/agile-tools-techniques"
    ],
    [
      "Agile Manifesto principles",
      "https://agilemanifesto.org/principles.html"
    ]
  ]
};
