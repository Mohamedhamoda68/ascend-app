// Arabic units 10-16: numbered key-point boxes at the top, built from each lesson's own summary points (no new facts).
(function(){
const B=window.SUBJ_AR;if(!B||B.units.length<16)return;
const P=window.NBS_PACK=window.NBS_PACK||{};
const esc=s=>String(s);
for(let u=9;u<16;u++){const lessons=B.units[u].lessons;lessons.forEach((L,j)=>{
 const key='ar_c'+(u+1)+'l'+(j+1);if(P[key]||!L.sum||!L.sum.length)return;
 const rows=L.sum.map((s,i)=>{s=esc(s);const k=s.indexOf(':');let h,b;
  if(k>0&&k<40){h=s.slice(0,k);b=s.slice(k+1).trim();}else{h='نقطة '+(i+1);b=s;}
  return `<div class="nbs-law"><div class="lh"><i>${i+1}</i>${h}</div><div class="lb">${b||s}</div></div>`;}).join('');
 P[key]={top:`<div class="nbs-laws">${rows}</div>`,after:{}};
});}
})();

