'use strict';
const main=$('#content'), menu=$('#menu'), finder=$('#find'), query=$('#query');
const articleId=document.body.dataset.article;
const homeHtml=articleId?'':main.innerHTML;
const menuBtn=$('[data-action="menu"]');
let posts=embedded(), saved=[], size=19, active='', activeId='';
try{
  const cache=JSON.parse(localStorage.getItem('daftar-favourites'));
  if(Array.isArray(cache))saved=cache.filter(slugOK);
  size=Math.max(16,Math.min(26,Number(localStorage.getItem('daftar-size'))||19));
}catch{}
document.documentElement.style.setProperty('--reading',size/16+'rem');
const compareFa=new Intl.Collator('fa-IR');
function setSize(delta){
  size=Math.max(16,Math.min(26,size+delta));
  document.documentElement.style.setProperty('--reading',size/16+'rem');
  const label=$('#reading-size');
  if(label)label.textContent=number(size);
  try{localStorage.setItem('daftar-size',String(size))}catch{}
}
function favourite(id){
  const kept=saved.includes(id),label=kept?'برداشتن نشان':'نشان کردن برای بعد';
  return `<button type="button" class="icon keep" data-action="save" data-id="${id}" aria-pressed="${kept}" aria-label="${label}" title="${label}">${icon('bookmark',20)}</button>`;
}
function toggleKeep(id){
  const was=saved.includes(id);
  saved=was?saved.filter(x=>x!==id):[id,...saved];
  let success=true;
  try{localStorage.setItem('daftar-favourites',JSON.stringify(saved))}catch{success=false}
  if(active==='saved')render(false);
  else $$('[data-action="save"]').forEach(b=>{
    if(b.dataset.id===id){b.outerHTML=favourite(id)}
  });
  toast(!success?'ذخیره در مرورگر در دسترس نیست.':was?'نشان برداشته شد.':'در «نشان‌شده‌ها» ذخیره شد.');
}
function line(p){
  return `<a class="line" href="${postLink(p)}"><span>${esc(p.title)}</span><small>${fmt(p.date)}</small></a>`;
}
const blank=message=>`<p class="empty">${message}</p>`;
function row(p){
  const href=postLink(p);
  return `<article class="row"><div class="summary">
    ${metadata(p)}<h3><a href="${href}">${esc(p.title)}</a></h3>
    <p>${esc(p.summary)}</p>
    <div class="row-links"><a href="${href}" class="more" aria-label="ادامهٔ مطلب، ${esc(p.title)}">ادامهٔ مطلب</a>${favourite(p.id)}</div>
  </div>${artSrc(p.image)?`<a href="${href}" tabindex="-1" aria-hidden="true" class="thumb">${cover(p)}</a>`:''}</article>`;
}
const listRows=arr=>arr.length?arr.map(row).join(''):blank('هنوز نوشته‌ای در این بخش نیست.');
function feed(){
  return `<div class="section-title"><h2>تازه‌ترین نوشته‌ها</h2><a class="more" href="#archive">همهٔ نوشته‌ها</a></div>${listRows(posts.slice(0,6))}
    ${posts.length>6?'<div class="after-feed"><a href="#archive" class="btn muted">دیدن نوشته‌های پیشین</a></div>':''}`;
}
function article(p){
  const adjacent=posts.filter(x=>x.id!==p.id).sort((a,b)=>Number(b.topic===p.topic)-Number(a.topic===p.topic)).slice(0,2);
  return `<article class="reading">
   <h1>${esc(p.title)}</h1>${metadata(p)}
   <div class="read-tools">
    <div class="resize-controls"><button data-action="bigger" aria-label="افزایش اندازهٔ متن">+‌آ</button><span id="reading-size" aria-live="polite">${number(size)}</span><button data-action="smaller" aria-label="کاهش اندازهٔ متن">−‌آ</button></div>
    <div><button data-action="share">${icon('link',18)}کپی لینک</button>${favourite(p.id)}</div>
   </div>
   ${cover(p,true)}
   <div class="prose">${prose(p.body)}</div>
   <div class="tags">${(p.tags||[]).map(t=>`<a href="#tag/${encodeURIComponent(t)}">#${esc(t)}</a>`).join('')}</div>
   <div class="discuss"><a class="btn muted" href="mailto:sajjadfallahi2006@gmail.com?subject=${encodeURIComponent(p.title)}">${icon('mail',19)}ارسال نظر با ایمیل</a>
   <button class="more" data-action="share">${icon('link',17)}کپی لینک نوشته</button></div>
  </article>
  ${adjacent.length?'<div class="related"><h2>برای خواندن بعدی</h2>'+adjacent.map(line).join('')+'</div>':''}`;
}
function archive(){
  const groups=new Map();
  for(const p of posts){
    const y=fmt(p.date,true);
    if(!groups.has(y))groups.set(y,[]);
    groups.get(y).push(p);
  }
  return `<div class="tabrow"><span>${number(posts.length)} نوشته</span><a class="more" href="#saved">${icon('bookmark',18)} نشان‌شده‌ها (${number(posts.filter(x=>saved.includes(x.id)).length)})</a></div>`+
    Array.from(groups,([y,items])=>`<section class="list"><h2>${y}</h2>${items.map(line).join('')}</section>`).join('');
}
function topics(){
  const subjects=[...new Set(posts.map(p=>p.topic))].sort(compareFa.compare);
  const tags=[...new Set(posts.flatMap(p=>p.tags||[]))].sort(compareFa.compare);
  return subjects.map(t=>`<a class="line" href="${topicLink(t)}"><span>${esc(t)}</span><small>${number(posts.filter(p=>p.topic===t).length)} نوشته</small></a>`).join('')+
   (tags.length?`<section class="list"><h2>برچسب‌ها</h2><div class="tags">${tags.map(t=>`<a href="#tag/${encodeURIComponent(t)}">#${esc(t)}</a>`).join('')}</div></section>`:'');
}
function about(){
  return `<article class="reading bio">
    <img src="images/night.webp" width="1820" height="662" alt="چراغ‌های شهر و سکوت یک شب مهتابی">
    <div class="prose">
    <p>سلام، من سجاد فلاحی‌ام. دانشجوی مهندسی کامپیوترم. اینجا از تکنولوژی، کارآفرینی و چیزهایی می‌نویسم که در مسیر یادگیری به آن‌ها برمی‌خورم.</p>
    <p>اینجا دفتر یادداشت من است. گاهی یک باگ کوچک بهانه می‌شود تا دربارهٔ بهتر فکر کردن بنویسم. گاهی هم یک عدد، مثل دقت ۹۹ درصدی یک مدل، سؤالم را می‌سازد. سعی می‌کنم برای هر پرسش یک مثال پیدا کنم که بتوان پشت یک میز و روی کاغذ امتحانش کرد.</p>
    <p>در <a href="#library">کتابخانهٔ استارتاپ</a> برای نوشته‌های رید هافمن و منابع وای کامبینیتور راهنما و تمرین فارسی گذاشته‌ام.</p>
    <h2>در ارتباط باشیم</h2><p>اگر نکته‌ای دربارهٔ نوشته‌ها داری یا می‌خواهی بحثی را ادامه بدهی، برایم بنویس.</p></div>
    <div class="social"><a class="btn" href="mailto:sajjadfallahi2006@gmail.com">${icon('mail',19)}ایمیل به من</a><a href="https://github.com/${USER}">${icon('github',19)}گیت‌هاب</a></div>
  </article>`;
}
function collapse(){
  menu.classList.remove('open');
  menuBtn.setAttribute('aria-expanded','false');
  menuBtn.innerHTML=icon('menu');
}
function route(){
  let [view,key='']=location.hash.slice(1).split('/');
  if(!view||view==='content')return articleId?['post',articleId]:['home',''];
  try{return [view,decodeURIComponent(key)]}catch{return ['missing','']}
}
function render(reset=true){
  [active,activeId]=route();
  collapse();
  const view=active,k=activeId;
  const item=posts.find(p=>p.id===k), g=guides.find(p=>p.id===k);
  let title='',body='',parent='#home',back='خانه';
  if(view==='home'){
    if(!homeHtml){location.replace(document.baseURI.split('#')[0]);return}
    if(!$('#welcome'))main.innerHTML=homeHtml;
    $('#feed').innerHTML=feed();
  }else if(view==='archive'){
    title='آرشیو نوشته‌ها';body=archive();
  }else if(view==='saved'){
    title='نشان‌شده‌ها';parent='#archive';back='آرشیو نوشته‌ها';
    const list=saved.map(id=>posts.find(p=>p.id===id)).filter(Boolean);
    body=list.length?listRows(list):blank('روی نشان کنار هر نوشته بزن تا اینجا در همین مرورگر نگهش داری.');
  }else if(view==='topics'){
    title='موضوعات';body=topics();
  }else if(view==='topic'||view==='tag'){
    title=(view==='tag'?'#':'')+k;parent='#topics';back='همهٔ موضوعات';body=listRows(posts.filter(p=>view==='tag'?(p.tags||[]).includes(k):p.topic===k));
  }else if(view==='post'&&item){
    title=item.title;back='آرشیو نوشته‌ها';parent='#archive';body=article(item);
  }else if(view==='library'){
    title='کتابخانهٔ استارتاپ';body=libraryPage(Object.hasOwn(shelves,k)?k:'');
  }else if(view==='read'&&g){
    title=g.title;parent='#library/'+g.source;back='کتابخانهٔ استارتاپ';body=guidePage(g);
  }else if(view==='about'){
    title='دربارهٔ من';body=about();
  }else{
    title='صفحه پیدا نشد';body='<a class="more" href="#archive">دیدن آرشیو نوشته‌ها</a>';
  }
  if(view!=='home')main.innerHTML=`<div class="inner"><a class="more back" href="${parent}">${back}</a>${view==='post'&&item?'':'<h1>'+esc(title)+'</h1>'}${body}</div>`;
  document.title=title?title+' | دفتر سجاد':'دفتر سجاد | نوشته‌های سجاد فلاحی';
  for(const a of $$('a[data-view]',menu)){
    const selected=a.dataset.view===({tag:'topics',topic:'topics',saved:'archive',post:'archive',read:'library'}[view]||view);
    if(selected)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');
  }
  document.body.classList.toggle('on-home',view==='home');
  if(reset){window.scrollTo(0,0);main.focus({preventScroll:true})}
  progress();
}
function progress(){
  const end=$('.reading .prose')||$('.reading');
  const max=end?end.getBoundingClientRect().bottom+scrollY-innerHeight+42:0;
  $('#progress').style.transform='scaleX('+(end&&active==='post'&&max>0?Math.min(1,Math.max(0,scrollY/max)):0)+')';
}
function results(){
  const parts=query.value.trim().split(/\s+/).map(normalize);
  const match=arr=>{const s=normalize(arr.join(' '));return parts.every(q=>s.includes(q))};
  const notes=posts.filter(p=>match([p.title,p.topic,p.summary,p.body,...(p.tags||[])]));
  const picks=guides.filter(g=>match([g.title,g.en,g.summary,g.task,g.source,shelves[g.source].name,shelves[g.source].en]));
  $('#results').innerHTML=(notes.length?'<h3>نوشته‌ها</h3>'+notes.map(line).join(''):'')+
    (picks.length?'<h3>کتابخانهٔ استارتاپ</h3>'+picks.map(guideLine).join(''):'')+
    (!picks.length&&!notes.length?blank('مطلبی پیدا نشد. یک عبارت کوتاه‌تر را امتحان کن.'):'');
}
function openSearch(){
  collapse();query.value='';results();finder.showModal();query.focus();
}
query.oninput=results;
document.addEventListener('keydown',e=>{
  if(e.key==='Escape')collapse();
  if(!finder.open&&(e.key==='/'||((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'))&&!e.target.closest('input,textarea,select')){
    e.preventDefault();openSearch();
  }
});
document.addEventListener('click',async e=>{
  if(!e.target.closest('#menu,[data-action=menu]')&&menu.classList.contains('open'))collapse();
  if(e.target.closest('#menu a'))collapse();
  if(e.target===finder||e.target.closest('#results a'))finder.close();
  const el=e.target.closest('[data-action]');
  if(!el)return;
  switch(el.dataset.action){
    case 'menu':{
      const open=menu.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded',String(open));menuBtn.innerHTML=icon(open?'close':'menu');break;
    }
    case 'search':openSearch();break;
    case 'close':finder.close();break;
    case 'save':toggleKeep(el.dataset.id);break;
    case 'bigger':setSize(1);break;
    case 'smaller':setSize(-1);break;
    case 'share':{
      const link=SITE+'/posts/'+activeId+'/';
      if(await clipboard(link))toast('لینک نوشته کپی شد.');
      else window.prompt('لینک نوشته',link);
      break;
    }
  }
});
window.addEventListener('scroll',progress,{passive:true});
window.addEventListener('resize',progress);
window.addEventListener('hashchange',()=>{if(finder.open)finder.close();render()});
render(false);
// On the Sites mirror, GitHub Pages is the single source of new posts.
if(!LIVE && location.protocol==='https:'){
  $('.write').href=SITE+'/editor.html';
  fetchNotes(AbortSignal.timeout(9000)).then(next=>{
    if(JSON.stringify(next)===JSON.stringify(posts))return;
    posts=next;
    render(false);
    if(finder.open)results();
  }).catch(()=>{});
}
