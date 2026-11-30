import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { createServer } from 'node:http';
import { randomUUID } from 'node:crypto';
import { chromium } from 'playwright';
if(process.env.GITHUB_ACTIONS!=='true'||!process.env.BTD_STATUS_FILE)throw Error('Disposable Actions runner only');
const s=JSON.parse(await readFile(process.env.BTD_STATUS_FILE,'utf8'));
const url=s.API_URL,anon=s.ANON_KEY||s.PUBLISHABLE_KEY,service=s.SERVICE_ROLE_KEY;
assert.equal(url,'http://127.0.0.1:54321');assert(anon&&service);
const pass=randomUUID()+'aA7!', emails=['a','b','reviewer','pending'].map(x=>x+'-'+randomUUID()+'@example.com');
let checks=0;const ok=name=>{checks++;console.log('PASS '+name)};
async function call(path,{key=anon,token,method='GET',body}={}){
 const headers={apikey:key,Accept:'application/json'};if(token)headers.Authorization='Bearer '+token;if(body!==undefined)headers['Content-Type']='application/json';
 const res=await fetch(url+path,{method,headers,body:body===undefined?undefined:JSON.stringify(body),signal:AbortSignal.timeout(15000),redirect:'error'});const t=await res.text();let data=null;try{data=t?JSON.parse(t):null}catch{}return {status:res.status,ok:res.ok,data};
}
const users=[];
for(const email of emails){const x=await call('/auth/v1/admin/users',{key:service,token:service,method:'POST',body:{email,password:pass,email_confirm:true}});assert(x.ok,'admin create failed '+x.status);assert.match(x.data.id,/^[0-9a-f-]{36}$/i);users.push(x.data.id)}
const containers=execFileSync('docker',['ps','--filter','name=^/supabase_db_','--format','{{.Names}}'],{encoding:'utf8'}).trim().split('\n');assert.equal(containers.length,1);assert.match(containers[0],/^supabase_db_[A-Za-z0-9_-]+$/);
const db=sql=>execFileSync('docker',['exec','-i',containers[0],'psql','-U','postgres','-d','postgres','-v','ON_ERROR_STOP=1'],{input:sql,stdio:['pipe','pipe','pipe']});
const [A,B,R,P]=users;
db("insert into public.btd_profiles(id,role,display_name) values ('"+A+"','learner','Fixture A'),('"+B+"','learner','Fixture B'),('"+R+"','reviewer','Fixture Reviewer');insert into public.btd_enrollments(learner_id,reviewer_id) values('"+A+"','"+R+"'),('"+B+"',null);");
async function login(i){const x=await call('/auth/v1/token?grant_type=password',{method:'POST',body:{email:emails[i],password:pass}});assert(x.ok,'sign-in failed '+x.status);assert(typeof x.data.access_token==='string');return x.data.access_token}
const [ta,tb,tr,tp]=await Promise.all(users.map((_,i)=>login(i)));ok('01 real Auth signed sessions for four synthetic users');
const invalid=await call('/auth/v1/token?grant_type=password',{method:'POST',body:{email:emails[0],password:'incorrect-password'}});assert(!invalid.ok);ok('02 invalid password denied');
const who=await call('/auth/v1/user',{token:ta});assert.equal(who.data.id,A);ok('03 authenticated identity from Auth service');
const read=async(token,table,query='')=>call('/rest/v1/'+table+'?'+query,{token});
const aProfile=await read(ta,'btd_profiles','select=id,role');assert(aProfile.ok);assert.deepEqual(aProfile.data,[{id:A,role:'learner'}]);ok('04 real API own profile only');
const bProfile=await read(tb,'btd_profiles','select=id,role&id=eq.'+A);assert(bProfile.ok);assert.deepEqual(bProfile.data,[]);ok('05 learner B cannot see A profile');
const pending=await read(tp,'btd_profiles','select=id');assert(pending.ok);assert.deepEqual(pending.data,[]);ok('06 signed but unprovisioned account denied');
const rpc=(token,name,body)=>call('/rest/v1/rpc/'+name,{token,method:'POST',body});
const save=await rpc(ta,'btd_save_draft',{p_day:1,p_expected_revision:0,p_payload:{answer:'ไทย fixture'}});assert(save.ok);assert.equal(save.data,1);ok('07 actor-bound draft RPC over real API');
const stale=await rpc(ta,'btd_save_draft',{p_day:1,p_expected_revision:0,p_payload:{answer:'stale'}});assert(!stale.ok);const reread=await read(ta,'btd_lesson_progress','select=payload,revision');assert.equal(reread.data[0].payload.answer,'ไทย fixture');ok('08 revision conflict preserves data');
const br=await read(tb,'btd_lesson_progress','select=learner_id');assert(br.ok);assert.deepEqual(br.data,[]);const rr=await read(tr,'btd_lesson_progress','select=learner_id');assert(rr.ok);assert.deepEqual(rr.data,[]);ok('09 cross-user and reviewer draft isolation');
const sub=await rpc(ta,'btd_submit',{p_day:1,p_revision:1,p_request_id:randomUUID()});assert(sub.ok);const submitted=await read(tr,'btd_submissions','select=id,learner_id');assert(submitted.ok);assert.deepEqual(submitted.data,[{id:sub.data,learner_id:A}]);const sb=await read(tb,'btd_submissions','select=id');assert.deepEqual(sb.data,[]);ok('10 assigned reviewer sees submitted snapshot, B cannot');
const fake=await rpc(ta,'btd_review',{p_submission_id:sub.data,p_request_id:randomUUID(),p_score:100,p_decision:'reviewed',p_feedback:'fake'});assert(!fake.ok);ok('11 learner cannot grant score');
const reviewed=await rpc(tr,'btd_review',{p_submission_id:sub.data,p_request_id:randomUUID(),p_score:85,p_decision:'reviewed',p_feedback:'fixture feedback'});assert(reviewed.ok);const visible=await read(ta,'btd_reviews','select=score');assert(visible.ok);assert.deepEqual(visible.data,[{score:85}]);ok('12 assigned reviewer score visible to learner');
const escalation=await call('/rest/v1/btd_profiles?id=eq.'+A,{token:ta,method:'PATCH',body:{role:'reviewer'}});assert(!escalation.ok);ok('13 direct role escalation denied');
const keys=await call('/rest/v1/question_keys?select=*',{token:ta});assert(!keys.ok);ok('14 private key table not exposed through public API');
// Synthetic assessment seed is deliberately separate from production migration.
db(await readFile('supabase/tests/assessment_fixture.sql','utf8'));
const cat=await rpc(ta,'btd_assessment_catalog',{});assert(cat.ok);assert.equal(cat.data.length,1);assert.equal(cat.data[0].assessment_id,'FIXTURE-COLORS');ok('29 only open assessment listed');
const exam=await rpc(ta,'btd_get_assessment',{p_assessment_id:'FIXTURE-COLORS',p_version:1});assert(exam.ok);assert.equal(exam.data.questions.length,2);for(const q of exam.data.questions){assert.deepEqual(Object.keys(q).sort(),['id','options','prompt','type']);for(const o of q.options)assert.deepEqual(Object.keys(o).sort(),['id','text'])}ok('30 sanitized questions no key fields');
const badRole=await rpc(tr,'btd_get_assessment',{p_assessment_id:'FIXTURE-COLORS',p_version:1});assert(!badRole.ok);const anonCat=await rpc(undefined,'btd_assessment_catalog',{});assert(!anonCat.ok);ok('31 reviewer and anonymous cannot take assessment');
const grade=(t,body)=>rpc(t,'btd_grade_assessment',body);
const body={p_assessment_id:'FIXTURE-COLORS',p_version:1,p_request_id:randomUUID(),p_answers:{q1:['x'],q2:['a','c']}};
for(const invalid of [{q1:['x']},{q1:['x'],q2:['a','a']},{q1:['x'],q2:['invalid']},{q1:['x','y'],q2:['a','c']},{q1:['x'],q2:['a','c'],extra:[]}]){const x=await grade(ta,{...body,p_answers:invalid});assert(!x.ok);assert.equal(x.data.code,'22023')}
assert.deepEqual((await read(ta,'btd_assessment_attempts','select=id')).data,[]);ok('32 missing duplicate unknown and invalid answers rejected without attempt');
const partial=await grade(tb,{...body,p_request_id:randomUUID(),p_answers:{q1:['y'],q2:['c','a']}});assert(partial.ok);assert.equal(partial.data.correct_count,1);assert.equal(partial.data.question_count,2);ok('33 exact-set multi scoring independent of option order');
const retryB={...body,p_request_id:randomUUID(),p_answers:{q1:['x'],q2:['a','b','c']}};
const repeat=await grade(tb,retryB);assert(!repeat.ok);assert.equal(repeat.data.code,'55000');ok('34 one attempt per published version');
const cannotScore=await call('/rest/v1/btd_assessment_attempts?id=eq.'+partial.data.id,{token:tb,method:'PATCH',body:{correct_count:2}});assert(!cannotScore.ok);assert.deepEqual((await read(ta,'btd_assessment_attempts','select=id')).data,[]);assert.deepEqual((await read(tr,'btd_assessment_attempts','select=id')).data,[]);ok('35 score immutable and unassigned attempt hidden');
const closed=await grade(ta,{...body,p_assessment_id:'FIXTURE-CLOSED'});assert(!closed.ok);ok('36 closed assessment denied');
// Use the actual account page; only substitute runtime config for this isolated server.
const allowed={'/account.html':'account.html','/assets/account.js':'assets/account.js','/assets/formal-assessment.js':'assets/formal-assessment.js','/assets/practice.js':'assets/practice.js','/assets/cloud-learning.js':'assets/cloud-learning.js','/assets/account.css':'assets/account.css','/assets/day.css':'assets/day.css'};
const server=createServer(async(req,res)=>{const path=new URL(req.url,'http://localhost').pathname;try{
 if(path==='/assets/cloud-config.js'){res.writeHead(200,{'Content-Type':'application/javascript; charset=utf-8'});res.end('window.BTD_CLOUD=Object.freeze('+JSON.stringify({enabled:true,url,publishableKey:anon})+');');return}
 const f=allowed[path];if(!f){res.writeHead(404);res.end();return}
 res.writeHead(200,{'Content-Type':f.endsWith('.js')?'application/javascript; charset=utf-8':f.endsWith('.css')?'text/css; charset=utf-8':'text/html; charset=utf-8'});res.end(await readFile(f));
 }catch{res.writeHead(500);res.end()}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const browser=await chromium.launch();try{
 const context=await browser.newContext({viewport:{width:390,height:844}}),page=await context.newPage();const errors=[];page.on('pageerror',e=>errors.push(String(e)));
 const pageUrl='http://127.0.0.1:'+server.address().port+'/account.html';
 await page.goto(pageUrl);
 const signIn=async i=>{await page.locator('#account-email').fill(emails[i]);await page.locator('#account-password').fill(pass);await page.locator('#account-login').click()};
 await signIn(0);await page.waitForFunction(()=>document.getElementById('account-role').textContent.includes('ผู้เรียน'));assert.equal(await page.locator('#account-password').inputValue(),'');assert(await page.evaluate(()=>localStorage.length===0&&sessionStorage.length===0));ok('15 browser login with real Auth, role from API, no persisted token/password');
 await page.locator('#account-logout').click();await page.waitForFunction(()=>document.getElementById('account-status').textContent.includes('ออกจากระบบ'));assert(await page.locator('#account-profile').isHidden());ok('16 browser logout hides identity');
 await signIn(2);await page.waitForFunction(()=>document.getElementById('account-role').textContent.includes('ผู้ตรวจ'));ok('17 reviewer role read through real RLS');
 db("update public.btd_profiles set active=false where id='"+R+"';");
 await page.locator('#account-recheck').click();await page.waitForFunction(()=>document.getElementById('account-status').textContent.includes('ยืนยันสิทธิ์ล่าสุดไม่ได้'));assert(await page.locator('#account-profile').isHidden());ok('18 revoked profile fails closed');
 await signIn(3);await page.waitForFunction(()=>document.getElementById('account-status').textContent.includes('เข้าสู่ระบบไม่ได้'));assert(await page.locator('#account-profile').isHidden());assert.deepEqual(errors,[]);ok('19 unprovisioned signed user blocked in browser');
 // Cloud workspace uses existing signed Auth session and real PostgreSQL RPC.
 await signIn(0);await page.waitForFunction(()=>document.getElementById('cloud-save-status').textContent.includes('ไม่เขียนทับ'));
 assert(await page.locator('#cloud-note').isDisabled());ok('20 incompatible prior draft protected');
 await page.locator('#cloud-day').selectOption('2');await page.waitForFunction(()=>document.getElementById('cloud-save-status').textContent.includes('ยังไม่มีคำตอบบน Cloud'));
 const question=page.locator('[data-question="D002.01-P01-R1"]');await question.locator('input[value="o01"]').check();
 await page.waitForFunction(()=>document.getElementById('cloud-save-status').textContent.includes('บันทึกแล้ว · revision 1'));
 const cloudRead=await read(ta,'btd_lesson_progress','select=revision,payload&day=eq.2');assert.equal(cloudRead.data[0].revision,1);assert.deepEqual(cloudRead.data[0].payload.answers['D002.01-P01-R1'],['o01']);ok('21 automatic save and real API readback');
 // Second browser has its own memory-only session.
 const ctx2=await browser.newContext({viewport:{width:1280,height:900}}),page2=await ctx2.newPage();
 await page2.goto(pageUrl);await page2.locator('#account-email').fill(emails[0]);await page2.locator('#account-password').fill(pass);await page2.locator('#account-login').click();await page2.waitForFunction(()=>document.getElementById('cloud-save-status').textContent.includes('ไม่เขียนทับ'));await page2.locator('#cloud-day').selectOption('2');await page2.waitForFunction(()=>document.getElementById('cloud-save-status').textContent.includes('revision 1'));
 assert(await page2.locator('[data-question="D002.01-P01-R1"] input[value="o01"]').isChecked());ok('22 second browser reads saved answers after signed login');
 await page2.locator('#cloud-note').fill('ผลทดลองเครื่องที่สอง');await page2.waitForFunction(()=>document.getElementById('cloud-save-status').textContent.includes('revision 2'));
 await page.locator('#cloud-note').fill('ข้อมูลค้างเครื่องแรก');await page.waitForFunction(()=>document.getElementById('cloud-save-status').textContent.includes('ข้อมูล Cloud เปลี่ยน'));
 assert.equal(await page.locator('#cloud-note').inputValue(),'ข้อมูลค้างเครื่องแรก');assert.equal((await read(ta,'btd_lesson_progress','select=payload&day=eq.2')).data[0].payload.note,'ผลทดลองเครื่องที่สอง');ok('23 concurrent stale browser cannot overwrite newer data');
 page.once('dialog',d=>d.accept());await page.locator('#cloud-reload').click();await page.waitForFunction(()=>document.getElementById('cloud-save-status').textContent.includes('อ่านจาก Cloud แล้ว · revision 2'));assert.equal(await page.locator('#cloud-note').inputValue(),'ผลทดลองเครื่องที่สอง');ok('24 explicit conflict recovery');
 const legacy=JSON.stringify({'D002.01-P01-R1':{version:'W01-R1',selected:['o02']},'D002.02-P01-R1':{version:'W01-R1',selected:['o01']}});
 await page.evaluate(v=>localStorage.setItem('BTD-Practice-W01-R1',v),legacy);
 await page.locator('#cloud-learning details summary').click();await page.locator('#cloud-preview').click();assert(await page.locator('#cloud-import').isDisabled());assert.match(await page.locator('#cloud-import-preview').textContent(),/D002\.02/);assert(!((await page.locator('#cloud-import-preview').textContent()).includes('D002.01')));
 assert.equal((await read(ta,'btd_lesson_progress','select=revision&day=eq.2')).data[0].revision,2);
 await page.locator('#cloud-consent').check();await page.locator('#cloud-import').click();await page.waitForFunction(()=>document.getElementById('cloud-save-status').textContent.includes('revision 3'));
 const imported=(await read(ta,'btd_lesson_progress','select=payload&day=eq.2')).data[0].payload;assert.deepEqual(imported.answers['D002.01-P01-R1'],['o01']);assert.deepEqual(imported.answers['D002.02-P01-R1'],['o01']);assert.equal(await page.evaluate(()=>localStorage.getItem('BTD-Practice-W01-R1')),legacy);ok('25 consent-only import fills blanks and preserves original local records');
 assert(await page.locator('#cloud-submit').isDisabled());
 // Fill remaining questions; one debounced write then submit immutable snapshot.
 for(const fs of await page.locator('.cloud-question').all()){if(await fs.locator('input:checked').count()===0)await fs.locator('input').first().check()}
 await page.waitForFunction(()=>!document.getElementById('cloud-submit').disabled);
 await page.locator('#cloud-submit').click();await page.waitForFunction(()=>document.getElementById('cloud-submit-status').textContent.includes('รอตรวจ'));
 const sent=await read(ta,'btd_submissions','select=payload,draft_revision&day=eq.2');assert.equal(sent.data.length,1);assert.equal(Object.keys(sent.data[0].payload.answers).length,7);assert(await page.locator('#cloud-submit').isDisabled());ok('26 submit complete formative snapshot, no official grade');
 assert.deepEqual((await read(tb,'btd_lesson_progress','select=day&day=eq.2')).data,[]);assert.deepEqual((await read(tb,'btd_submissions','select=id&day=eq.2')).data,[]);ok('27 another learner cannot read saved answers or submission');
 await page.locator('#account-logout').click();await page.waitForFunction(()=>document.getElementById('account-status').textContent.includes('ออกจากระบบ'));assert(await page.locator('#cloud-learning').isHidden());assert.equal(await page.locator('#cloud-questions').count(),1);assert.equal(await page.locator('.cloud-question').count(),0);assert.equal(await page.locator('#cloud-note').inputValue(),'');ok('28 logout clears private cloud workspace');
 // Signed browser submission and server-side score; no public key.
 await signIn(0);await page.waitForFunction(()=>document.getElementById('formal-status').textContent.includes('เลือกแบบประเมิน'));
 await page.locator('#formal-select').selectOption('0');await page.locator('#formal-load').click();await page.waitForFunction(()=>document.querySelectorAll('[data-formal]').length===2);
 assert(await page.locator('#formal-submit').isDisabled());await page.locator('[data-formal="q1"] input[value="x"]').check();
 await page.locator('[data-formal="q2"] input[value="a"]').check();await page.locator('[data-formal="q2"] input[value="c"]').check();
 page.once('dialog',d=>d.accept());await page.locator('#formal-submit').click();await page.waitForFunction(()=>document.getElementById('formal-status').textContent.includes('บันทึกคะแนนแล้ว 2/2'));
 const result=await read(ta,'btd_assessment_attempts','select=id,request_id,answers,correct_count,question_count&assessment_id=eq.FIXTURE-COLORS');assert(result.ok);assert.equal(result.data.length,1);const stored=result.data[0];assert.equal(stored.correct_count,2);assert.match(await page.locator('#formal-history').textContent(),/2\/2/);ok('37 signed browser formal submit and persisted score');
 const replay=await grade(ta,{...body,p_request_id:stored.request_id,p_answers:stored.answers});assert(replay.ok);assert.equal(replay.data.id,stored.id);
 const changed=await grade(ta,{...body,p_request_id:stored.request_id,p_answers:{q1:['y'],q2:['a','c']}});assert(!changed.ok);assert.equal(changed.data.code,'22023');ok('38 exact retry idempotent changed replay denied');
 const reviewer2=await login(2).catch(()=>null); // Auth can still issue a token to inactive profile; RLS must deny it.
 if(reviewer2)assert.deepEqual((await read(reviewer2,'btd_assessment_attempts','select=id')).data,[]);
 db("update public.btd_profiles set active=true where id='"+R+"';");
 const reviewerResults=await read(tr,'btd_assessment_attempts','select=learner_id,correct_count');assert(reviewerResults.ok);assert.deepEqual(reviewerResults.data,[{learner_id:A,correct_count:2}]);ok('39 assigned reviewer reads only A score');
 assert.throws(()=>db("update btd_private.assessment_versions set title='changed' where assessment_id='FIXTURE-COLORS'"));db("update btd_private.assessment_versions set state='closed' where assessment_id='FIXTURE-COLORS'");assert.throws(()=>db("update btd_private.assessment_versions set state='open' where assessment_id='FIXTURE-COLORS'"));ok('40 published version immutable and cannot reopen');
 const closedReplay=await grade(ta,{...body,p_request_id:stored.request_id,p_answers:stored.answers});assert(closedReplay.ok);assert.equal(closedReplay.data.id,stored.id);ok('41 closed version preserves retry and prior grade');
 await page.locator('#account-logout').click();await page.waitForFunction(()=>document.getElementById('account-status').textContent.includes('ออกจากระบบ'));assert(await page.locator('#formal-assessment').isHidden());assert.equal(await page.locator('#formal-history').textContent(),'');ok('42 logout clears assessment data');
 await ctx2.close();assert.deepEqual(errors,[]);
 await context.close();
}finally{await browser.close();await new Promise(r=>server.close(r))}
console.log('BTD_AUTH_API_PASS='+checks+'; actual disposable local Supabase Auth/PostgREST/RLS, synthetic users, NOT hosted production');
