// Curriculum restructure (runs after all content + fixes load, before app.js).
// 1) freezes every question's original ID and every lesson's original location, 2) reorders units/lessons, 3) migrates saved progress once.
(function(){
const SUBS={ph:window.SUBJ_PH,ar:window.SUBJ_AR};
const strip=s=>String(s).replace(/<[^>]+>/g,'');
const OLD={}; // sid -> array of units (original) for id freeze
Object.keys(SUBS).forEach(sid=>{const S=SUBS[sid];if(!S||!S.units)return;
 S.units.forEach((u,ui)=>u.lessons.forEach((L,li)=>{L._k=[sid,'u',ui,li];
  (L.q||[]).forEach((q,i)=>{if(!q._id)q._id=sid+'|'+u.t+'|'+i+'|'+String(q.q||'').slice(0,20)});
  (L.qb||[]).forEach((q,i)=>{if(!q._id)q._id=sid+'|'+u.t+'|qb|'+i+'|'+String(q.q||'').slice(0,20)})}))});
// ---------- Physics: current intensity and all its laws first ----------
(function(){const S=SUBS.ph;if(!S||!S.units||!S.units[0])return;const u=S.units[0],old=u.lessons[0];
 if(!old||!/المقاومة وقانون أوم/.test(old.t)||old._split)return;
 const mv=[0,4,7,8,9,10,11,12,13,14,15,16,17,18],ei=[45,47,48,49,44,50,51,56,52];
 const nw={t:'1-1 شدة التيار الكهربي وقوانينها',src:old.src,
  long:[old.long[1]].concat(ei.map(i=>old.ext[i])),
  sum:['I = Q ÷ t (A = C/s): معدل مرور الشحنة عبر مقطع الموصل، وQ = I t.','Q = N e حيث e = 1.6×10⁻¹⁹ C، ومنه 1 C = 6.25×10¹⁸ إلكترونًا، وN = I t ÷ e.','التيار الاصطلاحي من القطب الموجب إلى السالب خارج المصدر، وهو عكس حركة الإلكترونات.','I = n e v A: عند ثبات I إذا زادت مساحة المقطع قلت سرعة الانجراف.'],
  qb:mv.map(i=>old.qb[i]),q:[],_k:null};
 // remove moved material from the old lesson (kept as the resistance and Ohm lesson)
 old.qb=old.qb.filter((_,i)=>!mv.includes(i));
 old.ext=old.ext.filter((_,i)=>!ei.includes(i));
 old.long=old.long.map((p,i)=>i==1?'':p);
 old._split=1;old.full=old.full;
 u.lessons.unshift(nw);
 // renumber chapter-1 titles 1-1.. -> 1-2..
 u.lessons.forEach((L,j)=>{if(j>0)L.t=L.t.replace(/^1-(\d+)/,(m,n)=>'1-'+(+n+1))});
 u.lessons[1].t=u.lessons[1].t.replace(/^1-\d+/,'1-2');
})();
// ---------- Arabic: see ar_struct.js (adds window.AR_STRUCT_APPLY) ----------
if(window.AR_STRUCT_APPLY)try{window.AR_STRUCT_APPLY(SUBS.ar)}catch(e){console.error(e)}
// ---------- one-time migration of saved progress ----------
const VER=1,SK='nib_struct';let cur=0;try{cur=+localStorage.getItem(SK)||0}catch(e){}
if(cur<VER){try{
 const map={};Object.keys(SUBS).forEach(sid=>{const S=SUBS[sid];if(!S||!S.units)return;S.units.forEach((u,ui)=>u.lessons.forEach((L,li)=>{if(L._k)map[L._k.join('|')]=[sid,'u',ui,li].join('|')}))});
 const KRX=/^(ph|ar)\|u\|\d+\|\d+$/;
 const mk=k=>map[k]||'old|'+k;
 const walk=v=>{if(Array.isArray(v))return v.map(walk);if(v&&typeof v=='object'){
   const ks=Object.keys(v);
   if(ks.length&&ks.every(k=>KRX.test(k))){const o={};ks.forEach(k=>{o[mk(k)]=walk(v[k])});return o}
   const o={};ks.forEach(k=>{o[k]=walk(v[k])});
   const sid=o.s||o.sid,i=('i' in o)?'i':'ui',l=('l' in o)?'l':'li';
   if((sid=='ph'||sid=='ar')&&o.sec=='u'&&typeof o[i]=='number'&&typeof o[l]=='number'){const nk=map[[sid,'u',o[i],o[l]].join('|')];if(nk){const p=nk.split('|');o[i]=+p[2];o[l]=+p[3]}}
   return o}return v};
 ['mh27','nib_tools','nib_sched'].forEach(k=>{const raw=localStorage.getItem(k);if(!raw)return;try{localStorage.setItem(k,JSON.stringify(walk(JSON.parse(raw))))}catch(e){}});
 localStorage.setItem(SK,String(VER));
}catch(e){console.error('migration',e)}}
})();

