window.BTD_DAY = {
  "day": "D005",
  "title": "Git, GitHub & First Handoff",
  "revision": "Web R1 / Curriculum V1.2 R2",
  "prereq": "ต่อจาก D004: Git, GitHub account ที่มีสิทธิ์, มือถือและคอม; ไม่มีสิทธิ์หรืออุปกรณ์ให้ฝึก local แล้วบันทึก cross-device BLOCKED",
  "goal": "ส่งงานจากมือถือผ่าน Private Learning Repository ไปคอมและกลับมือถือจริง พร้อม branch, SHA และไฟล์ที่ตรงกัน",
  "labNav": "Live Lab · Git & GitHub",
  "labNotice": "EXTERNAL REAL: ใช้ GitHub Web Editor และ PowerShell จริง; ต้องเป็น Private Learning Repository ที่ได้รับอนุญาตเท่านั้น. ห้ามใช้ repo หลักหรือข้อมูลลับ. ระบบนี้ไม่ push แทนผู้เรียน",
  "commandLabel": "สรุป handoff: branch / SHA มือถือ → คอม → มือถือ / ไฟล์ที่ตรวจ / actual / blocker / next action (ไม่ใส่ URL ที่มี credential)",
  "referenceNote": "คำสั่งเพิ่ม guard ตรวจ workspace/origin/branch/dirty/stage และยืนยันก่อน push/pull; ผล CI ใช้ local remote แยก ไม่ใช่ GitHub หรืออุปกรณ์ผู้เรียนจริง",
  "assessmentTitle": "เกณฑ์ตรวจรับจากแม่บท — ไม่ใช่ข้อสอบ LDQS เต็มวัน",
  "assessmentNotice": "ทำ Q1–Q3 และส่งหลักฐานตาม DAY-005.md; ไม่พบแบบประเมิน LDQS เต็มวันฉบับเดิม จึงไม่สร้างคะแนนหรืออ้างว่าเป็นชุดเดิม",
  "assessmentFieldLabel": "หลักฐานมือถือและคอม: SHA ทั้งสองทิศทาง ไฟล์ Branch และผล readback จริง",
  "sourceLabel": "DAY-005 ใน Baby_to_Dev_V1.2_R2_Week01_Lessons.md",
  "assessmentId": "D005-CANONICAL-Q1-Q3 (local label)",
  "assessment": "เกณฑ์แม่บท §8: แสดง commit มือถือ, commit คอม และการอ่านกลับทั้งสองอุปกรณ์จริง มี SHA และไฟล์ตรงขอบเขต. ถ้าขาดสิทธิ์หรืออุปกรณ์ cross-device NOT VERIFIED. บันทึก next D006; ไม่มีคะแนนอัตโนมัติ.",
  "lessons": [
    {
      "id": "D005.01",
      "title": "Git กับ GitHub",
      "core": "Git คือระบบจัดการเวอร์ชันที่ทำงานบนเครื่อง; GitHub คือบริการ hosting repository และ collaboration. Commit ใน local ไม่ได้ขึ้น GitHub จน push สำเร็จ. GitHub ไม่สำรอง PostgreSQL, Docker volumes หรือไฟล์ที่ไม่ได้ commit โดยอัตโนมัติ.",
      "type": "CORE",
      "task": [
        "อธิบายว่าไฟล์บนเครื่องและไฟล์ที่ GitHub ต่างกันเมื่อยังไม่ได้ push",
        "ตรวจ SHA local กับหน้า commit บน GitHub"
      ]
    },
    {
      "id": "D005.02",
      "title": "Repository และ Clone",
      "core": "Repository เก็บไฟล์ที่ถูกติดตามและประวัติ. Clone สร้าง local copy ของ repository ที่ได้รับสิทธิ์. Private จำกัดการเข้าถึงตามสิทธิ์ แต่ไม่ควรเก็บ secret แม้เป็น private. สร้าง repository สำหรับการเรียนโดยเฉพาะ ไม่ clone หรือแก้ Thai Legal ใน Lab.",
      "type": "CORE",
      "task": [
        "สร้างหรือเลือก Private Learning Repository ที่ได้รับอนุญาต แยกจากงานจริง",
        "ใช้ Lab 1–2 และตรวจว่า clone ถูก repo"
      ]
    },
    {
      "id": "D005.03",
      "title": "Working tree, Stage, Commit",
      "core": "Working tree คือไฟล์ปัจจุบัน; staging area คือชุดเปลี่ยนแปลงที่จะ commit; commit บันทึก snapshot ของสิ่งที่ stage. แก้ไฟล์แล้วไม่ได้แปลว่า commit แล้ว. ใช้ `git add ชื่อไฟล์` แทน `git add .` เมื่อมีไฟล์ที่ไม่เกี่ยวข้อง. Commit message สื่อว่าทำอะไร.",
      "type": "CORE",
      "task": [
        "แก้ไฟล์ฝึกหนึ่งไฟล์ ตรวจ status แล้ว stage เฉพาะไฟล์นั้น",
        "อ่าน staged diff ก่อน commit; ไม่ใช้ git add ."
      ]
    },
    {
      "id": "D005.04",
      "title": "Status, Diff, Log, SHA",
      "core": "`git status --short` แสดงไฟล์เปลี่ยน; `git diff` ดูการเปลี่ยนที่ยังไม่ stage; `git diff --cached` ดูที่ stage; `git log -1 --oneline` สรุป commit; `git rev-parse HEAD` แสดงรหัส commit ปัจจุบัน. SHA ใช้ระบุ commit ไม่ยืนยันว่าโปรแกรมถูกต้อง.",
      "type": "CORE",
      "task": [
        "บันทึก git status, git diff, git diff --cached, git log -1 และ SHA",
        "อธิบายว่า SHA ระบุ commit ไม่ใช่ผลการทดสอบ"
      ]
    },
    {
      "id": "D005.05",
      "title": "Branch และ Remote",
      "core": "Branch คือชื่อที่ชี้ไปยังแนวประวัติ commit; ใช้แยกงานทดลอง. Remote คือที่เก็บปลายทางที่ Git รู้จัก เช่น `origin`. ตรวจชื่อ branch และ remote ก่อน push. `git remote -v` อาจแสดง URL ที่ไม่ควรส่ง AI หากมี credential ฝังอยู่.",
      "type": "CORE",
      "task": [
        "สร้าง branch learning/week01 ใน clone ใหม่ และตรวจ origin",
        "หากชื่อ branch ซ้ำให้หยุดและเลือกชื่อใหม่ก่อนรันต่อ"
      ]
    },
    {
      "id": "D005.06",
      "title": "Fetch, Pull, Push",
      "core": "Fetch รับข้อมูลและ refs จาก remote โดยไม่รวมเข้ากับ working branch โดยตรง; pull รับแล้วรวมตามการตั้งค่า; push ส่ง commit ขึ้น remote. `git pull --ff-only` ยอมให้เดินหน้าตรง ๆ เท่านั้น ถ้าประวัติแยกกันจะหยุด. ก่อน pull ตรวจ working tree สะอาดและ branch ถูกต้อง. ไม่ใช้ force push หรือ reset hard ใน Lab.",
      "type": "CORE",
      "task": [
        "ตรวจ working tree สะอาดก่อน fetch/pull; ใช้ --ff-only",
        "หาก push ถูกปฏิเสธหรือ diverged ให้หยุด ไม่ force push"
      ]
    },
    {
      "id": "D005.07",
      "title": "Cross-device",
      "core": "มือถือแก้ไฟล์ผ่าน GitHub web editor ได้ตามสิทธิ์; คอม clone/fetch/pull แล้วแก้ commit push; มือถือเปิด branch และตรวจ SHA ล่าสุด. github.dev ช่วยแก้ไฟล์ผ่าน browser แต่ไม่มี terminal runtime แบบ Codespaces. AI Browser ที่อ่าน repo ได้ไม่จำเป็นต้อง push ได้; ถ้าไม่มี connector ให้ส่ง Handoff เฉพาะข้อมูลที่อนุญาต.",
      "type": "LAB",
      "task": [
        "ทำมือถือ → GitHub → คอม → GitHub → มือถือ และแก้กลับบนมือถือ",
        "บันทึก SHA กับไฟล์ทั้งสองอุปกรณ์; หากทำไม่ได้ให้ BLOCKED"
      ]
    },
    {
      "id": "D005.08",
      "title": "สิทธิ์และข้อมูลลับ",
      "core": "ห้าม commit password, token, `.env`, raw data ที่จำกัดสิทธิ์ และไฟล์ส่วนตัว. `.gitignore` ช่วยป้องกันไฟล์ที่ยังไม่ tracked แต่ไม่ลบ secret จากประวัติที่ commit ไปแล้ว. หากพบ credential หลุด ให้หยุดและรายงานเพื่อ revoke/rotate ตามสิทธิ์ ไม่พยายามซ่อนด้วย commit ลบอย่างเดียว.",
      "type": "CORE",
      "task": [
        "ตรวจ staged diff ไม่มีข้อมูลลับ; ใช้ .gitignore สำหรับไฟล์ยังไม่ tracked",
        "หาก secret หลุดให้หยุดและรายงานเพื่อ revoke/rotate ตามสิทธิ์"
      ]
    }
  ],
  "lab": [
    {
      "id": "L1",
      "title": "มือถือ — สร้าง Private Learning Repository",
      "effect": "CREATE / COMMIT เฉพาะ repo ฝึกที่อนุญาต",
      "pre": "มี GitHub account ที่ได้รับสิทธิ์; ถ้าไม่มีสิทธิ์สร้าง repo ให้ทำ local practice และบันทึก cross-device BLOCKED",
      "codeLabel": "คัดลอกขั้นตอน",
      "code": "GitHub → New repository → baby-to-dev-learning (หรือชื่อ repo ฝึกที่ได้รับอนุญาต) → Private → Add README → Create\nตรวจ Visibility: Private และ owner/repo ให้ถูกต้อง\nสร้าง mobile-note.md ด้วย Web Editor ใส่ข้อความฝึกที่ไม่ลับ → Commit\nจด branch และ SHA จากหน้า commit; คัดลอก HTTPS clone URL จาก Code โดยไม่มี token",
      "expected": "Private repo สำหรับการเรียน มี mobile-note.md และ commit SHA จากมือถือจริง",
      "stop": "ไม่แก้ baby-to-dev หรือ Thai Legal; หากไม่มี editor หรือสิทธิ์ ให้บันทึก BLOCKED; ไม่สร้างบัญชีหรือซื้อบริการ"
    },
    {
      "id": "L2",
      "title": "คอม — Clone และตรวจขอบเขต",
      "effect": "NETWORK READ / CREATE โฟลเดอร์ใหม่",
      "pre": "PowerShell ปกติ; มี Git และ HTTPS URL ที่คัดลอกจาก repo ฝึก Private ของตนเอง; ใช้บัญชีที่ได้รับอนุญาต; ไม่ใช้ token ใน URL",
      "code": "$url = 'PASTE_YOUR_PRIVATE_REPOSITORY_HTTPS_URL_HERE'\nif ($url -notmatch '^https://github\\.com/[A-Za-z0-9-]+/[A-Za-z0-9_.-]+\\.git$') { throw 'Use clean HTTPS clone URL ending .git' }\nif ($url -match '/(WebApp-Thai-Legal|baby-to-dev|ThaiLegal-Phase2-Private)\\.git$') { throw 'Production/course repository denied' }\n$root = Join-Path $HOME ('btd-day005-' + [guid]::NewGuid().ToString('N'))\nif (Test-Path -LiteralPath $root) { throw 'Folder exists' }\ngit clone -- $url $root\nif ($LASTEXITCODE -ne 0) { throw 'Clone failed; stop' }\nSet-Location -LiteralPath $root -ErrorAction Stop\ngit status --short\ngit branch --show-current\ngit rev-parse HEAD\nGet-Content -LiteralPath './mobile-note.md' -ErrorAction Stop",
      "expected": "อ่าน mobile-note.md ได้ และ HEAD ตรงกับ commit มือถือ หรืออธิบาย commit ใหม่กว่าได้",
      "stop": "หาก clone หรือ authentication ล้มเหลวให้หยุด; ไม่ส่ง credential; ตรวจ repo กับหน้า GitHub อีกครั้งก่อนทำต่อ"
    },
    {
      "id": "L3",
      "title": "สร้าง branch และ Stage ไฟล์เดียว",
      "effect": "CREATE BRANCH / WRITE / STAGE",
      "pre": "ใช้ PowerShell session เดิมจาก L2; ตรวจว่า origin เป็น private learning repo จริงและ SHA จากมือถือถูกต้อง; ใช้ branch learning/week01 ที่ยังไม่มี",
      "code": "function Assert-LearningRepo {\n  if (-not $root -or (Get-Location).Path -ne $root) { throw 'Wrong workspace' }\n  $actualOrigin = git remote get-url origin\n  if ($LASTEXITCODE -ne 0 -or $actualOrigin -ne $url) { throw 'Wrong origin' }\n}\nAssert-LearningRepo\n$dirty = git status --porcelain\nif ($LASTEXITCODE -ne 0 -or $dirty) { throw 'Working tree not clean' }\nif (Test-Path -LiteralPath './computer-note.md') { throw 'File exists; stop' }\ngit switch -c learning/week01\nif ($LASTEXITCODE -ne 0) { throw 'Branch creation failed' }\nSet-Content -LiteralPath './computer-note.md' -Value 'Edited on computer in Week 1' -Encoding utf8 -ErrorAction Stop\ngit status --short\ngit add -- computer-note.md\nif ($LASTEXITCODE -ne 0) { throw 'Stage failed' }\ngit diff --cached -- computer-note.md\ngit diff --cached --name-only",
      "expected": "มี computer-note.md เพียงไฟล์เดียวใน staged diff; ตรวจข้อความจริงด้วยตนเองก่อน L4",
      "stop": "หาก branch ซ้ำ หรือมีไฟล์อื่นอยู่ใน stage ให้หยุด ไม่เขียนทับ ไม่ reset hard"
    },
    {
      "id": "L4",
      "title": "Commit และ Push เฉพาะ branch ฝึก",
      "effect": "LOCAL COMMIT / NETWORK WRITE",
      "pre": "session เดิมจาก L3; อ่าน staged diff แล้ว ไม่มี secret; มีสิทธิ์ push ไปยัง Private Learning Repository เท่านั้น",
      "code": "Assert-LearningRepo\n$branch = git branch --show-current\nif ($LASTEXITCODE -ne 0 -or $branch -ne 'learning/week01') { throw 'Wrong branch' }\n$staged = @(git diff --cached --name-only)\nif ($LASTEXITCODE -ne 0 -or $staged.Count -ne 1 -or $staged[0] -ne 'computer-note.md') { throw 'Unexpected staged files' }\ngit diff --cached -- computer-note.md\nif ((Read-Host 'Confirm reviewed diff, no secret, correct private repo (type YES)') -cne 'YES') { throw 'Review required' }\ngit commit -m 'Add Week 1 computer note'\nif ($LASTEXITCODE -ne 0) { throw 'Commit failed; stop' }\ngit rev-parse HEAD\ngit push -u origin learning/week01\nif ($LASTEXITCODE -ne 0) { throw 'Push failed; stop' }",
      "expected": "commit สำเร็จและ push branch ฝึก; เปิดมือถือเลือก branch เดิม อ่านไฟล์และเทียบ SHA จากคอม",
      "stop": "หาก Git ขอ identity ให้ตั้งเฉพาะ repo ตามข้อมูลจริงของตนเอง; หาก push ปฏิเสธให้หยุด ไม่ force push"
    },
    {
      "id": "L5",
      "title": "มือถือแก้กลับ — คอม Fetch/Pull",
      "effect": "NETWORK READ / FAST-FORWARD LOCAL UPDATE",
      "pre": "เปิดมือถือ branch learning/week01 ตรวจ SHA และแก้ computer-note.md ด้วยข้อความฝึกหนึ่งครั้ง; จด SHA ใหม่; กลับ PowerShell session เดิม",
      "code": "Assert-LearningRepo\n$branch = git branch --show-current\nif ($LASTEXITCODE -ne 0 -or $branch -ne 'learning/week01') { throw 'Wrong branch' }\n$dirty = git status --porcelain\nif ($LASTEXITCODE -ne 0 -or $dirty) { throw 'Dirty working tree; preserve work' }\ngit fetch origin\nif ($LASTEXITCODE -ne 0) { throw 'Fetch failed' }\ngit log -1 --oneline origin/learning/week01\nif ((Read-Host 'Confirm fetched SHA matches mobile (type YES)') -cne 'YES') { throw 'SHA review required' }\ngit pull --ff-only origin learning/week01\nif ($LASTEXITCODE -ne 0) { throw 'Pull failed; preserve work' }\ngit rev-parse HEAD\nGet-Content -LiteralPath './computer-note.md' -ErrorAction Stop",
      "expected": "HEAD และไฟล์ตรงกับ commit ใหม่บนมือถือ; บันทึก SHA ทั้งสองอุปกรณ์และข้อจำกัด",
      "stop": "หาก dirty/diverged/SHA ไม่ตรงให้หยุด ไม่ force push หรือ reset hard"
    }
  ],
  "questions": [
    "Q1: อธิบายความแตกต่างระหว่าง save, stage, commit และ push",
    "Q2: ทำ handoff รอบใหม่ด้วยไฟล์ฝึกหนึ่งไฟล์และแสดง SHA ทั้งสองอุปกรณ์",
    "Q3: ถ้า GitHub มี commit ใหม่แต่คอมยังมีไฟล์แก้ที่ไม่ commit จะตรวจอะไร และทำไมไม่ pull ทันที?"
  ],
  "references": [
    [
      "Git Book",
      "https://git-scm.com/book/en/v2"
    ],
    [
      "GitHub quickstart",
      "https://docs.github.com/en/repositories/creating-and-managing-repositories/quickstart-for-repositories"
    ],
    [
      "github.dev",
      "https://docs.github.com/en/codespaces/the-githubdev-web-based-editor"
    ],
    [
      "git pull",
      "https://git-scm.com/docs/git-pull"
    ]
  ]
};
