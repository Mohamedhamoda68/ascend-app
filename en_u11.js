(function(){
const V=(rows)=>'<table class="vt en"><tr><th>Word</th><th>Meaning</th></tr>'+rows.map(r=>`<tr><td><b>${r[0]}</b></td><td>${r[1]}</td></tr>`).join('')+'</table>';
const AP='<b>الإجابات من إعداد التطبيق (ليست مفتاح الوزارة).</b> ';
const U=window.SUBJ_EN.units[13];
U.lessons=[
{t:'Lesson 1: The Many Kinds of Literature (Reading)',src:null,
long:['<b>فكرة النص:</b> الأدب أشكال، لكل شكل طريقته: <b>Novels</b> أعمال خيالية طويلة مفصلة تستكشف أفكار الشخصيات وصراعاتها. <b>Poetry</b> تستخدم الإيقاع والصور والكلمات المختارة لالتقاط المشاعر بشكل موسيقي. <b>Drama</b> تُكتب لتُؤدّى؛ بالحوار والحدث تحيي القصص على المسرح (إجابة سؤال المقدمة: Drama is written to be performed). <b>Folktales</b> قصص تقليدية تنتقل بين الأجيال وتحمل عبرًا (صدق، لطف، شجاعة). <b>Essays</b> أعمال قصيرة غير خيالية لشرح فكرة أو الجدال في نقطة. الهدف المشترك: ربط الناس بالكلمات.',
'<b>مفردات التدريب:</b>'+V([['imagery','language that creates pictures in the reader\'s mind'],['dialog','a conversation between characters in a play'],['morals','lessons about right and wrong'],['non-fiction','writing based on facts, not imagination'],['root','the beginning or origin of something']]),
AP+'<b>3a (collocations):</b> express ideas، capture emotions، deep feeling، think deeply، argue a point.',
'<b>3c:</b> 1 struggles، 2 literature، 3 prose، 4 wisdom، 5 fiction.',
'<b>3d:</b> 1 b، 2 c، 3 b، 4 d.',
'<b>3e:</b> (1) رأي شخصي. (2) لأنها تنتقل عبر الأجيال وتعلمنا كيف فهم الناس العالم وتربطنا بجذورنا الثقافية. (3) الاثنان: الأدب يمتع ويعلم؛ بحسب النص هدفه التواصل وفهم أنفسنا والآخرين.'],
sum:['Novel، Poetry، Drama، Folktale، Essay.','Drama تُكتب لتُؤدى.','Folktales = عبر + جذور ثقافية.','Essay = non-fiction لشرح فكرة أو الجدال.'],
q:[{q:'Drama is written ___.',o:['to be performed','to be sung only','as a diary','as an essay'],a:0},{q:'Prose is ___.',o:['ordinary language following natural speech','rhymed poetry','a play','a song'],a:0},{q:'"Imagery" means:',o:['language that creates pictures in the mind','a dialog','a moral','a fact'],a:0}]},
{t:'Lesson 2: Voices in Literature (Listening & Vocabulary)',src:null,
long:['<b>فكرة الدرس:</b> مقابلة مع الكاتب Daniel عن نصيحته للكتّاب الشباب. الصوت غير متاح فلا أجيب أسئلة الاستماع.',
'<b>مفردات التدريب:</b>'+V([['escape','a way to get free from daily life or problems'],['discipline','control and regular practice'],['isolating','the act of being alone or cut off'],['feedback','response or opinion given about your work'],['rejection','the refusal or failure to accept something']]),
'<b>Speaking 4:</b> اختر نوعًا أدبيًا (novel, poem, drama, folktale, essay) واشرح أهميته مع مثال.'],
sum:['escape, discipline, isolating, feedback, rejection.','الصوت غير متاح.'],
q:[{q:'"Feedback" means:',o:['response or opinion given about your work','being alone','control and regular practice','refusal'],a:0},{q:'"Discipline" means:',o:['control and regular practice','failure','a response','escape'],a:0}]},
{t:'Lesson 3: Comparing Works (Grammar: Comparatives & Superlatives)',src:null,
long:['<b>Comparative (شيئان):</b> short adjectives + -er: tall → taller. long adjectives: more + adj: more beautiful. نستخدم than: Ali is taller than Omar. This book is more interesting than that one.',
'<b>Superlative (3 أو أكثر):</b> short + -est: tallest. long: most + adj: most beautiful. نستخدم the: Ali is the tallest in the class. This is the most interesting book.',
'<b>نقاط الدرس:</b>'+V([['Absolute adjectives','perfect, unique, dead, married, empty don\'t usually take more/most. (more perfect only in rhetorical usage)'],['the + comparative ..., the + comparative','The sooner, the better. / The more you study, the easier the test becomes.'],['Intensifiers before comparative','much, a lot, far, a little, a bit, slightly: Gold is much more expensive than silver.']]),
'<b>أشكال شاذة (معروفة):</b> good → better → best، bad → worse → worst. (من اللغة العامة وليست جدولًا مأخوذًا من هذه الصفحة)',
AP+'<b>التدريب:</b> 1 more exciting، 2 tallest، 3 faster، 4 better، 5 cheapest.',
'<b>التدريب:</b> 1 bigger، 2 busiest، 3 better، 4 hotter، 5 highest.',
'<b>التدريب:</b> 1 No other student in the class is smarter than Sarah. 2 The Nile is the longest river in the world. 3 Noha is taller than Nada. 4 Egypt has more beautiful tourist sites than any other country (أو: Tourist sites in Egypt are more beautiful than ...). 5 I have never read a more interesting story.',
'<b>الاستماع 1-2:</b> يحتاج الصوت.'],
sum:['-er/-est للقصير، more/most للطويل.','than للمقارنة، the للأعلى.','absolute adjectives لا تقارن.','the + comp, the + comp.'],
q:[{q:'Ali is ___ than Omar.',o:['taller','tallest','more tall','the taller'],a:0},{q:'Of all the shops, this one is the ___.',o:['cheapest','cheaper','most cheap','more cheap'],a:0},{q:'This exam was ___ than the last one.',o:['better','best','gooder','more good'],a:0},{q:'The sooner, ___.',o:['the better','best','good','better'],a:0}]},
{t:'Lesson 4: The Joy of Poetry (Reading)',src:null,
long:['<b>النص:</b> الشعر وسيلة للتعبير عن المشاعر والأفكار، ويستخدم الإيقاع والصوت والصور لصنع الجمال والعاطفة. ليس كله حزينًا؛ قصيدة <b>"I Wandered Lonely as a Cloud"</b> لـ William Wordsworth: الشاعر يمشي وحيدًا فيرى حقلًا من النرجس الذهبي (daffodils) يتمايل في النسيم فيمتلئ فرحًا، وعندما يشعر بالوحدة بعد ذلك يتذكره فيهدأ. النبرة مبهجة من صور الزهور والضوء والحركة. يكرر أصواتًا وإيقاعات فتتدفق القصيدة كالأغنية. الموضوع: الاحتفاء بالطبيعة وروح الإنسان.',
'<b>مفردات:</b> rhythm، cheerful، daffodils، breeze، tone، flow، memories.',
AP+'<b>3a:</b> 1 c، 2 a، 3 c، 4 d، 5 b، 6 a.',
'<b>3b:</b> (1) الشعر يستخدم الإيقاع والصوت والصور لخلق الجمال والعاطفة. (2) يرى الزهور تتمايل في النسيم فيفرح، ويتذكرها فيجد السلام عند الوحدة. (3) لأن مشاعرها وصورها تظل صادقة وتمنح القوة (رأي).'],
sum:['الشعر: rhythm, sound, imagery.','Wordsworth: daffodils → فرح وذكريات.','Theme: الطبيعة وروح الإنسان.'],
q:[{q:'The main theme of the poem:',o:['celebration of nature and the human spirit','dangers of the wild','need to travel','writing every day'],a:0},{q:'Daffodils are described as moving in the ___.',o:['breeze','storm','darkness','silence'],a:0}]},
{t:'Lesson 5: My First Poem (Writing)',src:null,
long:['<b>التعريف (Poetry Tip):</b> القصيدة نوعة يعبر عن المشاعر والأفكار بالصور والإيقاع.',
'<b>5 خطوات:</b>'+V([['1 Choose a topic','nature, friendship, dreams, school, family'],['2 Think of feelings and images','What do you see? Hear? Feel?'],['3 Adjectives and comparisons','bright, quiet, as tall as a tree'],['4 Keep lines short','poems don\'t need full sentences'],['5 Rhyme (optional)','cat/hat, sing/wing; not always necessary']]),
'<b>مثال الدرس (Wordsworth):</b> I wandered lonely as a cloud / That floats on high o\'er vales and hills, / When all at once I saw a crowd, / A host of golden daffodils; / Beside the lake, beneath the trees, / Fluttering and dancing in the breeze. القافية: cloud/crowd، hills/daffodils، trees/breeze.',
AP+'<b>التدريب (مطابقة):</b> golden ← star أو sky؛ silent ← night؛ bright ← star؛ dark ← night. التوزيع المقترح: golden sky، silent night، bright star، dark river.',
'<b>Task:</b> قصيدة من 4 أسطر عن مكانك المفضل: صفة واحدة، تشبيه واحد (like/as...as)، كلمة شعور واحدة.'],
sum:['5 خطوات: موضوع، مشاعر/صور، صفات وتشبيهات، أسطر قصيرة، قافية اختيارية.','Simile: like / as ... as.'],
q:[{q:'Lines in a poem are usually ___.',o:['short','always full paragraphs','tables','questions'],a:0},{q:'Rhyme means ___.',o:['similar ending sounds like cat/hat','a long story','a title','a date'],a:0}]}
];
})();

