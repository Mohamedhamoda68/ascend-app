/* ASCEND · مشغل الفيديو v1 — صف «فيديو» في صفحة الدرس + مشغل بملء الشاشة + كاش.
   بيقرأ نفس JSON الوسائط (MEDIA_INDEX) وبيدور على أول عنصر نوعه video. */
(function(){
var INDEX=function(){ return window.MEDIA_INDEX||{}; };
var curKey=null, curSrc=null, curTitle='', rowEl=null, ov=null, vid=null, hideEl=null, need=false;

function esc(s){ return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
function key(){ try{ if(st&&st.sec==='u'&&st.s) return st.s+'|'+st.i+'|'+st.l; }catch(e){} return null; }
function fmt(t){ if(!isFinite(t)||t<0) t=0; t=Math.floor(t); var m=Math.floor(t/60), s=t%60; return m+':'+(s<10?'0':'')+s; }

function css(){
  if(document.getElementById('nbpCss')) return;
  var st=document.createElement('style'); st.id='nbpCss';
  st.textContent=[
   '#nbpOv{position:fixed;inset:0;z-index:9999;background:#07080D;display:none;flex-direction:column;direction:rtl}',
   '#nbpOv.on{display:flex}',
   '#nbpTop{display:flex;align-items:center;gap:10px;padding:12px 14px;color:#fff;flex:none}',
   '#nbpX{width:34px;height:34px;border-radius:12px;border:0;background:rgba(255,255,255,.14);color:#fff;font-size:18px;line-height:1;cursor:pointer}',
   '#nbpTtl{font-size:12.5px;font-weight:700;opacity:.92;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
   '#nbpBody{flex:1;min-height:0;display:flex;flex-direction:column;justify-content:center}',
   '#nbpStage{position:relative;background:#000;display:flex;align-items:center;justify-content:center;overflow:hidden}',
   '#nbpVid{width:100%;height:auto;max-height:100%;background:#000;display:block}',
   '#nbpBuff{position:absolute;inset:0;display:none;background:rgba(4,5,10,.5);color:#fff}',
   '#nbpBuff.on{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px}',
   '#nbpSpin{width:34px;height:34px;border-radius:50%;border:3px solid rgba(255,255,255,.22);border-top-color:#F4C65B;animation:nbpspin .8s linear infinite}',
   '@keyframes nbpspin{to{transform:rotate(360deg)}}',
   '#nbpBuffT{font-size:11.5px;font-weight:700;letter-spacing:.2px;opacity:.9}',
   '#nbpBar{position:relative;height:5px;margin:12px 14px 0;border-radius:999px;background:rgba(255,255,255,.18);cursor:pointer;direction:ltr;flex:none}',
   '#nbpCache{position:absolute;inset:0 auto 0 0;width:0;border-radius:999px;background:rgba(255,255,255,.42)}',
   '#nbpPlay{position:absolute;inset:0 auto 0 0;width:0;border-radius:999px;background:#F4C65B}',
   '#nbpKnob{position:absolute;top:50%;left:0;width:12px;height:12px;margin:-6px 0 0 -6px;border-radius:50%;background:#fff;box-shadow:0 2px 6px rgba(0,0,0,.5)}',
   '#nbpCtl{display:flex;align-items:center;gap:8px;padding:10px 14px calc(14px + env(safe-area-inset-bottom));color:#fff;flex:none}',
   '#nbpCtl button{width:38px;height:38px;border-radius:13px;border:0;background:rgba(255,255,255,.13);color:#fff;display:grid;place-items:center;cursor:pointer}',
   '#nbpCtl button:active{background:rgba(255,255,255,.26)}',
   '#nbpTime{font-size:11.5px;font-weight:700;font-variant-numeric:tabular-nums;opacity:.9;direction:ltr}',
   '#nbpGap{flex:1}'
  ].join('');
  (document.head||document.documentElement).appendChild(st);
}

function icon(k){
  var s='width:19px;height:19px;viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"';
  if(k==='play') return '<svg style="'+s+'"><path d="M7 4.5l12 7.5-12 7.5z" fill="currentColor" stroke="none"/></svg>';
  if(k==='pause') return '<svg style="'+s+'"><path d="M8 5v14M16 5v14"/></svg>';
  if(k==='mute') return '<svg style="'+s+'"><path d="M11 5L6 9H3v6h3l5 4z"/><path d="M16 9l5 6M21 9l-5 6"/></svg>';
  if(k==='sound') return '<svg style="'+s+'"><path d="M11 5L6 9H3v6h3l5 4z"/><path d="M16 8.5a5 5 0 010 7M19 6a9 9 0 010 12"/></svg>';
  return '';
}

function overlay(){
  if(ov) return ov;
  css();
  ov=document.createElement('div'); ov.id='nbpOv';
  ov.innerHTML=
    '<div id="nbpTop"><button id="nbpX" type="button" aria-label="إغلاق">✕</button><div id="nbpTtl"></div></div>'+
    '<div id="nbpBody">'+
      '<div id="nbpStage"><video id="nbpVid" playsinline preload="metadata" webkit-playsinline></video>'+
        '<div id="nbpBuff"><div id="nbpSpin"></div><div id="nbpBuffT">جاري التحميل</div></div></div>'+
      '<div id="nbpBar"><div id="nbpCache"></div><div id="nbpPlay"></div><div id="nbpKnob"></div></div>'+
      '<div id="nbpCtl">'+
        '<button id="nbpToggle" type="button" aria-label="تشغيل">'+icon('play')+'</button>'+
        '<span id="nbpTime">0:00 / 0:00</span><span id="nbpGap"></span>'+
        '<button id="nbpMute" type="button" aria-label="الصوت">'+icon('sound')+'</button>'+
      '</div>'+
    '</div>';
  document.body.appendChild(ov);
  vid=ov.querySelector('#nbpVid');
  var bar=ov.querySelector('#nbpBar'), play=ov.querySelector('#nbpPlay'), cache=ov.querySelector('#nbpCache'),
      knob=ov.querySelector('#nbpKnob'), buff=ov.querySelector('#nbpBuff'), buffT=ov.querySelector('#nbpBuffT'),
      toggle=ov.querySelector('#nbpToggle'), mute=ov.querySelector('#nbpMute'), time=ov.querySelector('#nbpTime');

  function pct(a,b){ return b>0?Math.min(100,100*a/b):0; }
  function bufferedTo(){
    var t=vid.currentTime||0, bf=0;
    try{ for(var i=0;i<vid.buffered.length;i++){ if(vid.buffered.start(i)<=t+0.4) bf=Math.max(bf,vid.buffered.end(i)); } }catch(e){}
    return bf;
  }
  function paint(){
    var d=vid.duration||0, t=vid.currentTime||0, p=pct(t,d);
    play.style.width=p+'%'; knob.style.left=p+'%';
    var bf=bufferedTo(), cp=Math.round(pct(bf,d));
    cache.style.width=pct(bf,d)+'%';
    time.textContent=fmt(t)+' / '+fmt(d);
    toggle.innerHTML=icon(vid.paused?'play':'pause');
    mute.innerHTML=icon(vid.muted||vid.volume===0?'mute':'sound');
    /* الكاش: السطر والدائرة يظهروا بس لو لسه فيه جزء مش متحمّل */
    if(cp>=100){ need=false; buff.classList.remove('on'); }
    else if(need){ buffT.textContent='جاري التحميل · كاش '+cp+'%'; buff.classList.add('on'); }
    else buff.classList.remove('on');
  }
  vid.addEventListener('timeupdate',paint);
  vid.addEventListener('progress',paint);
  vid.addEventListener('loadedmetadata',paint);
  vid.addEventListener('durationchange',paint);
  vid.addEventListener('play',paint);
  vid.addEventListener('pause',paint);
  vid.addEventListener('waiting',function(){ need=true; paint(); });
  vid.addEventListener('stalled',function(){ need=true; paint(); });
  vid.addEventListener('canplay',paint);
  vid.addEventListener('playing',function(){ paint(); });
  vid.addEventListener('ended',paint);
  vid.addEventListener('click',function(){ vid.paused?vid.play().catch(function(){}):vid.pause(); });
  toggle.onclick=function(){ if(vid.paused){ vid.play().catch(function(){}); } else { vid.pause(); } };
  mute.onclick=function(){ vid.muted=!vid.muted; paint(); };
  ov.querySelector('#nbpX').onclick=function(){ NBPLAY.close(); };
  function seek(ev){
    var r=bar.getBoundingClientRect();
    var x=(ev.touches&&ev.touches[0]?ev.touches[0].clientX:ev.clientX);
    var f=Math.max(0,Math.min(1,(x-r.left)/r.width));
    if(vid.duration) vid.currentTime=f*vid.duration;
    paint();
  }
  bar.addEventListener('pointerdown',function(e){ seek(e); bar.setPointerCapture&&bar.setPointerCapture(e.pointerId); bar.dataset.drag='1'; });
  bar.addEventListener('pointermove',function(e){ if(bar.dataset.drag) seek(e); });
  bar.addEventListener('pointerup',function(){ delete bar.dataset.drag; });
  window.NBPLAY._paint=paint;
  return ov;
}

window.NBPLAY={
  open:function(src,title){
    if(!src) return;
    overlay();
    curSrc=src; curTitle=title||'';
    ov.querySelector('#nbpTtl').textContent=curTitle;
    if(vid.getAttribute('src')!==src){ vid.setAttribute('src',src); vid.load(); }
    ov.classList.add('on');
    document.documentElement.style.overflow='hidden';
    vid.muted=false; need=false;
    var pr=vid.play(); if(pr&&pr.catch) pr.catch(function(){});
    NBPLAY._paint&&NBPLAY._paint();
  },
  close:function(){
    if(!ov) return;
    try{ vid.pause(); }catch(e){}
    ov.classList.remove('on');
    document.documentElement.style.overflow='';
    if(document.fullscreenElement||document.webkitFullscreenElement){
      (document.exitFullscreen||document.webkitExitFullscreen||function(){}).call(document);
    }
  }
};

function tick(){
  var k=key();
  if(k!==curKey){ curKey=k; curSrc=null; curTitle=''; if(rowEl&&rowEl.parentNode){ rowEl.parentNode.removeChild(rowEl); } rowEl=null; if(hideEl){ hideEl.style.display=''; hideEl=null; } }
  if(!k) return;
  var src=INDEX()[k]; if(!src) return;
  if(rowEl&&rowEl.parentNode&&document.getElementById('main')&&document.getElementById('main').contains(rowEl)) return;
  fetch(src,{cache:'force-cache'}).then(function(r){ return r.ok?r.json():null; }).then(function(d){
    if(!d||key()!==k) return;
    var items=(d.items||[]).concat(d.videos||[]);
    var v=null; for(var i=0;i<items.length;i++){ if(items[i]&&items[i].type==='video'&&items[i].src){ v=items[i]; break; } }
    if(!v) return;
    var files=document.querySelector('#main .v2files'); if(!files) return;
    if(curSrc!==v.src){ curSrc=v.src; curTitle=v.label||v.caption||'فيديو الدرس'; }
    if(rowEl&&rowEl.parentNode){ rowEl.parentNode.removeChild(rowEl); }
    css();
    rowEl=document.createElement('div');
    rowEl.className='v2fc v2fv'; rowEl.id='nbpRow';
    rowEl.innerHTML=
      '<div class="v2fi" style="background:#161A26;color:#F4C65B">فيديو</div>'+
      '<div class="v2fb"><div class="v2ft">'+esc(curTitle)+'</div>'+
      '<div class="v2fm">مقطع فيديو · بيشتغل بملء الشاشة</div>'+
      '<div class="v2fl"><i style="width:0%;background:#F4C65B"></i></div></div>'+
      '<button class="v2fp" style="background:#161A26;color:#F4C65B" type="button">شاهد</button>';
    rowEl.querySelector('.v2fp').onclick=function(){ NBPLAY.open(curSrc,curTitle); };
    files.insertBefore(rowEl,files.firstChild);
    /* العدّاد في الهيدر وفي سطر الدرس يزيد واحد مع صف الفيديو، فالرقمين يفضلوا متساويين */
    try { if (window.V2 && V2.setExtra) V2.setExtra(1); } catch(e) {}
    (function(){
      var t=document.createElement('video'); t.preload='metadata'; t.src=curSrc;
      t.addEventListener('loadedmetadata',function(){
        var m=rowEl&&rowEl.querySelector('.v2fm');
        if(m&&isFinite(t.duration)) m.textContent=fmt(t.duration)+' · بيشتغل بملء الشاشة';
        t.removeAttribute('src'); try{ t.load(); }catch(e){}
      });
    })();
    var figs=document.querySelectorAll('#main .med .med-v video');
    for(var j=0;j<figs.length;j++){ if(figs[j].getAttribute('src')===curSrc){ hideEl=figs[j].closest('.med-f'); if(hideEl) hideEl.style.display='none'; } }
  }).catch(function(){});
}
setInterval(tick,700);
document.addEventListener('DOMContentLoaded',tick);
})();
