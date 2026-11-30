import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';

const live=process.argv.includes('--live');
const publicOrigin='https://audygeng-cyber.github.io/baby-to-dev/';
const files=['index.html','v3-practice-archive.html','r4-pilot/index.html','v3-preview/index.html','roadmap.html',...Array.from({length:6},(_,i)=>'d00'+(i+2)+'.html'),'account.html','week01-uat.html','labs/v3/http-server.py'];
const digest=b=>createHash('sha256').update(b).digest('hex');
const expected=new Map(await Promise.all(files.map(async f=>[f,digest(await readFile(f))])));
let server, browser;
try {
let origin=publicOrigin;
if(live){
 let pending=files.slice();
 for(let attempt=1;attempt<=18&&pending.length;attempt++){
  const results=await Promise.all(pending.map(async f=>{try{const res=await fetch(origin+f+'?audit='+encodeURIComponent(process.env.GITHUB_SHA||'local')+'-'+attempt,{cache:'no-store',signal:AbortSignal.timeout(12000)});return res.ok&&digest(Buffer.from(await res.arrayBuffer()))===expected.get(f)?null:f}catch{return f}}));
  pending=results.filter(Boolean);console.log('LIVE_MATCH_ATTEMPT='+attempt+' unmatched='+pending.join(','));
  if(pending.length&&attempt<18)await new Promise(r=>setTimeout(r,10000));
 }
 assert.deepEqual(pending,[]);console.log('LIVE_BYTES_MATCH='+files.length);
}else{
 server=createServer(async(req,res)=>{const path=new URL(req.url,'http://localhost').pathname;const f=path==='/'?'index.html':path==='/v3-preview/'?'v3-preview/index.html':path==='/r4-pilot/'?'r4-pilot/index.html':path.slice(1);if(!files.includes(f)){res.writeHead(404);res.end();return}try{res.writeHead(200,{'Content-Type':f.endsWith('.js')?'application/javascript; charset=utf-8':'text/html; charset=utf-8'});res.end(await readFile(f))}catch{res.end()}});
 await new Promise(r=>server.listen(0,'127.0.0.1',r));origin='http://127.0.0.1:'+server.address().port+'/';
}
browser=await chromium.launch();
for(const viewport of [{width:390,height:844},{width:1280,height:900}]){
 const context=await browser.newContext({viewport,acceptDownloads:true});const page=await context.newPage(),errors=[];page.on('pageerror',e=>errors.push(String(e)));
 const r4Path=new URL('r4-pilot/',origin).pathname,archivePath=new URL('v3-practice-archive.html',origin).pathname;
 for(const entry of ['', 'index.html']){await page.goto(origin+entry);await page.waitForURL(u=>u.pathname===r4Path);await page.locator('#begin').waitFor();assert.equal(JSON.parse(await page.locator('#catalog').textContent()).length,7);assert(await page.locator('#home').isVisible());assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));}
 await page.goto(origin+'v3-practice-archive.html');await page.locator('#list button').first().waitFor();
 assert.equal(await page.locator('#list button').count(),30);assert.match(await page.locator('#position').textContent(),/F01\.01/);
 const cat=JSON.parse(await page.locator('#catalog').textContent());assert.equal(cat.lessons.length,30);assert.equal(new Set(cat.lessons.map(l=>l.id)).size,30);assert(cat.lessons.every(l=>l.steps.length===3&&l.artifact&&l.check&&l.quiz.choices.length===3));
 assert.equal(await page.locator('#legacy-map,[data-go^="D001."]').count(),0);
 assert.equal(await page.locator('a[href*="roadmap.html"],a[href*="d002.html"],a[href*="v3-preview/"]').count(),0);
 assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
 await page.evaluate(()=>{localStorage.setItem('BTD-D001-Live-Web-R2','legacy-synthetic');localStorage.setItem('BTD-D005-Web-R1','legacy-synthetic-5')});
 await page.getByRole('button',{name:'ตรวจคำตอบ',exact:true}).click();assert.match(await page.locator('.feedback').textContent(),/กรุณาเลือก/);await page.locator('.quiz input[type=radio]').nth(1).check();await page.getByRole('button',{name:'ตรวจคำตอบ',exact:true}).click();assert.match(await page.locator('.feedback').textContent(),/ลองใหม่/);await page.locator('.quiz input[type=radio]').nth(0).check();await page.getByRole('button',{name:'ตรวจคำตอบ',exact:true}).click();assert.match(await page.locator('.feedback').textContent(),/ถูกต้อง/);await page.locator('#provider').selectOption('gemini');assert.equal(await page.getByRole('link',{name:'เปิด Gemini'}).getAttribute('href'),'https://gemini.google.com/');assert.match(await page.locator('.feedback').textContent(),/ถูกต้อง/);await page.locator('#provider').selectOption('deepseek');assert.equal(await page.getByRole('link',{name:'เปิด DeepSeek'}).getAttribute('href'),'https://chat.deepseek.com/');await page.locator('#provider').selectOption('other');assert.equal(await page.getByRole('link',{name:/เปิด (ChatGPT|Gemini|DeepSeek)/}).count(),0);await page.locator('#demoQty').fill('2');await page.locator('#demoPrice').fill('125');await page.getByRole('button',{name:'คำนวณ',exact:true}).click();assert.match(await page.locator('output').textContent(),/2\.50 บาท/);
 await page.locator('#demoQty').fill('0');await page.getByRole('button',{name:'คำนวณ',exact:true}).click();assert.match(await page.locator('output').textContent(),/ข้อมูลไม่ถูกต้อง/);
 await page.locator('#note').fill('synthetic draft');const downloadPromise=page.waitForEvent('download');await page.locator('#export').click();const download=await downloadPromise;assert.equal(download.suggestedFilename(),'F01.01-draft.txt');const path=await download.path();assert.match(await readFile(path,'utf8'),/synthetic draft/);
 for(let n=0;n<30;n++){await page.locator('#list button').nth(n).click();assert.match(await page.locator('#position').textContent(),new RegExp((n+1)+'/30'));assert(await page.locator('#content').getByText('งานส่งและโจทย์อิสระ',{exact:true}).isVisible());assert.equal(await page.locator('.quiz input[type=radio]').count(),3);const radios=page.locator('.quiz input[type=radio]');await radios.nth(cat.lessons[n].quiz.correct).check();await page.getByRole('button',{name:'ตรวจคำตอบ',exact:true}).click();assert.match(await page.locator('.feedback').textContent(),/ถูกต้อง/);}
 await page.locator('#search').fill('P01.01');assert.equal(await page.locator('#list button').count(),1);await page.locator('#list button').click();await page.locator('#htmlHeading').fill('ทดสอบ HTML');await page.getByRole('button',{name:'สร้างตัวอย่าง'}).click();assert.match(await page.locator('#content pre').textContent(),/ทดสอบ HTML/);
 for(const f of ['roadmap.html',...Array.from({length:6},(_,i)=>'d00'+(i+2)+'.html'),'account.html','week01-uat.html','v3-preview/']){await page.goto(origin+f);await page.waitForURL(u=>u.pathname===r4Path);await page.locator('#begin').waitFor();assert.equal(JSON.parse(await page.locator('#catalog').textContent()).length,7);}
 for(const entry of ['?lesson=P01.02','index.html?lesson=P01.02','v3-preview/?lesson=P01.02']){await page.goto(origin+entry);await page.waitForURL(u=>u.pathname===archivePath&&u.searchParams.get('lesson')==='P01.02');await page.locator('#list button').first().waitFor();assert.match(await page.locator('#position').textContent(),/P01\.02/);}
 console.log((live?'R4_ROOT_LIVE_PASS':'R4_ROOT_LOCAL_PASS')+' viewport='+viewport.width);
 assert.equal(await page.evaluate(()=>localStorage.getItem('BTD-D001-Live-Web-R2')),'legacy-synthetic');assert.equal(await page.evaluate(()=>localStorage.getItem('BTD-D005-Web-R1')),'legacy-synthetic-5');
 assert.deepEqual(errors,[]);await context.close();console.log((live?'V3_SINGLE_LIVE_PASS':'V3_SINGLE_LOCAL_PASS')+' viewport='+viewport.width);
}
}finally{if(browser)await browser.close();if(server)await new Promise(r=>server.close(r))}
