'use strict';
(()=>{
const info=[["D001","Computer Fundamentals","ผลวัด Task Manager สามช่วงพร้อมหน่วย/เวลา; ภาพระบบและจุดล้มเหลว; Product Vision; Q1–3"],["D002","File System","sandbox ใหม่; อ่าน note.txt สองตำแหน่ง; second.txt; ประเภทคำสั่ง; Q1–3"],["D003","VS Code & Runtime","workspace/CWD; inventory; Hello ก่อน/หลังและ exit; สองบรรทัด; Q1–3"],["D004","HTTP & DevTools","GET HTML/JSON, 404, 500; Network error หลังหยุด server; Q1–3"],["D005","Git & GitHub","private learning repo ที่ได้รับอนุญาต; SHA และไฟล์จริงทั้งสองอุปกรณ์; Q1–3"],["D006","Requirements & MVP","product-slice.md; user story, FR/NFR, scope, backlog, acceptance, งานพัก, AI review; Q1–3"],["D007","Architecture & G01","สองภาพ architecture, F01, CURRENT/SESSION_STATE, cross-AI จริง, Q1–7, G01 reviewer record"]],uat=[["mobile","มือถือ: เปิดบทเรียน ค้น D004.07 เลือกบทและกลับสารบัญ; ข้อความไม่ถูกตัด"],["keyboard","คอม: ใช้ Tab / Shift+Tab / Enter ไปยังเมนูและช่องกรอก; มองเห็น focus"],["thai","ตรวจภาษาไทยและคัดลอกข้อความตัวอย่างที่ไม่มีข้อมูลลับ เปรียบเทียบข้อความต้นฉบับ"],["backup","ส่งออก JSON ของวันหนึ่งและนำเข้าในอุปกรณ์อีกเครื่องด้วยความยินยอม; ตรวจข้อมูลตรงกันโดยไม่ทับงานเดิม"],["real","สังเกตการใช้งานจริง: ขั้นตอนที่เข้าใจผิด ข้อผิดพลาด และสิ่งที่ต้องแก้"]];
const selected=new Map(),$=id=>document.getElementById(id);
const plain=v=>v&&typeof v==='object'&&!Array.isArray(v);
const key=day=>day==='D001'?'BTD-D001-Live-Web-R2':'BTD-'+day+'-Web-R1';
const file=day=>day==='D001'?'index.html':day.toLowerCase()+'.html';
function el(tag,text,parent){const e=document.createElement(tag);if(text!==null)e.textContent=text;if(parent)parent.append(e);return e}
function button(text,p,fn){const e=el('button',text,p);e.type='button';e.onclick=fn;return e}
function message(s){$('message').textContent=s}
function validate(day,raw){
 if(!plain(raw)||raw.schema!==1)throw Error('schema');
 if(day==='D001'){
  if(raw.day!==undefined&&raw.day!=='D001')throw Error('day');
  if(!plain(raw.records)||!Array.isArray(raw.prep)||!Array.isArray(raw.challenge)||Object.keys(raw.records).some(k=>!/^D001\\.0[1-8]$/.test(k)))throw Error('D001');
 }else if(raw.day!==day||!plain(raw.fields))throw Error('day');
 // Copy only, not a trust/assessment check. Do not import into lesson storage.
 return JSON.parse(JSON.stringify(raw));
}
function set(day,raw,source){const data=validate(day,raw);selected.set(day,{day,source,data});$('consent').checked=false;refresh();message(day+' รับสำเนาแล้ว — ยังไม่ตรวจรับ')}
function refresh(){for(const [day] of info){const x=selected.get(day);$('status-'+day).textContent=x?'มีสำเนา ('+x.source+') — NOT VERIFIED':'ยังไม่ได้รวบรวม';$('preview-'+day).textContent=x?JSON.stringify(x.data,null,2):'ไม่มีข้อมูล';$('remove-'+day).disabled=!x}
 $('summary').textContent=selected.size+'/7 วันมีสำเนา — ไม่ใช่จำนวนวันสอบผ่าน';$('export').disabled=!selected.size||!$('consent').checked}
for(const [day,title,req] of info){const p=el('section',null,$('days'));p.className='card day-card';const h=el('h3',day+' — '+title,p);const link=el('a','เปิดบทเรียน',p);link.href=file(day);
 el('p',req,p);const status=el('p','',p);status.id='status-'+day;
 const controls=el('div',null,p);controls.className='actions';
 button('อ่านจาก Browser นี้',controls,()=>{try{const raw=localStorage.getItem(key(day));if(!raw)throw Error('missing');if(raw.length>2000000)throw Error('size');set(day,JSON.parse(raw),'Browser นี้')}catch{message(day+' ไม่พบข้อมูลที่อ่านได้ หรือข้อมูลไม่ถูกต้อง; สำเนาเดิมไม่เปลี่ยน')}});
 const rm=button('เอาสำเนาออก',controls,()=>{selected.delete(day);$('consent').checked=false;refresh();message('เอาสำเนาออกแล้ว ไม่ลบข้อมูลบทเรียน')});rm.id='remove-'+day;
 const label=el('label','เลือก JSON ของ '+day,p);label.htmlFor='import-'+day;const input=el('input',null,p);input.id=label.htmlFor;input.type='file';input.accept='.json,application/json';input.onchange=async()=>{const f=input.files?.[0];if(!f)return;try{if(f.size>2000000)throw Error('size');set(day,JSON.parse(await f.text()),'ไฟล์ JSON')}catch{message(day+' ปฏิเสธไฟล์ผิดวัน/ผิดรูปแบบ/เกิน 2 MB; สำเนาเดิมไม่เปลี่ยน')}finally{input.value=''}};
 const d=el('details',null,p);el('summary','ตรวจข้อมูลที่จะส่งออก',d);const pre=el('pre','',d);pre.id='preview-'+day;
}
for(const [id,title] of uat){const p=el('section',null,$('checks'));p.className='card';const l=el('label',title,p);l.htmlFor='uat-'+id;const s=el('select',null,p);s.id=l.htmlFor;for(const v of ['NOT TESTED','OBSERVED OK','ISSUE','BLOCKED']){const o=el('option',v,s);o.value=v}const ll=el('label','ผลที่เห็นจริง / หลักฐาน',p);ll.htmlFor='note-'+id;const t=el('textarea',null,p);t.id=ll.htmlFor}
function download(){if(!$('consent').checked||!selected.size)return;const output={schema:1,kind:'BTD-WEEK01-EVIDENCE',curriculum:'V1.2 R2',createdAt:new Date().toISOString(),status:'NOT VERIFIED',days:info.map(([day])=>selected.get(day)).filter(Boolean),uat:{device:$('device').value,issues:$('issues').value,checks:uat.map(([id,title])=>({id,title,reportedStatus:$('uat-'+id).value,actual:$('note-'+id).value}))},limitations:'Learner supplied copies; no assessment, authentication, automatic upload or certification. Other artifacts sent separately.'};
 const u=URL.createObjectURL(new Blob([JSON.stringify(output,null,2)],{type:'application/json'}));const a=el('a',null,document.body);a.href=u;a.download='Week01-evidence.json';a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),1000);message('ส่งออกชุดสำเนาแล้ว — ส่งให้ผู้ตรวจแบบส่วนตัวเท่านั้น')}
$('consent').onchange=refresh;$('export').onclick=download;$('clear').onclick=()=>{if(!confirm('ล้างชุดรวบรวมและบันทึก UAT ในหน้านี้? ไม่ลบข้อมูลบทเรียน'))return;selected.clear();$('device').value='';$('issues').value='';for(const [id] of uat){$('uat-'+id).value='NOT TESTED';$('note-'+id).value=''}$('consent').checked=false;refresh();message('ล้างชุดรวบรวมแล้ว')};
for(const id of ['device','issues',...uat.flatMap(([k])=>['uat-'+k,'note-'+k])])$(id).addEventListener('input',()=>{$('consent').checked=false;refresh()});
refresh();
})();
