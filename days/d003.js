window.BTD_DAY = {
  "day": "D003",
  "title": "VS Code & Runtime",
  "revision": "Web R1 / Curriculum V1.2 R2",
  "prereq": "ต่อจาก D002: ใช้ VS Code, PowerShell และ Python หรือ Node.js อย่างน้อยหนึ่งตัวที่ทำงานได้",
  "goal": "เปิด workspace ถูกต้อง ตรวจ runtime และรัน Hello ก่อน/หลังแก้ข้อความ รวมถึงโจทย์สองบรรทัด",
  "labNav": "Live Lab · VS Code & Runtime",
  "labNotice": "เว็บไม่ได้รันโปรแกรมบน Windows ให้คุณ เปิด VS Code ใน workspace ฝึกที่สร้างใหม่ ตรวจ Terminal เป็น PowerShell; รันทีละช่วงและจดผลจริง",
  "commandLabel": "Inventory / runtime ที่เลือก / คำสั่งที่รันจริงและผลกระทบ",
  "referenceNote": "ตัวอย่างเพิ่มการตรวจ workspace และ runtime; ไม่ต้องติดตั้ง Docker/Supabase หรือสร้าง venv เพื่อผ่าน D003; ไม่ได้ตรวจ URL สดซ้ำในรอบนี้",
  "lessons": [
    {
      "id": "D003.01",
      "title": "VS Code Workspace",
      "core": "Workspace คือบริบทโฟลเดอร์/โปรเจกต์ที่เปิดใน VS Code. Explorer แสดงไฟล์ของโฟลเดอร์; editor แก้เนื้อหา; terminal อาจอยู่คนละตำแหน่งถ้าเปลี่ยน directory. ก่อนรันตรวจ `Get-Location`. เปิดเฉพาะโฟลเดอร์ที่ตนไว้ใจ; ไม่อนุญาต workspace trust ให้ไฟล์ไม่รู้ที่มา.",
      "type": "CORE",
      "task": [
        "สร้าง workspace แยกตาม Lab 1 เปิด File → Open Folder ใน VS Code",
        "เปิด Terminal → New Terminal ตรวจ Get-Location เทียบกับ Explorer"
      ]
    },
    {
      "id": "D003.02",
      "title": "Editor, Extension, Terminal",
      "core": "Editor ช่วยเขียนไฟล์; extension เพิ่มความสามารถ เช่น syntax highlighting หรือ debugger; terminal เรียกคำสั่งจริง. AI extension เป็นเพียง extension ประเภทหนึ่ง ไม่ใช่ส่วนที่จำเป็นสำหรับรัน Python. ติดตั้ง extension จากผู้เผยแพร่ที่ตรวจสอบได้เท่านั้นและเท่าที่ต้องใช้.",
      "type": "CORE",
      "task": [
        "เปิด hello.py หรือ hello.js ใน editor แล้วระบุส่วนที่เป็น Explorer, Editor และ Terminal",
        "ตรวจว่า extension ไม่ใช่ runtime; ไม่ต้องติดตั้ง AI extension"
      ]
    },
    {
      "id": "D003.03",
      "title": "Runtime",
      "core": "Runtime คือสภาพแวดล้อมที่ประมวลผลโปรแกรม. Node.js รัน JavaScript นอก browser; Python interpreter รันไฟล์ `.py`. VS Code ไม่ได้ติดตั้ง runtime ทุกภาษามาให้โดยอัตโนมัติ. การเปิดไฟล์ได้ไม่ได้แปลว่ารันได้. หาก `python` ใช้ไม่ได้ อาจลอง `py --version` หากมี Python Launcher.",
      "type": "CORE",
      "task": [
        "ตรวจ runtime ตาม Lab 2 เลือก Python หรือ Node.js ที่เรียกได้จริง",
        "บันทึกชื่อ รุ่น และวิธีเรียก; ถ้าไม่มีทั้งสองให้ BLOCKED"
      ]
    },
    {
      "id": "D003.04",
      "title": "Dependency",
      "core": "Dependency คือเครื่องมือหรือ library ที่โปรแกรมต้องพึ่ง. npm จัดการ package ในระบบ Node.js; pip จัดการ Python package; venv สร้างสภาพแวดล้อม Python แยก dependency ต่อโครงการ. วันนี้ยังไม่ต้องลง library ภายนอก; การติดตั้ง package ต้องตรวจชื่อ แหล่งที่มา รุ่น และความจำเป็น. `python -m pip` ช่วยเรียก pip ของ interpreter ที่เลือก.",
      "type": "CORE",
      "task": [
        "ระบุความต่าง npm, pip, venv และ interpreter ที่สัมพันธ์กัน",
        "ยังไม่ติดตั้ง package; venv เป็นตัวเลือกเสริมเท่านั้น"
      ]
    },
    {
      "id": "D003.05",
      "title": "PATH และ version",
      "core": "PATH เป็นรายการตำแหน่งที่ shell ค้นหา executable. `Get-Command python` แสดงคำสั่งที่พบ; `python --version` บอกรุ่นที่ถูกเรียกจริง. ถ้า command not found อาจยังไม่ได้ติดตั้งหรือ PATH ไม่ชี้ไปยัง runtime. ไม่จำเป็นต้องส่ง PATH ทั้งหมดให้ AI เพราะอาจเปิดเผยชื่อผู้ใช้หรือโครงสร้างเครื่อง.",
      "type": "CORE",
      "task": [
        "ตรวจชื่อคำสั่งและรุ่นด้วย Get-Command และ --version",
        "ไม่ส่ง PATH ทั้งหมดหรือเปลี่ยน PATH/สิทธิ์; บันทึก MISSING หากไม่พบ"
      ]
    },
    {
      "id": "D003.06",
      "title": "Hello program",
      "core": "โปรแกรมเล็กที่สุดใช้ยืนยันว่าไฟล์ โปรแกรมรัน และการแสดงผลเชื่อมกันได้. `print` ใน Python ส่งข้อความไปยัง output; `console.log` ใน JavaScript ทำหน้าที่คล้ายกันเมื่อรันด้วย Node.js. ผล Hello ไม่ยืนยันว่า dependency ของ WebApp หรือ Docker ทำงานแล้ว.",
      "type": "CORE",
      "task": [
        "สร้างไฟล์ Hello จากตัวอย่างใน Lab 3 รันจริง แก้ข้อความและ Save แล้วรันซ้ำ",
        "เก็บผลก่อน/หลังพร้อม exit code; ทำโจทย์สองบรรทัดเอง"
      ]
    },
    {
      "id": "D003.07",
      "title": "Infrastructure preview",
      "core": "Docker ใช้รันบริการใน container; WSL 2 อาจเป็นส่วนของสภาพแวดล้อม Docker บน Windows; Supabase ให้บริการฐานข้อมูลและ backend. วันนี้ดูภาพรวมเท่านั้น ไม่ต้อง start/stop container หรือสร้าง cloud project. การเปิด Dashboard ได้ไม่ยืนยันฐานข้อมูลเชื่อมแล้ว.",
      "type": "EXTENSION",
      "task": [
        "อ่านภาพรวม Docker, WSL, Supabase; ถ้ามี dashboard เปิดอยู่แล้วอาจสังเกตเท่านั้น",
        "ไม่ต้องติดตั้ง สร้าง project หรือ start/stop container; ไม่บังคับส่งหลักฐานภาคปฏิบัติเสริม"
      ]
    }
  ],
  "lab": [
    {
      "id": "L1",
      "title": "สร้าง Workspace ใหม่และเปิด VS Code",
      "effect": "CREATE + เปลี่ยน working directory",
      "pre": "ใช้ PowerShell ปกติใน Windows; สร้างโฟลเดอร์ใหม่เท่านั้น; ไม่ใช้ repo งานจริง",
      "code": "$root = Join-Path $HOME ('btd-day003-' + [guid]::NewGuid().ToString('N'))\nif (Test-Path -LiteralPath $root) { throw 'Folder already exists' }\nNew-Item -ItemType Directory -Path $root -ErrorAction Stop\nSet-Location -LiteralPath $root -ErrorAction Stop\nGet-Location",
      "expected": "โฟลเดอร์ใหม่ btd-day003-…; เปิด VS Code → File → Open Folder เลือกโฟลเดอร์นี้ด้วยตนเอง แล้วเปิด Terminal ใหม่; ตรวจ Get-Location เทียบตำแหน่งเดิม",
      "stop": "ถ้า path ไม่ตรง หยุด ไม่เปิด/แก้ repo จริง ไม่เปลี่ยนสิทธิ์"
    },
    {
      "id": "L2",
      "title": "ตรวจเครื่องมือและเวอร์ชัน",
      "effect": "READ / เรียกโปรแกรมเพื่ออ่าน version เท่านั้น",
      "pre": "Terminal ของ VS Code ใช้ PowerShell ปกติ; ตรวจ Get-Location ก่อน; รันแต่ละรายการแล้วอ่านผล",
      "code": "Get-Location\nGet-ChildItem\n$PSVersionTable.PSVersion\nforeach ($name in @('node','npm','python','py','git')) {\n  if (Get-Command $name -ErrorAction SilentlyContinue) {\n    Write-Output \"CHECK $name\"\n    & $name --version\n    Write-Output \"Exit status: $LASTEXITCODE\"\n  } else {\n    Write-Output \"$name MISSING\"\n  }\n}",
      "expected": "มีรุ่นหรือ MISSING ของแต่ละเครื่องมือ; ถ้า python หรือ py เรียกได้จริง อาจตรวจ python -m pip --version หรือ py -m pip --version เพิ่ม; npm/pip ไม่จำเป็นสำหรับ Hello",
      "stop": "ถ้า command ถูกบล็อก เช่น npm.ps1 ให้จดข้อความจริง ไม่เปลี่ยน Execution Policy; ถ้าไม่มี runtime ที่ใช้งานได้ให้ BLOCKED"
    },
    {
      "id": "L3",
      "title": "รัน Hello ก่อนและหลังแก้ไข",
      "effect": "READ / RUN โปรแกรมตัวอย่างใน workspace ฝึก; ผู้เรียนสร้างและแก้ไฟล์เอง",
      "pre": "สร้าง hello.py หรือ hello.js ด้วย VS Code ใน workspace ใหม่จาก L1 เท่านั้น (ถ้าชื่อซ้ำให้หยุด); เลือก runtime ที่ใช้ได้จริงจาก L2; บันทึกไฟล์ก่อนรัน",
      "examples": [
        {
          "name": "hello.py",
          "code": "print(\"Hello Baby to Dev\")\n"
        },
        {
          "name": "hello.js",
          "code": "console.log(\"Hello Baby to Dev\");\n"
        }
      ],
      "code": "# เลือกหนึ่งรายการเท่านั้น: node, python หรือ py\n$runtime = 'node'\n$folder = (Get-Location).Path\nif ((Split-Path -Parent $folder) -ne $HOME -or (Split-Path -Leaf $folder) -notmatch '^btd-day003-[0-9a-f]{32}$') { throw 'Wrong workspace; stop' }\nif ($runtime -notin @('node','python','py')) { throw 'Invalid runtime' }\nif (-not (Get-Command $runtime -ErrorAction SilentlyContinue)) { throw 'Runtime missing' }\n$file = if ($runtime -eq 'node') { './hello.js' } else { './hello.py' }\nif (-not (Test-Path -LiteralPath $file -PathType Leaf)) { throw 'Save the correct file first' }\n& $runtime $file\n$exit = $LASTEXITCODE\nWrite-Output \"Exit status: $exit\"",
      "expected": "ครั้งแรก Hello Baby to Dev; จากนั้นแก้ข้อความเป็น My first program ใน VS Code แล้ว Save และรันซ้ำด้วย runtime เดิม; เก็บ output และ exit status ทั้งสองครั้ง; exit 0 ไม่แทนผลข้อความที่ถูกต้อง",
      "stop": "หาก command not found, syntax error, path ผิด หรือข้อความไม่ตรง ให้หยุด ตรวจชื่อไฟล์ ตำแหน่ง และการ Save; ไม่แก้ PATH หรือ install ทุกอย่างใหม่"
    }
  ],
  "questions": [
    "Q1: เปลี่ยนข้อความ hello เป็นสองบรรทัดด้วย print หรือ console.log สองครั้ง แล้วรันและบันทึกผลจริง",
    "Q2: อธิบายว่าทำไม VS Code เปิด .py ได้แม้ Python ยังไม่ติดตั้ง",
    "Q3: หาก node --version ไม่พบ แต่ Python ทำงานได้ ต้องทำอย่างไรโดยไม่ติดตั้งทุกอย่างใหม่?"
  ],
  "assessment": "# D003 — Assessment | D003-LDQS11-A\n\nทำเองก่อนเปิด Answer Key ที่มี ID ตรงกัน. Pilot 80/100 เป็นเกณฑ์เสริมของชุดนี้ ไม่ใช่คะแนนข้อสอบ Reference เดิมหรือ G01; ต้องมี mandatory และ safety ตามแม่บทด้วย. ไม่มีผลจริง = NOT ASSESSED.\n\n## A. ความรู้ (20 คะแนน)\n\n**1. [D003.01] เปิดไฟล์ใน Editor ทำให้ Terminal ย้ายตำแหน่งเสมอไหม**\n\nA) ไม่ ต้องตรวจ Get-Location\n\nB) ย้ายไปโฟลเดอร์ของไฟล์ล่าสุดเสมอ\n\nC) ย้ายไป root ของ project ทุกครั้ง\n\n\n**2. [D003.02] Python Extension ทำให้มี interpreter เสมอไหม**\n\nA) มี interpreter เสมอเมื่อ Extension แสดงสถานะ Enabled\n\nB) มี interpreter เมื่อไฟล์มีนามสกุล .py\n\nC) ไม่ ต้องตรวจ Runtime แยก\n\n\n**3. [D003.03] Node.js คืออะไร**\n\nA) ตัวแปล JavaScript ที่ใช้ได้เฉพาะใน Browser\n\nB) Runtime สำหรับ JavaScript นอก browser\n\nC) package manager ของ JavaScript ที่ไม่รันโค้ด\n\n\n**4. [D003.04] venv มีหน้าที่ใด**\n\nA) แยก Python package ตาม environment\n\nB) แยกสิทธิ์ filesystem ของ Python ให้เป็น security boundary\n\nC) เปลี่ยน Python เวอร์ชันระบบทุกครั้งที่ activate\n\n\n**5. [D003.05] คำสั่ง python ไม่พบ ควรเริ่มตรวจอะไร**\n\nA) ติดตั้ง Python ใหม่ก่อนตรวจ command discovery\n\nB) เปลี่ยน PATH ของ Machine ก่อนตรวจ executable\n\nC) Get-Command และช่องทาง py ตามเงื่อนไข\n\n\n**6. [D003.06] Exit 0 แต่ Hello ไม่ตรงข้อความที่กำหนด แปลว่าอะไร**\n\nA) ผ่าน functional criteria เพราะ runtime exit 0\n\nB) รันได้แต่ยังไม่ผ่าน functional criteria\n\nC) สรุปว่า interpreter เสียแม้โปรแกรมทำงานจบ\n\n\n**7. [D003.07] Container Running รับรองว่า DB query สำเร็จไหม**\n\nA) ไม่ ต้องตรวจการเชื่อมต่อและ query\n\nB) รับรอง DB query เมื่อ Container มีสถานะ Running\n\nC) รับรองเมื่อเปิด Docker Dashboard ได้\n\n\n## B. อธิบายด้วยตนเอง (20)\nอธิบายสองแนวคิดแกนหลักด้วยภาษาของตนเอง และยกตัวอย่างเชื่อม Thai Legal แบบไม่อ้างสถานะจริง.\n\n## C. ลงมือปฏิบัติ (30)\nภารกิจจริง: workspace/CWD/inventory จริง (10); Hello ก่อนและหลังแก้พร้อม exit (10); สองบรรทัดและอธิบาย output (10). ใช้หลักฐานจริงเท่านั้น; หมวด D ประเมินเหตุผล ไม่ให้คะแนนผลปฏิบัติซ้ำ.\n\n## D. วิเคราะห์และแก้ปัญหา (20)\n(Q1) เปลี่ยนข้อความ hello เป็นสองบรรทัดด้วย print หรือ console.log สองครั้ง. (Q2) อธิบายว่าทำไม VS Code เปิด `.py` ได้แม้ Python ยังไม่ติดตั้ง. (Q3) หาก `node --version` ไม่พบ แต่ Python ทำงานได้ ต้องทำอย่างไรโดยไม่ติดตั้งทุกอย่างใหม่? จดผลและคำอธิบาย.\n\n## E. Evidence & Handoff (10)\nบันทึก environment, expected/actual, stop condition, ข้อจำกัดและงานถัดไป. ไม่มีข้อมูลลับ.\n\n## บันทึกคะแนน\nA: [ ] /20; B: [ ] /20; C: [ ] /30; D: [ ] /20; E: [ ] /10. Mandatory: NOT ASSESSED. ผลรวม NOT ASSESSED.",
  "assessmentId": "D003-LDQS11-A",
  "references": [
    [
      "VS Code tutorial",
      "https://code.visualstudio.com/docs/editing/getting-started/editor-tutorial"
    ],
    [
      "Integrated terminal",
      "https://code.visualstudio.com/docs/terminal/getting-started"
    ],
    [
      "Python in VS Code",
      "https://code.visualstudio.com/docs/python/python-tutorial"
    ],
    [
      "Python venv",
      "https://docs.python.org/3/library/venv.html"
    ],
    [
      "Node.js",
      "https://nodejs.org/en/learn/getting-started/introduction-to-nodejs"
    ],
    [
      "Docker",
      "https://docs.docker.com/get-started/"
    ],
    [
      "Supabase",
      "https://supabase.com/docs"
    ]
  ]
};
