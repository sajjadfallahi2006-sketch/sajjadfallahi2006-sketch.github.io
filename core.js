'use strict';
const USER='sajjadfallahi2006-sketch';
const HOST=USER+'.github.io';
const SITE='https://'+HOST;
const REPO=USER+'/'+HOST;
const GH='https://github.com/'+REPO;
const LIVE=location.origin===SITE;
const $=(selector,scope=document)=>scope.querySelector(selector);
const $$=(selector,scope=document)=>Array.from(scope.querySelectorAll(selector));
const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const number=n=>Number(n).toLocaleString('fa-IR');
const fmt=(s,year=false)=>new Intl.DateTimeFormat('fa-IR-u-ca-persian',year?{year:'numeric'}:{day:'numeric',month:'long',year:'numeric'}).format(new Date(s+'T12:00:00Z'));
const slugOK=v=>typeof v==='string' && /^[a-z0-9][a-z0-9-]{0,80}$/.test(v);
const words=s=>s.trim().split(/\s+/).filter(w=>/[\p{L}\d]/u.test(w)).length;
const minutes=s=>Math.max(1,Math.ceil(words(s)/175));
const normalize=s=>s.toLocaleLowerCase().replace(/ي|ى/g,'ی').replace(/ك/g,'ک').replace(/[آأإ]/g,'ا').replace(/[۰-۹]/g,c=>c.charCodeAt(0)-1776).replace(/[\s\u200c\u064b-\u065f]/g,'');
const topicLink=t=>'#topic/'+encodeURIComponent(t);
const postLink=p=>LIVE?'posts/'+p.id+'/':'#post/'+p.id;
const validURL=s=>{try{const u=new URL(s);return u.protocol==='https:'&&!u.username&&!u.password&&u.href.length<=2048?u.href:''}catch{return ''}};
const titleOf={debug:'میز کار در باران',mind:'مکعب داده‌ها',book:'کتاب و پرندهٔ کاغذی',gate:'دروازهٔ فردا',time:'زمان',cosmos:'کهکشان',path:'مسیر',train:'قطار غروب',night:'دریاچهٔ ماه',day:'کوهستان'};
const artSrc=id=>Object.hasOwn(titleOf,id)?'images/'+id+'.webp':validURL(id);
function cover(p,hero=false){
  const src=artSrc(p.image);
  if(!src)return '';
  return `<img class="cover${p.image==='day'?' ink':''}" src="${esc(src)}" alt="" ${hero?'fetchpriority="high"':'loading="lazy"'} referrerpolicy="no-referrer">`;
}
const glyphs={
  search:'<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/>',
  close:'<path d="m5 5 14 14m0-14L5 19"/>',
  menu:'<path d="M3 5h18M3 12h18M3 19h18"/>',
  moon:'<path d="M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z"/>',
  sun:'<circle cx="12" cy="12" r="4.3"/><path d="M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M4 20l1.5-1.5m13-13L20 4"/>',
  mail:'<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 6 9 7 9-7"/>',
  date:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7.5 3v4m9-4v4M3 10h18"/>',
  tag:'<path d="M3 4a1 1 0 0 1 1-1h8l10 10-9 9L3 12Z"/><circle cx="8" cy="8" r="1.3"/>',
  clock:'<circle cx="12" cy="12" r="9.5"/><path d="M12 6v6l4 2"/>',
  github:'<path d="M9 21v-3.5c0-1 .2-1.5.8-2C6 15 3.5 14 3.5 9.5a5 5 0 0 1 1.4-3.6A5 5 0 0 1 5 2.5c1.4 0 3 1 3.6 1.4a14 14 0 0 1 6.8 0C16 3.5 17.6 2.5 19 2.5a5 5 0 0 1 .1 3.4 5 5 0 0 1 1.4 3.6c0 4.5-2.5 5.5-6.3 6 .6.5.8 1 .8 2V21M9 19c-5 1.4-4.5-2.4-7-2.7"/>',
  pen:'<path d="m4 15-1 6 6-1L21 8a2 2 0 0 0 0-3l-2-2a2 2 0 0 0-3 0ZM14 5l5 5M3 21l4-4"/>',
  book:'<path d="M12 6Q8 3 2 4v15q6-1 10 2 4-3 10-2V4q-6-1-10 2v15"/>',
  bookmark:'<path d="M6 3h12a1 1 0 0 1 1 1v17l-7-5-7 5V4a1 1 0 0 1 1-1Z"/>',
  rss:'<path d="M4 4a16 16 0 0 1 16 16M4 11a9 9 0 0 1 9 9"/><circle cx="5" cy="19" r="1.5" fill="currentColor"/>',
  copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M15 5V4a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v10q0 1 2 1"/>',
  link:'<path d="M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-2 2M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l2-2"/>',
  check:'<path d="m4 12 5 5L20 6"/>',
  preview:'<path d="M2 12Q12-4 22 12 12 28 2 12Z"/><circle cx="12" cy="12" r="3"/>',
  plus:'<path d="M5 12h14M12 5v14"/>',
  image:'<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8" cy="8" r="1.6"/><path d="m4 19 5-6 3 3 4-6 5 7"/>',
  list:'<path d="M9 5h12M9 12h12M9 19h12M3 5h1M3 12h1M3 19h1"/>',
  settings:'<circle cx="8" cy="7" r="2.5"/><circle cx="16" cy="17" r="2.5"/><path d="M2 7h3m6 0h11M2 17h11m6 0h3"/>',
  write:'<path d="M12 4H5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2v-7m0-10 2 2-11 11-3 1 1-3Z"/>'
};
function icon(k,size=21){
  return `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8">${glyphs[k]||''}</svg>`;
}
function setTheme(dark,save){
  document.documentElement.classList.toggle('dark',dark);
  $$('[data-action="theme"]').forEach(button=>{
    button.innerHTML=icon(dark?'sun':'moon',23);
    button.setAttribute('aria-label',dark?'حالت روز':'حالت شب');
  });
  $('meta[name="theme-color"]').content=dark?'#090f1d':'#fcfbf8';
  if(save)try{localStorage.setItem('daftar-sajjad-theme',dark?'dark':'light')}catch{}
}
$$('[data-icon]').forEach(s=>s.innerHTML=icon(s.dataset.icon));
$$('[data-action="theme"]').forEach(b=>b.onclick=()=>setTheme(!document.documentElement.classList.contains('dark'),true));
setTheme(document.documentElement.classList.contains('dark'));
let toastTimer;
function toast(message){
  const box=$('#toast');
  clearTimeout(toastTimer);
  box.textContent=message;
  box.classList.add('visible');
  toastTimer=setTimeout(()=>box.classList.remove('visible'),3300);
}
async function clipboard(str){
  try{await navigator.clipboard.writeText(str);return true}catch{
    const t=document.createElement('textarea');
    t.value=str;t.className='for-copy';
    ($('dialog[open]')||document.body).append(t);
    t.select();let ok=false;
    try{ok=document.execCommand('copy')}catch{}
    t.remove();return ok;
  }
}
function metadata(p,canLink=true){
  const topic=canLink?`<a href="${topicLink(p.topic)}">${esc(p.topic)}</a>`:`<span>${esc(p.topic)}</span>`;
  return `<div class="meta">${topic}<i></i><time datetime="${esc(p.date)}">${icon('date',16)}${fmt(p.date)}</time><i></i><span>${icon('clock',16)}${number(minutes(p.body))} دقیقه مطالعه</span></div>`;
}
// Deliberately small Markdown dialect. Never put unescaped author HTML in a preview.
function inline(line){
  let out='',cursor=0;
  const pattern=/(!?)\[([^\]\n]{1,250})\]\((https:\/\/[^\s)]+)\)|`([^`\n]+)`|\*\*([^*\n]+)\*\*|\*([^*\n]+)\*/gu;
  for(const m of line.matchAll(pattern)){
    out+=esc(line.slice(cursor,m.index));cursor=m.index+m[0].length;
    if(m[3]){
      const url=validURL(m[3]);
      out+=!url?esc(m[0]):m[1]?`<img src="${esc(url)}" alt="${esc(m[2])}" loading="lazy" referrerpolicy="no-referrer">`:`<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(m[2])}</a>`;
    }else if(m[4])out+='<code dir="ltr">'+esc(m[4])+'</code>';
    else if(m[5])out+='<strong>'+esc(m[5])+'</strong>';
    else out+='<em>'+esc(m[6])+'</em>';
  }
  return out+esc(line.slice(cursor));
}
function prose(str){
  const lines=String(str).replace(/\r/g,'').split('\n'),blocks=[];
  const item=/^(?:[-+]|\d+\.|[۰-۹]+\.)\s+/;
  const isBlock=s=>!s.trim()||/^(#{1,3}\s+|```|>\s?|---\s*$)/.test(s)||item.test(s);
  for(let i=0;i<lines.length;){
    const l=lines[i++];
    if(!l.trim())continue;
    if(l.startsWith('```')){
      const code=[];
      while(i<lines.length&&!lines[i].startsWith('```'))code.push(lines[i++]);
      i++;
      blocks.push('<div class="snippet"><button class="copy-code" data-action="code" type="button" aria-label="کپی کد">'+icon('copy',17)+'</button><pre dir="ltr"><code>'+esc(code.join('\n'))+'</code></pre></div>');
    }else if(/^#{1,3}\s+/.test(l)){
      const h=l.startsWith('###')?'h3':'h2';
      blocks.push('<'+h+' dir="auto">'+inline(l.replace(/^#{1,3}\s+/,''))+'</'+h+'>');
    }else if(item.test(l)){
      const tag=/^[-+]/.test(l)?'ul':'ol';
      let list=[l];
      while(i<lines.length&&item.test(lines[i])&&(/^[-+]/.test(lines[i])?'ul':'ol')===tag)list.push(lines[i++]);
      blocks.push('<'+tag+'>'+list.map(x=>'<li dir="auto">'+inline(x.replace(item,''))+'</li>').join('')+'</'+tag+'>');
    }else if(l.startsWith('>')){
      let quote=[l];while(i<lines.length&&lines[i].startsWith('>'))quote.push(lines[i++]);
      blocks.push('<blockquote>'+quote.map(q=>inline(q.replace(/^>\s?/,''))).join('<br>')+'</blockquote>');
    }else if(l.trim()==='---')blocks.push('<hr>');
    else{
      let part=[l];while(i<lines.length&&!isBlock(lines[i]))part.push(lines[i++]);
      blocks.push('<p dir="auto">'+part.map(inline).join('<br>')+'</p>');
    }
  }
  return blocks.join('\n');
}
function readable(p){
  return p && slugOK(p.id) && ['title','body','date','summary','topic','image'].every(k=>typeof p[k]==='string') && /^\d{4}-\d\d-\d\d$/.test(p.date) && !Number.isNaN(Date.parse(p.date));
}
function embedded(){
  try{return JSON.parse($('#journal').textContent).filter(readable)}catch{return []}
}
async function fetchNotes(signal){
  const res=await fetch(SITE+'/journal.json?edition='+Math.floor(Date.now()/60000),{credentials:'omit',cache:'no-store',signal});
  if(!res.ok)throw Error('catalog');
  const arr=await res.json();
  if(!Array.isArray(arr)||!arr.every(readable))throw Error('catalog');
  return arr;
}
document.addEventListener('click',async e=>{
  const button=e.target.closest('[data-action="code"]');
  if(button)toast(await clipboard($('code',button.parentElement).textContent)?'کد کپی شد.':'کد را انتخاب و کپی کن.');
});
document.addEventListener('error',e=>{
  if(e.target instanceof HTMLImageElement && e.target.matches('.cover,.prose img')){
    e.target.hidden=true;
    if(e.target.parentElement.matches('.thumb'))e.target.parentElement.hidden=true;
  }
},true);
