import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
const target=process.argv[2]||'r4-pilot/index.html';
const bytes=await readFile(target);
const live=process.argv.includes('--live');
const url='https://audygeng-cyber.github.io/baby-to-dev/r4-pilot/';
const hash=b=>createHash('sha256').update(b).digest('hex');
if(live){let ok=false;for(let i=0;i<18;i++){try{const r=await fetch(url+'?audit='+process.env.GITHUB_SHA+'-'+i,{cache:'no-store'});ok=r.ok&&hash(Buffer.from(await r.arrayBuffer()))===hash(bytes)}catch{}if(ok)break;await new Promise(r=>setTimeout(r,10000))}assert(ok,'live bytes mismatch');console.log('R4_LIVE_BYTES_MATCH=1')}
const browser=await chromium.launch();
try{for(const viewport of [{width:390,height:844},{width:1280,height:900}]){
const context=await browser.newContext({viewport,acceptDownloads:true});const page=await context.newPage();const errors=[];page.on('pageerror',e=>errors.push(String(e)));
if(live)await page.goto(url);else await page.setContent(bytes.toString('utf8'));
assert(await page.locator('#home').isVisible());assert(await page.locator('#lesson').isHidden());assert.equal(await page.locator('#nav button').count(),8);
await page.locator('#begin').click();assert.match(await page.locator('#pos').textContent(),/ON00\.01/);assert(await page.locator('#story').isVisible());assert.equal(await page.locator('#total').textContent(),'3');assert.equal(await page.locator('#active').textContent(),'2');
await page.getByRole('button',{name:'เพิ่มสมาชิก',exact:true}).click();assert.equal(await page.locator('#total').textContent(),'4');assert.equal(await page.locator('#active').textContent(),'3');
await page.getByRole('button',{name:'เพิ่มสมาชิก',exact:true}).click();assert.match(await page.locator('#message').textContent(),/รหัสซ้ำ/);assert.equal(await page.locator('#total').textContent(),'4');
await page.locator('#mid').fill('M005');await page.locator('#mname').fill('');await page.getByRole('button',{name:'เพิ่มสมาชิก',exact:true}).click();assert.match(await page.locator('#message').textContent(),/ข้อมูลไม่ถูกต้อง/);assert.equal(await page.locator('#total').textContent(),'4');
await page.locator('#filter').selectOption('INACTIVE');assert.equal(await page.locator('#records tr').count(),1);assert.equal(await page.locator('#total').textContent(),'4');
const csvPromise=page.waitForEvent('download');await page.locator('#csv').click();const csv=await csvPromise;const csvBytes=await readFile(await csv.path());assert.equal(csv.suggestedFilename(),'members.csv');assert.match(csvBytes.toString(),/M004,สมาชิก D,ACTIVE/);
await page.locator('#file').setInputFiles({name:'invalid.csv',mimeType:'text/csv',buffer:Buffer.from('member_id,display_name,status\nM001,A,ACTIVE\nM001,B,INACTIVE\n')});await page.locator('#import').click();await page.waitForFunction(()=>document.getElementById('fileMessage').textContent.includes('รหัสซ้ำ'));assert.equal(await page.locator('#total').textContent(),'4');
await page.locator('#file').setInputFiles({name:'members.csv',mimeType:'text/csv',buffer:Buffer.from('member_id,display_name,status\nM001,สมาชิก A,ACTIVE\nM002,สมาชิก B,ACTIVE\nM003,สมาชิก C,INACTIVE\n')});await page.locator('#import').click();await page.waitForFunction(()=>document.getElementById('total').textContent==='3');assert.equal(await page.locator('#active').textContent(),'2');
await page.locator('#user').fill('เจ้าหน้าที่ชมรม');const cardPromise=page.waitForEvent('download');await page.locator('#exportCard').click();const card=await cardPromise;assert.match(await readFile(await card.path(),'utf8'),/เจ้าหน้าที่ชมรม/);
const cat=JSON.parse(await page.locator('#catalog').textContent());assert.equal(cat.length,7);assert.equal(cat[4].example.split('\n').length,4);
for(let i=0;i<7;i++){await page.locator('#nav button').nth(i+1).click();assert.match(await page.locator('#pos').textContent(),new RegExp(cat[i].id.replaceAll('.','\\.')));assert(await page.locator('#why').isVisible());assert.equal(await page.locator('#steps li').count(),3);assert.equal(await page.locator('#question input').count(),3);await page.locator('#question input').nth((cat[i].quiz.correct+1)%3).check();await page.locator('#check').click();assert.match(await page.locator('#feedback').textContent(),/ลองอีกครั้ง/);await page.locator('#question input').nth(cat[i].quiz.correct).check();await page.locator('#check').click();assert.match(await page.locator('#feedback').textContent(),/ถูกต้อง/);assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1))}
assert(await page.locator('#next').isDisabled());const sumPromise=page.waitForEvent('download');await page.locator('#summary').click();const sum=await sumPromise;assert.match(await readFile(await sum.path(),'utf8'),/สมาชิกทั้งหมด: 3/);
await page.locator('#nav button').nth(3).click();await page.locator('#provider').selectOption('gemini');assert.equal(await page.locator('#aiLink').getAttribute('href'),'https://gemini.google.com/');await page.locator('#provider').selectOption('other');assert(await page.locator('#aiLink').isHidden());
assert.deepEqual(errors,[]);await context.close();console.log((live?'R4_LIVE_PASS':'R4_SET_CONTENT_PASS')+' viewport='+viewport.width);
}}finally{await browser.close()}
