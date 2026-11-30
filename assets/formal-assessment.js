'use strict';
(()=>{
function create(api){
 const $=id=>document.getElementById(id),root=$('formal-assessment'),select=$('formal-select'),questions=$('formal-questions'),history=$('formal-history');
 let actor=null,epoch=0,busy=false,exam=null,answers={},requestId=null,sent=null,catalog=[],uncertain=false;
 const status=s=>{$('formal-status').textContent=s}, make=(tag,text,parent)=>{const e=document.createElement(tag);if(text!==null)e.textContent=text;parent.append(e);return e};
 const rpc=(name,body={})=>api('/rest/v1/rpc/'+name,{method:'POST',body});
 function controls(){select.disabled=busy||uncertain;$('formal-load').disabled=busy||uncertain||!select.value;$('formal-refresh').disabled=busy||uncertain;questions.querySelectorAll('input').forEach(i=>i.disabled=busy||uncertain);$('formal-submit').disabled=busy||!exam||(!uncertain&&!exam.questions.every(q=>answers[q.id]?.length));$('formal-submit').textContent=uncertain?'ลองส่งคำตอบเดิมอีกครั้ง':'ยืนยันส่งคำตอบ'}
 function clearExam(){exam=null;answers={};requestId=null;sent=null;uncertain=false;questions.replaceChildren()}
 function close(){epoch++;actor=null;busy=false;clearExam();catalog=[];select.replaceChildren();history.replaceChildren();root.hidden=true;status('');controls()}
 function renderHistory(rows){history.replaceChildren();if(!Array.isArray(rows))throw Error('invalid history');if(!rows.length)make('p','ยังไม่มีผลแบบประเมิน',history);for(const a of rows){if(a.learner_id!==actor||!Number.isInteger(a.correct_count)||!Number.isInteger(a.question_count)||a.question_count<1||a.correct_count<0||a.correct_count>a.question_count)throw Error('invalid result');make('p',a.assessment_id+' · รุ่น '+a.version+' · '+a.correct_count+'/'+a.question_count+' ('+Math.round(a.correct_count/a.question_count*100)+'%) · ไม่ใช่ G01',history)}}
 async function refresh(){
  if(!actor||busy||uncertain)return;const e=epoch;busy=true;controls();status('กำลังอ่านรายการ…');
  try{const [items,rows]=await Promise.all([rpc('btd_assessment_catalog'),api('/rest/v1/btd_assessment_attempts?select=learner_id,assessment_id,version,correct_count,question_count&learner_id=eq.'+encodeURIComponent(actor)+'&order=submitted_at.desc&limit=100')]);if(e!==epoch)return;if(!Array.isArray(items))throw Error('invalid catalog');catalog=items;select.replaceChildren();const blank=make('option','เลือกแบบประเมิน',select);blank.value='';for(const [i,v] of items.entries()){const o=make('option','D'+String(v.day).padStart(3,'0')+' · '+v.title,select);o.value=String(i)}renderHistory(rows);status(items.length?'เลือกแบบประเมินที่ต้องการ':'ยังไม่มีแบบประเมินเปิดให้ทำ หรือส่งแล้วทุกฉบับ')}
  catch{if(e===epoch)status('อ่านรายการหรือผลไม่ได้ — ไม่ยืนยันสถานะ')}
  finally{if(e===epoch){busy=false;controls()}}
 }
 async function load(){
  if(busy||uncertain||!select.value)return;if(Object.keys(answers).length&&!confirm('เปลี่ยนแบบประเมินและทิ้งคำตอบที่ยังไม่ได้ส่งหรือไม่?'))return;
  const item=catalog[Number(select.value)],e=epoch;if(!item)return;clearExam();busy=true;controls();status('กำลังเปิดแบบประเมิน…');
  try{const x=await rpc('btd_get_assessment',{p_assessment_id:item.assessment_id,p_version:item.version});if(e!==epoch)return;if(!x||x.assessment_id!==item.assessment_id||x.version!==item.version||!Array.isArray(x.questions)||!x.questions.length)throw Error('invalid exam');exam=x;make('h3',x.title,questions);
   for(const q of x.questions){const fs=make('fieldset',null,questions);fs.className='cloud-question';fs.dataset.formal=q.id;make('legend',q.prompt,fs);if(q.type==='multiple')make('p','เลือกได้หลายข้อ',fs);const inputs=[];const order=q.options.slice();for(let i=order.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[order[i],order[j]]=[order[j],order[i]]}
    for(const o of order){const label=make('label',null,fs),input=make('input',null,label);input.type=q.type==='multiple'?'checkbox':'radio';input.name='formal-'+q.id;input.value=o.id;make('span',o.text,label);inputs.push(input)}
    for(const input of inputs)input.onchange=()=>{const sel=inputs.filter(x=>x.checked).map(x=>x.value).sort();if(sel.length)answers[q.id]=sel;else delete answers[q.id];controls()};
   }status('ตอบให้ครบทุกข้อ แล้วตรวจทานก่อนส่ง');
  }catch{if(e===epoch){clearExam();status('เปิดแบบประเมินไม่ได้ — อาจส่งแล้วหรือปิดรับ')}}
  finally{if(e===epoch){busy=false;controls()}}
 }
 async function submit(){
  if($('formal-submit').disabled)return;
  if(!uncertain){if(!confirm('ส่งคำตอบฉบับนี้เพื่อให้ระบบตรวจคะแนน? ส่งได้หนึ่งครั้งต่อรุ่น'))return;requestId=crypto.randomUUID();sent=JSON.parse(JSON.stringify(answers))}
  const e=epoch;busy=true;uncertain=true;controls();status('กำลังตรวจคะแนน…');
  try{const x=await rpc('btd_grade_assessment',{p_assessment_id:exam.assessment_id,p_version:exam.version,p_request_id:requestId,p_answers:sent});if(e!==epoch)return;if(!x||typeof x.id!=='string'||!Number.isInteger(x.correct_count)||x.question_count!==exam.questions.length||x.correct_count<0||x.correct_count>x.question_count)throw Error('invalid result');const message='บันทึกคะแนนแล้ว '+x.correct_count+'/'+x.question_count+' — ไม่ใช่ G01';clearExam();busy=false;await refresh();if(e===epoch)status(message)}
  catch(err){if(e===epoch){if(err.code==='55000'||err.code==='22023'||err.code==='42501'){clearExam();busy=false;await refresh();if(e===epoch)status('ไม่สามารถส่งฉบับนี้ได้ — ตรวจผลที่บันทึกไว้หรือสอบถามผู้ดูแล')}else status('ยังไม่ยืนยันผล — คงคำตอบและ request เดิมไว้เพื่อลองส่งซ้ำ')}}
  finally{if(e===epoch){busy=false;controls()}}
 }
 select.onchange=controls;$('formal-load').onclick=load;$('formal-refresh').onclick=refresh;$('formal-submit').onclick=submit;
 return Object.freeze({open(id){if(actor===id&&!root.hidden)return;close();actor=id;root.hidden=false;refresh()},close,isBusy:()=>busy,hasUnsaved:()=>uncertain||Object.keys(answers).length>0});
}
window.BTDFormalAssessment=Object.freeze({create});
})();
