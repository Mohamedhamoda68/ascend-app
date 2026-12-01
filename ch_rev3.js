// Chemistry ch.3 chapter review sheet: appended as a review lesson at the end of unit c3.
// Facts follow the curriculum content already in the lessons; wording and examples are app-made.
(function(){
const B=window.SUBJ_CH;if(!B||!B.units)return;
const U=B.units.find(u=>u.id==='c3');if(!U||!U.lessons||U.lessons.length<6)return;
if(U.lessons.some(l=>l.rev))return;
const box=(k,t,h)=>`<div class="nbs-box ${k}"><b class="t">${t}</b>${h}</div>`;
const tbl=(h,rows)=>`<div class="nbs-tbl"><table><tr>${h.map(x=>`<th>${x}</th>`).join('')}</tr>${rows.map(r=>`<tr>${r.map((x,i)=>i?`<td>${x}</td>`:`<td><b>${x}</b></td>`).join('')}</tr>`).join('')}</table></div>`;
const iso=h=>h.split(/(<[^>]+>)/).map(x=>x[0]=='<'?x:x.replace(/[A-Za-z0-9_₀-ₜ⁰-⁹⁻⁺·.,\/×=+−√() ]+/g,m=>m.trim()?'<span style="direction:ltr;unicode-bidi:isolate;display:inline-block">'+m+'</span>':m)).join('');
const laws=a=>`<div class="nbs-laws">${a.map((l,i)=>`<div class="nbs-law"><div class="lh"><i>${i+1}</i>القانون ${i+1}</div><div style="unicode-bidi:plaintext;text-align:start">${l}</div></div>`).join('')}</div>`;
const L=[];
L.push(box('b','خريطة الباب في سطور',
 '<ul style="margin:6px 0;padding-inline-start:20px">'+
 '<li><b>3-1:</b> التفاعلات التامة تسير في اتجاه واحد (ناتج غاز أو راسب)، والانعكاسية تصل إلى اتزان ديناميكي تتساوى فيه سرعتا الاتجاهين.</li>'+
 '<li><b>3-2:</b> ستة عوامل للسرعة: الطبيعة، التركيز، الحرارة، الضغط، الحفاز، الضوء. وثلاثة لموضع الاتزان: التركيز، الضغط، الحرارة. وواحد لقيمة الثابت: الحرارة.</li>'+
 '<li><b>3-3:</b> قانون فعل الكتلة وثابت الاتزان، ثم قاعدة لوشاتليه في إزاحة الاتزان.</li>'+
 '<li><b>3-4:</b> الإلكتروليتات الضعيفة والاتزان الأيوني وقانون أوستفالد وتأثير الأيون المشترك.</li>'+
 '<li><b>3-5:</b> تأين الماء والحاصل الأيوني، ثم الرقم الهيدروجيني والهيدروكسيدي وسلم الحموضة.</li>'+
 '<li><b>3-6:</b> الأملاح شحيحة الذوبان وحاصل الإذابة وحساب الذائبية في الاتجاهين.</li></ul>'));
L.push(box('g','القوانين التي يُسأل عنها في الباب',
'<div class="nbs-laws">' + "<div class=\"nbs-law\"><div class=\"lh\"><i>1</i>ثابت الاتزان بدلالة التراكيز</div><div dir=\"ltr\" style=\"font-family:ui-monospace,monospace;background:rgba(39,200,240,.10);border-radius:8px;padding:6px 8px;margin:4px 0;text-align:left;font-size:14px;line-height:1.6\">Kc = [النواتج]^معاملاتها ÷ [المتفاعلات]^معاملاتها</div><div style=\"unicode-bidi:plaintext;text-align:start;opacity:.9\">المواد الصلبة والماء النقي لا تدخل في التعبير.</div></div><div class=\"nbs-law\"><div class=\"lh\"><i>2</i>ثابت الاتزان بدلالة الضغوط</div><div dir=\"ltr\" style=\"font-family:ui-monospace,monospace;background:rgba(39,200,240,.10);border-radius:8px;padding:6px 8px;margin:4px 0;text-align:left;font-size:14px;line-height:1.6\">Kp = P(النواتج)^معاملاتها ÷ P(المتفاعلات)^معاملاتها</div><div style=\"unicode-bidi:plaintext;text-align:start;opacity:.9\">يستخدم عندما تكون المواد غازية، وكل ضغط جزئي بأس معامله.</div></div><div class=\"nbs-law\"><div class=\"lh\"><i>3</i>درجة التأين</div><div dir=\"ltr\" style=\"font-family:ui-monospace,monospace;background:rgba(39,200,240,.10);border-radius:8px;padding:6px 8px;margin:4px 0;text-align:left;font-size:14px;line-height:1.6\">α = عدد المولات المتأينة ÷ عدد المولات قبل التأين</div><div style=\"unicode-bidi:plaintext;text-align:start;opacity:.9\">والنسبة المئوية = α × 100.</div></div><div class=\"nbs-law\"><div class=\"lh\"><i>4</i>قانون أوستفالد للصيغة المبسطة</div><div dir=\"ltr\" style=\"font-family:ui-monospace,monospace;background:rgba(39,200,240,.10);border-radius:8px;padding:6px 8px;margin:4px 0;text-align:left;font-size:14px;line-height:1.6\">Ka = α² × Ca</div><div style=\"unicode-bidi:plaintext;text-align:start;opacity:.9\">تستخدم عندما تكون α أقل من 5%، ومنها α = √(Ka ÷ Ca) وCa = Ka ÷ α².</div></div><div class=\"nbs-law\"><div class=\"lh\"><i>5</i>قانون أوستفالد للصيغة الكاملة</div><div dir=\"ltr\" style=\"font-family:ui-monospace,monospace;background:rgba(39,200,240,.10);border-radius:8px;padding:6px 8px;margin:4px 0;text-align:left;font-size:14px;line-height:1.6\">Ka = α² × Ca ÷ (1 − α)</div><div style=\"unicode-bidi:plaintext;text-align:start;opacity:.9\">تستخدم عندما تكون α أكبر من 5%، فلا يصح إهمال α في المقام.</div></div><div class=\"nbs-law\"><div class=\"lh\"><i>6</i>تركيز أيون الهيدروجين في حمض ضعيف</div><div dir=\"ltr\" style=\"font-family:ui-monospace,monospace;background:rgba(39,200,240,.10);border-radius:8px;padding:6px 8px;margin:4px 0;text-align:left;font-size:14px;line-height:1.6\">[H₃O⁺] = α × Ca</div><div style=\"unicode-bidi:plaintext;text-align:start;opacity:.9\">وللحمض القوي يضرب التركيز في عدد ذرات الهيدروجين. وللقاعدة [OH⁻] = α × Cb، ويضرب في عدد ذرات الهيدروكسيل إذا كانت قوية.</div></div><div class=\"nbs-law\"><div class=\"lh\"><i>7</i>تركيز الأيون في إلكتروليت ضعيف</div><div dir=\"ltr\" style=\"font-family:ui-monospace,monospace;background:rgba(39,200,240,.10);border-radius:8px;padding:6px 8px;margin:4px 0;text-align:left;font-size:14px;line-height:1.6\">[H₃O⁺] = √(Ca × Ka) و[OH⁻] = √(Cb × Kb)</div><div style=\"unicode-bidi:plaintext;text-align:start;opacity:.9\">صيغة مختصرة تصلح للحمض أو القاعدة الضعيفة مباشرة من التركيز والثابت.</div></div><div class=\"nbs-law\"><div class=\"lh\"><i>8</i>الحاصل الأيوني للماء</div><div dir=\"ltr\" style=\"font-family:ui-monospace,monospace;background:rgba(39,200,240,.10);border-radius:8px;padding:6px 8px;margin:4px 0;text-align:left;font-size:14px;line-height:1.6\">Kw = [H₃O⁺] × [OH⁻] = 10⁻¹⁴</div><div style=\"unicode-bidi:plaintext;text-align:start;opacity:.9\">عند 25 درجة مئوية، وKw = Ka × Kb، وتتغير Kw بتغير درجة الحرارة فقط.</div></div><div class=\"nbs-law\"><div class=\"lh\"><i>9</i>الرقم الهيدروجيني والهيدروكسيدي</div><div dir=\"ltr\" style=\"font-family:ui-monospace,monospace;background:rgba(39,200,240,.10);border-radius:8px;padding:6px 8px;margin:4px 0;text-align:left;font-size:14px;line-height:1.6\">pH = −log[H₃O⁺] وpOH = −log[OH⁻]</div><div style=\"unicode-bidi:plaintext;text-align:start;opacity:.9\">والعكس: [H₃O⁺] = 10^(−pH) و[OH⁻] = 10^(−pOH).</div></div><div class=\"nbs-law\"><div class=\"lh\"><i>10</i>العلاقة بين الرقمين</div><div dir=\"ltr\" style=\"font-family:ui-monospace,monospace;background:rgba(39,200,240,.10);border-radius:8px;padding:6px 8px;margin:4px 0;text-align:left;font-size:14px;line-height:1.6\">pH + pOH = 14</div><div style=\"unicode-bidi:plaintext;text-align:start;opacity:.9\">عند 25 درجة مئوية فقط، لأن المجموع يتبع Kw.</div></div><div class=\"nbs-law\"><div class=\"lh\"><i>11</i>حاصل الإذابة</div><div dir=\"ltr\" style=\"font-family:ui-monospace,monospace;background:rgba(39,200,240,.10);border-radius:8px;padding:6px 8px;margin:4px 0;text-align:left;font-size:14px;line-height:1.6\">Ksp = [الأيون الموجب]^عدده × [الأيون السالب]^عدده</div><div style=\"unicode-bidi:plaintext;text-align:start;opacity:.9\">في محلول مشبع، والملح الصلب لا يظهر في التعبير.</div></div><div class=\"nbs-law\"><div class=\"lh\"><i>12</i>الذائبية وحاصل الإذابة</div><div dir=\"ltr\" style=\"font-family:ui-monospace,monospace;background:rgba(39,200,240,.10);border-radius:8px;padding:6px 8px;margin:4px 0;text-align:left;font-size:14px;line-height:1.6\">MX: Ksp = S² و MX₂ أو M₂X: Ksp = 4S³</div><div style=\"unicode-bidi:plaintext;text-align:start;opacity:.9\">حيث S هي ذائبية الملح بالمول لكل لتر.</div></div><div class=\"nbs-law\"><div class=\"lh\"><i>13</i>خلط حجمين متساويين</div><div dir=\"ltr\" style=\"font-family:ui-monospace,monospace;background:rgba(39,200,240,.10);border-radius:8px;padding:6px 8px;margin:4px 0;text-align:left;font-size:14px;line-height:1.6\">[H₃O⁺] = (10^(−pH₁) + 10^(−pH₂)) ÷ 2</div><div style=\"unicode-bidi:plaintext;text-align:start;opacity:.9\">وللقلويات نفس الشيء على pOH ثم pH = 14 − pOH.</div></div><div class=\"nbs-law\"><div class=\"lh\"><i>14</i>خلط حمض قوي مع قلوي قوي</div><div dir=\"ltr\" style=\"font-family:ui-monospace,monospace;background:rgba(39,200,240,.10);border-radius:8px;padding:6px 8px;margin:4px 0;text-align:left;font-size:14px;line-height:1.6\">قارن Ma·Va·na مع Mb·Vb·nb</div><div style=\"unicode-bidi:plaintext;text-align:start;opacity:.9\">ثم اقسم الباقي على مجموع الحجمين، واحسب pH أو pOH حسب الزيادة.</div></div>" + '</div>'));

L.push(box('y','مقارنات سريعة',
 tbl(['المقارنة','الحالة أو القيمة'],[
  ['تفاعل تام','يسير في اتجاه واحد، ناتجه غاز أو راسب أو إلكتروليت ضعيف'],
  ['تفاعل انعكاسي','يسير في الاتجاهين ويصل إلى اتزان'],
  ['عوامل سرعة التفاعل','الطبيعة، التركيز، الحرارة، الضغط، الحفاز، الضوء'],
  ['عوامل موضع الاتزان','التركيز، الضغط، درجة الحرارة'],
  ['ما يغيّر قيمة K','درجة الحرارة فقط'],
  ['إلكتروليت قوي','يتأين تأينًا تامًا، سهم في اتجاه واحد'],
  ['إلكتروليت ضعيف','يتأين جزئيًا، اتزان أيوني، ويزيد تأينه بالتخفيف'],
  ['محلول حمضي','pH أقل من 7 وpOH أكبر من 7'],
  ['محلول متعادل','pH يساوي 7 وpOH يساوي 7'],
  ['محلول قاعدي','pH أكبر من 7 وpOH أقل من 7'],
  ['نسبة تفكك أقل من 5%','نستخدم Ka = α² × Ca'],
  ['نسبة تفكك أكبر من 5%','نستخدم Ka = α² × Ca ÷ (1 − α)']
 ])));
L.push(box('r','أخطاء شائعة تقع في الامتحان',
 '<ol style="margin:6px 0;padding-inline-start:20px">'+
 '<li>اعتبار أن تغيّر التركيز أو الضغط يغيّر <b>قيمة</b> ثابت الاتزان. القيمة تتغير بالحرارة فقط.</li>'+
 '<li>إدخال المادة الصلبة أو الماء النقي في تعبير Kc أو Ksp. لا تدخل لأن تركيزها ثابت.</li>'+
 '<li>اعتبار الرقم الهيدروجيني مقياسًا لقوة الحمض. هو مقياس لتركيز أيون الهيدروجين، وقوة الحمض يحددها ثابت التأين ودرجة التأين.</li>'+
 '<li>استخدام pH + pOH = 14 عند درجة حرارة غير 25°C. المجموع يتبع Kw، وKw تتغير بالحرارة.</li>'+
 '<li>نسيان أُس الأيون في تعبير Ksp، مثل Br⁻ في بروميد الرصاص أسه 2.</li>'+
 '<li>إهمال α في المقام عندما تكون نسبة التفكك أكبر من 5%.</li></ol>'));
L.push(box('g','تعليلات جاهزة',
 '<ul style="margin:6px 0;padding-inline-start:20px">'+
 '<li><b>لماذا ضغط البخار يعتمد على درجة الحرارة فقط؟</b> لأن كمية السائل لا تغيّر عدد الجزيئات القادرة على الفرار من السطح عند درجة حرارة معينة.</li>'+
 '<li><b>لماذا لا يؤثر الحفاز في موضع الاتزان؟</b> لأنه يقلل طاقة التنشيط ويزيد سرعة الاتجاهين بالمقدار نفسه.</li>'+
 '<li><b>لماذا يزيد تخفيف الحمض الضعيف درجة تأينه؟</b> لأن التخفيف يقلل التركيز، فيسير الاتزان في اتجاه التأين، لكن تركيز أيون الهيدروجين يقل.</li>'+
 '<li><b>لماذا محلول كربونات الصوديوم قلوي التأثير؟</b> لأن أيون الكربونات يتميّأ مع الماء ويكوّن أيونات هيدروكسيد.</li>'+
 '<li><b>لماذا لا يتكوّن حمض الهيدروكلوريك وهيدروكسيد الصوديوم عند إذابة ملح الطعام؟</b> لأن الملح مشتق من حمض قوي وقاعدة قوية، فلا يتميؤ.</li></ul>'));
L.push(box('g','مسائل محلولة من الملازم',
'<div class="nbs-tbl"><table><tr><th>المسألة</th><th>الحل</th></tr><tr><td><b>Kc لتفاعل H₂ + I₂ ⇌ 2HI بتراكيز 0.221 و0.221 و1.563</b></td><td dir="ltr" style="text-align:left;font-family:ui-monospace,monospace">Kc = (1.563)² ÷ (0.221 × 0.221) = 50</td></tr><tr><td><b>Kc لتفاعل N₂ + O₂ ⇌ 2NO بتراكيز 0.01 و0.1 و0.02</b></td><td dir="ltr" style="text-align:left;font-family:ui-monospace,monospace">Kc = (0.02)² ÷ (0.01 × 0.1) = 4</td></tr><tr><td><b>H₂ + I₂ ⇌ 2HI وعند الاتزان [HI] = 1.6 و[H₂] = [I₂] = 0.2</b></td><td dir="ltr" style="text-align:left;font-family:ui-monospace,monospace">Kc = (1.6)² ÷ (0.2 × 0.2) = 64</td></tr><tr><td><b>تفكك N₂O₄: ابتدائي 0.125 مولر، وعند الاتزان 0.075</b></td><td dir="ltr" style="text-align:left;font-family:ui-monospace,monospace">x = 0.05 و[NO₂] = 0.1، وKc = (0.1)² ÷ 0.075 ≈ 0.13</td></tr><tr><td><b>مقارنة حاصل التركيز Qc بثابت الاتزان Kc</b></td><td dir="ltr" style="text-align:left;font-family:ui-monospace,monospace">Qc أصغر من Kc: يسير في الاتجاه الطردي. أكبر: يرجع. متساوٍ: النظام متزن</td></tr><tr><td><b>خلط حجمين متساويين، pH أحدهما 8 والآخر 12</b></td><td dir="ltr" style="text-align:left;font-family:ui-monospace,monospace">pOH للخليط = −لو((10⁻⁶ + 10⁻²) ÷ 2) = 2.3، وpH = 11.7</td></tr><tr><td><b>حمض الهيدروسيانيك نسبة تأينه 1% وKa = 7.2×10⁻¹⁰</b></td><td dir="ltr" style="text-align:left;font-family:ui-monospace,monospace">Ca = Ka ÷ α² = 7.2×10⁻¹⁰ ÷ (0.01)² = 7.2×10⁻⁶ مولر</td></tr><tr><td><b>ثابت الاتزان لتفاعل FeCl₃ مع الماء</b></td><td dir="ltr" style="text-align:left;font-family:ui-monospace,monospace">FeCl₃ صلب فلا يدخل، ويُكتب Kc بمقام [Cl⁻]³</td></tr></table></div>'
+ '<div style="margin-top:8px;opacity:.85">اختيار من ملازم المراجعة، والحسابات أعيدت للتأكد منها.</div>'));

const qb=[
 ['الاتزان الكيميائي نظام:',['ديناميكي تستمر فيه التفاعلات في الاتجاهين','ساكن تمامًا','يحدث في التفاعلات التامة','يعني تساوي التراكيز'],0,'السرعة متساوية والتفاعل مستمر، والتراكيز ثابتة لا متساوية.'],
 ['أي مما يأتي لا يغيّر موضع الاتزان؟',['إضافة حفاز','زيادة التركيز','تغيير الضغط في نظام غازي','تغيير درجة الحرارة'],0,'الحفاز يسرّع الاتجاهين بالتساوي دون إزاحة.'],
 ['قيمة Kc صغيرة جدًا تدل على أن:',['التفاعل لا يسير جيدًا نحو النواتج','التفاعل تام','النواتج أكثر من المتفاعلات','الحفاز ضعيف'],0,'البسط أقل من المقام بكثير، فالعكسي هو الفعّال.'],
 ['محلول [OH⁻] = 10⁻³ M عند 25°C فيه pH =',['11','3','7','14'],0,'pOH = 3، وpH = 14 − 3 = 11.'],
 ['محلول حمض الهيدروكلوريك تركيزه 0.01 M فيه pH =',['2','1','12','7'],0,'حمض قوي أحادي، فـ [H⁺] = 10⁻² وpH = 2.'],
 ['Ksp لملح صيغته MX₂ وذائبيته S يساوي:',['4S³','S²','2S³','S³'],0,'[M²⁺] = S و[X⁻] = 2S، فالكسب = S × (2S)² = 4S³.'],
 ['زيادة التخفيف على حمض ضعيف تؤدي إلى:',['زيادة درجة التأين ونقصان تركيز أيون الهيدروجين','زيادة درجة التأين وزيادة تركيز أيون الهيدروجين','نقصان درجة التأين','تغيّر قيمة Ka'],0,'القانون Ka = α²C: بنقص C تزيد α، لكن التركيز الكلي يقل.'],
 ['إضافة أيون مشترك لمحلول إلكتروليت ضعيف:',['تقلل درجة التأين','تزيد درجة التأين','لا تؤثر','تغيّر Ka'],0,'زيادة الأيون المشترك تزيح الاتزان نحو الجزيئات غير المتأينة.'],
 ['المحلول المشبع لملح شحيح الذوبان:',['اتزان بين الملح الصلب وأيوناته في المحلول','محلول لا يحتوي أيونات','محلول فوق التشبع','لا يخضع لقانون فعل الكتلة'],0,'اتزان ديناميكي، وتركيزاته تحقق Ksp.'],
 ['حاصل الإذابة يتناسب مع سرعة الترسيب:',['عكسيًا','طرديًا','لا علاقة بينهما','طرديًا في الحالة الصلبة فقط'],0,'كلما قل Ksp قلّت الذائبية وترسّب الملح أسرع.']
].map(([q,o,a,why])=>({q,o,a,why,ox:null}));
U.lessons.push({rev:1,t:'3-7 مراجعة الباب الثالث (ملخص وقوانين وأسئلة)',src:null,
 long:L,sum:['الاتزان ديناميكي، والثابت يتغير بالحرارة فقط.','القوانين: Kc وKp وKw وpH وKa وKsp.','الأخطاء الشائعة: الصلب لا يدخل، والأس في Ksp، والرقم ليس مقياس قوة الحمض.'],q:qb});
})();
