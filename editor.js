'use strict';
const inputTitle=$('#headline'), inputBody=$('#body'), proof=$('#proof'), confirmBox=$('#confirmation');
const prefix='daftar-v2:draft:', lastKey='daftar-v2:last';
const freshDraft=()=>({key:makeKey(),id:'note-'+makeKey().slice(0,10),title:'',body:'',topic:'',summary:'',tags:[],image:'',slug:'',base:null,when:0});
let catalog=embedded(),draft=freshDraft(),dirty=false,delay,busy=false,proposal=null,selected='',poll=0,proven=false,readyRevision='',selectedRange;
function info(message,warning=false){
  const n=$('#notice');
  n.textContent=message;
  n.hidden=!message;
  n.classList.toggle('error',warning);
}
function state(text,warn=false){
  $('#state').textContent=text;$('#state').classList.toggle('problem',warn);
}
function localDrafts(){
  const list=[];
  try{
    for(let i=0;i<localStorage.length;i++){
      const key=localStorage.key(i);
      if(!key?.startsWith(prefix))continue;
      try{
        const d=JSON.parse(localStorage.getItem(key));
        if(slugOK(d.key)&&typeof d.title==='string'&&typeof d.body==='string')list.push(d);
      }catch{}
    }
  }catch{}
  return list.sort((a,b)=>b.when-a.when);
}
function saveDraft(){
  clearTimeout(delay);
  if(!dirty)return true;
  try{
    const prior=JSON.parse(localStorage.getItem(prefix+draft.key));
    if(prior&&prior.when!==draft.when){
      draft.key=makeKey();info('این پیش‌نویس در پنجرهٔ دیگری تغییر کرد. نسخهٔ تو را جداگانه ذخیره کردم.',true);
    }
    const next={...draft,when:Date.now()};
    localStorage.setItem(prefix+draft.key,JSON.stringify(next));draft=next;
    localStorage.setItem(lastKey,draft.key);
    dirty=false;
    state('ذخیره در این مرورگر · '+new Date(draft.when).toLocaleTimeString('fa-IR',{hour:'2-digit',minute:'2-digit'}));
    return true;
  }catch{
    state('ذخیره نشد',true);info('فضای ذخیره‌سازی مرورگر در دسترس نیست. پیش از خروج فایل نوشته را دریافت کن.',true);
    return false;
  }
}
function resize(txt){
  txt.style.height='auto';
  txt.style.height=Math.max(txt.scrollHeight,1)+'px';
}
function stats(){
  $('#count').textContent=number(words(draft.body))+' واژه · '+number(minutes(draft.body))+' دقیقه';
  $('#today').textContent=fmt(draft.base?.date||stampDay(Date.now()));
}
function changed(){
  draft.title=inputTitle.value;draft.body=inputBody.value;
  stats();dirty=true;readyRevision='';state('در حال ذخیره…');
  clearTimeout(delay);delay=setTimeout(saveDraft,400);
}
function assemble(){
  const stamp=draft.base?.stamp||new Date().toISOString();
  const body=clean(draft.body);
  return {id:draft.base?.id||draft.slug||draft.id,
    title:clean(draft.title).replace(/\s+/g,' '),body,
    topic:clean(draft.topic)||'یادداشت',tags:draft.tags,
    date:draft.base?.date||stampDay(stamp),stamp,summary:clean(draft.summary)||extractSummary(body),
    image:draft.image,revision:readyRevision||makeKey()};
}
function showProof(on){
  $('#compose').hidden=on;proof.hidden=!on;
  $('#preview').setAttribute('aria-pressed',String(on));
  $('#preview').setAttribute('aria-label',on?'ادامهٔ ویرایش':'پیش‌نمایش');
  $('#preview').innerHTML=icon(on?'pen':'preview')+'<span>'+(on?'ویرایش':'پیش‌نمایش')+'</span>';
  if(on){
    const p=assemble();
    proof.innerHTML=`<h1>${esc(p.title||'بدون عنوان')}</h1>${metadata(p,false)}${cover(p,true)}<div class="prose">${prose(p.body)||'<p>هنوز متنی ننوشته‌ای.</p>'}</div><div class="tags">${p.tags.map(t=>'<span>#'+esc(t)+'</span>').join('')}</div>`;
  }else{resize(inputTitle);resize(inputBody)}
}
function openDraft(d){
  draft=d;dirty=false;readyRevision='';clearTimeout(delay);
  inputTitle.value=d.title;inputBody.value=d.body;
  $('#workspace-name').textContent=d.base?'ویرایش نوشته':d.when?'پیش‌نویس':'نوشتهٔ تازه';
  state(d.when?'پیش‌نویس بازیابی شد':d.base?'نسخهٔ منتشرشده':'پیش‌نویس محلی');
  try{localStorage.setItem(lastKey,d.key)}catch{}
  stats();showProof(false);info('');window.scrollTo(0,0);
}
function showCollection(){
  const drafts=localDrafts();
  $('#local-list').innerHTML=drafts.map(d=>`<div class="draft-line"><button data-draft="${d.key}">${esc(clean(d.title)||'بدون عنوان')} <small>${fmt(stampDay(d.when))}</small></button><button class="remove" data-remove="${d.key}">حذف محلی</button></div>`).join('')||'<p class="empty">فعلاً پیش‌نویس ذخیره‌شده‌ای نداری.</p>';
  $('#published-list').innerHTML=catalog.map(p=>`<div class="draft-line"><button data-entry="${p.id}">${esc(p.title)} <small>${fmt(p.date)}</small></button></div>`).join('')||'<p class="empty">هنوز نوشته‌ای منتشر نشده است.</p>';
  if(!$('#collection').open)$('#collection').showModal();
}
function editDraft(p){
  const local=localDrafts().find(d=>d.base?.id===p.id);
  if(local)return local;
  return {...freshDraft(),id:p.id,slug:p.id,title:p.title,body:p.body,topic:p.topic,summary:p.summary,image:p.image,tags:p.tags||[],base:p};
}
function loadDraft(d){
  if(!saveDraft())return;
  $('#collection').close();openDraft(d);inputTitle.focus();
}
for(const t of [inputTitle,inputBody]){
  t.addEventListener('input',()=>{changed();resize(t)});
}
inputTitle.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();inputBody.focus()}});
window.addEventListener('resize',()=>{if(proof.hidden){resize(inputTitle);resize(inputBody)}});
document.fonts?.ready.then(()=>{if(proof.hidden){resize(inputTitle);resize(inputBody)}});
window.addEventListener('beforeunload',e=>{
  if(!saveDraft()||busy){e.preventDefault();e.returnValue=''}
});
document.addEventListener('visibilitychange',()=>{if(document.hidden)saveDraft()});
$('#manage').onclick=()=>{if(saveDraft())showCollection()};
$('#fresh').onclick=()=>loadDraft(freshDraft());
$('#collection').onclick=e=>{
  const b=e.target.closest('button');
  if(!b)return;
  if(b.dataset.remove){
    if(!confirm('نسخهٔ محلی این پیش‌نویس حذف شود؟ مطلب منتشرشده تغییری نمی‌کند.'))return;
    localStorage.removeItem(prefix+b.dataset.remove);
    if(b.dataset.remove===draft.key)openDraft(freshDraft());
    showCollection();
  }
  if(b.dataset.draft){
    const item=localDrafts().find(d=>d.key===b.dataset.draft);
    if(item)loadDraft(item);else showCollection();
  }
  if(b.dataset.entry){
    const item=catalog.find(p=>p.id===b.dataset.entry);if(item)loadDraft(editDraft(item));
  }
};
$('#save').onclick=()=>{
  if(!draft.title.trim()&&!draft.body.trim()){info('ابتدا عنوان یا متن نوشته را وارد کن.');return}
  if(!draft.when)dirty=true;
  if(saveDraft())toast('پیش‌نویس در همین مرورگر ذخیره شد.');
};
$('#preview').onclick=()=>{saveDraft();showProof(proof.hidden);window.scrollTo(0,0)};
$('#backup').onclick=()=>{
  const p=assemble();
  const a=document.createElement('a');
  a.download=p.id+'.md';
  a.href=URL.createObjectURL(new Blob([serializeNote(p)],{type:'text/markdown;charset=utf-8'}));
  a.click();setTimeout(()=>URL.revokeObjectURL(a.href),20000);
};
$('#import').onclick=()=>$('#import-file').click();
$('#import-file').onchange=async e=>{
  const file=e.target.files[0];e.target.value='';if(!file)return;
  if(file.size>480000){alert('برای ویرایش، فایل متنی کوچک‌تر از ۴۸۰ کیلوبایت انتخاب کن.');return}
  try{
    const raw=await file.text();
    let d=freshDraft();
    if(raw.startsWith('---')&&raw.includes('prose: |-')){
      const p=parseNote(raw);
      const old=catalog.find(n=>n.id===p.id);
      if(old&&confirm('این نشانی در سایت هست. فایل را برای ویرایش همان مطلب باز کنم؟ با لغو، یک پیش‌نویس جدید ساخته می‌شود.')){
        d.base=old;d.id=p.id;d.slug=p.id;
      }else if(!old)d.slug=p.id;
      Object.assign(d,{title:p.title,body:p.body,topic:p.topic,tags:p.tags,image:artSrc(p.image)?p.image:'',summary:p.summary});
    }else{
      d.body=raw;d.title=file.name.replace(/\.(txt|md)$/i,'').slice(0,150);
    }
    loadDraft(d);changed();saveDraft();
  }catch{alert('فایل باز نشد. یک فایل متنی یا خروجی همین ویرایشگر را انتخاب کن.')}
};
function selectCover(value){
  selected=value;
  $$('[data-art]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.art===value)));
}
$('#covers').innerHTML=Object.entries(titleOf).map(([v,t])=>`<button data-art="${v}" aria-label="${t}" title="${t}"><img src="${artSrc(v)}" alt="${t}" loading="lazy"></button>`).join('')+'<button data-art="" class="no-photo">بدون تصویر</button>';
$('#covers').onclick=e=>{
  const b=e.target.closest('[data-art]');if(!b)return;
  $('#image-url').value='';selectCover(b.dataset.art);
};
$('#image-url').oninput=e=>{if(e.target.value)selectCover('custom')};
$('#settings').onclick=()=>{
  $('#topic').value=draft.topic;
  $('#sections').replaceChildren(...Array.from(new Set(catalog.map(p=>p.topic)),v=>new Option(v,v)));
  $('#summary').value=draft.summary;$('#keywords').value=draft.tags.join('، ');
  $('#slug').value=draft.slug;$('#slug').disabled=!!draft.base;
  $('#image-url').value=validURL(draft.image);
  selectCover(validURL(draft.image)?'custom':draft.image);
  $('#details').showModal();
};
function problem(field,text){
  field.setCustomValidity(text);field.reportValidity();field.addEventListener('input',()=>field.setCustomValidity(''),{once:true});
}
$('#apply').onclick=()=>{
  const slug=$('#slug').value.trim().toLowerCase(),src=$('#image-url').value.trim();
  if(slug&&!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug))return problem($('#slug'),'مانند my-first-note بنویس.');
  if(!draft.base&&slug&&catalog.some(p=>p.id===slug))return problem($('#slug'),'نشانی قبلاً استفاده شده است.');
  if(src&&!validURL(src))return problem($('#image-url'),'از یک نشانی عمومی با https استفاده کن.');
  draft.slug=draft.base?.id||slug;
  draft.summary=clean($('#summary').value).replace(/\s+/g,' ');
  draft.topic=clean($('#topic').value);
  draft.tags=[...new Set($('#keywords').value.split(/[,،]/).map(s=>clean(s).replace(/^#+/,'')).filter(Boolean))].slice(0,12);
  draft.image=src?validURL(src):selected==='custom'?'':selected;
  changed();saveDraft();$('#details').close();
};
function wrap(prefix,suffix,placeholder){
  const start=inputBody.selectionStart,end=inputBody.selectionEnd;
  const content=inputBody.value.slice(start,end)||placeholder;
  inputBody.setRangeText(prefix+content+suffix,start,end,'end');
  inputBody.setSelectionRange(start+prefix.length,start+prefix.length+content.length);
  inputBody.focus();changed();resize(inputBody);
}
function action(tool){
  const start=inputBody.selectionStart,end=inputBody.selectionEnd,content=inputBody.value;
  const br=start&&!content.slice(0,start).endsWith('\n')?'\n':'';
  const after=end<content.length&&content.charAt(end)!=='\n'?'\n':'';
  if(tool==='heading')wrap(br+'## ',after,'میان‌تیتر');
  if(tool==='bold')wrap('**','**','متن پررنگ');
  if(tool==='italic')wrap('*','*','متن مورب');
  if(tool==='code')wrap(br+'```\n','\n```'+after,'code');
  if(['quote','list'].includes(tool)){
    const marker=tool==='quote'?'> ':'- ';
    const lines=(content.slice(start,end)||(tool==='quote'?'نقل قول':'مورد اول')).split('\n').join('\n'+marker);
    inputBody.setRangeText(br+marker+lines+after,start,end,'end');
    inputBody.setSelectionRange(start+br.length+2,start+br.length+2+lines.length);
    inputBody.focus();changed();resize(inputBody);
  }
  if(['link','image'].includes(tool)){
    selectedRange={start,end,image:tool==='image'};
    $('#insert-title').textContent=selectedRange.image?'درج تصویر':'درج پیوند';
    $('#desc-label').textContent=selectedRange.image?'توضیح تصویر':'عنوان پیوند';
    $('#desc').value=content.slice(start,end).slice(0,200);
    $('#address').value='';$('#address').setCustomValidity('');$('#insert').showModal();
  }
}
$$('[data-tool]').forEach(b=>b.onclick=()=>action(b.dataset.tool));
$('#insert-it').onclick=()=>{
  const link=validURL($('#address').value.trim());
  if(!link)return problem($('#address'),'لینک کامل با https لازم است.');
  const {start,end,image}=selectedRange;
  const desc=clean($('#desc').value).replace(/[\[\]\n]/g,' ')||new URL(link).hostname;
  const txt=(image?'!':'')+'['+desc+']('+link.replace(/\)/g,'%29')+')';
  inputBody.setRangeText(txt,start,end,'end');$('#insert').close();inputBody.focus();changed();resize(inputBody);
};
document.addEventListener('keydown',e=>{
  if(!e.ctrlKey&&!e.metaKey||$('dialog[open]'))return;
  if(e.code==='KeyS'){e.preventDefault();$('#save').click()}
  const tool={KeyB:'bold',KeyI:'italic',KeyK:'link'}[e.code];
  if(tool&&e.target===inputBody){e.preventDefault();action(tool)}
});
$$('[data-dismiss]').forEach(b=>b.onclick=()=>b.closest('dialog').close());

function delivery(message,error=false){
  const area=$('#delivery');area.textContent=message;
  area.hidden=!message;area.classList.toggle('error',error);
  if(message)area.scrollIntoView({block:'nearest'});
}
function selectMethod(web){
  $('#permit').value='';
  $('#direct').hidden=web;$('#manual').hidden=!web;
  $('#web-mode').setAttribute('aria-pressed',String(web));
  $('#direct-mode').setAttribute('aria-pressed',String(!web));
  delivery('');
}
function enableControls(on){
  busy=!on;
  $$('button,input',confirmBox).forEach(b=>b.disabled=!on);
}
function retireLocal(note){
  try{
    const previous=JSON.parse(localStorage.getItem(prefix+draft.key));
    if(previous&&previous.when===draft.when)localStorage.removeItem(prefix+draft.key);
    if(localStorage.getItem(lastKey)===draft.key)localStorage.removeItem(lastKey);
  }catch{}
  draft.base=note;draft.slug=note.id;draft.id=note.id;draft.key=makeKey();draft.when=0;
  draft.summary=note.summary;dirty=false;
  catalog=[note,...catalog.filter(p=>p.id!==note.id)].sort((a,b)=>b.stamp.localeCompare(a.stamp));
  $('#workspace-name').textContent='ویرایش نوشته';
}
function finish(note){
  clearTimeout(poll);
  proven=true;
  retireLocal(note);
  $('#methods').hidden=true;$('#public-note').hidden=true;
  $('#confirmation-title').textContent='مطلب منتشر شد';
  $('#published-actions').hidden=false;
  $('#view-post').href=SITE+'/posts/'+note.id+'/';
  delivery('نسخهٔ جدید روی GitHub Pages در دسترس است.');
  state('منتشر شد');
  info('مطلب در سایت منتشر شد. هر ویرایش بعدی را جداگانه منتشر کن.');
}
async function checkPost(attempt=0){
  if(!proposal||proven||!confirmBox.open)return;
  const target=proposal;
  let notes;
  try{notes=await fetchNotes(AbortSignal.timeout(11000))}catch{}
  if(target!==proposal||proven||!confirmBox.open)return;
  const live=notes?.find(p=>sameNote(p,target));
  if(live){finish(live);return}
  if(attempt&&attempt<10){
    delivery('فایل در گیت‌هاب ثبت شد. منتظر آماده شدن صفحه هستیم…');
    poll=setTimeout(()=>checkPost(attempt+1),12000);
  }else{
    delivery(notes?'نسخهٔ جدید هنوز در سایت دیده نمی‌شود. ساخت صفحه ممکن است چند دقیقه طول بکشد. بعداً دوباره بررسی کن.':'بررسی سایت ممکن نشد. اتصال را بررسی کن و دوباره تلاش کن.');
    $('#verify').hidden=false;
    if($('#methods').hidden){
      const again=document.createElement('button');again.className='more';again.textContent='بررسی دوباره';again.onclick=()=>checkPost();
      $('#delivery').append(' ',again);
    }
  }
}
$('#publish').onclick=()=>{
  saveDraft();
  if(!clean(draft.title)||!clean(draft.body)){
    showProof(false);info('عنوان و متن را کامل کن.',true);
    (!clean(draft.title)?inputTitle:inputBody).focus();return;
  }
  if(new TextEncoder().encode(draft.body).length>425000){info('متن طولانی است. آن را به چند نوشته تقسیم کن.',true);return}
  if(!readyRevision)readyRevision=makeKey();
  proposal=assemble();proven=false;info('');
  if(!slugOK(proposal.id)){info('در تنظیمات نوشته یک نشانی کوتاه انتخاب کن.',true);return}
  if(sameNote(proposal,draft.base)){toast('تغییری برای انتشار وجود ندارد.');return}
  const link=confirmationLink(proposal,!!draft.base);
  $('#confirm-summary').innerHTML=`<h3>${esc(proposal.title)}</h3><small>${esc(proposal.topic)} · ${number(words(proposal.body))} واژه</small><small dir="ltr">${HOST}/posts/${proposal.id}/</small>`;
  $('#open-git').href=link.url;
  $('#manual-how').textContent=draft.base?
    'فایل نوشته را کپی کن. در گیت‌هاب همهٔ متن فایل قبلی را انتخاب کن، متن جدید را جایگزین کن و تغییرات را بررسی کن.':
    link.prefill?'فایل آماده است. در گیت‌هاب محتوای آن را بررسی کن. اگر کادر خالی بود، از «کپی فایل نوشته» استفاده کن.':'ابتدا فایل نوشته را کپی کن. سپس آن را در کادر فایل جدید گیت‌هاب بچسبان.';
  $('#methods').hidden=false;$('#public-note').hidden=false;
  $('#published-actions').hidden=true;
  $('#confirmation-title').textContent=draft.base?'انتشار ویرایش':'انتشار در دفتر سجاد';
  const canWrite=LIVE&&window.top===window.self;
  $('#owner').hidden=!canWrite;$('#offsite').hidden=canWrite;
  selectMethod(!canWrite);
  confirmBox.showModal();
};
$('#direct-mode').onclick=()=>selectMethod(false);
$('#web-mode').onclick=()=>selectMethod(true);
$('#copy-file').onclick=async()=>{
  const copied=await clipboard(serializeNote(proposal));
  delivery(copied?'کپی شد. حالا متن را در ویرایشگر GitHub بچسبان.':'کپی خودکار ممکن نشد. از «دریافت فایل نوشته» استفاده کن.',!copied);
};
$('#verify').onclick=()=>{
  delivery('در حال بررسی سایت…');checkPost();
};
$('#send').onclick=async()=>{
  if(!proposal||busy||proven)return;
  const secret=$('#permit').value.trim();$('#permit').value='';
  if(!secret){delivery('توکن را وارد کن یا روش «تأیید در GitHub» را انتخاب کن.',true);return}
  enableControls(false);delivery('در حال ثبت فایل نوشته در گیت‌هاب…');
  try{
    const note=await commitNote(proposal,draft.base,secret);
    proposal=note;retireLocal(note);
    $('#methods').hidden=true;$('#public-note').hidden=true;
    state('ثبت در گیت‌هاب انجام شد.');
    info('فایل در گیت‌هاب ثبت شد. نمایش نسخهٔ جدید ممکن است چند دقیقه طول بکشد.');
    $('#confirmation-title').textContent='ثبت در گیت‌هاب انجام شد';
    delivery('GitHub Pages در حال به‌روزرسانی سایت است. می‌توانی این پنجره را ببندی.');
    poll=setTimeout(()=>checkPost(1),9000);
  }catch(err){
    delivery(err.message||'انتشار ممکن نشد. نسخهٔ محلی را نگه دار.',true);
  }finally{enableControls(true)}
};
confirmBox.addEventListener('cancel',e=>{if(busy)e.preventDefault()});
confirmBox.addEventListener('close',()=>{
  clearTimeout(poll);$('#permit').value='';proposal=null;readyRevision='';
});
window.addEventListener('pagehide',()=>{$('#permit').value='';saveDraft()});
$('#another').onclick=()=>{confirmBox.close();openDraft(freshDraft());inputTitle.focus()};
let resume;
try{const key=localStorage.getItem(lastKey);resume=localDrafts().find(d=>d.key===key)}catch{}
openDraft(resume||freshDraft());
if(location.protocol==='https:'){
  fetchNotes(AbortSignal.timeout(10000)).then(data=>{
    catalog=data;
    if($('#collection').open)showCollection();
  }).catch(()=>{});
}
