// ASCEND PWA helper: install prompt, connectivity hint, and offline cache registration.
(function(){
  const NBPWA=window.NBPWA={deferred:null,installed:false,ready:false};
  const banner=()=>document.getElementById('net-status');
  function net(){const b=banner();if(!b)return;const online=navigator.onLine!==false;b.hidden=online;b.classList.toggle('offline',!online);b.classList.toggle('online',online);b.textContent=online?'الاتصال بالإنترنت متاح.':'أنت غير متصل بالإنترنت؛ ستظل الملفات المحفوظة متاحة، بينما قد لا تعمل الفيديوهات والروابط الخارجية.'}
  window.addEventListener('online',net);window.addEventListener('offline',net);
  window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();NBPWA.deferred=e;window.dispatchEvent(new CustomEvent('nibras:pwa-state'))});
  window.addEventListener('appinstalled',()=>{NBPWA.installed=true;NBPWA.deferred=null;if(window.NB)NB.toast('تم تثبيت ASCEND على جهازك');window.dispatchEvent(new CustomEvent('nibras:pwa-state'))});
  NBPWA.install=async function(){if(NBPWA.installed){if(window.NB)NB.toast('ASCEND مثبت بالفعل');return}if(!NBPWA.deferred){if(window.NB)NB.toast('للتثبيت استخدم قائمة المتصفح: إضافة إلى الشاشة الرئيسية، عند توفرها');return}try{NBPWA.deferred.prompt();const choice=await NBPWA.deferred.userChoice;NBPWA.deferred=null;if(window.NB)NB.toast(choice&&choice.outcome==='accepted'?'جارٍ إكمال تثبيت ASCEND':'تم إلغاء التثبيت')}catch(e){if(window.NB)NB.toast('لم يكتمل التثبيت؛ استخدم قائمة المتصفح')}};
  if('serviceWorker' in navigator && location.protocol!=='file:'){
    const hadCtrl=!!navigator.serviceWorker.controller;navigator.serviceWorker.addEventListener('controllerchange',()=>{if(!hadCtrl||window.__nbSWReload)return;window.__nbSWReload=true;location.reload()});window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').then(r=>{try{r.update()}catch(e){}}).then(reg=>{NBPWA.ready=true;reg.addEventListener('updatefound',()=>{const w=reg.installing;if(w)w.addEventListener('statechange',()=>{if(w.state==='installed'&&navigator.serviceWorker.controller&&window.NB)NB.toast('يتوفر تحديث جديد لASCEND؛ أعد فتح التطبيق لتطبيقه')})})}).catch(()=>{}));
  }
  document.addEventListener('DOMContentLoaded',net);net();
})();

