// Physics ch.7 rich overlay: laws at top (numbered), tables, flows, model Q&A, new MCQs. Facts are standard curriculum physics; examples are app-made.
(function(){
const B=window.SUBJ_PH;if(!B||!B.units[6])return;const U=B.units[6].lessons;if(U.length<3)return;
const box=(k,t,h)=>`<div class="nbs-box ${k}"><b class="t">${t}</b>${h}</div>`;
const tbl=(h,rows)=>`<div class="nbs-tbl"><table><tr>${h.map(x=>`<th>${x}</th>`).join('')}</tr>${rows.map(r=>`<tr>${r.map((x,i)=>i?`<td>${x}</td>`:`<td><b>${x}</b></td>`).join('')}</tr>`).join('')}</table></div>`;
const flow=a=>`<div class="nbs-flow">${a.map((x,i)=>(i?'<div class="a">▼</div>':'')+`<div class="n">${x}</div>`).join('')}</div>`;
const qa=(q,a)=>`<div class="nbs-qa"><b>س:</b> ${q}<br><b>ج:</b> ${a}</div>`;
const iso=h=>h.split(/(<[^>]+>)/).map(x=>x[0]=='<'?x:x.replace(/[A-Za-zμπΩθ0-9][A-Za-z0-9_μπΩθ₀-ₜ⁰-⁹⁻⁺·.,\/×=+−√() ]*[A-Za-z0-9μπΩθ₀-ₜ⁰-⁹)]|[A-Za-zμπΩθ0-9]/g,m=>'<span style="direction:ltr;unicode-bidi:isolate;display:inline-block">'+m+'</span>')).join('');
const laws0=a=>`<div class="nbs-laws">${a.map((l,i)=>`<div class="nbs-law"><div class="lh"><i>${i+1}</i>القانون ${i+1}: ${l[0]}</div><div class="lf">${l[1]}</div><div class="lb">${l[2]}</div></div>`).join('')}</div>`;
const laws=a=>laws0(a.map(l=>[l[0],l[1],iso(l[2])]));
const P=window.NBS_PACK=window.NBS_PACK||{};
const q=(lv,t,c,w,why,e)=>({lv,q:t,o:[c].concat(w),a:0,why,ox:e});
function apply(i,top,after,qs){const L=U[i];L.qb=(L.qb||[]).concat(qs);P['ph_c7l'+(i+1)]={top,after};}

apply(0,laws([
['طاقة الفوتون المنبعث','E₂ − E₁ = h f','عند الانتقال بين مستويين.'],
['الانبعاث المستحث','فوتون ينتج فوتونا مطابقا','نفس التردد والطور والاتجاه.']
]),{2:[tbl(['','تلقائي','مستحث'],[['السبب','عشوائي','فوتون مستحث'],['الفوتونات','غير متشابهة','متشابهة (مترابطة)']])]},
[q(1,'شرط الفعل الليزري:','انعكاس التعداد',['تعداد طبيعي','درجة حرارة منخفضة','فراغ'],'الأعلى أكثر من الأدنى.',['صحيح.','لا.','لا.','لا.']),
q(2,'خواص الليزر:','أحادي اللون ومترابط ومتوازي',['متعدد الألوان','متفرق','غير مترابط'],'مميزاته.',['صحيح.','لا.','لا.','لا.'])]);
apply(1,laws([
['ليزر هيليوم نيون','λ = 632.8 nm','طاقة الفوتون 1.96 eV تقريبا (1240 ÷ 632.8).'],
['الضخ','إثارة ذرات الهيليوم','تنقل الطاقة إلى النيون بتصادم.']
]),{2:[flow(['تفريغ كهربي','إثارة هيليوم','انتقال لطاقة للنيون','انعكاس التعداد','ليزر أحمر'])]},
[q(1,'لون ليزر هيليوم نيون:','أحمر',['أخضر','أزرق','أصفر'],'632.8 nm.',['صحيح.','لا.','لا.','لا.']),
q(2,'وظيفة المرآتين في الليزر:','تقوية الإشعاع بالانعكاس المتكرر',['تبريد','تغيير اللون','قياس'],'تجويف رنين.',['صحيح.','لا.','لا.','لا.'])]);
apply(2,laws([
['الهولوجرام','تسجيل الطور والسعة','يتكون من تداخل شعاع الجسم مع شعاع مرجعي.'],
['تطبيقات','قطع ولحام وطب واتصالات','قياس مسافات وقراءة أقراص.']
]),{2:[box('tip','فرق','الصورة الفوتوغرافية تسجل الشدة فقط، والهولوجرام يسجل الشدة والطور.')]},
[q(1,'الهولوجرام يسجل:','السعة والطور',['الشدة فقط','اللون فقط','الحرارة'],'تداخل.',['صحيح.','للفوتوغرافية.','لا.','لا.'])]);
})();
