window.BTD_DAY = {
  "day": "D002",
  "title": "File System, Terminal & Command Safety",
  "revision": "Web R1 / Curriculum V1.2 R2",
  "prereq": "เข้าใจโปรแกรมและ storage จาก D001; ใช้ Windows PowerShell ปกติสำหรับงานบังคับ",
  "lessons": [
    {
      "id": "D002.01",
      "title": "ไฟล์และนามสกุล",
      "core": "File คือข้อมูลที่จัดเก็บเป็นหน่วย; folder เป็นที่จัดกลุ่มไฟล์. `.txt` มักเป็นข้อความ, `.md` เป็น Markdown, `.py` เป็น Python source, `.json` เป็นข้อมูลรูปแบบ JSON. นามสกุลไม่ได้รับรองว่าเนื้อหาเป็นชนิดนั้นหรือปลอดภัย. Windows อาจซ่อนนามสกุล ให้ตรวจใน File Explorer ก่อนเปิดไฟล์ไม่รู้จัก. อย่าเปลี่ยนนามสกุลเพื่อหวังแปลงไฟล์.",
      "task": [
        "ดูนามสกุลใน File Explorer ของไฟล์ฝึกเท่านั้น",
        "อธิบายว่าทำไมเปลี่ยนนามสกุลไม่ใช่การแปลงไฟล์"
      ]
    },
    {
      "id": "D002.02",
      "title": "Path",
      "core": "Absolute path ระบุเส้นทางตั้งแต่ราก เช่น `C:\\Users\\Example\\notes.txt` (ตัวอย่างเท่านั้น); relative path เริ่มจาก working directory เช่น `./notes.txt`. `.` หมายถึงตำแหน่งปัจจุบัน, `..` คือโฟลเดอร์แม่. เมื่อคำสั่งหาไฟล์ไม่พบ ตรวจตำแหน่งก่อนสรุปว่าไฟล์หาย. Windows และ Linux ใช้ path ต่างกันบางส่วน.",
      "task": [
        "ทำนาย path ของ note.txt เมื่ออยู่ใน root และ docs",
        "ตรวจผลจาก Lab 3 และอธิบายว่าเป็นไฟล์เดียวกัน"
      ]
    },
    {
      "id": "D002.03",
      "title": "Shell กับ Terminal",
      "core": "Terminal คือส่วนติดต่อสำหรับพิมพ์คำสั่ง; shell เช่น PowerShell หรือ Bash ตีความคำสั่ง. VS Code มี integrated terminal แต่คำสั่งทำงานใน shell ไม่ใช่ AI. คำสั่ง Linux เช่น `ls` กับ PowerShell `Get-ChildItem` ไม่ใช่ภาษาคำสั่งเดียวกัน แม้บางเครื่องมี alias. ให้ดูชื่อ shell ก่อน copy.",
      "task": [
        "เปิด PowerShell แบบปกติ ไม่ใช่ Administrator หรือ Python REPL",
        "บันทึกชื่อ shell และเวอร์ชันที่ตรวจได้"
      ]
    },
    {
      "id": "D002.04",
      "title": "คำสั่งอ่าน",
      "core": "`Get-Location` บอก working directory; `Get-ChildItem` แสดงรายการ; `Get-Content` อ่านเนื้อหา. ทั้งสามไม่แก้ไฟล์โดยปกติ. อ่านเฉพาะไฟล์ทดลอง ไม่อ่าน `.env`, token หรือ log ลับเพื่อส่ง AI. `-LiteralPath` ช่วยให้ path ถูกตีความตามตัวอักษร ไม่ขยาย wildcard.",
      "task": [
        "อ่านตำแหน่ง รายการไฟล์ และข้อความจาก Lab",
        "บันทึกคำสั่งและสิ่งที่อ่านได้"
      ]
    },
    {
      "id": "D002.05",
      "title": "คำสั่งสร้าง",
      "core": "`New-Item` สร้าง file/directory; `Set-Content` เขียนข้อมูลและอาจเขียนทับไฟล์. `Set-Location` เปลี่ยน working directory. ต้องรู้ path เป้าหมายก่อนใช้งาน. แบบฝึกใช้โฟลเดอร์ชื่อสุ่มแยกจากงานเดิมและตรวจว่าชื่อไม่ซ้ำก่อนสร้าง.",
      "task": [
        "สร้าง sandbox ใหม่และ note.txt ตาม Lab 1–2",
        "อธิบายจุดที่มีการเขียนไฟล์และเหตุผลที่ตรวจชื่อก่อน"
      ]
    },
    {
      "id": "D002.06",
      "title": "Permission และ Exit status",
      "core": "Permission จำกัดสิทธิ์อ่าน/เขียน/รัน. Access denied ไม่ใช่สัญญาณให้เปิด Administrator ทันที. ใน PowerShell `$?` แสดงว่างานล่าสุดสำเร็จตามกลไก shell หรือไม่; `$LASTEXITCODE` ใช้ดู exit code ของ native program ล่าสุด ไม่ใช่ผลทุก cmdlet. ผล 0 โดยทั่วไปคือสำเร็จตามนิยามโปรแกรม ไม่ได้ยืนยันว่าเนื้อหาถูกต้อง.",
      "task": [
        "ตรวจค่า $? ทันทีหลัง cmdlet อ่าน และอธิบายข้อจำกัดของ LASTEXITCODE",
        "ไม่ยกระดับสิทธิ์เมื่อ Access denied; ไม่สรุปความถูกต้องจาก exit code อย่างเดียว"
      ]
    },
    {
      "id": "D002.07",
      "title": "Command Safety",
      "core": "จำแนกคำสั่งเป็น read / create / modify / delete / network / privileged. หาก AI ให้สคริปต์ยาว ให้แยกคำสั่งอ่านก่อนและระบุไฟล์ที่เปลี่ยน; ไม่ใช้คำสั่งลบหรือดาวน์โหลดแล้วรันโดยไม่ตรวจ. หากตำแหน่งผิดหรือผลไม่ตรง expected ให้หยุด. ข้อผิดพลาดไม่ได้อนุญาตให้เปลี่ยนสิทธิ์หรือเขียนทับงานเดิม.",
      "task": [
        "จำแนกคำสั่งตามผลกระทบ read/create/modify/delete/network/privileged",
        "เขียนเหตุผลที่ต้องหยุดเมื่อไม่รู้ target; ไม่รันคำสั่งลบ"
      ]
    }
  ],
  "lab": [
    {
      "id": "L1",
      "title": "สร้าง sandbox ใหม่",
      "effect": "CREATE + เปลี่ยน working directory",
      "pre": "PowerShell ปกติในเครื่อง Windows; รันใน session เดียวกัน; ไม่ใช้ Administrator",
      "code": "$root = Join-Path $HOME ('btd-day002-' + [guid]::NewGuid().ToString('N'))\nif (Test-Path -LiteralPath $root) { throw 'Folder already exists' }\nNew-Item -ItemType Directory -Path $root -ErrorAction Stop\nSet-Location -LiteralPath $root -ErrorAction Stop\nGet-Location",
      "expected": "ได้โฟลเดอร์ใหม่ชื่อ btd-day002-… ภายใต้ HOME; จด path ที่ปิดชื่อบัญชีแล้ว",
      "stop": "หากสร้างไม่ได้หรือ path ไม่อยู่ใน HOME ให้หยุด ไม่รันช่วงถัดไป"
    },
    {
      "id": "L2",
      "title": "สร้างและอ่าน note.txt",
      "effect": "CREATE + WRITE + READ",
      "pre": "ใช้ PowerShell session เดิม; อยู่ที่ sandbox ใหม่จาก L1 เท่านั้น",
      "code": "if (-not $root -or (Get-Location).Path -ne $root -or -not (Test-Path -LiteralPath $root -PathType Container)) { throw 'Wrong sandbox; stop' }\nif (Test-Path -LiteralPath './docs') { throw 'docs exists; stop, do not overwrite' }\nNew-Item -ItemType Directory -Path './docs' -ErrorAction Stop\nif (Test-Path -LiteralPath './docs/note.txt') { throw 'File exists; stop' }\nSet-Content -LiteralPath './docs/note.txt' -Value 'Hello Baby to Dev' -Encoding utf8 -ErrorAction Stop\nGet-ChildItem -LiteralPath './docs' -ErrorAction Stop\nGet-Content -LiteralPath './docs/note.txt' -ErrorAction Stop",
      "expected": "พบ note.txt และอ่านข้อความ Hello Baby to Dev ได้",
      "stop": "ถ้ามี docs อยู่แล้ว หรือ path ผิด ให้หยุด; หากต้องทดลองใหม่ ให้สร้าง sandbox ใหม่ ไม่ลบไฟล์เดิม"
    },
    {
      "id": "L3",
      "title": "อ่านไฟล์เดียวกันจากสองตำแหน่ง",
      "effect": "READ + เปลี่ยน working directory",
      "pre": "อยู่ที่ root ของ sandbox เดิมและ L2 สำเร็จ",
      "code": "if (-not $root -or (Get-Location).Path -ne $root) { throw 'Wrong sandbox; stop' }\nSet-Location -LiteralPath './docs' -ErrorAction Stop\nGet-Location\nGet-Content -LiteralPath './note.txt' -ErrorAction Stop\nSet-Location -LiteralPath '..' -ErrorAction Stop\nGet-Content -LiteralPath './docs/note.txt' -ErrorAction Stop\n$?",
      "expected": "ข้อความทั้งสองครั้งตรงกัน; $? เป็นสถานะคำสั่งอ่านล่าสุด ไม่ใช่หลักฐานความถูกต้องทั้งหมด",
      "stop": "หากอ่านไม่ได้ ให้ตรวจ Get-Location / Get-ChildItem แบบอ่านอย่างเดียว; ห้ามเปลี่ยนสิทธิ์"
    }
  ],
  "questions": [
    "Q1: สร้าง second.txt ใน docs ด้วยข้อความของตนเอง แล้วอ่านจากโฟลเดอร์แม่ (ไม่เขียนทับไฟล์เดิม)",
    "Q2: อธิบายความต่างระหว่าง Get-Content กับ Set-Content",
    "Q3: หาก AI ให้ Remove-Item แบบ recursive ที่ไม่ทราบขอบเขต จะทำอย่างไร? ไม่ต้องรันคำสั่งลบ"
  ],
  "assessment": "# D002 — Assessment | D002-LDQS11-A\n\nทำเองก่อนเปิด Answer Key ที่มี ID ตรงกัน. Pilot 80/100 เป็นเกณฑ์เสริมของชุดนี้ ไม่ใช่คะแนนข้อสอบ Reference เดิมหรือ G01; ต้องมี mandatory และ safety ตามแม่บทด้วย. ไม่มีผลจริง = NOT ASSESSED.\n\n## A. ความรู้ (20 คะแนน)\n\n**1. [D002.01] เปลี่ยนนามสกุล .exe เป็น .pdf ทำให้ปลอดภัยหรือไม่**\n\nA) นามสกุลใหม่เปลี่ยนรูปแบบไบต์ในไฟล์\n\nB) หาก Windows แสดงไอคอน PDF ถือว่าเปิดได้อย่างปลอดภัย\n\nC) ไม่รับรองชนิดหรือความปลอดภัย\n\n\n**2. [D002.02] จาก parent ต้องอ่านไฟล์ note.txt ใน docs ใช้ path ใด**\n\nA) ./note.txt\n\nB) ./docs/note.txt\n\nC) ../docs/note.txt\n\n\n**3. [D002.03] Shell มีหน้าที่อะไร**\n\nA) ตีความคำสั่ง\n\nB) เป็นตัวแสดงผลและปุ่มรับข้อมูลของ Terminal เท่านั้น\n\nC) ทำหน้าที่เก็บคำสั่งลงไฟล์โดยไม่ประมวลผล\n\n\n**4. [D002.04] Get-Content -LiteralPath ใช้เพื่ออะไร**\n\nA) อ่าน path โดยขยาย wildcard ตามที่ตรงกัน\n\nB) อ่าน path ตามตัวอักษร\n\nC) สร้างไฟล์ข้อความใหม่ตาม path\n\n\n**5. [D002.05] ก่อนใช้ Set-Content กับไฟล์ใหม่ควรตรวจอะไร**\n\nA) ตำแหน่งและไฟล์เป้าหมายไม่ชน\n\nB) ตรวจเฉพาะว่าส่วนขยายเป็น .txt\n\nC) ตรวจเพียงว่า PowerShell เปิดอยู่\n\n\n**6. [D002.06] native program ยังไม่ถูกเรียก แต่ LASTEXITCODE เป็น 0 ยืนยันได้ไหม**\n\nA) ได้เพราะค่า 0 หมายถึงคำสั่งล่าสุดทุกชนิดผ่าน\n\nB) ได้ถ้า Test-Path คืน True\n\nC) ไม่ได้ อาจเป็นค่าค้าง\n\n\n**7. [D002.07] AI ให้คำสั่ง recursive delete ที่ไม่เข้าใจ ควรทำอะไร**\n\nA) รันในโฟลเดอร์ปัจจุบันถ้าเห็นชื่อไฟล์ที่คุ้นเคย\n\nB) เพิ่ม -WhatIf แล้วถือว่าการลบจริงได้รับอนุญาต\n\nC) หยุดและขอขอบเขต/ผลกระทบ/หลักฐานอ่านอย่างเดียว\n\n\n## B. อธิบายด้วยตนเอง (20)\nอธิบายสองแนวคิดแกนหลักด้วยภาษาของตนเอง และยกตัวอย่างเชื่อม Thai Legal แบบไม่อ้างสถานะจริง.\n\n## C. ลงมือปฏิบัติ (30)\nภารกิจจริง: GUID sandbox ถูกขอบเขต (10); อ่านไฟล์จากสองตำแหน่ง (10); second.txt และผลอ่านจริง (10). ใช้หลักฐานจริงเท่านั้น; หมวด D ประเมินเหตุผล ไม่ให้คะแนนผลปฏิบัติซ้ำ.\n\n## D. วิเคราะห์และแก้ปัญหา (20)\n(Q1) สร้างไฟล์ `second.txt` ใน docs ด้วยข้อความของตนเอง แล้วอ่านจากโฟลเดอร์แม่. (Q2) อธิบายความต่างระหว่าง `Get-Content` กับ `Set-Content`. (Q3) เมื่อ AI ให้ `Remove-Item` พร้อมตัวเลือก recursive คุณจะทำอย่างไร? ไม่ต้องรันคำสั่งลบใด ๆ.\n\n## E. Evidence & Handoff (10)\nบันทึก environment, expected/actual, stop condition, ข้อจำกัดและงานถัดไป. ไม่มีข้อมูลลับ.\n\n## บันทึกคะแนน\nA: [ ] /20; B: [ ] /20; C: [ ] /30; D: [ ] /20; E: [ ] /10. Mandatory: NOT ASSESSED. ผลรวม NOT ASSESSED.",
  "assessmentId": "D002-LDQS11-A",
  "references": [
    [
      "Microsoft Get-Location",
      "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/get-location"
    ],
    [
      "Microsoft Get-Content",
      "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/get-content"
    ],
    [
      "Microsoft Set-Content",
      "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/set-content"
    ],
    [
      "Microsoft Automatic Variables",
      "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_automatic_variables"
    ]
  ]
};
