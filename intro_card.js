// Home-screen card for the app intro and how-to videos. Shows only entries listed in NB_INTRO (files that ship).
(function(){
const mo=new MutationObserver(()=>{
 const m=document.getElementById('main');if(!m||!window.NB_INTRO||!NB_INTRO.length)return;
 if(typeof st==='undefined'||st.s||st.sec||st.tool||st.files||st.videos||st.myfiles||st.backlog||st.subjects)return;
 if(m.querySelector('.nb-intro'))return;
 const d=document.createElement('div');d.className='nb-intro';
 d.style.cssText='margin:12px 0;padding:14px;border-radius:18px;background:linear-gradient(135deg,rgba(39,200,240,.18),rgba(167,139,250,.18));border:1px solid rgba(255,255,255,.12)';
 d.innerHTML='<b style="display:block;margin-bottom:8px">ابدأ من هنا</b>'+NB_INTRO.map(v=>`<details style="margin:6px 0"><summary style="cursor:pointer;font-weight:700">${v.title}</summary><video controls preload="none" playsinline style="width:100%;border-radius:12px;margin-top:8px" src="${v.file}"></video></details>`).join('');
 m.insertBefore(d,m.firstChild);
});
document.addEventListener('DOMContentLoaded',()=>{const m=document.getElementById('main');if(m)mo.observe(m,{childList:true});});
})();
