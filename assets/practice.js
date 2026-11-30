'use strict';
// Public formative practice only. These are NOT the official LDQS/G01 exam keys.
(()=>{
const bank=[
  {
    "id": "D001.01-P01-R1",
    "lesson": "D001.01",
    "prompt": "เมื่อพิมพ์เลขเอกสารและได้รับรายการผลค้นหา อะไรคือ input?",
    "type": "single",
    "options": [
      {
        "id": "o01",
        "text": "เลขเอกสารที่พิมพ์"
      },
      {
        "id": "o02",
        "text": "รายการผลค้นหา"
      },
      {
        "id": "o03",
        "text": "การประมวลผลคำค้น"
      }
    ],
    "correct": [
      "o01"
    ],
    "why": "ข้อมูลที่ป้อนเข้าระบบคือ input; ผลค้นหาคือ output"
  },
  {
    "id": "D001.02-P01-R1",
    "lesson": "D001.02",
    "prompt": "เปิดหลายโปรแกรมแล้วเครื่องเริ่มช้า ควรตรวจอะไรเพื่อดูหน่วยความจำที่ใช้ขณะทำงาน?",
    "type": "single",
    "options": [
      {
        "id": "o01",
        "text": "RAM ใน Task Manager"
      },
      {
        "id": "o02",
        "text": "พื้นที่ SSD ว่างเท่านั้น"
      },
      {
        "id": "o03",
        "text": "ความละเอียดหน้าจอ"
      }
    ],
    "correct": [
      "o01"
    ],
    "why": "RAM เป็นหน่วยความจำขณะทำงาน แต่ต้องดู CPU และ Disk ด้วยก่อนสรุปต้นเหตุ"
  },
  {
    "id": "D001.03-P01-R1",
    "lesson": "D001.03",
    "prompt": "AI ส่งคำสั่ง Bash มา แต่คุณเปิด PowerShell ควรทำอย่างไร?",
    "type": "single",
    "options": [
      {
        "id": "o01",
        "text": "ตรวจ shell, path และคำสั่งที่ตรงกับระบบก่อนรัน"
      },
      {
        "id": "o02",
        "text": "เปลี่ยนเพียงนามสกุลไฟล์"
      },
      {
        "id": "o03",
        "text": "ใช้คำสั่งเดิมเพราะ Windows มี WSL เสมอ"
      }
    ],
    "correct": [
      "o01"
    ],
    "why": "WSL และ PowerShell มีบริบทต่างกัน; ไม่สันนิษฐานว่าติดตั้ง WSL แล้ว"
  },
  {
    "id": "D001.04-P01-R1",
    "lesson": "D001.04",
    "prompt": "ข้อใดเป็น process?",
    "type": "single",
    "options": [
      {
        "id": "o01",
        "text": "โปรแกรมที่กำลังรันและมีทรัพยากรของระบบ"
      },
      {
        "id": "o02",
        "text": "ไฟล์โปรแกรมที่เก็บไว้แต่ไม่ได้เปิด"
      },
      {
        "id": "o03",
        "text": "ชื่อผลิตภัณฑ์ซอฟต์แวร์เท่านั้น"
      }
    ],
    "correct": [
      "o01"
    ],
    "why": "Process เป็น instance ที่กำลังรัน ไม่ใช่ไฟล์ที่ยังไม่ถูกเรียก"
  },
  {
    "id": "D001.05-P01-R1",
    "lesson": "D001.05",
    "prompt": "เครื่องคิดเลขที่คำนวณใน Browser โดยไม่ใช้ฐานข้อมูลเป็น WebApp ได้หรือไม่?",
    "type": "single",
    "options": [
      {
        "id": "o01",
        "text": "ได้ หากมีพฤติกรรมการใช้งานแบบโต้ตอบ"
      },
      {
        "id": "o02",
        "text": "ไม่ได้จนกว่าจะติดตั้ง PostgreSQL"
      },
      {
        "id": "o03",
        "text": "ไม่ได้จนกว่าจะเป็นแอปมือถือ"
      }
    ],
    "correct": [
      "o01"
    ],
    "why": "WebApp ไม่จำเป็นต้องมี backend หรือ database แยกทุกกรณี"
  },
  {
    "id": "D001.06-P01-R1",
    "lesson": "D001.06",
    "prompt": "หน้าเว็บเปิดได้ แต่ผลค้นหาไม่มา ควรตรวจอะไรต่อ?",
    "type": "single",
    "options": [
      {
        "id": "o01",
        "text": "Request/response ของ API และข้อมูลตามสิทธิ์"
      },
      {
        "id": "o02",
        "text": "สรุปทันทีว่า database ว่าง"
      },
      {
        "id": "o03",
        "text": "สรุปว่า backend ทำงานเพราะหน้าเปิดได้"
      }
    ],
    "correct": [
      "o01"
    ],
    "why": "หน้า HTML แสดงได้ไม่รับรอง API หรือฐานข้อมูล"
  },
  {
    "id": "D001.07-P01-R1",
    "lesson": "D001.07",
    "prompt": "AI บอกว่าทดสอบผ่าน แต่ไม่มีผลรันหรือ commit อ้างอิง ควรจัดสถานะอย่างไร?",
    "type": "single",
    "options": [
      {
        "id": "o01",
        "text": "ยังไม่ตรวจรับ ต้องขอหลักฐานที่ตรวจซ้ำได้"
      },
      {
        "id": "o02",
        "text": "ผ่านเพราะคำอธิบายละเอียด"
      },
      {
        "id": "o03",
        "text": "ผ่านเพราะ AI เคยตอบถูก"
      }
    ],
    "correct": [
      "o01"
    ],
    "why": "คำกล่าวอ้างไม่เท่ากับหลักฐานการรัน"
  },
  {
    "id": "D001.08-P01-R1",
    "lesson": "D001.08",
    "prompt": "Product Vision ควรเริ่มจากอะไร?",
    "type": "single",
    "options": [
      {
        "id": "o01",
        "text": "ผู้ใช้ ปัญหา วิธีช่วย และผลที่สังเกตได้"
      },
      {
        "id": "o02",
        "text": "จำนวน framework ที่จะติดตั้ง"
      },
      {
        "id": "o03",
        "text": "จำนวน ticket ที่จะเปิด"
      }
    ],
    "correct": [
      "o01"
    ],
    "why": "Vision เริ่มจากคุณค่าต่อผู้ใช้และข้อจำกัด"
  },
  {
    "id": "D002.01-P01-R1",
    "lesson": "D002.01",
    "prompt": "เปลี่ยนชื่อไฟล์ .exe เป็น .pdf รับรองความปลอดภัยหรือไม่?",
    "type": "single",
    "options": [
      {
        "id": "o01",
        "text": "ไม่ เพราะชื่อไม่ยืนยันเนื้อหาและความปลอดภัย"
      },
      {
        "id": "o02",
        "text": "ได้เมื่อไอคอนเปลี่ยน"
      },
      {
        "id": "o03",
        "text": "ได้เมื่อไฟล์เปิดใน explorer"
      }
    ],
    "correct": [
      "o01"
    ],
    "why": "นามสกุลไม่เปลี่ยนไบต์ของไฟล์"
  },
  {
    "id": "D002.02-P01-R1",
    "lesson": "D002.02",
    "prompt": "อยู่ในโฟลเดอร์แม่ที่มี docs/note.txt ต้องระบุ relative path ใด?",
    "type": "single",
    "options": [
      {
        "id": "o01",
        "text": "./docs/note.txt"
      },
      {
        "id": "o02",
        "text": "./note.txt"
      },
      {
        "id": "o03",
        "text": "../docs/note.txt"
      }
    ],
    "correct": [
      "o01"
    ],
    "why": "Relative path เริ่มจาก current working directory"
  },
  {
    "id": "D002.03-P01-R1",
    "lesson": "D002.03",
    "prompt": "Shell มีบทบาทใด?",
    "type": "single",
    "options": [
      {
        "id": "o01",
        "text": "ตีความคำสั่งและเรียกโปรแกรม"
      },
      {
        "id": "o02",
        "text": "เป็นหน้าจอแสดงผลเท่านั้น"
      },
      {
        "id": "o03",
        "text": "เก็บไฟล์โดยไม่เรียกคำสั่ง"
      }
    ],
    "correct": [
      "o01"
    ],
    "why": "Shell ตีความคำสั่ง; terminal เป็นส่วนติดต่อ"
  },
  {
    "id": "D002.04-P01-R1",
    "lesson": "D002.04",
    "prompt": "ต้องอ่านไฟล์ที่ชื่อมีอักขระ wildcard ตามตัวอักษร ควรเลือกอะไร?",
    "type": "single",
    "options": [
      {
        "id": "o01",
        "text": "Get-Content -LiteralPath"
      },
      {
        "id": "o02",
        "text": "Set-Content -LiteralPath"
      },
      {
        "id": "o03",
        "text": "Get-Content -Path โดยไม่ตรวจ wildcard"
      }
    ],
    "correct": [
      "o01"
    ],
    "why": "LiteralPath ไม่ขยาย wildcard และ Get-Content ใช้อ่าน"
  },
  {
    "id": "D002.05-P01-R1",
    "lesson": "D002.05",
    "prompt": "ก่อนเขียนไฟล์ใหม่ใน sandbox ควรตรวจอะไรบ้าง?",
    "type": "multiple",
    "options": [
      {
        "id": "o01",
        "text": "CWD อยู่ใน sandbox ที่ตั้งใจ"
      },
      {
        "id": "o02",
        "text": "ไฟล์เป้าหมายยังไม่ชน"
      },
      {
        "id": "o03",
        "text": "เพียงชื่อไฟล์ลงท้าย .txt"
      },
      {
        "id": "o04",
        "text": "เปิด PowerShell แบบ Administrator เสมอ"
      }
    ],
    "correct": [
      "o01",
      "o02"
    ],
    "why": "ตรวจทั้งขอบเขตและชื่อไฟล์ก่อนเขียน; ไม่จำเป็นต้องยกระดับสิทธิ์"
  },
  {
    "id": "D002.06-P01-R1",
    "lesson": "D002.06",
    "prompt": "LASTEXITCODE เป็น 0 แต่ยังไม่ได้เรียก native program ใหม่ สรุปได้หรือไม่?",
    "type": "single",
    "options": [
      {
        "id": "o01",
        "text": "ไม่ได้ อาจเป็นค่าจากคำสั่งก่อนหน้า"
      },
      {
        "id": "o02",
        "text": "ได้ เพราะ 0 รับรองทุกคำสั่ง"
      },
      {
        "id": "o03",
        "text": "ได้เมื่อ terminal เปิดอยู่"
      }
    ],
    "correct": [
      "o01"
    ],
    "why": "ตรวจผลทันทีหลัง native command ที่ต้องการและเทียบผลลัพธ์จริง"
  },
  {
    "id": "D002.07-P01-R1",
    "lesson": "D002.07",
    "prompt": "AI เสนอคำสั่งลบแบบ recursive ที่ไม่เข้าใจ ควรเลือกอะไร?",
    "type": "single",
    "options": [
      {
        "id": "o01",
        "text": "หยุด ตรวจขอบเขตและผลกระทบด้วยคำสั่งอ่านก่อน"
      },
      {
        "id": "o02",
        "text": "ลองรันแล้วตรวจทีหลัง"
      },
      {
        "id": "o03",
        "text": "ใช้สิทธิ์ administrator เพื่อให้ไม่ติด error"
      }
    ],
    "correct": [
      "o01"
    ],
    "why": "รักษางานเดิม ไม่รันคำสั่งทำลายข้อมูลที่ไม่ทราบขอบเขต"
  },
  {
    "id": "D003.01-P01-R1",
    "lesson": "D003.01",
    "prompt": "เปิดไฟล์ใน VS Code แล้ว Terminal อยู่ที่โฟลเดอร์ของไฟล์นั้นเสมอไหม?",
    "type": "single",
    "options": [
      {
        "id": "o01",
        "text": "ไม่ ต้องตรวจ Get-Location"
      },
      {
        "id": "o02",
        "text": "ใช่เมื่อเปิดผ่าน Explorer"
      },
      {
        "id": "o03",
        "text": "ใช่เมื่อมี extension"
      }
    ],
    "correct": [
      "o01"
    ],
    "why": "Editor และ terminal มีบริบทแยกกัน"
  },
  {
    "id": "D003.02-P01-R1",
    "lesson": "D003.02",
    "prompt": "ติดตั้ง Python extension แล้วรับรองว่ามี Python interpreter หรือไม่?",
    "type": "single",
    "options": [
      {
        "id": "o01",
        "text": "ไม่ ต้องตรวจ runtime แยก"
      },
      {
        "id": "o02",
        "text": "รับรองถ้าไฟล์เป็น .py"
      },
      {
        "id": "o03",
        "text": "รับรองถ้าเปิด editor ได้"
      }
    ],
    "correct": [
      "o01"
    ],
    "why": "Extension ไม่ใช่ตัว runtime"
  },
  {
    "id": "D003.03-P01-R1",
    "lesson": "D003.03",
    "prompt": "Node.js ทำหน้าที่ใด?",
    "type": "single",
    "options": [
      {
        "id": "o01",
        "text": "รัน JavaScript นอก Browser"
      },
      {
        "id": "o02",
        "text": "เป็นเพียงตัวแก้ไขไฟล์ JavaScript"
      },
      {
        "id": "o03",
        "text": "เป็นฐานข้อมูล PostgreSQL"
      }
    ],
    "correct": [
      "o01"
    ],
    "why": "Node.js เป็น JavaScript runtime"
  },
  {
    "id": "D003.04-P01-R1",
    "lesson": "D003.04",
    "prompt": "venv ใช้เพื่ออะไร?",
    "type": "single",
    "options": [
      {
        "id": "o01",
        "text": "แยกสภาพแวดล้อม package ของ Python"
      },
      {
        "id": "o02",
        "text": "เป็น security sandbox ที่แยกทุกสิทธิ์ระบบ"
      },
      {
        "id": "o03",
        "text": "ติดตั้ง Docker ให้ทุกโครงการ"
      }
    ],
    "correct": [
      "o01"
    ],
    "why": "venv แยก dependencies ไม่ใช่ขอบเขตความปลอดภัย"
  },
  {
    "id": "D003.05-P01-R1",
    "lesson": "D003.05",
    "prompt": "คำสั่ง python ไม่พบ ควรตรวจอะไรเป็นอันดับแรก?",
    "type": "single",
    "options": [
      {
        "id": "o01",
        "text": "Get-Command และช่องทาง py ที่มีอยู่"
      },
      {
        "id": "o02",
        "text": "เปลี่ยน Machine PATH ทันที"
      },
      {
        "id": "o03",
        "text": "ติดตั้งโปรแกรมทั้งหมดใหม่"
      }
    ],
    "correct": [
      "o01"
    ],
    "why": "ตรวจ command discovery ก่อนเปลี่ยนระบบ"
  },
  {
    "id": "D003.06-P01-R1",
    "lesson": "D003.06",
    "prompt": "Hello script exit 0 แต่ output ไม่ตรง Expected สถานะใดเหมาะสม?",
    "type": "single",
    "options": [
      {
        "id": "o01",
        "text": "รันจบ แต่ยังไม่ผ่าน functional criteria"
      },
      {
        "id": "o02",
        "text": "ผ่านทั้งหมดเพราะ exit 0"
      },
      {
        "id": "o03",
        "text": "runtime เสียแน่นอน"
      }
    ],
    "correct": [
      "o01"
    ],
    "why": "Exit code และความถูกต้องของผลเป็นคนละเรื่อง"
  },
  {
    "id": "D003.07-P01-R1",
    "lesson": "D003.07",
    "prompt": "Docker container Running พิสูจน์ว่า database query สำเร็จหรือไม่?",
    "type": "single",
    "options": [
      {
        "id": "o01",
        "text": "ไม่ ต้องตรวจ connection และ query จริง"
      },
      {
        "id": "o02",
        "text": "ใช่ถ้า container มีชื่อถูกต้อง"
      },
      {
        "id": "o03",
        "text": "ใช่ถ้า Docker Dashboard เปิดได้"
      }
    ],
    "correct": [
      "o01"
    ],
    "why": "สถานะ container ไม่รับรองบริการหรือข้อมูล"
  },
  {
    "id": "D004.01-P01-R1",
    "lesson": "D004.01",
    "prompt": "ใน HTTP Lab ที่ browser ขอ JSON จาก Python บทบาทใดถูกต้อง?",
    "type": "single",
    "options": [
      {
        "id": "o01",
        "text": "Browser เป็น client; Python HTTP server เป็น server"
      },
      {
        "id": "o02",
        "text": "Browser เป็น database; Python เป็น DNS"
      },
      {
        "id": "o03",
        "text": "ทั้งสองเป็น server เพราะอยู่เครื่องเดียวกัน"
      }
    ],
    "correct": [
      "o01"
    ],
    "why": "เครื่องเดียวกันทำหลายบทบาทได้"
  },
  {
    "id": "D004.02-P01-R1",
    "lesson": "D004.02",
    "prompt": "ใน http://127.0.0.1:8765/api/document ส่วนใดบอกบริการที่รับฟัง?",
    "type": "single",
    "options": [
      {
        "id": "o01",
        "text": "8765"
      },
      {
        "id": "o02",
        "text": "http"
      },
      {
        "id": "o03",
        "text": "/api/document"
      }
    ],
    "correct": [
      "o01"
    ],
    "why": "8765 คือ port; 127.0.0.1 เป็น loopback"
  },
  {
    "id": "D004.03-P01-R1",
    "lesson": "D004.03",
    "prompt": "HTTPS รับรองอะไรได้ในขอบเขตของการเชื่อมต่อที่ตรวจถูกต้อง?",
    "type": "single",
    "options": [
      {
        "id": "o01",
        "text": "การคุ้มครองการสื่อสารด้วย TLS"
      },
      {
        "id": "o02",
        "text": "ข้อมูลทุกประโยคบนเว็บเป็นจริง"
      },
      {
        "id": "o03",
        "text": "เว็บไซต์ไม่มีช่องโหว่"
      }
    ],
    "correct": [
      "o01"
    ],
    "why": "HTTPS ไม่ใช่การรับรองความถูกต้องของเนื้อหา"
  },
  {
    "id": "D004.04-P01-R1",
    "lesson": "D004.04",
    "prompt": "ข้อมูลใดช่วยแยกชนิด response ที่ server ระบุ?",
    "type": "single",
    "options": [
      {
        "id": "o01",
        "text": "Content-Type"
      },
      {
        "id": "o02",
        "text": "ชื่อไฟล์บนเครื่องผู้ใช้"
      },
      {
        "id": "o03",
        "text": "ความกว้างหน้าจอ"
      }
    ],
    "correct": [
      "o01"
    ],
    "why": "Content-Type อยู่ใน header; status แสดงผลระดับ HTTP"
  },
  {
    "id": "D004.05-P01-R1",
    "lesson": "D004.05",
    "prompt": "Initial HTML ไม่มีข้อความ แต่หน้าเว็บแสดงหลังเรียก API ควรตรวจอะไร?",
    "type": "single",
    "options": [
      {
        "id": "o01",
        "text": "JSON response และ DOM ที่เกิดหลังการเรียก"
      },
      {
        "id": "o02",
        "text": "สรุปว่าเว็บไม่มีข้อความ"
      },
      {
        "id": "o03",
        "text": "ตรวจเฉพาะชื่อไฟล์ HTML"
      }
    ],
    "correct": [
      "o01"
    ],
    "why": "JavaScript สามารถสร้าง DOM จากข้อมูลที่ดึงภายหลัง"
  },
  {
    "id": "D004.06-P01-R1",
    "lesson": "D004.06",
    "prompt": "แก้ข้อความใน Elements แล้วเห็นเปลี่ยนบนจอ รับรองว่า server ถูกแก้หรือไม่?",
    "type": "single",
    "options": [
      {
        "id": "o01",
        "text": "ไม่ เป็นการเปลี่ยน DOM ใน Browser"
      },
      {
        "id": "o02",
        "text": "ใช่เมื่อ reload"
      },
      {
        "id": "o03",
        "text": "ใช่เมื่อ Console ไม่มี error"
      }
    ],
    "correct": [
      "o01"
    ],
    "why": "การแก้ DOM ไม่ได้แก้ไฟล์ต้นฉบับหรือ server อัตโนมัติ"
  },
  {
    "id": "D004.07-P01-R1",
    "lesson": "D004.07",
    "prompt": "ต้องตรวจ method/status/body ของ API ใน DevTools ควรเลือกอะไรบ้าง?",
    "type": "multiple",
    "options": [
      {
        "id": "o01",
        "text": "Network / Headers"
      },
      {
        "id": "o02",
        "text": "Network / Response"
      },
      {
        "id": "o03",
        "text": "Elements เพียงอย่างเดียว"
      },
      {
        "id": "o04",
        "text": "Console เพียงอย่างเดียว"
      }
    ],
    "correct": [
      "o01",
      "o02"
    ],
    "why": "ดู Headers และ Response ของ request ที่เกี่ยวข้อง; ห้ามเผย cookie/token"
  },
  {
    "id": "D004.08-P01-R1",
    "lesson": "D004.08",
    "prompt": "API ตอบ 500 ควรเริ่มตรวจอะไร?",
    "type": "single",
    "options": [
      {
        "id": "o01",
        "text": "Response และ server log ที่ได้รับอนุญาต"
      },
      {
        "id": "o02",
        "text": "สรุปว่าค้นไม่พบข้อมูลตามปกติ"
      },
      {
        "id": "o03",
        "text": "เปลี่ยนเป็น 200 ในหน้าจอเพื่อให้ผ่าน"
      }
    ],
    "correct": [
      "o01"
    ],
    "why": "500 คือข้อผิดพลาดภายใน server; ตรวจต้นเหตุจากหลักฐาน"
  },
  {
    "id": "D005.01-P01-R1",
    "lesson": "D005.01",
    "prompt": "Commit สำเร็จบนเครื่อง แต่ยังไม่ได้ push ข้อใดถูก?",
    "type": "single",
    "options": [
      {
        "id": "o01",
        "text": "Commit ยังไม่จำเป็นต้องอยู่บน GitHub"
      },
      {
        "id": "o02",
        "text": "GitHub สำรอง Docker volume แล้ว"
      },
      {
        "id": "o03",
        "text": "GitHub รับทุกไฟล์ที่ไม่ tracked แล้ว"
      }
    ],
    "correct": [
      "o01"
    ],
    "why": "Local commit และ remote push เป็นคนละขั้น"
  },
  {
    "id": "D005.02-P01-R1",
    "lesson": "D005.02",
    "prompt": "ควรใช้ repository ใดทำ Lab Git?",
    "type": "single",
    "options": [
      {
        "id": "o01",
        "text": "Private learning repo ที่ได้รับอนุญาตและแยกจากงานจริง"
      },
      {
        "id": "o02",
        "text": "repository production ที่ใช้อยู่"
      },
      {
        "id": "o03",
        "text": "repository ของบุคคลอื่นที่พบ URL"
      }
    ],
    "correct": [
      "o01"
    ],
    "why": "ใช้พื้นที่เรียนที่มีสิทธิ์ ไม่ใช้ repo งานจริง"
  },
  {
    "id": "D005.03-P01-R1",
    "lesson": "D005.03",
    "prompt": "หลังแก้ไฟล์ ควร stage อย่างไรเมื่อมีงานอื่นค้าง?",
    "type": "single",
    "options": [
      {
        "id": "o01",
        "text": "git add -- ชื่อไฟล์ที่ตรวจแล้ว"
      },
      {
        "id": "o02",
        "text": "git add . โดยไม่ดูสถานะ"
      },
      {
        "id": "o03",
        "text": "git commit โดยไม่ตรวจ staged diff"
      }
    ],
    "correct": [
      "o01"
    ],
    "why": "stage เฉพาะไฟล์ที่ตั้งใจและตรวจ diff"
  },
  {
    "id": "D005.04-P01-R1",
    "lesson": "D005.04",
    "prompt": "คำสั่งใดตรวจ staged diff และ HEAD ตามลำดับ?",
    "type": "single",
    "options": [
      {
        "id": "o01",
        "text": "git diff --cached และ git rev-parse HEAD"
      },
      {
        "id": "o02",
        "text": "git push และ git clone"
      },
      {
        "id": "o03",
        "text": "git reset --hard และ git add ."
      }
    ],
    "correct": [
      "o01"
    ],
    "why": "SHA ใช้ระบุ commit ไม่รับรองผลทดสอบ"
  },
  {
    "id": "D005.05-P01-R1",
    "lesson": "D005.05",
    "prompt": "ก่อน push ควรตรวจอะไร?",
    "type": "multiple",
    "options": [
      {
        "id": "o01",
        "text": "ชื่อ branch"
      },
      {
        "id": "o02",
        "text": "origin และสิทธิ์ปลายทาง"
      },
      {
        "id": "o03",
        "text": "จำนวนบรรทัดใน README เท่านั้น"
      },
      {
        "id": "o04",
        "text": "ตั้ง force push ทุกครั้ง"
      }
    ],
    "correct": [
      "o01",
      "o02"
    ],
    "why": "ตรวจทั้ง branch และปลายทางก่อนเปลี่ยน remote"
  },
  {
    "id": "D005.06-P01-R1",
    "lesson": "D005.06",
    "prompt": "Local branch และ remote diverged ขณะ pull --ff-only ควรทำอย่างไร?",
    "type": "single",
    "options": [
      {
        "id": "o01",
        "text": "หยุด ตรวจประวัติและรักษางานเดิม"
      },
      {
        "id": "o02",
        "text": "force push ให้ remote ตรง local"
      },
      {
        "id": "o03",
        "text": "reset --hard โดยไม่ตรวจงาน"
      }
    ],
    "correct": [
      "o01"
    ],
    "why": "Fast-forward only ปฏิเสธการรวมเมื่อเดินหน้าตรงไม่ได้"
  },
  {
    "id": "D005.07-P01-R1",
    "lesson": "D005.07",
    "prompt": "ต้องยืนยันว่ามือถือและคอมรับงานเดียวกันอย่างไร?",
    "type": "single",
    "options": [
      {
        "id": "o01",
        "text": "เปรียบเทียบ SHA และไฟล์ของ branch ที่ได้รับอนุญาตทั้งสองเครื่อง"
      },
      {
        "id": "o02",
        "text": "ดูเพียงชื่อ repository"
      },
      {
        "id": "o03",
        "text": "เปรียบเทียบจำนวนไฟล์โดยไม่ดู commit"
      }
    ],
    "correct": [
      "o01"
    ],
    "why": "ต้องตรวจ SHA และ readback จริงข้ามอุปกรณ์"
  },
  {
    "id": "D005.08-P01-R1",
    "lesson": "D005.08",
    "prompt": "พบ token ถูก commit แล้ว ควรทำอย่างไร?",
    "type": "single",
    "options": [
      {
        "id": "o01",
        "text": "หยุด แจ้ง และ revoke/rotate ตามสิทธิ์"
      },
      {
        "id": "o02",
        "text": "เพิ่ม .gitignore แล้วถือว่าประวัติสะอาด"
      },
      {
        "id": "o03",
        "text": "ลบ token ใน commit ใหม่แล้วถือว่า token ใช้ไม่ได้"
      }
    ],
    "correct": [
      "o01"
    ],
    "why": "การลบใน commit ใหม่ไม่เพิกถอน credential ที่หลุด"
  },
  {
    "id": "D006.01-P01-R1",
    "lesson": "D006.01",
    "prompt": "ก่อนเลือกเทคโนโลยี ควรเริ่มจากอะไร?",
    "type": "single",
    "options": [
      {
        "id": "o01",
        "text": "Stakeholder และปัญหาที่ตรวจได้"
      },
      {
        "id": "o02",
        "text": "จำนวน agent ที่ต้องการ"
      },
      {
        "id": "o03",
        "text": "จำนวน library ที่ติดตั้งได้"
      }
    ],
    "correct": [
      "o01"
    ],
    "why": "เริ่มจากความต้องการผู้ใช้ ไม่ใช่ชื่อเครื่องมือ"
  },
  {
    "id": "D006.02-P01-R1",
    "lesson": "D006.02",
    "prompt": "User story ใดระบุคุณค่าต่อผู้ใช้ได้ครบ?",
    "type": "single",
    "options": [
      {
        "id": "o01",
        "text": "ผู้ค้นคว้าต้องการค้นเลขเอกสารและเปิดต้นทางเพื่อยืนยันข้อมูล"
      },
      {
        "id": "o02",
        "text": "ใช้ React และเพิ่มปุ่ม 5 ปุ่ม"
      },
      {
        "id": "o03",
        "text": "สร้างระบบใหญ่ที่สุดก่อน"
      }
    ],
    "correct": [
      "o01"
    ],
    "why": "User story ระบุผู้ใช้ ความต้องการ และประโยชน์"
  },
  {
    "id": "D006.03-P01-R1",
    "lesson": "D006.03",
    "prompt": "ข้อใดเป็น nonfunctional requirement?",
    "type": "single",
    "options": [
      {
        "id": "o01",
        "text": "การจำกัดสิทธิ์และการรักษาข้อความต้นฉบับ"
      },
      {
        "id": "o02",
        "text": "กดค้นด้วยเลขเอกสาร"
      },
      {
        "id": "o03",
        "text": "เปิดรายการผลค้นหา"
      }
    ],
    "correct": [
      "o01"
    ],
    "why": "Nonfunctional ระบุคุณลักษณะหรือข้อจำกัดของระบบ"
  },
  {
    "id": "D006.04-P01-R1",
    "lesson": "D006.04",
    "prompt": "ใน vertical slice แรกควรพักอะไรได้โดยไม่ตัดเงื่อนไขจำเป็น?",
    "type": "single",
    "options": [
      {
        "id": "o01",
        "text": "เพิ่มโมเดล AI ตัวที่สองที่ยังไม่จำเป็น"
      },
      {
        "id": "o02",
        "text": "ตรวจสิทธิ์ข้อมูล"
      },
      {
        "id": "o03",
        "text": "รักษาต้นฉบับ"
      }
    ],
    "correct": [
      "o01"
    ],
    "why": "Non-goals ตัดงานไม่จำเป็น แต่ไม่ตัด safety/integrity"
  },
  {
    "id": "D006.05-P01-R1",
    "lesson": "D006.05",
    "prompt": "Acceptance criteria ข้อใดตรวจได้ชัดที่สุด?",
    "type": "single",
    "options": [
      {
        "id": "o01",
        "text": "ค้น DEMO-1 พบหนึ่งรายการและข้อความตรง fixture พร้อมป้ายสมมติ"
      },
      {
        "id": "o02",
        "text": "ค้นได้ดีและสวยงาม"
      },
      {
        "id": "o03",
        "text": "ระบบทันสมัย"
      }
    ],
    "correct": [
      "o01"
    ],
    "why": "เกณฑ์ตรวจรับต้องมีผลที่สังเกตได้"
  },
  {
    "id": "D006.06-P01-R1",
    "lesson": "D006.06",
    "prompt": "MVP สำหรับการค้นเอกสารควรเริ่มจากอะไร?",
    "type": "single",
    "options": [
      {
        "id": "o01",
        "text": "ข้อมูลหนึ่งรายการที่ได้รับอนุญาต → ค้น → เปิดอ่าน"
      },
      {
        "id": "o02",
        "text": "สร้าง agent orchestration ทุกตัวก่อน"
      },
      {
        "id": "o03",
        "text": "ยกเลิกการตรวจ source เพื่อให้เร็ว"
      }
    ],
    "correct": [
      "o01"
    ],
    "why": "เลือก vertical slice ขั้นต่ำที่ทดสอบคุณค่าได้"
  },
  {
    "id": "D006.07-P01-R1",
    "lesson": "D006.07",
    "prompt": "งาน B ต้องรอ A แต่ A ต้องรอ B สถานะใดถูก?",
    "type": "single",
    "options": [
      {
        "id": "o01",
        "text": "Dependency เป็นวงจร ต้องแก้ก่อนจัดลำดับ"
      },
      {
        "id": "o02",
        "text": "เริ่ม B เสมอเพราะอยู่หลัง A"
      },
      {
        "id": "o03",
        "text": "ยืนยัน critical path ได้แม้ไม่มีระยะเวลา"
      }
    ],
    "correct": [
      "o01"
    ],
    "why": "Dependency cycle ไม่มีลำดับ topological ที่ถูกต้อง; CPM ต้องมีระยะเวลา"
  },
  {
    "id": "D007.01-P01-R1",
    "lesson": "D007.01",
    "prompt": "Architecture ที่สื่อสารได้ควรแสดงอะไร?",
    "type": "single",
    "options": [
      {
        "id": "o01",
        "text": "องค์ประกอบ หน้าที่ ขอบเขต และความสัมพันธ์"
      },
      {
        "id": "o02",
        "text": "รายชื่อเครื่องมือเท่านั้น"
      },
      {
        "id": "o03",
        "text": "จำนวนบรรทัดโค้ด"
      }
    ],
    "correct": [
      "o01"
    ],
    "why": "Architecture ไม่ใช่รายการเทคโนโลยี"
  },
  {
    "id": "D007.02-P01-R1",
    "lesson": "D007.02",
    "prompt": "ภาพเป้าหมาย Thai Legal แสดง parser และ database แต่ยังไม่มีผลตรวจ ควรระบุอย่างไร?",
    "type": "single",
    "options": [
      {
        "id": "o01",
        "text": "Proposed/unknown แยกจากระบบที่ตรวจจริง"
      },
      {
        "id": "o02",
        "text": "Verified เพราะวาดลูกศรครบ"
      },
      {
        "id": "o03",
        "text": "Production-ready เพราะมีชื่อ database"
      }
    ],
    "correct": [
      "o01"
    ],
    "why": "ภาพเป้าหมายไม่ยืนยันการทำงานจริง"
  },
  {
    "id": "D007.03-P01-R1",
    "lesson": "D007.03",
    "prompt": "ไฟล์ SESSION_STATE ระบุ commit เก่า ควรทำอะไร?",
    "type": "single",
    "options": [
      {
        "id": "o01",
        "text": "ตรวจ HEAD, branch และหลักฐานจริงก่อนรับงาน"
      },
      {
        "id": "o02",
        "text": "ใช้ข้อความเดิมแทนการตรวจ Git"
      },
      {
        "id": "o03",
        "text": "สรุปว่าทุกอย่างผ่านตาม README"
      }
    ],
    "correct": [
      "o01"
    ],
    "why": "ไฟล์ handoff อาจล้าสมัย"
  },
  {
    "id": "D007.04-P01-R1",
    "lesson": "D007.04",
    "prompt": "ผล fixture test ผ่าน ยืนยันอะไร?",
    "type": "single",
    "options": [
      {
        "id": "o01",
        "text": "พฤติกรรมตามชุดข้อมูลทดลองและขอบเขตทดสอบ"
      },
      {
        "id": "o02",
        "text": "ข้อมูลจริงทั้งหมดถูกต้อง"
      },
      {
        "id": "o03",
        "text": "ระบบ production พร้อมใช้งาน"
      }
    ],
    "correct": [
      "o01"
    ],
    "why": "Fixture ไม่พิสูจน์การทำงานกับข้อมูลจริง"
  },
  {
    "id": "D007.05-P01-R1",
    "lesson": "D007.05",
    "prompt": "Handoff ที่ AI ตัวใหม่รับงานได้ควรมีอะไรบ้าง?",
    "type": "multiple",
    "options": [
      {
        "id": "o01",
        "text": "repo/branch/SHA ที่ตรวจแล้ว"
      },
      {
        "id": "o02",
        "text": "หลักฐาน ข้อจำกัด และ next action ที่ตรวจรับได้"
      },
      {
        "id": "o03",
        "text": "token และรหัสผ่าน"
      },
      {
        "id": "o04",
        "text": "ให้ AI สองตัวแก้ branch เดียวกันทันที"
      }
    ],
    "correct": [
      "o01",
      "o02"
    ],
    "why": "ส่งบริบทขั้นต่ำที่ตรวจได้ ไม่เผย secret"
  },
  {
    "id": "D007.06-P01-R1",
    "lesson": "D007.06",
    "prompt": "AI อ้าง Tests 100/100 แต่มีเพียง README และ fixture logs ควรสรุปอย่างไร?",
    "type": "single",
    "options": [
      {
        "id": "o01",
        "text": "คำกล่าวอ้างเรื่องความพร้อมจริงยังไม่รองรับ"
      },
      {
        "id": "o02",
        "text": "AI โกหกแน่นอน"
      },
      {
        "id": "o03",
        "text": "production ผ่านเพราะจำนวน test สูง"
      }
    ],
    "correct": [
      "o01"
    ],
    "why": "ระบุ gap และการตรวจถัดไปที่เล็กที่สุด ไม่กล่าวหาหรือรับรองเกินหลักฐาน"
  },
  {
    "id": "D007.07-P01-R1",
    "lesson": "D007.07",
    "prompt": "คะแนน G01 ถึง 80 แต่ไม่มีหลักฐาน cross-device จริง ควรตัดสินอย่างไร?",
    "type": "single",
    "options": [
      {
        "id": "o01",
        "text": "ยังไม่ผ่าน mandatory gate ต้องซ่อมหรือบันทึก BLOCKED"
      },
      {
        "id": "o02",
        "text": "ผ่านเพราะคะแนนถึงเกณฑ์"
      },
      {
        "id": "o03",
        "text": "ใช้ CI fixture แทนหลักฐานผู้เรียนได้"
      }
    ],
    "correct": [
      "o01"
    ],
    "why": "เกณฑ์คะแนนและ mandatory ต้องครบแยกกัน"
  }
];
const briefs={"D001.01":["ทดลองเครื่องคิดเลขในบทนี้","แยกตัวเลขที่ป้อน การคำนวณ และผลลัพธ์"],"D001.02":["เปิด Task Manager บน Windows วัดสามช่วงตาม Lab","เทียบ CPU/RAM/Disk พร้อมหน่วยและเวลา ไม่เดาสาเหตุจากค่าเดียว"],"D001.03":["ตรวจ shell ที่เปิดอยู่และตำแหน่งก่อนใช้คำสั่ง","แยก Windows/PowerShell กับ Linux/WSL"],"D001.04":["เปิดและปิดเฉพาะหน้าต่างทดลองของตน","เปรียบเทียบ process ที่เห็น โดยไม่สั่งหยุดงานอื่น"],"D001.05":["ใช้เครื่องมือสาธิตและสังเกตเว็บที่โต้ตอบได้","อธิบายว่าทำไม WebApp ไม่ต้องมีฐานข้อมูลทุกกรณี"],"D001.06":["ลองสาธิตการค้นแบบพบ ไม่พบ และ error ในบทนี้","แยกหน้าเว็บที่เปิดได้ออกจากผล API; ตัวอย่างเป็น fixture"],"D001.07":["ตรวจคำกล่าวอ้างจาก AI เทียบกับผลที่สังเกตได้","ถ้าไม่มีผลรัน ให้ระบุยังไม่ตรวจสอบ"],"D001.08":["สร้าง Product Vision จากปัญหาจริงหนึ่งเรื่อง","ผู้ใช้ ปัญหา วิธีช่วย ผลที่สังเกตได้ และข้อจำกัด"],"D002.01":["สำรวจชื่อไฟล์และนามสกุลใน sandbox ของบท","ไม่เปิดไฟล์ที่ไม่รู้ที่มา; ชื่อไม่รับรองเนื้อหา"],"D002.02":["สร้างและอ่าน docs/note.txt จากสองตำแหน่งตาม Lab","ข้อความตรงกัน แต่ relative path ต่างกัน"],"D002.03":["เปิด PowerShell ปกติและตรวจ working directory","รู้ว่า Terminal เป็นส่วนติดต่อ และ shell ตีความคำสั่ง"],"D002.04":["อ่านไฟล์ด้วย Get-Content -LiteralPath ใน sandbox","ข้อความตรงกับไฟล์ที่ตั้งใจอ่าน"],"D002.05":["ตรวจ CWD และไฟล์ปลายทางก่อนเขียน","เมื่อชื่อชนให้หยุด ไม่เขียนทับ"],"D002.06":["ตรวจผลคำสั่งทันทีเมื่อรัน native program ตามบท","อย่านำ LASTEXITCODE ค้างมาสรุปผล"],"D002.07":["จำแนกคำสั่งอ่าน/เขียน/ลบจากตัวอย่างในบท","ไม่รันคำสั่ง recursive delete ที่ไม่เข้าใจ"],"D003.01":["เปิด workspace และ Integrated Terminal","Get-Location ตรงตำแหน่งงานที่ตั้งใจ"],"D003.02":["ตรวจ Python interpreter แยกจาก extension","บันทึกรุ่นจริงหรือ MISSING"],"D003.03":["ตรวจ Node.js และรัน Hello ตาม Lab","เห็นข้อความและ exit status จาก runtime จริง"],"D003.04":["อ่านตัวอย่าง venv และแยก package environment","ไม่เข้าใจผิดว่า venv คือ security sandbox; ไม่ติดตั้งเพิ่มโดยไม่จำเป็น"],"D003.05":["ตรวจการค้นหาคำสั่ง Python/Node ตาม Lab","เมื่อไม่พบ บันทึก MISSING ก่อนเลือกทางแก้"],"D003.06":["เปลี่ยน Hello แล้วรันซ้ำ","เทียบ output ก่อน/หลัง ไม่ตัดสินจาก exit 0 อย่างเดียว"],"D003.07":["อ่านสถานะ Docker/Supabase ตามบท","แยก Running จาก connection/query; บทนี้ไม่บังคับติดตั้ง"],"D004.01":["เปิด local HTTP Lab ที่ได้รับอนุญาต","แยก Browser client กับ Python server"],"D004.02":["ดู URL ของ Lab","ชี้ host, port และ path ได้"],"D004.03":["ตรวจ scheme ของ URL และขอบเขต loopback","แยก HTTP ฝึกจาก HTTPS production ไม่ส่งข้อมูลลับ"],"D004.04":["เปิด Network ดู GET และ response","ระบุ method, status และ Content-Type"],"D004.05":["เปรียบเทียบ HTML กับ JSON ของ local Lab","เห็นข้อมูลที่ Browser ใช้สร้าง DOM"],"D004.06":["ตรวจ DOM และ Console โดยไม่รันโค้ดแปลกปลอม","แยกการเปลี่ยนใน Browser จากการเปลี่ยน source/server"],"D004.07":["เปิด Network และดู Fetch/XHR ตาม Lab","ดู Headers/Response; ไม่คัดลอก Cookie หรือ HAR ดิบ"],"D004.08":["รันตัววัดผลฝึกในเว็บด้านล่าง แล้วทำ HTTP Lab จริงตามบท","แยก 200 ที่ว่าง, 404, 500 และ connection failure; คะแนนฝึกไม่ใช่ผลรัน HTTP จริง"],"D005.01":["ตรวจ local commit และ remote ใน learning repo","แยก commit ออกจาก push"],"D005.02":["Clone learning repo ตามสิทธิ์และ guard ในบท","ตรวจ origin และ working directory ก่อนแก้ไฟล์"],"D005.03":["แก้ไฟล์เดียว แล้ว stage เฉพาะไฟล์นั้นตาม Lab","ตรวจ staged diff ก่อน commit"],"D005.04":["รัน git status/diff/log/rev-parse ตามบท","ใช้ SHA ระบุ revision ไม่ใช่หลักฐานว่า test ผ่าน"],"D005.05":["ตรวจ branch และ origin ก่อน push","ปลายทางเป็น learning repo ที่ได้รับอนุญาต"],"D005.06":["ทำ fetch/pull --ff-only ใน learning repo ตาม Lab","เมื่อประวัติแยกกัน ให้หยุด ไม่ force/reset"],"D005.07":["ทำ round-trip มือถือและคอมตาม Lab","เทียบ branch, SHA และไฟล์จริงทั้งสองอุปกรณ์"],"D005.08":["ตรวจรายการไฟล์ก่อน commit","ไม่ส่ง secret; credential ที่หลุดต้อง revoke/rotate ตามสิทธิ์"],"D006.01":["เลือกผู้ใช้หนึ่งกลุ่มและปัญหาหนึ่งข้อ","แยกปัญหาจริงออกจากความชอบเครื่องมือ"],"D006.02":["เขียน user story ใน Product Slice Studio","ผู้ใช้ ความต้องการ และประโยชน์ครบ"],"D006.03":["ระบุ FR และ NFR ใน Studio","FR คือสิ่งที่ทำ; NFR คือคุณลักษณะหรือข้อจำกัด"],"D006.04":["เลือก scope และ non-goals รอบแรก","ตัดงานที่ไม่จำเป็น ไม่ตัด safety และ source integrity"],"D006.05":["เขียน acceptance case พบ/ไม่พบและข้อมูลตรงต้นทาง","ผลตรวจได้และไม่สัญญาเกินหลักฐาน"],"D006.06":["เลือก vertical slice จากข้อมูลหนึ่งรายการไปถึงหน้าผลค้น","เห็นประโยชน์ผู้ใช้ครบเส้นทาง ไม่สร้างทุก feature ก่อน"],"D006.07":["จัด dependency ใน Studio แล้วตรวจกรณีวงจร","ลำดับงานทำได้; ไม่อ้าง critical path เชิงเวลาเมื่อไม่มี duration"],"D007.01":["วาดภาพระบบที่ตรวจจริงและภาพเป้าหมายแยกกัน","แต่ละส่วนมีหน้าที่ ขอบเขต และความสัมพันธ์"],"D007.02":["ตามเส้นทางข้อมูลจาก source ไปถึง reader","ระบุจุดผิดพลาดและสิ่งที่ยังไม่ยืนยัน"],"D007.03":["อ่าน README/CURRENT/SESSION_STATE ตามสิทธิ์และตรวจ HEAD","ไฟล์ส่งต่อและ commit ตรงกับงานจริง"],"D007.04":["แยกคำกล่าวอ้าง ไฟล์งาน และผลทดสอบ","ไม่ให้ fixture หรือ SHA แทนหลักฐานระบบจริง"],"D007.05":["สร้าง Handoff ใน Studio และส่งต่อ AI ตามข้อกำหนดเดิม","AI ตัวใหม่ได้ objective, SHA, evidence, blocker และ next action"],"D007.06":["วิเคราะห์ F01 ด้วยหลักฐานที่มี","เสนอการตรวจถัดไปที่เล็กที่สุด ไม่เดาหรือรับรอง"],"D007.07":["ทำข้อสอบอิสระและตรวจ mandatory ตาม G01 เดิม","คะแนนอย่างน้อย 80 และเงื่อนไขจริงครบ; แบบฝึกไม่แทน Gate"]};
const speech=["เป้าหมายของเราคือแก้ปัญหาอะไร; สิ่งที่เห็นจริงคืออะไร; อะไรยังไม่ทราบ","ผมตรวจตำแหน่งก่อนใช้คำสั่ง เพราะไม่ต้องการเขียนทับงานอื่น","ผมตรวจ runtime แยกจาก editor; ผลที่รันได้คือ…; สิ่งที่ยังขาดคือ…","หน้าเว็บเปิดได้ แต่ API อาจผิดพลาด; ผมจะดู request, status และ response ก่อนสรุป","ผมตรวจ branch และ SHA ก่อนส่งงาน; ข้อจำกัดคือการ commit ไม่เท่ากับ push","ผมเลือกขอบเขตนี้เพราะตอบโจทย์ผู้ใช้; งานที่พักไว้คือ…; เกณฑ์รับงานคือ…","ข้อเสนอของผมคือ… เพราะ…; ข้อแลกเปลี่ยนคือ…; หลักฐานและการตรวจถัดไปคือ…"];
const version='W01-R1',key='BTD-Practice-'+version;
const valid=(q,arr)=>Array.isArray(arr)&&arr.every(x=>q.options.some(o=>o.id===x))&&new Set(arr).size===arr.length&&(q.type==='multiple'||arr.length<=1);
function read(){try{const x=JSON.parse(localStorage.getItem(key)||'{}');return x&&typeof x==='object'&&!Array.isArray(x)?x:{}}catch{return {}}}
function write(state){try{localStorage.setItem(key,JSON.stringify(state));return true}catch{return false}}
function make(tag,text,p){const e=document.createElement(tag);if(text!==null)e.textContent=text;if(p)p.append(e);return e}
function shuffle(items){const a=items.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function isCorrect(q,sel){return sel.length===q.correct.length&&q.correct.every(x=>sel.includes(x))}
function mount(parent,lesson,anchor){const q=bank.find(x=>x.lesson===lesson);if(!q||parent.querySelector('#btd-practice'))return;
 const state=read(),saved=state[q.id];let selected=valid(q,saved?.selected)?saved.selected.slice():[],checked=saved?.checked===true&&selected.length>0;
 let order=Array.isArray(saved?.order)&&saved.order.length===q.options.length&&new Set(saved.order).size===q.options.length&&saved.order.every(id=>q.options.some(o=>o.id===id))?saved.order.slice():shuffle(q.options.map(o=>o.id));
 const box=make('section',null,null);box.id='btd-practice';box.className='btd-practice';if(anchor&&parent.contains(anchor))anchor.after(box);else parent.append(box);
 make('h3','ลองตอบก่อนลงมือจริง',box);
 const brief=briefs[lesson];if(brief){const intro=make('div',null,box);intro.className='btd-brief';const task=make('p','ลงมือ: '+brief[0],intro);task.className='btd-action';make('p','ดูผล: '+brief[1],intro)}
 const deep=make('details',null,box);make('summary','ฝึกสื่อสารกับทีม (ไม่ต้องส่งรายงานเพิ่ม)',deep);make('p',speech[Number(lesson.slice(1,4))-1],deep);make('p','แบบฝึกเลือกตอบ '+q.lesson+' · ไม่ใช่ข้อสอบ G01 · บันทึกเฉพาะ Browser นี้',box).className='btd-practice-note';
 const fs=make('fieldset',null,box);make('legend',q.prompt,fs);if(q.type==='multiple')make('p','เลือกได้หลายข้อ (ต้องครบและไม่เลือกข้อผิด)',fs);
 const inputs=[];
 for(const id of order){const opt=q.options.find(o=>o.id===id);const l=make('label',null,fs);const input=make('input',null,l);input.type=q.type==='multiple'?'checkbox':'radio';input.name='practice-'+q.id;input.value=id;input.checked=selected.includes(id);make('span',opt.text,l);inputs.push(input)}
 const button=make('button','ตรวจคำตอบ',box);button.type='button';button.id='practice-check';
 const result=make('p','',box);result.id='practice-result';result.setAttribute('role','status');result.setAttribute('aria-live','polite');
 const notice=make('p','',box);notice.className='btd-practice-note';
 function persist(){const current=read();current[q.id]={selected,checked,order,version};notice.textContent=write(current)?'บันทึกแบบฝึกในเครื่องนี้แล้ว · ยังไม่ Sync บัญชี':'บันทึกใน Browser ไม่ได้ · ผลนี้อยู่เฉพาะหน้าปัจจุบัน'}
 function show(){button.disabled=!selected.length;result.textContent=checked?(isCorrect(q,selected)?'ถูกต้อง — ':'ยังไม่ถูกครบ — ')+q.why:''}
 for(const input of inputs)input.onchange=()=>{selected=inputs.filter(x=>x.checked).map(x=>x.value);checked=false;persist();show()};
 button.onclick=()=>{if(!selected.length)return;checked=true;persist();show()};
 show();if(saved)notice.textContent='อ่านแบบฝึกที่บันทึกใน Browser นี้';
 if(lesson==='D004.08')mountEval(box);
}
// Small deterministic classifier exercise; synthetic records, no HTTP/network call.
function mountEval(box){
 const s=make('section',null,box);s.className='btd-eval';s.id='btd-eval';
 make('h3','ทดลองวัดผลก่อน–หลัง',s);make('p','WEB RUN + FIXTURE · ประมวลผล JavaScript จริงบนข้อมูลสมมติ 5 กรณี ไม่ได้ส่ง HTTP และไม่ใช่ผล G01',s);
 make('p','โจทย์: ระบบต้องแยกผลค้นพบ ไม่พบ และข้อผิดพลาด เพื่อให้ผู้ใช้ได้รับข้อความที่ถูกต้อง',s);
 const cases=[
  {label:'200 มีข้อมูล',status:200,count:1,expected:'พบ'},
  {label:'200 ไม่มีข้อมูล',status:200,count:0,expected:'ไม่พบ'},
  {label:'404',status:404,count:0,expected:'ไม่พบทรัพยากร'},
  {label:'500',status:500,count:0,expected:'ข้อผิดพลาด server'},
  {label:'Connection failure',status:null,count:null,expected:'เชื่อมต่อไม่ได้'}
 ];
 const methods={baseline:x=>x.status===200?'พบ':'ไม่พบ',improved:x=>x.status===null?'เชื่อมต่อไม่ได้':x.status===500?'ข้อผิดพลาด server':x.status===404?'ไม่พบทรัพยากร':x.status===200?(x.count>0?'พบ':'ไม่พบ'):'ไม่ทราบ'};
 const controls=make('div',null,s);
 const a=make('button','รัน A: ดูเพียง 200 / ไม่ใช่ 200',controls);a.type='button';a.id='eval-baseline';
 const b=make('button','รัน B: แยก status และจำนวนข้อมูล',controls);b.type='button';b.id='eval-improved';
 const score=make('p','ยังไม่ได้ทดลอง',s);score.id='eval-score';score.setAttribute('role','status');
 const results=make('div',null,s);results.id='eval-cases';
 let prior=null;
 function run(mode){results.replaceChildren();let correct=0;
 for(const x of cases){const actual=methods[mode](x),ok=actual===x.expected;if(ok)correct++;make('p',x.label+' · คาดหวัง '+x.expected+' · ได้ '+actual+' · '+(ok?'ตรง':'ไม่ตรง'),results)}
 if(mode==='baseline')prior=correct;
 score.textContent='วิธี '+(mode==='baseline'?'A':'B')+': '+correct+'/'+cases.length+' ตรงผลที่คาดหวัง'+(mode==='improved'&&prior!==null?' · เทียบ A '+prior+'/'+cases.length:'')+' (เฉพาะ fixture นี้)';
 }
 a.onclick=()=>run('baseline');b.onclick=()=>run('improved');
 make('p','ลอง A แล้ว B โดยใช้ชุดเดียวกัน สังเกตกรณีที่เปลี่ยนจากผิดเป็นถูก จากนั้นกลับไปทำ DevTools Lab จริงของวัน ไม่ต้องจัดทำไฟล์รายงานเพิ่ม',s);
}
window.BTDPractice=Object.freeze({mount,questionsForDay(day){return JSON.parse(JSON.stringify(bank.filter(q=>Number(q.lesson.slice(1,4))===day)))}});
})();
