// Arabic curriculum structure (user's corrected structure). Existing lessons are re-grouped; topics with no written content get an honest "in preparation" lesson.
// Lessons of the old structure that are not in the new curriculum are kept in the data (hidden, not deleted).
window.AR_STRUCT_APPLY=function(S){
 const old=[];S.units.forEach(u=>u.lessons.forEach(L=>old.push(L)));
 const O=(u,l)=>S.units[u-1].lessons[l-1];
 const P=t=>(window.AR_NEW&&window.AR_NEW[t])?Object.assign({_k:null},window.AR_NEW[t]):({t,_ph:1,_k:null,src:'قيد الإعداد',long:['<b>هذا الدرس قيد الإعداد.</b> لم يُكتب شرحه بعد في هذا الإصدار، ولن يُعرض هنا أي محتوى غير موثّق. سيظهر الشرح والأسئلة هنا عند اكتمالها.'],sum:[],q:[],qb:[]});
 const U=(br,t,a)=>({t,br,lessons:a});
 const N=[
 U('nahw','النحو | الوحدة 1: النطق والإملاء',[O(12,1),O(17,1),P('اللام الشمسية واللام القمرية'),P('التاء المربوطة والتاء المفتوحة والهاء'),P('كتابة الهمزة المتوسطة والمتطرفة'),P('أحكام إملائية: ألا وإلا، ثم وثمة، عمرو، حذف ألف ابن'),P('أنواع الواو في آخر الكلمة: واو الجماعة وواو الجمع والواو الأصلية')]),
 U('nahw','النحو | الوحدة 2: الأبنية والمشتقات والمصادر',[O(11,7),O(11,8),O(11,9),O(11,10),O(2,9),O(17,2),O(17,3),O(5,16),O(11,5),O(11,6)]),
 U('nahw','النحو | الوحدة 3: النواسخ والجملة الاسمية',[O(5,1),O(5,2),O(5,3),O(5,4),O(5,5),O(5,6),O(5,7),O(5,8),O(5,9),O(5,10),O(5,11),O(5,12),O(5,13),O(5,14),O(17,4),O(17,5),O(2,4),O(2,5)]),
 U('nahw','النحو | الوحدة 4: المنصوبات',[O(6,1),O(6,2),O(6,3),O(6,4),O(6,5),O(6,6),O(6,11),O(6,12),O(6,7),O(6,8),O(4,7),O(6,9),O(20,2),O(18,2)]),
 U('nahw','النحو | الوحدة 5: إعراب الفعل',[O(4,11),O(19,1),O(4,10),O(4,13),O(19,2),O(9,1),O(9,2),O(4,12)]),
 U('nahw','النحو | الوحدة 6: الحروف',[O(7,1),O(7,2),O(20,1),P('أنواع «ما» و«مَن» و«لا» و«لم»')]),
 U('nahw','النحو | الوحدة 7: الممنوع من الصرف',[O(4,8),O(4,9),O(21,1)]),
 U('nahw','النحو | ملحق: التوابع',[O(8,1),O(8,2),O(8,3),O(8,4),O(8,5),O(8,6),O(8,7)]),
 U('nahw','النحو | ملحق: الأساليب',[O(9,4),O(9,5),O(9,6),O(9,7),O(9,8),O(9,9)]),
 U('adab','الأدب والنصوص',[...Array.from({length:18},(_,i)=>O(15,i+1))]),
 U('balagha','البلاغة والنقد',[O(16,1),O(16,2)]),
 U('qiraa','القراءة',[O(14,1),O(14,2),O(14,3),O(14,4),O(14,5)]),
 U('qiraa','القصة: الأيام (مدخل)',[O(22,1),O(22,2)]),
 U('qiraa','القصة: الأيام، الجزء الأول',S.units[22].lessons.slice()),
 U('qiraa','القصة: الأيام، الجزء الثاني',S.units[23].lessons.slice()),
 U('tabir','التعبير',[P('التعبير الوظيفي والإبداعي: الفقرة والمقال القصير وكلمة الافتتاح وقواعدها'),O(13,1),P('التعبير الموضوعي: الربط وترتيب الفقرة'),P('التعبير الموضوعي: الرأي والحقيقة، والدعوى والتفنيد')])
 ];
 // ensure no duplicate lesson object is used twice in a unit list
 const used=new Set();N.forEach(u=>u.lessons=u.lessons.filter(L=>{if(!L._ph){if(used.has(L))return false;used.add(L)}return true}));
 S.hiddenLessons=old.filter(L=>!used.has(L));
 S.units=N;S.note='ترتيب منهج الصف الثالث الثانوي: النحو (7 وحدات وملحقان: التوابع والأساليب)، الأدب والنصوص، البلاغة والنقد، القراءة وقصة «الأيام»، التعبير. الدروس المكتوب عليها «قيد الإعداد» لم يُكتب شرحها بعد.';
};

