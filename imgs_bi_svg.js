// Biology/Geology diagrams drawn for the app (schematic, Arabic labels).
(function(){const P=window.NBS_PACK=window.NBS_PACK||{};
const F='font-family="Cairo,Tajawal,Arial,sans-serif"';
const T=(x,y,s,t,o)=>`<text x="${x}" y="${y}" font-size="${s}" text-anchor="${(o&&o.a)||'middle'}" fill="${(o&&o.c)||'#1b2433'}" ${(o&&o.b)?'font-weight="700"':''} ${F}>${t}</text>`;
const L=(x1,y1,x2,y2,c,w)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c||'#556'}" stroke-width="${w||1.5}"/>`;
const A=(x1,y1,x2,y2,c)=>`<defs><marker id="ah${x1}${y1}" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="${c||'#334'}"/></marker></defs><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c||'#334'}" stroke-width="2.5" marker-end="url(#ah${x1}${y1})"/>`;
const svg=(w,h,b)=>`<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;background:#fff;border-radius:12px;display:block" direction="rtl">${b}</svg>`;
const fig=(s,c)=>`<figure class="nbs-ph" style="margin:12px 0">${s}<figcaption>${c}</figcaption></figure>`;

// 1. Thyroid + parathyroid
const thyroid=svg(420,300,
 T(210,26,18,'الغدة الدرقية والغدد الجار درقية',{b:1})+
 `<rect x="190" y="50" width="40" height="230" rx="10" fill="#e8eef7" stroke="#8a9ab5" stroke-width="2"/>`+
 [70,95,120,145,170,195,220,245].map(y=>`<line x1="190" y1="${y}" x2="230" y2="${y}" stroke="#b6c2d6" stroke-width="3"/>`).join('')+
 `<ellipse cx="160" cy="135" rx="38" ry="55" fill="#e07a8f" stroke="#a24059" stroke-width="2"/><ellipse cx="260" cy="135" rx="38" ry="55" fill="#e07a8f" stroke="#a24059" stroke-width="2"/><rect x="190" y="125" width="40" height="22" fill="#e07a8f" stroke="#a24059" stroke-width="2"/>`+
 `<circle cx="168" cy="105" r="6" fill="#3a8f5c"/><circle cx="168" cy="160" r="6" fill="#3a8f5c"/><circle cx="252" cy="105" r="6" fill="#3a8f5c"/><circle cx="252" cy="160" r="6" fill="#3a8f5c"/>`+
 L(122,120,60,90)+T(60,82,13,'فصان جانبيان للدرقية')+
 L(210,136,210,136)+L(210,148,330,215)+T(335,225,13,'البرزخ',{a:'start'})+
 L(172,105,330,70,'#3a8f5c')+T(335,66,13,'الجار درقيات (4 غدد صغيرة خلف الفصين)',{a:'start',c:'#2c6e47'})+
 T(210,292,12,'منظر أمامي مبسط للقصبة الهوائية (رسم توضيحي غير مقيّس)',{c:'#667'}));
// 2. Pituitary
const pit=svg(440,330,
 T(220,24,18,'الغدة النخامية وعلاقتها بالمهاد',{b:1})+
 `<ellipse cx="220" cy="70" rx="70" ry="30" fill="#c9b8f0" stroke="#6a52b8" stroke-width="2"/>`+T(220,75,14,'تحت المهاد (الهيبوثالامس)',{b:1})+
 `<rect x="212" y="98" width="16" height="45" fill="#e6d9ff" stroke="#6a52b8" stroke-width="2"/>`+
 `<ellipse cx="180" cy="170" rx="48" ry="34" fill="#f2a65a" stroke="#b36a1f" stroke-width="2"/><ellipse cx="262" cy="170" rx="34" ry="30" fill="#7fc4e8" stroke="#2f7fa8" stroke-width="2"/>`+
 T(180,175,14,'الفص الأمامي',{b:1})+T(262,175,13,'الخلفي',{b:1})+
 L(135,190,70,250,'#b36a1f')+T(70,262,12,'GH: النمو',{c:'#8a4f10'})+T(70,278,12,'TSH: منبهة للدرقية',{c:'#8a4f10'})+T(70,294,12,'ACTH: منبهة للكظرية',{c:'#8a4f10'})+T(70,310,12,'FSH / LH / برولاكتين',{c:'#8a4f10'})+
 L(275,198,350,250,'#2f7fa8')+T(350,262,12,'أوكسيتوسين',{c:'#1f6485'})+T(350,278,12,'ADH: مضاد إدرار البول',{c:'#1f6485'})+T(350,294,11,'(يُخزَّنان ويُفرَزان من الفص الخلفي)',{c:'#1f6485'}));
// 3. Menstrual cycle
const cyc=(()=>{const x=d=>40+d*13;let g='';
 g+=T(220,24,18,'دورة الطمث (28 يومًا): رسم توضيحي',{b:1});
 [['#f4c1c1',1,5,'الطمث'],['#fbe3b5',6,13,'مرحلة الحويصلة'],['#cfe8c8',14,14,'الإباضة'],['#d6d0f0',15,28,'المرحلة الأصفرية']].forEach(p=>{g+=`<rect x="${x(p[1]-1)}" y="40" width="${(p[2]-p[1]+1)*13}" height="38" fill="${p[0]}" stroke="#889"/>`+(p[2]==p[1]?T(x(p[1]-1)+6.5,94,11,p[3]+' ▲',{b:1,c:'#2c6e47'}):T(x(p[1]-1)+(p[2]-p[1]+1)*6.5,64,12,p[3],{b:1}));});
 g+=L(40,250,410,250,'#334',2)+L(40,100,40,250,'#334',2);
 g+=`<path d="M40,235 C100,230 140,200 180,130 C190,115 195,115 200,135 C215,190 260,215 300,205 C330,200 350,225 400,235" fill="none" stroke="#d9534f" stroke-width="3"/>`;
 g+=`<path d="M40,240 C150,240 190,238 205,232 C240,150 270,118 300,130 C340,150 370,215 400,240" fill="none" stroke="#2b7bb9" stroke-width="3"/>`;
 g+=`<circle cx="${x(13)+6}" cy="116" r="0"/>`+T(120,120,13,'الإستروجين',{c:'#b83b37',b:1})+T(330,112,13,'البروجسترون',{c:'#1e5f91',b:1});
 g+=T(225,272,12,'أيام الدورة (من 1 إلى 28)',{c:'#445'})+`<text transform="translate(20,175) rotate(-90)" font-size="12" text-anchor="middle" fill="#445" ${F}>مستوى الهرمون</text>`;
 g+=T(220,292,11,'الإباضة قرب منتصف الدورة (اليوم 14 تقريبًا). الأرقام تقريبية وتختلف من امرأة لأخرى.',{c:'#667'});
 return svg(450,300,g);})();
// 4. Sarcomere
const sarc=(()=>{let g=T(220,24,18,'القطعة العضلية (Sarcomere)',{b:1});
 const row=(y,zl,zr,ml,mr,lab)=>{let s=T(220,y-34,13,lab,{b:1});
  s+=`<rect x="${zl}" y="${y-22}" width="3" height="44" fill="#333"/><rect x="${zr}" y="${y-22}" width="3" height="44" fill="#333"/>`;
  [-14,-4,6,16].forEach(o=>{s+=L(zl+3,y+o,ml+ (mr-ml)*0.3,y+o,'#d9534f',3)+L(zr,y+o,mr-(mr-ml)*0.3,y+o,'#d9534f',3);});
  [-9,1,11].forEach(o=>{s+=L(ml,y+o,mr,y+o,'#2b7bb9',7);});
  return s;};
 g+=row(100,60,380,125,315,'ارتخاء العضلة');
 g+=row(210,110,330,125,315,'انقباض العضلة (يقصر الطول)');
 g+=T(60,145,12,'خط Z',{c:'#333'})+T(380,145,12,'خط Z',{c:'#333'})+T(220,145,12,'ميوسين (سميك)',{c:'#1e5f91',b:1});
 g+=T(100,262,12,'أكتين (رفيع)',{c:'#b83b37',b:1})+T(330,262,12,'الخيوط تنزلق ولا يتغير طولها',{c:'#445'});
 return svg(440,285,g);})();
// 5. Antibody
const ab=svg(420,330,
 T(210,24,18,'تركيب الجسم المضاد (Y)',{b:1})+
 `<rect x="196" y="170" width="28" height="100" rx="6" fill="#7fc4e8" stroke="#2f7fa8" stroke-width="2"/>`+
 `<path d="M196,172 L120,80 L146,64 L210,150 Z" fill="#7fc4e8" stroke="#2f7fa8" stroke-width="2"/><path d="M224,172 L300,80 L274,64 L210,150 Z" fill="#7fc4e8" stroke="#2f7fa8" stroke-width="2"/>`+
 `<path d="M120,80 L146,64 L158,84 L134,100 Z" fill="#f2a65a" stroke="#b36a1f" stroke-width="2"/><path d="M300,80 L274,64 L262,84 L286,100 Z" fill="#f2a65a" stroke="#b36a1f" stroke-width="2"/>`+
 `<path d="M154,104 L204,172" stroke="#4a9d6a" stroke-width="8" fill="none" opacity=".6"/><path d="M266,104 L216,172" stroke="#4a9d6a" stroke-width="8" fill="none" opacity=".6"/>`+
 L(140,80,90,50,'#b36a1f')+T(110,42,13,'موقع ارتباط الأنتيجين',{c:'#8a4f10',b:1})+
 L(280,80,330,50,'#b36a1f')+T(330,42,13,'(منطقة متغيرة)',{c:'#8a4f10'})+
 L(210,240,320,262)+T(325,268,13,'منطقة ثابتة',{a:'start'})+
 L(176,128,70,150,'#4a9d6a')+T(70,162,13,'سلسلة خفيفة',{c:'#2c6e47',b:1})+
 L(204,210,100,215,'#2f7fa8')+T(100,227,13,'سلسلة ثقيلة',{c:'#1e5f91',b:1})+
 T(210,308,12,'سلسلتان ثقيلتان وسلسلتان خفيفتان تربطها روابط ثنائية الكبريت',{c:'#667'}));
// 6. Translation
const tr=svg(450,320,
 T(225,24,18,'ترجمة mRNA إلى بروتين',{b:1})+
 `<path d="M60,200 L390,200" stroke="#d9534f" stroke-width="5"/>`+
 [['AUG',110],['GCU',170],['UUC',230],['UAA',290]].map((c,i)=>`<rect x="${c[1]-26}" y="192" width="52" height="16" rx="3" fill="${i<3?'#fbe3b5':'#f4c1c1'}" stroke="#a37"/>`+T(c[1],205,11,c[0],{b:1})).join('')+
 T(225,232,12,'mRNA: كل ثلاث قواعد = كودون',{c:'#b83b37'})+
 `<path d="M150,190 C150,110 310,110 310,190 Z" fill="#cfe8c8" stroke="#3a8f5c" stroke-width="2"/>`+T(230,140,13,'الريبوسوم',{c:'#2c6e47',b:1})+
 `<path d="M205,190 L205,160 M255,190 L255,160" stroke="#6a52b8" stroke-width="3"/><circle cx="205" cy="150" r="9" fill="#e6d9ff" stroke="#6a52b8"/><circle cx="255" cy="150" r="9" fill="#e6d9ff" stroke="#6a52b8"/>`+
 `<path d="M170,80 q20,-40 60,-30 q40,10 50,40" fill="none" stroke="#2b7bb9" stroke-width="4"/>`+
 [[180,70],[205,55],[232,52],[258,58]].map(c=>`<circle cx="${c[0]}" cy="${c[1]}" r="8" fill="#7fc4e8" stroke="#2f7fa8"/>`).join('')+
 T(90,64,12,'سلسلة عديد ببتيد تنمو',{c:'#1e5f91',b:1})+
 `<path d="M360,120 q10,40 0,70 M385,120 q-10,40 0,70" stroke="#6a52b8" stroke-width="3" fill="none"/><circle cx="372" cy="110" r="9" fill="#f2a65a" stroke="#b36a1f"/>`+T(372,98,12,'tRNA يحمل حمضًا أمينيًا',{c:'#6a52b8',b:1})+T(372,214,10,'مضاد الكودون',{c:'#6a52b8'})+
 T(225,262,12,'tRNA يقرأ الكودون بمضاد الكودون ويضيف الحمض الأميني إلى السلسلة',{c:'#445'})+
 T(225,300,11,'رسم توضيحي مبسط',{c:'#667'}));
// 7. Rock cycle
const rock=(()=>{let g=T(225,24,18,'دورة الصخور',{b:1});
 const bx=(x,y,w,t,c)=>`<rect x="${x}" y="${y}" width="${w}" height="44" rx="10" fill="${c}" stroke="#556" stroke-width="2"/>`+T(x+w/2,y+27,14,t,{b:1});
 g+=bx(170,200,120,'صهارة','#f6b39b')+bx(30,110,130,'صخور نارية','#f2a65a')+bx(170,40,130,'رواسب','#e6d9a8')+bx(330,110,130,'صخور رسوبية','#d8c08a')+bx(330,200,130,'صخور متحولة','#c7b4d9');
 g+=A(110,154,200,202,'#a33')+T(70,190,11,'انصهار',{c:'#a33'});
 g+=A(215,200,115,156,'#a33')+T(210,176,11,'تبلور',{c:'#a33'});
 g+=A(130,108,200,86,'#6a5')+T(120,92,11,'تجوية وتعرية',{c:'#4a6'});
 g+=A(300,70,350,108,'#6a5')+T(345,70,11,'ترسيب وتصلب',{c:'#4a6'});
 g+=A(395,156,395,198,'#85a')+T(432,182,11,'حرارة وضغط',{c:'#74a'});
 g+=A(330,220,292,222,'#a33')+T(310,248,11,'انصهار',{c:'#a33'});
 g+=T(225,290,11,'رسم توضيحي مبسط للعلاقات بين الأنواع الثلاثة من الصخور',{c:'#667'});
 return svg(480,300,g);})();
const M={
bi_c2l2:[[pit,'الغدة النخامية: الفص الأمامي والخلفي وأهم هرموناتها (رسم توضيحي)']],
bi_c2l3:[[thyroid,'الغدة الدرقية والجار درقيات (رسم توضيحي)']],
bi_c3l9:[[cyc,'مراحل دورة الطمث وتغير الإستروجين والبروجسترون']],
bi_c1l5:[[sarc,'انزلاق الخيوط: القطعة العضلية في حالتي الارتخاء والانقباض']],
bi_c4l3:[[ab,'تركيب الجسم المضاد']],
bi_c6l3:[[tr,'خطوات الترجمة على الريبوسوم']],
bi_c7l6:[[rock,'دورة الصخور']]
};
Object.keys(M).forEach(k=>{const p=P[k]=P[k]||{top:'',after:{}};p.top=(p.top||'')+M[k].map(x=>fig(x[0],x[1])).join('');});
})();

