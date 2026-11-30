'use strict';
// Formative practice only. No official exam key, no client-assigned grade or gate.
(()=>{
function create(api){
 const $=id=>document.getElementById(id), root=$('cloud-learning'), daySelect=$('cloud-day'), note=$('cloud-note'), questions=$('cloud-questions'), status=$('cloud-save-status'), submitted=$('cloud-submit-status');
 let actor=null,day=1,rev=0,answers={},preview=null,dirty=false,loading=false,inflight=false,blocked=false,conflict=false,timer=null,epoch=0,requestId=null,submittedRevision=null;
 const bank=d=>window.BTDPractice.questionsForDay(d), clone=v=>JSON.parse(JSON.stringify(v));
 const obj=v=>v&&typeof v==='object'&&!Array.isArray(v);
 const valid=(q,v)=>Array.isArray(v)&&v.length>0&&new Set(v).size===v.length&&v.every(x=>q.options.some(o=>o.id===x))&&(q.type==='multiple'||v.length===1);
 const canonical=v=>Object.fromEntries(Object.keys(v).sort().map(k=>[k,v[k].slice().sort()]));
 const payload=()=>({schema:1,kind:'BTD-W01-FORMATIVE',answers:canonical(answers),note:note.value});
 function parse(v,d){
  if(!obj(v)||v.schema!==1||v.kind!=='BTD-W01-FORMATIVE'||!obj(v.answers)||typeof v.note!=='string'||v.note.length>4000||Object.keys(v).some(k=>!['schema','kind','answers','note'].includes(k)))throw Error('unsupported payload');
  const qs=bank(d);for(const [k,sel] of Object.entries(v.answers))if(!qs.some(q=>q.id===k&&valid(q,sel)))throw Error('unsupported answer');
  return {schema:1,kind:v.kind,answers:canonical(v.answers),note:v.note};
 }
 const blank=()=>({schema:1,kind:'BTD-W01-FORMATIVE',answers:{},note:''});
 const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
 const tell=s=>{status.textContent=s};
 function make(tag,text,parent){const e=document.createElement(tag);if(text!==null)e.textContent=text;if(parent)parent.append(e);return e}
 function resetPreview(){preview=null;$('cloud-import-preview').textContent='';$('cloud-consent').checked=false}
 function controls(){
  const working=!!actor&&!loading&&!inflight&&!blocked&&!conflict;
  daySelect.disabled=!actor||loading||inflight||dirty;note.disabled=!working;
  questions.querySelectorAll('input').forEach(x=>x.disabled=!working);
  $('cloud-save').disabled=!working||!dirty;
  $('cloud-reload').disabled=!actor||loading||inflight;
  $('cloud-preview').disabled=!working;
  $('cloud-consent').disabled=!working||!preview;
  $('cloud-import').disabled=!working||!preview||!$('cloud-consent').checked||!Object.keys(preview).length;
  $('cloud-submit').disabled=!working||dirty||rev<1||Object.keys(answers).length!==bank(day).length||submittedRevision===rev;
 }
 for(let i=1;i<=7;i++){const o=make('option','D'+String(i).padStart(3,'0'),daySelect);o.value=String(i)}
 function render(){
  questions.replaceChildren();const qs=bank(day);
  for(const [idx,q] of qs.entries()){
   const fs=make('fieldset',null,questions);fs.className='cloud-question';fs.dataset.question=q.id;
   make('legend',q.lesson+' · '+q.prompt,fs);
   if(q.type==='multiple')make('p','เลือกหลายข้อได้',fs);
   const order=q.options.slice();const offset=(idx+day)%order.length;order.push(...order.splice(0,offset));
   const inputs=[];
   for(const o of order){const label=make('label',null,fs),input=make('input',null,label);input.type=q.type==='multiple'?'checkbox':'radio';input.name='cloud-'+q.id;input.value=o.id;input.checked=(answers[q.id]||[]).includes(o.id);make('span',o.text,label);inputs.push(input)}
   const feedback=make('p','',fs);feedback.className='cloud-feedback';
   function explain(){const sel=answers[q.id]||[];feedback.textContent=sel.length?(sel.length===q.correct.length&&q.correct.every(x=>sel.includes(x))?'ถูกต้อง — ':'ยังไม่ถูกครบ — ')+q.why:''}
   for(const input of inputs)input.onchange=()=>{const sel=inputs.filter(x=>x.checked).map(x=>x.value);if(sel.length)answers[q.id]=sel;else delete answers[q.id];explain();change()};
   explain();
  }
  $('cloud-lesson').href=day===1?'index.html':'d'+String(day).padStart(3,'0')+'.html';
  controls();
 }
 function cancel(){clearTimeout(timer);timer=null}
 function change(){if(!actor||blocked||conflict)return;dirty=true;requestId=null;submittedRevision=null;submitted.textContent='';resetPreview();tell('มีคำตอบที่ยังไม่บันทึก');cancel();timer=setTimeout(()=>save(),650);controls()}
 async function fetchDay(d,id){const rows=await api('/rest/v1/btd_lesson_progress?select=learner_id,day,revision,payload&learner_id=eq.'+encodeURIComponent(id)+'&day=eq.'+d);if(!Array.isArray(rows)||rows.length>1)throw Error('invalid rows');if(!rows.length)return {revision:0,data:blank()};const row=rows[0];if(row.learner_id!==id||row.day!==d||!Number.isInteger(row.revision)||row.revision<1)throw Error('invalid identity');return {revision:row.revision,data:parse(row.payload,d)}}
 async function load(d){
  if(!actor||inflight||loading)return;cancel();const e=++epoch,id=actor;loading=true;blocked=true;conflict=false;resetPreview();tell('กำลังอ่านจาก Cloud…');controls();
  try{const x=await fetchDay(d,id);if(e!==epoch||actor!==id)return;day=d;daySelect.value=String(d);rev=x.revision;answers=clone(x.data.answers);note.value=x.data.note;dirty=false;blocked=false;requestId=null;submittedRevision=null;submitted.textContent='';tell(rev?'อ่านจาก Cloud แล้ว · revision '+rev:'ยังไม่มีคำตอบบน Cloud');render()}
  catch{if(e!==epoch)return;blocked=true;day=d;daySelect.value=String(d);tell('อ่านข้อมูลไม่ได้หรือรูปแบบข้อมูลเดิมไม่รองรับ — ไม่เขียนทับข้อมูล Cloud');}
  finally{if(e===epoch){loading=false;controls()}}
 }
 async function save(){
  cancel();if(!actor||!dirty||inflight||loading||blocked||conflict)return false;
  const e=epoch,id=actor,d=day,expected=rev,sent=payload();inflight=true;tell('กำลังบันทึก…');controls();
  try{const n=await api('/rest/v1/rpc/btd_save_draft',{method:'POST',body:{p_day:d,p_expected_revision:expected,p_payload:sent}});if(e!==epoch||actor!==id)return false;if(n!==expected+1)throw Error('invalid revision');rev=n;dirty=!same(payload(),sent);tell(dirty?'มีคำตอบที่ยังไม่บันทึก':'บันทึกแล้ว · revision '+rev);return !dirty}
  catch(err){if(e!==epoch||actor!==id)return false;
   if(err.code==='40001'||err.http===409){try{const latest=await fetchDay(d,id);if(e!==epoch||actor!==id)return false;if(same(latest.data,sent)){rev=latest.revision;dirty=!same(payload(),sent);tell(dirty?'มีคำตอบที่ยังไม่บันทึก':'อ่านยืนยันคำตอบที่บันทึกแล้ว · revision '+rev);return !dirty}}catch{}if(e!==epoch||actor!==id)return false;conflict=true;tell('ข้อมูล Cloud เปลี่ยนจากอุปกรณ์อื่น — คงคำตอบบนหน้านี้ไว้ ไม่เขียนทับ; อ่านข้อมูลล่าสุดเมื่อพร้อม')}
   else tell('ยังไม่ยืนยันการบันทึก — คำตอบอยู่บนหน้านี้ กดบันทึกตอนนี้เพื่อลองใหม่');
   return false;
  }finally{if(e===epoch){inflight=false;controls()}}
 }
 daySelect.onchange=()=>{if(dirty){daySelect.value=String(day);return}load(Number(daySelect.value))};
 note.oninput=change;
 $('cloud-save').onclick=()=>save();
 $('cloud-reload').onclick=()=>{if(dirty&&!confirm('อ่านข้อมูลจาก Cloud และทิ้งการแก้ไขที่ยังไม่ได้บันทึกในหน้านี้หรือไม่?'))return;load(day)};
 $('cloud-preview').onclick=()=>{
  resetPreview();try{const raw=localStorage.getItem('BTD-Practice-W01-R1');if(raw&&raw.length>2000000)throw Error('size');const local=JSON.parse(raw||'{}');if(!obj(local))throw Error('invalid');
   const next={};for(const q of bank(day)){const saved=local[q.id];if(!answers[q.id]&&saved?.version==='W01-R1'&&valid(q,saved.selected))next[q.id]=saved.selected.slice()}
   preview=next;$('cloud-import-preview').textContent=Object.keys(next).length?bank(day).filter(q=>next[q.id]).map(q=>q.lesson+': '+q.options.filter(o=>next[q.id].includes(o.id)).map(o=>o.text).join(' / ')).join('\n'):'ไม่มีคำตอบเดิมที่ยังว่างบน Cloud';
  }catch{$('cloud-import-preview').textContent='อ่านคำตอบเดิมไม่ได้ — ไม่มีการนำเข้า'}controls();
 };
 $('cloud-consent').onchange=controls;
 $('cloud-import').onclick=()=>{if(!preview||!$('cloud-consent').checked||blocked||conflict||inflight||loading)return;for(const [id,sel] of Object.entries(preview))if(!answers[id])answers[id]=sel.slice();render();change()};
 $('cloud-submit').onclick=async()=>{
  if($('cloud-submit').disabled)return;const e=epoch,id=actor;inflight=true;requestId=requestId||crypto.randomUUID();submitted.textContent='กำลังส่ง…';controls();
  try{const result=await api('/rest/v1/rpc/btd_submit',{method:'POST',body:{p_day:day,p_revision:rev,p_request_id:requestId}});if(e!==epoch||id!==actor)return;if(typeof result!=='string'||!/^[0-9a-f-]{36}$/i.test(result))throw Error('invalid response');submittedRevision=rev;submitted.textContent='ส่งสำเนาแบบฝึก revision '+rev+' แล้ว — รอตรวจ ไม่ใช่ G01 PASS'}
  catch(err){if(e!==epoch)return;if(err.code==='40001'||err.http===409){conflict=true;tell('revision เปลี่ยนไป — อ่านข้อมูลล่าสุดก่อนส่งใหม่')}submitted.textContent='ยังไม่ยืนยันการส่ง ลองใหม่ด้วย request เดิมเมื่อพร้อม'}
  finally{if(e===epoch){inflight=false;controls()}}
 };
 function close(){++epoch;cancel();actor=null;rev=0;answers={};note.value='';dirty=false;loading=false;inflight=false;blocked=false;conflict=false;requestId=null;submittedRevision=null;questions.replaceChildren();resetPreview();submitted.textContent='';tell('');root.hidden=true;controls()}
 return Object.freeze({open(id){if(actor===id&&!root.hidden)return;close();actor=id;root.hidden=false;day=1;daySelect.value='1';load(1)},close,hasUnsaved:()=>dirty||inflight||loading,isBusy:()=>inflight||loading});
}
window.BTDCloudLearning=Object.freeze({create});
})();
