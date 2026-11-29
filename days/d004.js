window.BTD_DAY = {
  "day": "D004",
  "title": "Internet, HTTP & Browser DevTools",
  "revision": "Web R1 / Curriculum V1.2 R2",
  "prereq": "ต่อจาก D003: Python 3 และ Chrome/Edge บนคอม; หาก Python ไม่พร้อม ภาค local lab ยัง BLOCKED",
  "goal": "ตรวจ request/response จริง 4 กรณี GET HTML, GET JSON, 404, 500; อธิบาย client/server และ network error",
  "labNav": "Live Lab · HTTP & DevTools",
  "labNotice": "EXTERNAL REAL: ใช้ Python HTTP server บน loopback และ DevTools จริง; ข้อมูลและ HTTP 500 เป็น fixture เท่านั้น ไม่ใช่ OCS/Deka. มือถืออ่านและวิเคราะห์ได้ แต่ไม่แทน local lab",
  "commandLabel": "ตาราง Network: URL ที่ตัดข้อมูลลับแล้ว / method / status / Content-Type / response / ข้อจำกัด",
  "referenceNote": "server.py เขียนใหม่ตาม DAY-004.md เพราะไฟล์ชื่อเดียวกันที่พบเป็นตัวอย่างคนละ route; ไม่ใช้ production. เอกสารอ้างอิงมาจากแม่บท ยังไม่ได้ตรวจ URL สดซ้ำ",
  "assessmentTitle": "เกณฑ์ตรวจรับจากแม่บท — ไม่ใช่ข้อสอบ LDQS เต็มวัน",
  "assessmentNotice": "ใช้โจทย์อิสระ Q1–Q3 และหลักฐานตาม DAY-004.md; ไม่พบข้อสอบ LDQS เต็มวันฉบับเดิม จึงไม่สร้างคะแนนหรืออ้างว่าเป็นชุดเดิม",
  "assessmentFieldLabel": "สรุปหลักฐาน GET HTML / GET JSON / 404 / 500 และคำอธิบาย client/server",
  "sourceLabel": "DAY-004.md / Curriculum V1.2 R2",
  "assessmentId": "D004-CANONICAL-Q1-Q3 (local label)",
  "assessment": "เกณฑ์แม่บท §8: มีหลักฐาน GET หน้าแรก, GET JSON, 404, 500 และอธิบาย client/server ได้เอง. ต้องรัน local lab จริง. ระบุข้อจำกัดและ next D005. ผลยัง NOT ASSESSED; ไม่มีการให้คะแนนอัตโนมัติ.",
  "lessons": [
    {
      "id": "D004.01",
      "title": "Client และ Server",
      "core": "Client ขอข้อมูล; server รับ request และส่ง response. Browser เป็น client ใน Lab นี้; Python เป็น server. เครื่องเดียวทำทั้งสองบทบาทได้. ระบบจริงอาจมีหลาย server หรือบริการหลัง API; ไม่จำเป็นต้องรู้ตำแหน่งจริงทั้งหมดเพื่ออ่าน response.",
      "type": "CORE",
      "task": [
        "เปิดเว็บฝึกใน Lab 1 แล้วชี้ว่า Browser เป็น client และ Python เป็น server",
        "อธิบายว่าเครื่องเดียวทำทั้งสองบทบาทได้"
      ]
    },
    {
      "id": "D004.02",
      "title": "IP, DNS และ Port",
      "core": "IP คือที่อยู่เครือข่าย; DNS ช่วยแปลงชื่อโดเมนเป็นข้อมูลที่ใช้ค้นหาปลายทาง เช่น IP; port ช่วยระบุบริการบนปลายทาง. `127.0.0.1` คือ loopback เข้าถึงเครื่องตนเอง; `8765` คือ port ที่เลือกสำหรับ Lab. URL เช่น `http://127.0.0.1:8765/api/document` มี scheme, host, port และ path. localhost ไม่จำเป็นต้องเป็นระบบ cloud.",
      "type": "CORE",
      "task": [
        "แยก scheme, host, port และ path ของ http://127.0.0.1:8765/api/document",
        "ตรวจ port และ loopback; ไม่เปิด firewall หรือ forward port"
      ]
    },
    {
      "id": "D004.03",
      "title": "HTTP และ HTTPS",
      "core": "HTTP เป็นโปรโตคอลส่ง request/response. HTTPS คือ HTTP ผ่านการเชื่อมต่อที่ได้รับการคุ้มครองด้วย TLS. HTTPS ไม่รับรองว่าเนื้อหาเว็บถูกต้องหรือเว็บน่าเชื่อถือทุกประการ. Lab ใช้ HTTP เฉพาะ loopback ไม่มีข้อมูลลับและไม่เผยแพร่สู่ภายนอก; production ใช้ HTTPS ตามข้อกำหนด.",
      "type": "CORE",
      "task": [
        "อธิบาย HTTP กับ HTTPS และเหตุผลที่ Lab ใช้ HTTP เฉพาะ loopback",
        "ไม่ถือว่า HTTPS รับรองความถูกต้องของข้อมูล"
      ]
    },
    {
      "id": "D004.04",
      "title": "Request / Response",
      "core": "Request มี method เช่น GET, path, headers และอาจมี body; response มี status, headers และ body. `Content-Type` บอกชนิดข้อมูลที่ server ระบุ. GET ใช้ขอทรัพยากรตามสัญญา HTTP; POST มักส่งข้อมูลเพื่อประมวลผล. ไม่ทดลอง method ที่เขียนข้อมูลกับเว็บไซต์จริง. Status 200 หมายถึงคำขอสำเร็จตาม HTTP ไม่ยืนยันว่าข้อมูลกฎหมายครบ.",
      "type": "CORE",
      "task": [
        "เปิด Network แล้ว Reload; จด method, status, Content-Type และ body ของ GET /",
        "ทำตาราง expected/actual โดยไม่เผยข้อมูลลับ"
      ]
    },
    {
      "id": "D004.05",
      "title": "HTML และ JSON",
      "core": "HTML แสดงโครงสร้างเอกสารที่ browser render; JSON แทนข้อมูลแบบ object, array, string, number ฯลฯ. API อาจคืน JSON เพื่อให้หน้าเว็บสร้าง UI; บางเว็บไซต์คืน HTML ที่มีข้อความครบตั้งแต่แรก. ข้อมูลที่เห็นบนจอไม่จำเป็นต้องอยู่ใน initial HTML. Day 15/19 จะเรียน HTML/DOM เพิ่ม; Day 20 เรียนการดึงข้อมูลด้วยโค้ด.",
      "type": "CORE",
      "task": [
        "กดปุ่มโหลดข้อมูล; เปรียบเทียบ initial HTML, JSON response และ DOM",
        "ระบุ fixture=true และอธิบายว่าข้อความบนจอมาจากไหน"
      ]
    },
    {
      "id": "D004.06",
      "title": "DevTools Elements และ Console",
      "core": "Elements แสดง DOM ที่ browser กำลังใช้; Console แสดงข้อความและข้อผิดพลาด JavaScript. อย่ารันโค้ดที่ไม่รู้ที่มาจาก Console. การเปลี่ยน DOM ในเครื่องมือไม่ได้แก้ source ของเว็บไซต์หรือข้อมูล server โดยอัตโนมัติ. Network คือหลักฐานการสื่อสาร ไม่ใช่ Console.",
      "type": "CORE",
      "task": [
        "เปิด Elements และ Console บนเว็บฝึก; ชี้ button/pre และสังเกต error",
        "ไม่รันโค้ดจากคนอื่นใน Console"
      ]
    },
    {
      "id": "D004.07",
      "title": "Network และ Fetch/XHR",
      "core": "Network บันทึก request ขณะที่เครื่องมือเปิดอยู่. Filter Fetch/XHR ช่วยหาคำขอข้อมูลที่ JavaScript เรียก; ไม่ใช่ทุก request จะอยู่หมวดนี้. ดู Method/Status ในรายการหรือ Headers, Response สำหรับ body และ Content-Type. อย่าเผย Cookie, Authorization, session, query ส่วนตัว หรือ HAR ดิบ. ใน Lab ใช้ข้อมูลสาธิตที่ไม่มี secret.",
      "type": "CORE",
      "task": [
        "เลือก Fetch/XHR แล้วกดปุ่ม โหลดข้อมูลตัวอย่าง; บันทึก GET /api/document",
        "จด status, Content-Type, id, fixture และข้อความที่ตรงกับ Response"
      ]
    },
    {
      "id": "D004.08",
      "title": "HTTP failure",
      "core": "404 หมายถึง server ไม่พบ resource ตาม request; 500 เป็นข้อผิดพลาดภายใน server; connection refused อาจเกิดจากไม่มีบริการรับที่ port. 403/429 ต้องเคารพการจำกัด ไม่หาทางข้าม. ถ้าข้อมูลว่างแต่ status 200 ต้องตรวจ response และ requirement แยกจากสถานะ HTTP.",
      "type": "CORE",
      "task": [
        "เปิด /missing และ /api/error; เก็บ HTTP 404 และ 500 แยกกัน",
        "หยุด server ด้วย Ctrl+C ใน terminal ของ Lab แล้วสังเกต network error; ไม่ฆ่า process อื่น"
      ]
    }
  ],
  "lab": [
    {
      "id": "L1",
      "title": "สร้างพื้นที่ทดลองและเตรียม server.py",
      "effect": "CREATE / เขียนไฟล์ใหม่ด้วยตนเอง",
      "pre": "Windows PowerShell ปกติ; Python 3 พร้อมจาก D003; ไม่เปิด repository จริง",
      "code": "$root = Join-Path $HOME ('btd-day004-' + [guid]::NewGuid().ToString('N'))\nif (Test-Path -LiteralPath $root) { throw 'Folder already exists' }\nNew-Item -ItemType Directory -Path $root -ErrorAction Stop\nSet-Location -LiteralPath $root -ErrorAction Stop\nGet-Location\nGet-ChildItem",
      "examples": [
        {
          "name": "server.py — คัดลอกไปสร้างไฟล์ใหม่ใน VS Code",
          "code": "\"\"\"D004 educational fixture. Loopback only, no secrets, not production.\"\"\"\nfrom http.server import BaseHTTPRequestHandler, ThreadingHTTPServer\nimport json\n\nHOST, PORT = \"127.0.0.1\", 8765\nFIXTURE = {\"id\": \"DEMO-1\", \"text\": \"ข้อความสมมติสำหรับฝึกเท่านั้น\", \"fixture\": True}\nHTML = \"\"\"<!doctype html>\n<html lang=\"th\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n<title>D004 HTTP lab</title></head><body>\n<h1>D004 — HTTP Lab</h1><p>ข้อมูลสมมติ ไม่ใช่ OCS หรือ Deka</p>\n<button id=\"load\">โหลดข้อมูลตัวอย่าง</button><pre id=\"result\" role=\"status\">รอโหลด</pre>\n<script>\ndocument.getElementById('load').addEventListener('click', async () => {\n  const result = document.getElementById('result');\n  try {\n    const response = await fetch('/api/document', {cache:'no-store'});\n    if (!response.ok) throw new Error('HTTP ' + response.status);\n    const data = await response.json();\n    result.textContent = data.text + '\\\\nfixture=' + data.fixture;\n  } catch (error) { result.textContent = 'Error: ' + error.message; }\n});\n</script></body></html>\"\"\"\n\nclass Handler(BaseHTTPRequestHandler):\n    def do_GET(self):\n        if self.path == \"/\":\n            status, mime, body = 200, \"text/html; charset=utf-8\", HTML\n        elif self.path == \"/api/document\":\n            status, mime, body = 200, \"application/json; charset=utf-8\", json.dumps(FIXTURE, ensure_ascii=False)\n        elif self.path == \"/api/error\":\n            status, mime, body = 500, \"application/json; charset=utf-8\", json.dumps({\"error\": \"intentional fixture error\", \"fixture\": True})\n        else:\n            status, mime, body = 404, \"text/plain; charset=utf-8\", \"Not found\"\n        payload = body.encode(\"utf-8\")\n        self.send_response(status)\n        self.send_header(\"Content-Type\", mime)\n        self.send_header(\"Content-Length\", str(len(payload)))\n        self.send_header(\"Cache-Control\", \"no-store\")\n        self.send_header(\"X-Content-Type-Options\", \"nosniff\")\n        self.end_headers()\n        self.wfile.write(payload)\n\nif __name__ == \"__main__\":\n    try:\n        with ThreadingHTTPServer((HOST, PORT), Handler) as httpd:\n            print(\"Open http://127.0.0.1:8765/ (Ctrl+C to stop)\", flush=True)\n            try:\n                httpd.serve_forever()\n            except KeyboardInterrupt:\n                pass\n    except OSError as exc:\n        raise SystemExit(f\"Cannot start local lab: {exc}. Stop; do not kill another process.\")\n"
        }
      ],
      "expected": "เปิด workspace ใหม่ใน VS Code และสร้าง server.py ด้วย UTF-8 จากตัวอย่างข้างบน; ตรวจว่าไม่มีไฟล์เดิมก่อนสร้าง; จากนั้นตรวจ Get-Location / Get-ChildItem ใน terminal ใหม่",
      "stop": "ชื่อซ้ำหรือ path ผิดให้หยุด; ห้ามเขียนทับไฟล์เดิม; ไม่เปิด Administrator"
    },
    {
      "id": "L2",
      "title": "เริ่ม HTTP Server จริง",
      "effect": "RUN / เปิดบริการเฉพาะ loopback",
      "pre": "อยู่ใน workspace btd-day004 ใหม่ที่สร้างจาก L1 และบันทึก server.py แล้ว; เลือก python หรือ py ที่ตรวจแล้ว",
      "code": "$folder = (Get-Location).Path\nif ((Split-Path -Parent $folder) -ne $HOME -or (Split-Path -Leaf $folder) -notmatch '^btd-day004-[0-9a-f]{32}$') { throw 'Wrong workspace; stop' }\nif (-not (Test-Path -LiteralPath './server.py' -PathType Leaf)) { throw 'Missing server.py' }\n$runtime = 'python' # เปลี่ยนเป็น py หากเป็นตัวที่ตรวจแล้ว\nif ($runtime -notin @('python','py') -or -not (Get-Command $runtime -ErrorAction SilentlyContinue)) { throw 'Python missing' }\n& $runtime ./server.py",
      "expected": "Open http://127.0.0.1:8765/ (Ctrl+C to stop); terminal จะค้างรอรับ HTTP request เป็นพฤติกรรมปกติ; เปิด URL บนคอมเครื่องเดียวกัน",
      "stop": "หาก address already in use หรือ Python ไม่พร้อมให้หยุด; ห้าม kill process อื่นหรือเปลี่ยน bind เป็น 0.0.0.0"
    },
    {
      "id": "L3",
      "title": "ตรวจ HTML และ JSON ด้วย Browser DevTools",
      "effect": "READ / HTTP GET เฉพาะเครื่องตัวเอง",
      "pre": "Server จาก L2 กำลังทำงาน; Chrome/Edge บนคอมเดียวกัน; เปิด DevTools ก่อน Reload",
      "code": "เปิด http://127.0.0.1:8765/ → F12 → Network → Reload\nคลิก request หน้าแรก → Headers / Response\nเปิด Elements ดู button และ pre; เปิด Console สังเกตข้อความ\nเลือก Fetch/XHR → กด “โหลดข้อมูลตัวอย่าง” → คลิก /api/document\nจด method / status / Content-Type / response / DOM",
      "codeLabel": "คัดลอกขั้นตอน",
      "expected": "GET / → 200 text/html; GET /api/document → 200 application/json, id DEMO-1, fixture=true; ข้อความใน pre ตรง response",
      "stop": "Network ว่างให้เปิดก่อน reload; ล้าง filter หากไม่พบ; ไม่ส่ง raw HAR/Cookie/Authorization"
    },
    {
      "id": "L4",
      "title": "ตรวจ HTTP failure และหยุด Server",
      "effect": "READ / หยุดเฉพาะโปรแกรม Lab ของตนเอง",
      "pre": "Server จาก L2 ยังทำงาน; เปิด Network ในแต่ละแท็บก่อน reload",
      "code": "เปิด http://127.0.0.1:8765/missing → จด status และ body\nเปิด http://127.0.0.1:8765/api/error → จด status และ body\nกลับ terminal ที่รัน server.py ของ Lab นี้เท่านั้น → Ctrl+C\nReload หน้าเว็บฝึก → จด network error ที่เกิดขึ้นจริง",
      "codeLabel": "คัดลอกขั้นตอน",
      "expected": "404 Not found; 500 intentional fixture error; หลังหยุด server จะเกิดข้อผิดพลาดการเชื่อมต่อ ไม่ใช่ HTTP 500",
      "stop": "ไม่แก้ server เพราะ 500 นี้ตั้งใจจำลอง; ไม่เปิด firewall หรือ forward port; ไม่หยุด process อื่น"
    }
  ],
  "questions": [
    "Q1: วาดเส้นทาง request สองครั้ง เปิดหน้าและกดปุ่ม ระบุ body และ Content-Type ที่ต่างกัน",
    "Q2: อธิบาย 404 vs 500 vs connection refused",
    "Q3: ถ้าหน้าแสดงข้อความแต่ initial HTML ไม่มีข้อความนั้น จะตรวจอะไรต่อ? เก็บหลักฐาน Network หนึ่งรายการโดยไม่ส่ง HAR ดิบ"
  ],
  "references": [
    [
      "Chrome DevTools Network",
      "https://developer.chrome.com/docs/devtools/network"
    ],
    [
      "MDN HTTP overview",
      "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview"
    ],
    [
      "HTTP status",
      "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status"
    ],
    [
      "Python http.server",
      "https://docs.python.org/3/library/http.server.html"
    ]
  ]
};
