'use strict';
(()=>{const D=window.BTD_DAY,KEY='BTD-'+D.day+'-Web-R1', $=id=>document.getElementById(id);
const W=D.workspace?.kind==='product-slice'?D.workspace:null;
const rowIds=['A','B','C','D','E','F'],rowCols=[['task','งาน'],['deps','Dependency (ID คั่น comma; ว่างได้)'],['outcome','ผลที่ตรวจได้'],['blocker','Blocker (ไม่มีให้ระบุ NONE)'],['priority','Priority / เหตุผล']];
const workspaceKeys=W?[...W.fields.map(([k])=>'w.'+k),...rowIds.flatMap(id=>rowCols.map(([k])=>'w.'+id+'.'+k))]:[];
const navItems=[['start','เริ่มเรียน'],...D.lessons.map(l=>[l.id,l.id+' '+l.title]),['lab',D.labNav||'Live Lab · PowerShell'],...(W?[['studio','Product Slice Studio']]:[]),['assessment','โจทย์อิสระและแบบประเมิน'],['refs','แหล่งอ้างอิง']];
const allowed=new Set([...workspaceKeys,...D.lessons.flatMap(l=>[l.id+'.prediction',l.id+'.evidence']),...D.lab.flatMap(l=>[l.id+'.prediction',l.id+'.actual',l.id+'.debug']),...D.questions.map((_,i)=>'q'+i),'environment','commands','assessment','review','next','blocker']);
const fresh=()=>({schema:1,day:D.day,section:'start',fields:{},submission:'NOT ASSESSED'});
const clean=x=>{if(!x||x.schema!==1||x.day!==D.day||!x.fields||typeof x.fields!=='object'||Array.isArray(x.fields))throw Error('invalid evidence');const n=fresh();if(navItems.some(a=>a[0]===x.section))n.section=x.section;for(const k of allowed)if(typeof x.fields[k]==='string')n.fields[k]=x.fields[k].slice(0,30000);if(x.submission==='SUBMITTED FOR REVIEW'&&ready(n))n.submission=x.submission;return n};
const mandatory=['environment','commands',...D.lessons.filter(l=>l.type!=='EXTENSION').flatMap(l=>[l.id+'.prediction',l.id+'.evidence']),...D.lab.flatMap(l=>[l.id+'.prediction',l.id+'.actual',l.id+'.debug']),...D.questions.map((_,i)=>'q'+i),'assessment','next'];
function ready(x){return mandatory.every(k=>String(x.fields[k]||'').trim()&&!/^NOT EXECUTED$|^BLOCKED$/i.test(x.fields[k].trim()))&&!String(x.fields.blocker||'').trim()&&(!W||workspaceCheck(x).errors.length===0)}
let st=fresh();try{const raw=localStorage.getItem(KEY);if(raw)st=clean(JSON.parse(raw))}catch(e){$('storage').textContent='อ่านข้อมูลเดิมไม่ได้ กรุณา Import สำเนาที่ตรวจแล้ว'}
function msg(s){$('message').textContent=s}function save(){try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){$('storage').textContent='บันทึกถาวรไม่ได้ ส่งออก JSON ก่อนปิด'}}
function el(tag,text,parent,cls){const x=document.createElement(tag);if(text!=null)x.textContent=text;if(cls)x.className=cls;if(parent)parent.append(x);return x}
function button(text,parent,fn,id){const b=el('button',text,parent);b.type='button';if(id)b.id=id;b.onclick=fn;return b}
function field(parent,key,title){const l=el('label',title,parent);l.htmlFor='f-'+key;const t=el('textarea',null,parent);t.id=l.htmlFor;t.maxLength=30000;t.value=st.fields[key]||'';t.oninput=()=>{st.fields[key]=t.value;st.submission='NOT ASSESSED';save();if($('submit'))$('submit').disabled=!ready(st)};return t}
function go(id){st.section=id;save();render();$('content').scrollIntoView({block:'start'})}
function download(name,text,type){const u=URL.createObjectURL(new Blob([text],{type}));const a=el('a',null,document.body);a.href=u;a.download=name;a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),1000)}
async function copy(s){try{await navigator.clipboard.writeText(s);msg('คัดลอกแล้ว')}catch{download(D.day+'-copy.txt',s,'text/plain;charset=utf-8');msg('Clipboard ไม่พร้อม ส่งออกข้อความแทน')}}
function markdown(){return '# '+D.day+' evidence — '+st.submission+'\nข้อมูลผู้เรียนเอง ไม่ใช่ผลรับรอง\n'+[...allowed].map(k=>'## '+k+'\n'+(st.fields[k]||'NOT EXECUTED')).join('\n\n')}
function workspaceCheck(x){
 const errors=[],f=x.fields,v=k=>String(f['w.'+k]||'').trim(),filled=t=>!!t&&!/^(NOT EXECUTED|BLOCKED)$/i.test(t);
 for(const [k,label] of W.fields)if(!filled(v(k)))errors.push('กรอก '+label);
 const rows=rowIds.filter(id=>rowCols.some(([k])=>v(id+'.'+k)));
 if(rows.length<4||rows.length>6)errors.push('ต้องมี backlog 4–6 งาน');
 const deps={};
 for(const id of rows){
   for(const [k,label] of rowCols)if(k!=='deps'&&!filled(v(id+'.'+k)))errors.push(id+': กรอก '+label);
   deps[id]=v(id+'.deps').split(',').map(s=>s.trim().toUpperCase()).filter(Boolean);
   if(new Set(deps[id]).size!==deps[id].length)errors.push(id+': dependency ซ้ำ');
   for(const d of deps[id])if(!rows.includes(d))errors.push(id+': ไม่พบ dependency '+d);
 }
 const order=[],done=new Set();
 while(order.length<rows.length){const next=rows.find(id=>!done.has(id)&&deps[id].every(d=>done.has(d)));if(!next)break;done.add(next);order.push(next)}
 if(order.length!==rows.length)errors.push('Dependency มีวงจรหรืออ้างงานที่ไม่มี');
 return {errors,order,rows};
}
function workspaceMarkdown(){const f=st.fields,v=k=>String(f['w.'+k]||'').trim()||'NOT PROVIDED',r=workspaceCheck(st);
 const sections=W.fields.map(([k,label])=>'## '+label+'\n'+v(k));
 const rows=r.rows.map(id=>'### '+id+'\n'+rowCols.map(([k,label])=>'- '+label+': '+v(id+'.'+k)).join('\n'));
 return '# Product Slice — D006\nสถานะ: แผนของผู้เรียน / ยังไม่ตรวจรับ\n'+sections.join('\n\n')+'\n\n## Backlog\n'+rows.join('\n\n')+'\n\n## Dependency order (not duration-based CPM)\n'+r.order.join(' → ')+'\n';
}
function renderWorkspace(c){
 el('h2','Product Slice Studio',c);
 el('p','กรอกชิ้นงานของคุณเอง ไม่มีคำตอบสำเร็จรูป; ข้อมูลอยู่ใน Browser ไม่ส่งอัตโนมัติ',c,'warn');
 for(const [k,label] of W.fields)field(c,'w.'+k,label);
 el('h3','Backlog 4–6 งาน',c);
 el('p','กรอก A–F ตามงานจริง เว้นแถวที่ไม่ใช้ได้; dependency ใช้ ID คั่น comma; ไม่ต้องใส่ระยะเวลาเพราะวันนี้ฝึกลำดับก่อนหลัง',c);
 for(const id of rowIds){const p=el('section',null,c,'card');el('h3','Task '+id,p);for(const [k,label] of rowCols)field(p,'w.'+id+'.'+k,label)}
 const result=el('pre','ยังไม่ได้ตรวจ',c);result.id='workspace-check';
 function show(){const r=workspaceCheck(st);result.textContent=r.errors.length?r.errors.join('\n'):'โครงสร้างครบ / ลำดับที่เป็นไปได้: '+r.order.join(' → ')+'\nยังไม่ใช่ผลตรวจรับ requirement หรือ G01';return !r.errors.length}
 button('ตรวจความครบถ้วนและ Dependency',c,show,'workspace-validate');
 button('ส่งออก product-slice.md',c,()=>{if(show())download('product-slice.md',workspaceMarkdown(),'text/markdown;charset=utf-8')},'workspace-export');
 button('คัดลอก Product Slice',c,()=>{if(show())copy(workspaceMarkdown())},'workspace-copy');
 button('ไปโจทย์อิสระ',c,()=>go('assessment'));
}
function render(){const nav=$('nav');nav.replaceChildren();for(const [id,title] of navItems){let b=button(title,nav,()=>go(id));b.dataset.go=id;b.className=id===st.section?'active':'';if(id===st.section)b.setAttribute('aria-current','page')}
const c=$('content');c.replaceChildren();const l=D.lessons.find(l=>l.id===st.section);
if(l){el('small',l.id+' · '+(l.type||'CORE'),c,'muted');el('h2',l.title,c);el('p',l.core,c);field(c,l.id+'.prediction','ทำนาย / อธิบายก่อนทำ');const card=el('section',null,c,'card');el('h3',l.type==='EXTENSION'?'ความรู้เสริม (ไม่บังคับ)':'ลงมือจริง',card);for(const t of l.task)el('p',t,card);button('เปิด Live Lab',card,()=>go('lab'));field(c,l.id+'.evidence','ผลจริงและคำอธิบายของคุณ (ระบุ NOT EXECUTED หากยังไม่ได้ทำ)');const i=D.lessons.indexOf(l);button(i===D.lessons.length-1?'ไป Live Lab':'บทถัดไป',c,()=>go(D.lessons[i+1]?.id||'lab'))}
else if(st.section==='studio'&&W){renderWorkspace(c)}
else if(st.section==='lab'){el('h2','Live Lab — '+(D.labMode||'EXTERNAL REAL'),c);el('p',D.labNotice||'เว็บนี้ไม่ได้รัน PowerShell ให้คุณ ให้เปิด PowerShell ปกติบน Windows ใช้ session เดียวกัน รันทีละช่วงและตรวจผลก่อนต่อ ห้ามใช้กับ repository จริง',c,'warn');field(c,'environment',D.environmentLabel||'วันเวลา / OS / PowerShell version (ไม่ใส่ชื่อบัญชี)');if(W)button('เปิด Product Slice Studio',c,()=>go('studio'));for(const l of D.lab){let p=el('section',null,c,'card');p.id=l.id;el('h3',l.id+' — '+l.title,p);el('p','ผลกระทบ: '+l.effect,p);el('p','ก่อนรัน: '+l.pre,p);const prediction=field(p,l.id+'.prediction','คาดการณ์ก่อนรัน');for(const ex of l.examples||[]){el('h4',ex.name,p);el('pre',ex.code,p);const eb=button('คัดลอก '+ex.name,p,()=>{if(prediction.value.trim())copy(ex.code)});eb.disabled=!prediction.value.trim();prediction.addEventListener('input',()=>{eb.disabled=!prediction.value.trim()})}el('pre',l.code,p);const b=button(l.codeLabel||'คัดลอกคำสั่ง',p,()=>{if(prediction.value.trim())copy(l.code)},'copy-'+l.id);b.disabled=!prediction.value.trim();prediction.addEventListener('input',()=>{b.disabled=!prediction.value.trim()});el('p','Expected: '+l.expected,p);el('p','STOP: '+l.stop,p,'warn');field(p,l.id+'.actual','Actual: ผลที่เห็นจริง ปิดบัง path ส่วนตัว');field(p,l.id+'.debug','ตรวจซ้ำ / error / ข้อจำกัด')};field(c,'commands',D.commandLabel||'จำแนกคำสั่งและผลกระทบ read/create/modify/delete/network/privileged');field(c,'blocker','ปัญหาค้าง (ว่างเมื่อไม่มี)');button('ไปโจทย์อิสระ',c,()=>go('assessment'))}
else if(st.section==='assessment'){el('h2','Independent Challenge — '+D.assessmentId,c);el('p',D.assessmentNotice||'ทำเองก่อนเปิดเฉลยหรือถาม AI ให้ตอบแทน คะแนน 80/100 เป็น pilot ไม่แทน mandatory หรือ G01',c,'warn');D.questions.forEach((q,i)=>field(c,'q'+i,q+' — บันทึกคำตอบและผลจริง'));el('h3',D.assessmentTitle||'แบบประเมินเดิม A–E',c);el('pre',D.assessment,c);field(c,'assessment',D.assessmentFieldLabel||'คำตอบ A–E และหลักฐาน (ไม่ใส่คะแนนที่ยังไม่ได้ตรวจ)');field(c,'review','ผลจากผู้ตรวจจริง (ถ้ามี; เฉลยเก็บแยกจากหน้าเรียน)');field(c,'next','งานถัดไป / ข้อจำกัด');el('p','สถานะ: '+st.submission,c);const b=button('บันทึกหลักฐานรอตรวจ',c,()=>{if(!ready(st))return;st.submission='SUBMITTED FOR REVIEW';save();render();msg('บันทึกรอตรวจแล้ว ไม่ใช่ PASS')},'submit');b.disabled=!ready(st);button('คัดลอกหลักฐานให้ผู้ตรวจ',c,()=>copy(markdown()))}
else if(st.section==='refs'){el('h2','แหล่งอ้างอิง',c);el('p','จาก '+(D.sourceLabel||('DAY-'+D.day.slice(1)+'.md และ '+D.day+'_Assessment_R2.md / LDQS V1.1'))+'; ไม่ได้ตรวจ URL สดซ้ำในรอบนี้',c);for(const [name,url] of D.references){let a=el('a',name,el('p',null,c));a.href=url;a.target='_blank';a.rel='noopener noreferrer'}el('p',D.referenceNote||'คำสั่ง lab เพิ่ม guard ป้องกันการเขียนทับ; ยังไม่ได้ยืนยันบน Windows จริง',c,'warn')}
else{el('h2','เริ่ม '+D.day,c);el('p',D.prereq,c);el('p',D.orientation||'อ่านและวิเคราะห์บนมือถือได้ ส่วนผลจริงต้องกลับมาจาก PowerShell บน Windows ไม่มี PDF และไม่มี Terminal จำลอง',c);el('p','เป้าหมาย: '+(D.goal||'สร้าง sandbox อ่านไฟล์จากสองตำแหน่ง สร้าง second.txt เอง และจำแนกคำสั่งเสี่ยง'),c);el('p',D.safetyNotice||'ห้ามเปิด Administrator ห้ามลบไฟล์ ห้ามรันกับ Thai Legal ห้ามส่ง secret',c,'warn');button('เริ่ม '+D.lessons[0].id,c,()=>go(D.lessons[0].id))}}
$('title').textContent=D.day+' · '+D.title;$('export').onclick=()=>download(D.day+'_evidence.json',JSON.stringify(st,null,2),'application/json');$('exportMd').onclick=()=>download(D.day+'_evidence.md',markdown(),'text/markdown;charset=utf-8');$('import').onclick=()=>$('importFile').click();$('importFile').onchange=async()=>{const f=$('importFile').files[0];if(!f)return;try{if(f.size>2000000)throw Error('too large');const n=clean(JSON.parse(await f.text()));if(confirm('แทนข้อมูล '+D.day+' ใน Browser นี้? ส่งออกสำเนาก่อนหากจำเป็น')){st=n;save();render();msg('นำเข้าแล้ว ยังไม่ใช่ผลรับรอง')}}catch{msg('ไฟล์หลักฐานไม่ถูกต้องหรือเป็นคนละวัน')}finally{$('importFile').value=''}};render();
})();