(function(){
const V=(rows)=>'<table class="vt en"><tr><th>Word</th><th>Meaning</th></tr>'+rows.map(r=>`<tr><td><b>${r[0]}</b></td><td>${r[1]}</td></tr>`).join('')+'</table>';
const AP='<b>الإجابات من إعداد التطبيق (ليست مفتاح الوزارة).</b> ';
const U=window.SUBJ_EN.units[12];
U.lessons=[
{t:'Lesson 1: Expressions of Kindness Around the World (Reading)',src:null,
long:['<b>فكرة النص:</b> اللطف لغة عالمية لكن طريقة التعبير عنه تختلف بالثقافة، والمعنى واحد: الاهتمام والاحترام والتواصل. اليابان: أدب وخدمات صغيرة، الانحناء عند التحية، وهدية صغيرة (حلوى) عند زيارة منزل. الهند: الضيافة محورية، الضيف كأحد العائلة ويُخدم بسخاء أحيانًا قبل أن يأكل المضيف. الشرق الأوسط: تقديم الشاي أو القهوة ترحيب واحترام، ولا يغادر ضيف دون أن يُقدَّم له شيء. الغرب: التعبير لفظي (thank you، مجاملات، عرض المساعدة) والعمل الخيري/التطوع.',
'<b>مفردات التدريب:</b>'+V([['politeness','respectful and well-mannered behavior'],['hospitality','friendly and welcoming treatment of guests'],['gesture','a movement or action that expresses a feeling'],['compliment','a positive remark about someone'],['generosity','the quality of giving more than expected']]),
AP+'<b>3b:</b> 1 b، 2 b، 3 c.',
'<b>3c:</b> 1 T، 2 F (يُخدم الضيف قبل أن يأكل المضيف أحيانًا)، 3 T، 4 F، 5 T.',
'<b>3d:</b> (1) اليابان: الانحناء وهدية صغيرة. (2) لأن الطعام يعبر عن الكرم والرعاية والدفء. (3) رأي شخصي.',
'<b>سؤال المقدمة:</b> باللطف والأدب في اليابان، والضيافة في الهند والشرق الأوسط، والكلمات والتطوع في الغرب.'],
sum:['اللطف عالمي والتعبير ثقافي.','اليابان: أدب وهدية. الهند: كرم. الشرق الأوسط: شاي/قهوة. الغرب: كلمات وتطوع.','politeness, hospitality, gesture, compliment, generosity.'],
q:[{q:'The main idea of the passage:',o:['Kindness has different forms but the same meaning','Kindness is identical everywhere','West is kindest','Hospitality is the only kindness'],a:0},{q:'"Hospitality" means:',o:['friendly and welcoming treatment of guests','a positive remark','a movement showing feeling','giving more than expected'],a:0}]},
{t:'Lesson 2: Hospitality Stories (Listening & Vocabulary)',src:null,
long:['<b>فكرة الدرس:</b> ثلاث قصص (Maria في اليونان، James في كولومبيا، Kanokwan في مصر) عن كرم الضيافة. الصوت غير متاح، فلا أجيب أسئلة الاستماع ولا الجدول.',
'<b>مفردات التدريب:</b>'+V([['thoughtful','a kind and caring person, showing you are thinking about what someone else needs'],['backpacking','traveling with your clothes and things in a large backpack, usually on a budget'],['unhesitatingly','without stopping to think, doing something right away because you are happy to help']]),
'<b>Speaking 5:</b> شارك قصة لطف غير متوقع، أو موقف ساعدت فيه غريبًا، أو اختلافًا ثقافيًا في الضيافة.'],
sum:['thoughtful, backpacking, unhesitatingly.','الصوت غير متاح.'],
q:[{q:'"Backpacking" means:',o:['traveling with a large backpack, usually on a budget','shopping','sleeping','teaching'],a:0}]},
{t:'Lesson 3: A Kind Stranger (Grammar: Relative Clauses)',src:null,
long:['<b>الضمائر الموصولة:</b>'+V([['who','refers to people'],['whom','people (more formal, often as object)'],['whose','shows possession'],['which','things or animals'],['that','people, things or animals (informal, very common)'],['when','for time'],['where','for places']]),
'<b>Defining:</b> معلومة أساسية لتحديد الاسم، بدون فواصل، ويجوز that. The students who study hard always get good marks. <b>Non-defining:</b> معلومة إضافية بين فواصل، <b>لا نستخدم that</b> بدل who/which. My brother, who studies hard, always gets high marks.',
'<b>حذف الضمير:</b> يجوز حذفه إذا كان مفعولًا: The book I bought is interesting. أو في الإنجليزية غير الرسمية.',
'<b>Reduced clauses:</b> المبني للمجهول ← past participle: The car stolen last night has been found. المبني للمعلوم ← present participle: The man talking to my father is my teacher.',
AP+'<b>التدريب:</b> 1 who/that، 2 which، 3 when، 4 where، 5 whose، 6 that/which (Cultures that value community...).',
'<b>التدريب:</b> 1 which → who/that. 2 delete "there" (where we ate). 3 People who are hospitable (defining: no commas). 4 delete "there". 5 whose house (delete "her").',
'<b>التدريب:</b> 1 I have a friend who lives in Alexandria. 2 My teacher, who helped me yesterday, is very kind. 3 Cairo, which has the famous Nile River, is a big city.',
'<b>الاستماع:</b> 4 d (where: يخص الأماكن) فقط؛ الباقي يحتاج الصوت.'],
sum:['who/whom/whose/which/that/when/where.','defining بلا فواصل، non-defining بفواصل ولا that.','حذف الضمير مع المفعول.','pp للمجهول و ing للمعلوم.'],
q:[{q:'The woman ___ daughter speaks English helped us.',o:['whose','who','which','whom'],a:0},{q:'Istanbul, ___ is Turkey\'s largest city, is famous for its hospitality.',o:['which','that','who','where'],a:0},{q:'The guest house ___ we stayed had a friendly owner.',o:['where','who','whose','when'],a:0},{q:'The car stolen last night has been found. "stolen" replaces:',o:['which was stolen','which stole','who stole','that steals'],a:0}]},
{t:'Lesson 4: Welcoming Strangers (Reading)',src:null,
long:['<b>النص:</b> الضيافة قيمة عالمية لكن تعبيرها يرتبط بتاريخ البلد وعاداته وحتى مناخه. في المجتمعات <b>الفردية</b> (individualistic) مثل أمريكا، الضيافة مخططة لمناسبة (عشاء)، وقد يدفع الضيف ثمن وجبته، واللطف عمل فردي لأصدقاء وعائلة. في المجتمعات <b>الجماعية</b> (collectivist) مثل أجزاء من أفريقيا، الضيافة أسلوب حياة عفوي لكل الناس بمن فيهم الغرباء، ورفض الطعام قد يعتبر غير مهذب. في المغرب رفض شاي النعناع وقاحة، وفي ثقافات كثيرة إنهاء الطبق يدل على أنك استمتعت. فهم الاختلافات يساعدنا على الاحترام والتواصل.',
AP+'<b>3a:</b> 1 d، 2 d (Middle-Eastern: أقرب لما ورد من أن ضيافة الشرق الأوسط تفرض تقديم شيء؛ النص نفسه يذكر المغرب، وهي دولة عربية)، 3 b (climate: النص يذكر history, customs, climate؛ والخيار الوحيد من القائمة هو climate)، 4 c، 5 c.',
'<b>3b:</b> 1 أمريكا: ضيافة مخططة لمناسبة وربما يدفع الضيف، ومصر (وفق النص: مجتمعات جماعية) الضيافة أسلوب حياة تلقائي. ملاحظة: النص لا يذكر مصر صراحة. 2 لأنه يعتبر رفضًا لكرم المضيف. 3 الطعام والشراب جزء أساسي من الكرم. 4 ليحترم المسافر الآخرين ويتواصل بمعنى أعمق. 5 رأي شخصي.'],
sum:['individualistic: ضيافة مخططة. collectivist: أسلوب حياة.','المغرب: رفض شاي النعناع وقاحة.','الفهم الثقافي = احترام.'],
q:[{q:'In collectivist societies hospitality is ___.',o:['a way of life, spontaneous','planned for events only','rare','a business'],a:0},{q:'In Morocco refusing mint tea is seen as ___.',o:['rude','polite','funny','normal'],a:0},{q:'Kindness is often a one-on-one act in ___ societies.',o:['individualistic','collectivist','traditional','ancient'],a:0}]},
{t:'Lesson 5: A Diary (Writing)',src:null,
long:['<b>التعريف (Tip):</b> اليوميات سجل شخصي للحياة اليومية والأفكار والمشاعر.',
'<b>البنية:</b>'+V([['Date & Day','Monday, 29th September 2025'],['Greeting','Dear diary'],['Introduction','a short opening line about what you are writing'],['Body','main events in order, feelings'],['Conclusion','closing thought, wish or reflection (e.g. I hope tomorrow will be even better)']]),
'<b>جمل نموذجية:</b> Today, I felt ... because ... / My favorite part of the day was ... / I laughed when ... / I learned something new: ... / I wish I could ...',
AP+'<b>التدريب (مطابقة):</b> Grateful ← I will never forget their kindness. Surprised ← They invited me to their home — I didn\'t expect that! Moved ← I didn\'t know what to say — I was so touched.',
'<b>التدريب:</b> met، helped، stayed، kind، felt، grateful.',
'<b>Task:</b> يوميات من 5-6 جمل عن لطف غير متوقع من شخص محلي: أين كنت؟ ما المشكلة؟ من ساعدك؟ ماذا فعل؟ كيف شعرت؟'],
sum:['Date + Dear diary + intro + body + conclusion.','ضمير I، زمن ماضٍ للأحداث، مشاعر.'],
q:[{q:'A diary usually starts with:',o:['date and Dear diary','a title in capitals','a poem','a table'],a:0},{q:'Grateful means ___.',o:['thankful','angry','tired','surprised only'],a:0}]}
];
})();

