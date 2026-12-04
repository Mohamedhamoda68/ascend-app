// Per-option explanation overrides. FIX(question text, {optionIndex:'explanation'}); ids and answers are untouched.
(function(){const M=window.__FIXES=window.__FIXES||[];window.FIX=function(q,o){M.push([q,o])};
window.applyFixes=function(){const idx={};const each=L=>{['q','qb'].forEach(k=>(L[k]||[]).forEach(x=>{(idx[x.q]=idx[x.q]||[]).push(x)}))};
(window.ALL_SUBJ?ALL_SUBJ():[window.SUBJ_PH,window.SUBJ_CH,window.SUBJ_BI,window.SUBJ_AR,window.SUBJ_EN]).filter(Boolean).forEach(S=>{(S.foundation||[]).forEach(each);(S.units||[]).forEach(u=>u.lessons.forEach(each))});
M.forEach(([q,o])=>(idx[q]||Object.keys(idx).filter(k=>k.indexOf(q)===0).reduce((a,k)=>a.concat(idx[k]),[])).forEach(x=>{if(!Array.isArray(x.ox))return;Object.keys(o).forEach(i=>{if(+i!==x.a)x.ox[i]=o[i]})}));M.length=0}})();

