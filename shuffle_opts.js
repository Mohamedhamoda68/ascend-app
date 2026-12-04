// Spreads the correct answer evenly over positions (stable per question). Questions whose options depend on order ("both", "all of the above") keep their order.
(function(){
try{
if(window.__optShuffled||!window.ALL_SUBJ)return;
var pos=/(كلاهما|كلتاهما|كل ما سبق|جميع ما سبق|لا شيء مما|جميع الإجابات|كل الإجابات|الإجابتان|أ و ب|أ، ب|both|all of the above|none of the above)/i;
function h(s){var x=2166136261;for(var i=0;i<s.length;i++){x^=s.charCodeAt(i);x=Math.imul(x,16777619)}return x>>>0}
var S=window.ALL_SUBJ()||[],moved=0,total=0;
S.forEach(function(s){(s.units||[]).forEach(function(u){(u.lessons||[]).forEach(function(L){['q','qb'].forEach(function(k){(L[k]||[]).forEach(function(q){
 if(!q||!q.o||q.o.length<2||typeof q.a!='number'||q._sh)return;q._sh=1;total++;
 if(pos.test(q.o.join(' | '))||pos.test(q.q||''))return;
 var n=q.o.length,target=h(String(q.q||'')+'|'+n)%n;
 if(target===q.a)return;
 var rest=q.o.map(function(_,i){return i}).filter(function(i){return i!==q.a});
 rest.splice(target,0,q.a);var oo=q.o,ox=q.ox;q.o=rest.map(function(i){return oo[i]});
 if(ox&&ox.length==n)q.ox=rest.map(function(i){return ox[i]});
 q.a=target;moved++;
})})})})});
window.__optShuffled={moved:moved,total:total};
}catch(e){console.error('shuffle_opts',e)}
})();

