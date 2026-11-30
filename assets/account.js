'use strict';
(()=>{
const $=id=>document.getElementById(id), form=$('account-form'), profile=$('account-profile'), cfg=window.BTD_CLOUD;
let token=null,expiry=0,busy=false,timer=null;
const learning=window.BTDCloudLearning.create((path,opts)=>{if(!token||Date.now()>=expiry)throw Error('expired');return request(path,opts,token)});
const formal=window.BTDFormalAssessment.create((path,opts)=>{if(!token||Date.now()>=expiry)throw Error('expired');return request(path,opts,token)});
const status=s=>{$('account-status').textContent=s};
function safeConfig(c){
 if(!c||c.enabled!==true||typeof c.url!=='string'||typeof c.publishableKey!=='string')return false;
 let u;try{u=new URL(c.url)}catch{return false}
 if(u.username||u.password||u.pathname!=='/'||u.search||u.hash||c.url.replace(/\/$/,'')!==u.origin)return false;
 if(u.protocol==='https:'&&/^[a-z0-9-]+\.supabase\.co$/.test(u.hostname)&&!u.port)return /^sb_publishable_[A-Za-z0-9_-]{16,}$/.test(c.publishableKey);
 // Local signed Auth pilot only; do not accept an arbitrary endpoint or secret key.
 if(u.origin!=='http://127.0.0.1:54321'||location.hostname!=='127.0.0.1'||location.protocol!=='http:')return false;
 if(/^sb_publishable_[A-Za-z0-9_-]{16,}$/.test(c.publishableKey))return true;
 try{return JSON.parse(atob(c.publishableKey.split('.')[1].replace(/-/g,'+').replace(/_/g,'/'))).role==='anon'}catch{return false}
}
function clear(){
 learning.close();formal.close();token=null;expiry=0;clearTimeout(timer);timer=null;profile.hidden=true;form.hidden=false;$('account-password').value='';$('account-name').textContent='';$('account-role').textContent='';$('account-scope').textContent='';
}
function lock(v){busy=v;$('account-login').disabled=v;$('account-recheck').disabled=v;$('account-logout').disabled=v}
async function request(path,opts={},bearer=null){
 const headers={apikey:cfg.publishableKey,Accept:'application/json'};
 if(bearer)headers.Authorization='Bearer '+bearer;
 if(opts.body!==undefined)headers['Content-Type']='application/json';
 const res=await fetch(cfg.url.replace(/\/$/,'')+path,{method:opts.method||'GET',headers,body:opts.body===undefined?undefined:JSON.stringify(opts.body),cache:'no-store',credentials:'omit',redirect:'error',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(12000)});
 if(!res.ok){let code;try{const data=await res.json();if(typeof data.code==='string')code=data.code}catch{}throw Object.assign(Error('request failed'),{http:res.status,code});}
 return res.status===204?null:await res.text().then(s=>s?JSON.parse(s):null);
}
function arm(){clearTimeout(timer);timer=setTimeout(()=>{clear();status('Session หมดอายุ กรุณาเข้าสู่ระบบใหม่')},Math.max(0,Math.min(expiry-Date.now(),2147483647)))}
async function getProfile(){
 if(!token||Date.now()>=expiry)throw Error('expired');
 const user=await request('/auth/v1/user',{},token);
 if(!user||typeof user.id!=='string'||!(/^[0-9a-f-]{36}$/i.test(user.id))||user.is_anonymous===true)throw Error('identity');
 const rows=await request('/rest/v1/btd_profiles?select=id,role,display_name,active&id=eq.'+encodeURIComponent(user.id),{},token);
 if(!Array.isArray(rows)||rows.length!==1||rows[0].id!==user.id||rows[0].active!==true||!['learner','reviewer','admin'].includes(rows[0].role))throw Error('unprovisioned');
 const who=rows[0];
 // Server RLS is authoritative; UI labels are not an authorization mechanism.
 $('account-name').textContent=String(who.display_name);
 $('account-role').textContent='บทบาท: '+({learner:'ผู้เรียน',reviewer:'ผู้ตรวจ',admin:'ผู้ดูแล'})[who.role];
 $('account-scope').textContent=who.role==='learner'?'บัญชีผู้เรียนได้รับอนุญาต — เปิดคำตอบของฉันด้านล่าง':who.role==='reviewer'?'บัญชีผู้ตรวจได้รับอนุญาต — คิวงานและคะแนนจะเพิ่มใน V2-006':'บัญชีผู้ดูแล — ยังไม่มีเมนูจัดการสิทธิ์ผ่าน Browser';
 profile.hidden=false;form.hidden=true;status('ยืนยันตัวตนและอ่านบทบาทจากฐานข้อมูลแล้ว');arm();if(who.role==='learner'){learning.open(who.id);formal.open(who.id)}else{learning.close();formal.close()}
}
async function logoutRemote(t){if(t)await request('/auth/v1/logout?scope=local',{method:'POST'},t)}
if(!safeConfig(cfg)){form.hidden=true;profile.hidden=true;status('Cloud ยังไม่เปิดใช้งาน — เรียนแบบ Browser เดิมได้ ไม่ต้องกรอกข้อมูลบัญชี');return}
form.hidden=false;status('พร้อมเข้าสู่ระบบด้วยบัญชีที่ได้รับอนุญาต');
form.addEventListener('submit',async e=>{
 e.preventDefault();if(busy)return;
 lock(true);status('กำลังตรวจบัญชี…');
 let issued=null;
 try{
  const password=$('account-password').value,email=$('account-email').value.trim();
  const pending=request('/auth/v1/token?grant_type=password',{method:'POST',body:{email,password}});
  $('account-password').value='';
  const response=await pending;
  if(!response||typeof response.access_token!=='string'||!Number.isFinite(Number(response.expires_in))||Number(response.expires_in)<=0)throw Error('invalid session');
  issued=response.access_token;token=issued;expiry=Date.now()+Number(response.expires_in)*1000;
  await getProfile();
 }catch{
  clear();let revokeOk=true;try{await logoutRemote(issued)}catch{revokeOk=false}
  status('เข้าสู่ระบบไม่ได้ หรือยังไม่ได้รับสิทธิ์ กรุณาตรวจบัญชี/ติดต่อผู้ดูแล'+(revokeOk?'':' · ไม่สามารถยืนยันการออกจาก session ฝั่ง server'));
 }finally{lock(false)}
});
$('account-recheck').onclick=async()=>{if(busy||learning.isBusy()||formal.isBusy())return;lock(true);try{await getProfile()}catch{const t=token;clear();try{await logoutRemote(t)}catch{}status('ยืนยันสิทธิ์ล่าสุดไม่ได้ กรุณาเข้าสู่ระบบใหม่')}finally{lock(false)}};
$('account-logout').onclick=async()=>{if(busy||learning.isBusy()||formal.isBusy())return;if((learning.hasUnsaved()||formal.hasUnsaved())&&!confirm('มีคำตอบที่ยังไม่บันทึก ออกจากระบบและทิ้งคำตอบบนหน้านี้หรือไม่?'))return;lock(true);const t=token;clear();try{await logoutRemote(t);status('ออกจากระบบในหน้านี้แล้ว')}catch{status('ออกจากระบบในหน้านี้แล้ว แต่ยืนยันการออกจาก session ฝั่ง server ไม่ได้')}finally{lock(false)}};
window.addEventListener('beforeunload',e=>{if((learning.hasUnsaved()||formal.hasUnsaved())){e.preventDefault();e.returnValue=''}});window.addEventListener('pagehide',()=>{learning.close();formal.close();clearTimeout(timer);token=null;expiry=0;profile.hidden=true});
})();
