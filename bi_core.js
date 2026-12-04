// Biology helpers: deterministic option shuffle so the correct answer is not always first. Stable per question text.
(function(){function h(s){let x=7;for(const c of s)x=(x*31+c.charCodeAt(0))>>>0;return x}
function perm(q,o,a,ox){const n=o.length,r=h(q)%n,idx=[...Array(n).keys()].map(i=>(i+r)%n);const o2=idx.map(i=>o[i]);return{o:o2,a:idx.indexOf(a),ox:ox?idx.map(i=>ox[i]):null}}
window.BQ=function(lv,q,o,a,ox,why){const p=perm(q,o,a,ox);return{lv,q,o:p.o,a:p.a,ox:p.ox,why}};
window.BP=function(x){const p=perm(x.q,x.o,x.a,null);return{q:x.q,o:p.o,a:p.a}};
window.BFIX=function(u){u.lessons.forEach(L=>{L.q=(L.q||[]).map(x=>BP(x))})}})();
window.BSRC=null;
window.BL=function(uid,title,outcomes,L){const B=window.SUBJ_BI;let u=B.units.find(x=>x.id==uid);if(!u){u={id:uid,t:title,term:0,outcomes:outcomes,lessons:[]};B.units.push(u)}L.src=window.BSRC;L.q=(L.q||[]).map(BP);u.lessons.push(L)};

