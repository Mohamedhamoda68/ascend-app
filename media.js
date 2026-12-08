/* ASCEND · قسم الوسائط في صفحة الدرس — يقرأ JSON لكل درس. */
(function(){
window.MEDIA_INDEX=window.MEDIA_INDEX||{'ph|0|0':'media/ph/1-1.json','ph|0|3':'media/ph/1-4.json','ar|6|1':'media/ar/7-2.json','ar|13|5':'media/ar/14-6.json','ar|13|2':'media/ar/14-3.json','ar|9|11':'media/ar/10-12.json','ar|2|8':'media/ar/3-9.json','ar|5|3':'media/ar/6-4.json','ar|2|13':'media/ar/3-14.json','ar|13|3':'media/ar/15-4.json','ar|13|1':'media/ar/14-2.json','ar|3|4':'media/ar/4-5.json','ar|3|5':'media/ar/4-6.json','ar|2|9':'media/ar/3-10.json',
  'ar|2|6':'media/ar/3-7.json',
  'ar|2|11':'media/ar/3-12.json',
  'ar|2|12':'media/ar/3-13.json',
  'ar|3|6':'media/ar/4-7.json',
  'ar|13|10':'media/ar/14-11.json',
  'ar|3|7':'media/ar/4-8.json',
  'ar|13|11':'media/ar/14-12.json',
  'ar|14|0':'media/ar/15-1.json','ar|14|3':'media/ar/15-4.json','ar|14|2':'media/ar/15-3.json','ar|14|1':'media/ar/15-2.json','ar|14|4':'media/ar/15-5.json',
  'ar|3|8':'media/ar/4-9.json',
  'ar|3|9':'media/ar/4-10.json',
  'ar|3|3':'media/ar/4-4.json',
  'ar|2|14':'media/ar/3-15.json',
  'ar|2|15':'media/ar/3-16.json',
  'ar|9|12':'media/ar/10-13.json',
  'ar|3|10':'media/ar/4-11.json',
  'ar|2|7':'media/ar/3-8.json',
  'ar|7|0':'media/ar/8-1.json',
  'ar|2|17':'media/ar/3-18.json',
  'ar|0|0':'media/ar/1-1.json',
  'ar|13|12':'media/ar/14-13.json',
  'ar|3|11':'media/ar/4-12.json',
  'ar|14|6':'media/ar/15-7.json',
  'ar|0|1':'media/ar/1-2.json',
  'ar|0|2':'media/ar/1-3.json',
  'ar|14|5':'media/ar/15-6.json',
  'ar|0|3':'media/ar/1-4.json',
  'ar|0|4':'media/ar/1-5.json',
  'ar|0|6':'media/ar/1-7.json',
  'ar|0|5':'media/ar/1-6.json',
  'ar|1|6':'media/ar/2-7.json',
  'ar|1|0':'media/ar/2-1.json',
  'ar|4|1':'media/ar/5-2.json',
  'ar|4|2':'media/ar/5-3.json',
  'ar|4|4':'media/ar/5-5.json',
  'ar|4|7':'media/ar/5-8.json',
  'ar|1|9':'media/ar/2-10.json',
  'ar|7|1':'media/ar/8-2.json',
  'ar|2|2':'media/ar/3-3.json',
  'ar|2|1':'media/ar/3-2.json',
  'ar|2|4':'media/ar/3-5.json',
  'ar|6|2':'media/ar/7-3.json',
  'ar|2|3':'media/ar/3-4.json',
  'ar|7|2':'media/ar/8-3.json',
  'ar|3|2':'media/ar/4-3.json',
  'ar|9|8':'media/ar/10-9.json',
  'ar|3|13':'media/ar/4-14.json',
  'ar|7|3':'media/ar/8-4.json',
  'ar|9|15':'media/ar/10-16.json',
  'ar|2|16':'media/ar/3-17.json',
  'ar|3|12':'media/ar/4-13.json',
  'ar|14|7':'media/ar/15-8.json',
  'ar|8|2':'media/ar/9-3.json',
  'ar|2|0':'media/ar/3-1.json',
  'ar|9|0':'media/ar/10-1.json',
  'ar|10|0':'media/ar/11-1.json',
  'ar|14|9':'media/ar/15-10.json',
  'ar|3|1':'media/ar/4-2.json',
  'ar|7|5':'media/ar/8-6.json',
  'ar|14|10':'media/ar/15-11.json',
  'ar|7|4':'media/ar/8-5.json',
  'ar|8|0':'media/ar/9-1.json',
  'ar|9|1':'media/ar/10-2.json',
  'ar|9|2':'media/ar/10-3.json',
  'ar|8|1':'media/ar/9-2.json',
  'ar|9|9':'media/ar/10-10.json',
  'ar|9|16':'media/ar/10-17.json',
  'ar|7|6':'media/ar/8-7.json',
  'ar|12|1':'media/ar/13-2.json',
  'ar|8|3':'media/ar/9-4.json',
  'ar|8|4':'media/ar/9-5.json',
  'ar|14|8':'media/ar/15-9.json',
  'ar|9|3':'media/ar/10-4.json',
  'ar|14|11':'media/ar/15-12.json',
  'ar|14|12':'media/ar/15-13.json',
  'ar|1|1':'media/ar/2-2.json',
  'ar|1|2':'media/ar/2-3.json',
  'ar|1|7':'media/ar/2-8.json',
  'ar|8|5':'media/ar/9-6.json',
  'ar|1|3':'media/ar/2-4.json',
  'ar|1|4':'media/ar/2-5.json',
  'ar|1|5':'media/ar/2-6.json',
  'ar|1|8':'media/ar/2-9.json',
  'ar|15|2':'media/ar/16-3.json',
  'ar|9|14':'media/ar/10-15.json','bi|0|2':'media/bi/1-3.json','bi|1|0':'media/bi/2-1.json','bi|1|1':'media/bi/2-2.json','bi|1|2':'media/bi/2-3.json','bi|1|3':'media/bi/2-4.json','bi|0|3':'media/bi/1-4.json','bi|1|4':'media/bi/2-5.json','bi|0|4':'media/bi/1-5.json','bi|2|0':'media/bi/3-1.json','bi|2|8':'media/bi/3-9.json','bi|2|9':'media/bi/3-10.json','bi|2|10':'media/bi/3-11.json','bi|3|0':'media/bi/4-1.json','bi|3|1':'media/bi/4-2.json','bi|3|2':'media/bi/4-3.json','bi|3|3':'media/bi/4-4.json','bi|3|4':'media/bi/4-5.json','bi|0|0':'media/bi/1-1.json','bi|0|1':'media/bi/1-2.json','bi|4|0':'media/bi/5-1.json','bi|4|1':'media/bi/5-2.json','bi|4|2':'media/bi/5-3.json','bi|4|3':'media/bi/5-4.json','bi|4|4':'media/bi/5-5.json','bi|5|0':'media/bi/6-1.json','bi|5|1':'media/bi/6-2.json','bi|5|2':'media/bi/6-3.json','bi|5|3':'media/bi/6-4.json','bi|5|4':'media/bi/6-5.json','bi|6|0':'media/bi/7-1.json','bi|6|1':'media/bi/7-2.json','bi|6|2':'media/bi/7-3.json','bi|6|3':'media/bi/7-4.json','bi|6|4':'media/bi/7-5.json','bi|6|5':'media/bi/7-6.json','bi|2|6':'media/bi/3-7.json','bi|2|5':'media/bi/3-6.json','bi|2|7':'media/bi/3-8.json','bi|2|4':'media/bi/3-5.json','bi|2|1':'media/bi/3-2.json','bi|2|3':'media/bi/3-4.json','bi|2|2':'media/bi/3-3.json','ch|0|0':'media/ch/1-1.json','ch|0|1':'media/ch/1-2.json','ch|0|2':'media/ch/1-3.json','ch|0|3':'media/ch/1-4.json','ch|0|4':'media/ch/1-5.json','ch|1|0':'media/ch/2-1.json','ch|1|1':'media/ch/2-2.json','ch|1|2':'media/ch/2-3.json','ch|2|0':'media/ch/3-1.json','ch|2|1':'media/ch/3-2.json','ch|2|2':'media/ch/3-3.json','ch|2|3':'media/ch/3-4.json','ch|1|3':'media/ch/2-4.json','ch|3|0':'media/ch/4-1.json','ch|2|4':'media/ch/3-5.json','ch|2|5':'media/ch/3-6.json','ch|3|1':'media/ch/4-2.json','ch|3|2':'media/ch/4-3.json','ch|3|3':'media/ch/4-4.json','ch|4|2':'media/ch/5-3.json','ch|4|3':'media/ch/5-4.json','ch|4|4':'media/ch/5-5.json','ch|4|0':'media/ch/5-1.json','ch|3|4':'media/ch/4-5.json','ch|4|10':'media/ch/5-11.json','ch|4|9':'media/ch/5-10.json','ch|4|11':'media/ch/5-12.json','ch|3|5':'media/ch/4-6.json','ch|4|6':'media/ch/5-7.json','ch|4|8':'media/ch/5-9.json','ch|4|7':'media/ch/5-8.json','ch|4|5':'media/ch/5-6.json','ch|4|1':'media/ch/5-2.json','ch|2|6':'media/ch/3-7.json','ch|2|7':'media/ch/3-8.json','ph|0|0':'media/ph/1-1.json?v=2','ph|0|1':'media/ph/1-2.json','ph|0|2':'media/ph/1-3.json','ph|0|3':'media/ph/1-4.json?v=2','ph|0|4':'media/ph/1-5.json','ph|1|0':'media/ph/2-1.json','ph|1|1':'media/ph/2-2.json','ph|1|2':'media/ph/2-3.json','ph|1|3':'media/ph/2-4.json','ph|1|4':'media/ph/2-5.json','ph|1|5':'media/ph/2-6.json','ph|1|6':'media/ph/2-7.json','ph|1|7':'media/ph/2-8.json','ph|2|0':'media/ph/3-1.json','ph|2|1':'media/ph/3-2.json','ph|2|2':'media/ph/3-3.json','ph|2|3':'media/ph/3-4.json','ph|2|4':'media/ph/3-5.json','ph|2|5':'media/ph/3-6.json','ph|4|0':'media/ph/5-1.json','ph|4|1':'media/ph/5-2.json','ph|4|2':'media/ph/5-3.json','ph|4|3':'media/ph/5-4.json','ph|4|4':'media/ph/5-5.json','ph|4|5':'media/ph/5-6.json','ph|5|0':'media/ph/6-1.json','ph|5|1':'media/ph/6-2.json','ph|5|2':'media/ph/6-3.json','ph|5|3':'media/ph/6-4.json','ph|5|4':'media/ph/6-5.json','ph|6|0':'media/ph/7-1.json','ph|6|1':'media/ph/7-2.json','ph|6|2':'media/ph/7-3.json','ph|7|0':'media/ph/8-1.json','ph|7|1':'media/ph/8-2.json','ph|7|2':'media/ph/8-3.json','ph|7|3':'media/ph/8-4.json','ph|3|0':'media/ph/4-1.json','ph|3|1':'media/ph/4-2.json','ph|3|2':'media/ph/4-3.json','ph|3|3':'media/ph/4-4.json'};
var INDEX=window.MEDIA_INDEX;
var cur=null, box=null;
function key(){
  try{ if(st&&st.sec==='u'&&st.s) return st.s+'|'+st.i+'|'+st.l; }catch(e){}
  return null;
}
function esc(s){ return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
function build(d){
  var w=document.createElement('section');
  w.className='med'; w.setAttribute('data-med',d.lesson);
  var items=(d.items||[]).concat(d.videos||[]).filter(function(x){return x&&x.src;});
  if(!items.length) return null;
  var nImg=0,nVid=0; items.forEach(function(it){ if(it.type==='image') nImg++; else if(it.type==='video') nVid++; });
  var head=(nImg&&nVid)?'صور وفيديو':(nVid?'فيديو':'صور');
  var h='<div class="med-h">'+head+'</div><div class="med-g">';
  items.forEach(function(it){
    if(it.type==='image'){
      h+='<figure class="med-f"><img loading="lazy" src="'+esc(it.src)+'" alt="'+esc(it.caption)+'"><figcaption>'+esc(it.caption)+'</figcaption></figure>';
    }else if(it.type==='video'){
      h+='<figure class="med-f med-v"><video controls playsinline preload="metadata" src="'+esc(it.src)+'"></video><figcaption>'+esc(it.caption)+'</figcaption></figure>';
    }
  });
  var labels=items.map(function(it){return it.label||'';}).filter(Boolean).join(' · ');
  h+='</div><button class="med-src" type="button">مصادر الصور'+(labels?' — '+esc(labels):'')+'</button><div class="med-l" hidden><ul>';
  items.forEach(function(it){
    var c=it.credit||{};
    h+='<li><b>'+esc(c.file||'')+'</b> — '+esc(c.author||'')+' — '+esc(c.license||'')+
       ' · <a href="'+esc(c.page||'')+'" target="_blank" rel="noopener">صفحة الملف</a> · <a href="'+esc(c.license_url||'')+'" target="_blank" rel="noopener">نص الترخيص</a></li>';
  });
  h+='</ul></div>';
  w.innerHTML=h;
  var b=w.querySelector('.med-src'), l=w.querySelector('.med-l');
  b.onclick=function(){ l.hidden=!l.hidden; b.classList.toggle('on',!l.hidden); };
  return w;
}
function clear(){ if(box&&box.parentNode){ box.parentNode.removeChild(box); } box=null; cur=null; }
function tick(){
  var k=key();
  if(!k){ clear(); return; }
  if(k===cur&&box&&box.parentNode) return;
  clear(); cur=k;
  var src=INDEX[k]; if(!src) return;
  fetch(src,{cache:'force-cache'}).then(function(r){ return r.ok?r.json():null; }).then(function(d){
    if(!d||key()!==k) return;
    var main=document.getElementById('main'); if(!main) return;
    box=build(d); if(!box) return;
    var anchor=main.querySelector('.v2files');
    if(anchor&&anchor.parentNode) anchor.parentNode.insertBefore(box,anchor.nextSibling);
    else main.appendChild(box);
  }).catch(function(){});
}
setInterval(tick,700);
document.addEventListener('DOMContentLoaded',tick);
})();
