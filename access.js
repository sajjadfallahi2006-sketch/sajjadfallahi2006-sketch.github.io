'use strict';
if(LIVE){
  const key=$('#key'), enter=$('#enter'), statusLine=$('#message');
  $('#original').hidden=true;
  $('#login').hidden=false;
  key.onkeydown=e=>{if(e.key==='Enter')enter.click()};
  window.addEventListener('pagehide',()=>{key.value=''});
  enter.onclick=async()=>{
    const value=key.value.trim();
    key.value='';
    if(!/^github_pat_[A-Za-z0-9_]+$/.test(value)){
      statusLine.textContent='توکن محدود گیت‌هاب را وارد کن.';
      return;
    }
    enter.disabled=true;
    statusLine.textContent='در حال بررسی حساب…';
    try{
      const response=await fetch('https://api.github.com/user',{
        headers:{Authorization:'Bearer '+value},redirect:'error',
        credentials:'omit',cache:'no-store',signal:AbortSignal.timeout(15000)
      });
      const account=response.ok?await response.json():null;
      if(account?.id!==228856429||account.login.toLowerCase()!==USER){
        statusLine.textContent='ورود فقط برای حساب مالک مجاز است.';
        return;
      }
      $('#gate').replaceWith($('#desk-template').content);
$$('[data-icon]').forEach(s=>s.innerHTML=icon(s.dataset.icon));
$$('[data-action="theme"]').forEach(b=>b.onclick=()=>setTheme(!document.documentElement.classList.contains('dark'),true));
setTheme(document.documentElement.classList.contains('dark'));
      $('#leave').onclick=()=>location.reload();
      window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()});
      const script=document.createElement('script');
      script.src='editor.js?v=owner12';
      document.head.append(script);
    }catch{statusLine.textContent='ارتباط با گیت‌هاب برقرار نشد. دوباره تلاش کن.'}
    finally{enter.disabled=false}
  };
}
