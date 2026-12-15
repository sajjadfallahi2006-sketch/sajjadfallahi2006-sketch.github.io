'use strict';
// A note is one UTF-8 file. GitHub Pages derives the article, archive, RSS and sitemap from it.
const notePath=id=>'_notes/'+id+'.md';
const stampDay=instant=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Tehran',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date(instant));
function makeKey(){
  const bytes=crypto.getRandomValues(new Uint8Array(8));
  return Array.from(bytes,b=>b.toString(16).padStart(2,'0')).join('');
}
function clean(s){return String(s??'').replace(/\r\n?/g,'\n').replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f-\u009f]/g,'').replace(/[\u2028\u2029]/g,'\n').trim()}
function extractSummary(body){
  const first=body.split(/\n\s*\n/).find(p=>!p.startsWith('#')&&!p.startsWith('![')&&!p.startsWith('```'))||body;
  const text=first.replace(/!?\[([^\]]*)\]\([^)]+\)/g,'$1').replace(/^>\s*/gm,'').replace(/[#*`]/g,'').replace(/\s+/g,' ').trim();
  const chars=Array.from(text);
  return chars.length>186?chars.slice(0,182).join('').replace(/\s+\S*$/,'')+'…':text;
}
function serializeNote(p){
  if(!slugOK(p.id))throw Error('نشانی این نوشته معتبر نیست.');
  const fields={layout:'notebook',uid:p.id,headline:p.title,issued:p.date,section:p.topic,blurb:p.summary,art:p.image,keywords:p.tags,stamp:p.stamp,revision:p.revision};
  const header=Object.entries(fields).map(([k,v])=>k+': '+JSON.stringify(v)).join('\n');
  return '---\n'+header+'\nprose: |-\n  '+clean(p.body).replace(/\n/g,'\n  ')+'\n---\n';
}
// Import only this editor's plain data format. No dynamic evaluation or YAML tags.
function parseNote(text){
  text=text.replace(/^\uFEFF/,'').replace(/\r\n/g,'\n');
  const start=text.indexOf('\nprose: |-\n');
  if(!text.startsWith('---\n')||start<0)throw Error('فایل مقاله شناخته نشد.');
  const values=Object.create(null);
  for(const line of text.slice(4,start).split('\n')){
    const parts=line.match(/^([a-z]+): (.*)$/);
    if(!parts)throw Error('قالب نوشته تغییر کرده است.');
    values[parts[1]]=JSON.parse(parts[2]);
  }
  const lines=text.slice(start+'\nprose: |-\n'.length).trimEnd().split('\n');
  if(lines.pop()!=='---'||!lines.every(x=>x.startsWith('  ')||x===''))throw Error('پایان فایل مقاله نامعتبر است.');
  const p={id:values.uid,title:values.headline,date:values.issued,topic:values.section,summary:values.blurb,image:values.art,tags:values.keywords,stamp:values.stamp,revision:values.revision,body:lines.map(x=>x.slice(2)).join('\n')};
  if(!readable(p)||!Array.isArray(p.tags)||!p.tags.every(t=>typeof t==='string')||typeof p.revision!=='string')throw Error('اطلاعات فایل کامل نیست.');
  return p;
}
function b64encode(s){
  const u=new TextEncoder().encode(s);let raw='';
  for(let offset=0;offset<u.length;offset+=8192)raw+=String.fromCharCode(...u.subarray(offset,offset+8192));
  return btoa(raw);
}
function b64decode(s){
  const raw=atob(s);
  return new TextDecoder().decode(Uint8Array.from(raw,x=>x.charCodeAt(0)));
}
function confirmationLink(note,edit){
  const path=notePath(note.id);
  if(edit)return {url:GH+'/edit/main/'+path,prefill:false};
  const url=GH+'/new/main?filename='+encodeURIComponent(path);
  const prefilled=url+'&value='+encodeURIComponent(serializeNote(note));
  return prefilled.length<=6200?{url:prefilled,prefill:true}:{url,prefill:false};
}
function explainStatus(status){
  if(status===401)return 'گیت‌هاب دسترسی را نپذیرفت. اعتبار توکن محدود را بررسی کن.';
  if(status===403||status===404)return 'نوشتن در این مخزن مجاز نیست. مالک مخزن و مجوز Contents را در GitHub بررسی کن.';
  if(status===409||status===422)return 'این نسخه با مخزن هم‌خوان نیست. فایل نوشته را دریافت کن و آخرین نسخه را از گیت‌هاب بررسی کن.';
  if(status===429)return 'تعداد درخواست‌ها زیاد بوده است. چند دقیقهٔ دیگر دوباره امتحان کن.';
  return 'گیت‌هاب پاسخ معتبری نداد. پیش از تلاش دوباره وضعیت مخزن را بررسی کن.';
}
function sameNote(a,b){
  return a&&b&&a.id===b.id&&a.title===b.title&&a.body===b.body&&a.summary===b.summary&&a.topic===b.topic&&a.image===b.image&&JSON.stringify(a.tags||[])===JSON.stringify(b.tags||[]);
}
async function commitNote(note,base,token){
  if(!LIVE||window.top!==window.self)throw Error('برای انتشار مستقیم، میز نوشتن را در دامنهٔ اصلی وبلاگ باز کن.');
  if(!slugOK(note.id)||base&&note.id!==base.id)throw Error('نشانی نوشته تغییر کرده است.');
  if(!/^github_pat_[A-Za-z0-9_]+$/.test(token))throw Error('از توکن محدود یک مخزن استفاده کن یا روش «تأیید در GitHub» را انتخاب کن.');
  const api=async(path,payload)=>{
    const options={
      method:payload?'PUT':'GET',credentials:'omit',cache:'no-store',redirect:'error',referrerPolicy:'no-referrer',
      signal:AbortSignal.timeout(30000),
      headers:{Accept:'application/vnd.github+json','X-GitHub-Api-Version':'2022-11-28',Authorization:'Bearer '+token}
    };
    if(payload){options.headers['Content-Type']='application/json';options.body=JSON.stringify(payload)}
    try{return await fetch('https://api.github.com'+path,options)}
    catch{throw Error('ارتباط با گیت‌هاب قطع شد. برای جلوگیری از انتشار تکراری، ابتدا مخزن را بررسی کن.') }
  };
  const me=await api('/user');
  if(!me.ok)throw Error(explainStatus(me.status));
  const owner=await me.json();
  if(owner.login.toLowerCase()!==USER||owner.id!==228856429)throw Error('فقط مالک دفتر سجاد می‌تواند از این صفحه منتشر کند.');
  const path='/repos/'+REPO+'/contents/'+notePath(note.id);
  const current=await api(path+'?ref=main');
  let sha;
  if(current.ok){
    const file=await current.json();
    let other;
    try{other=parseNote(b64decode(file.content))}catch{
      throw Error('فرمت فایل مخزن با ویرایشگر فرق دارد. برای حفظ نسخهٔ اصلی، تغییری اعمال نشد.');
    }
    if(sameNote(other,note))return other;
    if(!base)throw Error('این نشانی قبلاً استفاده شده است. در تنظیمات، نشانی دیگری انتخاب کن.');
    if(!sameNote(other,base)||other.revision!==base.revision)throw Error('مطلب در دستگاه دیگری تغییر کرده است. ابتدا یک کپی بگیر و آخرین نسخه را بررسی کن.');
    sha=file.sha;
  }else if(current.status!==404||base){
    if(current.status===404&&base)throw Error('مطلب قبلی در مخزن پیدا نشد. برای حفظ تغییرات، انتشار متوقف شد.');
    throw Error(explainStatus(current.status));
  }
  const saved=await api(path,{branch:'main',message:(base?'ویرایش ':'انتشار ')+note.title,content:b64encode(serializeNote(note)),...(sha?{sha}:{})});
  if(!saved.ok)throw Error(explainStatus(saved.status));
  return note;
}
