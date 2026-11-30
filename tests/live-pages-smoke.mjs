import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
const origin='https://audygeng-cyber.github.io/baby-to-dev/';
const files=['assets/formal-assessment.js','assets/cloud-learning.js','account.html','assets/account.js','assets/account.css','assets/cloud-config.js','assets/practice.js','assets/practice.css','week01-uat.html','assets/week01-uat.js','index.html','roadmap.html','assets/day.js','assets/day.css',...Array.from({length:6},(_,i)=>'d'+String(i+2).padStart(3,'0')+'.html'),...Array.from({length:6},(_,i)=>'days/d'+String(i+2).padStart(3,'0')+'.js')];
const sha=b=>createHash('sha256').update(b).digest('hex');
const expected=new Map(await Promise.all(files.map(async f=>[f,sha(await readFile(f))])));
let pending=files.slice();
for(let attempt=1;attempt<=18&&pending.length;attempt++){
 const checks=await Promise.all(pending.map(async f=>{try{const res=await fetch(origin+f+'?audit='+encodeURIComponent(process.env.GITHUB_SHA||'local')+'-'+attempt,{cache:'no-store',signal:AbortSignal.timeout(12000)});return res.ok&&sha(Buffer.from(await res.arrayBuffer()))===expected.get(f)?null:f}catch{return f}}));
 pending=checks.filter(Boolean);
 console.log('LIVE_MATCH_ATTEMPT='+attempt+' unmatched='+pending.join(','));
 if(pending.length&&attempt<18)await new Promise(r=>setTimeout(r,10000));
}
assert.deepEqual(pending,[],'Deployed source bytes did not match checkout; deployment/cache/network may be pending');
console.log('LIVE_BYTES_MATCH='+files.length);
const browser=await chromium.launch();
try{for(const viewport of [{width:390,height:844},{width:1280,height:900}]){
 const context=await browser.newContext({viewport});const page=await context.newPage();const errors=[];page.on('pageerror',e=>errors.push(String(e)));
 for(let i=1;i<=7;i++){const day='D'+String(i).padStart(3,'0'),url=origin+(i===1?'index.html':day.toLowerCase()+'.html')+'#'+day+'.01';const res=await page.goto(url);assert(res?.ok());assert(await page.locator('[data-go="'+day+'.01"]').isVisible());assert.equal(await page.locator('#btd-practice').count(),1);assert(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1));}
 await page.goto(origin+'roadmap.html');assert.equal(await page.locator('.daily-product').count(),84);await page.locator('#roadSearch').fill('D004.07');await page.locator('[id="D004.07"] a').click();assert.match(await page.locator('#content h2').textContent(),/Network/);await page.goto(origin+'d004.html#D004.08');await page.locator('#eval-baseline').click();await page.locator('#eval-improved').click();assert.match(await page.locator('#eval-score').textContent(),/5\/5.*เทียบ A 1\/5/);await page.goto(origin+'week01-uat.html');assert.equal(await page.locator('.day-card').count(),7);assert(await page.locator('#export').isDisabled());assert(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1));await page.goto(origin+'d007.html#D007.05');assert.match(await page.locator('#content').textContent(),/ความรู้เสริม ECC/);await page.goto(origin+'account.html');assert.match(await page.locator('#account-status').textContent(),/Cloud ยังไม่เปิดใช้งาน/);assert(await page.locator('#account-form').isHidden());assert(await page.locator('#cloud-learning').isHidden());assert(await page.locator('#formal-assessment').isHidden());assert.deepEqual(errors,[]);await context.close();console.log('LIVE_BROWSER_PASS viewport='+viewport.width);
}console.log('LIVE_PAGES_SMOKE_PASS=2; actual public Pages URL and matching checkout files; not physical device or learner evidence')}finally{await browser.close()}
