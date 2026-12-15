'use strict';
const shelves={
  yc:{name:'وای کامبینیتور',en:'Y Combinator',base:'https://www.ycombinator.com',items:[
    ['library','کتابخانهٔ استارتاپ‌ها','Startup Library','/library',
     'برای پیدا کردن یک درس یا گفت‌وگو، اول مرحلهٔ کسب‌وکارت را مشخص کن. کسی که هنوز با اولین مشتری حرف نزده، از درس مصاحبه با کاربر بیشتر از درس جذب سرمایهٔ دور دوم استفاده می‌کند.',
     'در حین مطالعه یک پرسش بنویس که بتوانی همین هفته با یک مشتری واقعی آزمایش کنی. مثلاً از آخرین باری بپرس که برای حل مشکلش پول داده است.'],
    ['ideas','وای کامبینیتور دنبال چه ایده‌هایی است؟','Requests for Startups','/rfs',
     'این فهرست نشان می‌دهد چه مسئله‌هایی توجه سرمایه‌گذاران YC را جلب کرده‌اند. برای انتخاب ایده، به دسترسی خودت به مشتری و هزینه‌ای که او امروز برای حل مسئله می‌پردازد هم توجه کن.',
     'یک مسئله را انتخاب کن. نام سه نفری را بنویس که می‌توانی همین امروز دربارهٔ آن از آن‌ها سؤال کنی. اگر کسی به ذهنت نرسید، پیدا کردن اولین مخاطب را در اولویت بگذار.'],
    ['interviews','آمادگی برای مصاحبه با YC','YC Interview Guide','/interviews',
     'فرض کن فقط چند جمله برای توضیح محصول فرصت داری. چه کسی از آن استفاده می‌کند، چه کاری انجام می‌دهد و چه شاهدی داری که آن کار ارزشمند است؟',
     'به‌جای گفتن «کاربرها راضی‌اند»، تعداد کسانی را پیدا کن که هفتهٔ گذشته برای بار دوم از محصول استفاده کرده‌اند. تاریخ اندازه‌گیری و تعداد کل کاربران را هم کنار آن بگذار.'],
    ['companies','پیدا کردن استارتاپ‌های مشابه','Startup Directory','/companies',
     'فهرست شرکت‌ها برای شناختن راه‌حل‌های دیگر مفید است. دو شرکت هم‌حوزه را کنار هم بگذار و ببین اولین جملهٔ معرفی‌شان کدام خریدار را مخاطب قرار می‌دهد.',
     'یک جدول سه‌ستونه با نام مشتری، کار روزانهٔ او و راه‌حل قبلی بساز. هر جا پاسخ را نمی‌دانی، جای آن را خالی بگذار تا بعداً از مشتری بپرسی.'],
    ['faq','پرسش‌های رایج پذیرش','Frequently Asked Questions','/faq',
     'پیش از تصمیم برای درخواست پذیرش، شرایط دوره و تعهدات تیم را از صفحهٔ رسمی بررسی کن. تاریخ‌ها و قواعد ممکن است از دوره‌ای به دورهٔ دیگر عوض شوند.',
     'اگر پاسخ برای تصمیم مالی یا حقوقی مهم است، عبارت انگلیسی، تاریخ بررسی و لینک صفحه را هم نگه دار.'],
    ['blog','وبلاگ وای کامبینیتور','YC Blog','/blog',
     'برای دنبال کردن خبرهای دوره‌ها و دیدگاه‌های تازهٔ اعضای YC از وبلاگ اصلی شروع کن. به تاریخ انتشار و نقش نویسنده در شرکت یا برنامه دقت کن.',
     'برای هر توصیه بنویس نویسنده دربارهٔ چه مرحله‌ای از رشد صحبت می‌کند و آیا همان پیش‌فرض‌ها در تیم تو هم برقرارند.'],
    ['about','آشنایی با برنامهٔ YC','What Happens at YC?','/about',
     'برای شناخت مسیر شرکت‌ها در برنامه، رویدادهای دوره را از دید یک تیم کوچک مرور کن. به زمان لازم برای ساخت محصول، گفت‌وگو با مشتری و ارائه توجه کن.',
     'هدف مشخصی برای پایان دوره تعیین کن. برای مثال، آیا می‌توانی پنج مشتری پیدا کنی که هر هفته با محصولت کاری واقعی انجام دهند؟'],
    ['founder','پیدا کردن هم‌بنیان‌گذار','Co-Founder Matching','/cofounder-matching',
     'قبل از جست‌وجو، فهرست کوتاهی از مهارت‌های مکمل، زمان قابل‌تعهد و انتظار مالی هر نفر تهیه کن. برای ورود به حساب از سایت اصلی استفاده کن.',
     'یک همکاری کوتاه تعریف کن. مثلاً ظرف یک هفته با سه مشتری صحبت کنید، یک نمونه بسازید و آخر هفته دربارهٔ نحوهٔ تصمیم‌گیری‌تان حرف بزنید.']
  ]},
  reid:{name:'رید هافمن',en:'Reid Hoffman',base:'https://www.reidhoffman.org',items:[
    ['pitch','لینکدین چطور به سرمایه‌گذار معرفی شد؟','Pitch Advice for Entrepreneurs','/linkedin-pitch-to-greylock/',
     'هافمن اسلایدهای دور دوم جذب سرمایهٔ لینکدین در سال ۲۰۰۴ را به همراه توضیحاتش منتشر کرده است. آن روزها لینکدین هنوز درآمدی نداشت. تیم باید توضیح می‌داد چطور یک شبکهٔ حرفه‌ای کوچک می‌تواند به کسب‌وکاری پایدار تبدیل شود.',
     'پیش از خواندن توضیح هر اسلاید، حدس بزن کدام تردید سرمایه‌گذار را هدف گرفته است. بعد ببین پاسخ بر دادهٔ واقعی تکیه دارد یا بر فرضی دربارهٔ آینده.'],
    ['ceo','چه وقت باید مدیرعامل تازه‌ای آورد؟','On Founders Hiring a Professional CEO','/round-up-post-on-founders-hiring-a-professional-ceo/',
     'هافمن چند واکنش به نوشته‌اش دربارهٔ واگذاری مدیریت شرکت را کنار هم آورده است. یکی از اختلاف‌ها این است که روحیهٔ بنیان‌گذاری تا چه حد به حضور فردی بستگی دارد که روز اول شرکت را ساخته است.',
     'بین سه نقش مالک، مدیرعامل و مسئول محصول تفاوت بگذار. اگر یک نفر هر سه نقش را دارد، اولین مسئولیتی که می‌تواند واگذار کند چیست؟'],
    ['society','هوش مصنوعی، جامعه و نظم جهانی','AI, Society, and Our World Order','/ai-society-and-our-world-order/',
     'هافمن در سخنرانی دسامبر ۲۰۲۴ در مدرسهٔ اقتصاد لندن از تغییر دیدگاه خودش نسبت به اینترنت شروع می‌کند. او همین نگاه را به هوش مصنوعی تعمیم می‌دهد و می‌پرسد تجربهٔ استفاده از فناوری چطور قضاوت ما دربارهٔ آن را تغییر می‌دهد.',
     'یک پیش‌بینی قدیمی خودت دربارهٔ هوش مصنوعی را پیدا کن. کدام تجربهٔ واقعی تو را به بازنگری آن واداشته است؟'],
    ['bologna','فناوری و انتخاب‌های ما پس از دانشگاه','Bologna Business School Commencement Speech','/bologna-business-school-commencement-speech/',
     'در سخنرانی فارغ‌التحصیلی بولونیا در سال ۲۰۲۳، هافمن از تاریخ دانشگاه و رنسانس کمک می‌گیرد تا دربارهٔ رابطهٔ ابزارهای تازه و همکاری انسان‌ها حرف بزند.',
     'یک مهارت دانشگاهی را انتخاب کن. اگر یک ابزار بخشی از انجام کار را به عهده بگیرد، برای تشخیص کیفیت نتیجه هنوز به کدام بخش از آن مهارت نیاز داری؟'],
    ['perugia','انسان و فناوری چگونه یکدیگر را تغییر می‌دهند؟','Humanity’s Hegelian Golden Braid','/perugia-speech/',
     'در سخنرانی پروجا، هافمن رابطهٔ انسان و فناوری را از مسیر فلسفه، معماری و ادبیات بررسی می‌کند. خود سخنرانی هم یک مثال است. برای ارائهٔ آن به چند زبان، از نسخهٔ هوش مصنوعی خودش کمک گرفته است.',
     'در یک ترجمهٔ ماشینی، برداشت خودت از لحن نویسنده را با یک بند از اصل متن مقایسه کن. کدام نشانه‌ها در ترجمه گم شده‌اند؟'],
    ['writing','آرشیو نوشته‌های رید هافمن','Writing','/writing/',
     'این فهرست از سال ۲۰۱۲ به بعد به نوشته‌های هافمن در رسانه‌های مختلف پیوند می‌دهد. بعضی از مقاله‌ها در سایت ناشر دیگری قرار دارند و ممکن است اشتراک بخواهند.',
     'یک موضوع را در دو سال متفاوت دنبال کن. ببین چه اتفاقی بین این دو تاریخ افتاده که می‌تواند تغییر نظر نویسنده را توضیح بدهد.']
  ]}
};
const guides=Object.entries(shelves).flatMap(([source,s])=>s.items.map(([id,title,en,path,summary,task])=>({source,id,title,en,summary,task,href:s.base+path})));
function translateLink(href){
 return 'https://translate.google.com/translate?sl=en&tl=fa&u='+encodeURIComponent(href);
}
function guideLinks(href){
 return '<div class="read-links"><a class="more" target="_blank" rel="noopener noreferrer" href="'+esc(translateLink(href))+'">ترجمهٔ ماشینی در گوگل</a><a target="_blank" rel="noopener noreferrer" href="'+esc(href)+'">اصل انگلیسی</a></div>';
}
function guideLine(g){
 return '<a class="line" href="#read/'+g.id+'">'+esc(g.title)+'<small>'+esc(shelves[g.source].name)+'</small></a>';
}
function guidePage(g){
 return '<article class="reading"><div class="meta"><a href="#library/'+g.source+'">'+shelves[g.source].name+'</a><i></i><bdi lang="en">'+esc(g.en)+'</bdi></div><p>'+esc(g.summary)+'</p><h2>تمرین پیشنهادی</h2><p>'+esc(g.task)+'</p>'+guideLinks(g.href)+'<small>این یادداشت مستقل است. ترجمهٔ ماشینی صفحهٔ منبع در پنجرهٔ دیگری باز می‌شود.</small></article>';
}
function libraryPage(source){
 const picked=guides.filter(g=>!source||g.source===source);
 const sites=Object.entries(shelves).filter(([k])=>!source||k===source).map(([,s])=>'<a class="more" target="_blank" rel="noopener noreferrer" href="'+esc(translateLink(s.base+'/'))+'">صفحهٔ اصلی '+esc(s.name)+' به فارسی</a>').join('');
 const tabs=[['','همهٔ منابع'],...Object.entries(shelves).map(([k,s])=>[k,s.name])].map(([k,t])=>'<a href="#library'+(k?'/'+k:'')+'"'+(source===k?' aria-current="page"':'')+'>'+t+'</a>').join('');
 const rows=picked.map(g=>'<div class="guide"><small>'+shelves[g.source].name+' · <bdi lang="en">'+esc(g.en)+'</bdi></small><h2><a href="#read/'+g.id+'">'+esc(g.title)+'</a></h2><p>'+esc(g.summary)+'</p><div class="actions"><a href="#read/'+g.id+'">راهنما و تمرین</a>'+guideLinks(g.href)+'</div></div>').join('');
 return '<p class="shelf-intro">کنار هر مطلب یک راهنمای کوتاه فارسی و یک تمرین می‌خوانی. برای خواندن متن صفحه به فارسی، ترجمهٔ ماشینی را باز کن.</p>'+
 '<div class="read-links roots">'+sites+'</div><details class="converter"><summary>ترجمهٔ صفحه‌ای دیگر با لینک</summary><form id="translate-form" action="https://translate.google.com/translate" method="get" target="_blank" rel="noopener noreferrer"><input type="hidden" name="sl" value="en"><input type="hidden" name="tl" value="fa"><label for="address">نشانی صفحهٔ عمومی انگلیسی از منابع کتابخانه</label><div><input id="address" type="url" name="u" dir="ltr" placeholder="https://www.ycombinator.com/…" required><button>ترجمه در گوگل</button></div><small>نشانی برای گوگل فرستاده می‌شود. از لینک‌های خصوصی استفاده نکن. اگر ترجمه باز نشد، در صفحهٔ اصلی منبع از گزینهٔ ترجمهٔ مرورگر استفاده کن. این ابزار فقط متن صفحه را ترجمه می‌کند.</small></form></details>'+
 '<div class="filters">'+tabs+'</div>'+rows;
}
function allowedPage(address){
 try{
 const u=new URL(address);
 return u.protocol==='https:'&&!u.port&&!u.username&&!u.password&&Object.values(shelves).some(s=>u.hostname.replace(/^www\./,'')===new URL(s.base).hostname.replace(/^www\./,''));
 }catch{return false}
}
document.addEventListener('submit',e=>{
 if(e.target.id!=='translate-form')return;
 const address=e.target.elements.namedItem('u');
 if(!allowedPage(address.value)){
  e.preventDefault();address.setCustomValidity('لینک HTTPS از وب‌سایت یکی از منابع کتابخانه را وارد کن.');address.reportValidity();
 }
});
document.addEventListener('input',e=>{if(e.target.id==='address')e.target.setCustomValidity('')});
