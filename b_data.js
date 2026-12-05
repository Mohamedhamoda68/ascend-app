/* ===== en.js ===== */
(function(){

const G='شرح القاعدة من إعداد التطبيق وفق هدف الوحدة المكتوب في الدرس؛ الأمثلة والتمارين الأصلية في كتاب الوزارة.';
window.SUBJ_EN={id:'en',name:'اللغة الإنجليزية',icon:'🔤',color:'#6366f1',
note:'الترتيب والأهداف من المنهج الرسمي (12 وحدة: 6 في كل ترم). شرح القواعد كتبه التطبيق، والنص الأصلي والتمارين في الدرس.',
foundation:[
{t:'Present Simple and Continuous | المضارع البسيط والمستمر',src:null,
long:['المضارع البسيط (Present Simple) نستخدمه للعادات والحقائق الثابتة: <b>She works in an office.</b> الصيغة: فاعل + فعل مصدر (+s/es مع he/she/it). النفي والسؤال بـ do/does.','المضارع المستمر (Present Continuous) نستخدمه لما يحدث الآن أو لخطة قريبة أو حالة مؤقتة: <b>She is working from home this week.</b> الصيغة: am/is/are + فعل+ing.','كلمات تدل: المضارع البسيط: always, usually, every day. المستمر: now, at the moment, this week.','أفعال الحالة (know, like, want, believe) لا تأتي غالبًا في المستمر: نقول I know ولا نقول I am knowing.'],
sum:['بسيط = عادة/حقيقة. مستمر = الآن/مؤقت.','am/is/are + V-ing للمستمر.','أفعال الحالة لا تُستخدم في المستمر عادة.'],
q:[{q:'She ___ (work) from home this week.',o:['works','is working','worked','has worked'],a:1},{q:'Water ___ at 100°C.',o:['is boiling','boils','boiled','boil'],a:1}]},
{t:'Past Simple and Past Continuous | الماضي البسيط والمستمر',src:null,
long:['الماضي البسيط لحدث انتهى في وقت محدد: <b>I walked to school yesterday.</b> الأفعال المنتظمة +ed، وغير المنتظمة تُحفظ (go-went, see-saw).','الماضي المستمر (was/were + V-ing) لحدث كان مستمرًا وقت معين أو حدث طويل قطعه حدث قصير: <b>They were watching a movie when the lights went out.</b>','القاعدة: الحدث الطويل في الماضي المستمر، والحدث القصير الذي قاطعه في الماضي البسيط، ويربطهما when أو while.'],
sum:['البسيط: انتهى. المستمر: كان مستمرًا.','when + ماضٍ بسيط، while + ماضٍ مستمر.'],
q:[{q:'They ___ a movie when the lights went out.',o:['watched','were watching','watch','have watched'],a:1}]},
{t:'Future forms | المستقبل',src:null,
long:['will: قرار لحظي أو توقع أو وعد. <b>I will help you.</b>','be going to: خطة سابقة أو توقع له دليل. <b>It is going to rain</b> (غيوم سوداء).','Present Continuous لموعد مرتب: <b>I am meeting Ali at 5.</b>','Future Continuous (will be + V-ing): حدث يكون جاريًا في وقت مستقبلي: <b>This time next week, I will be lying on the beach.</b>'],
sum:['will = قرار لحظي/توقع.','going to = خطة/دليل.','will be V-ing = جارٍ في وقت محدد في المستقبل.'],
q:[{q:'Look at those clouds! It ___ rain.',o:['will','is going to','is','rains'],a:1}]},
{t:'Comparatives and Superlatives | المقارنة',src:null,
long:['الصفة القصيرة: +er للمقارنة و the +est للتفضيل: tall, taller, the tallest. الصفة الطويلة: more/the most + صفة: more expensive, the most expensive.','شواذ: good-better-the best، bad-worse-the worst، far-farther/further.','للمقارنة نستخدم than: <b>My phone is more expensive than yours.</b>','للمساواة: as + صفة + as.'],
sum:['قصيرة: er / est. طويلة: more / most.','شواذ: better/best, worse/worst.'],
q:[{q:'Her phone is ___ of all.',o:['expensive','more expensive','the most expensive','most expensive'],a:2}]},
{t:'Modal verbs basics | الأفعال الناقصة',src:null,
long:['can/could للقدرة والإذن. must للإلزام القوي. should/ought to للنصيحة. may/might للاحتمال. have to للإلزام الخارجي.','بعد الـ modal يأتي المصدر بدون to: <b>She must study.</b>','mustn\'t = ممنوع. don\'t have to = ليس مطلوبًا (لكن مسموح).'],
sum:['modal + مصدر بدون to.','mustn\'t ممنوع، don\'t have to غير لازم.'],
q:[{q:'You ___ park here. It is forbidden.',o:['don\'t have to','mustn\'t','needn\'t','may'],a:1}]},
{t:'Paragraph & essay structure | بناء الفقرة والمقال',src:null,
long:['الفقرة: جملة موضوع (topic sentence) + جمل داعمة + جملة ختامية.','المقال: مقدمة (تعريف بالموضوع + thesis) + فقرتان أو ثلاث للعرض + خاتمة.','روابط مفيدة: First, Moreover, In addition (إضافة)، However, On the other hand (تضاد)، As a result (نتيجة)، In conclusion (ختام).','الدرس يطلب في Start Smart مقالًا من 180-200 كلمة عن ثلاثة أنشطة صباحية.'],
sum:['جملة موضوع، دعم، ختام.','المقال: مقدمة، عرض، خاتمة.'],
q:[{q:'Which linking word shows contrast?',o:['Moreover','However','First','As a result'],a:1}]}],
units:[
{id:'u1',t:'Unit 1: Inside the World of Care',term:1,src:null,outcomes:'قراءة نصوص عن مهن الرعاية الصحية والطوارئ. القواعد: Present Perfect Simple وContinuous. استماع: مكالمة طوارئ. كتابة: بلوج عن تجربة شخصية. تحدث: التواصل بين المهن الصحية.',
lessons:[{t:'Grammar: Present Perfect Simple & Continuous',src:null,
long:['<b>Present Perfect Simple</b>: have/has + اسم المفعول (past participle). نستخدمه للفعل المنتهي وله نتيجة في الحاضر، وللخبرات، وللأسئلة عن عدد المرات: <b>She has visited Paris three times.</b> وكذلك للفعل الذي بدأ في الماضي ولا يزال متصلًا بالحاضر.','<b>Present Perfect Continuous</b>: have/has + been + V-ing. نستخدمه للتأكيد على <b>المدة</b> أو لفعل بدأ في الماضي ويستمر، أو انتهى للتو وله أثر ظاهر: <b>My hands are dirty because I have been working in the garden.</b>','الفرق: Simple يركز على النتيجة/العدد (I have written 3 emails). Continuous يركز على النشاط والمدة (I have been writing emails all morning).','المبني للمجهول: have/has + been + p.p. مثل <b>Their project hasn\'t been finished yet.</b>','كلمات تدل: for, since, already, yet, just, ever, never, how long, recently.',G],
sum:['Simple: have/has + p.p (نتيجة، خبرة، عدد).','Continuous: have/has been + V-ing (مدة، استمرار).','Passive: have/has been + p.p.','for + مدة، since + نقطة بداية.'],
q:[{q:'Nurses ___ in the emergency room since early morning.',o:['had worked','has worked','have been working','are worked'],a:2},{q:'I ___ never ___ a surgery before.',o:['am/seeing','have/seen','has/seen','will/see'],a:1},{q:'The patient has just ___ to the recovery room.',o:['gone','going','goes','went'],a:0}]},
{t:'Idioms of the unit',src:null,long:['الدرس يشرح أربعة تعابير: <b>It rained cats and dogs</b> (أمطرت بغزارة)، <b>Soaked to the skin</b> (مبتل تمامًا)، <b>Jump into action</b> (بدأ العمل بسرعة وحماس)، <b>Pale as a ghost</b> (شاحب جدًا من الخوف أو المرض).','طريقة الحفظ: اربط كل تعبير بمشهد: غرفة طوارئ في يوم ممطر. لا تترجمه كلمة بكلمة.','في الامتحان يأتي التعبير في نص قراءة ويُطلب معناه من سياق الجملة.'],sum:['cats and dogs = مطر غزير','soaked to the skin = مبلل تمامًا','jump into action = ابدأ بسرعة','pale as a ghost = شاحب جدًا'],q:[{q:'"It rained cats and dogs" means:',o:['It rained very heavily.','There were animals outside.','It stopped raining.','It was sunny.'],a:0}]},
{t:'Writing: blog post about a personal experience',src:null,long:['مطلوب في الوحدة: كتابة بلوج عن تجربة شخصية بهيكل محدد.','الهيكل المقترح: عنوان جذاب، مقدمة قصيرة (ماذا حدث ومتى)، تفاصيل بترتيب زمني باستخدام Present Perfect للخبرات والماضي للأحداث، مشاعرك، خاتمة بدرس مستفاد.','نشاط الدرس: مذكرة وردية (shift note) تكتبها كممرض/ة: حالة المريض، ما أُعطي من علاج، أحداث مهمة، شعورك، وما على ممرض الوردية التالية فعله.'],sum:['عنوان، مقدمة، تفاصيل مرتبة، مشاعر، خاتمة.'],q:[]}]},
{id:'u2',t:'Unit 2: The Power of Machines',term:1,src:null,outcomes:'القواعد: Reported speech للجمل الخبرية والأوامر والطلبات. استماع: مكالمة دعم فني. كتابة: مقال جدلي (argumentative) برأي وأسباب ورأي مضاد. تحدث: آلة مخترعة، إعطاء تعليمات.',
lessons:[{t:'Grammar: Reported speech (statements, commands, requests)',src:null,
long:['الكلام المنقول (Reported speech) نحكي فيه ما قاله شخص دون تكرار كلماته.','<b>الجمل الخبرية</b>: نرجع الزمن خطوة للخلف عندما يكون فعل النقل ماضيًا: present simple → past simple (<i>"I work"</i> → He said he worked)، present continuous → past continuous، present perfect → past perfect، will → would، can → could.','تتغير الضمائر والظروف حسب المعنى: now → then، today → that day، tomorrow → the next day، here → there.','<b>الأوامر</b>: told/asked + مفعول + to + مصدر: "Open the file" → He told me to open the file. النفي: not to.','<b>الطلبات</b>: asked + مفعول + to + مصدر: "Could you help me?" → She asked me to help her.',G],
sum:['خطوة للخلف في الزمن بعد said/told الماضي.','أوامر وطلبات: told/asked + object + (not) to + V.','now→then, today→that day, tomorrow→the next day.'],
q:[{q:'"I am fixing the machine," he said. → He said he ___ the machine.',o:['is fixing','was fixing','fixes','will fix'],a:1},{q:'"Please turn off the engine," she said to him. → She asked him ___ the engine.',o:['turn off','to turn off','turned off','turning off'],a:1}]},
{t:'Writing: argumentative essay',src:null,long:['المقال الجدلي يعرض رأيًا واضحًا ويدعمه ثم يناقش الرأي المخالف.','الهيكل: مقدمة بالرأي (thesis)، فقرة أسباب 1، فقرة أسباب 2، فقرة الرأي المضاد مع الرد عليه (Some people argue... however...)، خاتمة.','روابط: In my opinion, Firstly, Furthermore, Although, Despite, Therefore, To sum up.'],sum:['رأي، أسباب، رأي مضاد وردّ، خاتمة.'],q:[]}]},
{id:'u3',t:'Unit 3: Protect Nature, Protect Future',term:1,src:null,outcomes:'القواعد: Modals of deduction (حاضر وماضٍ) وعبارات اللوم والندم. استماع: حوار إذاعي مع خبير أرصاد. كتابة: مقال إقناعي عن تغير المناخ. تحدث: نقاشات ومناظرات.',
lessons:[{t:'Grammar: Modals of deduction & blame/regret',src:null,
long:['<b>التخمين المنطقي في الحاضر</b>: must be (متأكد أنه كذلك)، might/may/could be (محتمل)، can\'t be (مستحيل). <i>The ice must be melting faster.</i>','<b>في الماضي</b>: must have + p.p (متأكد أنه حدث)، might/may/could have + p.p (ربما حدث)، can\'t/couldn\'t have + p.p (من المستحيل أنه حدث).','<b>اللوم والندم</b>: should have + p.p (كان ينبغي ولم يحدث): We should have acted earlier. shouldn\'t have + p.p (ما كان ينبغي أن يحدث وحدث). وكذلك If only / I wish + past perfect.',G],
sum:['present: must / might / can\'t + V','past: must / might / can\'t + have + p.p','regret: should(n\'t) have + p.p'],
q:[{q:'The streets are flooded. It ___ heavily last night.',o:['must rain','must have rained','can\'t have rained','should rain'],a:1},{q:'We ___ planted more trees years ago, but we didn\'t.',o:['should have','must have','can\'t have','might'],a:0}]},
{t:'Writing: persuasive essay on climate change',src:null,long:['المقال الإقناعي يهدف إلى إقناع القارئ بالتصرف.','أدوات الإقناع: حقائق وأرقام، أسئلة بلاغية (What kind of world will we leave?)، أمثلة، لغة الأمر (We must act now)، تكرار الفكرة الرئيسية، ختام يدعو للعمل.'],sum:['حقائق، أسئلة بلاغية، دعوة للعمل.'],q:[]}]},
{id:'r1',t:'Review 1',term:1,src:null,outcomes:'مراجعة الوحدات 1-3.',lessons:[{t:'مراجعة الوحدات 1 إلى 3',src:null,long:['راجع: Present Perfect (Simple/Continuous)، Reported speech، Modals of deduction. حل أسئلة Review 1 في الدرس بنفسك ثم قارن بنقاط ملخصات الوحدات.'],sum:['ثلاث قواعد: Present Perfect، Reported speech، Modals of deduction.'],q:[]}]},
{id:'u4',t:'Unit 4: Marine Life',term:1,src:null,outcomes:'القواعد: أنواع الصفات، الصفات المشتقة من الأفعال (participles)، الصفات المركبة. استماع: بودكاست عن الحيتان. كتابة: قصة قصيرة بثلاثة أجزاء. تحدث: الشكوى وكيفية عرضها بإقناع.',
lessons:[{t:'Grammar: Adjectives (participles & compound)',src:null,long:['<b>الصفات المشتقة من الأفعال</b>: -ing تصف الشيء المسبب للشعور (<i>The film is boring</i>)، و-ed تصف الشخص الذي يشعر (<i>I am bored</i>).','<b>الصفات المركبة</b>: كلمتان بينهما شرطة وتعمل كصفة: a well-known scientist، a ten-year-old whale، a deep-sea creature. الاسم بعد الرقم يكون مفردًا (ten-year-old وليس ten-years-old).','ترتيب الصفات قبل الاسم عادة: رأي، حجم، عمر، شكل، لون، أصل، مادة + الاسم.',G],sum:['-ing = المسبب، -ed = المتأثر.','الصفة المركبة بشرطة والاسم فيها مفرد.'],q:[{q:'I was ___ by the size of the whale.',o:['amazing','amazed','amaze','amazes'],a:1},{q:'It is a ___ whale.',o:['ten-years-old','ten-year-old','ten year olds','tens-year-old'],a:1}]},
{t:'Writing: short story in three parts',src:null,long:['الهيكل الثلاثي: البداية (الشخصيات والمكان والمشكلة)، الوسط (تصاعد الأحداث والذروة)، النهاية (الحل والدرس).','استخدم الماضي البسيط للأحداث والماضي المستمر للوصف، وصفات وصور حسية، وحوار قصير إن لزم.'],sum:['بداية، وسط، نهاية.'],q:[]}]},
{id:'u5',t:'Unit 5: From Muscles to Mindset',term:1,src:null,outcomes:'القواعد: Causative have/get بأزمنة مختلفة. استماع: المهارات المطلوبة لقوة العمل المستقبلية. كتابة: قصة سردية عن يوم في المستقبل. تحدث: مناقشة إيجابيات وسلبيات الذكاء الاصطناعي في العمل.',
lessons:[{t:'Grammar: Causative (have / get something done)',src:null,long:['نستخدم الـ causative عندما <b>شخص آخر يفعل العمل لنا</b> أو يتم لنا.','<b>have + مفعول + p.p</b>: I had my car repaired. (طلبت من أحد إصلاح سيارتي). <b>get + مفعول + p.p</b> أقل رسمية: She gets her hair cut every month.','مع الأزمنة: have/has/had/will have/is having ... نغيّر have فقط حسب الزمن ويبقى اسم المفعول.','<b>have + شخص + مصدر</b>: I had the mechanic check the engine. <b>get + شخص + to + مصدر</b>: I got him to check it.',G],sum:['have/get + object + p.p = الفعل يقوم به غيرنا.','have someone V / get someone to V.'],q:[{q:'I ___ my laptop repaired yesterday.',o:['had','have','am having','will have'],a:0},{q:'She got the technician ___ the server.',o:['check','to check','checked','checking'],a:1}]},
{t:'Writing: narrative about a day in the future',src:null,long:['قصة سردية عن يوم في المستقبل (مثل Life in the Year 2050).','استخدم وصفًا حسيًا، ترتيبًا زمنيًا واضحًا (In the morning, by noon, at night)، حبكة بها مشكلة وحل، وتعبيرات المستقبل.'],sum:['وصف، ترتيب زمني، حبكة.'],q:[]}]},
{id:'u6',t:"Unit 6: Let's Hang Out!",term:1,src:null,outcomes:'القواعد: تحويل الأسئلة المباشرة إلى reported questions. استماع: فوائد التواصل الاجتماعي. كتابة: مراجعة (review) قصيرة على الإنترنت. تحدث: توجيه الدعوات والرد عليها.',
lessons:[{t:'Grammar: Reported questions',src:null,long:['<b>Yes/No questions</b>: نستخدم if أو whether + ترتيب الجملة الخبرية: "Do you like pizza?" → She asked me <b>if I liked</b> pizza.','<b>Wh- questions</b>: نبقي كلمة السؤال ونرتب الجملة خبريًا بدون do/does/did: "Where do you live?" → He asked where I lived.','نرجع الزمن خطوة للخلف كما في reported speech، ولا نضع علامة استفهام.',G],sum:['yes/no → if / whether','wh → كلمة السؤال + ترتيب خبري','لا do/does/did ولا علامة استفهام'],q:[{q:'"Where do you live?" → He asked me where ___.',o:['do I live','I lived','did I live','I live?'],a:1},{q:'"Are you coming?" → She asked ___ I was coming.',o:['that','if','what','do'],a:1}]},
{t:'Writing: an online review',src:null,long:['تحتوي المراجعة على: عنوان، اسم المنتج/المكان، وصف مختصر، نقاط القوة والضعف، تقييم (نجوم)، وتوصية.','الدرس يعرض نموذج مراجعة بعنوان "The Olive Tree: Great Food, Poor Service".'],sum:['عنوان، وصف، إيجابيات وسلبيات، تقييم، توصية.'],q:[]}]},
{id:'r2',t:'Review 2',term:1,src:null,outcomes:'مراجعة الوحدات 4-6.',lessons:[{t:'مراجعة الوحدات 4 إلى 6',src:null,long:['راجع: الصفات (participles وcompound)، Causative، Reported questions. حل أسئلة Review 2 في الدرس.'],sum:['Adjectives، Causative، Reported questions.'],q:[]}]},
{id:'u7',t:'Unit 7: At the Airport',term:2,src:null,outcomes:'القواعد: Past Perfect وPast Perfect Continuous. استماع: حوارات وإعلانات السفر. كتابة: قصة سفر قصيرة ومقال شارح (expository). تحدث: مشكلات السفر وحلولها.',
lessons:[{t:'Grammar: Past Perfect & Past Perfect Continuous',src:null,long:['<b>Past Perfect</b>: had + p.p. نستخدمه للفعل الذي حدث <b>قبل</b> فعل آخر في الماضي: <i>When we arrived, the plane had already left.</i> (الطائرة غادرت أولًا ثم وصلنا).','<b>Past Perfect Continuous</b>: had been + V-ing. لمدة استمر فيها فعل قبل نقطة في الماضي: <i>She had been waiting for two hours when the announcement came.</i>','كلمات تدل: by the time, before, after, already, just, when, until.','تذكر: الحدث الأول (الأسبق) في Past Perfect، والثاني في Past Simple.',G],sum:['had + p.p = الأسبق.','had been + V-ing = مدة قبل حدث ماضٍ.','by the time / before / after'],q:[{q:'When we reached the gate, the plane ___.',o:['left','had left','leaves','has left'],a:1},{q:'She ___ for two hours when they called her.',o:['waited','had been waiting','has waited','waits'],a:1}]},
{t:'Writing: expository essay',src:null,long:['المقال الشارح (expository) يشرح فكرة بحقائق دون محاولة الإقناع.','الهيكل: مقدمة بالفكرة (thesis)، فقرات الشرح (كل فقرة فكرة + تفاصيل)، خاتمة تلخص.','والدرس يضم أيضًا نشاط قصة سفر قصيرة (A New Experience) و"Paris or Berlin?" لتدريب المقارنة وإبداء الرأي.'],sum:['مقدمة، شرح، ختام، حقائق بلا إقناع.'],q:[]}]},
{id:'u8',t:'Unit 8: A Journey Through Time',term:2,src:null,outcomes:'القواعد: المبني للمعلوم والمجهول (Active & Passive). كتابة: نصوص وصفية وشارحة بروابط ومفردات دقيقة. دروس: The Crossroads of Civilizations، I Am Hammurabi King of Babylon، A Tourist Diary، Ancient China، A Descriptive Essay.',
lessons:[{t:'Grammar: Active and Passive voice',src:null,long:['نستخدم المبني للمجهول (Passive) عندما يهمنا الفعل أو المفعول أكثر من الفاعل، أو الفاعل غير معروف.','الصيغة: مفعول + <b>be (بزمن الجملة) + p.p</b> (+ by الفاعل عند الحاجة).','Present simple: The pyramids are visited by millions. Past simple: The code was written by Hammurabi. Present perfect: The tomb has been discovered. Will: A new museum will be built.','خطوات التحويل: 1) المفعول يصبح فاعلًا 2) نحدد زمن الجملة 3) be المناسب + p.p 4) الفاعل القديم بعد by (أو نحذفه).',G],sum:['Passive = be + p.p','زمن be هو زمن الجملة الأصلي','by + الفاعل (اختياري)'],q:[{q:'The code ___ by Hammurabi.',o:['wrote','was written','is writing','has wrote'],a:1},{q:'A new museum ___ next year.',o:['will build','will be built','is building','builds'],a:1}]},
{t:'Writing: descriptive essay',src:null,long:['المقال الوصفي يرسم صورة للمكان أو الشخص بالحواس الخمس.','هيكل: مقدمة تعرّف المكان، فقرات: المنظر العام ثم التفاصيل ثم الانطباع، خاتمة بشعورك.','استخدم صفات دقيقة وتشبيهات وروابط مكانية (next to, in the distance, beyond).'],sum:['حواس، صفات دقيقة، روابط مكانية.'],q:[]}]},
{id:'u9',t:"Unit 9: The Universe's Mysteries",term:2,src:null,outcomes:'القواعد: to-infinitive مقابل gerund، ومراجعة المبني للمجهول في التقارير العلمية. قراءة: الثقوب السوداء. كتابة: فقرة، خبر صحفي (صورة الثقب الأسود 2019)، قصة غموض. تحدث: Myth or Fact.',
lessons:[{t:'Grammar: to-infinitive vs gerund',src:null,long:['بعد بعض الأفعال نستخدم <b>gerund (V-ing)</b>: enjoy, avoid, mind, finish, suggest, keep.','وبعد أفعال أخرى نستخدم <b>to + مصدر</b>: want, decide, hope, plan, agree, refuse, manage.','أفعال يتغير معناها: <b>stop</b> doing (توقف عن) / stop to do (توقف ليفعل)، <b>remember</b> doing (تذكر شيئًا فعلته) / remember to do (تذكر أن تفعل)، <b>try</b> doing (جرّب) / try to do (حاول).','بعد حروف الجر نستخدم دائمًا V-ing: interested in studying.',G],sum:['enjoy/avoid/finish + V-ing','want/decide/hope + to V','stop, remember, try يتغير المعنى','حرف جر + V-ing'],q:[{q:'She decided ___ the telescope.',o:['buying','to buy','buy','bought'],a:1},{q:'He stopped ___ when he saw the star. (he paused to look)',o:['to look','looking','look','looked'],a:0}]},
{t:'Writing: news report and mystery story',src:null,long:['الخبر الصحفي: عنوان، فقرة أولى تجيب who/what/when/where، ثم التفاصيل، ثم اقتباس، بصيغة الماضي والمبني للمجهول.','قصة الغموض: مكان وجو غامض، لغز، أدلة تتصاعد، مفاجأة في النهاية.'],sum:['الخبر: الأهم أولًا. الغموض: لغز، أدلة، مفاجأة.'],q:[]}]},
{id:'r3',t:'Review 3',term:2,src:null,outcomes:'مراجعة الوحدات 7-9.',lessons:[{t:'مراجعة الوحدات 7 إلى 9',src:null,long:['راجع: Past Perfect (Simple/Continuous)، Active/Passive، to-infinitive vs gerund. حل أسئلة Review 3 في الدرس.'],sum:['Past Perfect، Passive، to V / V-ing.'],q:[]}]},
{id:'u10',t:"Unit 10: Peoples' Hospitality and Kindness",term:2,src:null,outcomes:'القواعد: Defining وnon-defining relative clauses وتصحيح أخطاء شائعة. كتابة: يوميات (diary entry) عن تجربة ضيافة. تحدث: مقارنة الضيافة بين الثقافات.',
lessons:[{t:'Grammar: Relative clauses (defining & non-defining)',src:null,long:['<b>Defining</b>: تحدد أي شخص/شيء نقصد ولا تُفصل بفواصل: <i>The man who helped me was kind.</i> يمكن حذف الضمير إذا كان مفعولًا: The book (that) I read.','<b>Non-defining</b>: معلومة إضافية بين فواصل ولا يمكن استخدام that: <i>My uncle, who lives in Aswan, is very generous.</i>','الضمائر: who للأشخاص، which للأشياء، that (في defining فقط) للاثنين، whose للملكية، where للمكان، when للزمن.','أخطاء شائعة: عدم تكرار الضمير (The man who he helped ✗)، واستخدام that بعد فاصلة ✗.',G],sum:['defining بلا فواصل، non-defining بفواصل.','who/which/that/whose/where/when','that لا تأتي في non-defining'],q:[{q:'My uncle, ___ lives in Aswan, is generous.',o:['that','who','which','whose'],a:1},{q:'This is the house ___ I was born.',o:['who','which','where','whose'],a:2}]},
{t:'Writing: diary entry',src:null,long:['اليومية بصيغة المتكلم وبأسلوب شخصي.','هيكل: التاريخ، Dear Diary، ماذا حدث، مشاعرك وأفكارك، ما تعلمته، خاتمة.','استخدم الماضي، وعبارات الشعور (I felt, I was touched).'],sum:['تاريخ، Dear Diary، أحداث، مشاعر.'],q:[]}]},
{id:'u11',t:'Unit 11: Literature',term:2,src:null,outcomes:'القواعد: المقارنة بين الصفات والأحوال، relative clauses في شرح النصوص، تعبيرات الأدب. كتابة: يوميات/تأمل وقصيدة قصيرة مبهجة. دروس: Voices in Literature، Comparing Works، The Joy of Poetry، My First Poem.',
lessons:[{t:'Grammar: comparisons & literature collocations',src:null,long:['راجع المقارنة (taller than, more interesting than, the most famous) وأضف المقارنة بين الأحوال (more carefully, as quickly as).','مقارنة الأعمال الأدبية: <i>The novel is more detailed than the play, but the play is shorter.</i>','عبارات أدبية: set in (تدور أحداثه في)، written by، the main character، the theme of، the tone is, imagery.',G],sum:['comparative / superlative للصفات والأحوال','set in، theme، tone، imagery'],q:[{q:'The poem is ___ than the novel.',o:['short','shorter','shortest','more shorter'],a:1}]},
{t:'Writing: a short cheerful poem',src:null,long:['القصيدة القصيرة: اختر فكرة مبهجة، 3 إلى 4 أبيات، قافية (AABB أو ABAB) وصور حسية.','الدرس يطلب في الدرس الخامس "My First Poem".'],sum:['فكرة، قافية، صور حسية.'],q:[]}]},
{id:'u12',t:'Unit 12: University Life',term:2,src:null,outcomes:'القواعد: Tag questions. كتابة: مقال رأي (أهم عامل في اختيار الجامعة) وسيرة ذاتية موجزة لشخصية مهمة. دروس: Apprenticeships، University Life vs School Life، Writing a Biography.',
lessons:[{t:'Grammar: Tag questions',src:null,long:['السؤال الذيلي يُضاف لآخر جملة للتأكد أو طلب الموافقة.','القاعدة: جملة مثبتة ← ذيل منفي، وجملة منفية ← ذيل مثبت. <i>You like science, don\'t you? / She isn\'t here, is she?</i>','الذيل يأخذ نفس المساعد (be/have/modal) أو do/does/did للفعل العادي، وضمير الفاعل.','استثناءات: I am → aren\'t I? | Let\'s → shall we? | الأمر → will you?',G],sum:['مثبت + منفي، منفي + مثبت.','I am → aren\'t I؟ ، Let\'s → shall we؟'],q:[{q:'You study every day, ___?',o:['do you','don\'t you','are you','aren\'t you'],a:1},{q:'She isn\'t late, ___?',o:['isn\'t she','is she','does she','doesn\'t she'],a:1}]},
{t:'Writing: opinion essay & biography',src:null,long:['<b>مقال الرأي</b> (أهم عامل في اختيار الجامعة): claim، reasons، example، conclusion.','<b>السيرة الموجزة</b>: مرتبة زمنيًا: الميلاد، التعليم، الإنجازات، التأثير. بالماضي البسيط مع تواريخ.'],sum:['رأي، أسباب، مثال، ختام. سيرة: ميلاد، تعليم، إنجازات، أثر.'],q:[]}]},
{id:'r4',t:'Review 4',term:2,src:null,outcomes:'مراجعة الوحدات 10-12.',lessons:[{t:'مراجعة الوحدات 10 إلى 12',src:null,long:['راجع: Relative clauses، Comparisons، Tag questions. حل أسئلة Review 4 في الدرس.'],sum:['Relative clauses، Comparisons، Tag questions.'],q:[]}]}
]};
})();


;
/* ===== en_u1.js ===== */
(function(){
const V=(rows)=>'<table class="vt en"><tr><th>Word</th><th>Meaning</th></tr>'+rows.map(r=>`<tr><td><b>${r[0]}</b></td><td>${r[1]}</td></tr>`).join('')+'</table>';
const U=window.SUBJ_EN.units[0];
U.lessons=[
{t:'Lesson 1: My Day in the Hospital (Reading)',src:null,pdfs:[{"k": "شرح", "t": "إنجليزي - الوحدة 1 - الدرس 1 - شرح", "p": "units/en/en_u1_l1_sharh.pdf", "mb": 0.26}, {"k": "ملخص", "t": "إنجليزي - الوحدة 1 - الدرس 1 - ملخص", "p": "units/en/en_u1_l1_molakhas.pdf", "mb": 0.13}, {"k": "أسئلة", "t": "إنجليزي - الوحدة 1 - الدرس 1 - أسئلة", "p": "units/en/en_u1_l1_asela.pdf", "mb": 0.18}, {"k": "إجابات", "t": "إنجليزي - الوحدة 1 - الدرس 1 - إجابات", "p": "units/en/en_u1_l1_egabat.pdf", "mb": 0.26}, {"k": "مراجعة", "t": "إنجليزي - الوحدة 1 - الدرس 1 - مراجعة", "p": "units/en/en_u1_l1_moragaa.pdf", "mb": 0.14}],
long:['<b>فكرة الدرس:</b> نص قراءة يصف يوم الممرضة Sarah في وردية من 12 ساعة: تبدأ بقهوة، تراجع ملفات المرضى، تعطي الأدوية، تساعد في الطوارئ بعد حادث سيارة، وتنهي يومها متعبة لكن راضية.',
'<b>ماذا يجعل الممرضة ناجحة؟ (سؤال الدرس بعد القراءة):</b> الاستعداد الذهني، الهدوء تحت الضغط، العمل بروح الفريق ("Teamwork makes the dream work")، والاهتمام بالمريض (راحة Mr. Ramy بعد الجراحة).',
'<b>Idiom Tip:</b> التعبير الاصطلاحي (idiom) عبارة ثابتة معناها لا يُفهم من كلماتها منفردة. مثال الدرس: <i>spring into action</i> = يبدأ العمل أو الاستجابة بسرعة. <i>The victim arrived and the team sprang into action.</i> وفي النص: <i>the team springs into action</i> و <i>Teamwork makes the dream work</i> (العمل الجماعي يحقق الأحلام).',
'<b>مفردات الدرس بمعانيها كما في الدرس:</b>'+V([['shift','a set period of time that a person works (hospitals, factories)'],['buzz','the sound of many people talking or machines working'],['administer','to give medicine or treatment to someone'],['attention','care or notice given to someone or something'],['victim','a person who has been hurt, killed, or affected by something bad'],['chaos','a state of complete confusion and disorder'],['heartbreaking','very sad or upsetting'],['rewarding','giving a feeling of satisfaction because you helped someone'],['rollercoaster','a situation with many ups and downs, often emotional']]),
'<b>حل التدريب (الإجابات من إعداد التطبيق):</b> 1 beep (صوت إنذار السيارة)، 2 kick off (المباراة تبدأ)، 3 medication، 4 chaos، 5 victim، 6 buzz (أجواء حماس).',
'<b>أسئلة Think about this بإجابات نموذجية:</b> (1) تبدأ بالقهوة وتتهيأ ذهنيًا وتراجع الملفات؛ الاستعداد يجعلها تتعامل مع المفاجآت. (2) تعطي الأدوية وتساعد الأطباء في الطوارئ. (3) الفريق "يقفز للعمل" ويتعاون بهدوء. (4) لأنها رغم المواقف المحزنة تشعر أنها أفادت الناس.'],
sum:['النص: يوم ممرضة في وردية 12 ساعة، الفريق، الطوارئ.','spring into action = يبدأ بسرعة. Teamwork makes the dream work.','مفردات: shift, buzz, administer, victim, chaos, heartbreaking, rewarding, rollercoaster.','الإجابات المكتوبة هنا من إعداد التطبيق.'],
q:[{q:'"Rewarding" in the text means:',o:['giving satisfaction','very tiring','very boring','very expensive'],a:0},{q:'To administer medication means to:',o:['hide it','give it','buy it','forget it'],a:1},{q:'The team "sprang into action" means they:',o:['stopped working','started quickly','went home','were afraid'],a:1}]},
{t:'Lesson 2: Emergency Call (Listening & Vocabulary)',src:null,pdfs:[{"k": "شرح", "t": "إنجليزي - الوحدة 1 - الدرس 2 - شرح", "p": "units/en/en_u1_l2_sharh.pdf", "mb": 0.23}, {"k": "ملخص", "t": "إنجليزي - الوحدة 1 - الدرس 2 - ملخص", "p": "units/en/en_u1_l2_molakhas.pdf", "mb": 0.12}, {"k": "أسئلة", "t": "إنجليزي - الوحدة 1 - الدرس 2 - أسئلة", "p": "units/en/en_u1_l2_asela.pdf", "mb": 0.17}, {"k": "إجابات", "t": "إنجليزي - الوحدة 1 - الدرس 2 - إجابات", "p": "units/en/en_u1_l2_egabat.pdf", "mb": 0.26}, {"k": "مراجعة", "t": "إنجليزي - الوحدة 1 - الدرس 2 - مراجعة", "p": "units/en/en_u1_l2_moragaa.pdf", "mb": 0.14}],
long:['<b>فكرة الدرس:</b> الاستماع لمكالمة طوارئ (123 في مصر كما يذكر الدرس في نشاط Role-Play). الصوت غير متاح داخل الملف، لذلك لا أقدر أن أكتب إجابات الاستماع (True/False) بشكل مؤكد؛ سأعرض المفردات والتمارين القابلة للحل من النص المكتوب.',
'<b>مفردات الدرس:</b>'+V([['collapse','fall down suddenly, usually because of illness or weakness'],['grab','take or hold something quickly and strongly'],['chest','the front part of the body between the neck and the stomach'],['pulse','the regular beating of the heart that you can feel on your wrist or neck'],['CPR','an emergency procedure that uses chest compressions to help someone whose heart has stopped'],['consciousness','the state of being awake and aware of what is happening around you'],['paramedics','medical professionals who give emergency care and take people to hospital by ambulance']]),
'<b>حل التدريب (من إعداد التطبيق):</b> 1 pulse، 2 CPR، 3 grab، 4 collapsed، 5 chest، 6 paramedics.',
'<b>أسئلة Before you start:</b> الرقم المطلوب لطلب الإسعاف: الدرس يذكر نشاط مكالمة 123. التفاصيل المهمة للمشغل: مكان الحادث، حالة المريض (واعٍ أم لا، يتنفس أم لا)، العمر، ماذا حدث، والأدوية التي يتناولها.',
'<b>Role-Play (نشاط 5 في الدرس):</b> مثّل مكالمة 123 مع إضافة تفاصيل مثل "Has he eaten anything unusual?" واستخدم المضارع للوصف الحالي.'],
sum:['مفردات: collapse, grab, chest, pulse, CPR, consciousness, paramedics.','في مكالمة الطوارئ: المكان، الحالة، واعٍ؟ يتنفس؟','إجابات الاستماع تحتاج الصوت وغير متاحة هنا.'],
q:[{q:'The lifeguard checked the man\'s ___ before first aid.',o:['pulse','CPR','chest','paramedics'],a:0},{q:'___ is an emergency procedure using chest compressions.',o:['Pulse','Consciousness','CPR','Collapse'],a:2}]},
{t:'Lesson 3: Tired Hands, Caring Hearts (Language in Context)',src:null,pdfs:[{"k": "شرح", "t": "إنجليزي - الوحدة 1 - الدرس 3 - شرح", "p": "units/en/en_u1_l3_sharh.pdf", "mb": 0.29}, {"k": "ملخص", "t": "إنجليزي - الوحدة 1 - الدرس 3 - ملخص", "p": "units/en/en_u1_l3_molakhas.pdf", "mb": 0.11}, {"k": "أسئلة", "t": "إنجليزي - الوحدة 1 - الدرس 3 - أسئلة", "p": "units/en/en_u1_l3_asela.pdf", "mb": 0.17}, {"k": "إجابات", "t": "إنجليزي - الوحدة 1 - الدرس 3 - إجابات", "p": "units/en/en_u1_l3_egabat.pdf", "mb": 0.27}, {"k": "مراجعة", "t": "إنجليزي - الوحدة 1 - الدرس 3 - مراجعة", "p": "units/en/en_u1_l3_moragaa.pdf", "mb": 0.12}],
long:['<b>القاعدة:</b> Present Perfect Simple (معلوم ومجهول) وPresent Perfect Continuous. الشرح الكامل في الدرس الأول من الوحدة (قسم Grammar).',
'<b>حل التدريب — الإجابات من إعداد التطبيق:</b> 1 have worked، 2 have been supporting، 3 have improved، 4 received.',
'<b>التدريب: صحح الخطأ:</b> (1) I have been studying all night. (2) She has known him for 10 years (known وليس know). (3) How many times have you seen that movie? (مع العدد نستخدم Simple). (4) School has been improved with technology (has been). (5) He\'s out of breath because he has been running.',
'<b>التدريب: حوّل إلى المبني للمجهول:</b> (1) My bicycle has been stolen. (2) A new hospital has recently been built. (3) The essays haven\'t been written yet. (4) Too much sugar has been consumed.',
'<b>التدريب:</b> 1 have you been learning (أو have you learned)، 2 have never seen، 3 have been working، 4 have introduced، 5 have been learning (الجملة تذكر attending).',
'<b>التدريب:</b> 1 b (have treated)، 2 b (have/seen)، 3 a (gone)، 4 d (have been working)، 5 d (has been studying).',
'<b>True/False (استماع):</b> الإجابات تعتمد على الصوت، لكن عبارات الدرس نفسها تلمّح أن الأطباء عملوا ساعات طويلة والممرضات يرعين نفس المرضى لأسابيع. لا أقدر أؤكد الإجابات النهائية دون الاستماع.'],
sum:['Simple: have/has + p.p. Continuous: have/has been + V-ing.','Passive: have/has been + p.p.','أخطاء شائعة: has know ✗ → has known ✓، have be improved ✗.','مع How many times نستخدم Simple.'],
q:[{q:'She ___ him for 10 years.',o:['has know','has known','is knowing','have known'],a:1},{q:'My bicycle ___ stolen.',o:['has','has been','have been','is'],a:1},{q:'How many times ___ you seen that movie?',o:['have','has','are','did'],a:0}]},
{t:'Lesson 4: Beyond the White Coat (Reading)',src:null,pdfs:[{"k": "شرح", "t": "إنجليزي - الوحدة 1 - الدرس 4 - شرح", "p": "units/en/en_u1_l4_sharh.pdf", "mb": 0.27}, {"k": "ملخص", "t": "إنجليزي - الوحدة 1 - الدرس 4 - ملخص", "p": "units/en/en_u1_l4_molakhas.pdf", "mb": 0.12}, {"k": "أسئلة", "t": "إنجليزي - الوحدة 1 - الدرس 4 - أسئلة", "p": "units/en/en_u1_l4_asela.pdf", "mb": 0.16}, {"k": "إجابات", "t": "إنجليزي - الوحدة 1 - الدرس 4 - إجابات", "p": "units/en/en_u1_l4_egabat.pdf", "mb": 0.25}, {"k": "مراجعة", "t": "إنجليزي - الوحدة 1 - الدرس 4 - مراجعة", "p": "units/en/en_u1_l4_moragaa.pdf", "mb": 0.13}],
long:['<b>نص القراءة:</b> ليلة في غرفة طوارئ ممطرة: حادث سيارة، مراهق بذراع مكسورة، عامل بناء شاحب، ممرضة Noura هادئة تعطي تعليمات، وطفل ابتلع عملة تُستخرج بمنظار مرن، ثم يعود الهدوء مع الصباح.',
'<b>الـ idioms:</b>'+V([['It rained cats and dogs','It rained very heavily.'],['Soaked to the skin','Completely wet from head to toe.'],['Jump into action','Start doing something quickly and with energy.'],['Pale as a ghost','Extremely pale, usually because of fear, shock, or illness.']]),
'<b>إجابات التدريب (من النص):</b> 1 b (had lost a lot of blood: الدرس يقول pale as a ghost وهو يمسك يده النازفة)، 2 c (removed the coin using a scope)، 3 c (calm and confident)، 4 a (exhausted but ... الدرس يقول "exhausted"؛ الخيار الأقرب a).',
'<b>التدريب (إجابات نموذجية):</b> (1) Teamwork in the ER / A Night of Teamwork. (2) كل عضو يؤدي دوره فنجا المريض والطفل ("Teamwork saved him"). (3) فوضى وأصوات أنين وأجهزة تصفر، ثم هدوء مع شروق الشمس. (4) خوف وإلحاح وارتياح وتعب، وتعاملوا معه بالتعاون.',
'<b>التدريب (جمل الدرس):</b> 1 swallow، 2 groan (أو moan)، 3 cry out، 4 clutch.',
'<b>Comprehension Tip:</b> حدد الفكرة الرئيسية، ثم التفاصيل الداعمة، ثم افهم بنية النص (ترتيب زمني أو سبب ونتيجة أو مقارنة).'],
sum:['القصة: ليلة طوارئ، الفريق ينقذ مريضًا وطفلًا.','Idioms: cats and dogs, soaked to the skin, jump into action, pale as a ghost.','Comprehension: الفكرة الرئيسية ← التفاصيل ← البنية.'],
q:[{q:'The child had swallowed a ___.',o:['coin','key','pill','button'],a:0},{q:'"Pale as a ghost" means:',o:['very pale from fear or illness','very tall','very angry','very strong'],a:0},{q:'Nurse Noura was ___ under pressure.',o:['panicked','calm','silent','angry'],a:1}]},
{t:'Lesson 5: My Blog Post (Writing)',src:null,pdfs:[{"k": "شرح", "t": "إنجليزي - الوحدة 1 - الدرس 5 - شرح", "p": "units/en/en_u1_l5_sharh.pdf", "mb": 0.28}, {"k": "ملخص", "t": "إنجليزي - الوحدة 1 - الدرس 5 - ملخص", "p": "units/en/en_u1_l5_molakhas.pdf", "mb": 0.12}, {"k": "أسئلة", "t": "إنجليزي - الوحدة 1 - الدرس 5 - أسئلة", "p": "units/en/en_u1_l5_asela.pdf", "mb": 0.16}, {"k": "إجابات", "t": "إنجليزي - الوحدة 1 - الدرس 5 - إجابات", "p": "units/en/en_u1_l5_egabat.pdf", "mb": 0.25}, {"k": "مراجعة", "t": "إنجليزي - الوحدة 1 - الدرس 5 - مراجعة", "p": "units/en/en_u1_l5_moragaa.pdf", "mb": 0.11}],
long:['<b>بنية البلوج:</b> 1) Catchy Title لجذب القارئ. 2) Introduction (فقرة أو فقرتان) تعرّف بالموضوع وتشدّ القارئ. 3) Main Body (من 2 إلى 4 فقرات) تطور الأفكار بالتفاصيل. 4) Conclusion (فقرة أو فقرتان) تلخص وتختم بفكرة وسؤال للقارئ.',
'<b>Tip:</b> البلوج مقال على مدونة؛ أسلوبه غير رسمي أو شبه رسمي، جذاب، عن موضوع محدد، وليس طويلًا.',
'<b>تحليل النموذج "My Unwelcome Visitor":</b> Title: My Unwelcome Visitor: A Recent Cold Experience. Introduction: "Hello everyone! ... small cough". Body: تفاقم الأعراض ثم الذهاب للطبيب وما فعله. Conclusion: "Now, I am healthy again..." وسؤال للقراء. و"Unwelcome Visitor" = نزلة البرد.',
'<b>مهمة الكتابة:</b> بلوج 180-200 كلمة عن "My Favorite Way to Relax After a Busy Day".',
'<b>نموذج مساعد (من إعداد التطبيق):</b> <p class="en">After a busy day, my favorite way to relax is listening to calm music. Hello everyone! Today I want to share how I recharge... (مقدمة). First, I put on my headphones... Second, I make a cup of tea... (جسم). Overall, these small habits help me feel calm. What is your favorite way to relax? (خاتمة).</p>'],
sum:['Title, Introduction, Main Body, Conclusion.','أسلوب غير رسمي، جذاب، موضوع واحد.','المطلوب: 180-200 كلمة.'],
q:[{q:'A blog post usually ends with:',o:['a conclusion','a title','a table','a quiz'],a:0}]}
];
})();


;
/* ===== en_u2.js ===== */
(function(){
const V=(rows)=>'<table class="vt en"><tr><th>Word</th><th>Meaning</th></tr>'+rows.map(r=>`<tr><td><b>${r[0]}</b></td><td>${r[1]}</td></tr>`).join('')+'</table>';
const AP='<b>الإجابات من إعداد التطبيق (ليست مفتاح الوزارة).</b> ';
const U=window.SUBJ_EN.units[1];
U.lessons=[
{t:'Lesson 1: Machines in Egypt: Past and Present (Reading)',src:null,pdfs:[{"k": "شرح", "t": "إنجليزي - الوحدة 2 - الدرس 1 - شرح", "p": "units/en/en_u2_l1_sharh.pdf", "mb": 0.25}, {"k": "ملخص", "t": "إنجليزي - الوحدة 2 - الدرس 1 - ملخص", "p": "units/en/en_u2_l1_molakhas.pdf", "mb": 0.12}, {"k": "أسئلة", "t": "إنجليزي - الوحدة 2 - الدرس 1 - أسئلة", "p": "units/en/en_u2_l1_asela.pdf", "mb": 0.16}, {"k": "إجابات", "t": "إنجليزي - الوحدة 2 - الدرس 1 - إجابات", "p": "units/en/en_u2_l1_egabat.pdf", "mb": 0.26}, {"k": "مراجعة", "t": "إنجليزي - الوحدة 2 - الدرس 1 - مراجعة", "p": "units/en/en_u2_l1_moragaa.pdf", "mb": 0.13}],
long:['<b>فكرة النص:</b> تاريخ مصر مع الآلات: في العصور القديمة استخدم المصريون الآلات البسيطة كالروافع والمنحدرات لبناء الأهرامات؛ في عصر الثورة الصناعية استوردت مصر آلات أوروبية (محالج القطن والمحركات البخارية) فغيّرت الزراعة والنقل لكن اختفت بعض الحرف التقليدية؛ واليوم تتبنى مصر الحواسيب والطاقة المتجددة والذكاء الاصطناعي والروبوتات، وتستخدم المتاحف المسح ثلاثي الأبعاد للحفاظ على الآثار.',
'<b>الفكرة الرئيسية:</b> مصر تمزج القديم بالحديث، والآلات تربط التاريخ بالحياة الحديثة.',
'<b>Idioms Tip:</b>'+V([['lay the groundwork','to make the preparations necessary for something to happen or succeed later'],['full steam ahead','to proceed with as much speed and energy as possible']]),
'<b>مفردات بمعانيها:</b>'+V([['dynasty','a ruling family that holds power for several generations'],['sophisticated','complex or advanced in design, understanding, or technology'],['cotton gin','a machine invented to quickly separate cotton fibers from seeds'],['adopt','to accept or support an idea, belief, or way of doing something'],['initiative','an important first step or plan to achieve a goal'],['infrastructure','the basic systems and structures a country needs to operate']]),
AP+'<b>إجابات أسئلة 3a:</b> (1) levers and ramps (الروافع والمنحدرات). (2) استوردت مصر آلات أوروبية مثل محالج القطن والمحركات البخارية فغيّرت الزراعة والنقل، لكن اختفت بعض الحرف التقليدية. (3) يخشون أن تحل الآلات محل العمالة البشرية. (4) باستخدام الذكاء الاصطناعي والروبوتات والأتمتة والبنية الذكية، ومسح المتاحف ثلاثي الأبعاد للآثار.',
'<b>نشاط Speaking:</b> صمّم آلة تحل مشكلة في مصر (مثل ري يعمل بالطاقة الشمسية) وقدّمها: ماذا تفعل؟ كيف تفيد الناس؟ وهل قد تسبب مشكلات؟'],
sum:['الآلات البسيطة (روافع، منحدرات) ← الثورة الصناعية ← الذكاء الاصطناعي.','lay the groundwork = يمهد. full steam ahead = بأقصى سرعة.','مفردات: dynasty, sophisticated, cotton gin, adopt, initiative, infrastructure.'],
q:[{q:'"Initiative" means:',o:['an important first step or plan','a ruling family','a machine','basic systems'],a:0},{q:'Ancient Egyptians used ___ to build pyramids.',o:['levers and ramps','steam engines','robots','cotton gins'],a:0},{q:'"Full steam ahead" means:',o:['proceed with speed and energy','stop working','cook food','slow down'],a:0}]},
{t:'Lesson 2: Technical Support Call (Listening & Vocabulary)',src:null,pdfs:[{"k": "شرح", "t": "إنجليزي - الوحدة 2 - الدرس 2 - شرح", "p": "units/en/en_u2_l2_sharh.pdf", "mb": 0.23}, {"k": "ملخص", "t": "إنجليزي - الوحدة 2 - الدرس 2 - ملخص", "p": "units/en/en_u2_l2_molakhas.pdf", "mb": 0.12}, {"k": "أسئلة", "t": "إنجليزي - الوحدة 2 - الدرس 2 - أسئلة", "p": "units/en/en_u2_l2_asela.pdf", "mb": 0.16}, {"k": "إجابات", "t": "إنجليزي - الوحدة 2 - الدرس 2 - إجابات", "p": "units/en/en_u2_l2_egabat.pdf", "mb": 0.25}, {"k": "مراجعة", "t": "إنجليزي - الوحدة 2 - الدرس 2 - مراجعة", "p": "units/en/en_u2_l2_moragaa.pdf", "mb": 0.13}],
long:['<b>فكرة الدرس:</b> مكالمة دعم فني حول طابعة (الاسم المذكور في الأسئلة: Rania) تظهر "offline". الصوت غير موجود في الملف، لذلك لا أقدر أن أعطي إجابات أسئلة الاستماع (الأسماء، T/F)؛ هذه تحتاج الاستماع للتسجيل مع المعلم.',
'<b>مفردات:</b>'+V([['drivers','software that helps devices work'],['version','one form of something that is slightly different to other forms'],['right-click','press the right mouse button'],['troubleshoot','fix problems step by step'],['urgency','importance requiring rapid action'],['cables','wires used to connect devices'],['offline','not connected to the network']]),
AP+'<b>حل التدريب:</b> 1 urgency، 2 drivers، 3 troubleshoot، 4 offline، 5 updated، 6 technician.',
'<b>عبارات Role-Play:</b> Customer: "Hello, I need help with…" / "It\'s not working because…" / "What should I do?" Technician: "Can you check…?" / "Please try…" / "That should solve the issue."'],
sum:['مفردات: drivers, version, right-click, troubleshoot, urgency, cables, offline.','لغة المكالمة: I need help with… / Can you check…? / Please try… / That should solve the issue.','إجابات الاستماع غير متاحة بدون الصوت.'],
q:[{q:'To "troubleshoot" means to:',o:['fix problems step by step','break a device','turn off a device','buy a printer'],a:0},{q:'"Offline" means:',o:['not connected to the network','very expensive','very fast','broken'],a:0},{q:'The software that helps devices work is called:',o:['drivers','cables','version','urgency'],a:0}]},
{t:'Lesson 3: The Role of Machines (Grammar: Reported Speech)',src:null,pdfs:[{"k": "شرح", "t": "إنجليزي - الوحدة 2 - الدرس 3 - شرح", "p": "units/en/en_u2_l3_sharh.pdf", "mb": 0.28}, {"k": "ملخص", "t": "إنجليزي - الوحدة 2 - الدرس 3 - ملخص", "p": "units/en/en_u2_l3_molakhas.pdf", "mb": 0.18}, {"k": "أسئلة", "t": "إنجليزي - الوحدة 2 - الدرس 3 - أسئلة", "p": "units/en/en_u2_l3_asela.pdf", "mb": 0.16}, {"k": "إجابات", "t": "إنجليزي - الوحدة 2 - الدرس 3 - إجابات", "p": "units/en/en_u2_l3_egabat.pdf", "mb": 0.25}, {"k": "مراجعة", "t": "إنجليزي - الوحدة 2 - الدرس 3 - مراجعة", "p": "units/en/en_u2_l3_moragaa.pdf", "mb": 0.13}],
long:['<b>الكلام المنقول للجمل الخبرية (من Language Tip):</b> بدل الكلام الحرفي نغيّر الجملة قليلًا: Dr. Ali said, "Machines help people work faster." ← Dr. Ali said that machines helped people work faster. نغيّر الضمائر (I ← he/she، we ← they)، و that اختيارية بعد said/told/explained، ونغيّر الفعل: <b>present → past</b>، و<b>past → past / past perfect</b>.',
'<b>الأوامر والطلبات:</b> Subject + told/ordered/asked/warned + object + <b>to / not to</b> + infinitive. Direct: "Turn off the machine!" ← The supervisor told me to turn off the machine. Direct: "Don\'t touch the controls!" ← She warned us not to touch the controls. الطلب: "Could you check the system?" ← He asked me to check the system.',
AP+'<b>التدريب:</b> (1) The engineer said (that) they used solar energy. (2) The teacher said (that) ancient Egyptians had built the pyramids. (3) The historian said (that) they had made a 3D model of the temple. (4) He said (that) they would visit the museum the next day.',
'<b>التدريب:</b> 1 d (had built)، 2 b (had been built)، 3 b (made).',
'<b>"Change to Reported Speech" في الاستماع:</b> (1) The doctor said (that) machines helped him detect illnesses more quickly. (2) The manager said (that) machines could work all day without getting tired. (3) The teacher said (that) machines might cause accidents if not used carefully (might تبقى كما هي).',
'<b>التدريب (أوامر):</b> (1) The teacher asked us/me to write our/my name(s). (2) The guide told/warned us not to touch the ancient statue. (3) He told me to turn off the lights. (4) The doctor told me to take that medicine twice a day.',
'<b>التدريب:</b> 1 c (not to drive)، 2 b (to write)، 3 b (to do).',
'<b>خطأ شائع:</b> "told me don\'t" ✗ و "not drive" ✗؛ الصحيح <i>not to</i> + مصدر.',
'<b>نشاط Speaking:</b> أحدهما يعطي تعليمات تشغيل طابعة والآخر ينفذ ثم ينقلها: "Ahmed instructed me to… He also advised me to… Finally, he warned me not to…"'],
sum:['خبرية: خطوة للخلف (present→past، past→past perfect)، تغيير الضمائر، that اختيارية.','أوامر/طلبات: told/asked/warned + object + (not) to + V.','modals: will→would، can→could، might تبقى.'],
q:[{q:'The police officer told us ___ without a seat belt.',o:['not drive','to not drive','not to drive','don\'t drive'],a:2},{q:'"We use solar energy," the engineer said. → The engineer said (that) they ___ solar energy.',o:['use','used','will use','have used'],a:1},{q:'He asked me ___ the report.',o:['writing','to write','write','wrote'],a:1}]},
{t:'Lesson 4: Our Machine-Driven World (Reading)',src:null,pdfs:[{"k": "شرح", "t": "إنجليزي - الوحدة 2 - الدرس 4 - شرح", "p": "units/en/en_u2_l4_sharh.pdf", "mb": 0.26}, {"k": "ملخص", "t": "إنجليزي - الوحدة 2 - الدرس 4 - ملخص", "p": "units/en/en_u2_l4_molakhas.pdf", "mb": 0.18}, {"k": "أسئلة", "t": "إنجليزي - الوحدة 2 - الدرس 4 - أسئلة", "p": "units/en/en_u2_l4_asela.pdf", "mb": 0.16}, {"k": "إجابات", "t": "إنجليزي - الوحدة 2 - الدرس 4 - إجابات", "p": "units/en/en_u2_l4_egabat.pdf", "mb": 0.25}, {"k": "مراجعة", "t": "إنجليزي - الوحدة 2 - الدرس 4 - مراجعة", "p": "units/en/en_u2_l4_moragaa.pdf", "mb": 0.14}],
long:['<b>فكرة النص:</b> الآلات جزء من روتيننا: المنبه والغلاية والمترو، الأجهزة المنزلية (غسالة، ميكروويف، مكنسة) توفر الوقت، وفي العمل الحواسيب والروبوتات تجعلنا أسرع وأدق (مدير مصنع: الإنتاج تضاعف بالأنظمة الآلية)، والساعات الذكية تتابع صحتنا. لكن البعض يخشى الاعتماد الزائد: لو تعطلت التكنولوجيا قد "تتوقف حياتنا". الخلاصة: يجب أن <b>نتحكم</b> بالآلات لا أن تتحكم بنا.',
'<b>Comprehension / Context Clues Tip:</b> عند مواجهة كلمة جديدة لا تفتح القاموس فورًا؛ انظر إلى الكلمات والجمل المحيطة فالسياق يعطي مفتاح المعنى.',
AP+'<b>إجابات 3b:</b> 1 c (Smartwatch لم تُذكر في قسم المنزل بل في قسم الصحة)، 2 a (done by machines with little human help)، 3 b (rely on machines)، 4 b (stop completely).',
'<b>أسئلة 3a (إجابات نموذجية):</b> (1) Machines are part of our daily life and make it easier, but we must control them. (2) The author is positive but careful: machines help, but we should not depend on them too much. (3) In workplaces, machines help people work faster and more accurately. (4,5,6) رأي شخصي: خطر الاعتماد الزائد ضعف المهارات (مثل الكتابة بدون المدقق الإملائي)، والحل أن نستخدم الآلة كأداة ونحافظ على التفكير واتخاذ القرار.',
AP+'<b>مفردات 4:</b> 1 track، 2 appliances، 3 automated، 4 household، 5 standstill.'],
sum:['الآلات في البيت والعمل والصحة.','الاعتماد الزائد خطر: standstill = توقف تام.','المؤلف: الآلات تخدمنا ولا تحكمنا.','Context clues: استنتج المعنى من الجمل المحيطة.'],
q:[{q:'"Automated" means done ___.',o:['by machines with little human help','by hand','without electricity','only at night'],a:0},{q:'"Come to a standstill" suggests life would ___.',o:['stop completely','be faster','be healthier','be more fun'],a:0},{q:'Which is NOT in the home section?',o:['Washing machine','Smartwatch','Microwave','Vacuum cleaner'],a:1}]},
{t:'Lesson 5: For or Against? (Writing: Argumentative Essay)',src:null,pdfs:[{"k": "شرح", "t": "إنجليزي - الوحدة 2 - الدرس 5 - شرح", "p": "units/en/en_u2_l5_sharh.pdf", "mb": 0.24}, {"k": "ملخص", "t": "إنجليزي - الوحدة 2 - الدرس 5 - ملخص", "p": "units/en/en_u2_l5_molakhas.pdf", "mb": 0.13}, {"k": "أسئلة", "t": "إنجليزي - الوحدة 2 - الدرس 5 - أسئلة", "p": "units/en/en_u2_l5_asela.pdf", "mb": 0.16}, {"k": "إجابات", "t": "إنجليزي - الوحدة 2 - الدرس 5 - إجابات", "p": "units/en/en_u2_l5_egabat.pdf", "mb": 0.25}, {"k": "مراجعة", "t": "إنجليزي - الوحدة 2 - الدرس 5 - مراجعة", "p": "units/en/en_u2_l5_moragaa.pdf", "mb": 0.12}],
long:['<b>الهيكل:</b> 1) Introduction: قدّم الموضوع وخلفية واذكر ادعاءك (thesis). 2) Body 1: أول سبب مع أمثلة. 3) Body 2: سبب ثانٍ بأدلة. 4) Opposing View: اذكر الرأي المعاكس وبيّن لماذا تخالفه. 5) Conclusion: أعد ادعاءك ولخّص.',
'<b>عبارات الدرس:</b> <p class="en"><b>Claim:</b> I believe that… / In my opinion… / I think it is clear that…<br><b>Support:</b> Firstly,… / Another reason is… / For example,…<br><b>Other side:</b> Some people say that… / It is argued that… / On the other hand,…<br><b>Refute:</b> However, I disagree because… / This may be true, but… / I believe this is not strong enough because…<br><b>Conclude:</b> In conclusion,… / To sum up,… / That\'s why I believe…</p>',
AP+'<b>التدريب (مطابقة):</b> Stating your claim ← "I believe that students should not use phones in class." | Giving a reason ← "Firstly, phones can distract students from the teacher." | Opposing an idea ← "On the other hand, some people think phones are useful for learning." | Concluding ← "In conclusion, phones can be helpful but are often a distraction."',
'<b>التدريب (تسمية فقرات مقال الزي المدرسي):</b> Title: Should Students Wear School Uniforms? | Introduction: "Many schools require students to wear uniforms…" | Body 1: "Firstly, uniforms help students focus…" | Body 2: "Secondly, they make everyone feel equal…" | Opposing view: "Some people say uniforms limit personal expression…" | Conclusion: "In conclusion, school uniforms are helpful…"',
AP+'<b>التدريب (الروابط) بالترتيب:</b> however, Firstly, for example, On the other hand, because, In conclusion.',
'<b>المهمة:</b> مقال جدلي 180-200 كلمة: "Should Mobile Phones be Allowed in Class?"',
'<b>نموذج هيكلي (من إعداد التطبيق):</b> <p class="en">Intro: Mobile phones are everywhere, but should students use them in class? I believe phones should be limited. Body 1: Firstly, phones distract students. For example, notifications... Body 2: Another reason is cheating... Opposing: Some people say phones help learning. However, I disagree because teachers can provide the same tools in labs. Conclusion: In conclusion, phones should be allowed only for learning tasks.</p>'],
sum:['5 أجزاء: Intro، Body 1، Body 2، Opposing view، Conclusion.','عبارات: I believe that / Firstly / On the other hand / However, I disagree because / In conclusion.','الحجم المطلوب 180-200 كلمة.'],
q:[{q:'Which phrase introduces the other side?',o:['In conclusion','On the other hand','Firstly','I believe that'],a:1},{q:'The opposing view paragraph should ___.',o:['mention the other side and explain why you disagree','repeat the title','list vocabulary','be omitted'],a:0}]}
];
})();


;
/* ===== en_u3.js ===== */
(function(){
const V=(rows)=>'<table class="vt en"><tr><th>Word</th><th>Meaning</th></tr>'+rows.map(r=>`<tr><td><b>${r[0]}</b></td><td>${r[1]}</td></tr>`).join('')+'</table>';
const AP='<b>الإجابات من إعداد التطبيق (ليست مفتاح الوزارة).</b> ';
const U=window.SUBJ_EN.units[2];
U.lessons=[
{t:'Lesson 1: Climate Justice and Global Activism (Reading)',src:null,
long:['<b>فكرة النص:</b> تغير المناخ ليس أزمة بيئية فقط بل قضية <b>عدالة عالمية</b>. الدول الصناعية مسؤولة عن معظم انبعاثات الغازات الدفيئة، لكن المجتمعات منخفضة الدخل والمهمشة (خاصة في الجنوب العالمي) هي التي "تتحمل العبء الأكبر": ارتفاع مستوى البحر، جفاف طويل، نقص غذاء، وأحداث طقس متطرفة. العدالة المناخية تطالب بسياسات عادلة وقرارات مشتركة وتعاون، فمن يسبب أقل ضرر يجب ألا يعاني أكثر. والشباب يعملون عبر مبادرات مثل "Youth Climate Lab" (مشروعات طاقة مستدامة وبرامج تقليل النفايات، شمسية مجتمعية وحملات تدوير).',
'<b>Idioms:</b>'+V([['bear the brunt','to suffer the worst part of something bad (formal)'],['take the heat','to accept criticism or blame (informal)'],['shoulder the burden','to take responsibility for something difficult or unpleasant (formal)'],['face the music','to accept the unpleasant results of your actions (informal)']]),
'<b>Compound Nouns (Tip الدرس):</b> اسمان معًا يكوّنان معنى واحدًا والأول يصف الثاني: climate change, greenhouse gas, carbon footprint, energy efficiency, rainfall pattern.',
'<b>مفردات التدريب:</b> '+V([['bear the brunt','suffer the worst part of something'],['greenhouse gas emissions','pollution that traps heat in the Earth\'s atmosphere'],['marginalized communities','groups with little power or resources'],['equity','fairness or equal treatment']]),
AP+'<b>3a:</b> 1 c (immediate and ambitious climate action: الخيار الأنسب للسياق)، 2 b (to suffer the worst effects). <b>3b:</b> (1) المجتمعات منخفضة الدخل والمهمشة خاصة في الجنوب العالمي. (2) أن لا يمكن تجاهل هذه الآثار، وأن العدل والإنصاف والتعاون شرط لأي حل.',
'<b>Reading Tip:</b> لخّص كل فقرة في جملة، وانتبه لعلاقات السبب والنتيجة (مَن تسبب؟ مَن يعاني؟) وللروابط while / even though / as a result / so.'],
sum:['العدالة المناخية: من يسبب أقل يجب ألا يعاني أكثر.','bear the brunt, take the heat, shoulder the burden, face the music.','Compound nouns: climate change, greenhouse gas, carbon footprint.','Cause & effect connectors: while, even though, as a result, so.'],
q:[{q:'"Equity" means:',o:['fairness or equal treatment','pollution','a machine','a river'],a:0},{q:'"Bear the brunt" means:',o:['suffer the worst part','create the solution','avoid blame','support financially'],a:0},{q:'Who suffers most from climate change according to the text?',o:['Low-income and marginalized communities','Industrialized nations','Tourists','Big companies'],a:0}]},
{t:'Lesson 2: An Interview with a Meteorologist (Listening & Vocabulary)',src:null,
long:['<b>فكرة الدرس:</b> مقابلة إذاعية مع خبير أرصاد (اسمه Tamer في أسئلة الدرس) عن طقس مصر. الصوت غير متاح في الملف فلا أجيب أسئلة الاستماع (ما هي مهمة الأرصادي؟ ... إلخ).',
'<b>Weather Expressions Tips:</b>'+V([['scorching hot','very hot'],['boiling','extremely hot'],['baking','very sunny and hot'],['freezing cold','very cold'],['chilly','a little cold'],['pouring with rain','raining heavily'],['humid','hot and wet'],['stormy','with strong winds and rain'],['foggy','with thick mist in the air'],['overcast','cloudy and grey']]),
'<b>مفردات التدريب (تعريفات الدرس بالترتيب):</b> '+V([['heat wave','a very long period of dangerously hot weather'],['meteorologist','someone who studies or predicts the weather'],['forecast','the prediction of future weather conditions'],['extreme weather','a weather condition that is unusually strong, dangerous, or destructive'],['scorching','very hot'],['pessimistic','expecting a bad or negative outcome']]),
AP+'<b>التدريب:</b> 1 meteorologist، 2 scorching، 3 heat wave، 4 extreme weather، 5 forecast، 6 pessimistic.'],
sum:['عبارات الطقس: scorching, boiling, chilly, humid, stormy, foggy, overcast.','heat wave, meteorologist, forecast, extreme weather, pessimistic.','أسئلة الاستماع تحتاج الصوت.'],
q:[{q:'A meteorologist is someone who:',o:['studies or predicts the weather','builds houses','treats patients','teaches English'],a:0},{q:'"Chilly" means:',o:['a little cold','very hot','raining heavily','foggy'],a:0},{q:'"Pessimistic" means:',o:['expecting a bad outcome','very happy','very hot','fair'],a:0}]},
{t:'Lesson 3: Climate Change and Coastal Cities (Grammar: Modals of Deduction, Blame & Regret)',src:null,
long:['<b>جدول الدرس (Present Deduction):</b> <p class="en" dir="ltr" style="direction:ltr;text-align:left">must + base verb = 95-100% sure it\'s true<br>may / could + base verb = 50% possibility<br>might + base verb = 30% possibility<br>can\'t + base verb = 95-100% sure it\'s NOT true</p>',
'<b>Past Deduction:</b> <p class="en">must have + p.p = we are near certain it happened<br>may have + p.p = we are uncertain it happened<br>might have + p.p = we are very uncertain it happened<br>can\'t have + p.p = we are certain it did not happen</p>',
'<b>Blame or regret:</b> <b>should have + p.p</b> / <b>shouldn\'t have + p.p</b>. مثال الدرس: You should have finished this task 3 hours ago. أما <b>should + base verb</b> فهي نصيحة للحاضر والمستقبل (Families should take precautions).',
'<b>جمل الدرس النموذجية:</b> The waves must be stronger than before because they sometimes reach the streets. / The fishermen might need to change their work methods. / The risks can\'t be completely avoided. / Fishermen should have prepared earlier. / The state should have invested in sea walls many years ago.',
AP+'<b>التدريب (Present):</b> 1 can\'t (الأنوار مطفأة)، 2 must (تعبوا بعد المشي)، 3 can\'t (الخريطة تظهر أننا لا زلنا بعيدين).',
'<b>التدريب (Past):</b> 1 must have، 2 can\'t have، 3 may/might have (الجملة تقول "It\'s likely").',
'<b>التدريب:</b> 1 can\'t have caused، 2 must have experienced، 3 might/must feel (افتراض حاضر).',
'<b>التدريب:</b> 1 should go، 2 should have helped، 3 should have taken، 4 should listen (نصيحة) أو should have listened (ندم)، 5 should eat.',
'<b>التدريب:</b> 1 a، 2 a، 3 a، 4 c، 5 a، 6 c، 7 a، 8 a (كلها "must / can\'t" حسب الدليل في الجملة).',
'<b>كيف تختار؟</b> اسأل: هل لدي دليل قوي؟ نعم ← must / can\'t. دليل ضعيف ← may/might/could. وهل هو ماضٍ؟ أضف have + p.p.'],
sum:['must = متأكد أنه صحيح، can\'t = متأكد أنه غير صحيح، may/could = 50%، might = 30%.','ماضي: modal + have + p.p.','should have + p.p = ندم/لوم.','should + base = نصيحة.'],
q:[{q:'The streets are flooded. There ___ been a heavy storm last night.',o:['must have','can\'t have','shouldn\'t have','might'],a:0},{q:'She ___ be at home; her lights are off.',o:['must','can\'t','should','may have'],a:1},{q:'The state ___ invested in sea walls many years ago. (regret)',o:['should have','must have','can\'t have','might'],a:0},{q:'The garden looks wet. It ___ have rained last night.',o:['must','can\'t','should','shouldn\'t'],a:0}]},
{t:'Lesson 4: Global Climate: Rising Sea Levels (Reading)',src:null,
long:['<b>فكرة النص:</b> مستوى سطح البحر العالمي في 2016 كان أعلى بنحو <b>82 مم</b> من متوسط 1983، ويتوقع ارتفاع من 0.2 إلى 2 متر بحلول 2100. السببان الرئيسيان: (1) ذوبان الأنهار الجليدية والصفائح الجليدية بسبب ارتفاع الحرارة، (2) التمدد الحراري لمياه البحر. نحو <b>275 مليون</b> شخص يعيشون في مناطق ساحلية منخفضة معرضة للفيضانات، ومعظم المدن الكبرى ساحلية. الاتفاقيات الدولية تهدف لخفض الانبعاثات لكن أثرها على ارتفاع البحر غير مؤكد، فتزداد أهمية استراتيجيات التكيف مثل العمارة البرمائية (amphibious architecture) وأنظمة الدفاع الساحلي الكبيرة.',
AP+'<b>3a:</b> (1) ذوبان الجليد والتمدد الحراري. (2) حوالي 82 ملم. (3) لأن ارتفاع حرارة المحيطات يجعل الماء يتمدد فيزداد حجمه ويرتفع السطح.',
'<b>3b (True/False):</b> 1 T، 2 F (ليس السبب الوحيد)، 3 F (معظم المدن الكبرى ساحلية)، 4 T، 5 T.',
'<b>3c (املأ الفراغ):</b> 1 large-scale، 2 phenomenon، 3 migration، 4 potential، 5 indicates، 6 accompanied، 7 expansion.',
'<b>مفردات للحفظ:</b> accompanied (مصحوب بـ)، potential (إمكانية)، migration (هجرة)، large-scale (واسع النطاق)، expansion (توسع/تمدد)، indicates (يشير)، phenomenon (ظاهرة).'],
sum:['82 مم أعلى في 2016 عن 1983؛ توقع 0.2-2 م بحلول 2100.','سببان: ذوبان الجليد + التمدد الحراري.','275 مليون معرضون للفيضانات.','حلول التكيف: عمارة برمائية ودفاعات ساحلية.'],
q:[{q:'How much higher was sea level in 2016 than the 1983 average?',o:['about 82 mm','2 meters','275 mm','0.2 mm'],a:0},{q:'Thermal expansion means:',o:['seawater expands as it warms','ice forms','rain increases','wind rises'],a:0},{q:'Amphibious architecture is an example of ___.',o:['an adaptation strategy','a cause of sea level rise','a weather type','a compound noun'],a:0}]},
{t:'Lesson 5: How to Help Our Environment (Writing: Persuasive Essay)',src:null,
long:['<b>النص:</b> مشكلات عالمية مثل تغير المناخ قد تبدو أكبر من فرد واحد، لكن "الخطوات الصغيرة المهمة" إذا اجتمعت تصنع أثرًا كبيرًا (تقليل النفايات، دعم الشركات الأخلاقية، المطالبة بسياسات عادلة). الدمار البيئي لا يُعكس بين ليلة وضحاها لكن الاختيارات المستدامة قد تبطئه.',
'<b>الخصائص الخمسة للكتابة الإقناعية:</b> 1) رأي واضح 2) أسباب وأدلة قوية (حقائق وأمثلة وإحصاءات) 3) نداء عاطفي (خوف، أمل، ذنب، فخر) 4) لغة مقنعة: must, should, need to, important, urgent, we all know, clearly, obviously + أسئلة بلاغية مثل "What will happen if we do nothing?" 5) دعوة للعمل (Call to action).',
'<b>خطة مقال إقناعي عن تغير المناخ (من إعداد التطبيق):</b> <p class="en">1) Hook + opinion: Climate change is not a future problem; it is happening now.<br>2) Reason 1 with a fact (82 mm sea level rise since 1983 per the unit text).<br>3) Reason 2: emotional appeal (people who cause least suffer most).<br>4) Counter-argument + reply.<br>5) Call to action: We must act now. What will happen if we do nothing?</p>',
'<b>نقطة تقنية:</b> استخدم modals بقوة: We must reduce waste، Governments should invest in renewable energy.',
'<b>مهمة الدرس في الدرس 3:</b> مقال وصفي 180-200 كلمة عن ما قد يحدث إذا لم تتخذ الدول احتياطات عاجلة لمشكلات المناخ.'],
sum:['5 خصائص: رأي، أدلة، عاطفة، لغة إقناعية، دعوة للعمل.','Rhetorical question + must/should/urgent.','أنهِ المقال بـ Call to action.'],
q:[{q:'Which is a feature of persuasive writing?',o:['Call to action','Only dates','No opinion','Random words'],a:0},{q:'A rhetorical question is used to ___.',o:['make the reader think and feel','give the date','ask for money','end the essay'],a:0}]}
];
})();


;
/* ===== en_u4.js ===== */
(function(){
const V=(rows)=>'<table class="vt en"><tr><th>Word</th><th>Meaning</th></tr>'+rows.map(r=>`<tr><td><b>${r[0]}</b></td><td>${r[1]}</td></tr>`).join('')+'</table>';
const AP='<b>الإجابات من إعداد التطبيق (ليست مفتاح الوزارة).</b> ';
const U=window.SUBJ_EN.units[4];
U.lessons=[
{t:'Lesson 1: A Colorful Underwater City (Reading)',src:null,
long:['<b>فكرة النص:</b> الشعاب المرجانية تُسمى "مدينة تحت الماء ملونة"؛ هي موطن لآلاف الأنواع البحرية وتوفر المأوى والغذاء والحماية. تنمو ببطء عبر آلاف السنين لكنها <b>هشة</b>: التلوث وتغير المناخ وممارسات الصيد المدمرة تهددها. عند سوء الظروف يحدث <b>تبيّض المرجان (bleaching)</b> فيفقد ألوانه ويصبح بلا حياة. علماء الأحياء البحرية يعملون على حمايتها بالتوعية والسياحة الصديقة للبيئة. وهي تحمي السواحل من العواصف والتآكل.',
'<b>Idioms Tip:</b>'+V([['a stitch in time saves nine','Fixing a small problem early prevents it from becoming a much bigger problem later.'],['a thing of the past','Something that no longer exists or is no longer used.']]),
'<b>مفردات التدريب:</b> vivid (زاهٍ/حيّ)، fragile (هش)، erosion (تآكل)، thrive (يزدهر)، bleached (مبيَّض).',
AP+'<b>التدريب:</b> 1 fragile، 2 thrive، 3 erosion، 4 vivid، 5 bleached.',
'<b>التدريب:</b> (1) توفر مأوى وغذاء وحماية للكائنات البحرية وتحمي السواحل من العواصف والتآكل. (2) التلوث وتغير المناخ وممارسات الصيد المدمرة. (3) معالجة المشكلة الصغيرة مبكرًا تمنع ضررًا كبيرًا لاحقًا، أي نتحرك الآن قبل أن تصبح الشعاب شيئًا من الماضي. (4) التوعية، السياحة الصديقة للبيئة، تقليل التلوث، دعم جهود علماء الأحياء البحرية.',
'<b>Speaking:</b> عبارات الدرس: I believe that... / On the other hand,... / A possible solution could be... / What do you think about...?'],
sum:['الشعاب: موطن آلاف الأنواع، هشة، تحمي السواحل.','التهديدات: تلوث، تغير مناخ، صيد مدمر؛ النتيجة: bleaching.','a stitch in time saves nine / a thing of the past.','vivid, fragile, erosion, thrive, bleached.'],
q:[{q:'"Fragile" means:',o:['easily damaged','very large','colourful','fast'],a:0},{q:'"A stitch in time saves nine" means:',o:['fix small problems early','sewing is useful','time is money','nine is lucky'],a:0},{q:'Bleaching of corals means:',o:['losing their vivid colour','growing fast','making noise','moving'],a:0}]},
{t:'Lesson 2: Ocean\'s Gentle Giants (Listening & Vocabulary)',src:null,
long:['<b>فكرة الدرس:</b> بودكاست "Saving the Whales" عن مخاطر من صنع الإنسان تهدد الحيتان. الصوت غير متاح فلا أجيب تمرينَي الاستماع 2 و3.',
'<b>مفردات التدريب:</b>'+V([['haunting','something that stays in your mind, often in a sad or memorable way'],['struggle','to try very hard to do something difficult'],['disrupt','to interrupt or break up something, causing disorder'],['hazardous','dangerous or risky'],['dedicated','giving a lot of time and effort to something because you care about it'],['non-invasive','not entering the body; often used for medical procedures that don\'t involve cuts or instruments going inside'],['entangled','twisted or scrambled together in a complicated way'],['magnificent','very impressive, beautiful, or splendid']]),
AP+'<b>التدريب (الفراغات):</b> 1 magnificent، 2 communication (أو migration: الجملة تقول "disrupts their ___")، 3 tirelessly (ظرف: dedicated scientists work ___)، 4 vital (دور حيوي). الكلمات 2-4 مستنتجة من السياق لأن النص المسموع غير متاح، فراجعها مع المعلم.',
'<b>Speaking:</b> أمثلة الدرس للمخاطر: plastic pollution, oil spills, ship strikes, noise pollution.'],
sum:['8 كلمات: haunting, struggle, disrupt, hazardous, dedicated, non-invasive, entangled, magnificent.','مخاطر: تلوث بلاستيك، تسرب نفط، اصطدام سفن، ضوضاء.','الصوت غير متاح.'],
q:[{q:'"Hazardous" means:',o:['dangerous or risky','beautiful','interrupted','twisted'],a:0},{q:'"Disrupt" means:',o:['interrupt and cause disorder','help','clean','sing'],a:0},{q:'"Entangled" means:',o:['twisted together','very impressive','dedicated','sad'],a:0}]},
{t:'Lesson 3: The Underwater World (Grammar: Compound Adjectives)',src:null,
long:['<b>التعريف:</b> Compound adjective = صفة من كلمتين أو أكثر، غالبًا بشرطة (hyphen)، تعمل كوحدة واحدة <b>قبل الاسم</b>.',
'<b>قاعدة الشرطة:</b> قبل الاسم نكتب الشرطة، وبعد الاسم أو مع linking verb لا نكتبها غالبًا. <p class="en">Mohamed Salah is a well-known footballer.<br>As a footballer, Mohamed Salah is well known.</p>',
'<b>الصيغ الشائعة:</b>'+V([['Number + singular noun','a three-hour meeting (not "three-hours")'],['Adjective + past participle','a well-dressed woman, a short-sighted man'],['Adjective + present participle','a good-looking person'],['Adverb + past participle','a highly-respected professional'],['Noun + present participle','a time-saving device'],['Noun + past participle','home-made cake'],['Noun + adjective','a world-famous landmark']]),
'<b>نقطة مهمة:</b> الاسم داخل الرقم يكون مفردًا دائمًا: a ten-hour journey وليس ten-hours.',
AP+'<b>4a:</b> 1 ten-hour، 2 open-minded، 3 full-time، 4 world-famous، 5 seventy-year-old.',
'<b>4b:</b> 1 crystal clear، 2 colorful، 3 slow-moving، 4 breathtaking.',
'<b>4c:</b> 1 It was a two-hour movie. 2 It is an easy-to-wear shirt. 3 He is a world-famous man (known worldwide). 4 She is a blue-eyed girl/woman.',
'<b>4d:</b> 1 well-behaved، 2 old-fashioned، 3 densely-populated، 4 time-consuming، 5 brand-new، 6 long-lasting.',
'<b>Role-play:</b> العميل يشكو بصفات (cool and tasteless) والنادل يطمئنه بصفات إيجابية (creamy and tasty).',
'<b>Listening 1-3:</b> يحتاج الصوت فلا أجيب.'],
sum:['صفة مركبة قبل الاسم = شرطة.','رقم + اسم مفرد: a three-hour meeting.','الصيغ: adj+pp، adv+pp، noun+ing، noun+pp، noun+adj.','بعد الاسم غالبًا بلا شرطة.'],
q:[{q:'The journey took ten hours. It was a ___ journey.',o:['ten-hour','ten-hours','ten hours-','tens-hour'],a:0},{q:'The ___ children listened to the rules.',o:['well-behaved','well behave','behaved-well','good-behave'],a:0},{q:'She has a very open mind. She is ___.',o:['open-minded','open-mind','minded-open','opened-mind'],a:0},{q:'A battery that lasts a long time is ___.',o:['long-lasting','long-last','last-long','lasted-long'],a:0}]},
{t:'Lesson 4: Into the Depth of the Ocean (Reading)',src:null,
long:['<b>فكرة النص:</b> الحياة البحرية مدهشة: حيوانات أعماق مظلمة تنتج ضوءًا بأعضاء مضيئة لجذب الفريسة؛ الدلافين ذكية واجتماعية؛ أسماك القرش تشم قطرة دم من أميال وأغلبها ليس خطيرًا على البشر لكنها مهددة بالانقراض بسبب الصيد الجائر والتلوث؛ الشعاب بناها حيوانات صغيرة اسمها coral polyps وتسمى "غابات المطر في البحر"؛ السلاحف تهاجر لمسافات طويلة وصغارها تواجه رحلة صعبة بعد الفقس. الرسالة الأخيرة: لا يمكننا الاستخفاف بقيمة المحيط، وإن أغمضنا أعيننا عن الضرر قد نصبح "in deep water".',
AP+'<b>5a (الأسئلة):</b> (1) ليجذبوا الفريسة بأعضاء مضيئة في الظلام. (2) الصيد الجائر والتلوث. (3) لأنها تدعم آلاف الأنواع مثل الغابات المطيرة. (4) رحلة صعبة للوصول إلى البحر وكثير منها لا ينجو. (5) يجب حماية المحيط وعدم تجاهل الضرر وإلا واجهنا مشكلات كبيرة.',
'<b>5c (الاختيارات):</b> 1 amazing، 2 biologist، 3 hatched، 4 coordinate، 5 reputation، 6 detect، 7 figuratively، 8 conservation، 9 thrive.',
'<b>5d (من النص):</b> compound adjectives: glow-producing, awe-inspiring, mind-blowing (من الكلمات المعطاة)، hard-to-survive، fast-changing، life-saving. Idioms: turn a blind eye، in deep water. Collocations: marine biologists، coral reefs، rising sea temperatures. Synonyms: homes = habitats، animals = creatures. Antonyms: unbelievable ↔ believable، light ↔ darkness (dark).',
'<b>التدريب (قاموس):</b> endangered = معرّض للانقراض؛ glow-producing = ينتج ضوءًا؛ underestimate = يقلل من قيمة شيء؛ in deep water = في مأزق/مشكلة.',
'<b>مفردات:</b>'+V([['detect','to notice or find something'],['literally','exactly as the words say'],['figuratively','not literally, using imagery'],['turn a blind eye','ignore something wrong on purpose'],['in deep water','in trouble']])],
sum:['حيوانات الأعماق تنتج ضوءًا لجذب الفريسة.','القرش مهدد بسبب الصيد الجائر والتلوث.','Coral = rainforests of the sea.','Idioms: turn a blind eye, in deep water.'],
q:[{q:'Why are many sharks endangered?',o:['overfishing and pollution','they are dangerous','they sing','they hatch'],a:0},{q:'"Literally and figuratively" in the last line means:',o:['in reality and in a symbolic sense','never','quickly','quietly'],a:0},{q:'Coral reefs are called:',o:['the rainforests of the sea','deserts','mountains','islands'],a:0}]},
{t:'Lesson 5: Ocean Legends and Storytelling (Writing a Short Story)',src:null,
long:['<b>هيكل القصة من 3 أجزاء:</b>',
V([['Beginning (Introduction)','Introduce the main character(s); set the time and place; show the situation or problem'],['Middle (Development)','Show what happens (action or conflict); how the character tries to solve the problem; add tension or surprise'],['Ending (Resolution)','Solve the problem (happy, sad or unexpected); show what the character learns or feels']]),
'<b>Writing Tip:</b> فقرات قصيرة، أضف المشاعر (scared, excited, proud)، أنهِ القصة بوضوح، استخدم صفات مركبة (ice-cold rain, heart-warming ending)، واستخدم idioms (She was over the moon).',
'<b>Useful Tools:</b> الأزمنة: past simple + past continuous. الروابط: Then, suddenly, after that, while, finally, in the end. صفات وظروف: scary, exciting, slowly, angrily. حوار بين علامتي اقتباس.',
'<b>النموذج: "The Song of the Sea Woman":</b> Beginning: legend في قرية صيد، the sea woman (collocation: fishing village، compound adjective: heart-stopping(ly) beautiful). Middle: Elias يسمع الغناء في العاصفة. Ending: يعود بسلام ويصبح بحارًا حكيمًا ويحترم البحر. ملاحظة: مثال المقطع بالنص (heart-stoppingly).',
'<b>مثال على جدول الملاحظات (من إعداد التطبيق):</b> participles as adjectives: haunting, glowing. Suffix: -ly in "slowly". Idiom: خذ من القائمة أعلاه.',
'<b>Writing task:</b> اكتب قصة قصيرة عن مغامرتك في البحر بالهيكل أعلاه.'],
sum:['3 أجزاء: بداية، وسط، نهاية.','أزمنة: past simple/continuous.','روابط: suddenly, then, finally.','أضف حوارًا وصفات مركبة.'],
q:[{q:'The middle of a story shows:',o:['the action or conflict','only the title','the setting only','the moral only'],a:0},{q:'A linking word for a story is:',o:['suddenly','banana','blue','because of'],a:0}]}
];
})();


;
/* ===== en_u5.js ===== */
(function(){
const V=(rows)=>'<table class="vt en"><tr><th>Word</th><th>Meaning</th></tr>'+rows.map(r=>`<tr><td><b>${r[0]}</b></td><td>${r[1]}</td></tr>`).join('')+'</table>';
const AP='<b>الإجابات من إعداد التطبيق (ليست مفتاح الوزارة).</b> ';
const U=window.SUBJ_EN.units[5];
U.lessons=[
{t:'Lesson 1: Discover Your Future! (Reading)',src:null,
long:['<b>فكرة النص:</b> في الماضي اعتمدت الوظائف على الجهد البدني (زراعة، تصنيع، بناء). اليوم تقوم الآلات بالمهام المتكررة، فيركز البشر على الإبداع والحكم. لذلك يطوّر أصحاب العمل <b>المهارات الناعمة (soft skills)</b>: التفكير الناقد، التواصل، الذكاء العاطفي. الشركات تدرّب موظفيها على الثقافة الرقمية وإدارة البيانات وأدوات العمل عن بعد. من يريد التقدم يتعلم باستمرار ويفكر بشكل مبتكر، والتركيز اليوم على المرونة الذهنية والبصيرة الإنسانية.',
'<b>Idioms:</b>'+V([['stay ahead of the curve','be more advanced or better prepared than others'],['think outside the box','think in a creative and different way'],['climb the career ladder','move up to higher positions in your job']]),
'<b>مفردات التدريب:</b>'+V([['repetitive','happening again and again in the same way'],['human insight','knowledge or understanding that comes from human experience'],['mindset','way of thinking or attitude about something'],['collaboration','working together with other people to achieve a goal'],['construction','building or creating structures'],['digital literacy','ability to understand and use digital tools and technology']]),
AP+'<b>3a:</b> (1) الجهد البدني والقوة. (2) لإنجاز المهام المتكررة ليتفرغ البشر للإبداع والحكم. (3) critical thinking, communication, emotional intelligence. (4) القدرة على فهم واستخدام الأدوات والتقنيات الرقمية. (5) إجابة حرة (مثل: التعلم المستمر ومهارات رقمية وتواصل).',
'<b>3c:</b> 1 b (get ... done)، 2 b، 3 c.',
'<b>تنبيه قواعد:</b> النص يستخدم تراكيب causative: have staff develop / get employees trained (الدرس 3).'],
sum:['الماضي: جهد بدني؛ اليوم: آلات + مهارات ناعمة.','soft skills: critical thinking, communication, emotional intelligence.','Idioms: stay ahead of the curve, think outside the box, climb the career ladder.','growth mindset = يرحب بالتعلم.'],
q:[{q:'"Think outside the box" means:',o:['think creatively','stay at home','pack boxes','avoid work'],a:0},{q:'A person with a growth mindset ___.',o:['welcomes learning and improvement','fears change','avoids responsibility','relies on physical skills only'],a:0},{q:'Digital literacy means:',o:['ability to use digital tools','reading books','typing fast only','building structures'],a:0}]},
{t:'Lesson 2: Skills for the Future (Listening & Vocabulary)',src:null,
long:['<b>فكرة الدرس:</b> نص مسموع عن المهارات المطلوبة في القوى العاملة المستقبلية. الصوت غير متاح فلا أجيب أسئلة الاستماع 2 و3.',
'<b>مفردات التدريب:</b>'+V([['flexibility','being able to change and adapt easily'],['emotional intelligence','the ability to manage your own and others\' feelings']]),
'<b>Role-play:</b> تخيل عام 2030 ونصف الوظائف تغيّر. اختر 3 مهارات ضرورية وبرر اختيارك: مثل flexibility, emotional intelligence, communication/digital skills.',
'<b>أفكار لعبارات الدفاع عن الاختيار:</b> I think ... is the most important skill because ... / Another essential skill is ...'],
sum:['flexibility = التكيف بسهولة.','emotional intelligence = إدارة مشاعرك ومشاعر الآخرين.','الصوت غير متاح.'],
q:[{q:'Flexibility is:',o:['being able to adapt easily','a type of job','a machine','a story'],a:0},{q:'Emotional intelligence is:',o:['managing your own and others\' feelings','fixing cars','coding','reading speed'],a:0}]},
{t:'Lesson 3: The Rapid Change in Technology (Grammar: The Causative)',src:null,
long:['<b>القاعدة:</b> نستخدم have/get عندما <b>نرتب</b> لشخص آخر أن يفعل شيئًا لنا بدل أن نفعله بأنفسنا.',
V([['Active: have + person + base verb','I had a mechanic repair my car yesterday.'],['Active: get + person + to + inf.','I got a mechanic to repair my car yesterday.'],['Passive: have/get + object + p.p.','I had my car fixed yesterday. / She is getting her eyes checked now.'],['make + person + base verb (إجبار)','My mother makes Sama tidy her room.'],['let + person + base verb / allow + person + to','Mr. Nasser lets Asmaa go for walks. / allows Asmaa to go for walks.']]),
'<b>كيف تختار الصيغة؟</b> هل الفاعل مذكور (شخص)؟ have + شخص + مصدر بدون to، أو get + شخص + to. هل الفاعل غير مهم؟ استخدم have/get + المفعول + p.p. (الأكثر شيوعًا في الاستخدام اليومي).',
AP+'<b>التدريب:</b> 1 will have ... painted، 2 is getting ... checked، 3 had ... cut (have + gardener + cut: have the gardener cut the grass)، 4 have/had got ... to review (They got the lawyer to review the contract...). ملاحظة: الأفعال في الأقواس ترتيبها حسب الدرس.',
'<b>التدريب:</b> 1 a (fix)، 2 c (to help)، 3 b (cleaned)، 4 c (to explain)، 5 b (repaired).',
'<b>التدريب (الأخطاء):</b> 1 fixes → fix. 2 repair → repaired. 3 to water → water. 4 repaired → repair (get ... to repair). 5 explains → explain.',
'<b>التدريب:</b> 2 They are having their internet installed. 3 She will have her dress made. 4 I had my teeth checked. 5 We are having our website designed.',
'<b>الاستماع 1-3:</b> يحتاج الصوت. التدريب (الأقواس) مجاب أعلاه.'],
sum:['have/get = نرتب لغيرنا.','have + شخص + base؛ get + شخص + to + base.','have/get + object + p.p. (مبني للمجهول).','make = إجبار؛ let/allow = سماح.'],
q:[{q:'I had the mechanic ___ my brakes yesterday.',o:['fix','fixed','to fix','fixing'],a:0},{q:'He had his phone ___ at the service center.',o:['repaired','repair','to repair','repairing'],a:0},{q:'She got her brother ___ her with her project.',o:['to help','help','helped','helping'],a:0},{q:'A tailor will make her dress. → She will ___.',o:['have her dress made','have her dress make','get her dress to make','make her dress made'],a:0}]},
{t:'Lesson 4: The Power of Human Connection (Reading)',src:null,
long:['<b>القصة:</b> عام 2045، التكنولوجيا فعلت كل شيء تقريبًا (تشخيص، عقود، موسيقى) واختفت وظائف كثيرة، وفرضت الحكومات دخلًا أساسيًا وعلّمت المدارس مهارات "مقاومة المستقبل". في مقهى بالقاهرة، تحكي الجدة <b>Amina</b> قصصًا للأطفال. زارها المهندس <b>Dr. Sami</b> وحلّل نظامه حكايتها (استعارات، مفاجآت، مشاعر) لكنه لم يلتقط شهقات الأطفال وابتساماتهم. الدرس: "نستطيع نسخ الكلمات لكن لا نستطيع استعادة الشغف".',
AP+'<b>3a:</b> (1) 2045. (2) دخل أساسي وتعليم مهارات مقاومة المستقبل. (3) العاطفة والدفء والشرارة الإنسانية والتفاعل مع الأطفال. (4) التكنولوجيا تنسخ الكلمات لكنها لا تلتقط الشغف الإنساني. <b>السؤال الافتتاحي:</b> Dr. Sami مهندس رائد.',
'<b>3b:</b> 1 warmth، 2 capture، 3 curious، 4 lonely، 5 warmth/emotion (الأفضل: the café was full of human warmth and connection؛ وwarmth مستخدمة في 1 فنضع 5 emotion)، 6 magic، 7 advanced.',
'<b>3c (جمل من النص):</b> 1 As a result, many jobs in factories, offices, and even creative fields disappeared. 2 Parents often said her stories had something special—a deep emotion, a human spark... 3 "We can copy the words... but we can\'t restore the passion." 4 ...it couldn\'t capture the gasps, smiles, and wide eyes of the children.'],
sum:['2045: التقنية استبدلت وظائف كثيرة.','Amina تحكي بعاطفة لا تقلدها الآلة.','Dr. Sami: الكلمات تنسخ لكن الشغف لا.','الرسالة: قيمة الاتصال الإنساني.'],
q:[{q:'The story is set in the year:',o:['2045','2030','2050','2025'],a:0},{q:'What could the system NOT capture?',o:['the children\'s gasps, smiles and wide eyes','the words','the metaphors','the plot twists'],a:0}]},
{t:'Lesson 5: Life in the Year 2050 (Writing: Narrative)',src:null,
long:['<b>النص النموذج "My AI Assistant":</b> يوم عام 2050: مساعد ذكي (Noor) يوقظني ويخطط يومي، مدرسة بنظارات ثلاثية الأبعاد، لكن الراوي يتساءل إن كان يفكر أقل ويتمنى ألا ينسى كيف يكون إنسانًا. نوع الكتابة: Narrative (قصة أو خاطرة بضمير المتكلم).',
'<b>عناصر الكتابة السردية:</b>'+V([['1 Characters','people (or animals, robots) who take part in the events'],['2 Setting','the time and place'],['3 Plot','beginning, middle, end; often a problem and a resolution'],['4 Point of View','first person (I) or third person (he, she)'],['5 Dialog and Description','conversations and detailed descriptions'],['6 Theme or Message','deeper meaning, lesson or reflection'],['7 Emotion and Voice','the writer shares feelings or thoughts']]),
'<b>Writing Tip:</b> Narrative writing tells a story; real or imagined; clear sequence of events.',
'<b>المهمة:</b> اكتب 180-200 كلمة عن يومك في 2050: ما التكنولوجيا التي تساعدك؟ ما الذي يعجبك أو لا يعجبك؟',
'<b>خطة مقترحة (من إعداد التطبيق):</b> <p class="en">1) Morning routine with technology. 2) School/work in 2050. 3) A problem or feeling (too controlled?). 4) Reflection: what I like and dislike. 5) Message.</p>'],
sum:['7 عناصر: characters, setting, plot, point of view, dialog, theme, emotion.','ضمير I أو he/she.','180-200 كلمة.'],
q:[{q:'Narrative writing:',o:['tells a story','lists numbers only','is a table','is a map'],a:0},{q:'A usual point of view in narrative:',o:['first person (I)','only plural','no person','a chart'],a:0}]}
];
})();


;
/* ===== en_u6.js ===== */
(function(){
const V=(rows)=>'<table class="vt en"><tr><th>Word</th><th>Meaning</th></tr>'+rows.map(r=>`<tr><td><b>${r[0]}</b></td><td>${r[1]}</td></tr>`).join('')+'</table>';
const AP='<b>الإجابات من إعداد التطبيق (ليست مفتاح الوزارة).</b> ';
const U=window.SUBJ_EN.units[6];
U.lessons=[
{t:'Lesson 1: An Embarrassing Moment (Reading)',src:null,
long:['<b>القصة:</b> يوم السبت خرج الراوي مع أصدقائه للاحتفال بترقية Rawan في مطعم. بسبب خرقه (clumsiness) أوقع مشروبه وعصير Sarah على فستانها الأبيض الجديد. ساد صمت محرج وشعر بالعجز، وعاد شاحبًا كالشبح. Sarah تفهمت وقالت إن هذه الحوادث تحدث دائمًا. تعلم قيمة الأصدقاء الحقيقيين الذين يقفون بجانبك، وتعلم أن يكون أكثر حذرًا. الإجابة عن سؤال المقدمة: نعم، يقدّر أصدقاءه لأنهم وقفوا بجانبه.',
'<b>Idioms:</b>'+V([['hit the town','go out and enjoy yourself in the city'],['pale as a ghost','extremely pale due to shock'],['stand by your side (in thin and thick)','to support someone especially in difficult times']]),
AP+'<b>3a:</b> (1) أوقع مشروبه وعصير Sarah فتناثر على فستانها. (2) محرج وعاجز وشاحب. (3) Sarah هدّأته وتفهمت، لم تغضب. (4) قيمة الأصدقاء الحقيقيين ويجب أن يكون أكثر حذرًا.',
'<b>3b:</b> 1 T، 2 F (بسبب خرقه هو)، 3 F، 4 T.',
'<b>3d (الجدول):</b> synonyms: promotion=advancement، dull=boring، disaster=catastrophe، unaware=ignorant، pale=bloodless. Antonyms اقتراحات: promotion ↔ demotion، dull ↔ exciting/lively، disaster ↔ success، unaware ↔ aware، pale ↔ colorful/rosy، mortifying: synonym embarrassing.',
'<b>3e:</b> 1 b promotion، 2 b dull، 3 b disaster، 4 a unaware، 5 a clumsy، 6 c glamorous.',
'<b>Speaking Tip (دعوات):</b> Inviting: Would you like to...? Do you want to join us...? Accepting: Yes, I\'d love to. That sounds great. Declining: I\'m sorry, I can\'t. Thanks, but maybe another time.'],
sum:['الحادثة: سكب مشروب على فستان Sarah.','الدرس: الأصدقاء الحقيقيون يدعمونك.','hit the town, pale as a ghost, stand by your side.','دعوة/قبول/اعتذار: عبارات الدرس.'],
q:[{q:'"Pale as a ghost" means:',o:['extremely pale due to shock','very happy','very tall','very loud'],a:0},{q:'"Hit the town" means:',o:['go out and enjoy yourself','break something','work hard','sleep early'],a:0},{q:'"Dull" means:',o:['boring','exciting','tasty','large'],a:0}]},
{t:'Lesson 2: The Power of Socializing (Listening & Vocabulary)',src:null,
long:['<b>فكرة الدرس:</b> فوائد التواصل الاجتماعي (تقليل التوتر، تقوية المناعة، تقليل الاكتئاب والقلق، تحسين المهارات). الصوت غير متاح فلا أجيب تمرين الاستماع 2-3 والتدريب (مبني على النص المسموع) إلا بما تدل عليه الجمل.',
'<b>مفردات التدريب:</b>'+V([['socializing','the action or practice of participating in social activities or mixing socially with others'],['hormones','chemical messengers that regulate various bodily functions'],['strengthen','to make something stronger'],['maintain','to keep something in good condition'],['depression','a mood disorder characterized by sadness and loss of interest'],['anxiety','a feeling of worry or unease about something with an uncertain outcome'],['superficially','as to the outer appearance only'],['well-being','the state of being comfortable, healthy, or happy']]),
AP+'<b>التدريب (من السياق):</b> 1 hormones، 2 immune، 3 depression، 4 communication/social، (5 و6 تحتاج الصوت: الأرجح Quality وFace-to-face).',
'<b>التدريب:</b> 1 c maintain، 2 a superficially، 3 b socializing، 4 b anxiety، 5 b depression.',
'<b>Role-play:</b> A: I\'m too busy to hang out with friends. B: When we spend time with friends, our bodies release hormones that reduce stress.'],
sum:['hormones تقلل التوتر.','strengthen / maintain / well-being.','depression vs anxiety.','الصوت غير متاح.'],
q:[{q:'"Maintain" means:',o:['to keep in good condition','to destroy','to forget','to sell'],a:0},{q:'"Superficially" means:',o:['as to the outer appearance only','deeply','loudly','quickly'],a:0},{q:'Before exams students often feel ___.',o:['anxiety','harmony','dependence','strength'],a:0}]},
{t:'Lesson 3: A Beautiful Day with Friends (Grammar: Reported Questions)',src:null,
long:['<b>التعريف:</b> نستخدم reported questions عندما نحكي سؤالًا سأله شخص آخر؛ نستخدم معنى السؤال لا ألفاظه، بأفعال مثل asked, wondered, inquired.',
'<b>القواعد الأربع:</b>'+V([['1 Change the word order','No inversion: subject before verb'],['2 Change the tense','Usually one step back'],['3 Connecting words','if / whether for Yes/No questions; wh-word for Wh-questions'],['4 No question marks','Reported questions are statements']]),
'<b>أمثلة الدرس:</b> <p class="en">Direct: Do you want to hang out? → She asked if/whether I wanted to hang out.<br>Direct: Where did you stay? → He asked where I had stayed.</p>',
'<b>تراجع الأزمنة:</b> present simple → past simple؛ past simple → past perfect؛ will → would؛ present perfect → past perfect؛ can → could.',
AP+'<b>التدريب:</b> 2 He asked if/whether I had been to that new restaurant. 3 Dad asked if/whether I had enjoyed the movie the night before. 4 She asked why I couldn\'t come to the party. 5 He asked how long I would be in town. 6 My friend asked when I was free the following week.',
'<b>3b (تصحيح):</b> 1 She asked if/whether I wanted to go shopping. 2 He asked me where I wanted to eat. 3 They asked if/whether we could meet earlier. 4 She asked me why I hadn\'t come to the party.',
'<b>Writing (الحوارات):</b> 1 if/whether I wanted to go hiking. 2 what I was doing that night (tonight). 3 where the party was / what she should wear. 4 if/whether I had finished it.',
'<b>الاستماع 1-3:</b> يحتاج الصوت.'],
sum:['لا inversion، لا علامة استفهام.','Yes/No: if/whether. Wh: نفس الكلمة.','الزمن خطوة للخلف.','asked / wondered / inquired.'],
q:[{q:'"Do you want to hang out?" → She asked ___.',o:['if I wanted to hang out','did I want to hang out','if do I want to hang out','that I wanted'],a:0},{q:'"Where did you stay?" → He asked ___.',o:['where I had stayed','where did I stay','where I stay','where had I stayed'],a:0},{q:'"How long will you be in town?" → He asked ___.',o:['how long I would be in town','how long will I be in town','how long I will be in town?','long I would be'],a:0},{q:'"Why can\'t you come?" → She asked ___.',o:['why I couldn\'t come','why I can\'t come?','why couldn\'t I come','why can\'t I come'],a:0}]},
{t:'Lesson 4: Why Hanging Out Matters (Reading)',src:null,
long:['<b>فكرة النص:</b> الجلوس مع الأصدقاء ضروري للصحة النفسية والجسدية: يطلق الدماغ مواد تشعرنا بالسعادة والاسترخاء، تقل التوتر، تقوي المناعة وتطيل العمر، وتعلمنا مهارات اجتماعية (تواصل، تنازل compromise، تعاطف). التحديات: جداول مزدحمة، التكنولوجيا تسهّل التواصل لكن بعض الناس يفضلون الإنترنت على اللقاء المباشر، كثرة خيارات الترفيه مرهقة، وتغير مجموعات الأصدقاء مع العمر. الخلاصة: الجهد دائمًا يستحق لأنك "تستثمر في صحتك وسعادتك".',
'<b>مفردات التدريب:</b>'+V([['interaction','communication or involvement between people'],['compromise','an agreement where each side gives up part of what they want'],['packed','very full; crowded'],['destructive','causing great damage or harm'],['overwhelming','something that is so strong that it is hard to deal with'],['entertainment','activities that amuse or interest people']]),
AP+'<b>3a:</b> (1) جداول مزدحمة، تفضيل الإنترنت، كثرة الخيارات، تغير مجموعات الأصدقاء. (2) يطلق الدماغ مواد كيميائية تشعرنا بالسعادة والاسترخاء. (3) يتعلم التواصل والتنازل والتعاطف. (4) الجهد في رؤية الأصدقاء يستحق دائمًا لأنه استثمار في الصحة والسعادة.',
'<b>3b:</b> 1 b، 2 d، 3 c.',
'<b>3c:</b> interaction=communication between people، compromise=agreement each gives up part، packed=very full، destructive=causing great damage، overwhelming=too strong to deal with، entertainment=activities that amuse.',
'<b>Writing 4 (مقال 180-200 كلمة):</b> هيكل مقترح: مقدمة (ما أهمية أن يكون الفرد اجتماعيًا؟) ← فقرة صحية (hormones، immune system) ← فقرة مهارات (communication, compromise, empathy) ← تحديات وحلول ← خاتمة. استخدم مفردات النص.'],
sum:['فوائد: سعادة، تقليل توتر، مناعة، عمر أطول.','مهارات: communication, compromise, empathy.','تحديات: وقت، تكنولوجيا، تغير الأصدقاء.','الخلاصة: الجهد يستحق.'],
q:[{q:'The main benefit of socializing according to the text:',o:['reduces stress and boosts immune system','earns money','makes us better at sports','guarantees longer life without illness'],a:0},{q:'"Compromise" means:',o:['an agreement where each side gives up something','a fight','a gift','a lie'],a:0},{q:'Friend groups change because of:',o:['life changes like moving or new jobs','older people prefer being alone','friendships always end','no reason'],a:0}]},
{t:'Lesson 5: Tell the World What You Saw! (Writing a Review)',src:null,
long:['<b>التعريف (Writing Tip):</b> الريفيو رأي مكتوب عن شيء جربته (فيلم، كتاب، مطعم، منتج، مكان) والغرض: informing وpersuading.',
'<b>هيكل 4 فقرات:</b>'+V([['Paragraph 1','Introduction & Overall Impression: title, basic information, general opinion'],['Paragraph 2','Specific Details: description of main aspects (plot/characters; atmosphere/food/service/prices; design/features/performance) with descriptive adjectives'],['Paragraph 3','Pros and Cons: your likes/dislikes with reasons and examples'],['Paragraph 4','Conclusion & Recommendation: restate opinion and say if you recommend it and for whom']]),
'<b>أمثلة الدرس:</b> Overall, this film is a fantastic choice for anyone who enjoys thrillers. / I wouldn\'t recommend this restaurant if you\'re looking for a quiet evening.',
AP+'<b>التدريب (ريفيو The Olive Tree):</b> الفقرة 1 = Introduction (Title وIntroduction)، الفقرة 2 = Description (وصف الخدمة والطعام)، الفقرة 3 = Opinions (Overall, I enjoyed the food, but I expected better...)، الفقرة 4 = Recommendation.',
'<b>التدريب (مطابقة العبارات):</b> 1-c، 2-f، 3-d، 4-a، 5-b، 6-e.',
'<b>Task:</b> ريفيو قصير 60-80 كلمة عن حفلة موسيقية مع تقييم بالنجوم (★★★★✩).'],
sum:['4 فقرات: introduction, details, pros/cons, recommendation.','عبارات: I really enjoyed / On the one hand / I wouldn\'t recommend it to.','الهدف: inform + persuade.'],
q:[{q:'The last paragraph of a review contains:',o:['conclusion and recommendation','plot only','title only','prices only'],a:0},{q:'"I wouldn\'t recommend it to..." is used for:',o:['making a recommendation','stating a positive opinion','contrasting ideas','giving a balanced opinion'],a:0}]}
];
})();


;
/* ===== en_rev.js ===== */
(function(){
const AP='<b>الإجابات من إعداد التطبيق (ليست مفتاح الوزارة).</b> ';
const K=(h,a)=>'<b>'+h+'</b><p class="en">'+a+'</p>';
const Us=window.SUBJ_EN.units;
Us[3].lessons=[{t:'Review 1: مراجعة الوحدات 1-3 (نموذج الدرس مع حل مشتق)',src:null,
long:[AP+'الأسئلة الموضوعية أدناه محلولة بالمنطق اللغوي. الأسئلة التي تعتمد على نص مقطوع في الاستخراج أو على الرواية تُركت بدون إجابة.',
K('A. Vocabulary (الأرقام = أرقام الدرس)','1 b,c (fulfilling, satisfying) | 2 a,d (productivity, effectiveness) | 3 a,b (advanced, complex) | 4 c,e (lessen, reduce) | 5 a,c (manual, hand-operated)<br>6 b kicks off | 7 b shift | 8 d buzz | 9 a administer | 10 c attention | 11 a emergency | 12 b victim | 13 d chaos | 14 d heartbreaking | 15 a collapse | 16 a CPR | 17 c consciousness | 18 a collarbone | 19 c grabbed | 20 a scope | 21 a dynasty | 22 a lever | 23 c infrastructure'),
K('B. Language','24 b would | 25 b to close | 26 a to be | 27 b strong deduction | 28 c can\'t | 29 a possibility | 30 a washes | 31 a is being designed | 32 d said | 33 b not to touch | 34 b were | 35 b | 36 d | 37 c | 38 c | 39 a'),
K('Rewrite 40-48','40 She said (that) she was studying English then.<br>41 They told me (that) they lived in Cairo.<br>42 He promised (that) he would call me the next day.<br>43 My mother told me not to be late.<br>44 They said (that) they could finish that project that day.<br>45 He can\'t be at school.<br>46 It might be raining in London.<br>47 This must be the right bus.<br>48 They can\'t be serious.'),
K('C. Translation','50 جـ | 51 ب | 52 b (من النص الظاهر؛ باقي الخيارات مقطوعة في الاستخراج)'),
K('D. Reading (الأسئلة المرئية)','1 d rare | 2 b best | 4 d expand | 5 c this is how they were created | 6 d figures and symbols | 7 a loneliness and isolation | 8 a carefully select our friends. (السؤال 3 مقطوع في الاستخراج)'),
K('E. Writing (اختيار)','1 b | 2 a | 3 c | 4 b | 5 a | 6 b | 7 a | 8 b | 9 a | 10 a | 11 c | 12 a | 13 b | 14 b | 15 a'),
'<b>قواعد تذكير:</b> reported speech: خطوة للخلف + إزالة inversion؛ أمر: told + object + (not) to + base؛ modals of deduction: must/can\'t/might.',
'<b>F. The Novel:</b> أسئلة عن The Count of Monte Cristo (Edmond, Mercédès, Villefort). نص الرواية غير موجود في الدرس المتاح لي، فلا أجيب منه.'],
sum:['مراجعة وحدات 1-3: مفردات + modals + reported speech + translation + reading + writing.','الرواية: بدون إجابات (النص غير متاح).'],q:[{q:'She might be at the library expresses:',o:['possibility','certainty','permission','obligation'],a:0},{q:'"He told me ___ that button." ',o:['not to touch','not touch','to not touch','no touching'],a:0}]}];
Us[7].lessons=[{t:'Review 2: مراجعة الوحدات 4-6 (نموذج الدرس مع حل مشتق)',src:null,
long:[AP+'الأسئلة المحلولة هنا موضوعية ومبنية على قواعد وحدات 4-6. نصوص القراءة والترجمة المقطوعة تُركت.',
K('A. Vocabulary','1 b,a (bright / strong: الأرجح) | 2 a,c (frail, delicate) | 3 a,b (destruction, demolishing) | 4 b,e (varied, different) | 5 d,e (unaware, unfamiliar)<br>6 d | 7 b | 8 a | 9 c | 10 c | 11 b | 12 d | 13 d | 14 d | 15 b | 16 c | 17 d | 18 a | 19 b | 20 c | 21 b | 22 a | 23 a | 24 b | 25 a | 26 c | 27 b | 28 a | 29 d'),
K('B. Language','30 b | 31 b hyphen | 32 a | 33 a | 34 b | 35 b | 36 b | 37 c have | 38 a develop | 39 c have | 40 a | 41 c | 42 b | 43 d | 44 c | 45 c | 46 a | 47 c | 48 a | 49 b | 50 d | 51 c'),
K('Rewrite 52-66','52 He drives a four-door car.<br>53 This is a time-saving machine.<br>54 She wore high-heeled shoes.<br>55 He is a self-centered person.<br>56 He is a curly-haired boy.<br>57 I got my hair cut this morning.<br>58 They had their computer fixed.<br>59 I got my car washed yesterday.<br>60 I had the tires changed.<br>61 We got the office cleaned.<br>62 He asked if/whether I was coming to the party.<br>63 The teacher asked me where I lived.<br>64 She asked if I liked Italian food.<br>65 He asked if I had watched the match the day before.<br>66 She asked me what I was doing then.'),
K('C. Translation','67 جـ | 68 ب | 69 d'),
K('E. Writing','1 c | 2 d | 3 b | 4 a | 5 b | 6 b | 7 d | 8 b | 9 d'),
'<b>مراجعة قواعد:</b> compound adjectives (ten-hour, world-famous, high-heeled)، causative (have/get + object + p.p.)، reported questions (if/whether، لا inversion).',
'<b>D. Reading (summer camps) و F. The Novel:</b> الاستخراج مقطوع ونص الرواية غير متاح، فلم أجب.'],
sum:['مراجعة وحدات 4-6.','compound adjectives, causative, reported questions.'],q:[{q:'The journey took ten hours. It was a ___ journey.',o:['ten-hour','ten-hours','ten hours','tens-hour'],a:0}]}];
})();


;
/* ===== en_u7.js ===== */
(function(){
const V=(rows)=>'<table class="vt en"><tr><th>Word</th><th>Meaning</th></tr>'+rows.map(r=>`<tr><td><b>${r[0]}</b></td><td>${r[1]}</td></tr>`).join('')+'</table>';
const AP='<b>الإجابات من إعداد التطبيق (ليست مفتاح الوزارة).</b> ';
const U=window.SUBJ_EN.units[8];
U.lessons=[
{t:'Lesson 1: Airport Adventures (Reading)',src:null,
long:['<b>القصة:</b> Hazem Samir كان ينتظر إجازته في برشلونة. في مطار Orly بباريس وضع زجاجة عطر في حقيبة اليد ونسي قيود السوائل، فطلب منه ضابط الأمن رميها أو شحنها منفصلة. بعد التفتيش وجد صالة المغادرة مزدحمة فاستكشف المحطة. قابل Jack الذاهب إلى مدريد ونصحه "go with the flow". تأخرت رحلته ساعتين فاستغل الوقت بدل أن ينزعج: تجول، اشترى هدايا، واتصل بعائلته بالفيديو. الإجابة عن سؤال المقدمة: استغل التأخير بشكل إيجابي بدل الإحباط.',
'<b>المفردات:</b>'+V([['boarding pass','a document allowing you to enter the plane'],['departure lounge','the waiting area before your flight'],['terminal','a building where passengers arrive, depart, or transfer flights'],['security checkpoint','where your bags are examined for safety']]),
'<b>Idioms:</b>'+V([['in hot water','in trouble or difficulty'],['someone\'s heart sinks','feel disappointed or worried about something'],['go with the flow','accept situations as they happen without trying to control them'],['update someone on something','to provide someone with the latest news or information']]),
AP+'<b>التدريب:</b> 1-b، 2-d، 3-a، 4-c.',
'<b>التدريب:</b> 1 in hot water، 2 go with the flow، 3 in hot water، 4 go with the flow، 5 heart sank.',
'<b>5a:</b> 1 b (6:00)، 2 b (perfume)، 3 b (two hours).',
'<b>5b:</b> 1 F (سجل أونلاين)، 2 F (Jack إلى مدريد وHazem إلى برشلونة)، 3 T.',
'<b>5c:</b> missed، catch، check، carry. (almost missed my flight / catch the plane / check in online / carry-on luggage... الفراغ الرابع: check any extra bags).',
'<b>5d:</b> 1 من مطار Orly في باريس. 2 وجد زجاجة عطر محظورة فطُلب منه رميها أو شحنها. 3 لأن صالة المغادرة مزدحمة ولم يجد مقعدًا. 4 "من الأفضل أن تسير مع التيار بدل أن تقاوم المواقف غير المتوقعة."'],
sum:['Hazem: عطر في حقيبة اليد، ساعتان تأخير، go with the flow.','in hot water / heart sinks / go with the flow / update someone.','boarding pass, departure lounge, terminal, security checkpoint.'],
q:[{q:'"In hot water" means:',o:['in trouble','in a bath','very cold','tired'],a:0},{q:'"Go with the flow" means:',o:['accept situations as they happen','fight problems','swim','run fast'],a:0},{q:'The security checkpoint is where:',o:['your bags are examined for safety','you eat','you sleep','you buy tickets'],a:0}]},
{t:'Lesson 2: Airport Announcements (Listening & Speaking)',src:null,
long:['<b>فكرة الدرس:</b> مقابلة/إعلان مع Mr. Ahmed (موظف مطار) عن نصائح السفر. الصوت غير متاح، فلا أجيب أسئلة الاستماع 2-4.',
'<b>Listening Tip:</b> أثناء الاستماع: ركز، دوّن ملاحظات سريعة، سجّل الكلمات المفتاحية والأسماء والأرقام.',
'<b>Speaking Tip:</b> عبارات مهذبة: Excuse me... / Could you help me...? / I suggest you... / You should... / Don\'t worry, you can...',
'<b>مفردات مشاكل السفر:</b>'+V([['Lost luggage','Report at airline desk'],['Flight delay','Ask for new flight / wait'],['Lost passport','Go to embassy / call family'],['No hotel booking','Find a hotel / use app'],['Taxi too expensive','Use public transportation']]),
AP+'<b>التدريب (نصائح):</b> 1 You should keep your important papers in a safe bag/pocket. 2 You should report it at the Lost and Found desk. 3 You should arrive early (at least 3 hours before an international flight حسب ما يقوله الدرس غالبًا؛ غير مؤكد دون الصوت). 4 Ask the airport information desk / call the agent. 5 Don\'t worry, you can read a book or walk around the airport.'],
sum:['نصائح مهذبة: I suggest you... / You should...','مشكلات السفر وحلولها (جدول الدرس).','الصوت غير متاح.'],
q:[{q:'Lost passport → ',o:['go to embassy / call family','report at airline desk','use an app','take public transport'],a:0},{q:'Which phrase is polite?',o:['Excuse me, could you help me?','Give me help','Move now','Wrong way'],a:0}]},
{t:'Lesson 3: Paris or Berlin? (Grammar: Past Perfect & Past Perfect Continuous)',src:null,
long:['<b>Past Perfect:</b> يستخدم لإظهار حدث <b>اكتمل قبل حدث آخر</b> أو قبل لحظة محددة في الماضي، ووظيفته ترتيب الأحداث. التركيب: <b>Subject + had + past participle</b>. مثال: When I got to the station, the train had already left. (الحدث 1 الأقدم: left؛ الحدث 2: got).',
'<b>Time words:</b> before, after, by the time, already, just.',
'<b>Past Perfect Continuous:</b> يؤكد <b>مدة</b> نشاط كان مستمرًا حتى لحظة في الماضي. التركيب: <b>Subject + had been + verb-ing</b>. مثال: She was exhausted because she had been running for an hour. (المدة: running for an hour، النتيجة: exhausted). كلمات: for two hours, all morning, since 9 a.m.',
'<b>كيف تختار؟</b> حدث منتهي/نتيجة ← had + p.p. نشاط مستمر/مدة ← had been + ing. فعل حالة (know, be, have) لا يأتي غالبًا بصيغة continuous.',
AP+'<b>التدريب:</b> 1 a (had been)، 2 c (had handed)، 3 c (had played: الأقرب لدرس Past Perfect؛ الصيغة المثالية had been playing غير موجودة بين الخيارات).',
'4 d (had bought)، 5 c (had shone)، 6 d (had been living).',
'<b>التدريب:</b> 1 had been studying، 2 had eaten، 3 had been waiting، 4 had lived (أو had been living)، 5 had stolen، 6 had you been working.',
'<b>التدريب (القصة):</b> had forgotten، had been talking، hadn\'t put on، had been looking forward.',
'<b>التدريب:</b> 1 had finished (had been finished خطأ)، 2 C (صحيحة)، 3 had read، 4 C، 5 had forgotten (الأنسب: I had forgotten to lock the door).',
'<b>الاستماع 1-2:</b> يحتاج الصوت.'],
sum:['Past Perfect: had + p.p. = حدث أقدم.','Past Perfect Continuous: had been + ing = مدة قبل لحظة في الماضي.','for/since/all morning مع الاستمرار.','before, after, by the time, already, just.'],
q:[{q:'When I got to the station, the train ___ already left.',o:['had','has','was','is'],a:0},{q:'She was exhausted because she ___ for an hour.',o:['had been running','had run to','was runned','has run'],a:0},{q:'They ___ in that house for ten years before they sold it.',o:['had lived','live','have lived','are living'],a:0},{q:'By the time he arrived, we ___ all the pizza.',o:['had eaten','eat','have eaten','were eat'],a:0}]},
{t:'Lesson 4: A New Experience (Reading)',src:null,
long:['<b>النص:</b> الراوي سافر لأول مرة إلى اليابان (طوكيو) في الشتاء. قبل الصعود للطائرة كان قد جهّز كل شيء. في المطار رأى موظفين يساعدون المسافرين، واشترى تذكرة قطار، واستخدم عبارات يابانية تدرب عليها لشهور. لاحظ نظافة طوكيو وتنظيمها وأن الناس يتحركون بسرعة وبأدب. تذوق الرامن لأول مرة، وفي النهاية "غيّرت التجربة نظرته للعالم". هنا ترى استخدام Past Perfect و Past Perfect Continuous في سرد الأحداث.',
AP+'<b>3a:</b> 1 b (Japan)، 2 c، 3 b، 4 c (months)، 5 d، 6 c.',
'<b>3b:</b> 1 لأن المطار مزدحم جدًا ولم يرَ مثله، مع موظفين يساعدون مسافرين من حول العالم. 2 استطاع استخدام العبارات اليابانية عمليًا وفهم اللافتات. 3 الناس يتحركون بسرعة لكن بأدب ولا أحد يدفع أو يصرخ؛ المدينة نظيفة ومنظمة. 4 جعلته يرى العالم بطريقة جديدة، لقاء الناس الطيبين وتعلم أشياء جديدة.',
'<b>سؤال المقدمة:</b> الناس في طوكيو يتحركون بسرعة وبأدب.',
'<b>Speaking:</b> عرض شفهي عن وجهة السفر الحلم: why / what to see / where / challenges / what to learn.'],
sum:['اليابان: أول رحلة، مدينة نظيفة ومنظمة.','Past perfect للأحداث السابقة: had packed, had never seen.','Past perfect continuous: had been practicing, had been exploring.'],
q:[{q:'The writer traveled to ___ for the first time.',o:['Japan','China','Korea','Thailand'],a:0},{q:'The writer had been practicing Japanese phrases for ___.',o:['months','days','weeks','years'],a:0},{q:'What surprised the writer about Tokyo streets?',o:['cleanliness and organization','noise','traffic','building size'],a:0}]},
{t:'Lesson 5: An Expository Essay (Writing)',src:null,
long:['<b>التعريف (Writing Tip):</b> المقال الشارح (expository) يشرح موضوعًا بوضوح وبساطة كأنك معلم أو مرشد سياحي؛ <b>الهدف: informing</b>، لا قصة ولا رأي. كلمة expository من expose أي يكشف معلومات.',
'<b>هيكل المقال:</b>'+V([['Introduction','introduce the topic and say what you will explain'],['Body (2-3+ paragraphs)','each paragraph = one main idea with facts, details, examples'],['Conclusion','summarize main points, restate the topic in a new way, NO new information']]),
'<b>نموذج الدرس (التحضير للرحلة): الفقرات وأدوات الربط:</b>'+V([['Introduction','Preparing for a trip is exciting, but it needs careful planning. (but, however, to make sure, in order to)'],['Body 1','The first step is to choose your destination and check the weather forecast. (first, first of all, to begin with, so that)'],['Body 2','Next, make a checklist of all the items you will need. (next, after that, also, in addition, as well as)'],['Body 3','Packing your suitcase is another important stage. (another, remember to, don\'t forget to)'],['Body 4','Before leaving, inform your family or friends about your travel plans. (before, finally, at last)'],['Conclusion','By following these steps, you can reduce stress and enjoy your travel experience. (in conclusion, overall, as a result)']]),
'<b>أدوات الربط:</b> Sequencing: first, next, after that, then, finally, before, in the end. Adding: also, as well as, in addition, another. Purpose/Result: so that, in order to, by doing this, as a result. Contrast: but, however, although.',
'<b>التدريب (How to Stay Healthy، من إعداد التطبيق، أمثلة للملء):</b> Purpose: explain simple ways students stay healthy. Eat well: fruit, vegetables, water, less sugar. Stay active: walking, sports 30 min/day. Hygiene: washing hands prevents germs. Stress: sleep, breaks, talking to friends. Conclusion: small habits make you healthier.',
'<b>Task:</b> مقال 180-200 كلمة عن طرق البقاء آمنًا أثناء السفر باستخدام الروابط أعلاه.'],
sum:['Expository: يشرح ولا يقنع ولا يحكي قصة.','intro + body (فكرة لكل فقرة) + conclusion بلا معلومات جديدة.','روابط: sequencing / adding / purpose / contrast.'],
q:[{q:'The goal of an expository essay is to ___.',o:['inform the reader','tell a story','give your opinion','entertain'],a:0},{q:'The conclusion should:',o:['summarize without new information','add new facts','start a new argument','list unrelated facts'],a:0}]}
];
})();


;
/* ===== en_u8.js ===== */
(function(){
const V=(rows)=>'<table class="vt en"><tr><th>Word</th><th>Meaning</th></tr>'+rows.map(r=>`<tr><td><b>${r[0]}</b></td><td>${r[1]}</td></tr>`).join('')+'</table>';
const AP='<b>الإجابات من إعداد التطبيق (ليست مفتاح الوزارة).</b> ';
const U=window.SUBJ_EN.units[9];
U.lessons=[
{t:'Lesson 1: The Crossroads of Civilizations (Reading)',src:null,
long:['<b>فكرة النص:</b> موقع مصر الجغرافي جعلها مهمة استراتيجيًا: في الركن الشمالي الشرقي لأفريقيا، جسر طبيعي يربط أفريقيا وآسيا وأوروبا. سيناء هي الجسر البري الوحيد إلى آسيا. تتحكم في البحر المتوسط شمالًا والبحر الأحمر شرقًا. قناة السويس (اكتملت 1869) اختصرت طريق التجارة بين أوروبا وآسيا فلا حاجة للدوران حول أفريقيا. التقاء النيل بالمتوسط كوّن دلتا خصبة من أكثر المناطق الزراعية إنتاجًا، والنيل يجري شمالًا أكثر من 4000 ميل ومصدر الحياة منذ القدم.',
'<b>مفردات التدريب:</b>'+V([['geographical','related to the physical features of the earth\'s surface'],['strategically','in a way that is important for planning and advantage in position'],['peninsula','a piece of land almost surrounded by water but connected to the mainland'],['maritime','related to the sea, shipping, or navigation'],['confluence','coming together of two rivers or streams']]),
AP+'<b>3b:</b> 1 b (Asia)، 2 b (1869)، 3 c (4,000).',
'<b>3c:</b> 1 لأنها جسر بين ثلاث قارات وتتحكم في بحرين وممرات تجارة. 2 هي الجسر البري الوحيد لآسيا. 3 صنعت طريقًا مائيًا مباشرًا بين أوروبا وآسيا فألغت الدوران حول أفريقيا. 4 لالتقاء النيل بالمتوسط فتكونت أرض خصبة.',
'<b>Speaking:</b> أعط سببًا تاريخيًا (حضارة قديمة)، جغرافيًا (موقع بين قارتين وقناة السويس)، ثقافيًا (تنوع وتقاليد).'],
sum:['مصر جسر بين أفريقيا وآسيا وأوروبا.','قناة السويس 1869.','النيل > 4000 ميل، الدلتا خصبة.','geographical, strategically, peninsula, maritime, confluence.'],
q:[{q:'The Suez Canal was completed in:',o:['1869','1769','1969','2009'],a:0},{q:'Sinai Peninsula connects Egypt to:',o:['Asia','south Africa','western Europe','north Africa'],a:0},{q:'"Confluence" means:',o:['coming together of two rivers','a type of land','a ship','a law'],a:0}]},
{t:'Lesson 2: "I Am Hammurabi, King of Babylon" (Listening & Vocabulary)',src:null,
long:['<b>فكرة الدرس:</b> نص مسموع عن بلاد الرافدين على لسان الملك حمورابي. الصوت غير متاح، فلا أجيب أسئلة الاستماع المعتمدة عليه.',
AP+'<b>التدريب (مفردات):</b> 1 irrigation، 2 fertile، 3 foundation، 4 scribe، 5 ziggurats.',
'<b>مفردات:</b> fertile soil، irrigation system، legal code، scribe، paradise، foundation.',
'<b>2c (حسب المعروف من محتوى الدرس):</b> 1 b (فيضانات النهرين تجعل التربة خصبة)، 2 c (جعل القوانين متساوية للجميع: تقدير من إعداد التطبيق، يحتاج الصوت للتأكيد)، 3 b (الكتبة يسجلون)، 4 b (إظهار القوة: بحسب النص المسموع، غير مؤكد).',
'<b>أسئلة المناقشة 2d:</b> إجابات حرة: الأنهار تساعد بالري والنقل والخصوبة. الأولويات (زراعة/قوانين/معابد) رأي شخصي مع سبب.'],
sum:['fertile, irrigation, scribe, ziggurat, foundation.','الأنهار = ري + خصوبة + نقل.','الصوت غير متاح، 2c تقديرية.'],
q:[{q:'A scribe was responsible for:',o:['writing records on clay tablets','building temples','fighting','sailing'],a:0},{q:'Irrigation systems bring water ___.',o:['from rivers to fields','to the sky','to the moon','from fields to rivers'],a:0}]},
{t:'Lesson 3: A Tourist Diary (Grammar: Active & Passive Voice)',src:null,
long:['<b>Active:</b> الفاعل يؤدي الفعل. Subject + verb + object. مثال: Engineers built the canal.',
'<b>Passive:</b> الفاعل يتلقى الفعل. <b>Subject + be + past participle (+ by + agent)</b>. مثال: The canal was built by engineers.',
'<b>متى نستخدم Passive:</b>'+V([['1 Unknown agent','The pyramid was constructed thousands of years ago.'],['2 Unimportant agent','Cotton is grown in the Nile Delta.'],['3 Obvious agent','The criminal was arrested. (by the police is obvious)'],['4 Formal/scientific writing','The experiment was conducted carefully.']]),
'<b>Grammar Summary:</b> Active إذا الفاعل مهم؛ Passive إذا المفعول أهم؛ شائع في الكتابة الرسمية والعلمية؛ نحذف by + noun إذا الفاعل مجهول أو غير مهم أو واضح.',
'<b>طريقة التحويل:</b> المفعول يصبح فاعلًا ← be بنفس زمن الفعل الأصلي ← p.p. ← by + الفاعل. الأزمنة: present simple: is/are + pp؛ past simple: was/were + pp؛ continuous: is/was being + pp؛ perfect: has/have been + pp.',
AP+'<b>3a:</b> 1 A، 2 P، 3 A، 4 P، 5 P.',
'<b>3b:</b> 1 The Suez Canal was designed by Ferdinand de Lesseps. 2 The project was completed (by workers) in 1869. 3 Millions of tons of cargo are carried through the canal (by ships).',
'<b>3c:</b> 1 The police arrested the smuggler. 2 Shady was flying a kite. 3 The lion attacked the deer. 4 My sister has drawn this portrait.',
'<b>3d:</b> 1 d (was built)، 2 b (has prepared)، 3 a (are being delivered)، 4 b (were played)، 5 a (was enjoyed).',
'<b>التدريب (النص):</b> is situated، is bordered، was constructed، transformed (was constructed ... and transformed)، pass، collects.',
'<b>التدريب:</b> 1 The Pyramids were built... 2 are visited → visit (Many tourists visit...) 3 are explained → were explained (The climate zones... were explained) 4 are located ... and get more rain (Mediterranean cities are located) 5 Underground water is found.',
'<b>الاستماع 1-2:</b> يحتاج الصوت.'],
sum:['Passive = be + p.p. (+ by agent).','نستخدمه حين الفاعل مجهول/غير مهم/واضح أو في الكتابة الرسمية.','زمن be = زمن الجملة الأصلية.'],
q:[{q:'The new library ___ last year.',o:['was built','was building','built','builds'],a:0},{q:'The packages ___ by the delivery service now.',o:['are being delivered','delivered','are delivering','is delivered'],a:0},{q:'Ferdinand de Lesseps designed the canal. →',o:['The canal was designed by Ferdinand de Lesseps.','The canal designed by him.','The canal is designing.','Lesseps was designed.'],a:0},{q:'My sister has drawn this portrait. →',o:['This portrait has been drawn by my sister.','This portrait was drawing.','This portrait is drawn.','This portrait had drawn.'],a:0}]},
{t:'Lesson 4: Ancient China: The Middle Kingdom (Reading)',src:null,
long:['<b>النص:</b> سُميت الصين القديمة "المملكة الوسطى" لأنها اعتقدت أنها مركز العالم. حكمتها سلالات (Shang, Zhou, Han). من إنجازاتها <b>سور الصين العظيم</b> لحماية الشعب من الغزو الشمالي. موطن الابتكار: الورق والطباعة والبارود والبوصلة. عبر <b>طريق الحرير</b> نقل التجار الحرير والشاي والخزف وتبادلوا الأفكار. الزراعة ازدهرت على نهري Yellow وYangtze. وجيش التراكوتا (آلاف الجنود الطينيين) لحراسة قبر أول إمبراطور Qin Shi Huang.',
'<b>مفردات التدريب:</b>'+V([['dynasty','a ruler\'s family line'],['innovation','the act of creating something new'],['Silk Road','a long-distance trade route connecting East and West'],['terracotta','a type of baked clay used for sculptures'],['porcelain','fine ceramic material used for art and dishes']]),
AP+'<b>التدريب:</b> 1 b، 2 d (steam engine)، 3 b (Asia, Africa, Europe)، 4 a.',
'<b>التدريب:</b> 1 إجابة حرة (مثل الورق أو الطباعة لانتشار المعرفة). 2 نقل البضائع والأفكار والتكنولوجيا بين الشرق والغرب. 3 (Confucianism غير مذكورة في النص؛ النص يقول الفلاسفة والعلماء حفظوا المعرفة، فلا أجيب إلا بما ورد: الفلسفة والدين لعبا دورًا مهمًا). 4 لأنه رمز لقوة الصين وحرفيتها. 5 رأي شخصي.',
'<b>Speaking:</b> تخيل أنك تاجر على طريق الحرير: البضائع (silk, tea, porcelain)، الصحاري والجبال، الشعوب.'],
sum:['Middle Kingdom = مركز العالم.','سور الصين، ورق، طباعة، بارود، بوصلة.','Silk Road + Terracotta Army.'],
q:[{q:'The Great Wall was built mainly to ___.',o:['protect China against invasions','trade goods','support agriculture','show wealth only'],a:0},{q:'Which invention did NOT come from Ancient China?',o:['Steam engine','Compass','Printing','Gunpowder'],a:0},{q:'The Terracotta Army was created to ___.',o:['guard a tomb','fight battles','protect the wall','teach soldiers'],a:0}]},
{t:'Lesson 5: A Descriptive Essay (Writing)',src:null,
long:['<b>التعريف:</b> المقال الوصفي يستخدم لغة حية لوصف شخص أو مكان أو شيء أو تجربة بحيث يشعر القارئ أنه هناك؛ "ارسم صورة بالكلمات" باستخدام الحواس الخمس.',
'<b>الحواس الخمس:</b>'+V([['Sight','bright red, tall and crooked'],['Sound','a loud rumble, a soft whisper'],['Smell','freshly baked bread, salty ocean air'],['Taste','sweet and tangy, bitter and spicy'],['Touch','smooth and cold, rough and scratchy']]),
'<b>Simile vs Metaphor:</b> Simile تستخدم like أو as: The moon was like a glowing pearl. Metaphor تقول إنه هو: The moon was a glowing pearl.',
'<b>خطوات الكتابة:</b> 1 اختر موضوعًا تعرفه 2 Brainstorm بالحواس 3 صفات وظروف قوية (the enormous, fluffy cat؛ walked swiftly) 4 نظّم: مقدمة، فقرات لكل فكرة، روابط (first, next, then, finally)، ترتيب منطقي (من العام للخاص أو من الخارج للداخل)، خاتمة، خطة قصيرة.',
'<b>نص النموذج "A Beach at Sunset":</b> صفات: soft sand, cool evening wind, gentle sound. تشبيه: The sea shines with light, like glass reflecting fire.',
AP+'<b>التدريب (أمثلة):</b> 1 as soft as cotton. 2 a nightmare / a giant parking lot. 3 like diamonds/stars. 4 a gentle breeze/silk.',
'<b>Writing 4:</b> مقال 180-200 كلمة عن يوم في المتحف المصري باستخدام الحواس والتشبيهات.'],
sum:['5 حواس.','simile = like/as؛ metaphor = is.','مقدمة + فقرات + خاتمة + روابط.'],
q:[{q:'"The moon was like a glowing pearl" is a ___.',o:['simile','metaphor','question','rule'],a:0},{q:'"His voice was a velvet blanket" is a ___.',o:['metaphor','simile','fact','date'],a:0}]}
];
})();


;
/* ===== en_u9.js ===== */
(function(){
const V=(rows)=>'<table class="vt en"><tr><th>Word</th><th>Meaning</th></tr>'+rows.map(r=>`<tr><td><b>${r[0]}</b></td><td>${r[1]}</td></tr>`).join('')+'</table>';
const AP='<b>الإجابات من إعداد التطبيق (ليست مفتاح الوزارة).</b> ';
const U=window.SUBJ_EN.units[10];
U.lessons=[
{t:'Lesson 1: A Journey to a Black Hole (Reading)',src:null,
long:['<b>فكرة النص:</b> الثقب الأسود ليس مجرد وحش يبتلع كل شيء؛ هو مكان تكون فيه الجاذبية قوية لدرجة أن الضوء لا يهرب، وهو أيضًا لغز وحارس أسرار الكون. عند حافته، المسماة <b>event horizon</b>، يتباطأ الزمن. الكتّاب وصانعو الأفلام يستخدمونه رمزًا للمجهول: خطر لدى البعض وفرصة لدى آخرين، وربما بوابة لأبعاد أخرى. الإجابة عن سؤال المقدمة: يذكّراننا بأن الكون مليء بالألغاز وأن الفضول مفتاح فهمها.',
'<b>مفردات التدريب:</b>'+V([['boundary','the edge or limit of an area'],['dimension','a measurement or aspect of something'],['opportunity','a chance to do something'],['curiosity','a strong desire to know or learn something'],['mystery','something that is difficult to explain or understand']]),
AP+'<b>3c:</b> 1 c، 2 b (the edge of a black hole)، 3 d.',
'<b>3a:</b> (1) لأنها غامضة ويمكن أن تكون بوابة لأبعاد جديدة ومغامرات. (2) كرمز للمجهول: خطر أو فرصة. (3) رأي شخصي.',
'<b>3d (مرادفات/أضداد، اقتراحات):</b> chance = opportunity / ضده misfortune؛ hidden = concealed / ضده visible؛ fear = dread / ضده courage؛ beginning = start / ضده end.'],
sum:['Black hole: جاذبية لا يهرب منها الضوء.','event horizon = حافة الثقب الأسود.','رمز للمجهول: خطر أو فرصة.','يذكّرنا بالألغاز والفضول.'],
q:[{q:'The event horizon is:',o:['the edge of a black hole','a new galaxy','a type of star','the beginning of time'],a:0},{q:'"Opportunity" means:',o:['a chance to do something','an edge','a mystery','a desire to learn'],a:0}]},
{t:'Lesson 2: Misconception (Listening & Speaking)',src:null,
long:['<b>فكرة الدرس:</b> بث إذاعي عن مفاهيم خاطئة حول الثقوب السوداء. الصوت غير متاح فلا أجيب أسئلة الاستماع.',
'<b>مفردات التدريب:</b>'+V([['invisible','something that cannot be seen'],['trapdoor','a secret or hidden door'],['horizon','the line where the earth or the sky seem to meet']]),
'<b>Myth or Fact:</b> Black holes swallow everything? Myth: they only pull in things that get very close; if the Sun became a black hole, Earth would stay in orbit.',
'<b>أمثلة أساطير للمناقشة:</b> Black holes can swallow the whole galaxy. / We can see black holes directly with telescopes. / Black holes are dark so they don\'t give off any energy. / If a star turns into a black hole, it becomes stronger and pulls harder.',
AP+'من نص الدرس 4 (Unit 9 L4) يمكن تصنيف: swallow whole galaxy = أسطورة (النص: بعيدًا عنها لا تسحب)، see directly = الصورة الأولى 2019 التقطت "ظل" الثقب لا الثقب نفسه.'],
sum:['invisible, trapdoor, horizon.','Myth: يبتلع كل شيء. Fact: يسحب ما يقترب منه فقط.'],
q:[{q:'"Invisible" means:',o:['cannot be seen','secret door','a horizon','very large'],a:0}]},
{t:'Lesson 3: Universe\'s Mysteries (Grammar: Verbs + to-infinitive / gerund)',src:null,
long:['<b>Verb + to-infinitive:</b> want, need, hope, plan, decide, agree, refuse, offer, promise, seem, appear, tend. مثال: Scientists want to discover more about black holes.',
'<b>Verb + gerund:</b> enjoy, finish, avoid, suggest, practice, consider, imagine, mind, risk. مثال: I enjoy reading about space exploration.',
'<b>أفعال تأخذ الاثنين بمعنى مختلف (Tip Voice):</b>'+V([['remember to + inf','don\'t forget (future): Every time before the meeting I remember to call him.'],['remember + ing','recall the past: I remember calling him.'],['stop to + inf','paused in order to do: He stopped to observe the stars.'],['stop + ing','quit the activity: He stopped observing the stars.'],['try to + inf','make an effort: Try to understand this concept.'],['try + ing','experiment: Try reading this book.']]),
'<b>نفس المعنى:</b> begin, start, continue, like, love, hate, prefer: I love to study / love studying astronomy.',
AP+'<b>التدريب:</b> 1 to find، 2 reading، 3 to comment، 4 using، 5 to postpone، 6 explaining، 7 to work، 8 living.',
'<b>التدريب:</b> 1 remember setting (recall)، 2 remember to set، 3 stopped working (quit)، 4 stopped to listen... بحسب الدرس: (quit) stopped listening، (paused) stopped to listen، 6 try to understand.',
'<b>التدريب (النص):</b> studying، to specialize، reading، being (remember being fascinated)، to launch، to discover، to continue، to push، supporting (I would suggest supporting)، to give up، learning (practice learning)، stopping، asking (never stopping asking).',
'<b>الاستماع 1-2:</b> مجاب جزئيًا بالقاعدة: 1 to guess (refuse to)، 2 imagining، 3 to reveal، 4 making. (الجزء T/F يحتاج الصوت)'],
sum:['to + inf: want, need, hope, plan, decide, agree, refuse, offer, promise, seem, tend.','gerund: enjoy, finish, avoid, suggest, practice, consider, imagine, mind, risk.','remember/stop/try تتغير بالمعنى.'],
q:[{q:'Scientists hope ___ evidence of life on Mars.',o:['to find','finding','find','found'],a:0},{q:'I suggest ___ more about quantum physics.',o:['reading','to read','read','to reading'],a:0},{q:'He stopped ___ the stars (he quit).',o:['observing','to observe','observe','observed'],a:0},{q:'I can\'t imagine ___ on another planet.',o:['living','to live','live','lived'],a:0}]},
{t:'Lesson 4: The Mystery of Black Holes (Reading)',src:null,
long:['<b>النص:</b> الثقوب السوداء أجرام كونية لها جاذبية لا يفلت منها شيء بعد عبور event horizon. تتكون غالبًا حين ينهار نجم ضخم (20 ضعف كتلة الشمس على الأقل) تحت جاذبيته في أقل من ثانية، فتنضغط كتلته في نقطة صغيرة جدًا تسمى <b>singularity</b>. الأنواع: <b>stellar</b> (الأكثر شيوعًا من نجوم منهارة) و<b>supermassive</b> (ملايين أو مليارات أضعاف كتلة الشمس في مراكز معظم المجرات ومنها Milky Way). تنحني حولها المسافة والزمن (تنبأ Einstein)، وفي 2019 التُقطت أول صورة لظل ثقب أسود. تساعد في تشكل المجرات وتطورها.',
'<b>مفردات التدريب:</b>'+V([['universe','everything that exists: space, time, matter, and energy'],['singularity','the point in a black hole where matter is crushed to infinite density'],['gravity','the force that pulls objects toward each other, like Earth pulling us down'],['galaxy','a huge system of stars, gas, and dust held together by gravity'],['Milky Way','the galaxy that contains our Solar System'],['cosmic/cosmos','related to the universe; cosmos is another word for the universe, often used in poetry or science']]),
AP+'<b>3b:</b> 1 universe، 2 event horizon، 3 singularity، 4 gravity، 5 galaxy، 6 Milky Way، 7 cosmos.',
'<b>3c:</b> 1 c، 2 b.',
'<b>3d:</b> (1) عندما تنفد وقود نجم ضخم (20 ضعف الشمس على الأقل) فينهار تحت جاذبيته. (2) stellar وsupermassive. (3) التقطوا أول صورة لظل ثقب أسود. (4) تتحكم في تكوّن المجرات وتطورها. (5) أثبتت نظريات كثيرة (مثل انحناء الزمكان).'],
sum:['تتكون من انهيار نجوم ≥20× الشمس.','singularity = كثافة لا نهائية.','stellar vs supermassive (في مراكز المجرات).','2019: أول صورة لظل ثقب أسود.'],
q:[{q:'Most black holes form when ___.',o:['massive stars run out of fuel and collapse','planets collide','comets melt','galaxies split'],a:0},{q:'Supermassive black holes are typically found ___.',o:['at the center of galaxies','on Earth','in the Sun','in comets'],a:0},{q:'Singularity means ___.',o:['the point where mass is compressed to infinite density','a type of galaxy','a star','a light ray'],a:0}]},
{t:'Lesson 5: A Mystery Story (Writing)',src:null,
long:['<b>التعريف (Writing Tip):</b> قصة الغموض: حكاية قصيرة عن لغز أو جريمة تحتاج حلًا، والمحقق (detective) يتبع الأدلة (clues).',
'<b>4 خطوات:</b>'+V([['1 Think of a Mystery','Start with a question: Who took the cookies? Why did the lights go out? Keep it simple and fun.'],['2 Create a Detective','A student, a pet, a robot, or a talking cat; give a name and special skill'],['3 Add Clues and Red Herrings','Clues help solve; red herrings are fake clues that confuse. Use 2-3 real clues and 1 red herring'],['4 Solve the Mystery','The detective puts the clues together and reveals the truth; the answer must fit the clues']]),
'<b>Tips for Mystery Writers:</b> Keep the reader guessing; don\'t tell the answer too soon; make sure the clues lead to the solution.',
'<b>مثال الدرس (Mystery Box):</b> The school clock stopped / lunchbox stolen؛ clues: oil on the floor, tool nearby, a student seen near the clock؛ misleading clue: stopped at 3:00.',
'<b>Activity 4:</b> اكتب نهاية قصة فرشاة الرسم المفقودة (Mai, Maha, Manar؛ الفرشاة مبللة بدهان أزرق ولا أحد يستخدم الأزرق).',
'<b>Writing:</b> قصة غموض بالعناصر: Title, Detective, Mystery, Solution.'],
sum:['4 خطوات: لغز، محقق، أدلة + red herring، حل.','2-3 أدلة حقيقية و1 مضلل.','الحل يجب أن يتوافق مع الأدلة.'],
q:[{q:'A red herring is ___.',o:['a fake clue','a real clue','a detective','a solution'],a:0},{q:'How many real clues does the book suggest?',o:['2-3','10','0','1 only'],a:0}]}
];
})();


;
/* ===== en_u10.js ===== */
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


;
/* ===== en_u11.js ===== */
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


;
/* ===== en_u12.js ===== */
(function(){
const V=(rows)=>'<table class="vt en"><tr><th>Word</th><th>Meaning</th></tr>'+rows.map(r=>`<tr><td><b>${r[0]}</b></td><td>${r[1]}</td></tr>`).join('')+'</table>';
const AP='<b>الإجابات من إعداد التطبيق (ليست مفتاح الوزارة).</b> ';
const U=window.SUBJ_EN.units[14];
U.lessons=[
{t:'Lesson 1: How Should Secondary Students Choose Their Universities? (Reading)',src:null,
long:['<b>فكرة النص:</b> اختيار الجامعة من أهم قرارات الطالب لأنه يؤثر في مهنته وصداقاته ونمط حياته، فعليه أخذ وقته. الخطوات: (1) التفكير في <b>المادة</b> التي يحبها وتناسب اهتماماته وقدراته. (2) النظر في <b>الجامعة نفسها</b>: شهرتها في تخصص، ومكتباتها ومرافقها الرياضية وفرصها الدولية. (3) <b>الموقع</b>: قرب الأسرة أو تجربة مدينة/بلد جديد (الدراسة بالخارج تعطي استقلالًا ووعيًا ثقافيًا لكنها تحتاج شجاعة وتخطيطًا ماليًا). (4) <b>طلب النصيحة</b> من المعلمين والأهل ومستشاري المهن وطلاب أقدم. الخلاصة: لا توجد جامعة "أفضل" للجميع.',
'<b>مفردات التدريب:</b>'+V([['reputation','the opinion people have about something or someone'],['independence','freedom to make your own decisions'],['cultural awareness','knowledge about different traditions and lifestyles'],['career','a job or professional path in life'],['counselor','a person who gives advice and guidance']]),
AP+'<b>3a:</b> 1 لأنه يؤثر في المهنة والصداقات ونمط الحياة. 2 المادة التي يريد دراستها. 3 مرافق مثل المكتبات والمرافق الرياضية، والفرص الدولية، والسمعة في تخصص. 4 الاستقلال والوعي الثقافي. 5 المعلمون والأهل ومستشارو المهن وطلاب أقدم.',
'<b>3b:</b> 1 F، 2 T، 3 F، 4 T، 5 F.',
'<b>Writing 4 (مقال رأي 180-200 كلمة):</b> هيكل: claim (أهم عامل مثلًا: المادة المناسبة للاهتمام) ← reason 1 + مثال ← reason 2 ← مقابل/تحدٍّ ← conclusion.'],
sum:['4 عوامل: المادة، الجامعة، الموقع، النصيحة.','الدراسة بالخارج: استقلال ووعي ثقافي لكن شجاعة وتخطيط مالي.','لا توجد جامعة أفضل للجميع.'],
q:[{q:'What should students consider first?',o:['the subject they want to study','the location','rankings only','parents\' job'],a:0},{q:'"Counselor" means:',o:['a person who gives advice and guidance','a student','a job','a library'],a:0},{q:'Studying abroad can give students ___.',o:['independence and cultural awareness','nothing','free money','less work'],a:0}]},
{t:'Lesson 2: Apprenticeships (Listening & Vocabulary)',src:null,
long:['<b>فكرة الدرس:</b> قصة Mona وتدريبها المهني (apprenticeship) في الخياطة/الأزياء. الصوت غير متاح فلا أجيب تمارين 3b و3c.',
'<b>مفردات التدريب:</b>'+V([['apprenticeship','a period of training in a job'],['terrified','very scared'],['rehearsal','practice before the final performance'],['inspiring','motivating and encouraging']]),
AP+'<b>التدريب:</b> 1 d clothing، 2 a terrified، 3 b apprenticeship، 4 a applicants، 5 b inspiring، 6 c rehearsal.',
'<b>Role-play:</b> A مستشار مهني ينصح بين الجامعة والتدريب المهني؛ B طالب أنهى الثانوية يشرح اهتماماته ومخاوفه وأهدافه، ويقرران معًا.'],
sum:['apprenticeship, terrified, rehearsal, inspiring.','الصوت غير متاح.'],
q:[{q:'An apprenticeship is:',o:['a period of training in a job','a type of clothes','a test','a rehearsal'],a:0},{q:'"Rehearsal" means:',o:['practice before the final performance','a job','a fear','a dress'],a:0}]},
{t:'Lesson 3: University Life vs. School Life (Grammar: Question Tags)',src:null,
long:['<b>التعريف:</b> Question tag = سؤال قصير في نهاية الجملة، نستخدمه لـ (1) التحقق من معلومة: You\'re Egyptian, aren\'t you? (2) طلب الموافقة: This movie is great, isn\'t it?',
'<b>القواعد الثماني:</b>'+V([['1 Positive → negative tag','You are a student, aren\'t you? / He can swim, can\'t he?'],['2 Negative → positive tag','She isn\'t here, is she? / They don\'t eat meat, do they?'],['3 Same auxiliary','He is a teacher, isn\'t he?'],['4 No auxiliary → do/does/did','You like football, don\'t you? / He went to Cairo, didn\'t he?'],['5 I am','I\'m late, aren\'t I?'],['6 Everyone','Everyone knows the answer, don\'t they? (فعل مفرد والضمير جمع)'],['7 Let\'s','Let\'s go out, shall we?'],['8 Imperatives','Clean your room, will you/won\'t you? Don\'t go, will you/won\'t you?']]),
'<b>طريقة الحل:</b> 1) حدد الفعل المساعد (أو do/does/did) 2) اعكس الإثبات والنفي 3) استخدم الضمير المناسب للفاعل.',
AP+'<b>التدريب:</b> 1 don\'t they، 2 do they، 3 can\'t it، 4 aren\'t they، 5 isn\'t it.',
'<b>التدريب:</b> 1 b، 2 a، 3 a، 4 a، 5 b.',
'<b>التدريب (التصحيح):</b> 1 shall we. 2 do they. 3 aren\'t you. 4 can\'t he. 5 weren\'t we. 6 does she. 7 aren\'t I. 8 didn\'t he. 9 don\'t they. 10 didn\'t they.',
'<b>الاستماع 1-2:</b> يحتاج الصوت.'],
sum:['إيجاب ← tag سلبي، سلب ← tag إيجابي.','نفس المساعد؛ بدون مساعد do/does/did.','I am → aren\'t I؛ Let\'s → shall we؛ أمر → will you.'],
q:[{q:'She\'s a doctor, ___?',o:['isn\'t she','is she','doesn\'t she','wasn\'t she'],a:0},{q:'You don\'t like coffee, ___?',o:['do you','don\'t you','did you','aren\'t you'],a:0},{q:'I\'m your best friend, ___?',o:['aren\'t I','don\'t I','isn\'t I','didn\'t I'],a:0},{q:'Let\'s play together, ___?',o:['shall we','don\'t we','will we','do we'],a:0},{q:'He went to Luxor last summer, ___?',o:['didn\'t he','doesn\'t he','isn\'t he','won\'t he'],a:0}]},
{t:'Lesson 4: Real Paths, Real Passions (Reading)',src:null,
long:['<b>النصوص:</b> ثلاثة طلاب يتحدثون عن تخصصاتهم. <b>A (Rana):</b> Digital and Social Media، عملي جدًا، 12 أسبوعًا خبرة عمل في وكالة رقمية، و91% يجدون عملًا مباشرة بعد التخرج، وتشمل الجوانب الفلسفية والأخلاقية للسوشيال ميديا. <b>B (Adel):</b> تاريخ مصر القديمة؛ الناس يظنونه ضيقًا لكنه واسع: الهيروغليفية وثقافة مصر الحديثة، وفي السنة الثالثة يقضي وقتًا في جامعة في مصر. <b>C (Hind):</b> Red Sea Diving Science and Technology، دورة سنتين: تاريخ الغوص، علم النفس البحري، تصميم معدات؛ تحب زملاءها لأنهم يتشاركون الشغف ويعملون كفريق. الإجابة عن سؤال المقدمة: Hind تدرس علوم وتكنولوجيا الغوص في البحر الأحمر.',
AP+'<b>3a:</b> 1 Hind، 2 Adel، 3 Adel، 4 Rana، 5 Hind.',
'<b>3b:</b> 1 c (91%)، 2 b، 3 b.',
'<b>3c:</b> 1 digital agency، 2 Ancient، 3 psychology، 4 philosophical، 5 mummies.',
'<b>Speaking 4:</b> اختر تخصصًا من: architecture, business studies, dentistry, engineering, geology, law, nursing مع سبب.'],
sum:['Rana: عملي، 91% عمل.','Adel: مصر القديمة ليست ضيقة.','Hind: غوص، سنتان، شغف مشترك.'],
q:[{q:'What percentage of students in Rana\'s course get jobs after graduation?',o:['91%','100%','75%','50%'],a:0},{q:'What do Red Sea Diving students share?',o:['Passion','Food','Books','Travel'],a:0}]},
{t:'Lesson 5: Writing a Biography (Writing)',src:null,
long:['<b>التعريف:</b> السيرة الذاتية (biography) نص عن حياة شخص يكتبه شخص آخر. تجيب: Who? When and where? What? Why important?',
'<b>البنية:</b>'+V([['1 Introduction','Who is the person? Why are they important?'],['2 Early life','Birth, family, childhood, education'],['3 Major achievements','Career, discoveries, awards, contributions'],['4 Later life','Old age, retirement, death (if applicable)'],['5 Conclusion','Summary of why this person is remembered']]),
'<b>Language Focus:</b> زمن ماضٍ (was, studied, wrote)، روابط (first, then, later, finally, because, however, although)، تواريخ وتعبيرات زمنية (in 1995, at the age of 20, during his career)، ضمير الغائب (He/She/They).',
'<b>النموذج: Naguib Mahfouz:</b> كاتب مصري وُلد في القاهرة 1911، درس الفلسفة في جامعة القاهرة، بدأ كتابة روايات عن المجتمع المصري في 1952، أشهر أعماله Cairo Trilogy، فاز بجائزة نوبل للأدب 1988 (أول كاتب عربي)، توفي 2006.',
AP+'<b>أسئلة النموذج:</b> 1 In 1911. 2 Philosophy at Cairo University. 3 Winning the Nobel Prize for Literature in 1988, the first Arab writer to receive it.',
'<b>Task:</b> اكتب سيرة 180-200 كلمة عن شخص من اختيارك بنفس البنية.'],
sum:['5 أجزاء: intro, early life, achievements, later life, conclusion.','ماضٍ + ضمير غائب + تواريخ + روابط.'],
q:[{q:'A biography is written by ___.',o:['another person','the person himself','nobody','a robot'],a:0},{q:'Biographies mainly use the ___ tense.',o:['past','future','imperative','question'],a:0}]}
];
})();


;
/* ===== en_rev4.js ===== */
(function(){
const AP='<b>الإجابات من إعداد التطبيق (ليست مفتاح الوزارة).</b> ';
const K=(h,a)=>'<b>'+h+'</b><p class="en">'+a+'</p>';
window.SUBJ_EN.units[15].lessons=[{t:'Review 4: مراجعة الوحدات 10-12 (نموذج الدرس مع حل مشتق)',src:null,
long:[AP+'حللت الأسئلة الموضوعية الظاهرة بالكامل في الاستخراج. أسئلة 1-8 و23-25 وبعض نصوص القراءة مقطوعة فتُركت.',
K('A. Vocabulary','9 b hospitality | 10 a unhesitatingly | 11 c touching | 12 a career | 13 b scrolling | 14 a counselor | 15 d reputation | 16 a memories | 17 a flow | 18 c rejection | 19 a tone | 20 b rhythm | 21 a cheerful | 22 c daffodils'),
K('B. Language','26 b | 27 b | 28 a | 29 b | 30 b | 31 c | 32 b | 33 c | 34 b | 35 b | 36 b | 37 b | 38 a | 39 b | 40 b | 41 c | 42 c | 43 b | 44 b | 45 a'),
K('Rewrite 1-5','1 I like the car which you bought last week.<br>2 The hotel where we stayed was expensive.<br>3 The day when we got married was rainy.<br>4 The students who study English every day are hard-working.<br>5 The book which I borrowed from the library is very interesting.<br>6-10: أسئلة superlative: 6 That restaurant is the best. 7 My house is the smallest. 8 The next problem is the most difficult. 9 Mount Everest is the highest mountain. (10 مقطوع)'),
K('C. Translation','1 ج | 2 ب (العربي→الإنجليزي: 2 d)'),
K('D. Reading (folk tales)','2 b moral lessons | 3 c tricksters | 4 a personification | 5 c intangible | 6 d evolving details with each telling | 7 a collective memory'),
K('E. Writing','1 a first | 2 b date | 3 a writer\'s | 4 d stanzas | 5 a rhyme | 6 b tone | 7 c word choice | 10 b achievements | 11 b | 12 b | 13 b | 14 c | 15 b')],
sum:['مراجعة 10-12: relative clauses، comparatives/superlatives، question tags، folk tales، poems، diary، biography.'],q:[{q:'The man ___ fixed our car is very kind.',o:['who','which','when','where'],a:0},{q:'You\'ve met them before, ___?',o:['haven\'t you','have you','aren\'t you','didn\'t you'],a:0}]}];
})();


;
/* ===== en_rev3.js ===== */
(function(){
const AP='<b>الإجابات من إعداد التطبيق (ليست مفتاح الوزارة).</b> ';
const K=(h,a)=>'<b>'+h+'</b><p class="en">'+a+'</p>';
const Us=window.SUBJ_EN.units;
Us[11].lessons=[{t:'Review 3: مراجعة الوحدات 7-9 (نموذج الدرس مع حل مشتق)',src:null,
long:[AP+'تم حل الأسئلة الموضوعية الظاهرة في الاستخراج (من 11 فصاعدًا). أسئلة 1-10 لم أستخرج نصها فلم أجب.',
K('A. Vocabulary','11 a stuck? (غير مؤكد؛ الجملة: Some people feel ___ in big crowds: الأنسب stuck/claustrophobic، stuck هو الخيار المنطقي) | 12 a bustle | 13 d monument | 14 c soil | 15 a reputation | 16 a astronomers | 17 b curiosity | 18 d irrigation | 19 b peninsula | 20 a scribes | 21 b ziggurats | 22 b scholar | 23 a dimensions | 24 a compressed'),
K('B. Language','25 a | 26 c | 27 a | 28 a | 29 a | 30 c | 31 c | 32 c | 33 b | 34 a | 35 b | 36 c | 37 b | 38 b | 39 a | 40 b | 41 c | 42 a | 43 d | 44 a'),
K('Rewrite','1 After she had finished her homework, she went to bed.<br>2 She had packed her bags before she went to the airport.<br>3 No sooner had I got to the station than the train left.<br>4 He didn\'t leave the office until he had met the boss. (أو: He did not leave until after meeting)<br>5 My car is being repaired right now.<br>6 He denied stealing the money.<br>7 Our tests were corrected by the teacher yesterday.<br>8 The results will be announced tomorrow.<br>9 My wallet has been stolen.<br>10 English is spoken all over the world.<br>11 She promised to help me.<br>12 He admitted that it was his mistake (or: admitted it was his mistake).<br>13 We suggested going out tonight.<br>14 I decided to buy a new computer.<br>15 He can\'t stand waiting in long lines.'),
K('C. Translation','1 أ | 2 د | 3 ج | الإنجليزية: 1 a (priceless treasure) | 2 d (الوحيد الذي فيه immense وlight وevent horizon بشكل صحيح)'),
K('D. Reading (the detective story)','1 b study | 2 d lock | 3 c dead from a gunshot | 4 b time was running out | 5 c setting sun | 6 a disappear | 7 b plan to confuse enemies | 8 b why he staged the crime'),
K('E. Writing','1 b | 2 a | 3 c | 4 b | 5 a | 6 b | 7 b | 8 d | 9 a | 10 d | 11 c | 12 a | 13 a | 14 a | 15 b'),
'<b>ملاحظة:</b> E.12 و15: الخيار b في 15 ينقصه نقطة؛ الأصح a في 12، وفي 15 الخيار b أقرب للصحيح (فاصلة بعد المقدمة).'],
sum:['مراجعة 7-9: Past Perfect، Passive، to-inf/gerund، قصة غموض، مقال وصفي وشارح.'],q:[{q:'By the time we arrived, the train ___.',o:['had left','left','has left','was leaving'],a:0},{q:'A new bridge ___ built.',o:['is being','are being','is being build','being'],a:0}]}];

})();


;
/* ===== bi_core.js ===== */
// Biology helpers: deterministic option shuffle so the correct answer is not always first. Stable per question text.
(function(){function h(s){let x=7;for(const c of s)x=(x*31+c.charCodeAt(0))>>>0;return x}
function perm(q,o,a,ox){const n=o.length,r=h(q)%n,idx=[...Array(n).keys()].map(i=>(i+r)%n);const o2=idx.map(i=>o[i]);return{o:o2,a:idx.indexOf(a),ox:ox?idx.map(i=>ox[i]):null}}
window.BQ=function(lv,q,o,a,ox,why){const p=perm(q,o,a,ox);return{lv,q,o:p.o,a:p.a,ox:p.ox,why}};
window.BP=function(x){const p=perm(x.q,x.o,x.a,null);return{q:x.q,o:p.o,a:p.a}};
window.BFIX=function(u){u.lessons.forEach(L=>{L.q=(L.q||[]).map(x=>BP(x))})}})();
window.BSRC=null;
window.BL=function(uid,title,outcomes,L){const B=window.SUBJ_BI;let u=B.units.find(x=>x.id==uid);if(!u){u={id:uid,t:title,term:0,outcomes:outcomes,lessons:[]};B.units.push(u)}L.src=window.BSRC;L.q=(L.q||[]).map(BP);u.lessons.push(L)};


;
/* ===== bi_1.js ===== */
(function(){
const S=p=>({label:'كتاب الأحياء الرسمي',url:BK});
const Q=BQ;
const B=window.SUBJ_BI=window.SUBJ_BI||{id:'bi',name:'الأحياء',icon:'dna',color:'#81D99B',unitWord:'فصل',note:'المبني حتى الآن: الفصل الأول. باقي الفصول قيد الإعداد.',foundation:[],units:[]};
B.units.push({id:'b1',t:'الفصل 1: الدعامة والحركة في الكائنات الحية',term:0,
outcomes:'مفهوم الدعامة والحركة، الدعامة في النبات، الهيكل في الإنسان، الحركة في النبات، تركيب العضلة وآلية انقباضها، إجهاد العضلة.',
lessons:[
{t:'1-1 الدعامة في النبات',src:null,pdfs:[{"k": "شرح", "t": "أحياء - 1-1 - شرح", "p": "units/bi/bi_1-1_sharh.pdf", "mb": 0.3}, {"k": "ملخص", "t": "أحياء - 1-1 - ملخص", "p": "units/bi/bi_1-1_molakhas.pdf", "mb": 0.1}, {"k": "أسئلة", "t": "أحياء - 1-1 - أسئلة", "p": "units/bi/bi_1-1_asela.pdf", "mb": 0.2}, {"k": "إجابات", "t": "أحياء - 1-1 - إجابات", "p": "units/bi/bi_1-1_egabat.pdf", "mb": 0.27}, {"k": "مراجعة", "t": "أحياء - 1-1 - مراجعة", "p": "units/bi/bi_1-1_moragaa.pdf", "mb": 0.1}],
long:['<b>لماذا يحتاج النبات إلى دعامة؟</b> النبات لا يملك هيكلًا عظميًا، ومع ذلك يقف منتصبًا ويحمل أوراقه للضوء. يعتمد على أن خلاياه ممتلئة بالماء فتبقى منتفخة، وعلى أنسجة تُقوّي جدرانها.',
'<b>تعريف:</b> الدعامة هي ما يحفظ شكل الكائن الحي ويسند أجزاءه ويمنعها من الانهيار.',
'<b>المحافظة على الماء داخل الخلايا:</b> عند فقد الماء تذبل الخلايا ويفقد النبات صلابته، فيلجأ إلى طرق تحافظ على الماء. من هذه الطرق ترسيب مادة غير منفذة للماء في الطبقات الخارجية من جدر الخلايا، مثل <b>الكيوتين</b> في البشرة و<b>السوبرين</b> في الفلين.',
'<b>تقوية الجدر:</b> قد يترسب في جدر الخلايا <b>السليلوز</b> أو <b>اللجنين</b>. السليلوز يعطي صلابة وقوة كما في الخلايا الكولنشيمية، أما اللجنين فيعطي صلابة أكبر كما في الخلايا الإسكلرنشيمية وأوعية الخشب.',
'<b>توزيع الأنسجة:</b> موقع الخلايا المقوية وأماكن انتشارها يساعد أيضًا على الدعم. في قطاع عرضي لساق ثنائية الفلقة نجد بشرة مغلظة بالكيوتين، ثم كولنشيمة تحتها، ثم أنسجة إسكلرنشيمية حول الحزم الوعائية، ثم خشبًا مغلظًا باللجنين.'],
sum:['الدعامة: تحفظ الشكل وتسند الأجزاء.','الكيوتين (البشرة) والسوبرين (الفلين) يمنعان فقد الماء.','السليلوز: كولنشيمة. اللجنين: إسكلرنشيمة وخشب.','موقع الخلايا المقوية في الساق جزء من الدعم.'],
q:[{q:'مادة تغلّظ جدر الخلايا الإسكلرنشيمية:',o:['اللجنين','الكيوتين','السوبرين','النشا'],a:0},{q:'يرسب الكيوتين في:',o:['البشرة','الخشب','اللحاء','النخاع'],a:0}],
ext:['<b>خطأ شائع:</b> الكيوتين والسوبرين لا يقويان الجدار بل يمنعان الماء من الخروج. التقوية وظيفة السليلوز واللجنين.','<b>فكرة امتحان:</b> "اربط كل مادة بنسيجها": كيوتين مع البشرة، سليلوز مع الكولنشيمة، لجنين مع الإسكلرنشيمة والخشب.'],
qb:[
Q(1,'أي مادة تمنع فقد الماء من سطح البشرة؟',['الكيوتين','اللجنين','السليلوز','الميوسين'],0,['صحيح: طبقة الكيوتين غير منفذة للماء وتغطي البشرة.','خطأ: اللجنين يقوّي الجدر ولا يغطي سطح البشرة.','خطأ: السليلوز يعطي صلابة للكولنشيمة ولا يمنع الماء.','خطأ: الميوسين بروتين عضلي لا علاقة له بالنبات.'],'الكيوتين غشاء شمعي غير منفذ للماء في الطبقة الخارجية.'),
Q(1,'الخلايا الكولنشيمية تكتسب صلابتها من ترسب:',['السليلوز','اللجنين','الكيوتين','السوبرين'],0,['صحيح: السليلوز يرسب في جدر الكولنشيمة.','خطأ: اللجنين يميز الإسكلرنشيمة والخشب.','خطأ: الكيوتين للبشرة ولا يقوي الجدار.','خطأ: السوبرين في الفلين ويمنع الماء.'],'اربط المادة بالنسيج: سليلوز مع كولنشيمة.'),
Q(2,'ما سبب أن النبات يذبل عند فقد الماء؟',['فقدان الخلايا لامتلائها بالماء فتفقد الصلابة','زيادة اللجنين في الجدر','تحول السليلوز إلى كيوتين','زيادة سمك البشرة'],0,['صحيح: الدعامة تعتمد جزئيًا على امتلاء الخلايا بالماء.','خطأ: اللجنين يزيد الصلابة ولا يسبب الذبول.','خطأ: لا يتحول السليلوز إلى كيوتين.','خطأ: سمك البشرة لا يسبب الذبول.'],'الخلايا الممتلئة تدعم النبات، وعند فقد الماء تفقد هذه الدعامة.'),
Q(2,'في قطاع عرضي لساق نبات حديث ذي فلقتين، النسيج المغلظ باللجنين الذي يظهر عند الحزمة الوعائية هو:',['الخشب','البشرة','الكولنشيمة','النخاع'],0,['صحيح: جدر أوعية الخشب مغلظة باللجنين.','خطأ: البشرة مغلظة بالكيوتين.','خطأ: الكولنشيمة مغلظة بالسليلوز.','خطأ: النخاع خلايا رقيقة الجدر.'],'الخشب واللجنين مرتبطان.'),
Q(3,'علل: لا يتحلل الماء الموجود في بشرة الورقة بسهولة إلى الخارج.',['لأنها مغطاة بالكيوتين غير النفاذ للماء','لأنها مغلظة باللجنين','لأنها تحتوي على الميوسين','لأن جدرها من السوبرين فقط'],0,['صحيح: الكيوتين يمنع فقد الماء.','خطأ: اللجنين لا يغطي سطح البشرة.','خطأ: الميوسين ليس من مكونات النبات.','خطأ: السوبرين في الفلين لا في بشرة الورقة.'],'الكيوتين هو السبب في العزل المائي للبشرة.'),
Q(4,'نبات فقد صلابة سيقانه رغم سلامة اللجنين في الخشب. أقرب تفسير:',['نقص الماء داخل الخلايا','نقص الميوسين','زيادة الكيوتين','زيادة السوبرين'],0,['صحيح: الدعامة تعتمد أيضًا على الامتلاء المائي.','خطأ: الميوسين بروتين عضلي في الحيوان.','خطأ: زيادة الكيوتين تقلل فقد الماء.','خطأ: السوبرين يمنع فقد الماء أيضًا.'],'سلامة اللجنين وحدها لا تكفي مع جفاف الخلايا.')]},
{t:'1-2 الجهاز الهيكلي في الإنسان',src:null,pdfs:[{"k": "شرح", "t": "أحياء - 1-1 - شرح", "p": "units/bi/bi_1-1_sharh.pdf", "mb": 0.3}, {"k": "ملخص", "t": "أحياء - 1-1 - ملخص", "p": "units/bi/bi_1-1_molakhas.pdf", "mb": 0.1}, {"k": "أسئلة", "t": "أحياء - 1-1 - أسئلة", "p": "units/bi/bi_1-1_asela.pdf", "mb": 0.2}, {"k": "إجابات", "t": "أحياء - 1-1 - إجابات", "p": "units/bi/bi_1-1_egabat.pdf", "mb": 0.27}, {"k": "مراجعة", "t": "أحياء - 1-1 - مراجعة", "p": "units/bi/bi_1-1_moragaa.pdf", "mb": 0.1}],
long:['<b>مكونات الجهاز الهيكلي:</b> الهيكل العظمي، الغضاريف، المفاصل، الأربطة، الأوتار.',
'<b>الهيكل العظمي:</b> يتكون من 206 عظمة، لكل عظمة شكل وحجم يناسبان وظيفتها. ينقسم إلى هيكل محوري (العمود الفقري والجمجمة والقفص الصدري) وهيكل طرفي (الحزامان والأطراف الأربعة).',
'<b>العمود الفقري:</b> 33 فقرة في خمس مجموعات: 7 عنقية، 12 صدرية، 5 قطنية، 5 عجزية ملتحمة، 4 عصعصية ملتحمة. (7 + 12 + 5 + 5 + 4 = 33). تعمل كدعامة للجسم وتحمي الحبل الشوكي وتساعد في حركة الرأس والنصف العلوي.',
'<b>تركيب الفقرة:</b> جسم الفقرة (جزء أمامي سميك)، نتوءان مستعرضان على الجانبين، حلقة عظمية خلفية تحيط بقناة عصبية يمر فيها الحبل الشوكي، ونتوء شوكي خلفي مائل لأسفل.',
'<b>الجمجمة:</b> جزء مخي من 8 عظام متصلة بوصلات متينة يحمي المخ، وجزء وجهي من 14 عظمة. المجموع 22 عظمة.',
'<b>القفص الصدري:</b> عظمة القص، و12 زوجًا من الضلوع. عشرة أزواج تتصل بالقص (غير مباشر)، وزوجان قصيران لا يتصلان بالقص يسميان الضلوع العائمة. يحمي القلب والرئتين.',
'<b>الحزام الصدري والطرفان العلويان:</b> الحزام من لوحي كتف وترقوتين. الطرف العلوي: عضد، ثم ساعد (زند وكعبرة)، ثم رسغ من 8 عظام، وراحة من 5 عظام، وأصابع كل منها 3 سلاميات عدا الإبهام سلاميتان.',
'<b>الحزام الحوضي والطرفان السفليان:</b> عظام الحوض نصفان متماثلان (الحرقفة والورك والعانة) يلتقيان في الأمام عند الارتفاق العاني. الفخذ، ثم الساق (القصبة والشظية) والرضفة أمام الركبة، ثم رسغ القدم من 7 عظام (أكبرها العقب)، ومشط من 5 عظام، وسلاميات كالأصابع.',
'<b>الغضاريف:</b> أنسجة ضامة من خلايا غضروفية، توجد عند أطراف العظام وبين الفقرات وفي الأذن الخارجية والأنف وجدار القصبة الهوائية. تحمي العظام من التآكل. لا تحتوي أوعية دموية فتحصل على الغذاء والأكسجين بالانتشار.',
'<b>المفاصل ثلاثة أنواع:</b> (1) ليفية: ثابتة غالبًا مثل عظام الجمجمة. (2) غضروفية: حركة محدودة جدًا مثل الفقرات. (3) زلالية: معظم مفاصل الجسم، تحتوي سائلًا مصليًا يسهل الحركة. منها محدودة الحركة (الكوع والركبة: اتجاه واحد) وواسعة الحركة (الكتف والورك: اتجاهات مختلفة).',
'<b>الأربطة:</b> حزم من نسيج ضام ليفي تربط العظام عند المفاصل وتحدد الحركة. قوية مع بعض المرونة. قد تتمزق مثل الرباط الصليبي في الركبة.',
'<b>الأوتار:</b> نسيج ضام قوي يربط العضلات بالعظام. مثال: وتر أخيل يصل عضلة بطن الساق بعظمة الكعب. تمزقه يمنع المشي ويسبب ورمًا وألمًا.'],
sum:['206 عظمة: محوري وطرفي.','الفقرات 33: 7-12-5-5-4.','الجمجمة 8 + 14. القفص: 12 زوج ضلوع (2 عائمة).','المفاصل: ليفية، غضروفية، زلالية.','الأربطة: عظم بعظم. الأوتار: عضلة بعظم.'],
q:[{q:'عدد فقرات العمود الفقري:',o:['33','26','31','28'],a:0},{q:'الضلوع العائمة عددها:',o:['زوجان','ثلاثة أزواج','زوج','عشرة أزواج'],a:0}],
ext:['<b>حيلة حفظ:</b> 7 عنقية، 12 صدرية (بعدد أزواج الضلوع)، 5 قطنية. المجموع الحر 24، ثم 5 عجزية و4 عصعصية.','<b>خطأ شائع:</b> الأربطة تربط عظمًا بعظم والأوتار تربط عضلة بعظم. لا تعكسهما.','<b>فكرة امتحان:</b> علل: عدم احتواء الغضاريف على أوعية دموية، وتحصل على غذائها بالانتشار.'],
qb:[
Q(1,'عدد عظام الهيكل العظمي في الإنسان البالغ:',['206','180','240','156'],0,['صحيح.','خطأ: 180 غير صحيح.','خطأ: 240 غير صحيح.','خطأ: 156 غير صحيح.'],'العدد 206 عظمة.'),
Q(1,'تربط الأوتار بين:',['العضلات والعظام','العظام والعظام','الغضاريف والعضلات','الجلد والعظام'],0,['صحيح: الوتر يربط العضلة بالعظم.','خطأ: هذه وظيفة الأربطة.','خطأ: الوتر لا يربط الغضاريف بالعضلات.','خطأ: غير صحيح.'],'الأوتار: عضلة بعظم.'),
Q(1,'عدد الفقرات القطنية:',['5','7','12','4'],0,['صحيح.','خطأ: 7 للعنقية.','خطأ: 12 للصدرية.','خطأ: 4 للعصعصية.'],'القطنية 5.'),
Q(2,'أي مفصل واسع الحركة؟',['الكتف','الركبة','الكوع','الجمجمة'],0,['صحيح: يتحرك في اتجاهات مختلفة.','خطأ: الركبة محدودة (اتجاه واحد).','خطأ: الكوع محدود الحركة.','خطأ: عظام الجمجمة بمفاصل ليفية ثابتة.'],'الكتف والورك واسعا الحركة.'),
Q(2,'عدد عظام رسغ اليد:',['8','5','7','14'],0,['صحيح.','خطأ: 5 لعظام الراحة.','خطأ: 7 لرسغ القدم.','خطأ: 14 للجزء الوجهي من الجمجمة.'],'الرسغ 8 والراحة 5.'),
Q(2,'ما سبب أن الغضاريف تحصل على الغذاء بالانتشار؟',['لا تحتوي على أوعية دموية','لأنها صلبة جدًا','لأنها تقع تحت الجلد','لأنها تحتوي لجنين'],0,['صحيح.','خطأ: الصلابة لا تفسر الانتشار.','خطأ: الموقع لا يفسر.','خطأ: اللجنين نباتي.'],'غياب الأوعية الدموية هو السبب.'),
Q(3,'الجزء من الفقرة الذي تمر فيه القناة العصبية:',['الحلقة العظمية الخلفية','جسم الفقرة','النتوء المستعرض','النتوء الشوكي'],0,['صحيح: تحيط بقناة تحمي الحبل الشوكي.','خطأ: جسم الفقرة جزء أمامي سميك.','خطأ: النتوءان المستعرضان على الجانبين.','خطأ: النتوء الشوكي خلفي مائل لأسفل.'],'الحلقة الخلفية تحيط بالقناة العصبية.'),
Q(3,'ضلع لا يتصل بعظمة القص يسمى:',['ضلعًا عائمًا','ضلعًا كاذبًا مفصليًا','ترقوة','رضفة'],0,['صحيح: يوجد زوجان منها.','خطأ: ليس هذا المصطلح في المنهج.','خطأ: الترقوة من الحزام الصدري.','خطأ: الرضفة أمام الركبة.'],'زوجان من الضلوع قصيران لا يتصلان بالقص.'),
Q(3,'علل: تمزق الرباط الصليبي يؤثر في استقرار مفصل الركبة.',['لأن الرباط يربط العظام ويحدد حركتها في الاتجاهات','لأنه يربط العضلة بالعظم','لأنه يحمي الحبل الشوكي','لأنه يحتوي سائلًا زلاليًا'],0,['صحيح.','خطأ: هذا دور الأوتار.','خطأ: غير متصل بالموضوع.','خطأ: السائل الزلالي داخل المفصل لا في الرباط.'],'الرباط يثبت العظمتين ويحدد الحركة.'),
Q(4,'شخص يعاني ألمًا وورمًا خلف الكعب وعجزًا عن المشي بعد قفزة مفاجئة. التفسير الأقرب:',['تمزق وتر أخيل','تمزق رباط صليبي','التهاب مفصل الكتف','كسر في الجمجمة'],0,['صحيح: يصل وتر أخيل عضلة الساق بالكعب.','خطأ: الرباط الصليبي في الركبة.','خطأ: الكتف بعيد عن الكعب.','خطأ: لا علاقة.'],'الأعراض مطابقة لتمزق وتر أخيل.'),
Q(4,'مجموع الفقرات الحرة (غير الملتحمة) في العمود الفقري:',['24','33','19','28'],0,['صحيح: 7+12+5=24.','خطأ: 33 هو المجموع الكلي.','خطأ: 19 غير صحيح.','خطأ: 28 غير صحيح.'],'العجزية والعصعصية ملتحمة، والباقي 7+12+5 = 24.')]},
{t:'1-3 الحركة في النبات',src:null,pdfs:[{"k": "شرح", "t": "أحياء - 1-2 - شرح", "p": "units/bi/bi_1-2_sharh.pdf", "mb": 0.33}, {"k": "ملخص", "t": "أحياء - 1-2 - ملخص", "p": "units/bi/bi_1-2_molakhas.pdf", "mb": 0.11}, {"k": "أسئلة", "t": "أحياء - 1-2 - أسئلة", "p": "units/bi/bi_1-2_asela.pdf", "mb": 0.26}, {"k": "إجابات", "t": "أحياء - 1-2 - إجابات", "p": "units/bi/bi_1-2_egabat.pdf", "mb": 0.36}, {"k": "مراجعة", "t": "أحياء - 1-2 - مراجعة", "p": "units/bi/bi_1-2_moragaa.pdf", "mb": 0.11}],
long:['<b>الحركة:</b> ظاهرة تميز كل الكائنات الحية. أنواعها: حركة داخلية دائمة داخل الخلية (الحركة السيتوبلازمية)، حركة موضعية لبعض الأجزاء (مثل الحركة الدودية في الأمعاء)، وحركة كلية ينتقل بها الكائن من مكان لآخر بحثًا عن الغذاء أو الجنس الآخر أو هربًا من الخطر.',
'<b>الحركة في النبات:</b> (1) الحركة كاستجابة للمس: ورقة المستحية تتدلى عند لمسها. (2) حركة النوم: بعض الأوراق والبقوليات تتقارب وريقاتها مع الليل وتنفتح بالنهار. (3) حركة الانتحاء: استجابة لأجزاء النبات للضوء أو الرطوبة أو الجاذبية. (4) حركة الشد: في المحاليق وجذور الكورمات والأبصال.',
'<b>حركة الشد في المحاليق:</b> يدور الحالق في الهواء حتى يلمس جسمًا صلبًا، فيلتف حوله بسبب نمو الجهة التي تلامس الدعامة ببطء والجهة التي لا تلامسها بسرعة. ثم يتموج الجزء الحر لولبيًا فيقرب الساق من الدعامة، ويتغلظ الحالق ويقوى. وإن لم يجد دعامة يذبل.',
'<b>جذور الشد في الكورمات والأبصال:</b> تتقلص هذه الجذور فتشد البصلة أو الكورمة إلى أسفل حتى المستوى المناسب في التربة. فيبقى الساق الأرضي على بعد مناسب عن سطح الأرض ويحمي الأجزاء الهوائية من الرياح.',
'<b>الحركة الدورانية السيتوبلازمية:</b> السيتوبلازم الحي يدور باستمرار داخل الخلية. يظهر ذلك في خلية ورقة نبات الإيلوديا تحت المجهر: يبطن الجدار بطبقة رقيقة تنساب في اتجاه واحد، وتدل على ذلك البلاستيدات الخضراء المحمولة في تيار السيتوبلازم.'],
sum:['حركة: داخلية، موضعية، كلية.','نبات: لمس، نوم، انتحاء، شد.','المحاليق: التفاف بسبب اختلاف سرعة النمو.','جذور الشد تسحب البصلة والكورمة لأسفل.','دوران السيتوبلازم: يظهر بحركة البلاستيدات.'],
q:[{q:'ورقة المستحية تتدلى عند لمسها. هذه حركة:',o:['استجابة للمس','نوم','شد','دورانية'],a:0}],
ext:['<b>خطأ شائع:</b> التفاف المحلاق ليس قوة شد من الدعامة، بل نمو أسرع في الجهة البعيدة عن الدعامة.','<b>فكرة امتحان:</b> ما فائدة جذور الشد؟ تثبيت الساق الأرضية على العمق الملائم وحماية الأجزاء الهوائية.'],
qb:[
Q(1,'حركة نبات المستحية عند اللمس تعرف بحركة:',['الاستجابة للمس','الشد','النوم','الدوران'],0,['صحيح.','خطأ: الشد في المحاليق والجذور.','خطأ: النوم تتبع الليل والنهار.','خطأ: الدوران داخل الخلية.'],'تدلي الأوراق عند اللمس استجابة للمس.'),
Q(1,'الحركة الدائمة داخل كل خلية حية تسمى:',['الحركة السيتوبلازمية','الحركة الكلية','حركة النوم','حركة الشد'],0,['صحيح.','خطأ: الكلية انتقال الكائن.','خطأ: النوم للأوراق.','خطأ: الشد للمحاليق.'],'السيتوبلازم يدور دائمًا.'),
Q(2,'سبب التفاف المحلاق حول الدعامة:',['نمو الجهة غير الملامسة أسرع','نمو الجهة الملامسة أسرع','انقباض عضلي','تيار السيتوبلازم'],0,['صحيح: فتطول الجهة البعيدة فيلتف.','خطأ: الجهة الملامسة تنمو أبطأ.','خطأ: النبات لا عضلات له.','خطأ: هذا الدوران لا يفسر الالتفاف.'],'اختلاف سرعة النمو بين الجهتين.'),
Q(2,'أين تظهر حركة الشد؟',['المحاليق والكورمات والأبصال','أوراق المستحية فقط','الأمعاء','الجنين'],0,['صحيح.','خطأ: المستحية لمس.','خطأ: الأمعاء حيوانية.','خطأ: غير مرتبط.'],'حركة الشد في المحاليق وجذور الكورمات والأبصال.'),
Q(3,'علل: تظل الساق الأرضية للنرجس على عمق ملائم.',['لأن جذور الشد تتقلص وتشدها لأسفل','لأن الأوراق تنام','لأن الخلايا تدور','لأن اللجنين يرسب'],0,['صحيح.','خطأ: النوم غير مرتبط.','خطأ: الدوران داخل الخلية.','خطأ: اللجنين لا يسحب الساق.'],'تقلص جذور الشد.'),
Q(3,'في خلية ورقة الإيلوديا، الدليل على دوران السيتوبلازم:',['حركة البلاستيدات الخضراء','حركة الجدار','انقباض الفجوة','تمزق الغشاء'],0,['صحيح.','خطأ: الجدار ثابت.','خطأ: لا انقباض.','خطأ: لا تمزق.'],'البلاستيدات محمولة في تيار السيتوبلازم.'),
Q(4,'محلاق لم يجد دعامة أثناء دورانه. المتوقع:',['يذبل ويموت','يلتف حول نفسه ويتغلظ','يتحول إلى جذر','يتحول إلى ورقة'],0,['صحيح.','خطأ: يحدث ذلك عند وجود دعامة.','خطأ: لا يتحول.','خطأ: لا يتحول.'],'عدم وجود دعامة يعني ذبول المحلاق.')]},
{t:'1-4 الجهاز العضلي وتركيب العضلة',src:null,pdfs:[{"k": "شرح", "t": "أحياء - 1-2 - شرح", "p": "units/bi/bi_1-2_sharh.pdf", "mb": 0.33}, {"k": "ملخص", "t": "أحياء - 1-2 - ملخص", "p": "units/bi/bi_1-2_molakhas.pdf", "mb": 0.11}, {"k": "أسئلة", "t": "أحياء - 1-2 - أسئلة", "p": "units/bi/bi_1-2_asela.pdf", "mb": 0.26}, {"k": "إجابات", "t": "أحياء - 1-2 - إجابات", "p": "units/bi/bi_1-2_egabat.pdf", "mb": 0.36}, {"k": "مراجعة", "t": "أحياء - 1-2 - مراجعة", "p": "units/bi/bi_1-2_moragaa.pdf", "mb": 0.11}],
long:['<b>الحركة في الإنسان</b> تعتمد على ثلاثة أجهزة: الهيكلي والعضلي والعصبي.',
'<b>الجهاز العضلي:</b> مجموعة عضلات الجسم التي تحرك أجزاءه. الوحدة التركيبية هي العضلة وهي مجموعة أنسجة. عدد عضلات الجسم نحو 620 عضلة أو أكثر.',
'<b>وظائف العضلات:</b> تتميز بقدرتها على الانقباض والانبساط. من وظائفها: الانتقال من مكان لآخر، واستمرار حركة الدم في الأوعية الدموية بانقباض العضلات الملساء في جدرانها.',
'<b>تركيب العضلة الهيكلية:</b> تتركب من حزم من الألياف العضلية (الخلايا). كل ليفة تحتوي من ألف إلى ألفي ليفة عضلية رفيعة مرتبة طوليًا. تحتوي الليفة على: ساركوبلازم (المادة الحية والسيتوبلازم)، غشاء يسمى الساركوليما يحيط بالساركوبلازم. والحزم تحاط بغشاء يسمى غشاء الحزمة.',
'<b>الليفة العضلية:</b> أقراص مضيئة (I) يقطعها في المنتصف خط داكن (Z)، وتتكون من خيوط رفيعة من الأكتين. وأقراص داكنة (A) في منتصفها منطقة شبه مضيئة (H)، وتتكون من خيوط سميكة من الميوسين. المسافة بين خطي Z متتاليين هي القطعة العضلية (الساركومير).',
'<b>لماذا تسمى مخططة؟</b> لأن المناطق الداكنة والمضيئة توجد في العضلات الهيكلية والقلبية، ولا توجد في الملساء، فسميت الأخيرة غير مخططة.',
'<b>أنواع العضلات من حيث التحكم:</b> إرادية (الهيكلية المخططة) ولا إرادية (الملساء وعضلة القلب).'],
sum:['العضلة: حزم ألياف. الليفة: ليفات.','الأكتين رفيع في المنطقة المضيئة I. الميوسين سميك في الداكنة A.','Z تقطع I. H في منتصف A.','الساركومير بين Z وZ.','المخططة: هيكلية وقلبية.'],
q:[{q:'الخيط الرفيع في الليفة العضلية بروتين:',o:['أكتين','ميوسين','كيراتين','كولاجين'],a:0}],
ext:['<b>حيلة حفظ:</b> I رفيع (Actin) وA سميك (Myosin). I مضيء وA داكن.','<b>فكرة امتحان:</b> ارسم قطعة عضلية وحدد Z وA وI وH وضع الأكتين والميوسين.'],
qb:[
Q(1,'الغشاء المحيط بالساركوبلازم يسمى:',['الساركوليما','غشاء الحزمة','Z','H'],0,['صحيح.','خطأ: غشاء الحزمة يحيط بالحزمة.','خطأ: Z خط.','خطأ: H منطقة.'],'الساركوليما غشاء الليفة.'),
Q(1,'البروتين السميك في الليفة العضلية:',['الميوسين','الأكتين','الألبومين','الهيموجلوبين'],0,['صحيح.','خطأ: الأكتين رفيع.','خطأ: غير مذكور.','خطأ: غير مذكور.'],'الميوسين خيوط سميكة.'),
Q(2,'المنطقة التي يقطعها الخط Z:',['المنطقة المضيئة I','المنطقة الداكنة A','المنطقة H','الساركوبلازم'],0,['صحيح.','خطأ: A فيها H.','خطأ: H في منتصف A.','خطأ: ليست منطقة في الليفة.'],'Z في منتصف I.'),
Q(2,'العضلة الملساء توجد في:',['جدر الأوعية الدموية','الساق','العضد','الظهر'],0,['صحيح.','خطأ: هيكلية.','خطأ: هيكلية.','خطأ: هيكلية.'],'الملساء لا إرادية في الأوعية والأحشاء.'),
Q(3,'علل: تسمى العضلات الهيكلية مخططة.',['لوجود مناطق مضيئة وداكنة متعاقبة','لوجود خطوط عصبية','لأنها إرادية','لأنها تحتوي أكتين'],0,['صحيح.','خطأ: لا علاقة.','خطأ: الإرادية ليست سبب التسمية.','خطأ: الأكتين موجود أيضًا في الملساء.'],'الشكل المخطط ناتج عن توزيع الأكتين والميوسين.'),
Q(3,'القطعة العضلية (ساركومير) هي المسافة بين:',['خطي Z متتاليين','خطي H','منطقتي A','غشاءين'],0,['صحيح.','خطأ: H داخل A.','خطأ: غير دقيق.','خطأ: غير دقيق.'],'بين Z وZ.'),
Q(4,'عضلة فقدت قدرتها على انقباض منظم بعد تلف الأكتين. أي منطقة تتأثر مباشرة؟',['المنطقة المضيئة I','الساركوليما فقط','غشاء الحزمة فقط','الجلد'],0,['صحيح: الأكتين في I.','خطأ: ليس سببًا مباشرًا.','خطأ: ليس سببًا مباشرًا.','خطأ: غير مرتبط.'],'الأكتين يكوّن المنطقة المضيئة.')]},
{t:'1-5 آلية الانقباض العضلي وإجهاد العضلة',src:null,pdfs:[{"k": "شرح", "t": "أحياء - 1-3 - شرح", "p": "units/bi/bi_1-3_sharh.pdf", "mb": 0.31}, {"k": "ملخص", "t": "أحياء - 1-3 - ملخص", "p": "units/bi/bi_1-3_molakhas.pdf", "mb": 0.12}, {"k": "أسئلة", "t": "أحياء - 1-3 - أسئلة", "p": "units/bi/bi_1-3_asela.pdf", "mb": 0.32}, {"k": "إجابات", "t": "أحياء - 1-3 - إجابات", "p": "units/bi/bi_1-3_egabat.pdf", "mb": 0.45}, {"k": "مراجعة", "t": "أحياء - 1-3 - مراجعة", "p": "units/bi/bi_1-3_moragaa.pdf", "mb": 0.11}],
long:['<b>التآزر بين ثلاثة أجهزة:</b> الهيكلي يعطي مكان الاتصال ويدعم الأطراف، والعصبي يرسل الأوامر على شكل سيالات عصبية، والعضلي ينفذ الحركة.',
'<b>انتقال السيال العصبي إلى العضلة:</b> (1) سطح الليفة الخارجي مشحون بشحنة موجبة والداخلي سالب. (2) يصل السيال عبر الخلية العصبية الحركية إلى نهايتها المتصلة بالليفة مكونة <b>تشابكًا عصبيًا عضليًا</b>. (3) تحتوي النهايات على حويصلات بها ناقل كيميائي مثل <b>الأستيل كولين</b>. (4) يسبب السيال خروج الناقل بمساعدة أيونات الكالسيوم، فيعبر الفراغ ويغير نفاذية الغشاء للصوديوم، فيدخل الصوديوم بسرعة ويصير الداخل موجبًا، وهذا هو <b>زوال الاستقطاب</b> الذي يؤدي إلى الانقباض. (5) يعمل إنزيم <b>الكولين استيريز</b> على تحطيم الأستيل كولين إلى كولين وحمض خليك فيعود الغشاء لحالة الراحة ويصير مهيأ للتنبيه التالي.',
'<b>نظرية الخيوط المنزلقة (هكسلي):</b> تنزلق خيوط الأكتين فوق خيوط الميوسين. تمتد من الميوسين روابط مستعرضة تتصل بالأكتين بمساعدة أيونات الكالسيوم وجزيء ATP، وتعمل كخطاطيف تسحب الأكتين.',
'<b>أثناء الانقباض:</b> تقترب خطوط Z من بعضها فتنقبض العضلة. وعند زوال المنبه تبتعد الروابط عن الأكتين فتنبسط العضلة وتتباعد خطوط Z وتعود القطعة لطولها الأساسي.',
'<b>دور ATP:</b> تحتاج العضلة إلى الطاقة المخزنة في ATP لفصل الروابط المستعرضة عن الأكتين، فعند نقص ATP تبقى الروابط متصلة وتظل العضلة منقبضة وغير قادرة على الانبساط.',
'<b>إجهاد العضلة:</b> انقباض العضلة بسرعة وتتابع يتعبها لأن الدم لا يستطيع نقل الأكسجين بالسرعة الكافية. تلجأ العضلة لتحويل الجليكوجين إلى جلوكوز وتحويله بتخمر لاهوائي إلى طاقة، وينتج عن ذلك تراكم <b>حمض اللاكتيك</b>. يسبب التعب، وتناقص ATP يبقي الروابط متصلة، فيحدث الشد العضلي المؤلم. عند الراحة يصل الأكسجين فتنفصل الروابط وتنبسط العضلة.'],
sum:['سيال عصبي ← أستيل كولين (Ca) ← دخول Na ← زوال استقطاب ← انقباض.','الكولين استيريز يحطم الأستيل كولين فتعود الراحة.','أكتين ينزلق على ميوسين، Z تقترب.','ATP يفصل الروابط عن الأكتين (للانبساط).','الإجهاد: تخمر لاهوائي ← لاكتيك ← نقص ATP ← شد.'],
q:[{q:'الإنزيم الذي يحطم الأستيل كولين:',o:['الكولين استيريز','الأميليز','الليبيز','البروتييز'],a:0}],
ext:['<b>خطأ شائع:</b> نقص ATP لا يمنع الانقباض بل يمنع الانبساط، لأن الطاقة تحتاج لفصل الروابط.','<b>فكرة امتحان:</b> رتب خطوات وصول السيال العصبي إلى العضلة. ثم علل: يتحطم الأستيل كولين بعد أن يؤدي دوره.'],
qb:[
Q(1,'مادة كيميائية ناقل عصبي في الوصلة العصبية العضلية:',['الأستيل كولين','حمض اللاكتيك','الأكتين','الميوسين'],0,['صحيح.','خطأ: لاكتيك ناتج التخمر.','خطأ: بروتين عضلي.','خطأ: بروتين عضلي.'],'الأستيل كولين ناقل عصبي.'),
Q(1,'المخزون المباشر للطاقة في العضلة:',['ATP','الجليكوجين','الجلوكوز','اللاكتيك'],0,['صحيح.','خطأ: الجليكوجين مخزون غير مباشر.','خطأ: ليس المخزون المباشر.','خطأ: ناتج تعب.'],'ATP مصدر مباشر.'),
Q(1,'تعب العضلة سببه تراكم:',['حمض اللاكتيك','الأكسجين','الكولين','ثاني أكسيد الكربون فقط'],0,['صحيح.','خطأ: الأكسجين يقل ولا يتراكم.','خطأ: غير مرتبط.','خطأ: السبب المباشر اللاكتيك.'],'التخمر اللاهوائي ينتج اللاكتيك.'),
Q(2,'عند وصول السيال إلى النهاية العصبية، أي أيون يساعد على خروج الناقل؟',['الكالسيوم','الكلور','البوتاسيوم فقط','الحديد'],0,['صحيح.','خطأ: غير مذكور.','خطأ: غير مذكور.','خطأ: غير مذكور.'],'يساعد الكالسيوم على خروج الناقل.'),
Q(2,'زوال الاستقطاب في الليفة العضلية سببه دخول:',['الصوديوم','الكالسيوم فقط','الكلور','الأكسجين'],0,['صحيح: يصير الداخل موجبًا.','خطأ: الكالسيوم يساعد على خروج الناقل.','خطأ: غير مذكور.','خطأ: غير مذكور.'],'دخول Na يجعل الداخل موجبًا.'),
Q(2,'أثناء الانقباض العضلي:',['تقترب خطوط Z','تتباعد خطوط Z','تتحلل الميوسينات','يختفي الأكتين'],0,['صحيح.','خطأ: تتباعد في الانبساط.','خطأ: لا تتحلل.','خطأ: لا يختفي.'],'اقتراب Z.'),
Q(3,'علل: يتحطم الأستيل كولين بإنزيم الكولين استيريز.',['لتعود الألياف لحالة الراحة وتتهيأ لتنبيه جديد','لأنه ضار','لإنتاج ATP','لزيادة الاستقطاب'],0,['صحيح.','خطأ: ليس لأنه ضار.','خطأ: ليس لإنتاج ATP.','خطأ: السبب هو عودة الراحة.'],'تحطيمه يعيد النفاذية للوضع الطبيعي.'),
Q(3,'علل: عند نقص ATP تظل العضلة منقبضة.',['لعدم انفصال الروابط المستعرضة عن الأكتين','لزيادة الأكسجين','لزيادة الأكتين','لأن Z تتباعد'],0,['صحيح.','خطأ: الأكسجين لا يسبب ذلك.','خطأ: لا علاقة.','خطأ: Z تقترب أثناء الانقباض.'],'ATP يفصل الروابط.'),
Q(3,'ترتيب الأحداث الصحيح:',['سيال ← إفراز أستيل كولين ← دخول Na ← انقباض','دخول Na ← سيال ← انقباض','انقباض ← سيال ← Na','أستيل كولين ← انقباض ← Na'],0,['صحيح.','خطأ: يسبق السيال دخول Na.','خطأ: الانقباض آخرًا.','خطأ: الأستيل كولين يسبق دخول Na.'],'الترتيب في الدرس.'),
Q(4,'عداء يشعر بشد عضلي مؤلم بعد سباق قصير مفاجئ. أصح تفسير:',['تخمر لاهوائي وتراكم لاكتيك ونقص ATP','زيادة الأكسجين','زيادة الكولين استيريز','زيادة الأكتين'],0,['صحيح.','خطأ: الأكسجين لا يكفي.','خطأ: هذا يقلل النواقل.','خطأ: لا علاقة.'],'سلسلة الإجهاد.'),
Q(4,'سم يثبط إنزيم الكولين استيريز. أقرب نتيجة:',['بقاء الأستيل كولين وانقباض مستمر','انبساط دائم','نقص الصوديوم','زيادة ATP'],0,['صحيح: يبقى الغشاء مزال الاستقطاب.','خطأ: العكس.','خطأ: لا علاقة.','خطأ: لا علاقة.'],'تعطيل الإنزيم يبقي الناقل.')]}
]});BFIX(B.units[B.units.length-1]);})();


;
/* ===== bi_2.js ===== */
(function(){const S=null;
const Q=BQ,B=window.SUBJ_BI;
B.units.push({id:'b2',t:'الفصل 2: التنسيق الهرموني في الكائنات الحية',term:0,
outcomes:'دور العلماء في اكتشاف الهرمونات، أوكسينات النبات، خصائص الهرمونات ووظائفها، أنواع الغدد، الغدة النخامية، الدرقية، الجار درقية، الكظرية، البنكرياس، الغدد التناسلية، هرمونات القناة الهضمية، ربط المرض بنقص أو زيادة الهرمون.',
lessons:[
{t:'2-1 مدخل إلى الهرمونات: الاكتشاف والخصائص',src:S,
long:['<b>الفكرة:</b> يتحكم الجسم في وظائفه بجهازين: الجهاز العصبي والجهاز الهرموني (الغدد الصماء). العصبي سريع قصير الأثر، والهرموني أبطأ وأطول أثرًا.',
'<b>تعريف:</b> الهرمون مادة كيميائية تتكون داخل غدة وتنتقل بالدم إلى عضو آخر فتؤثر في وظيفته أو نموه. معظم الهرمونات منشطة، أي تنبه أعضاء أو غدد أخرى.',
'<b>اكتشاف الهرمونات الحيوانية (ستارلنج):</b> لاحظ أن البنكرياس يفرز عصارته الهاضمة بمجرد وصول الغذاء من المعدة إلى الاثنى عشر، حتى بعد قطع الأعصاب بينه وبين باقي الأعضاء. استنتج أن هناك تنبيهًا غير عصبي، وأن الغشاء المخاطي للاثنى عشر يفرز مادة تنتقل بالدم فتنبه البنكرياس. سمّى هذه الرسائل الكيميائية <b>هرمونات</b> (كلمة يونانية معناها المواد المنشطة).',
'<b>الهرمونات في النبات (بويسن جنسن، 1913):</b> أثبت أن منطقة الاستقبال للضوء هي القمة النامية للساق، وأن مادة كيميائية (أندول حمض الخليك) تنتقل منها إلى منطقة الاستجابة فتسبب الانحناء نحو الضوء. هذه المواد هي <b>الأوكسينات</b>.',
'<b>النبات لا يملك غددًا خاصة:</b> الخلايا الحية في القمم النامية والبراعم هي التي تفرز الأوكسينات. وظائفها: تنظيم نمو الأنسجة وتنوعها، والتحكم في تفتح الأزهار وتكوين الثمار ونضجها.',
'<b>كيف عرف العلماء وظائف الهرمونات في الإنسان؟</b> بطريقتين: دراسة الأعراض عند تضخم الغدة أو استئصالها، ودراسة التركيب الكيميائي لخلاصة الغدة وأثرها في العمليات الحيوية.',
'<b>خصائص الهرمونات:</b> (1) مواد عضوية: بعضها بروتين معقد وبعضها مركبات بسيطة كالأحماض الأمينية، أو ستيرويدات (مواد دهنية). (2) تفرز بكميات صغيرة جدًا تقدر بالميكروجرام (واحد على ألف من المليجرام). (3) أهميتها: اتزان الوسط الداخلي، النمو، النضج الجنسي، التمثيل الغذائي، سلوك الإنسان ونموه العاطفي والعقلي.',
'<b>أخطر ما في الباب:</b> زيادة الهرمون أو نقصه يخل بالوظيفة ويسبب أعراضًا مرضية تختلف من هرمون لآخر.'],
sum:['الهرمون: مادة كيميائية من غدة تنتقل بالدم لتنبه عضوًا آخر.','ستارلنج: اكتشف أن الاثنى عشر يفرز مادة تنبه البنكرياس.','جنسن: أوكسين من القمة النامية يسبب انحناء الساق نحو الضوء.','النبات بلا غدد، والأوكسينات من خلايا القمم والبراعم.','الهرمونات: كميات ضئيلة، بروتين أو أحماض أمينية أو ستيرويد.'],
q:[{q:'أول من أشار إلى الهرمونات النباتية:',o:['بويسن جنسن','ستارلنج','هكسلي','الأوكسين'],a:0},{q:'تقدر كمية الهرمون المفرزة بوحدة:',o:['الميكروجرام','الكيلوجرام','الجرام','اللتر'],a:0}],
ext:['<b>خطأ شائع:</b> الأوكسين لا يفرز من غدة خاصة، بل من خلايا حية في القمم النامية والبراعم.','<b>فكرة امتحان:</b> ماذا استنتج ستارلنج من إفراز البنكرياس بعد قطع الأعصاب؟ (تنبيه غير عصبي، وسيط كيميائي بالدم).'],
qb:[
Q(1,'المواد الكيميائية التي تنتقل بالدم وتنبه أعضاء أخرى تسمى:',['هرمونات','إنزيمات','فيتامينات','أحماضًا نووية'],0,['صحيح.','خطأ: الإنزيمات عوامل مساعدة للتفاعلات.','خطأ: الفيتامينات مواد غذائية.','خطأ: غير مرتبط.'],'الهرمون رسول كيميائي ينتقل بالدم.'),
Q(1,'الأوكسينات هي:',['هرمونات نباتية','هرمونات حيوانية','إنزيمات هاضمة','أصباغ'],0,['صحيح.','خطأ: الأوكسينات تفرز في النبات وليس في الحيوان.','خطأ: ليست إنزيمات بل هرمونات.','خطأ: ليست أصباغًا.'],'الأوكسينات هرمونات نباتية.'),
Q(2,'ما الذي أثبته بويسن جنسن؟',['منطقة استقبال الضوء هي القمة النامية وتنتقل منها مادة كيميائية تسبب الانحناء','أن الجذر يستقبل الضوء','أن الأوراق تفرز الإنزيمات','أن الثمار تفرز الأوكسين'],0,['صحيح.','خطأ: الاستقبال في القمة لا الجذر.','خطأ: غير مرتبط.','خطأ: الأوكسين من القمم والبراعم.'],'قمة الساق تستقبل الضوء ومنطقة الاستجابة تنحني.'),
Q(2,'الجهاز الذي يشارك الجهاز العصبي في التحكم في وظائف الجسم:',['الغدد الصماء','الهضمي','الدوري','الإخراجي'],0,['صحيح.','خطأ: الهضمي يقوم بالهضم ولا يتحكم في وظائف الجسم.','خطأ: الدوري ينقل ولا يتحكم.','خطأ: الإخراجي يتخلص من الفضلات.'],'الغدد الصماء والعصبي يتشاركان التحكم.'),
Q(2,'أي مما يلي ليس من خصائص الهرمونات؟',['تفرز بكميات كبيرة جدًا','مواد عضوية','تنتقل بالدم','بعضها ستيرويدات'],0,['صحيح: هذه العبارة غير صحيحة، فالكمية ضئيلة جدًا.','خطأ: هي عضوية.','خطأ: تنتقل بالدم.','خطأ: بعضها ستيرويدات.'],'الهرمونات بالميكروجرام.'),
Q(3,'علل: استنتج ستارلنج وجود تنبيه غير عصبي للبنكرياس.',['لأن البنكرياس أفرز عصارته بعد قطع الأعصاب عنه','لأن البنكرياس لا يفرز','لأن الأعصاب سليمة','لأن الغذاء لم يصل'],0,['صحيح.','خطأ: أفرز فعلًا.','خطأ: قطعت الأعصاب.','خطأ: وصل الغذاء إلى الاثنى عشر.'],'استمر الإفراز دون أعصاب.'),
Q(3,'طريقتان لمعرفة وظيفة الغدة الصماء في الإنسان:',['دراسة أعراض تضخمها أو استئصالها ودراسة تركيب خلاصتها','قياس الطول فقط','فحص العظام','دراسة الجهاز العصبي فقط'],0,['صحيح.','خطأ: غير كافٍ.','خطأ: غير مرتبط.','خطأ: الغدة هي موضوع الدراسة.'],'الأعراض والتركيب الكيميائي.'),
Q(4,'عند إزالة القمة النامية لساق نبات يتعرض لضوء من جانب واحد، المتوقع:',['لا ينحني الساق نحو الضوء','ينحني أكثر','يتوقف الضوء','يتحول لجذر'],0,['صحيح: تغيب مصدر الأوكسين.','خطأ: لا مصدر للأوكسين.','خطأ: لا علاقة.','خطأ: لا يتحول.'],'القمة هي مصدر الأوكسين ومنطقة الاستقبال.')]},
{t:'2-2 أنواع الغدد والغدة النخامية',src:S,
long:['<b>أنواع الغدد في الإنسان:</b> قنوية، صماء، مختلطة.',
'<b>الغدد القنوية (الخارجية الإفراز):</b> لها قنوات تصب إفرازها داخل الجسم (اللعابية والهضمية) أو خارجه (العرقية).',
'<b>الغدد الصماء (الداخلية الإفراز):</b> ليس لها قنوات، تصب إفرازها مباشرة في الدم، وهي المسؤولة عن إفراز الهرمونات. مثل الدرقية والكظرية.',
'<b>الغدد المختلطة:</b> جزء قنوي وجزء صماء، مثل البنكرياس.',
'<b>الغدة النخامية:</b> سيدة الغدد أو المايسترو، لأنها تتحكم عن طريق هرموناتها في إفراز معظم الغدد الصماء. تقع أسفل المخ وتتصل بتحت المهاد (الهيبوثالاموس).',
'<b>جزءان:</b> الجزء الغدي (الفص الأمامي والأوسط) والجزء العصبي (الفص الخلفي والقمع أو العنق العصبي).',
'<b>هرمون النمو GH:</b> ينظم الأيض وخاصة تصنيع البروتين. نقصه في الطفولة يسبب القزامة، وزيادته تسبب العملقة. وفي البالغ تجدد نمو الأجزاء البعيدة (اليدين والقدمين والأصابع) وتتضخم عظام الوجه فيما يعرف بالأكروميجالي.',
'<b>الهرمونات المنبهة للغدد:</b> TSH ينبه الدرقية. ACTH ينبه قشرة الكظرية. المنبهات للمناسل: FSH ينمي حويصلات المبيض إلى حويصلة جراف، وفي الذكر يساعد في تكوين الأنيبيبات المنوية والحيوانات المنوية. LH يحفز تكوين الجسم الأصفر في الأنثى، وفي الذكر يفرز عن الخلايا البينية في الخصية.',
'<b>البرولاكتين:</b> ينبه الغدد الثديية لإنتاج اللبن.',
'<b>هرمونات الجزء العصبي:</b> تنتجها خلايا عصبية في تحت المهاد، وتصل إلى الفص الخلفي عبر القمع حيث تخزن، وتفرز في الدم عند الحاجة.',
'<b>ADH (مضاد إدرار البول، فازوبريسين):</b> يقلل كمية البول بزيادة إعادة امتصاص الماء من أنيبيبات النفرون، ويرفع ضغط الدم.',
'<b>الأوكسيتوسين:</b> ينظم انقباضات الرحم ويزيدها عند الولادة لإخراج الجنين، ولهذا يستخدمه الأطباء للإسراع في الولادة. وله أثر مشجع في اندفاع اللبن من الغدد اللبنية عند الرضاعة.'],
sum:['غدد: قنوية، صماء، مختلطة (البنكرياس).','النخامية: سيدة الغدد، تحت المخ.','GH: نقصه قزامة، زيادته عملقة، زيادته في البالغ أكروميجالي.','TSH درقية، ACTH كظرية، FSH وLH مناسل، برولاكتين لبن.','ADH يقلل البول. الأوكسيتوسين ينشط الرحم.'],
q:[{q:'تسمى الغدة النخامية سيدة الغدد لأنها:',o:['تتحكم في إفراز معظم الغدد الصماء','أكبر الغدد','تفرز الإنزيمات','قنوية'],a:0},{q:'نقص هرمون النمو في الطفولة يسبب:',o:['القزامة','العملقة','الأكروميجالي','الجويتر'],a:0}],
ext:['<b>حيلة حفظ:</b> TSH مع الدرقية، ACTH مع القشرة، FSH مع الحويصلة، LH مع الجسم الأصفر.','<b>خطأ شائع:</b> هرمونات الفص الخلفي لا تصنع فيه، بل في تحت المهاد وتخزن في الفص الخلفي.','<b>فكرة امتحان:</b> قارن بين القزامة والعملقة والأكروميجالي من حيث السبب والمرحلة العمرية.'],
qb:[
Q(1,'الغدة التي تصب إفرازها مباشرة في الدم:',['الغدة الصماء','الغدة العرقية','الغدة اللعابية','الغدة الدمعية'],0,['صحيح.','خطأ: قنوية.','خطأ: قنوية.','خطأ: غدة قنوية.'],'الصماء بلا قنوات.'),
Q(1,'مثال لغدة مختلطة:',['البنكرياس','الدرقية','النخامية','الكظرية'],0,['صحيح.','خطأ: صماء.','خطأ: صماء.','خطأ: صماء.'],'جزء قنوي وجزء صماء.'),
Q(1,'هرمون يسبب العملقة عند زيادته في الطفولة:',['هرمون النمو','الأنسولين','الثيروكسين','الأدرينالين'],0,['صحيح.','خطأ: ينظم سكر الدم.','خطأ: ينظم الأيض الأساسي.','خطأ: يهيئ للطوارئ.'],'زيادة GH في الطفولة تسبب عملقة.'),
Q(2,'ينبه الدرقية هرمون:',['TSH','ACTH','FSH','LH'],0,['صحيح.','خطأ: ينبه قشرة الكظرية.','خطأ: ينمي حويصلة جراف.','خطأ: يحفز الجسم الأصفر.'],'TSH للدرقية.'),
Q(2,'هرمون يقلل البول عن طريق إعادة امتصاص الماء:',['ADH','الأوكسيتوسين','البرولاكتين','LH'],0,['صحيح.','خطأ: ينشط الرحم.','خطأ: ينتج اللبن.','خطأ: للجسم الأصفر.'],'ADH مضاد لإدرار البول.'),
Q(2,'الجزء من النخامية الذي يخزن هرمونات تنتجها خلايا تحت المهاد:',['الفص الخلفي','الفص الأمامي','الفص الأوسط','الدرقية'],0,['صحيح.','خطأ: غدي.','خطأ: غدي.','خطأ: غدة أخرى.'],'تصل إليه عبر القمع.'),
Q(3,'علل: يستخدم الأطباء الأوكسيتوسين في الولادة المتعسرة.',['لأنه يزيد انقباضات الرحم','لأنه يقلل البول','لأنه ينمي العظام','لأنه ينبه الدرقية'],0,['صحيح.','خطأ: وظيفة ADH.','خطأ: وظيفة GH.','خطأ: وظيفة TSH.'],'انقباض الرحم يخرج الجنين.'),
Q(3,'علل: يلاحظ تضخم عظام الوجه والأيدي والأقدام لدى شخص بالغ.',['زيادة هرمون النمو بعد الطفولة','نقص الثيروكسين','زيادة الأنسولين','نقص ADH'],0,['صحيح: أكروميجالي.','خطأ: يسبب الميكسوديما.','خطأ: يخفض السكر.','خطأ: لا علاقة.'],'زيادة GH في البالغ.'),
Q(3,'علل: تسمى النخامية المايسترو.',['لأنها تتحكم في إفراز معظم الغدد الصماء','لأنها كبيرة','لأنها قنوية','لأنها بجوار القلب'],0,['صحيح.','خطأ: الحجم ليس سبب التسمية.','خطأ: النخامية صماء لا قنوية.','خطأ: تقع تحت المخ وليس بجوار القلب.'],'تتحكم بهرموناتها.'),
Q(4,'امرأة لا تفرز اللبن بعد الولادة رغم سلامة الغدد الثديية. الهرمون الناقص غالبًا:',['البرولاكتين','FSH','ADH','الأدرينالين'],0,['صحيح.','خطأ: ينمي الحويصلة.','خطأ: يقلل البول.','خطأ: للطوارئ.'],'البرولاكتين ينبه إنتاج اللبن.'),
Q(4,'شخص كثر تبوله ونقص ADH لديه. أقرب تفسير:',['قلة إعادة امتصاص الماء في الأنيبيبات','زيادة إعادة امتصاص الماء','نقص الأوكسيتوسين','زيادة البرولاكتين'],0,['صحيح.','خطأ: العكس.','خطأ: لا يرتبط بالبول.','خطأ: لا يرتبط.'],'نقص ADH يزيد البول.')]},
{t:'2-3 الغدة الدرقية والغدد الجار درقية',src:S,
long:['<b>الدرقية:</b> غدة حويصلية حمراء، في الجزء الأمامي من الرقبة ملاصقة للقصبة الهوائية، محاطة بغشاء من نسيج ضام وتتكون من فصين بينهما برزخ.',
'<b>الثيروكسين:</b> يحتاج تكوينه إلى <b>اليود</b>. وظائفه: نمو وتطور القوى العقلية والبدنية، والتحكم في معدل الأيض الأساسي، وتحفيز امتصاص السكريات الأحادية من القناة الهضمية، والمحافظة على سلامة الجلد والشعر.',
'<b>الكالسيتونين:</b> تفرزه الدرقية أيضًا. يقلل نسبة الكالسيوم في الدم ويمنع سحبه من العظام.',
'<b>نقص إفراز الثيروكسين:</b> التضخم البسيط (الجويتر البسيط): ينتج عن نقص اليود في الغذاء والماء والهواء، ويعالج بإضافة اليود إلى الملح والأغذية. إن لم يعالج: <b>القماءة</b> إن حدث النقص في الطفولة (جسم قصير، رأس كبير، رقبة قصيرة، تخلف عقلي وتأخر نضج جنسي). <b>الميكسوديما</b> إن حدث في البالغ (جفاف الجلد، تساقط الشعر، زيادة الوزن، عدم تحمل البرودة، بطء القلب، التعب السريع). ويعالج بالهرمونات تحت إشراف طبي.',
'<b>زيادة الثيروكسين:</b> التضخم الجحوظي: تضخم ملحوظ وجحوظ في العينين، زيادة أكسدة الغذاء ونقص الوزن وزيادة ضربات القلب وتهيج عصبي. يعالج باستئصال جزء من الغدة أو بمركبات تثبط الإفراز.',
'<b>الجار درقية:</b> أربع غدد صغيرة، اثنتان على كل جانب من الدرقية. تفرز الباراثورمون الذي يرفع الكالسيوم بسحبه من العظام، ويكثر الإفراز عند انخفاض الكالسيوم في الدم. الباراثورمون والكالسيتونين يحفظان الكالسيوم في معدله الطبيعي.',
'<b>زيادة الباراثورمون:</b> ارتفاع الكالسيوم في الدم بسبب سحبه من العظام، فتصبح هشة وتنحني وتنكسر بسهولة. <b>نقصه:</b> نقص الكالسيوم في الدم، سرعة انفعال وغضب، وتشنجات عضلية مؤلمة.'],
sum:['الدرقية: ثيروكسين (يود) وكالسيتونين.','نقص: جويتر بسيط، قماءة (طفل)، ميكسوديما (بالغ).','زيادة: جحوظي.','الجار درقية: باراثورمون يرفع Ca.','كالسيتونين يخفض Ca، الباراثورمون يرفعه.'],
q:[{q:'يلزم لتكوين الثيروكسين:',o:['اليود','الحديد','الكالسيوم','الصوديوم'],a:0},{q:'الهرمون الذي يرفع الكالسيوم في الدم:',o:['الباراثورمون','الكالسيتونين','الأنسولين','الجلوكاجون'],a:0}],
ext:['<b>حيلة حفظ:</b> الجار درقية ترفع Ca، الكالسيتونين يخفض Ca (الاثنان معًا يضبطان المستوى).','<b>فكرة امتحان:</b> قارن القماءة والميكسوديما (السبب، العمر، الأعراض).','<b>خطأ شائع:</b> الجويتر البسيط ينتج عن نقص اليود لا زيادته.'],
qb:[
Q(1,'العنصر اللازم لتكوين الثيروكسين:',['اليود','الكالسيوم','الصوديوم','الكلور'],0,['صحيح.','خطأ: ينظمه الباراثورمون.','خطأ: ليس العنصر المطلوب.','خطأ: ليس العنصر المطلوب.'],'اليود.'),
Q(1,'عدد الغدد الجار درقية:',['4','2','6','8'],0,['صحيح.','خطأ: عدد غير صحيح.','خطأ: عدد غير صحيح.','خطأ: عدد غير صحيح.'],'أربع غدد.'),
Q(1,'مرض يصيب الأطفال بسبب نقص إفراز الدرقية الحاد:',['القماءة','الميكسوديما','التضخم الجحوظي','السكري'],0,['صحيح.','خطأ: للبالغين.','خطأ: زيادة الإفراز.','خطأ: بنكرياس.'],'القماءة للأطفال.'),
Q(2,'الهرمون الذي يمنع سحب الكالسيوم من العظام:',['الكالسيتونين','الباراثورمون','الثيروكسين','الأدرينالين'],0,['صحيح.','خطأ: يسحب الكالسيوم.','خطأ: للأيض.','خطأ: للطوارئ.'],'الكالسيتونين يخفض Ca.'),
Q(2,'من أعراض الميكسوديما:',['زيادة الوزن وعدم تحمل البرودة','نقص الوزن','جحوظ العينين','زيادة ضربات القلب'],0,['صحيح.','خطأ: هذا للجحوظي.','خطأ: للجحوظي.','خطأ: للجحوظي.'],'انخفاض الأيض.'),
Q(2,'علاج التضخم البسيط:',['إضافة اليود إلى الملح','استئصال الغدة','حقن الأنسولين','الراحة فقط'],0,['صحيح.','خطأ: لا يلزم.','خطأ: لا علاقة.','خطأ: غير كاف.'],'نقص اليود يعالج بإضافته.'),
Q(3,'علل: يصاب بعض الأشخاص بالتضخم الجحوظي.',['زيادة إفراز الثيروكسين','نقص اليود','نقص الباراثورمون','زيادة الأنسولين'],0,['صحيح.','خطأ: يسبب التضخم البسيط.','خطأ: لا علاقة.','خطأ: لا علاقة.'],'الإفراط في الثيروكسين.'),
Q(3,'علل: زيادة الباراثورمون تجعل العظام هشة.',['لأنه يسحب الكالسيوم من العظام','لأنه يزيد الكالسيوم فيها','لأنه يزيد الأيض','لأنه ينقص اليود'],0,['صحيح.','خطأ: يسحبه.','خطأ: غير مرتبط.','خطأ: غير مرتبط.'],'سحب Ca من العظام.'),
Q(4,'مريض لديه تشنجات عضلية وانفعال سريع بعد استئصال غدد من الرقبة. أقرب سبب:',['نقص الباراثورمون ونقص الكالسيوم','زيادة الثيروكسين','نقص الأنسولين','زيادة النمو'],0,['صحيح.','خطأ: لا يظهر هذا العرض.','خطأ: سكر.','خطأ: لا علاقة.'],'نقص Ca يسبب التشنجات.'),
Q(4,'شخص بالغ يعاني جفاف الجلد وتساقط الشعر وبطء القلب. التشخيص الأقرب:',['ميكسوديما','تضخم جحوظي','قماءة','عملقة'],0,['صحيح.','خطأ: أعراضه عكسية.','خطأ: للأطفال.','خطأ: GH.'],'نقص الثيروكسين في البالغ.')]},
{t:'2-4 الغدد الكظرية والبنكرياس',src:S,
long:['<b>الغدتان الكظريتان (فوق الكلويتين):</b> غدتان، كل منهما فوق كلية. تتكون كل غدة من منطقتين: القشرة (خارجية) والنخاع (داخلية).',
'<b>هرمونات القشرة (ستيرويدات) ثلاث مجموعات:</b> (أ) السكرية (الكورتيزون والكورتيكوستيرون): تنظم أيض المواد الكربوهيدراتية. (ب) المعدنية (الألدوستيرون): تحفظ توازن المعادن، فتساعد على إعادة امتصاص الأملاح مثل الصوديوم والتخلص من البوتاسيوم الزائد عن طريق الكليتين. (ج) الجنسية: التستوستيرون في الذكور والإستروجين والبروجسترون في الإناث. خلل التوازن يظهر صفات الرجولة في النساء أو الأنوثة في الرجال، وتورمات القشرة قد تؤدي إلى ضمور الغدد الجنسية.',
'<b>هرمونات النخاع:</b> الأدرينالين والنورأدرينالين، هرمونا الطوارئ (الخوف والإثارة والقتال والهروب). يزيدان السكر في الدم بتحليل الجليكوجين في الكبد إلى جلوكوز، ويزيدان قوة وسرعة انقباض القلب ويرفعان ضغط الدم، فتحصل العضلات على الطاقة مع زيادة استهلاك الأكسجين.',
'<b>البنكرياس (غدة مزدوجة):</b> يصب إنزيماته الهاضمة في الاثنى عشر عبر القناة البنكرياسية، ويفرز هرمونات مباشرة في الدم من جزر لانجرهانز.',
'<b>خلايا ألفا:</b> قليلة العدد، تفرز الجلوكاجون. <b>خلايا بيتا:</b> تمثل غالبية الجزر، تفرز الأنسولين. يحافظ الهرمونان معًا على مستوى ثابت لسكر الدم (حوالي 80 إلى 120 مجم لكل 100 سم³).',
'<b>الأنسولين:</b> يخفض جلوكوز الدم بطريقتين: (1) يحث على أكسدة الجلوكوز في الخلايا لأنه يسمح بمروره عبر غشاء الخلية (بينما يمر الفركتوز دون إنسولين). (2) يتحكم بين الجليكوجين المخزن والجلوكوز المنفرد، فيشجع تحول الجلوكوز إلى جليكوجين يخزن في الكبد والعضلات، أو إلى دهون.',
'<b>الجلوكاجون:</b> عكس الأنسولين، يرفع جلوكوز الدم بتحويل الجليكوجين المخزن في الكبد فقط إلى جلوكوز.',
'<b>السكري:</b> نقص الأنسولين يؤدي إلى خلل في أيض الجلوكوز والدهون. يرتفع الجلوكوز في الدم ويظهر في البول مع كميات كبيرة من الماء، فيعاني المريض من كثرة التبول والعطش.'],
sum:['الكظرية: قشرة (سكرية، معدنية، جنسية) ونخاع (أدرينالين ونورأدرينالين).','الأدرينالين: طوارئ، يرفع السكر والضغط.','البنكرياس مختلط: ألفا جلوكاجون، بيتا أنسولين.','الأنسولين يخفض السكر. الجلوكاجون يرفعه.','السكري: نقص الأنسولين، كثرة تبول وعطش.'],
q:[{q:'الخلايا التي تفرز الأنسولين:',o:['بيتا','ألفا','الكظرية','الدرقية'],a:0},{q:'هرمون الطوارئ:',o:['الأدرينالين','الأنسولين','الثيروكسين','الجلوكاجون'],a:0}],
ext:['<b>خطأ شائع:</b> الجلوكاجون يحلل الجليكوجين في الكبد فقط، أما الأدرينالين فيرفع السكر أيضًا لكنه هرمون طوارئ.','<b>فكرة امتحان:</b> وضح بمخطط العلاقة بين الأنسولين والجلوكاجون وسكر الدم، واذكر أعراض مرض السكري ولماذا العطش.','<b>حيلة حفظ:</b> بيتا بكثرة وتنتج الأنسولين، ألفا بقلة وتنتج الجلوكاجون.'],
qb:[
Q(1,'الغدة التي تفرز الأدرينالين:',['الكظرية','الدرقية','النخامية','الجار درقية'],0,['صحيح.','خطأ: ثيروكسين.','خطأ: هرمونات متعددة.','خطأ: باراثورمون.'],'نخاع الكظرية.'),
Q(1,'جزر لانجرهانز توجد في:',['البنكرياس','الكلية','الكبد','المعدة'],0,['صحيح.','خطأ: الكلية لا تحوي جزر لانجرهانز.','خطأ: الكبد لا تحوي جزر لانجرهانز.','خطأ: المعدة تفرز الجاسترين لا الإنسولين.'],'غدد صغيرة في البنكرياس.'),
Q(1,'نقص الأنسولين يسبب:',['السكري','القماءة','العملقة','الجحوظ'],0,['صحيح.','خطأ: درقية.','خطأ: GH.','خطأ: درقية.'],'الداء السكري.'),
Q(2,'الهرمون الذي يرفع سكر الدم بتحليل جليكوجين الكبد:',['الجلوكاجون','الأنسولين','الألدوستيرون','الأوكسيتوسين'],0,['صحيح.','خطأ: يخفضه.','خطأ: يحفظ توازن المعادن.','خطأ: للرحم.'],'الجلوكاجون يرفع السكر.'),
Q(2,'وظيفة الألدوستيرون:',['إعادة امتصاص الصوديوم والتخلص من البوتاسيوم','تنظيم السكر','إنتاج اللبن','نمو العظام'],0,['صحيح.','خطأ: وظيفة الأنسولين.','خطأ: البرولاكتين.','خطأ: GH.'],'هرمون معدني.'),
Q(2,'أي خلايا قليلة العدد في جزر لانجرهانز؟',['ألفا','بيتا','الكظرية','الدرقية'],0,['صحيح.','خطأ: هي الأكثر.','خطأ: ليست فيها.','خطأ: ليست فيها.'],'ألفا قليلة.'),
Q(3,'علل: البنكرياس غدة مزدوجة.',['لأنه يفرز إنزيمات هاضمة بقناة وهرمونات في الدم','لأنه صغير','لأنه في البطن','لأنه ينتج الأنسولين فقط'],0,['صحيح.','خطأ: الحجم لا يفسر.','خطأ: الموقع لا يفسر.','خطأ: ينتج أيضًا إنزيمات.'],'قنوية وصماء.'),
Q(3,'علل: يعاني مريض السكر من العطش وكثرة التبول.',['لارتفاع الجلوكوز في البول وخروج كميات كبيرة من الماء','لنقص الجلوكوز','لزيادة الأدرينالين','لنقص الكالسيوم'],0,['صحيح.','خطأ: يرتفع الجلوكوز.','خطأ: لا علاقة.','خطأ: لا علاقة.'],'خروج الماء مع الجلوكوز.'),
Q(3,'علل: يهيئ الأدرينالين الجسم للهروب أو القتال.',['لأنه يزيد السكر وقوة القلب والضغط فتحصل العضلات على الطاقة','لأنه ينقص ضربات القلب','لأنه يخفض السكر','لأنه يقلل الأكسجين'],0,['صحيح.','خطأ: يزيدها.','خطأ: يرفعه.','خطأ: يزيد استهلاكه.'],'الطوارئ.'),
Q(4,'سكر الدم 190 مجم لكل 100 سم³ بعد وجبة لدى شخص صحي ثم انخفض. أي هرمون ساعد على ذلك؟',['الأنسولين','الجلوكاجون','الأدرينالين','الألدوستيرون'],0,['صحيح.','خطأ: يرفع السكر.','خطأ: يرفعه.','خطأ: لا يخفضه.'],'الأنسولين يخفض الجلوكوز.'),
Q(4,'فرد تعرض لخطر مفاجئ، الأقرب حدوثه:',['زيادة ضربات القلب وارتفاع السكر','انخفاض الضغط','انخفاض السكر','زيادة البول'],0,['صحيح.','خطأ: يرتفع.','خطأ: يرتفع.','خطأ: لا يرتبط.'],'أدرينالين.')]},
{t:'2-5 الغدد التناسلية وهرمونات القناة الهضمية',src:S,
long:['<b>المناسل:</b> الخصية في الذكر والمبيض في الأنثى. بالإضافة لتكوين الجاميتات (الحيوانات المنوية والبويضات) تفرز هرمونات جنسية تتحكم في نمو الأعضاء التناسلية وظهور الصفات الجنسية.',
'<b>هرمونات الذكورة (الأندروجينات):</b> التستوستيرون والأندروستيرون، تفرزها الخلايا البينية في الخصية. مسؤولة عن نمو البروستاتا والحويصلات المنوية وظهور الصفات الجنسية الثانوية.',
'<b>هرمونات الأنوثة:</b> (1) الإستروجين (الإستراديول): يفرز من حويصلات جراف، ويظهر الخصائص الجنسية في الأنثى مثل كبر الغدد الثديية وتنظيم الطمث. (2) البروجسترون: يفرز من الجسم الأصفر والمشيمة، وينظم دورة الحمل بتنظيم التغيرات الدموية في الغشاء المبطن للرحم ليعده لاستقبال وزرع البويضة، وتغيرات الغدد الثديية أثناء الحمل. (3) الريلاكسين: يفرز من الجسم الأصفر والمشيمة وبطانة الرحم، ويرخي الارتفاق العاني، ويزيد إفرازه عند نهاية الحمل لتسهيل الولادة.',
'<b>هرمونات القناة الهضمية:</b> الغشاء المخاطي المبطن للقناة الهضمية يفرز هرمونات. الجاسترين: يفرز من خلايا لا قنوية في بطانة المعدة، ينتقل بالدم إلى الخلايا القنوية في المعدة ليحثها على إفراز العصارة المعدية. السكرتين والكوليسيستوكينين: يفرزان من الأمعاء الدقيقة وينقلان بالدم، فيعملان على إفراز العصارة البنكرياسية. والكوليسيستوكينين يعمل على انقباض الحويصلة الصفراوية لإفراز العصارة الصفراوية إلى الاثنى عشر.'],
sum:['الخصية: تستوستيرون (خلايا بينية).','المبيض: إستروجين (حويصلة جراف)، بروجسترون (جسم أصفر)، ريلاكسين (ولادة).','الجاسترين: المعدة. السكرتين: بنكرياس. الكوليسيستوكينين: بنكرياس وصفراء.'],
q:[{q:'يفرز التستوستيرون من:',o:['الخلايا البينية في الخصية','حويصلة جراف','الجسم الأصفر','المشيمة'],a:0},{q:'الهرمون الذي ينبه انقباض الحويصلة الصفراوية:',o:['الكوليسيستوكينين','الجاسترين','السكرتين','الريلاكسين'],a:0}],
ext:['<b>حيلة حفظ:</b> إستروجين من حويصلة جراف، بروجسترون من الجسم الأصفر، ريلاكسين يرخي الارتفاق لتسهيل الولادة.','<b>فكرة امتحان:</b> وضح وظيفة الجاسترين والسكرتين والكوليسيستوكينين وموضع إفراز كل منها.'],
qb:[
Q(1,'الهرمون الذي ينظم دورة الحمل ويعد الرحم لاستقبال البويضة:',['البروجسترون','التستوستيرون','الجاسترين','الأنسولين'],0,['صحيح.','خطأ: ذكري.','خطأ: هضمي.','خطأ: سكر.'],'البروجسترون.'),
Q(1,'تفرز الخصية هرمون:',['التستوستيرون','الإستروجين','الريلاكسين','الجلوكاجون'],0,['صحيح.','خطأ: أنثوي.','خطأ: أنثوي.','خطأ: بنكرياس.'],'هرمون ذكري.'),
Q(1,'يفرز الجاسترين في:',['بطانة المعدة','البنكرياس','الكبد','الكلية'],0,['صحيح.','خطأ: البنكرياس يفرز الإنسولين والجلوكاجون.','خطأ: الكبد لا تفرز الجاسترين.','خطأ: الكلية لا تفرز الجاسترين.'],'من المعدة.'),
Q(2,'وظيفة الريلاكسين:',['إرخاء الارتفاق العاني عند نهاية الحمل','إنتاج اللبن','رفع السكر','نمو العظام'],0,['صحيح.','خطأ: برولاكتين.','خطأ: جلوكاجون.','خطأ: GH.'],'تسهيل الولادة.'),
Q(2,'الهرمون المنبه للبنكرياس على إفراز العصارة:',['السكرتين','الجاسترين','التستوستيرون','الأوكسيتوسين'],0,['صحيح.','خطأ: للمعدة.','خطأ: ذكري.','خطأ: للرحم.'],'السكرتين.'),
Q(2,'الجسم الأصفر يفرز:',['البروجسترون والريلاكسين','التستوستيرون','الجاسترين','الثيروكسين'],0,['صحيح.','خطأ: ذكري.','خطأ: هضمي.','خطأ: درقية.'],'من الجسم الأصفر.'),
Q(3,'علل: يظهر كبر الثدي وانتظام الطمث في الأنثى.',['بفعل الإستروجين','بفعل التستوستيرون','بفعل الجاسترين','بفعل الأنسولين'],0,['صحيح.','خطأ: ذكري.','خطأ: هضمي.','خطأ: سكر.'],'الإستروجين.'),
Q(3,'علل: أثر الكوليسيستوكينين مزدوج.',['ينشط البنكرياس وينقبض الحويصلة الصفراوية','يقلل البول','يرفع السكر','ينبه المبيض'],0,['صحيح.','خطأ: ADH.','خطأ: جلوكاجون.','خطأ: FSH.'],'مرتبط بالهضم.'),
Q(4,'ظهرت علامات ذكورة على أنثى بالغة وكان السبب ورمًا. أين الورم؟',['قشرة الكظرية','النخامية الخلفية','الدرقية','البنكرياس'],0,['صحيح: تفرز هرمونات جنسية.','خطأ: ليس سببًا.','خطأ: ليس سببًا.','خطأ: ليس سببًا.'],'قشرة الكظرية.')]}
]});BFIX(B.units[B.units.length-1]);})();


;
/* ===== bi_3a.js ===== */
(function(){const Q=BQ,U='b3',T='الفصل 3: التكاثر في الكائنات الحية',O='أهمية التكاثر، طرق التكاثر اللاجنسي والجنسي، دورة حياة البلازموديوم، التكاثر في النبات، الجهاز التناسلي، تكوين الأمشاج، الدورة الشهرية، الحمل والتطور الجنيني، التوائم، منع الحمل، أطفال الأنابيب.';
BL(U,T,O,{t:'3-1 التكاثر اللاجنسي',
long:['<b>أهمية التكاثر:</b> الكائن الذي لا يتكاثر قد يعيش حياة طبيعية، وبعض الأحياء التي أزيلت أعضاء تكاثرها بقيت حية. فالتكاثر أقل أهمية لحياة الفرد من الوظائف الأخرى، لكنه يضمن استمرار النوع. لو توقف التكاثر في نوع بأكمله لانقرض.',
'<b>قدرات التكاثر تختلف بين الأحياء:</b> تتأثر بالبيئة والمخاطر وطول العمر والحجم. الأحياء المائية تنتج نسلًا أكثر من اليابسة. الطفيليات أكثر نسلًا من الكائنات الحرة لتعوض ما يفقد منها. والأحياء البدائية قصيرة العمر تنتج أكثر من المتقدمة طويلة العمر، لأن الأخيرة ترعى صغارها وتحميها.',
'<b>طرق التكاثر طريقتان:</b> لاجنسي وجنسي.',
'<b>التكاثر اللاجنسي:</b> انفصال جزء من جسم الكائن (خلية أو أنسجة أو مجموعة خلايا) ينمو إلى فرد جديد يشبه الأصل تمامًا. لا يحتاج إلى فردين ولا إلى أمشاج. يعتمد على الانقسام الميتوزي، فعدد الصبغيات في الأفراد الجديدة يساوي عدده في الأصل. شائع في النبات، ويقتصر في الحيوان على الأنواع البدائية. عيبه: إن تغيرت البيئة هلك معظم النسل الذي لا يتحمل التغير.',
'<b>الانشطار الثنائي:</b> تنقسم النواة ميتوزيًا ثم ينشطر الجسم إلى خليتين فيصبح كل منهما فردًا جديدًا. في الأميبا والبراميسيوم والطحالب البسيطة والبكتيريا. في الظروف غير المناسبة تفرز الأميبا غلافًا كيتينيًا، وتنقسم داخله مرات عدة لتنتج أميبات صغيرة تتحرر عند تحسن الظروف.',
'<b>التبرعم:</b> في الخميرة (وحيدة الخلية): ينشأ البرعم كبروز جانبي، تنقسم النواة ميتوزيًا فتبقى نواة في الأم وتهاجر الأخرى إلى البرعم الذي ينمو ثم ينفصل أو يبقى متصلًا مكونًا مستعمرة. في الإسفنج والهيدرا (عديدة الخلايا): ينمو البرعم من انقسام الخلايا البينية وتميزها ثم ينفصل ويعيش مستقلًا. الإسفنج والهيدرا تتكاثران جنسيًا أيضًا ولهما قدرة على التجدد.',
'<b>التجدد:</b> قدرة بعض الحيوانات (الإسفنج والهيدرا والديدان ونجم البحر) على تعويض أجزاء مفقودة، وفي بعضها يقطع الجسم إلى أجزاء ينمو كل منها إلى فرد جديد. القدرة على التجدد تقل كلما ارتقى الحيوان، وتقتصر في الفقاريات العليا على التئام الجروح. أمثلة: دودة البلاناريا (إذا قطعت عرضيًا أو طوليًا ينمو كل جزء إلى فرد)، الهيدرا، ونجم البحر (ذراع مع جزء من القرص الأوسط يتجدد إلى نجم كامل في مدة تصل إلى عام).',
'<b>التكاثر بالجراثيم:</b> خلايا وحيدة صغيرة (سيتوبلازم قليل ونواة وجدار سميك) تتحرر من الفرد الأم وتنتشر في الهواء، وعند وصولها إلى وسط ملائم تمتص الماء وتتشقق جدرها وتنقسم ميتوزيًا وتتمايز لتنمو إلى فرد جديد. في فطر عفن الخبز وعيش الغراب وبعض الطحالب والسراخس. يمتاز بسرعة الإنتاج وتحمل الظروف القاسية والانتشار لمسافات بعيدة.',
'<b>التوالد البكري:</b> نمو البويضة إلى فرد جديد بدون إخصاب. نوع خاص من اللاجنسي لأن الأبناء من فرد واحد. في بعض الديدان والقشريات والحشرات ومنها نحل العسل: الملكة تنتج بيضًا مخصبًا وغير مخصب. غير المخصب ينمو إلى ذكور أحادية المجموعة الصبغية (ن)، والمخصب إلى ملكة أو شغالات ثنائية المجموعة (2ن). في بعض الحشرات تنمو البويضات بالانقسام الميتوزي إلى إناث 2ن. وقد أمكن تنشيط بويضات نجم البحر والضفدعة صناعيًا بصدمة حرارية أو كهربية أو لبعض الأملاح أو بالوخز بإبرة.',
'<b>زراعة الأنسجة:</b> تنمية الأنسجة النباتية في وسط شبه طبيعي ثم متابعة تمايزها حتى تكوين نبات كامل. في تجربة الجزر: فصل أجزاء صغيرة من الجذر ووضعها في أنابيب بها لبن جوز الهند (غني بالهرمونات النباتية والعناصر الغذائية) فنمت وتمايزت إلى نبات كامل. أكدت التجارب أن الخلية النباتية الحاملة للمعلومات الوراثية الكاملة يمكن أن تصبح نباتًا كاملًا. تستغل الطريقة في إكثار نباتات نادرة أو ذات سلالات ممتازة أو أكثر مقاومة للأمراض.'],
sum:['اللاجنسي: فرد واحد، ميتوزي، نسل مطابق.','انشطار (أميبا)، تبرعم (خميرة، هيدرا)، تجدد (بلاناريا)، جراثيم (عفن الخبز)، توالد بكري (نحل)، زراعة أنسجة.','التجدد يقل كلما ارتقى الحيوان.','ذكور النحل أحادية (ن)، الملكة والشغالات 2ن.'],
q:[{q:'الكائن الذي يتكاثر بالانشطار الثنائي:',o:['الأميبا','الإسفنج','نجم البحر','النحل'],a:0},{q:'ذكر النحل ينتج من:',o:['بيضة غير مخصبة','بيضة مخصبة','جرثومة','تبرعم'],a:0}],
ext:['<b>خطأ شائع:</b> التوالد البكري يصنف لاجنسيًا رغم وجود بويضة، لأنه لا إخصاب ولا أب.','<b>فكرة امتحان:</b> قارن بين الانشطار الثنائي والتبرعم من حيث الكائن وتوزيع النواة.','<b>فكرة امتحان:</b> علل: التكاثر بالجراثيم يضمن بقاء النوع في ظروف قاسية.'],
qb:[
Q(1,'التكاثر الذي يحتاج إلى فرد واحد فقط:',['اللاجنسي','الجنسي','الإخصاب','الاقتران'],0,['صحيح.','خطأ: يحتاج غالبًا ذكرًا وأنثى.','خطأ: جزء من الجنسي.','خطأ: جنسي.'],'اللاجنسي من فرد واحد.'),
Q(1,'الخميرة تتكاثر بـ:',['التبرعم','التجدد','الاقتران','التلقيح'],0,['صحيح.','خطأ: التجدد يتم في الحيوانات كنجم البحر وليس الخميرة.','خطأ: الاقتران تكاثر جنسي في الأسبيروجيرا.','خطأ: التلقيح يخص النباتات الزهرية.'],'تبرعم.'),
Q(1,'قدرة الحيوان على تعويض جزء مفقود:',['التجدد','التبرعم','الانشطار','الاقتران'],0,['صحيح.','خطأ: برعم جانبي.','خطأ: تنصيف الخلية.','خطأ: جنسي.'],'التجدد.'),
Q(2,'عدد الصبغيات في أفراد التكاثر اللاجنسي مقارنة بالأصل:',['مثله','نصفه','ضعفه','ثلاثة أضعافه'],0,['صحيح: ميتوزي.','خطأ: النصف هو عدد الأمشاج وليس أفراد التكاثر اللاجنسي.','خطأ: الأبناء ينتجون بالميتوزي فلا يتضاعف العدد.','خطأ: لا يزيد العدد ثلاثة أضعاف في أي انقسام.'],'الميتوزي يحفظ العدد.'),
Q(2,'أي كائنات لها القدرة على التجدد بعد القطع؟',['البلاناريا','الفقاريات العليا','الإنسان','الطيور'],0,['صحيح.','خطأ: تقل القدرة.','خطأ: يلتئم الجرح فقط.','خطأ: محدودة.'],'البلاناريا تنمو كل قطعة.'),
Q(2,'ملكة النحل تنتج من:',['بيضة مخصبة 2ن','بيضة غير مخصبة','جرثومة','برعم'],0,['صحيح.','خطأ: البيضة غير المخصبة تنتج الذكور.','خطأ: الملكة لا تنتج من جراثيم، فالنحل لا يتكاثر بها.','خطأ: الملكة لا تنتج بالتبرعم بل من بيضة مخصبة.'],'المخصبة 2ن.'),
Q(2,'ما فائدة لبن جوز الهند في زراعة الأنسجة؟',['يحتوي هرمونات نباتية وعناصر غذائية','يقتل البكتيريا فقط','يعطي الضوء','يزيد الصبغيات'],0,['صحيح.','خطأ: غرضه تغذية الأنسجة بالهرمونات وليس قتل البكتيريا فقط.','خطأ: لبن جوز الهند لا يعطي ضوءًا.','خطأ: لا يزيد عدد الصبغيات بل يغذي النمو.'],'وسط شبه طبيعي.'),
Q(3,'علل: النسل الناتج بالتكاثر اللاجنسي معرض للهلاك عند تغير البيئة.',['لأنه مطابق للأصل وغير متنوع','لأنه يحمل صبغيات أقل','لأنه جنسي','لأنه بلا نواة'],0,['صحيح.','خطأ: العدد نفسه.','خطأ: هو لاجنسي.','خطأ: له نواة.'],'عدم التنوع.'),
Q(3,'علل: تكوّن الأميبا غلافًا كيتينيًا.',['للحماية في الظروف غير المناسبة','لتزيد حجمها','لتتغذى','لتتحرك'],0,['صحيح.','خطأ: تكوين الغلاف لا يزيد حجم الأميبا.','خطأ: الأميبا لا تتغذى وهي داخل الغلاف.','خطأ: الغلاف يوقف الحركة ولا يسببها.'],'تنقسم داخله ثم تتحرر.'),
Q(3,'علل: يعد التوالد البكري تكاثرًا لاجنسيًا.',['لأن الأبناء من فرد واحد دون إخصاب','لأنه بالجراثيم','لأنه بالتبرعم','لأن فيه اقترانًا'],0,['صحيح.','خطأ: لا يكون بالجراثيم بل ببيضة غير مخصبة.','خطأ: لا يكون بالتبرعم بل ببيضة تنمو دون إخصاب.','خطأ: الاقتران تكاثر جنسي بخيطين.'],'لا إخصاب.'),
Q(4,'قطع نجم بحر إلى ذراع مع جزء من القرص الأوسط. المتوقع:',['يتجدد إلى نجم كامل خلال مدة قد تصل إلى عام','يموت بسرعة دائمًا','يتكون برعم','ينتج جراثيم'],0,['صحيح.','خطأ: القرص الأوسط يتجدد ولا يموت.','خطأ: التجدد ليس تبرعمًا.','خطأ: نجم البحر لا يكوّن جراثيم.'],'تجدد.'),
Q(4,'جزء ساق نبات نادر زرع في وسط مغذٍّ مناسب ونما نباتًا كاملًا. هذه الطريقة:',['زراعة الأنسجة','التوالد البكري','الانشطار الثنائي','الاقتران'],0,['صحيح.','خطأ: في الحيوان.','خطأ: في وحيدات الخلية.','خطأ: جنسي.'],'زراعة أنسجة.')]});
BL(U,T,O,{t:'3-2 التكاثر الجنسي والاقتران',
long:['<b>التكاثر الجنسي:</b> يتطلب وجود فردين ذكر وأنثى غالبًا، لإنتاج الأمشاج الجنسية. تلتقي الأمشاج وتندمج (الإخصاب) فتتكون اللاقحة (الزيجوت) التي تنقسم وتنمو لتكوين الجنين ثم الفرد اليافع. الابن يرث المادة الوراثية من الأبوين فيجمع صفات منهما، بخلاف اللاجنسي الذي يرث فيه الابن المادة من أب واحد.',
'<b>مزاياه وعيوبه:</b> مكلف في الوقت والطاقة، وإنجاب أفراد جديدة يقتصر على نصف أفراد النوع (الإناث). لكنه يوفر لأجيال النسل تجددًا في بنائها الوراثي يمكنها من الاستمرار في وجه التغيرات البيئية.',
'<b>الأساس:</b> الانقسام الميوزي عند تكوين الأمشاج، فيختزل عدد الصبغيات إلى النصف (ن). وعند الإخصاب تندمج نواة المشيج الذكري مع نواة الأنثوي فتتكون اللاقحة ويعود العدد (2ن).',
'<b>صوره الأساسية:</b> الاقتران، والإخصاب (التزاوج).',
'<b>الاقتران:</b> يحدث عادة في الكائنات البدائية كبعض الأوليات والطحالب والفطريات، تتكاثر عادة بالانقسام الميتوزي، لكنها تلجأ إلى الاقتران عند الجفاف أو تغير حرارة الماء أو نقاوته.',
'<b>الاقتران في الأسبيروجيرا:</b> طحلب خيطي ينتشر في المياه العذبة الراكدة، خيوطه كل منها صف واحد من الخلايا. يستخدم نوعين: (أ) الاقتران السلمي: يتجاور خيطان طوليًا وتنمو نتوءات تتلامس ويزول الجدار الفاصل فتتكون قناة اقتران. ينقبض بروتوبلازم خلية ويهاجر عبر القناة إلى الخلية المقابلة فتتكون لاقحة (زيجوت) تحاط بجدار سميك وتسمى الزيجوسبور (لاقحة جرثومية). تبقى ساكنة حتى تتحسن الظروف، ثم تنقسم ميوزيًا فتتكون أربع أنوية أحادية، يتحلل ثلاث منها وتنقسم الرابعة ميتوزيًا لتنمو خيطًا جديدًا. (ب) الاقتران الجانبي: بين الخلايا المتجاورة في الخيط نفسه، تنتقل مكونات إحدى الخليتين إلى المجاورة من خلال فتحة في الجدار الفاصل.'],
sum:['جنسي: أمشاج، إخصاب، لاقحة 2ن.','ميوزي يختزل الصبغيات، الإخصاب يعيدها.','الاقتران: أسبيروجيرا (سلمي وجانبي).','الزيجوسبور: لاقحة بجدار سميك تتحمل الظروف.'],
q:[{q:'ينتج الانقسام الميوزي خلايا:',o:['أحادية (ن)','ثنائية (2ن)','ثلاثية','رباعية'],a:0},{q:'الزيجوسبور هي:',o:['لاقحة بجدار سميك','جرثومة','برعم','مشيج ذكري'],a:0}],
ext:['<b>خطأ شائع:</b> في الأسبيروجيرا يتحلل 3 أنوية من الأربعة وتنمو واحدة فقط.','<b>فكرة امتحان:</b> ارسم الاقتران السلمي في الأسبيروجيرا ووضح مراحله.'],
qb:[
Q(1,'تتكون اللاقحة من:',['اندماج مشيجين','انقسام ميتوزي','تبرعم','جراثيم'],0,['صحيح.','خطأ: ينتج خلايا متطابقة.','خطأ: لاجنسي.','خطأ: لاجنسي.'],'الإخصاب.'),
Q(1,'عدد الصبغيات في الأمشاج:',['ن','2ن','4ن','لا شيء'],0,['صحيح.','خطأ: 2ن هي حالة اللاقحة بعد الإخصاب.','خطأ: 4ن حالة تضاعف صبغي وليست في الأمشاج.','خطأ: الأمشاج تحمل نصف العدد وليس لا شيء.'],'أحادية.'),
Q(1,'الأسبيروجيرا طحلب:',['خيطي في المياه العذبة','بحري كبير','وحيد الخلية في التربة','متفرع'],0,['صحيح.','خطأ: ليست بحرية كبيرة بل تعيش في المياه العذبة.','خطأ: الأسبيروجيرا خيطية وليست وحيدة الخلية.','خطأ: خيطها غير متفرع.'],'خيوطها من صف خلايا.'),
Q(2,'الميزة الأساسية للتكاثر الجنسي:',['تنوع وراثي في النسل','سرعة أكبر','لا يحتاج طاقة','فرد واحد'],0,['صحيح.','خطأ: أبطأ.','خطأ: مكلف.','خطأ: فردان.'],'تجدد وراثي.'),
Q(2,'تلجأ الكائنات البدائية إلى الاقتران عند:',['الجفاف أو تغير ظروف الماء','وفرة الغذاء','اعتدال الحرارة','كثرة الضوء'],0,['صحيح.','خطأ: وفرة الغذاء لا تدفع للاقتران بل للتكاثر الخضري.','خطأ: اعتدال الحرارة ظرف مناسب فلا يستدعي الاقتران.','خطأ: كثرة الضوء ليست سبب الاقتران.'],'ظروف غير ملائمة.'),
Q(2,'قناة الاقتران تتكون عند:',['زوال الجدار الفاصل بين خليتين متقابلتين','انقسام النواة','فقد الماء','تكوين الجراثيم'],0,['صحيح.','خطأ: انقسام النواة لا يكوّن قناة بين خليتين.','خطأ: فقد الماء ليس سبب نشوء القناة.','خطأ: الجراثيم لا ترتبط بقنوات الاقتران.'],'تلامس النتوءات.'),
Q(3,'علل: تحاط اللاقحة في الأسبيروجيرا بجدار سميك.',['لحمايتها من الظروف غير الملائمة','لتسرع الانقسام','لتنتشر','لتتغذى'],0,['صحيح.','خطأ: الجدار السميك لا يسرع الانقسام.','خطأ: الجدار السميك لا ينشر اللاقحة بل يحميها.','خطأ: الجدار لا يغذي اللاقحة.'],'تبقى ساكنة حتى تتحسن الظروف.'),
Q(3,'علل: يعتمد التكاثر الجنسي على الانقسام الميوزي.',['ليختزل الصبغيات إلى النصف فيعود العدد بالإخصاب','ليزيد الصبغيات','ليكوّن نسخًا مطابقة','لتكوين جراثيم'],0,['صحيح.','خطأ: الميوزي يختزل الصبغيات ولا يزيدها.','خطأ: النسخ المطابقة تنتج من الميتوزي.','خطأ: تكوين الجراثيم ليس دور الميوزي في التكاثر الجنسي.'],'يحفظ العدد ثابتًا بين الأجيال.'),
Q(4,'عدد الأنوية الناتجة من انقسام اللاقحة الجرثومية ميوزيًا وما يبقى منها:',['4 ويبقى 1','4 ويبقى 4','2 ويبقى 1','8 ويبقى 2'],0,['صحيح: تتحلل 3 وتنقسم الرابعة ميتوزيًا.','خطأ: يتحلل ثلاث.','خطأ: العدد 4.','خطأ: العدد 4.'],'ميوزي ينتج 4 أنوية.'),
Q(4,'خيطا أسبيروجيرا متجاوران تكونت بينهما قنوات اقتران، ثم انتقلت محتويات خلايا خيط إلى الآخر. هذا الاقتران:',['السلمي','الجانبي','الانشطار','التبرعم'],0,['صحيح.','خطأ: الاقتران الجانبي يحدث في الخيط نفسه.','خطأ: الانشطار تكاثر لاجنسي وليس اقترانًا.','خطأ: التبرعم ليس اقترانًا.'],'السلمي بين خيطين.')]});
})();


;
/* ===== bi_3b.js ===== */
(function(){const Q=BQ,U='b3',T='الفصل 3: التكاثر في الكائنات الحية',O='';
const X=(a,b)=>[a,b];
BL(U,T,O,{t:'3-3 تعاقب الأجيال',
long:['<b>تعاقب الأجيال:</b> بعض الأنواع النباتية والحيوانية تتكاثر باللاجنسي والجنسي معًا، فيتعاقب في دورة حياتها جيل يتكاثر جنسيًا مع جيل أو أكثر يتكاثر لاجنسيًا. يحقق ذلك سرعة التكاثر والتنوع الوراثي معًا فيمكنها الانتشار ومسايرة تقلبات البيئة. ويختلف عدد الصبغيات في خلايا الأجيال.',
'<b>دورة حياة بلازموديوم الملاريا (طفيل من الأوليات الجرثومية):</b> يتطفل على الإنسان وأنثى بعوضة الأنوفيليس. تبدأ الدورة حين تلدغ أنثى البعوضة المصابة جلد الإنسان فتصب في دمه الأسبوروزويتات. تتجه إلى الكبد وتتكاثر لاجنسيًا بالتقطع (الشيزوجوني) لتنتج الميروزويتات التي تصيب كريات الدم الحمراء.',
'تمر الميروزويتات في كريات الدم الحمراء بدورات لاجنسية عدة، ينتج منها أعداد هائلة من الميروزويتات تتحرر كل يومين تقريبًا بعد تفتت الكريات، وتنطلق مواد سامة فتظهر أعراض الملاريا: ارتفاع الحرارة والرعشة والعرق الغزير.',
'تتحول بعض الميروزويتات إلى أطوار مشيجية داخل الكريات، وتنتقل مع الدم إلى بعوضة تلدغ المصاب. في معدة البعوضة تنضج الأمشاج وتندمج فتتكون اللاقحة (2ن) التي تصير طورًا حركيًا (أوكينيت) يخترق جدار المعدة وينقسم ميتوزيًا مكونًا كيس البيض (أووسيست). تنقسم نواته ميتوزيًا (تكاثر بالجراثيم، سبوروجوني) فتنتج أسبوروزويتات كثيرة تتجه إلى الغدد اللعابية للبعوضة استعدادًا لإصابة إنسان جديد.',
'<b>الخلاصة:</b> يتعاقب جيل جنسي يتكاثر بالأمشاج (في البعوضة) مع أجيال لاجنسية تتكاثر بالجراثيم (في البعوضة) وبالتقطع (في الإنسان).',
'<b>دورة حياة السرخس (الفوجير):</b> تبدأ بالطور الجرثومي (2ن) الذي يحمل الأوراق، وعلى سطحها السفلي بثرات بها حوافظ جرثومية تحتوي خلايا جرثومية (2ن) تنقسم ميوزيًا لتكوين الجراثيم (ن). عند النضج تتحرر الجراثيم وتحملها الرياح، وإذا سقطت على تربة رطبة أنبتت خلايا تتكتل وتتمايز إلى الطور المشيجي: جسم مفلطح قلبي الشكل (ن) له أشباه جذور تمتص الماء والأملاح.',
'على السطح السفلي للطور المشيجي تنمو الأنثريديا (مناسل مذكرة) والأرشيجونيا (مناسل مؤنثة). بعد النضج تتحرر الأمشاج الذكرية المهدبة (سابحات) وتسبح في ماء التربة إلى الأرشيجونيا فتخصب البويضة وتتكون اللاقحة (2ن). تنقسم اللاقحة وتتمايز إلى نبات جرثومي جديد ينمو فوق المشيجي ويعتمد عليه فترة قصيرة ثم يستقل بجذوره وساقه وأوراقه، ويتلاشى النبات المشيجي.',
'<b>الخلاصة:</b> السرخس مثال نموذجي لتعاقب الأجيال: طور جرثومي (2ن) يتكاثر لاجنسيًا بالجراثيم، وطور مشيجي (ن) يتكاثر جنسيًا بالأمشاج.'],
sum:['تعاقب جيل جنسي مع لاجنسي.','بلازموديوم: أسبوروزويتات، كبد، ميروزويتات، كريات الدم، أمشاج، لاقحة، أووسيست.','السرخس: جرثومي 2ن، جراثيم ن، مشيجي ن، لاقحة 2ن.','الأنثريديا ذكرية والأرشيجونيا أنثوية.'],
q:[{q:'عدد الصبغيات في الطور المشيجي للسرخس:',o:['ن','2ن','3ن','4ن'],a:0},{q:'تنتج الأسبوروزويتات في:',o:['كيس البيض (أووسيست)','كريات الدم الحمراء','الكبد','الجهاز العصبي'],a:0}],
ext:['<b>خطأ شائع:</b> الإنسان في دورة الملاريا يشهد التكاثر اللاجنسي فقط، والجنسي يتم في البعوضة.','<b>فكرة امتحان:</b> قارن بين الطور الجرثومي والمشيجي في السرخس من حيث عدد الصبغيات وطريقة التكاثر.'],
qb:[
Q(1,'أنثى أي بعوضة تنقل الملاريا؟',['الأنوفيليس','الكيولكس','النحل','الذبابة'],0,['صحيح.','خطأ: الكيولكس بعوضة تنقل أمراضًا أخرى لا الملاريا.','خطأ: النحل لا ينقل الملاريا وليس بعوضة.','خطأ: الذبابة ليست بعوضة ولا تنقل طفيل الملاريا.'],'الأنوفيليس.'),
Q(1,'المناسل المذكرة في الطور المشيجي للسرخس:',['الأنثريديا','الأرشيجونيا','الحوافظ الجرثومية','البثرات'],0,['صحيح.','خطأ: مؤنثة.','خطأ: تنتج الجراثيم.','خطأ: تحمل الحوافظ.'],'الأنثريديا ذكرية.'),
Q(1,'تنتج الجراثيم في السرخس من انقسام:',['ميوزي','ميتوزي','مباشر','لا انقسام'],0,['صحيح: من خلايا 2ن إلى ن.','خطأ: الانقسام الميتوزي لا يختزل العدد فلا ينتج جراثيم أحادية.','خطأ: الانقسام المباشر لا يكوّن الجراثيم في السرخس.','خطأ: الجراثيم تنتج بانقسام فعلي وليس بدونه.'],'الجراثيم ن.'),
Q(2,'الأسبوروزويتات تتجه أولًا إلى:',['الكبد','الكلية','الرئة','المخ'],0,['صحيح.','خطأ: الكلية ليست وجهتها الأولى.','خطأ: الرئة ليست أول وجهة للأسبوروزويتات.','خطأ: المخ ليس أول عضو تتجه إليه الأسبوروزويتات.'],'تتكاثر بالتقطع في الكبد.'),
Q(2,'سبب أعراض الملاريا الدورية:',['تحرر الميروزويتات والمواد السامة بعد تفتت كريات الدم','تحرر الأمشاج','نمو الأسبوروزويتات في المعدة','التلقيح'],0,['صحيح.','خطأ: الأمشاج تتكوّن في البعوضة ولا تسبب نوبات الحمى.','خطأ: نمو الأسبوروزويتات يحدث في البعوضة لا في دم الإنسان.','خطأ: التلقيح ليس مرتبطًا بنوبات الحمى.'],'مواد سامة تظهر الحمى والرعشة.'),
Q(2,'اللاقحة في بلازموديوم تتكون في:',['معدة البعوضة','كبد الإنسان','الدم','الغدد اللعابية'],0,['صحيح.','خطأ: كبد الإنسان تتم فيه مرحلة لاجنسية وليس تكوين اللاقحة.','خطأ: الدم تتم فيه مراحل لاجنسية، واللاقحة تتكون في البعوضة.','خطأ: الغدد اللعابية تتجمع فيها الأسبوروزويتات.'],'إندماج الأمشاج في البعوضة.'),
Q(2,'تنمو اللاقحة في السرخس إلى:',['نبات جرثومي جديد','نبات مشيجي','جراثيم','أمشاج'],0,['صحيح.','خطأ: المشيجي ينتج من الجراثيم وليس من اللاقحة.','خطأ: اللاقحة لا تنتج جراثيم مباشرة بل تنمو إلى نبات جرثومي.','خطأ: الأمشاج تنتج من الطور المشيجي لا من اللاقحة.'],'2ن.'),
Q(3,'علل: يحتاج الإخصاب في السرخس إلى وجود ماء.',['لأن الأمشاج الذكرية مهدبة تسبح','لأن الجراثيم تنبت','لأن اللاقحة تنقسم','لأن الأوراق تمتص'],0,['صحيح.','خطأ: إنبات الجراثيم لا يحتاج الماء للإخصاب.','خطأ: انقسام اللاقحة ليس سبب الحاجة للماء.','خطأ: امتصاص الأوراق للماء لا علاقة له بالإخصاب.'],'سابحات.'),
Q(3,'علل: يعتبر السرخس مثالًا نموذجيًا لتعاقب الأجيال.',['لتعاقب طور جرثومي لاجنسي مع طور مشيجي جنسي','لأنه يتكاثر بالتبرعم فقط','لأنه بلا أمشاج','لأنه بلا جراثيم'],0,['صحيح.','خطأ: السرخس لا يتكاثر بالتبرعم فقط بل بالتعاقب بين طورين.','خطأ: للسرخس أمشاج وهي من الطور المشيجي.','خطأ: للسرخس جراثيم وهي من الطور الجرثومي.'],'تعاقب.'),
Q(3,'علل: تسمى لاقحة البعوضة بعد تحولها أوكينيت.',['لأنها طور حركي يخترق جدار المعدة','لأنها بلا نواة','لأنها ساكنة','لأنها في الكبد'],0,['صحيح.','خطأ: الأوكينيت يحتوي نواة.','خطأ: الأوكينيت متحرك وليس ساكنًا.','خطأ: يتكون في معدة البعوضة لا الكبد.'],'طور حركي.'),
Q(4,'رتب: 1 أسبوروزويت 2 ميروزويت 3 لاقحة 4 أووسيست',['1 ثم 2 ثم 3 ثم 4','2 ثم 1 ثم 4 ثم 3','3 ثم 1 ثم 2 ثم 4','4 ثم 3 ثم 2 ثم 1'],0,['صحيح.','خطأ: يبدأ بالأسبوروزويت.','خطأ: اللاقحة بعد الأمشاج.','خطأ: معكوس.'],'الترتيب في الدورة.'),
Q(4,'نبات سرخس مشيجي ضامر بجوار نبات جرثومي صغير. ما أصل الجرثومي؟',['لاقحة (2ن) من إخصاب بويضة المشيجي','جرثومة ن مباشرة','برعم','قطعة ساق'],0,['صحيح.','خطأ: الجرثومة ن تنتج نباتًا مشيجيًا لا جرثوميًا.','خطأ: البرعم ليس أصل الطور الجرثومي في السرخس.','خطأ: القطعة الساقية لا تفسر نشأة الطور الجرثومي.'],'من إخصاب.')]});
BL(U,T,O,{t:'3-4 التكاثر في النباتات الزهرية: تركيب الزهرة',
long:['<b>النباتات الزهرية:</b> مجموعة كبيرة من النباتات البذرية، بذورها داخل غلاف ثمري، لذلك تسمى مغطاة البذور. تتنوع من أعشاب صغيرة إلى أشجار ضخمة. الزهرة هي العضو المتخصص للتكاثر.',
'<b>تركيب الزهرة النموذجية:</b> تخرج من إبط ورقة خضراء أو حرشفية تسمى القنابة. وقد تحمل على عنق (معنقة) أو تكون جالسة. وللزهرة النموذجية (كالفول والتفاح والبصل والبيتونيا) أربعة محيطات زهرية تتبادل أوراق كل منها مع أوراق المحيط الذي يليه:',
'<b>الكأس:</b> المحيط الخارجي، أوراق خضراء تسمى السبلات، تحمي الأجزاء الداخلية من الجفاف والأمطار والرياح.',
'<b>التويج:</b> يلي الكأس، صف أو أكثر من البتلات تساعد في حماية الأجزاء الجنسية وجذب الحشرات لتتم التلقيح. في معظم أزهار ذوات الفلقة الواحدة كالتوليب والبصل يصعب تمييز الكأس عن التويج، فيسميان معًا الغلاف الزهري.',
'<b>الطلع (عضو التذكير):</b> يتكون من أوراق عدة تسمى الأسدية، كل منها خيط يحمل على قمته المتك، وفيه أربعة أكياس تحوي حبوب اللقاح.',
'<b>المتاع (عضو التأنيث):</b> في مركز الزهرة، من كربلة أو أكثر. قاعدة الكربلة منتفخة وهي المبيض الذي يحتوي البويضات. وقد تلتحم الكرابل أو تبقى منفصلة. يعلو المبيض عنق رقيق هو القلم، وينتهي بالميسم الذي يلزج أو يريش لتلتصق عليه حبوب اللقاح.'],
sum:['زهرة نموذجية: كأس، تويج، طلع، متاع.','السبلات تحمي، البتلات تجذب الحشرات.','الطلع: خيط ومتك. المتاع: مبيض، قلم، ميسم.','الغلاف الزهري عند تشابه الكأس والتويج.'],
q:[{q:'عضو التأنيث في الزهرة:',o:['المتاع','الطلع','الكأس','التويج'],a:0},{q:'تحمي السبلات:',o:['الأجزاء الداخلية للزهرة','حبوب اللقاح فقط','الجذور','الثمرة فقط'],a:0}],
ext:['<b>خطأ شائع:</b> الميسم ليس في المبيض، بل هو نهاية القلم.','<b>فكرة امتحان:</b> ارسم قطاعًا طوليًا في زهرة وسم الأجزاء.'],
qb:[
Q(1,'المحيط الخارجي للزهرة:',['الكأس','التويج','الطلع','المتاع'],0,['صحيح.','خطأ: يلي الكأس.','خطأ: داخلي.','خطأ: مركزي.'],'الكأس.'),
Q(1,'تحمل حبوب اللقاح في:',['المتك','الميسم','القلم','المبيض'],0,['صحيح.','خطأ: يستقبلها.','خطأ: عنق.','خطأ: يحمل البويضات.'],'المتك.'),
Q(1,'التي تحوي البويضات:',['المبيض','القلم','الميسم','الخيط'],0,['صحيح.','خطأ: يربط المبيض بالميسم.','خطأ: يستقبل اللقاح.','خطأ: يحمل المتك.'],'المبيض.'),
Q(2,'وظيفة البتلات:',['حماية الأجزاء الجنسية وجذب الحشرات','تصنيع الغذاء','تخزين الماء','إنتاج اللقاح'],0,['صحيح.','خطأ: ليس عملها.','خطأ: ليس عملها.','خطأ: وظيفة المتك.'],'للتلقيح.'),
Q(2,'عدد أكياس اللقاح في المتك:',['4','2','6','8'],0,['صحيح.','خطأ: العدد الصحيح 4 وليس 2.','خطأ: 6 أكثر من العدد الحقيقي.','خطأ: 8 أكثر من العدد الحقيقي.'],'أربعة أكياس.'),
Q(2,'الغلاف الزهري يطلق عندما:',['يصعب تمييز الكأس عن التويج','تغيب البتلات','تكبر الأسدية','يغيب المبيض'],0,['صحيح.','خطأ: غياب البتلات ليس معنى الغلاف الزهري.','خطأ: كبر الأسدية لا علاقة له بالغلاف.','خطأ: غياب المبيض لا يعرّف الغلاف الزهري.'],'مثل التوليب.'),
Q(3,'علل: الميسم لزج أو ريشي.',['لتلتصق عليه حبوب اللقاح','ليمتص الماء','ليحمي المبيض','ليصنع الغذاء'],0,['صحيح.','خطأ: وظيفة الميسم استقبال اللقاح لا امتصاص الماء.','خطأ: حماية المبيض وظيفة الأجزاء الخارجية.','خطأ: الميسم لا يصنع الغذاء.'],'لالتقاط اللقاح.'),
Q(3,'علل: وجود البتلات الملونة.',['لجذب الحشرات للتلقيح','لتخزين الغذاء','لإنتاج اللقاح','لحماية الجذر'],0,['صحيح.','خطأ: تخزين الغذاء ليس وظيفة البتلات.','خطأ: اللقاح ينتج في المتك لا في البتلات.','خطأ: لا علاقة للبتلات بحماية الجذر.'],'جذب الحشرات.'),
Q(4,'زهرة بلا سبلات. أي وظيفة تتأثر أكثر؟',['حماية الأجزاء الداخلية من الجفاف والرياح','إنتاج اللقاح','تكوين البويضات','جذب الحشرات'],0,['صحيح.','خطأ: ليست وظيفة السبلات.','خطأ: ليست وظيفة السبلات.','خطأ: وظيفة البتلات.'],'السبلات واقية.')]});
BL(U,T,O,{t:'3-5 تكوين حبوب اللقاح والبويضات',
long:['<b>آلية التكاثر في الزهرة:</b> تقوم الأسدية بإعداد حبوب اللقاح، والمبيض بإعداد البويضات، ثم يأتي التلقيح والإخصاب فتتكون الثمرة والبذور.',
'<b>أولًا: تكوين حبوب اللقاح:</b> في المتك أربعة أكياس لقاح، تمتلئ قبل تكون اللقاح بخلايا كبيرة الأنوية هي الخلايا الجرثومية الأمية (2ن). تنقسم كل منها ميوزيًا لتكوّن أربع خلايا كل منها (ن) تسمى الجراثيم الصغيرة (ميكروسبورات). تتحول كل منها إلى حبة لقاح بأن تنقسم نواتها ميتوزيًا إلى نواتين: إحداهما النواة الأنبوبية والأخرى النواة المولدة، ثم يتغلظ غلاف حبة اللقاح لحمايتها. عندئذ ينضج المتك، ويتحلل الجدار بين كل كيسين متجاورين وتتفتح الأكياس وتصبح حبوب اللقاح جاهزة للانتشار.',
'<b>ثانيًا: تكوين البويضات:</b> تبدأ البويضة كانتفاخ بسيط على جدار المبيض، فيها خلية جرثومية أمية كبيرة. يتكون لها عنق هو الحبل السري يصلها بجدار المبيض ومنه تأتيها المواد الغذائية، ثم يتكون حولها غلافان يحيطان بها إلا ثقبًا صغيرًا هو النقير، تتم عبره عملية الإخصاب.',
'داخل البويضة تنقسم الخلية الجرثومية الأم (2ن) ميوزيًا إلى صف من أربع خلايا (ن)، تتحلل ثلاث منها وتبقى واحدة تنمو بسرعة وتكون الكيس الجنيني، ويحيط به نسيج غذائي هو النيوسيلة.',
'<b>مراحل تكوين الكيس الجنيني:</b> (1) تنقسم النواة ميتوزيًا ثلاث مرات فتنتج 8 أنوية، تهاجر 4 منها إلى كل طرف. (2) تنتقل نواة من كل أربعة إلى وسط الكيس وهما النواتان القطبيتان. (3) تحاط كل نواة من الثلاث الباقية في كل طرف بسيتوبلازم وغشاء رقيق. (4) الثلاث القريبة من النقير: واحدة وسطية هي خلية البيضة (المشيج المؤنث) وعلى جانبيها الخليتان المساعدتان. الثلاث البعيدة عن النقير هي الخلايا السمتية. وتصبح خلية البيضة جاهزة للإخصاب.'],
sum:['حبة اللقاح: جراثيم ن، نواة أنبوبية ونواة مولدة.','البويضة: حبل سري، غلافان، نقير.','الكيس الجنيني: 8 أنوية (بيضة، مساعدتان، قطبيتان، 3 سمتية).','الجراثيم الصغيرة هي الأصل لحبوب اللقاح.'],
q:[{q:'عدد الأنوية في الكيس الجنيني الناضج:',o:['8','4','2','6'],a:0},{q:'الفتحة التي يتم منها الإخصاب في البويضة:',o:['النقير','الميسم','المتك','الحبل السري'],a:0}],
ext:['<b>خطأ شائع:</b> الأنوية الثماني تنتج بثلاث انقسامات ميتوزية بعد الميوزي وليس بأربع.','<b>فكرة امتحان:</b> ارسم الكيس الجنيني وسم أجزاءه.'],
qb:[
Q(1,'ينتج عن انقسام الخلية الجرثومية الأمية للقاح ميوزيًا:',['4 جراثيم صغيرة (ن)','2 خلية 2ن','8 خلايا 2ن','خلية واحدة'],0,['صحيح.','خطأ: الانقسام الميوزي ينتج خلايا أحادية لا 2ن.','خطأ: 8 خلايا 2ن لا تنتج من انقسام ميوزي.','خطأ: الميوزي ينتج أربع خلايا لا واحدة.'],'ميكروسبورات.'),
Q(1,'تحمي غلاف حبة اللقاح:',['تغلظ جداره','تحلل النقير','نمو الميسم','تفتح المتك'],0,['صحيح.','خطأ: غير صحيح.','خطأ: غير صحيح.','خطأ: هذا للانتشار.'],'تغلظ.'),
Q(1,'الفتحة الصغيرة في غلافي البويضة:',['النقير','الحبل السري','النيوسيلة','القلم'],0,['صحيح.','خطأ: عنق يصل للمبيض.','خطأ: نسيج غذائي.','خطأ: جزء من المتاع.'],'النقير.'),
Q(2,'تحوي حبة اللقاح الناضجة نواتين هما:',['أنبوبية ومولدة','قطبيتان','بيضة ومساعدة','سمتية ومساعدة'],0,['صحيح.','خطأ: في الكيس الجنيني.','خطأ: في الكيس الجنيني.','خطأ: في الكيس الجنيني.'],'نواتان.'),
Q(2,'النسيج المحيط بالكيس الجنيني:',['النيوسيلة','الإندوسبرم','المبيض','الفلقة'],0,['صحيح.','خطأ: الإندوسبرم يتكون بعد الإخصاب.','خطأ: المبيض يحوي البويضة كلها ولا يحيط بالكيس مباشرة.','خطأ: الفلقة جزء من البذرة بعد الإخصاب.'],'النيوسيلة.'),
Q(2,'تهاجر كم نواة إلى كل طرف من الكيس؟',['4','2','1','8'],0,['صحيح.','خطأ: 2 أقل من العدد الصحيح في كل طرف.','خطأ: 1 أقل من العدد الصحيح.','خطأ: 8 هو المجموع في الكيس وليس في كل طرف.'],'8 أنوية بعد ثلاث انقسامات.'),
Q(3,'علل: تتحلل ثلاث خلايا من الأربع الناتجة ميوزيًا داخل البويضة.',['لتنمو واحدة بسرعة وتكون الكيس الجنيني','لتزيد عدد البويضات','لتكوين اللقاح','لتغلظ الغلاف'],0,['صحيح.','خطأ: لا يزيد تحلل الخلايا عدد البويضات.','خطأ: اللقاح لا ينتج داخل البويضة.','خطأ: لا علاقة للتحلل بتغلظ الغلاف.'],'تبقى خلية واحدة.'),
Q(3,'أين تقع الخلايا السمتية؟',['بعيدًا عن النقير','قرب النقير','حول المبيض','في المتك'],0,['صحيح.','خطأ: قرب النقير توجد البيضة والمساعدتان.','خطأ: الخلايا السمتية داخل الكيس وليست حول المبيض.','خطأ: المتك يحتوي حبوب اللقاح لا الخلايا السمتية.'],'الطرف المقابل.'),
Q(4,'عدد أنوية الكيس الجنيني التي تنتقل إلى الوسط وتسمى قطبية:',['2','1','3','4'],0,['صحيح: واحدة من كل طرف.','خطأ: تنتقل نواة واحدة من كل طرف فيكون المجموع اثنتين.','خطأ: 3 لا توافق أنوية قطبية متساوية من الطرفين.','خطأ: 4 هي عدد الأنوية في كل طرف قبل الهجرة.'],'واحدة من كل طرف.')]});
})();


;
/* ===== bi_3c.js ===== */
(function(){const Q=BQ,U='b3',T='الفصل 3: التكاثر في الكائنات الحية',O='';
const W=['خطأ: غير صحيح.','خطأ: غير صحيح.','خطأ: غير صحيح.'];
const mk=(lv,q,right,wr,why)=>Q(lv,q,[right].concat(wr),0,['صحيح.'].concat(wr.map(w=>'خطأ: «'+w+'» لا يجيب عن السؤال، والإجابة الصحيحة «'+right+'». '+why)),why);
BL(U,T,O,{t:'3-6 التلقيح والإخصاب وتكوين الثمرة',
long:['<b>التلقيح:</b> انتقال حبوب اللقاح من المتك إلى ميسم الزهرة. ذاتي: من متك زهرة إلى ميسم الزهرة نفسها أو زهرة أخرى على النبات نفسه. خلطي: من زهرة على نبات إلى ميسم زهرة على نبات آخر من النوع نفسه.',
'يشيع التلقيح الخلطي حين تتوفر عوامل: أن تكون الأزهار وحيدة الجنس، أو ينضج أحد الشقين الجنسيين قبل الآخر، أو يكون المتك أخفض من الميسم. ويحتاج إلى وسائل لنقل اللقاح: الهواء، الحشرات، الماء، الإنسان.',
'<b>الإخصاب:</b> (1) إنبات حبة اللقاح: تسقط على الميسم وتبدأ في الإنبات، فتكوّن النواة الأنبوبية أنبوبة لقاح تخترق الميسم والقلم حتى النقير، وتتلاشى النواة الأنبوبية بينما تنقسم المولدة ميتوزيًا إلى نواتين ذكريتين.',
'(2) تنتقل نواة ذكرية (ن) إلى البويضة عبر أنبوبة اللقاح وتندمج مع نواة خلية البيضة (ن) فتتكون اللاقحة (2ن) التي تنقسم لتكوّن الجنين (2ن). (3) تنتقل النواة الذكرية الثانية (ن) فتندمج مع النواة الناتجة من اندماج نواتي الكيس الجنيني القطبيتين (2ن) فتتكون نواة الإندوسبرم (3ن). تسمى هذه المرحلة الاندماج الثلاثي، وتسمى المرحلتان معًا الإخصاب المزدوج. تنقسم نواة الإندوسبرم لتغذي الجنين في مراحل نموه الأولى.',
'<b>تكوين البذرة والثمرة:</b> في بعض البذور (بذور إندوسبيرمية كالقمح والذرة) يتغذى الجنين على الإندوسبرم، وفي بذور أخرى (الفول والبسلة، ذات الفلقتين) يخزن الإندوسبرم في الفلقتين. تتصلب أغلفة البويضة لتكوّن القصرة. بعد الإخصاب تذبل أجزاء الزهرة (الكأس والتويج والطلع والقلم والميسم) ولا يبقى سوى المبيض الذي يخزن الغذاء، وينضج ويتحول بهرمونات إلى ثمرة. يصبح جدار المبيض غلاف الثمرة، وأغلفة البويضة غلاف البذرة.',
'قد تحتفظ بعض الثمار بأجزاء من الزهرة: الرمان (الكأس والأسدية)، الباذنجان (الكأس)، القرع (التويج).',
'<b>الثمرة الكاذبة:</b> تتشحم فيها أجزاء غير المبيض بالغذاء، كالتخت في التفاح. <b>الإثمار العذري:</b> تكوين ثمرة بدون بذور لأنها تكونت دون إخصاب، كالموز والأناناس، ويمكن إحداثه صناعيًا برش المياسم بخلاصة حبوب اللقاح أو باستخدام الأندول أو النفثالين حمض الخليك لتنبيه المبيض.',
'يؤدي نضج الثمار والبذور غالبًا إلى تعطيل النمو الخضري للنبات وأحيانًا إلى موته خاصة في الحولية، لاستهلاك المواد المخزنة وتثبيط الهرمونات. وإذا لم يتم تلقيح وإخصاب تذبل الزهرة وتسقط.'],
sum:['تلقيح ذاتي وخلطي.','إخصاب مزدوج: ن+بيضة=زيجوت 2ن، ن+قطبيتان=إندوسبرم 3ن.','المبيض ثمرة، البويضة بذرة.','ثمرة كاذبة (التخت) وإثمار عذري (موز).'],
q:[{q:'عدد صبغيات نواة الإندوسبرم:',o:['3ن','2ن','ن','4ن'],a:0},{q:'تتحول البويضة بعد الإخصاب إلى:',o:['بذرة','ثمرة','زهرة','متك'],a:0}],
ext:['<b>خطأ شائع:</b> الإخصاب المزدوج يتم بنواتين ذكريتين من حبة لقاح واحدة.','<b>فكرة امتحان:</b> قارن بين الثمرة الحقيقية والكاذبة والعذرية.'],
qb:[
mk(1,'نقل حبوب اللقاح من المتك إلى الميسم:','التلقيح',['الإخصاب','الإثمار','الإنبات'],'تعريف.'),
mk(1,'ناتج اندماج النواة الذكرية مع خلية البيضة:','لاقحة 2ن',['إندوسبرم 3ن','جنين ن','قصرة'],'زيجوت.'),
mk(1,'أي ثمرة تنشأ دون بذور؟','الموز',['الفول','القمح','البسلة'],'إثمار عذري.'),
mk(2,'الإخصاب المزدوج يعني:','اندماج نواتين ذكريتين: واحدة مع البيضة وأخرى مع القطبيتين',['اندماج نواة ذكرية واحدة مع بيضتين','إخصاب بويضتين','تلقيح مرتين'],'مرحلتان.'),
mk(2,'غلاف الثمرة يتكون من:','جدار المبيض',['أغلفة البويضة','الكأس','الفلقة'],'جدار المبيض.'),
mk(2,'غلاف البذرة يتكون من:','أغلفة البويضة',['جدار المبيض','الميسم','القلم'],'القصرة.'),
mk(2,'نوع التلقيح بين نباتين مختلفين من النوع نفسه:','خلطي',['ذاتي','عذري','مزدوج'],'خلطي.'),
mk(3,'علل: يخزن الغذاء في فلقتي الفول.','لأن الإندوسبرم يستهلك أثناء تكوّن الجنين',['لأن البذرة بلا أغلفة','لأن الفول وحيد الفلقة','لأن الثمرة كاذبة'],'ذوات الفلقتين.'),
mk(3,'علل: يموت أحيانًا النبات الحولي بعد الإثمار.','لاستهلاك المواد المخزنة وتثبيط الهرمونات',['لزيادة الماء','لنمو الجذور','لتكوّن الأزهار'],'من نص الدرس.'),
mk(3,'علل: ثمرة التفاح كاذبة.','لأن التخت (غير المبيض) يتشحم بالغذاء',['لأنها بلا بذور','لأنها بلا مبيض','لأنها من زهرة وحيدة'],'التخت.'),
mk(4,'ثمرة نضجت بلا بذور وأحدث ذلك برش المياسم بمنبه. هذا:','إثمار عذري',['ثمرة كاذبة','تلقيح خلطي','إخصاب مزدوج'],'عذري.'),
mk(4,'أي أجزاء الزهرة تبقى في ثمرة الرمان؟','الكأس والأسدية',['الكأس فقط','التويج فقط','الميسم'],'.')]});
BL(U,T,O,{t:'3-7 الجهاز التناسلي الذكري وتكوين الحيوانات المنوية',
long:['<b>التكاثر في الإنسان:</b> الإنسان من الثدييات، وبويضاته صغيرة وشحيحة المخ، لأن الجنين يتغذى من الأم أثناء الحمل، وإنتاجه للصغار محدود لما تلقاه من رعاية الأبوين. ويحتاج وليده إلى سنوات من التربية لتقدم عقله.',
'<b>الجهاز التناسلي الذكري:</b> خصيتان يخرج من كل منهما قنوات البربخ والوعاء الناقل، وغدد ملحقة وقناة مجرى البول. وظيفته إنتاج الحيوانات المنوية وهرمونات الذكورة التي تسبب الصفات الثانوية كخشونة الصوت وقوة العضلات ونمو الشعر على الوجه.',
'<b>الخصيتان:</b> يحاطان بكيس الصفن المتدلي خارج تجويف البطن، وقد انتقلتا إليه من داخل التجويف وهو جنين في أشهر الحمل الأخيرة. يهيئ بقاؤهما في ذلك الوضع انخفاض حرارتهما عن حرارة الجسم بما يناسب تكوين الحيوانات المنوية، ولو تعطل خروجهما لتوقف إنتاج المني فيهما مما يسبب العقم. أهميتهما: إنتاج حيوانات منوية، وإفراز هرمون التستوستيرون.',
'<b>البربخ:</b> قناة ملتفة حول الخصية تخزن فيها الحيوانات المنوية وتصب في الوعاء الناقل. <b>الوعاءان الناقلان:</b> ينقل كل منهما الحيوانات المنوية من البربخ إلى مجرى البول. <b>الحوصلتان المنويتان:</b> تفرزان سائلًا قلويًا غنيًا بسكر الفركتوز لتغذية الحيوانات المنوية. <b>غدة البروستاتا وغدتا كوبر:</b> تفرزان سائلًا قلويًا يعادل الوسط الحمضي في مجرى البول ليصبح الوسط متعادلًا. <b>القضيب:</b> نسيج إسفنجي تمر فيه قناة مجرى البول لنقل البول والحيوانات المنوية كل على حدة.',
'<b>قطاع الخصية:</b> تتكون من أنيبيبات منوية، وبينها خلايا بينية تفرز هرمون التستوستيرون. داخل كل أنيبيبة خلايا سرتولي تفرز سائلًا يغذي الحيوانات المنوية. وتوجد خلايا مبطنة للأنيبيبة هي الخلايا الجرثومية الأمية (2ن).',
'<b>مراحل تكوين الحيوانات المنوية (أربع):</b> (أ) التضاعف: انقسام ميتوزي عدة مرات في الجرثومية الأمية (2ن) فتنتج أمهات المني (2ن). (ب) النمو: تختزن أمهات المني غذاء وتتحول إلى خلايا منوية أولية (2ن). (ج) النضج: انقسام ميوزي أول للخلية المنوية الأولية فتعطي خليتين ثانويتين (ن)، وانقسام ميوزي ثانٍ فتعطي أربع طلائع منوية (ن). يحدث اختزال الصبغيات إلى النصف. (د) التشكل النهائي: تتحول الطلائع إلى حيوانات منوية.',
'<b>تركيب الحيوان المنوي:</b> الرأس: نواة بها 23 كروموسومًا، وفي مقدمتها الجسم القمي (أكروزوم) يفرز إنزيم الهيالورونيز الذي يذيب جزءًا من غلاف البويضة فيسهل اختراقها. العنق: سنتريولان يلعبان دورًا في انقسام البويضة المخصبة. القطعة الوسطى: ميتوكوندريا تكسب الحيوان الطاقة للحركة. الذيل: يساعد على الحركة.'],
sum:['خصية: حيوانات منوية وتستوستيرون.','الصفن يبرد الخصيتين.','تضاعف، نمو، نضج، تشكل.','خلية منوية أولية 2ن، ثانوية ن، طلائع ن (4).','الأكروزوم: هيالورونيز. القطعة الوسطى: ميتوكوندريا.'],
q:[{q:'إنزيم الجسم القمي:',o:['الهيالورونيز','الأميليز','الليباز','الببسين'],a:0},{q:'تفرز التستوستيرون:',o:['الخلايا البينية','خلايا سرتولي','البربخ','الوعاء الناقل'],a:0}],
ext:['<b>خطأ شائع:</b> الاختزال العددي يحدث في مرحلة النضج وليس التضاعف.','<b>فكرة امتحان:</b> ارسم مراحل تكوين الحيوان المنوي مع عدد الصبغيات.'],
qb:[
mk(1,'مكان إنتاج الحيوانات المنوية:','الأنيبيبات المنوية في الخصية',['البربخ','الحوصلة المنوية','البروستاتا'],'الخصية.'),
mk(1,'مكان تخزين الحيوانات المنوية:','البربخ',['الصفن','القضيب','البروستاتا'],'البربخ.'),
mk(1,'تحتوي الميتوكوندريا في الحيوان المنوي في:','القطعة الوسطى',['الرأس','العنق','الذيل'],'للطاقة.'),
mk(2,'الحوصلتان المنويتان تفرزان:','سائلًا قلويًا غنيًا بالفركتوز',['التستوستيرون','إنزيم الهيالورونيز','الحيوانات المنوية'],'تغذية.'),
mk(2,'الخلايا التي تغذي الحيوانات المنوية داخل الأنيبيبة:','خلايا سرتولي',['الخلايا البينية','البربخ','القمة'],'سرتولي.'),
mk(2,'عدد الحيوانات المنوية الناتجة من خلية منوية أولية:','4',['1','2','8'],'ميوزي مرتين.'),
mk(2,'عدد صبغيات الطلائع المنوية:','ن (23)',['2ن (46)','3ن','4ن'],'أحادية.'),
mk(3,'علل: وجود الخصيتين في كيس الصفن خارج البطن.','لتبقى حرارتهما أقل من حرارة الجسم المناسبة لتكوين الحيوانات المنوية',['لحمايتها من الضوء','لزيادة التستوستيرون','لتخزين الفركتوز'],'درجة الحرارة.'),
mk(3,'علل: تفرز غدة البروستاتا سائلًا قلويًا.','لمعادلة حموضة مجرى البول',['لتغذية الحيوان المنوي','لإنتاج التستوستيرون','لتخزين اللقاح'],'تعادل.'),
mk(3,'علل: يحتاج الحيوان المنوي إلى الأكروزوم.','لإذابة جزء من غلاف البويضة',['لحركة الذيل','لإنتاج الطاقة','لتخزين الغذاء'],'هيالورونيز.'),
mk(4,'رجل لا تهبط خصيتاه إلى الصفن. المتوقع:','توقف إنتاج المني وعقم',['زيادة الإنتاج','لا تأثير','زيادة التستوستيرون فقط'],'حرارة أعلى.'),
mk(4,'في أي مرحلة يحدث اختزال عدد الصبغيات؟','النضج',['التضاعف','النمو','التشكل النهائي'],'ميوزي.')]});
BL(U,T,O,{t:'3-8 الجهاز التناسلي الأنثوي',
long:['<b>الجهاز التناسلي الأنثوي:</b> مبيضان وقناتا فالوب والرحم والمهبل. وظائفه: إنتاج البويضات وهرمونات الأنوثة، وتهيئة مكان أمين لإتمام إخصاب البويضة وإيواء الجنين حتى الولادة. أعضاؤه في منطقة الحوض خلف المثانة، وتثبت بأربطة مرنة تسمح لها بالتمدد أثناء الحمل.',
'<b>المبيضان:</b> على جانبي تجويف الحوض، بيضاويا الشكل في حجم اللوزة المقشورة، ويحويان أثناء الطفولة عدة آلاف من البويضات في مراحل نمو مختلفة. بعد البلوغ تنضج من تلك الآلاف حوالي 400 بويضة فقط خلال سنوات الخصوبة، وهي التي يمكن أن يحدث بها الإنجاب وتستمر حوالي 30 سنة بعد البلوغ، بمعدل بويضة واحدة من أحد المبيضين بالتبادل شهريًا. يفرز المبيض هرمونات البلوغ وهرمونات تنظيم دورة الطمث وتكوين الجنين.',
'<b>قناتا فالوب:</b> تفتح كل منهما بقمع يقع أمام المبيض، لضمان سقوط البويضات في القناة، وبه زوائد إصبعية تعمل على التقاط البويضة. تبطن القناة بأهداب توجه البويضة نحو الرحم.',
'<b>الرحم:</b> كيس عضلي مرن بين عظام الحوض، مزود بجدار عضلي سميك قوي، ويبطن بغشاء غدي، وينتهي بعنق ويفتح في المهبل. يتكون الجنين بداخله لمدة تسعة أشهر.',
'<b>المهبل:</b> قناة عضلية طولها حوالي 7 سم، تبدأ من عنق الرحم وتنتهي بالفتحة التناسلية. مبطن بغشاء يفرز سائلًا مخاطيًا يرطب المهبل، وبه ثنيات تسمح بتمدده خاصة أثناء خروج الجنين.',
'تتغير حالة الجهاز الأنثوي بصفة دورية بعد البلوغ (12 إلى 15 سنة) تبعًا لنشاط المبيض والرحم، وما يرتبط بهما من إخصاب وحمل، أو عدم حدوث حمل ونزول النزيف الشهري المعروف بالطمث. وعند عمر 45-50 سنة يتوقف نشاط المبيضين فتقل الهرمونات وتنكمش بطانة الرحم ويتوقف الطمث (سن اليأس).',
'<b>قطاع المبيض:</b> مجموعة خلايا في مراحل مختلفة. تكون البويضة داخل حويصلة جراف، وتتحول إلى الجسم الأصفر بعد تحرر البويضة منها.'],
sum:['مبيضان، قناتا فالوب، رحم، مهبل.','نحو 400 بويضة تنضج.','الأهداب في فالوب. الجنين 9 أشهر في الرحم.','حويصلة جراف ثم الجسم الأصفر.'],
q:[{q:'تتم عملية الإخصاب غالبًا في:',o:['قناة فالوب','الرحم','المهبل','المبيض'],a:0},{q:'تتحول حويصلة جراف بعد تحرر البويضة إلى:',o:['الجسم الأصفر','الرحم','قناة فالوب','المشيمة'],a:0}],
ext:['<b>خطأ شائع:</b> المبيض لا يطلق بويضتين شهريًا بل واحدة بالتبادل.','<b>فكرة امتحان:</b> ارسم الجهاز التناسلي الأنثوي من الأمام.'],
qb:[
mk(1,'مكان تكوين الجنين:','الرحم',['المهبل','قناة فالوب','المبيض'],'الرحم.'),
mk(1,'العضو الذي ينتج البويضات:','المبيض',['الرحم','المهبل','فالوب'],'المبيض.'),
mk(1,'قمع قناة فالوب وظيفته:','التقاط البويضة',['إنتاج الهرمونات','تخزين الجنين','إفراز مخاط'],'التقاط.'),
mk(2,'تبطن قناة فالوب بـ:','أهداب',['غدد','عضلات','أشواك'],'تدفع البويضة.'),
mk(2,'عدد البويضات الناضجة خلال سنوات الخصوبة تقريبًا:','400',['4000','40','40000'],'.'),
mk(2,'تتحول الحويصلة الفارغة إلى:','الجسم الأصفر',['الرحم','الأنيبيبة','المهبل'],'جسم أصفر.'),
mk(3,'علل: تثبت أعضاء الجهاز الأنثوي بأربطة مرنة.','لتسمح بالتمدد أثناء الحمل',['لتمنع الإخصاب','لتفرز الهرمونات','لتنتج البويضات'],'مرنة.'),
mk(3,'علل: بطانة الرحم غدية.','لتهيئة مكان لتغذية الجنين وانغراسه',['لإنتاج حيوانات منوية','لتفرز البويضات','لتوصل البول'],'بطانة.'),
mk(3,'علل: وجود ثنيات في المهبل.','لتسمح بتمدده أثناء الولادة',['لزيادة المخاط','لإنتاج بويضات','لتخزين الجنين'],'تمدد.'),
mk(4,'امرأة عمرها 50 سنة توقف طمثها. السبب:','توقف نشاط المبيضين وقلة الهرمونات',['زيادة الهرمونات','انسداد فالوب','ظهور الجسم الأصفر'],'سن اليأس.')]});
})();


;
/* ===== bi_3d.js ===== */
(function(){const Q=BQ,U='b3',T='الفصل 3: التكاثر في الكائنات الحية',O='';
const mk=(lv,q,right,wr,why)=>Q(lv,q,[right].concat(wr),0,['صحيح.'].concat(wr.map(w=>'خطأ: «'+w+'» لا يجيب عن السؤال، والإجابة الصحيحة «'+right+'». '+why)),why);
BL(U,T,O,{t:'3-9 تكوين البويضة ودورة الطمث',
long:['<b>مراحل تكوين البويضة (ثلاث):</b> (أ) التضاعف: تنقسم الخلايا الجرثومية الأمية (2ن) ميتوزيًا فتتكون أمهات البيض (2ن)، وتحدث هذه المرحلة في الجنين. (ب) النمو: تختزن أمهات البيض غذاء وتكبر وتتحول إلى خلايا بيضية أولية (2ن)، وتحدث في الجنين أيضًا. (ج) النضج: تنقسم الخلية البيضية الأولية انقسامًا ميوزيًا أول فتنتج خلية بيضية ثانوية (ن) وجسمًا قطبيًا (ن)، وتكون الخلية البيضية أكبر من الجسم القطبي. تنقسم الثانوية انقسامًا ميوزيًا ثانيًا فتعطي بويضة وجسمًا قطبيًا، وقد ينقسم الجسم القطبي الأول فيصير ثلاثة أجسام قطبية. يتم الانقسام الميوزي الثاني لحظة دخول الحيوان المنوي داخل البويضة وقبل إتمام الإخصاب.',
'تحتوي البويضة سيتوبلازم ونواة وتغلف بطبقة رقيقة متماسكة. تعمل إنزيمات الجسم القمي للحيوانات المنوية على إذابتها عند موضع الاختراق، لذا تحتاج عملية اختراق البويضة إلى ملايين الحيوانات المنوية. <b>الفرق المهم:</b> الخلية المنوية الأولية تنتج 4 حيوانات منوية، والبيضية الأولية تنتج بويضة واحدة و3 أجسام قطبية.',
'<b>دورة التزاوج:</b> فترات منتظمة ينشط فيها المبيض في الأنثى البالغة بالتزامن مع وظيفة التزاوج والإنجاب. تختلف مدتها: سنوية في الأسد والنمر، نصف سنوية في القطط والكلاب، شهرية في الأرانب والفئران. وفي الإنسان تسمى الدورة الشهرية (دورة الطمث) ومدتها 28 يومًا.',
'<b>دورة الطمث ثلاث مراحل:</b> (أ) مرحلة نضج البويضة: يفرز الفص الأمامي للغدة النخامية الهرمون المنبه للحويصلة FSH، فيحفز المبيض لإنضاج حويصلة جراف التي يتم داخلها إنضاج البويضة، ويستغرق نموها حوالي 10 أيام. تفرز الحويصلة أثناء نموها هرمون الإستروجين الذي ينمي بطانة الرحم.',
'(ب) مرحلة التبويض: تبدأ حين يفرز الفص الأمامي الهرمون المصفر LH، في اليوم الرابع عشر تقريبًا من بدء الطمث. يؤدي إلى انفجار حويصلة جراف وتحرر الخلية البيضية الثانوية والجسم القطبي الأول، ويتكون الجسم الأصفر من بقايا الحويصلة. يفرز الجسم الأصفر البروجستيرون والإستروجين اللذين يزيدان سمك بطانة الرحم وإمدادها الدموي. يستمر هذا الطور حوالي 14 يومًا.',
'(ج) مرحلة الطمث: إذا لم تخصب البويضة، يضمر الجسم الأصفر تدريجيًا ويقل إفراز البروجستيرون والإستروجين، فتهدم بطانة الرحم وتتمزق الشعيرات الدموية بسبب انقباضات الرحم فيخرج الدم، وهو الطمث ويستغرق 3-5 أيام. إذا حدث إخصاب يبقى الجسم الأصفر يفرز الإستروجين والبروجسترون بما يمنع التبويض فتتوقف الدورة الشهرية لما بعد الولادة. يصل الجسم الأصفر لأقصى نمو في نهاية الشهر الثالث للحمل ثم يبدأ في الانكماش في الشهر الرابع حين تكون المشيمة قد تقدم نموها وتصبح قادرة على إفراز الهرمونات فتحل محل الجسم الأصفر. وتحلل الجسم الأصفر قبل الشهر الرابع (قبل اكتمال المشيمة) يؤدي إلى الإجهاض.'],
sum:['تضاعف ونمو في الجنين، نضج بعد البلوغ.','أولية 2ن ثم ثانوية ن ثم بويضة ن + 3 أجسام قطبية.','FSH ثم LH ثم جسم أصفر.','الدورة 28 يومًا، التبويض يوم 14.'],
q:[{q:'يحدث التبويض بتأثير هرمون:',o:['LH','FSH','البروجستيرون','الإستروجين'],a:0},{q:'تفرز حويصلة جراف:',o:['الإستروجين','LH','FSH','التستوستيرون'],a:0}],
ext:['<b>خطأ شائع:</b> الذي يفرز البروجستيرون هو الجسم الأصفر لا حويصلة جراف.','<b>فكرة امتحان:</b> ارسم منحنى الهرمونات وبطانة الرحم خلال 28 يومًا.'],
qb:[
mk(1,'مدة الدورة الشهرية في الإنسان:','28 يومًا',['14 يومًا','35 يومًا','7 أيام'],'28.'),
mk(1,'ينبه نضج حويصلة جراف هرمون:','FSH',['LH','البروجستيرون','التستوستيرون'],'FSH.'),
mk(1,'يتكون الجسم الأصفر من:','بقايا حويصلة جراف',['الرحم','قناة فالوب','المشيمة'],'بعد التبويض.'),
mk(2,'عدد الأجسام القطبية الناتجة من خلية بيضية أولية:','3',['1','2','4'],'مع بويضة واحدة.'),
mk(2,'يزيد سمك بطانة الرحم:','البروجستيرون والإستروجين',['FSH فقط','LH فقط','التستوستيرون'],'تحضيرًا للانغراس.'),
mk(2,'مدة الطمث تقريبًا:','3-5 أيام',['14 يومًا','10 أيام','شهر'],'.'),
mk(2,'تحدث مرحلتا التضاعف والنمو للبويضة:','في الجنين',['عند البلوغ','في الحمل فقط','بعد التبويض'],'قبل الولادة.'),
mk(3,'علل: تحتاج عملية اختراق البويضة إلى ملايين الحيوانات المنوية.','لتتعاون إنزيماتها على إذابة غلاف البويضة',['لأن البويضة صغيرة','لأن النواة كبيرة','لتنتج التستوستيرون'],'يدخل واحد فقط.'),
mk(3,'علل: يحدث الطمث إذا لم تخصب البويضة.','لأن الجسم الأصفر يضمر ويقل البروجستيرون والإستروجين فتهدم بطانة الرحم',['لأن LH يزيد','لأن FSH يتوقف','لأن المشيمة تفصل'],'هدم البطانة.'),
mk(3,'علل: تتوقف الدورة الشهرية أثناء الحمل.','لبقاء الجسم الأصفر يفرز هرمونات تمنع التبويض',['لانفجار حويصلة جراف','لتحلل المشيمة','لزيادة FSH'],'استمرار الإفراز.'),
mk(4,'تحلل الجسم الأصفر في الشهر الثالث من الحمل. المتوقع:','إجهاض لأن المشيمة لم تكتمل',['لا شيء','زيادة التبويض','ولادة طبيعية'],'قبل الشهر الرابع.'),
mk(4,'ارتفاع مفاجئ في LH ثم انفجار الحويصلة. التفسير:','بداية مرحلة التبويض في اليوم 14',['بداية الطمث','نهاية الحمل','اندماج الأمشاج'],'LH.')]});
BL(U,T,O,{t:'3-10 الإخصاب والحمل وتكوين الجنين',
long:['<b>الإخصاب:</b> اندماج نواة المشيج الذكري (الحيوان المنوي) مع نواة المشيج المؤنث (البويضة) لتكوين الزيجوت الذي ينقسم مكونًا الجنين. بعد تحرر البويضة في اليوم الرابع عشر تكون جاهزة للإخصاب خلال يومين، ويتم إخصابها في الثلث الأول من قناة فالوب.',
'عدد الحيوانات المنوية في كل تزاوج بين 300 و500 مليون، يفقد الكثير منها أثناء رحلتها. لذلك قد يعتبر الرجل عقيمًا إذا كان العدد أقل من 20 مليون حيوان منوي. تشترك الحيوانات المنوية معًا في إفراز الهيالورونيز فيدخل حيوان منوي واحد فقط (يدخل الرأس والعنق فقط). يمكن للحيوانات المنوية البقاء حية في الجهاز التناسلي المؤنث حوالي 2-3 أيام. وبعد الإخصاب تحيط البويضة نفسها بغلاف يمنع دخول أي حيوان منوي آخر.',
'<b>الحمل ونمو الجنين:</b> تنقسم اللاقحة بعد يوم من الإخصاب في بداية قناة فالوب ميتوزيًا إلى خليتين (فلجتين)، ثم تتضاعف لأربع خلايا في اليوم التالي، ثم يتكرر الانقسام حتى تتحول إلى كتلة خلايا صغيرة هي التوتية (مورولا)، تهبط بدفع أهداب قناة فالوب وتتحول إلى كرة مجوفة هي البلاستوسيست التي تصل إلى الرحم وتنغمس بين ثنايا بطانة الرحم السميكة (الانغراس) في نهاية الأسبوع الأول. تتميز بطانة الرحم بالإمداد الدموي اللازم لتكوين الجنين طوال أشهر الحمل التسعة.',
'<b>الأغشية الجنينية:</b> ينشأ حول الجنين غشاءان: الخارجي السلى (كوريون)، والداخلي الرهل (أمنيون). <b>غشاء الرهل:</b> يحيط بالجنين ويحتوي سائلًا (السائل الرهلي) يحمي الجنين من الجفاف ويحمل الصدمات. يتصل الجنين بالمشيمة بواسطة الحبل السري الذي يصل طوله حوالي 70 سم ليسمح بحرية حركة أكبر للجنين، وهو نسيج غني بالشعيرات الدموية التي تنقل الغذاء والماء والأملاح والفيتامينات والأكسجين من المشيمة إلى الدورة الدموية للجنين، وتنقل الإخراجية وثاني أكسيد الكربون من الجنين إلى المشيمة. <b>غشاء السلى:</b> يحيط حول الرهل، ويحمي الجنين، ويخرج منه بروزات (خملات) تنغمس في بطانة الرحم وتتلامس فيها الشعيرات الدموية لكل من الجنين والأم وتسمى المشيمة.',
'<b>أهمية المشيمة:</b> (1) نقل الغذاء المهضوم والماء والأكسجين والفيتامينات من دم الأم إلى دم الجنين بالانتشار، وتخلص الجنين من الإخراجية دون أن يختلط دماه. (2) إفراز هرمون البروجسترون بدءًا من الشهر الرابع حيث يضمر الجسم الأصفر. تنقل المشيمة أيضًا العقاقير والمواد الضارة كالكحول والنيكوتين والفيروسات من الأم إلى الجنين مما يسبب له أضرارًا وتشوهات.',
'<b>فترة تكوين الجنين ثلاث مراحل:</b> الأولى (الأشهر الثلاثة الأولى): يبدأ تكوين الجهاز العصبي والقلب (الشهر الأول)، وتتميز العينان واليدان، ويتميز الذكر عن الأنثى، فتتكون الخصيتان في الأسبوع السادس والمبيضان في الأسبوع الثاني عشر، ويكون للجنين القدرة على الاستجابة. الثانية (الأشهر الثلاثة الوسطى): يكتمل نمو القلب ويسمع دقاته، ويتكون الجهاز العظمي وتكتمل أعضاء الحس. الثالثة (الأشهر الأخيرة): يكتمل نمو المخ، ويتباطأ نمو الجنين في الحجم ويستكمل نمو باقي الأجهزة الداخلية.',
'<b>الولادة:</b> في الشهر التاسع تبدأ المشيمة في التفكك ويقل البروجسترون ويقل ارتباط المشيمة بالرحم. يبدأ المخاض بانقباض عضلات الرحم بشكل متتابع يدفع الجنين إلى الخارج فيبدأ بصرخة يعمل على إثرها جهازه التنفسي. ثم تنفصل المشيمة من جدار الرحم وتطرد، ثم يقطع الحبل السري. يتحول غذاؤه إلى لبن الأم بتنبيه هرموني من الغدة النخامية إلى ثدي الأم.',
'العمر المناسب للأنثى للحمل بين 18 و35 سنة. إذا قل أو زاد عن ذلك تعرض الأم والجنين لمتاعب خطيرة، وتزداد احتمالات التشوه الخلقي.'],
sum:['الإخصاب في الثلث الأول من فالوب.','لاقحة، فلجتان، توتية، بلاستوسيست، انغراس (أسبوع 1).','رهل: داخلي (سائل). سلى: خارجي.','المشيمة: تبادل بالانتشار، تفرز البروجسترون من الشهر 4.'],
q:[{q:'يحمي الجنين من الصدمات:',o:['السائل الرهلي','المشيمة','الحبل السري','المبيض'],a:0},{q:'كتلة الخلايا الكروية المجوفة التي تنغرس في الرحم:',o:['البلاستوسيست','التوتية','الزيجوت','الفلجة'],a:0}],
ext:['<b>خطأ شائع:</b> دم الأم والجنين لا يختلطان، التبادل بالانتشار.','<b>فكرة امتحان:</b> وضح أهمية المشيمة.'],
qb:[
mk(1,'مكان الإخصاب في الإنسان:','الثلث الأول من قناة فالوب',['الرحم','المهبل','المبيض'],'فالوب.'),
mk(1,'طول الحبل السري تقريبًا:','70 سم',['7 سم','7 متر','20 سم'],'.'),
mk(1,'الغشاء الداخلي حول الجنين:','الرهل',['السلى','المشيمة','الصفن'],'أمنيون.'),
mk(2,'ترتيب مراحل الجنين المبكر:','زيجوت ثم توتية ثم بلاستوسيست',['بلاستوسيست ثم زيجوت','توتية ثم زيجوت','زيجوت ثم بلاستوسيست ثم توتية'],'تتابع.'),
mk(2,'يعتبر الرجل عقيمًا إذا قل العدد عن:','20 مليون',['200 مليون','500 مليون','2 مليون'],'.'),
mk(2,'تبدأ المشيمة في إفراز البروجسترون من الشهر:','الرابع',['الأول','الثاني','التاسع'],'يضمر الجسم الأصفر.'),
mk(2,'تتكون الخصيتان في الجنين في الأسبوع:','السادس',['الثاني عشر','الأول','الرابع'],'المبيضان في 12.'),
mk(3,'علل: لا يختلط دم الجنين بدم الأم.','لأن التبادل يتم بالانتشار عبر المشيمة',['لأن الحبل السري مغلق','لأن الرهل يفصل','لأن الدمين متماثلان'],'انتشار.'),
mk(3,'علل: بطول الحبل السري.','ليسمح بحرية حركة أكبر للجنين',['ليزيد الغذاء','ليحمي من الصدمات','لينتج الهرمونات'],'.'),
mk(3,'علل: تضر العقاقير والكحول بالجنين.','لأن المشيمة تنقلها من دم الأم إلى الجنين',['لأن الرهل يمتصها','لأنها تغير الصبغيات فقط','لأنها تمنع التبويض'],'تنتقل.'),
mk(3,'علل: يحيط البويضة المخصبة غلاف.','لمنع دخول حيوان منوي آخر',['لتزيد الغذاء','لتسرع الانقسام','لتتحرك'],'.'),
mk(4,'امرأة حامل تعاطت مواد ضارة. أي عضو ينقلها للجنين؟','المشيمة',['الرهل','الحويصلة المنوية','القمع'],'المشيمة.')]});
BL(U,T,O,{t:'3-11 منع الحمل والتوائم وأطفال الأنابيب والاستنساخ',
long:['<b>وسائل منع الحمل:</b> (1) الأقراص: هرمونات صناعية تشبه الإستروجين والبروجسترون، يبدأ استخدامها بعد انتهاء الطمث لمدة ثلاثة أسابيع، تمنع التبويض. (2) اللولب: يستقر في الرحم فيمنع استقرار البويضة المخصبة في بطانته. (3) الواقي الذكري: يمنع دخول الحيوانات المنوية إلى المهبل. (4) التعقيم الجراحي: ربط قناتي فالوب أو قطعهما فلا يحدث إخصاب للبويضات التي ينتجها المبيض، أو تعقيم الرجل بربط الوعاءين الناقلين أو قطعهما فلا تخرج خلالهما الحيوانات المنوية.',
'<b>تعدد المواليد:</b> عادة يولد جنين واحد في كل مرة، وقد يتعدد المواليد حتى ستة في الوقت نفسه، لكن أكثرها شيوعًا التوائم الثنائية بنسبة عالمية 1 إلى 86 ولادة فردية. نوعان:',
'<b>توائم متأخية (غير متماثلة، ثنائية اللاقحة):</b> تحدث نتيجة تحرر بويضتين (من مبيض واحد أو كليهما) وإخصاب كل منهما بحيوان منوي على حدة، فيتكون جنينان مختلفان وراثيًا ولكل منهما كيس جنيني ومشيمة مستقلة، فهما لا يزيدان عن كونهما شقيقين لهما نفس العمر.',
'<b>توائم متماثلة (أحادية اللاقحة):</b> تنتج من بويضة واحدة مخصبة بحيوان منوي واحد، وأثناء تفلجها تنقسم إلى جزئين كل منهما يكون جنينًا، تجمعهما مشيمة واحدة، ويكونان متطابقين تمامًا في جميع الصفات الوراثية. وقد يولد التوأم ملتصقين في مكان ما بالجسم فيعرف بالتوأم السيامي ويتم الفصل بينهما جراحيًا في بعض الحالات.',
'<b>أطفال الأنابيب (الإخصاب خارج الرحم):</b> تفصل بويضة من مبيض المرأة وتخصب بحيوان منوي من زوجها داخل أنبوبة اختبار، وترعى في وسط مغذٍّ حتى تصل إلى مرحلة البلاستوسيست، ثم يعاد زرعها في رحم الزوجة حتى يتم اكتمال تكوين الجنين.',
'<b>الاستنساخ:</b> أجريت تجارب الاستنساخ الأولى على الضفادع والفئران، بإزالة الأنوية من خلايا أجنة الضفدعة في مراحل مختلفة من النمو (خلايا جسدية) وزراعتها في بويضات غير مخصبة سبق نزع أنويتها أو تحطيمها بالإشعاع، فنمت البويضات إلى أفراد ينتمون في صفاتهم للأنوية المزروعة. وثبت أن النواة التي جاءت من خلية جنينية في مراحلها المبكرة لا تختلف في قدرتها على توجيه نمو البويضة عن نواة اللاقحة نفسها. في الاستنساخ الحديث لا يشترط استخدام خلايا أجنة بل خلايا جسدية عادية، كما في استنساخ النعجة دوللي من خلايا من ثدي الأم احتفظ بأنسجتها في النيتروجين السائل.',
'<b>بنوك الأمشاج:</b> توجد في بعض دول أوروبا وأمريكا بنوك للأمشاج الحيوانية المنتخبة وخاصة الماشية والخيول، بهدف الحفاظ عليها وإكثارها وقت الحاجة. تحفظ الأمشاج في حالة تبريد شديد (-120 درجة مئوية) لمدة تصل إلى 20 سنة، تستخدم بعدها في التلقيح الصناعي. ويمكن حاليًا التحكم في جنس المواليد في حيوانات المزرعة بفصل الحيوانات المنوية ذات الصبغي X من الأخرى ذات الصبغي Y بوسائل معملية كالطرد المركزي أو تعريضها لمجال كهربي محدود، بهدف إنتاج ذكور فقط للحوم أو إناث فقط للألبان. ونجحت هذه التقنية في الإنسان بإجراء تقنية أطفال الأنابيب.'],
sum:['أقراص (تمنع التبويض)، لولب، واقٍ، تعقيم.','متأخية: بويضتان، حيوانان منويان. متماثلة: بويضة واحدة تنقسم.','أطفال الأنابيب: إخصاب خارجي ثم زرع البلاستوسيست.','الاستنساخ: نواة جسدية في بويضة منزوعة النواة.'],
q:[{q:'التوائم المتماثلة تنتج من:',o:['بويضة واحدة وحيوان منوي واحد','بويضتين وحيوانين','بويضة وحيوانين','بويضتين وحيوان'],a:0},{q:'اللولب يمنع:',o:['استقرار البويضة المخصبة','التبويض','دخول الحيوانات المنوية','نضج الحيوانات'],a:0}],
ext:['<b>خطأ شائع:</b> التوائم المتماثلة لها مشيمة واحدة، والمتأخية لكل منها مشيمتها.','<b>فكرة امتحان:</b> قارن بين التوائم المتماثلة وغير المتماثلة.'],
qb:[
mk(1,'وسيلة تمنع التبويض:','الأقراص',['اللولب','الواقي','التعقيم'],'هرمونات.'),
mk(1,'التوائم السيامية:','متماثلة ملتصقة',['متأخية','ثلاثية','بلا مشيمة'],'تلاصق.'),
mk(1,'مكان إعادة زرع الجنين في أطفال الأنابيب:','رحم الزوجة',['المهبل','قناة فالوب','المبيض'],'بلاستوسيست.'),
mk(2,'تعقيم الرجل جراحيًا يكون بربط:','الوعاءين الناقلين',['الخصيتين','البربخ','الحوصلتين'],'.'),
mk(2,'للتوائم المتأخية:','مشيمتان',['مشيمة واحدة','بلا مشيمة','ثلاث مشيمات'],'مستقلة.'),
mk(2,'نسبة التوائم الثنائية عالميًا:','1 إلى 86',['1 إلى 1000','1 إلى 10','1 إلى 8600'],'.'),
mk(2,'تحفظ الأمشاج في بنوك الأمشاج عند:','-120 درجة مئوية',['4 درجات','25 درجة','صفر'],'تبريد شديد.'),
mk(3,'علل: التوائم المتماثلة متطابقة وراثيًا.','لأنها من بويضة واحدة مخصبة انقسمت إلى جزئين',['لأنها من بويضتين','لأن لها مشيمتين','لأنها سيامية'],'نفس اللاقحة.'),
mk(3,'علل: يمكن استنساخ حيوان من خلية جسدية.','لأن النواة تحمل المعلومات الوراثية الكاملة',['لأن الخلية بلا نواة','لأنها بويضة','لأنها مشيج'],'نواة.'),
mk(3,'علل: لا يتم الإخصاب بعد التعقيم الجراحي للمرأة.','لأن قناتي فالوب مربوطتان أو مقطوعتان فلا تلتقي الأمشاج',['لأن المبيض لا ينتج','لأن الرحم ممتلئ','لأن الحيوانات المنوية تموت'],'.'),
mk(4,'توأمان ذكر وأنثى. نوعهما:','متأخيان',['متماثلان','سياميان','أحاديا اللاقحة'],'الجنس مختلف.'),
mk(4,'نجاح الإنجاب عند انسداد قناتي فالوب. أنسب حل:','أطفال الأنابيب',['اللولب','الواقي','الأقراص'],'إخصاب خارجي.')]});
BFIX(SUBJ_BI.units[SUBJ_BI.units.length-1]);
})();


;
/* ===== bi_4a.js ===== */
(function(){const Q=BQ,U='b4',T='الفصل 4: المناعة في الكائنات الحية',O='تعريف المناعة، المناعة في النبات (التركيبية والبيوكيميائية)، مكونات الجهاز المناعي في الإنسان، الأعضاء الليمفاوية، أنواع الخلايا، المواد الكيميائية المساعدة، الأجسام المضادة، الخطان الأول والثاني للدفاع، المناعة المكتسبة الخلطية والخلوية، الاستجابة الأولية والثانوية';
BL(U,T,O,{t:'4-1 المناعة في النبات',
long:['<b>ما المناعة؟</b> أي كائن حي معرض لهجوم مسببات المرض: حشرات وأوليات وفطريات وبكتيريا وفيروسات. المناعة هي قدرة الجسم، بواسطة جهازه المناعي، على مقاومة هذه المسببات إما بمنع دخولها أو بمهاجمتها وتدميرها بعد دخولها.',
'<b>نظامان متعاونان:</b> مناعة طبيعية موروثة (غير متخصصة) ومناعة مكتسبة (متخصصة). لا يعمل أحدهما بكفاءة دون الآخر، فالطبيعية تمهد لعمل المكتسبة، والمكتسبة تعزز الطبيعية.',
'<b>أولًا: المناعة التركيبية في النبات (خط الدفاع الأول):</b> حواجز بنائية تمنع دخول الممرض. وهي نوعان:',
'<b>(أ) تراكيب موجودة مسبقًا:</b> الكيوتيكل (طبقة شمعية من الكيوتين على بشرة الساق والورقة، فلا يتجمع عليها الماء ولا تنمو عليها الميكروبات)، والأشواك والشعيرات التي تحمي من الرعي، والجدار الخلوي السليلوزي الذي يتقوى باللجنين أو السوبرين أو الكيوتين.',
'<b>(ب) تراكيب تتكون بعد الإصابة (مستحثة):</b> نسيج الفلين (خلايا ميتة جدرها مشبعة بالسوبرين تسد الجرح وتتجدد بعد القطع)، والتيلوزات (بروزات من الخلايا البارنشيمية المجاورة تدخل في أوعية الخشب فتسدها وتوقف انتقال الممرض)، وترسيب الصموغ (كما في البقوليات والسنط)، وتغيرات في جدران الخلايا (انتفاخ الجدار عند موضع الاختراق وتكوين غلاف حول الخيط الفطري)، وأخيرًا التضحية بالنسيج المصاب: تنتحر خلايا المنطقة لتحاصر الممرض ولا ينتشر.',
'<b>ثانيًا: المناعة البيوكيميائية:</b> مستقبلات تتعرف على الميكروب وتطلق الدفاعات، ومواد كيميائية مضادة للميكروبات مثل الفينولات والجليكوسيدات وأحماض أمينية غير بروتينية (كانافانين)، وبروتينات مضادة للميكروبات، وإنزيمات تحيد السموم التي يفرزها الممرض.'],
sum:['المناعة: مقاومة الممرضات بمنع الدخول أو بالتدمير.','تركيبية: كيوتيكل، أشواك، جدار خلوي (سابقة)، فلين، تيلوزات، صموغ، موت الخلايا المصابة (مستحثة).','بيوكيميائية: مستقبلات، فينولات وجليكوسيدات، بروتينات مضادة، إنزيمات تعادل السموم.'],
q:[{q:'التيلوزات تسد:',o:['أوعية الخشب','أنابيب اللحاء','الثغور','الجذور الشعرية'],a:0},{q:'الفينولات في النبات مثال على المناعة:',o:['البيوكيميائية','التركيبية السابقة','التركيبية المستحثة','المكتسبة'],a:0}],
ext:['<b>خطأ شائع:</b> الكيوتيكل تركيب موجود قبل الإصابة وليس مستحثًا، بينما الفلين يتكون بعد الجرح.','<b>فكرة امتحان:</b> قارن بين المناعة التركيبية والبيوكيميائية في النبات.','<b>فكرة امتحان:</b> علل: يزداد سمك الجدار بالسوبرين عند الجرح.'],
qb:[
Q(1,'الكيوتيكل في النبات يتكون أساسًا من:',['الكيوتين الشمعي','السليلوز وحده','اللجنين وحده','البروتين'],0,['صحيح: طبقة شمعية على البشرة.','خطأ: السليلوز مكون الجدار وليس الكيوتيكل.','خطأ: اللجنين يقوي الجدار من الداخل.','خطأ: الطبقة الشمعية دهنية لا بروتينية.'],'شمع الكيوتين يمنع بقاء الماء فلا تنمو الميكروبات.'),
Q(1,'نسيج الفلين خلاياه:',['ميتة جدرها مشبعة بالسوبرين','حية رقيقة الجدر','تحتوي كلوروبلاست','تنقل الماء'],0,['صحيح.','خطأ: الفلين ميت وسميك الجدار.','خطأ: لا يقوم بالبناء الضوئي.','خطأ: نقل الماء وظيفة الخشب.'],'يسد الجرح ويتجدد.'),
Q(1,'يعد وجود الأشواك مثالًا على:',['مناعة تركيبية سابقة الوجود','مناعة مستحثة','مناعة بيوكيميائية','مناعة مكتسبة'],0,['صحيح: تحمي من الرعي دون أن تنتظر إصابة.','خطأ: لا تتكون بعد الإصابة.','خطأ: ليست مادة كيميائية.','خطأ: المكتسبة في الحيوان.'],'سابقة الوجود.'),
Q(1,'من المواد المضادة للميكروبات في النبات:',['الفينولات والجليكوسيدات','النشا','الماء','الكلوروفيل'],0,['صحيح.','خطأ: مادة مخزنة للغذاء.','خطأ: ليس مضادًا للميكروبات.','خطأ: صبغة بناء ضوئي.'],'مواد كيميائية سامة للميكروب.'),
Q(2,'أي مما يأتي تركيب مستحث يتكون بعد الإصابة؟',['التيلوزات','الكيوتيكل','الأشواك','الشعيرات'],0,['صحيح: تنمو داخل الأوعية بعد الغزو.','خطأ: موجود مسبقًا.','خطأ: موجودة مسبقًا.','خطأ: موجودة مسبقًا.'],'المستحث يتكون بعد الإصابة.'),
Q(2,'وظيفة التيلوزات في مقاومة الممرض:',['سد أوعية الخشب فيتوقف انتقاله','إفراز الفينولات','تكوين الكيوتيكل','امتصاص الماء'],0,['صحيح.','خطأ: ليست وظيفتها.','خطأ: يتكون على السطح.','خطأ: ليست وظيفتها هنا.'],'تعمل كسدادة.'),
Q(2,'الصموغ التي تترسب في النبات تفيد في:',['إعاقة انتشار الممرض في الأنسجة','زيادة التنفس','تكوين الثمار','جذب الحشرات'],0,['صحيح.','خطأ: لا علاقة لها.','خطأ: لا علاقة لها.','خطأ: لا علاقة لها.'],'ترسبها حاجز.'),
Q(2,'الإنزيمات المحيدة للسموم في النبات تتبع المناعة:',['البيوكيميائية','التركيبية','المكتسبة بالأجسام المضادة','الخلوية'],0,['صحيح.','خطأ: ليست حاجزًا بنائيًا.','خطأ: ليس في النبات أجسام مضادة.','خطأ: المناعة الخلوية في الحيوان.'],'تعادل سم الممرض كيميائيًا.'),
Q(3,'علل: يتغلظ الجدار الخلوي لخلايا النبات باللجنين والسوبرين.',['ليصعب على الممرض اختراقه','ليمتص ماء أكثر','ليسرع الانقسام','ليعطي لونًا'],0,['صحيح.','خطأ: العكس، التغلظ يقلل النفاذية.','خطأ: لا علاقة بالانقسام.','خطأ: ليس الغرض.'],'تقوية الحاجز.'),
Q(3,'علل: تنتحر خلايا النبات في موضع الإصابة أحيانًا.',['لتحرم الممرض من خلايا حية يتغذى عليها فلا ينتشر','لتزيد الماء','لتبني خلايا أكبر','لتكوين الأزهار'],0,['صحيح.','خطأ: ليس هدفها.','خطأ: ليس هدفها.','خطأ: ليس هدفها.'],'التضحية بنسيج صغير لإنقاذ النبات.'),
Q(3,'علل: لا يتجمع الماء على سطح الورقة ذات الكيوتيكل.',['لأن الشمع يطرد الماء فلا تنمو الميكروبات','لأن الورقة مثقبة','لأن البشرة ميتة','لأن الورقة بلا خلايا'],0,['صحيح.','خطأ: الثغور لا تسحب الماء السطحي.','خطأ: ليست ميتة.','خطأ: غير صحيح.'],'الرطوبة تساعد نمو الفطريات.'),
Q(4,'نبات جرح ساقه وبعد أيام لوحظ ظهور طبقة بنية سميكة تغلق الجرح. هذه الطبقة غالبًا:',['نسيج فلين مستحث','كيوتيكل','شعيرات','تيلوزات داخل الخشب فقط'],0,['صحيح.','خطأ: الكيوتيكل موجود مسبقًا ولا يتكون بعد الجرح بهذا الشكل.','خطأ: ليست بنية سميكة.','خطأ: التيلوزات داخلية ولا تغلق سطح الجرح.'],'الفلين يتجدد فوق الجرح.'),
Q(4,'فطر دخل أوعية خشب نبات، ولاحظنا بروزات خلايا بارنشيمية داخل الأوعية. النتيجة المتوقعة:',['يتوقف تقدم الفطر في الوعاء','يزداد انتشاره','تتكون أزهار','يتسع الوعاء'],0,['صحيح.','خطأ: السد يمنعه.','خطأ: لا علاقة.','خطأ: تسده ولا توسعه.'],'تيلوزات.')]});
BL(U,T,O,{t:'4-2 الجهاز المناعي في الإنسان: الأعضاء والخلايا',
long:['<b>مكونات الجهاز المناعي:</b> أعضاء وأنسجة وخلايا ومواد كيميائية. العنصر الرئيسي هو الجهاز الليمفاوي (السائل الليمفي والأوعية والأعضاء)، إضافة إلى خلايا الدم البيضاء ومواد مثل الأجسام المضادة.',
'<b>الأعضاء الليمفاوية الأولية (إنتاج ونضج الخلايا الليمفاوية):</b> نخاع العظام (في العظام المفلطحة والفقرات والأضلاع والحوض وأطراف العظام الطويلة): ينتج كل أنواع كرات الدم البيضاء وتنضج فيه كلها عدا الخلايا التائية. والغدة التيموسية (فوق القلب وخلف عظمة القص): تفرز هرمون التيموسين الذي ينضج الخلايا التائية.',
'<b>الأعضاء الثانوية:</b> الطحال (بحجم القبضة أعلى يسار البطن، به بلعميات تزيل كرات الدم الحمراء القديمة والأجسام الغريبة، وبه خلايا ليمفاوية)، واللوزتان (على جانبي مؤخرة الحلق تصطادان الميكروبات من الطعام والهواء)، وبقع باير (تجمعات خلايا ليمفاوية في الأمعاء الدقيقة السفلى، وللزائدة الدودية دور مشابه)، والعقد الليمفاوية (ترشح الليمف وتخزن الخلايا البائية والتائية والبلعميات، في الإبط والرقبة والأربية، حجمها بين حبة البازلاء والفول).',
'<b>خلايا الدم البيضاء:</b> حبيبية (الحمضة، القاعدية، المتعادلة، الصارية) وغير حبيبية (الليمفاوية والوحيدة).',
'<b>الخلايا البائية B:</b> 10-15% من الليمفاوية، تتكون وتنضج في نخاع العظام، تتعرف على الجسم الغريب وتنتج الأجسام المضادة.',
'<b>الخلايا التائية T:</b> نحو 80%، تتكون في النخاع وتنضج في التيموسية. أنواعها: المساعدة (TH) تنشط الخلايا الأخرى وتحفز B على إنتاج الأجسام المضادة، والقاتلة السامة (TC) تهاجم الخلايا الغريبة والسرطانية والأعضاء المزروعة والمصابة بالفيروس، والمثبطة (TS) تنظم الاستجابة وتوقف عمل T و B بعد زوال الممرض.',
'<b>الخلايا القاتلة الطبيعية NK:</b> 5-10% من الليمفاوية، تهاجم المصابة بالفيروس والسرطانية والمزروعة بإفراز البيرفورين الذي يثقب الغشاء.',
'<b>الوحيدات والبلعميات:</b> تتحول الوحيدة إلى خلية بلعمية كبيرة تبتلع الممرض وتعرض أنتيجيناته على سطحها. <b>الحبيبية</b> تقتل الغزاة بالبلعمة وتقاوم العدوى والالتهاب، وتعيش في الدم ساعات إلى أيام فقط.'],
sum:['أولية: نخاع العظام، التيموسية. ثانوية: طحال، لوزتان، بقع باير، عقد ليمفاوية.','B: أجسام مضادة. TH تنشط، TC تقتل، TS توقف.','NK: بيرفورين. الوحيدة تصير بلعمية كبيرة.'],
q:[{q:'تنضج الخلايا التائية في:',o:['الغدة التيموسية','الطحال','نخاع العظام','اللوزتين'],a:0},{q:'الخلية التي توقف الاستجابة المناعية بعد القضاء على الممرض:',o:['التائية المثبطة','التائية المساعدة','القاتلة الطبيعية','البائية'],a:0}],
ext:['<b>خطأ شائع:</b> تنتج الخلايا التائية في النخاع لكن نضجها في التيموسية.','<b>فكرة امتحان:</b> اذكر ثلاثة أعضاء ليمفاوية ووظيفة كل منها.'],
qb:[
Q(1,'العضو الذي يفرز التيموسين:',['الغدة التيموسية','الطحال','نخاع العظام','العقد الليمفاوية'],0,['صحيح.','خطأ: يزيل كرات الدم القديمة.','خطأ: ينتج الخلايا ولا يفرز هذا الهرمون.','خطأ: ترشح الليمف.'],'التيموسين ينضج التائية.'),
Q(1,'الخلايا التي تنتج الأجسام المضادة:',['البائية B','التائية القاتلة','المثبطة','الحمضة'],0,['صحيح.','خطأ: تقتل الخلايا مباشرة.','خطأ: تنظم الاستجابة.','خطأ: ليست ليمفاوية.'],'B ثم البلازمية.'),
Q(1,'أين توجد بقع باير؟',['الأمعاء الدقيقة','الحلق','القلب','الرئتان'],0,['صحيح.','خطأ: اللوزتان في الحلق.','خطأ: ليست هناك.','خطأ: ليست هناك.'],'مخاطية الأمعاء الدقيقة السفلى.'),
Q(1,'تقاوم الخلايا الحبيبية العدوى بـ:',['البلعمة','إنتاج الأجسام المضادة','نضج الخلايا التائية','تكوين التيموسين'],0,['صحيح.','خطأ: وظيفة البلازمية.','خطأ: في التيموسية.','خطأ: غدة وليس خلية حبيبية.'],'تبتلع الغزاة.'),
Q(2,'أي خلية تفرز البيرفورين؟',['القاتلة الطبيعية NK','البائية','المثبطة','المتعادلة'],0,['صحيح: وكذلك التائية السامة.','خطأ: تنتج أجسامًا مضادة.','خطأ: تفرز ليمفوكينات.','خطأ: تبتلع.'],'بيرفورين يثقب الغشاء.'),
Q(2,'وظيفة الطحال:',['إزالة كرات الدم الحمراء القديمة والأجسام الغريبة','تنضيج التائية','إنتاج التيموسين','إنتاج كل أنواع الدم'],0,['صحيح.','خطأ: التيموسية.','خطأ: التيموسية.','خطأ: النخاع.'],'يحوي بلعميات.'),
Q(2,'أي زوج صحيح؟',['TH: تحفز B','TC: تفرز الأجسام المضادة','TS: تثقب الغشاء بالبيرفورين فقط','NK: تنضج في التيموسية'],0,['صحيح.','خطأ: الأجسام المضادة من B.','خطأ: وظيفتها التثبيط.','خطأ: NK ليست تائية.'],'TH تفرز الإنترلوكينات.'),
Q(2,'الأعضاء الليمفاوية الأولية هي:',['نخاع العظام والتيموسية','الطحال واللوزتان','العقد وبقع باير','الطحال والعقد'],0,['صحيح: فيها إنتاج ونضج الخلايا.','خطأ: ثانوية.','خطأ: ثانوية.','خطأ: ثانوية.'],'الأولية = إنتاج ونضج.'),
Q(3,'علل: تعرف التيموسية بأنها مدرسة الخلايا التائية.',['لأن الخلايا التائية تنضج فيها بتأثير التيموسين','لأنها تنتج الدم','لأنها تخزن الحديد','لأنها تهضم'],0,['صحيح.','خطأ: ينتجه النخاع.','خطأ: ليست وظيفتها.','خطأ: ليست وظيفتها.'],'تنضج وتتميز.'),
Q(3,'علل: وجود الطحال في الجهاز المناعي.',['لاحتوائه بلعميات وخلايا ليمفاوية تزيل الغريب','لإنتاج الأجسام المضادة فقط','لإفراز الهرمونات','لهضم الطعام'],0,['صحيح.','خطأ: ليس الدور الوحيد، وتنتجها البلازمية.','خطأ: ليس غدة صماء.','خطأ: ليس هاضمًا.'],'يرشح الدم.'),
Q(3,'علل: تعد الخلايا الحبيبية خط دفاع سريع لكن قصير الأمد.',['لأنها تعيش ساعات إلى أيام فقط','لأنها لا تبتلع','لأنها ثابتة','لأنها لا توجد بالدم'],0,['صحيح.','خطأ: تبتلع.','خطأ: تتحرك.','خطأ: توجد في الدم.'],'عمرها قصير.'),
Q(4,'مريض أزيلت غدته التيموسية في الطفولة. أكثر ما يتأثر:',['نضج الخلايا التائية','إنتاج الصفائح','تكوين البلازما','الهضم'],0,['صحيح.','خطأ: لا علاقة.','خطأ: لا علاقة.','خطأ: لا علاقة.'],'التيموسين يمنح النضج.'),
Q(4,'بعد زرع عضو هوجم بخلايا تقتل خلايا العضو بثقب غشائها. الخلايا هي:',['التائية القاتلة وNK','البائية','المثبطة','الحمضة'],0,['صحيح.','خطأ: تنتج أجسامًا مضادة.','خطأ: تثبط ولا تقتل.','خطأ: ليس هذا دورها.'],'بيرفورين.')]});
})();


;
/* ===== bi_4b.js ===== */
(function(){const Q=BQ,U='b4',T='الفصل 4: المناعة في الكائنات الحية',O='';
BL(U,T,O,{t:'4-3 المواد المساعدة والأجسام المضادة',
long:['<b>الخلايا البلعمية الكبيرة:</b> تبتلع الممرض ثم تعرض أنتيجيناته على سطحها لتتعرف عليها الخلايا التائية المساعدة المناسبة، فتنشط وتحفز البائية على إنتاج الأجسام المضادة. الأنتيجين مركب (بروتين أو جليكوبروتين) على سطح الممرض يميزه عن أي كائن آخر.',
'<b>مواد كيميائية مساعدة:</b> الكيموكينات تجذب الخلايا البلعمية إلى موقع الميكروب. الإنترلوكينات رسائل بين خلايا الجهاز المناعي، فمثلًا تفرزها التائية المساعدة لتنشط البائية. المتممات بروتينات وإنزيمات تحلل أغلفة الميكروبات التي ارتبطت بها الأجسام المضادة فتسهل التهامها. الإنترفيرونات بروتينات تفرزها الخلايا المصابة بالفيروس، وتحذر الخلايا السليمة المجاورة فتنتج إنزيمات تثبط نسخ الحمض النووي الفيروسي فيمنع تكاثره.',
'<b>الأجسام المضادة (الجلوبيولينات المناعية Ig):</b> بروتينات تنتجها الخلايا البلازمية، شكلها Y، توجد في الدم والليمف. لها خمسة أنواع: IgG وIgA وIgE وIgD وIgM.',
'<b>تركيبها:</b> أربع سلاسل بروتينية، اثنتان طويلتان (ثقيلتان) واثنتان قصيرتان (خفيفتان)، ترتبط معًا برابطة كبريتيدية ثنائية. لكل جسم موقعان متماثلان لارتباط الأنتيجين. الجزء المتغير يحدد التخصص ويرتبط بالأنتيجين كالمفتاح في القفل، والجزء الثابت متشابه في كل الأنواع. التخصص ينتج من ترتيب الأحماض الأمينية في الجزء المتغير.',
'<b>طرق عمل الأجسام المضادة:</b> (1) التعادل: ترتبط بالغلاف الخارجي للفيروس فتمنعه من الالتصاق بالخلية ودخولها. (2) التلازن: جسم مثل IgM له مواقع كثيرة فيربط عدة ميكروبات معًا فيسهل التهامها. (3) الترسيب: ترتبط بأنتيجينات ذائبة فتتكون مركبات غير ذائبة تترسب فتلتهمها البلعميات. (4) التحلل: بتنشيط المتممات التي تحلل الغلاف. (5) إبطال مفعول السموم: ترتبط بالسم وتنشط المتممات فتبطل أثره.'],
sum:['أنتيجين: على الممرض. جسم مضاد: بروتين Y تنتجه البلازمية.','كيموكين يجذب، إنترلوكين يراسل، متممات تحلل، إنترفيرون يمنع تكاثر الفيروس.','الجزء المتغير = التخصص. الثابت = تركيب ثابت.','طرق: تعادل، تلازن، ترسيب، تحلل، إبطال سم.'],
q:[{q:'الجزء المتغير من الجسم المضاد يحدد:',o:['ارتباطه بأنتيجين معين','نوع الخلية البلازمية','عدد السلاسل','رابطة الكبريتيد'],a:0},{q:'الإنترفيرون يمنع الفيروس من:',o:['نسخ حمضه النووي','دخول الجسم','الحركة','التغذي'],a:0}],
ext:['<b>خطأ شائع:</b> الأجسام المضادة لا تدخل الخلية المصابة بالفيروس، لذلك تتولاها الخلايا التائية القاتلة.','<b>فكرة امتحان:</b> ارسم الجسم المضاد واكتب بياناته.','<b>فكرة امتحان:</b> قارن بين المتممات والإنترفيرونات.'],
qb:[
Q(1,'الأجسام المضادة بروتينات تسمى أيضًا:',['الجلوبيولينات المناعية','الإنترلوكينات','المتممات','الكيموكينات'],0,['صحيح.','خطأ: رسائل بين الخلايا.','خطأ: بروتينات تحلل الغلاف.','خطأ: تجذب البلعميات.'],'Ig.'),
Q(1,'عدد السلاسل البروتينية في الجسم المضاد:',['4','2','6','8'],0,['صحيح: 2 ثقيلة و2 خفيفة.','خطأ: عدد أقل.','خطأ: عدد أكبر.','خطأ: عدد أكبر.'],'4 سلاسل.'),
Q(1,'المادة التي تجذب الخلايا البلعمية إلى موقع الميكروب:',['الكيموكينات','الإنترفيرونات','المتممات','الأنتيجينات'],0,['صحيح.','خطأ: تحمي الخلايا من الفيروس.','خطأ: تحلل الغلاف.','خطأ: على سطح الممرض.'],'جذب كيميائي.'),
Q(1,'تنتج الأجسام المضادة الخلايا:',['البلازمية','الوحيدة','المثبطة','الحمضة'],0,['صحيح.','خطأ: الوحيدة تتحول إلى بلعميات.','خطأ: المثبطة توقف الاستجابة.','خطأ: الحمضة ليست خلايا ليمفاوية.'],'من تمايز B.'),
Q(2,'ما الذي يربط السلاسل بعضها ببعض في الجسم المضاد؟',['روابط كبريتيدية ثنائية','روابط أيونية','روابط هيدروجينية فقط','روابط جليكوسيدية'],0,['صحيح.','خطأ: الروابط الأيونية ليست التي تربط السلاسل.','خطأ: الهيدروجينية وحدها لا تكفي لتثبيت السلاسل.','خطأ: الجليكوسيدية تربط السكريات.'],'S-S.'),
Q(2,'تخصص الجسم المضاد يحدده:',['ترتيب الأحماض الأمينية في الجزء المتغير','الجزء الثابت','عدد الروابط الكبريتيدية','لون السلسلة'],0,['صحيح.','خطأ: الثابت واحد في الأنواع.','خطأ: لا يحدد التخصص.','خطأ: لا معنى له.'],'قفل ومفتاح.'),
Q(2,'ارتباط IgM بعدة ميكروبات وتجمعها يسمى:',['التلازن','الترسيب','التعادل','التحلل'],0,['صحيح.','خطأ: مع أنتيجين ذائب.','خطأ: مع غلاف الفيروس.','خطأ: بالمتممات.'],'تجمع الميكروبات.'),
Q(2,'تعمل المتممات على:',['تحليل أغلفة الميكروبات المرتبطة بالأجسام المضادة','نسخ الحمض النووي','نضج التائية','جذب البلعميات فقط'],0,['صحيح.','خطأ: النسخ ليس عمل المتممات.','خطأ: نضج التائية يتم بتأثير التيموسين.','خطأ: جذب البلعميات للكيموكينات، وللمتممات أدوار أخرى.'],'تحلل.'),
Q(3,'علل: تحمي الإنترفيرونات الخلايا المجاورة للخلية المصابة بالفيروس.',['لأنها تحفز إنتاج إنزيمات تثبط نسخ الحمض النووي الفيروسي','لأنها تقتل الفيروس مباشرة','لأنها تبتلعه','لأنها تسد الغشاء'],0,['صحيح.','خطأ: الإنترفيرون لا يقتل الفيروس مباشرة.','خطأ: الإنترفيرون لا يبتلع بل ينبه الخلايا.','خطأ: الإنترفيرون لا يسد غشاء الخلية.'],'غير متخصصة بفيروس معين.'),
Q(3,'علل: لا تستطيع الأجسام المضادة القضاء على الفيروس داخل الخلية.',['لأن جزيئاتها كبيرة فلا تعبر الغشاء','لأنها لا ترتبط بالفيروس','لأنها تحلل الخلية','لأنها تنشط الفيروس'],0,['صحيح.','خطأ: ترتبط به خارج الخلية.','خطأ: لا تفعل.','خطأ: العكس.'],'تتولاه التائية القاتلة.'),
Q(3,'علل: تعادل الأجسام المضادة الفيروس.',['ترتبط بغلافه فتمنع التصاقه بالخلية','تبتلعه','تثقب غشاءه','تنسخ حمضه'],0,['صحيح.','خطأ: البلعميات تبتلع.','خطأ: هذا للبيرفورين.','خطأ: لا تنسخ.'],'منع الالتصاق.'),
Q(4,'سم بكتيري دخل الدم. أي آلية تبطل مفعوله؟',['ارتباط الجسم المضاد بالسم وتنشيط المتممات','الإنترفيرون','التلازن','النمو'],0,['صحيح.','خطأ: الإنترفيرون يعمل ضد الفيروسات.','خطأ: التلازن يجمع الميكروبات لا يبطل السم.','خطأ: النمو ليس آلية مناعية.'],'إبطال مفعول السموم.'),
Q(4,'خلية مصابة بفيروس أنتجت إنترفيرونًا. ما أثره على الخلية السليمة المجاورة؟',['تنتج إنزيمات تثبط نسخ حمض الفيروس إن دخلها','تموت','تنقسم','تفرز أجسامًا مضادة'],0,['صحيح.','خطأ: الخلية السليمة تتحصن بالإنزيمات ولا تموت.','خطأ: الإنترفيرون لا ينشط انقسام الخلية.','خطأ: الخلية السليمة لا تفرز أجسامًا مضادة.'],'تحذير.')]});
BL(U,T,O,{t:'4-4 آلية عمل الجهاز المناعي: الطبيعية والمكتسبة',
long:['<b>أولًا: المناعة الطبيعية (غير المتخصصة):</b> وسائل دفاعية سريعة وفعالة لا تتخصص ضد ميكروب بعينه. تمر بخطي دفاع.',
'<b>خط الدفاع الأول:</b> حواجز تمنع الدخول: الجلد (طبقة قرنية صلبة، وعرق ملح يضر بمعظم الميكروبات)، الصملاخ في الأذن، الدموع (فيها مواد محللة للميكروبات)، المخاط في الممرات التنفسية (يلتقط الميكروبات والأجسام الغريبة وتدفعها الأهداب إلى الخارج)، اللعاب (مواد قاتلة وإنزيمات مذيبة)، حمض الهيدروكلوريك في المعدة.',
'<b>خط الدفاع الثاني:</b> إذا اخترق الممرض الخط الأول (مثلًا بجرح قطعي). عمليات داخلية غير متخصصة تحاصر الميكروب وتمنع انتشاره، أهمها <b>الاستجابة الالتهابية</b>: الخلايا الصارية والقاعدية تفرز الهيستامين، فتتمدد الأوعية وتزداد نفاذيتها فيتسرب البلازما فيحدث تورم واحمرار وألم، وتصل خلايا الدم المتعادلة والبلعميات الكبيرة والقاتلة الطبيعية لتبتلع الميكروبات وتقتلها.',
'<b>ثانيًا: المناعة المكتسبة (خط الدفاع الثالث):</b> إذا فشل الخطان السابقان تستجيب الخلايا الليمفاوية بوسائل متخصصة. تسمى الاستجابة المناعية. وهي على آليتين متداخلتين: خلطية وخلوية.'],
sum:['طبيعية: غير متخصصة، سريعة.','خط أول: جلد، صملاخ، دموع، مخاط، لعاب، HCl.','خط ثان: التهاب (هيستامين، تمدد أوعية، تورم، بلعمة).','ثالث: مكتسبة متخصصة بالليمفاوية.'],
q:[{q:'يفرز الهيستامين:',o:['الخلايا الصارية','الأجسام المضادة','البلازمية','الإنترلوكينات'],a:0},{q:'حمض HCl المعدة ضمن:',o:['خط الدفاع الأول','الثاني','الثالث','المكتسبة'],a:0}],
ext:['<b>خطأ شائع:</b> الالتهاب استجابة غير متخصصة وليس مكتسبة.','<b>فكرة امتحان:</b> وضح بالرسم خطوات الاستجابة الالتهابية.'],
qb:[
Q(1,'الدموع من وسائل:',['خط الدفاع الأول','الثاني','الثالث','المكتسبة'],0,['صحيح.','خطأ: الثاني داخلي بعد الاختراق.','خطأ: ليمفاوي متخصص.','خطأ: غير متخصصة.'],'تحوي مواد محللة.'),
Q(1,'مادة تزيد نفاذية الأوعية في الالتهاب:',['الهيستامين','الإنترفيرون','الصملاخ','HCl'],0,['صحيح.','خطأ: مضاد للفيروس.','خطأ: في الأذن.','خطأ: في المعدة.'],'يسبب تورمًا.'),
Q(1,'المناعة الطبيعية:',['غير متخصصة','متخصصة لميكروب واحد','تعتمد على الذاكرة','لا تعمل عند الولادة'],0,['صحيح.','خطأ: هذه المكتسبة.','خطأ: هذه المكتسبة.','خطأ: موروثة وتعمل من البداية.'],'عامة.'),
Q(1,'يقتل اللعاب الميكروبات بسبب:',['مواد قاتلة وإنزيمات مذيبة','الأجسام المضادة فقط','الهيستامين','التيموسين'],0,['صحيح.','خطأ: الأجسام المضادة ليست الوسيلة الأساسية في اللعاب.','خطأ: الهيستامين يفرز في الالتهاب.','خطأ: التيموسين هرمون الغدة التيموسية.'],'خط أول.'),
Q(2,'دور الأهداب في الممرات التنفسية:',['دفع المخاط المحمل بالميكروبات إلى الخارج','إنتاج المخاط','قتل الميكروب بالبلعمة','إفراز الأجسام المضادة'],0,['صحيح.','خطأ: المخاط تنتجه خلايا الغدد لا الأهداب.','خطأ: الأهداب ليست خلايا بلعمية.','خطأ: الأهداب لا تفرز أجسامًا مضادة.'],'تحرك المخاط.'),
Q(2,'الجلد يقاوم الميكروبات لأن:',['طبقته القرنية صلبة وعرقه مالح','فيه أجسام مضادة فقط','فيه هيستامين دائمًا','فيه خلايا تائية فقط'],0,['صحيح.','خطأ: الأجسام المضادة ليست دفاع الجلد الأساسي.','خطأ: الهيستامين يفرز بعد الجرح لا دائمًا.','خطأ: الخلايا التائية ليست آلية الجلد الأولى.'],'حاجز.'),
Q(2,'أي مما يأتي يحدث في الاستجابة الالتهابية؟',['اتساع الأوعية ووصول المتعادلة','تنضج التائية','تتكون الذاكرة','ينتج التيموسين'],0,['صحيح.','خطأ: نضج التائية يحدث في التيموسية.','خطأ: تكوين الذاكرة يحدث في المناعة المكتسبة.','خطأ: إنتاج التيموسين ليس جزءًا من الالتهاب.'],'التهاب.'),
Q(2,'الخلايا التي تعمل في خط الدفاع الثاني مع المتعادلة:',['البلعميات الكبيرة والقاتلة الطبيعية','التائية المثبطة','البلازمية','الذاكرة'],0,['صحيح.','خطأ: مكتسبة.','خطأ: مكتسبة.','خطأ: مكتسبة.'],'غير متخصصة.'),
Q(3,'علل: يحمر مكان الجرح ويتورم.',['لتمدد الأوعية وتسرب البلازما بتأثير الهيستامين','لنقص الدم','لموت الخلايا التائية','لزيادة الجلد'],0,['صحيح.','خطأ: نقص الدم لا يسبب احمرار الجرح بل يزداد الدم.','خطأ: الخلايا التائية لا علاقة لها بالاحمرار.','خطأ: زيادة الجلد لا تفسر التورم.'],'يصل الدم بسرعة.'),
Q(3,'علل: يعد المخاط خط دفاع أول.',['لأنه يلتقط الميكروبات ويطردها بالأهداب','لأنه يقتلها بالأجسام المضادة','لأنه يهضمها','لأنه ينشط الذاكرة'],0,['صحيح.','خطأ: المخاط لا يحتوي الأجسام المضادة كدفاع أول.','خطأ: المخاط لا يهضم الميكروبات.','خطأ: المخاط لا ينشط الذاكرة.'],'يمنع الدخول.'),
Q(3,'علل: يحتاج الجسم إلى الاستجابة الالتهابية.',['لمحاصرة الميكروب ومنع انتشاره وجلب خلايا الدم البيضاء','لإنتاج هرمونات','لهضم الطعام','لنقل الأكسجين'],0,['صحيح.','خطأ: الهرمونات ليست وظيفة الالتهاب.','خطأ: الهضم ليس وظيفة الالتهاب.','خطأ: نقل الأكسجين ليس وظيفته.'],'غير متخصصة.'),
Q(4,'شخص جرح قدمه فتورمت. من الخلايا التي وصلت أولًا؟',['المتعادلة والبلعميات','الذاكرة','البلازمية فقط','التائية المثبطة'],0,['صحيح.','خطأ: تتكون بعد التعرض.','خطأ: تحتاج وقتًا.','خطأ: عند الانتهاء.'],'خط ثان.'),
Q(4,'عدوى لم يوقفها الجلد ولا الالتهاب. ما الخط الذي سيعمل؟',['المناعة المكتسبة','الأهداب','HCl','الصملاخ'],0,['صحيح.','خطأ: خط أول.','خطأ: خط أول.','خطأ: خط أول.'],'ثالث.')]});
BL(U,T,O,{t:'4-5 المناعة المكتسبة: الخلطية والخلوية والذاكرة',
long:['<b>المناعة الخلطية (بالأجسام المضادة):</b> تدافع عن سوائل الجسم ضد الأنتيجينات (بكتيريا، فيروسات، سموم). خطواتها: (1) عند دخول ممرض يحمل أنتيجينًا، تتعرف عليه خلية بائية متخصصة لها مستقبل يناسبه، فتلتصق به وتدخله وتفككه وتربط أنتيجيناته ببروتين MHC ثم تعرض المركب على سطحها.',
'(2) في الوقت نفسه تبتلع الخلية البلعمية الكبيرة الممرض وتفككه بإنزيمات الليسوسوم وتربط الأنتيجين بـ MHC وتعرضه على سطحها.',
'(3) تتعرف الخلية التائية المساعدة على المركب (لا تتعرف على الأنتيجين إلا بعد معالجته وعرضه مع MHC)، فتنشط وتطلق الإنترلوكينات التي تنشط البائية.',
'(4) تنقسم البائية وتتضاعف وتتمايز إلى خلايا ذاكرة وإلى خلايا بلازمية تنتج كميات كبيرة من الأجسام المضادة. تبقى الذاكرة سنوات طويلة (20-30 سنة).',
'(5) تصل الأجسام المضادة إلى الأنتيجينات على الممرض فتجذب البلعميات لالتهامه، وقد يستمر ذلك أيامًا أو أسابيع.',
'<b>المناعة الخلوية (بالخلايا الوسيطة):</b> تقوم بها الخلايا التائية، وتفيد ضد الخلايا المصابة بالفيروس والخلايا السرطانية والأعضاء المزروعة، لأن الأجسام المضادة لا تدخل الخلايا. تعرض البلعمية الأنتيجين مع MHC، فترتبط به التائية المساعدة وتنشط وتتكاثر وتفرز الإنترلوكينات والسيتوكينات التي تجذب البلعميات وتنشط التائية القاتلة وNK وكذلك البائية. تتعرف التائية القاتلة على الخلية المصابة، وتثقب غشاءها بالبيرفورين وتفرز سمومًا تنشط جينات في نواتها فتتحطم النواة وتموت الخلية.',
'<b>تثبيط الاستجابة:</b> بعد زوال الأنتيجين ترتبط التائية المثبطة بالبلازمية والمساعدة والسامة فتفرز الليمفوكينات التي تثبط الاستجابة، فتتوقف البائية عن إنتاج الأجسام المضادة وتموت أغلب الخلايا المنشطة، ويبقى بعضها في الأعضاء الليمفاوية.',
'<b>مرحلتا المناعة المكتسبة:</b> الاستجابة الأولية عند أول لقاء، تستغرق 5-10 أيام حتى تبلغ ذروتها لأن الخلايا تحتاج وقتًا لتتضاعف، وفيها قد تظهر الأعراض. الاستجابة الثانوية عند اللقاء الثاني بنفس الممرض: سريعة جدًا فيقضى عليه غالبًا قبل ظهور الأعراض، بفضل خلايا الذاكرة (البائية والتائية) التي تعيش سنوات، وعددها أكبر فتتعرف سريعًا وتنقسم وتنتج بلازمية كثيرة.'],
sum:['خلطية: بلعمية، TH، B، بلازمية (أجسام مضادة)، ذاكرة.','خلوية: TH، TC، NK، بيرفورين، ضد المصابة والسرطانية والمزروعة.','TS تثبط بعد زوال الأنتيجين.','أولية 5-10 أيام، ثانوية سريعة بالذاكرة.'],
q:[{q:'المناعة المسؤولة عن رفض عضو مزروع:',o:['الخلوية','الخلطية','الطبيعية','الأولية فقط'],a:0},{q:'تبقى الخلايا المسؤولة عن الاستجابة الثانوية هي:',o:['الذاكرة','المتعادلة','الصارية','الحمضة'],a:0}],
ext:['<b>خطأ شائع:</b> الاستجابة الثانوية أسرع لأن الذاكرة أكثر عددًا وليس لأن الجسم يصنع أجسامًا مختلفة.','<b>فكرة امتحان:</b> قارن بين المناعة الخلطية والخلوية، وبين الاستجابة الأولية والثانوية.','<b>فكرة امتحان:</b> ماذا يحدث عند نقص التيموسين؟'],
qb:[
Q(1,'الخلايا التي تتحول إليها B لتنتج الأجسام المضادة:',['البلازمية','الوحيدة','القاتلة الطبيعية','الصارية'],0,['صحيح.','خطأ: الوحيدة تتحول إلى بلعميات.','خطأ: القاتلة الطبيعية ليست من B.','خطأ: الصارية خلايا حبيبية.'],'بلازمية.'),
Q(1,'تتعرف التائية المساعدة على الأنتيجين مرتبطًا بـ:',['MHC','الهيستامين','الإنترفيرون','المخاط'],0,['صحيح.','خطأ: الهيستامين ليس مستقبلًا للتائية المساعدة.','خطأ: الإنترفيرون بروتين مضاد للفيروس.','خطأ: المخاط لا يرتبط بالتعرف على الأنتيجين.'],'عرض الأنتيجين.'),
Q(1,'مدة الاستجابة الأولية للوصول إلى الذروة:',['5-10 أيام','دقائق','ساعة','سنة'],0,['صحيح.','خطأ: الخلايا تحتاج وقتًا لتتضاعف.','خطأ: قصيرة جدًا.','خطأ: طويلة جدًا.'],'تحتاج تضاعفًا.'),
Q(1,'المناعة التي تعتمد على الأجسام المضادة:',['الخلطية','الخلوية','التركيبية','الالتهابية'],0,['صحيح.','خطأ: تعتمد على التائية.','خطأ: في النبات.','خطأ: غير متخصصة.'],'تدور في سوائل الجسم.'),
Q(2,'تفرز التائية المساعدة المنشطة:',['الإنترلوكينات والسيتوكينات','الأجسام المضادة','البيرفورين فقط','الهيستامين'],0,['صحيح.','خطأ: وظيفة البلازمية.','خطأ: وظيفة السامة وNK.','خطأ: الصارية.'],'تنشط بقية الخلايا.'),
Q(2,'كيف تقتل التائية القاتلة الخلية المصابة؟',['بالبيرفورين وسموم تنشط جينات تفتت النواة','بالأجسام المضادة','بالتلازن','بالترسيب'],0,['صحيح.','خطأ: لا تنتجها.','خطأ: عمل الأجسام المضادة.','خطأ: عمل الأجسام المضادة.'],'ثقب الغشاء.'),
Q(2,'تثبط الاستجابة المناعية بعد زوال الممرض خلايا:',['التائية المثبطة','المساعدة','القاتلة','الذاكرة'],0,['صحيح: بالليمفوكينات.','خطأ: تنشط.','خطأ: تقتل.','خطأ: تحتفظ بالذاكرة.'],'حتى لا تستمر.'),
Q(2,'سبب سرعة الاستجابة الثانوية:',['عدد خلايا الذاكرة كبير وتتعرف سريعًا','لأن الممرض أضعف','لأن الجلد أقوى','لأن الهيستامين أكثر'],0,['صحيح.','خطأ: الممرض ليس أضعف في الإصابة الثانية.','خطأ: قوة الجلد لا تفسر الاستجابة الثانوية.','خطأ: زيادة الهيستامين ليست السبب.'],'ذاكرة.'),
Q(3,'علل: لا تتعرف التائية المساعدة على الأنتيجين مباشرة.',['لأنها تحتاج عرضه مع MHC على سطح بلعمية','لأنها بلا مستقبلات','لأنها ميتة','لأنها داخل الخلية'],0,['صحيح.','خطأ: لها مستقبلات.','خطأ: حية.','خطأ: غشائية.'],'معالجة وعرض.'),
Q(3,'علل: تحتاج الخلايا المصابة بالفيروس إلى المناعة الخلوية.',['لأن الأجسام المضادة لا تعبر غشاء الخلية','لأنها بلا غشاء','لأن الفيروس خارجها','لأن البلعمية لا تعمل'],0,['صحيح.','خطأ: الخلية المصابة لها غشاء والمشكلة أن الأجسام المضادة لا تعبره.','خطأ: الفيروس يتكاثر داخل الخلية لا خارجها.','خطأ: البلعمية تعمل لكن لا تصل للفيروس داخل الخلية.'],'تتولاها التائية.'),
Q(3,'علل: لا تظهر أعراض المرض غالبًا عند الإصابة الثانية.',['لأن الاستجابة الثانوية تقضي على الممرض مبكرًا','لأن الممرض لا يدخل','لأن الجلد يمنع','لأن الذاكرة تموت'],0,['صحيح.','خطأ: الممرض يدخل لكنه يقضى عليه مبكرًا.','خطأ: الجلد ليس هو سبب غياب الأعراض.','خطأ: خلايا الذاكرة تعيش طويلًا.'],'سريعة.'),
Q(4,'طفل أصيب بالحصبة مرة، ثم تعرض لنفس الفيروس بعد سنوات ولم يمرض. الخلايا الأهم هنا:',['الذاكرة البائية والتائية','الحمضة','الصارية','المتعادلة'],0,['صحيح.','خطأ: الحمضة ليس لها ذاكرة مناعية.','خطأ: الصارية ليس لها ذاكرة مناعية.','خطأ: المتعادلة ليس لها ذاكرة مناعية.'],'مناعة طويلة.'),
Q(4,'شخص نقص عنده التيموسين. أكثر ما يتأثر:',['المناعتان الخلوية وجزء من الخلطية لقلة التائية','الخط الأول','الجلد','الدموع'],0,['صحيح.','خطأ: الخط الأول لا يرتبط بالتيموسين.','خطأ: الجلد لا يرتبط بالتيموسين.','خطأ: الدموع لا ترتبط بالتيموسين.'],'التائية تنشط B.')]});
BFIX(SUBJ_BI.units[SUBJ_BI.units.length-1]);
})();


;
/* ===== bi_5a.js ===== */
(function(){const Q=BQ,U='b5',T='الفصل 5: الحمض النووي DNA والمعلومات الوراثية',O='الأدلة على أن DNA مادة وراثية، تركيب DNA ونموذج واطسون وكريك، تضاعف DNA، إصلاح العيوب، DNA في بدائيات وحقيقيات النواة، المحتوى الجيني، الطفرات وأنواعها ومنشؤها';
BL(U,T,O,{t:'5-1 الأدلة على أن DNA هو المادة الوراثية',
long:['<b>المشكلة:</b> أثناء الانقسام تنفصل الصبغيات فتحصل كل خلية ناتجة على العدد نفسه، فالصبغيات تحمل المعلومات الوراثية. لكن الصبغي يتكون من DNA وبروتين. أيهما الناقل؟ البروتينات متنوعة (20 حمضًا أمينيًا ترتب بطرق لا حصر لها) بينما DNA من أربعة نيوكليوتيدات فقط، فظن العلماء أولًا أن البروتين هو الوراثي. في الأربعينيات ثبت أن DNA هو الناقل، فنشأت البيولوجيا الجزيئية.',
'<b>(1) التحول البكتيري (جريفث 1928):</b> استخدم سلالتين من بكتيريا الالتهاب الرئوي: سلالة S مميتة وسلالة R غير مميتة. حقن الفئران بـ R فعاشت، وبـ S فماتت، وبـ S المقتولة حراريًا فعاشت. وعند حقن S المقتولة حراريًا مع R الحية ماتت بعض الفئران ووجدت فيها بكتيريا S حية. استنتج أن مادة وراثية انتقلت من S الميتة إلى R فحولتها إلى مميتة، وسمى ذلك التحول البكتيري.',
'<b>التجربة الحاسمة (آفري وزملاؤه):</b> عزلوا مادة التحول فوجدوها DNA. وعندما عوملت بإنزيم دي أوكسي ريبونيوكليز الذي يحلل DNA فقط توقف التحول، أما إنزيمات تحلل البروتين وRNA فلم توقفه. فثبت أن DNA هو المادة الوراثية. اعترض البعض بأن البروتين الملوث هو السبب، فجاءت التجربة الحاسمة لتزيل الشك.',
'<b>(2) لاقمات البكتيريا (هيرشي وتشيس):</b> الفاج فيروس يتكون من DNA وغلاف بروتيني. بعد نحو 32 دقيقة من التصاقه ببكتيريا تنفجر الخلية. رقّم الباحثان DNA بالفوسفور المشع (الفوسفور في DNA فقط) والبروتين بالكبريت المشع (الكبريت في البروتين فقط)، وتركا الفاج يهاجم البكتيريا. وجدا الفوسفور المشع داخل البكتيريا والكبريت المشع بقي خارجها. إذن DNA وحده هو الذي دخل وأمر بتصنيع فاجات جديدة.',
'<b>(3) كمية DNA في الخلايا:</b> كمية DNA متساوية في الخلايا الجسدية للكائن الواحد بينما كمية البروتين تختلف بين أنواع الخلايا. وفي الأمشاج كمية DNA نصف ما في الجسدية، وهذا منطقي لأن الفرد الجديد ينشأ من اتحاد مشيجين فيجب أن يحمل كل منهما نصف المعلومات. أما البروتين فيهدم ويبنى باستمرار بينما DNA ثابت.',
'<b>تنبيه:</b> بعض الفيروسات مادتها الوراثية RNA، لذلك ليست كل الجينات DNA.'],
sum:['جريفث: التحول من S الميتة إلى R. آفري: المادة DNA (بإنزيم DNase).','هيرشي وتشيس: P المشع دخل، S المشع لم يدخل.','DNA ثابت في الجسدية وينصف في الأمشاج.','بعض الفيروسات مادتها RNA.'],
q:[{q:'في تجربة هيرشي وتشيس رقم DNA الفاج بـ:',o:['الفوسفور المشع','الكبريت المشع','الكربون','النيتروجين فقط'],a:0},{q:'سلالة البكتيريا المميتة هي:',o:['S','R','كلتاهما','لا واحدة'],a:0}],
ext:['<b>خطأ شائع:</b> في تجربة جريفث لم تكن المادة المنقولة معروفة، آفري هو من عرفها DNA.','<b>فكرة امتحان:</b> وضح تجربة جريفث بالرسم مع نتائج المجموعات الأربع.','<b>فكرة امتحان:</b> علل: DNA ثابت الكمية في الخلايا الجسدية.'],
qb:[
Q(1,'العالم الذي أجرى تجربته على الفئران بسلالتي البكتيريا:',['جريفث','هيرشي','فرانكلين','كريك'],0,['صحيح.','خطأ: هيرشي وتشيس استخدما الفاج.','خطأ: فرانكلين صورت DNA بالأشعة السينية.','خطأ: كريك وضع نموذج اللولب مع واطسون.'],'1928.'),
Q(1,'يتكون الفاج من:',['DNA وغلاف بروتيني','RNA فقط','بروتين فقط','دهون وسكريات'],0,['صحيح.','خطأ: الفاج يحتوي DNA ولا يتكون من RNA فقط، فـ RNA في فيروسات أخرى.','خطأ: غلافه بروتيني لكن بداخله DNA، فليس بروتينًا فقط.','خطأ: الدهون والسكريات ليست من مكوناته الأساسية.'],'الأساس لتجربة هيرشي.'),
Q(1,'الفوسفور يدخل في تركيب:',['DNA','البروتين فقط','الأحماض الأمينية','الإنزيمات فقط'],0,['صحيح: في مجموعة الفوسفات.','خطأ: الفوسفور ليس في الأحماض الأمينية القياسية.','خطأ: لا يحتوي فوسفورًا في الأغلب.','خطأ: الإنزيمات بروتينات.'],'لذلك رقم به DNA.'),
Q(1,'عدد الأحماض الأمينية في البروتينات:',['20','4','10','64'],0,['صحيح.','خطأ: 4 هو عدد أنواع النيوكليوتيدات في DNA.','خطأ: 10 أقل من العدد الحقيقي للأحماض الأمينية القياسية وهو 20.','خطأ: 64 عدد الشفرات الثلاثية الممكنة وليس عدد الأحماض.'],'تنوع البروتينات.'),
Q(2,'استنتج جريفث من حقن S المقتولة مع R الحية:',['انتقال مادة وراثية من S إلى R','البروتين وراثي','R تقتل S','الحرارة تحول R'],0,['صحيح.','خطأ: لم يعرف المادة.','خطأ: ماتت الفئران بسبب S الجديدة.','خطأ: الحرارة قتلت S.'],'تحول بكتيري.'),
Q(2,'ما الذي أثبت أن DNA هو مادة التحول؟',['توقف التحول عند معاملتها بإنزيم يحلل DNA','حقنها في الفئران','تسخينها','تلوينها'],0,['صحيح.','خطأ: حقن المادة في الفئران هو تجربة جريفث ولا يعين المادة الفعالة.','خطأ: التسخين قتل S في تجربة جريفث ولا يحدد DNA.','خطأ: التلوين لا يحدد المادة المسؤولة عن التحول.'],'DNase.'),
Q(2,'وجد الكبريت المشع في تجربة هيرشي وتشيس:',['خارج البكتيريا','داخلها','في DNA','في النواة'],0,['صحيح: البروتين لم يدخل.','خطأ: لو دخل لكان البروتين وراثيًا.','خطأ: الكبريت ليس في DNA.','خطأ: للبكتيريا لا نواة حقيقية.'],'بروتين الغلاف بقي.'),
Q(2,'كمية DNA في المشيج مقارنة بالخلية الجسدية:',['النصف','المثلين','الثلث','مثلها'],0,['صحيح.','خطأ: المثلان هما للخلية بعد التضاعف، وليس للمشيج.','خطأ: الثلث لا يتفق مع الاختزال الذي ينصف العدد.','خطأ: مثلها هي كمية الخلية الجسدية لا المشيج.'],'اتحاد مشيجين يعيد الكمية.'),
Q(3,'علل: ظن العلماء أول الأمر أن البروتين هو المادة الوراثية.',['لتنوع البروتينات الكبير مقابل أربع نيوكليوتيدات في DNA','لأن DNA لا يوجد في النواة','لأن البروتين ثابت','لأن DNA غير موجود'],0,['صحيح.','خطأ: يوجد في النواة.','خطأ: يهدم ويبنى.','خطأ: موجود.'],'ظنوا التنوع يحتاج بروتينًا.'),
Q(3,'علل: تعد كمية DNA دليلًا على أنه المادة الوراثية.',['لأنها ثابتة في الخلايا الجسدية للكائن وتنصف في الأمشاج','لأنها تتغير يوميًا','لأنها أكثر من البروتين','لأنها في السيتوبلازم'],0,['صحيح.','خطأ: ثابت.','خطأ: لا تعتمد على الكثرة.','خطأ: في النواة.'],'البروتين يتغير.'),
Q(3,'علل: لا يمكن القول إن كل الجينات DNA.',['لأن مادة بعض الفيروسات الوراثية RNA','لأن DNA غير وراثي','لأن RNA موجود في كل الخلايا','لأن البروتين يحمل الجينات'],0,['صحيح.','خطأ: تناقض.','خطأ: وجوده لا يعني أنه وراثي.','خطأ: لم يثبت ذلك.'],'استثناء.'),
Q(4,'عومل DNA المنقول من S بإنزيم يحلل البروتين فقط، ثم أضيف إلى R. المتوقع:',['يستمر التحول','يتوقف التحول','تموت R','تتحول S إلى R'],0,['صحيح: DNA سليم.','خطأ: المادة الفعالة لم تتأثر.','خطأ: ليس هذا الأثر.','خطأ: العكس.'],'DNA هو الفعال.'),
Q(4,'لو رقم الباحثان البروتين بالفوسفور بدلًا من الكبريت، ماذا يستنتجان خطأً؟',['لن يفرقا بين الداخل والخارج بدقة','سيثبتان الوراثة بالبروتين','سيريان الفاج ينقسم','لن يحدث شيء'],0,['صحيح: الفوسفور في DNA، فسيختلط.','خطأ: النتيجة غير موثوقة وليست إثباتًا.','خطأ: ليس انقسامًا.','خطأ: التجربة تفقد دقتها.'],'اختيار العناصر مهم.')]});
BL(U,T,O,{t:'5-2 تركيب DNA',
long:['<b>النيوكليوتيدة:</b> ثلاثة مكونات: سكر خماسي ديأوكسي ريبوز، ومجموعة فوسفات مرتبطة بالكربون رقم 5 للسكر، وقاعدة نيتروجينية مرتبطة بالكربون رقم 1.',
'<b>القواعد:</b> بيريميدين (حلقة واحدة): ثايمين T وسيتوزين C. بيورين (حلقتان): أدينين A وجوانين G.',
'<b>الشريط الواحد:</b> ترتبط النيوكليوتيدات بروابط تساهمية بين فوسفات الكربون 5 في نيوكليوتيدة وكربون 3 في التي تليها، فيتكون هيكل سكر وفوسفات غير متماثل: طرف 5 فيه فوسفات حر، وطرف 3 فيه مجموعة OH حرة. تبرز القواعد من جانب واحد.',
'<b>قاعدة تشارجاف:</b> عدد الأدينين = عدد الثايمين، وعدد الجوانين = عدد السيتوزين (A=T، G=C).',
'<b>فرانكلين:</b> بتصوير بلورات DNA بالأشعة السينية دلت الصور على أنه لولب منتظم، قواعده متعامدة على طول الخيط وهيكل السكر والفوسفات في الخارج والقواعد في الداخل، وأن قطره يدل على أكثر من شريط.',
'<b>نموذج واطسون وكريك:</b> شريطان يلتفان حول بعضهما كسلم خشبي ملتوي: هيكل السكر والفوسفات جانبا السلم، والقواعد درجاته. ترتبط A مع T برابطتين هيدروجينيتين، وG مع C بثلاث روابط. كل زوج من حلقة واحدة وحلقتين فعرض السلم ثابت. الشريطان متعاكسان في الاتجاه (5 إلى 3 وعكسه) ليتكون الارتباط الهيدروجيني السليم. كل لفة كاملة فيها عشر نيوكليوتيدات. ولأنه شريطان يسمى اللولب المزدوج.'],
sum:['نيوكليوتيدة: ديأوكسي ريبوز + فوسفات + قاعدة.','A=T برابطتين، G≡C بثلاث.','بيورين (A,G) حلقتان، بيريميدين (T,C) حلقة.','شريطان متعاكسان، 10 نيوكليوتيدات لكل لفة.'],
q:[{q:'عدد الروابط الهيدروجينية بين G وC:',o:['3','2','1','4'],a:0},{q:'القاعدة البيريميدينية:',o:['ثايمين','أدينين','جوانين','كلها'],a:0}],
ext:['<b>خطأ شائع:</b> الارتباط بين السكر والفوسفات في الشريط الواحد تساهمي، وبين الشريطين هيدروجيني.','<b>فكرة امتحان:</b> إذا كان A في DNA 30% فما نسبة G؟ (20%).','<b>فكرة امتحان:</b> ارسم نيوكليوتيدة وأكتب مكوناتها.'],
qb:[
Q(1,'السكر في DNA:',['ديأوكسي ريبوز','ريبوز','جلوكوز','فركتوز'],0,['صحيح.','خطأ: الريبوز سكر RNA.','خطأ: الجلوكوز سكر سداسي وليس في النيوكليوتيدة.','خطأ: الفركتوز سكر سداسي وليس في النيوكليوتيدة.'],'خماسي.'),
Q(1,'القاعدة التي ترتبط بالأدينين:',['ثايمين','سيتوزين','جوانين','أدينين'],0,['صحيح.','خطأ: ترتبط بالجوانين.','خطأ: بيورين مثله ولا يناسب عرض السلم.','خطأ: لا يرتبط بمثله.'],'A=T.'),
Q(1,'القواعد البيورينية:',['A وG','T وC','A وT','C وG'],0,['صحيح: حلقتان.','خطأ: بيريميدين.','خطأ: تجمع بيورين مع بيريميدين.','خطأ: تجمع بيريميدين مع بيورين.'],'حلقتان.'),
Q(1,'من وضع نموذج اللولب المزدوج؟',['واطسون وكريك','جريفث','آفري','هيرشي'],0,['صحيح.','خطأ: التحول البكتيري.','خطأ: عزل مادة التحول.','خطأ: الفاج.'],'1953.'),
Q(2,'عدد النيوكليوتيدات في اللفة الواحدة من اللولب:',['10','5','20','3'],0,['صحيح.','خطأ: عدد أقل من الحقيقي.','خطأ: هذا للّفتين.','خطأ: ثلاث للشفرة وليست للّفة.'],'عشر.'),
Q(2,'الارتباط بين نيوكليوتيدتين متتاليتين في الشريط يكون بين:',['فوسفات الكربون 5 وكربون 3','قاعدتين','فوسفاتين','سكرين مباشرة'],0,['صحيح.','خطأ: القواعد بين الشريطين.','خطأ: لا ترتبط ببعض.','خطأ: عبر الفوسفات.'],'تساهمي.'),
Q(2,'دليل فرانكلين على الشكل الفراغي استمد من:',['حيود الأشعة السينية','المجهر الضوئي','الانقسام','الكروماتوغرافيا'],0,['صحيح.','خطأ: لا يظهر الجزيء.','خطأ: ليس تجربتها.','خطأ: ليس تجربتها.'],'بلورات DNA.'),
Q(2,'إذا كانت نسبة A في DNA 20% فنسبة C:',['30%','20%','40%','60%'],0,['صحيح: T=20 فيبقى 60 يقسم G وC.','خطأ: 20% هي نسبة T لأنها تقابل A.','خطأ: 40% هي مجموع A وT وليس C.','خطأ: 60% هي مجموع G وC معًا ولكل منهما نصفها.'],'A+T=40.'),
Q(3,'علل: عرض اللولب المزدوج ثابت.',['لأن كل درجة من بيورين وبيريميدين','لأن القواعد كلها واحدة الحلقة','لأن الروابط ثلاثية دائمًا','لأن الفوسفات ثابت'],0,['صحيح.','خطأ: منها حلقتان.','خطأ: الثنائية للـ A-T.','خطأ: ليس تفسير العرض.'],'حلقة + حلقتان.'),
Q(3,'علل: يلزم أن يكون الشريطان متعاكسين.',['ليتكون الارتباط الهيدروجيني السليم بين القواعد','لتزداد الروابط','لتقل النيوكليوتيدات','لينقسم DNA'],0,['صحيح.','خطأ: عددها ثابت.','خطأ: لا علاقة.','خطأ: ليس سببًا.'],'5-3 وعكسه.'),
Q(3,'علل: الرابطة بين G وC أقوى من A وT.',['لأنها ثلاث روابط هيدروجينية','لأنها تساهمية','لأن G أكبر من A','لأن C فوسفات'],0,['صحيح.','خطأ: كلاهما هيدروجيني.','خطأ: ليس التفسير.','خطأ: C قاعدة.'],'3 مقابل 2.'),
Q(4,'عينة DNA فيها 1000 نيوكليوتيدة و300 منها G. عدد T:',['200','300','400','100'],0,['صحيح: C=300، فيبقى 400 يقسم A وT.','خطأ: 300 هو عدد G نفسه، و C يساويه وليس T.','خطأ: 400 هو مجموع A وT معًا وليس T وحدها.','خطأ: 100 لا يوافق قسمة 400 بين A وT بالتساوي.'],'A=T=200.'),
Q(4,'تتابع شريط 5-AATCC-3. تتابع الشريط المكمل:',['3-TTAGG-5','5-TTAGG-3','3-AATCC-5','3-GGATT-5'],0,['صحيح.','خطأ: الاتجاه معكوس.','خطأ: نفس التتابع وليس المكمل.','خطأ: القواعد ليست مكملة للتتابع.'],'مكمل ومعاكس.')]});
})();


;
/* ===== bi_5b.js ===== */
(function(){const Q=BQ,U='b5',T='الفصل 5: الحمض النووي DNA والمعلومات الوراثية',O='';
BL(U,T,O,{t:'5-3 تضاعف DNA وإصلاح العيوب',
long:['<b>لماذا يتضاعف؟</b> قبل انقسام الخلية تتضاعف كمية DNA لتحصل كل خلية جديدة على نسخة مطابقة. اقترح واطسون وكريك أن الشريطين متكاملان، فكل شريط يحمل المعلومات اللازمة لبناء الآخر. فإذا فصل الشريطان عمل كل منهما قالبًا لشريط جديد مكمل.',
'<b>خطوات التضاعف:</b> (1) ينفك التفاف اللولب. (2) إنزيمات الهيليكيز تفصل الشريطين بكسر الروابط الهيدروجينية بين القواعد، فتتكون شوكة التضاعف. (3) إنزيمات البلمرة DNA polymerase تبني الشريط الجديد بإضافة نيوكليوتيدة تلو الأخرى إلى الطرف 3 للشريط الجديد، بشرط أن تتزاوج القاعدة مع القاعدة المقابلة على القالب.',
'<b>الاتجاه:</b> البلمرة تعمل في اتجاه واحد فقط: تقرأ القالب 3 إلى 5 وتبني الجديد 5 إلى 3. الشريطان متعاكسان، لذا: الشريط القائد (المتقدم) يبنى متصلًا في اتجاه فتح الشوكة. أما الشريط المتأخر فيبنى على هيئة قطع قصيرة تسمى قطع أوكازاكي، ثم يربطها إنزيم الربط DNA ligase.',
'<b>البرايمر:</b> البلمرة لا تبدأ وحدها، يحتاج إلى بادئ قصير من RNA يصنعه إنزيم البرايميز، ثم تضيف البلمرة النيوكليوتيدات إليه. وبعد انتهاء النسخ تزال البوادئ ويعوض عنها بنيوكليوتيدات DNA.',
'<b>نوعا النتيجة:</b> كل جزيء ناتج يحتوي شريطًا قديمًا وشريطًا جديدًا (تضاعف شبه محافظ، كما تدل صورة الدرس). في حقيقيات النواة يبدأ النسخ عند مئات أو آلاف النقاط على الجزيء الواحد، وفي بدائيات النواة عند نقطة واحدة متصلة بالغشاء البلازمي.',
'<b>إصلاح العيوب:</b> DNA معرض للتلف بالحرارة والمواد الكيميائية والإشعاع. في الخلية البشرية يفقد يوميًا نحو 5000 قاعدة بيورينية. مع ذلك لا يبقى من آلاف التغيرات اليومية إلا تغيران أو ثلاثة كل عام، لأن نحو 20 إنزيمًا تتعرف على المنطقة التالفة وتستبدلها بنيوكليوتيدات تتزاوج مع الشريط المقابل. وهذا ممكن بسبب وجود نسختين من المعلومات (واحدة على كل شريط). لذلك فاللولب المزدوج حيوي للثبات الوراثي، أما الفيروسات ذات RNA المفرد فمعدل تغيرها عالٍ.'],
sum:['فك اللولب، الهيليكيز يكسر الهيدروجينية، البلمرة تبني الجديد.','قائد متصل، متأخر قطع أوكازاكي + ligase.','البلمرة تبني 5 إلى 3 وتحتاج بادئ RNA.','الإصلاح يعتمد على الشريط المقابل.'],
q:[{q:'إنزيم يفصل شريطي DNA:',o:['الهيليكيز','البلمرة','الربط','البرايميز'],a:0},{q:'قطع أوكازاكي تتكون على الشريط:',o:['المتأخر','القائد','كليهما','لا واحد'],a:0}],
ext:['<b>خطأ شائع:</b> البلمرة لا تبني 3 إلى 5، لذلك يحتاج الشريط المتأخر إلى قطع.','<b>فكرة امتحان:</b> ارسم شوكة التضاعف وحدد الشريط القائد والمتأخر.','<b>فكرة امتحان:</b> علل: يمكن إصلاح DNA المزدوج بكفاءة.'],
qb:[
Q(1,'إنزيم الربط DNA ligase يعمل على:',['ربط قطع أوكازاكي','فصل الشريطين','بناء البادئ','فك اللولب'],0,['صحيح.','خطأ: فصل الشريطين عمل إنزيم الهيليكيز.','خطأ: بناء البادئ عمل إنزيم البرايميز.','خطأ: فك اللولب يتم بالهيليكيز وليس بإنزيم الربط.'],'الشريط المتأخر.'),
Q(1,'تسمى المنطقة التي ينفصل فيها الشريطان أثناء التضاعف:',['شوكة التضاعف','الجين','النيوكليوسوم','المحفز'],0,['صحيح.','خطأ: تتابع يحمل شفرة.','خطأ: DNA حول الهستون.','خطأ: بداية الجين.'],'شكل Y.'),
Q(1,'الشريط الذي يبنى متصلًا هو:',['القائد','المتأخر','القالب فقط','البادئ'],0,['صحيح.','خطأ: يبنى متقطعًا.','خطأ: القالب قديم.','خطأ: قطعة RNA.'],'5 إلى 3 مع الفتح.'),
Q(1,'البادئ (Primer) قطعة من:',['RNA','DNA','بروتين','سكر'],0,['صحيح.','خطأ: DNA هو ما يضيفه إنزيم البلمرة بعد البادئ ولا يكوّن البادئ.','خطأ: البادئ ليس بروتينًا، فهو قطعة قصيرة من الأحماض النووية.','خطأ: البادئ ليس سكرًا بل متعدد نيوكليوتيدات.'],'يصنعه البرايميز.'),
Q(2,'تتم إضافة النيوكليوتيدة الجديدة إلى النهاية:',['3 للشريط الجديد','5 للشريط الجديد','وسط الشريط','أي مكان'],0,['صحيح.','خطأ: لا تبنى من 5.','خطأ: لا تضاف في الوسط.','خطأ: لها اتجاه ثابت.'],'اتجاه 5 إلى 3.'),
Q(2,'عدد بدايات النسخ في DNA بدائيات النواة:',['نقطة واحدة','مئات','آلاف','لا توجد'],0,['صحيح.','خطأ: هذه حقيقيات النواة.','خطأ: هذه حقيقيات النواة.','خطأ: توجد نقطة.'],'حلقي صغير.'),
Q(2,'كل جزيء DNA ناتج من التضاعف يتكون من:',['شريط قديم وشريط جديد','شريطين جديدين','شريطين قديمين','أربعة شرائط'],0,['صحيح.','خطأ: لا يوجد شريطان جديدان في جزيء واحد.','خطأ: ينتج جزيئان ويحمل كل منهما قديمًا.','خطأ: العدد اثنان.'],'شبه محافظ.'),
Q(2,'يفقد DNA الخلية البشرية يوميًا نحو:',['5000 قاعدة بيورينية','5 قواعد','500000 قاعدة','لا شيء'],0,['صحيح.','خطأ: أقل بكثير.','خطأ: أكثر بكثير.','خطأ: يتلف بالحرارة والكيماويات.'],'يصلح معظمها.'),
Q(3,'علل: يتكون الشريط المتأخر على هيئة قطع.',['لأن البلمرة لا تعمل في اتجاه 3 إلى 5 على الشريط الجديد','لأن الهيليكيز يقطعه','لأنه بلا قالب','لأن البادئ يمنع'],0,['صحيح.','خطأ: يفصل الشريطين فقط.','خطأ: له قالب.','خطأ: يبدأ البناء.'],'الاتجاه.'),
Q(3,'علل: يحتاج البلمرة إلى بادئ.',['لأنها لا تبدأ سلسلة جديدة وحدها بل تضيف إلى طرف 3 موجود','لأنها تفصل الشريطين','لأنها تربط القطع','لأنها تنتج RNA فقط'],0,['صحيح.','خطأ: هذا للهيليكيز.','خطأ: هذا للـ ligase.','خطأ: تبني DNA.'],'برايمر.'),
Q(3,'علل: يعد اللولب المزدوج حيويًا للثبات الوراثي.',['لوجود نسختين من المعلومات تستخدم إحداهما لإصلاح الأخرى','لأنه أصغر','لأنه RNA','لأنه بلا قواعد'],0,['صحيح.','خطأ: الحجم الأصغر لا يفسر الثبات الوراثي.','خطأ: اللولب المزدوج صفة DNA وليس RNA.','خطأ: للولب قواعد نيتروجينية تحمل المعلومات.'],'قالب للإصلاح.'),
Q(4,'تلف في نفس الموضع على الشريطين معًا. أثره في الإصلاح:',['يصعب الإصلاح لعدم وجود قالب سليم','يسهل','لا يختلف','يصلح بالهيليكيز'],0,['صحيح.','خطأ: القالب مفقود.','خطأ: يختلف.','خطأ: لا يصلح به.'],'يحتاج شريطًا سليمًا.'),
Q(4,'إذا عطل إنزيم الربط، ما الذي يتأثر مباشرة؟',['اتصال قطع الشريط المتأخر','فصل الشريطين','الشريط القائد','بناء البادئ'],0,['صحيح.','خطأ: عمل الهيليكيز.','خطأ: متصل بالبلمرة.','خطأ: البرايميز.'],'تبقى قطعًا.')]});
BL(U,T,O,{t:'5-4 DNA في بدائيات وحقيقيات النواة والمحتوى الجيني',
long:['<b>في بدائيات النواة:</b> DNA لولب مزدوج حلقي ملتحم الطرفين. في بكتيريا إيشيريشيا كولاي لو مد DNA لبلغ طوله نحو 1.4 مم بينما طول الخلية نحو 2 ميكرون، لذا يلتف عدة مرات ويحتل منطقة نووية تبلغ نحو 0.1 من حجم الخلية، ويتصل بنقطة من الغشاء البلازمي يبدأ منها التضاعف. بعض البكتيريا تحمل أيضًا جزيئات DNA دائرية صغيرة هي البلازميدات، تتضاعف مع DNA الرئيسي. وDNA الميتوكوندريا والبلاستيدات يشبه DNA بدائيات النواة، والبلازميدات توجد أيضًا في الخميرة.',
'<b>في حقيقيات النواة:</b> الصبغي يحتوي جزيئًا واحدًا من DNA يمتد من طرف إلى طرف، يلتف ويرتبط ببروتينات مكونًا الكروماتين، بكميات متساوية من البروتين و DNA. البروتينات هستونية (صغيرة قاعدية غنية بالأرجنين والليسين، شحنتها موجبة فتلتصق بالفوسفات السالب في DNA) وغير هستونية (متنوعة: بنائية تنظم الشكل الفراغي، وتنظيمية تحدد هل يستخدم الجين في بناء RNA).',
'<b>التكثيف:</b> الخلية البشرية 46 صبغيًا، لو فك DNA ووضع متصلًا لبلغ نحو 2 متر، ويدخل نواة قطرها 2-3 ميكرون. يلتف DNA حول مجموعات من الهستون مكونًا النيوكليوسومات (تقصر الطول 10 مرات)، ثم تلتف النيوكليوسومات وتتكدس بوساطة بروتينات غير هستونية فيتكون الكروماتين، وينضغط أكثر ليكون الكروماتين المكثف أي الكروماتيد، فيقصر الجزيء نحو 100000 مرة. وفي هذه الحالة لا تصل الإنزيمات إليه، فيجب فك التكثف قبل أن يعمل DNA كقالب لبناء DNA أو RNA.',
'<b>المحتوى الجيني (Genome):</b> كل DNA في الخلية أي كل جيناتها. بعض الجينات تحمل تعليمات بناء البروتين، وبعضها يحمل تعليمات تتابع النيوكليوتيدات في rRNA الريبوسومي وفي tRNA الناقل للأحماض الأمينية. في بدائيات النواة معظم المحتوى الجيني جينات لبناء RNA والبروتين. في حقيقيات النواة نسبة ضئيلة فقط تحمل الشفرة اللازمة لبناء البروتين، والباقي أجزاء لا تحمل شفرة.',
'<b>DNA المتكرر:</b> معظم الجينات بنسخة واحدة، لكن خلايا حقيقيات النواة تحمل مئات النسخ من جينات rRNA والهستونات لأن الخلية تحتاجها بكميات كبيرة. <b>أجزاء بلا شفرة:</b> منها التتابعات الطرفية في الصبغيات، ومناطق عديدة بين الجينات. كمية DNA لا ترتبط بتعقيد الكائن، فبعض السلمندر لديه كمية DNA تعادل 30 مرة ما في الخلية البشرية. ومن مناطق DNA بلا شفرة المحفز Promoter عند بداية كل جين، وهو إشارة لبدء بناء mRNA.'],
sum:['بدائية: DNA حلقي ملتحم، بلازميدات، نقطة بدء واحدة.','حقيقية: كروماتين = DNA + هستون وغير هستون.','نيوكليوسوم، كروماتين، كروماتين مكثف: يقصر 100000 مرة.','المحتوى الجيني، DNA المتكرر، DNA بلا شفرة، المحفز.'],
q:[{q:'الهستونات غنية بالحمضين الأمينيين:',o:['أرجنين وليسين','جلايسين وألانين','فالين','سيستين'],a:0},{q:'DNA يلتف حول الهستون مكونًا:',o:['نيوكليوسومات','ريبوسومات','بلازميدات','محفزات'],a:0}],
ext:['<b>خطأ شائع:</b> حجم المحتوى الجيني لا يرتبط بتعقيد الكائن.','<b>فكرة امتحان:</b> علل: ترتبط الهستونات بقوة بـ DNA.','<b>فكرة امتحان:</b> وضح خطوات تكثيف DNA في حقيقيات النواة.'],
qb:[
Q(1,'DNA بدائيات النواة شكله:',['حلقي مزدوج','خطي فقط','مفرد','بروتين'],0,['صحيح.','خطأ: هذا حقيقيات النواة.','خطأ: مزدوج.','خطأ: DNA.'],'ملتحم الطرفين.'),
Q(1,'جزيئات DNA الدائرية الصغيرة في البكتيريا:',['البلازميدات','الكروماتيدات','النيوكليوسومات','الجينوم'],0,['صحيح.','خطأ: نصفا الصبغي.','خطأ: DNA حول هستون.','خطأ: كل DNA.'],'تتضاعف معه.'),
Q(1,'الكروماتين يتكون من:',['DNA وبروتينات','RNA فقط','دهون','سكر'],0,['صحيح.','خطأ: الكروماتين لا يتكون من RNA فقط، بل DNA مرتبط ببروتينات.','خطأ: الدهون ليست مكونات الكروماتين.','خطأ: السكر الحر ليس مكونًا للكروماتين.'],'بنسبة متساوية.'),
Q(1,'المحتوى الجيني هو:',['كل DNA في الخلية','جين واحد','البروتينات','RNA فقط'],0,['صحيح.','خطأ: جين واحد جزء من المحتوى فقط، فالمحتوى هو كل الجينات.','خطأ: البروتينات ناتج التعبير الجيني وليست المحتوى الجيني.','خطأ: المحتوى الجيني ليس RNA فقط بل مادة DNA الكلية.'],'Genome.'),
Q(2,'تلتصق الهستونات بـ DNA لأن:',['شحنتها موجبة وفوسفات DNA سالب','شحنتها سالبة','هي دهون','هي سكريات'],0,['صحيح.','خطأ: ستتنافر مع DNA.','خطأ: بروتينات.','خطأ: بروتينات.'],'جذب كهربي.'),
Q(2,'الخطوة الأولى لتكثيف DNA:',['التفافه حول الهستونات مكونًا نيوكليوسومات','تكوين الكروماتيد','فك اللولب','تكوين البلازميد'],0,['صحيح.','خطأ: آخر خطوة.','خطأ: هذا عكس التكثيف.','خطأ: في البكتيريا.'],'يقصر عشر مرات.'),
Q(2,'جينات rRNA في حقيقيات النواة موجودة غالبًا بـ:',['مئات النسخ','نسخة واحدة','نسختين','لا توجد'],0,['صحيح.','خطأ: الخلية تحتاجها بكثرة.','خطأ: أقل من الواقع.','خطأ: توجد.'],'DNA متكرر.'),
Q(2,'المحفز Promoter:',['منطقة بداية الجين لا تحمل شفرة بروتين','نهاية الصبغي','إنزيم','بادئ'],0,['صحيح.','خطأ: هذه التتابعات الطرفية.','خطأ: تتابع DNA.','خطأ: RNA قصير في التضاعف.'],'إشارة بدء mRNA.'),
Q(3,'علل: يلتف DNA في الخلية البكتيرية عدة مرات.',['لأن طوله أكبر بكثير من طول الخلية','لأنه قصير','ليقتل الخلية','لأنه بروتين'],0,['صحيح: 1.4 مم مقابل 2 ميكرون.','خطأ: القصر لا يتفق، فطوله أكبر من الخلية.','خطأ: لا يلتف ليقتل الخلية بل ليتسع داخلها.','خطأ: DNA حمض نووي وليس بروتينًا.'],'تكثيف.'),
Q(3,'علل: يجب فك تكثف DNA قبل نسخه.',['لأن الإنزيمات لا تصل إليه وهو مكثف','لأنه يتلف','لأنه يتحول RNA','لأن الهستونات تتحلل'],0,['صحيح.','خطأ: لا يتلف DNA المكثف بل يحميه.','خطأ: DNA لا يتحول إلى RNA بفك التكثف، فالنسخ ينتج RNA جديدًا.','خطأ: الهستونات لا تتحلل بل تتغير ارتباطاتها.'],'يعمل قالبًا.'),
Q(3,'علل: كمية DNA لا تدل على تعقيد الكائن.',['لأن جزءًا كبيرًا منها لا يحمل شفرة','لأن البروتين أكثر','لأن RNA أكثر','لأن الجينات واحدة'],0,['صحيح: كالسلمندر.','خطأ: لو كان البروتين أكثر لتناسب مع الحجم، لكن التفسير هو المناطق غير المشفرة.','خطأ: RNA لا يفسر ثبات كمية DNA بين الأنواع.','خطأ: عدد الجينات ليس واحدًا في أي كائن.'],'DNA بلا شفرة.'),
Q(4,'خلية بشرية فيها DNA طوله نحو 2 م في نواة قطرها 2-3 ميكرون. كيف يتسع؟',['بتكثيفه حول الهستونات حتى 100000 مرة','بتقطيعه','بتحويله إلى RNA','بإخراجه من النواة'],0,['صحيح.','خطأ: يظل جزيئًا واحدًا لكل صبغي.','خطأ: لا يتحول.','خطأ: يبقى في النواة.'],'نيوكليوسومات ثم كروماتين.'),
Q(4,'أي خلايا تحتاج نسخ جينات هستون أكثر؟',['حقيقيات النواة عند الانقسام','بكتيريا','فيروس','لا توجد'],0,['صحيح.','خطأ: لا هستونات فيها.','خطأ: لا هستونات فيها.','خطأ: تحتاجها.'],'تضاعف DNA يحتاج هستونات.')]});
BL(U,T,O,{t:'5-5 الطفرات',
long:['<b>التعريف:</b> الطفرة تغير في طبيعة العوامل الوراثية المتحكمة في صفات معينة، فتتغير الصفات. وتعد حقيقية إذا ظلت متوارثة على مر الأجيال، وتختلف عن التغير الناتج عن البيئة أو عن انعزال الجينات وإعادة اتحادها. أغلب الطفرات يؤدي إلى صفات غير مرغوبة (تشوهات خلقية في الإنسان، وعقم في النبات ونقص المحصول). ومن النادر طفرة مرغوبة، مثل ظهور حمل بأرجل قصيرة في قطيع أمريكي (سلالة الأنكون) لأنه لا يتسلق السور.',
'<b>أنواعها:</b> (1) جينية: تغير كيميائي في تركيب الجين وفي ترتيب القواعد في DNA، فينتج بروتين مختلف وصفة جديدة. تحول الجين غالبًا من السائد إلى المتنحي، وقد يحدث العكس نادرًا. تحدث بتبديل أو حذف أو إضافة نيوكليوتيدات.',
'(2) صبغية: (أ) تغير في عدد الصبغيات، بنقص أو زيادة صبغي أو أكثر عند تكوين الأمشاج، كما في كلاينفلتر (44 + XXY) أو تيرنر (44 + XO). وقد يتضاعف عدد الصبغيات كلها نتيجة عدم انفصال الكروماتيدات بعد انقسام السنترومير أو عدم تكون الغشاء الفاصل فينتج التضاعف الصبغي (التعدد الصبغي). يشيع في النبات (3ن، 4ن، 6ن، 8ن حتى 16ن) فتكون الأفراد أكبر حجمًا وخاصة الأزهار والثمار، كالقطن والقمح والتفاح والعنب والكمثرى والفراولة. ويقل في الحيوان لأن تحديد الجنس يحتاج توازنًا دقيقًا بين الصبغيات الجسمية والجنسية، ويحدث في بعض الأنواع الخنثى كالقواقع والديدان، وفي الإنسان التضاعف الثلاثي مميت ويسبب إجهاضًا.',
'(ب) تغير في تركيب الصبغيات: يتغير ترتيب الجينات على الصبغي نفسه عندما تنفصل قطعة منه أثناء الانقسام وتلتف 180 درجة ثم تلتحم مقلوبة، أو يتبادل صبغيان غير متماثلين أجزاء، أو يزيد جزء أو ينقص.',
'<b>مكان الحدوث:</b> إذا حدثت الطفرة في الخلايا التناسلية فالجنين تظهر عليه الصفات الجديدة وتسمى طفرة مشيجية وتورث في الكائنات التي تتكاثر جنسيًا. وإذا حدثت في الخلايا الجسدية سميت جسمية، وتظهر أعراضها في العضو المصاب (فسيفسائية)، وهي أشيع في النباتات التي تتكاثر خضريًا، حيث ينشأ فرع جديد بصفات مختلفة يفصل ويكاثر خضريًا.',
'<b>منشأ الطفرة:</b> تلقائية دون تدخل الإنسان (نادرة جدًا) بسبب مؤثرات بيئية كالأشعة فوق البنفسجية والكونية والمركبات الكيميائية، ولها دور في التطور. أو مستحدثة يحدثها الإنسان بأشعة إكس وجاما والأشعة فوق البنفسجية، وبمواد كيميائية كغاز الخردل والكولشيسين وحمض النيتروز. بالكولشيسين تضمر خلايا قمة الساق وتتجدد بخلايا فيها أعداد مضاعفة من الصبغيات. ومن أمثلة المفيد ثمار كبيرة وطعم حلو خال من البذور وإنتاج بنسيليوم يعطي مضادات حيوية بكميات أكبر.'],
sum:['طفرة حقيقية = متوارثة.','جينية: تبديل/حذف/إضافة. صبغية: عدد أو تركيب.','كلاينفلتر 44+XXY، تيرنر 44+XO. التعدد الصبغي شائع في النبات.','مشيجية تورث، جسمية في العضو. تلقائية أو مستحدثة (إشعاع، كولشيسين).'],
q:[{q:'كولشيسين يستخدم لـ:',o:['مضاعفة الصبغيات','تقليل الصبغيات','قتل الجينات','تصوير DNA'],a:0},{q:'حالة تيرنر:',o:['44+XO','44+XXY','46 XX','47'],a:0}],
ext:['<b>خطأ شائع:</b> الطفرة الجسمية لا تورث جنسيًا.','<b>فكرة امتحان:</b> قارن بين الطفرة الجينية والصبغية.','<b>فكرة امتحان:</b> علل: يكثر التعدد الصبغي في النبات.'],
qb:[
Q(1,'الطفرة التي تحدث في الخلايا التناسلية:',['مشيجية','جسمية','فسيفسائية','تلقائية فقط'],0,['صحيح: تورث.','خطأ: في خلايا الجسم.','خطأ: نتيجة الجسمية.','خطأ: وصف للمنشأ.'],'تورث.'),
Q(1,'إضافة نيوكليوتيدة في الجين طفرة:',['جينية','صبغية','عددية','تركيبية صبغية'],0,['صحيح.','خطأ: تخص الصبغي كاملًا.','خطأ: لا تغير العدد.','خطأ: لا تغير تركيب الصبغي.'],'تغير القواعد.'),
Q(1,'حالة كلاينفلتر هي:',['44+XXY','44+XO','44+XX','44+XY'],0,['صحيح.','خطأ: تيرنر.','خطأ: أنثى طبيعية.','خطأ: ذكر طبيعي.'],'صبغي زائد.'),
Q(1,'مثال لمستحدثة:',['التعرض لأشعة إكس','الأشعة الكونية','الأشعة من الأرض','حرارة الجو'],0,['صحيح: يستخدمها الإنسان.','خطأ: الأشعة الكونية مصدر طبيعي للطفرات التلقائية.','خطأ: الأشعة المنبعثة من الأرض مصدر طبيعي أيضًا.','خطأ: حرارة الجو عامل طبيعي لا يعتبر وسيلة مستحدثة.'],'بتدخل الإنسان.'),
Q(2,'التعدد الصبغي أشيع في:',['النبات','الإنسان','الثدييات','الطيور'],0,['صحيح.','خطأ: مميت ويسبب إجهاضًا.','خطأ: تحديد الجنس يتأثر.','خطأ: يتأثر التوازن.'],'يعطي أفرادًا أكبر.'),
Q(2,'تيرنر ينتج عن:',['نقص صبغي جنسي','زيادة صبغي','تبديل نيوكليوتيدة','تضاعف كامل'],0,['صحيح.','خطأ: هذا كلاينفلتر.','خطأ: جينية.','خطأ: تعدد صبغي.'],'XO.'),
Q(2,'الطفرة الصبغية في التركيب تشمل:',['انقلاب قطعة من الصبغي','نقص صبغي كامل','تبديل قاعدة','مضاعفة المجموعة'],0,['صحيح.','خطأ: عددية.','خطأ: جينية.','خطأ: تعدد صبغي.'],'180 درجة.'),
Q(2,'أغلب الطفرات:',['غير مرغوبة','مرغوبة','تحدث بالتلقيح','تزيد المحصول'],0,['صحيح.','خطأ: المرغوبة نادرة وليست الأغلب.','خطأ: التلقيح لا ينتج طفرات.','خطأ: زيادة المحصول من الطفرات النادرة المفيدة فقط.'],'تشوهات وعقم.'),
Q(3,'علل: تنتج النباتات متعددة الصبغيات ثمارًا أكبر.',['لأن كل جين ممثل بعدد أكبر','لأن الصبغيات أقل','لأنها تفقد الجينات','لأنها بلا نواة'],0,['صحيح.','خطأ: أكثر.','خطأ: لا تفقد.','خطأ: لها نواة.'],'زيادة التعبير.'),
Q(3,'علل: تقل ظاهرة التضاعف الصبغي في الحيوان.',['لأن تحديد الجنس يحتاج توازنًا دقيقًا بين الصبغيات الجسمية والجنسية','لأنه بلا صبغيات','لأنه لا ينقسم','لأنه لا يتأثر'],0,['صحيح.','خطأ: الحيوان له صبغيات والتضاعف يخل بالتوازن الجنسي.','خطأ: الحيوان ينقسم والتضاعف يحدث بعد الانقسام.','خطأ: الحيوان يتأثر بتغير عدد الصبغيات فتضعف الأفراد.'],'تضاعف ثلاثي مميت للإنسان.'),
Q(3,'علل: الطفرة الجسمية في النبات قد تفيد المزارع.',['لأن فرعًا ذا صفة مفيدة يكاثر خضريًا','لأنها تورث بالبذور دائمًا','لأنها لا تظهر','لأنها تغير الجنس'],0,['صحيح.','خطأ: الطفرة الجسمية ليست مشيجية فلا تورث بالبذور دائمًا.','خطأ: تظهر في العضو الذي تحدث فيه، فتظهر الصفة.','خطأ: لا تغير الجنس بل تغير صفة في الفرع.'],'يفصل الفرع ويزرع.'),
Q(4,'طالب عالج قمة ساق نبات بالكولشيسين. نتيجة متوقعة:',['خلايا تحتوي أعدادًا مضاعفة من الصبغيات','موت النبات دائمًا','نقص الصبغيات','تغير ترتيب القواعد فقط'],0,['صحيح.','خطأ: تتجدد الأنسجة.','خطأ: العكس.','خطأ: هذا نوع آخر.'],'يضاعف.'),
Q(4,'ظهر حمل بأرجل قصيرة في قطيع وتوارث. هذه:',['طفرة حقيقية','تغير بيئي','انعزال','تلقيح'],0,['صحيح.','خطأ: التغير البيئي لا يورث، وهذا الصفة وراثية.','خطأ: الانعزال ينتج من إعادة اتحاد الأليلات لا من صفة جديدة.','خطأ: التلقيح ليس سببًا في ظهور صفة جديدة.'],'ظلت متوارثة.')]});
BFIX(SUBJ_BI.units[SUBJ_BI.units.length-1]);
})();


;
/* ===== bi_6.js ===== */
(function(){const Q=BQ,U='b6',T='الفصل 6: الأحماض النووية وتخليق البروتين',O='أنواع البروتينات، تركيب RNA وأنواعه الثلاثة، الشفرة الوراثية، خطوات تخليق البروتين، تقنيات التكنولوجيا الجزيئية، DNA معاد الاتحاد، الجينوم البشري';
BL(U,T,O,{t:'6-1 البروتينات والأحماض النووية الريبوزية RNA',
long:['<b>أنواع البروتينات:</b> في الكائن الحي آلاف البروتينات تقسم إلى نوعين. (1) تركيبية: تدخل في بناء تراكيب محددة، كالأكتين والميوسين في العضلات، والكولاجين في الأنسجة الضامة، والكيراتين في الجلد والشعر والحوافر والقرون والريش. (2) تنظيمية: تنظم عمليات الجسم، وتشمل الإنزيمات التي تنشط التفاعلات، والأجسام المضادة التي تحمي من الأجسام الغريبة، والهرمونات.',
'<b>وحدات البناء:</b> 20 نوعًا من الأحماض الأمينية. كل حمض أميني له كربون مركزي ترتبط به مجموعة أمين NH2 ومجموعة كربوكسيل COOH وذرة هيدروجين ومجموعة جانبية R تختلف من حمض لآخر (في الجلايسين R هي ذرة هيدروجين). ترتبط الأحماض الأمينية بروابط ببتيدية، تتكون بتفاعل نزع ماء بوجود إنزيمات، فتتكون سلسلة عديد الببتيد التي تكون البروتين. تختلف البروتينات في عدد وأنواع وترتيب الأحماض الأمينية وفي عدد السلاسل وفي الروابط الهيدروجينية الضعيفة التي تعطي الجزيء شكله المميز.',
'<b>تركيب RNA:</b> سلسلة طويلة غير متفرعة من النيوكليوتيدات، كل واحدة من سكر خماسي وقاعدة ومجموعة فوسفات. يختلف عن DNA في ثلاث نقاط: (1) سكره ريبوز وفي DNA ديأوكسي ريبوز الذي ينقصه ذرة أكسجين. (2) شريط مفرد وDNA شريطان، وقد يتزاوج RNA في بعض أجزائه. (3) القاعدة اليوراسيل U بدل الثايمين T، وتزاوج الأدينين A.',
'<b>الأنواع الثلاثة:</b> (أ) mRNA الرسول: ينسخ من DNA بإنزيم بلمرة RNA الذي يرتبط بالمحفز، فينفصل الشريطان ويعمل أحدهما قالبًا ويبنى RNA في اتجاه 5 إلى 3. يختلف عن تضاعف DNA في أن جزءًا واحدًا فقط من DNA ينسخ، ومن شريط واحد، ويحدد اتجاه المحفز الشريط الذي ينسخ. في بدائيات النواة إنزيم واحد ينسخ الأنواع الثلاثة، وتبدأ الترجمة قبل انتهاء النسخ. في حقيقيات النواة لكل نوع إنزيم، ويكتمل mRNA في النواة ثم يخرج عبر ثقوب الغشاء. على mRNA موقع ارتباط بالريبوسوم وأول كودون AUG وآخر كودون وقف، ونهاية ذيل عديد الأدينين (نحو 200 أدينين) يحميه من الإنزيمات.',
'(ب) rRNA الريبوسومي: يدخل مع نحو 70 بروتينًا في بناء الريبوسوم، ويصنع في النوية، ولخلية حقيقية النواة أكثر من 600 نسخة من جينات rRNA فتبني آلاف الريبوسومات في الساعة. للريبوسوم وحدة كبيرة وأخرى صغيرة، تنفصلان عند الراحة وتتحدان عند بدء التخليق.',
'(ج) tRNA الناقل: يحمل الأحماض الأمينية إلى الريبوسوم، ولكل حمض نوع خاص (وقد يكون له أكثر من نوع). له شكل ورقة البرسيم بفضل التزاوج بين أجزاء منه. موقعان مهمان: موقع ارتباط الحمض الأميني عند الطرف 3 (القواعد CCA)، وحلقة مضاد الكودون التي تتزاوج قواعدها مع كودون mRNA.'],
sum:['تركيبية (أكتين، ميوسين، كولاجين، كيراتين) وتنظيمية (إنزيمات، أجسام مضادة، هرمونات).','RNA: ريبوز، شريط مفرد، يحتوي U بدل T.','mRNA ينسخ من DNA بإنزيم بلمرة RNA وله ذيل عديد الأدينين.','rRNA في الريبوسوم، وtRNA يحمل الحمض الأميني وله مضاد كودون.'],
q:[{q:'القاعدة التي تقابل الأدينين في RNA:',o:['يوراسيل','ثايمين','سيتوزين','جوانين'],a:0},{q:'الرابطة بين الأحماض الأمينية:',o:['ببتيدية','هيدروجينية فقط','أيونية','فوسفاتية'],a:0}],
ext:['<b>خطأ شائع:</b> الجين لا يتضاعف كله عند النسخ، بل ينسخ جزء واحد من شريط واحد.','<b>فكرة امتحان:</b> قارن بين DNA وRNA في جدول.','<b>فكرة امتحان:</b> علل: يوجد في الخلية أكثر من 600 نسخة لجينات rRNA.'],
qb:[
Q(1,'السكر في RNA:',['ريبوز','ديأوكسي ريبوز','جلوكوز','سكروز'],0,['صحيح.','خطأ: الديأوكسي ريبوز سكر DNA.','خطأ: الجلوكوز سكر سداسي ليس في النيوكليوتيدة.','خطأ: السكروز سكر ثنائي وليس في النيوكليوتيدة.'],'الاسم ريبونيوكليك.'),
Q(1,'عدد أنواع الأحماض الأمينية في البروتينات:',['20','4','64','3'],0,['صحيح.','خطأ: عدد قواعد DNA.','خطأ: عدد الكودونات.','خطأ: عدد قواعد الكودون.'],'عشرون.'),
Q(1,'الكولاجين بروتين:',['تركيبي','تنظيمي','هرموني','إنزيمي'],0,['صحيح: في الأنسجة الضامة.','خطأ: الكولاجين يبني الأنسجة ولا ينظم عملًا خلويًا.','خطأ: الهرمونات تفرز لتنظيم وظائف والكولاجين ليس منها.','خطأ: الإنزيمات تنشط تفاعلات والكولاجين لا ينشطها.'],'مثل الكيراتين.'),
Q(1,'النوع الذي يحمل الحمض الأميني إلى الريبوسوم:',['tRNA','mRNA','rRNA','DNA'],0,['صحيح.','خطأ: ينقل الرسالة.','خطأ: يبني الريبوسوم.','خطأ: لا يغادر النواة.'],'الناقل.'),
Q(2,'الأحماض الأمينية كلها تشترك في:',['أمين وكربوكسيل وهيدروجين على كربون مركزي','المجموعة R','عدد الذرات','الشحنة فقط'],0,['صحيح.','خطأ: المجموعة R تختلف بين الأحماض وتحدد نوع كل حمض.','خطأ: عدد الذرات يختلف باختلاف R.','خطأ: الشحنة تتغير مع الوسط ولا تعرف الحمض الأميني.'],'الاختلاف في R.'),
Q(2,'تحمي ذيل عديد الأدينين mRNA من:',['الانحلال بإنزيمات السيتوبلازم','الانقسام','النسخ','الترجمة'],0,['صحيح.','خطأ: لا يمنع الذيل الانقسام، فهو يحمي الجزيء نفسه.','خطأ: النسخ يحدث قبل إضافة الذيل.','خطأ: لا يمنع الذيل الترجمة بل يساعد على استقرار الجزيء.'],'نحو 200 أدينين.'),
Q(2,'مكان بناء الريبوسومات في حقيقيات النواة:',['النوية','الريبوسوم','الليسوسوم','الجولجي'],0,['صحيح.','خطأ: الريبوسوم هو الناتج وليس مكان بنائه.','خطأ: الليسوسوم يهضم ولا يبني الريبوسومات.','خطأ: الجولجي يعدل ويفرز ولا يبني الريبوسومات.'],'ثم تخرج للسيتوبلازم.'),
Q(2,'أي مما يأتي يوجد في RNA وليس في DNA؟',['يوراسيل','سيتوزين','أدينين','فوسفات'],0,['صحيح.','خطأ: السيتوزين يوجد في DNA وRNA.','خطأ: الأدينين يوجد في DNA وRNA.','خطأ: الفوسفات يوجد في كليهما.'],'U مقابل T.'),
Q(3,'علل: لحقيقيات النواة أكثر من 600 نسخة من جينات rRNA.',['لسرعة بناء آلاف الريبوسومات في الساعة','لأن RNA لا ينسخ','لأنه غير ضروري','لأن DNA مفرد'],0,['صحيح.','خطأ: ينسخ.','خطأ: ضروري للريبوسوم.','خطأ: مزدوج.'],'DNA متكرر.'),
Q(3,'علل: يوجد لكل حمض أميني نوع خاص من tRNA.',['لأن لكل منها مضاد كودون خاصًا وموقع ارتباط يتعرف على حمضه','لأن كل tRNA عديم الشكل','لأنها بروتينات','لأنها تخرج من الريبوسوم'],0,['صحيح.','خطأ: لها شكل ورقة البرسيم.','خطأ: RNA.','خطأ: غير ذي صلة.'],'تعرف وتنقل.'),
Q(3,'علل: يمكن أن يزدوج RNA المفرد في بعض أجزائه.',['لوجود تتابعات قواعد متكاملة في الشريط نفسه','لأنه شريطان','لوجود الثايمين','لأنه سكر'],0,['صحيح.','خطأ: مفرد.','خطأ: لا ثايمين فيه.','خطأ: لا علاقة.'],'كما في tRNA.'),
Q(4,'أي عبارة صحيحة عن النسخ؟',['ينسخ جزء من شريط واحد ويحدد المحفز أي الشريطين','ينسخ DNA كله','ينسخ الشريطان دائمًا','يتم قبل فصل الشريطين'],0,['صحيح.','خطأ: هذا للتضاعف.','خطأ: شريط واحد.','خطأ: ينفصلان أولًا.'],'يختلف عن التضاعف.'),
Q(4,'يبدأ بناء البروتين على mRNA في البكتيريا قبل انتهاء نسخه لأنه:',['لا يوجد غشاء نووي يفصل النسخ عن الترجمة','يحتاج إنزيمين','يتم في الميتوكوندريا','لا يتم في الواقع'],0,['صحيح.','خطأ: إنزيم واحد (بلمرة RNA) ينسخ كل أنواع RNA في البكتيريا.','خطأ: الميتوكوندريا لا علاقة لها بترجمة mRNA البكتيري.','خطأ: بل يتم فعلًا لعدم وجود غشاء نووي.'],'بدائية النواة.')]});
BL(U,T,O,{t:'6-2 الشفرة الوراثية',
long:['<b>التعريف:</b> تتابع النيوكليوتيدات في ثلاثيات على mRNA، نسخت من أحد شريطي DNA، ويقرؤها الريبوسوم لتحديد ترتيب الأحماض الأمينية في البروتين. وكل ثلاثية تسمى كودون.',
'<b>لماذا ثلاثية؟</b> هناك 20 حمضًا أمينيًا و4 قواعد فقط. لو كانت الكلمة حرفًا واحدًا لدلت على 4 أحماض فقط. لو من حرفين لكانت 4 أس 2 = 16 وهو لا يكفي. ومن ثلاثة أحرف 4 أس 3 = 64، أكثر من الكفاية. فأصغر حجم ممكن للكودون ثلاث نيوكليوتيدات. ثبت ذلك بأدلة قبل عام 1960 وحلت الشفرات حتى 1965.',
'<b>خصائصها:</b> (1) أغلب الأحماض الأمينية لها أكثر من كودون، (2) AUG كودون البدء ويشفر للميثيونين، (3) ثلاثة كودونات وقف UAA وUAG وUGA لا تشفر لحمض أميني وتعطي إشارة نهاية السلسلة، (4) عالمية: الكودونات نفسها تعني الأحماض الأمينية نفسها في كل الكائنات المدروسة من فيروسات إلى بكتيريا وفطريات ونباتات وحيوانات، وهذا دليل قوي على أن الكائنات الحية نشأت من أسلاف مشتركة.',
'<b>أمثلة من الجدول (للاطلاع):</b> AUG = ميثيونين، UUU = فينيل ألانين، GGN = جلايسين، UGG = تربتوفان، AAA = ليسين.'],
sum:['الكودون = 3 نيوكليوتيدات على mRNA.','4^3 = 64 تكفي لـ 20 حمضًا.','AUG بدء، UAA/UAG/UGA وقف.','عالمية = دليل على أصل مشترك.'],
q:[{q:'عدد كودونات الوقف:',o:['3','1','2','4'],a:0},{q:'كودون البدء:',o:['AUG','UAA','GGG','CCA'],a:0}],
ext:['<b>خطأ شائع:</b> كودون الوقف لا يقابله tRNA يحمل حمضًا أمينيًا.','<b>فكرة امتحان:</b> إذا كان الجين 150 زوجًا فعدد الأحماض الأمينية 50.','<b>فكرة امتحان:</b> علل: الشفرة ثلاثية.'],
qb:[
Q(1,'الكودون يوجد على:',['mRNA','DNA فقط','tRNA','الريبوسوم'],0,['صحيح.','خطأ: على DNA الثلاثية المقابلة.','خطأ: عليه مضاد الكودون.','خطأ: يقرؤه فقط.'],'ثلاثية رسول.'),
Q(1,'عدد الكودونات الممكنة:',['64','20','16','4'],0,['صحيح.','خطأ: عدد الأحماض.','خطأ: عند حرفين.','خطأ: عدد القواعد.'],'4 أس 3.'),
Q(1,'الحمض الذي يشفر له AUG:',['ميثيونين','جلايسين','ليسين','فالين'],0,['صحيح.','خطأ: الجلايسين تشفر له GGN.','خطأ: الليسين تشفر له AAA.','خطأ: الفالين تشفر له GUN.'],'بدء.'),
Q(1,'الشفرة عالمية تعني:',['نفس الكودون لنفس الحمض في كل الكائنات','لكل كائن شفرة','لا توجد في الفيروسات','تتغير بالبيئة'],0,['صحيح.','خطأ: العكس.','خطأ: تنطبق أيضًا.','خطأ: ثابتة.'],'أصل مشترك.'),
Q(2,'لو كانت الكلمة من حرفين لأمكن الحصول على:',['16 كودونًا','20','64','8'],0,['صحيح.','خطأ: 20 أكثر من 16 كودونًا ممكنة (4×4).','خطأ: 64 هو عدد الكودونات للكلمة الثلاثية (4×4×4).','خطأ: 8 ناتج الجمع لا الضرب، والصحيح 4×4.'],'4 أس 2.'),
Q(2,'جين من 150 زوجًا من النيوكليوتيدات يشفر لعدد أحماض أمينية يساوي:',['50','150','75','450'],0,['صحيح: 150/3.','خطأ: عدد الأزواج.','خطأ: يقسم على 2 خطأ.','خطأ: يضرب في 3 خطأ.'],'ثلاثية لكل حمض.'),
Q(2,'عديد ببتيد من 12 حمضًا أمينيًا يحتاج أقل عدد من نيوكليوتيدات mRNA (دون كودون الوقف):',['36','12','24','96'],0,['صحيح.','خطأ: واحدة لكل حمض.','خطأ: اثنتان.','خطأ: كثير.'],'12 ضرب 3.'),
Q(2,'الكودونات التي لا تشفر لحمض أميني:',['UAA وUAG وUGA','AUG','GGG','CCA'],0,['صحيح.','خطأ: بدء.','خطأ: جلايسين.','خطأ: موقع في tRNA.'],'وقف.'),
Q(3,'علل: لا يمكن أن يكون الكودون من نيوكليوتيدتين.',['لأن 16 كودونًا لا تكفي لـ 20 حمضًا','لأنه يكفي','لأنه يحتاج 4','لأن 2 رقم زوجي'],0,['صحيح.','خطأ: لا يكفي 16 كودونًا لتمثيل 20 حمضًا.','خطأ: التفسير أن العدد ناقص لا أن الكودون بسيط.','خطأ: الاحتياج ليس 4 نيوكليوتيدات، فالمشكلة في عدد التراكيب.'],'تحتاج 64.'),
Q(3,'علل: تعد عالمية الشفرة دليلًا على التطور.',['لأن الكائنات كلها نشأت من أسلاف مشتركة','لأنها كلها متشابهة الشكل','لأنها كلها تحتوي RNA','لأن الشفرة مرتبة'],0,['صحيح.','خطأ: الكائنات تختلف في الشكل ولا يدل ذلك على التطور.','خطأ: وجود RNA لا يثبت الأصل المشترك.','خطأ: ترتيب الشفرة لا يثبت التطور.'],'نفس الشفرة.'),
Q(3,'علل: وجود أكثر من كودون لنفس الحمض الأميني:',['64 كودونًا لـ 20 حمضًا','لأن الحمض أكبر','لتقليل tRNA','لا يوجد'],0,['صحيح.','خطأ: حجم الحمض لا يفسر تعدد الكودونات.','خطأ: التعدد لا يقلل أنواع tRNA وإنما يسمح بتذبذب القاعدة الثالثة.','خطأ: التعدد موجود فعلًا في الشفرة.'],'العدد أكبر من الحاجة.'),
Q(4,'تتابع mRNA هو AUGUUUCCC. الببتيد الناتج (استخدم الجدول):',['Met-Phe-Pro','Met-Leu-Pro','Phe-Met-Pro','Met-Phe-Ser'],0,['صحيح: AUG Met، UUU Phe، CCC Pro.','خطأ: UUU تشفر Phe وليس Leu.','خطأ: يجب أن يبدأ الببتيد بـ Met لأن AUG أول كودون.','خطأ: CCC تشفر Pro وليس Ser.'],'قراءة ثلاثيات.'),
Q(4,'طفرة غيرت UAC إلى UAA في mRNA وسط الجين. النتيجة المتوقعة:',['توقف الترجمة مبكرًا وبروتين أقصر','حمض أميني آخر','لا تأثير','بروتين أطول'],0,['صحيح: UAA وقف.','خطأ: لا يشفر.','خطأ: يؤثر.','خطأ: يقصر.'],'كودون وقف.')]});
BL(U,T,O,{t:'6-3 تخليق البروتين (الترجمة)',
long:['<b>البدء:</b> ترتبط وحدة ريبوسوم صغيرة بالطرف 5 من mRNA عند كودون AUG. ثم يتزاوج مضاد الكودون في tRNA الحامل للميثيونين مع AUG، فيصبح الميثيونين أول حمض في السلسلة. ثم ترتبط الوحدة الكبيرة بالمركب.',
'<b>الموقعان على الريبوسوم:</b> الموقع P (ببتيديل) والموقع A (أمينو أسيل). يشغل tRNA البادئ الموقع P.',
'<b>الاستطالة (دورة من ثلاث خطوات):</b> (1) يرتبط tRNA آخر مضاد كودونه مكمل للكودون التالي بالموقع A، حاملًا الحمض التالي. (2) تفاعل نقل الببتيديل: إنزيم في الوحدة الكبيرة يكون رابطة ببتيدية بين الحمضين، فيصبح tRNA في الموقع P فارغًا ويغادر، والثاني يحمل الحمضين. (3) ينتقل الريبوسوم على mRNA كودونًا واحدًا فيصبح الكودون التالي في الموقع A وتتكرر الدورة.',
'<b>الانتهاء:</b> عند وصول الريبوسوم إلى كودون وقف يرتبط به عامل الإطلاق، فيترك الريبوسوم mRNA وتنفصل وحدتاه. ويظهر الطرف 5 فيرتبط به ريبوسوم صغير آخر، ويتصل بـ mRNA الواحد عدد من الريبوسومات قد يصل إلى المئة تترجمه معًا، ويسمى عديد الريبوسوم (polysome).'],
sum:['البدء: وحدة صغيرة + tRNA الميثيونين عند AUG ثم الوحدة الكبيرة.','الدورة: ارتباط tRNA في A، رابطة ببتيدية، انتقال.','الانتهاء: كودون وقف + عامل الإطلاق.','عديد الريبوسوم: عدة ريبوسومات على mRNA واحد.'],
q:[{q:'أول حمض أميني في السلسلة:',o:['ميثيونين','جلايسين','ليسين','ألانين'],a:0},{q:'الموقع الذي يدخله tRNA الجديد:',o:['A','P','CCA','5'],a:0}],
ext:['<b>خطأ شائع:</b> عامل الإطلاق بروتين وليس tRNA.','<b>فكرة امتحان:</b> ارسم خطوات الاستطالة.','<b>فكرة امتحان:</b> علل: يوجد عديد الريبوسوم على mRNA.'],
qb:[
Q(1,'يرتبط عامل الإطلاق بـ:',['كودون الوقف','AUG','tRNA','DNA'],0,['صحيح.','خطأ: هذا البدء.','خطأ: لا يرتبط به.','خطأ: لا علاقة.'],'ينهي الترجمة.'),
Q(1,'الموقع الذي يشغله tRNA البادئ:',['P','A','5','3'],0,['صحيح.','خطأ: لـ tRNA الجديد.','خطأ: طرف mRNA.','خطأ: طرف tRNA.'],'الببتيديل.'),
Q(1,'عديد الريبوسوم:',['عدة ريبوسومات على mRNA واحد','ريبوسوم واحد','نوع من tRNA','RNA كبير'],0,['صحيح.','خطأ: الريبوسوم الواحد لا يكون عديدًا.','خطأ: عديد الريبوسوم ليس نوعًا من tRNA.','خطأ: ليس RNA واحدًا كبيرًا بل عدة ريبوسومات.'],'قد يصل 100.'),
Q(1,'تبدأ الترجمة بارتباط:',['وحدة الريبوسوم الصغيرة','الوحدة الكبيرة','DNA','عامل الإطلاق'],0,['صحيح.','خطأ: الوحدة الكبيرة ترتبط بعد الصغيرة.','خطأ: DNA لا يشارك في ارتباط بدء الترجمة.','خطأ: عامل الإطلاق يشارك عند النهاية.'],'عند AUG.'),
Q(2,'يتكون الرابط الببتيدي بتفاعل:',['نقل الببتيديل','النسخ','التضاعف','التحول'],0,['صحيح.','خطأ: النسخ يصنع RNA وليس رابطًا ببتيديًا.','خطأ: التضاعف يصنع DNA.','خطأ: التحول البكتيري نقل مادة وراثية وليس تكوين رابط ببتيدي.'],'إنزيم الوحدة الكبيرة.'),
Q(2,'بعد تكوين الرابطة يغادر الريبوسوم:',['tRNA الفارغ من الموقع P','mRNA','الحمض الأميني','الوحدة الكبيرة'],0,['صحيح.','خطأ: يبقى.','خطأ: يبقى في السلسلة.','خطأ: تبقى.'],'يلتقط ميثيونين آخر.'),
Q(2,'عدد مرات تكرار قراءة mRNA واحد بوساطة ريبوسومات متعددة:',['تتم معًا في وقت واحد','مرة واحدة فقط','تتم بعد هدمه','لا تتم'],0,['صحيح: polysome.','خطأ: عدة.','خطأ: لا يهدم.','خطأ: تتم.'],'زيادة الإنتاج.'),
Q(2,'ما الذي يحدد الحمض الذي يحمله tRNA إلى الموقع A؟',['تطابق مضاد الكودون مع الكودون','حجم الريبوسوم','ترتيب DNA مباشرة','الصدفة'],0,['صحيح.','خطأ: حجم الريبوسوم لا يحدد الحمض الأميني.','خطأ: الترتيب يمر عبر mRNA وليس مباشرة من DNA.','خطأ: الاختيار ليس صدفة بل بمضاد الكودون.'],'تزاوج.'),
Q(3,'علل: يبدأ كل بروتين بالميثيونين في البداية.',['لأن كودون البدء AUG يشفر له','لأنه أصغر حمض','لأنه ببتيد','لأنه الوحيد'],0,['صحيح.','خطأ: الحمض الأصغر ليس سبب البدء بـ Met.','خطأ: الميثيونين حمض أميني وليس ببتيدًا.','خطأ: ليس الحمض الوحيد فهناك 20 حمضًا.'],'قد يقطع لاحقًا.'),
Q(3,'علل: تنفصل وحدتا الريبوسوم عند كودون الوقف.',['لعدم وجود tRNA له وارتباط عامل الإطلاق','لأن mRNA ينتهي','لأن DNA يتوقف','لانتهاء الأحماض'],0,['صحيح.','خطأ: mRNA يبقى بعد كودون الوقف.','خطأ: DNA لا يتوقف ليسبب الانفصال.','خطأ: الأحماض لا تنتهي بل لا يوجد tRNA للكودون.'],'إنهاء.'),
Q(3,'علل: يتحرك الريبوسوم كودونًا واحدًا بعد كل رابطة.',['ليصبح الكودون التالي في الموقع A','لتفريغ P','لحذف mRNA','لتكوين RNA'],0,['صحيح.','خطأ: الهدف إدخال الكودون التالي إلى الموقع A.','خطأ: الريبوسوم لا يحذف mRNA.','خطأ: الحركة لا تصنع RNA.'],'انتقال.'),
Q(4,'mRNA فيه 30 كودونًا حقيقيًا قبل كودون الوقف. عدد الروابط الببتيدية في الببتيد (دون الميثيونين الأول كاملًا):',['29','30','31','60'],0,['صحيح: 30 حمضًا، 29 رابطة.','خطأ: عدد الأحماض.','خطأ: أكثر.','خطأ: ضعف.'],'روابط = أحماض − 1.'),
Q(4,'عند تعطل الوحدة الكبيرة لا يتكون:',['الرابط الببتيدي','ارتباط mRNA','ارتباط الوحدة الصغيرة','النسخ'],0,['صحيح.','خطأ: ترتبط الصغيرة به.','خطأ: تعمل الصغيرة.','خطأ: يتم في النواة.'],'إنزيم نقل الببتيديل.')]});
BL(U,T,O,{t:'6-4 التكنولوجيا الجزيئية',
long:['<b>الفكرة:</b> بعد معرفة تركيب الجين وتخليق البروتين أصبح ممكنًا عزل جين مرغوب وعمل ملايين النسخ منه داخل خلية بكتيرية أو خميرة، وتحليل تتابعه، ومقارنته بين الأفراد، ونقله بين الأنواع. هذه الهندسة الوراثية. في 1979 صنع خورانا جينًا صناعيًا، واليوم تصنع آلات قطعًا قصيرة من DNA بالتتابع المطلوب.',
'<b>التهجين:</b> برفع حرارة DNA إلى نحو 100 م تنكسر الروابط الهيدروجينية فيصير الشريطان مفردين. وعند التبريد يتزاوج كل شريط مع شريط مكمل. يمكن لأي شريطين مفردين من DNA أو RNA تكوين شريط مزدوج إذا وجد بهما تتابعات مكملة ولو قصيرة. وشدة الالتصاق تتوقف على درجة التكامل، وتقاس بالحرارة اللازمة للفصل. يستخدم التهجين في: (1) كشف جين معين وكميته في المحتوى الجيني بشريط مفرد مشع (مجس) مكمل للجين. (2) تحديد العلاقات التطورية: كلما زاد التشابه زادت درجة التهجين.',
'<b>إنزيمات القصر:</b> بكتيريا تقطع DNA الفيروس الغريب في مواقع محددة. لا تقطع DNA البكتيريا نفسها لأن إنزيمات معدلة تضيف مجموعة ميثيل CH3 إلى مواقع التعرف. عزل أكثر من 250 إنزيمًا، كل منها يتعرف على تتابع من 4 إلى 7 نيوكليوتيدات ويقطع عنده، والتتابع يقرأ بنفس الترتيب في الاتجاه 5 إلى 3 على الشريطين. بعضها يترك أطرافًا مفردة لاصقة تتزاوج مع أي قطعة قطعت بنفس الإنزيم، ويربطها إنزيم الربط.',
'<b>استنساخ DNA:</b> تقطع القطعة المطلوبة والبلازميد بنفس إنزيم القصر فيتكون أطراف لاصقة، ويربط إنزيم الربط بينهما فيتكون بلازميد معاد الاتحاد. يدخل البلازميد البكتيريا فيتضاعف معها، ثم تكسر الخلايا ويقطع الجين بنفس الإنزيم ويفصل بالطرد المركزي فتتوفر نسخ كثيرة.',
'<b>عزل جين من mRNA:</b> الأفضل البدء بالخلايا التي ينشط فيها الجين (خلايا بنكرياس بيتا للأنسولين، وخلايا الدم الحمراء المكونة للهيموجلوبين) لوجود كمية كبيرة من mRNA. يستخدم الباحث إنزيم النسخ العكسي (من فيروسات RNA) لبناء DNA مكمل على mRNA، ثم يبنى الشريط الثاني بإنزيم البلمرة.',
'<b>PCR:</b> جهاز يضاعف قطع DNA آلاف المرات في دقائق بإنزيم تاك بوليميريز الذي يتحمل الحرارة المرتفعة. مكوناته: DNA القالب، إنزيم تاك، نيوكليوتيدات، بوادئ، محلول منظم.'],
sum:['تهجين: فصل بالحرارة ثم تزاوج بحسب التكامل.','إنزيمات القصر تقطع تتابعات محددة وتترك أطرافًا لاصقة، والربط يصلها.','استنساخ: قطعة + بلازميد بنفس الإنزيم + ligase.','النسخ العكسي يبني DNA من mRNA، وPCR يضاعف.'],
q:[{q:'إنزيم يبني DNA من RNA:',o:['النسخ العكسي','الربط','القصر','الهيليكيز'],a:0},{q:'يعمل تاك بوليميريز في:',o:['حرارة مرتفعة','الثلج','الظلام فقط','الماء فقط'],a:0}],
ext:['<b>خطأ شائع:</b> إنزيم القصر لا يفصل الشريطين بل يقطع الهيكل عند موقع محدد.','<b>فكرة امتحان:</b> وضح خطوات استنساخ جين في بلازميد.','<b>فكرة امتحان:</b> علل: DNA البكتيريا لا يتحلل بإنزيمات القصر الخاصة بها.'],
qb:[
Q(1,'يفصل التسخين إلى 100 م شريطي DNA بكسر:',['الروابط الهيدروجينية','الببتيدية','الفوسفاتية','التساهمية بين السكر والفوسفات'],0,['صحيح.','خطأ: في البروتين.','خطأ: تبقى سليمة.','خطأ: تبقى.'],'ينفصل الشريطان.'),
Q(1,'تعرف إنزيمات القصر تتابعًا طوله نحو:',['4 إلى 7 نيوكليوتيدات','100','2 فقط','1000'],0,['صحيح.','خطأ: أطول بكثير.','خطأ: أقصر.','خطأ: أطول.'],'قصير.'),
Q(1,'الإنزيم الذي يربط قطع DNA:',['الربط','القصر','تاك','النسخ العكسي'],0,['صحيح.','خطأ: يقطع.','خطأ: يضاعف.','خطأ: يصنع DNA من RNA.'],'ligase.'),
Q(1,'مواد الجين معاد الاتحاد تدخل البكتيريا غالبًا في:',['بلازميد','نواة','ميتوكوندريا','ريبوسوم'],0,['صحيح.','خطأ: البكتيريا لا تحوي نواة حقيقية.','خطأ: الميتوكوندريا ليست الوسيلة الشائعة.','خطأ: الريبوسوم ليس DNA فلا يحمل الجين.'],'ناقل.'),
Q(2,'الأطراف اللاصقة تتزاوج لأنها:',['مفردة ومتكاملة القواعد','متماثلة','فوسفات فقط','بروتين'],0,['صحيح.','خطأ: القطع المتماثلة لا تتزاوج بل تتزاوج المتكاملة.','خطأ: الفوسفات وحده لا يسبب التزاوج.','خطأ: الأطراف ليست بروتينًا.'],'نفس الإنزيم.'),
Q(2,'لا تقطع إنزيمات القصر DNA البكتيريا لأن:',['مواقعه معدلة بالميثيل','لا مواقع فيه','لا يوجد إنزيم','DNA مفرد'],0,['صحيح.','خطأ: توجد.','خطأ: موجود.','خطأ: مزدوج.'],'إنزيم معدل.'),
Q(2,'يستخدم التهجين لتحديد القرابة لأن:',['زيادة التشابه تزيد الارتباط','الحرارة تتغير','DNA واحد','البروتين مشترك'],0,['صحيح.','خطأ: تغير الحرارة ليس أساس القرابة.','خطأ: DNA يختلف بين الأنواع ولهذا نقيس التشابه.','خطأ: البروتين المشترك ليس أساس التهجين.'],'تتابعات متشابهة.'),
Q(2,'لبناء DNA مكمل لـ mRNA نستخدم:',['النسخ العكسي','البلمرة وحدها','الربط','القصر'],0,['صحيح.','خطأ: تحتاج شريط DNA.','خطأ: يربط.','خطأ: يقطع.'],'cDNA.'),
Q(3,'علل: يبدأ عزل جين الأنسولين بخلايا البنكرياس.',['لوجود كمية كبيرة من mRNA الخاص به','لأن الجين غير موجود في غيرها','لأنها بلا بروتين','لأنها صغيرة'],0,['صحيح.','خطأ: الجين موجود في كل الخلايا.','خطأ: تحتوي بروتينات.','خطأ: غير ذي صلة.'],'خلايا بيتا.'),
Q(3,'علل: يستخدم تاك بوليميريز في PCR.',['لأنه يتحمل الحرارة العالية اللازمة لفصل الشريطين','لأنه رخيص','لأنه يقطع','لأنه من RNA'],0,['صحيح.','خطأ: السعر ليس سبب اختياره.','خطأ: بوليميريز يبني ولا يقطع.','خطأ: تاك إنزيم بروتيني من بكتيريا وليس RNA.'],'دورات تسخين.'),
Q(3,'علل: تحتاج قطعتان مختلفتان للقطع بالإنزيم نفسه.',['ليكون لهما أطراف لاصقة متكاملة','لتزيد الحرارة','لتصبح بروتينًا','لتقصر'],0,['صحيح.','خطأ: زيادة الحرارة ليست هدف القطع.','خطأ: القطع لا يحول القطعة إلى بروتين.','خطأ: التقصير ليس هدف استخدام قطعتين.'],'الربط بعدها.'),
Q(4,'عينتان DNA، الأولى تحتاج 85 م لفصلها بعد التهجين مع الثانية، وأخرى 70 م. أيهما أقرب تطوريًا؟',['الأولى لأنها أكثر تكاملًا','الثانية','لا فرق','لا يمكن'],0,['صحيح.','خطأ: أقل التصاقًا.','خطأ: تختلف.','خطأ: يقاس بالحرارة.'],'شدة الالتصاق.'),
Q(4,'تتابع قطع GAATTC. ماذا يقرأ الشريط المقابل في اتجاه 5 إلى 3؟',['GAATTC','CTTAAG','TTAAGG','AAGCTT'],0,['صحيح: تتابع متماثل.','خطأ: هذا قراءة 3 إلى 5.','خطأ: ليس.','خطأ: موقع آخر.'],'متماثل.')]});
BL(U,T,O,{t:'6-5 DNA معاد الاتحاد والجينوم البشري',
long:['<b>التعريف:</b> إدخال جزء من DNA كائن حي في خلايا كائن آخر. تطبيقاته: (أ) إنتاج بروتينات مفيدة تجاريًا: في 1982 رخصت الولايات المتحدة أول بروتين بهذه التقنية وهو الأنسولين البشري لمرضى السكر، وكان يستخلص قبلها من بنكرياس الماشية والخنازير ولا يناسب بعض المرضى. (ب) الإنترفيرونات: بروتينات توقف تضاعف الفيروسات، تبنى في الخلايا المصابة وتحمي المجاورة. كانت نادرة وغالية، ثم أدخلت جيناتها في بكتيريا فصارت رخيصة. (ج) محاصيل مقاومة للمبيدات والأمراض، ومحاولات نقل جينات تثبيت النيتروجين إلى محاصيل أخرى لتقليل الأسمدة. (د) نقل جينات بين الحشرات والفئران كما في صفة لون العين وهرمون النمو. وتعديل جينوم بكتيريا لإنتاج أنتيجينات لتصنيع لقاحات آمنة. والعلاج الجيني بإدخال نسخ طبيعية لعلاج العيوب الوراثية يثير جدلًا لخطورته المحتملة.',
'<b>مشروع الجينوم البشري:</b> جهد دولي من 1990 إلى 2003 لدراسة تتابع الجينات على الصبغيات البشرية ومعرفة تتابع النيوكليوتيدات. عدد الجينات نحو 25000 جين على 23 صبغيًا، والمعلومات متاحة للمجتمع العلمي.',
'<b>الاستفادة:</b> (1) معرفة جينات الأمراض الوراثية الشائعة والنادرة، (2) معرفة جينات عجز الأعضاء عن أداء وظائفها، (3) تصنيع عقاقير بلا آثار جانبية، (4) دراسة تطور الكائنات بمقارنة الجينوم البشري بجينات غيرها.'],
sum:['أول بروتين معاد الاتحاد: الأنسولين 1982.','الإنترفيرون يوقف الفيروسات.','مشروع الجينوم 1990 إلى 2003: نحو 25000 جين على 23 صبغيًا.','فوائد: أمراض وراثية، عقاقير، تطور.'],
q:[{q:'أول بروتين أنتج تجاريًا بـ DNA معاد الاتحاد:',o:['الأنسولين','الهيموجلوبين','الكولاجين','الكيراتين'],a:0},{q:'عدد الجينات البشري التقريبي:',o:['25000','1000','1000000','100'],a:0}],
ext:['<b>خطأ شائع:</b> الإنترفيرون لا يقتل الفيروس مباشرة بل يوقف تضاعفه.','<b>فكرة امتحان:</b> اذكر ثلاث فوائد لمشروع الجينوم.','<b>فكرة امتحان:</b> علل: يقاوم الباحثون العلاج الجيني ويتحفظ عليه كثيرون.'],
qb:[
Q(1,'الإنترفيرونات تعمل على:',['إيقاف تضاعف الفيروسات','قتل البكتيريا','تكوين العضلات','نقل الأكسجين'],0,['صحيح.','خطأ: لا تقتل البكتيريا.','خطأ: ليست تركيبية.','خطأ: وظيفة الهيموجلوبين.'],'تحمي الخلايا المجاورة.'),
Q(1,'استغرق مشروع الجينوم البشري الفترة:',['1990 إلى 2003','1950 إلى 1960','2010 إلى 2020','1900 إلى 1910'],0,['صحيح.','خطأ: قبل المشروع.','خطأ: بعد انتهائه.','خطأ: قبل بكثير.'],'دولي.'),
Q(1,'أول أنسولين بشري معاد الاتحاد رخص في عام:',['1982','1928','1979','2003'],0,['صحيح.','خطأ: عام جريفث.','خطأ: عام خورانا.','خطأ: نهاية المشروع.'],'بروتين تجاري.'),
Q(1,'عدد الصبغيات في المجموعة المفردة للجينوم البشري:',['23','46','44','22'],0,['صحيح.','خطأ: العدد الثنائي.','خطأ: عدد جسمية في الجسدية.','خطأ: ينقص الجنسي.'],'25000 جين.'),
Q(2,'قبل DNA معاد الاتحاد كان الأنسولين يستخلص من:',['بنكرياس الماشية والخنازير','الدم','الكبد البشري','النبات'],0,['صحيح.','خطأ: ليس المصدر.','خطأ: ليس المصدر.','خطأ: ليس المصدر.'],'ولا يناسب بعض المرضى.'),
Q(2,'فائدة معرفة جينات الجينوم:',['فهم الأمراض الوراثية وتصنيع عقاقير','زيادة طول الجينات','إلغاء الطفرات','تغيير الشفرة'],0,['صحيح.','خطأ: غير ممكن.','خطأ: لا تلغى.','خطأ: ثابتة.'],'تطبيقات طبية.'),
Q(2,'لماذا صار الإنترفيرون رخيصًا؟',['لإنتاجه من بكتيريا حملت جيناته','لأنه يستخلص أسهل','لأنه صناعي بلا جين','لأنه ماء'],0,['صحيح.','خطأ: كان عسيرًا.','خطأ: يحتاج الجين.','خطأ: غير صحيح.'],'ثمانينيات.'),
Q(2,'مجال تثبيت النيتروجين في المحاصيل يهدف إلى:',['تقليل الأسمدة وتلوث المياه','زيادة الأسمدة','تغيير لون الثمار','زيادة المياه'],0,['صحيح.','خطأ: العكس.','خطأ: ليس الهدف.','خطأ: ليس الهدف.'],'من البقول.'),
Q(3,'علل: يعارض بعض الناس العلاج الجيني.',['لأنه قد يكون خطرًا أو يستخدم لأغراض أخرى','لأنه لا يعمل','لأنه رخيص','لأنه قديم'],0,['صحيح.','خطأ: ليس السبب المذكور.','خطأ: ليس السبب.','خطأ: ليس السبب.'],'جدل علمي وأخلاقي.'),
Q(3,'علل: دراسة الجينوم تفيد دراسة التطور.',['بمقارنة جينات الإنسان بجينات الكائنات الأخرى','لأن الجينات تختفي','لأن لكل كائن جينوم مختلف تمامًا','لأن الصبغيات واحدة'],0,['صحيح.','خطأ: لا تختفي.','خطأ: متشابه في أجزاء.','خطأ: تختلف.'],'تشابه أكبر قرابة.'),
Q(3,'علل: أدخل الباحثون جينات الإنترفيرون في بكتيريا.',['لأن البكتيريا تتضاعف بسرعة وتنتج الكمية المطلوبة','لأنها تفرز الأنسولين','لأنها بشرية','لأنها بلا DNA'],0,['صحيح.','خطأ: ليس السبب.','خطأ: ليست بشرية.','خطأ: لها DNA.'],'إنتاج رخيص.'),
Q(4,'اقتراح إدخال جين مقاومة مبيد أعشاب في محصول تقنيته الأقرب:',['DNA معاد الاتحاد','التهجين الجنسي فقط','الانتخاب الطبيعي','التضاعف'],0,['صحيح.','خطأ: لا ينقل جينًا من نوع بعيد.','خطأ: لا يتحكم فيه.','خطأ: ليس لنقل جين.'],'جينات من مصدر مختلف.'),
Q(4,'ماذا يعني أن الجينوم البشري يحتوي نحو 25000 جين فقط رغم تعقيد الإنسان؟',['كمية DNA وعدد الجينات لا يفسران التعقيد وحدهما','أن الإنسان بسيط','أن الباقي RNA','أن المشروع خطأ'],0,['صحيح.','خطأ: غير صحيح.','خطأ: ليس التفسير.','خطأ: غير صحيح.'],'مرتبط بالفصل السابق.')]});
BFIX(SUBJ_BI.units[SUBJ_BI.units.length-1]);
})();


;
/* ===== bi_7a.js ===== */
(function(){const Q=BQ,U='b7',T='الفصل 7: الأحياء وعلوم الأرض',O='علم الجيولوجيا وتركيب الأرض، التراكيب الجيولوجية (الطيات والفوالق والفواصل)، عدم التوافق، المعادن، الصخور النارية والرسوبية والمتحولة، دورة الصخور';
BL(U,T,O,{t:'7-1 علم الجيولوجيا وتركيب الأرض',
long:['<b>علم الجيولوجيا:</b> هو العلم الذي يدرس الأرض: مكوناتها وتركيبها الداخلي وتاريخها والعمليات التي تغيرها. له فروع كثيرة، ويفيد في البحث عن الماء والبترول والخامات وفي تصميم المشروعات الهندسية والتنبؤ بالأخطار الطبيعية.',
'<b>طبقات الأرض:</b> تنقسم الأرض إلى ثلاث طبقات رئيسية: القشرة (الطبقة الخارجية الرقيقة الصلبة)، والوشاح (طبقة سميكة تحت القشرة)، واللب (مركز الأرض).',
'<b>التراكيب الجيولوجية:</b> تراكيب أولية تتكون مع تكوّن الصخر نفسه (مثل التطبق في الصخور الرسوبية)، وتراكيب ثانوية تنشأ بعد تكوّن الصخر بسبب قوى تؤثر فيه (الطيات والفوالق والفواصل).'],
sum:['الجيولوجيا علم دراسة الأرض.','الأرض: قشرة، وشاح، لب.','التراكيب الأولية تتكون مع الصخر، والثانوية بعده بفعل قوى.'],
q:[{q:'أي مما يلي تركيب ثانوي؟',o:['الطية','التطبق في الصخر الرسوبي','تكوّن البلورات عند تجمد الصهير','ترتيب الرواسب في طبقات عند ترسبها'],a:0},{q:'الطبقة الخارجية الرقيقة الصلبة للأرض:',o:['القشرة','الوشاح','اللب','الغلاف المائي'],a:0}],
ext:['<b>فكرة:</b> التركيب الأولي يحمل تاريخ تكوّن الصخر، والثانوي يحمل تاريخ القوى التي أثرت فيه بعد ذلك.'],
qb:[
Q(1,'الجيولوجيا هي علم:',['دراسة الأرض وتركيبها وتاريخها','دراسة الكائنات الدقيقة فقط','دراسة الفلك والنجوم فقط','دراسة المناخ اليومي فقط'],0,['صحيح: يشمل مكونات الأرض وعملياتها.','خطأ: هذا علم الأحياء الدقيقة وهو ليس مجال الجيولوجيا.','خطأ: الفلك يدرس الأجرام السماوية، والجيولوجيا تدرس الأرض نفسها.','خطأ: الأرصاد تدرس الطقس، أما الجيولوجيا فتدرس الصخور والتراكيب والتاريخ.'],'الجيولوجيا = علم الأرض.'),
Q(1,'ترتيب طبقات الأرض من الخارج إلى الداخل:',['قشرة ثم وشاح ثم لب','لب ثم وشاح ثم قشرة','وشاح ثم قشرة ثم لب','قشرة ثم لب ثم وشاح'],0,['صحيح.','خطأ: هذا الترتيب معكوس، فالقشرة هي الطبقة الخارجية.','خطأ: القشرة هي السطح الخارجي وليس الوشاح.','خطأ: الوشاح يقع بين القشرة واللب وليس بعد اللب.'],'من السطح للمركز.'),
Q(1,'أي طبقة تقع في مركز الأرض؟',['اللب','القشرة','الوشاح','الغلاف الجوي'],0,['صحيح.','خطأ: القشرة هي الطبقة الخارجية.','خطأ: الوشاح يحيط باللب ولا يقع في المركز.','خطأ: الغلاف الجوي خارج الأرض الصلبة.'],'اللب في المركز.'),
Q(1,'التركيب الأولي في الصخور:',['يتكون أثناء تكوّن الصخر نفسه','ينشأ بعد تكوّن الصخر بقوى ضغط','يتكون فقط بالزلازل','لا يوجد في أي صخر'],0,['صحيح.','خطأ: هذا وصف التركيب الثانوي.','خطأ: الزلازل ترتبط بالفوالق وهي تراكيب ثانوية.','خطأ: مثل التطبق موجود في الصخور الرسوبية.'],'أولي = مع التكوّن.'),
Q(2,'أي تركيب يعد من التراكيب الثانوية؟',['الفالق','التطبق','الطبقات الأفقية عند الترسيب','تبلور المعادن في الصهير'],0,['صحيح: ينشأ بعد تكوّن الصخر بفعل قوى.','خطأ: التطبق يتكون مع ترسيب الرواسب.','خطأ: الطبقات الأفقية عند الترسيب تركيب أولي.','خطأ: التبلور عملية تكوّن للصخر النارية وليس تشوهًا لاحقًا.'],'الفالق والطية والفاصل ثانوية.'),
Q(2,'تفيد دراسة الجيولوجيا في كل ما يلي عدا:',['تحديد نوع فصيلة الدم','البحث عن البترول والمياه الجوفية','تصميم المشروعات الهندسية','الاستدلال على الخامات'],0,['صحيح: هذا ليس من مجال الجيولوجيا.','خطأ: هذا من أهم تطبيقاتها.','خطأ: تحتاج المشروعات الهندسية لمعرفة التراكيب والصخور.','خطأ: الجيولوجيون يبحثون عن الخامات.'],'الفصيلة مجال طبي.'),
Q(2,'لماذا يهتم مهندس السدود بالتراكيب الجيولوجية؟',['لأن الفوالق والفواصل قد تسرب الماء أو تضعف الأساس','لأن الطيات تغير لون الماء','لأن التراكيب تمنع تساقط المطر','لأن الصخور لا تتأثر بالماء'],0,['صحيح.','خطأ: الطيات لا تغير لون الماء.','خطأ: لا علاقة للتراكيب بالمطر.','خطأ: كثير من الصخور تتشقق وتتأثر بالماء.'],'ضعف الأساس وتسرب.'),
Q(2,'القشرة الأرضية مقارنة بالوشاح:',['أرق وأخف نسبيًا وهي الطبقة الخارجية','أسمك طبقة في الأرض','تقع أسفل اللب','سائلة بالكامل'],0,['صحيح.','خطأ: الوشاح أسمك من القشرة وليس العكس.','خطأ: اللب أعمق من القشرة.','خطأ: القشرة صلبة.'],'القشرة رقيقة.'),
Q(3,'الفرق الأساسي بين التراكيب الأولية والثانوية هو:',['توقيت التكوّن بالنسبة لتكوّن الصخر','لون الصخر','عدد المعادن','العمق فقط'],0,['صحيح.','خطأ: اللون ليس أساس التصنيف.','خطأ: عدد المعادن لا يحدد نوع التركيب.','خطأ: العمق ليس أساس التصنيف.'],'الأساس هو التوقيت.'),
Q(3,'صخر رسوبي به طبقات أفقية متوازية ثم ظهرت فيه شروخ مزاحة. ما نوع كل منهما؟',['الطبقات أولية والشروخ المزاحة (الفوالق) ثانوية','الطبقات ثانوية والشروخ أولية','كلاهما أولي','كلاهما ثانوي'],0,['صحيح.','خطأ: العكس هو الصحيح.','خطأ: الفوالق تنشأ بعد التكوّن.','خطأ: الطبقات تنشأ مع الترسيب.'],'تطبيق على الأولي والثانوي.'),
Q(3,'تنشأ التراكيب الثانوية عادة بسبب:',['قوى الضغط أو الشد المؤثرة في الصخور','تبخر الماء فقط','تغير لون الصخر','نمو الأحياء على السطح'],0,['صحيح.','خطأ: التبخر يكون رواسب لكنه لا يشوه الصخر.','خطأ: اللون خاصية ظاهرية.','خطأ: ليس سببًا للتشوه الجيولوجي.'],'ضغط وشد.'),
Q(4,'الطية والفالق كلاهما تركيب ثانوي. أي عبارة تفرق بينهما بدقة؟',['الطية انحناء دون كسر، والفالق كسر مع حركة نسبية','الطية كسر مع إزاحة والفالق انحناء','الطية بلا قوى والفالق بقوى','لا فرق بينهما'],0,['صحيح.','خطأ: عكس الحقيقة.','خطأ: كلاهما ناتج عن قوى.','خطأ: يختلفان في الشكل والآلية.'],'انحناء مقابل كسر.')
]});
BL(U,T,O,{t:'7-2 الطيات والفوالق والفواصل',
long:['<b>الطيات:</b> انحناءات في طبقات الصخر تنشأ من قوى ضغط. أهميتها: تحبس البترول والغاز والماء وقد تتركز فيها الخامات، وتبين العمر النسبي للطبقات، وتدل على نشاط تكتوني، وتهم المشروعات الهندسية. <b>عناصر الطية:</b> المستوى المحوري (مستوى خيالي يقسمها إلى نصفين متماثلين)، الجناحان (كتلتا الصخر على جانبيه)، المحور (خط التقاء المستوى المحوري بأي سطح تطبق). <b>أنواعها:</b> المحدبة (يميل الجناحان بعيدًا عن المركز وأقدم الطبقات في المركز) والمقعرة (يميل الجناحان نحو المركز وأحدث الطبقات في المركز).',
'<b>الفوالق:</b> كسور في كتل الصخر تحدث على امتدادها حركة نسبية. عناصرها: مستوى الفالق، والجدار المعلق (فوق المستوى)، والجدار القاعدي (تحته). تصنف حسب حركة الجدار المعلق: <b>عادي</b> (من الشد، المعلق يهبط)، <b>عكسي</b> (من الضغط، المعلق يصعد)، <b>زحزحة</b> (عكسي بمستوى شبه أفقي تنزلق فيه الصخور مسافات طويلة)، <b>أفقي الإزاحة</b> (حركة أفقية دون إزاحة رأسية). <b>الهورست</b> كتلة وسطى مرتفعة بين فالقين عاديين يميلان بعيدًا عن بعضهما، و<b>الجرابن</b> كتلة وسطى منخفضة بين فالقين يميلان نحو بعضهما. أهمية الفوالق: مصائد للبترول والماء، وينابيع حارة (حلوان وحمام فرعون)، وترسب خامات على مستواها.',
'<b>الفواصل:</b> شروخ في الصخور النارية والرسوبية والمتحولة دون إزاحة. تتباعد من سنتيمترات إلى عشرات الأمتار. استخدمها المصريون القدماء في بناء المعابد والمقابر وقطع المسلات.'],
sum:['طية محدبة: الأقدم في المركز. مقعرة: الأحدث في المركز.','عادي: المعلق يهبط. عكسي: المعلق يصعد.','هورست مرتفع وجرابن منخفض.','الفاصل شرخ بلا إزاحة.'],
q:[{q:'في الطية المحدبة تكون أقدم الطبقات:',o:['في المركز','عند الجناحين فقط','في الأعلى فقط','غير محددة'],a:0},{q:'الفالق الذي يهبط فيه الجدار المعلق:',o:['عادي','عكسي','زحزحة','أفقي الإزاحة'],a:0}],
ext:['<b>خطأ شائع:</b> الفاصل ليس فالقًا لأنه لا توجد إزاحة على جانبيه.','<b>فكرة:</b> الشد يصنع فالقًا عاديًا والضغط يصنع عكسيًا.'],
qb:[
Q(1,'الطية التي يميل جناحاها بعيدًا عن المركز:',['محدبة','مقعرة','أفقية','فالق'],0,['صحيح.','خطأ: في المقعرة يميل الجناحان نحو المركز.','خطأ: ليست نوعًا في تصنيف الطيات هنا.','خطأ: الفالق كسر وليس انحناء.'],'محدبة = بعيد.'),
Q(1,'الطية التي تكون أحدث طبقاتها في المركز:',['مقعرة','محدبة','فاصل','هورست'],0,['صحيح.','خطأ: في المحدبة الأقدم في المركز.','خطأ: الفاصل شرخ.','خطأ: الهورست جزء من الفوالق.'],'مقعرة = الأحدث بالمركز.'),
Q(1,'الفالق هو:',['كسر بحركة نسبية على امتداد مستوى الكسر','انحناء في الطبقات','شرخ بلا إزاحة','سطح تعرية'],0,['صحيح.','خطأ: هذه الطية.','خطأ: هذا الفاصل.','خطأ: هذا عدم التوافق.'],'كسر + حركة.'),
Q(1,'الفاصل في الصخور هو شرخ:',['بلا إزاحة','مع إزاحة كبيرة','يحدث في النارية فقط','يختفي في المتحولة'],0,['صحيح.','خطأ: الإزاحة تميز الفالق.','خطأ: يوجد في الأنواع الثلاثة من الصخور.','خطأ: يوجد أيضًا في المتحولة.'],'بلا إزاحة.'),
Q(2,'في الفالق العادي يتحرك الجدار المعلق:',['إلى أسفل بالنسبة للقاعدي','إلى أعلى بالنسبة للقاعدي','أفقيًا فقط','لا يتحرك'],0,['صحيح، والسبب قوى الشد.','خطأ: هذه حركة الفالق العكسي.','خطأ: هذه حركة الفالق أفقي الإزاحة.','خطأ: الفالق يتميز بالحركة النسبية.'],'عادي = هبوط.'),
Q(2,'القوى المسببة للفالق العكسي:',['ضغط','شد','تبخر','لا قوى'],0,['صحيح.','خطأ: الشد يسبب الفالق العادي.','خطأ: ليس قوة تكتونية.','خطأ: تحدث بفعل قوى.'],'عكسي = ضغط.'),
Q(2,'فالق زحزحة هو:',['عكسي بمستوى منخفض الميل تنزلق عليه الصخور مسافات طويلة','عادي بمستوى رأسي','شرخ بلا إزاحة','طية محدبة'],0,['صحيح.','خطأ: العادي مختلف في القوى والحركة.','خطأ: هذا الفاصل.','خطأ: الطية انحناء.'],'عكسي منخفض الميل.'),
Q(2,'الهورست:',['كتلة وسطى مرتفعة بين فالقين عاديين يميلان بعيدًا عن بعضهما','كتلة وسطى منخفضة','طية مقعرة','فاصل كبير'],0,['صحيح.','خطأ: هذا الجرابن.','خطأ: الطية انحناء وليست كتلة بين فالقين.','خطأ: الفاصل شرخ بلا إزاحة.'],'هورست = مرتفع.'),
Q(2,'تنشأ الينابيع الحارة مثل حلوان عادة عند:',['الفوالق التي تصعد منها المياه الجوفية','قمم الجبال البعيدة عن الفوالق','الطبقات الأفقية السليمة','الصحراء الرملية الجافة'],0,['صحيح.','خطأ: ليست القمم مصدرًا لها.','خطأ: السليمة لا تمنح ممرات صعود.','خطأ: ليس الجفاف سببها.'],'الفالق ممر.'),
Q(3,'أي استخدام قديم يرتبط بالفواصل؟',['قطع المسلات','تكوين البترول','بناء الطيات','تكوين البراكين'],0,['صحيح.','خطأ: البترول يتكون من مواد عضوية.','خطأ: الطيات تنتج عن الضغط.','خطأ: ليس بالفواصل.'],'سهلت القطع.'),
Q(3,'جرابن بين فالقين عاديين يميلان نحو بعضهما. ماذا يحدث للكتلة الوسطى؟',['تهبط','ترتفع','تبقى بلا تغير','تنثني فقط'],0,['صحيح.','خطأ: هذا الهورست.','خطأ: الحركة بسبب الفالقين.','خطأ: الانثناء خاصية الطيات.'],'جرابن = هبوط.'),
Q(3,'تتجمع الخامات مثل الكالسيت والنحاس على مستوى الفوالق لأن:',['المياه الصاعدة ترسب معادنها فيه','الفوالق تصنع المعادن من الهواء','الصخور تتبخر','الطيات تمنع الترسيب'],0,['صحيح.','خطأ: الفالق لا يصنع المعدن بل يمر عبره المحلول.','خطأ: ليس تبخر الصخور.','خطأ: الموضوع عن الفوالق وليس الطيات.'],'ترسب من محاليل.'),
Q(4,'قطاع فيه كتلة وسطى أحدث ما حولها ومحاطة بطبقات أقدم على جانبيها مع هبوط بين فالقين. التفسير الأقرب:',['جرابن','هورست','طية محدبة فقط','فالق أفقي الإزاحة'],0,['صحيح.','خطأ: الهورست تكون كتلته مرتفعة.','خطأ: المحدبة في المركز أقدم.','خطأ: بلا إزاحة رأسية، ولا تتكون كتلة هابطة.'],'ربط الشكل بالنوع.')
]});
BL(U,T,O,{t:'7-3 عدم التوافق',
long:['<b>عدم التوافق:</b> سطح تعرية أو توقف ترسيب يفصل مجموعتين من الصخور، ويدل على فجوة زمنية قد تبلغ عشرات الملايين من السنين.',
'<b>أدلته:</b> طبقة كونجلوميرات مباشرة فوق السطح، تغير مفاجئ في محتوى الحفريات، اختلاف ميل الطبقات على جانبي السطح، وجود تراكيب أو اندساسات نارية في الطبقات السفلى دون العليا.',
'<b>أنواعه:</b> (1) غير متوافق نارى أو متحول (nonconformity): صخور رسوبية فوق صخور نارية أو متحولة. (2) زاوي: طبقات أقدم مائلة تعلوها أحدث أفقية أو تختلف معها في الميل. (3) غير متوافق متواز (disconformity): طبقات رسوبية متوازية أفقية بينها فجوة زمنية تعرف بالحفريات.'],
sum:['سطح عدم التوافق = فجوة زمنية.','نارى/متحول: رسوبي فوق نارى.','زاوي: اختلاف ميل.','متواز: تتوازى الطبقات وتعرف بالحفريات.'],
q:[{q:'عدم التوافق الزاوي يتميز بـ:',o:['اختلاف ميل الطبقات على جانبي السطح','تطابق الميل تمامًا','وجود صخور نارية فقط','عدم وجود فجوة'],a:0},{q:'الدليل على فجوة زمنية بين طبقتين:',o:['تغير مفاجئ في الحفريات','تشابه كامل في الحفريات','غياب السطح','تشابه الألوان'],a:0}],
ext:['<b>فكرة:</b> الفجوة تعني أن زمنًا من تاريخ الأرض غير مسجل في هذا المكان.'],
qb:[
Q(1,'سطح عدم التوافق يفصل بين:',['مجموعتين صخريتين بينهما فجوة زمنية','طبقتين متتابعتين دون فجوة','معدنين','فالقين'],0,['صحيح.','خطأ: التتابع المستمر يسمى توافقًا.','خطأ: يتعلق بصخور.','خطأ: ليس خاصًا بالفوالق.'],'فجوة زمنية.'),
Q(1,'أي مما يلي دليل على عدم التوافق؟',['كونجلوميرات قاعدية فوق السطح','انتظام الحفريات','تطابق الميل','غياب كل الصخور'],0,['صحيح.','خطأ: الحفريات تتغير فجأة.','خطأ: الميل يختلف غالبًا.','خطأ: الدليل وجود طبقة كونجلوميرات وليس غياب الصخور.'],'الكونجلوميرات.'),
Q(1,'الصخور الرسوبية فوق نارية أو متحولة تمثل:',['عدم توافق نارى أو متحول (nonconformity)','عدم توافق زاوي','فالقًا','طية'],0,['صحيح.','خطأ: الزاوي بين مجموعتين مختلفتي الميل.','خطأ: الفالق كسر.','خطأ: الطية انحناء.'],'رسوبي فوق نارى أو متحول.'),
Q(2,'عدم التوافق الزاوي:',['طبقات أقدم مائلة وأحدث أفقية فوقها','طبقات كلها أفقية متوازية','نارية فقط','لا يحتاج تعرية'],0,['صحيح.','خطأ: هذا المتواز.','خطأ: يحتاج رسوبيات.','خطأ: يسبقه ميل وتعرية.'],'زاوي = ميل.'),
Q(2,'عدم التوافق المتواز يعرف بدقة عن طريق:',['الحفريات','ميل الطبقات','وجود نارية','لون الصخر'],0,['صحيح.','خطأ: الميل متطابق فيه.','خطأ: ليس شرطًا.','خطأ: اللون لا يدل على الزمن.'],'الطبقات متوازية.'),
Q(2,'تغير مفاجئ في الحفريات بين طبقتين يدل على:',['فجوة زمنية','ترسيب مستمر','عدم وجود حياة','فالق فقط'],0,['صحيح.','خطأ: الترسيب المستمر يعطي تدرجًا.','خطأ: هناك حفريات.','خطأ: ليس بالضرورة.'],'نقص سجل.'),
Q(2,'قد تبلغ مدة الفجوة في سطح عدم التوافق:',['عشرات الملايين من السنين','ساعات','أيام','عدة سنوات فقط'],0,['صحيح.','خطأ: غير كافية لتكوّن الفجوة.','خطأ: غير كافية.','خطأ: عدد قليل جدًا.'],'ملايين السنين.'),
Q(3,'طبقات رسوبية مائلة تعلوها طبقات أفقية أحدث. الترتيب الصحيح للأحداث:',['ترسيب ثم إمالة ثم تعرية ثم ترسيب جديد','ترسيب أفقي فقط','تعرية ثم ترسيب ثم إمالة','لا يمكن'],0,['صحيح.','خطأ: وجود الميل يعني حدوث قوى.','خطأ: يجب وجود طبقات أقدم قبل التعرية.','خطأ: يمكن الاستنتاج.'],'ترتيب الأحداث.'),
Q(3,'الفرق بين عدم التوافق الزاوي والمتواز:',['ميل الطبقات مختلف في الزاوي ومتوازٍ في المتواز','لا فرق','المتواز بين نارية','الزاوي دون فجوة'],0,['صحيح.','خطأ: يختلفان في الميل.','خطأ: المتواز بين رسوبيتين.','خطأ: كلاهما فيه فجوة.'],'ميل مقابل توازٍ.'),
Q(3,'وجود اندساس ناري في الطبقات السفلى ولا يمتد للعليا يعني:',['العليا ترسبت بعد الاندساس وفصلتهما سطح عدم توافق','العليا أقدم','لا دليل','الاندساس لم يحدث'],0,['صحيح.','خطأ: العليا أحدث.','خطأ: هذا من أدلة عدم التوافق.','خطأ: الاندساس موجود في الطبقات السفلى فعلًا.'],'دليل على الفجوة.'),
Q(4,'سطح عدم التوافق يشبه صفحات مقطوعة من كتاب لأنه:',['يدل على زمن لم يسجل في الصخر','يضيف طبقات','يجعل الحفريات أكثر','يدل على عدم وجود صخر'],0,['صحيح.','خطأ: لا يضيف.','خطأ: يغير الحفريات.','خطأ: يوجد صخر قبله وبعده.'],'فجوة السجل.')
]});
BFIX(SUBJ_BI.units[SUBJ_BI.units.length-1]);})();


;
/* ===== bi_7b.js ===== */
(function(){const Q=BQ,U='b7',T='الفصل 7: الأحياء وعلوم الأرض',O='علم الجيولوجيا وتركيب الأرض، التراكيب الجيولوجية (الطيات والفوالق والفواصل)، عدم التوافق، المعادن، الصخور النارية والرسوبية والمتحولة، دورة الصخور';
BL(U,T,O,{t:'7-4 المعادن: التركيب والنظم البلورية والخواص',
long:['<b>المعدن:</b> مادة صلبة غير عضوية طبيعية لها تركيب كيميائي محدد وشكل بلوري مميز. بعض المعادن من عنصر واحد (ذهب، نحاس، كبريت، جرافيت والماس من الكربون)، وأغلبها من عنصرين أو أكثر (كوارتز SiO2، كالسيت CaCO3). ثمانية عناصر فقط تكوّن نحو 98.5% من وزن القشرة، وأكثرها الأكسجين ثم السيليكون ثم الألومنيوم. والمعادن المهمة أقل من 30 معدنًا شائعًا.',
'<b>مجموعات المعادن:</b> السيليكات (الأكثر انتشارًا)، الكربونات، الأكاسيد، الكبريتيدات، الكبريتات، العناصر المنفردة.',
'<b>البلورة:</b> جسم هندسي له أسطح مستوية تسمى الأوجه، وتنتج من ترتيب منتظم متكرر لذرات المعدن. مثال: الهاليت NaCl بنظام مكعب. <b>عناصر دراسة البلورات:</b> أطوال المحاور البلورية، والزوايا بينها (α β γ)، ومحور التماثل (خط تتكرر حوله الأوجه مرتين فأكثر في دورة كاملة)، ومستوى التماثل (يقسم البلورة لنصفين متشابهين كالمرآة).',
'<b>النظم البلورية السبعة:</b> مكعبي (a=a=a وكل الزوايا 90)، رباعي (a=a≠c)، معيني قائم (a≠b≠c وكلها 90)، أحادي الميل (زاويتان 90 وواحدة لا)، ثلاثي الميل (لا زاوية 90 ولا مستوى تماثل)، سداسي (أربعة محاور: ثلاثة أفقية متساوية تتقاطع بزوايا 60 ورابع رأسي مختلف، محور سداسي)، ثلاثي (محور رأسي ثلاثي ولا مستوى تماثل أفقي). معظم المعادن أحادية الميل.',
'<b>الخواص الفيزيائية:</b> بصرية: البريق (فلزي كالبيريت والجالينا والذهب، ولا فلزي كالزجاجي في الكوارتز، واللؤلؤي في الفلسبار، والترابي في الكاولينيت)، واللون (قليل الأهمية في التعريف بسبب الشوائب)، والمخدش (لون المسحوق على خزف غير مصقول وهو ثابت)، وعرض الألوان. تماسكية: الصلادة (مقياس موس 1 إلى 10: تلك، جبس، كالسيت، فلوريت، أباتيت، أرثوكلاز، كوارتز، توباز، كورندوم، ماس)، والانفصام (على سطوح ضعيفة الترابط: اتجاه واحد في الميكا، وعدة اتجاهات في الهاليت والجالينا، وغيابه في الكوارتز مع كسر محاري)، والقابلية للطرق والسحب (ذهب وفضة ونحاس). وهناك الوزن النوعي (الجالينا 7.5 والذهب 19.3) والمغناطيسية (الماجنيتيت).'],
sum:['معدن: صلب طبيعي غير عضوي تركيبه محدد وبلوراته منتظمة.','7 نظم بلورية، والأحادي الميل الأكثر.','المخدش أدق من اللون.','الكوارتز 7 والماس 10 في موس.'],
q:[{q:'الخاصية الأكثر ثباتًا للتعرف على المعدن من بين اللون والمخدش:',o:['المخدش','اللون','البريق اللؤلؤي','الشفافية'],a:0},{q:'معدن بلا انفصام وله كسر محاري:',o:['الكوارتز','الميكا','الهاليت','الجالينا'],a:0}],
ext:['<b>خطأ شائع:</b> الصلادة لا تعني المتانة، فالماس أصلد المعادن لكنه قد ينكسر بالطرق.','<b>فكرة:</b> يخدش المعدن ذو الرقم الأعلى كل ما هو أقل منه.'],
qb:[
Q(1,'أي مما يلي ليس شرطًا في تعريف المعدن؟',['أن يكون سائلاً','صلب','غير عضوي','تركيب كيميائي محدد'],0,['صحيح: المعدن صلب.','خطأ: هذا شرط في التعريف.','خطأ: شرط في التعريف.','خطأ: شرط في التعريف.'],'صلب.'),
Q(1,'الماس والجرافيت يتركبان من عنصر:',['الكربون','الكبريت','السيليكون','الحديد'],0,['صحيح.','خطأ: الكبريت معدن منفرد مستقل.','خطأ: السيليكون في الكوارتز.','خطأ: الحديد في الهيماتيت والماجنيتيت.'],'كربون.'),
Q(1,'الصيغة الكيميائية للكوارتز:',['SiO2','CaCO3','NaCl','Fe2O3'],0,['صحيح.','خطأ: هذه الكالسيت.','خطأ: هذه الهاليت.','خطأ: هذه الهيماتيت.'],'SiO2.'),
Q(1,'أكثر مجموعات المعادن انتشارًا في القشرة:',['السيليكات','الكربونات','الكبريتات','العناصر المنفردة'],0,['صحيح.','خطأ: أقل انتشارًا من السيليكات.','خطأ: أقل بكثير.','خطأ: نادرة نسبيًا.'],'السيليكات.'),
Q(1,'أكثر العناصر وفرة في القشرة بالوزن:',['الأكسجين','الحديد','الصوديوم','الكالسيوم'],0,['صحيح.','خطأ: الحديد نحو 5%.','خطأ: نحو 2.8%.','خطأ: نحو 3.6%.'],'الأكسجين ثم السيليكون.'),
Q(2,'النظام البلوري الذي ينتمي إليه الهاليت:',['مكعبي','سداسي','ثلاثي الميل','أحادي الميل'],0,['صحيح.','خطأ: السداسي له أربعة محاور.','خطأ: الثلاثي الميل بلا زاوية 90.','خطأ: ليس الهاليت.'],'ملح الطعام مكعب.'),
Q(2,'النظام الذي لا يحتوي على أي مستوى تماثل:',['ثلاثي الميل','مكعبي','رباعي','معيني قائم'],0,['صحيح.','خطأ: المكعبي أعلى تماثلاً.','خطأ: فيه مستويات.','خطأ: فيه مستويات.'],'ثلاثي الميل.'),
Q(2,'النظام الذي ينتمي إليه معظم المعادن:',['أحادي الميل','مكعبي','ثلاثي','رباعي'],0,['صحيح.','خطأ: المكعبي بنظام أشهر في الملح.','خطأ: ليس الأكثر.','خطأ: ليس الأكثر.'],'أحادي الميل.'),
Q(2,'مسحوق المعدن على خزف غير مصقول يسمى:',['المخدش','البريق','الانفصام','الوزن النوعي'],0,['صحيح.','خطأ: البريق انعكاس الضوء.','خطأ: الانفصام انكسار على سطوح مستوية.','خطأ: كثافة نسبية.'],'لون المسحوق.'),
Q(2,'البيريت لونه ذهبي لكن مخدشه:',['أسود','أبيض','أحمر','ذهبي'],0,['صحيح.','خطأ: الأبيض للكوارتز.','خطأ: الأحمر للهيماتيت.','خطأ: المخدش لا يطابق اللون هنا.'],'اللون خادع.'),
Q(2,'أي المعادن أصلد؟',['الماس','الكوارتز','الكالسيت','الجبس'],0,['صحيح: 10.','خطأ: 7.','خطأ: 3.','خطأ: 2.'],'ماس 10.'),
Q(3,'قطعة زجاج صلادتها 5.5 تخدش:',['الكالسيت والجبس والأباتيت','الكوارتز','التوباز','الكورندوم'],0,['صحيح.','خطأ: الكوارتز صلادته 7.','خطأ: 8.','خطأ: 9.'],'تخدش الأقل منها.'),
Q(3,'الميكا تنفصم في:',['اتجاه واحد صفائحيًا','ثلاثة اتجاهات','لا تنفصم','اتجاه رباعي'],0,['صحيح.','خطأ: هذا مثل الهاليت.','خطأ: هذا الكوارتز.','خطأ: لا يوصف بذلك.'],'صفائح.'),
Q(3,'لماذا لا يعتمد على اللون وحده في تعريف الكوارتز؟',['تغيره بالشوائب','لأنه لا لون له أبدًا','لأن لون الكوارتز لا يتغير','لأن اللون ثابت دائمًا'],0,['صحيح: كالوردي والبنفسجي واللبني.','خطأ: يوجد له ألوان.','خطأ: يتغير.','خطأ: يتغير.'],'شوائب.'),
Q(3,'خاصية الطرق والسحب تتميز بها:',['الذهب والفضة والنحاس','الكوارتز','الهاليت','الجبس'],0,['صحيح.','خطأ: هشة.','خطأ: هش.','خطأ: هش.'],'الفلزات.'),
Q(4,'معدن بريقه فلزي ومخدشه أسود ووزنه النوعي مرتفع. أقرب إجابة:',['الجالينا','الكوارتز','الجبس','الفلسبار'],0,['صحيح: وزنها 7.5.','خطأ: بريقه زجاجي.','خطأ: هش وخفيف.','خطأ: بريقه لؤلؤي.'],'ربط عدة خواص.'),
Q(4,'تحديد الصلادة في الحقل باستخدام الظفر والعملة النحاسية والزجاج يعتبر:',['اختبارًا تقريبيًا','قياسًا دقيقًا','غير ممكن','ينطبق على الذهب فقط'],0,['صحيح.','خطأ: القيم تقريبية.','خطأ: ممكن.','خطأ: عام.'],'تقريبي.')
]});
BL(U,T,O,{t:'7-5 الصخور النارية',
long:['<b>الصخر:</b> جسم طبيعي صلب يتكون غالبًا من عدة معادن مجتمعة بنسب مختلفة وأحيانًا من معدن واحد (الجرانيت من كوارتز وفلسبار وميكا، والحجر الجيري من الكالسيت). يقسم حسب النشأة إلى نارية ورسوبية ومتحولة: <b>النارية</b> كتلية متبلرة غير مسامية بلا حفريات، <b>الرسوبية</b> طباقية غالبًا مسامية وتحتوي حفريات، <b>المتحولة</b> متورقة أو كتلية بلا مسام وقد تحوي حفريات مشوهة.',
'<b>الصخور النارية:</b> أول صخور تكوّنت، تسمى الأولية، وتنتج من تبرد وتبلور الصهير. <b>الصهير (الماجما)</b> سائل لزج أغلبه ثمانية عناصر في سيليكات بالإضافة لغازات منها بخار الماء. تحت سطح الأرض يسمى ماجما وعلى السطح لافا.',
'<b>سلسلة بوين:</b> عند انخفاض الحرارة تتبلور المعادن بترتيب: الأوليفين ثم البيروكسين ثم الأمفيبول ثم الفلسبارات ثم الميكا ثم الكوارتز آخرًا. أولها غني بالحديد والمغنسيوم والكالسيوم وآخرها غني بالصوديوم والبوتاسيوم والسيليكا. مع التبلور يزيد السيليكا في الصهير المتبقي. تتبلور بين نحو 1200 درجة و750 درجة مئوية.',
'<b>التقسيم حسب التركيب:</b> فوق قاعدية (سيليكا أقل من 45%: بريدوتيت، كوماتيت)، قاعدية (45-55%: جابرو، دوليريت، بازلت)، متوسطة (55-66%: ديوريت، أنديزيت)، حمضية (أكثر من 66%: جرانيت، ريوليت، أوبسيديان، بيوميس). كلما زادت السيليكا فاتح اللون وخف الوزن.',
'<b>التقسيم حسب مكان التبلور:</b> جوفية (تبرد بطيئًا في العمق فتنمو بلورات كبيرة: جرانيت، جابرو)، متداخلة (نسيج بورفيري: بلورات كبيرة في أرضية دقيقة، مثل الدوليريت)، بركانية (تبرد سريعًا فنسيجها زجاجي أو دقيق التبلور كالبازلت والريوليت). الصخور المتكافئة لها نفس التركيب وتختلف في نسيجها ومكان نشأتها.',
'<b>الأشكال:</b> تحت السطح: باثوليث (أكبر كتلة)، لاكوليث (قبة) ولوبوليث (مقعر)، عروق (تقطع الطبقات)، جدد (توازي الطبقات). سطحية: طفوح بركانية، ومواد فتاتية (بريشيا بركانية ورماد)، ومقذوفات بركانية.'],
sum:['أول معدن يتبلور الأوليفين وآخرها الكوارتز.','تبريد بطيء = بلورات كبيرة.','سيليكا أعلى = لون أفتح.','الجرانيت جوفي حمضي والبازلت بركاني قاعدي.'],
q:[{q:'أول معدن يتبلور من الصهير:',o:['الأوليفين','الكوارتز','الميكا','الفلسبار البوتاسي'],a:0},{q:'الصخر الجوفي الحمضي:',o:['الجرانيت','البازلت','الجابرو','البيريدوتيت'],a:0}],
ext:['<b>خطأ شائع:</b> البازلت والجابرو لهما نفس التركيب لكن نسيجهما مختلف، فالأول سطحي والثاني جوفي.'],
qb:[
Q(1,'أول الصخور تكوّنًا على الأرض:',['النارية','الرسوبية','المتحولة','العضوية'],0,['صحيح.','خطأ: تتكون من تفتيت صخور سابقة.','خطأ: تتكون من صخور سابقة.','خطأ: ليست نوعًا رئيسيًا.'],'الأولية.'),
Q(1,'الماجما هي:',['صهير تحت سطح الأرض','لافا على السطح فقط','معدن','حجر رملي'],0,['صحيح.','خطأ: اللافا فقط عند السطح.','خطأ: سائل وليس معدنًا.','خطأ: صخر رسوبي.'],'تحت السطح.'),
Q(1,'الصخور النارية بلا:',['حفريات','بلورات','معادن','نسيج'],0,['صحيح.','خطأ: غالبا متبلورة.','خطأ: تتكون من معادن.','خطأ: لها نسيج.'],'لا حفريات.'),
Q(1,'آخر المعادن تبلورًا في سلسلة بوين:',['الكوارتز','الأوليفين','البيروكسين','الأمفيبول'],0,['صحيح.','خطأ: أولها.','خطأ: ثانيها.','خطأ: ثالثها.'],'كوارتز آخر.'),
Q(2,'صخر ناري تبلور ببطء في العمق. نسيجه:',['خشن بلورات كبيرة','زجاجي','فقاعي','متورق'],0,['صحيح.','خطأ: الزجاجي للتبريد السريع.','خطأ: الفقاعي لتصاعد الغاز.','خطأ: المتورق للمتحولة.'],'بطيء = كبير.'),
Q(2,'الأوبسيديان صخر:',['بركاني زجاجي حمضي','جوفي خشن','رسوبي','متحول'],0,['صحيح.','خطأ: لم يتبلور.','خطأ: ناري.','خطأ: ناري.'],'زجاج بركاني.'),
Q(2,'نسبة السيليكا في الصخور القاعدية:',['45-55%','أكثر من 66%','أقل من 45%','55-66%'],0,['صحيح.','خطأ: الحمضية.','خطأ: فوق القاعدية.','خطأ: المتوسطة.'],'45 إلى 55.'),
Q(2,'أشهر الصخور البركانية سطحيًا:',['البازلت','الجرانيت','الجابرو','الديوريت'],0,['صحيح.','خطأ: جوفي.','خطأ: جوفي.','خطأ: جوفي.'],'بازلت.'),
Q(2,'البيوميس خفيف الوزن بسبب:',['فقاعات الغاز','غنى بالحديد','التبلور الكامل','قدمه'],0,['صحيح.','خطأ: يكون ثقيلاً لو كان.','خطأ: زجاجي.','خطأ: لا علاقة بالعمر.'],'فقاعات.'),
Q(2,'الباثوليث:',['أكبر كتلة نارية جوفية','عرق صغير','لافا','رماد'],0,['صحيح.','خطأ: العرق يقطع الطبقات.','خطأ: على السطح.','خطأ: مواد بركانية فتاتية.'],'الأكبر.'),
Q(3,'الفرق بين العرق والجدة:',['العرق يقطع الطبقات والجدة توازيها','العكس','لا فرق','العرق سطحي'],0,['صحيح.','خطأ: العكس غير صحيح.','خطأ: يختلفان.','خطأ: كلاهما تحت سطحي.'],'قاطع مقابل موازي.'),
Q(3,'جرانيت وميكروجرانيت وريوليت هي صخور:',['متكافئة','متحولة','رسوبية','مختلفة التركيب'],0,['صحيح.','خطأ: كلها نارية.','خطأ: ليست رسوبية.','خطأ: تركيبها واحد.'],'نفس التركيب.'),
Q(3,'عند ارتفاع السيليكا:',['يفتح اللون ويخف الوزن','يظلم اللون','يزيد الحديد','لا شيء'],0,['صحيح.','خطأ: ينعكس.','خطأ: يقل الحديد.','خطأ: يتغير.'],'سيليكا = فاتح.'),
Q(3,'سبب النسيج الخشن في الصخور الجوفية:',['وقت كاف للأيونات للتجمع','تبريد سريع','تأثير الرياح','التعرية'],0,['صحيح.','خطأ: يعطي دقيق النسيج.','خطأ: لا علاقة.','خطأ: لا علاقة.'],'وقت.'),
Q(4,'صخر لونه فاتح وبه كوارتز كثير ونسيجه خشن:',['جرانيت','بازلت','جابرو','بيريدوتيت'],0,['صحيح.','خطأ: داكن.','خطأ: قاعدي داكن.','خطأ: فوق قاعدي أسود.'],'حمضي جوفي.'),
Q(4,'صخر أسود دقيق النسيج به بيروكسين وفلسبار كلسي:',['بازلت','جرانيت','ريوليت','ديوريت'],0,['صحيح.','خطأ: فاتح.','خطأ: فاتح.','خطأ: جوفي خشن.'],'قاعدي سطحي.')
]});
BL(U,T,O,{t:'7-6 الصخور الرسوبية والمتحولة ودورة الصخور',
long:['<b>الصخور الرسوبية:</b> تتكون من تفتيت صخور قديمة بالتجوية ثم النقل ثم الترسيب والتماسك في طبقات متوازية. تغطي نحو ثلاثة أرباع سطح الأرض لكنها لا تتعدى 5% من حجم القشرة. من أهمها الحجر الجيري والفوسفات والفحم والحديد، وفيها يتكون البترول والغاز وتختزن المياه. الطينية والرملية والجيرية نحو 90% منها.',
'<b>أنواعها:</b> فتاتية (حسب حجم الحبيبات: زلط فوق 2 مم تعطي كونجلوميرات مستديرة أو بريشيا حادة، رمل بين 62 ميكرون و2 مم يعطي حجرًا رمليًا، وطين أقل من 62 ميكرون يعطي صخورًا طينية منها الطفل بخاصية التورق)، كيميائية (كربونات كالحجر الجيري والدولوميت، سيليكاتية كالصوان، ومتبخرات كالجبس والأنهيدريت والهاليت)، عضوية (حجر جيري حفري وفوسفات). الفحم ينشأ من دفن نباتات بعيدًا عن الأكسجين. البترول والغاز من بقايا كائنات بحرية تدفن مع الطين وتنضج على عمق 2-4 كم وبحرارة 70-100 م، ثم تهاجر لصخور مسامية.',
'<b>الصخور المتحولة:</b> نارية أو رسوبية تغيرت بالحرارة أو الضغط أو بهما إلى صخور جديدة. يظهر ذلك في معادن جديدة ونسيج أكثر تبلورًا ومعادن مرتبة عموديًا على الضغط. <b>كتلية</b> (متحولة بالتماس مع الصهير ويقل تأثيرها بالابتعاد): كوارتزيت من الحجر الرملي ورخام من الحجر الجيري. <b>متورقة</b> (ضغط وحرارة): أردواز من الطفل (حرارة أقل من 200 م)، شيست، نيس.',
'<b>دورة الصخور:</b> أول من ربط بين أنواع الصخور هو جيمس هاتون سنة 1785. مراحلها: التجوية، النقل، الترسيب، التحجر، التحول، الإنصهار، ثم التبريد والتبلور لتكوين صخور نارية.'],
sum:['فتاتي بالحجم، كيميائي بالترسب، عضوي بالكائنات.','رخام من جيري وكوارتزيت من رملي.','دورة الصخور: تجوية فنقل فترسيب فتحجر فتحول فانصهار فتبلور.'],
q:[{q:'الرخام ينتج من تحول:',o:['الحجر الجيري','الحجر الرملي','الطفل','الجرانيت'],a:0},{q:'ترتيب مراحل دورة الصخور يبدأ عادة بـ:',o:['التجوية','التحول','الانصهار','التبلور'],a:0}],
ext:['<b>فكرة:</b> أي نوع من الصخور يمكن أن يتحول لأي نوع آخر مع مرور الزمن.'],
qb:[
Q(1,'تتكون الصخور الرسوبية من:',['تفتيت صخور سابقة وترسيبها','تبلور الصهير','الضغط الشديد فقط','الانصهار'],0,['صحيح.','خطأ: هذه نارية.','خطأ: هذا التحول.','خطأ: ينتج صهيرًا.'],'تفتيت وترسيب.'),
Q(1,'الحجر الرملي ينتمي لـ:',['الرسوبية الفتاتية','النارية','المتحولة','المتبخرات'],0,['صحيح.','خطأ: غير ناري.','خطأ: غير متحول.','خطأ: ليس من ترسب ملحي.'],'رمل.'),
Q(1,'الصخور الرسوبية الشائعة تشكل نحو:',['90% من الرسوبية: طين ورمل وجيري','50%','10%','1%'],0,['صحيح.','خطأ: أقل من الواقع.','خطأ: أقل.','خطأ: أقل.'],'الثلاثة الشائعة.'),
Q(1,'الأردواز ينتج من:',['الطفل','الحجر الجيري','الجرانيت','الحجر الرملي'],0,['صحيح.','خطأ: ينتج رخامًا.','خطأ: ينتج نيس.','خطأ: ينتج كوارتزيت.'],'طفل.'),
Q(2,'الكونجلوميرات تتكون من حبيبات:',['زلط مستديرة','طين دقيق','أملاح','كوارتز دقيق'],0,['صحيح.','خطأ: الطفل.','خطأ: المتبخرات.','خطأ: الرمل.'],'مستديرة.'),
Q(2,'البريشيا تختلف عن الكونجلوميرات في:',['حواف حادة','حجم الطين','عدم وجود حبيبات','نوع الصخر'],0,['صحيح.','خطأ: كلاهما زلط.','خطأ: لها حبيبات.','خطأ: كلاهما فتاتي.'],'حاد.'),
Q(2,'الجبس والهاليت من الصخور:',['المتبخرات','الفتاتية','المتحولة','النارية'],0,['صحيح.','خطأ: ترسب كيميائي.','خطأ: ليست متحولة.','خطأ: ليست نارية.'],'تبخر.'),
Q(2,'الفحم يتكون من:',['دفن نباتات بعيدًا عن الأكسجين','تبلور الماجما','تبخر البحر','تحول الرخام'],0,['صحيح.','خطأ: هذه النارية.','خطأ: ينتج ملحًا.','خطأ: ليس سببه.'],'نباتات.'),
Q(2,'كوارتزيت يتكون من:',['الحجر الرملي','الجيري','الطفل','البازلت'],0,['صحيح.','خطأ: الرخام.','خطأ: الأردواز.','خطأ: ناري.'],'رملي.'),
Q(3,'ما نوع التحول عند تلامس الصهير مع صخر؟',['كتلي بالتماس','متورق','رسوبي','تبخر'],0,['صحيح.','خطأ: المتورق للضغط.','خطأ: ليس تحولاً.','خطأ: ليس تحولاً.'],'تلامس.'),
Q(3,'تتحول الأنواع الطينية إلى أردواز عند:',['ضغط عالٍ وحرارة منخفضة أقل من 200 م','حرارة شديدة جدًا','تبخر','لا يتحول'],0,['صحيح.','خطأ: هذا لتكوين نيس.','خطأ: ليس سببًا.','خطأ: يتحول.'],'حرارة منخفضة.'),
Q(3,'مصدر البترول عادة من:',['بقايا كائنات بحرية تدفن مع الطين','تبلور الماجما','تحول الرخام','التبخر'],0,['صحيح.','خطأ: ينتج نارية.','خطأ: لا علاقة.','خطأ: ينتج أملاح.'],'مواد عضوية.'),
Q(3,'ما العلاقة بين الحجر الجيري والرخام؟',['الرخام شكل متحول من الجيري','متماثلان','الجيري ناري','الرخام رسوبي'],0,['صحيح.','خطأ: مختلفان.','خطأ: رسوبي.','خطأ: متحول.'],'متحول.'),
Q(4,'الصخر الناري إذا تجوى ونقل وترسب ثم تماسك صار:',['رسوبيًا','ناريًا','غير ممكن','معدنًا'],0,['صحيح.','خطأ: يحتاج صهير.','خطأ: ممكن.','خطأ: صخر.'],'دورة.'),
Q(4,'أي ترتيب لدورة الصخور يعد صحيحًا؟',['تجوية فنقل فترسيب فتحجر فتحول فانصهار فتبلور','تبلور فنقل فتجوية','انصهار فتحجر','تحول قبل التكوين'],0,['صحيح.','خطأ: غير مرتب.','خطأ: غير مكتمل.','خطأ: غير منطقي.'],'تسلسل.')
]});
BFIX(SUBJ_BI.units[SUBJ_BI.units.length-1]);})();


;
/* ===== ar.js ===== */
(function(){const Q=BQ;
window.SUBJ_AR={id:'ar',name:'اللغة العربية',icon:'📜',color:'#F4C65B',
note:'قسم النحو والصرف قيد الإضافة وحدة بوحدة. ما يظهر هنا مكتوب بصياغة التطبيق وفق ترتيب منهج الصف الثالث الثانوي؛ الوحدات الأخرى لم تُضف بعد.',
units:[
{id:'a1',t:'الوحدة الأولى: الكلام المفيد وأقسام الكلمة',outcomes:'تعرّف الكلام المفيد، وتمييز الاسم والفعل والحرف، ومعرفة علامة كل نوع.',
lessons:[
{t:'الكلام المفيد وأقسام الكلمة',
long:['<b>الكلمة</b> لفظ له معنى مثل: الإيمان، السعادة. و<b>الكلام المفيد</b> ما تركّب من كلمتين أو أكثر وأفاد معنى تامًّا يحسن السكوت عليه، مثل: «أحبُّ وطني».','الكلام المفيد يتكون من كلمات مرتبة ترتيبًا معينًا حتى يفيد معنى.','<b>الكلمة ثلاثة أقسام:</b> اسم أو فعل أو حرف.','<b>الاسم</b> يدل على إنسان أو حيوان أو نبات أو جماد أو أي شيء آخر يُدرك بالحواس أو بالعقل، وليس الزمن جزءًا منه: محمد، عصفور، زهرة، جبل، صداقة.','<b>الفعل</b> يدل على حدوث شيء في زمن معين (ماضٍ أو حاضر أو مستقبل): قرأ، يقرأ، اقرأ.','<b>الحرف</b> لا يُفهم معناه إلا مع غيره من الكلمات، ومهمته الربط بين الكلمات: من، إلى، في.'],
sum:['الكلام المفيد: كلمتان فأكثر تفيد معنى تامًّا.','أقسام الكلمة: اسم، فعل، حرف.','الاسم لا يرتبط بزمن، والفعل يرتبط بزمن، والحرف لا معنى له وحده.'],
qb:[
Q(1,'أي مما يأتي يُعد كلامًا مفيدًا؟',['أدافعُ عن الحقِّ','الإيمان','في الوطنِ','محمدٌ'],0,['صحيح: جملة من كلمات أفادت معنى تامًّا.','كلمة واحدة، ولا تكوّن كلامًا مفيدًا.','حرف جر واسم فقط، والمعنى غير تام.','كلمة واحدة لا تفيد خبرًا.'],'الكلام المفيد لا بد أن يتركب من كلمتين أو أكثر ويفيد معنى تامًّا.'),
Q(1,'الكلمة التي تدل على معنى في نفسها وترتبط بزمن هي:',['الفعل','الاسم','الحرف','حرف الجر'],0,['صحيح.','الاسم لا يكون الزمن جزءًا منه.','الحرف لا يُفهم معناه إلا مع غيره.','حرف الجر نوع من الحروف.'],'الفعل هو القسم المرتبط بالزمن.'),
Q(1,'الكلمة «زهرة» تُصنف:',['اسمًا','فعلًا','حرفًا','جملة'],0,['صحيح: تدل على نبات.','الفعل يدل على حدث في زمن.','الحرف لا يفهم معناه وحده.','هي كلمة واحدة.'],'ما دل على نبات أو إنسان أو شيء ولا زمن فيه فهو اسم.'),
Q(1,'مهمة الحرف في الكلام:',['الربط بين الكلمات','الدلالة على الزمن','الدلالة على إنسان','الدلالة على حدث'],0,['صحيح.','هذه وظيفة الفعل.','هذه وظيفة الاسم.','هذا من عمل الفعل.'],'الحرف لا يستقل بمعنى، وفائدته الربط: من، إلى، في.'),
Q(2,'الكلمات (من - إلى - في) كلها:',['حروف','أسماء','أفعال ماضية','أفعال أمر'],0,['صحيح.','لا تدل على إنسان أو شيء بذاتها.','لا تدل على حدث في زمن.','لا تدل على طلب.'],'هي حروف جر، ولا يُفهم معناها إلا مع غيرها.'),
Q(2,'الكلمة «اقرأْ» فعل:',['أمر','ماضٍ','مضارع','ليس فعلًا'],0,['صحيح: يدل على طلب وقوع الفعل في المستقبل.','الماضي: قرأ.','المضارع: يقرأ.','هو فعل.'],'قرأ ماضٍ، يقرأ مضارع، اقرأ أمر.'),
Q(2,'أي كلمة اسم لأنها لا يكون الزمن جزءًا منها؟',['صداقة','يقرأ','إلى','قرأ'],0,['صحيح.','فعل مضارع.','حرف جر.','فعل ماضٍ.'],'الاسم يدل على معنى في نفسه دون زمن.'),
Q(3,'لماذا لا تُعد كلمة «الإيمان» وحدها كلامًا مفيدًا؟',['لأنها كلمة واحدة لا تتم بها الفائدة','لأنها فعل','لأنها حرف','لأنها لا معنى لها'],0,['صحيح: لها معنى لكنها لم تركب مع غيرها.','هي اسم.','هي ليست حرفًا.','لها معنى كلمة.'],'الكلمة لها معنى، لكن الكلام المفيد يحتاج إلى تركيب يتم به المعنى.')]},
{t:'علامات الاسم',
long:['يتميز الاسم بأنه يقبل واحدة أو أكثر من العلامات الآتية، وليس لازمًا وجودها كلها:','<b>١) الجر بحرف الجر:</b> في سبيل الوطن تهون الصعاب.','<b>٢) الجر بالإضافة:</b> الدين حسن الخلق.','<b>٣) التنوين:</b> نون ساكنة تلحق آخر الاسم المعرب في النطق ولا تكتب نونًا؛ تُكتب علامة (ً ٌ ٍ). ومثاله: هذا رجلٌ، سلمت على رجلٍ، رأيت رجلًا.','<b>٤) دخول حرف النداء:</b> يا جبالُ أوّبي معه والطير.','<b>٥) دخول «ال»:</b> مثل: الخيل والليل والبيداء.','<b>٦) أن يُسند إليه:</b> أي يكون مبتدأ يتم به المعنى مع الخبر مثل: الدين يسر، أو فاعلًا أو نائب فاعل مع الفعل مثل: ينتصر الحق.','التنوين في النصب يُقلب ألفًا عند الوقف إذا لم يكن الاسم المنصوب منتهيًا بتاء مربوطة: رأيت رجلًا.'],
sum:['علامات الاسم: الجر، التنوين، النداء، دخول ال، الإسناد إليه.','يكفي أن تظهر علامة واحدة ليُحكم أنها اسم.','التنوين يلحق آخر الاسم نطقًا لا كتابة بحرف النون.'],
qb:[
Q(1,'أي علامة تدل على أن الكلمة اسم؟',['دخول (ال) عليها','اتصال تاء الفاعل بها','دخول (لم) عليها','اتصال نون التوكيد بها'],0,['صحيح.','علامة الفعل الماضي.','علامة الفعل المضارع.','علامة الفعل المضارع والأمر.'],'دخول ال والتنوين والجر والنداء والإسناد من علامات الاسم.'),
Q(1,'في «في سبيل الوطن تهون الصعاب» كلمة «سبيل» اسم لأنها:',['مجرورة بحرف الجر','مسبوقة بلم','متصلة بتاء الفاعل','فعل أمر'],0,['صحيح.','لا توجد لم قبلها.','لا تقبل تاء الفاعل.','لا تدل على طلب.'],'الجر بحرف الجر علامة اسم.'),
Q(1,'التنوين يلحق:',['آخر الاسم','أول الفعل','الحرف','آخر الفعل الماضي'],0,['صحيح.','لا علاقة له بأول الفعل.','الحرف لا يقبل علامات الاسم.','التنوين من علامات الاسم.'],'التنوين نون ساكنة زائدة تلحق آخر الاسم.'),
Q(2,'في قول الله «يا جبالُ أوّبي معه» الكلمة (جبال) اسم لأنها:',['جاء قبلها حرف النداء','قبلت تاء التأنيث الساكنة','جاءت بعد لم','اتصلت بياء المخاطبة'],0,['صحيح.','علامة الفعل الماضي.','علامة الفعل المضارع.','علامة فعل الأمر.'],'دخول حرف النداء علامة اسم.'),
Q(2,'«الدين يسر» كلمة (الدين) اسم لأنها:',['أُسند إليها الخبر (مبتدأ)','قبلت لم','اتصلت بتاء الفاعل','قبلت نون التوكيد'],0,['صحيح.','هذه علامة مضارع.','هذه علامة ماضٍ.','هذه علامة مضارع أو أمر.'],'الإسناد إليه: أن يكون مبتدأ أو فاعلًا أو نائب فاعل.'),
Q(2,'أي كلمة فيها علامة تنوين؟',['رجلٌ','رجل','الرجل','رجلُ القوم'],0,['صحيح.','لا ضبط يوضح التنوين.','تحتوي ال ولا تنوين معها.','مضاف ولا ينون.'],'التنوين لا يجتمع مع ال ولا مع الإضافة.'),
Q(3,'لماذا لا تُعد كلمة «يقرأ» اسمًا؟',['لأنها لا تقبل علامات الاسم وتقبل علامات الفعل','لأنها تقبل التنوين','لأنها تقبل ال','لأنها تقبل النداء'],0,['صحيح.','لا تُنوّن.','لا تدخل عليها ال.','لا تنادى.'],'التصنيف يعتمد على العلامة التي تقبلها الكلمة.')]},
{t:'علامات الفعل وعلامة الحرف',
long:['<b>الفعل الماضي:</b> يدل على حدث في الزمن الماضي. <b>المضارع:</b> يصلح للحاضر والمستقبل. <b>الأمر:</b> يطلب حدوث شيء في المستقبل.','<b>علامات الماضي:</b> (١) قبول تاء الفاعل: كنتُ. (٢) قبول تاء التأنيث الساكنة: دعتِ الأديان إلى احترام الأم. وتُحرك للتخلص من التقاء الساكنين: ضحَّتْ، ثم ضحَّتِ الأمُّ.','<b>علامات المضارع:</b> (١) دخول (لم) الجازمة: لم يلد ولم يولد. (٢) اتصال نون التوكيد: لأساهمنَّ.','<b>علامات الأمر:</b> (١) اتصال ياء المخاطبة: كلي واشربي. (٢) اتصال نون التوكيد: اصبرنَّ.','<b>علامة الحرف:</b> لا يقبل علامات الاسم ولا علامات الفعل، ولا يستقل بمعناه.'],
sum:['الماضي: تاء الفاعل، تاء التأنيث الساكنة.','المضارع: لم، نون التوكيد.','الأمر: ياء المخاطبة، نون التوكيد.','الحرف: لا يقبل أيًّا من علامات الاسم والفعل.'],
qb:[
Q(1,'أي علامة تدل على الفعل الماضي؟',['قبول تاء الفاعل','دخول لم','ياء المخاطبة','التنوين'],0,['صحيح.','علامة المضارع.','علامة الأمر.','علامة الاسم.'],'كتبتُ: تاء الفاعل تتصل بالماضي.'),
Q(1,'(لم) إذا دخلت على فعل دلت على أنه:',['مضارع','ماضٍ','أمر','اسم'],0,['صحيح: لم يلد.','الماضي لا تدخل عليه لم.','الأمر لا تدخل عليه لم.','ليس اسمًا.'],'لم يكتب: المضارع بعد لم مجزوم.'),
Q(1,'(اشربي) فعل:',['أمر لقبوله ياء المخاطبة','ماضٍ','مضارع','اسم'],0,['صحيح.','لا يقبل تاء الفاعل.','لا تدخل عليه لم.','لا يقبل علامات الاسم.'],'ياء المخاطبة علامة الأمر.'),
Q(2,'الكلمة «لأساهمنَّ» فعل مضارع لأنها:',['اتصلت بها نون التوكيد وهي تدل على المستقبل','قبلت تاء الفاعل','قبلت ياء المخاطبة فقط','قبلت التنوين'],0,['صحيح.','هذه علامة الماضي.','ياء المخاطبة علامة الأمر.','التنوين علامة اسم.'],'نون التوكيد تلحق المضارع والأمر.'),
Q(2,'تُحرك تاء التأنيث الساكنة في «ضحَّتِ الأمُّ» للتخلص من:',['التقاء الساكنين','الإعراب','النداء','التنوين'],0,['صحيح.','لا علاقة لها بالإعراب.','لا نداء في الجملة.','لا تنوين هنا.'],'عند التقاء ساكنين تتحرك التاء بالكسر.'),
Q(2,'ما علامة الحرف؟',['ألا يقبل علامة اسم ولا علامة فعل','أن يقبل لم','أن يقبل ال','أن يقبل تاء الفاعل'],0,['صحيح.','علامة مضارع.','علامة اسم.','علامة ماضٍ.'],'الحرف لا يستقل بمعناه.'),
Q(3,'«اصبرنَّ في مواجهة الأحداث» الفعل (اصبرنَّ):',['أمر','ماضٍ','مضارع مجزوم','اسم'],0,['صحيح: يدل على طلب وفيه نون التوكيد.','لا يقبل تاء الفاعل هكذا.','لا تسبقه لم.','لا يقبل علامات الاسم.'],'نون التوكيد تتصل بالأمر أيضًا.')]}
]},
{id:'a2',t:'الوحدة الثانية: الاسم وأقسامه',outcomes:'تقسيم الاسم من حيث النوع إلى مذكر ومؤنث، وعلامات التأنيث.',
lessons:[
{t:'الاسم من حيث النوع (المذكر والمؤنث)',
long:['يُقسم الاسم بحسب ما يُنظر إليه من حيث: نوعه، عدده، كونه معينًا أو غير معين، بنيته، تركيبه.','<b>المذكر:</b> ما دل على الذكور من الناس والحيوانات: أب، رجل، أسد، جمل. وأسماء الأشياء التي لا حياة لها يُطلق على بعضها أنه مذكر: سيف، قلم، باب، وهي التي تصح الإشارة إليها بكلمة (هذا).','<b>المؤنث:</b> ما دل على الإناث من الناس والحيوانات: أم، أخت، امرأة، فتاة. وهو قسمان: <b>حقيقي</b> يدل على كل من يلد أو يبيض من إنسان أو حيوان: فتاة، بقرة. و<b>مجازي</b> يُطلق على كل اسم مؤنث لا يلد ولا يبيض: صورة، كرة، صحراء، دار.','<b>علامات التأنيث:</b> (١) تاء التأنيث المربوطة: فاطمة، حديقة، وقد تزاد على الصفة لتمييز المؤنث من المذكر: جميل ← جميلة، معلم ← معلمة. (٢) ألف التأنيث المقصورة: ما آخره ألف لازمة مفتوح ما قبلها: فعلى، دعوى، ذكرى، كبرى. (٣) ألف التأنيث الممدودة: كل كلمة آخرها همزة زائدة قبلها ألف مد: أحمر ← حمراء، صحراء، حسناء.','<b>ملحوظة:</b> لا تُعد الألف الممدودة علامة تأنيث إذا كانت همزتها أصلية مثل: ابتداء (فعلها ابتدأ)، أو منقلبة عن أصل (واو أو ياء) مثل: صفاء، بناء.'],
sum:['المذكر ما دل على ذكر أو ما يشار إليه بـ(هذا).','المؤنث حقيقي (يلد أو يبيض) ومجازي.','علامات التأنيث: التاء المربوطة، الألف المقصورة، الألف الممدودة.','ممدودة همزتها أصلية أو منقلبة لا تدل على تأنيث: ابتداء، بناء.'],
qb:[
Q(1,'الاسم «فتاة» مؤنث:',['حقيقي','مجازي','مذكر','ليس اسمًا'],0,['صحيح: تدل على أنثى تلد.','المجازي لا يلد ولا يبيض.','تدل على أنثى.','هي اسم.'],'الحقيقي يدل على من يلد أو يبيض.'),
Q(1,'أي الأسماء الآتية مؤنث مجازي؟',['صورة','أم','بقرة','امرأة'],0,['صحيح.','حقيقي.','حقيقي.','حقيقي.'],'المجازي: مؤنث لا يلد ولا يبيض.'),
Q(1,'أي الكلمات فيها ألف التأنيث المقصورة؟',['ذكرى','حمراء','فاطمة','سيف'],0,['صحيح.','ممدودة.','تاء مربوطة.','مذكر.'],'المقصورة ألف لازمة في آخر الكلمة.'),
Q(2,'«حمراء» هي مؤنث المذكر:',['أحمر','حمر','محمر','حامر'],0,['صحيح: أفعل ← فعلاء.','ليس مفردًا.','ليس على وزن أفعل.','لا يتفق مع الوزن.'],'صفة على وزن أفعل مؤنثها فعلاء.'),
Q(2,'الاسم (كبرى) مؤنث:',['أكبر','كبير','كابر','كبار'],0,['صحيح: أفعل ← فعلى.','ليس هو المذكر المقابل.','ليس على وزن أفعل.','ليس على وزن أفعل.'],'مؤنث اسم التفضيل على وزن أفعل هو فعلى.'),
Q(2,'«صحراء» الهمزة فيها:',['علامة تأنيث ممدودة','أصلية','منقلبة عن واو','لا علاقة لها'],0,['صحيح.','ليست أصلية.','ليست منقلبة.','هي علامة التأنيث.'],'الألف الممدودة هنا للتأنيث.'),
Q(3,'لماذا لا تُعد الألف الممدودة في «ابتداء» علامة تأنيث؟',['لأن همزتها أصلية (من ابتدأ)','لأنها ألف مقصورة','لأنها تاء مربوطة','لأنها مذكر مجازي دائمًا'],0,['صحيح.','لا، هي ممدودة.','لا توجد تاء.','لا حاجة لهذا التعليل.'],'الهمزة أصلية من الفعل ابتدأ.'),
Q(3,'ما نوع (صفاء) و(بناء) من حيث علامة التأنيث؟',['ممدودتان لكن ليستا علامة تأنيث لأن الهمزة منقلبة عن أصل','ممدودتان علامة تأنيث','مقصورتان','تاء مربوطة'],0,['صحيح.','لا تدلان على التأنيث.','ليستا مقصورتين.','ليس فيهما تاء.'],'الهمزة منقلبة عن واو أو ياء.')]}
]}
]};
})();


;
/* ===== ar2.js ===== */
(function(){const Q=BQ;const U=SUBJ_AR.units[1];
U.lessons.push(
{t:'أقسام المؤنث والاسم من حيث العدد (مفرد ومثنى)',
long:['<b>المؤنث من حيث وجود علامة التأنيث ثلاثة أنواع:</b>','<b>لفظي:</b> اسم فيه تاء التأنيث ويدل على مذكر: حمزة، معاوية، طلحة.','<b>معنوي:</b> يدل على مؤنث وهو خالٍ من علامة التأنيث: زينب، مريم، هند، أرض، بئر، حرب، أذن، رجل، كف، يد.','<b>لفظي ومعنوي:</b> يدل على مؤنث وفيه علامة تأنيث: فاطمة، سلمى، حسناء.','<b>ملحوظة:</b> من الأسماء ما يصلح للمذكر والمؤنث مثل: حال، طريق، سبيل، عنق، إصبع. فتقول: هذا الطريق فسيح، وهذه الطريق فسيحة.','<b>الاسم من حيث العدد:</b> مفرد، مثنى، جمع.','<b>المفرد:</b> ما دل على واحد أو واحدة: محمد، فتى، غلام، فتاة، فاطمة، سيارة.','<b>المثنى:</b> ما دل على اثنين أو اثنتين بزيادة ألف ونون في حالة الرفع، أو ياء ونون في حالتي النصب والجر، ويُفتح ما قبل الياء، وتكون النون مكسورة في جميع الحالات: شرح المعلمان الدرس، أكرمتُ المعلمَيْن، أعجبت بالكتابَيْن.'],
sum:['المؤنث اللفظي: فيه تاء ويدل على مذكر (حمزة).','المؤنث المعنوي: يدل على مؤنث بلا علامة (زينب، يد).','لفظي ومعنوي: فاطمة، حسناء.','المثنى: ألف ونون رفعًا، ياء ونون نصبًا وجرًّا، والنون مكسورة.'],
qb:[
Q(1,'«حمزة» اسم مؤنث:',['لفظي فقط','معنوي فقط','لفظي ومعنوي','مذكر مجازي'],0,['صحيح: فيه تاء التأنيث لكنه يدل على مذكر.','المعنوي يدل على مؤنث بلا علامة.','هذا يشترط أن يدل على مؤنث.','هو لفظ مؤنث لكنه علم على مذكر.'],'لفظي: علامة تأنيث + يدل على مذكر.'),
Q(1,'«زينب» مؤنث:',['معنوي','لفظي','لفظي ومعنوي','حقيقي بالتاء'],0,['صحيح: يدل على أنثى ولا علامة فيه.','ليس فيه علامة تأنيث.','لا توجد علامة.','لا توجد تاء.'],'معنوي: يدل على مؤنث من غير علامة.'),
Q(1,'«فاطمة» مؤنث:',['لفظي ومعنوي','لفظي فقط','معنوي فقط','مذكر'],0,['صحيح: فيه تاء ويدل على أنثى.','اللفظي يدل على مذكر.','المعنوي بلا علامة.','يدل على أنثى.'],'اجتمع فيه اللفظ والمعنى.'),
Q(2,'أي الأسماء الآتية مؤنث معنوي؟',['يد','طلحة','معاوية','حمزة'],0,['صحيح: يدل على مؤنث ولا علامة فيه.','لفظي.','لفظي.','لفظي.'],'يد، أرض، بئر، حرب من المعنوي.'),
Q(2,'المثنى في حالة النصب والجر يُكتب بـ:',['ياء ونون مكسورة','ألف ونون','واو ونون','ألف فقط'],0,['صحيح.','للرفع.','لجمع المذكر في الرفع.','لا يوجد.'],'المثنى رفعًا بالألف وجرًّا ونصبًا بالياء.'),
Q(2,'«أكرمتُ المعلمَيْنِ» كلمة المعلمين:',['مثنى منصوب','مفرد','جمع مذكر سالم','مثنى مرفوع'],0,['صحيح.','ليست مفردًا.','ليس جمعًا؛ فتح ما قبل الياء وكسر النون.','المرفوع بالألف.'],'ياء ونون مكسورة ومفتوح ما قبل الياء.'),
Q(3,'في أي جملة مثنى مرفوع؟',['شرحَ المعلمانِ الدرسَ','أكرمتُ المعلمَيْنِ','أعجبتُ بالكتابَيْنِ','تعلمتُ من القصتَيْنِ'],0,['صحيح.','منصوب.','مجرور.','مجرور.'],'الألف والنون علامة الرفع.')]},
{t:'جمع الاسم: السالم والتكسير',
long:['<b>الجمع:</b> ما دل على أكثر من اثنين أو اثنتين، وهو ثلاثة أقسام:','<b>أ) جمع المذكر السالم:</b> ما دل على أكثر من اثنين بزيادة واو ونون في الرفع، أو ياء ونون في النصب والجر، ويكسر ما قبل الياء، وتكون النون مفتوحة في جميع حالات الإعراب: نجح المجتهدون، إن الله يحب المحسنين.','<b>شروطه:</b> لا يُجمع جمع مذكر سالمًا إلا العلم والصفة. ويشترط في العلم أن يكون لمذكر عاقل خاليًا من التاء والتركيب: محمدون، عامرون. فلا يُجمع هذا الجمع: رجل وغلام لأنهما ليسا علمين، ولا الأعلام المؤنثة (زينب، هند، سمر)، ولا ما انتهى بالتاء (حمزة، طلحة)، ولا الأعلام المركبة (سيبويه، عبدالله).','ويشترط في الصفة أن تكون لمذكر عاقل خالية من التاء، وليست على وزن أفعل الذي مؤنثه فعلاء، ولا فعلان الذي مؤنثه فعلى، ولا مما يستوي فيه المذكر والمؤنث (مرضع). مثل: شامخ.','<b>ب) جمع المؤنث السالم:</b> ما دل على أكثر من اثنين بزيادة ألف وتاء مفتوحة على مفرده: فاطمة ← فاطمات، زينب ← زينبات، حمّام ← حمّامات، طالبة ← طالبات. وإذا كان آخر المفرد تاء حذفت عند الجمع.','<b>ج) جمع التكسير:</b> ما دل على أكثر من اثنين مع تغير في صورة مفرده، وهو عام للعاقل وغير العاقل: كتاب ← كتب، شجرة ← شجر، قلم ← أقلام، أسد ← أسد. ومن أوزانه صيغة منتهى الجموع: أفاعل (أكابر)، فعائل (صحائف)، مفاعل (مساجد)، فواعل (شوارع)، أفاعيل (أحاديث)، مفاعيل (مصابيح)، فعاليل (عصافير).'],
sum:['جمع المذكر السالم: واو ونون أو ياء ونون (مفتوحة النون).','يُجمع العلم لمذكر عاقل خالٍ من التاء والتركيب، والصفة لمذكر عاقل.','جمع المؤنث السالم: ألف وتاء مفتوحة.','جمع التكسير يتغير فيه شكل المفرد.'],
qb:[
Q(1,'أي الكلمات جمع مذكر سالم؟',['المجتهدون','كتب','طالبات','مساجد'],0,['صحيح.','جمع تكسير.','جمع مؤنث سالم.','جمع تكسير.'],'واو ونون في الرفع.'),
Q(1,'نون جمع المذكر السالم تكون:',['مفتوحة','مكسورة','ساكنة','محذوفة'],0,['صحيح.','هذه نون المثنى.','لا تكون ساكنة.','لا تحذف.'],'المثنى النون مكسورة، وجمع المذكر مفتوحة.'),
Q(1,'جمع المؤنث السالم يكون بزيادة:',['ألف وتاء','واو ونون','ياء ونون','تغيير في الصورة'],0,['صحيح: فاطمات.','لجمع المذكر.','لجمع المذكر أو المثنى.','لجمع التكسير.'],'ألف وتاء مفتوحة على المفرد.'),
Q(2,'أي الأسماء لا يُجمع جمع مذكر سالمًا؟',['سيبويه','محمد','عامر','محمود'],0,['صحيح: علم مركب.','علم لمذكر عاقل.','علم لمذكر عاقل.','علم لمذكر عاقل.'],'لا تجمع الأعلام المركبة.'),
Q(2,'جمع «طالبة» جمع مؤنث سالمًا:',['طالبات','طلاب','طالبون','طلبة'],0,['صحيح.','تكسير.','للمذكر.','تكسير.'],'تُحذف التاء ثم تزاد ألف وتاء.'),
Q(2,'«مساجد» جمع:',['تكسير على وزن مفاعل','مذكر سالم','مؤنث سالم','مثنى'],0,['صحيح.','ليس فيه واو ونون.','ليس فيه ألف وتاء.','ليس فيه ألف ونون.'],'مسجد ← مساجد، تغير الشكل.'),
Q(3,'لماذا لا يُجمع «أحمر» جمع مذكر سالمًا؟',['لأنه على وزن أفعل ومؤنثه فعلاء','لأنه علم مؤنث','لأنه منتهٍ بالتاء','لأنه مثنى'],0,['صحيح.','ليس علمًا مؤنثًا.','لا تاء فيه.','ليس مثنى.'],'الصفة على وزن أفعل التي مؤنثها فعلاء لا تجمع هذا الجمع.'),
Q(3,'لماذا لا يُجمع «حمزة» جمع مذكر سالمًا؟',['لأنه ينتهي بالتاء','لأنه مركب','لأنه غير عاقل','لأنه مثنى'],0,['صحيح.','ليس مركبًا.','يدل على عاقل.','ليس مثنى.'],'يشترط خلو العلم من التاء.')]}
);})();


;
/* ===== ar3.js ===== */
(function(){const Q=BQ;const U=SUBJ_AR.units[1];
U.lessons.push(
{t:'النكرة والمعرفة والضمائر',
long:['<b>الاسم من حيث التعيين:</b>','<b>النكرة:</b> اسم يدل على غير معين، مثل: رجل، فهي كلمة شائعة لا تدل على رجل بعينه بل تصدق على أي رجل.','<b>المعرفة:</b> كل اسم يدل على معين، مثل: محمد، فيدل على شخص معين.','<b>أنواع المعرفة:</b> الضمير، العلم، اسم الإشارة، الاسم الموصول، المعرّف بأل، المضاف إلى أحد هذه المعارف.','<b>الضمير:</b> اسم معرفة يدل على المتكلم أو المخاطب أو الغائب.','<b>الضمير نوعان:</b> <b>بارز</b> وهو ما له صورة في اللفظ ننطقها، وقد يكون للرفع أو النصب أو الجر. و<b>مستتر</b> وهو ما ليس له صورة في اللفظ يمكن نطقها، لكن يُفهم من الكلام، ولا يكون إلا للرفع. مثل: يفرح للنجاح (هو مستتر في يفرح).','<b>الضمير البارز نوعان:</b> <b>منفصل</b> له صورة في اللفظ ويستقل في النطق، و<b>متصل</b> يتصل بكلمة قبله.','<b>المنفصل للرفع:</b> أنا (متكلم)، نحن (متكلم ومعه غيره)، أنتَ (مخاطب مفرد مذكر)، أنتِ (مخاطبة)، أنتما (مثنى)، أنتم (جمع مذكر)، أنتن (جمع مؤنث)، هو، هي، هما، هم، هن للغائب.','<b>المنفصل للنصب:</b> إيّا فقط، وتتصل به ضمائر بحسب المتكلم أو المخاطب أو الغائب: إياي، إيانا، إياك، إياكما، إياكم، إياها، إياهم. وليس للجر ضمير منفصل.'],
sum:['النكرة: غير معين. المعرفة: معين.','المعرفة ستة أنواع: الضمير، العلم، الإشارة، الموصول، المعرف بأل، المضاف إلى معرفة.','الضمير: متكلم، مخاطب، غائب.','البارز له صورة، والمستتر لا صورة له ولا يكون إلا للرفع.','لا ضمير منفصلًا للجر.'],
qb:[
Q(1,'أي الأسماء الآتية معرفة؟',['محمد','رجل','طالب','كتاب'],0,['صحيح: علم يدل على معين.','نكرة.','نكرة.','نكرة.'],'النكرة تدل على غير معين.'),
Q(1,'الضمير اسم معرفة يدل على:',['المتكلم أو المخاطب أو الغائب','الزمن فقط','الحدث فقط','المكان فقط'],0,['صحيح.','هذا ليس تعريفه.','هذه وظيفة الفعل.','لا يختص بالمكان.'],'الضمائر: أنا وأنت وهو وفروعها.'),
Q(1,'الضمير المستتر هو:',['ما ليس له صورة في اللفظ ويُفهم من الكلام','ما له صورة في اللفظ','ما يتصل بآخر الكلمة','ما يدل على الجر'],0,['صحيح.','هذا هو البارز.','هذا ضمير بارز متصل.','لا يكون المستتر للجر.'],'المستتر لا يكون إلا للرفع.'),
Q(2,'الضمير في «نحن عرب» ضمير:',['بارز منفصل','بارز متصل','مستتر','اسم إشارة'],0,['صحيح.','لا يتصل بكلمة.','له صورة في اللفظ.','ضمير لا اسم إشارة.'],'نحن: متكلم ومعه غيره.'),
Q(2,'الضمير في «يضمنا وطن واحد» (نا) ضمير:',['بارز متصل','مستتر','بارز منفصل','للغائب'],0,['صحيح: يتصل بالفعل.','له صورة.','لا يستقل.','يدل على المتكلمين.'],'نا ضمير متصل للمتكلم ومعه غيره.'),
Q(2,'الكاف في «أخوك» ضمير:',['بارز متصل للمخاطب','مستتر','منفصل للرفع','للغائب'],0,['صحيح.','له صورة.','لا ينطق وحده.','الكاف للمخاطب.'],'الكاف في محل جر بالإضافة.'),
Q(2,'الضمير المنفصل للنصب هو:',['إيّا','أنا','هم','هي'],0,['صحيح.','للرفع.','للرفع.','للرفع.'],'ليس للجر ضمير منفصل.'),
Q(2,'الضمير «أنتما» يدل على:',['المخاطب المثنى مذكرًا ومؤنثًا','المتكلم','الغائب المفرد','جمع المؤنث'],0,['صحيح.','المتكلم أنا ونحن.','الغائب هو وهي.','جمع المؤنث للمخاطبات أنتن.'],'أنتما للمخاطبَين أو المخاطبتين.'),
Q(3,'في «تفرحُ لانتصار العرب» الضمير المستتر في (تفرح) يدل على:',['الغائبة (هي)','المتكلم','المخاطب','جمع الغائبين'],0,['صحيح: الفاعل هي.','المتكلم أنا.','المخاطب أنتَ.','جمع الغائبين هم.'],'المستتر يُفهم من الكلام.'),
Q(3,'ما الفرق بين المنفصل والمتصل؟',['المنفصل يستقل في النطق والمتصل يتصل بكلمة قبله','المتصل يستقل والمنفصل يتصل','لا فرق','المنفصل للجر فقط'],0,['صحيح.','عكس الصواب.','بينهما فرق.','لا ضمير منفصل للجر.'],'مثال المنفصل: أنتَ. مثال المتصل: كتابك.')]}
);})();


;
/* ===== ar4.js ===== */
(function(){const Q=BQ;const U=SUBJ_AR.units[1];
U.lessons.push(
{t:'الضمير المستتر (وجوبًا وجوازًا)',
long:['<b>الضمير المستتر:</b> ما ليس له صورة ظاهرة يُلفظ بها لكنه يُفهم من الكلام، ولا يكون إلا للرفع. وهو نوعان: مستتر وجوبًا ومستتر جوازًا.','<b>المستتر وجوبًا:</b> ما لا يصح أن يحل محله الاسم الظاهر. ويكون في: (أ) فعل الأمر للواحد المخاطب: دافعْ عن الوطن، فالفاعل ضمير مستتر وجوبًا تقديره (أنت). (ب) الفعل المضارع المبدوء بتاء الخطاب للمفرد المذكر: أنت تشكرُ الله (تقديره أنت). (ج) المضارع المبدوء بالهمزة: أصلُ رحمي (تقديره أنا). (د) المضارع المبدوء بالنون: نشاركُ في تعمير الصحراء (تقديره نحن).','<b>المستتر جوازًا:</b> ما يصح أن يحل محله الاسم الظاهر. ويكون في: (أ) الفعل الماضي المسند إلى الغائب أو الغائبة: الجندي حقق النصر (تقديره هو)، المرأة شاركت (تقديره هي). (ب) الفعل المضارع المسند إلى الغائب أو الغائبة: الرسول يقول (تقديره هو).','<b>ملحوظات على الضمائر:</b> إذا اتصلت ياء المتكلم بالفعل وجب أن يتوسط بينهما نون الوقاية لتقي الفعل من الكسر: شكرتني. وإذا اتصل ضميران بفعل مبني للمعلوم فالأول يكون في محل رفع فاعل والثاني في محل نصب مفعول به: صديقي قابلتُه في المساء.'],
sum:['المستتر لا يكون إلا للرفع.','وجوبًا: أمر المخاطب، مضارع بتاء الخطاب أو الهمزة أو النون.','جوازًا: ماضٍ أو مضارع مسند إلى الغائب أو الغائبة.','نون الوقاية بين الفعل وياء المتكلم.'],
qb:[
Q(1,'الفاعل في «دافعْ عن الوطن» ضمير مستتر وجوبًا تقديره:',['أنت','هو','أنا','نحن'],0,['صحيح: فعل أمر للمخاطب.','هو للغائب.','أنا للمتكلم.','نحن للمتكلمين.'],'فعل الأمر للواحد المخاطب فاعله (أنت).'),
Q(1,'الفاعل في «الجندي حقق النصر» ضمير مستتر جوازًا تقديره:',['هو','أنت','أنا','نحن'],0,['صحيح: يعود على الجندي.','هو غائب لا مخاطب.','ليس للمتكلم.','ليس للمتكلمين.'],'الفعل الماضي المسند إلى الغائب فاعله (هو).'),
Q(2,'«نشاركُ في تعمير الصحراء» الفاعل:',['ضمير مستتر وجوبًا تقديره نحن','ضمير مستتر جوازًا تقديره هو','ضمير مستتر وجوبًا تقديره أنت','اسم ظاهر'],0,['صحيح: المضارع مبدوء بالنون.','الجواز للغائب.','أنت للمخاطب.','لا اسم ظاهر.'],'المضارع المبدوء بالنون فاعله (نحن).'),
Q(2,'أي فعل فاعله ضمير مستتر جوازًا؟',['المرأة شاركتْ','أصلُ رحمي','تشكرُ الله (أنت)','دافعْ'],0,['صحيح: ماضٍ مسند إلى الغائبة (هي).','الهمزة: وجوبًا.','التاء للمخاطب: وجوبًا.','أمر: وجوبًا.'],'الجواز: غائب أو غائبة.'),
Q(2,'ما الفرق بين المستتر وجوبًا وجوازًا؟',['وجوبًا لا يصح أن يحل محله اسم ظاهر، وجوازًا يصح','وجوبًا للجر','وجوازًا للنصب','لا فرق'],0,['صحيح.','المستتر لا يكون للجر.','المستتر لا يكون للنصب.','بينهما فرق.'],'الجائز: الجندي حقق، حقق الجندي.'),
Q(3,'ما وظيفة نون الوقاية في «شكرتني»؟',['تقي الفعل من الكسر قبل ياء المتكلم','تدل على الجمع','تدل على النفي','تدل على المثنى'],0,['صحيح.','ليست نون جمع.','ليست للنفي.','ليست للمثنى.'],'تتوسط بين الفعل وياء المتكلم.')]},
{t:'العلم واسم الإشارة',
long:['<b>العلم:</b> اسم يدل على مسمًّى بعينه، سواء أكان شخصًا (محمد، علي) أم مكانًا (القاهرة، طرابلس) أم أي شيء بذاته دون حاجة إلى قرينة خارجة عن لفظه.','<b>أنواع العلم:</b> (١) <b>الكنية:</b> كل مركب إضافي يبدأ بأب أو أم أو ابن أو بنت أو أخ أو أخت: أبو بكر، أم كلثوم. (٢) <b>اللقب:</b> ما يطلق على الإنسان بعد تسميته وفيه إشعار بالمدح أو الذم: سيف الله، أمين الأمة، الجاحظ. (٣) <b>الاسم:</b> ما يطلق على الإنسان عند الولادة وليس كنية أو لقبًا: محمد، إسماعيل، فاطمة.','<b>ملحوظات:</b> قد يكون العلم مفردًا (علي، سعاد) أو مركبًا إضافيًّا (عبد الوهاب) أو مزجيًّا (بور سعيد). والعلم قد يكون مرتجلًا (ما لم يسبق له استعمال في غير العلمية: سعاد، يوسف) أو منقولًا (سبق استعماله في غير العلمية: من صفة مثل حسن، أو مصدر مثل إخلاص، أو اسم جنس مثل أسد، أو فعل مثل يزيد).','<b>اسم الإشارة:</b> ما دل على معين بالإشارة إليه، وهو للقريب وللبعيد.','<b>للقريب:</b> ذا للمفرد المذكر، ذه وذي للمفردة المؤنثة، ذان للمثنى المذكر، تان للمثنى المؤنث، أولاء للجمع. وتضاف (ها) التنبيه: هذا، هذه، هذان، هاتان، هؤلاء. للمكان القريب: هنا.','<b>للبعيد:</b> ذاك وذلك للمفرد المذكر، تلك للمفردة المؤنثة، ذانك للمثنى المذكر، تانك للمثنى المؤنث، أولئك للجمع. وللمكان البعيد: هناك وهنالك. والكاف حرف خطاب لا محل له من الإعراب، ولا تتصل (ها) التنبيه بأسماء الإشارة للبعيد.','<b>ملحوظات:</b> أسماء الإشارة مبنية إلا المثنى (هذان، هاتان) فيعربان إعراب المثنى. وإذا وقع بعد اسم الإشارة اسم به (أل) أُعرب بدلًا أو نعتًا: هذا الطالب مجتهد، فالطالب بدل.'],
sum:['العلم: يدل على معين بذاته، وأنواعه: اسم، كنية، لقب.','العلم مرتجل أو منقول.','القريب: هذا، هذه، هذان، هاتان، هؤلاء.','البعيد: ذلك، تلك، أولئك، بلا ها التنبيه.','أسماء الإشارة مبنية إلا المثنى.'],
qb:[
Q(1,'«أبو بكر» علم من نوع:',['كنية','لقب','اسم','ضمير'],0,['صحيح: مركب يبدأ بأب.','اللقب يشعر بمدح أو ذم.','الاسم يطلق عند الولادة.','العلم ليس ضميرًا.'],'الكنية تبدأ بأب أو أم أو ابن أو بنت.'),
Q(1,'«سيف الله» علم من نوع:',['لقب','كنية','اسم','نكرة'],0,['صحيح: فيه إشعار بالمدح.','لا يبدأ بأب أو أم.','ليس اسمًا عند الولادة.','العلم معرفة.'],'اللقب فيه مدح أو ذم.'),
Q(1,'أي كلمة اسم إشارة للبعيد؟',['ذلك','هذا','هذه','هؤلاء'],0,['صحيح.','للقريب.','للقريب.','للقريب.'],'ذلك: ذا + لام + كاف.'),
Q(2,'«يزيد» و«أسد» أعلام:',['منقولة','مرتجلة','كنية','ألقاب'],0,['صحيح: كانا يستعملان في غير العلمية.','المرتجل لم يسبق استعماله.','لا تبدأ بأب أو أم.','لا مدح ولا ذم هنا.'],'المنقول سبق استعماله في غير العلمية.'),
Q(2,'تُضاف (ها) التنبيه إلى اسم الإشارة:',['للقريب','للبعيد','للمكان البعيد','للمثنى البعيد'],0,['صحيح: هذا، هؤلاء.','لا تتصل بأسماء الإشارة للبعيد.','لا تتصل بالبعيد.','لا تتصل بالبعيد.'],'ها التنبيه مع القريب فقط.'),
Q(2,'«هذان» و«هاتان» يُعربان:',['إعراب المثنى','مبنيين','إعراب جمع المذكر','إعراب المفرد'],0,['صحيح: يرفعان بالألف وينصبان ويجران بالياء.','أسماء الإشارة مبنية إلا المثنى.','ليس جمعًا.','ليسا مفردين.'],'المثنى من أسماء الإشارة معرب.'),
Q(3,'«هذا الطالب مجتهد» كلمة (الطالب) تُعرب:',['بدلًا من اسم الإشارة','فاعلًا','مفعولًا به','حالًا'],0,['صحيح: يتبع اسم الإشارة.','لا فعل في الجملة.','لا فعل في الجملة.','لا تدل على حال.'],'الاسم الذي فيه أل بعد اسم الإشارة يُعرب بدلًا أو نعتًا.')]}
);})();


;
/* ===== ar5.js ===== */
(function(){const Q=BQ;const U=SUBJ_AR.units[1];
U.lessons.push(
{t:'الاسم الموصول',
long:['<b>الاسم الموصول:</b> ما دل على معين بواسطة جملة تُذكر بعده، وتسمى <b>صلة الموصول</b>، وفيها ضمير يعود على الموصول ويطابقه ويسمى <b>العائد</b> أو الرابط.','<b>الألفاظ المختصة</b> (تستعمل في شيء محدد): الذي للمفرد المذكر، التي للمفردة المؤنثة، اللذان للمثنى المذكر، اللتان للمثنى المؤنث، الذين لجمع الذكور، اللاتي أو اللائي لجمع الإناث.','<b>الألفاظ المشتركة:</b> <b>مَنْ</b> للعاقل بصيغة واحدة للمذكر والمؤنث والمفرد والمثنى والجمع، و<b>ما</b> لغير العاقل بصيغة واحدة كذلك، ومثل: يُنال المرء جزاءَ ما يعمله، أنفقتُ ما معي.','<b>جملة الصلة</b> لا بد منها، وهي إما فعلية (الذي يخلص يرتقي: يخلص)، أو اسمية (الذين هم مجاهدون: هم مجاهدون)، أو شبه جملة (ما معي، ما عليّ).','تشتمل جملة الصلة على ضمير يعود على الاسم الموصول ويطابقه في النوع والعدد. أما شبه الجملة فلا تحتاج إلى رابط.','الأسماء الموصولة <b>مبنية</b> على شكل آخرها، إلا (اللذين واللتين) فتعربان إعراب المثنى. وتستعمل (الذين والتي واللاتي واللائي) لجمع العاقل وغير العاقل.'],
sum:['الموصول يحتاج جملة صلة وعائدًا يطابقه.','الذي، التي، اللذان، اللتان، الذين، اللاتي.','من للعاقل، وما لغير العاقل.','مبنية إلا المثنى.'],
qb:[
Q(1,'أي الأسماء الآتية اسم موصول للمفردة المؤنثة؟',['التي','الذي','الذين','اللذان'],0,['صحيح.','للمفرد المذكر.','لجمع الذكور.','للمثنى المذكر.'],'التي للمفردة المؤنثة.'),
Q(1,'الاسم الموصول «ما» يستعمل:',['لغير العاقل','للعاقل فقط','للمذكر فقط','للمؤنث فقط'],0,['صحيح.','العاقل لـ من.','يستعمل للمذكر والمؤنث.','يستعمل للمذكر والمؤنث.'],'ما: لغير العاقل.'),
Q(1,'«الذين» اسم موصول:',['لجمع الذكور','للمفرد المذكر','للمثنى المؤنث','لجمع الإناث'],0,['صحيح.','المفرد: الذي.','المثنى المؤنث: اللتان.','جمع الإناث: اللاتي.'],''),
Q(2,'في «الذي يخلص يرتقي» جملة الصلة:',['يخلص (جملة فعلية)','الذي','يرتقي فقط','لا صلة هنا'],0,['صحيح.','هو الموصول.','هي الخبر.','يوجد صلة.'],'تأتي الصلة بعد الموصول وتوضحه.'),
Q(2,'الضمير الذي يعود على الموصول ويطابقه يسمى:',['العائد أو الرابط','الفاعل','المفعول','النعت'],0,['صحيح.','ليس بالضرورة فاعلًا.','ليس بالضرورة مفعولًا.','النعت تابع.'],'مثال: اللتان تعملان، العائد ألف الاثنين.'),
Q(2,'«مَنْ» في «تكرمُ الدولةُ من يتفوق» تدل على:',['العاقل','غير العاقل','المكان','الزمن'],0,['صحيح.','غير العاقل لـ ما.','لا تدل على مكان.','لا تدل على زمن.'],'من للعاقل.'),
Q(3,'«أنفقتُ ما معي» جملة الصلة:',['شبه جملة (معي) ولا تحتاج رابطًا','جملة فعلية تحتاج رابطًا','جملة اسمية','لا صلة'],0,['صحيح.','ليست فعلية.','ليست اسمية.','لها صلة.'],'شبه الجملة لا تحتاج إلى عائد.'),
Q(3,'أي اسمين موصولين يُعربان إعراب المثنى؟',['اللذين واللتين','الذين واللاتي','الذي والتي','من وما'],0,['صحيح.','مبنيان.','مبنيان.','مبنيان.'],'اللذان واللتان معربان.')]},
{t:'المعرّف بأل والمضاف إلى معرفة',
long:['<b>المعرّف بـ(أل):</b> النكرة تصير معرفة إذا دخلت عليها (أل). فكلمة (رجل) لا تدل على شيء معين، فإذا قلت (الرجل) صار معرفة. وبذلك دلت (أل) على شيء معين.','<b>الحروف القمرية:</b> ما يظهر فيها نطق اللام مع (أل)، وعددها أربعة عشر حرفًا: أ ب ج ح خ ع غ ف ق ك م هـ و ي. مثل: القمر، الجمل.','<b>الحروف الشمسية:</b> ما لا يظهر فيها نطق اللام، وعددها أربعة عشر حرفًا: ت ث د ذ ر ز س ش ص ض ط ظ ل ن. وعند دخول (أل) على اسم يبدأ بحرف شمسي لا تنطق اللام ويشدد الحرف الأول: التلميذ، الشمس.','قد تدخل (أل) على بعض الأسماء وهي علم معين فلا تفيد تعريفًا مثل: الفضل، العباس؛ لأن العلم معرفة قبل دخول (أل)، وبذلك تكون (أل) زائدة.','<b>المعرّف بالإضافة:</b> اسم نكرة اكتسب التعريف من إضافته إلى معرفة من المعارف السابقة: هذا كتاب محمد (إلى علم)، مدرستنا نظيفة (إلى ضمير)، سيارة هذا الرجل (إلى اسم الإشارة)، جلست في مكتب الذي غاب (إلى الاسم الموصول)، أستاذ اللغة العربية (إلى ما فيه أل).'],
sum:['أل تعرّف النكرة.','قمرية: تُنطق اللام (14 حرفًا)، وشمسية: لا تُنطق ويشدد الحرف (14 حرفًا).','أل في العلم زائدة.','المضاف إلى معرفة يكتسب التعريف.'],
qb:[
Q(1,'كلمة «الشمس» اللام فيها:',['شمسية لا تُنطق','قمرية تُنطق','أصلية','محذوفة كتابة'],0,['صحيح: الشين شمسي.','القمرية مثل القمر.','هي لام أل.','تكتب ولا تنطق.'],'الحرف الأول شمسي فيشدد.'),
Q(1,'أي الكلمات فيها لام قمرية؟',['القمر','الشمس','النهر','الذئب'],0,['صحيح: القاف قمرية.','شمسية.','النون شمسية.','الذال شمسية.'],''),
Q(1,'(أل) تفيد:',['التعريف','التنكير','النفي','الاستفهام'],0,['صحيح.','عكس ذلك.','ليس هذا عملها.','ليس هذا عملها.'],''),
Q(2,'«أستاذ اللغة العربية» اكتسبت (أستاذ) التعريف لأنها أضيفت إلى:',['ما فيه أل','علم','ضمير','اسم موصول'],0,['صحيح.','العلم محمد.','الضمير: مدرستنا.','الموصول: مكتب الذي.'],''),
Q(2,'«مدرستنا نظيفة» تعرفت مدرسة بإضافتها إلى:',['ضمير','علم','اسم إشارة','ما فيه أل'],0,['صحيح: نا.','العلم: كتاب محمد.','الإشارة: سيارة هذا الرجل.','أل: أستاذ اللغة.'],''),
Q(2,'عدد الحروف الشمسية:',['أربعة عشر','ثمانية','عشرة','ثمانية وعشرون'],0,['صحيح.','عدد غير صحيح.','غير صحيح.','هذا عدد حروف الهجاء كلها، لا الشمسية وحدها.'],'والقمرية أيضًا أربعة عشر.'),
Q(3,'لماذا (أل) في «العباس» زائدة؟',['لأن العلم معرفة قبل دخولها','لأنها قمرية','لأنها شمسية','لأنه نكرة'],0,['صحيح.','لا علاقة بالقمرية.','لا علاقة بالشمسية.','هو علم معرفة.'],''),
Q(3,'«كتاب محمد» تعرفت كلمة كتاب بسبب:',['إضافتها إلى علم','دخول أل','أنها ضمير','أنها اسم إشارة'],0,['صحيح.','لا أل عليها.','هي اسم لا ضمير.','ليست اسم إشارة.'],'')]}
);})();


;
/* ===== ar6.js ===== */
(function(){const Q=BQ;const U=SUBJ_AR.units[1];
U.lessons.push(
{t:'المقصور والمنقوص والممدود',
long:['<b>الاسم المقصور:</b> اسم معرب آخره ألف لازمة مفتوح ما قبلها (والمهم أن تكون ألفًا في النطق ولو رُسمت ياءً): الفتى، العصا، الهدى، الرضا، مصطفى. وليست منه الكلمات المبنية مثل (إلى، على، متى) لأنها حروف أو أسماء مبنية، ولا (أبا) في «إن أبا الصديق» لأن ألفها تكون بالواو في الرفع وبالياء في الجر.','يُعرب المقصور بالحركات المقدرة على الألف للتعذر: الضمة رفعًا والفتحة نصبًا والكسرة جرًّا. وإذا نُوّن حُذفت ألفه نطقًا وبقيت كتابة: نجحَ فتًى مجتهدٌ.','<b>الاسم المنقوص:</b> اسم معرب آخره ياء لازمة مكسور ما قبلها: القاضي، الراعي، الهادي، المحامي. وليس منه الأفعال (يجري، يقضي)، ولا الاسم المبني مثل (التي)، ولا (فِي) لأنها حرف.','يُعرب المنقوص بالحركات المقدرة على الياء رفعًا وجرًّا للثقل: حكمَ القاضي بالعدل (القاضي فاعل مرفوع وعلامة رفعه الضمة المقدرة على الياء منع من ظهورها الثقل). وفي النصب تظهر الفتحة: أكبرتُ القاضيَ. وإذا نُوّن المنقوص في الرفع والجر حُذفت ياؤه: حضر محامٍ.','<b>الاسم الممدود:</b> اسم معرب آخره همزة قبلها ألف زائدة. وهذه الهمزة قد تكون أصلية مثل: ابتداء، إنشاء، أو زائدة للتأنيث مثل: صحراء، حسناء، أو منقلبة عن أصل (واو أو ياء) مثل: سماء، بناء.','<b>تثنية المقصور:</b> إن كانت ألفه ثالثة رُدّت إلى أصلها (الواو أو الياء): فتى ← فتيان، عصا ← عصوان، هدى ← هديان. وإن كانت رابعة فأكثر قُلبت ياءً: مصطفى ← مصطفيان، مستشفى ← مستشفيان. وجمعه جمع مؤنث سالمًا: فتيات، عصوات.','<b>تثنية المنقوص:</b> بزيادة الألف والنون رفعًا والياء والنون نصبًا وجرًّا، وترد ياؤه إن كانت محذوفة: القاضي ← القاضيان، المحامي ← المحاميان. وجمعه جمع مذكر سالمًا: تحذف ياؤه ويضم ما قبل الواو: الداعون.'],
sum:['المقصور: آخره ألف لازمة وما قبلها مفتوح، يُعرب بحركات مقدرة.','المنقوص: آخره ياء لازمة وما قبلها مكسور، تقدر عليه الضمة والكسرة وتظهر الفتحة.','الممدود: آخره همزة بعد ألف زائدة.','تثنية المقصور: الثالثة ترد لأصلها، والرابعة فأكثر تقلب ياء.'],
qb:[
Q(1,'أي الأسماء الآتية اسم مقصور؟',['الفتى','القاضي','صحراء','كتاب'],0,['صحيح: آخره ألف لازمة.','منقوص.','ممدود.','ليس منها.'],''),
Q(1,'أي الأسماء الآتية اسم منقوص؟',['المحامي','العصا','سماء','مصطفى'],0,['صحيح: آخره ياء لازمة قبلها كسرة.','مقصور.','ممدود.','مقصور.'],''),
Q(1,'تُقدّر الحركات على الاسم المقصور بسبب:',['التعذر','الثقل','الحذف','التنوين'],0,['صحيح: يتعذر ظهورها على الألف.','الثقل في المنقوص.','ليس سبب التقدير.','التنوين ليس سببًا.'],''),
Q(2,'«حكمَ القاضي بالعدل» (القاضي) فاعل مرفوع وعلامة رفعه:',['الضمة المقدرة على الياء منع من ظهورها الثقل','الضمة الظاهرة','الألف','الواو'],0,['صحيح.','لا تظهر الضمة على الياء.','الألف للمثنى.','الواو لجمع المذكر.'],''),
Q(2,'مثنى «هدى» هو:',['هديان','هدوان','هدان','هدين'],0,['صحيح: الألف ثالثة أصلها ياء.','أصلها ياء.','تغيرت الألف.','هذه حالة النصب والجر.'],'هذا بحسب أصل الألف؛ يُنظر إلى الأصل إذا كانت ثالثة.'),
Q(2,'مثنى «مصطفى» في حالة الرفع:',['مصطفيان','مصطفوان','مصطفان','مصطفين'],0,['صحيح: الألف رابعة فأكثر تقلب ياء.','لا تقلب واوًا.','لا تحذف الألف.','هذه حالة النصب.'],''),
Q(3,'أي الأسماء مما يُعرب بحركات مقدرة للتعذر؟',['العصا','القاضي','كتاب','المعلم'],0,['صحيح.','للثقل.','ظاهرة.','ظاهرة.'],''),
Q(3,'الهمزة في «إنشاء» أصلية لأنها:',['من الفعل أنشأ','للتأنيث','منقلبة عن واو','زائدة'],0,['صحيح.','التأنيث مثل حمراء.','المنقلبة مثل سماء.','ليست زائدة.'],'')]}
);
SUBJ_AR.units.push({id:'a3',t:'الوحدة الثالثة: الفعل وأقسامه',outcomes:'تقسيم الفعل بحسب الزمن والبنية والتصرف.',lessons:[
{t:'أقسام الفعل: الزمن والبنية والتصرف',
long:['ينقسم الفعل بالنظر إلى: (١) <b>زمن وقوعه:</b> ماضٍ ومضارع وأمر. (٢) <b>بنيته:</b> صحيح ومعتل. (٣) <b>تصريفه:</b> جامد ومتصرف. (٤) <b>معموله:</b> لازم ومتعد. (٥) <b>تركيبه:</b> مجرد ومزيد.','<b>أولًا: من حيث الزمن.</b> الماضي: حفظتُ النشيد. المضارع: ما دل على حدوث شيء في زمن التكلم أو بعده: يمكن أن نشاهد المباراة الآن. الأمر: ما يُطلب فيه حدوث شيء بعد زمن التكلم: شاركْ في تنمية الدخل القومي.','<b>ثانيًا: من حيث البنية.</b> <b>المعتل:</b> ما كان في حروفه الأصلية حرف علة (الألف أو الواو أو الياء): قام، وجد، دعا، وفى، جرى. <b>الصحيح</b> ثلاثة أقسام: (١) <b>المهموز:</b> أحد حروفه الأصلية همزة: أمِن، أخذ، سأل. (٢) <b>المضعف:</b> ثلاثي (وسطه وآخره من جنس واحد: شدّ، هزّ) ورباعي (أوله وثالثه مكرران: وسوس، زلزل). (٣) <b>السالم:</b> ما سلمت حروفه الأصلية من الهمز ومن التضعيف: نصر، كتب.','<b>ثالثًا: الجامد والمتصرف.</b> الفعل الجامد هو الذي يلزم صورة واحدة في الماضي أو الأمر. من الأفعال التي تلزم صورة الماضي: ليس وما دام (من أخوات كان)، وكرب (من أفعال المقاربة)، وأفعال الرجاء: عسى، حرى، اخلولق، وأفعال الشروع: أخذ، أنشأ، شرع، وأفعال المدح والذم: نِعم، بئس، حبذا، لا حبذا.'],
sum:['الفعل: ماضٍ ومضارع وأمر.','المعتل فيه حرف علة أصلي، والصحيح: مهموز ومضعف وسالم.','الفعل الجامد يلزم صورة واحدة.','أمثلة الجامد: ليس، عسى، نعم، بئس، حبذا.'],
qb:[
Q(1,'الفعل «يمكن أن نشاهد المباراة الآن» الفعل (يمكن):',['مضارع','ماضٍ','أمر','جامد'],0,['صحيح: يدل على الحاضر أو المستقبل.','الماضي في زمن مضى.','الأمر فيه طلب.','يتصرف.'],''),
Q(1,'الفعل «شاركْ في تنمية الدخل القومي» فعل:',['أمر','ماضٍ','مضارع','معتل'],0,['صحيح.','لا يدل على ما مضى.','لا يدل على حدوث بل طلب.','ليس معتلًا.'],''),
Q(1,'أي الأفعال الآتية فعل معتل؟',['قام','نصر','كتب','أخذ'],0,['صحيح: فيه ألف أصلها واو.','سالم.','سالم.','مهموز.'],''),
Q(2,'«أخذ» و«سأل» أفعال:',['مهموزة','مضعفة','سالمة','معتلة'],0,['صحيح.','المضعف فيه تكرار.','السالم ليس فيه همزة.','المعتل فيه حرف علة.'],''),
Q(2,'الفعل «شدّ» (وسطه وآخره من جنس واحد) فعل:',['مضعف ثلاثي','مضعف رباعي','مهموز','سالم'],0,['صحيح.','الرباعي مثل زلزل.','لا همزة فيه.','التضعيف يخرجه عن السالم.'],''),
Q(2,'الفعل «زلزل» فعل:',['مضعف رباعي','مضعف ثلاثي','معتل','مهموز'],0,['صحيح: أوله وثالثه مكرران.','الثلاثي مثل هز.','لا حرف علة.','لا همزة.'],''),
Q(3,'أي الأفعال الآتية جامد؟',['نعم','كتب','نصر','قام'],0,['صحيح: يلزم صورة واحدة.','يتصرف.','يتصرف.','يتصرف.'],''),
Q(3,'الفعل «عسى» من أفعال:',['الرجاء','الشروع','المدح','الأمر'],0,['صحيح.','الشروع مثل أخذ.','المدح مثل نعم.','ليس أمرًا.'],'')]}
]});
})();


;
/* ===== ar7.js ===== */
(function(){const Q=BQ;const U=SUBJ_AR.units[2];
U.lessons.push(
{t:'الفعل المتصرف واللازم والمتعدي',
long:['<b>الأفعال الجامدة:</b> من الأفعال التي تلزم صورة الماضي أيضًا أفعال الاستثناء (خلا، عدا): ألا كل شيء ما خلا الله باطل. ومن الأفعال التي تلزم صورة الأمر: هبْ بمعنى ظُنَّ، وتعلَّمْ بمعنى اعلمْ.','<b>الفعل المتصرف:</b> ما لا يلزم صورة واحدة، وينقسم إلى: (أ) <b>تام التصرف:</b> يأتي منه الماضي والمضارع والأمر، وهو معظم أفعال اللغة: شكر يشكر اشكر. (ب) <b>ناقص التصرف:</b> يأتي منه الماضي والمضارع فقط، مثل: ما زال، ما برح، ما فتئ، ما انفك (من أخوات كان) ولا تعمل عملها إلا إذا سبقها نفي. وكذلك كاد وأوشك من أفعال المقاربة، وطفق وجعل من أفعال الشروع.','<b>رابعًا: الفعل من حيث معموله:</b> لازم ومتعدٍّ.','<b>الفعل اللازم:</b> ما يكتفي بفاعله ولا يحتاج إلى مفعول به، ولا يتعدى إلا بواسطة حرف الجر: نام، قعد، جلس، فرح، اخضرّ. نقول: نام الطفل، جلس الخطيب.','<b>من علامات الفعل اللازم:</b> أن يدل على طبيعة وسجية ملازمة لصاحبها (شجُع، جبُن)، أو على صفة عارضة (فرح، نشط)، أو على لون (اخضرّ)، أو على حلية أو قبح (كحلت العين)، أو على مطاوعة (كسرت الكرة فانكسر)، أو أن يكون على وزن (افعلّ) مثل: اطمأنّ، اقشعرّ، وأن لا يتصل بضمير المفعول به.','<b>الفعل المتعدي:</b> ما لا يكتفي بفاعله وينصب مفعولًا به واحدًا أو أكثر: قرأ الطالب القصة، ظننتُ الامتحان سهلًا.','<b>المتعدي نوعان:</b> (أ) ما يتعدى إلى مفعول واحد وهو معظم أفعال اللغة. (ب) ما يتعدى إلى مفعولين: إما أصلهما المبتدأ والخبر، وهي أفعال الظن (ظن، خال، حسب، زعم، هب) وأفعال اليقين (رأى بمعنى علم، علم، وجد، ألفى، تعلم) وأفعال التحويل (صيّر، حوّل، اتخذ، ردّ، جعل)، وإما ليس أصلهما المبتدأ والخبر مثل: كسا، ألبس، أعطى، منح، سأل، منع: كسوتُ الفقير ثوبًا.'],
sum:['تام التصرف: ماضٍ ومضارع وأمر. ناقص التصرف: ماضٍ ومضارع فقط.','اللازم يكتفي بفاعله، والمتعدي ينصب مفعولًا به.','أفعال الظن واليقين والتحويل تنصب مفعولين أصلهما المبتدأ والخبر.','كسا وأعطى ومنح تنصب مفعولين ليس أصلهما المبتدأ والخبر.'],
qb:[
Q(1,'الفعل الذي يكتفي بفاعله ولا ينصب مفعولًا به فعل:',['لازم','متعدٍّ','جامد','مزيد'],0,['صحيح.','المتعدي ينصب مفعولًا به.','الجامد يلزم صورة واحدة.','المزيد من حيث التركيب.'],''),
Q(1,'أي جملة فيها فعل لازم؟',['نام الطفل','قرأ الطالب القصة','أعطى الأب ابنه كتابًا','كسا الرجل الفقير ثوبًا'],0,['صحيح.','فيها مفعول به.','فيها مفعولان.','فيها مفعولان.'],''),
Q(1,'أي فعل متعدٍّ إلى مفعولين أصلهما المبتدأ والخبر؟',['ظننتُ','كسا','أعطى','منح'],0,['صحيح: من أفعال الظن.','ليس أصلهما مبتدأ وخبرًا.','ليس أصلهما مبتدأ وخبرًا.','ليس أصلهما مبتدأ وخبرًا.'],''),
Q(2,'الفعل «ما زال» فعل:',['ناقص التصرف','تام التصرف','جامد','لازم دائمًا'],0,['صحيح: يأتي منه الماضي والمضارع فقط.','تام التصرف يأتي منه الأمر أيضًا.','الجامد مثل ليس ونعم.','ليس هذا تقسيمه.'],''),
Q(2,'«اخضرّ الزرع» الفعل (اخضرّ) لازم لأنه:',['يدل على لون','يدل على ظن','يتصل بضمير المفعول','ينصب مفعولين'],0,['صحيح.','أفعال الظن متعدية.','اللازم لا يتصل بضمير المفعول به.','المتعدي ينصب مفعولين.'],''),
Q(2,'الفعل «صيّر» من أفعال:',['التحويل','الظن','اليقين','المقاربة'],0,['صحيح.','الظن مثل ظن وحسب.','اليقين مثل علم ووجد.','المقاربة مثل كاد.'],''),
Q(3,'ما الفرق بين «ظننتُ الامتحانَ سهلًا» و«كسوتُ الفقيرَ ثوبًا»؟',['في الأولى المفعولان أصلهما مبتدأ وخبر، وفي الثانية ليسا كذلك','لا فرق','الأولى لازمة','الثانية لازمة'],0,['صحيح.','بينهما فرق.','الأولى متعدية.','الثانية متعدية.'],''),
Q(3,'أي الأفعال تدل على مطاوعة وتكون لازمة؟',['انكسر','كسر','قرأ','فتح'],0,['صحيح: كسرت الكرة فانكسرت.','الفعل (كسر) متعدٍّ.','متعدٍّ.','متعدٍّ.'],'')]},
{t:'الفعل المجرد والمزيد',
long:['ينقسم الفعل بالنظر إلى تركيبه إلى: مجرد ومزيد.','<b>الفعل المجرد:</b> ما كانت كل حروفه أصلية. وقد يكون <b>ثلاثيًّا</b> مثل: صدق، صام، سما، رمى. ويأتي على أوزان كثيرة منها: فَعَلَ يَفْعُلُ (نصر ينصر)، فَعَلَ يَفْعِلُ (ضرب يضرب)، فَعَلَ يَفْعَلُ (فتح يفتح)، فَعِلَ يَفْعَلُ (فرح يفرح)، فَعِلَ يَفْعِلُ (حسب يحسب)، فَعُلَ يَفْعُلُ (كرُم يكرُم). وقد يكون <b>رباعيًّا</b> مثل: دحرج، زلزل، وسوس على وزن (فَعْلَلَ) ومضارعه مضموم حرف المضارعة ومكسور ما قبل الآخر دائمًا: يُدحرِج.','<b>الفعل المزيد:</b> ما زيد على حروفه الأصلية حرف أو أكثر مثل: أحسن، شاهد، استخرج، انكسر. ولا يصل الفعل بالزيادة إلا إلى ستة أحرف.','<b>أوزان الثلاثي المزيد:</b> (أ) بحرف واحد (ثلاثة أوزان): أفعل (أحسن، أنصف)، فاعل (ناقش، تاجر)، فعّل (شرّف، قدّم). (ب) بحرفين (خمسة أوزان): انفعل (انطلق، اندفع)، افتعل (انتصر، اجتمع)، افعلّ (احمرّ، اعوجّ)، تفعّل (تحسّن، تقدّم)، تفاعل (تعاظم، تناصر). (ج) بثلاثة أحرف: استفعل (استنفد، استغفر)، افعوعل (اخشوشن)، افعالّ (اصفارّ، احمارّ).','<b>مزيد الرباعي:</b> يزاد بحرف واحد على وزن تفعلل (تدحرج، تزلزل)، أو بحرفين على وزنين: افعنلل (افرنقع)، وافعللّ (اطمأنّ، اقشعرّ).'],
sum:['المجرد: كل حروفه أصلية. المزيد: زيد عليه حرف أو أكثر.','الثلاثي المجرد له أوزان: نصر ينصر، ضرب يضرب، فتح يفتح، فرح يفرح، حسب يحسب، كرُم يكرُم.','لا يزيد الفعل على ستة أحرف.','أحسن على وزن أفعل، انتصر على افتعل، استخرج على استفعل.'],
qb:[
Q(1,'أي الأفعال الآتية مجرد؟',['صدق','أحسن','استخرج','انكسر'],0,['صحيح: كل حروفه أصلية.','فيه همزة زائدة.','فيه ثلاثة أحرف زائدة.','فيه همزة ونون.'],''),
Q(1,'الفعل «شاهد» على وزن:',['فاعل','أفعل','فعّل','تفاعل'],0,['صحيح: زيد فيه ألف.','وزن أحسن.','وزن قدّم.','وزن تعاظم.'],''),
Q(1,'الفعل «استغفر» مزيد بـ:',['ثلاثة أحرف','حرف واحد','حرفين','لا زيادة فيه'],0,['صحيح: الهمزة والسين والتاء.','وزن أفعل مثلًا.','وزن انفعل.','هو مزيد.'],''),
Q(2,'الفعل «انطلق» على وزن:',['انفعل','افتعل','أفعل','تفعّل'],0,['صحيح.','وزن انتصر.','وزن أحسن.','وزن تحسّن.'],''),
Q(2,'الفعل «انتصر» على وزن:',['افتعل','انفعل','استفعل','أفعل'],0,['صحيح: زيدت همزة وتاء.','وزن انطلق.','وزن استخرج.','وزن أحسن.'],''),
Q(2,'الفعل «دحرج» فعل:',['رباعي مجرد','ثلاثي مجرد','ثلاثي مزيد','رباعي مزيد'],0,['صحيح: على وزن فعلل.','حروفه أربعة.','ليس ثلاثيًّا.','لا زيادة فيه.'],''),
Q(3,'الفعل «تدحرج» فعل:',['رباعي مزيد بحرف واحد','ثلاثي مجرد','رباعي مجرد','ثلاثي مزيد بحرفين'],0,['صحيح: على وزن تفعلل.','أصوله أربعة.','المجرد لا زيادة فيه.','أصوله أربعة لا ثلاثة.'],''),
Q(3,'أقصى عدد من الأحرف يصل إليه الفعل المزيد:',['ستة','ثمانية','خمسة','أربعة'],0,['صحيح.','أكثر من الوارد.','لا يقتصر عليها.','هذا للرباعي المجرد.'],'')]}
);})();


;
/* ===== ar8.js ===== */
(function(){const Q=BQ;
SUBJ_AR.units[2].lessons.push(
{t:'اسم الفعل',
long:['<b>اسم الفعل:</b> ما تضمن معنى الفعل ولم يقبل علامة من علاماته. ينقسم بحسب الزمن إلى ثلاثة أقسام.','<b>اسم فعل ماضٍ:</b> يدل على معنى الفعل الماضي ولا يقبل علاماته كتاء الفاعل وتاء التأنيث، مثل: هيهات بمعنى بَعُدَ، وشتّان بمعنى افترق، وسرعان بمعنى سَرُع.','<b>اسم فعل مضارع:</b> يدل على معنى الفعل المضارع ولا يقبل علاماته كلم ولن وأو والسين وسوف، مثل: أفٍّ بمعنى أتضجر، وآه بمعنى أتوجع، ووي بمعنى أتعجب، وقط بمعنى يكفي.','<b>اسم فعل أمر:</b> يدل على معنى فعل الأمر ولا يقبل علاماته كياء المخاطبة ونون التوكيد، مثل: آمين بمعنى استجبْ، وصه بمعنى اسكتْ، وحيَّ على الصلاة بمعنى أقبلْ، وإيه بمعنى زدني، ومَهْ بمعنى كفَّ.','<b>من حيث نوعه:</b> مرتجل وهو ما وُضع من البداية اسم فعل (كالأمثلة السابقة)، ومنقول وهو ما استعمل في غير اسم الفعل ثم نقل إليه، وقد يكون منقولًا عن جار ومجرور مثل: عليك نفسَك بمعنى الزمْها، وإليك عنّي بمعنى ابتعدْ؛ أو عن ظرف مثل: أمامك بمعنى تقدّمْ، ووراءك بمعنى تأخّرْ، ودونك القلمَ بمعنى خذْه؛ أو عن مصدر مثل: رويدَك بمعنى تمهّلْ.','<b>ملاحظات:</b> أسماء الأفعال سماعية لا يقاس عليها إلا ما جاء على مثال (فَعالِ) من كل فعل ثلاثي تام متصرف، فيصاغ منه اسم فعل أمر مثل: حذارِ بمعنى احذرْ، ونزالِ بمعنى انزلْ. وأسماء الأفعال مبنية وتستعمل بصورة واحدة للمفرد والمثنى والمذكر والمؤنث والجمع. وإذا اتصل بها كاف الخطاب طابقت المخاطب: إليكَ، إليكِ، إليكما، إليكم، إليكنّ.','<b>عملها:</b> تعمل عمل الفعل الذي تنوب عنه، فترفع الفاعل وتنصب المفعول به. مثل: هيهات الأملُ (الأمل فاعل)، وحذارِ الخوفَ من الامتحان (الخوف مفعول به، والفاعل ضمير مستتر).'],
sum:['اسم الفعل يتضمن معنى الفعل ولا يقبل علاماته.','أقسامه: ماضٍ (هيهات)، مضارع (أفٍّ)، أمر (صه).','مرتجل: وُضع اسم فعل من البداية. منقول: نُقل عن جار ومجرور أو ظرف أو مصدر.','أسماء الأفعال مبنية وتعمل عمل أفعالها.'],
qb:[
Q(1,'اسم الفعل: ما تضمن معنى الفعل و:',['لم يقبل علامة من علاماته','قبل علامات الفعل','دل على اسم فقط','كان معربًا دائمًا'],0,['صحيح.','لو قبلها لكان فعلًا.','هو يدل على معنى فعل.','أسماء الأفعال مبنية.'],''),
Q(1,'«هيهات» اسم فعل:',['ماضٍ بمعنى بَعُدَ','مضارع','أمر','ليس اسم فعل'],0,['صحيح.','المضارع مثل أفٍّ.','الأمر مثل صه.','هو اسم فعل.'],''),
Q(1,'«صَهْ» بمعنى:',['اسكتْ','أتوجع','افترق','أتضجر'],0,['صحيح: اسم فعل أمر.','هذا معنى آه.','هذا معنى شتان.','هذا معنى أف.'],''),
Q(2,'«آهٍ» اسم فعل:',['مضارع بمعنى أتوجع','ماضٍ','أمر','مرتجل أمر'],0,['صحيح.','الماضي مثل سرعان.','الأمر مثل آمين.','معناها أتوجع وهو مضارع.'],''),
Q(2,'«عليكَ نفسَكَ» اسم فعل:',['منقول عن جار ومجرور','مرتجل','منقول عن مصدر','فعل أمر'],0,['صحيح: بمعنى الزمْها.','المرتجل وُضع اسم فعل من البداية.','المصدر مثل رويدك.','هو اسم فعل.'],''),
Q(2,'«رويدَك» اسم فعل منقول عن:',['مصدر','ظرف','جار ومجرور','فعل'],0,['صحيح: بمعنى تمهّلْ.','الظرف مثل أمامك.','الجار والمجرور مثل إليك.','هو اسم.'],''),
Q(3,'يقاس اسم فعل الأمر على وزن:',['فَعالِ من الثلاثي التام المتصرف','فاعل','أفعل','تفعّل'],0,['صحيح: مثل حذارِ ونزالِ.','ليس هذا وزن القياس.','ليس هذا وزن القياس.','ليس هذا وزن القياس.'],''),
Q(3,'في «حذارِ الخوفَ من الامتحان» إعراب كلمة «الخوفَ»:',['مفعول به لاسم الفعل','فاعل','مبتدأ','خبر'],0,['صحيح: حذارِ بمعنى احذرْ.','الفاعل ضمير مستتر.','لا مبتدأ في الجملة.','لا خبر.'],'')]}
);
SUBJ_AR.units.push({id:'a4',t:'الوحدة الرابعة: المعرب والمبني',outcomes:'التمييز بين المعرب والمبني من الأسماء وعلامات الإعراب.',lessons:[
{t:'المعرب والمبني من الأسماء',
long:['<b>المعرب:</b> الاسم الذي يتغير ضبط آخره تبعًا لاختلاف موقعه من الإعراب. مثل: هذا مجتمعٌ متعاونٌ (مجتمعٌ خبر مرفوع)، كان هذا مجتمعًا متعاونًا (خبر كان منصوب)، أعجبت بهذا المجتمعِ المتعاونِ (مجرور).','<b>المبني:</b> الذي يلزم آخره حالة واحدة مهما تغير موقعه الإعرابي. مثل كلمة (هذا): تلزم حالة واحدة مع أنها مبتدأ في محل رفع، واسم كان في محل رفع، ومجرورة بالباء في محل جر.','الأصل في الأسماء أن تكون معربة، وبعضها يكون مبنيًّا وهو: (1) الضمائر. (2) أسماء الإشارة ما عدا (هذين، هاتين). (3) الأسماء الموصولة ما عدا (اللذين، اللتين). (4) أسماء الشرط مثل: مَنْ، ما، متى، أين. (5) أسماء الاستفهام مثل: مَنْ، ما، متى، كم، كيف. (6) الأعداد المركبة من أحد عشر إلى تسعة عشر ما عدا اثني عشر واثنتي عشرة، فالجزء الأول معرب إعراب المثنى والثاني مبني على الفتح. (7) بعض الظروف مثل: حيث، أمس، الآن، إذ. (8) ما رُكّب من الظروف مثل: ليل نهار، صباح مساء، بين بين. (9) أسماء الأفعال مثل: صه، مَهْ. (10) الأعلام المختومة بـ (وَيْهِ) مثل: سيبويهِ.'],
sum:['المعرب يتغير آخره بتغير موقعه، والمبني يلزم حالة واحدة.','الأصل في الأسماء الإعراب.','المبني: الضمائر، الإشارة، الموصولة، الشرط، الاستفهام، الأعداد المركبة، بعض الظروف، أسماء الأفعال، الأعلام المختومة بويه.','المثنى من الإشارة والموصول معرب (هذين، اللذين).'],
qb:[
Q(1,'الاسم الذي يلزم آخره حالة واحدة مهما تغير موقعه الإعرابي:',['المبني','المعرب','الممدود','المنقوص'],0,['صحيح.','المعرب يتغير آخره.','نوع آخر من تقسيم الاسم.','نوع آخر من تقسيم الاسم.'],''),
Q(1,'أي الأسماء الآتية مبني؟',['الضمير (هو)','مجتمع','كتاب','طالب'],0,['صحيح: الضمائر كلها مبنية.','معرب.','معرب.','معرب.'],''),
Q(1,'أسماء الشرط مثل (مَنْ، متى، أين) أسماء:',['مبنية','معربة','مثناة','ممدودة'],0,['صحيح.','أسماء الشرط مبنية.','ليس من المثنى.','لا علاقة.'],''),
Q(2,'أي أسماء الإشارة معرب؟',['هذين','هذا','هؤلاء','ذلك'],0,['صحيح: المثنى من أسماء الإشارة معرب.','مبني.','مبني.','مبني.'],''),
Q(2,'أي الأسماء الموصولة معرب؟',['اللذين','الذي','التي','الذين'],0,['صحيح: المثنى معرب.','مبني.','مبني.','مبني.'],''),
Q(2,'«سيبويهِ» اسم:',['علم مبني لأنه مختوم بـ (ويه)','معرب','اسم إشارة','ضمير'],0,['صحيح.','الأعلام المختومة بويه مبنية.','ليس اسم إشارة.','ليس ضميرًا.'],''),
Q(3,'العدد «أحد عشر» إلى «تسعة عشر» (ما عدا اثني عشر):',['مبني على فتح الجزأين','معرب كله','الأول مبني والثاني معرب','الثاني معرب إعراب المثنى'],0,['صحيح بحسب القاعدة العامة.','هي مركبة مبنية.','عكس القاعدة.','هذا للأول في اثني عشر.'],''),
Q(3,'في «اثنا عشر»: الجزء الأول معرب إعراب:',['المثنى','الجمع','المفرد','الممدود'],0,['صحيح، والثاني مبني على الفتح.','ليس جمعًا.','ليس مفردًا.','لا علاقة.'],'')]}
]});
})();


;
/* ===== ar9.js ===== */
(function(){const Q=BQ;
SUBJ_AR.units[3].lessons.push(
{t:'علامات الإعراب الأصلية والفرعية في الأسماء',
long:['قد يكون الاسم مرفوعًا أو منصوبًا أو مجرورًا، ولكل حالة علامة أصلية وعلامات فرعية.','<b>الرفع:</b> العلامة الأصلية الضمة في المفرد (فاز المجتهدُ)، وفي جمع المؤنث السالم (فازت المجتهداتُ)، وفي جمع التكسير (الجنودُ شجعانٌ). والفرعية: الألف في المثنى (المهذبان محبوبان)، والواو في جمع المذكر السالم (يخلص المؤمنون)، والواو في الأسماء الخمسة (قال أخوك الحق).','<b>النصب:</b> العلامة الأصلية الفتحة في المفرد (أخذ المتفوقُ المكافأةَ) وفي جمع التكسير (هزم جيشُنا الأعداءَ). والفرعية: الياء في المثنى (حفظتُ العهدَيْن) وفي جمع المذكر السالم (رأيت الفلاحين)، والكسرة في جمع المؤنث السالم (أطعنا الأمهاتِ)، والألف في الأسماء الخمسة (احترم أباك).','<b>الجر:</b> العلامة الأصلية الكسرة في المفرد وجمع التكسير وجمع المؤنث السالم. والفرعية: الياء في المثنى وجمع المذكر السالم والأسماء الخمسة (أعجبت بذي الخلق)، والفتحة في الممنوع من الصرف (انتقلت من مصرَ إلى دمشقَ).','<b>ملاحظات:</b> الاسم المبني إذا وقع في موضع رفع أو نصب أو جر يبقى على حاله دون تغيير ويكون في محل رفع أو نصب أو جر حسب موقعه. والاسم المبني لا ينوّن ويلزم حالة واحدة: السكون (من، كم، أنا)، أو الفتح (أنتَ، أين، كيف، سرعان)، أو الضم (نحنُ، حيثُ)، أو الكسر (هؤلاءِ، أمسِ).'],
sum:['الرفع: ضمة، وفرعًا ألف (المثنى) وواو (جمع المذكر السالم والأسماء الخمسة).','النصب: فتحة، وفرعًا ياء وكسرة وألف.','الجر: كسرة، وفرعًا ياء وفتحة (الممنوع من الصرف).','المبني يلزم السكون أو الفتح أو الضم أو الكسر ويكون في محل إعراب.'],
qb:[
Q(1,'العلامة الأصلية للرفع في الاسم المفرد:',['الضمة','الألف','الواو','الكسرة'],0,['صحيح.','فرعية للمثنى.','فرعية لجمع المذكر السالم.','علامة الجر.'],''),
Q(1,'«رأيتُ الفلاحينَ» الفلاحين منصوب وعلامة نصبه:',['الياء','الفتحة','الكسرة','الألف'],0,['صحيح: جمع مذكر سالم.','هذه للمفرد وجمع التكسير.','هذه لجمع المؤنث السالم.','هذه للأسماء الخمسة.'],''),
Q(1,'«أطعنا الأمهاتِ» علامة نصب (الأمهات):',['الكسرة نيابة عن الفتحة','الفتحة','الياء','الألف'],0,['صحيح: جمع مؤنث سالم.','هي أصلية في المفرد.','هذه لجمع المذكر والمثنى.','هذه للأسماء الخمسة.'],''),
Q(2,'«احترم أباكَ» علامة نصب (أباك):',['الألف لأنه من الأسماء الخمسة','الفتحة','الياء','الكسرة'],0,['صحيح.','ليس مفردًا عاديًّا.','الياء للمثنى.','الكسرة لجمع المؤنث.'],''),
Q(2,'«انتقلتُ من مصرَ إلى دمشقَ» علامة جر (دمشق):',['الفتحة نيابة عن الكسرة لأنه ممنوع من الصرف','الكسرة','الياء','الألف'],0,['صحيح.','الأصل الكسرة لكن الممنوع من الصرف يجر بالفتحة.','الياء للمثنى.','لا ألف في الجر.'],''),
Q(2,'«يخلص المؤمنونَ» علامة رفع (المؤمنون):',['الواو','الضمة','الألف','الياء'],0,['صحيح: جمع مذكر سالم.','أصلية للمفرد.','للمثنى.','علامة نصب وجر.'],''),
Q(3,'الاسم المبني الواقع في موضع رفع:',['يبقى على حاله ويكون في محل رفع','تتغير حركته إلى الضمة','ينوّن','يصبح معربًا'],0,['صحيح.','المبني لا تتغير حركته.','المبني لا ينوّن.','البناء ملازم له.'],''),
Q(3,'«حيثُ» و«نحنُ» تبنيان على:',['الضم','الفتح','الكسر','السكون'],0,['صحيح.','الفتح مثل أين وكيف.','الكسر مثل هؤلاء وأمس.','السكون مثل من وكم.'],'')]},
{t:'إعراب المثنى وما يلحق به',
long:['<b>المثنى:</b> ما دل على اثنين أو اثنتين بزيادة ألف ونون في الرفع، وياء ونون في النصب والجر (طالبان، طالبين).','<b>إعرابه:</b> يرفع بالألف وينصب ويجر بالياء المفتوح ما قبلها المكسور ما بعدها وهي النون التي هي مقابل التنوين في الاسم المفرد. وتحذف النون عند الإضافة في الحالات الثلاث: عَلِما الدولتين مرفوعان في المؤتمر.','<b>الملحق بالمثنى:</b> ألفاظ ليست مثنى لأنه لا ينطبق عليها لفظ المثنى أو معناه، فليس لها مفرد من لفظها، وتلحق بالمثنى في إعرابه: ترفع بالألف وتنصب وتجر بالياء. وهي: (1) اثنان واثنتان (أو ثنتان) وهما من أسماء العدد. (2) كلا وكلتا (للمثنى المذكر والمؤنث) بشرط أن يضافا إلى ضمير يكون مطابقًا لما قبلهما: العلم والإيمان كلاهما أساس تقدم الأمم؛ المؤمن يطيع والديه كليهما.','<b>ملاحظة:</b> إذا أضيفت (كلا وكلتا) إلى اسم ظاهر لزمتا الألف وأعربتا إعراب الاسم المقصور بحركات مقدرة على الألف في الرفع والنصب والجر، مثل: كلتا الجنتين آتت أكلها.','قد يستعمل اثنان واثنتان مركبين مع العشرة (اثنا عشر فصلًا واثنتا عشرة لوحة، وتحذف النون تخفيفًا)، وقد يعطفان على غيرهما (اثنين وعشرين ندوة).'],
sum:['المثنى يرفع بالألف وينصب ويجر بالياء، والنون تحذف عند الإضافة.','الملحق بالمثنى: اثنان واثنتان، وكلا وكلتا بشرط الإضافة إلى ضمير.','كلا وكلتا مع الاسم الظاهر تلزمان الألف وتعربان بحركات مقدرة.'],
qb:[
Q(1,'يرفع المثنى بـ:',['الألف','الياء','الواو','الضمة'],0,['صحيح.','للنصب والجر.','لجمع المذكر السالم.','للمفرد.'],''),
Q(1,'أي الكلمات ملحقة بالمثنى؟',['اثنان','طالبان','مسلمون','كتب'],0,['صحيح: ليس لها مفرد من لفظها.','مثنى حقيقي له مفرد.','جمع مذكر سالم.','جمع تكسير.'],''),
Q(1,'النون في المثنى تحذف عند:',['الإضافة','النصب فقط','الرفع فقط','التأنيث'],0,['صحيح.','تحذف في الحالات الثلاث عند الإضافة.','لا تحذف بسبب الرفع وحده.','لا علاقة.'],''),
Q(2,'«قرأتُ قصتَيْ اثنتين» (اثنتين) إعرابها:',['مضاف إليه مجرور بالياء لأنه ملحق بالمثنى','مضاف إليه مجرور بالكسرة','مفعول به','فاعل'],0,['صحيح.','ليس مفردًا.','ليس هذا موقعها.','ليس هذا موقعها.'],''),
Q(2,'«كلاهما أساس» كلا هنا تعرب بـ:',['الألف لأنها ملحقة بالمثنى (أضيفت إلى ضمير)','الضمة','الياء','الواو'],0,['صحيح.','ليست مفردة.','للجر والنصب.','لا علاقة.'],''),
Q(2,'«كلتا الجنتين آتت أكلها» (كلتا) مرفوعة بـ:',['ضمة مقدرة على الألف','الألف','الياء','الضمة الظاهرة'],0,['صحيح: أضيفت إلى اسم ظاهر.','الألف تكون مع الضمير.','ليست جرًّا.','الألف لازمة فالضمة مقدرة.'],''),
Q(3,'ما شرط إعراب «كلا وكلتا» إعراب المثنى؟',['إضافتهما إلى ضمير','إضافتهما إلى اسم ظاهر','ألا يضافا','أن يسبقهما جار'],0,['صحيح.','معهما تعربان إعراب المقصور.','يجب أن يضافا.','ليس شرطًا.'],''),
Q(3,'«مررتُ بالطالبَيْن كليهما» (كليهما) توكيد:',['مجرور وعلامة جره الياء','منصوب وعلامة نصبه الياء','مرفوع بالألف','مجرور بالكسرة'],0,['صحيح: يتبع المؤكَّد في الجر.','المؤكد مجرور.','لا رفع.','ملحق بالمثنى.'],'')]}
);})();


;
/* ===== ar10.js ===== */
(function(){const Q=BQ;
SUBJ_AR.units[3].lessons.push(
{t:'جمع المذكر السالم وما يلحق به',
long:['<b>جمع المذكر السالم:</b> ما دل على أكثر من اثنين بزيادة واو ونون في الرفع، وياء ونون في النصب والجر: المؤمنون، المؤمنين. والنون فيه مقابل التنوين في المفرد. وسُمّي سالمًا لأنه سلم مفرده من التغيير عند الجمع.','<b>يُعرب:</b> يرفع بالواو، وينصب ويجر بالياء، وتحذف نونه عند الإضافة: أجدادنا صانعو الأمجاد (صانعو خبر مرفوع بالواو، وحذفت النون للإضافة).','<b>الملحق بجمع المذكر السالم:</b> ألفاظ على صورته لكنها لا تُعد منه لأنه ليس لها مفرد من لفظها أو لم تستوف شروطه. وهي: (1) أُولو بمعنى أصحاب: إنما يتذكر أولو الألباب. (2) عالَمون جمع عالَم: الحمد لله رب العالمين. (3) أهلون: وما المال والأهلون إلا ودائع. (4) سنون (جمع سنة وهي مؤنثة). (5) بنون (جمع ابن) لأنها تغيرت بعض حروفها عن المفرد. (6) ألفاظ العقود من عشرين إلى تسعين: القرن العشرون.','<b>ملاحظات:</b> كلمات تشبه جمع المذكر السالم في النصب والجر لكنها ليست منه مثل: قوانين، شياطين، ملاعين، مساكين، فراعين، لأن الياء والنون فيها من حروف الكلمة، وهي جموع تكسير تعرب إعراب الممنوع من الصرف إذا كانت على صيغة منتهى الجموع.','وإذا سُمّي بصورة جمع المذكر السالم (حمدون، خلدون، زيدون، عابدين) أعرب بحركات مقدرة منع من ظهورها حكاية التسمية، ويلزم صورته: أعيش في حي عابدين.'],
sum:['الرفع بالواو، والنصب والجر بالياء، والنون تحذف للإضافة.','الملحق: أولو، عالمون، أهلون، سنون، بنون، وألفاظ العقود (عشرون…تسعون).','قوانين وشياطين ومساكين جموع تكسير وليست جمع مذكر سالمًا.','الأعلام المسماة بصورة الجمع تلزم صورة واحدة.'],
qb:[
Q(1,'جمع المذكر السالم يرفع بـ:',['الواو','الألف','الضمة فقط','الياء'],0,['صحيح.','للمثنى.','تلك للمفرد.','للنصب والجر.'],''),
Q(1,'أي الكلمات ملحقة بجمع المذكر السالم؟',['أُولو','معلمون','مهندسون','مسلمون'],0,['صحيح: لا مفرد لها من لفظها.','جمع مذكر سالم حقيقي.','جمع مذكر سالم حقيقي.','جمع مذكر سالم حقيقي.'],''),
Q(1,'«سنون» ملحق بجمع المذكر السالم لأن مفردها:',['مؤنث (سنة)','مذكر','مثنى','فعل'],0,['صحيح.','شرط جمع المذكر السالم مفرد مذكر عاقل.','لا علاقة.','لا علاقة.'],''),
Q(2,'«أجدادُنا صانعو الأمجادِ» حذفت النون من (صانعو) بسبب:',['الإضافة','الجزم','التأنيث','النداء'],0,['صحيح.','لا جزم في الاسم.','ليس مؤنثًا.','لا نداء.'],''),
Q(2,'أي الكلمات ليست جمع مذكر سالمًا مع أن آخرها ياء ونون؟',['مساكين','معلمين','مسلمين','مهندسين'],0,['صحيح: جمع تكسير والياء والنون من أصل الكلمة.','جمع مذكر سالم.','جمع مذكر سالم.','جمع مذكر سالم.'],''),
Q(2,'«القرنُ العشرونَ» (العشرون) إعرابها:',['صفة مرفوعة بالواو لأنها ملحقة بجمع المذكر السالم','صفة مرفوعة بالضمة','مفعول به','مضاف إليه'],0,['صحيح.','ليست مفردًا.','ليست مفعولًا.','لا إضافة.'],''),
Q(3,'«أعيشُ في حيِّ عابدين» كلمة (عابدين):',['علم يلزم صورة واحدة وتقدر عليه علامات الإعراب','جمع مذكر سالم منصوب','جمع تكسير','مثنى'],0,['صحيح: حكاية التسمية.','صارت اسمًا لمكان.','ليست جمع تكسير.','ليست مثنى.'],''),
Q(3,'«بنون» ملحقة بجمع المذكر السالم لأن:',['مفردها (ابن) تغيرت بعض حروفه','مفردها مؤنث','ليس لها معنى','مثنى'],0,['صحيح.','مفردها مذكر.','لها معنى.','ليست مثنى.'],'')]},
{t:'جمع المؤنث السالم',
long:['<b>جمع المؤنث السالم:</b> ما دل على أكثر من اثنتين بزيادة ألف وتاء مفتوحة في آخره مثل: زينب زينبات. وإذا كان في المفرد تاء حذفت عند الجمع: صالحة صالحات، عظيمة عظيمات.','<b>ما يجمع هذا الجمع:</b> (1) العلم المؤنث: هند، مريم، سعاد، أو صفة المؤنث مثل مرضع. (2) المختوم بتاء التأنيث: فاطمة، جميلة، تفاحة، زوجة، بنت، مُمرِّضة. (3) ما آخره ألف تأنيث مقصورة: حُبلى، فُضلى، هُدى، ولم يكن مذكرها على وزن (فعلان) مثل عطشى، فلا تجمع جمع مؤنث سالمًا لأن مذكرها عطشان، وإنما تجمع جمع تكسير فتقول عِطاش. (4) ما ختم بألف ممدودة ولم يكن مذكرها على وزن (أفعل) مثل صحراء، حسناء، ولا تجمع صفراء وبيضاء جمع مؤنث سالمًا لأن مذكرها أصفر وأبيض، وإنما تجمع جمع تكسير: صُفْر، بِيض. (5) بعض المصادر الدالة على المرة: نجاحة نجاحات، وطموحة طموحات. (6) بعض ما لا يعقل من المذكر مثل: حمّام حمّامات، إسطبل إسطبلات.'],
sum:['الجمع بزيادة ألف وتاء، وتحذف تاء التأنيث من المفرد.','يجمع العلم المؤنث والمختوم بالتاء وصفة المؤنث.','لا يجمع جمع مؤنث سالمًا: مذكره فعلان (عطشى) أو أفعل (حمراء).','يجمع بعض ما لا يعقل من المذكر: حمّامات.'],
qb:[
Q(1,'جمع المؤنث السالم يصاغ بزيادة:',['ألف وتاء','واو ونون','ياء ونون','ألف ونون'],0,['صحيح.','لجمع المذكر السالم.','للنصب والجر.','للمثنى.'],''),
Q(1,'جمع «صالحة» جمع مؤنث سالمًا:',['صالحات','صالحتات','صالحون','صلحاء'],0,['صحيح: تحذف التاء.','لا تبقى التاء.','للمذكر.','جمع تكسير.'],''),
Q(1,'أي الأسماء يجمع جمع مؤنث سالمًا؟',['مريم','أحمد','محمد','عمر'],0,['صحيح: علم مؤنث.','علم مذكر.','علم مذكر.','علم مذكر.'],''),
Q(2,'«عطشى» لا تجمع جمع مؤنث سالمًا لأن مذكرها:',['على وزن فعلان','على وزن أفعل','مختوم بتاء','علم'],0,['صحيح: عطشان.','هذا لصفراء.','ليس هذا السبب.','ليس علمًا.'],''),
Q(2,'«صفراء» لا تجمع جمع مؤنث سالمًا وتجمع على:',['صُفر','صفراوات','صفراءات','صفرون'],0,['صحيح: جمع تكسير لأن مذكرها أصفر.','لا تجمع هذا الجمع.','لا تجمع هذا الجمع.','للمذكر.'],''),
Q(2,'«حمّامات» جمع مؤنث سالم لـ:',['اسم مذكر لا يعقل','علم مؤنث','اسم مختوم بتاء','فعل'],0,['صحيح.','ليس علمًا.','لا تاء في حمّام.','ليس فعلًا.'],''),
Q(3,'«حُبلى» تجمع جمع مؤنث سالمًا لأن:',['آخرها ألف تأنيث مقصورة ومذكرها ليس على فعلان','مذكرها فعلان','آخرها تاء','آخرها ياء'],0,['صحيح.','عندها لا تجمع.','ليس آخرها تاء.','ليس آخرها ياء.'],''),
Q(3,'«نجاح» و«طموح» من المصادر وجمعا على:',['نجاحات وطموحات','نجحون','طموحون','نجاحين'],0,['صحيح: دالة على المرة.','ليست جمع مذكر.','ليست جمع مذكر.','ليست جمع مذكر.'],'')]}
);})();


;
/* ===== ar11.js ===== */
(function(){const Q=BQ;
SUBJ_AR.units[3].lessons.push(
{t:'إعراب جمع المؤنث السالم وما يلحق به',
long:['<b>إعرابه:</b> يرفع بالضمة وينصب ويجر بالكسرة: فالصالحاتُ قانتاتٌ حافظاتٌ (الأولى مبتدأ والباقيتان خبران مرفوعان بالضمة). وقل للمؤمناتِ (مجرور بالكسرة). يتوب الله على الذين يعملون السيئاتِ (مفعول به منصوب بالكسرة نيابة عن الفتحة). وسُمّي سالمًا لأنه سلم فيه المفرد من التغيير في الحروف والشكل، وإنما زيدت في آخره الألف والتاء.','<b>الملحق به:</b> كلمات على صورة جمع المؤنث السالم لكنها لا تسمى جمعًا سالمًا بل ملحقة به، وتعرب بالضمة في الرفع وتنصب وتجر بالكسرة، وهي: (1) أولات بمعنى صاحبات، ومفردها (ذات) بمعنى صاحبة من غير لفظها: وأولاتُ الأحمال أجلهن أن يضعن حملهن. (2) ما سُمي به هذا الجمع وصار علمًا لمذكر أو مؤنث مثل: سعادات، عنايات، نعمات. (3) ما كان لفظه جمع مؤنث ولكنه يدل على مفرد مذكر مثل: عرفات (اسم مكان)، أو على مفرد مؤنث مثل: أذرعات (قرية بالشام).','<b>ملحوظتان:</b> (1) بعض الكلمات آخرها ألف وتاء تسمى بها الفتيات مثل: عطيات، نعمات، والأفضل أن تعرب إعراب الممنوع من الصرف (ترفع بالضمة وتنصب وتجر بالفتحة). (2) إذا كان الاسم ثلاثيًّا وسطه صحيح ساكن وأوله مفتوح مثل ركعة، سجدة، زهرة، نظرة فتح الثاني عند جمعه بالألف والتاء: ركعات، سجدات، زهرات، نظرات. وإذا كان الاسم الساكن الوسط صفة مثل ضخمة، عبلة، أو ثانيه حرف علة مثل بيضة، جوزة بقي الساكن ساكنًا: ضخمات، بيضات، جوزات. وإذا كان الثلاثي الساكن الوسط مكسور الأول أو مضمومه مثل خدمة، حجرة جاز تحريك الساكن.'],
sum:['جمع المؤنث السالم: الضمة رفعًا، والكسرة نصبًا وجرًّا.','الملحق: أولات، وما سُمي به (سعادات)، وما لفظه جمع ومعناه مفرد (عرفات، أذرعات).','ركعة تجمع على ركعات بفتح الثاني، وبيضة على بيضات بإسكانه.'],
qb:[
Q(1,'جمع المؤنث السالم ينصب بـ:',['الكسرة','الفتحة','الياء','الألف'],0,['صحيح: نيابة عن الفتحة.','ليست علامته.','للمذكر.','للمفرد.'],''),
Q(1,'أي الكلمات ملحقة بجمع المؤنث السالم؟',['أولات','مسلمات','طالبات','معلمات'],0,['صحيح: مفردها ذات من غير لفظها.','جمع مؤنث سالم.','جمع مؤنث سالم.','جمع مؤنث سالم.'],''),
Q(1,'«عرفات» اسم مكان على صورة جمع المؤنث السالم ومعناه:',['مفرد مذكر','جمع','مثنى','فعل'],0,['صحيح.','لفظه جمع ومعناه مفرد.','ليس مثنى.','ليس فعلًا.'],''),
Q(2,'جمع «ركعة» جمع مؤنث سالمًا:',['ركَعات','ركْعات','ركعون','ركع'],0,['صحيح: بفتح الثاني.','لا يسكن الثاني.','جمع مذكر.','هذا جمع تكسير.'],''),
Q(2,'جمع «بيضة» جمع مؤنث سالمًا:',['بيْضات','بيَضات','بيضون','بيضيات'],0,['صحيح: ثانيها حرف علة فيبقى ساكنًا.','لا يفتح.','للمذكر.','لا يصح.'],''),
Q(2,'«ضخمة» وهي صفة ثلاثية ساكنة الوسط تجمع على:',['ضخْمات','ضخَمات','ضخمون','ضخام'],0,['صحيح: الصفة يبقى ساكنها.','الفتح للاسم.','للمذكر.','هذا جمع تكسير.'],''),
Q(3,'«أذرعات» قرية بالشام تعرب بـ:',['الضمة رفعًا والكسرة نصبًا وجرًّا ملحقة بجمع المؤنث السالم','الضمة والفتحة فقط','الواو والياء','الألف والياء'],0,['صحيح: على الأصل المتبع.','لا تنصب بالفتحة في هذا الحكم.','للمذكر.','للمثنى.'],''),
Q(3,'«وأولاتُ الأحمال» (أولات):',['مبتدأ مرفوع بالضمة ملحق بجمع المؤنث السالم','فاعل مرفوع بالواو','مبتدأ مرفوع بالألف','مفعول به منصوب'],0,['صحيح.','لا واو للمؤنث.','لا ألف.','في موضع رفع.'],'')]},
{t:'الأسماء الخمسة وإعرابها',
long:['الأسماء الخمسة: أخ، أب، حم، فو، ذو. لها إعراب خاص: ترفع بالواو، وتنصب بالألف، وتجر بالياء. مثل: ذهب أخوك، رأيت أخاك، مررت بأخيك. وفو من فم: هذا فوه ملآن بالابتسامة.','<b>شروط إعرابها بالحروف:</b> (1) أن تكون مفردة: فلو كانت مثناة أعربت إعراب المثنى (هذان أخوان)، ولو كانت جمعًا أعربت إعراب جمع التكسير (يكرمُ الآباءُ). (2) أن تكون مضافة إلى غير ياء المتكلم: فلو أضيفت إلى ياء المتكلم أعربت بحركات مقدرة على ما قبل ياء المتكلم (أبي رجلٌ عظيمٌ). ولو كانت غير مضافة أعربت بالحركات الأصلية (كلٌّ عربيٍّ أخٌ لجميع العرب). (3) أن تكون مكبرة غير مصغرة وإلا أعربت بالحركات الأصلية (هذا أخيٌّ لي).','<b>ملحوظات:</b> (1) ذو لا تضاف إلا إلى اسم ظاهر بمعنى صاحب (أبوك ذو خلق كريم)، ومؤنثها ذات، وتثنيتها ذوا وذوي. (2) فو تعرب إعراب الأسماء الخمسة إذا أضيفت إلى اسم ظاهر أو ضمير: فوك رائحته طيبة. وإذا اتصلت بالميم (فم) أعربت بالحركات الأصلية: هذا فمٌ نظيفٌ. (3) أب: أصلها أبَوٌ، وتثنيتها أبوان، وجمعها آباء وأبون، وأخ جمعها إخوة وإخوان، وحمو جمعها أحماء.'],
sum:['الأسماء الخمسة: أخ، أب، حم، فو، ذو.','ترفع بالواو وتنصب بالألف وتجر بالياء.','شروطها: مفردة، مضافة لغير ياء المتكلم، مكبرة.','ذو لا تضاف إلا لاسم ظاهر، و(فم) بالميم تعرب بالحركات.'],
qb:[
Q(1,'علامة رفع الأسماء الخمسة:',['الواو','الألف','الياء','الضمة'],0,['صحيح.','علامة النصب.','علامة الجر.','للمفرد.'],''),
Q(1,'«رأيتُ أخاكَ» (أخاك) علامة نصبه:',['الألف','الواو','الياء','الفتحة'],0,['صحيح.','للرفع.','للجر.','لا تكون أصلية هنا.'],''),
Q(1,'أي الآتي من الأسماء الخمسة؟',['حمو','يد','ابن','أم'],0,['صحيح.','ليست منها.','ليست منها.','ليست منها.'],''),
Q(2,'«هذا أخٌ لي» لماذا أعربت (أخ) بالحركة؟',['لأنها غير مضافة','لأنها مثناة','لأنها فعل','لأنها مصغرة'],0,['صحيح: الشرط الإضافة.','المثنى يعرب بالألف.','ليست فعلًا.','ليس هنا تصغير.'],''),
Q(2,'«أبي رجلٌ عظيمٌ» إعراب (أبي):',['مبتدأ مرفوع بضمة مقدرة على ما قبل ياء المتكلم','مبتدأ مرفوع بالواو','فاعل','مفعول به'],0,['صحيح.','أضيفت لياء المتكلم.','لا فعل.','لا فعل.'],''),
Q(2,'«هذان أخوان» (أخوان) إعرابه:',['خبر مرفوع بالألف لأنه مثنى','مرفوع بالواو','مرفوع بالضمة','منصوب'],0,['صحيح.','ليست مفردة.','ليست مفردة.','في موضع رفع.'],''),
Q(3,'«هذا فمٌ نظيفٌ» (فم) ليس منها لأن:',['الميم لازمة في آخره','مثنى','جمع','مضاف'],0,['صحيح: يعرب بالحركات.','ليس مثنى.','ليس جمعًا.','ليس مضافًا.'],''),
Q(3,'«ذو» تضاف إلى:',['اسم ظاهر فقط','ضمير فقط','فعل','جملة'],0,['صحيح: بمعنى صاحب.','لا تضاف للضمير.','لا تضاف لفعل.','لا تضاف لجملة.'],'')]}
);})();


;
/* ===== ar12.js ===== */
(function(){const Q=BQ;
SUBJ_AR.units[3].lessons.push(
{t:'الممنوع من الصرف: أسبابه',
long:['الاسم المعرب نوعان: <b>مصروف</b> يلحق آخره التنوين، و<b>ممنوع من الصرف</b> لا يلحقه التنوين. ويُمنع الاسم من الصرف لسبب واحد أو لسببين.','<b>أولًا: ما يمنع لسبب واحد:</b> (1) صيغة منتهى الجموع: جمع تكسير بعد ألف جمعه حرفان (مدائن، حدائق، مساجد) أو ثلاثة أحرف أوسطها ساكن (مصابيح، عصافير، أساطير). فإن كان أوسطها غير ساكن فلا يمنع (تلاميذ، صيّارفة...). (2) المختوم بألف التأنيث المقصورة: ليلى، بشرى، ذكرى، جرحى، قتلى. (3) المختوم بألف التأنيث الممدودة: صحراء، سمراء، علماء، كرماء. فإن كانت الهمزة أصلية (ابتداء، إنشاء) أو منقلبة عن أصل (دعاء، سماء، بناء) فلا يمنع.','<b>ثانيًا: ما يمنع لسببين:</b> (أ) العلم ومعه سبب آخر غير العلمية: العلم المؤنث (فاطمة، عائشة، سعاد، زينب، حمزة، معاوية)، والعلم الأعجمي (إبراهيم، يوسف، بطرس، باريس، طهران) إلا الثلاثي الساكن الوسط فيصرف (نوح، هود، لوط)، والعلم المركب تركيبًا مزجيًّا (معديكرب، حضرموت)، والعلم المزيد في آخره ألف ونون (عثمان، مروان)، والعلم على وزن الفعل (أسعد، أيمن، أحمد، يزيد)، والعلم على وزن فُعَل (عُمر، زُحل، قُزح). والعلم المؤنث الثلاثي ساكن الوسط (هند، دعد، مصر) يجوز صرفه ومنعه.','(ب) الصفة ومعها سبب آخر: الصفة التي آخرها ألف ونون زائدتان على وزن فعلان ومؤنثها فعلى (غضبان غضبى)، فإن كان مؤنثها فعلانة صُرفت (فرحان فرحانة). والصفة على وزن أفعل (أخضر، أحمر، أصفر، أجمل، أفضل، أروع). والوصف المعدول: أُحاد، موحد، ثُناء، مثنى (من الأعداد من واحد إلى عشرة على وزن فُعال ومَفعل).'],
sum:['الممنوع من الصرف لا ينوّن.','يمنع لسبب واحد: صيغة منتهى الجموع، ألف التأنيث المقصورة أو الممدودة.','يمنع لسببين: العلم مع التأنيث أو العجمة أو التركيب المزجي أو ألف ونون أو وزن الفعل أو فُعَل.','والصفة مع فعلان (فعلى) أو أفعل أو العدل.'],
qb:[
Q(1,'الممنوع من الصرف هو الاسم الذي:',['لا يلحقه التنوين','يلحقه التنوين','مبني','فعل'],0,['صحيح.','هذا المصروف.','هو معرب.','هو اسم.'],''),
Q(1,'أي الكلمات ممنوعة من الصرف؟',['مساجد','كتاب','قلم','مدرسة'],0,['صحيح: صيغة منتهى الجموع.','مفرد مصروف.','مصروف.','مصروف.'],''),
Q(1,'«ليلى» ممنوعة من الصرف لأنها:',['مختومة بألف تأنيث مقصورة','جمع','فعل','مثنى'],0,['صحيح.','ليست جمعًا.','ليست فعلًا.','ليست مثنى.'],''),
Q(2,'«ابتداء» لا تمنع من الصرف لأن همزتها:',['أصلية','زائدة','للتأنيث','مبدلة'],0,['صحيح: ليست ألف تأنيث.','الزائدة للتأنيث تمنع.','المنع بسببها.','مثل دعاء من أصل.'],''),
Q(2,'«أحمد» علم ممنوع من الصرف لأنه:',['علم على وزن الفعل','علم مؤنث','أعجمي','مركب'],0,['صحيح.','مذكر.','عربي.','غير مركب.'],''),
Q(2,'«نوح» يصرف رغم أنه أعجمي لأنه:',['ثلاثي ساكن الوسط','رباعي','مؤنث','جمع'],0,['صحيح.','ثلاثي.','مذكر.','ليس جمعًا.'],''),
Q(3,'«غضبان» ممنوع من الصرف لأنه صفة:',['على فعلان ومؤنثه فعلى','على فعلان ومؤنثه فعلانة','على فاعل','على مفعول'],0,['صحيح.','هذه تصرف.','ليس هذا وزنه.','ليس هذا وزنه.'],''),
Q(3,'أي الكلمات تصرف؟',['فرحان (مؤنثه فرحانة)','سكران (مؤنثه سكرى)','أخضر','أحمر'],0,['صحيح.','تمنع.','تمنع (أفعل).','تمنع (أفعل).'],'')]},
{t:'إعراب الممنوع من الصرف',
long:['<b>الممنوع من الصرف يرفع بالضمة وينصب بالفتحة كالمصروف، لكنه يجر بالفتحة نيابة عن الكسرة:</b> كان عمرُ بن الخطاب عادلًا، إن عمرَ بن الخطاب عادلٌ، أعجبت بعمرَ بن الخطاب.','<b>متى يعرب هذا الإعراب؟</b> لا يعرب بالفتحة في الجر إلا بشرطين: (1) أن يكون غير مقترن بـ(ال): فإذا اقترن بها رجع إلى أصله وهو الجر بالكسرة: صليتُ في مساجدَ أثرية (فتحة)، صليتُ في المساجدِ الأثرية (كسرة). (2) أن يكون غير مضاف: انقضت قواتنا على مواقعَ حصينةٍ للعدو (فتحة). فإذا أضيف جر بالكسرة: انقضت قواتنا على مواقعِ العدو.'],
sum:['الممنوع من الصرف يجر بالفتحة نيابة عن الكسرة.','يجر بالكسرة إذا اقترن بـ(ال) أو أضيف.'],
qb:[
Q(1,'الممنوع من الصرف يجر بـ:',['الفتحة نيابة عن الكسرة','الكسرة دائمًا','الياء','الألف'],0,['صحيح.','إلا بشرطين.','للمثنى.','لا ألف في الجر.'],''),
Q(1,'«مررتُ بأحمدَ» علامة جر (أحمد):',['الفتحة','الكسرة','الياء','الضمة'],0,['صحيح: ممنوع من الصرف.','الكسرة تكون إذا أضيف أو اقترن بـ(ال).','للمثنى.','للرفع.'],''),
Q(1,'«صليتُ في المساجدِ» جر (المساجد) بالكسرة لأنه:',['مقترن بـ(ال)','مضاف','مثنى','فعل'],0,['صحيح.','ليس مضافًا.','ليس مثنى.','ليس فعلًا.'],''),
Q(2,'«انقضت قواتنا على مواقعِ العدو» جر (مواقع) بالكسرة لأنه:',['مضاف','معرّف بـ(ال)','علم','مؤنث'],0,['صحيح.','ليس فيه ال.','ليست علة الجر.','ليست علة الجر.'],''),
Q(2,'«أعجبتُ بعمرَ بن الخطاب» (عمر) علامة جره:',['الفتحة','الكسرة','الياء','التنوين'],0,['صحيح.','ممنوع من الصرف.','ليس مثنى.','الممنوع لا ينوّن.'],''),
Q(2,'أي الجمل فيها ممنوع من الصرف مجرور بالفتحة؟',['صليتُ في مساجدَ أثرية','صليتُ في المساجدِ الأثرية','صليتُ في مسجدِ القرية','صليتُ في المسجدِ'],0,['صحيح: غير مضاف وغير مقترن.','مقترن بـ(ال).','مفرد مضاف.','مفرد مصروف.'],''),
Q(3,'متى يرجع الممنوع من الصرف إلى أصله في الجر؟',['إذا اقترن بـ(ال) أو أضيف','إذا كان علمًا','إذا كان جمعًا','إذا كان صفة'],0,['صحيح.','لا علاقة.','لا علاقة.','لا علاقة.'],''),
Q(3,'«كان عمرُ عادلًا» (عمر):',['اسم كان مرفوع بالضمة','مجرور بالفتحة','منصوب','مبني'],0,['صحيح: يرفع بالضمة.','الجر غير الرفع.','هو في موضع رفع.','معرب.'],'')]}
);})();


;
/* ===== ar13.js ===== */
(function(){const Q=BQ;
SUBJ_AR.units[3].lessons.push(
{t:'الفعل المعرب والمبني: نصب المضارع وجزمه',
long:['<b>الفعل المعرب:</b> ما يتغير شكل آخره حسب موقعه في الجملة: يفهمُ المواطنُ واجبه، لن يفهمَ، لم يفهمْ. <b>الفعل المبني:</b> ما لا يتغير شكل آخره (صنعَ). الماضي والأمر مبنيان دائمًا. والمضارع الأصل فيه الإعراب وأحيانًا يبنى.','<b>المضارع المعرب:</b> هو الذي لم يتصل به نون النسوة أو نون التوكيد، وله ثلاث حالات: مرفوع، منصوب، مجزوم. يُرفع إذا لم يسبقه ناصب أو جازم.','<b>نصبه:</b> تنصبه أدوات النصب: أنْ، لنْ، كي، لام التعليل، حتى، فاء السببية، لام الجحود، واو المعية. فمثلًا: (ندعو الله أن يغفرَ لنا). وعلامة النصب: الفتحة الظاهرة في الصحيح الآخر وفي المعتل بالياء والواو (لن نبكيَ، يجب أن تسموَ)، والفتحة المقدرة في المعتل بالألف (لم يكن الله ليرضى)، وحذف النون في الأفعال الخمسة (أنتما لن تقصّرا).','<b>جزمه:</b> يجزم فعلًا واحدًا بأدوات: لم (نفي وقلب الزمن للماضي)، لما (نفي مع توقع الحدوث)، لام الأمر، لا الناهية. وتجزم فعلين (فعل الشرط وجوابه): إنْ، مَنْ، ما، مهما، متى، أينما، أيّان، أنّى، حيثما، أيّ.','<b>علامات الجزم:</b> السكون في الصحيح الآخر (لا تتكبرْ)، وحذف حرف العلة في المعتل الآخر (من يهدِ الله)، وحذف النون في الأفعال الخمسة (لا تقولوا).','<b>جزم المضارع في جواب الطلب:</b> يجزم إذا وقع جوابًا للأمر أو النهي بشروط: أن يتقدم الطلب، وأن يكون المضارع مترتبًا عليه، فإن لم يكن كذلك رفع: (لا تدنُ من الأسد تسلمْ) بجزم تسلم، و(لا تدنُ من الأسد يأكلُك) برفع يأكل.'],
sum:['الماضي والأمر مبنيان، والمضارع معرب إلا مع نون النسوة أو التوكيد.','النصب: أن، لن، كي، لام التعليل، حتى، فاء السببية، لام الجحود، واو المعية.','الجزم: لم، لما، لام الأمر، لا الناهية، وأدوات الشرط تجزم فعلين.','علامة الجزم: السكون، أو حذف حرف العلة، أو حذف النون.'],
qb:[
Q(1,'الفعل الذي يبنى دائمًا:',['الماضي','المضارع','الأفعال الخمسة','المضارع المعتل'],0,['صحيح، ومعه الأمر.','الأصل فيه الإعراب.','معربة.','معرب.'],''),
Q(1,'أداة النصب بين الآتية:',['لن','لم','لما','لا الناهية'],0,['صحيح.','جازمة.','جازمة.','جازمة.'],''),
Q(1,'«لم يفهمْ» علامة جزم (يفهم):',['السكون','الفتحة','الضمة','حذف النون'],0,['صحيح.','للنصب.','للرفع.','للأفعال الخمسة.'],''),
Q(2,'«أنتما لن تقصّرا» علامة نصب (تقصّرا):',['حذف النون','الفتحة','السكون','الضمة'],0,['صحيح: من الأفعال الخمسة.','تلك للمفرد.','للجزم.','للرفع.'],''),
Q(2,'«لم يكن الله ليرضى» نصب (يرضى) بـ:',['فتحة مقدرة على الألف','فتحة ظاهرة','حذف النون','سكون'],0,['صحيح: معتل بالألف.','لا تظهر على الألف.','ليس من الخمسة.','للجزم.'],''),
Q(2,'«من يهدِ الله» جزم (يهد) بـ:',['حذف حرف العلة','السكون','حذف النون','الفتحة'],0,['صحيح: معتل الآخر.','للصحيح.','ليس من الخمسة.','للنصب.'],''),
Q(3,'لماذا رُفع المضارع في «لا تدنُ من الأسد يأكلُك»؟',['لأن الأكل لا يترتب على النهي عن الدنو','لأن الجواب بعد النهي دائمًا مجزوم','لأنه منصوب بأن','لأنه مبني'],0,['صحيح: يجزم إذا ترتب على الطلب، وإلا رفع.','هذا يصح فقط إذا ترتب (لا تدنُ تسلمْ).','لا ناصب هنا.','المضارع هنا معرب.'],''),
Q(3,'«لمّا» تفيد:',['نفي الفعل مع توقع حدوثه','النهي','الأمر','الشرط'],0,['صحيح.','للا الناهية.','للام الأمر.','أدوات الشرط غيرها.'],'')]},
{t:'المبني من الأفعال وأحوال بنائه',
long:['<b>الفعل الماضي يبنى على:</b> (1) الفتح: إذا اتصلت به تاء التأنيث (شكرتْ الله)، أو ألف الاثنين (شكرا)، أو اتصل به ضمير نصب متصل (ياء المتكلم، نا، كاف الخطاب، هاء الغائب)، أو كان الفاعل اسمًا ظاهرًا (حفل تاريخنا بالأمجاد). (2) الضم: إذا اتصلت به واو الجماعة: آمنوا وعملوا الصالحات. (3) السكون: إذا اتصلت به ضمائر الرفع المتحركة: تاء الفاعل (أقسمتُ)، نا (أعددنا)، نون النسوة (إذا النساء نشأنَ).','<b>فعل الأمر يبنى</b> على ما يجزم به مضارعه: (1) السكون: إذا كان صحيح الآخر ولم يتصل به ألف الاثنين أو واو الجماعة أو ياء المخاطبة (اقرأْ)، أو اتصلت به نون النسوة (واذكرْنَ). (2) الفتح: إذا اتصلت به نون التوكيد (اصبرنَّ). (3) حذف حرف العلة: إذا كان معتل الآخر (ادعُ). (4) حذف النون: إذا اتصلت به ألف الاثنين أو واو الجماعة أو ياء المخاطبة (قِفا نبكِ، اذكرا، أقيموا، كلي واشربي).','<b>الفعل المضارع:</b> الأصل فيه الإعراب، ويبنى إذا اتصلت به نون النسوة (يبنى على السكون) أو نون التوكيد (يبنى على الفتح).'],
sum:['الماضي: فتح مع تاء التأنيث وألف الاثنين وضمائر النصب، وضم مع واو الجماعة، وسكون مع ضمائر الرفع المتحركة.','الأمر يبنى على ما يجزم به مضارعه: سكون أو حذف حرف العلة أو حذف النون، وفتح مع نون التوكيد.','المضارع يبنى مع نون النسوة (سكون) ونون التوكيد (فتح).'],
qb:[
Q(1,'الفعل الماضي مع واو الجماعة يبنى على:',['الضم','الفتح','السكون','حذف النون'],0,['صحيح.','مع تاء التأنيث.','مع تاء الفاعل.','للأمر.'],''),
Q(1,'«شكرتُ» الماضي يبنى على:',['السكون','الفتح','الضم','الكسر'],0,['صحيح: تاء الفاعل ضمير متحرك.','هنا ضمير رفع متحرك.','للواو.','ليس هذا.'],''),
Q(1,'الأمر «اقرأْ» مبني على:',['السكون','الفتح','حذف النون','حذف حرف العلة'],0,['صحيح.','لنون التوكيد.','للأفعال الخمسة.','للمعتل.'],''),
Q(2,'«أقيموا الصلاة» الأمر مبني على:',['حذف النون','السكون','الضم','الفتح'],0,['صحيح: اتصلت به واو الجماعة.','ليس مع الواو.','الضم للماضي.','لنون التوكيد.'],''),
Q(2,'«ادعُ إلى سبيل ربك» الأمر مبني على:',['حذف حرف العلة','السكون','حذف النون','الفتح'],0,['صحيح: معتل الآخر.','للصحيح.','ليس من الخمسة.','لنون التوكيد.'],''),
Q(2,'«اصبرنَّ على الشدائد» الأمر مبني على:',['الفتح','السكون','حذف النون','الضم'],0,['صحيح: نون التوكيد.','لنون النسوة.','للواو.','ليس ماضيًا.'],''),
Q(3,'«شكرتْ الفتاةُ الله» الماضي مبني على:',['الفتح','الضم','السكون','حذف النون'],0,['صحيح: لاتصال تاء التأنيث (والفاعل ظاهر).','للواو.','للضمائر المتحركة.','للأمر.'],''),
Q(3,'المضارع يبنى على السكون إذا اتصلت به:',['نون النسوة','نون التوكيد','واو الجماعة','ألف الاثنين'],0,['صحيح.','يبنى على الفتح.','يعرب (من الخمسة).','يعرب (من الخمسة).'],'')]}
);})();


;
/* ===== ar14.js ===== */
(function(){const Q=BQ;
SUBJ_AR.units[3].lessons.push(
{t:'بناء المضارع وتوكيده بالنون',
long:['<b>المضارع يبنى</b> إذا اتصلت به: (1) نون النسوة فيبنى على السكون: المثقفاتُ يخدمْنَ المجتمع. (2) نون التوكيد (الثقيلة أو الخفيفة) اتصالًا مباشرًا فيبنى على الفتح: لينصرنَّ الله من ينصره، ولا تقولنَّ لشيء إني فاعل ذلك غدًا. فإن لم يتصل به مباشرة (كأن يفصل بينهما ألف الاثنين أو واو الجماعة أو ياء المخاطبة) كان معربًا: لا تهملي في عملك، لا تخذلان.','<b>يجب توكيد المضارع بالنون</b> إذا كان جوابًا لقسم، متصلًا بلام القسم، دالًّا على المستقبل: والله لأكرمنَّ ضيوفي. <b>ويجوز توكيده</b> إذا دل على الطلب (الأمر: لينفقنَّ، النهي: لا تكتمنَّ الشهادة، الاستفهام: أتشاركنَّ). <b>ويمتنع</b> في غير الحالات السابقة. أما الفعل الماضي فلا يؤكد بالنون، وفعل الأمر يجوز توكيده: اصبرنَّ على الشدائد.'],
sum:['المضارع مع نون النسوة مبني على السكون.','مع نون التوكيد المباشرة مبني على الفتح.','يجب التوكيد في جواب القسم المثبت المستقبل المقترن باللام، ويجوز مع الطلب.'],
qb:[
Q(1,'المضارع المتصل بنون النسوة يبنى على:',['السكون','الفتح','الضم','حذف النون'],0,['صحيح.','لنون التوكيد.','لا يبنى عليه.','للأفعال الخمسة.'],''),
Q(1,'«لينصرنَّ الله» المضارع مبني على:',['الفتح','السكون','الضم','حذف النون'],0,['صحيح.','لنون النسوة.','لا يبنى عليه.','للأفعال الخمسة.'],''),
Q(1,'الفعل الماضي:',['لا يؤكد بالنون','يؤكد دائمًا','يجب توكيده','يؤكد في القسم'],0,['صحيح.','لا يؤكد.','لا يؤكد.','لا يؤكد.'],''),
Q(2,'«والله لأكرمنَّ ضيوفي» توكيد الفعل:',['واجب','جائز','ممتنع','غير مسموح'],0,['صحيح: جواب قسم مثبت مستقبل مقترن باللام.','واجب لا جائز.','ليس ممتنعًا.','مسموح وواجب.'],''),
Q(2,'«لا تهملي في عملك» المضارع فيه:',['معرب','مبني على الفتح','مبني على السكون','مبني على الضم'],0,['صحيح: ياء المخاطبة لا تبني.','النون غير مباشرة.','لا نون نسوة.','لا يبنى.'],''),
Q(2,'«اصبرنَّ على الشدائد» توكيد فعل الأمر:',['جائز','واجب','ممتنع','محرم'],0,['صحيح.','ليس واجبًا.','يجوز.','يجوز.'],''),
Q(3,'متى يمتنع توكيد المضارع بالنون؟',['في غير القسم وغير الطلب','مع الأمر','مع النهي','مع الاستفهام'],0,['صحيح.','يجوز.','يجوز.','يجوز.'],''),
Q(3,'«لا تخذلانّ» ماذا يحدث في المضارع إذا فصلت ألف الاثنين بينه وبين النون؟',['يبقى معربًا','يبنى على الفتح','يبنى على السكون','يبنى على الضم'],0,['صحيح: الاتصال غير مباشر.','يبنى مع الاتصال المباشر.','لنون النسوة.','لا يبنى.'],'')]},
{t:'الأفعال الخمسة وإعرابها',
long:['<b>الأفعال الخمسة:</b> كل فعل مضارع اتصلت به ألف الاثنين أو واو الجماعة أو ياء المخاطبة.','<b>صورها خمس:</b> (1) ألف الاثنين للمخاطب: أنتما تدافعان. (2) ألف الاثنين للغائب: هما يدافعان. (3) واو الجماعة للمخاطب: أنتم تدافعون. (4) واو الجماعة للغائب: هم يدافعون. (5) ياء المخاطبة: أنتِ تدافعين. وليست خمسة في العدد، لكنها تأتي على هذه الصور الخمس.','<b>إعرابها:</b> ترفع بثبوت النون، وتنصب وتجزم بحذفها: قال تعالى: إن الذين تدعون من دون الله لن يخلقوا ذبابًا... وإن يسلبهم الذباب شيئًا لا يستنقذوه منه. فالفعل (تدعون) مرفوع لأنه لم يسبقه ناصب أو جازم وعلامة رفعه ثبوت النون. و(يخلقوا) منصوب لأنه سبقته أداة نصب وعلامة نصبه حذف النون. و(يستنقذوه) مجزوم لأنه جواب الشرط وعلامة جزمه حذف النون.'],
sum:['الأفعال الخمسة: مضارع اتصلت به ألف الاثنين أو واو الجماعة أو ياء المخاطبة.','ترفع بثبوت النون، وتنصب وتجزم بحذفها.'],
qb:[
Q(1,'أي الأفعال من الأفعال الخمسة؟',['يدافعان','يدافع','تدافع','أدافع'],0,['صحيح: اتصلت به ألف الاثنين.','لا اتصال.','لا اتصال.','لا اتصال.'],''),
Q(1,'تُرفع الأفعال الخمسة بـ:',['ثبوت النون','حذف النون','الضمة','السكون'],0,['صحيح.','للنصب والجزم.','للمفرد.','للجزم.'],''),
Q(1,'«أنتِ تدافعين» من الأفعال الخمسة لأن فيها:',['ياء المخاطبة','واو الجماعة','ألف الاثنين','نون النسوة'],0,['صحيح.','ليست هنا.','ليست هنا.','لا تدخل في الخمسة.'],''),
Q(2,'«لن يخلقوا ذبابًا» علامة نصب (يخلقوا):',['حذف النون','الفتحة','السكون','ثبوت النون'],0,['صحيح.','ليس مفردًا.','للجزم في المفرد.','للرفع.'],''),
Q(2,'«إن تدعو أجبتُ» علامة جزم (تدعو):',['حذف النون','السكون','ثبوت النون','الضمة'],0,['صحيح: للفعل الخمسة.','للمفرد.','للرفع.','للرفع.'],''),
Q(2,'«الطلاب يجتهدون» علامة رفع (يجتهدون):',['ثبوت النون','حذف النون','الفتحة','الضمة'],0,['صحيح.','للنصب.','للنصب.','للمفرد.'],''),
Q(3,'«أنتم لم تقصّروا» الفعل تقصروا:',['مجزوم بحذف النون','مرفوع بثبوتها','منصوب بالفتحة','مبني على السكون'],0,['صحيح: سبقته لم.','للرفع.','ليس مفردًا.','معرب.'],''),
Q(3,'عدد صور الأفعال الخمسة:',['خمس صور','ثلاث','سبع','أربع'],0,['صحيح: ألف الاثنين للمخاطب والغائب، واو الجماعة للمخاطب والغائب، ياء المخاطبة.','أكثر.','أقل.','أكثر.'],'')]}
);
SUBJ_AR.units.push({id:'a5',t:'الوحدة الخامسة: مرفوعات الأسماء',outcomes:'تحديد المبتدأ والخبر وأنواع الخبر والتقديم والحذف.',lessons:[
{t:'المبتدأ والخبر وأنواع الخبر',
long:['مرفوعات الأسماء: المبتدأ والخبر، اسم كان وأخواتها، اسم أفعال المقاربة والرجاء والشروع، خبر إنّ وأخواتها، خبر لا النافية للجنس، الفاعل، نائب الفاعل.','الجملة الاسمية تتكون من ركنين أساسيين: <b>المبتدأ والخبر</b>، ولا يتم معناها إلا بهما: العلمُ نورٌ.','<b>المبتدأ:</b> اسم مرفوع متحدَّث عنه يقع في أول الجملة غالبًا، وقد يتأخر تبعًا لسياق الأسلوب، وقد يُسبق بلام التوكيد (لَمحمدٌ عالم)، أو بلام القسم (لَعمرُك لأكافحنَّ)، أو بحرف استفهام (هل المدرسُ حاضر؟)، أو حرف نفي (ما النجاحُ سهلٌ).','<b>الخبر:</b> هو الجزء المتحدَّث به عن المبتدأ وتتم به الفائدة معه.','<b>أنواع الخبر:</b> (أ) <b>مفرد:</b> ما ليس جملة ولا شبه جملة، ويطابق المبتدأ في النوع (التذكير والتأنيث) والعدد (الإفراد والتثنية والجمع): الكتابُ مفيدٌ، المتناظرانِ حاضران، المتعلمات نافعات. (ب) <b>جملة:</b> اسمية أو فعلية، وتحتاج إلى رابط (ضمير يعود على المبتدأ ويطابقه نوعًا وعددًا): مصرُ آثارُها خالدةٌ، العلماءُ يخدمون البشرية، وتكون في محل رفع. (جـ) <b>شبه جملة:</b> ظرف زمان أو مكان أو جار ومجرور: السفرُ غدًا، الطائرةُ فوقَ السحاب، السعادةُ في العمل، ولا يشترط فيه شيء.','<b>تعدد الخبر:</b> قد يتعدد الخبر للمبتدأ الواحد: مصرُ خالدةٌ، وفيةٌ، خيرُها كثيرٌ، تعرف واجبَها.'],
sum:['الجملة الاسمية: مبتدأ وخبر.','المبتدأ مرفوع متحدَّث عنه، والخبر ما تتم به الفائدة.','الخبر: مفرد، أو جملة (اسمية أو فعلية بشرط الرابط)، أو شبه جملة.','يجوز تعدد الخبر.'],
qb:[
Q(1,'في «العلمُ نورٌ» الخبر هو:',['نور','العلم','لا يوجد','الجملة كلها'],0,['صحيح.','مبتدأ.','فيها خبر.','الخبر جزء منها.'],''),
Q(1,'في «السعادةُ في العمل» الخبر:',['شبه جملة','مفرد','جملة فعلية','جملة اسمية'],0,['صحيح: جار ومجرور.','ليس مفردًا.','لا فعل.','ليس جملة.'],''),
Q(1,'«الكتابُ مفيدٌ» نوع الخبر:',['مفرد','جملة','شبه جملة','ظرف'],0,['صحيح.','ليس جملة.','ليس شبه جملة.','ليس ظرفًا.'],''),
Q(2,'«العلماءُ يخدمون البشريةَ» نوع الخبر:',['جملة فعلية','مفرد','شبه جملة','جملة اسمية'],0,['صحيح: يخدمون فعل مضارع.','ليس مفردًا.','ليس ظرفًا.','لا مبتدأ في الخبر.'],''),
Q(2,'الرابط في «مصرُ آثارُها خالدةٌ»:',['الضمير في (آثارها)','الفعل','الجار','لا يوجد'],0,['صحيح: يعود على المبتدأ.','لا فعل.','لا جار.','يوجد رابط.'],''),
Q(2,'«الطائرةُ فوقَ السحاب» الخبر:',['شبه جملة ظرف مكان','مفرد','جملة','فعل'],0,['صحيح.','ليس مفردًا.','ليس جملة.','ليس فعلًا.'],''),
Q(3,'يشترط في الخبر المفرد أن:',['يطابق المبتدأ في النوع والعدد','يكون جملة','يتقدم','يحذف'],0,['صحيح.','المفرد ليس جملة.','ليس شرطًا.','ليس شرطًا.'],''),
Q(3,'«مصرُ خالدةٌ، وفيةٌ، خيرُها كثيرٌ» هذا مثال على:',['تعدد الخبر','تعدد المبتدأ','حذف الخبر','حذف المبتدأ'],0,['صحيح.','المبتدأ واحد.','الخبر مذكور.','المبتدأ مذكور.'],'')]}
]});
})();


;
/* ===== ar15.js ===== */
(function(){const Q=BQ;
const U=SUBJ_AR.units.find(u=>u.id==='a5')||SUBJ_AR.units[4];
U.lessons.push(
{t:'تقديم الخبر على المبتدأ',
long:['الأصل أن يتقدم المبتدأ على الخبر، وقد يتقدم الخبر على المبتدأ.','<b>يجوز</b> تقديم الخبر إذا كان شبه جملة (ظرفًا أو جارًّا ومجرورًا) والمبتدأ معرفة: في التأني السلامةُ، فوقَ السحابِ الطائرةُ.','<b>يجب</b> تقديم الخبر في ثلاث حالات: (أ) إذا كان الخبر شبه جملة والمبتدأ نكرة: في جامعتنا علماءُ، عندنا باحثون. (ب) إذا كان الخبر له الصدارة كأسماء الاستفهام: متى نصرُ الله؟ كيف أخوك؟ (جـ) إذا اتصل بالمبتدأ ضمير يعود على بعض الخبر: للمحسنِ إحسانُه.'],
sum:['الأصل تقدم المبتدأ.','يجوز تقديم الخبر شبه الجملة مع المبتدأ المعرفة.','يجب إذا كان المبتدأ نكرة والخبر شبه جملة، أو الخبر اسم استفهام، أو في المبتدأ ضمير يعود على الخبر.'],
qb:[
Q(1,'الأصل في ترتيب الجملة الاسمية:',['تقدم المبتدأ','تقدم الخبر','حذف المبتدأ','حذف الخبر'],0,['صحيح.','فرع.','عارض.','عارض.'],''),
Q(1,'«متى نصرُ الله؟» تقديم الخبر هنا:',['واجب','جائز','ممنوع','غير موجود'],0,['صحيح: اسم استفهام.','واجب.','ليس ممنوعًا.','الخبر متقدم.'],''),
Q(1,'«في جامعتنا علماءُ» تقديم الخبر:',['واجب','جائز','ممتنع','لا يوجد'],0,['صحيح: المبتدأ نكرة والخبر شبه جملة.','ليس جائزًا فقط.','ليس ممتنعًا.','موجود.'],''),
Q(2,'«فوقَ السحابِ الطائرةُ» تقديم الخبر:',['جائز','واجب','ممتنع','خطأ'],0,['صحيح: المبتدأ معرفة.','ليس واجبًا.','ليس ممتنعًا.','صحيحة.'],''),
Q(2,'سبب وجوب التقديم في «للمحسنِ إحسانُه»:',['ضمير في المبتدأ يعود على الخبر','المبتدأ نكرة','الخبر اسم استفهام','الخبر مفرد'],0,['صحيح.','المبتدأ معرفة بالإضافة.','ليس استفهامًا.','الخبر شبه جملة.'],''),
Q(2,'«كيف أخوك؟» (كيف) في محل رفع:',['خبر مقدم','مبتدأ','فاعل','مفعول'],0,['صحيح.','أخوك مبتدأ مؤخر.','لا فعل.','لا فعل.'],''),
Q(3,'أي جملة يجب فيها تقديم الخبر؟',['عندنا باحثون','الطائرة فوق السحاب','العلم نور','السفر غدًا'],0,['صحيح: مبتدأ نكرة.','معرفة فيجوز.','خبر مفرد.','معرفة فيجوز.'],''),
Q(3,'«أين الكتاب؟» الكتاب:',['مبتدأ مؤخر','خبر مقدم','فاعل','مفعول به'],0,['صحيح.','(أين) الخبر.','لا فعل.','لا فعل.'],'')]},
{t:'حذف المبتدأ أو الخبر',
long:['<b>يجوز</b> حذف المبتدأ أو الخبر إذا فُهم من الكلام: كأن يكون جوابًا عن استفهام: من عندك؟ الأستاذُ، (أي: الأستاذ عندي). أين الكتاب؟ فوق المكتب، (أي: الكتاب فوق المكتب). ويحذف المبتدأ من عناوين الكتب والقصص: عبقريةُ عمر. ويحذف الخبر: السمعُ والطاعةُ لك.','<b>يجب حذف المبتدأ:</b> (1) إذا كان مصدرًا نائبًا عن فعله: سمعٌ وطاعةٌ، أي أمري سمعٌ وطاعةٌ، فإذا جاء المصدر منصوبًا كان مفعولًا مطلقًا: صبرًا على الشدائد. (2) إذا كان الخبر صريحًا في القسم وليس نصًّا فيه: في ذمتي لأكافحنَّ لرفعة الوطن، أي في ذمتي عهدٌ أو ميثاقٌ. أما إذا كان الخبر يفيد القسم فلا يحذف المبتدأ.','<b>يجب حذف الخبر:</b> (1) بعد (لولا) إذا كان الخبر كونًا عامًّا (موجود أو كائن): لولا الإيمانُ لضلَّ الناس، أي لولا الإيمانُ موجودٌ. فإن كان الخبر كونًا خاصًّا ذُكر: لولا الطائرةُ ذاهبةٌ إلى أسوان ما سافرت. (2) بعد واو المعية: الباحثُ ومعملُه، أي مقترنان. (3) إذا كان المبتدأ صريحًا في القسم: لعمرُك لأجتهدنَّ، أي لعمرُك قَسَمي.'],
sum:['يجوز الحذف إذا فُهم المعنى كالجواب عن سؤال أو العنوان.','يجب حذف المبتدأ مع المصدر النائب عن فعله وبعض الأقسام.','يجب حذف الخبر بعد لولا إذا كان كونًا عامًّا، وبعد واو المعية، وبعد المبتدأ الصريح في القسم.'],
qb:[
Q(1,'«من عندك؟ الأستاذُ» حُذف:',['الخبر جوازًا','المبتدأ وجوبًا','الخبر وجوبًا','لم يحذف شيء'],0,['صحيح: الأستاذ عندي.','المبتدأ مذكور.','جوازًا.','حذف.'],''),
Q(1,'«سمعٌ وطاعةٌ» حُذف:',['المبتدأ وجوبًا','الخبر وجوبًا','المبتدأ جوازًا','لا شيء'],0,['صحيح: أمري سمعٌ وطاعةٌ.','الخبر مذكور.','وجوبًا.','حذف.'],''),
Q(1,'«لولا الإيمانُ لضلَّ الناس» الخبر المحذوف تقديره:',['موجود','ذاهب','كريم','قائم بالسفر'],0,['صحيح: كون عام.','ليس تقديرًا.','ليس تقديرًا.','ليس تقديرًا.'],''),
Q(2,'«لعمرُك لأجتهدنَّ» الخبر:',['محذوف وجوبًا تقديره قسمي','مذكور','محذوف جوازًا','لا خبر'],0,['صحيح.','غير مذكور.','وجوبًا.','للمبتدأ خبر.'],''),
Q(2,'«الباحثُ ومعملُه» الخبر المحذوف:',['مقترنان','موجود','قائم','حاضر'],0,['صحيح: بعد واو المعية.','لا يناسب.','لا يناسب.','لا يناسب.'],''),
Q(2,'«عبقريةُ عمر» حُذف:',['المبتدأ جوازًا في العنوان','الخبر وجوبًا','الفعل','الفاعل'],0,['صحيح: هذه عبقرية عمر.','الخبر مذكور.','لا فعل.','لا فعل.'],''),
Q(3,'متى يُذكر الخبر بعد (لولا)؟',['إذا كان كونًا خاصًّا','دائمًا','لا يذكر أبدًا','إذا كان مفردًا'],0,['صحيح: لولا الطائرةُ ذاهبةٌ ما سافرت.','يحذف مع العام.','يذكر مع الخاص.','ليس بالإفراد.'],''),
Q(3,'«صبرًا على الشدائد» المصدر:',['مفعول مطلق منصوب','مبتدأ','فاعل','خبر'],0,['صحيح: نائب عن فعله.','المرفوع مبتدأ.','لا فعل.','ليس خبرًا.'],'')]},
{t:'نماذج إعراب المبتدأ والخبر',
long:['<b>لكلِّ دمعٍ جرى من مقلةٍ سببٌ:</b> اللام حرف جر، كل اسم مجرور بالكسرة؛ والجار والمجرور شبه جملة في محل رفع خبر مقدم. دمع مضاف إليه مجرور. جرى فعل ماضٍ مبني على الفتحة المقدرة والفاعل ضمير مستتر والجملة في محل جر صفة لدمع. من مقلة جار ومجرور متعلق بـ جرى. سبب مبتدأ مؤخر مرفوع بالضمة.','<b>لعمرُك لأسعينَّ في الخير:</b> اللام للابتداء، عمر مبتدأ مرفوع، والكاف مضاف إليه، والخبر محذوف وجوبًا تقديره قسمي. اللام للقسم، أسعين فعل مضارع مبني على الفتح لاتصاله بنون التوكيد، والفاعل مستتر تقديره أنا، وجملة الجواب لا محل لها.','<b>لولا المشقةُ سادَ الناسُ كلُّهم:</b> لولا حرف امتناع لوجود، المشقة مبتدأ مرفوع خبره محذوف وجوبًا تقديره موجودة، سادَ فعل ماضٍ مبني على الفتح، الناس فاعل، كل توكيد مرفوع وهم مضاف إليه.'],
sum:['في إعراب المبتدأ والخبر حدد نوع الخبر أولًا، ثم هل هو مقدم أو محذوف.','لعمرك: مبتدأ خبره محذوف وجوبًا.','بعد لولا: مبتدأ خبره محذوف وجوبًا.'],
qb:[
Q(1,'إعراب «سببٌ» في «لكل دمع جرى من مقلة سبب»:',['مبتدأ مؤخر','خبر مقدم','فاعل','مفعول به'],0,['صحيح.','الخبر شبه الجملة.','لا فعل له.','لا فعل ناصب.'],''),
Q(1,'إعراب «لكل» في الجملة نفسها:',['جار ومجرور خبر مقدم','مبتدأ','فاعل','حال'],0,['صحيح.','المبتدأ سبب.','ليس فاعلًا.','ليس حالًا.'],''),
Q(2,'«عمرُك» في «لعمرُك لأسعينَّ» إعرابها:',['مبتدأ خبره محذوف','فاعل','خبر','مفعول به'],0,['صحيح.','لا فعل قبله.','هو المبتدأ.','لا فعل.'],''),
Q(2,'«لأسعينَّ» الفعل:',['مضارع مبني على الفتح لاتصاله بنون التوكيد','مرفوع بالضمة','مجزوم','معرب منصوب'],0,['صحيح.','مبني.','ليس مجزومًا.','ليس منصوبًا.'],''),
Q(2,'«المشقةُ» في «لولا المشقةُ سادَ الناس»:',['مبتدأ خبره محذوف وجوبًا','فاعل','خبر','مفعول به'],0,['صحيح.','الفاعل الناس.','ليس خبرًا.','ليس مفعولًا.'],''),
Q(3,'(لولا) في هذه الجملة:',['حرف امتناع لوجود','اسم شرط','فعل','حرف جر'],0,['صحيح.','حرف.','حرف.','ليس جارًّا.'],''),
Q(3,'جملة «سادَ الناس كلهم» بعد لولا:',['جواب الشرط لا محل لها','خبر','صفة','حال'],0,['صحيح.','الخبر محذوف.','لا يوصف بها.','لا يحال بها.'],''),
Q(3,'«جرى» في «دمع جرى»:',['فعل ماض مبني على الفتحة المقدرة','فعل مضارع','اسم','حرف'],0,['صحيح: الألف للتعذر.','ماض.','فعل.','فعل.'],'')]}
);
})();


;
/* ===== ar16.js ===== */
(function(){const Q=BQ;
const U=SUBJ_AR.units.find(u=>u.id==='a5')||SUBJ_AR.units[4];
U.lessons.push(
{t:'نماذج إعراب إضافية في المبتدأ والخبر',
long:['<b>كلُّ منزلٍ وحديقتُه:</b> كل مبتدأ مرفوع بالضمة، منزل مضاف إليه مجرور، الواو حرف عطف يدل على المصاحبة، حديقة اسم معطوف على كل مرفوع، والهاء ضمير مبني في محل جر مضاف إليه، والخبر محذوف وجوبًا تقديره (مقترنان).','<b>صبرٌ جميلٌ:</b> صبر خبر لمبتدأ محذوف وجوبًا تقديره (حالتي أو أمري)، مرفوع بالضمة. جميل نعت مرفوع.','<b>صبرًا على الشدائد:</b> صبرًا مفعول مطلق منصوب بالفتحة وهو نائب عن فعله المحذوف (اصبر). على الشدائد جار ومجرور.','<b>كيف السلوانُ؟</b> كيف اسم استفهام خبر مقدم وجوبًا مبني على الفتح. السلوان مبتدأ مؤخر مرفوع بالضمة.'],
sum:['كل منزل وحديقته: الخبر محذوف تقديره مقترنان.','صبرٌ جميل: خبر لمبتدأ محذوف.','صبرًا: مفعول مطلق.','كيف: خبر مقدم.'],
qb:[
Q(1,'«صبرٌ جميلٌ» إعراب (صبر):',['خبر لمبتدأ محذوف','مبتدأ','فاعل','مفعول مطلق'],0,['صحيح: صبري صبر جميل.','الخبر محذوف المبتدأ.','لا فعل.','مرفوع لا منصوب.'],''),
Q(1,'(جميل) في «صبرٌ جميلٌ»:',['نعت','خبر','حال','مبتدأ'],0,['صحيح.','الخبر صبر.','ليس حالًا.','ليس مبتدأ.'],''),
Q(2,'«صبرًا على الشدائد» (صبرًا):',['مفعول مطلق نائب عن فعله','مبتدأ','خبر','حال'],0,['صحيح.','منصوب.','منصوب.','ليس حالًا.'],''),
Q(2,'«كيف السلوانُ؟» (السلوان):',['مبتدأ مؤخر','فاعل','خبر','مفعول به'],0,['صحيح.','لا فعل.','الخبر كيف.','لا فعل.'],''),
Q(2,'الواو في «كلُّ منزلٍ وحديقتُه»:',['حرف عطف يدل على المصاحبة','واو الجماعة','حرف جر','واو القسم'],0,['صحيح.','لا فعل.','ليست جارة.','ليست قسمًا.'],''),
Q(3,'الخبر المحذوف في «كلُّ منزلٍ وحديقتُه»:',['مقترنان','موجود','قسمي','سمع'],0,['صحيح.','لولا.','للقسم.','للمصدر.'],''),
Q(3,'(كيف) في إعرابها:',['اسم استفهام مبني على الفتح خبر مقدم','حرف','فاعل','مفعول'],0,['صحيح.','اسم.','ليست فاعلًا.','ليست مفعولًا.'],''),
Q(3,'الهاء في «حديقتُه»:',['ضمير مبني في محل جر مضاف إليه','فاعل','مبتدأ','خبر'],0,['صحيح.','لا فعل.','ليس مبتدأ.','ليس خبرًا.'],'')]},
{t:'كان وأخواتها: معانيها وعملها',
long:['تدخل كان أو إحدى أخواتها على المبتدأ والخبر فترفع الأول ويسمى (اسمها) وتنصب الثاني ويسمى (خبرها)، وتسمى أفعالًا ناسخة لأنها تغيّر حكم المبتدأ والخبر، أو أفعالًا ناقصة لأنها لا تكتفي بمرفوعها.','<b>معانيها:</b> كان: التوقيت في الماضي (وقد تفيد الاستمرار: كان الله غفورًا). أصبح: التوقيت في الصباح. أضحى: في الضحى. ظلّ: في النهار. أمسى: في المساء. بات: في الليل. صار: التحول من حال إلى حال. ما زال وما برح وما فتئ وما انفكّ: الاستمرار. ليس: النفي. ما دام: بيان المدة.','<b>الأمثلة:</b> كان الجوُّ باردًا، أصبحَ الجوُّ لطيفًا، ظلَّ المطرُ منهمرًا، صارتِ النارُ رمادًا، ما زالَ الحقُّ منتصرًا، ليسَ الباطلُ مستمرًّا، لن نُهزمَ ما دام اللهُ مؤيدَنا.','<b>العمل:</b> الأفعال (كان، أمسى، أصبح، أضحى، ظلّ، بات، صار) يعمل منها الماضي والمضارع والأمر. أما أفعال الاستمرار (زال، برح، انفك، فتئ) فلا يأتي منها إلا الماضي والمضارع، ويعمل المضارع عمل الماضي، ولا بد أن تُسبق بنفي. أما (ليس وما دام) فلا يأتي منهما مضارع ولا أمر.'],
sum:['كان وأخواتها ترفع المبتدأ اسمًا لها وتنصب الخبر.','لكل فعل معنى زمني أو تحوّل أو استمرار أو نفي.','أفعال الاستمرار تُسبق بنفي، وليس وما دام جامدان.'],
qb:[
Q(1,'تعمل كان وأخواتها في المبتدأ والخبر:',['ترفع الأول وتنصب الثاني','تنصب الأول وترفع الثاني','تجرّهما','تجزمهما'],0,['صحيح.','عكس عمل إنّ.','لا تجر.','لا تجزم.'],''),
Q(1,'«صار» تفيد:',['التحول','الاستمرار','النفي','التوقيت في الليل'],0,['صحيح.','لـ ما زال.','لـ ليس.','لـ بات.'],''),
Q(1,'«بات» تفيد التوقيت في:',['الليل','النهار','الصباح','الضحى'],0,['صحيح.','لـ ظل.','لـ أصبح.','لـ أضحى.'],''),
Q(2,'«ما زال الحق منتصرًا» (ما زال) تفيد:',['الاستمرار','النفي المحض','التحول','التوقيت'],0,['صحيح: النفي مع زال إثبات.','النفي تحول إلى استمرار.','لصار.','ليست توقيتًا.'],''),
Q(2,'«ليس الباطل مستمرًّا» (ليس) تفيد:',['النفي','الاستمرار','التحول','المدة'],0,['صحيح.','لـ ما زال.','لـ صار.','لـ ما دام.'],''),
Q(2,'«ما دام الله مؤيدنا» (ما دام) تفيد:',['بيان المدة','التحول','النفي فقط','التوقيت بالليل'],0,['صحيح.','لصار.','لليس.','لبات.'],''),
Q(3,'أي فعل لا يأتي منه مضارع ولا أمر؟',['ليس','كان','صار','أصبح'],0,['صحيح.','يأتي.','يأتي.','يأتي.'],''),
Q(3,'شرط عمل زال وبرح وفتئ وانفك:',['أن تسبق بنفي','أن تكون أمرًا','أن تسبق بإنّ','أن يليها جار'],0,['صحيح.','لا يأتي منها أمر.','إنّ لا علاقة لها.','ليس شرطًا.'],'')]},
{t:'أنواع خبر كان وتقدمه على اسمها',
long:['<b>خبر كان وأخواتها</b> مثل خبر المبتدأ فيكون:','(1) <b>مفردًا</b> يطابق الاسم في النوع والعدد ويكون منصوبًا بعلامة النصب الأصلية أو الفرعية: صار الجوُّ صحوًا، باتَ الماريان متحفزَيْن، ما زالت المجتهداتُ متفوقاتٍ، أمسى الباحثون ساهرين.','(2) <b>جملة اسمية أو فعلية</b> يشترط فيها ضمير يعود على الاسم ويطابقه: باتَ القمرُ ضوؤه ساطعٌ، وصار الشعبُ يحكم نفسَه، وتكون الجملة في محل نصب خبر.','(3) <b>شبه جملة</b> ظرفًا أو جارًّا ومجرورًا: سيظل الإنسانُ في صراع، باتت الغواصةُ تحت الماء.','<b>تقدم الخبر على الاسم:</b> يجوز إذا كان الخبر شبه جملة والاسم معرفة: كان فوق السارية العلمُ، ما يزال لله الفضلُ الأكبر. ويجب تأخير الاسم إذا كان الاسم نكرة والخبر شبه جملة: لا يزال في مصر أبطالٌ، ظلّ تحت الرماد نارٌ، وكذلك إذا كان في الاسم ضمير يعود على بعض الخبر: أصبح لكل جامعة مدرسوها.','<b>الأفعال التامة:</b> قد تأتي كان وأخواتها تامة غير ناقصة ولا ناسخة إذا اكتفت بمرفوعها فتكون الأفعال تامة وترفع فاعلًا فقط: اتقِ الله حيثما كنتَ، وراقبه حين تُمسي، وما دامتِ الحياةُ.'],
sum:['خبر كان: مفرد أو جملة بضمير رابط أو شبه جملة.','يجوز تقديم الخبر شبه الجملة على الاسم المعرفة، ويجب مع الاسم النكرة.','قد تأتي تامة فترفع فاعلًا فقط.'],
qb:[
Q(1,'خبر كان يكون:',['منصوبًا','مرفوعًا دائمًا','مجرورًا','مجزومًا'],0,['صحيح.','الاسم مرفوع.','لا يجر.','لا يجزم.'],''),
Q(1,'«باتَ القمرُ ضوؤه ساطعٌ» خبر بات:',['جملة اسمية في محل نصب','مفرد','شبه جملة','فعل'],0,['صحيح.','الخبر جملة.','ليس ظرفًا.','ليس فعلًا.'],''),
Q(1,'«ما زالت المجتهداتُ متفوقاتٍ» (متفوقاتٍ) خبر:',['منصوب بالكسرة نيابة عن الفتحة','مرفوع','مجرور أصلًا','مجزوم'],0,['صحيح: جمع مؤنث سالم.','الخبر منصوب.','نيابة عن الفتحة.','لا يجزم.'],''),
Q(2,'«لا يزال في مصر أبطالٌ» تأخير الاسم هنا:',['واجب','جائز','ممتنع','غير موجود'],0,['صحيح: الاسم نكرة والخبر شبه جملة.','ليس جائزًا فقط.','لا يمتنع.','موجود.'],''),
Q(2,'«كان فوق السارية العلمُ» تقديم الخبر:',['جائز','واجب','ممتنع','خطأ'],0,['صحيح: الاسم معرفة.','ليس واجبًا.','ليس ممتنعًا.','صحيح.'],''),
Q(2,'«أصبح لكل جامعة مدرسوها» تقديم الخبر واجب لأن:',['في الاسم ضميرًا يعود على بعض الخبر','الاسم نكرة','الخبر استفهام','الخبر جملة'],0,['صحيح.','معرفة بالإضافة.','ليس استفهامًا.','شبه جملة.'],''),
Q(3,'«اتقِ اللهَ حيثما كنتَ» (كنتَ) فعل:',['تام يرفع فاعلًا فقط','ناقص','ناسخ ينصب','مجزوم'],0,['صحيح.','لا خبر له.','لا ينصب.','ليس هنا.'],''),
Q(3,'«صار الشعبُ يحكم نفسَه» محل جملة «يحكم نفسه»:',['نصب خبر صار','رفع','جر','لا محل لها'],0,['صحيح.','خبر المرفوع المبتدأ.','لا جر.','لها محل.'],'')]},
{t:'أفعال المقاربة والرجاء والشروع',
long:['هذه الأفعال تدخل على المبتدأ والخبر فترفع الأول اسمًا لها وتنصب الثاني خبرًا لها. وهي ثلاثة أقسام:','<b>المقاربة:</b> كاد، أوشك. مثال: كاد الدعاةُ للسلام ينجحون، أوشكت المشروعاتُ الكبرى أن تتم. فخبرها جملة مضارعة، وقد يقترن بـ (أن): يقل اقترانه بها مع كاد، ويكثر مع أوشك.','<b>الرجاء:</b> عسى، حرى. مثال: عسى المحبون للسلام أن يتعاونوا، حرى الشعوبُ أن تتحد. يكثر اقتران الخبر بأن.','<b>الشروع:</b> وهي التي تدل على البدء في الفعل، وخبرها مضارع لا يقترن بأن.'],
sum:['أفعال المقاربة: كاد وأوشك.','الرجاء: عسى وحرى.','خبرها مضارع.','يقل اقتران الخبر بأن مع كاد، ويكثر مع أوشك وعسى وحرى.'],
qb:[
Q(1,'من أفعال المقاربة:',['كاد','عسى','حرى','ظل'],0,['صحيح.','للرجاء.','للرجاء.','من كان وأخواتها.'],''),
Q(1,'من أفعال الرجاء:',['عسى','كاد','أوشك','بات'],0,['صحيح.','مقاربة.','مقاربة.','من كان.'],''),
Q(2,'«أوشكت المشروعاتُ أن تتم» خبر أوشك:',['جملة مضارعة مسبوقة بأن','مفرد','شبه جملة','فعل ماض'],0,['صحيح.','ليس مفردًا.','ليس ظرفًا.','مضارع.'],''),
Q(2,'اقتران خبر كاد بأن:',['قليل','كثير','واجب','ممنوع تمامًا'],0,['صحيح.','لأوشك.','ليس واجبًا.','يقل ولا يمنع.'],''),
Q(2,'«عسى المحبون للسلام أن يتعاونوا» اسم عسى:',['المحبون','السلام','يتعاونوا','أن'],0,['صحيح.','مضاف إليه بعد اللام.','خبر.','حرف.'],''),
Q(3,'عمل هذه الأفعال:',['ترفع المبتدأ وتنصب الخبر','تنصب المبتدأ','تجر الخبر','لا تعمل'],0,['صحيح.','عكس إنّ.','لا تجر.','تعمل.'],''),
Q(3,'«حرى الشعوبُ أن تتحد» (الشعوب):',['اسم حرى مرفوع','خبر','فاعل لـ حرى','مفعول'],0,['صحيح.','الخبر أن والفعل.','تعمل عمل كان.','ليست مفعولًا.'],''),
Q(3,'اقتران خبر عسى بأن:',['كثير','قليل جدًّا','ممنوع','لا يقترن'],0,['صحيح.','عكسه.','ليس ممنوعًا.','يقترن غالبًا.'],'')]}
);
})();


;
/* ===== ar17.js ===== */
(function(){const Q=BQ;
const U=SUBJ_AR.units.find(u=>u.id==='a5')||SUBJ_AR.units[4];
U.lessons.push(
{t:'أفعال الشروع ونماذج إعرابية',
long:['<b>أفعال الشروع:</b> بدأ، شرع، أخذ، أنشأ، جعل. تدل على الشروع في الفعل وخبرها مضارع يمتنع اقترانه بأن: بدأ العالمُ يتطلع للسلام، شرع المصلحون ينادون به، أخذ الشعبُ يستيقظ، أنشأ السدُّ يؤتي ثماره، جعل الإنسانُ يفسد الطبيعة.','<b>الخلاصة:</b> (1) تدخل كاد وأخواتها على الجملة الاسمية فترفع المبتدأ ويسمى اسمها وتنصب الخبر، وتكون الجملة الفعلية في محل نصب خبرها. (2) كاد وأوشك للقرب، وعسى وحرى للرجاء، وبدأ وشرع وأخذ وأنشأ وجعل للشروع. (3) خبرها جملة فعلية فعلها مضارع ولا بد أن تشتمل على ضمير يربطها بالاسم. (4) يأتي الخبر مقرونًا بأن غالبًا مع أوشك وعسى وحرى، وقليلًا مع كاد، ويمتنع مع أفعال الشروع.','<b>تنبيه:</b> أفعال الشروع قد تأتي تامة فترفع فاعلًا وتنصب مفعولًا به: بدأنا الدرس، شرع الله لنا الدين.','<b>نماذج إعراب:</b> «يبيتُ الأطباءُ ساهرين»: يبيت فعل مضارع من أخوات كان مرفوع بالضمة، الأطباء اسمه مرفوع، ساهرين خبره منصوب بالياء لأنه جمع مذكر سالم. «ما برحَ الغربُ يستمدُّ من حضارة الإسلام»: ما نافية، برح فعل ماضٍ ناسخ، الغرب اسمه، وجملة يستمد في محل نصب خبره. «أمستِ الدولةُ في حاجة»: أمسى فعل ماضٍ من أخوات كان والتاء للتأنيث، الدولة اسمها، في حاجة شبه جملة في محل نصب خبرها. «ما شاء اللهُ كان»: ما اسم موصول مبتدأ، شاء فعل ماضٍ، الله فاعل، وجملة شاء الله صلة الموصول، كان فعل ماضٍ تام بمعنى وُجد، والجملة خبر المبتدأ. «عسى اللهُ أن يأتيَ بالفتح»: عسى فعل جامد ناسخ، الله اسمها، أن يأتي مصدر مؤول في محل نصب خبرها. «بدأتِ الدولةُ توجه اهتمامها»: بدأ فعل ناسخ يدل على الشروع، الدولة اسمه، وجملة توجه اهتمامها في محل نصب خبره.'],
sum:['أفعال الشروع: بدأ، شرع، أخذ، أنشأ، جعل، وخبرها مضارع لا يقترن بأن.','خبر هذه الأفعال جملة فعلية فيها ضمير رابط.','قد تأتي أفعال الشروع تامة.'],
qb:[
Q(1,'من أفعال الشروع:',['شرع','كاد','عسى','أوشك'],0,['صحيح.','مقاربة.','رجاء.','مقاربة.'],''),
Q(1,'خبر أفعال الشروع يكون:',['جملة مضارعة','اسمًا مفردًا','ماضيًا','أمرًا'],0,['صحيح.','لا يكون مفردًا.','لا يكون ماضيًا.','لا يكون أمرًا.'],''),
Q(1,'اقتران خبر أفعال الشروع بأن:',['يمتنع','يجب','يكثر','يقل'],0,['صحيح.','لا يجب.','للرجاء.','لكاد.'],''),
Q(2,'«يبيتُ الأطباءُ ساهرين» (ساهرين) خبر منصوب بـ:',['الياء','الفتحة','الكسرة','الألف'],0,['صحيح: جمع مذكر سالم.','ليس مفردًا.','ليس مؤنثًا.','ليس مثنى.'],''),
Q(2,'«ما برحَ الغربُ يستمدُّ» محل جملة (يستمد):',['نصب خبر برح','رفع خبر','جر','لا محل لها'],0,['صحيح.','لا يرفع.','لا جر.','لها محل.'],''),
Q(2,'«ما شاء اللهُ كان» (كان) فعل:',['تام','ناقص','جامد','مضارع'],0,['صحيح: بمعنى وُجد.','لا خبر له.','متصرف ماض.','ماض.'],''),
Q(3,'«عسى اللهُ أن يأتيَ بالفتح» خبر عسى:',['المصدر المؤول من أن والفعل في محل نصب','الله','بالفتح','أمر'],0,['صحيح.','اسمها.','متعلق.','معطوف.'],''),
Q(3,'«بدأنا الدرسَ» (بدأ) فيه:',['تام ينصب مفعولًا','ناسخ','حرف','مبني للمجهول'],0,['صحيح.','لا خبر.','فعل.','فاعل ظاهر.'],'')]},
{t:'إنّ وأخواتها: معانيها وعملها',
long:['تدخل إنّ وأخواتها على المبتدأ والخبر فتنصب المبتدأ ويسمى (اسمها) وترفع الخبر ويسمى (خبرها).','<b>أخوات إنّ:</b> أنّ، لكنّ، لعلّ، ليت، كأنّ.','<b>معانيها:</b> إنّ وأنّ للتوكيد، لكنّ للاستدراك، لعلّ للترجي، ليت للتمني، كأنّ للتشبيه.','<b>أمثلة:</b> إنّ الحياةَ كفاحٌ، اعلم أنّ طريقَ النجاح شاقٌّ، لكنّ تحقيقَه سهلٌ، لعلّ اللهَ ناصرُنا، ليتَ الناسَ مخلصون، كأنّ المجاهدينَ أسودٌ.','<b>أنّ ذات الهمزة المفتوحة:</b> لا بد أن يسبقها كلام، وكذلك لكنّ.','<b>أنواع خبر إنّ:</b> (1) مفرد يطابق اسمها نوعًا وعددًا: إنّ الحقَّ منصورٌ، إنّ المتعلماتِ مهذباتٌ. (2) جملة اسمية أو فعلية فيها ضمير يعود على الاسم: لعلّ الصانعَ عملُه متقنٌ، ليت السلامَ يعمّ. (3) شبه جملة: إنّ يدَ الله مع الجماعة، لعلّ النورَ في كل قرية.'],
sum:['إنّ وأخواتها تنصب المبتدأ اسمًا لها وترفع الخبر.','أخواتها: أنّ، لكنّ، لعلّ، ليت، كأنّ.','إنّ وأنّ للتوكيد، لكنّ للاستدراك، لعلّ للترجي، ليت للتمني، كأنّ للتشبيه.'],
qb:[
Q(1,'عمل إنّ وأخواتها:',['تنصب الاسم وترفع الخبر','ترفع الاسم وتنصب الخبر','تجر الاسم','تجزم الخبر'],0,['صحيح.','عمل كان.','لا تجر.','لا تجزم.'],''),
Q(1,'«ليتَ الناسَ مخلصون» (ليت) تفيد:',['التمني','التوكيد','التشبيه','الاستدراك'],0,['صحيح.','لإنّ.','لكأنّ.','لكنّ.'],''),
Q(1,'«كأنّ المجاهدين أسودٌ» (كأنّ) تفيد:',['التشبيه','الترجي','التمني','التوكيد'],0,['صحيح.','للعل.','لليت.','لإنّ.'],''),
Q(2,'«لعلّ اللهَ ناصرُنا» (لعل) تفيد:',['الترجي','التمني','الاستدراك','التشبيه'],0,['صحيح.','لليت.','لكن.','لكأن.'],''),
Q(2,'«لكنّ تحقيقَه سهلٌ» (لكنّ) تفيد:',['الاستدراك','التوكيد','التمني','التشبيه'],0,['صحيح.','لإنّ.','لليت.','لكأن.'],''),
Q(2,'«إنّ المتعلماتِ مهذباتٌ» (مهذباتٌ) خبر:',['إنّ مرفوع بالضمة','منصوب','مجرور','مجزوم'],0,['صحيح.','الاسم المنصوب.','لا يجر.','لا يجزم.'],''),
Q(3,'«ليتَ السلامَ يعمّ» الخبر:',['جملة فعلية في محل رفع','مفرد','شبه جملة','ظرف'],0,['صحيح.','ليس مفردًا.','ليس شبه جملة.','ليس ظرفًا.'],''),
Q(3,'«إنّ يدَ الله مع الجماعة» الخبر:',['شبه جملة','مفرد','جملة','فعل'],0,['صحيح.','ليس مفردًا.','ليس جملة.','ليس فعلًا.'],'')]},
{t:'تقدم خبر إنّ واتصال ما الكافة',
long:['<b>تقدم خبر إنّ على اسمها:</b> (1) <b>يجب</b> إذا كان في الاسم ضمير يعود على بعض الخبر: إنّ في السماء نجومَها، وإن تحت الأرض كنوزَها. وإذا كان الاسم نكرة وخبرها شبه جملة: إنّ مع العسر يسرًا. (2) <b>يجوز</b> إذا كان الخبر شبه جملة وليس في الاسم ضمير يعود على بعض الخبر: إنّ في الاجتهاد النجاحَ، وإن مع الصبر الانتصارَ.','<b>اتصال (ما) الكافة بإنّ وأخواتها:</b> إذا اتصلت (إنّ) أو إحدى أخواتها بـ (ما) الزائدة كفّتها عن العمل ويعرب ما بعدها مبتدأ وخبرًا كما يلغي اختصاصها بالجملة الاسمية فيجوز أن تدخل هذه الأدوات على الجملة الفعلية: إنما المؤمنون إخوةٌ، كأنما المقاتلون أسودٌ، لعلما يتحقق السلامُ، إنما يتقي الصالحون الله.','<b>يستثنى ليت:</b> فإنه إذا دخلت عليها (ما) جاز إعمالها وإلغاؤها: ليتما المتحاربين يكفون عن الحرب (إعمال)، ليتما المحاربون يكفون عن الحرب (إلغاء).'],
sum:['يجب تقدم الخبر شبه الجملة إذا كان في الاسم ضمير يعود على بعض الخبر أو الاسم نكرة.','يجوز التقدم مع الاسم المعرفة الخالي من الضمير العائد.','ما الكافة تكف إنّ وأخواتها عن العمل إلا ليت فيجوز إعمالها وإلغاؤها.'],
qb:[
Q(1,'«إنما المؤمنون إخوةٌ» (ما) هنا:',['كافة','موصولة','نافية','استفهام'],0,['صحيح.','ليست موصولة.','ليست نافية.','ليست استفهامًا.'],''),
Q(1,'بعد اتصال ما الكافة يُعرب ما بعد إنّ:',['مبتدأ وخبرًا','اسمًا وخبرًا لإنّ','فاعلًا','مفعولًا'],0,['صحيح.','كفّتها عن العمل.','ليس فاعلًا.','ليس مفعولًا.'],''),
Q(2,'«إنّ مع العسر يسرًا» تقديم الخبر:',['واجب','جائز','ممتنع','غير موجود'],0,['صحيح: الاسم نكرة والخبر شبه جملة.','ليس جائزًا فقط.','لا يمتنع.','موجود.'],''),
Q(2,'«إنّ في السماء نجومَها» التقديم واجب لأن:',['في الاسم ضميرًا يعود على بعض الخبر','الاسم معرفة','الخبر جملة','الخبر مفرد'],0,['صحيح.','معرفة لكن العلة الضمير.','شبه جملة.','شبه جملة.'],''),
Q(2,'«إنّ في الاجتهاد النجاحَ» تقديم الخبر:',['جائز','واجب','ممتنع','خطأ'],0,['صحيح: لا ضمير في الاسم.','ليس واجبًا.','ليس ممتنعًا.','صحيحة.'],''),
Q(3,'الحرف الذي يجوز إعماله وإلغاؤه مع ما:',['ليت','إنّ','كأنّ','لعلّ'],0,['صحيح.','تكف.','تكف.','تكف.'],''),
Q(3,'«لعلما يتحقق السلامُ» دخلت لعل على:',['جملة فعلية','جملة اسمية فقط','جار ومجرور','ظرف'],0,['صحيح: ما كفّتها.','فعلية.','ليست جارًّا.','ليست ظرفًا.'],''),
Q(3,'ما بعد (ليتما) في «ليتما المحاربون يكفون»:',['مبتدأ وخبر عند الإلغاء','اسم ليت','فاعل','مفعول'],0,['صحيح.','عند الإعمال: المحاربين.','ليس فاعلًا.','ليس مفعولًا.'],'')]}
);
})();


;
/* ===== ar18.js ===== */
(function(){const Q=BQ;
const U=SUBJ_AR.units.find(u=>u.id==='a5')||SUBJ_AR.units[4];
U.lessons.push(
{t:'فتح همزة إنّ وكسرها',
long:['<b>تُفتح همزة (أنّ)</b> إذا صح أن تؤوَّل مع معموليها بمصدر، أي وقعت موقع المفرد: سرّني أنك فاهم (فهمُك)، علمت أنك متفوق (تفوقك)، سعدت بأنك فائز (فوزك).','<b>تُكسر همزة (إنّ)</b> إذا وقعت: (أ) أول الكلام: إنّ الله مع المتقين. (ب) بعد القول: قال: إني عبد الله. (جـ) أول جملة القسم: والله إنّ الحق منصور. (د) بعد حيث: أسكتُ حيث إنّ السكوت مستحب. (هـ) أول جملة الصلة: أكرمت الذي إنّ خلقه كريم. (و) أول جملة الحال: يؤدي العامل واجبه وإنه مخلص.'],
sum:['تفتح أنّ إذا أمكن تأويلها مع معموليها بمصدر.','تكسر إنّ في ستة مواضع: أول الكلام، بعد القول، أول جملة القسم، بعد حيث، أول الصلة، أول الحال.'],
qb:[
Q(1,'تُفتح همزة أنّ إذا:',['أمكن تأويلها مع معموليها بمصدر','وقعت أول الكلام','وقعت بعد القول','وقعت بعد حيث'],0,['صحيح.','تكسر.','تكسر.','تكسر.'],''),
Q(1,'«إنّ الله مع المتقين» همزة إنّ:',['مكسورة لأنها في أول الكلام','مفتوحة','ساكنة','محذوفة'],0,['صحيح.','لا تؤول بمصدر.','ليست ساكنة.','موجودة.'],''),
Q(1,'«قال: إني عبد الله» كسرت الهمزة لأنها:',['بعد القول','أول الصلة','بعد حيث','أول الحال'],0,['صحيح.','الصلة: الذي.','حيث غير موجودة.','لا حال.'],''),
Q(2,'«سرّني أنك فاهم» الهمزة مفتوحة لأن المصدر المؤول:',['فهمك فاعل','قول','قسم','صلة'],0,['صحيح.','ليس قولًا.','ليس قسمًا.','ليس صلة.'],''),
Q(2,'«والله إنّ الحق منصور» كسرت الهمزة لأنها:',['أول جملة القسم','بعد القول','بعد حيث','أول الحال'],0,['صحيح.','لا قول.','لا حيث.','لا حال.'],''),
Q(2,'«أكرمتُ الذي إنّ خلقه كريم» كسرت لأنها:',['أول جملة الصلة','أول الكلام','بعد القول','بعد القسم'],0,['صحيح.','ليست أول الكلام.','لا قول.','لا قسم.'],''),
Q(3,'«أسكتُ حيث إنّ السكوت مستحب» سبب كسر الهمزة:',['وقوعها بعد حيث','القول','القسم','الحال'],0,['صحيح.','لا قول.','لا قسم.','لا حال.'],''),
Q(3,'«علمتُ أنك متفوق» تؤول بـ:',['علمت تفوقك','علمت قولك','علمت حيث','علمت الذي'],0,['صحيح: مصدر.','ليس تأويلًا.','لا.','لا.'],'')]},
{t:'لا النافية للجنس',
long:['<b>لا النافية للجنس</b> تفيد نفي خبرها عن جنس اسمها. تعمل عمل إنّ: تنصب المبتدأ وترفع الخبر بشروط ثلاثة: (أ) أن يكون اسمها وخبرها نكرتين. (ب) ألا ينفصل عنها اسمها. (جـ) ألا يدخل عليها حرف جر. فإن فُقد شرط من الأولين أُلغي عملها ولزم تكرارها، وإن فُقد الشرط الثالث جُرّ ما بعدها بحرف الجر.','<b>اسم لا له ثلاث حالات:</b> (أ) مضاف فينصب: لا صاحبَ مصنعٍ مستغلٌّ. (ب) شبيه بالمضاف (ما اتصل به شيء يكمل معناه) فينصب: لا طالبًا للعلم مقصّرٌ. (جـ) مفرد (ليس مضافًا ولا شبيهًا بالمضاف) فيبنى على ما ينصب به: لا صانعَ مهملٌ، لا فلاحَيْن متهاونون (مبني على الياء)، لا سيداتِ غافلاتٌ (مبني على الكسر).','<b>لا المهملة:</b> الأثرةُ تسيطر علينا ولا المصالحُ الشخصيةُ (تعريف الاسم)، بيننا متعللٌ ولا كسولٌ (تقديم الخبر)، هذا بلا شك (دخول حرف جر).','<b>يجوز حذف خبر لا</b> إذا فُهم: أنت ناجح ولا شك (أي: ولا شك في ذلك). ويمكن دخول همزة الاستفهام على لا: ألا رجلَ جالسٌ معك؟'],
sum:['لا النافية للجنس تنصب الاسم وترفع الخبر بشروط: نكرتان، لا فاصل، لا حرف جر.','الاسم: مضاف أو شبيه به فمنصوب، أو مفرد فمبني على ما ينصب به.','تهمل إذا فُقد الشرط ويجب تكرارها إن فُقد الأولان.'],
qb:[
Q(1,'لا النافية للجنس تعمل عمل:',['إنّ','كان','ظنّ','إنْ النافية فقط'],0,['صحيح.','ليست كان.','ليست ظنّ.','ليست هذا.'],''),
Q(1,'«لا صانعَ مهملٌ» اسم لا:',['مفرد مبني على الفتح','مضاف','شبيه بالمضاف','مرفوع'],0,['صحيح.','لم يضف.','لم يتصل به شيء.','منصوب محلًا.'],''),
Q(1,'«لا طالبًا للعلم مقصّرٌ» اسم لا:',['شبيه بالمضاف منصوب','مفرد مبني','مضاف','مجرور'],0,['صحيح: متعلق به الجار.','ليس مفردًا.','لا إضافة.','منصوب.'],''),
Q(2,'«لا فلاحَيْنِ متهاونون» اسم لا:',['مبني على الياء في محل نصب','منصوب بالفتحة','مرفوع','مجرور'],0,['صحيح: مثنى.','المثنى لا ينصب بالفتحة.','لا يرفع.','لا يجر.'],''),
Q(2,'«لا سيداتِ غافلاتٌ» اسم لا مبني على:',['الكسرة','الفتحة','الضمة','الياء'],0,['صحيح: جمع مؤنث سالم.','للمفرد.','لا يبنى.','للمثنى والجمع المذكر.'],''),
Q(2,'«لا محتكري سلعٍ مخلصون» اسم لا:',['منصوب بالياء وحذفت نونه للإضافة','مبني على الفتح','مرفوع','مجرور'],0,['صحيح.','ليس مفردًا.','لا يرفع.','لا يجر.'],''),
Q(3,'«لا رجلٌ في الدار ولا امرأةٌ» لا ملغاة لأن:',['اسمها نكرة مفصول عنها والتكرار لازم','اسمها مضاف','دخل عليها جار','خبرها محذوف'],0,['صحيح: فُقد شرط الاتصال.','المضاف يعمل.','لم يدخل جار.','الحذف لا يلغي.'],''),
Q(3,'«هذا بلا شكٍّ» ما بعد لا:',['مجرور بحرف الجر','منصوب','مرفوع','مبني'],0,['صحيح: فقد الشرط الثالث.','لا تعمل.','لا تعمل.','معرب.'],'')]},
{t:'نماذج إعراب إنّ وأخواتها ولا النافية',
long:['<b>إنّ المتقين في جناتِ النعيم:</b> إنّ حرف ناسخ يفيد التوكيد، المتقين اسمها منصوب بالياء لأنه جمع مذكر سالم، في جنات شبه جملة في محل رفع خبر إنّ.','<b>كأنّ الطفلَ زهرةٌ ناضرةٌ:</b> كأنّ حرف تشبيه، الطفل اسمها منصوب بالفتحة، زهرة خبرها مرفوع، ناضرة صفة مرفوعة.','<b>ليتَ الحديقةَ ثمارُها ناضجةٌ:</b> ليت حرف تمنٍّ، الحديقة اسمها، ثمارها مبتدأ مرفوع والهاء مضاف إليه، ناضجة خبر المبتدأ، والجملة في محل رفع خبر ليت.','<b>لعلَّ فريقَ المدرسةِ يفوزُ في المباراة:</b> لعل حرف ترجٍّ، فريق اسمها، المدرسة مضاف إليه، يفوز فعل مضارع مرفوع والفاعل مستتر، والجملة في محل رفع خبر لعل.','<b>إنما الأعمالُ بالنيات:</b> إنما: إنّ حرف توكيد، وما كافة. الأعمال مبتدأ، بالنيات شبه جملة خبر.','<b>لا عذرَ لمهملٍ:</b> لا نافية للجنس، عذر اسمها مبني على الفتح في محل نصب، لمهمل جار ومجرور متعلق بخبر محذوف.','<b>لا راضيًا عن الذلِّ حرٌّ:</b> راضيًا اسم لا منصوب لأنه شبيه بالمضاف، حر خبرها مرفوع.','<b>لا محتكري سلعٍ مخلصون:</b> محتكري اسم لا منصوب بالياء، سلع مضاف إليه، مخلصون خبرها مرفوع بالواو.','<b>لا في أمتنا خائنٌ ولا جبانٌ:</b> لا ملغاة، خائن مبتدأ مؤخر، ولا جبان: الواو عاطفة، لا ملغاة، جبان مبتدأ والخبر محذوف.'],
sum:['اسم إنّ منصوب وخبرها مرفوع.','الجملة الواقعة خبرًا في محل رفع.','لا النافية: اسمها المفرد مبني على ما ينصب به.'],
qb:[
Q(1,'«كأنّ الطفلَ زهرةٌ» (زهرة):',['خبر كأنّ مرفوع','اسم كأنّ','مبتدأ','فاعل'],0,['صحيح.','الاسم الطفل.','الاسم الداخلة عليه.','لا فعل.'],''),
Q(1,'«إنما الأعمالُ بالنيات» (ما):',['كافة','نافية','موصولة','استفهام'],0,['صحيح.','لا نفي.','لا صلة.','لا استفهام.'],''),
Q(1,'«لا عذرَ لمهمل» (عذر):',['اسم لا مبني على الفتح في محل نصب','مرفوع','مجرور','فاعل'],0,['صحيح.','لا يرفع.','لا يجر.','لا فعل.'],''),
Q(2,'«ليتَ الحديقةَ ثمارُها ناضجةٌ» جملة (ثمارها ناضجة):',['في محل رفع خبر ليت','في محل نصب','لا محل لها','في محل جر'],0,['صحيح.','لا نصب.','لها محل.','لا جر.'],''),
Q(2,'«لعلَّ فريقَ المدرسةِ يفوزُ» جملة (يفوز):',['في محل رفع خبر لعل','نصب','جر','لا محل'],0,['صحيح.','لا نصب.','لا جر.','لها محل.'],''),
Q(2,'«لا راضيًا عن الذل حرٌّ» (راضيًا):',['اسم لا منصوب شبيه بالمضاف','مبني','حال','مفعول'],0,['صحيح.','ليس مفردًا.','ليس حالًا.','لا فعل.'],''),
Q(3,'«لا في أمتنا خائنٌ ولا جبانٌ» (لا الأولى):',['ملغاة','نافية للجنس عاملة','ناهية','زائدة'],0,['صحيح: فُصل الاسم.','لا تعمل.','لا نهي.','ليست زائدة.'],''),
Q(3,'«إنّ المتقين في جنات النعيم» (في جنات):',['شبه جملة في محل رفع خبر إنّ','حال','مبتدأ','مفعول'],0,['صحيح.','ليس حالًا.','ليس مبتدأ.','لا فعل.'],'')]}
);
})();


;
/* ===== ar19.js ===== */
(function(){const Q=BQ;
const U=SUBJ_AR.units.find(u=>u.id==='a5')||SUBJ_AR.units[4];
U.lessons.push(
{t:'الفاعل',
long:['<b>الفاعل</b> هو الاسم المرفوع الذي تقدَّمه فعل مبني للمعلوم ودل على من وقع منه فعل الفعل أو اتصف به: قرأ محمدٌ القصة، أفلح المؤمنون.','<b>يكون الفاعل:</b> (1) اسمًا ظاهرًا مفردًا أو مثنى أو جمعًا: فاز المجتهدان (مرفوع بالألف)، أفلح المؤمنون (مرفوع بالواو). (2) ضميرًا بارزًا: تاء الفاعل، نا الدالة على الفاعلين، واو الجماعة، ألف الاثنين، نون النسوة، ياء المخاطبة: كتبتُ القصيدة، التلاميذ يفهمون، الفريقان يستعدان، أنتِ تذاكرين، انتصرنا في المعركة. (3) ضميرًا مستترًا: أقرأ كثيرًا (أنا)، أخي يفهم سريعًا (هو). والفاعل لا يتقدم على الفعل؛ فإذا قلت محمد نجح فمحمد مبتدأ والفاعل ضمير مستتر تقديره هو.','<b>ملحوظة:</b> تاء الفاعل تستخدم للمفرد وللمثنى بنوعيه (قرأتُ، قرأتما) والميم علامة التثنية، ولجمع الذكور (قرأتم) والميم علامة الجمع، ولجمع المؤنث (قرأتن) والنون علامة جمع الإناث.'],
sum:['الفاعل اسم مرفوع بعد فعل مبني للمعلوم.','يكون ظاهرًا أو ضميرًا بارزًا أو مستترًا.','لا يتقدم الفاعل على فعله.'],
qb:[
Q(1,'حكم الفاعل في الإعراب:',['مرفوع','منصوب','مجرور','مجزوم'],0,['صحيح.','للمفعول.','للمضاف إليه.','للفعل.'],''),
Q(1,'«فاز المجتهدان» علامة رفع الفاعل:',['الألف','الواو','الضمة','الياء'],0,['صحيح: مثنى.','للجمع المذكر.','للمفرد.','للنصب والجر.'],''),
Q(1,'«أفلح المؤمنون» علامة رفع الفاعل:',['الواو','الألف','الضمة','النون'],0,['صحيح: جمع مذكر سالم.','للمثنى.','للمفرد.','ليست علامة هنا.'],''),
Q(2,'«كتبتُ القصيدة» الفاعل:',['ضمير بارز في محل رفع','اسم ظاهر','ضمير مستتر','مفعول'],0,['صحيح: التاء.','لا اسم ظاهر.','بارز.','مفعول القصيدة.'],''),
Q(2,'«أقرأ كثيرًا» الفاعل:',['ضمير مستتر تقديره أنا','ظاهر','التاء','الواو'],0,['صحيح.','لا ظاهر.','لا تاء.','لا واو.'],''),
Q(2,'«محمدٌ نجح» محمد:',['مبتدأ والفاعل ضمير مستتر','فاعل','مفعول','خبر'],0,['صحيح: الفاعل لا يتقدم.','لا يتقدم.','لا فعل ناصب.','الخبر الجملة.'],''),
Q(3,'الميم في «قرأتما» علامة:',['التثنية','الجمع','الإفراد','التأنيث'],0,['صحيح.','في قرأتم.','لا.','لا.'],''),
Q(3,'النون في «قرأتنّ» علامة:',['جمع الإناث','التثنية','جمع الذكور','المفرد'],0,['صحيح.','للميم.','للميم.','لا.'],'')]},
{t:'نائب الفاعل وتغيّرات الفعل معه',
long:['<b>نائب الفاعل:</b> اسم مرفوع حلّ محلّ الفاعل بعد حذفه وتغيرت معه صورة الفعل، ويسمى الفعل مبنيًّا للمجهول، ويأخذ حكم الفاعل فلا يتقدم على الفعل: فُهِمَ الدرسُ.','<b>التغيير في الفعل عند بنائه للمجهول:</b> (أ) <b>الماضي:</b> يُضم أوله ويكسر ما قبل آخره: فُهِمَ، أُكرِمَ. فإن كان مبدوءًا بتاء زائدة يُضم الحرف الثاني مع الأول: تُوُعِّدَ. وإن كان مبدوءًا بهمزة وصل: يضم الأول والثالث: اُسْتُخْرِجَ. وإن كان ما قبل آخره ألفًا مثل قال وباع وأقام قلبت الألف ياءً وكسر ما قبلها: قِيلَ، بِيعَ، أُقِيمَ. (ب) <b>المضارع:</b> يضم أوله ويفتح ما قبل آخره: يُفهَمُ الدرسُ، فإذا كان ما قبل آخره ألفًا (ياء أو واوًا) مثل يصوم ويبيع قلبت ألفًا: يُصامُ، يُباعُ.','<b>إذا كان الفعل متعديًا لواحد</b> رُفع مفعوله به على أنه نائب فاعل، وإن كان متعديًا لمفعولين أو أكثر مثل أعطى ومنح وظنّ رُفع المفعول الأول على أنه نائب فاعل وبقي غيره منصوبًا: مُنِحَ الجندي وسامًا.','<b>يجوز بناء الفعل اللازم للمجهول</b> إذا كان نائب الفاعل جارًّا ومجرورًا مثل فُرح بنجاحي، أو ظرفًا متصرفًا مختصًّا يفيد فائدة خاصة بوصفه أو إضافته: سُهرتْ ليلةٌ ممتعةٌ.','<b>نائب الفاعل</b> قد يكون اسمًا ظاهرًا مفردًا أو مثنى أو جمعًا، وقد يكون ضميرًا بارزًا متصلًا: نُشِّئْتُ على الصدق، وقد يكون ضميرًا مستترًا: الدنيا توخذ غلابًا (هي).'],
sum:['نائب الفاعل يحل محل الفاعل المحذوف ويأخذ حكمه.','الماضي المبني للمجهول: يضم أوله ويكسر ما قبل آخره.','المضارع المبني للمجهول: يضم أوله ويفتح ما قبل آخره.','المتعدي لأكثر من مفعول: ينوب الأول ويبقى غيره منصوبًا.'],
qb:[
Q(1,'بناء الماضي للمجهول:',['ضم أوله وكسر ما قبل آخره','فتح أوله','ضم آخره','حذف أوله'],0,['صحيح.','لا يفتح.','لا يضم الآخر.','لا يحذف.'],''),
Q(1,'بناء المضارع للمجهول:',['ضم أوله وفتح ما قبل آخره','كسر أوله','ضم آخره','فتح أوله'],0,['صحيح.','لا يكسر.','لا يضم الآخر.','لا يفتح.'],''),
Q(1,'«فُهِمَ الدرسُ» (الدرس):',['نائب فاعل','فاعل','مفعول به','مبتدأ'],0,['صحيح.','الفعل مبني للمجهول.','لم يعد منصوبًا.','لا مبتدأ.'],''),
Q(2,'الماضي المجهول من «قال»:',['قِيلَ','قُالَ','قَيلَ','قِلَ'],0,['صحيح.','لا قلب.','لا ضم.','الألف تقلب ياء.'],''),
Q(2,'المضارع المجهول من «يبيع»:',['يُباعُ','يُبيَعُ','يَباعُ','يُبيعُ'],0,['صحيح.','ما قبل آخره ألف.','أوله مضموم.','لا يتغير.'],''),
Q(2,'«مُنِحَ الجنديُّ وسامًا» نائب الفاعل:',['الجندي','وساما','منح','لا شيء'],0,['صحيح: المفعول الأول.','منصوب.','فعل.','موجود.'],''),
Q(3,'الماضي المجهول من «استخرج»:',['اسْتُخْرِجَ','اسْتَخْرُجَ','اسْتِخْرَجَ','اسْتَخْرِجَ'],0,['صحيح: يضم الأول والثالث.','لا.','لا.','لا.'],''),
Q(3,'متى يبنى الفعل اللازم للمجهول؟',['إذا كان نائب الفاعل جارًا ومجرورًا أو ظرفًا متصرفًا مختصًّا','دائمًا','لا يبنى أبدًا','إذا كان لا فاعل له'],0,['صحيح.','ليس دائمًا.','يجوز بالشروط.','ليس هذا شرطًا.'],'')]},
{t:'تأنيث الفعل وإفراده مع الفاعل ونائبه',
long:['<b>حكم تأنيث الفعل مع الفاعل أو نائبه:</b>','<b>يجب التأنيث</b> في ثلاث حالات: (أ) إذا كان الفاعل أو نائبه اسمًا ظاهرًا مؤنثًا حقيقيًّا متصلًا بالفعل: نجحتْ زينبُ، تُكرَمُ المتفوقةُ. والمؤنث الحقيقي هو الذي يلد أو يبيض. (ب) إذا كان ضميرًا يعود على مؤنث حقيقي أو مجازي: سعادُ حضرتْ، القصةُ قُرئتْ. (جـ) إذا كان ضميرًا يعود على جمع تكسير لغير العاقل: الدروسُ فُهمتْ، الزهرةُ قُطفتْ.','<b>يجوز التأنيث والتذكير</b> إذا كان أحدهما حقيقي التأنيث وفُصل عن فعله: نجحتْ في المسابقة زينبُ، أو نجحَ؛ أو إذا كان مجازي التأنيث: طلعتِ الشمسُ، أو طلعَ؛ أو إذا كان جمع تكسير: تزأر الأسودُ، فُهمتِ الدروسُ.','<b>يمتنع التأنيث</b> في غير ما سبق (إذا كان الفاعل مذكرًا): قرأ محمدٌ.','تاء التأنيث ساكنة تلحق آخر الماضي وتُحرَّك بالكسرة إذا وقع بعدها ساكن: طلعتِ الشمسُ، وتكون مفتوحة في أول المضارع.','<b>إفراد الفعل:</b> إذا كان الفاعل أو نائبه اسمًا ظاهرًا مثنى أو جمعًا وجب أن يبقى الفعل مفردًا في جميع الأحوال ولا تلحقه علامة تدل على تثنية أو جمع: انتهز العاقلُ الفرصةَ، انتهز العاقلان الفرصةَ، انتهز العاقلون الفرصةَ، انتهزت العاقلاتُ الفرصةَ. ويحترمُ الصادقُ، يحترمُ الصادقان، يحترمُ الصادقون، تحترمُ الصادقاتُ.'],
sum:['يجب التأنيث: مؤنث حقيقي ظاهر متصل، أو ضمير يعود على مؤنث، أو ضمير يعود على جمع تكسير لغير العاقل.','يجوز: مؤنث حقيقي مفصول، أو مجازي، أو جمع تكسير.','يبقى الفعل مفردًا مع الفاعل المثنى والجمع الظاهرين.'],
qb:[
Q(1,'«نجحتْ زينبُ» تأنيث الفعل:',['واجب','جائز','ممتنع','لا يوجد'],0,['صحيح: مؤنث حقيقي متصل.','ليس جائزًا.','ليس ممتنعًا.','موجود.'],''),
Q(1,'«قرأ محمدٌ» تأنيث الفعل:',['ممتنع','واجب','جائز','مستحب'],0,['صحيح: الفاعل مذكر.','لا يجب.','لا يجوز.','لا.'],''),
Q(1,'«سعادُ حضرتْ» التأنيث واجب لأن الفاعل:',['ضمير يعود على مؤنث','اسم ظاهر','مذكر','جمع مذكر'],0,['صحيح.','الظاهر سعاد مبتدأ.','ليس مذكرًا.','ليس جمعًا مذكرًا.'],''),
Q(2,'«طلعتِ الشمسُ» أو «طلع الشمسُ»؟',['كلاهما جائز (مؤنث مجازي)','التأنيث واجب','التذكير واجب','لا يصح أيهما'],0,['صحيح.','مجازي.','مجازي.','يصحان.'],''),
Q(2,'«الدروسُ فُهمتْ» التأنيث واجب لأن الفاعل:',['ضمير يعود على جمع تكسير لغير العاقل','اسم ظاهر','ضمير يعود على مذكر','مفصول'],0,['صحيح.','نائب الفاعل ضمير.','ليس مذكرًا.','ليس مفصولًا.'],''),
Q(2,'«انتهز العاقلون الفرصةَ» الفعل:',['مفرد دون علامة الجمع','تلحقه واو الجماعة','تلحقه ألف','تلحقه نون'],0,['صحيح.','لا تلحقه.','لا.','لا.'],''),
Q(3,'«نجحتْ في المسابقة زينبُ» يجوز تذكير الفعل لأن:',['الفاعل فُصل عن فعله','الفاعل مذكر','جمع مذكر','ضمير'],0,['صحيح.','الفاعل مؤنث.','ليس جمعًا.','ليس ضميرًا.'],''),
Q(3,'تاء التأنيث تحرك بالكسر إذا:',['وقع بعدها ساكن','كانت في المضارع','كانت أول الكلمة','وقعت بعد فاعل مذكر'],0,['صحيح: طلعتِ الشمس.','المضارع مفتوحة.','لا.','لا.'],'')]}
);
})();


;
/* ===== ar20.js ===== */
(function(){const Q=BQ;
SUBJ_AR.units.push({id:'a6',t:'الوحدة السادسة: منصوبات الأسماء',outcomes:'تمييز المفاعيل والظرف وإعرابها.',lessons:[
{t:'المفعول به وتعدده وتقدمه',
long:['منصوبات الأسماء: المفعول به، المفعول المطلق وما ينوب عنه، المفعول لأجله، المفعول معه، ظرفا الزمان والمكان، الحال، المستثنى، المنادى، التمييز، خبر كان، اسم إنّ، اسم لا النافية للجنس.','<b>المفعول به:</b> اسم منصوب يدل على من وقع عليه فعل الفاعل ولا تتغير معه صورة الفعل: تكرمُ مصرُ العلماءَ. وقد يكون ضميرًا متصلًا: المتفوق كرّمتْه الدولة (الهاء مفعول به مبني)، وقد يكون منفصلًا: إيّاك نعبد (إيّا ضمير منفصل مفعول به مبني).','<b>تعدد المفعول به:</b> قد يتعدد إذا كان الفعل من الأفعال التي تنصب أكثر من مفعول، وهي: (أ) أفعال تنصب مفعولين أصلهما المبتدأ والخبر: أفعال الظن (ظنّ، خال، حسب، زعم، جعل)، وأفعال اليقين (علم، وجد، ألفى، رأى بمعنى علم)، وأفعال التحويل (صيّر، حوّل، جعل، ردّ، اتخذ): ظننتُ الاستعمارَ الشعبَ غافلًا، علمتُ الصدقَ منجيًا، صيّر المصنعُ القطنَ خيوطًا. (ب) أفعال تنصب مفعولين ليس أصلهما المبتدأ والخبر: كسا، ألبس، أعطى، منح، سأل، منع: كسا الربيعُ الأشجارَ أوراقًا، منحت الدولةُ المتفوقين جوائزَ.','<b>ملحوظة:</b> الفعل الثلاثي المتعدي لمفعول واحد قد يتعدى لمفعولين بزيادة همزة في أوله أو بتضعيف ثانيه: فهم التلميذُ الدرسَ، أفهمَ الأستاذُ التلميذَ الدرسَ. والفعل اللازم يتعدى بالهمزة والتضعيف إلى مفعول: أخرجتُ الكتابَ.','<b>تقدم المفعول به:</b> (أ) يجوز تقدمه على فاعله: نالَ الجائزةَ المتفوقُ، وعلى الفعل: الصادقَ احترمنا. (ب) يجب تقدمه على الفعل إذا كان ضميرًا منفصلًا: إياك أكرمتُ. وقد يحذف الفعل ويبقى المفعول به كما في أساليب التحذير والإغراء والاختصاص.'],
sum:['المفعول به اسم منصوب وقع عليه فعل الفاعل.','أفعال الظن واليقين والتحويل تنصب مفعولين أصلهما مبتدأ وخبر.','أعطى ومنح وكسا وسأل تنصب مفعولين ليس أصلهما مبتدأ وخبرًا.','يجب تقدم المفعول به إذا كان ضميرًا منفصلًا.'],
qb:[
Q(1,'حكم المفعول به:',['منصوب','مرفوع','مجرور','مجزوم'],0,['صحيح.','للفاعل.','للمضاف إليه.','للفعل.'],''),
Q(1,'«إيّاك نعبد» (إيّاك):',['ضمير منفصل مفعول به مبني','فاعل','مبتدأ','خبر'],0,['صحيح.','الفاعل مستتر نحن.','لا مبتدأ.','لا خبر.'],''),
Q(1,'من أفعال اليقين:',['علم','ظنّ','كسا','أعطى'],0,['صحيح.','للظن.','لمفعولين ليس أصلهما مبتدأ وخبر.','كذلك.'],''),
Q(2,'«منحتِ الدولةُ المتفوقين جوائزَ» مفعولا الفعل:',['ليس أصلهما مبتدأ وخبرًا','أصلهما مبتدأ وخبر','أحدهما فاعل','أحدهما حال'],0,['صحيح.','الجوائز ليست خبرًا للمتفوقين.','الفاعل الدولة.','ليس حالًا.'],''),
Q(2,'«ظننتُ الاستعمارَ الشعبَ غافلًا» الفعل ظن:',['ينصب مفعولين أصلهما مبتدأ وخبر وفعل ظن','لازم','ينصب مفعولًا واحدًا','لا ينصب'],0,['صحيح: ظنّ من أفعال الظن وفيها مفعولان أصلهما مبتدأ وخبر.','ليس لازمًا.','فيه أكثر.','ينصب.'],''),
Q(2,'«أخرجتُ الكتابَ» الهمزة في أخرج:',['عدّت الفعل اللازم إلى مفعول','للتوكيد','للاستفهام','للنفي'],0,['صحيح.','ليست توكيدًا.','ليست استفهامًا.','ليست نفيًا.'],''),
Q(3,'«إياك أكرمتُ» تقدم المفعول واجب لأنه:',['ضمير منفصل','اسم ظاهر','ضمير متصل','جملة'],0,['صحيح.','يجوز.','لا يتقدم.','ليس جملة.'],''),
Q(3,'«نالَ الجائزةَ المتفوقُ» تقدم المفعول به:',['جائز','واجب','ممتنع','خطأ'],0,['صحيح.','ليس واجبًا.','ليس ممتنعًا.','صحيحة.'],'')]},
{t:'المفعول المطلق وما ينوب عنه',
long:['<b>المفعول المطلق:</b> مصدر منصوب مأخوذ من لفظ الفعل يُذكر معه لتوكيده أو لبيان نوعه أو عدده. (1) <b>المؤكِّد:</b> أكرمتُ المجتهدَ إكرامًا. (2) <b>المبيِّن للنوع:</b> يكون موصوفًا أو مضافًا: صبرتُ صبرًا جميلًا، ندافع عن حريتنا دفاعَ الأسود. (3) <b>المبيِّن للعدد:</b> سجدتُ سجدتين أو سجداتٍ.','<b>ما ينوب عن المصدر:</b> قد تؤدي بعض الكلمات معنى المفعول المطلق وليست من لفظ الفعل وتسمى نائبة عنه وتكون منصوبة: (1) صفته: تتقدم الصناعة سريعًا أي تقدمًا سريعًا. (2) مرادفه: قعدتُ جلوسًا. (3) كلّ وبعض واسم التفضيل مضافة إلى المصدر: احترمته كلَّ الاحترام، تلوتُ القرآنَ أحسنَ تلاوة. (4) اسم الإشارة: أكرمتُك ذلك الإكرامَ. (5) ضميره: احترمتُك احترامًا لم أحترمه أحدًا. (6) عدده: صليتُ خمسَ صلوات. (7) نوعه: رجع العدوُّ القهقرى.','قد يحذف فعل المفعول المطلق: إقدامًا وتضحيةً، أي أقدمْ إقدامًا وضحِّ تضحيةً.'],
sum:['المفعول المطلق مصدر منصوب من لفظ الفعل: مؤكد أو مبين نوعًا أو عددًا.','ينوب عنه: صفته، مرادفه، كل وبعض، اسم الإشارة، ضميره، عدده، نوعه.','قد يحذف فعله.'],
qb:[
Q(1,'«أكرمتُ المجتهدَ إكرامًا» (إكرامًا):',['مفعول مطلق مؤكد','مفعول به','حال','تمييز'],0,['صحيح.','المجتهد.','ليس حالًا.','ليس تمييزًا.'],''),
Q(1,'«صبرتُ صبرًا جميلًا» المفعول المطلق يبين:',['النوع','العدد','التوكيد','المصاحبة'],0,['صحيح: موصوف.','لا عدد.','ليس مؤكدًا.','ليس مصاحبة.'],''),
Q(1,'«سجدتُ سجدتين» المفعول المطلق يبين:',['العدد','النوع','التوكيد','الزمان'],0,['صحيح.','لا نوع.','ليس مؤكدًا.','ليس زمانًا.'],''),
Q(2,'«قعدتُ جلوسًا» (جلوسًا) نائب عن المفعول المطلق لأنه:',['مرادف للمصدر','صفة','عدد','ضمير'],0,['صحيح.','ليس صفة.','ليس عددًا.','ليس ضميرًا.'],''),
Q(2,'«احترمته كلَّ الاحترام» (كل):',['نائب عن المفعول المطلق','مفعول به','حال','فاعل'],0,['صحيح.','ليس مفعولًا به.','ليس حالًا.','ليس فاعلًا.'],''),
Q(2,'«صليتُ خمسَ صلوات» (خمس):',['نائب عن المفعول المطلق لأنه عدده','مفعول به','حال','تمييز'],0,['صحيح.','ليس مفعولًا به.','ليس حالًا.','ليس تمييزًا.'],''),
Q(3,'«أكرمتُك ذلك الإكرامَ» (ذلك):',['اسم إشارة نائب عن المفعول المطلق','مبتدأ','فاعل','مفعول به'],0,['صحيح.','لا مبتدأ.','لا فاعل.','المفعول الكاف.'],''),
Q(3,'«إقدامًا وتضحيةً» الفعل المحذوف:',['أقدمْ وضحِّ','احترم','أكرم','سافر'],0,['صحيح.','لا يناسب.','لا يناسب.','لا يناسب.'],'')]},
{t:'المفعول لأجله والمفعول معه',
long:['<b>المفعول لأجله:</b> مصدر يُذكر لبيان سبب حدوث الفعل أو عدم حدوثه وليس من لفظه: تُصرف الحوافز تشجيعًا للعاملين، أجتهدُ رغبةً في التفوق، ما قصرتُ احترامًا لنفسي. وكلاهما مفعول لأجله منصوب (سبب حدوث الفعل). ويجوز أن يُجر كلٌّ منهما بحرف الجر: تُصرف الحوافز لتشجيع العاملين، وفي هذه الحالة لا يعرب مفعولًا لأجله بل يكون جارًّا ومجرورًا.','<b>المفعول معه:</b> اسم منصوب يأتي بعد (واو) المعية بمعنى أنه لا يصح أن يشترك ما بعدها مع ما قبلها في الحكم: حضر الأستاذ وغروبَ الشمس، فغروب مفعول معه لأن الغروب لا يشترك مع الأستاذ في الحكم.'],
sum:['المفعول لأجله مصدر لبيان سبب الفعل وليس من لفظه.','إذا جُر بحرف الجر لا يعرب مفعولًا لأجله.','المفعول معه اسم منصوب بعد واو المعية.'],
qb:[
Q(1,'المفعول لأجله يبين:',['سبب حدوث الفعل','عدده','نوعه','زمانه'],0,['صحيح.','للمطلق.','للمطلق.','للظرف.'],''),
Q(1,'«أجتهدُ رغبةً في التفوق» (رغبة):',['مفعول لأجله','مفعول مطلق','حال','تمييز'],0,['صحيح.','ليس من لفظ الفعل.','ليس حالًا.','ليس تمييزًا.'],''),
Q(1,'«حضر الأستاذُ وغروبَ الشمس» (غروب):',['مفعول معه','معطوف','فاعل','مبتدأ'],0,['صحيح.','لا يشترك مع الأستاذ.','الفاعل الأستاذ.','لا مبتدأ.'],''),
Q(2,'«تُصرف الحوافز لتشجيع العاملين» (لتشجيع):',['جار ومجرور وليس مفعولًا لأجله','مفعول لأجله','مفعول معه','حال'],0,['صحيح.','جُر بحرف.','ليس معه.','ليس حالًا.'],''),
Q(2,'ما علامة المفعول معه؟',['يأتي بعد واو المعية','يأتي بعد إنّ','يأتي بعد لا','يأتي بعد كان'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(2,'المفعول لأجله يكون:',['مصدرًا ليس من لفظ الفعل','اسم فاعل','فعلًا','جملة'],0,['صحيح.','ليس فاعلًا.','ليس فعلًا.','ليس جملة.'],''),
Q(3,'«ما قصرتُ احترامًا لنفسي» (احترامًا):',['مفعول لأجله','مفعول مطلق','حال','فاعل'],0,['صحيح.','ليس من لفظ قصر.','ليس حالًا.','ليس فاعلًا.'],''),
Q(3,'لماذا (غروب) مفعول معه في «حضر الأستاذ وغروبَ الشمس»؟',['لا يشترك مع الأستاذ في الحكم','لأنه معطوف','لأنه فاعل','لأنه مجرور'],0,['صحيح.','المعطوف يشترك.','لا فعل له.','لا جر.'],'')]},
{t:'ظرفا الزمان والمكان',
long:['<b>ظرف الزمان:</b> اسم منصوب يُذكر لبيان زمن وقوع الفعل: سافرتُ صباحًا وعدتُ ليلًا. ولا يكون ظرف الزمان منصوبًا إلا إذا كان على معنى (في).','<b>ظرف المكان:</b> اسم يذكر لبيان مكان وقوع الفعل: جلستُ فوقَ المقعد، ويكون مبهمًا مثل: أمام، وراء، خلف، قدّام، يمين، يسار، فوق، تحت، شمال، أسفل، أعلى، وميل، وفرسخ، وكيلو متر. ولا ينصب إلا إذا كان على معنى (في).','<b>قد يكون ظرف الزمان مبنيًّا</b> مثل: الآن، ومكان مبنيًّا مثل حيث، وكلاهما في محل نصب: اجلس حيث تستريح.','<b>الظرف المتصرف وغير المتصرف:</b> المتصرف ما يستعمل ظرفًا وغير ظرف: فيقع مبتدأ وخبرًا وفاعلًا ومفعولًا به: يوم العبور يوم تاريخيٌّ (مبتدأ وخبر)، جاء يومُ العيد (فاعل)، واتقوا يومًا (مفعول به). ومنه: شهر، عام، سنة، ومكان الصدارة. وغير المتصرف ما يلازم الظرفية ولا يخرج عنها إلا إلى الجر بمن: قبل، بعد، بين، حيث، عند، أمام، خلف، ميل، فرسخ.','<b>الظرف المحدود وغير المحدود:</b> ظرف الزمان المحدود ما دل على وقت معين: يوم، شهر، سنة، أسبوع، ساعة. وغير المحدود ما دل على قدر غير معين: فترة، لحظة، برهة، حين. ومن الظرف المختص ما أضيف أو وصف (سافرتُ إلى أسوان يومَ السبت)، وغير المختص ما لم يكن مضافًا أو موصوفًا. وكل هذه الظروف صالحة للنصب على الظرفية.','<b>ظرف المكان المحدود:</b> ما له هيئة وحدود تحصره مثل: النادي، الطريق، الساحة، الكلية، المسجد، الدار. ولا تنصب على الظرفية بل تعرب حسب موقعها في الجملة: النادي ملتقى الرياضيين. وغير المحدود ما لا صورة له وحدود: شرق، غرب، شمال، جنوب، أمام، خلف.','<b>ملحوظات:</b> (1) بعض الظروف تصلح للزمان والمكان بحسب ما تضاف إليه: قبل، بعد، قرب. (2) يجوز إضافة ظروف الجهات الأربع بياء مشددة: شماليّ وجنوبيّ. (3) تدخل (ما) على بعض الظروف: عند، حين، قبل، بعد ولا تؤثر عليها: حضرتُ دونما تأخيرٍ. (4) الاسم الواقع بعد الظرف يكون مضافًا إليه مجرورًا.'],
sum:['ظرف الزمان والمكان اسم منصوب على معنى في.','ظرف المكان المبهم فقط ينصب على الظرفية.','الظرف المتصرف يخرج عن الظرفية، وغير المتصرف يلازمها.','الاسم بعد الظرف مضاف إليه مجرور.'],
qb:[
Q(1,'ظرف الزمان منصوب على معنى:',['في','من','إلى','عن'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(1,'«جلستُ فوقَ المقعد» (فوق):',['ظرف مكان منصوب','فاعل','حال','مبتدأ'],0,['صحيح.','الفاعل التاء.','ليس حالًا.','لا مبتدأ.'],''),
Q(1,'«سافرتُ صباحًا» (صباحًا):',['ظرف زمان','ظرف مكان','حال','فاعل'],0,['صحيح.','ليس مكانًا.','ليس حالًا.','الفاعل التاء.'],''),
Q(2,'الاسم الواقع بعد الظرف يكون:',['مضافًا إليه مجرورًا','مرفوعًا','منصوبًا','مجزومًا'],0,['صحيح.','ليس مرفوعًا.','ليس منصوبًا.','ليس مجزومًا.'],''),
Q(2,'أي كلمة ظرف مكان مبهم؟',['أمام','المسجد','الدار','الكلية'],0,['صحيح.','محدود.','محدود.','محدود.'],''),
Q(2,'«اجلس حيثُ تستريح» (حيث):',['ظرف مكان مبني في محل نصب','معرب','فاعل','مبتدأ'],0,['صحيح.','مبني.','لا فاعل.','لا مبتدأ.'],''),
Q(3,'«واتقوا يومًا» (يومًا) ظرف:',['متصرف أخرج عن الظرفية فصار مفعولًا به','غير متصرف','مبني','ملغى'],0,['صحيح.','غير المتصرف يلازم الظرفية.','معرب.','ليس ملغى.'],''),
Q(3,'أي ظرف يلازم الظرفية؟',['قبل','يوم','شهر','عام'],0,['صحيح.','يتصرف.','يتصرف.','يتصرف.'],'')]}
]});
})();


;
/* ===== ar21.js ===== */
(function(){const Q=BQ; const U=SUBJ_AR.units.find(u=>u.id==='a6')||SUBJ_AR.units[5]; U.lessons.push(
{t:'الحال وأنواعه',
long:['<b>الحال:</b> اسم نكرة منصوب يبين هيئة صاحبه حين وقوع الحدث. وصاحب الحال قد يكون فاعلًا أو مفعولًا به أو مبتدأ أو مجرورًا، وقد يجيء من الفاعل والمفعول معًا: صافح الصديقُ صديقَه متعانقَين (حال من الفاعل والمفعول). وصاحب الحال معرفة دائمًا.','<b>الحال ثلاثة أنواع:</b>','(1) <b>حال مفردة:</b> ليست جملة ولا شبه جملة، وتطابق صاحبها في النوع والعدد: أدّيتُ الواجبَ مخلصًا، أبصرتُ التلاميذَ فرحين، عادت الفتياتُ مسرورات، أدّت التلميذةُ الواجبَ سعيدةً.','(2) <b>حال جملة (اسمية أو فعلية):</b> يشترط أن تشتمل على رابط يربطها بصاحب الحال. والرابط ضمير أو واو أو الواو والضمير معًا: رجع الفائزُ يبتسمُ (ضمير مستتر)، جاء المتفوقون وجوهُهم مشرقةٌ (الضمير هم)، سمعتُ البلبلَ وهو يغرّد (الواو والضمير)، هجم الجنودُ والشمسُ طالعةٌ (الواو).','(3) <b>حال شبه جملة (جار ومجرور أو ظرف):</b> ولا تحتاج إلى رابط: جلس التلاميذُ فوقَ المقاعد (ظرف)، ويُنصتون للمدرس في اهتمام (جار ومجرور).','<b>تعدد الحال:</b> قد تتعدد الحال لصاحب واحد: رجع القائدُ منتصرًا، وجهُه يفيض بشرًا (منتصرًا حال مفردة، والجملة بعدها حال ثانية). وكلوا هنيئًا مريئًا.','<b>تقدم الحال:</b> قد تتقدم على صاحبها: جلست مصغيةً الفتاةُ، وعلى الفعل: مصغيةً جلستِ الفتاةُ. وإذا كانت الحال (كيف) الاستفهامية وجب تقدمها: كيف يحلو من القوي التشفي؟','<b>حذف الفعل وصاحب الحال:</b> قد يحذفان في جواب الاستفهام: كيف عدتَ؟ فتقول: راكبًا. وفي قولك بعد الطعام والشراب: هنيئًا.'],
sum:['الحال اسم نكرة منصوب يبين هيئة صاحبه، وصاحبها معرفة.','أنواعها: مفردة، جملة (تحتاج رابطًا)، شبه جملة (لا تحتاج رابطًا).','رابط جملة الحال: ضمير أو واو أو هما معًا.','قد تتعدد الحال وقد تتقدم، وتجب كيف في الصدارة.'],
qb:[
Q(1,'الحال تكون في الأصل:',['نكرة منصوبة','معرفة مرفوعة','معرفة مجرورة','نكرة مجرورة'],0,['صحيح.','المعرفة لصاحبها.','لا.','لا.'],''),
Q(1,'«أبصرتُ التلاميذَ فرحين» (فرحين):',['حال مفردة','حال جملة','شبه جملة','مفعول به'],0,['صحيح: جمع مذكر منصوب بالياء.','ليست جملة.','ليست جارًا.','المفعول التلاميذ.'],''),
Q(1,'«جلس التلاميذُ فوقَ المقاعد» الحال:',['شبه جملة ظرف','مفردة','جملة فعلية','جملة اسمية'],0,['صحيح.','ليست كلمة واحدة.','لا فعل.','لا مبتدأ.'],''),
Q(2,'رابط جملة الحال في «سمعتُ البلبلَ وهو يغرّد»:',['الواو والضمير','الواو فقط','الضمير المستتر','لا رابط'],0,['صحيح.','معها الضمير.','الضمير ظاهر هو.','لا بد من رابط.'],''),
Q(2,'«رجع الفائزُ يبتسمُ» الرابط:',['ضمير مستتر','واو الحال','اسم موصول','لا رابط'],0,['صحيح.','لا واو.','لا موصول.','يوجد.'],''),
Q(2,'«عادت الفتياتُ مسرورات» صاحب الحال:',['الفتيات','عادت','مسرورات','لا صاحب'],0,['صحيح.','فعل.','هي الحال.','لكل حال صاحب.'],''),
Q(3,'«صافح الصديقُ صديقَه متعانقَين» (متعانقين) حال من:',['الفاعل والمفعول معًا','الفاعل فقط','المفعول فقط','الفعل'],0,['صحيح.','التعانق من الاثنين.','كذلك.','ليس صاحب حال.'],''),
Q(3,'«كيف يحلو من القوي التشفي؟» تقدم الحال واجب لأنها:',['كيف الاستفهامية','نكرة','مفردة','جملة'],0,['صحيح.','ليس هذا السبب.','ليس السبب.','ليس السبب.'],'')]},
{t:'نماذج إعراب المنصوبات',
long:['<b>تلا القارئُ القرآنَ أحسنَ تلاوةٍ:</b> تلا فعل ماض مبني على الفتح المقدر. القارئ فاعل مرفوع وعلامة رفعه الضمة. القرآنَ مفعول به منصوب وعلامة نصبه الفتحة. أحسنَ نائب عن المفعول المطلق منصوب وعلامة نصبه الفتحة. تلاوةٍ مضاف إليه مجرور وعلامة جره الكسرة.','<b>يرتقي الفنُّ وتشجيعَ الدولةِ:</b> يرتقي فعل مضارع مرفوع لتجرده من الناصب والجازم وعلامة الرفع الضمة المقدرة. الفنُّ فاعل مرفوع. الواو للمعية، تشجيعَ مفعول معه منصوب وعلامة نصبه الفتحة الظاهرة. الدولةِ مضاف إليه مجرور.','<b>تُنشأ المستشفياتُ حفاظًا على الصحة:</b> تنشأ فعل مضارع مبني للمجهول مرفوع لتجرده من الناصب والجازم. المستشفياتُ نائب فاعل مرفوع وعلامة رفعه الضمة. حفاظًا مفعول لأجله منصوب وعلامة نصبه الفتحة. على الصحة جار ومجرور.'],
sum:['أحسن تلاوة: نائب عن المفعول المطلق ومضاف إليه.','الواو المعية يليها مفعول معه منصوب.','المصدر الدال على السبب مفعول لأجله.'],
qb:[
Q(1,'«تلا القارئُ القرآنَ أحسنَ تلاوة» (القرآن):',['مفعول به','فاعل','مبتدأ','حال'],0,['صحيح.','الفاعل القارئ.','لا مبتدأ.','ليس حالًا.'],''),
Q(1,'(أحسنَ) في الجملة السابقة:',['نائب عن المفعول المطلق','مفعول به','فاعل','حال'],0,['صحيح: مضاف إلى المصدر.','ليس مفعولًا به.','ليس فاعلًا.','ليس حالًا.'],''),
Q(2,'(تشجيعَ) في «يرتقي الفنُّ وتشجيعَ الدولة»:',['مفعول معه','معطوف','فاعل','مبتدأ'],0,['صحيح.','المعطوف مرفوع.','الفاعل الفن.','لا مبتدأ.'],''),
Q(2,'(تنشأ) في «تنشأ المستشفيات حفاظًا على الصحة»:',['مضارع مبني للمجهول','ماض','أمر','مبني للمعلوم'],0,['صحيح.','مضارع.','ليس أمرًا.','المستشفيات نائب فاعل.'],''),
Q(2,'(المستشفيات):',['نائب فاعل مرفوع','فاعل','مفعول به','مبتدأ'],0,['صحيح.','فعله مجهول.','مرفوعة.','لا مبتدأ.'],''),
Q(2,'(حفاظًا):',['مفعول لأجله','مفعول مطلق','حال','تمييز'],0,['صحيح: سبب الإنشاء.','ليس من لفظ الفعل.','ليس هيئة.','ليس تمييزًا.'],''),
Q(3,'علامة نصب (تلاوة) في «أحسنَ تلاوةٍ»:',['هي مجرورة بالإضافة','فتحة','ضمة','ياء'],0,['صحيح: مضاف إليه.','المنصوب أحسن.','ليست مرفوعة.','ليست مثنى.'],''),
Q(3,'(يرتقي) علامة رفعه:',['ضمة مقدرة للثقل','ضمة ظاهرة','الألف','النون'],0,['صحيح.','الياء تمنع.','ليس مثنى.','ليس من الخمسة.'],'')]}
);})();


;
/* ===== ar22.js ===== */
(function(){const Q=BQ; const U=SUBJ_AR.units.find(u=>u.id==='a6')||SUBJ_AR.units[5]; U.lessons.push(
{t:'الاستثناء بإلا',
long:['<b>المستثنى:</b> اسم يُذكر بعد أداة من أدوات الاستثناء مخالفًا لما قبلها في الحكم. أدواته: إلا، غير، سوى، خلا، عدا، حاشا.','<b>أجزاء أسلوب الاستثناء ثلاثة:</b> المستثنى منه، الأداة، المستثنى. وأنواعه ثلاثة: تام مثبت، تام منفي، ناقص منفي.','<b>أولًا: المستثنى بإلا</b>','(1) <b>تام مثبت</b> (المستثنى منه مذكور والكلام غير منفي): حضر الأصدقاءُ إلا طارقًا، فُتحت الأبوابُ إلا بابًا. <b>حكمه:</b> يجب نصبه.','(2) <b>تام منفي:</b> ما سافر الطلابُ إلا طالبًا أو طالبٌ، ما قطفتُ الأزهارَ إلا زهرةً أو زهرةٌ. <b>حكمه:</b> يجوز نصبه على الاستثناء أو إتباعه للمستثنى منه على أنه بدل منه، والاتباع أولى.','(3) <b>ناقص منفي</b> (المستثنى منه غير مذكور): ما جاء إلا سميرٌ، لا أحترمُ إلا المجتهدَ، لن نتقدم إلا بالعلم. <b>حكمه:</b> يعرب حسب موقعه في الجملة، وتكون (إلا) ملغاة لا عمل لها، فيكون ما بعدها فاعلًا أو مفعولًا به أو جارًّا ومجرورًا أو خبرًا أو حالًا أو مبتدأ أو نائب فاعل: ما محمدٌ إلا رسولٌ (خبر)، ما على الرسول إلا البلاغُ (مبتدأ مؤخر)، لا يُحترم إلا القويُّ (نائب فاعل).','<b>ثانيًا: المستثنى بغير وسوى:</b> يعرب ما بعدهما مضافًا إليه مجرورًا، وتعرب (غير وسوى) إعراب المستثنى بإلا: حضر الطلابُ غيرَ طارقٍ أو سوى طارقٍ (منصوبتان لأن الكلام تام مثبت). ما تأخر الطلابُ غيرُ طارقٍ (بدل مرفوع) أو غيرَ طارقٍ. وفي الناقص المنفي تعربان حسب موقعهما: ما فاز غيرُ المكافح (فاعل)، ما الحاكمُ غيرُ واحدٍ منا (خبر)، ما قلتُ غيرَ الحق (مفعول به).'],
sum:['المستثنى اسم بعد أداة استثناء مخالف لما قبله في الحكم.','تام مثبت: نصب واجب. تام منفي: نصب أو إتباع والإتباع أولى. ناقص منفي: حسب الموقع وإلا ملغاة.','بعد غير وسوى مضاف إليه مجرور، وتأخذان إعراب المستثنى بإلا.'],
qb:[
Q(1,'أجزاء أسلوب الاستثناء:',['المستثنى منه والأداة والمستثنى','الفعل والفاعل','المبتدأ والخبر','الحال وصاحبها'],0,['صحيح.','ليست منه.','ليست منه.','ليست منه.'],''),
Q(1,'«حضر الأصدقاءُ إلا طارقًا» نوع الأسلوب:',['تام مثبت','تام منفي','ناقص منفي','ناقص مثبت'],0,['صحيح.','لا نفي.','المستثنى منه مذكور.','لا يوجد ناقص مثبت.'],''),
Q(1,'حكم المستثنى في التام المثبت:',['نصب واجب','رفع','جر','جواز الوجهين'],0,['صحيح.','للبدل.','لا.','للتام المنفي.'],''),
Q(2,'«ما سافر الطلابُ إلا طالبًا» يجوز أن تقول:',['إلا طالبٌ على البدلية','إلا طالبٍ','إلا طالبَين','لا يجوز غير النصب'],0,['صحيح.','لا جر.','لا.','يجوز الإتباع.'],''),
Q(2,'«ما جاء إلا سميرٌ» (سمير):',['فاعل وإلا ملغاة','مستثنى منصوب','بدل','مفعول به'],0,['صحيح: ناقص منفي.','لا ينصب.','لا مستثنى منه.','فعله لازم.'],''),
Q(2,'«لن نتقدم إلا بالعلم» الأسلوب:',['ناقص منفي','تام مثبت','تام منفي','لا استثناء'],0,['صحيح.','فيه نفي.','المستثنى منه غير مذكور.','فيه استثناء.'],''),
Q(3,'«حضر الطلابُ غيرَ طارقٍ» (طارق):',['مضاف إليه مجرور و(غير) مستثنى منصوب','مفعول به','بدل','فاعل'],0,['صحيح.','ليس مفعولًا.','لا بدل.','الفاعل الطلاب.'],''),
Q(3,'«ما فاز غيرُ المكافح» (غير):',['فاعل مرفوع','مستثنى منصوب','مفعول به','خبر'],0,['صحيح: ناقص منفي.','ليس منصوبًا.','فعله لازم.','لا مبتدأ.'],'')]}
);})();


;
/* ===== ar23.js ===== */
(function(){const Q=BQ; const U=SUBJ_AR.units.find(u=>u.id==='a6')||SUBJ_AR.units[5]; U.lessons.push(
{t:'الاستثناء بخلا وعدا وحاشا',
long:['<b>غير وسوى</b> اسمان، والمستثنى بهما يجب جره بالإضافة دائمًا. وهما يأخذان حكم المستثنى بإلا: نصب واجب في التام المثبت، ونصب أو بدل في التام المنفي، وحسب الموقع في الناقص المنفي.','<b>خلا وعدا وحاشا:</b> يجوز جر الاسم بعدها على أنها حروف جر، ونصبه على أنها أفعال والمستثنى مفعول به. وصل السياحُ خلا سيّاحًا (فعل) أو خلا سيّاحٍ (حرف جر)، يسافر الطلابُ عدا طالبًا أو عدا طالبٍ، نقدّر التلاميذَ حاشا مهملًا أو حاشا مهملٍ.','إذا دخلت (ما) المصدرية على خلا وعدا تعيّن نصب الاسم بعدهما لأنهما فعلان: وصل السياحُ ما خلا سيّاحًا، سافر الطلابُ ما عدا طالبًا. ولا تدخل (ما) على حاشا.'],
sum:['غير وسوى اسمان والمستثنى بهما مجرور بالإضافة دائمًا.','خلا وعدا وحاشا: يجوز النصب (أفعال) والجر (حروف جر).','ما خلا وما عدا: النصب واجب.'],
qb:[
Q(1,'المستثنى بعد غير وسوى:',['مجرور بالإضافة دائمًا','منصوب دائمًا','مرفوع دائمًا','مجزوم'],0,['صحيح.','المنصوب بإلا.','لا.','لا.'],''),
Q(1,'من أدوات الاستثناء:',['حاشا','كان','إنّ','ليت'],0,['صحيح.','ناسخ.','ناسخ.','ناسخ.'],''),
Q(1,'«وصل السياحُ خلا سياحٍ» (خلا):',['حرف جر','فعل ماض','اسم','حال'],0,['صحيح: الاسم بعدها مجرور.','لو كان فعلًا لنُصب.','حرف.','ليس حالًا.'],''),
Q(2,'«وصل السياحُ خلا سيّاحًا» (سياحًا):',['مفعول به منصوب','مجرور','فاعل','مبتدأ'],0,['صحيح: خلا فعل.','المجرور مع الحرف.','الفاعل مستتر.','لا مبتدأ.'],''),
Q(2,'«سافر الطلابُ ما عدا طالبًا» النصب لأن:',['ما المصدرية تعين الفعلية','عدا حرف','طالبًا فاعل','حال'],0,['صحيح.','مع ما تكون فعلًا.','الفاعل مستتر.','ليس حالًا.'],''),
Q(2,'أداة لا تدخل عليها ما المصدرية:',['حاشا','خلا','عدا','كلها'],0,['صحيح.','تدخل.','تدخل.','لا.'],''),
Q(3,'«نقدر التلاميذَ حاشا مهملٍ» (حاشا):',['حرف جر','فعل','فاعل','خبر'],0,['صحيح: مهمل مجرور.','الفعل ينصب.','ليس فاعلًا.','ليس خبرًا.'],''),
Q(3,'الصواب في «وصل الطلابُ ما خلا ..»:',['طالبًا','طالبٍ','طالبٌ','طالبٍ أو طالبًا'],0,['صحيح.','لا جر مع ما.','لا رفع.','الجر ممتنع.'],'')]},
{t:'المنادى وأنواعه',
long:['<b>المنادى:</b> اسم ظاهر يُذكر بعد أداة من أدوات النداء لطلب إقبال مُسمّاه. أدواته: يا، أيا، هيا، أيْ، أيْ، الهمزة. الهمزة وأيْ لنداء القريب، وأيا وهيا للبعيد، ويا لكل منادى.','<b>أنواع المنادى ثلاثة:</b> (أ) المضاف: يا طالبَ العلم. (ب) الشبيه بالمضاف (ما اتصل به شيء يكمل معناه): يا باحثًا عن الحق. (ج) المفرد (ما ليس مضافًا ولا شبيهًا بالمضاف): يا خالدُ.','<b>إعرابه:</b> (أ) المضاف والشبيه بالمضاف منصوبان: يا طالبَ العلم لا تكسلْ، يا رجالَ العلم اجتهدوا، ويا باحثًا عن الحق أنت في جهاد. وعلامة النصب الياء في المثنى وجمع المذكر السالم: يا صاحبيِ السجن، يا طالبيِ العلم. (ب) المفرد: إما علم أو نكرة مقصودة فيبنى على ما يرفع به: يا خالدُ (ضمة)، يا فاطمتان (ألف)، يا محمدون (واو)، يا رجلُ، يا فتاةُ، يا رجلان. أما النكرة غير المقصودة (لا يُقصد بها شخص معين): يا غافلًا تنبه، فهي منصوبة.','<b>نداء ما فيه أل:</b> لا يدخل حرف النداء على الاسم الذي فيه (أل) إلا لفظ الجلالة: يا ألله، ويعوَّض عن حرف النداء بميم مشددة: اللهم. وإذا أردنا نداء اسم فيه (أل) أتينا قبله بـ(أيّها) للمذكر و(أيّتها) للمؤنث: يا أيها الفتى، يا أيتها الفتاة، أو باسم إشارة: يا هذا الرجل. وتعرب (أي) منادى مبنيًّا على الضم، و(ها) حرف تنبيه، والاسم بعدها صفة مرفوعة.','<b>حذف حرف النداء:</b> يجوز: أحمدُ أجبِ الأستاذ، ربنا إننا سمعنا منادين للإيمان، أيها المواطنون.','<b>المنادى المضاف إلى ياء المتكلم:</b> منصوب بفتحة مقدرة على ما قبل الياء، ويجوز حذف الياء والإبقاء على الكسرة: يا صاحبِ، يا صديقِ، أو تحريكها بالفتح: يا صاحبيَ، أو قلبها ألفًا: يا أسفى، أو إبقاؤها ساكنة: يا صديقي.'],
sum:['المنادى ثلاثة أنواع: مضاف، شبيه بالمضاف، مفرد.','المضاف والشبيه بالمضاف والنكرة غير المقصودة منصوبة.','المفرد العلم والنكرة المقصودة يبنيان على ما يرفعان به.','ما فيه أل يُنادى بأيها وأيتها، ولفظ الجلالة يُنادى مباشرة.'],
qb:[
Q(1,'أداة نداء البعيد:',['أيا','الهمزة','أيْ','كلها'],0,['صحيح.','للقريب.','للقريب.','لا.'],''),
Q(1,'«يا طالبَ العلم» نوع المنادى:',['مضاف','مفرد','شبيه بالمضاف','نكرة مقصودة'],0,['صحيح.','لا إضافة فيه.','إضافة حقيقية.','ليس نكرة.'],''),
Q(1,'«يا خالدُ» (خالد):',['منادى مبني على الضم','منصوب','مجرور','مفعول مطلق'],0,['صحيح: علم مفرد.','لا ينصب.','لا يجر.','ليس مصدرًا.'],''),
Q(2,'«يا باحثًا عن الحق» نوع المنادى:',['شبيه بالمضاف','مفرد','مضاف','علم'],0,['صحيح: اتصل به جار ومجرور.','يتم المعنى بشيء بعده.','لا إضافة.','ليس علمًا.'],''),
Q(2,'«يا محمدون» علامة بنائه:',['الواو','الضمة','الألف','الفتحة'],0,['صحيح: جمع مذكر سالم.','ينبني على ما يرفع به.','للمثنى.','لا.'],''),
Q(2,'«يا غافلًا تنبّه» (غافلًا) منصوب لأنه:',['نكرة غير مقصودة','علم','مضاف','مثنى'],0,['صحيح.','العلم يبنى.','ليس مضافًا.','ليس مثنى.'],''),
Q(3,'نداء الاسم الذي فيه أل (الفتى):',['يا أيها الفتى','يا الفتى','يا أيتها الفتى','يا هيا الفتى'],0,['صحيح.','لا يجوز.','أيتها للمؤنث.','خطأ.'],''),
Q(3,'«يا صديقِ» (صديق):',['منادى مضاف إلى ياء المتكلم المحذوفة منصوب بفتحة مقدرة','مجرور','مبني على الضم','فاعل'],0,['صحيح.','المنادى لا يجر.','ليس مفردًا.','ليس فاعلًا.'],'')]}
);})();


;
/* ===== ar24.js ===== */
(function(){const Q=BQ; const U=SUBJ_AR.units.find(u=>u.id==='a6')||SUBJ_AR.units[5]; U.lessons.push(
{t:'أساليب النداء: التعجب والاستغاثة والندبة',
long:['<b>النداء التعجبي:</b> صيغة من صيغ التعجب بأسلوب النداء: يا جمالَ الطبيعة في الربيع! أداته (يا) وهي حرف نداء وتعجب لا يستخدم غيرها. والمنادى المتعجَّب منه يكون مجرورًا باللام المفتوحة، ويجوز أن نقول: يا لَجمالِ الطبيعة. وحينئذ يأخذ حكم المنادى المضاف.','<b>الاستغاثة:</b> نداء من يُخلِّص من شدة أو يعين على دفع مشقة: يا لَلأطباءِ للمريض. يتكون الأسلوب من: (أ) حرف الاستغاثة (يا) ولا يستغاث بغيره من أدوات النداء. (ب) المستغاث به، وهو مجرور دائمًا بلام مفتوحة. (ج) المستغاث له، وهو مجرور بلام مكسورة، وقد يجر بمن: يا للمصلحين من تجار الحروب. وقد يأتي الأسلوب من غير أن يجر المستغاث به باللام: يا صلاحَ الدين للقدس الضائعة.','<b>الندبة:</b> أسلوب نداء يُتفجَّع به على فقد حزين أو يُتوجَّع منه. فالمتفجَّع عليه عادة هو الميت حقيقة، كما يقول الحزين لفقد أمه: وا أمّاه، أو من يُنزَّل منزلته: وا إسلاماه، وامعتصماه. والمتوجَّع منه مثل: واقلباه، واذاه.'],
sum:['النداء التعجبي بـ(يا) والمنادى مجرور باللام المفتوحة.','الاستغاثة: يا + مستغاث به (لام مفتوحة) + مستغاث له (لام مكسورة).','الندبة للتفجع على فقيد أو التوجع من أمر.'],
qb:[
Q(1,'أداة النداء في أسلوب الاستغاثة:',['يا فقط','وا','أيا','هيا'],0,['صحيح.','للندبة.','لا.','لا.'],''),
Q(1,'أسلوب «وا أماه» هو:',['ندبة','استغاثة','تعجب','استثناء'],0,['صحيح.','لا استغاثة.','لا تعجب.','لا استثناء.'],''),
Q(1,'المستغاث به يجر بـ:',['لام مفتوحة','لام مكسورة','من','إلى'],0,['صحيح.','للمستغاث له.','قد يجر بها المستغاث له.','لا.'],''),
Q(2,'«يا لَجمالِ الطبيعة» أسلوب:',['نداء تعجبي','استغاثة','ندبة','استثناء'],0,['صحيح.','لا استغاثة هنا.','لا ندبة.','لا استثناء.'],''),
Q(2,'المستغاث له يجر عادة بـ:',['لام مكسورة','لام مفتوحة','عن','في'],0,['صحيح.','للمستغاث به.','لا.','لا.'],''),
Q(2,'أداة الندبة:',['وا','يا فقط','هل','قد'],0,['صحيح.','للنداء العام.','للاستفهام.','لا.'],''),
Q(3,'«يا للأطباء للمريض» المستغاث له:',['المريض','الأطباء','يا','لا يوجد'],0,['صحيح: جُر بلام مكسورة.','هو المستغاث به.','حرف.','موجود.'],''),
Q(3,'«يا للمصلحين من تجار الحروب» جُر المستغاث له بـ:',['من','اللام','في','على'],0,['صحيح.','للمستغاث به.','لا.','لا.'],'')]},
{t:'التمييز',
long:['<b>التمييز:</b> اسم نكرة منصوب يذكر ليوضح مبهمًا قبله يصلح لأن يراد به أشياء كثيرة، وهذا المبهم يسمى (المميَّز). نوعان: (أ) <b>ملفوظ:</b> وهو الذي يظهر في الكلام ويكون من أسماء الكيل أو الوزن أو المساحة أو العدد. (ب) <b>ملحوظ:</b> وهو الحكم الذي يُلحظ من الكلام من غير أن يذكر ويأتي تمييزه محوَّلًا عن المبتدأ أو الفاعل أو نائب الفاعل أو المفعول به.','<b>تمييز الملفوظ:</b> عندي إردبٌّ قمحًا (كيل)، اشتريت قنطارًا قطنًا (وزن)، زرعت فدانًا برسيمًا (مساحة)، قرأت عشرين كتابًا (عدد). وتمييز الكيل والوزن والمساحة يجوز نصبه ويجوز جره بمن أو بالإضافة: إردبُ قمحٍ أو من قمح.','<b>تمييز الملحوظ:</b> منصوب دائمًا، وله أصل: مصرُ ألطفُ البلاد هواءً (أصله: هواءُ مصر ألطف، محول عن المبتدأ)، طابَ النيلُ ماءً (أصله ماءُ النيل، محول عن الفاعل)، لا تُضارعُ الزهرةُ شكلًا (أصله شكلُ الزهرة، محول عن نائب الفاعل)، أكبرتُ محمدًا خُلقًا (أصله خلقَ محمد، محول عن المفعول به).','<b>الفرق بينه وبين الحال:</b> التمييز يزيل إبهام ذات أو نسبة، والحال تبين هيئة صاحبها.'],
sum:['التمييز اسم نكرة منصوب يوضح مبهمًا.','الملفوظ: كيل ووزن ومساحة وعدد. الملحوظ: محول عن مبتدأ أو فاعل أو نائب فاعل أو مفعول به.','تمييز الملحوظ منصوب دائمًا.'],
qb:[
Q(1,'التمييز يكون:',['نكرة منصوبة','معرفة مرفوعة','معرفة مجرورة','فعلًا'],0,['صحيح.','ليس كذلك.','ليس كذلك.','اسم.'],''),
Q(1,'«عندي إردبٌ قمحًا» (قمحًا):',['تمييز ملفوظ','حال','مفعول به','فاعل'],0,['صحيح: كيل.','ليس هيئة.','ليس مفعولًا.','ليس فاعلًا.'],''),
Q(1,'«طاب النيلُ ماءً» (ماء) تمييز:',['ملحوظ محول عن الفاعل','ملفوظ','محول عن المبتدأ','محول عن المفعول'],0,['صحيح: أصله ماء النيل.','لا مبهم مذكور.','أصله فاعل.','لا.'],''),
Q(2,'«قرأت عشرين كتابًا» (كتابًا):',['تمييز عدد','حال','مفعول لأجله','خبر'],0,['صحيح.','ليس هيئة.','ليس سببًا.','ليس خبرًا.'],''),
Q(2,'«مصرُ ألطفُ البلاد هواءً» (هواء) محول عن:',['المبتدأ','الفاعل','المفعول به','الخبر'],0,['صحيح: هواء مصر ألطف.','لا.','لا.','لا.'],''),
Q(2,'«أكبرتُ محمدًا خلقًا» محول عن:',['المفعول به','الفاعل','المبتدأ','نائب الفاعل'],0,['صحيح: أكبرت خلقَ محمد.','لا.','لا.','لا.'],''),
Q(3,'تمييز الكيل والوزن والمساحة يجوز فيه:',['النصب أو الجر بمن أو بالإضافة','النصب فقط','الرفع','الجزم'],0,['صحيح.','يجوز غيره.','لا.','لا.'],''),
Q(3,'الفرق بين التمييز والحال:',['التمييز يزيل الإبهام والحال تبين الهيئة','لا فرق','الحال تزيل الإبهام','كلاهما فعل'],0,['صحيح.','بينهما فرق.','عكسه.','كلاهما اسم.'],'')]},
{t:'أحكام العدد: التمييز والتذكير والتأنيث',
long:['<b>صور العدد:</b> مفردًا من الواحد إلى العشرة، ومركبًا مع العشرة (11-19)، ومعطوفًا ومعطوفًا عليه (21-99) ما عدا ألفاظ العقود، وألفاظ العقود (20، 30، ... 90)، ولفظي (مائة وألف) ومضاعفاتهما.','<b>تمييز العدد:</b> (1) العددان (1 و2) لا تمييز لهما ويكتفى بذكر المعدود، وإذا ذكر العدد بعده كان صفة له: رجلٌ واحد وامرأةٌ واحدة، رجلان اثنان وامرأتان اثنتان. (2) من 3 إلى 10 تمييزها جمع مجرور: قرأت ثلاثة كتب، وحفظت عشر قصائد. (3) من 11 إلى 99 تمييزها مفرد منصوب: اشتريت أحد عشر كتابًا بتسعة وتسعين جنيهًا. (4) لفظ مائة وألف ومضاعفاتهما تمييزها مفرد مجرور: في مكتبة الفصل ألفُ كتاب ومائةُ قصة.','<b>التذكير والتأنيث:</b> (1) العددان (1 و2) يوافقان المعدود تذكيرًا وتأنيثًا: بطلٌ واحد وبطلة واحدة، بطلان اثنان وبطلتان اثنتان. وكذلك في المركب والمعطوف: إحدى عشرة ليلة، اثنا عشر أستاذًا واثنتا عشرة طبيبة، واحد وأربعون فتى وواحدة وثلاثون فتاة. (2) الأعداد من 3 إلى 9 تخالف المعدود: فإذا كان المعدود مؤنثًا كان العدد مذكرًا: ثلاثة كتب، وسبع قصص. (3) العدد (10) إذا كان مفردًا خالف المعدود تذكيرًا وتأنيثًا، وإذا ركب مع غيره وافق المعدود: عمري عشر سنوات، وأحد عشر شهرًا. (4) ألفاظ العقود ومائة وألف لا تختلف صيغتها مع المعدود مذكرًا أو مؤنثًا.','<b>إعراب العدد وبناؤه:</b> (1) الأعداد المركبة من 11 إلى 19 (ما عدا اثني عشر واثنتي عشرة) مبنية على فتح الجزأين: رأيتُ أحد عشر كوكبًا. أما اثنا عشر فيعرب جزؤه الأول إعراب المثنى بالألف رفعًا وبالياء نصبًا وجرًّا: فانفجرت منه اثنتا عشرة عينًا (اثنتا فاعل مرفوع بالألف لأنه ملحق بالمثنى). (2) الأعداد غير المركبة معربة بحسب موقعها في الجملة.'],
sum:['تمييز 3-10 جمع مجرور، 11-99 مفرد منصوب، المائة والألف مفرد مجرور.','1 و2 يوافقان المعدود، و3-9 تخالف، و10 يخالف مفردًا ويوافق مركبًا.','المركب 11-19 مبني على فتح الجزأين إلا اثني عشر.'],
qb:[
Q(1,'تمييز العدد من 3 إلى 10:',['جمع مجرور','مفرد منصوب','مفرد مجرور','مثنى'],0,['صحيح.','لـ11-99.','للمائة والألف.','لا.'],''),
Q(1,'تمييز العدد من 11 إلى 99:',['مفرد منصوب','جمع مجرور','مفرد مجرور','جمع منصوب'],0,['صحيح.','لـ3-10.','للمائة.','لا.'],''),
Q(1,'تمييز مائة:',['مفرد مجرور','مفرد منصوب','جمع مجرور','جمع منصوب'],0,['صحيح.','لـ11-99.','لا.','لا.'],''),
Q(2,'الصواب:',['قرأت ثلاثة كتب','قرأت ثلاث كتب','قرأت ثلاثة كتابًا','قرأت ثلاث كتاب'],0,['صحيح: كتب مذكر فيخالف.','يجب التذكير.','التمييز جمع.','التمييز جمع.'],''),
Q(2,'الصواب:',['سبع قصص','سبعة قصص','سبع قصة','سبعة قصة'],0,['صحيح: قصص مؤنث.','يجب التأنيث.','التمييز جمع.','التمييز جمع.'],''),
Q(2,'«أحد عشر كوكبًا» إعراب (أحد عشر):',['مبني على فتح الجزأين في محل نصب مفعول به','معرب','مبني على الضم','فاعل'],0,['صحيح.','المركب مبني.','لا ضم.','هي مفعول رأيتُ.'],''),
Q(3,'«اثنتا عشرة» في «انفجرت منه اثنتا عشرة عينًا»:',['فاعل مرفوع بالألف','مفعول به','مبني','حال'],0,['صحيح: ملحق بالمثنى.','فعله لازم.','يعرب جزؤه الأول.','ليست حالًا.'],''),
Q(3,'«عمري عشرُ سنوات» العدد 10 يخالف المعدود لأنه:',['مفرد غير مركب','مركب','معطوف','مضاعف'],0,['صحيح.','المركب يوافق.','لا عطف.','لا.'],'')]}
);})();


;
/* ===== ar25.js ===== */
(function(){const Q=BQ; const U=SUBJ_AR.units.find(u=>u.id==='a6')||SUBJ_AR.units[5]; U.lessons.push(
{t:'تعريف العدد وصوغه وكنايات العدد',
long:['<b>تعريف العدد بأل:</b> (1) إذا كان العدد مضافًا أدخلنا (أل) على المضاف إليه: قضينا ستَّ الليالي وسبعَ الأيام. (2) إذا كان مركبًا أدخلناها على الجزء الأول منه: قرأتُ الثلاثةَ عشرَ كتابًا والسَّتَّ عشرةَ قصة. (3) إذا كان معطوفًا أدخلت على المعطوف والمعطوف عليه: وضعتُ السبعةَ والعشرين جنيهًا في البريد. (4) إذا كان من ألفاظ العقود أدخلت على لفظ العدد: صمتُ الثلاثين يومًا.','<b>صوغ العدد على وزن فاعل:</b> يصاغ من الأعداد (2 إلى 10) وصف على وزن فاعل للدلالة على الترتيب: الثاني والثانية ... العاشر والعاشرة. ويأتي لفظ الأول والأولى للترتيب بدلًا من الواحد والواحدة. والعدد المصوغ على وزن فاعل يوافق المعدود في جميع أحواله.','<b>كنايات العدد:</b> ألفاظ جاءت في اللغة تدل على معنى العدد ولكنها ليست من ألفاظ العدد، وهي: كم، كأيِّن، كذا، بضع، نيِّف.','<b>كم:</b> نوعان: استفهامية وخبرية، ولكل منهما معناها وتمييزها، وكلتاهما مبنية على السكون. (1) <b>الاستفهامية</b> يسأل بها عن عدد وتحتاج إلى جواب، وتمييزها مفرد منصوب سواء أكانت (كم) في محل رفع أو نصب أو جر: كم كتابًا في مكتبتك؟ ويجوز إذا جُرّت أن يجر تمييزها: بكم جنيهٍ اشتريتها؟ ويوضع في نهاية الجملة علامة استفهام. (2) <b>الخبرية</b> تفيد الإخبار بكثرة العدد ولا تحتاج إلى جواب، وتمييزها يكون مفردًا مجرورًا أو جمعًا مجرورًا بإضافة (كم) إليه أو بحرف الجر (من): كم فقيرٍ عفّ نفسَه! كم من غني زاد جشعه! كم أبطالٍ أنجبتْ مصر! ويوضع في نهايتها علامة التعجب.','<b>كأيِّن:</b> اسم مبني على السكون يفيد الإخبار عن الكثرة مثل (كم) الخبرية، وتعرب مبتدأ في محل رفع، وتمييزها مفرد مجرور بحرف الجر (من): وكأين من دابة لا تحمل رزقها الله يرزقها. والجملة بعد التمييز هي الخبر.','<b>كذا:</b> اسم مبني على السكون يكنى به عن عدد مبهم، وتأتي مفردة ومكررة ومعطوفًا عليها: ركبنا في الرحلة كذا سيارة، وزرنا كذا وكذا مكانًا. وتمييزها يكون مفردًا منصوبًا.','<b>بِضع:</b> تدل على العدد من 3 إلى 9، وتأخذ حكم هذه الأعداد من حيث التذكير والتأنيث والتمييز: قضينا بضعة أيام، وبضع ليال. <b>نيِّف:</b> تدل على العدد من واحد إلى تسعة بين عقدين: قرأت نيفًا وعشرين قصة.'],
sum:['تعريف العدد: أل على المضاف إليه، أو على الجزء الأول، أو على المعطوف والمعطوف عليه، أو على لفظ العقد.','كم الاستفهامية تمييزها مفرد منصوب، والخبرية تمييزها مفرد أو جمع مجرور.','كأين وكذا وبضع ونيف من كنايات العدد.'],
qb:[
Q(1,'عدد مضاف تعرفه بإدخال أل على:',['المضاف إليه','المضاف','كليهما','لا شيء'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(1,'كم الاستفهامية تمييزها:',['مفرد منصوب','جمع مجرور','مفرد مجرور فقط','جمع منصوب'],0,['صحيح.','للخبرية.','للخبرية.','لا.'],''),
Q(1,'كم الخبرية تفيد:',['الكثرة','السؤال','النفي','الشرط'],0,['صحيح.','للاستفهامية.','لا.','لا.'],''),
Q(2,'«كم كتابًا في مكتبتك؟» (كم):',['استفهامية مبتدأ','خبرية','حال','فاعل'],0,['صحيح: كتابًا مفرد منصوب.','لا تعجب.','ليست هيئة.','لا فعل.'],''),
Q(2,'«كم أبطالٍ أنجبتْ مصر!» (كم):',['خبرية','استفهامية','شرطية','نافية'],0,['صحيح: تمييزها مجرور.','تمييزها منصوب.','لا.','لا.'],''),
Q(2,'تمييز كأيِّن:',['مفرد مجرور بمن','منصوب','مرفوع','جملة'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(3,'«قرأتُ الثلاثةَ عشرَ كتابًا» دخلت أل على:',['الجزء الأول من العدد المركب','الكتاب فقط','الجزء الثاني','لا أل'],0,['صحيح.','لا.','لا.','موجودة.'],''),
Q(3,'«قضينا بضعةَ أيام» (بضعة):',['من كنايات العدد وتدل على 3-9','تدل على 10 فأكثر','للاستفهام','للشرط'],0,['صحيح.','لا.','لا.','لا.'],'')]}
);})();


;
/* ===== ar26.js ===== */
(function(){const Q=BQ; const U6=SUBJ_AR.units.find(u=>u.id==='a6')||SUBJ_AR.units[5];
U6.lessons.push({t:'نموذج إعراب جملة فيها عدد',
long:['<b>زُرنا السدَّ في اليوم الرابعَ عشرَ من ديسمبرَ سنةَ ستٍّ وثمانينَ وتسعمائةٍ وألفٍ.</b>','زرنا: فعل ماض مبني على السكون، و(نا) ضمير مبني في محل رفع فاعل. السدَّ: مفعول به منصوب وعلامة نصبه الفتحة. في اليوم: جار ومجرور. الرابعَ عشرَ: صفة لليوم مبنية على فتح الجزأين لأنهما عدد مركب في محل جر. من ديسمبرَ: جار ومجرور. سنةَ: ظرف زمان منصوب. ستٍّ: مضاف إليه مجرور وعلامة جره الكسرة. وثمانينَ: الواو حرف عطف، وثمانين معطوف على ست مجرور وعلامة جره الياء لأنه ملحق بجمع المذكر السالم. وتسعمائةٍ: معطوف على ست مجرور، ومائة مضاف إليه. وألفٍ: الواو حرف عطف وألف معطوف على ست مجرور.'],
sum:['العدد المركب 11-19 مبني على فتح الجزأين، ويتبع ما قبله في المحل.','ثمانين معطوف ملحق بجمع المذكر السالم فيجر بالياء.'],
qb:[
Q(1,'(زرنا) الفاعل:',['نا مبني في محل رفع','السد','اليوم','ديسمبر'],0,['صحيح.','مفعول به.','مجرور.','مجرور.'],''),
Q(1,'(السدَّ):',['مفعول به منصوب','فاعل','مبتدأ','حال'],0,['صحيح.','الفاعل نا.','لا مبتدأ.','ليس حالًا.'],''),
Q(2,'(الرابع عشر):',['صفة مبنية على فتح الجزأين في محل جر','معربة','فاعل','حال'],0,['صحيح.','المركب مبني.','ليس فاعلًا.','ليس حالًا.'],''),
Q(2,'(سنةَ):',['ظرف زمان منصوب','فاعل','تمييز','حال'],0,['صحيح.','ليس فاعلًا.','لا مبهم.','ليس هيئة.'],''),
Q(2,'(ثمانين) علامة جره:',['الياء','الكسرة','الفتحة','الألف'],0,['صحيح: ملحق بجمع المذكر.','للمفرد.','لا.','لا.'],''),
Q(3,'(تسعمائة) في الجملة:',['معطوف على ست مجرور','فاعل','مفعول','حال'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(3,'(ألف):',['معطوف مجرور بعد واو العطف','خبر','مبتدأ','فاعل'],0,['صحيح.','لا خبر.','لا مبتدأ.','لا فاعل.'],''),
Q(3,'(ست) في الجملة:',['مضاف إليه مجرور','فاعل','خبر','حال'],0,['صحيح: مضاف سنة.','لا.','لا.','لا.'],'')]});
SUBJ_AR.units.push({id:'a7',t:'الوحدة السابعة: مجرورات الأسماء',outcomes:'معاني حروف الجر والإضافة.',lessons:[
{t:'حروف الجر ومعانيها (1)',
long:['الاسم المجرور إما أن يكون مجرورًا بحرف الجر، وإما أن يكون مجرورًا بالإضافة، وإما أن يكون تابعًا للمجرور.','<b>الحروف التي تجر الاسم:</b> من، إلى، عن، في، الباء، الكاف، اللام، حتى، واو القسم، تاء القسم، رُبّ، مذ، منذ، خلا، عدا، حاشا.','<b>من:</b> التبعيض (أنفقتُ من نقودي أي بعضها)، ابتداء الغاية (سرتُ من المنزل إلى الحديقة)، بيان الجنس (أقدّر الباحثين من العلماء)، البدل.','<b>إلى:</b> انتهاء الغاية: وصلنا إلى المنزل بسلام.','<b>عن:</b> المجاوزة: ابتعدتُ عن قرناء السوء. وبمعنى بعد.','<b>على:</b> الاستعلاء: الكتابُ على المكتب. وبمعنى في، وبمعنى مع، وللتعليل.','<b>في:</b> الظرفية: نصلي في المسجد. السببية: دخلت امرأةٌ النار في هرة حبستها أي بسبب هرة.','<b>الباء:</b> الظرفية المكانية: اجتمعنا بالمدرسة. الاستعانة: يُبنى المجد بالعلم والمال. التعويض: اشتريت الكتاب بمائة جنيه. الإلصاق أو القرب: مررت بمحمد. القسم: بالله لأقاومنّ الباطل.'],
sum:['من: تبعيض وابتداء غاية وبيان جنس.','إلى: انتهاء الغاية. عن: المجاوزة. على: الاستعلاء. في: الظرفية والسببية.','الباء: ظرفية واستعانة وتعويض وإلصاق وقسم.'],
qb:[
Q(1,'«أنفقتُ من نقودي» (من) للـ:',['تبعيض','انتهاء الغاية','مجاوزة','استعلاء'],0,['صحيح.','لإلى.','لعن.','لعلى.'],''),
Q(1,'«وصلنا إلى المنزل» (إلى):',['انتهاء الغاية','ابتداء','تعليل','قسم'],0,['صحيح.','لمن.','ليست تعليلًا.','لا.'],''),
Q(1,'«ابتعدتُ عن قرناء السوء» (عن):',['مجاوزة','استعلاء','ظرفية','قسم'],0,['صحيح.','لعلى.','لفي.','لا.'],''),
Q(2,'«الكتابُ على المكتب» (على):',['استعلاء','مجاوزة','تعويض','قسم'],0,['صحيح.','لعن.','للباء.','لا.'],''),
Q(2,'«نصلي في المسجد» (في):',['ظرفية','سببية','استعانة','تعويض'],0,['صحيح.','ليست سببًا.','للباء.','للباء.'],''),
Q(2,'«اشتريتُ الكتابَ بمائة جنيه» (الباء):',['تعويض','استعانة','قسم','إلصاق'],0,['صحيح.','لا استعانة.','لا قسم.','ليس مرورًا.'],''),
Q(3,'«يبنى المجد بالعلم» (الباء):',['استعانة','تعويض','قسم','ظرفية'],0,['صحيح.','ليس ثمنًا.','لا.','لا.'],''),
Q(3,'«سرتُ من المنزل إلى الحديقة» (من):',['ابتداء الغاية','تبعيض','بيان جنس','بدل'],0,['صحيح.','لا بعض.','لا.','لا.'],'')]},
{t:'حروف الجر ومعانيها (2) والزائدة',
long:['<b>الكاف:</b> للتشبيه: العلم كالنور والجهل كالظلام.','<b>اللام:</b> الملك (المال لمحمد)، شبه الملك (الباب للدار)، التعليل (حضرتُ لإكرامك)، الاستحقاق (البقاء للأصلح).','<b>حتى:</b> للانتهاء: سلام هي حتى مطلع الفجر. <b>واو القسم:</b> والشمس وضحاها. <b>تاء القسم:</b> تختص بلفظ الجلالة: تاللهِ لأقاومنّ الباطل.','<b>رُبَّ:</b> لا تدخل إلا على نكرة وتكون للتقليل أو للتكثير بحسب السياق، وهي حرف جر شبيه بالزائد. <b>مذ ومنذ:</b> إذا جاء بعدهما اسم مجرور كانا حرفي جر: لم نلتق منذ يوم السبت (بمعنى من إذا كان المجرور ماضيًا)، ولم نلتق مذ اليوم (بمعنى في إذا كان حاضرًا). وإذا جاء بعدهما فعل أو مبتدأ كانا اسمين مبنيين.','<b>ملحوظة:</b> مذ، منذ، الكاف، الواو، رب، التاء، حتى لا تجر هذه الأحرف إلا الاسم الظاهر.','<b>حروف الجر الأصلية والزائدة:</b> الأصلية لها معنى خاص في سياق الجملة بحيث لا يمكن الاستغناء عنها. والزائدة ليس لها معنى خاص بحيث يمكن الاستغناء عنها وتزاد لأمر بلاغي، ويعرب ما بعدها حسب موقعه في الجملة بحركة مقدرة.','<b>من الزائدة:</b> بشرطين: الأول أن يكون المجرور نكرة، والثاني أن تسبق بنفي أو استفهام: ما جاءنا من بشير (بشير فاعل مرفوع بضمة مقدرة)، هل من خالق غير الله (خالق مبتدأ). <b>الباء الزائدة</b> في: خبر ليس أو ما النافية: ليس الشديد بالصرعة. وفي فاعل كفى: كفى بالصدق نجاة. وفي فاعل أفعِلْ في التعجب: أكرمْ بالإسلام دينًا. <b>الكاف الزائدة</b> لا تأتي إلا مع كلمة (مثل): ليس كمثله شيء.','<b>ملاحظات:</b> تزاد (ما) بعد من وعن والباء فتكفها عن العمل، وقد تزاد (ما) مع رب فتكفها عن العمل: ربما صديقٌ أنفع من شقيق.'],
sum:['الكاف للتشبيه، اللام للملك والتعليل والاستحقاق.','رب لا تدخل إلا على نكرة، وتاء القسم لا تدخل إلا على لفظ الجلالة.','من الزائدة: بعد نفي أو استفهام مع نكرة. الباء الزائدة: خبر ليس وفاعل كفى وفاعل أفعل.'],
qb:[
Q(1,'«العلمُ كالنور» (الكاف):',['تشبيه','ملك','تعليل','قسم'],0,['صحيح.','للام.','للام.','للواو.'],''),
Q(1,'«المال لمحمد» (اللام):',['ملك','تشبيه','انتهاء','مجاوزة'],0,['صحيح.','للكاف.','لإلى.','لعن.'],''),
Q(1,'تاء القسم تدخل على:',['لفظ الجلالة','كل اسم','كل فعل','الضمير'],0,['صحيح.','واو القسم أعم.','لا.','لا.'],''),
Q(2,'رب تدخل على:',['نكرة','معرفة','ضمير','فعل'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(2,'«لم نلتق منذ يوم السبت» (منذ):',['حرف جر بمعنى من','اسم مبني','فعل','ظرف'],0,['صحيح: الزمن ماضٍ.','لو بعدها جملة.','ليست فعلًا.','هنا حرف.'],''),
Q(2,'«ما جاءنا من بشير» (من):',['زائدة','أصلية','للتبعيض','للغاية'],0,['صحيح: بعد نفي مع نكرة.','يمكن الاستغناء عنها.','لا تبعيض.','لا.'],''),
Q(3,'«كفى بالصدق نجاةً» (الصدق):',['فاعل مرفوع تقديرًا والباء زائدة','مفعول به','خبر','مبتدأ'],0,['صحيح.','لا مفعول.','لا خبر.','لا مبتدأ.'],''),
Q(3,'«ليس كمثله شيء» الكاف:',['زائدة','للتشبيه الأصلي','للملك','للقسم'],0,['صحيح: مع كلمة مثل.','ليست أصلية.','لا.','لا.'],'')]}
]});
})();


;
/* ===== ar27.js ===== */
(function(){const Q=BQ; const U7=SUBJ_AR.units.find(u=>u.id==='a7')||SUBJ_AR.units[6];
U7.lessons.push({t:'المجرور بالإضافة (المضاف إليه)',
long:['يكون الاسم مجرورًا إذا أضيف إليه ما قبله: صوتُ الحقِّ يعلو. فصوت مبتدأ وهو مضاف، والحق مضاف إليه مجرور. غلا بيانُ الخطيب: بيان فاعل مضاف، والخطيب مضاف إليه مجرور. تُكرِّم الدولةُ أوائلَ الكليات: أوائل مفعول به مضاف، والكليات مضاف إليه.','المضاف إليه ملازم للجر دائمًا، والمضاف يعرب على حسب موقعه في الجملة، والمضاف لا بد أن يكون نكرة. فإذا كان المضاف إليه معرفة اكتسب المضاف التعريف، وإذا كان نكرة أفادت الإضافة التخصيص: قرأتُ كتابَ الأدب (تعريف)، قرأتُ كتابَ أدبٍ (تخصيص).','<b>ما يُحذف للإضافة:</b> (1) التنوين من الاسم المضاف المنوّن: عندَ الفدائيِّ قوةٌ، عند الفدائي قوةُ العزيمة. (2) النون من المضاف المثنى أو جمع المذكر السالم: العدالةُ والشورى أساسا الحكم في الإسلام (حذفت نون المثنى للإضافة)، الجنودُ دافعو ضريبةِ الوطن من دمائهم (حذفت النون للإضافة؛ والواو في دافعو علامة رفع وليست ضمير جماعة الذكور فلا تكتب بعدها ألف).'],
sum:['المضاف إليه مجرور دائمًا، والمضاف يعرب حسب موقعه.','الإضافة إما تعريف وإما تخصيص.','يحذف من المضاف التنوين، ونون المثنى وجمع المذكر السالم.'],
qb:[
Q(1,'«صوتُ الحقِّ يعلو» (الحق):',['مضاف إليه مجرور','مبتدأ','فاعل','خبر'],0,['صحيح.','المبتدأ صوت.','الفاعل مستتر.','الخبر جملة يعلو.'],''),
Q(1,'المضاف إليه حكمه دائمًا:',['الجر','الرفع','النصب','الجزم'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(1,'يحذف من المضاف:',['التنوين','أل فقط','الفاء','الواو'],0,['صحيح.','لا حذف أل بل لا تجتمع.','لا.','لا.'],''),
Q(2,'«قرأتُ كتابَ الأدب» الإضافة أفادت:',['التعريف','التخصيص','النفي','الشرط'],0,['صحيح: المضاف إليه معرفة.','للنكرة.','لا.','لا.'],''),
Q(2,'«قرأتُ كتابَ أدبٍ» الإضافة أفادت:',['التخصيص','التعريف','التوكيد','الاستفهام'],0,['صحيح: المضاف إليه نكرة.','للمعرفة.','لا.','لا.'],''),
Q(2,'«أساسا الحكم» حذفت للإضافة:',['نون المثنى','التنوين','نون الوقاية','نون التوكيد'],0,['صحيح.','المثنى بلا تنوين.','لا.','لا.'],''),
Q(3,'«دافعو ضريبة الوطن» الواو في دافعو:',['علامة رفع وليست ضميرًا','ضمير جماعة','واو عطف','واو قسم'],0,['صحيح: جمع مذكر سالم.','لا ألف بعدها.','لا عطف.','لا قسم.'],''),
Q(3,'«عند الفدائيِّ قوة العزيمة» (قوة) التنوين حذف لأنها:',['مضاف','مضاف إليه','حال','فاعل'],0,['صحيح.','العزيمة مضاف إليه.','ليست حالًا.','ليست فاعلًا.'],'')]});
SUBJ_AR.units.push({id:'a8',t:'الوحدة الثامنة: التوابع',outcomes:'النعت والعطف والتوكيد والبدل.',lessons:[
{t:'النعت الحقيقي',
long:['التوابع: كلمات تتبع ما قبلها في الإعراب فترفع برفعه وتنصب بنصبه وتجر بجره وتجزم بجزمه، وهي: النعت، العطف، التوكيد، البدل.','<b>النعت</b> نوعان: حقيقي وسببي.','<b>النعت الحقيقي:</b> تابع يذكر لبيان صفة في متبوعه، وأنواعه ثلاثة: (أ) <b>مفرد</b> (ما ليس جملة ولا شبه جملة) ويتبع ما قبله في: (1) الإعراب (الرفع أو النصب أو الجر): الرجلُ الصالحُ محترمٌ، إن الرجالَ الصالحين محترمون، نعتز بالأمهاتِ الصالحاتِ. (2) العدد (الإفراد أو التثنية أو الجمع) إلا إذا كان المنعوت جمعًا لغير العاقل فيجوز نعته بالمؤنث المفرد أو بالجمع بالألف والتاء المزيدتين: في القاهرة مساجدُ واسعةٌ أو واسعات. (3) النوع (التذكير أو التأنيث). (4) التعيين (التعريف أو التنكير).','(ب) <b>جملة اسمية أو فعلية:</b> يشترط في هذه الجملة أن تشتمل على ضمير يعود على المنعوت ويطابقه نوعًا وعددًا، ويسمى الرابط: نال الجائزةَ عالمٌ عقليتُه منظمة (الهاء تعود على العالم). وباحثتان تتقنان عملَهما (الألف تعود على الباحثتين). ويشترط أن يكون المنعوت نكرة، لأن الجمل بعد المعارف أحوال وبعد النكرات صفات.','(ج) <b>شبه جملة (ظرف أو جار ومجرور):</b> ويشترط أن يكون المنعوت نكرة ولا يشترط فيه رابط: يشدو طائرٌ فوقَ الغصن، وضعتُ نقودًا في البريد.'],
sum:['التوابع أربعة: النعت والعطف والتوكيد والبدل.','النعت الحقيقي مفرد أو جملة أو شبه جملة.','النعت المفرد يتبع منعوته في الإعراب والعدد والنوع والتعيين.','الجملة وشبه الجملة لا تنعت إلا نكرة، وجملة النعت تحتاج رابطًا.'],
qb:[
Q(1,'التوابع هي:',['النعت والعطف والتوكيد والبدل','الفاعل والمفعول','المبتدأ والخبر','الحال والتمييز'],0,['صحيح.','ليست توابع.','ليست توابع.','منصوبات.'],''),
Q(1,'«الرجلُ الصالحُ محترم» (الصالح):',['نعت مرفوع','حال','خبر','فاعل'],0,['صحيح.','المنعوت معرفة.','الخبر محترم.','لا فعل.'],''),
Q(1,'«يشدو طائرٌ فوقَ الغصن» النعت:',['شبه جملة ظرف','جملة فعلية','مفرد','جملة اسمية'],0,['صحيح.','ليس فيه فعل.','ليس كلمة مفردة.','لا مبتدأ.'],''),
Q(2,'الجملة تكون نعتًا إذا كان المنعوت:',['نكرة','معرفة','ضميرًا','علمًا'],0,['صحيح.','بعدها حال.','لا.','لا.'],''),
Q(2,'«نال الجائزةَ عالمٌ عقليتُه منظمة» الرابط:',['الهاء','الواو','نال','لا رابط'],0,['صحيح.','لا واو.','فعل.','لا بد من رابط.'],''),
Q(2,'جمع غير العاقل يجوز نعته بـ:',['المؤنث المفرد أو جمع المؤنث السالم','المذكر السالم','المثنى فقط','لا نعت'],0,['صحيح: مساجد واسعة أو واسعات.','للعاقل.','لا.','يجوز.'],''),
Q(3,'«وباحثتان تتقنان عملَهما» جملة تتقنان:',['نعت جملة فعلية رابطها الألف','حال','خبر','فاعل'],0,['صحيح: الألف تعود على الباحثتين.','المنعوت نكرة.','لا.','لا.'],''),
Q(3,'النعت المفرد يتبع منعوته في:',['الإعراب والعدد والنوع والتعيين','الإعراب فقط','العدد فقط','لا يتبع'],0,['صحيح.','أكثر.','أكثر.','يتبع.'],'')]}
]});
})();


;
/* ===== ar28.js ===== */
(function(){const Q=BQ; const U=SUBJ_AR.units.find(u=>u.id==='a8')||SUBJ_AR.units[7]; U.lessons.push(
{t:'النعت السببي وتعدد النعت',
long:['<b>النعت السببي:</b> تابع يبين صفة في شيء مرتبط بالمنعوت. فالقوية نعت سببي للرجل: الرجلُ القويةُ عزيمتُه مهيب. قد بينت صفة في العزيمة، وهي مرتبطة بالمنعوت بضمير يطابقه، ولهذا سمي سببيًّا. وكذلك الأمهات الصالح أبناؤهن مقدَّرات.','<b>أحكامه:</b> يتبع النعت السببي ما قبله في الإعراب (الرفع أو النصب أو الجر) وفي التعريف أو التنكير، ويتبع ما بعده في التذكير أو التأنيث، وهو ملازم للإفراد. ويعرب ما بعد النعت السببي مرفوعًا، فاعلًا أو نائب فاعل: إن في مدرستنا أساتذةً معروفًا علمُهم.','<b>تعدد النعت:</b> يجوز تعدد النعت لمنعوت واحد سواء أكان حقيقيًّا نحو: يقدّر المجتمع صانعًا ماهرًا عملُه متقن، ويحترم كل تاجر مخلص يراقب ربه، أم كان سببيًّا مثل: زارني عالمٌ كريمةٌ أخلاقُه ذكيٌّ فؤاده.'],
sum:['النعت السببي يبين صفة في شيء مرتبط بالمنعوت.','يتبع منعوته في الإعراب والتعريف، ويتبع ما بعده في النوع، ويلزم الإفراد.','ما بعد النعت السببي فاعل أو نائب فاعل مرفوع.'],
qb:[
Q(1,'النعت السببي يبين صفة في:',['شيء مرتبط بالمنعوت','المنعوت نفسه','الفعل','الحرف'],0,['صحيح.','للحقيقي.','لا.','لا.'],''),
Q(1,'«الرجلُ القويةُ عزيمتُه مهيب» (القوية):',['نعت سببي','نعت حقيقي','حال','خبر'],0,['صحيح: الصفة للعزيمة.','الصفة ليست للرجل نفسه.','المنعوت معرفة.','الخبر مهيب.'],''),
Q(1,'النعت السببي يلزم:',['الإفراد','التثنية','الجمع','التذكير فقط'],0,['صحيح.','لا.','لا.','يتبع ما بعده.'],''),
Q(2,'يتبع النعت السببي في التذكير والتأنيث:',['ما بعده','منعوته','الفعل','لا يتبع'],0,['صحيح: القوية لتأنيث عزيمة.','للحقيقي.','لا.','يتبع.'],''),
Q(2,'ما بعد النعت السببي يعرب:',['فاعلًا أو نائب فاعل','مفعولًا به','حالًا','خبرًا'],0,['صحيح: مرفوع.','لا.','لا.','لا.'],''),
Q(2,'«أساتذةً معروفًا علمُهم» (معروفًا):',['نعت سببي منصوب','حال','خبر','مفعول به'],0,['صحيح: أساتذة منصوب.','المنعوت نكرة.','لا خبر.','لا.'],''),
Q(3,'«زارني عالمٌ كريمةٌ أخلاقُه ذكيٌّ فؤادُه» النعتان:',['سببيان متعددان','حقيقيان','حالان','خبران'],0,['صحيح.','لا ضمير يعود على العالم إلا بالإضافة.','المنعوت نكرة.','لا.'],''),
Q(3,'الفرق بين النعتين الحقيقي والسببي:',['الحقيقي لبيان صفة المنعوت نفسه والسببي لما يتعلق به','لا فرق','السببي أعم','الحقيقي فعل'],0,['صحيح.','بينهما فرق.','لا.','لا.'],'')]},
{t:'العطف وحروفه',
long:['<b>العطف:</b> تابع يتوسط بينه وبين متبوعه أحد حروف العطف. حروف العطف:','(1) <b>الواو:</b> تفيد مجرد الجمع بين المعطوف والمعطوف عليه في حكم واحد دون نظر إلى ترتيب أو تعقيب: حضر المديرُ والمدرسون.','(2) <b>الفاء:</b> تفيد الترتيب بينهما مع التعقيب، أي أن المعطوف يلي المعطوف عليه مباشرة: دخل الرئيسُ فالوزراءُ.','(3) <b>ثم:</b> تفيد الترتيب مع التراخي، أي أن بينهما فترة زمنية: نزرعُ القمحَ ثم نحصده.','(4) <b>لا:</b> تعطف على مثبت، وتفيد إثبات الحكم للمعطوف عليه ونفيه عن المعطوف: جيشُنا قويٌّ لا ضعيف.','(5) <b>أو:</b> تفيد التخيير أو الشك: اركب القطارَ أو السيارةَ.','(6) <b>لكن:</b> تفيد الاستدراك، وهو أن يثبت المتكلم حكمًا لما قبل الأداة (لكن) ثم يستدرك فيثبت نقيضه لما بعدها، ولا بد أن يسبقها نفي أو نهي: لا تصاحب الأشرارَ لكنِ الأبرارَ، ما حضر محمدٌ لكن طارقٌ.','(7) <b>بل:</b> تفيد الإضراب (العدول عن الحكم المتقدم عليها وإثباته لما بعدها) إذا سبقها خبر مثبت أو أمر: كُنْ عادلًا بل رحيمًا. وقد تفيد الاستدراك إذا سبقها نفي: ما أمنتُ بأحلام اليقظة بل بالواقع.','(8) <b>حتى:</b> تفيد الغاية أو زيادة أو نقصان: وصل السياحُ حتى الأخيرُ.','(9) <b>أم:</b> تأتي بعد همزة الاستفهام لتعيين أحد الشيئين، أو بعد همزة التسوية: أمحمدٌ مسافرٌ أم أشرفُ؟ وتسمى (أم) المتصلة. وإذا لم تسبق بهمزة ولا بـ(أي) فلا تكون عاطفة وتسمى (أم) المنقطعة.','المعطوف يتبع المعطوف عليه في أحوال الإعراب (الرفع أو النصب أو الجر).','<b>ملحوظتان:</b> (1) المشاركة في حالة الإعراب لا تعني المشاركة في علامته: تحترم الآباءَ والأمهاتِ، فالآباء منصوبة بالفتحة والأمهات منصوبة بالكسرة، وقد يختلفان إفرادًا وتثنية وجمعًا وتذكيرًا وتأنيثًا. (2) كما يعطف الاسم على الاسم يعطف الفعل على الفعل: يقرأ ويكتب أخي، وتعطف الجملة على الجملة: يزرع الفلاح القمح ثم يحصده.'],
sum:['الواو للجمع، الفاء للترتيب والتعقيب، ثم للترتيب والتراخي.','لا للنفي، أو للتخيير والشك، لكن للاستدراك، بل للإضراب، حتى للغاية، أم للتعيين.','المعطوف يتبع المعطوف عليه في الإعراب لا في العلامة.'],
qb:[
Q(1,'الواو تفيد:',['مجرد الجمع','الترتيب والتعقيب','التراخي','النفي'],0,['صحيح.','للفاء.','لثم.','للا.'],''),
Q(1,'الفاء تفيد:',['الترتيب مع التعقيب','التراخي','الشك','الغاية'],0,['صحيح.','لثم.','لأو.','لحتى.'],''),
Q(1,'ثم تفيد:',['الترتيب مع التراخي','التعقيب','التخيير','الإضراب'],0,['صحيح.','للفاء.','لأو.','لبل.'],''),
Q(2,'«جيشنا قويٌّ لا ضعيف» (لا):',['حرف عطف للنفي','نافية','ناهية','زائدة'],0,['صحيح.','تعطف على مثبت.','لا نهي.','ليست زائدة.'],''),
Q(2,'«اركب القطارَ أو السيارةَ» (أو):',['تخيير','استدراك','إضراب','نفي'],0,['صحيح.','للكن.','لبل.','للا.'],''),
Q(2,'«كن عادلًا بل رحيمًا» (بل):',['إضراب','تخيير','نفي','غاية'],0,['صحيح.','لأو.','للا.','لحتى.'],''),
Q(3,'«ما حضر محمدٌ لكن طارقٌ» (لكن):',['استدراك بعد نفي','إضراب','ترتيب','جمع'],0,['صحيح.','لبل بعد مثبت.','للفاء.','للواو.'],''),
Q(3,'«أمحمدٌ مسافرٌ أم أشرفُ؟» (أم):',['متصلة لتعيين أحد الشيئين','منقطعة','نافية','شرطية'],0,['صحيح: سبقت بهمزة.','المنقطعة لا تسبق بها.','لا.','لا.'],'')]}
);})();


;
/* ===== ar29.js ===== */
(function(){const Q=BQ; const U=SUBJ_AR.units.find(u=>u.id==='a8')||SUBJ_AR.units[7]; U.lessons.push(
{t:'العطف على الضمير',
long:['<b>ضمير الرفع المنفصل</b> يعطف عليه بلا شرط: أنا وأنتَ متفاهمان، نحن والعمالُ متعاونون. وإن كان ضمير الرفع متصلًا أو مستترًا يعطف عليه بشرط أن يُفصل بين المعطوف والمعطوف عليه بضمير منفصل أو بأيّ فاصل: قرأتُ أنا ومحمدٌ القصة، قرأتُ القصةَ ومحمدٌ (فصل بين التاء والمعطوف بالمفعول)، أكرمْ أنتَ وأخوك الضيفَ.','<b>الضمير المنصوب:</b> يعطف عليه بلا شرط سواء أكان منفصلًا أم متصلًا: ما كافأتِ الدولةُ إلا إيّاك وأخاك، احترمتك وخالدًا.','<b>الضمير المجرور:</b> يعطف عليه بلا شرط ولكن الأفضل إعادة حرف الجر مع المعطوف فنقول: سلمتُ عليك وعلى الرئيس.'],
sum:['ضمير الرفع المنفصل يعطف عليه بلا شرط.','ضمير الرفع المتصل أو المستتر يعطف عليه بشرط الفصل بضمير منفصل أو فاصل آخر.','المنصوب بلا شرط، والمجرور بلا شرط والأفضل إعادة الجار.'],
qb:[
Q(1,'العطف على ضمير الرفع المنفصل:',['بلا شرط','بشرط الفصل','ممنوع','بشرط الجر'],0,['صحيح: أنا وأنت.','للمتصل.','جائز.','لا.'],''),
Q(1,'«أنا وأنتَ متفاهمان» المعطوف عليه:',['ضمير رفع منفصل','متصل','مستتر','مجرور'],0,['صحيح.','أنا منفصل.','ليس مستترًا.','ليس مجرورًا.'],''),
Q(1,'الأفضل في العطف على الضمير المجرور:',['إعادة حرف الجر','حذف الجار','الفصل','النصب'],0,['صحيح.','لا.','للمتصل.','لا.'],''),
Q(2,'«قرأتُ أنا ومحمدٌ القصة» الفصل بـ:',['ضمير منفصل','المفعول','الفعل','لا فصل'],0,['صحيح: أنا.','في المثال التالي.','لا.','يوجد.'],''),
Q(2,'«قرأتُ القصةَ ومحمدٌ» فصل بين التاء والمعطوف بـ:',['المفعول به','ضمير','حرف','لا فصل'],0,['صحيح.','لا ضمير.','لا.','يوجد فاصل.'],''),
Q(2,'العطف على ضمير النصب المتصل:',['بلا شرط','بشرط الفصل','ممنوع','بشرط إعادة الجار'],0,['صحيح: احترمتك وخالدًا.','للرفع المتصل.','جائز.','للمجرور.'],''),
Q(3,'ضمير الرفع المتصل مثل التاء يعطف عليه بشرط:',['الفصل','الحذف','التنوين','الجر'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(3,'«سلمتُ عليك وعلى الرئيس» أفاد:',['الأفضل إعادة الجار','الواجب','الممنوع','لا شيء'],0,['صحيح.','ليس واجبًا.','ليس ممنوعًا.','أفاد.'],'')]},
{t:'التوكيد اللفظي والمعنوي',
long:['<b>التوكيد:</b> تابع يذكر في الكلام لمنع توهم معنى قد يرد على ذهن القارئ أو السامع أنه غير الحقيقة، وهو نوعان: لفظي ومعنوي.','<b>التوكيد اللفظي:</b> يكون بتكرار لفظ المؤكد: اسمًا أو فعلًا أو حرفًا أو جملة. الاسم: جاء الرئيسُ الرئيسُ. الفعل: يرتفع يرتفع شأنُ الوطن في ظل الحرية. الجملة: النصرُ لنا، النصرُ لنا. وجاء النصرُ جاء النصرُ.','<b>التوكيد المعنوي:</b> له ألفاظ مخصوصة توافق المؤكَّد في المعنى وتخالفه في اللفظ، وهي: نفس، عين، كلا، كلتا، كل، جميع.','(1) <b>النفس والعين</b> لتوكيد المفرد: زارني الرئيسُ نفسُه أو عينُه. ويجوز أن يؤكد بهما المثنى أو الجمع، وفي هذه الحالة تجمعان على أفعُل ويلحقهما مع التثنية ضمير المثنى ومع الجمع ضمير يطابق الجمع: نال الجنديان أنفسُهما أو أعينُهما وسامَ البطولة، كرّمت الدولةُ المشرفات أنفسَهنّ أو أعينَهنّ.','(2) <b>كلا وكلتا:</b> كلا يؤكد بها المثنى المذكر، وكلتا المثنى المؤنث: أخذ المتفوقان كلاهما الجائزة، وتبرعت المتفوقتان كلتاهما بالجائزة.','(3) <b>كل وجميع:</b> ويؤكد بهما الجمع والمفرد الذي له أجزاء: جيش، مدينة. يقفُ المصريون جميعُهم صفًّا واحدًا، رجع الجيشُ كلُّه منتصرًا، فخرجت المدينةُ جميعُها مهنِّئة.','<b>ملاحظات:</b> (1) هذه الألفاظ الستة لا تعرب توكيدًا معنويًّا إلا بشرطين: (أ) أن تكون متصلة بضمير يعود على المؤكَّد ويطابقه نوعًا وعددًا، وهذا الضمير مبني في محل جر بالإضافة. (ب) أن يمكن حذفها من الكلام ويبقى الكلام له معنى. فإذا لم تكن متصلة بضمير مثل: إن نفسَ محمدٍ هادئة، فنفس هنا ليست متصلة بضمير، ولا يمكن حذفها، لذلك لا تعرب هنا توكيدًا وإنما بحسب موقعها (اسم إن). ومثله: الإنسان يحمي نفسَه من الخطر، فنفس هنا تعرب مفعولًا به منصوبًا بالفتحة.','(2) إذا أضيفت (كلا وكلتا) إلى الضمير أعربتا إعراب المثنى بالألف رفعًا وبالياء نصبًا وجرًّا، وإذا أضيفتا إلى الاسم الظاهر أعربتا بحركات مقدرة على الألف: كلا الفائزين مكرَّمان، فكلا مبتدأ مرفوع.','(3) كثيرًا ما يستعمل لفظ (أجمع) بعد كلٍّ لتقوية التوكيد للمفرد: جاء الجيش كله أجمع، وللمفردة (جمعاء)، وللجمع المذكر (أجمعين)، ولجمع المؤنث (جُمَع): جاءت النساء كلُّهن جُمَع.','<b>توكيد الضمير:</b> الضمير المنفصل إما يكون للرفع والنصب فقط. ضمائر الرفع المنفصلة: أنا، نحن، أنت، أنتما، أنتم، أنتن، هو، هما، هم، هي، هن. وليس للنصب إلا ضمير واحد هو (إيّا) ويستعمل بحسب ما يدل عليه إفرادًا وتثنية وجمعًا وتذكيرًا وتأنيثًا: إيايَ أكرمتَ وإياكَ احترمتُ.'],
sum:['التوكيد اللفظي بتكرار اللفظ، والمعنوي بنفس وعين وكلا وكلتا وكل وجميع.','شرط التوكيد المعنوي: الاتصال بضمير يطابق المؤكد، وإمكان الحذف.','كلا وكلتا تعربان بالألف مع الضمير، وبحركات مقدرة مع الاسم الظاهر.'],
qb:[
Q(1,'التوكيد اللفظي يكون بـ:',['تكرار لفظ المؤكد','ألفاظ مخصوصة','الجار','الحال'],0,['صحيح.','للمعنوي.','لا.','لا.'],''),
Q(1,'«جاء الرئيسُ الرئيسُ» التوكيد:',['لفظي','معنوي','بدل','عطف'],0,['صحيح.','لا لفظ مخصوص.','لا.','لا.'],''),
Q(1,'من ألفاظ التوكيد المعنوي:',['كلا','يا','لا','هل'],0,['صحيح.','حرف نداء.','حرف.','حرف.'],''),
Q(2,'«زارني الرئيسُ نفسُه» (نفسه):',['توكيد معنوي','فاعل','مفعول','حال'],0,['صحيح: متصل بضمير يعود على الرئيس.','الفاعل الرئيس.','ليس مفعولًا.','ليس حالًا.'],''),
Q(2,'«أخذ المتفوقان كلاهما الجائزة» (كلاهما):',['توكيد معنوي مرفوع بالألف','فاعل','حال','خبر'],0,['صحيح.','الفاعل المتفوقان.','ليس حالًا.','ليس خبرًا.'],''),
Q(2,'«إن نفسَ محمدٍ هادئة» (نفس):',['اسم إن وليس توكيدًا','توكيد','حال','فاعل'],0,['صحيح: غير متصلة بضمير.','يشترط الاتصال بضمير.','لا.','لا.'],''),
Q(3,'«الإنسان يحمي نفسَه من الخطر» (نفسه):',['مفعول به','توكيد','فاعل','نعت'],0,['صحيح: لا يمكن حذفها دون تغيير المعنى.','لا يصح الحذف.','الفاعل مستتر.','ليس نعتًا.'],''),
Q(3,'«جاءت النساءُ كلُّهنّ جُمَع» (جمع):',['توكيد لجمع المؤنث','للمذكر','للمفرد','حال'],0,['صحيح.','للمذكر أجمعين.','للمفرد أجمع.','ليس حالًا.'],'')]}
);})();


;
/* ===== ar30.js ===== */
(function(){const Q=BQ; const U=SUBJ_AR.units.find(u=>u.id==='a8')||SUBJ_AR.units[7]; U.lessons.push(
{t:'توكيد الضمير',
long:['الضمير المستتر لا يكون إلا للرفع فقط.','<b>توكيد الضمير توكيدًا لفظيًّا:</b> (1) الضمير المنفصل للرفع أو النصب يؤكَّد بتكراره: أنتَ أنتَ الكريمُ، هنّ هنّ المحترمات، إياكم إياكم أكرمنا. (2) الضمير المستتر يؤكد بضمير مثله: العالمُ قدّم هو أبحاثه، فهو ضمير مؤكِّد للفاعل المستتر؛ أقومُ أنا بالتجربة، نسهر نحن لاستكمال التجربة. (3) الضمير المتصل سواء أكان للرفع أم للنصب أم للجر يؤكد بضمير رفع منفصل مناسب للضمير: كافحنا نحن الظلم، أكرمتكم أنتم، سلّمتُ عليك أنت، أعطيتكنّ أنتنّ المكافأة.','<b>توكيد الضمير توكيدًا معنويًّا:</b> (1) الضمائر المنفصلة للرفع والنصب تؤكد بما يناسبها من ألفاظ التوكيد دون شرط: أنتَ نفسُك كريم، إياكنّ كلكنّ أكرمتُ. (2) ضمائر الرفع المتصلة والمستترة حين توكيدها بالنفس والعين لا بد أن تؤكد أولًا توكيدًا لفظيًّا بضمير رفع منفصل ثم يؤكد معنويًّا: قوموا أنتم أنفسكم أو أعينكم، أسمعُ أنا نفسي النصيحةَ. أما إذا أكد بغير النفس والعين فيجوز أن يؤكد من غير التوكيد اللفظي: قوموا كلكم أو أعينكم. (3) بقية الضمائر سواء أكانت للنصب أو الجر تؤكد دون حاجة إلى توكيدها بضمير رفع منفصل: أكرمتُك نفسَك، أكرمتكم كلَّكم، نعتمد عليكم جميعكم.'],
sum:['الضمير المستتر للرفع فقط ويؤكد بضمير منفصل مثله.','الضمير المتصل يؤكد لفظيًّا بضمير رفع منفصل مناسب.','ضمير الرفع المتصل أو المستتر يؤكد أولًا بمنفصل ثم بالنفس والعين.'],
qb:[
Q(1,'الضمير المستتر يكون:',['للرفع فقط','للنصب','للجر','للجزم'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(1,'«أقومُ أنا بالتجربة» (أنا):',['ضمير منفصل توكيد للفاعل المستتر','فاعل','مبتدأ','خبر'],0,['صحيح.','الفاعل مستتر.','لا مبتدأ.','لا خبر.'],''),
Q(1,'«أنتَ أنتَ الكريم» توكيد:',['لفظي','معنوي','بدل','عطف'],0,['صحيح: تكرار.','لا لفظ مخصوص.','لا.','لا.'],''),
Q(2,'«كافحنا نحن الظلم» (نحن):',['توكيد للضمير المتصل بضمير رفع منفصل','فاعل','مبتدأ','مفعول'],0,['صحيح.','الفاعل نا.','لا.','لا.'],''),
Q(2,'«قوموا أنتم أنفسكم» أنتم:',['توكيد لفظي قبل النفس','حال','خبر','نعت'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(2,'«أكرمتُك نفسَك» لا نحتاج:',['إلى ضمير رفع منفصل قبل النفس','إلى الضمير','إلى الفعل','إلى الفاعل'],0,['صحيح: ضمير منصوب.','فيه الضمير.','لا.','لا.'],''),
Q(3,'«أنتَ نفسُك كريم» (نفسك):',['توكيد معنوي لضمير منفصل','فاعل','خبر','حال'],0,['صحيح: دون شرط.','الفاعل مستتر.','الخبر كريم.','ليست حالًا.'],''),
Q(3,'«إياكنّ كلكنّ أكرمتُ» (كلكن):',['توكيد معنوي','مفعول به','حال','مبتدأ'],0,['صحيح.','المفعول إياكن.','ليست حالًا.','لا مبتدأ.'],'')]},
{t:'البدل وأنواعه',
long:['<b>البدل:</b> تابع يذكر بعد اسم قبله غير مقصود لذاته يسمى المبدل منه، ويصح أن يحل محله، ويتبعه في إعرابه رفعًا ونصبًا وجرًّا.','<b>أنواع البدل:</b>','(أ) <b>بدل مطابق:</b> يتطابق البدل والمبدل منه ويتساويان في الدلالة: تولى الخلافةَ الفاروقُ عمرُ، عمر بعد الصديقِ أبي بكر.','(ب) <b>بدل بعض من كل:</b> ما كان جزءًا من المبدل منه، ولا بد فيه من ضمير يعود على المبدل منه ويطابقه: قرأتُ الكتابَ معظمَه، والقصةَ ثلثَها.','(ج) <b>بدل اشتمال:</b> ما يكون البدل منه مشتملًا عليه وليس جزءًا من أجزائه، ولا بد فيه من ضمير يعود على المبدل منه ويطابقه: أعجبني الكتابُ فكرتُه، والقصةُ أسلوبُها.','<b>ملاحظة:</b> إذا وقع بعد اسم الإشارة اسم مقترن بأل مثل: هذا الرجلُ مجتهد، وهؤلاء الرجالُ مجتهدون، فإن الاسم المقترن بأل يعرب بدل كل إلا إذا كان اسم الإشارة منادى فالمحلى بأل يعرب صفة.'],
sum:['البدل تابع غير مقصود لذاته يحل محل المبدل منه.','بدل مطابق، وبعض من كل، واشتمال.','بعض من كل واشتمال يحتاجان ضميرًا يعود على المبدل منه.'],
qb:[
Q(1,'«عمر» في «تولى الخلافةَ الفاروقُ عمرُ»:',['بدل مطابق','بدل بعض','بدل اشتمال','نعت'],0,['صحيح.','ليس جزءًا.','لا اشتمال.','لا.'],''),
Q(1,'البدل يتبع المبدل منه في:',['الإعراب','لا يتبعه','الفعل','الحرف'],0,['صحيح.','يتبعه.','لا.','لا.'],''),
Q(1,'«قرأتُ الكتابَ معظمَه» (معظم):',['بدل بعض من كل','مطابق','اشتمال','حال'],0,['صحيح.','ليس تطابقًا.','ليس صفة له.','ليست حالًا.'],''),
Q(2,'«أعجبني الكتابُ فكرتُه» (فكرة):',['بدل اشتمال','بدل بعض','مطابق','نعت'],0,['صحيح.','الفكرة ليست جزءًا.','ليست مطابقة.','ليست صفة.'],''),
Q(2,'بدل البعض والاشتمال لا بد فيهما من:',['ضمير يعود على المبدل منه','فعل','حرف جر','تنوين'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(2,'«والقصةَ ثلثَها» الهاء:',['تعود على المبدل منه','فاعل','حرف','مفعول'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(3,'«هذا الرجلُ مجتهد» (الرجل):',['بدل كل','صفة','خبر','حال'],0,['صحيح: بعد اسم إشارة غير منادى.','يعرب صفة إذا كان اسم الإشارة منادى.','الخبر مجتهد.','لا.'],''),
Q(3,'«يا هذا الرجلُ» (الرجل):',['صفة','بدل','خبر','فاعل'],0,['صحيح: اسم الإشارة منادى.','لا.','لا.','لا.'],'')]}
);})();


;
/* ===== ar31.js ===== */
(function(){const Q=BQ;
SUBJ_AR.units.push({id:'a9',t:'الوحدة التاسعة: الأساليب',outcomes:'أسلوب الشرط وأدواته وجوابه.',lessons:[
{t:'أسلوب الشرط وأدواته',
long:['<b>يتكون أسلوب الشرط من ثلاثة أجزاء:</b> (أ) أداة الشرط، وتربط بين جملتين: الأولى شرط للثانية. (ب) فعل الشرط. (ج) جواب الشرط.','<b>أدوات الشرط نوعان:</b> (أ) <b>جازمة</b> تجزم فعلين الشرط وجوابه، وهي: إنْ، مَنْ، ما، مهما، متى، أيّان، أين، أينما، أنّى، حيثما، أيّ. (ب) <b>غير جازمة</b>، وهي: لو، لولا، إذا، لمّا.','<b>أمثلة الجازمة:</b> إنْ تجتهدْ تنجحْ (إن حرف يربط الجواب بالشرط). مَنْ يخلصْ في عمله يتقدمْ (من للعاقل). ما تقرأْ ينفعْك (ما لغير العاقل). مهما تعملْ من خير تجدْ ثوابَه (مهما لغير العاقل). متى تسافرْ تزدْ معرفة (للزمان). أيّان يحضرْ الزائر أكرمْه (للزمان). أين تذهبْ تجدْ أصدقاء (للمكان). أينما تزرعْ في الصحراء تثمرْ خيرًا (للمكان). أنّى تكثرْ المدارسُ ينتشرْ التعليم (للمكان). حيثما تتنزهْ على الشاطئ تسعدْ (للمكان). أيَّ طالبةٍ تُخلصْ في عملها تنفعْ بلادها (أي تصلح للعاقل وغيره وللزمان والمكان والحال بحسب ما تضاف إليه).','<b>ملاحظات:</b> هذه الأدوات كلها أسماء ماعدا (إنْ) فهي حرف. لا يشترط أن يكون فعل الشرط وجوابه مضارعين، بل قد يكون أحدهما ماضيًا والآخر مضارعًا أو كلاهما ماضيين. فإن كانا مضارعين جزما، وإن كان أحدهما ماضيًا والآخر مضارعًا جزم المضارع وبقي الماضي مبنيًّا في محل جزم، مثل: إن تجتهدْ نجحتَ، وإن كانا ماضيين بنيا في محل جزم: إن اجتهدتَ نجحتَ.','<b>أمثلة غير الجازمة:</b> (1) إذا ظفرت الشعوبُ بحقوقها ساد السلام (إذا ظرف للزمان المستقبل). (2) لوْ زرتَني لأكرمتُك (لو حرف يفيد امتناع الجواب لامتناع الشرط، وجوابها إن كان ماضيًا مثبتًا كثر اقترانه باللام، وإن كان منفيًّا فالأرجح أن يتجرد منها: لو اجتهدتَ ما تأخرتَ). (3) لولا العلمُ لتخلّف العالَم (لولا حرف يفيد امتناع الجواب لوجود الشرط، ويأتي بعدها اسم مرفوع يعرب مبتدأ خبره محذوف وجوبًا إذا كان كونًا عامًّا، وجوابها يكثر اقترانه باللام إن كان ماضيًا مثبتًا). (4) كلما أضاء لهم مشوا فيه (كلما ظرف يفيد تكرار وقوع الجواب بتكرار وقوع الشرط ولا يليها إلا الماضي). (5) لمّا ظهر الإسلام أضاء الدنيا (لما ظرف بمعنى حين ويليها الماضي في الشرط والجواب).'],
sum:['أجزاء الشرط: الأداة وفعل الشرط وجوابه.','الجازمة: إن ومن وما ومهما ومتى وأيان وأين وأينما وأنى وحيثما وأي. غير الجازمة: لو ولولا وإذا ولما.','إن حرف والباقي أسماء.','لو لامتناع الجواب لامتناع الشرط، ولولا لامتناع الجواب لوجود الشرط.'],
qb:[
Q(1,'أجزاء أسلوب الشرط:',['أداة وفعل شرط وجواب','فاعل ومفعول','مبتدأ وخبر','حال وتمييز'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(1,'أداة شرط جازمة:',['مهما','لو','إذا','لولا'],0,['صحيح.','غير جازمة.','غير جازمة.','غير جازمة.'],''),
Q(1,'الأداة الوحيدة الحرف من الجازمة:',['إنْ','من','ما','متى'],0,['صحيح.','اسم.','اسم.','اسم.'],''),
Q(2,'«مَنْ يخلصْ في عمله يتقدمْ» (من):',['اسم شرط جازم للعاقل','للزمان','للمكان','حرف'],0,['صحيح.','لمتى.','لأين.','اسم.'],''),
Q(2,'«أينما تزرعْ تثمرْ» (أينما):',['اسم شرط للمكان','للزمان','للعاقل','حرف'],0,['صحيح.','لمتى.','لمن.','اسم.'],''),
Q(2,'«إن اجتهدتَ نجحتَ» الفعلان:',['مبنيان في محل جزم','معربان','مجزومان بالسكون','منصوبان'],0,['صحيح: ماضيان.','الماضي مبني.','لا يجزم لفظًا.','لا.'],''),
Q(3,'«لولا العلمُ لتخلّف العالم» (لولا):',['حرف امتناع لوجود','حرف شرط جازم','اسم','ظرف'],0,['صحيح.','غير جازمة.','حرف.','حرف.'],''),
Q(3,'«كلما أضاء لهم مشوا» (كلما):',['ظرف يفيد تكرار الجواب بتكرار الشرط','حرف امتناع','أداة جازمة','حرف جر'],0,['صحيح.','للو.','غير جازمة.','ليست جرًا.'],'')]},
{t:'اقتران جواب الشرط بالفاء ونماذج الإعراب',
long:['الأصل أن يكون جواب الشرط غير مقترن بالفاء، إلا أنه يجب اقترانه بالفاء (سواء أكانت أداة الشرط جازمة أم غير جازمة) في الأحوال الآتية:','(1) إذا كان جواب الشرط جملة اسمية مثبتة أو منفية: من تجتهدْ فهي ناجحة. إذا أخلصتَ فلا عقاب لك.','(2) إذا كان جواب الشرط جملة طلبية (فيها أمر أو نهي أو استفهام): إن ترد النجاحَ فاجتهدْ. إذا طلبتَ التفوق فلا تهملْ. مَنْ يُحسنْ إليك فهل تهينُه؟','(3) إذا كان جواب الشرط جملة فعلية فعلها جامد أي لا يتصرف: (نعم، بئس، ليس، عسى): مهما تقدمْ من خير فليس ضائعًا. من يحافظ على البيئة فنعم العمل.','(4) إذا كان جواب الشرط جملة مسبوقة بـ (لن، أو ما، أو قد، أو السين، أو سوف): إن تقدم الخيرَ فلن يضيع، من يُحسنْ إلى الناس فما يكرهه أحد، من حافظ على النظافة فقد أحسنَ، من يتمسكْ بالاستعمار بالأرض فسيُطرد منها.','<b>ملحوظة:</b> جملة جواب الشرط المقترنة بالفاء تكون في محل جزم إن كانت أداة الشرط جازمة، أما فعلها إن كان مضارعًا فيعرب حسب موقعه في الكلام.','<b>نماذج الإعراب:</b> مَنْ يَهُنْ يسهُلِ الهوانُ عليه: من اسم شرط جازم يجزم فعلين الشرط وجوابه. يهنْ فعل مضارع مجزوم لأنه فعل الشرط وعلامة جزمه السكون والفاعل ضمير مستتر. يسهلِ جواب الشرط فعل مضارع مجزوم وعلامة جزمه السكون وحرك آخره بالكسرة للتخلص من التقاء الساكنين. الهوانُ فاعل مرفوع.','إنْ تُتقنِ الصناعةَ فسوف يُقبلْ عليها الناس: إن حرف شرط يجزم فعلين مضارعين مبني على السكون. تتقنِ فعل مضارع مجزوم لأنه فعل الشرط. الصناعةَ مفعول به. فسوف: الفاء واقعة في جواب الشرط، سوف حرف استقبال. يقبلُ فعل مضارع مرفوع. والجملة من الفعل والفاعل جواب الشرط في محل جزم.','لولا الأمُّ لضاعت الأسرة: لولا حرف شرط غير جازم يفيد امتناع الجواب لوجود الشرط. الأمُّ مبتدأ مرفوع والخبر محذوف وجوبًا تقديره موجودة. اللام للتوكيد، ضاعت فعل ماض مبني والتاء للتأنيث. الأسرةُ فاعل مرفوع، والجملة جواب الشرط لا محل لها من الإعراب.'],
sum:['يجب اقتران الجواب بالفاء إذا كان جملة اسمية أو طلبية أو بفعل جامد أو مسبوقًا بلن وما وقد والسين وسوف.','الجملة المقترنة بالفاء في محل جزم إن كانت الأداة جازمة.','جواب لولا لا محل له من الإعراب.'],
qb:[
Q(1,'جواب الشرط جملة اسمية فيجب:',['اقترانه بالفاء','حذفه','جزمه','نصبه'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(1,'«إن تردِ النجاح فاجتهدْ» الجواب:',['جملة طلبية مقترنة بالفاء','اسمية','ماضية','لا جواب'],0,['صحيح: أمر.','ليست اسمية.','فعله أمر.','له جواب.'],''),
Q(1,'«مهما تقدمْ من خير فليس ضائعًا» الفاء لأن الجواب:',['فعله جامد','اسمي','أمر','مضارع'],0,['صحيح: ليس.','ليس اسميًّا.','ليس أمرًا.','فعله ليس مضارعًا.'],''),
Q(2,'«إن تقدم الخيرَ فلن يضيع» الفاء لأن الجواب:',['مسبوق بلن','اسمي','أمر','جامد'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(2,'«من حافظ على النظافة فقد أحسنَ» الفاء لأن الجواب مسبوق بـ:',['قد','لن','ما','لا'],0,['صحيح.','ليست لن.','ليست ما.','ليست لا.'],''),
Q(2,'«لولا الأمُّ لضاعت الأسرة» جملة ضاعت:',['جواب الشرط لا محل لها','في محل جزم','حال','خبر'],0,['صحيح: لولا غير جازمة.','للجازمة.','لا.','لا.'],''),
Q(3,'«فسوف يقبل عليها الناس» جملة الجواب:',['في محل جزم','لا محل لها','حال','نعت'],0,['صحيح: أداة جازمة (إن) والجواب مقترن بالفاء.','لا بد من محل.','لا.','لا.'],''),
Q(3,'«من يهنْ يسهلِ الهوانُ» الكسرة في يسهلِ:',['للتخلص من التقاء الساكنين','علامة جر','علامة رفع','علامة نصب'],0,['صحيح.','فعل لا يجر.','مجزوم.','مجزوم.'],'')]}
]});
})();


;
/* ===== ar32.js ===== */
(function(){const Q=BQ; const U=SUBJ_AR.units.find(u=>u.id==='a9')||SUBJ_AR.units[8]; U.lessons.push(
{t:'أسلوب القسم',
long:['أسلوب القسم (أي الحلف) من أساليب التوكيد، مثل: والله لننتصرنّ.','<b>أجزاء أسلوب القسم:</b> (1) <b>أداة القسم:</b> الواو والباء والتاء وهي حروف جر. (2) <b>المقسَم به:</b> لفظ الجلالة وغيره من أسماء الله تعالى مثل: الله، عزة الله، حق الله، رب العباد، أو ألفاظ أخرى مثل: حقّك، حياتك، عزّة الله. (3) <b>المقسَم عليه:</b> ويسمى جواب القسم.','<b>أحوال جواب القسم:</b> (1) جملة اسمية مثبتة فتؤكد بـ(إنّ) واللام: والله إنّ الخير لكثير، أو بإنّ وحدها: والله إنّ الحق واضح. (2) جملة اسمية منفية فلا تؤكد: بالله لا تقدّم مع الجهل. (3) جملة فعلية مثبتة وفعلها ماض فتؤكد بقد واللام أو بقد: والله لقد نجحتَ، والله قد نجحتَ. (4) جملة فعلية مثبتة وفعلها مضارع دال على المستقبل متصل بلام القسم أكدت بنون التوكيد الثقيلة: تالله لأعملنّ الخيرَ، أو بنون التوكيد الخفيفة: بالله لأسافرنْ. (5) جملة فعلية منفية فلا تؤكد سواء أكان فعلها ماضيًا أم مضارعًا: تالله ما هان الوطنُ، والله لن أقصّرَ، والله لا أسافر، وكذلك إن لم يتصل المضارع المثبت باللام: والله لسوف أسافرُ أو إذا كان دالًّا على الحال: والله لأزورُك الآن.','<b>اجتماع الشرط والقسم:</b> إذا اجتمع أسلوب الشرط وأسلوب القسم كان الجواب للسابق منهما: إن تعملْ والله لخيرُ الوطن تتقدمِ البلادُ (فالجواب هنا للشرط وهو مضارع مجزوم). والله إن اجتهدتَ إنك لناجح (فالجواب هنا للقسم وهو جملة اسمية مثبتة مؤكدة بإن واللام).','<b>نموذج إعراب:</b> والله إنّ القدسَ لعربيةٌ: الواو للقسم حرف جر، الله لفظ الجلالة مقسم به مجرور وعلامة جره الكسرة. إنّ حرف ناسخ يفيد التوكيد. القدسَ اسمها منصوب. اللام للتوكيد، عربيةٌ خبر إن مرفوع، والجملة جواب القسم لا محل لها من الإعراب.'],
sum:['أدوات القسم: الواو والباء والتاء.','المقسم به والمقسم عليه (الجواب).','الجواب الاسمي المثبت يؤكد بإن واللام، والفعلي الماضي المثبت بقد واللام، والمضارع المستقبل بنون التوكيد.','المنفي لا يؤكد.','إذا اجتمع الشرط والقسم فالجواب للسابق.'],
qb:[
Q(1,'أدوات القسم:',['الواو والباء والتاء','إن وأن','لن ولم','ثم والفاء'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(1,'جواب القسم يسمى:',['المقسم عليه','المقسم به','الأداة','التمييز'],0,['صحيح.','لفظ الجلالة ونحوه.','حرف جر.','لا.'],''),
Q(1,'«والله إنّ الحق واضح» الجواب:',['جملة اسمية مثبتة مؤكدة بإن','فعلية','منفية','طلبية'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(2,'«بالله لا تقدّم مع الجهل» الجواب لا يؤكد لأنه:',['جملة منفية','ماضٍ','مستقبل','فعل أمر'],0,['صحيح.','ليس ماضيًا.','لا.','لا.'],''),
Q(2,'«والله لقد نجحتَ» تأكد الجملة بـ:',['قد واللام','النون','إن','سوف'],0,['صحيح: فعل ماض مثبت.','للمضارع.','للاسمية.','لا.'],''),
Q(2,'«تالله لأعملنّ الخير» أكد المضارع بـ:',['لام القسم ونون التوكيد','قد','لن','إن'],0,['صحيح.','للماضي.','لا.','للاسمية.'],''),
Q(3,'«الواو» في «والله»:',['حرف جر وقسم','عطف','حال','استئناف'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(3,'«والله إن اجتهدتَ إنك لناجح» الجواب للـ:',['قسم لأنه سابق','شرط','لا جواب','حال'],0,['صحيح: يكون للسابق.','الشرط لاحق.','له جواب.','لا.'],'')]},
{t:'أسلوب المدح والذم',
long:['يستعمل في المدح (نِعْمَ) وفي الذم (بئسَ)، مثل: نعمَ الصديقُ الكتابُ، وبئسَ الخُلقُ النفاقُ. ونعم وبئس فعلان ماضيان جامدان (أي لا يأتي منهما مضارع ولا أمر)، ويلزمان حالة الإفراد مع المثنى والجمع فتقول: نعمَ الرجلان المحمدان، وبئسَ الرفقاءُ المنافقون.','ويجوز أن تلحقهما تاء التأنيث، مثل: نعمتِ الطالبةُ المجتهدةُ، وبئستِ الرذيلةُ النميمةُ.','<b>أحوال فاعل نعم وبئس:</b> (أ) أن يكون معرفًا بـ(أل): نعمَ الخلقُ الصدقُ، وبئسَ الخلقُ الكذبُ. (ب) أن يكون مضافًا للمعرّف بـ(أل): نعمَ ثوابُ المؤمنين الجنةُ، بئسَ عقابُ الكافرِ النارُ. (ج) أن يكون ضميرًا مستترًا مميَّزًا بنكرة: نعمَ خُلقًا الصدقُ، بئس صفةً الإهمالُ. (د) أن يكون كلمة (ما) أو (مَنْ) الموصولتين: نعمَ ما تفعلُه الخيرُ، بئسَ ما تسعى إليه الشرُّ، نعمَ مَنْ تخلص لأسرتها الأمُّ، بئسَ مَنْ يسيءُ إلى وطنه المهملُ.','<b>المخصوص بالمدح أو الذم:</b> هو الاسم الذي قُصد مدحه أو ذمه. فالمخصوص بالمدح في «نعم الصديق الكتابُ» هو الكتاب، ويعرب مبتدأ مؤخرًا والجملة قبله (من الفعل والفاعل) في محل رفع خبره، ويجوز إعرابه خبرًا لمبتدأ محذوف وجوبًا تقديره «هو». ويجوز أن يتقدم المخصوص على الجملة فتقول: الكتابُ نعمَ الصديقُ، ويعرب مبتدأ والجملة بعده خبره. والمخصوص بالذم هو الاسم الذي قُصد ذمّه مثل «بئس رفيقُ الإنسانِ المخادعُ»، فالمخادعُ مخصوص بالذم ويعرب مبتدأ مؤخرًا والجملة قبله خبره.'],
sum:['نعم للمدح وبئس للذم، وهما فعلان ماضيان جامدان.','يلزمان الإفراد وقد تلحقهما تاء التأنيث.','فاعلهما: معرف بأل، أو مضاف لمعرف بأل، أو ضمير مستتر مميز بنكرة، أو ما أو من.','المخصوص مبتدأ مؤخر والجملة قبله خبر، أو خبر لمبتدأ محذوف.'],
qb:[
Q(1,'فعل المدح:',['نعم','بئس','ليس','عسى'],0,['صحيح.','للذم.','لا.','لا.'],''),
Q(1,'نعم وبئس:',['فعلان ماضيان جامدان','حرفان','اسمان','مضارعان'],0,['صحيح.','أفعال.','أفعال.','ماضيان.'],''),
Q(1,'«بئس الخلقُ الكذبُ» الكذب:',['المخصوص بالذم','فاعل','مدح','حال'],0,['صحيح.','الفاعل الخلق.','للذم.','لا.'],''),
Q(2,'«نعمَ الرجلان المحمدان» الفعل:',['مفرد مع المثنى','مثنى','جمع','مضارع'],0,['صحيح: يلزم الإفراد.','لا.','لا.','لا.'],''),
Q(2,'«نعمَ الصديقُ الكتابُ» (الصديق):',['فاعل','مفعول','مبتدأ','حال'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(2,'«نعمَ ثوابُ المؤمنين الجنةُ» الفاعل:',['مضاف إلى معرف بأل','ضمير','ما','من'],0,['صحيح.','ليس ضميرًا.','ليس ما.','ليس من.'],''),
Q(3,'«نعمَ خلقًا الصدقُ» الفاعل:',['ضمير مستتر مميز بنكرة','معرف بأل','من','ما'],0,['صحيح: خلقًا تمييز.','ليس معرفًا.','لا.','لا.'],''),
Q(3,'إعراب المخصوص «الكتابُ» في «نعم الصديق الكتابُ»:',['مبتدأ مؤخر والجملة قبله خبره','فاعل','مفعول','نعت'],0,['صحيح.','فاعل نعم الصديق.','لا.','لا.'],'')]}
);})();


;
/* ===== ar33.js ===== */
(function(){const Q=BQ; const U=SUBJ_AR.units.find(u=>u.id==='a9')||SUBJ_AR.units[8]; U.lessons.push(
{t:'حبّذا ولا حبّذا',
long:['<b>ملحوظة على المدح والذم:</b> قد يُحذف المخصوص بالمدح أو الذم إذا كان مفهومًا من الكلام، مثل: المصنعُ يجيد الصناعة فنعمَ العملُ (أي الإجادةُ)، والاستعمار ينهب خيرات الشعوب فبئسَ ما يصنعُ (أي نهب خيرات الشعوب).','<b>حبّذا ولا حبّذا:</b> تستعمل (حبّذا) للمدح مثل (نعم)، و(لا حبّذا) للذم مثل (بئس). والفاعل فيهما (ذا) دائمًا، ويعدهما المخصوص بالمدح أو الذم ولا يجوز تقديمه عليهما. وهما فعلان جامدان مثل: حبّذا الإخلاصُ.','<b>إعراب «حبذا الإخلاص»:</b> حبّ فعل ماض جامد للمدح، وذا اسم إشارة فاعل في محل رفع، والإخلاصُ مخصوص بالمدح مبتدأ مؤخر مرفوع والجملة قبله خبره. وكذلك: لاحبذا النفاقُ، لا النافية وحبّ فعل ماض جامد وذا اسم إشارة فاعل في محل رفع، والنفاق مخصوص بالذم مبتدأ مؤخر مرفوع والجملة قبله خبره. كما يجوز أن يعرب خبرًا لمبتدأ محذوف وجوبًا تقديره (هو).'],
sum:['حبذا للمدح ولا حبذا للذم.','الفاعل ذا والمخصوص بعدهما لا قبلهما.','يجوز حذف المخصوص إذا فُهم.'],
qb:[
Q(1,'فعل المدح بمعنى نعم:',['حبّذا','لا حبذا','بئس','ليس'],0,['صحيح.','للذم.','للذم.','لا.'],''),
Q(1,'«لا حبذا النفاق» للـ:',['ذم','مدح','تعجب','قسم'],0,['صحيح.','للمدح حبذا.','لا.','لا.'],''),
Q(1,'فاعل حبذا:',['ذا','المخصوص','لا','الفعل'],0,['صحيح.','المخصوص مبتدأ مؤخر.','حرف نفي.','لا.'],''),
Q(2,'«حبذا الإخلاصُ» الإخلاص:',['مخصوص بالمدح','فاعل','مفعول','حال'],0,['صحيح.','الفاعل ذا.','لا.','لا.'],''),
Q(2,'المخصوص مع حبذا:',['يأتي بعدها ولا يتقدم','يتقدم عليها','يحذف دائمًا','ينصب'],0,['صحيح.','لا يجوز تقديمه.','يحذف إن فهم.','مرفوع.'],''),
Q(2,'«ذا» في حبذا:',['اسم إشارة فاعل في محل رفع','حرف','مفعول','مبتدأ'],0,['صحيح.','اسم.','لا.','لا.'],''),
Q(3,'«الاستعمار ينهب الخيرات فبئسَ ما يصنعُ» المخصوص المحذوف:',['نهب خيرات الشعوب','المصنع','الإجادة','الإخلاص'],0,['صحيح.','لا.','من مثال آخر.','لا.'],''),
Q(3,'«لا» في «لا حبّذا»:',['نافية','ناهية','ناسخة','جازمة'],0,['صحيح.','لا.','لا.','لا.'],'')]},
{t:'أسلوب التعجب',
long:['أسلوب التعجب يستعمل للتعبير عن الدهشة أو استعظام صفة بارزة حسنًا أو قبحًا في شيء ما ذاتٍ أو معنى، مثل: ما أجملَ الطبيعةَ، أجملْ بالطبيعة.','<b>صيغ التعجب:</b> للتعجب صيغتان قياسيتان هما (ما أفعلَه) و(أفعِلْ به).','<b>أ) ما أفعلَه:</b> مثل: ما أعظمَ محمدًا. وتتكون من (ما) وهي نكرة تامة بمعنى (شيء عظيم) وتعرب مبتدأ، و(فعل التعجب) أعظمَ فعل ماض جامد فاعله ضمير مستتر وجوبًا تقديره (هو) يعود على (ما)، والجملة من الفعل والفاعل في محل رفع خبر المبتدأ، و(المتعجَّب منه) محمدًا مفعول به منصوب وعلامة نصبه الفتحة الظاهرة.','<b>ب) أفعِلْ به:</b> مثل: أعظمْ بمحمد. ويتكون من الفعل (أعظمْ) وهو فعل ماض جامد أتى على صورة الأمر للتعجب، (الباء) حرف جر زائد و(محمد) فاعل مجرور لفظًا مرفوع محلًّا.','<b>شروط التعجب بهاتين الصيغتين:</b> يشترط للتعجب بهاتين الصيغتين من الفعل مباشرة أن يكون الفعل: (1) ثلاثيًّا. (2) تامًّا (غير ناقص). (3) متصرفًا (غير جامد). (4) قابلًا للتفاوت. (5) مثبتًا (غير منفي). (6) مبنيًّا للمعلوم. (7) ليس الوصف منه على (أفعل) الذي مؤنثه (فعلاء).','<b>إذا لم يكن الفعل المراد التعجب منه مستوفيًا لهذه الشروط نتبع فيه ما يلي:</b> (1) إذا كان الفعل جامدًا مثل (نعم، بئس، ليس، عسى) فلا يتعجب منه، وكذلك إذا لم يكن قابلًا للتفاوت مثل (فني، مات). (2) إذا كان الفعل زائدًا على ثلاثة أحرف مثل (أحسن، انتشر) أو كان ناقصًا مثل (كان، أصبح) أو كان الوصف منه على (أفعل) الذي مؤنثه (فعلاء) مثل (أحمر، حمراء)، يتعجب منه بصيغة (ما أفعل) أو (أفعل به) من فعل مناسب مستوفٍ للشروط ثم بمصدر الفعل المراد التعجب منه صريحًا أو مؤولًا. مثل: كثُر، شدّ، حسُن) ثم بمصدر الفعل: ما أكثرَ إحسانَ الكريم إلى الفقراء، أكثِرْ بإحسان الكريم إلى الفقراء، وما أكثرَ أن يُحسنَ الكريمُ إلى الفقراء، وأكثِرْ بأن يُحسنَ الكريمُ إلى الفقراء. وما أحسنَ أن يصبحَ الإنسانُ نشيطًا، وما أشدَّ حمرةَ الورد، وأشدِدْ بأن يحمرَّ الوردُ. (3) وإذا كان الفعل منفيًّا مثل (لا يجود) أو مبنيًّا للمجهول مثل (يُباع) تعجبنا منه بأن ناتي بصيغة (ما أفعلَه) أو (أفعِلْ به) من فعل مناسب مستوفٍ للشروط مثل (قبُح أو جمُل) ثم بمصدره مؤولًا مثل: ما أقبحَ ألا يجودَ الغنيُّ، ما أجملَ أن يباعَ الشيءُ نظيفًا.','<b>صيغ سماعية للتعجب:</b> (1) لله دَرُّه، سبحان الله. (2) الاستفهام التعجبي مثل: كيفَ تهملُ واجبَك؟ (3) النداء التعجبي مثل: يالَك من ليل طويل، يالَه من بطل شجاع، يا للجمال الطبيعة.'],
sum:['صيغتا التعجب القياسيتان: ما أفعله وأفعل به.','في «ما أفعله» ما نكرة تامة مبتدأ والفعل جامد وفاعله مستتر والمتعجب منه مفعول به.','في «أفعل به» الباء زائدة والمجرور فاعل.','شروط الفعل: ثلاثي تام متصرف قابل للتفاوت مثبت مبني للمعلوم وصفه ليس على أفعل فعلاء.','غير المستوفي: نتعجب بفعل مناسب ثم المصدر.'],
qb:[
Q(1,'صيغتا التعجب القياسيتان:',['ما أفعله وأفعل به','نعم وبئس','حبذا ولا حبذا','لو ولولا'],0,['صحيح.','للمدح والذم.','للمدح والذم.','للشرط.'],''),
Q(1,'«ما أعظمَ محمدًا» (ما):',['نكرة تامة مبتدأ','حرف نفي','اسم موصول','استفهام'],0,['صحيح.','ليست نافية.','لا.','لا.'],''),
Q(1,'«أعظمَ» في «ما أعظمَ محمدًا»:',['فعل ماض جامد','فعل مضارع','فعل أمر حقيقي','اسم'],0,['صحيح.','لا.','لفظه كالأمر في الثانية فقط.','فعل.'],''),
Q(2,'«محمدًا» في «ما أعظمَ محمدًا»:',['مفعول به','فاعل','مبتدأ','حال'],0,['صحيح: المتعجب منه.','الفاعل مستتر.','ما المبتدأ.','لا.'],''),
Q(2,'«أعظمْ بمحمد» الباء:',['حرف جر زائد','أصلية','للقسم','للاستعانة'],0,['صحيح.','زائدة.','لا.','لا.'],''),
Q(2,'لا يتعجب مباشرة من:',['نعم','كتب','فهم','نجح'],0,['صحيح: جامد.','ثلاثي متصرف.','كذلك.','كذلك.'],''),
Q(3,'التعجب من «أحمر» يكون بـ:',['فعل مناسب ثم المصدر','ما أحمره','أحمر به','لا يجوز'],0,['صحيح: ما أشد حمرة الورد.','وصفه على أفعل فعلاء.','لا.','يجوز بالمصدر.'],''),
Q(3,'«يالَه من بطل شجاع» تعجب:',['سماعي بالنداء','قياسي','قسم','شرط'],0,['صحيح.','ليس قياسيًّا.','لا.','لا.'],'')]}
);})();


;
/* ===== ar34.js ===== */
(function(){const Q=BQ; const U=SUBJ_AR.units.find(u=>u.id==='a9')||SUBJ_AR.units[8]; U.lessons.push(
{t:'الإغراء والتحذير',
long:['<b>الإغراء:</b> هو حثُّ المخاطَب على أمر محمود ليفعله، ويسمى الأمر المحمود (مُغرًى به)، مثل: الصدقَ. <b>والتحذير:</b> هو تنبيه المخاطَب إلى أمر مذموم ليجتنبه ويسمى الأمر المكروه (محذَّرًا منه)، مثل: الإهمالَ والكذبَ.','<b>صور الإغراء ثلاث:</b> (أ) يأتي المغرى به مفردًا غير مكرر: الإخلاصَ في العمل. (ب) يذكر المغرى به مكررًا: الحقَّ الحقَّ. (ج) يذكر المغرى به معطوفًا عليه: الصدقَ والأمانةَ.','<b>إعراب المغرى به:</b> يعرب المغرى به دائمًا مفعولًا به لفعل محذوف تقديره (الزَمْ)، وتعرب الكلمة المكررة توكيدًا لفظيًّا للأولى وما بعد حرف العطف معطوفًا. إذا كان المغرى به مكررًا أو معطوفًا عليه وجب حذف الفعل، وإن كان مفردًا جاز حذف الفعل وذكره فتقول: الزمِ الإخلاصَ في العمل.','<b>صور التحذير أربع:</b> (أ) يأتي المحذَّر منه مفردًا: الإهمالَ. (ب) يذكر المحذر منه مكررًا: الكذبَ الكذبَ. (ج) يذكر المحذر منه معطوفًا عليه: الغيبةَ والنميمةَ. (د) يذكر المحذر منه بعد (إياك) دون عطف: إياك النفاقَ، أو معطوفًا بالواو: إياك والأسدَ، أو مجرورًا بـ(من): إياك من الغشّ، أو مصدرًا مؤولًا: إياك أن تهملَ. وقد تكرر (إياك) في الصور السابقة للتوكيد.','<b>إعراب المحذر منه:</b> (أ) يعرب المحذر منه مفعولًا به لفعل محذوف جوازًا إذا كان المغرى به مفردًا، ويجوز ذكر الفعل. (ب) إذا كان المحذر منه مكررًا أو معطوفًا عليه ينصب بفعل محذوف وجوبًا تقديره (احذر). (ج) (إيا) تعرب مفعولًا به لفعل محذوف تقديره (أحذّر) وما بعدها مفعولًا به ثانيًا إذا لم يكن معطوفًا أو مجرورًا بحرف الجر، والكاف في (إياك) حرف خطاب تتصرف حسب المخاطب في النوع والعدد: إياكَ، إياكِ، إياكما، إياكم، إياكنّ.','<b>نماذج:</b> الكذبَ الكذبَ: الكذب مفعول به لفعل محذوف وجوبًا تقديره (احذر)، والثانية توكيد لفظي منصوب. إياكَ والنفاقَ: إيا ضمير مبني في محل نصب مفعول به لفعل محذوف وجوبًا تقديره (أحذّر) والكاف حرف خطاب، والواو حرف عطف، النفاق معطوف منصوب. إياك الأسدَ: الأسد مفعول به ثانٍ منصوب.'],
sum:['الإغراء حث على محمود، والتحذير تنبيه إلى مذموم.','المغرى به مفعول به لفعل محذوف تقديره الزم.','المحذر منه مفعول به لفعل محذوف تقديره احذر، وإياك مفعول لأحذّر والكاف حرف خطاب.','الحذف واجب مع التكرار والعطف.'],
qb:[
Q(1,'«الصدقَ والأمانةَ» أسلوب:',['إغراء','تحذير','قسم','شرط'],0,['صحيح.','المحذر منه مذموم.','لا.','لا.'],''),
Q(1,'«الكذبَ الكذبَ» أسلوب:',['تحذير','إغراء','مدح','تعجب'],0,['صحيح.','الكذب مذموم.','لا.','لا.'],''),
Q(1,'تقدير الفعل المحذوف في الإغراء:',['الزَمْ','احذرْ','أكرمْ','أعطِ'],0,['صحيح.','للتحذير.','لا.','لا.'],''),
Q(2,'«الحقَّ الحقَّ» الثانية:',['توكيد لفظي منصوب','نعت','بدل','حال'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(2,'«إياكَ والنفاقَ» (إيا):',['ضمير مفعول به لفعل محذوف','فاعل','مبتدأ','حرف'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(2,'الكاف في «إياك»:',['حرف خطاب','فاعل','مفعول','مضاف إليه'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(3,'«إياك الأسدَ» الأسد:',['مفعول به ثانٍ','معطوف','فاعل','مبتدأ'],0,['صحيح: غير معطوف ولا مجرور.','لا واو.','لا.','لا.'],''),
Q(3,'حذف الفعل واجب إذا كان المغرى به:',['مكررًا أو معطوفًا','مفردًا','معرفة','مجرورًا'],0,['صحيح.','يجوز فيه الحذف والذكر.','لا.','لا.'],'')]},
{t:'أسلوب الاختصاص',
long:['<b>أسلوب الاختصاص:</b> أسلوب يذكر فيه اسم ظاهر بعد ضمير المتكلم غالبًا (مفردًا أو جمعًا) لبيان المقصود منه، مثل: (أنا الجندي أحمي الوطنَ)، و(نحن بناتِ العرب)، و(نحنُ شريكاتِ الرجال).','وقد يكون الضمير للمخاطب قليلًا مثل: بكم معشرَ المعلمين تنهض البلاد، ويمتنع ضمير الغائب.','ويسمى الاسم الظاهر الذي يبين المقصود من الضمير (مختصًّا) ويكون معرفًا بـ(أل) أو بالإضافة ويعرب مفعولًا به لفعل محذوف وجوبًا تقديره (أخصُّ).','<b>ملحوظة:</b> قد يكون الاختصاص بلفظ (أيّها) أو (أيتها) مثل: (أ) نحن أيها الشبابُ رجالُ المستقبل. (ب) علينا أيتها المعلماتُ تربيةُ النشء. ويعرب لفظ (أيُّ) أو (أيّة) مختصًّا مبنيًّا على الضم في محل نصب مفعولًا به لفعل محذوف وجوبًا تقديره (أخصُّ) و(ها) حرف تنبيه، وما بعدها (الشبابُ، المعلماتُ) نعت مرفوع أو بدل مرفوع على اللفظ (أي أنه تبع في إعرابه حركة أيّ وأيّة وهي الضمة).'],
sum:['الاختصاص اسم ظاهر بعد ضمير المتكلم غالبًا لبيان المقصود.','المختص مفعول به لفعل محذوف وجوبًا تقديره أخص.','لا يكون الضمير غائبًا.','مع أيها وأيتها يعرب ما بعدهما نعتًا أو بدلًا مرفوعًا.'],
qb:[
Q(1,'«نحن بناتِ العرب» أسلوب:',['اختصاص','نداء','تعجب','قسم'],0,['صحيح.','لا نداء.','لا.','لا.'],''),
Q(1,'الاختصاص غالبًا بعد ضمير:',['المتكلم','الغائب','المثنى','الجمع فقط'],0,['صحيح.','يمتنع.','لا.','لا.'],''),
Q(1,'تقدير الفعل المحذوف في الاختصاص:',['أخصُّ','الزم','احذر','أعجب'],0,['صحيح.','للإغراء.','للتحذير.','لا.'],''),
Q(2,'«بناتِ» في «نحن بناتِ العرب»:',['مفعول به لفعل محذوف وهو مختص','فاعل','نعت','خبر'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(2,'«بكم معشرَ المعلمين» الضمير:',['للمخاطب وهو قليل','للغائب','للمتكلم','لا ضمير'],0,['صحيح.','يمتنع.','لا.','لا.'],''),
Q(2,'المختص يكون:',['معرفًا بأل أو بالإضافة','نكرة','فعلًا','حرفًا'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(3,'«نحن أيها الشبابُ رجالُ المستقبل» (أيّ):',['مختص مبني على الضم في محل نصب','فاعل','مبتدأ','مجرور'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(3,'«الشبابُ» في المثال السابق:',['نعت أو بدل مرفوع','مفعول','حال','خبر'],0,['صحيح.','لا.','لا.','لا.'],'')]}
);})();


;
/* ===== ar35.js ===== */
(function(){const Q=BQ; const U=SUBJ_AR.units.find(u=>u.id==='a9')||SUBJ_AR.units[8]; U.lessons.push(
{t:'نماذج إعراب الاختصاص',
long:['<b>أنا الطالبَ أحبُّ العلمَ:</b> أنا ضمير المتكلم مبني في محل رفع مبتدأ. الطالبَ مختص مفعول به لفعل محذوف وجوبًا تقديره أخصُّ، منصوب وعلامة نصبه الفتحة الظاهرة. أحبُّ فعل مضارع مرفوع والفاعل ضمير مستتر تقديره (أنا) والجملة في محل رفع خبر المبتدأ. العلمَ مفعول به منصوب.','<b>لنا معشرَ العربِ مجدٌ قديمٌ:</b> لنا جار ومجرور خبر مقدم. معشرَ مفعول به لفعل محذوف وجوبًا تقديره (أخصُّ) منصوب وعلامة نصبه الفتحة. العربِ مضاف إليه مجرور. مجدٌ مبتدأ مؤخر مرفوع. قديمٌ نعت مرفوع.','<b>بنا أيتها الأمهاتُ تنهضُ البلادُ:</b> بنا جار ومجرور. أيتها: (أيّة) مفعول به لفعل محذوف وجوبًا تقديره (أخصّ) وهو مبني على الضم في محل نصب، و(ها) حرف تنبيه. الأمهاتُ بدل مرفوع أو صفة مرفوعة. تنهضُ فعل مضارع مرفوع. البلادُ فاعل مرفوع.'],
sum:['المختص يعرب مفعولًا به لفعل محذوف وجوبًا تقديره أخص.','أيها وأيتها مبنيتان على الضم في محل نصب وما بعدهما نعت أو بدل.'],
qb:[
Q(1,'«أنا الطالبَ أحبُّ العلمَ» (الطالب):',['مختص مفعول به لفعل محذوف','فاعل','خبر','نعت'],0,['صحيح.','لا.','الخبر الجملة.','لا.'],''),
Q(1,'جملة «أحبُّ العلمَ»:',['في محل رفع خبر','لا محل لها','في محل نصب حال','في محل جر'],0,['صحيح: خبر أنا.','لا.','لا.','لا.'],''),
Q(1,'«معشرَ» في «لنا معشرَ العرب مجدٌ»:',['مختص منصوب','مبتدأ','فاعل','خبر'],0,['صحيح.','المبتدأ مجد.','لا.','الخبر لنا.'],''),
Q(2,'«لنا» في المثال:',['جار ومجرور خبر مقدم','حال','نعت','فاعل'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(2,'«مجدٌ»:',['مبتدأ مؤخر','فاعل','مفعول','خبر'],0,['صحيح.','لا.','لا.','الخبر مقدم.'],''),
Q(2,'«أيتها» في «بنا أيتها الأمهاتُ»:',['مبنية على الضم في محل نصب مختص','معربة','فاعل','مبتدأ'],0,['صحيح.','مبنية.','لا.','لا.'],''),
Q(3,'«الأمهاتُ»:',['بدل أو صفة مرفوعة','مفعول','مجرور','حال'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(3,'«ها» في «أيتها»:',['حرف تنبيه','ضمير','فاعل','مفعول'],0,['صحيح.','ليس ضميرًا.','لا.','لا.'],'')]},
{t:'أسلوب الاستفهام وأدواته',
long:['<b>أسلوب الاستفهام:</b> أسلوب يستعمل للاستفسار عن شيء ما: ذاته أو زمانه أو مكانه أو حاله أو عن مضمون جملة. ولهذا الأسلوب أدوات تسمى أدوات الاستفهام، وكل استفهام يحتاج إلى جواب.','<b>أدوات الاستفهام نوعان:</b> أولًا: حرفا الاستفهام (هل والهمزة). ثانيًا: أسماء الاستفهام.','<b>أ) هل:</b> يستفهم بها عن مضمون الجملة المثبتة ويكون الجواب (نعم) في حالة الإثبات و(لا) في حالة النفي: هل سمعتَ الأخبارَ؟ الجواب: نعم، سمعتُ الأخبارَ. أو: لا، لم أسمعِ الأخبارَ.','<b>ب) الهمزة: لها ثلاثة أحوال:</b> (1) أن تكون مثل (هل)، ويستفهم بها عن مضمون الجملة المثبتة ويكون الجواب (نعم) أو (لا): أقرأتَ هذا الدرسَ؟ (2) أن تكون داخلة على جملة منفية، ويكون الجواب في حالة الإثبات (بلى) وفي حالة النفي (نعم): ألم تقرأ الدرسَ؟ الجواب: بلى، قرأتُ هذا الدرسَ. ونعم، لم أقرأ هذا الدرس. (3) أن يطلب بها تعيين واحد من شيئين أو أكثر، وفي هذه الحالة يليها المسؤول عنه ويأتي بعدها (أم) المعادلة: أمحمدٌ رأيتَ أم عليًّا أم أحمدَ؟ فيكون الجواب بتعيين المستفهم عنه: رأيتُ محمدًا.','<b>أسماء الاستفهام:</b> (مَنْ، ما، متى، أين، كم، كيف، أيّ). وهذه الأدوات يسأل بها عن مفرد يطلب تعيينه وهي أسماء مبنية عدا (أيّ) إذ تعرب بحسب مواقعها.','(1) مَنْ: للعاقل: مَنْ أخوك؟ (2) ما: لغير العاقل: ما البلادُ التي زرتَها؟ ماذا اشتريتَ؟ (3) متى: للزمان: متى يبدأ فصلُ الربيع؟ (4) أين: للمكان: أين تقع مدينةُ القدس؟ (5) كم: للعدد: كم شهرًا في السنة؟ (6) كيف: للحال: كيفَ أصبحتَ؟ (7) أيّ: لكل ما تقدم بحسب ما تضاف إليه، فتكون للعاقل: أيُّ التلاميذ يجلس بجوارك؟ ولغير العاقل: أيُّ كتاب تقرأ؟ وللزمان: أيُّ شهر هذا؟ وللمكان: في أيّ مدينة تسكن؟ وللحال: على أيّ حال أصبح الجوُّ؟','<b>ملحوظة:</b> كل أسماء الاستفهام مبنية عدا (أيّ) فهي معربة، ويكون الجواب عن هذه الأدوات بتعيين المسؤول عنه فتقول: أخي سعيد في الإجابة عن (مَنْ أخوك؟).','<b>ملاحظة أخرى:</b> أدوات الاستفهام لها الصدارة، ولا يسبقها غير حرف الجر: بكم اشتريتَ الكتاب؟ عمّن تسأل؟ عمَّ تقرأ؟ إلى متى السير؟ أو المضاف: حديقةُ مَنْ هذه؟ وإذا دخل حرف الجر على اسم الاستفهام (ما) حذفت منه الألف: عمَّ يتساءلون؟ بمَ تكتب؟ لِمَ تتكلم؟ إلامَ الخُلف؟ حتامَ السير؟'],
sum:['حرفا الاستفهام: هل والهمزة. وأسماؤه: من، ما، متى، أين، كم، كيف، أي.','هل للجملة المثبتة وجوابها نعم أو لا.','الهمزة قد تدخل على المنفي فيكون الجواب بلى للإثبات ونعم للنفي.','أسماء الاستفهام مبنية إلا أي.','لأدوات الاستفهام الصدارة، وتحذف ألف ما بعد حرف الجر.'],
qb:[
Q(1,'حرفا الاستفهام:',['هل والهمزة','من وما','كم وكيف','متى وأين'],0,['صحيح.','أسماء.','أسماء.','أسماء.'],''),
Q(1,'«متى» يستفهم بها عن:',['الزمان','المكان','العدد','الحال'],0,['صحيح.','أين.','كم.','كيف.'],''),
Q(1,'«كم» يستفهم بها عن:',['العدد','الحال','العاقل','الزمان'],0,['صحيح.','كيف.','من.','متى.'],''),
Q(2,'«ألم تقرأ الدرس؟» الجواب بالإثبات:',['بلى','نعم','لا','أجل فقط'],0,['صحيح.','لنفي.','غير مناسب.','لا.'],''),
Q(2,'«ألم تقرأ الدرس؟» الجواب بالنفي:',['نعم','بلى','هل','متى'],0,['صحيح: نعم لم أقرأ.','للإثبات.','لا.','لا.'],''),
Q(2,'اسم الاستفهام المعرب:',['أيّ','من','كم','أين'],0,['صحيح.','مبني.','مبني.','مبني.'],''),
Q(3,'«أمحمدٌ رأيتَ أم عليًّا؟» الهمزة لـ:',['طلب التعيين','الإثبات فقط','النفي','الشرط'],0,['صحيح: بعدها أم المعادلة.','لا.','لا.','لا.'],''),
Q(3,'«عمَّ يتساءلون؟» حذفت ألف (ما) لأن:',['حرف الجر دخل عليها','لأنها نافية','للنسب','للجزم'],0,['صحيح.','ليست نافية.','لا.','لا.'],'')]}
);})();


;
/* ===== ar36.js ===== */
(function(){const Q=BQ;
SUBJ_AR.units.push({id:'a10',t:'الوحدة العاشرة: الجمل التي لها محل من الإعراب والتي ليس لها محل',outcomes:'مواضع الجمل ذات المحل وغير ذات المحل من الإعراب.',lessons:[
{t:'الجمل التي لها محل من الإعراب',
long:['قد تقع الجملة سواء أكانت اسمية أم فعلية موقع الاسم المفرد، فتأخذ محله الإعرابي رفعًا أو نصبًا أو جرًّا، وقد تقع موقع الفعل المجزوم فتكون في محل جزم. <b>المواضع التي يكون للجملة فيها محل:</b>','(1) <b>إذا وقعت خبرًا للمبتدأ</b> فهي في محل رفع: الأزهارُ ألوانُها جميلةٌ (ألوانها جميلة: جملة من مبتدأ ثانٍ وخبره في محل رفع خبر المبتدأ الأول).','(2) <b>إذا وقعت خبرًا لكان أو إحدى أخواتها</b> فهي في محل نصب: أصبحَ المطرُ يسقطُ (جملة يسقط في محل نصب خبر أصبح).','(3) <b>إذا وقعت خبرًا لإنّ أو إحدى أخواتها</b> فهي في محل رفع: إنّ الشجرَ أوراقُه خضراءُ (الجملة من المبتدأ والخبر في محل رفع خبر إن).','(4) <b>إذا وقعت مفعولًا به</b> فهي في محل نصب: قلنا: القدسُ عربيةٌ (الجملة مقول القول في محل نصب مفعول به).','(5) <b>إذا وقعت حالًا</b> فهي في محل نصب: جاء القطارُ يسرعُ (جملة يسرع في محل نصب حال).','(6) <b>إذا وقعت نعتًا</b> فهي في محل نصب أو بحسب المنعوت: زرتُ قريةً جوُّها جميلٌ (الجملة في محل نصب نعت لأن الجمل بعد النكرات صفات).','(7) <b>إذا وقعت جوابًا لشرط جازم مقترنة بالفاء</b> فهي في محل جزم: مَنْ تجتهدْ فالنجاحُ حليفُها.','(8) <b>إذا وقعت مضافًا إليه</b> (تضاف إلى حيث، إذ، إذا، يوم) فهي في محل جر: اعملْ حيثُ تنفعُ الناسَ (جملة تنفع في محل جر مضاف إليه).','(9) <b>إذا وقعت تابعة لجملة لها محل من الإعراب</b> فهي مثلها: النهرُ يجري ويتدفقُ (جملة يتدفق معطوفة على جملة يجري في محل رفع).'],
sum:['خبر المبتدأ وخبر إن: رفع.','خبر كان وأخواتها: نصب.','المفعول والحال والنعت: نصب (النعت بحسب المنعوت).','جواب الشرط الجازم المقترن بالفاء: جزم.','المضاف إليه: جر.','التابعة لجملة لها محل مثلها.'],
qb:[
Q(1,'«الأزهارُ ألوانُها جميلةٌ» جملة ألوانها جميلة:',['في محل رفع خبر','لا محل لها','في محل نصب','في محل جر'],0,['صحيح.','لها محل.','ليست حالًا.','لا.'],''),
Q(1,'«أصبحَ المطرُ يسقطُ» جملة يسقط:',['في محل نصب خبر أصبح','في محل رفع','لا محل لها','في محل جر'],0,['صحيح.','للمبتدأ.','لها محل.','لا.'],''),
Q(1,'«جاء القطارُ يسرعُ» جملة يسرع:',['في محل نصب حال','في محل رفع','في محل جر','لا محل لها'],0,['صحيح.','لا.','لا.','لها محل.'],''),
Q(2,'«قلنا: القدسُ عربيةٌ» الجملة بعد القول:',['في محل نصب مفعول به','في محل رفع','لا محل لها','في محل جر'],0,['صحيح: مقول القول.','لا.','لها محل.','لا.'],''),
Q(2,'«زرتُ قريةً جوُّها جميلٌ» الجملة بعد قرية:',['في محل نصب نعت','في محل رفع','لا محل لها','حال دائمًا'],0,['صحيح: بعد نكرة.','لا.','لها محل.','النكرة تنعت لا يحال عنها.'],''),
Q(2,'«إن الشجر أوراقه خضراء» الجملة:',['في محل رفع خبر إن','في محل نصب','لا محل لها','في محل جزم'],0,['صحيح.','لا.','لها محل.','لا.'],''),
Q(3,'«من تجتهد فالنجاح حليفها» جملة الجواب:',['في محل جزم','في محل رفع','في محل نصب','لا محل لها'],0,['صحيح: مقرونة بالفاء.','لا.','لا.','لها محل.'],''),
Q(3,'«اعمل حيث تنفع الناس» جملة تنفع:',['في محل جر مضاف إليه','في محل نصب','في محل رفع','لا محل لها'],0,['صحيح: بعد حيث.','لا.','لا.','لها محل.'],'')]}
]});
})();


;
/* ===== ar37.js ===== */
(function(){const Q=BQ; const U=SUBJ_AR.units.find(u=>u.id==='a10')||SUBJ_AR.units[9]; U.lessons.push(
{t:'الجمل التي لا محل لها من الإعراب',
long:['لا يكون للجملة محل من الإعراب إذا لم تقع موقع الاسم المفرد. <b>ويكون ذلك في المواضع الآتية:</b>','(1) <b>الجملة الابتدائية:</b> وهي التي تقع في أول الكلام أو في أثنائه منقطعة عما قبلها: القدسُ عربيةٌ. لا تكذبْ، إنّ الكذبَ مكروهٌ (جملة لا تكذب ابتدائية، وجملة إن الكذب مكروه لا محل لها لأنها منقطعة عما قبلها).','(2) <b>الجملة الواقعة صلة للموصول:</b> جاء الذي نجحَ (جملة نجح صلة الموصول لا محل لها).','(3) <b>جملة جواب الشرط غير الجازم:</b> لو أنصفَ الناسُ لاستراحَ القاضي (جملة استراح جواب شرط غير جازم لا محل لها).','(4) <b>الواقعة جوابًا لشرط جازم غير مقترنة بالفاء:</b> مَنْ يعملْ خيرًا يجدْ خيرًا (جملة يجد خيرًا لا محل لها لأنها جواب شرط جازم غير مقترنة بالفاء).','(5) <b>الواقعة جوابًا للقسم:</b> والله إنّ النصرَ حلوٌ (جملة إن النصر حلو لا محل لها لأنها جواب القسم).','(6) <b>الجملة الاعتراضية:</b> وهي التي تعترض بين أجزاء الجملة أو بين جملتين بينهما ارتباط: كان شوقي، رحمه الله، شاعرًا. هاجر النبي ﷺ ومعه أبو بكر (جملة رحمه الله وجملة ﷺ لا محل لهما لأنهما اعتراضيتان).','(7) <b>الجملة المفسِّرة:</b> وهي التي تفسر شيئًا قبلها وغالبًا تبدأ بـ(أي): قال المعلم للتلميذ: صهْ أي اسكتْ (جملة اسكت لا محل لها لأنها مفسرة).'],
sum:['لا محل للجملة التي لا تقع موقع المفرد.','الابتدائية والصلة وجواب الشرط غير الجازم وجواب الجازم غير المقترن بالفاء وجواب القسم والاعتراضية والمفسرة: لا محل لها.'],
qb:[
Q(1,'جملة الصلة:',['لا محل لها','في محل رفع','في محل نصب','في محل جر'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(1,'«جاء الذي نجحَ» جملة نجح:',['صلة الموصول لا محل لها','خبر','حال','نعت'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(1,'الجملة التي في أول الكلام منقطعة عما قبلها:',['ابتدائية لا محل لها','خبر','حال','مفعول'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(2,'«لو أنصفَ الناسُ لاستراحَ القاضي» جملة استراح:',['لا محل لها لأن الشرط غير جازم','في محل جزم','في محل رفع','في محل نصب'],0,['صحيح.','للجازم المقترن بالفاء.','لا.','لا.'],''),
Q(2,'«من يعمل خيرًا يجد خيرًا» جملة يجد خيرًا:',['لا محل لها','في محل جزم','في محل نصب','في محل رفع'],0,['صحيح: غير مقترنة بالفاء.','تجزم إذا اقترنت بالفاء.','لا.','لا.'],''),
Q(2,'«والله إنّ النصر حلوٌ» جملة إن النصر حلو:',['جواب القسم لا محل لها','خبر','نعت','حال'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(3,'«كان شوقي، رحمه الله، شاعرًا» جملة رحمه الله:',['اعتراضية لا محل لها','حال','نعت','خبر'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(3,'«صهْ أي اسكتْ» جملة اسكت:',['مفسرة لا محل لها','صلة','خبر','حال'],0,['صحيح: بعد أي.','لا.','لا.','لا.'],'')]}
);})();


;
/* ===== ar38.js ===== */
(function(){const Q=BQ;
const L=SUBJ_AR.units.find(u=>u.id==='a10').lessons.find(l=>l.t==='الجمل التي لا محل لها من الإعراب');
if(L){L.long.push('(8) <b>الجملة التابعة لجملة لا محل لها من الإعراب:</b> ذهبتُ إلى المدرسةِ وجلستُ في الفصلِ (جملة ذهبت ابتدائية لا محل لها، وجملة جلست معطوفة عليها فهي تابعة لها وليس لها محل من الإعراب).');L.sum.push('التابعة لجملة لا محل لها لا محل لها أيضًا.');L.qb.push(Q(3,'«ذهبتُ إلى المدرسة وجلستُ في الفصل» جملة جلست:',['تابعة لجملة لا محل لها فلا محل لها','في محل رفع','في محل نصب','في محل جزم'],0,['صحيح.','لا.','لا.','لا.'],''));}
SUBJ_AR.units.push({id:'a11',t:'الوحدة الحادية عشرة: الميزان الصرفي والمشتقات',outcomes:'الميزان الصرفي وأحكامه ثم المشتقات.',lessons:[
{t:'الميزان الصرفي',
long:['قواعد النحو يعرف بها تكوين الجملة في اللغة العربية ووظائف الكلمات فيها وضبط أواخرها. أما قواعد الصرف فتعرف بها صيغ الكلمات العربية وبنيتها وما يحدث لها من تغيير بالزيادة أو النقص أو الشكل.','وقد وضع علماء الصرف <b>ميزانًا</b> لضبط بنية الكلمة ومعرفة الزائد والأصلي والمحذوف من الحروف، وذلك يفيد في معرفة المجرد والمزيد كما يفيد في البحث عن معرفة الكلمة في المعاجم.','ونظرًا لأن معظم الكلمات العربية مكونة من ثلاثة أحرف فقد اختاروا ثلاثة أحرف هي (الفاء والعين واللام) لوزن الكلمات وسموه (الميزان الصرفي) وجعلوا الحرف الأول من أصول الكلمة يقابله (الفاء) من حروف الميزان وسموه (فاء الكلمة)، والثاني يقابله (العين) وسموه (عين الكلمة)، والثالث يقابله (اللام) وسموه (لام الكلمة)، وجعلوا حروف الميزان مضبوطة بشكل حروف الموزون حركةً وسكونًا. وعلى هذا الأساس تكون كلمة (كتَبَ) على وزن (فَعَلَ)، وكلمة (علِم) على وزن (فَعِلَ)، وكلمة (عظُم) على وزن (فَعُلَ).','<b>أحكام الوزن:</b>','(1) إذا زادت أحرف الكلمة على ثلاثة وكلها أصلية مثل: (دحرجَ، زلزلَ، وسوسَ، بعثرَ) كررنا حرف اللام في الميزان ليوافق الموزون فيكون وزنها (فعلل).','(2) إذا كانت الزيادة ناشئة عن تضعيف حرف أصلي مثل: (قدّم، كبّر، حرّ، ضعّفنا) ما يقابله في الميزان فيكون وزنها (فعّل).','(3) إذا كانت الزيادة غير التضعيف قابلنا أصول الكلمة بحروف (فعل) وزدنا الحرف الزائد نفسه بترتيبه وحركته في الميزان مثل: أحسنَ وزنها (أفعلَ)، وصاحَبَ وزنها (فاعلَ)، وتدارَكَ وزنها (تفاعلَ)، وتقدّم وزنها (تفعّلَ)، وتزلزل وزنها (تفعلل)، واقشعرّ وزنها (افعلل)، وابتدأ وزنها (افتعل)، وانكسر وزنها (انفعل)، واستخرج وزنها (استفعل). وقد جمعت حروف الزيادة في كلمة (سألتمونيها).','(4) إذا حُذف من كلمة حرف حذفنا ما يقابله في الميزان مثل: (قِفْ) وزنها (عِلْ) لأن أصلها (وقَفَ) فحذفت فاء الكلمة في فعل الأمر، و(قُلْ) وزنها (فُلْ) لأن أصلها (قَوَلَ) فحذفت عين الكلمة، و(فِ) فعل أمر من (وفى) وزنها (عِ) لأن فاءه ولامه محذوفتان، و(خُذْ، كُلْ، مُرْ) على وزن (عُلْ) حيث حذفت فاء الكلمة منها. و(استقِمْ) بوزن (استفِلْ) حذفت عين الفعل.'],
sum:['الميزان الصرفي: فعل: فاء الكلمة وعين الكلمة ولام الكلمة.','تكرر اللام إذا زادت الأصول على ثلاثة.','التضعيف يقابله تكرار الحرف في الميزان.','الزائد يوزن بلفظه، ويحذف في الميزان ما حذف من الموزون.','حروف الزيادة: سألتمونيها.'],
qb:[
Q(1,'حروف الميزان الصرفي:',['فعل','كتب','قمر','نصر'],0,['صحيح.','مثال.','لا.','لا.'],''),
Q(1,'وزن «كتَبَ»:',['فَعَلَ','فَعِلَ','فَعُلَ','فعّل'],0,['صحيح.','لعلِم.','لعظُم.','لا.'],''),
Q(1,'وزن «علِم»:',['فَعِلَ','فَعَلَ','فَعُلَ','أفعل'],0,['صحيح.','لكتب.','لعظم.','لا.'],''),
Q(2,'وزن «دحرجَ»:',['فعلل','فعّل','أفعل','فاعل'],0,['صحيح: كررت اللام.','للتضعيف.','لا.','لا.'],''),
Q(2,'وزن «قدّم»:',['فعّل','فعلل','تفعّل','أفعل'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(2,'وزن «استخرج»:',['استفعل','افتعل','انفعل','تفاعل'],0,['صحيح.','لابتدأ.','لانكسر.','لتدارك.'],''),
Q(3,'وزن «قِفْ»:',['عِلْ','فِلْ','فعِ','أفعل'],0,['صحيح: حذفت الفاء.','لقُل.','لا.','لا.'],''),
Q(3,'كلمة جمعت حروف الزيادة:',['سألتمونيها','فعلتموها','كتبناها','دحرجتها'],0,['صحيح.','لا.','لا.','لا.'],'')]}
]});
})();


;
/* ===== ar39.js ===== */
(function(){const Q=BQ; const U=SUBJ_AR.units.find(u=>u.id==='a11')||SUBJ_AR.units[10]; U.lessons.push(
{t:'الكشف في المعجم',
long:['<b>المعجم اللغوي:</b> كتاب يشتمل على عدد كبير من مفردات اللغة يبين معانيها ويضبط بنيتها ويذكر مشتقات كل منها، وجمع التكسير للمفردات، وأخذ المضارع من الماضي، وصوغ المصدر من الفعل، ومعرفة مؤنث الكلمة. وتبين المعاجم الحروف واستعمالاتها ومعانيها.','<b>أ) أهم المعاجم اللغوية القديمة:</b> مختار الصحاح، أساس البلاغة، المصباح المنير، القاموس المحيط، لسان العرب.','<b>ب) أهم المعاجم الحديثة:</b> المنجد، منجد الطلاب، المعجم الوسيط، المعجم الكبير، المعجم الوجيز (والثلاثة الأخيرة من إخراج المجمع اللغوي بالقاهرة).','<b>ج) ترتيب المفردات في المعاجم:</b> هناك طريقتان.','<b>الطريقة الأولى (تتبعها كل المعاجم ماعدا القاموس المحيط):</b> ترتب الكلمات على حسب حروفها الهجائية الأصلية أي بتجريدها من الحروف الزائدة مع الابتداء بالحرف الأول من الكلمة ثم الثاني ثم الثالث، وتقسم الكلمات إلى ثمانية وعشرين بابًا بعدد حروف الهجاء (من الهمزة إلى الياء) وترتب الكلمات داخل كل باب حسب الحرف الثاني ثم الثالث. فلو بحثتَ في (المعجم الوسيط) أو (الوجيز) لوجدته يأتي بالفعل الماضي المجرد مضبوطًا بالشكل بين قوسين، ثم يضبط شرطة، وعليها ضمة إن كان مضارعه مضموم العين، وإن كان مفتوح العين يضبط فوق الشرطة فتحة، وإن كان مكسور العين يضبط تحت الشرطة كسرة، ثم يأتي بالمصدر من الفعل ثم يبين المعاني التي تؤديها هذه المادة في جميع تصريفاتها. وعند جمع التكسير يرمز إليه بحرف (ج) وعند الدلالة على تكرار الكلمة لمعنى جديد يكتب (و-). وإذا كان اللفظ أجنبيًّا وغُيّر فيه العرب بالزيادة أو النقصان أو القلب يستعمل (مُعَ) أي معرَّب، وإذا كان اللفظ الأجنبي قد دخل العربية دون تغيير كالأوكسجين، ويستعمل (د) أي دخيل. وإذا كان اللفظ قد أقره المجمع اللغوي يستعمل (مج) أي (مجمعي)، وإذا كان اللفظ قد استعمل في العصر الحديث وشاع استعماله في الحياة العامة يستعمل معه (مُحدَثة).','<b>الطريقة الثانية (القاموس المحيط):</b> رُتبت فيه الكلمات على حسب الحروف الأصلية أيضًا مجردة من أحرف الزيادة، ولكنه جعل الحرف الأخير أساسًا للباب، وجعل الحرف الأول أساسًا للفصل مع مراعاة الحرف الثاني في الكلمة على حسب ترتيب حروف الهجاء. ويرمز للجمع بالحرف (ج) وللموضوع بالحرف (ع) وللبلد بالحرف (د) وللقرية بالحرف (ة) وللشيء المعروف الحرف (م). ومثال تطبيقي لهذه الطريقة: لو بحثتَ عن (أمَلَ) تجدها في باب (اللام) فصل (الهمزة) لكن (ملأ) تأتي قبلها لأنها في باب (الهمزة) فصل (الميم).','<b>د) طريقة الكشف في المعاجم:</b> أولًا: لا بد من حفظ حروف الهجاء مرتبة. ثانيًا: ترد الكلمة إلى مفردها إن كانت مثناة أو جمعًا. ثالثًا: تأتي بالفعل الماضي إن كانت الكلمة من المشتقات أو مصدرًا أو فعلًا مضارعًا أو أمرًا. رابعًا: ترد الحروف المحذوفة من الكلمة فـ(قُلْ) أصلها (قول)، و(كُلْ) أصلها (أكل)، و(عِدْ) أصلها (وعد). خامسًا: يرد حرف العلة إلى أصله (الواو أو الياء) فـ(باع) أصله (بيع)، و(خاف) أصله (خوف)، و(سما) أصله (سمو)، وهكذا. كما يفك إدغام الحرف المضعف، فـ(عدّ) يصير (عدد).'],
sum:['المعاجم القديمة: مختار الصحاح، أساس البلاغة، المصباح المنير، القاموس المحيط، لسان العرب.','الحديثة: المنجد، منجد الطلاب، الوسيط، الكبير، الوجيز.','ترتيب المعاجم بالحرف الأول أصليًّا إلا القاموس المحيط فبالحرف الأخير.','عند الكشف: جرد الكلمة من الزوائد وردها لأصلها.'],
qb:[
Q(1,'معجم حديث:',['المعجم الوسيط','لسان العرب','القاموس المحيط','مختار الصحاح'],0,['صحيح.','قديم.','قديم.','قديم.'],''),
Q(1,'معجم قديم:',['لسان العرب','المنجد','منجد الطلاب','المعجم الوجيز'],0,['صحيح.','حديث.','حديث.','حديث.'],''),
Q(1,'الرمز (ج) في المعجم للـ:',['جمع التكسير','الجنس','الجزم','الجر'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(2,'المعجم الذي يرتب بحسب الحرف الأخير:',['القاموس المحيط','المعجم الوسيط','المعجم الوجيز','منجد الطلاب'],0,['صحيح.','بالحرف الأول.','بالحرف الأول.','بالحرف الأول.'],''),
Q(2,'الرمز (معرَّب) يدل على:',['لفظ أجنبي غيّره العرب','لفظ دخل دون تغيير','لفظ أقره المجمع','لفظ عربي'],0,['صحيح.','للدخيل.','لمجمعي.','لا.'],''),
Q(2,'«الأوكسجين» لفظ:',['دخيل','معرب','عربي أصيل','مجمعي'],0,['صحيح: دخل دون تغيير.','لم يعرب.','لا.','لا.'],''),
Q(3,'أصل «قُلْ» عند الكشف:',['قول','قال','قل','قيل'],0,['صحيح.','فعل ماض لكن الجذر قول.','لا.','لا.'],''),
Q(3,'للبحث عن «عدّ» نفك الإدغام فتصير:',['عدد','عدّ','عاد','أعد'],0,['صحيح.','لا.','لا.','لا.'],'')]}
);})();


;
/* ===== ar40.js ===== */
(function(){const Q=BQ; const U=SUBJ_AR.units.find(u=>u.id==='a11')||SUBJ_AR.units[10]; U.lessons.push(
{t:'إسناد الأفعال إلى الضمائر: السالم والمهموز والمضعف',
long:['<b>الضمائر التي يسند إليها الفعل نوعان:</b> (1) ضمائر متحركة وهي: تاء الفاعل، نا الفاعلين، نون النسوة. (2) ضمائر ساكنة وهي: ألف الاثنين، واو الجماعة، ياء المخاطبة. والفعل الماضي يسند إلى جميع الضمائر ماعدا ياء المخاطبة. أما المضارع والأمر فيسندان إلى: ألف الاثنين، واو الجماعة، ياء المخاطبة، نون النسوة، وتعرب الضمائر المسندة إليها الأفعال فاعلًا في محل رفع.','ينقسم الفعل من حيث بنيته إلى: صحيح ومعتل. وينقسم الصحيح إلى: سالم ومهموز ومضعَّف. وينقسم المعتل إلى: مثال وأجوف وناقص.','<b>(1) إسناد السالم والمهموز:</b> إذا أسند الفعل السالم أو المهموز سواء أكان ماضيًا أم مضارعًا أم أمرًا إلى ضمائر الرفع السابقة لا يحدث فيه تغيير، مثل: كتبتُ الدرسَ، كتبنا الدرسَ، كتبنَ الدرسَ، قرأتُ الكتابَ، قرأنا الكتابَ، قرأنَ الكتابَ. الفعل المهموز أوله تحذف همزته في فعل الأمر مثل: (كُلْ) من (أكل). ويقال: فهمتُ، فهمنا، فهمنَ، فهما، فهموا. والمضارع: يفهمان، يفهمون، تفهمين، يفهمن. والأمر: افهما، افهموا، افهمي، افهمن.','<b>(2) إسناد الفعل المضعَّف:</b> إذا أسند الفعل المضعف سواء أكان ماضيًا أم مضارعًا أم أمرًا إلى ضمائر الرفع المتحركة فُكَّ إدغامه، وهذه الضمائر هي: (تاء الفاعل، نا الفاعلين، ونون النسوة)، مثل: حجَّ: حجَجتُ، حجَجنا، حجَجنَ. وإذا أسند إلى ضمائر الرفع الساكنة وهي (ألف الاثنين، والواو، وياء المخاطبة) يبقى الإدغام مثل: حجَّا، حجُّوا، تحجِّين، حُجِّي.','<b>(3) إسناد الفعل المعتل إلى الضمائر:</b> يكون الفعل المعتل مثالًا مثل (وعد) أو أجوف مثل (قال) أو ناقصًا مثل (دعا، سعى). ولكل منها حكمه عند الإسناد.','<b>(أ) المثال:</b> هو ما كانت فاؤه واوًا أو ياء (وعد، يسر) سواء أكان ماضيًا أم مضارعًا أم أمرًا لا يحدث فيه تغيير عند إسناده إلى ضمائر الرفع، مثل: وعدتُ، وعدنا، وعدنَ، وعدا، وعدوا، تعدين. وتحذف فاء المثال من المضارع والأمر إذا كانت واوًا وعين مضارعه مكسورة (وعد، يعد، عِدْ، يَعِدُ)، فإن كانت عين المضارع مفتوحة أو مضمومة لم تحذف الفاء، مثل: (وجِل، يوجَل، أوجَل).','<b>(ب) الأجوف:</b> هو ما كانت عينه ألفًا أصلها واو أو ياء، مثل: قال يقول، باع يبيع. يحذف وسطه (عينه) سواء أكان ماضيًا أم مضارعًا أم أمرًا إذا أسند إلى ضمائر الرفع المتحركة (تاء الفاعل، نا الفاعلين، نون النسوة)، مثل (قال): قلتُ، قلنا، قلنَ. أما إذا أسند إلى ضمائر الرفع الساكنة (ألف الاثنين، الواو، ياء المخاطبة) لا يحذف وسطه، سواء أكان ماضيًا أم مضارعًا أم أمرًا، فنقول: صاما، يصومان، صومي، قالا، قالوا، تقولين، قولي.'],
sum:['الضمائر المتحركة: تاء الفاعل ونا ونون النسوة. الساكنة: ألف الاثنين وواو الجماعة وياء المخاطبة.','السالم والمهموز لا يتغيران عند الإسناد وتحذف همزة أمر بعض المهموز مثل كل.','المضعف يفك مع المتحركة ويدغم مع الساكنة.','المثال لا يتغير في الماضي وتحذف فاؤه الواوية في المضارع والأمر إذا كسرت عين المضارع.','الأجوف يحذف وسطه مع المتحركة فقط.'],
qb:[
Q(1,'الضمير الساكن:',['واو الجماعة','تاء الفاعل','نا الفاعلين','نون النسوة'],0,['صحيح.','متحرك.','متحرك.','متحرك.'],''),
Q(1,'الفعل الماضي لا يسند إلى:',['ياء المخاطبة','واو الجماعة','نون النسوة','تاء الفاعل'],0,['صحيح.','يسند.','يسند.','يسند.'],''),
Q(1,'«كتبنَ» الفعل:',['سالم لم يتغير','مضعف','أجوف','مهموز'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(2,'«حجَّ» مع تاء الفاعل:',['حجَجتُ','حجَّتُ','حجتُ','حاجتُ'],0,['صحيح: يفك الإدغام.','لا.','لا.','لا.'],''),
Q(2,'«حجَّ» مع واو الجماعة:',['حجُّوا','حجَجوا','حجوا','حجَّتوا'],0,['صحيح: يبقى الإدغام.','لا.','لا.','لا.'],''),
Q(2,'«وعد» مع ألف الاثنين:',['وعدا','عدا','وعَّدا','وعدتا'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(3,'«قال» مع نا الفاعلين:',['قلنا','قالنا','قولنا','قيلنا'],0,['صحيح: حذف الوسط.','لم يحذف.','لا.','لا.'],''),
Q(3,'«قال» مع واو الجماعة:',['قالوا','قلوا','قولوا','قيلوا'],0,['صحيح: لا يحذف مع الساكنة.','لا.','لا.','لا.'],'')]}
);})();


;
/* ===== ar41.js ===== */
(function(){const Q=BQ; const U=SUBJ_AR.units.find(u=>u.id==='a11')||SUBJ_AR.units[10]; U.lessons.push(
{t:'إسناد الفعل الناقص',
long:['الفعل الناقص هو ما كان آخره حرف علة (واوًا) مثل: (سرُوَ) أو ياء مثل (خشيَ) أو ألفًا أصلها واو مثل: (دعا) أو أصلها ياء مثل: (بنى). ويختلف حكمه عند الإسناد باختلاف نوعه (ماضيًا أو مضارعًا أو أمرًا) على النحو التالي:','<b>أولًا: إسناد الماضي الناقص:</b>','(1) إذا أسند الماضي الناقص إلى الضمائر غير واو الجماعة أي إلى (تاء الفاعل، نا الفاعلين، نون النسوة، ألف الاثنين)، وكان معتل الآخر بالواو أو الياء لم يحدث فيه تغيير مثل: (سرُوَ) نقول: سرُوتُ، سرُونا، سرُونَ، سرُوَا. وكذلك (خشِيَ): خشيتُ، خشينا، خشينَ، خشِيَا. أما إن كان معتلًا بالألف، فإن ألفه ترد إلى أصلها (الواو) أو (الياء) إن كانت ثالثة مثل: (دعا) دعوتُ، و(سعى) سعيتُ. وإن كانت رابعة قلبت ياء مثل: (أعطى) أعطيتُ، (اشترى) اشتريتُ.','(2) إذا كان الماضي الناقص المسند إلى واو الجماعة معتل الآخر بالألف حذفت الألف وفتح ما قبل واو الجماعة دائمًا، مثل: (دعا) دعَوا، (سعى) سعَوا، (اشترى) اشتروا، (اهتدى) اهتدَوا.','(3) وإذا كان معتل الآخر بالواو أو الياء حذف حرف العلة وضم ما قبل واو الجماعة، مثل: (خشِيَ) خشُوا، (سرُوَ) سرُوا.','<b>ثانيًا: إسناد المضارع الناقص وأمره:</b>','(1) إذا كان المضارع والأمر معتل الآخر بالواو أو الياء وأسند إلى ألف الاثنين أو نون النسوة لم يحدث فيه تغيير، مثل: (يدعو) مع ألف الاثنين (يدعوان) ومع نون النسوة (يدعون)، وفي الأمر: ادعُوا، ادعُونَ. ومثل: (يرمي) يرميان، يرمين، وفي الأمر: ارميا، ارمين.','(2) وإن كان المضارع أو الأمر معتل الآخر بالواو أو الياء وأسند إلى (واو الجماعة أو ياء المخاطبة) حذف حرف العلة وضم ما قبل واو الجماعة وكسر ما قبل ياء المخاطبة، مثل: (يرجو) مع واو الجماعة (يرجُون) ومع ياء المخاطبة (ترجِين) وفي الأمر: ارجُوا، ارجَي. ومثل: (يقضي) مع واو الجماعة (يقضُون) ومع ياء المخاطبة (تقضِين)، وفي الأمر (اقضُوا، اقضِي).','(3) وإن كان المضارع أو الأمر معتل الآخر بالألف وأسند إلى ألف الاثنين أو نون النسوة قلبت الألف ياء مثل: (يسعى) نقول: (يسعيان، يسعَيْنَ) و(اسعيا، اسعين).','(4) فإن أسند إلى (واو الجماعة أو ياء المخاطبة) حذفت الألف وفتح ما قبل الواو والياء مثل: (يسعَوْن، تسعَيْن) في المضارع و(اسعَوا، اسعَيْ) في الأمر.'],
sum:['الماضي الناقص مع غير واو الجماعة: الألف ترد لأصلها ثلاثية وتقلب ياء إن كانت رابعة فأكثر.','مع واو الجماعة: الألف تحذف وما قبلها مفتوح، والواو أو الياء تحذف وما قبلها مضموم.','المضارع والأمر مع واو الجماعة وياء المخاطبة: يحذف حرف العلة (الألف يبقى ما قبلها مفتوحًا).','مع ألف الاثنين ونون النسوة: الألف تقلب ياء.'],
qb:[
Q(1,'«دعا» مع تاء الفاعل:',['دعوتُ','دعيتُ','دعاتُ','دعتُ'],0,['صحيح: الألف ثالثة أصلها واو.','لا.','لا.','لا.'],''),
Q(1,'«سعى» مع تاء الفاعل:',['سعيتُ','سعوتُ','سعاتُ','سعتُ'],0,['صحيح.','أصلها ياء.','لا.','لا.'],''),
Q(1,'«أعطى» مع تاء الفاعل:',['أعطيتُ','أعطوتُ','أعطاتُ','أعطتُ'],0,['صحيح: الألف رابعة تقلب ياء.','لا.','لا.','لا.'],''),
Q(2,'«دعا» مع واو الجماعة:',['دعَوا','دعُوا','دعاوا','دعيوا'],0,['صحيح: تحذف الألف ويبقى الفتح.','لا.','لا.','لا.'],''),
Q(2,'«خشِيَ» مع واو الجماعة:',['خشُوا','خشَوا','خشيوا','خشِوا'],0,['صحيح: يضم ما قبل الواو.','لا.','لا.','لا.'],''),
Q(2,'«يدعو» مع ألف الاثنين:',['يدعوان','يدعان','يدعيان','يدعوا'],0,['صحيح: لا تغيير.','لا.','لا.','لا.'],''),
Q(3,'«يرجو» مع ياء المخاطبة:',['ترجِين','ترجُون','ترجوين','ترجين بالفتح'],0,['صحيح.','للواو.','لا.','لا.'],''),
Q(3,'«يسعى» مع ألف الاثنين:',['يسعيان','يسعوان','يسعان','يسعَوان'],0,['صحيح: الألف تقلب ياء.','لا.','لا.','لا.'],'')]}
);})();


;
/* ===== ar42.js ===== */
(function(){const Q=BQ; const U=SUBJ_AR.units.find(u=>u.id==='a11')||SUBJ_AR.units[10]; U.lessons.push(
{t:'المصدر وصوغه وعمله',
long:['المصدر اسم جامد يدل على الحدث مجردًا من الزمن؛ فكلمة (قرأ) تدل على القراءة في زمن مضى، أما (القراءة) فهي الحدث المجرد من الزمن. ويصاغ المصدر من الفعل الثلاثي والرباعي والخماسي والسداسي.','<b>مصدر الثلاثي:</b> ليس لمصدره قاعدة ثابتة؛ فهو يأتي على أوزان كثيرة، والمرجع في ذلك السماع وكتب اللغة، فمصدر كتب (كتابة) وجلس (جلوس) وسهل (سهولة) وأخذ (أخذ). ولكن هناك أوزانًا غالبة في مصادر بعض الأفعال الثلاثية، مثل: (فِعالة) بالنسبة للحرف: صناعة، زراعة، تجارة، و(فَعَلان) للحركة: طيران، غليان، دوران، و(فُعْلة) للون: حمرة، خضرة، صفرة، و(فُعال) للمرض: زكام، سعال، وللصوت: صراخ، بكاء، مواء.','<b>مصدر الرباعي:</b> له أوزان قياسية لا تتخلف، فالفعل الرباعي محصور في الأوزان الأربعة: أفعل مثل أحسن، فعّل مثل علّم، فاعل مثل جادل، فعلل مثل دحرج وزلزل.','(أ) إن كان على وزن (أفعل) فمصدره (إفعال) مثل: أكرم: إكرام، أعلن: إعلان. وإن كانت فاؤه واوًا قلبت ياء في المصدر مثل: أوجد: إيجاد، أوعد: إيعاد.','(ب) وإن كان على وزن (فعّل) فمصدره (تفعيل) مثل: علّم: تعليم، نظّم: تنظيم، درّب: تدريب. لكن إذا كان آخره حرف علة حذف وعوض عنه التاء المربوطة في آخره مثل: ربّى: تربية، زكّى: تزكية.','(ج) وإن كان على وزن (فاعل) فمصدره (فِعالاً أو مفاعلة) مثل: جادل: جدالاً أو مجادلة.','(د) وإن كان على وزن (فعلل) فمصدره (فعللة) مثل: دحرج: دحرجة، بعثر: بعثرة. لكن إن كان مضعفًا أي أوله وثالثه متماثلان وثانيه ورابعه متماثلان مثل زلزل، فيجوز فيه أيضًا (فِعْلال) مثل: زلزال.','<b>مصدر الخماسي:</b> إن كان مبدوءًا بتاء مثل (تقدّم) يضم ما قبل آخره فقط فمصدر تقدّم: تقدُّم، ومصدر تعاون: تعاون. وإذا كان معتل الآخر فيكسر ما قبل آخره وتقلب ألفه ياء مثل: تعالى: تعاليًا. وإن كان مبدوءًا بهمزة الوصل مثل: انتصر فيكسر ثالثه وتزاد ألف قبل آخره: انتصار، ومثل ارتفع: ارتفاع.','<b>مصدر السداسي:</b> يعامل معاملة الخماسي المبدوء بهمزة الوصل أي يكسر ثالثه وتزاد ألف قبل آخره مثل: استخرج: استخراج، استفهم: استفهام. وإذا كانت عينه ألفًا حذفت وعوض عنها تاء مربوطة في الآخر مثل: استقام: استقامة، استعان: استعانة. وإن كانت لامه ألفًا قلبت همزة في المصدر مثل: استدعى: استدعاء.','<b>عمل المصدر:</b> (1) يعمل المصدر عمل فعله اللازم فيرفع فاعلاً مثل: صبرًا على الجهاد. (2) كما يعمل عمل فعله المتعدي فيرفع فاعلاً وينصب مفعولاً به مثل: إتقانُ الإنسانِ عملَه واجبٌ. (3) إن جاء المصدر من فعل ينصب مفعولين فإن المصدر ينصبهما أيضًا مثل: واجبُ القاضي إعطاءُ المظلومِ حقَّه.','<b>شرط عمل المصدر:</b> يعمل المصدر عمل فعله إذا توافر فيه أحد الشرطين: (1) أن يكون نائبًا عن فعله سواء أكان نائبًا عن فعل الأمر مثل: صبرًا أي اصبر، أم نائبًا عن فعل مضارع مثل: تحيةً وسلامًا. (2) أن يصح تقديره بـ(أنْ والفعل) إذا أريد المضي أو الاستقبال مثل: سرّني نجاحك أي أن نجحت، و(ما والفعل) إن أريد الحال مثل: أسعدني حضورك الدرس الآن أي ما تحضر.'],
sum:['المصدر اسم يدل على الحدث دون زمن.','الثلاثي سماعي بأوزان غالبة. الرباعي قياسي.','أفعل: إفعال. فعّل: تفعيل. فاعل: فعال أو مفاعلة. فعلل: فعللة.','الخماسي والسداسي: كسر الثالث وزيادة ألف قبل الآخر.','يعمل المصدر عمل فعله إذا ناب عنه أو صح تقديره بأن أو ما والفعل.'],
qb:[
Q(1,'مصدر «أكرم»:',['إكرام','تكريم','كرامة','مكارمة'],0,['صحيح: أفعل ← إفعال.','لفعّل.','سماعي.','لفاعل.'],''),
Q(1,'مصدر «علّم»:',['تعليم','إعلام','علام','معلمة'],0,['صحيح.','لأعلم.','لا.','لا.'],''),
Q(1,'مصدر «دحرج»:',['دحرجة','دحراج','تدحريج','إدحارج'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(2,'مصدر «انتصر»:',['انتصار','نصر','تنصير','انتصارة'],0,['صحيح: كسر الثالث وزيادة ألف.','هو مصدر الثلاثي.','لا.','لا.'],''),
Q(2,'مصدر «استقام»:',['استقامة','استقام','استيقام','قيام'],0,['صحيح: الألف تحذف وتعوض بتاء.','لا.','لا.','لا.'],''),
Q(2,'مصدر «استدعى»:',['استدعاء','استدعاية','استدعو','استداع'],0,['صحيح: ألف اللام تقلب همزة.','لا.','لا.','لا.'],''),
Q(3,'«صبرًا على الجهاد» المصدر ناب عن:',['فعل الأمر','فعل ماض','فعل مضارع مرفوع','اسم فاعل'],0,['صحيح: أي اصبر.','لا.','لا.','لا.'],''),
Q(3,'مصدر «ربّى»:',['تربية','تربّي','ربّاء','تربيل'],0,['صحيح: يعوض عن الياء المحذوفة بالتاء.','لا.','لا.','لا.'],'')]}
);})();


;
/* ===== ar43.js ===== */
(function(){const Q=BQ; const U=SUBJ_AR.units.find(u=>u.id==='a11')||SUBJ_AR.units[10]; U.lessons.push(
{t:'المصدر الميمي واسم المرة والهيئة والمصدر الصناعي والمؤول',
long:['<b>المصدر الميمي:</b> هو مصدر مبدوء بميم زائدة لغير المفاعلة، كقوله تعالى: ﴿قُلْ إِنَّ صَلَاتِي وَنُسُكِي وَمَحْيَايَ وَمَمَاتِي لِلَّهِ رَبِّ الْعَالَمِينَ﴾.','<b>صوغه:</b> (1) يصاغ من الفعل الثلاثي على وزن (مَفْعَل) مثل: مَدخَل، مَخرَج، مَلعَب بمعنى دخول وخروج ولعب، إلا إذا كان مثالًا صحيح الآخر محذوف الفاء في المضارع فيصاغ على وزن (مَفعِل) مثل: حافظ على مَوعِدِك أي وعدك. (2) ويصاغ من غير الثلاثي على وزن مضارعه مع إبدال حرف المضارعة ميمًا مضمومة وفتح ما قبل الآخر، مثل: الحقل شائق من المبتدَأ إلى المنتهَى. (3) قد تزاد على المصدر الميمي تاء مربوطة في آخره مثل: مَنفعة، محبّة، مودّة، ميسرة، مسرّة.','<b>اسم المرة:</b> مصدر يدل على وقوع الحدث مرة واحدة، ويكون على وزن (فَعْلة) إذا كان فعله ثلاثيًا مثل: شربَ الرجل شَرْبةً، طعنت العدو طعنةً. وإذا كان الفعل غير ثلاثي جاء على وزن المصدر بزيادة تاء في آخره مثل: كبّرتُ تكبيرةً، سبحتُ تسبيحةً. وإذا كان المصدر الأصلي مختومًا بتاء وصف بكلمة (واحدة) للدلالة على المرة مثل: دعوتُه دعوةً واحدةً.','<b>اسم الهيئة:</b> مصدر يدل على هيئة الفعل حين وقوعه، ويصاغ من الثلاثي على وزن (فِعْلة) مثل: لا تمشِ مِشْيةَ المختال، اجلس جِلْسةَ المتأدب. وليست له صيغة قياسية من غير الثلاثي، ويدل على الهيئة بالوصف أو بالإضافة، مثل: انتفض الشعب انتفاضةً هائلةً.','<b>المصدر الصناعي:</b> اسم تلحقه ياء مشددة تليها تاء مربوطة للدلالة على معنى المصدر، مثل: الاستعمار عدو البشرية، الإنسانية عون للضعيف، الحرية هدف الأحرار، الوطنية العمل بإخلاص.','<b>الفرق بين المصدر الصناعي والاسم المنسوب:</b> المصدر الصناعي اسم جامد فمعنى (القومية) ترابط الأمة ومعنى (الوطنية) حب الوطن. أما الاسم المنسوب الذي تلحقه الياء المشددة والتاء فهو مثل المشتقات بالتأويل، فـ(الفتاة المصرية) منسوبة إلى مصر و(النهضة التعليمية) منسوبة إلى التعليم، فهي صفات وليست مصادر صناعية.','<b>المصدر الصريح والمؤول:</b> المصدر الصريح يذكر بلفظه في الكلام مثل: يسرّني نجاحك. والمصدر المؤول يؤخذ من: (1) أنْ والفعل مثل: يريد الشعب أن يتحرر أي التحرر. (2) ما والفعل مثل: أعجبت بما قدمت من خير أي بتقديمك. (3) أنّ واسمها وخبرها مثل: عرفت أنك مخلص أي إخلاصك.','<b>إعراب المصدر المؤول:</b> يعرب إعراب المصدر الصريح الذي يحل محله: مبتدأ ﴿وَأَن تَصُومُوا خَيْرٌ لَكُمْ﴾ أي صيامكم خير لكم. خبرًا مثل: الصواب ما قلت أي قولك. فاعلًا مثل: سرّني أن ظهر الحق. نائب فاعل مثل: كتب علينا أن نجاهد. مفعولًا به مثل: أحب أن أزورك. مجرورًا بحرف الجر مثل: أعجبت بما صنعت أي بصنعتك.'],
sum:['المصدر الميمي: مبدوء بميم زائدة، ثلاثيه على مفعل.','اسم المرة: فعلة. اسم الهيئة: فعلة بكسر الفاء.','المصدر الصناعي: ياء مشددة وتاء مربوطة، اسم جامد يدل على المعنى.','المؤول من: أن والفعل، ما والفعل، أن واسمها وخبرها، ويعرب حسب موقعه.'],
qb:[
Q(1,'«مَدخَل» مصدر:',['ميمي','صناعي','مرة','هيئة'],0,['صحيح: ميم زائدة بمعنى دخول.','لا.','لا.','لا.'],''),
Q(1,'اسم المرة من «شرب»:',['شَرْبة','شِرْبة','شارب','مشرب'],0,['صحيح.','الهيئة.','اسم فاعل.','ميمي أو اسم مكان.'],''),
Q(1,'اسم الهيئة من «جلس»:',['جِلْسة','جَلْسة','جلوس','مجلس'],0,['صحيح.','للمرة.','المصدر الأصلي.','ميمي.'],''),
Q(2,'«الإنسانية» مصدر:',['صناعي','ميمي','مؤول','مرة'],0,['صحيح: ياء مشددة وتاء.','لا.','لا.','لا.'],''),
Q(2,'«كبّرتُ تكبيرةً» اسم:',['مرة','هيئة','صناعي','ميمي'],0,['صحيح: غير ثلاثي بزيادة تاء.','لا.','لا.','لا.'],''),
Q(2,'«عرفت أنك مخلص» المصدر المؤول يقدّر:',['إخلاصك','مخلصك','أن تخلص','عرفانك'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(3,'إعراب «أن تصوموا» في ﴿وأن تصوموا خير لكم﴾:',['مصدر مؤول في محل رفع مبتدأ','في محل نصب','في محل جر','في محل رفع فاعل'],0,['صحيح: أي صيامكم.','لا.','لا.','لا.'],''),
Q(3,'«أعجبت بما صنعت» المؤول في محل:',['جر بالباء','رفع','نصب مفعول','رفع خبر'],0,['صحيح.','لا.','لا.','لا.'],'')]}
);})();


;
/* ===== ar44.js ===== */
(function(){const Q=BQ; const U=SUBJ_AR.units.find(u=>u.id==='a11')||SUBJ_AR.units[10]; U.lessons.push(
{t:'المشتقات: اسم الفاعل وصيغ المبالغة',
long:['الاشتقاق أخذ كلمة أو أكثر من كلمة أخرى مع التناسب بينهما في المعنى والتغيير في اللفظ. والمشتق هو ما أخذ من غيره ودل على شيء موصوف بصفة. والاشتقاق يدل على مرونة اللغة العربية ويزيدها كثرة في المفردات وثروة في المعاني. فكلمة (كتب) يشتق منها: كاتب، مكتوب، مكتاب، مكتب.','المشتقات هي: اسم الفاعل، صيغ المبالغة، اسم المفعول، الصفة المشبهة، اسم التفضيل، اسم الزمان واسم المكان، اسم الآلة.','<b>اسم الفاعل:</b> اسم مشتق للدلالة على من وقع منه الفعل أو قام به مثل: كاتب، مُخرِج، متعلِّم.','<b>صوغه:</b> (أ) يصاغ من الفعل الثلاثي على وزن (فاعل) مثل: فهم: فاهم، علم: عالم. فإن كانت عين الفعل ألفًا قلبت همزة في اسم الفاعل مثل: قال: قائل، باع: بائع. وصام: صائم. وإن دل على مؤنث لحقته تاء التأنيث مثل: قائلة، بائعة، صائمة، كما يثنى (صائمان) ويجمع جمعًا سالمًا (صائمون). (ب) ويصاغ من غير الثلاثي على وزن المضارع مع إبدال حرف المضارعة ميمًا مضمومة وكسر ما قبل الآخر مثل: انتصر: منتصِر، استخرج: مستخرِج، استعان: مستعين، وللمؤنث منتصرة ومستعينة.','<b>إعراب اسم الفاعل:</b> يعرب حسب موقعه في الجملة مرفوعًا أو منصوبًا أو مجرورًا مفردًا أو مثنى أو جمعًا فيكون مبتدأ مثل: الصانع ماهر، وفاعلًا مثل: نجح المجتهد، ومفعولًا به مثل: أكرمت الفائز، وحالًا مثل: جاء القطار مسرعًا، ونعتًا مثل: أكرمت التلاميذ الفائقين.','<b>صيغ المبالغة:</b> اسم مشتق يدل على ذات وقع منها الفعل بكثرة، فهي بمعنى اسم الفاعل مع المبالغة في الوصف، وتصاغ من الفعل الثلاثي ومن غيره نادرًا. وهي على أوزان (فَعُول: صبور) و(فَعَّال: علام) و(مِفْعال: مهذار) و(فَعِيل: سميع) و(فَعِل: حذر). وتعرب على حسب موقعها في الجملة وتتصل بها تاء التأنيث والتثنية والجمع.','<b>عمل اسم الفاعل وصيغة المبالغة:</b> يعمل كل منهما عمل فعلهما المبني للمعلوم، فإن كان فعلهما لازمًا رفعا الفاعل، وإن كان متعديًا نصبا المفعول أو المفعولين.','<b>شرط عملهما في حالتين:</b> (1) أن يكون كل منهما محلى بـ(أل) ويعملان مطلقًا سواء أكانا للحال أم للاستقبال أم للمضي مثل: الله الغافر الذنوب. (2) أن يكون كل منهما مجردًا من (أل) وحينئذ يعملان بشرطين: (أ) أن يكونا للحال أو الاستقبال مثل: محمد قارئ درسه. فلو كانا للمضي فلا يعملان، ولذلك لا يجوز أن تقول: محمد كاتب درسه أمس. (ب) أن يعتمدا على استفهام أو نفي أو مبتدأ أو موصوف، مثل: أفاهم أخوك الدرس؟ ما مقدام إلا الشجاع. الدولة مانحة المتفوقين جوائز. هذا طالب فاهم درسه.','<b>اسم المفعول:</b> اسم مشتق من الفعل المبني للمجهول للدلالة على من وقع عليه الفعل مثل: الدرس مكتوب. فكلمة (مكتوب) اسم مفعول من (كُتِب) يدل على ما وقعت عليه الكتابة وهو الدرس.','<b>صوغه:</b> (1) يصاغ من الفعل الثلاثي الصحيح العين واللام على وزن (مفعول) مثل: منصور من نُصر، ومحمود من حُمد، ومطلوب من طُلب. (2) إن كان الفعل معتل العين بالواو كان اسم المفعول على مثال (مقول) مثل: مصون، مخوف. (3) وإن كان معتل العين بالياء جاء اسم المفعول على مثال (مبيع) مثل: مدين، معيب، مهيب. (4) وإن كان معتل اللام بالواو جاء اسم المفعول على مثال (مدعوّ) مثل: مرجوّ، مغزوّ. (5) وإن كان معتلًا بالياء جاء على مثال (مقضيّ) مثل: مبنيّ، مخشيّ، مرميّ. (6) وإن كان الفعل زائدًا على ثلاثة أحرف جاء اسم المفعول منه بوزن مضارعه مع إبدال حرف المضارعة ميمًا مضمومة وفتح ما قبل الآخر مثل: مستخرَج، مُخرَج، مبتدَأ، مستعان.','<b>عمل اسم المفعول:</b> يعمل اسم المفعول عمل فعله المبني للمجهول، فإن كان فعله متعديًا لمفعول واحد رفع نائب فاعل مثل: هذا رجل محترم رأيُه، فرأيه نائب فاعل لاسم المفعول محترم.'],
sum:['اسم الفاعل: ثلاثيه فاعل وغيره بمضارعه مع ميم مضمومة وكسر ما قبل الآخر.','صيغ المبالغة: فعول، فعّال، مفعال، فعيل، فعِل.','العمل: مع أل مطلقًا، ومع التجرد بشرطين: الحال أو الاستقبال، والاعتماد على استفهام أو نفي أو مبتدأ أو موصوف.','اسم المفعول: ثلاثيه مفعول وغيره بمضارعه مع ميم مضمومة وفتح ما قبل الآخر.'],
qb:[
Q(1,'اسم الفاعل من «قال»:',['قائل','قالل','قايل','مقول'],0,['صحيح: العين الألف تقلب همزة.','لا.','لا.','اسم مفعول.'],''),
Q(1,'اسم الفاعل من «انتصر»:',['منتصِر','منتصَر','ناصر','مُنصِر'],0,['صحيح.','اسم مفعول.','للثلاثي.','لا.'],''),
Q(1,'وزن «صبور»:',['فَعول','فَعّال','فعيل','مفعال'],0,['صحيح: صيغة مبالغة.','علام.','سميع.','مهذار.'],''),
Q(2,'اسم المفعول من «نُصر»:',['منصور','ناصر','منصِر','نصير'],0,['صحيح.','اسم فاعل.','لا.','صفة أو مبالغة.'],''),
Q(2,'اسم المفعول من «بيع»:',['مبيع','مبوع','بائع','مبيوع'],0,['صحيح: معتل العين بالياء.','لا.','اسم فاعل.','لا.'],''),
Q(2,'اسم المفعول من «استخرج»:',['مستخرَج','مستخرِج','مخرَج','مخروج'],0,['صحيح: فتح ما قبل الآخر.','اسم فاعل.','لا.','لا.'],''),
Q(3,'لا يعمل اسم الفاعل المجرد من أل في:',['محمد كاتب درسه أمس','محمد قارئ درسه الآن','أفاهم أخوك الدرس؟','ما مقدام إلا الشجاع'],0,['صحيح: للمضي.','للحال.','اعتماد على استفهام.','اعتماد على نفي.'],''),
Q(3,'«رأيُه» في «هذا رجل محترم رأيه»:',['نائب فاعل لاسم المفعول','فاعل','مفعول به','مبتدأ'],0,['صحيح.','للمبني للمعلوم.','لا.','لا.'],'')]}
);})();


;
/* ===== ar45.js ===== */
(function(){const Q=BQ; const U=SUBJ_AR.units.find(u=>u.id==='a11')||SUBJ_AR.units[10]; U.lessons.push(
{t:'عمل اسم المفعول والصفة المشبهة',
long:['<b>تتمة عمل اسم المفعول:</b> (2) يرفع نائب فاعل وينصب مفعولًا به إن كان فعله متعديًا لمفعولين مثل: أممنوحٌ المتفوقُ جائزةً؟ فالمتفوق نائب فاعل لاسم المفعول وهو المفعول الأول في الأصل وجائزة مفعول به ثان. (3) إن كان فعله لازمًا كان نائب الفاعل الجار والمجرور أو الظرف المختص أو المصدر المختص، مثل: الحقُّ معتمَدٌ عليه، أمسافرٌ اليومَ القادمُ، أمقبولٌ إقبالٌ شديدٌ على التعليم؟','<b>شرط عمل اسم المفعول:</b> (1) يعمل اسم المفعول العمل السابق بشرط أن يكون محلى بـ(أل) مثل: المحترمُ رأيةً زعيمٌ. (2) وإن كان مجردًا من (أل) يشترط أن يدل على الحال أو الاستقبال وأن يعتمد على نفي مثل: ما مأمورٌ بغير الصدق، أو استفهام مثل: أمفهومٌ الدرس؟ أو مبتدأ مثل: المرأة مسموعٌ رأيُها في الإسلام، أو موصوف مثل: هذا تلميذٌ مهذّبٌ خُلقُه.','ملحوظة: قد يتجرد اسم المفعول من الدلالة على ما وقع عليه الفعل فلا عمل له مثل: ذهبت إلى المؤسسة، انظر إلى المستقبل، المثقف محبوب.','<b>الصفة المشبهة:</b> هي اسم مشتق من الفعل الثلاثي اللازم للدلالة على الذي قام بالفعل على وجه الثبوت، مثل: هذه الفتاة كريمة، هذا الجندي شجاع. فكلمة (كريمة) تدل على صفة ثابتة في الفتاة، وكلمة (شجاع) تدل على صفة ثابتة في الجندي. ويسمى هذا النوع من المشتقات صفة مشبهة لأنها تشبه اسم الفاعل في دلالتها على ذات قام بها الفعل، ولكن هناك فرقًا بينهما: فاسم الفاعل يفيد الحدوث والتجدد، وهي تدل على الثبوت والدوام.','<b>صوغها:</b> لا تصاغ الصفة المشبهة إلا من الفعل الثلاثي اللازم، ولها أوزان مختلفة: (1) وزن (فَعِل) للمذكر و(فَعِلة) للمؤنث من الأفعال الدالة على فرح أو حزن مثل: فرِح وفرِحة، قلِق وقلِقة. (2) وزن (أفعل) للمذكر و(فعلاء) للمؤنثة من الأفعال الدالة على لون أو عيب أو حلية مثل: أزرق وزرقاء، أعرج وعرجاء، أرقش ورقشاء. (3) وزن (فَعلان) للمذكر و(فعلى) للمؤنثة من الأفعال الدالة على خلو أو امتلاء مثل: جوعان وجوعى، ريان وريّا، عطشان وعطشى. (4) ولها أوزان كثيرة من الفعل الثلاثي اللازم الذي على وزن (فَعُل) منها: فَعيل مثل: شريف، عظيم، كريم من شرُف وعظُم وكرُم. فُعال مثل: شجاع، فرات. فَعْل مثل: صعب، شهم، ضخم. فَعال مثل: جبان، حصان. فَعَل مثل: حسن، بطل. فُعْل مثل: صلب. (5) وتأتي الصفة المشبهة من بعض الأفعال الثلاثية اللازمة التي على وزن (فَعَل) مثل: طيب، سيد، ميت، حلو، مرّ، شيخ، وكما جاء بعضها على وزن (فاعل) مثل: طاهر النفس، صافي الطبع، أو على وزن (مفعول) مثل: موفور الذكاء.','<b>عمل الصفة المشبهة:</b> معمول الصفة المشبهة هو الاسم الذي يليها وله ثلاث حالات: (1) يكون مرفوعًا على أنه فاعل مثل: دخلت بستانًا جميلاً منظره. (2) يكون منصوبًا على أنه تمييز مثل: زارني صديق عظيم خلقًا. (3) يكون مجرورًا بالإضافة إذا كان مقترنًا بـ(أل) مثل: الجندي شجاعُ القلب.','<b>اسم التفضيل:</b> اسم مشتق على وزن (أفعل) للدلالة على أن شيئين اشتركا في صفة وزاد أحدهما على الآخر في هذه الصفة، ومؤنثه (فُعلى) مثل: أكبر وكُبرى، فنقول: محمد أكبر من أحمد، وفاطمة كبرى البنات. ويسمى ما قبل اسم التفضيل (مفضّلًا) وهو محمد أو فاطمة وما بعده (مفضّلًا عليه) وهو أحمد أو البنات.','<b>صوغه:</b> يصاغ اسم التفضيل من الفعل الذي يجوز التعجب منه مباشرة وهو الفعل: الثلاثي، التام، المتصرف، المثبت، القابل للتفاوت، المبني للمعلوم، وليس الوصف منه على وزن (أفعل) الذي مؤنثه (فعلاء). فإن استوفى هذه الشروط يصاغ منه اسم التفضيل مباشرة مثل: العلم أنفع من المال، الطائرة أسرع من القطار. ويجوز أن تأتي بـ(أشد) أو (أكثر) من فعل مساعد تأتي بعده بمصدر هذا الفعل.'],
sum:['اسم المفعول المتعدي لاثنين يرفع نائب فاعل وينصب مفعولًا.','شرط عمله: أل، أو الاعتماد مع الحال أو الاستقبال.','الصفة المشبهة: من الثلاثي اللازم وتدل على الثبوت.','أوزانها: فعل/فعلة، أفعل/فعلاء، فعلان/فعلى، وفعيل وغيرها.','اسم التفضيل: أفعل ومؤنثه فعلى، ويصاغ مما يجوز التعجب منه مباشرة.'],
qb:[
Q(1,'الصفة المشبهة تدل على:',['الثبوت والدوام','الحدوث والتجدد','المبالغة','الآلة'],0,['صحيح.','اسم الفاعل.','صيغ المبالغة.','لا.'],''),
Q(1,'مؤنث «أزرق»:',['زرقاء','زرقة','زرقى','مزرقة'],0,['صحيح: أفعل/فعلاء للألوان.','لا.','لا.','لا.'],''),
Q(1,'مؤنث «عطشان»:',['عطشى','عطشانة','عطشاء','عاطشة'],0,['صحيح: فعلان/فعلى.','لا.','لا.','لا.'],''),
Q(2,'«فرِح» وزنها وهي صفة مشبهة:',['فَعِل','فاعل','فعول','أفعل'],0,['صحيح: يدل على فرح.','لا.','لا.','لا.'],''),
Q(2,'«الجندي شجاعُ القلبِ» القلب:',['مضاف إليه مجرور','فاعل','تمييز','مفعول به'],0,['صحيح: إضافة مع أل.','لا.','لا.','لا.'],''),
Q(2,'«زارني صديق عظيم خلقًا» «خلقًا»:',['تمييز','فاعل','مفعول به','حال'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(3,'مؤنث اسم التفضيل «أكبر»:',['كبرى','كبيرة','كبراء','أكبرة'],0,['صحيح: فعلى.','لا.','لا.','لا.'],''),
Q(3,'اسم المفعول «ممنوح» من فعل متعد لاثنين ينصب:',['مفعولًا ثانيًا','فاعلًا','حالًا','تمييزًا'],0,['صحيح: ويرفع نائب فاعل.','لا.','لا.','لا.'],'')]}
);})();


;
/* ===== ar46.js ===== */
(function(){const Q=BQ; const U=SUBJ_AR.units.find(u=>u.id==='a11')||SUBJ_AR.units[10]; U.lessons.push(
{t:'اسم التفضيل (صوغه واستعمالاته) واسما الزمان والمكان',
long:['<b>صوغ اسم التفضيل (تتمة):</b> (1) إن استوفى الفعل الشروط صيغ منه مباشرة. وإذا لم يستوفها يؤتى بـ(أشد) أو (أكثر) أو نحوهما، ويكون المصدر الصريح بعدها منصوبًا على أنه تمييز، فتقول: العلم أكثر نفعًا من المال، الطائرة أعظم سرعةً من القطار. (2) إذا كان الفعل زائدًا على الثلاثة أو كان الوصف منه على (أفعل - فعلاء) فإننا نأتي باسم التفضيل من فعل مساعد مستوفٍ للشروط ويعرب المصدر الصريح بعده تمييزًا، مثل: القاهرة أكثر ازدحامًا من الإسكندرية، الدم أشد حمرة من الورد. (3) فإن كان الفعل المفاضل فيه منفيًا أو مبنيًا للمجهول أتينا باسم تفضيل من فعل مناسب مستوفٍ للشروط وجئنا بمصدر الفعل بعده مؤولًا مثل: الوطني أجدر ألا يخون وطنه.','<b>ملحوظة:</b> لا يأتي اسم التفضيل من الفعل الناقص مثل (كان) وأخواتها، ولا الفعل الجامد مثل (عسى ونعم وبئس)، ولا الفعل غير القابل للتفاوت مثل (مات، فنِيَ).','<b>استعمالات اسم التفضيل (أربع حالات):</b>','(1) أن يكون مجردًا من (أل) والإضافة: يجب إفراده وتذكيره، ويذكر بعده المفضل عليه مجرورًا بـ(من) مثل: هذه الطالبة أكبر من أختها، هاتان الزهرتان أجمل من غيرهما، المحمدون أكرم من طارق.','(2) أن يكون مقترنًا بـ(أل): تجب مطابقته للمفضل في الإفراد والتثنية والجمع والتذكير والتأنيث ولا يذكر المفضل عليه، مثل: المجتهد هو الأفضل، المجتهدان هما الأفضلان، المجتهدون هم الأفضلون، المجتهدة هي الفضلى، المجتهدات هن الفضليات.','(3) أن يكون مضافًا إلى نكرة: فيلزم الإفراد والتذكير ويكون المفضل عليه (المضاف إليه) مطابقًا للمفضل والعدد مثل: المكافح أحسن رجل، المكافحان أحسن رجلين، المكافحون أحسن رجال، المكافحة أفضل فتاة.','(4) أن يكون مضافًا إلى معرفة: فيجوز أن يلزم الإفراد والتذكير وأن يكون مطابقًا كالمقترن بـ(أل) مثل: الوالدة أعلى النساء قدرًا أو عُليا النساء قدرًا، الوالدتان أعلى النساء أو عُليَا النساء.','<b>اسم الزمان:</b> اسم مشتق للدلالة على زمان وقوع الفعل مثل: مبدأ العمل الثامنة صباحًا أي وقت بدايته، ومنتهى العمل الثالثة أي وقت نهايته.','<b>اسم المكان:</b> اسم مشتق للدلالة على مكان وقوع الفعل مثل: مدخل المدرسة نظيف أي مكان دخولها. وملتقى اللاعبين النادي أي مكان التقائهم. ونميز اسم الزمان عن اسم المكان بمعنى الجملة، فإذا قلنا: الصباح مطلع الشمس فهو اسم زمان، وإن قلنا: الشرق مطلع الشمس كان اسم مكان.','<b>صوغهما من الثلاثي على وزنين:</b> (أ) مَفْعَل (بفتح العين) إذا كان الفعل معتل الآخر مثل: مسعى، ملهى، أو كان الفعل صحيح الأول والآخر مفتوح العين في المضارع أو مضمومها مثل: ملعب، مطبخ. وقد تأتي صيغة (مفعلة) مقترنة بالتاء المربوطة مثل: مدرسة، مزرعة، مكتبة. (ب) مَفْعِل (بكسر العين) إذا كان الفعل صحيح الأول والآخر مكسور العين في المضارع مثل: منزل، مرجع، أو كان الفعل معتل الفاء (مثالًا) صحيح الآخر مثل: موعد، موضع.','<b>من غير الثلاثي:</b> يصاغان على وزن اسم المفعول منه أي بإبدال حرف المضارعة ميمًا مضمومة وفتح ما قبل الآخر مثل: استخرج: مستخرَج، فاسم الزمان والمكان من (استخرج) مستخرَج، ويفرق بينهما بمعنى الجملة. ويعربان بحسب موقعهما في الجملة.'],
sum:['اسم التفضيل: مجرد من أل والإضافة يفرد ويذكر مع (من). مع أل يطابق. مضاف إلى نكرة يفرد ويطابق المضاف إليه. مضاف إلى معرفة يجوز الوجهان.','لا يصاغ من الناقص والجامد وما لا يقبل التفاوت.','اسما الزمان والمكان من الثلاثي: مفعل أو مفعِل، ومن غيره على وزن اسم المفعول.'],
qb:[
Q(1,'«هاتان الزهرتان أجمل من غيرهما» اسم التفضيل هنا:',['مجرد يلزم الإفراد','مقترن بأل','مضاف إلى نكرة','مضاف إلى معرفة'],0,['صحيح: ويذكر بعده المفضل عليه بمن.','لا.','لا.','لا.'],''),
Q(1,'المجتهدات هن ...:',['الفضليات','الأفضلون','الفضلى','أفضل'],0,['صحيح.','للمذكر.','للمفردة.','لا مطابقة.'],''),
Q(1,'المكافحون أحسن ...:',['رجال','رجل','رجلين','الرجال'],0,['صحيح: مطابق للمفضل بعد نكرة.','لا.','لا.','لا.'],''),
Q(2,'لا يصاغ اسم التفضيل من:',['كان','كتب','فهم','نجح'],0,['صحيح: فعل ناقص.','يصح.','يصح.','يصح.'],''),
Q(2,'«الدم أشد حمرة من الورد» «حمرة»:',['تمييز','حال','فاعل','مفعول به'],0,['صحيح: الوصف منه أفعل وفعلاء.','لا.','لا.','لا.'],''),
Q(2,'اسم المكان من «لعب»:',['ملعب','ملعَب بكسر','لاعب','لعبة'],0,['صحيح: مفعل بفتح العين.','لا.','اسم فاعل.','لا.'],''),
Q(3,'اسم المكان من «نزل»:',['منزل','منزَل بفتح الزاي','نازل','منزول'],0,['صحيح: مفعِل بكسر العين.','لا.','اسم فاعل.','لا.'],''),
Q(3,'«الصباح مطلع الشمس» مطلع اسم:',['زمان','مكان','آلة','فاعل'],0,['صحيح بالمعنى.','لو الشرق مطلع الشمس.','لا.','لا.'],'')]}
);})();


;
/* ===== ar47.js ===== */
(function(){const Q=BQ; const U=SUBJ_AR.units.find(u=>u.id==='a11'); U.lessons.push(
{t:'اسم الآلة',
long:['اسم الآلة اسم مشتق للدلالة على الآلة التي يؤدى بها الفعل.','<b>صوغه:</b> يصاغ اسم الآلة من الفعل الثلاثي المتعدي على ثلاثة أوزان هي: (1) مِفعال مثل: مِنشار، مِفتاح، مِحراث. (2) مِفعَل مثل: مِبرَد، مِثقَب، مِغزَل. (3) مِفعَلة مثل: مِجبَرة، مِنقلة، مِيزاة.','وقد وردت أسماء للآلة على غير هذه الصيغ مثل: مُنخُل ومُنصُل أي سيف، وفعله (نخل) و(نصل) ولا يقاس عليها.','وقد أجاز المجمع اللغوي صياغة (فعّالة) مثل: ثلاجة، غسالة و(فاعول) مثل: حاسوب و(فاعلة) مثل: ساقية للدلالة على الآلة.','ومن أسماء الآلة نوع آخر غير مشتق، وإنما وضعه العرب على غير قياس وهو يحفظ ولا يقاس عليه مثل: قدوم، قلم، ساطور، سكين.','ويعرب اسم الآلة بحسب موقعه في الجملة مرفوعًا ومنصوبًا ومجرورًا، مفردًا ومثنى وجمعًا.'],
sum:['اسم الآلة من الثلاثي المتعدي: مفعال، مفعل، مفعلة.','أجاز المجمع: فعالة وفاعول وفاعلة.','قدوم وقلم وسكين أسماء آلة جامدة تحفظ ولا يقاس عليها.'],
qb:[
Q(1,'«مِفتاح» اسم:',['آلة','مكان','زمان','مصدر ميمي'],0,['صحيح: على وزن مفعال.','لا.','لا.','لا.'],''),
Q(1,'وزن «مِبرَد»:',['مِفعَل','مِفعال','مِفعَلة','مَفعَل'],0,['صحيح.','مفتاح.','مجبرة.','للمكان.'],''),
Q(1,'اسم الآلة يصاغ من الفعل:',['الثلاثي المتعدي','الرباعي اللازم','الخماسي','أي فعل'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(2,'أجاز المجمع اللغوي صياغة:',['ثلاجة وغسالة','مسجد ومشرق','مقام ومنام','قاعد وقائم'],0,['صحيح: فعالة.','أسماء مكان.','لا.','لا.'],''),
Q(2,'من أسماء الآلة الجامدة:',['سكين','منشار','مثقب','مغزل'],0,['صحيح: يحفظ ولا يقاس.','مشتق.','مشتق.','مشتق.'],''),
Q(2,'«حاسوب» على وزن:',['فاعول','مفعال','فعالة','فاعلة'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(3,'فعل «مِنشار»:',['نشر','أنشر','انتشر','نشّر'],0,['صحيح: ثلاثي متعد.','لا.','لا.','لا.'],''),
Q(3,'«منخل» وفعلها نخل وهي:',['اسم آلة سماعي لا يقاس عليه','قياسي','مصدر ميمي','اسم مكان'],0,['صحيح.','لا.','لا.','لا.'],'')]}
);
SUBJ_AR.units.push({id:'a12',t:'الوحدة الثانية عشرة: همزتا الوصل والقطع',outcomes:'التمييز بين همزة الوصل وهمزة القطع ومواضعهما.',lessons:[
{t:'همزتا الوصل والقطع ومواضعهما',
long:['الهمزة التي تقع في أول الكلمة نوعان: همزة وصل وهمزة قطع.','<b>همزة الوصل وتسمى ألف الوصل:</b> وهي التي لا تكتب خطًا ولا تنطق لفظًا، إلا إذا جاءت في أول الكلام فإنها حينئذ تظهر في النطق ولا تكتب بل تكتب ألفًا بدون همزة مثل: في الصباح خرجت من المنزل وذهبت إلى المدرسة. المدرسة مكان الدرس والتعليم.','فالهمزة في (الصباح - المنزل - المدرسة - الدرس - التعليم) لا تظهر في النطق في أثناء وصل الكلام، ولكنها تظهر في النطق أول الكلام ولا تكتب مثل: (المدرسة مكان جميل). وكما نقول: (امتحان الشهر غدًا) و(ازدحمت شوارع المدينة) و(اسمي محمود) فهذه الهمزات تظهر في النطق ولكنها لا تكتب وهي همزات وصل يتوصل بها إلى النطق بالساكن بعدها.','<b>مواضع همزة الوصل:</b>','(1) أول الفعل الماضي الخماسي وأمره ومصدره: فالماضي الخماسي مثل: انتصر، اقترب، اشترى. وأمره: انتصر، اقترب، اشتر. ومصدره: انتصار، اقتراب، اشتراء.','(2) أول الفعل الماضي السداسي وأمره ومصدره: فالماضي السداسي مثل: استفهم، استخرج، اطمأن. وأمره: استفهم، استخرج، اطمئن. ومصدره: استفهام، استخراج، اطمئنان.','(3) أول فعل الأمر الثلاثي مثل: اقرأ، افهم، اكتب.','(4) همزة (أل) مثل: القلم، الكتاب، الفصل، الذي، التي، الذان، اللتان، الذين، اللاتي، اللائي.','(5) همزة (ابن، ابنة، اسم، امرأة، امرؤ، اثنين، اثنتين، أيم الله، ايمن الله).','<b>ملحوظة:</b> تضم همزة الوصل في موضعين هما: (أ) أمر الماضي الثلاثي الذي تضم عينه في المضارع مثل: كتب يكتب اكتُب، نصر ينصر انصُر، قعد يقعد اقعُد. (ب) ماضي الخماسي والسداسي المبني للمجهول مثل: احتُرم، افتُدي، استُخرج، استُشير، استُعين به. (ج) فيما عدا ذلك تكون مفتوحة (أل) أو مكسورة مثل: انتصار، استخراج.','<b>همزة القطع:</b> هي التي تظهر في النطق دائمًا سواء أكانت في بدء الكلام مثل: أحمد أم في وسطه مثل: نجح أحمد وترسم ألفًا مهموزة (أ).','<b>مواضع همزة القطع:</b> (1) أول الفعل الماضي الرباعي المبدوء بهمزة وأمره ومصدره: أحسن، أكرم، أخلص. وأمره: أحسِن، أكرِم، أخلِص. ومصدره: إحسان، إكرام، إخلاص. كما في قول الشاعر: أحسن إلى الناس تستعبد قلوبهم فطالما استعبد الإنسان إحسان. (2) أول الماضي الثلاثي المبدوء بهمزة مثل: أخذ، أكل، أمر. (3) مصدر الماضي الثلاثي المبدوء بالهمزة مثل: أخذًا، أكلًا، أمرًا. (4) أول المضارع المبدوء بالهمزة مثل: أكتب، أقرأ، أفهم. (5) أول الحروف مثل: أنّ، إنّ، أنْ، إلى، ماعدا (أل). (6) أول الأسماء مثل: أحمد، أيمن، أمير، إيمان، أسامة، أين، إذا، أنا، أنت. ويستثنى من الأسماء (ابن، ابنة، ابنان، ابنتان، اسم، امرؤ، امرأة، اثنان، اثنتان) و(ايم الله، ايمن الله) المختصان بالقسم، فهمزتها همزة وصل. وكذلك الأسماء الموصولة (الذي، التي، الذان، اللتان، اللاتي، اللائي) فهي معرفة بـ(أل).'],
sum:['همزة الوصل لا تنطق في وسط الكلام ولا تكتب همزة.','مواضعها: ماضي الخماسي والسداسي وأمرهما ومصدرهما، أمر الثلاثي، أل، وأسماء محصورة.','همزة القطع تنطق دائمًا وتكتب أ أو إ.','مواضعها: الرباعي المبدوء بهمزة، ماضي الثلاثي المبدوء بالهمزة، مضارع المتكلم، الحروف، وأكثر الأسماء.'],
qb:[
Q(1,'همزة «انتصار» همزة:',['وصل','قطع','أصلية','زائدة للقطع'],0,['صحيح: مصدر الخماسي.','لا.','لا.','لا.'],''),
Q(1,'همزة «أكرم»:',['قطع','وصل','وصل تفتح','لا همزة'],0,['صحيح: رباعي.','لا.','لا.','لا.'],''),
Q(1,'همزة «اكتب» (أمر):',['وصل مضمومة','قطع','وصل مكسورة','وصل مفتوحة'],0,['صحيح: تضم لضم عين المضارع.','لا.','لا.','لا.'],''),
Q(2,'همزة «ابن»:',['وصل','قطع','أصلية','ممدودة'],0,['صحيح: من الأسماء المحصورة.','لا.','لا.','لا.'],''),
Q(2,'همزة «أكتب» (مضارع المتكلم):',['قطع','وصل','وصل مكسورة','وصل مضمومة'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(2,'همزة «أل»:',['وصل مفتوحة','قطع','وصل مكسورة','قطع مفتوحة'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(3,'مما همزته قطع:',['أمير','اسم','امرأة','اثنان'],0,['صحيح.','وصل.','وصل.','وصل.'],''),
Q(3,'«استُشير» همزة الوصل فيها:',['مضمومة','مفتوحة','مكسورة','قطع'],0,['صحيح: ماضي السداسي المبني للمجهول.','لا.','لا.','لا.'],'')]}
]});
})();


;
/* ===== ar48.js ===== */
(function(){const Q=BQ;
SUBJ_AR.units.push({id:'a13',t:'الوحدة الثالثة عشرة: علامات الترقيم',outcomes:'معرفة علامات الترقيم واستعمالها.',lessons:[
{t:'علامات الترقيم',
long:['علامات الترقيم علامات توضع بين أجزاء الكلام المكتوب لتمييز بعضه من بعض، وتنظيمًا يساعد القارئ على فهمه، فهي تشبه علامات المرور التي تعين على اجتياز الطريق. وهذه العلامات هي:','(1) <b>الفاصلة ( ، ):</b> توضع بين الجمل المتتابعة المتصلة المعنى مثل: يستيقظ التلميذ، ويصلي، ويفطر، ويذهب إلى المدرسة، ويعود بعد الدراسة. كما توضع الفاصلة بعد المنادى مثل: يا محمود، اقرأ درسك. أو بين الشيء وأقسامه مثل: الكلمة اسم، وفعل، وحرف.','(2) <b>الفاصلة المنقوطة ( ؛ ):</b> توضع بين جملتين تكون إحداهما سببًا في حدوث الأخرى مثل: أنصحك بالصدق؛ فإنه من أعظم الصفات، وإني مخلص لك؛ لأنني لا أحب المجاملة.','(3) <b>النقطة ( . ):</b> توضع في نهاية العبارة التامة المعنى مثل: الحق أحق أن يتبع. الظلم حرام، وعاقبته وخيمة، ولابد أن يزول.','(4) <b>النقطتان الرأسيتان ( : ):</b> توضعان بين القول وما يقال أو بين الكلام المقول مثل: قال المعلم: اجتهد في درسك. وكتب ينصحه: أخلص لوطنك. كما توضعان بين المجمل وتفصيله مثل: المبتدأ: اسم مرفوع يقع في أول الجملة، وبين الكلمة ومعناها مثل: مشقة: تعب.','(5) <b>علامة الاستفهام ( ؟ ):</b> توضع في نهاية الجمل الاستفهامية مثل: متى يبدأ فصل الربيع؟','(6) <b>علامة التعجب ( ! ):</b> توضع في نهاية الجملة المثيرة للدهشة من شيء ما للدلالة على الانفعال النفسي والتأثر مثل: ما أجمل الطبيعة! ما أقبح الاستعمار! عجبًا لما تقول!','(7) <b>الشرطة ( - ):</b> توضع بعد الرقم المكتوب في أول السطر. كما توضع بين ركني الجملة إذا طال الركن الأول عن طريق الوصف أو العطف أو الإضافة مثل: التلميذ المجتهد في دروسه صاحب الخلق الكريم - يستحق الجائزة. وتوضع في أول السطر في حال المجاورة بين اثنين مثل الحوار بين المدرس والتلميذ.','(8) <b>علامة التنصيص « »:</b> وترسم قوسين مزدوجين يوضع بينهما كل كلام منقول بنصه مثل: قال الله تعالى: «خُذِ الْعَفْوَ وَأْمُرْ بِالْعُرْفِ وَأَعْرِضْ عَنِ الْجَاهِلِينَ».','(9) <b>الشرطتان ( - - ):</b> يوضع بينهما الجملة الاعتراضية مثل: كان عمر - رضي الله عنه - عادلًا. ويغني عنهما القوسان ( ) مثل: كان شوقي (رحمه الله) شاعرًا.'],
sum:['الفاصلة بين الجمل المتصلة وبعد المنادى، والمنقوطة بين السبب والمسبب.','النقطة في نهاية العبارة التامة، والنقطتان بعد القول وبين المجمل والتفصيل.','؟ للاستفهام و ! للتعجب. التنصيص للمنقول بنصه. الشرطتان للجملة الاعتراضية.'],
qb:[
Q(1,'العلامة التي توضع في نهاية العبارة التامة المعنى:',['النقطة','الفاصلة','الشرطة','النقطتان'],0,['صحيح.','بين الجمل المتصلة.','بعد الرقم أو بين ركني الجملة.','بعد القول.'],''),
Q(1,'توضع علامة الاستفهام في:',['نهاية الجملة الاستفهامية','بعد المنادى','بين السبب والمسبب','بين الرقم وما بعده'],0,['صحيح.','فاصلة.','فاصلة منقوطة.','شرطة.'],''),
Q(1,'«ما أجمل الطبيعة» تنتهي بـ:',['!','؟','؛','،'],0,['صحيح: تعجب.','استفهام.','سبب.','فاصلة.'],''),
Q(2,'توضع الفاصلة المنقوطة بين جملتين:',['إحداهما سبب في الأخرى','تامتين المعنى','متشابهتين','أولاهما نداء'],0,['صحيح.','نقطة.','لا.','فاصلة.'],''),
Q(2,'النقطتان الرأسيتان توضعان:',['بعد القول وبين المجمل وتفصيله','نهاية الجملة','بعد المنادى','بين الجملة الاعتراضية'],0,['صحيح.','نقطة.','فاصلة.','شرطتان.'],''),
Q(2,'الجملة الاعتراضية توضع بين:',['شرطتين','نقطتين','علامتي تنصيص','فاصلتين منقوطتين'],0,['صحيح: ويغني عنهما القوسان.','لا.','للمنقول.','لا.'],''),
Q(3,'توضع علامتا التنصيص حول:',['الكلام المنقول بنصه','المنادى','الاستفهام','الجملة الاعتراضية'],0,['صحيح.','فاصلة.','علامة استفهام.','شرطتان.'],''),
Q(3,'«قال المعلم: اجتهد» العلامة بعد المعلم:',['نقطتان رأسيتان','فاصلة','نقطة','شرطة'],0,['صحيح: بين القول والمقول.','لا.','لا.','لا.'],'')]}
]});})();


;
/* ===== ar49.js ===== */
(function(){const Q=BQ;
SUBJ_AR.units.push({id:'a14',t:'القراءة العربية (موضوعات القراءة)',outcomes:'فهم نصوص القراءة وأفكارها واستخلاص الأفكار الرئيسة.',lessons:[
{t:'إرادة التغيير (د. زكي نجيب محمود)',
long:['<b>كاتب النص:</b> د. زكي نجيب محمود، أديب ومفكر وفيلسوف مصري، حصل على الدكتوراه في الفلسفة من جامعة لندن، وتوفي عام 1993م.','<b>فكرة النص الأساسية:</b> الإرادة ليست أمنية ولا كلامًا؛ هي فعل يغير الواقع. ومن يقول إنه يريد شيئًا ثم لا يتحرك نحوه فلا إرادة عنده.','<b>خطوات تحليل الفكرة:</b>','(1) يبدأ الكاتب بأن الإرادة هي الفعل نفسه، فمن يملك الهدف ولا يعمل له فهو أداة مسخرة لا صاحب هدف. وكل إرادة تتضمن تغييرًا، صغر هذا التغيير أو كبر.','(2) يشرح كيف تغير الأشياء بالفعل: الحجر يصير جزءًا من بيت، والماء ينتقل إلى الأنابيب، والمداد يصير كتابة، والحديد يصير أداة. فكل فعل حركة وتغيير.','(3) الإنسان صاحب الإرادة كائن عاقل مريد، متحرك ومغير، وفي سيره نحو أهداف يحددها.','(4) يتناول العلاقة بين الفرد والمجموع: لا يجوز أن تتعارض حرية الفرد مع أهداف المجموع، بل يشارك الفرد في رسم الأهداف ويلتزم بها.','(5) يضرب مثالين: لاعبو الشطرنج أو الكرة لهم قواعد مشتركة يلتزمون بها دون أن يشعروا بفقد الحرية، وكذلك الكاتب يلتزم بقواعد اللغة ولا يفقد حريته في اختيار موضوعه وأسلوبه.','(6) يطرح سؤالًا عن إرادة الشعب يوم انتصاره: ما الذي أراد تغييره؟ وما الهدف من تغييره؟ فتحديد الهدف جزء من الإرادة.','(7) يحذر من تحول التغيير إلى قائمة طويلة لا تنتهي من التفاصيل، ويقول إن التفاصيل تندرج تحت مبادئ عامة معدودة، وهي القيم والمعايير التي نقيس بها الحياة الجديدة.','(8) يرى أن إرادة التغيير تحتاج إلى توحيد النظرة بين العام والخاص: فنحن نهتم بالملك الخاص أكثر من العام، ونعتني بنظافة دارنا ونهمل الطريق.','(9) ويرى أن الخضوع للقانون يجب أن يكون للجميع، وألا نعطي أصحاب الجاه والمكانة وضعًا فوق القانون.','<b>الخلاصة:</b> المهم في إرادة التغيير أن نعرف ماذا نغير في حياتنا وكيف نغيره، وأن نختار لكل موقف معيارًا يحقق أكبر نفع وقوة وكرامة واستنارة وأمن لأكبر عدد من أبناء الشعب.'],
sum:['الإرادة فعل يغير الواقع، وليست أمنية.','الهدف شرط لإرادة حقيقية.','لا تعارض بين حرية الفرد والمجموع مع قواعد مشتركة.','يجب أن نحدد ماذا نغير وكيف، وأن تكون القيم معيارًا.','القانون يسري على الجميع.'],
qb:[
Q(1,'الفكرة الرئيسة للنص:',['الإرادة فعل يغيّر الواقع ويحتاج إلى هدف','الكلام عن التغيير يكفي لتحقيقه','التغيير يضر بالمجتمع','حرية الفرد تتعارض دائمًا مع المجموع'],0,['صحيح.','الإرادة هي الفعل نفسه.','يدعو الكاتب إلى التغيير.','يرى أنها لا تتعارض.'],''),
Q(1,'من يملك هدفًا ولا يعمل له في رأي الكاتب:',['أداة مسخرة لا صاحب إرادة','صاحب إرادة قوية','مفكر','حر'],0,['صحيح.','الإرادة فعل.','لا.','لا.'],''),
Q(1,'كاتب النص:',['زكي نجيب محمود','طه حسين','العقاد','أحمد أمين'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(2,'يشبه الكاتب التزام الكاتب بقواعد اللغة بـ:',['لاعب الشطرنج والكرة الملتزم بقواعد اللعبة','قاضٍ يحكم','جندي يطيع','تلميذ يحفظ'],0,['صحيح: القواعد لا تلغي الحرية.','لا.','لا.','لا.'],''),
Q(2,'الغرض من أمثلة الحجر والمداد والحديد:',['توضيح أن كل فعل يغيّر شيئًا','وصف الطبيعة','مدح الصناعة','ذم الماضي'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(2,'ينتقد الكاتب اهتمامنا بـ:',['الملك الخاص وإهمال العام','نظافة المدارس','القانون','الأهداف'],0,['صحيح: مثال نظافة الدار والطريق.','لا.','لا.','لا.'],''),
Q(3,'العلاقة بين الفرد والمجموع في النص:',['تكامل: الفرد يشارك في رسم الأهداف ويلتزم بها','صراع دائم','انفصال','خضوع كامل'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(3,'المعيار الذي يختاره الكاتب لكل موقف:',['ما يحقق أكبر نفع وقوة وكرامة واستنارة وأمن لأكبر عدد','ما يريده الحاكم','ما يفعله الآخرون','ما يوفر المال'],0,['صحيح.','لا.','لا.','لا.'],'')]}
]});})();


;
/* ===== ar50.js ===== */
(function(){const Q=BQ; const U=SUBJ_AR.units.find(u=>u.id==='a14'); U.lessons.push(
{t:'أبو الريحان البيروني (عبد الحليم منتصر)',
long:['<b>كاتب النص:</b> د. عبد الحليم منتصر، عالم مصري، تخرج في كلية العلوم، وحصل على الماجستير ثم الدكتوراه في الفلسفة من لندن، وشغل منصب عميد كلية العلوم.','<b>فكرة النص:</b> تقديم البيروني عالمًا موسوعيًا عبقريًا من أعظم علماء الحضارة الإسلامية، وبيان صفاته وإنتاجه العلمي.','<b>شهادات المستشرقين:</b> وصفه مستشرقون بأنه من أضخم العقول في التاريخ وأعظم علماء عصره، وقال بعضهم إن أي قائمة لأكابر العلماء يجب أن تحوي اسمه، ولا يكتمل بحث في الرياضيات أو الفلك أو الجغرافيا أو التاريخ أو علم المعادن دون الإقرار بمساهمته. ويرى الكاتب أن المؤرخين الأجانب المنصفين قلة، وأن أغلبهم لم يعترف للعرب بفضلهم عن حقد أو تعصب.','<b>ظروف ازدهار العلم عند العرب:</b> كانت الأمة العربية في ظروف طيبة جعلت لها مركز القيادة في العلم، فنهضت بنقل العلوم من اليونانية والفارسية والهندية والسريانية، ولم تبلغ أمة هذا التقدم دون أن تعنى بالعلم، وكانت العناية بالعلم جزءًا من حياة الأمة.','<b>ثلاثة عظماء:</b> يعد البيروني أحد ثلاثة سطعوا في سماء الحضارة العلمية، وهم ابن سينا، وابن الهيثم، والبيروني، وقد نشأوا في الحقبة الممتدة من منتصف القرن الرابع الهجري حتى منتصف القرن الخامس.','<b>حياته:</b> ولد أبو الريحان محمد بن أحمد البيروني بضواحي خوارزم سنة 362هـ وتوفي سنة 440هـ، وقد زار الهند وبقي فيها نحو أربعين عامًا يدرس أحوالها وعلومها وعاداتها، وألف كتابه المشهور «تحقيق ما للهند من مقولة مقبولة في العقل أو مرذولة». ولم يقتصر على العلوم الطبيعية والرياضية، بل ألف في التاريخ والجغرافيا والفلك والرياضيات والمثلثات.','<b>عودته:</b> لما عاد من الهند استقر في البلاط الغزنوي، وأهدى إلى السلطان مسعود كتابه «القانون المسعودي» في الفلك. وذكر أن السلطان أراد مكافأته فأرسل إليه جمالًا تحمل نقودًا من الفضة، فردها البيروني قائلًا إنه يخدم العلم.','<b>من مؤلفاته:</b> القانون المسعودي (فلك)، التفهيم لأوائل صناعة التنجيم، الآثار الباقية عن القرون الخالية، كتاب الصيدلة (في المادة الطبية)، الجماهر في معرفة الجواهر، ورسالة في المعادن.','<b>ميادين تميزه:</b> التاريخ، والجيولوجيا، والرياضيات، والفلك، والجغرافيا؛ ما يدل على عبقرية نادرة المثال. وكتب معظم مؤلفاته بالعربية، وبعضها بالفارسية.','<b>صفاته:</b> ذكاء نادر، وعبقرية فذة، وصبر ومثابرة، وجلد على العمل، ودقة الملاحظة، وبراعة في الاستقراء، وزهد في المال والسلطان، وعلو عن الصغائر، وسعة الاطلاع، وعدم التقيد بزمن.','<b>تكريمه:</b> أصدرت أكاديمية العلوم السوفيتية سنة 1951م مجلدًا تذكاريًا عنه بمناسبة مرور ألف سنة هجرية على مولده، وصدر في الهند مجلد تذكاري كذلك في العام نفسه.'],
sum:['البيروني من أعظم علماء الحضارة الإسلامية: ولد في خوارزم 362هـ وتوفي 440هـ.','زار الهند نحو أربعين عامًا وألف «تحقيق ما للهند».','من مؤلفاته: القانون المسعودي، الآثار الباقية، الصيدلة، الجماهر.','صفاته: الذكاء والصبر والدقة والزهد وسعة الاطلاع.','رد مال السلطان قائلًا إنه يخدم العلم.'],
qb:[
Q(1,'ولد البيروني في:',['خوارزم','القاهرة','بغداد','دمشق'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(1,'كتاب البيروني عن الهند:',['تحقيق ما للهند من مقولة مقبولة في العقل أو مرذولة','القانون المسعودي','الصيدلة','الجماهر'],0,['صحيح.','في الفلك.','في المادة الطبية.','في الجواهر.'],''),
Q(1,'أهدى البيروني السلطان مسعود:',['القانون المسعودي','الآثار الباقية','الصيدلة','تحقيق ما للهند'],0,['صحيح: في الفلك.','لا.','لا.','لا.'],''),
Q(2,'أمضى البيروني في الهند نحو:',['أربعين عامًا','عشر سنوات','ثلاث سنوات','ستين عامًا'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(2,'موقفه من نقود السلطان:',['ردها قائلًا إنه يخدم العلم','قبلها فرحًا','وزعها على تلاميذه','طلب المزيد'],0,['صحيح: يدل على الزهد.','لا.','لا.','لا.'],''),
Q(2,'ثلاثة علماء سطعوا في الحضارة العلمية:',['ابن سينا وابن الهيثم والبيروني','الرازي والخوارزمي والكندي','ابن رشد والفارابي وابن خلدون','جابر والبتاني والزهراوي'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(3,'على ماذا تدل عبقرية البيروني في فنون كثيرة؟',['موسوعيته: تميز في التاريخ والجيولوجيا والرياضيات والفلك','تخصصه في فرع واحد','اهتمامه بالشعر','أنه ترجم فقط'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(3,'سبب إنكار بعض المؤرخين الأجانب لفضل علماء العرب:',['الحقد والتعصب','قلة إنتاجهم','لغتهم','بعد الزمن'],0,['صحيح كما في النص.','لا.','لا.','لا.'],'')]}
);})();


;
/* ===== ar51.js ===== */
(function(){const Q=BQ; const U=SUBJ_AR.units.find(u=>u.id==='a14'); U.lessons.push(
{t:'القدس مدينة عربية إسلامية (د. حسنين محمد ربيع)',
long:['<b>الفكرة:</b> إثبات الجذور العربية للقدس، وبيان تسامح الإسلام مع غير المسلمين، ودور صلاح الدين في تحريرها.','<b>أسماؤها:</b> القدس، أورشليم، دار السلام، مدينة العدل، يبوس، إيلياء. وهي قبلة المسلمين الأولى ومسرى النبي ﷺ، وقدس الأديان الثلاثة.','<b>أصلها العربي:</b> أنشأها الكنعانيون العرب منذ آلاف السنين، وسموها «أورسالم» أي مدينة السلام. وفدوا من شبه الجزيرة العربية في الألف الرابعة قبل الميلاد. وتبطل المصادر التاريخية والأثرية مزاعم اليهود بأنهم بنوها منذ ثلاثة آلاف عام.','<b>العهدة العمرية:</b> وصل عمر بن الخطاب رضي الله عنه إلى بيت المقدس، وأعطى أهل إيلياء الأمان على أنفسهم وأموالهم وكنائسهم وصلبانهم، ولا تهدم كنائسهم ولا تسكن، ولا يكرهون على دينهم، ولا يسكن معهم أحد من اليهود. ولما حان وقت الصلاة وهو في كنيسة القيامة، أبى أن يصلي داخلها حتى لا يتخذها المسلمون بعده مسجدًا، فصلى خارجها.','<b>العصر الأموي:</b> بنى عبد الملك بن مروان قبة الصخرة والمسجد الأقصى، وأكمل ابنه الوليد الإضافات.','<b>الحروب الصليبية:</b> استولى الصليبيون على القدس، ثم استفاد المسلمون من الدرس، فتوحدت الجبهة بقيادة نور الدين زنكي ثم صلاح الدين الأيوبي، الذي قضى على الخلافة الفاطمية سنة 1171م.','<b>حطين:</b> انتصر صلاح الدين في معركة حطين سنة 1187م، وسبق ذلك فتح مدن الساحل ليقطع إمداد الصليبيين البحري قبل التوجه للقدس. ودخل المسجد الأقصى يوم الجمعة 27 رجب 583هـ.','<b>بعد التحرير:</b> عادت القدس للسيادة الإسلامية سنة 1244م، وانتعشت التجارة وكثرت المؤسسات الخيرية والعلمية والدينية.'],
sum:['القدس أنشأها الكنعانيون العرب وسموها أورسالم (مدينة السلام).','العهدة العمرية أمّنت أهل إيلياء على كنائسهم ودينهم.','عبد الملك بن مروان بنى قبة الصخرة والأقصى.','صلاح الدين حررها بعد حطين 1187م.'],
qb:[
Q(1,'معنى «أورسالم»:',['مدينة السلام','بيت الله','أرض الميعاد','مدينة العدل فقط'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(1,'أنشأ القدس:',['الكنعانيون العرب','الرومان','الصليبيون','الفرس'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(1,'أعطى أهل إيلياء الأمان:',['عمر بن الخطاب','صلاح الدين','عبد الملك','نور الدين'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(2,'سبب صلاة عمر خارج كنيسة القيامة:',['خشية أن يتخذها المسلمون بعده مسجدًا','ضيق المكان','كراهية الكنيسة','نصيحة الجنود'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(2,'بنى قبة الصخرة:',['عبد الملك بن مروان','الوليد بن عبد الملك','عمر بن الخطاب','نور الدين'],0,['صحيح.','أكمل الإضافات.','لا.','لا.'],''),
Q(2,'المعركة التي مهدت لتحرير القدس:',['حطين','عين جالوت','القادسية','اليرموك'],0,['صحيح، 1187م.','لا.','لا.','لا.'],''),
Q(3,'اختار صلاح الدين فتح مدن الساحل أولًا لأنه:',['أراد قطع الإمداد البحري عن الصليبيين','أحب البحر','لم يعرف طريق القدس','نصحه الخليفة'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(3,'ما يدل على تسامح الإسلام في النص:',['أمان عمر لأهل إيلياء وحرية عبادة الحجاج المسيحيين','هدم الكنائس','طرد الحجاج','منع الزيارة'],0,['صحيح.','لا.','لا.','لا.'],'')]}
);})();


;
/* ===== ar52.js ===== */
(function(){const Q=BQ; const U=SUBJ_AR.units.find(u=>u.id==='a14'); U.lessons.push(
{t:'العلم في الإسلام (د. أبو الوفا التفتازاني)',
long:['<b>الفكرة:</b> العلم في الإسلام لا يقتصر على العلم الديني، بل يشمل كل علم ينفع الناس ويدفع الجهل، فلا تعارض بين الدين والعلم.','<b>مفهوم العلم:</b> لا يصح أن نفهم العلم في الإسلام على أنه العلم بأحكام الدين وآدابه فقط. فالإسلام شامل لكل نشاط إنساني، ومنه البحث الكوني، وقد أمر الإنسان بتعمير الكون المسخر له، والكون المشاهد خاضع للإدراك والبحث.','<b>أدلة من القرآن:</b> قوله تعالى: «وسخر لكم ما في السماوات وما في الأرض جميعًا منه»، وقوله: «وسخر لكم الليل والنهار والشمس والقمر...». وفيها توجيه إلى المنهج العلمي الصحيح واستكشاف المجهول بثقة في قدرة الإنسان.','<b>من الحديث:</b> «أنتم أعلم بشئون دنياكم»، وهو يفتح الباب أمام العقل ليستنبط من العلوم ما لا حصر له، ويتعلق بالسياسة والاقتصاد والاجتماع وغيرها مما لم يرد فيه نص. ومثله المشاورة، فقد كان الرسول ﷺ كثير المشاورة لأصحابه، وصارت قاعدة شرعية.','<b>فروض الكفاية:</b> الصناعات التي تلزم المجتمع كالطب والحساب والفلاحة والحياكة وعلوم الطبيعة والكيمياء والهندسة فروض كفاية، أي إذا قام بها بعض الناس سقط الإثم عن الباقين، وإن لم يقم بها أحد أثم المسلمون جميعًا. وأشار الإمام الغزالي في «إحياء علوم الدين» إلى أن العلوم التي لا غنى عنها لقوام أمور الدنيا فرض كفاية.','<b>الخلاصة:</b> المراد بالعلم كل علم يدفع الجهل، ديني أو دنيوي، فلا تعارض بين الدين والعلم.','<b>العالم الأكبر والأصغر:</b> ينحصر البحث العلمي في مجالين: الآفاق (العالم الأكبر) والأنفس (العالم الأصغر)، وفيهما قوله تعالى: «سنريهم آياتنا في الآفاق وفي أنفسهم حتى يتبين لهم أنه الحق». وينتهي البحث بهما إلى كشف قوانين الخلق ومعرفة الخالق.'],
sum:['العلم في الإسلام يشمل الديني والدنيوي.','«أنتم أعلم بشئون دنياكم» يفتح باب العقل.','الصناعات النافعة فروض كفاية.','البحث في الآفاق والأنفس يقود إلى معرفة الخالق.'],
qb:[
Q(1,'مفهوم العلم في الإسلام:',['كل علم يدفع الجهل، ديني أو دنيوي','العلم الديني فقط','العلم المادي فقط','علم اللغة فقط'],0,['صحيح.','هذا فهم خاطئ ينفيه الكاتب.','لا.','لا.'],''),
Q(1,'قال الرسول ﷺ:',['أنتم أعلم بشئون دنياكم','لا علم إلا بالدين','العلم في الصغر','اطلبوا العلم ولو في الصين فقط'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(1,'العالم الأصغر هو:',['الأنفس','الآفاق','الكواكب','المجرات'],0,['صحيح.','العالم الأكبر.','لا.','لا.'],''),
Q(2,'فرض الكفاية:',['إذا قام به بعض الناس سقط الإثم عن الباقين','واجب على كل فرد','مستحب','محرم'],0,['صحيح.','هذا فرض العين.','لا.','لا.'],''),
Q(2,'مثال على فروض الكفاية في النص:',['الطب والحساب والفلاحة','الصلاة','الصوم','الزكاة'],0,['صحيح.','فرض عين.','فرض عين.','فرض عين.'],''),
Q(2,'أشار إلى العلوم فروض الكفاية في «إحياء علوم الدين»:',['الغزالي','ابن سينا','البيروني','ابن خلدون'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(3,'الآية «سنريهم آياتنا في الآفاق وفي أنفسهم» تشير إلى:',['مجالي البحث العلمي: العالم الأكبر والأصغر','الصلاة','الميراث','الحج'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(3,'النتيجة التي يخلص إليها الكاتب:',['لا تعارض بين الدين والعلم','العلم يخالف الدين','العلم للمتخصصين فقط','الدين لا يهتم بالدنيا'],0,['صحيح.','لا.','لا.','لا.'],'')]}
);})();


;
/* ===== ar53.js ===== */
(function(){const Q=BQ; const U=SUBJ_AR.units.find(u=>u.id==='a14'); U.lessons.push(
{t:'قيم إنسانية (د. شوقي ضيف)',
long:['<b>الفكرة:</b> الإسلام رفع الإنسان اجتماعيًا وعقليًا وروحيًا، وأرسى قيمًا إنسانية: الحرية والكرامة والتسامح والسلام.','<b>تحرير الإنسان:</b> حرره من الشرك وعبادة القوى الطبيعية وأسقط عن كاهله الخرافات، ودعاه إلى استخدام عقله في معرفة قوانين الطبيعة، لأنها مسخرة له. وجعل المرأة تعاون الرجل في الأسرة، والرجل يعاون أخاه في المجتمع.','<b>تكريم الإنسان:</b> «ولقد كرمنا بني آدم...»، فهو أفضل المخلوقات خلقًا وتقويمًا، ووهب من الخواص الذهنية ما يسخر به عناصر الطبيعة. وهو خليفة الله في أرضه.','<b>الحرية:</b> مضى الإسلام يعتد بحرية الإنسان وكرامته وحقوقه إلى أقصى الحدود، وجاء والاسترقاق راسخ، فدعا إلى تحرير العبيد: جعل عتق الرقاب كفارة للذنوب، وأعطى العبد حق المكاتبة (أن يشتري حريته)، وحرم بيع الأمة إذا أنجبت.','<b>حرية العقيدة:</b> «لا إكراه في الدين»، «ولو شاء ربك لآمن من في الأرض كلهم جميعًا أفأنت تكره الناس حتى يكونوا مؤمنين». فلا يكره أحد على الدخول في الإسلام.','<b>السلم:</b> الإسلام دين سلام، وحرب المسلمين دفاع عن الدين لا اعتداء: «ولا تعتدوا إن الله لا يحب المعتدين»، «وإن جنحوا للسلم فاجنح لها». وتحية الإسلام «السلام عليكم». وأوجب النبي ألا يقتلوا في الحروب شيخًا ولا طفلًا ولا امرأة.','<b>أهل الذمة:</b> عهد النبي لنصارى نجران بألا تمس كنائسهم، وسار الخلفاء الراشدون على ذلك، ومن أشهر العهود العهدة العمرية لأهل بيت المقدس.','<b>الخلاصة:</b> السيف لم يفتح البلاد، بل التعاليم السمحة؛ فعاش الناس في ظلال الإسلام مسلمين وغير مسلمين، تعمهم وحدة النوع الإنساني والعدل والرخاء والسلام.'],
sum:['الإسلام حرر الإنسان من الشرك والخرافة وكرمه.','دعا إلى تحرير العبيد وحرية العقيدة.','الحرب دفاع لا اعتداء، والتحية سلام.','عاش غير المسلمين في أمان تحت حكمه.'],
qb:[
Q(1,'«لا إكراه في الدين» يدل على:',['حرية العقيدة','وجوب القتال','منع الزيارة','التمييز'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(1,'خليفة الله في أرضه هو:',['الإنسان','الملك','الجن','الحيوان'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(1,'تحية الإسلام:',['السلام عليكم','صباح الخير','أهلًا','مرحبًا'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(2,'من وسائل الإسلام لتحرير العبيد:',['جعل عتق الرقاب كفارة للذنوب','تشجيع الاسترقاق','منع العتق','بيع الأبناء'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(2,'المكاتبة:',['أن يشتري العبد حريته بمال','كتابة العهود','نسخ الكتب','مراسلة الحكام'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(2,'نهى الرسول ﷺ في الحروب عن قتل:',['الشيخ والطفل والمرأة','المقاتلين','الجنود','القادة'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(3,'الذي كفل للناس حريتهم بحسب الكاتب:',['التعاليم السمحة لا السيف','القوة العسكرية','الأموال','الضرائب'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(3,'العهد الذي أعطاه النبي ﷺ لنصارى نجران ينص على:',['ألا تمس كنائسهم ومعابدهم','أن يسلموا','أن يغادروا','أن يدفعوا ضعف الجزية'],0,['صحيح.','لا.','لا.','لا.'],'')]}
);})();


;
/* ===== ar54.js ===== */
(function(){const Q=BQ;
SUBJ_AR.units.push({id:'a15',t:'الأدب والنصوص: الشعر ومدارسه',outcomes:'التعرف على المدارس الشعرية في العصر الحديث وخصائصها ونماذجها.',lessons:[
{t:'مدرسة الإحياء والبعث (البارودي وشوقي)',
long:['<b>التعريف:</b> مدرسة شعرية سارت على نهج محمود سامي البارودي، فأحيت الشعر العربي القديم في قوته وجزالته، وبعثته من ركود العصور المتأخرة. وتسمى أيضًا «جيل التطوير» عند من يتناول تلاميذ البارودي.','<b>رواد المدرسة:</b> البارودي رائدها، وتلاميذه: حافظ إبراهيم وأحمد شوقي وعبد المحسن الكاظمي وغيرهم، وتلاميذهم مثل شكيب أرسلان.','<b>عوامل نشأتها:</b> الانفتاح على الثقافة الغربية بمعرفة اللغات الأجنبية أو الاختلاط بالأجانب أو قراءة المترجمات؛ والاحتلال البريطاني لمصر سنة 1882م؛ وعمق النضال الوطني والإحساس بتراث الأجداد؛ وفكرة الجامعة الإسلامية.','<b>موقفهم من المجتمع:</b> عالجوا مشكلات مجتمعهم الاجتماعية والثقافية والفكرية والأخلاقية، وتناولوا الإصلاح السياسي والدستور وحرية الصحافة وتعدد الأحزاب ووحدة الأمة، وإنشاء الجامعة المصرية 1907م، وتحرير المرأة. وعبروا عن روح عصرهم، وربطوا المضمون بالمناسبات والأحداث.','<b>الخصائص الفنية:</b> استمدوا الشكل من القديم (وحدة الوزن والقافية، وجزالة اللفظ والصياغة)، وربطوا المضمون بالحاضر؛ وزادوا اهتمامًا بالبيان والموسيقى؛ وبدأوا قصائدهم أحيانًا بالغزل التقليدي ثم تخلصوا إلى الغرض، ووصفوا الأطلال.','<b>أحمد شوقي:</b> جمع بين الثقافة العربية والأوروبية، ودرس الحقوق في فرنسا، وشاهد المسرح وقرأ لهوجو ولامارتين ودي موسيه. اتجه في بعض شعره اتجاهًا إسلاميًا مثل «كبار الحوادث في وادي النيل»، وصور المخترعات الحديثة كالطائرة. وهو رائد المسرح الشعري العربي، أول مسرحياته «علي بك الكبير»، ومن مسرحياته: مصرع كليوباترا، مجنون ليلى، قمبيز، عنترة، الست هدى، أميرة الأندلس. لقب بأمير الشعراء.','<b>قصيدة «غربة وحنين إلى الوطن»:</b> هي سينية شوقي في الأندلس، قالها في منفاه بالأندلس بعد أن نفاه الإنجليز إلى إسبانيا في الحرب العالمية الأولى، حنينًا إلى مصر وتذكرًا لمجد المسلمين في الأندلس. وتعارض سينية البحتري في وصف إيوان كسرى، من بحر الخفيف.','<b>مضمون القصيدة:</b> يعبر الشاعر عن شوقه إلى مصر وحنينه إليها، ويذكر أن حب الوطن يبقى في النفس مهما بعدت الديار، ويتمنى أن يبقى وطنه في خلده. (التحليل في الدرس التالي.)'],
sum:['الإحياء: بعث الشعر القديم في قوته ثم ربطه بقضايا العصر.','الرائد: البارودي، وأبرز تلاميذه شوقي وحافظ.','شوقي أمير الشعراء ورائد المسرح الشعري.','«غربة وحنين» سينية قالها في منفاه بالأندلس وعارض بها سينية البحتري.'],
qb:[
Q(1,'رائد مدرسة الإحياء والبعث:',['محمود سامي البارودي','أحمد شوقي','خليل مطران','العقاد'],0,['صحيح.','تلميذه.','شاعر رومانسي من مدرسة أخرى.','من مدرسة الديوان.'],''),
Q(1,'لقب أحمد شوقي:',['أمير الشعراء','شاعر النيل','شاعر الشعب','شاعر القطرين'],0,['صحيح.','لقب حافظ إبراهيم.','لا.','لا.'],''),
Q(1,'أول مسرحيات شوقي:',['علي بك الكبير','مصرع كليوباترا','مجنون ليلى','عنترة'],0,['صحيح.','لاحقة.','لاحقة.','لاحقة.'],''),
Q(2,'قصيدة «غربة وحنين» قالها شوقي في:',['منفاه بالأندلس','القاهرة','باريس','بغداد'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(2,'القصيدة تعارض:',['سينية البحتري','لامية العرب','بانت سعاد','البردة'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(2,'من عوامل نشأة مدرسة الإحياء:',['الاحتلال البريطاني والنضال الوطني والانفتاح على الثقافة الغربية','انتشار الأمية','انقطاع الصلة بالتراث','غياب الصحافة'],0,['صحيح.','لا.','لا.','الصحافة كانت من أسباب الانتشار.'],''),
Q(3,'من خصائص شعر الإحياء الفنية:',['الشكل مستمد من القديم والمضمون مرتبط بالعصر','الخروج على الوزن والقافية','الاستغناء عن التراث','شعر مرسل فقط'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(3,'اتجه شوقي في بعض شعره اتجاهًا حديثًا فصور:',['المخترعات الحديثة كالطائرة','الأطلال فقط','الصحراء فقط','الهجاء السياسي فقط'],0,['صحيح كما في النص.','لا.','لا.','لا.'],'')]}
]});})();


;
/* ===== ar55.js ===== */
(function(){const Q=BQ; const U=SUBJ_AR.units.find(u=>u.id==='a15'); U.lessons.push(
{t:'تحليل قصيدة «غربة وحنين إلى الوطن» (شوقي)',
long:['<b>مناسبة النص:</b> قالها شوقي في منفاه بالأندلس، حنينًا إلى مصر وسخطًا على الاستعمار، وتذكرًا لمجد المسلمين في الأندلس. وهي من سينيته المعروفة، وعدد أبياتها في المقطوعة المقررة 15 بيتًا.','<b>أفكار النص (3 أفكار):</b><br>1) الأبيات 1-7: التذكر والحنين إلى مصر، والتشوق إلى وسيلة توصله إلى وطنه.<br>2) الأبيات 8-12: مخاطبة السفينة لتكون وسيلته إلى مصر، فهي تحمله إلى وطنه الذي هو حرم منه.<br>3) الأبيات 13-15: حبه لوطنه الذي لا يغيب عنه أبدًا.','<b>الفكرة الأولى:</b> يذكر أن تعاقب الأيام والشهور والسنين، أي الليل والنهار، يجعل الإنسان ينسى ما تقادم عهده، لكنه يتذكر فترة صباه وأيام سعادته في مصر، فكأنها لحظة سريعة أو لذة مختلسة. ويطلب من رفيقيه المتخيلين أن يسألا وطنه الغالي مصر عن أيام تلك الفترة؛ فهو لم ينس مصر، ولم يبرأ من جراح النفي.','<b>الفكرة الثانية:</b> يخاطب السفينة ويستدر عطفها وكرمها استيحاءً من كرم البحر، ويتعجب من بخل البحر بعدم إتاحة عودة له. ويستنكر كيف تحرم الأوطان على أبنائها، كما يباح للطيور من كل نوع، ويحكم بحكمة: كل دار أحق بأهلها، وكل وطن أحق بابنه، ولا يخالف ذلك إلا أصحاب الآراء الفاسدة، وهنا إشارة إلى الاستعمار الذي استحل ديار غيره.','<b>رمز السفينة:</b> رمز العودة إلى الوطن. وللسفينة ثلاث وسائل: الآلة المحركة (المرجل)، والشراع، والبحر أو المياه الحاملة. فيجعل قلبه المضطرب مرجلًا، وعواطفه شراعًا، ودموعه بحرًا تسبح فيه السفينة حتى تبلغ فنار الإسكندرية، وتمضي بين حيي الرمل والمكس.','<b>الفكرة الثالثة:</b> حبه مصر فوق حب أي وطن، ولا يشغله عنها شاغل ولو كان الخلود في الجنة. ويشعر بظمأ شديد إلى رؤية أماكنها كحي عين شمس الذي عاش فيه. ويشهد الله أن صورة وطنه لم تغب عن عينيه ولم يغب حسه وعواطفه عنه، فهي في قلبه وأمام عينيه.','<b>التعليق (الخصائص):</b><br>• القصيدة من وطنيات شوقي، تضاف إلى قصائده الوطنية داخل مصر وقصائد المنفى المسماة «الأندلسيات».<br>• عارض بها سينية البحتري في وصف إيوان كسرى، ومن معارضاته قصيدة ابن زيدون «أضحى التنائي بديلًا من تدانينا».<br>• الحس الصادق عند شوقي يمتد إلى التاريخ الإسلامي، فهو مهتم بالتاريخ والحضارة الإسلامية.<br>• نمت القصيدة على أسس مدرسة الإحياء: تعدد الفكر في القصيدة الواحدة مع وحدة نفسية، والتزام وحدة الوزن والقافية مع موسيقى داخلية، وحديثه عن الباخرة كالقدماء عن الناقة (وسيلة الوصول)، والإبقاء على ألفاظ القدماء مع التجديد.<br>• الصور البيانية: استعارة مثل «سلا القلب»، «أسا الزمان جرحه»؛ وتشبيه مثل «عصفت كالصبا»، «نفسي مرجل»؛ وكناية: «ابنة اليم» كناية عن السفينة، و«أبوك» كناية عن البحر.<br>• الأساليب: الخبر والإنشاء: أمر (اذكرا، صفا، سلا)، واستفهام (هل سلا القلب؟) خرج للإنكار، ونداء وتعجب ونفي.<br>• المحسنات البديعية غير المتكلفة: جناس (صورت/تصورات)، وطباق (حرام/حلال، سبري/أرسي).<br>• شيوع حرف السين في القافية وحرف الصاد/العين في الأبيات.<br>• تجريد الشاعر من نفسه شخصًا يخاطبه، على نهج القدماء، وتشبع شعره بالحكمة (مثل البيت التاسع).'],
sum:['الأفكار: تذكر وحنين (1-7)، مخاطبة السفينة (8-12)، حب الوطن الدائم (13-15).','السفينة رمز العودة، وقلبه مرجلها ودموعه بحرها.','عارض بها سينية البحتري.','من الصور: «ابنة اليم» كناية عن السفينة.','أساليب: أمر واستفهام بغرض الإنكار ونداء.'],
qb:[
Q(1,'عدد أفكار النص:',['ثلاث','اثنتان','أربع','خمس'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(1,'تحمل رمز العودة إلى الوطن:',['السفينة','الناقة','الطائرة','القطار'],0,['صحيح.','وصف القدماء، وشوقي ذكر الباخرة بدلها.','لا.','لا.'],''),
Q(1,'«ابنة اليم» كناية عن:',['السفينة','الموجة','الجزيرة','الناقة'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(2,'مضمون الفكرة الثانية (8-12):',['مخاطبة السفينة لتعيده إلى مصر','وصف الأندلس','هجاء الإنجليز','رثاء صديق'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(2,'أي مما يأتي يمثل الاستفهام الخارج للإنكار؟',['هل سلا القلب عنها؟','اذكرا لي الصبا','صفا لي مصر','سلا القلب'],0,['صحيح.','أمر.','أمر.','خبر.'],''),
Q(2,'قصيدة ابن زيدون التي عارضها شوقي:',['أضحى التنائي بديلًا من تدانينا','بانت سعاد','لامية العرب','نهج البردة'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(3,'«صورت / تصورات» مثال على:',['جناس ناقص','طباق','مقابلة','سجع'],0,['صحيح.','الطباق ضدان.','لا.','لا.'],''),
Q(3,'«حرام / حلال» مثال على:',['طباق','جناس','تشبيه','كناية'],0,['صحيح.','لا.','لا.','لا.'],'')]}
);})();


;
/* ===== ar56.js ===== */
(function(){const Q=BQ; const U=SUBJ_AR.units.find(u=>u.id==='a15'); U.lessons.push(
{t:'المدارس الرومانتيكية: الاتجاه الوجداني ومطران',
long:['<b>أسس الاتجاه الوجداني:</b> يقوم على اكتشاف الفرد ذاته والعمل على النهوض بها، واعتزاز الفرد بثقافته الجديدة ووعيه الاجتماعي، والتطلع إلى المثل الإنسانية العليا: حرية وكرامة ومساواة وعدل وحب وإخاء، والتواصل وعشق الجمال ومجافاة القبح والتخلف.','<b>النشأة والتطور:</b> بدأ الاتجاه الوجداني بما يحاكي الرومانتيكية الغربية مع حركة الإحياء التي ردت إلى الشعر العربي ما كان فقده من لمسات وجدانية ذاتية، ثم نما بحركات التجديد التي كان مطران رائدها، حتى ازدهر منذ العقد الثالث من القرن العشرين على يد رواد مدرسة الديوان ومدرسة أبولو ومدرسة المهجر. وبدأ تراجعه بعد الحرب العالمية الثانية أمام تيار الواقعية الجديد.','<b>موقفهم من الشعر القديم:</b> حرص شعراء هذا الاتجاه بعد الإحيائيين على الخروج من أسر الأنماط الشعرية المكررة، وابتكروا صياغة شعرية حديثة تمتزج فيها التراث بالعصرية، وتقوم الصورة الشعرية على مفهوم فني حديث، وتنطلق الصورة الفنية من الوجدان.','<b>ريادة مطران:</b> خليل مطران من أهم من قاموا بتطوير الشعر العربي. أعلن مذهبه الشعري في مقدمة الجزء الأول من ديوانه سنة 1908م.','<b>سمات شعره كما في المقدمة:</b> أنه شعر عصري؛ لا يتقيد بضرورات الوزن والقافية على حساب المعنى؛ ينظر إلى جمال القصيدة كلها في تركيبها وتناسق معانيها، لا إلى جمال البيت المفرد؛ غرابة الموضوع ومطابقة ذلك للحقيقة وشفوفه عن الشعور الحر، وتحري دقة الوصف واستيفائه.','<b>مآخذ مطران على من سبقوه:</b> الانصراف عن النفس وما يشغلها من أحاسيس، والاهتمام بالمناسبات والمجاملات على حساب المعنى والفكر والوجدان، وعدم الاهتمام بالوحدة الفنية في الشعر، حيث كانت القصيدة وحدات متعددة لا نسق لها ولا نظام يجمعها على المستويين العضوي والنفسي.'],
sum:['الاتجاه الوجداني: اكتشاف الذات والمثل الإنسانية وعشق الجمال.','مطران رائد التجديد، أعلن مذهبه في مقدمة ديوانه 1908م.','ازدهر على يد الديوان وأبولو والمهجر، وتراجع بعد الحرب العالمية الثانية.','عاب على السابقين ضعف الوحدة الفنية والمجاملات.'],
qb:[
Q(1,'رائد الاتجاه الوجداني التجديدي:',['خليل مطران','أحمد شوقي','البارودي','حافظ'],0,['صحيح.','إحيائي.','رائد الإحياء.','إحيائي.'],''),
Q(1,'أعلن مطران مذهبه الشعري في مقدمة ديوانه سنة:',['1908م','1882م','1952م','1932م'],0,['صحيح.','سنة الاحتلال.','لا.','لا.'],''),
Q(1,'ازدهر الاتجاه الوجداني على يد:',['الديوان وأبولو والمهجر','الإحياء فقط','الواقعية','الكلاسيكية'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(2,'تراجع الاتجاه الوجداني أمام:',['تيار الواقعية الجديد بعد الحرب العالمية الثانية','الشعر القديم','الاحتلال','الإحياء'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(2,'من أسس الاتجاه الوجداني:',['اكتشاف الفرد ذاته وعشق الجمال','تقليد القدماء','الاهتمام بالمناسبات','المدح'],0,['صحيح.','لا.','هذا مأخذ مطران.','لا.'],''),
Q(2,'ينظر مطران في القصيدة إلى:',['جمال القصيدة كلها لا البيت المفرد','البيت المفرد','القافية فقط','الوزن فقط'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(3,'من مآخذ مطران على السابقين:',['ضعف الوحدة الفنية والاهتمام بالمناسبات','كثرة الصور','تجديد الوزن','الابتعاد عن التراث'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(3,'الذي ردّ للشعر العربي لمسات وجدانية قبل مطران:',['حركة الإحياء','الواقعية','المهجر','الديوان'],0,['صحيح.','لا.','لا.','لا.'],'')]}
);})();


;
/* ===== ar57.js ===== */
(function(){const Q=BQ; const U=SUBJ_AR.units.find(u=>u.id==='a15'); U.lessons.push(
{t:'مطران: قصيدة «المساء» وتحليلها',
long:['<b>الشاعر:</b> خليل مطران، لبناني من بعلبك (1871م)، من أسرة عربية مسيحية. تلقى العلم في زحلة وبيروت، ثم سافر إلى باريس سنة 1890م خوفًا من العسف التركي، ثم هاجر إلى مصر سنة 1902م. لقب بشاعر القطرين (مصر ولبنان)، وترجم روايات لشكسبير، وتوفي سنة 1949م.','<b>مناسبة القصيدة:</b> مرض الشاعر بعد حب أخفق فيه وطال به المرض، فنصحه بعض أصدقائه بالذهاب إلى الإسكندرية حيث الهواء المنعش وهدوء الضواحي. لكنه لم يجد الشفاء؛ فآلام الحب والمرض غلبت، وصبغ الحزن الدنيا في عينيه.','<b>الفكرة الأولى (1-4):</b> دوافع الغربة ونتائجها. يتساءل الشاعر إن كان هواء الإسكندرية يشفي الجسم، فمن يشفي الروح؟ ويرى أن السفر لم يزده إلا علة جديدة هي الغربة فوق علة الفراق. ويصف نفسه بأنه «متفرد» بثلاث صفات متسلسلة: الحب سببًا، والكآبة أثرًا، والعناء والتعب نتيجة.','<b>الفكرة الثانية (5-10):</b> مشاركة الطبيعة بعناصرها: البحر والصخر والموج والرياح والمساء والأفق. يشكو إلى البحر همومه ويتخذه صديقًا، ويتمنى قلبًا صلبًا كالصخرة لا يحس بالألم. والبحر مضطرب كاضطرابه، والظلمة آتية من قلبه الحزين لا من الآفاق.','<b>الفكرة الثالثة (11-19):</b> مشهد الغروب الحزين، فيه دموع وعظات، ويشبه مفارقة الروح أو بعد المحبين. يتذكر محبوبته ويودع معه النهار، وتتفق صورة الغروب مع حزنه. ثم يرى نفسه في مرآة المساء مودِّعًا للكون كما تودع الشمس.','<b>التجربة الشعرية:</b> السفر للاستشفاء إثر آلام عاطفية وجسدية، وما أثاره من إحساس بالاغتراب ولوعة الفراق.','<b>التعليل:</b> الطبيعة في القصيدة حية ناطقة تتعادل مع مشاعره، فهي صدى لما في نفسه، وهذا من سمات الاتجاه الوجداني. من التشبيه: «قلب كهذي الصخرة الصماء». ومن الاستعارة: «يجيبني بريحه». والكناية: «آنست يومي زائلا» عن نهاية الشاعر. القصيدة محافظة على وحدة الوزن والقافية، وتتجلى فيها الوحدة الفنية في موقف شعوري واحد، وفيها نزعة تشاؤمية، وهي مرحلة انتقال من الإحياء إلى الوجداني.'],
sum:['«المساء»: نتيجة حب أخفق ومرض، وسفر إلى الإسكندرية.','ثلاث أفكار: الغربة، ومشاركة الطبيعة، والغروب الحزين.','الطبيعة حية تتعادل مع مشاعره.','وحدة فنية ووحدة وزن وقافية، وتشاؤم.'],
qb:[
Q(1,'وُلد خليل مطران في:',['بعلبك','القاهرة','دمشق','بغداد'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(1,'لقب مطران بـ:',['شاعر القطرين','أمير الشعراء','شاعر النيل','شاعر العرب'],0,['صحيح.','لقب شوقي.','لا.','لا.'],''),
Q(1,'سبب سفر الشاعر إلى الإسكندرية:',['طلب الشفاء من مرضه بعد حب أخفق','التجارة','الدراسة','الوظيفة'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(2,'هل شُفي الشاعر بالسفر؟',['لا، بل زادت غربته علة جديدة','نعم تمامًا','نعم جزئيًا','لم يسافر'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(2,'«قلبًا كهذي الصخرة الصماء» أسلوبه:',['تشبيه','طباق','جناس','سجع'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(2,'الطبيعة في القصيدة:',['حية ناطقة تتعادل مع مشاعره','وصف خارجي فقط','غائبة','رمز سياسي'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(3,'«آنست يومي زائلا» كناية عن:',['نهاية الشاعر','قدوم الصباح','الفرح','السفر'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(3,'تمثل القصيدة مرحلة انتقال من:',['الإحياء إلى الاتجاه الوجداني','الوجداني إلى الواقعية','الواقعية إلى الإحياء','المهجر إلى أبولو'],0,['صحيح.','لا.','لا.','لا.'],'')]}
);})();


;
/* ===== ar58.js ===== */
(function(){const Q=BQ; const U=SUBJ_AR.units.find(u=>u.id==='a15'); U.lessons.push(
{t:'مدرسة الديوان: النشأة والخصائص',
long:['<b>النشأة:</b> تأثر العقاد والمازني وشكري بثقافة مطران الفرنسية، لكن ثقافتهم جمعت بين التراث العربي والأدب الإنجليزي. وهم عبد الرحمن شكري (1886-1958م) وعباس محمود العقاد (1889-1964م) وإبراهيم عبد القادر المازني (1889-1949م). نشروا آراءهم في الصحف منذ سنة 1909م، وفي مقدمات دواوينهم، ثم أصدر العقاد والمازني سنة 1921م كتاب «الديوان في الأدب والنقد»، ومنه سميت المدرسة.','<b>أسباب ظهورها:</b> كانوا يمثلون الشباب في أوائل القرن العشرين، يرفضون الاستعمار والفوضى والجهل والفقر، وحين لم يجدوا في الواقع المؤلم مجالًا لأحلامهم لجؤوا إلى الطبيعة والخيال والتأمل في أسرار الكون.','<b>موقفهم من الإحيائيين:</b> أخذوا عليهم الاقتصار على محاكاة النماذج القديمة وغلبة الجانب البياني على المضمون والفكرة، والإفراط في شعر المناسبات والمدح، والاهتمام بقشور الأشياء، وغياب الشخصية الشعرية الواضحة، وإهمال الوحدة الفنية، والمبالغة وضعف الصدق.','<b>خصائص مدرسة الديوان:</b> الجمع بين الثقافتين العربية والإنجليزية؛ الطموح إلى المثل العليا؛ القصيدة كائن حي كل جزء فيه له وظيفته فتكون وحدة فنية؛ وضوح الجانب الفكري والعقلانية؛ التأمل في أسرار الكون؛ الصدق في التعبير؛ مسحة الحزن والتشاؤم؛ التخلص من اللغة القديمة؛ البعد عن المناسبات؛ التعمق في جوهر الظواهر؛ العناية بعنوان القصيدة.','<b>نهاية المدرسة:</b> اختلفوا بعد فترة، وهاجم المازني شكري، وانقضت المدرسة. توقف شكري عن الشعر بعد ديوانه السابع «أزهار الخريف» 1918م، وانصرف المازني عن الشعر إلى القصة والمقال الصحفي، وبقي العقاد ممثلًا لها.'],
sum:['الديوان: شكري والعقاد والمازني، وكتابهم سنة 1921م.','جمعوا بين الثقافة العربية والإنجليزية.','القصيدة عندهم وحدة عضوية حية.','انتهت المدرسة بخلاف شكري والمازني، وبقي العقاد.'],
qb:[
Q(1,'من أعضاء مدرسة الديوان:',['العقاد والمازني وشكري','شوقي وحافظ','مطران والبارودي','أبو شادي'],0,['صحيح.','إحيائيان.','لا.','لا.'],''),
Q(1,'سميت المدرسة بهذا الاسم نسبة إلى:',['كتاب الديوان في الأدب والنقد','ديوان شوقي','جريدة','مجلة'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(2,'صدر كتاب الديوان سنة:',['1921م','1909م','1918م','1949م'],0,['صحيح.','بدأ النشر.','صدور ديوان شكري.','وفاة المازني.'],''),
Q(2,'جمعت ثقافتهم بين:',['العربية والإنجليزية','الفرنسية فقط','التركية والعربية','اليونانية'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(2,'القصيدة عندهم تشبه:',['كائنًا حيًا لكل جزء وظيفته','مجموعة أبيات','معرضًا','سردًا'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(3,'مما أخذوه على الإحيائيين:',['شعر المناسبات والمدح','الصدق','الوحدة','التجديد'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(3,'الذي بقي ممثلًا للمدرسة بعد انقضائها:',['العقاد','المازني','شكري','مطران'],0,['صحيح.','انصرف للقصة والمقال.','توقف بعد 1918م.','لا.'],''),
Q(3,'من خصائص شعرهم:',['وضوح الجانب الفكري والعقلانية','الاهتمام بالقشور','المدح','التقليد'],0,['صحيح.','عابوا ذلك.','عابوه.','عابوه.'],'')]}
);})();


;
/* ===== ar59.js ===== */
(function(){const Q=BQ; const U=SUBJ_AR.units.find(u=>u.id==='a15'); U.lessons.push(
{t:'العقاد: «في رثاء مي» وتحليلها',
long:['<b>الشاعر:</b> عباس محمود العقاد (1889-1964م)، من أعلام التجديد الشعري والفكر النقدي في العصر الحديث. كوّن مع المازني وشكري جماعة الديوان، ويرى الشعر تعبيرًا عن ذات صاحبه ووجدانه، ويعظّم دور الصورة في نقل إحساس الشاعر، ويحرص على تماسك القصيدة.','<b>الموضوع:</b> رثاء الأديبة «مي زيادة» (1886-1941م)، أديبة وشاعرة صاحبة نشاط ثقافي واسع، عرفت بصالونها الأدبي الذي كان يجتمع فيه كبار الأدباء والشعراء.','<b>بناء القصيدة:</b> تبدأ بسؤال لا ينتظر جوابًا، يلقيه الشاعر ليوحي بالفجيعة، وكأن الصالون يفتقد صاحبته. ثم يستعرض صفاتها: حسّية كحلاوة الحديث وجمال الصوت وصفاء الجبين، ومعنوية كالأخلاق الحميدة والذكاء والرأي الصائب. وبعد هذا يصطدم بالواقع: الموت والفناء حكما على كل ذلك، فيتساءل «كل هذا في التراب؟».','<b>الأساليب:</b> غلب الاستفهام (أين) في البداية للتفجع، وجاءت (هل) مرة واحدة، وبعض الاستفهام بلا أداة. و«آه» كلمة شكوى وتوجع. وفي الأمر «سائلوا النخبة»، وفي النداء الأخير «ويك» للتعجب والزجر. والصور: «عرشها المنبر»، «ذكاء كالشهاب»، «رضيات عذاب»، «جمال قدسي».','<b>التعليق:</b> يتماسك النص لفظيًا ومعنويًا؛ تنوع الأساليب الإنشائية وانتقالات الشاعر تحقق بناء متماسكًا. ويتدرج المعنى من الصدمة بالفقد إلى الحسرة والتوجع، ثم تحدي الموت والتأكيد على خلود الأدب. واختار العقاد قافية ملائمة للحالة النفسية، وفي النص ترابط يحقق الوحدة الفنية.'],
sum:['العقاد يرثي مي زيادة.','يبدأ بسؤال التفجع ثم يعدد الصفات الحسية والمعنوية.','ينتهي بصدمة الموت ثم تحدي الفناء.','النص متماسك: وحدة الفكر والشعور.'],
qb:[
Q(1,'قصيدة «في رثاء مي» لـ:',['العقاد','شوقي','مطران','المازني'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(1,'غرضها الشعري:',['الرثاء','المدح','الهجاء','الغزل'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(2,'اشتهرت مي زيادة بـ:',['صالونها الأدبي','قيادة جيش','التجارة','الرسم'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(2,'بدأ الشاعر القصيدة بـ:',['سؤال لا ينتظر جوابًا','وصف الطبيعة','مدح','حكمة'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(2,'من الصفات الحسية لمي:',['حلاوة الحديث وجمال الصوت','الذكاء','الرأي الصائب','الأخلاق'],0,['صحيح.','معنوية.','معنوية.','معنوية.'],''),
Q(3,'«ذكاء كالشهاب» أسلوبه:',['تشبيه','كناية','طباق','جناس'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(3,'«آه» في النص تعبر عن:',['الشكوى والتوجع','الفرح','الأمر','النفي'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(3,'تتحقق الوحدة الفنية في النص بسبب:',['ترابط الفكر والشعور والجو الحزين','تعدد الأغراض','قلة الصور','كثرة المحسنات'],0,['صحيح.','عكسها.','لا.','لا.'],'')]}
);})();


;
/* ===== ar60.js ===== */
(function(){const Q=BQ; const U=SUBJ_AR.units.find(u=>u.id==='a15'); U.lessons.push(
{t:'مدرسة أبولو: النشأة والسمات الفنية',
long:['<b>ظروف النشأة:</b> ظهرت في بداية العقد الرابع من القرن الماضي، بعد أن واجه الديوانيون الشعراء المحافظين في معركة أدبية. وبعد توقف شكري عن الشعر بعد «أزهار الخريف» 1918م، وانصراف المازني إلى الصحافة والقصة والمقال، بقي العقاد وحده من الديوانيين. وفي هذا الواقع الذي شهد تجمد الإحيائيين والديوانيين ظهرت مدرسة أبولو محاولة أن تتجاوز الاتجاهين وتكمل ما بهما من نقص. و«أبولو» اسم مأخوذ من إله النور والفن والجمال عند اليونان، واتخاذه يدل على التأثر بالثقافات الأجنبية.','<b>روافدها:</b> أفادت من خليل مطران ومن الصراع بين الإحيائيين والديوانيين، ومن الشعر الرومانتيكي الأوروبي والإنجليزي خاصة. وعاش رائدها أحمد زكي أبو شادي نحو عشر سنوات في إنجلترا يدرس الطب. ومن زملائه: إبراهيم ناجي وعلي محمود طه ومحمد عبد المعطي الهمشري وصالح جودت. وتأثروا بأدب المهجر، وخاصة جبران، فاتجهوا بشعرهم وجهة عاطفية حادة. وأحسوا باستقلال الشخصية والحرية الفردية، وتشبعوا بروح الثورة التحررية منذ ثورة 1919م.','<b>الجمعية والمجلة:</b> ظهرت مجلة «أبولو» سنة 1932م، وتكونت «جمعية أبولو» في العام نفسه، واتخذوا خليل مطران أبًا روحيًا لهم. وكان أبو شادي قد أخرج ديوانه الأول «أنداء الفجر» سنة 1911م.','<b>السمات الفنية:</b> (1) الإيغال في ذاتية التجربة الشعرية والحنين إلى مواطن الذكريات. (2) استعمال اللغة استعمالًا جديدًا في دلالات الألفاظ والمجازات، مع الميل إلى التجسيد (تحويل المعنويات إلى حسية) والتشخيص (منح الصفة الإنسانية لغير الإنسان)، واستخدام الرمز، والكلمات الرشيقة، والأساطير الأجنبية مثل إيزيس وأوزوريس. (3) حب الطبيعة والولع بها ومناجاتها. (4) التشاؤم والاستسلام للآلام والأحزان والتأمل واليأس. (5) تعدد الموضوعات: المرأة وعذاب الحياة والطبيعة والشكوى والحنين للذكريات، والابتعاد عن الشعر السياسي.','<b>التجديد في شكل القصيدة:</b> الميل إلى تحرير القصيدة من وحدة القافية بتعدد القوافي، والميل إلى الموسيقا الهادئة، وتقسيم القصيدة إلى مقاطع تتعدد قوافيها وأوزانها، واستخدام الشعر المرسل الذي لا يلتزم قافية، وكان أكثرهم جرأة أبو شادي في قصيدته «الفنان» سنة 1926م، والتزامهم بالوحدة الفنية للقصيدة.'],
sum:['أبولو: إله النور والفن، وبها تسمت المدرسة (مجلة 1932م).','الرائد: أحمد زكي أبو شادي، والأب الروحي: مطران.','سماتها: ذاتية، طبيعة، تجسيد وتشخيص، تشاؤم.','التجديد: تعدد القوافي، مقاطع، شعر مرسل.'],
qb:[
Q(1,'رائد مدرسة أبولو:',['أحمد زكي أبو شادي','العقاد','شوقي','المازني'],0,['صحيح.','ديواني.','إحيائي.','ديواني.'],''),
Q(1,'ظهرت مجلة أبولو سنة:',['1932م','1921م','1908م','1949م'],0,['صحيح.','كتاب الديوان.','مقدمة مطران.','لا.'],''),
Q(1,'الأب الروحي للجمعية:',['خليل مطران','العقاد','البارودي','جبران'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(2,'«أبولو» عند اليونان:',['إله النور والفن والجمال','مدينة','بطل','نهر'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(2,'منح الصفة الإنسانية لغير الإنسان:',['التشخيص','التجسيد','الكناية','الطباق'],0,['صحيح.','تحويل المعنوي إلى حسي.','لا.','لا.'],''),
Q(2,'من سماتهم الفنية:',['حب الطبيعة ومناجاتها','الاهتمام بالمدح','الشعر السياسي','التقليد'],0,['صحيح.','لا.','ابتعدوا عنه.','لا.'],''),
Q(3,'من مظاهر التجديد في شكل القصيدة:',['تعدد القوافي والمقاطع','وحدة القافية','الموسيقا الصاخبة','المدح'],0,['صحيح.','عكسه.','يميلون للهادئة.','لا.'],''),
Q(3,'أجرأهم في استخدام الشعر المرسل:',['أبو شادي في قصيدة «الفنان»','العقاد','ناجي','مطران'],0,['صحيح.','لا.','لا.','لا.'],'')]}
);})();


;
/* ===== ar61.js ===== */
(function(){const Q=BQ; const U=SUBJ_AR.units.find(u=>u.id==='a15'); U.lessons.push(
{t:'محمود حسن إسماعيل: «أهواك يا وطني»',
long:['<b>الشاعر:</b> محمود حسن إسماعيل (1910-1977م)، شاعر مصري تأثر شعره في مرحلته المبكرة بنشأته الريفية وحبه للريف، كما يبدو في ديوانه «أغاني الكوخ» الذي عرف به فقيل: شاعر الكوخ. تتميز صوره الشعرية بالإبعاد في المجاز وتراكب الاستعارات. من دواوينه: أغاني الكوخ، وقاب قوسين، ونهر الحقيقة (ومنه هذا النص).','<b>الفكرة:</b> الوطن في النص وجود حي وعالم ينبض بالحياة والحركة. تسبق كلمة «كل» أداة النداء وتتلوها مفردات من عالم الأصوات (لحن، صفق، شدو) تدل على السرور والنشوة، فيصير البيت الأول مجمع النص: الوطن هو منبع السحر والحب.','<b>محورا النص:</b> محور الحب (حب الوطن) ومحور الفداء والتضحية في سبيله. في إطار الحب يأتي الحديث عن الطبيعة (غناء الطيور، الريف) ثم يعترف بالحب صريحًا: «أهواك يا وطني». وحين يذكر التحديات التي تعترض الوطن يخاطبه: «يا صخرةً وهنت رياح الدهر»، ثم يعود إلى الحب. ويأتي حديث الفداء: «مهما استبد الليل يا وطني.. نبدده»، فيتحول كل ما في الوطن إلى التضحية والفداء.','<b>رموز وصور:</b> رمز الهلال للإسلام والصليب للمسيحية، فالوطن يجمع الجميع. الليل استعارة للمحن والتحديات، ووصفه بالاستبداد والتجبر؛ ويُمزّق ويُحرّق كأنه مادة. شُبّهت التحديات بالرياح العاصفة، والوطن بالصخرة التي لم تهن. وجعل الآمال نبتًا يُغرس في طريق تقدم الوطن، وجعل الوطن كائنًا حيًا يحرك خطاه.','<b>التعليق:</b> غنية بالصور المكثفة المتتابعة، وفيها لغة يغلب عليها التجوز والإبعاد. وموسيقاها ساحرة رشيقة موحية بالحب والتفاؤل، وقافيتها تنشر عبق الحب والأمل. تحققت الوحدة الفنية بوحدة الموضوع (حب الوطن) ووحدة الجو النفسي.','<b>أعلام أبولو:</b> أبو شادي (الطبيب)، وإبراهيم ناجي، وعلي محمود طه (المهندس)، والهمشري، ومحمود حسن إسماعيل، وصالح جودت، وغيرهم؛ ومن العرب: أبو القاسم الشابي من تونس.'],
sum:['الشاعر: محمود حسن إسماعيل، شاعر الكوخ.','محورا النص: الحب والفداء.','الليل رمز للمحن، والهلال والصليب لوحدة الوطن.','وحدة فنية: موضوع وجو نفسي واحد.'],
qb:[
Q(1,'لقب محمود حسن إسماعيل:',['شاعر الكوخ','أمير الشعراء','شاعر النيل','شاعر القطرين'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(1,'ديوان النص:',['نهر الحقيقة','أغاني الكوخ','أنداء الفجر','أزهار الخريف'],0,['صحيح.','ديوان آخر له.','لأبي شادي.','لشكري.'],''),
Q(2,'محورا النص:',['الحب والفداء','الحزن والبكاء','المدح والهجاء','الغربة والحنين'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(2,'الليل في النص رمز لـ:',['المحن والتحديات','الراحة','النوم','الحب'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(2,'رمز الهلال والصليب يدل على:',['وحدة أبناء الوطن','الحرب','الدين','التجارة'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(3,'شُبّه الوطن أمام التحديات بـ:',['الصخرة','الشجرة','النهر','الجبل'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(3,'وُصف الليل بأنه:',['مستبد يمزق ويحرق','هادئ','جميل','قصير'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(3,'تحققت الوحدة الفنية بـ:',['وحدة الموضوع والجو النفسي','تعدد الأغراض','تباين العواطف','كثرة القوافي'],0,['صحيح.','لا.','لا.','لا.'],'')]}
);})();


;
/* ===== ar62.js ===== */
(function(){const Q=BQ; const U=SUBJ_AR.units.find(u=>u.id==='a15'); U.lessons.push(
{t:'مدرسة المهجر: النشأة والخصائص',
long:['<b>النشأة وأثر البيئة:</b> في منتصف القرن التاسع عشر اضطر بعض أبناء الشام من العرب المسيحيين إلى الهجرة عن لبنان بسبب الاضطهاد السياسي والصراع المذهبي الديني والفقر، وتطلعوا إلى الحرية والكسب. اتجهوا إلى الأمريكتين الشمالية أولًا ثم الجنوبية. وبعد أن استقروا بدأت البيئة الجديدة تؤثر في حياتهم وأحاسيسهم وأدبهم؛ ولأن الشعور الجديد الذي اكتسبوه في الوطن الجديد هو الشعور بالحرية، اتجه شعراؤهم إلى التعبير عن حياتهم الجديدة، مع التحرر من القيود الشعرية التقليدية بدرجات متفاوتة. وكانت أمريكا الجنوبية أشبه ما تكون بالمجتمعات الشرقية.','<b>الرابطة القلمية:</b> تكونت من الشعراء المهاجرين في أمريكا الشمالية وتأسست في نيويورك سنة 1920م، وكان رائدها جبران خليل جبران، ومن أعضائها: نسيب عريضة، وعبد المسيح حداد، وميخائيل نعيمة، وأمير شعرائها إيليا أبو ماضي، ورشيد أيوب، وندرة حداد. وكانت تميل إلى التجديد والثورة على الشعر التقليدي.','<b>العصبة الأندلسية:</b> نشأت في أمريكا الجنوبية وتكونت عام 1933م بالبرازيل، ومن أعضائها: رشيد سليم الخوري (القروي)، وشكر الله الجر، وإلياس فرحات، وفوزي المعلوف، ورياض المعلوف. وكانت أول أمرها تميل إلى المحافظة وعقد الصلة بين القديم والجديد.','<b>خصائص أدب المهجر (التجديد في الموضوع):</b> سمات رومانتيكية تأثروا فيها بمدرسة أبولو؛ ولا يقتصر ذلك على التأثير، بل أقبل قراء الشعر في الوطن العربي على شعرهم. وفي رأيهم أن الشعر تهذيب النفس وإعلاء الحق ونشر الخير والجمال والسمو إلى المثل العليا. ونزعوا إلى استبطان النفس الإنسانية، وتأملوا حقائق الكون والحياة والخير والشر والموت. ونشأت النزعة الروحية، ونادوا بالأخوة الإنسانية والمحبة والتساند الاجتماعي والإيثار. واتجهوا إلى الطبيعة وامتزجوا بها وجعلوها حية متحركة، وشعروا بحنين جارف إلى وطنهم.','<b>التجديد في الفن الشعري:</b> المغالاة في التجديد عند بعض أدباء الشمال؛ الاهتمام بالنثر، ومن كتب جبران: عرائس المروج، الأجنحة المتكسرة، الأرواح المتمردة، العواصف؛ وكتب نعيمة «الغربال» نقدًا. الميل إلى الرمز كقصيدة «التينة الحمقاء» لإيليا أبي ماضي. التمسك بالوحدة الفنية بل الوحدة الشعرية في الديوان الواحد (همس الجفون لنعيمة، الجداول لأبي ماضي). الاهتمام بالصورة الشعرية. التصرف في الأوزان والقوافي: النثر الشعري، والقافية المزدوجة، والمقطوعات المتنوعة. الميل إلى اللغة الحية سهلة الأسلوب. اتخاذ القصة وسيلة للتعبير.'],
sum:['الهجرة بسبب الاضطهاد والفقر وطلب الحرية.','الرابطة القلمية 1920م (نيويورك، جبران) والعصبة الأندلسية 1933م (البرازيل).','سمات: نزعة روحية، طبيعة، حنين، تأمل في الكون.','فنيًا: رمز، وحدة الديوان، لغة حية، وتنوع الأوزان.'],
qb:[
Q(1,'تأسست الرابطة القلمية في:',['نيويورك سنة 1920م','البرازيل 1933م','القاهرة','باريس'],0,['صحيح.','العصبة.','لا.','لا.'],''),
Q(1,'رائد الرابطة القلمية:',['جبران خليل جبران','القروي','شكر الله الجر','فوزي المعلوف'],0,['صحيح.','العصبة.','العصبة.','العصبة.'],''),
Q(1,'تكونت العصبة الأندلسية في:',['أمريكا الجنوبية (البرازيل) 1933م','نيويورك','لبنان','مصر'],0,['صحيح.','الرابطة.','لا.','لا.'],''),
Q(2,'أمير شعراء الرابطة القلمية:',['إيليا أبو ماضي','ميخائيل نعيمة','نسيب عريضة','ندرة حداد'],0,['صحيح.','ناقد وشاعر.','لا.','لا.'],''),
Q(2,'أبرز ما أحسوه في الوطن الجديد:',['الشعور بالحرية','الخوف','الفقر','الاضطهاد'],0,['صحيح.','لا.','لا.','تركوه.'],''),
Q(2,'من خصائص أدبهم:',['النزعة الروحية والتأمل في الكون','المدح','الهجاء','التقليد'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(3,'«التينة الحمقاء» قصيدة تدل على ميلهم إلى:',['الرمز','الهجاء','الرثاء','الفخر'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(3,'كتاب «الغربال» لـ:',['ميخائيل نعيمة','جبران','أبي ماضي','القروي'],0,['صحيح.','لا.','لا.','لا.'],'')]}
);})();


;
/* ===== ar63.js ===== */
(function(){const Q=BQ; const U=SUBJ_AR.units.find(u=>u.id==='a15'); U.lessons.push(
{t:'ميخائيل نعيمة: «من أنت يا نفسي»',
long:['<b>الشاعر:</b> ميخائيل نعيمة من شعراء المهجر، وُلد في بسكنتا بلبنان سنة 1889م، سافر إلى أمريكا سنة 1911م، ودرس الحقوق وحصل على الجنسية الأمريكية، وانضم إلى الرابطة القلمية، ثم عاد إلى بسكنتا سنة 1932م وتوفي سنة 1988م. كان من جيل التنوير، فهو شاعر وقاص ومسرحي وناقد، وأبرز كتبه النقدية «الغربال».','<b>فكرة القصيدة:</b> يخاطب الشاعر نفسه في سبعة مقاطع. في كل مقطع من الستة الأولى يتوجه إلى عنصر من الطبيعة (البحر، الرعد والبرق، الريح، الفجر، الشمس، البلبل) ويسأل: هل النفس جزء منه؟ ثم يصل في المقطع السابع إلى أن النفس ريح ونسيم وموج وبحر ورعد وبرق وليل وفجر، وأنها «فيض من إله».','<b>عنوان القصيدة:</b> جاء بصيغة استفهام يثير الانتباه ويحمل معنى الحيرة إزاء قضية وجودية، هي حقيقة النفس. وتمتد الدلالة إلى النفس الإنسانية عامة.','<b>البناء الفني:</b> لكل مقطع عنصر مستقل لكنه متصل بالباقي، فتتحقق وحدة التشكيل. ويقوم البناء اللغوي على أسلوب الشرط بـ«إن»، وفعلاه (رأيت) و(سمعت) يتكرران معًا أو يقتصر على أحدهما. وتنتهي المقاطع الستة باستفهام بالأداة «هل»، مثل: هل من الأمواج جئت؟ هل من الفجر انبثقت؟','<b>التجربة الشعرية:</b> تقترب من التأمل الفلسفي، لكن الشاعر يقدمها صورًا حسية تحرك الوجدان؛ ففي المقطع الأول موج البحر ثائر أو هادئ، وفي الثاني صوت الرعد القاصف ووميض البرق، ويتواصل الشاعر مع كل عنصر.'],
sum:['سبعة مقاطع: ستة تسأل عن أصل النفس والسابع يجيب.','العناصر: البحر، الرعد والبرق، الريح، الفجر، الشمس، البلبل.','أسلوب الشرط بـ«إن» والاستفهام بـ«هل».','الخلاصة: النفس فيض من إله.'],
qb:[
Q(1,'قصيدة «من أنت يا نفسي» لـ:',['ميخائيل نعيمة','أبي ماضي','شوقي','مطران'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(1,'عدد مقاطع القصيدة:',['سبعة','أربعة','ستة','عشرة'],0,['صحيح.','لا.','المقاطع الأولى ستة والسابع خلاصة.','لا.'],''),
Q(2,'أداة الاستفهام التي تنتهي بها المقاطع الستة:',['هل','من','متى','كيف'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(2,'أداة الشرط التي يقوم عليها البناء اللغوي:',['إن','لو','كلما','مهما'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(2,'عنوان القصيدة صيغته:',['استفهام','نداء','أمر','نفي'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(2,'تدور القصيدة حول:',['حقيقة النفس','الوطن','الحب','الرثاء'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(3,'ليس من عناصر الطبيعة في القصيدة:',['الجبل الصخري المصمت','البحر','الشمس','البلبل'],0,['صحيح، لم يذكر كعنصر مستقل.','مذكور.','مذكور.','مذكور.'],''),
Q(3,'الخلاصة في المقطع السابع:',['النفس فيض من إله','النفس عدم','النفس من البحر فقط','لا جواب'],0,['صحيح.','لا.','لا.','أجاب.'],'')]}
);})();


;
/* ===== ar64.js ===== */
(function(){const Q=BQ; const U=SUBJ_AR.units.find(u=>u.id==='a15'); U.lessons.push(
{t:'الواقعية والمدرسة الجديدة: «النسور» لمحمد إبراهيم أبو سنة',
long:['<b>الشاعر:</b> وُلد محمد إبراهيم أبو سنة سنة 1937م في قرية من قرى مركز الصف بمحافظة الجيزة، وشهد تحولات المجتمع المصري وأحداث المجتمع العربي. من رواد الشعر الجديد وأبرز شعراء الجيل الثاني فيه. من دواوينه: البحر موعدنا، وتأملات في المدن الحجرية، وأجراس المساء، وقلبي وغازلة الثوب الأزرق، ومرايا النهار البعيد.','<b>فكرة النص:</b> الإنسان الطموح، ثم الحاملون المستسلمون، ثم إصرار الطامحين، ثم استمرار طموحهم. تقوم التجربة على أربعة مواقف تبين منهجين في الحياة: الأول يستند إلى الكبرياء والحرية والطموح والترفع عن المطالب الهينة والتطلع إلى الأبقى والأخلد. والثاني يمضي في حياة دعة وخمول وسد لغريزة الجوع واستسلام للجبن والخوف وتوقع الموت.','<b>المواقف:</b> (1) النسور طليقة هائمة تتطلع إلى أعالي الجبال، ولا تنشغل بغيرها من الحياة السهلة، وتطمح إلى الخلود فلا ترتبط بمدار محدد. (2) لوحة معاكسة: أرانب خائفة في مكان ضيق منخفض تنتظر مصيرًا مغطى بالموت وتفر إلى جحورها. (3) النسور هائمة وهي على وعي بما تدبر، تحت مراقبة الحاقدين. (4) النسر معتز بنفسه رافع رأسه مهما تبدلت أحواله بين النجاح والفشل، ولا يلتفت إلى الوراء.','<b>سمات الشعر الجديد:</b> (1) البعد عن المباشرة واستخدام اللغة الموحية: «النسور» توحي بالقوة وبعد النظر، و«الأرانب» توحي بالخمول والجبن والخوف والحرص على الحياة. (2) الرمز: النسور رمز الطموح والحرية والإباء، والأرانب رمز الضعف والاستسلام. (3) الاعتماد على الصور الكلية والممتدة لا الجزئية فقط (استعارة وتشبيه وكناية). (4) استيحاء التراث: «ترجف بالخوف» من الآية الكريمة «ترجف الراجفة»، و«النصال التي تتعاقب خلف النصال» من قول المتنبي.'],
sum:['النسور رمز الطموح والإباء، والأرانب رمز الخمول والخوف.','أربعة مواقف تعرض منهجين في الحياة.','لغة موحية، رمز، صور كلية وممتدة، استيحاء التراث.','الشاعر: محمد إبراهيم أبو سنة (1937م).'],
qb:[
Q(1,'تمثل «النسور» في النص:',['الطموح والحرية والإباء','الخوف','الجبن','الخمول'],0,['صحيح.','للأرانب.','للأرانب.','للأرانب.'],''),
Q(1,'ترمز «الأرانب» إلى:',['الضعف والخمول والجبن والحرص على الحياة','الطموح','القوة','الحرية'],0,['صحيح.','للنسور.','للنسور.','للنسور.'],''),
Q(1,'النص يعرض منهجين في الحياة عبر:',['أربعة مواقف','موقف واحد','ستة مواقف','مقدمة فقط'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(2,'«ترجف بالخوف» استيحاء من:',['آية كريمة (ترجف الراجفة)','قول لشوقي','حديث','مثل شعبي'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(2,'«النصال التي تتعاقب خلف النصال» استيحاء من قول:',['المتنبي','أبي تمام','البحتري','المعري'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(2,'من سمات الشعر الجديد في النص:',['اللغة الموحية والرمز','المباشرة والتقريرية','قصر الصورة على التشبيه','الالتزام بالقافية الواحدة'],0,['صحيح.','ينأى الشاعر عنها.','يعتمد الصور الكلية والممتدة.','لا.'],''),
Q(3,'الصورة الكلية في النص هي:',['الصورة المقترنة بالرمز: النسور مقابل الأرانب','تشبيه واحد','كناية','لا صورة'],0,['صحيح.','جزئي.','جزئية.','توجد.'],''),
Q(3,'من دواوين أبي سنة:',['أجراس المساء','الجداول','الغربال','الأجنحة المتكسرة'],0,['صحيح.','لأبي ماضي.','كتاب لنعيمة.','لجبران.'],'')]}
);})();


;
/* ===== ar65.js ===== */
(function(){const Q=BQ; const U=SUBJ_AR.units.find(u=>u.id==='a15'); U.lessons.push(
{t:'«النسور»: الأسلوب والموسيقى وشعر التفعيلة',
long:['<b>الجمع:</b> استخدم الشاعر الجمع في قصيدته لأنه يبحث أمرًا من أمور الإنسان في عصرنا. ظهر الجمع في مجالين: العظمة (النسور، الجبال، الشموس، النجوم، النصال، هامات، الذرا، المنارات) والدعة (الأرانب، الحقول، السهول، الظلال، غدران).','<b>الطباق والمقابلة:</b> الطباق في «تعلو وتخفق» يوازن بين الشيء ونقيضه. والمقابلة في «النسور الطليقة في الفضاء» مقابل «الأرانب قابعة في المضيق العميق».','<b>التكرار:</b> لتأكيد المعنى كتكرار كلمة «النسور» في العنوان ثم ثلاث مرات في النص، و«السهول» ثلاث مرات، و«الأرانب» مرتين، وتكرار الجملة «النسور الطليقة ... الأفق» ثلاث مرات.','<b>الأفعال:</b> شاع الفعل المضارع للدلالة على التجدد والاستمرار. عند الطامحين: ترصد، تتذكر، تسدد، تتعالى، تحلق ... وعند الحاملين: تقفز، تأكل، ترجف، وجاء اسم الفاعل «قابعة»؛ وبذلك يتأكد التناقض بين الموقفين.','<b>شعر التفعيلة:</b> (أ) يقوم السطر الشعري فيه على التفعيلة بصرف النظر عن عدد تفعيلاته، فلا يهتم بالتساوي بين السطور، ويرتبط بالمعنى ودفقات الشعور دون حشو أو زيادة. (ب) لا يلتزم بالقافية لكنه لا يتخلى عنها كلية؛ فيضع قوافي داخلية متنوعة وفق إيقاع يراه الشاعر. وقد جاء بعض القوافي مطلقًا (متحركًا) وبعضها مقيدًا (ساكنًا).','<b>الموسيقى الداخلية:</b> يعتمد الشاعر على الإيقاع الداخلي والتناسق بين الحروف وإيقاع الكلمات والجمل.'],
sum:['الجمع: عظمة (النسور) مقابل دعة (الأرانب).','طباق ومقابلة وتكرار لتأكيد المعنى.','المضارع للتجدد، واسم الفاعل للثبات.','شعر التفعيلة: التفعيلة أساس السطر، وقوافٍ متنوعة.'],
qb:[
Q(1,'الطباق في النص ورد في:',['تعلو وتخفق','النسور والأرانب','الفضاء والأفق','ترصد وتسدد'],0,['صحيح.','ليسا ضدين لفظيًا هنا.','لا.','لا.'],''),
Q(1,'شعر التفعيلة يقوم السطر فيه على:',['التفعيلة','تساوي عدد الكلمات','القافية الواحدة','عدد ثابت من التفعيلات'],0,['صحيح.','لا.','لا يلتزم بها.','لا يهتم بالتساوي.'],''),
Q(2,'تكرار كلمة «النسور» غرضه:',['تأكيد المعنى المراد','حشو','الفخر','الهجاء'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(2,'دلالة الفعل المضارع في القصيدة:',['التجدد والاستمرار','الانتهاء','الأمر','الشرط'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(2,'من ألفاظ «العظمة» في النص:',['المنارات','الغدران','الحقول','الظلال'],0,['صحيح.','دعة.','دعة.','دعة.'],''),
Q(2,'من ألفاظ «الدعة»:',['السهول','الذرا','النجوم','الشموس'],0,['صحيح.','عظمة.','عظمة.','عظمة.'],''),
Q(3,'«الأرانب قابعة في المضيق العميق» مع «النسور الطليقة في الفضاء» تسمى:',['مقابلة','جناس','سجع','تورية'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(3,'اسم الفاعل الذي جاء مع الأرانب:',['قابعة','ترجف','تأكل','تقفز'],0,['صحيح.','فعل مضارع.','فعل مضارع.','فعل مضارع.'],'')]}
);})();


;
/* ===== ar66.js ===== */
(function(){const Q=BQ; const U=SUBJ_AR.units.find(u=>u.id==='a15'); U.lessons.push(
{t:'النثر: المقال («التكافل الاجتماعي في الإسلام» لأحمد حسن الزيات)',
long:['<b>المقال:</b> بحث قصير في العلم أو الأدب أو السياسة أو الاجتماع، ينشر في صحيفة أو مجلة. تتعدد أنواعه من حيث الشكل والمضمون.','<b>الكاتب:</b> أحمد حسن الزيات، من مواليد محافظة الدقهلية سنة 1885م، حفظ القرآن وتعلم في الأزهر ثم التحق بالجامعة الأهلية، ودرس الحقوق في فرنسا، وأنشأ مجلة «الرسالة»، وتوفي سنة 1968م.','<b>فكرة المقال:</b> عالج الكاتب الفقر بوصفه أصل كل داء ومصدر كل شر. وعرض: بعض الأهداف السامية لرسالة الإسلام، وأسباب اختيار الله لجزيرة العرب لكفاح الفقر، وبوادر الإصلاح الإلهي، وسبل علاج الفقر: الزكاة والصدقات، والكسر من حدة الشهوة والطموح، والغض من إشراف الطمع، والترغيب في الزهد والقناعة.','<b>الاتجاه الأدبي:</b> يمثل اتجاه المحافظين في النثر الذين حافظوا على سلامة الأداء وأحيوا التراث وتأثروا بأساليب القدماء. والزيات مدرسة جديدة قامت على دعامتين: الإفادة من آثار الفكر الغربي، والعودة إلى بلاغة القدماء من إيجاز وصيانة الفواصل وقصرها وجمال اللفظ ووقع الموسيقى.','<b>الخصائص الأسلوبية:</b> التركيز على الفكرة المحورية باستخدام صيغ التفضيل (أرفع، أكثر، أوفر)، والترادف والتوكيد، والاستشهاد بالآيات والأحاديث، والاستقصاء. وتنسيق المفردات والجمل والعبارات وتوازنها، والسجع غير المتكلف والجناس. ومن الصور: التشبيه البليغ (الفقر أصل كل داء)، والكناية، والاستعارة المكنية (أركان الإسلام، قلم أظفار الفقر)، والفواصل الموسيقية كالازدواج.'],
sum:['مقال اجتماعي أدبي في علاج الفقر.','اتجاه محافظ يجدد التراث ويفيد من الفكر الغربي.','فكرة محورية مؤكدة بالاستشهاد والتفضيل.','سجع غير متكلف وصور بيانية.'],
qb:[
Q(1,'المقال هو:',['بحث قصير ينشر في صحيفة أو مجلة','كتاب كبير','قصيدة','مسرحية'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(1,'صاحب مقال «التكافل الاجتماعي في الإسلام»:',['أحمد حسن الزيات','طه حسين','العقاد','المازني'],0,['صحيح.','من المحافظين المجددين.','لا.','لا.'],''),
Q(2,'أنشأ الزيات مجلة:',['الرسالة','الهلال','المقتطف','أبولو'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(2,'الفكرة المحورية للنص:',['علاج الإسلام للفقر','الحرب','التجارة','الشعر'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(2,'«الفقر أصل كل داء ومصدر كل شر» نوعه:',['تشبيه بليغ','طباق','كناية عن صفة','جناس'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(2,'استخدم صيغ التفضيل مثل أرفع وأكثر وأوفر ليؤكد:',['الفكرة المحورية','الذم','الوصف','السؤال'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(3,'من دعامتي مذهب الزيات الأدبي:',['العودة إلى بلاغة القدماء','هجر التراث','النثر الشعري','العامية'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(3,'من سبل علاج الفقر في المقال:',['الزكاة والصدقات','الغزو','التجارة بالربا','الاحتكار'],0,['صحيح.','لا.','المقال يحرم الربا.','لا.'],'')]}
);})();


;
/* ===== ar67.js ===== */
(function(){const Q=BQ; const U=SUBJ_AR.units.find(u=>u.id==='a15'); U.lessons.push(
{t:'خصائص كتابة الزيات والرواية',
long:['<b>خصائص أسلوب الزيات:</b> فكر واضح سامٍ؛ يميل إلى الإطناب واستيفاء الفكرة؛ يعتمد على التصوير وله تشبيهات مبتكرة؛ يستخدم اللفظة في مكانها الملائم فتشع إيحاءات؛ يعكس أحاسيسه؛ له أسلوب خاص ليس بالمرسل ولا بالمسجوع المقيد بقيود السجع والتكلف؛ عباراته عربية سليمة فصيحة؛ وفي نصه موسيقى نابعة من تقطيع الجمل تقطيعًا متوازيًا واستخدام السجع غير المتكلف.','<b>الرواية:</b> نوع خاص من القصة. القصة بمعناها العام حكاية حدث أو أحداث يقوم بها شخصيات من البشر أو غير البشر، تعين فيها الزمان والمكان أو لا. وفي الرواية: تحاكي الواقع المعيش، والشخصيات من طينة البشر الذين نعيش بينهم، وتتحرك في أماكن معروفة (كالقاهرة أو قرية من قرى الريف)، والأحداث في زمن معلوم قد تدل عليه أحداث تاريخية معروفة. واللغة أصابها التغيير فأصبحت قريبة من لغة الحياة اليومية. وحجمها كبير نسبيًا.','<b>نشأتها في الأدب العربي:</b> لم تظهر الرواية بمعناها الفني في الأدب العربي إلا في أوائل القرن العشرين. ومن الروايات الرائدة رواية «زينب» للدكتور محمد حسين هيكل (1888 - 1956) التي صدرت سنة 1913م. وبلغ نجيب محفوظ (1911 - 2006) ذروة الإبداع في هذا الفن حتى نال جائزة نوبل للآداب سنة 1988، ومن أشهر أعماله الثلاثية: بين القصرين، وقصر الشوق، والسكرية.'],
sum:['أسلوب الزيات: واضح، مصور، سجع غير متكلف.','الرواية: واقعية، شخصيات من البشر، زمان ومكان معروفان، حجم كبير.','زينب (هيكل، 1913م) رائدة، ونجيب محفوظ نوبل 1988م.'],
qb:[
Q(1,'أول رواية رائدة ذكرت في الكتاب:',['زينب','بين القصرين','السكرية','قصر الشوق'],0,['صحيح.','لمحفوظ.','لمحفوظ.','لمحفوظ.'],''),
Q(1,'مؤلف «زينب»:',['محمد حسين هيكل','نجيب محفوظ','الزيات','العقاد'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(1,'سنة حصول نجيب محفوظ على نوبل:',['1988','1913','2006','1956'],0,['صحيح.','سنة صدور زينب.','سنة وفاته.','وفاة هيكل.'],''),
Q(2,'الثلاثية تتكون من:',['بين القصرين وقصر الشوق والسكرية','زينب وبين القصرين','ثلاث قصص قصيرة','ثلاث مسرحيات'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(2,'من خصائص الرواية:',['تحاكي الواقع المعيش','شخصيات خرافية','لا زمان لها','قصيرة جدًا'],0,['صحيح.','شخصياتها من طينة البشر.','زمانها معلوم.','حجمها كبير نسبيًا.'],''),
Q(2,'أسلوب الزيات:',['ليس بالمرسل ولا بالمسجوع المقيد','مرسل تمامًا','مسجوع متكلف','عامي'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(3,'لغة الرواية:',['قريبة من لغة الحياة اليومية','غريبة','قديمة','رموز فقط'],0,['صحيح.','لا.','لا.','لا.'],'')]}
);})();


;
/* ===== ar68.js ===== */
(function(){const Q=BQ; const U=SUBJ_AR.units.find(u=>u.id==='a15'); U.lessons.push(
{t:'القصة القصيرة و«الكنيسة نورت» لإبراهيم أصلان',
long:['<b>القصة القصيرة:</b> شكل فني من أشكال القصة يتميز بقصره، ومسألة القصر فيها مرونة؛ فزمن قراءتها قد يكون بضع دقائق وقد يبلغ ساعتين، وحجمها من أقل من ألف كلمة إلى اثني عشر ألفًا. وإذا زادت على ثلاثين ألفًا عدت رواية قصيرة. الفارق الحاسم بينها وبين الرواية يرجع إلى طبيعة البناء الفني: فالرواية تقدم حياة كاملة لشخصية أو عدة شخصيات، أما القصة القصيرة فهي عمل فني يتميز بإحكام البناء، محدودة الشخصيات، قليلة الأحداث، قصيرة المدى الزمني غالبًا، والتعبير فيها في غاية الإيجاز، فكل وصف مقصود وكل عبارة لها دلالتها. وغايتها توصيل رسالة إلى المتلقي لا بصورة تقريرية مباشرة بل بحكاية قصصية تحاكي واقع الحياة.','<b>نشأتها عربيًا:</b> عرف الأدب العربي هذا الشكل خلال العقد الثاني من القرن العشرين. ومن الأعمال الرائدة قصة «سنتها الجديدة» لميخائيل نعيمة، وقصة «في القطار» لمحمد تيمور، ثم تطور على يد عبيد وعيسى عبيد وطاهر لاشين، ثم الأجيال اللاحقة وعلى رأسهم نجيب محفوظ ويوسف إدريس ويوسف الشاروني وصنع الله إبراهيم وبهاء طاهر.','<b>الكاتب:</b> إبراهيم أصلان (1935 - 2012م) من كتاب جيل الستينيات، ولد بقرية شبشير الحصة التابعة لمركز طنطا، ونشأ في القاهرة، ومن أشهر أعماله القصصية «بحيرة المساء»، ومن رواياته «مالك الحزين» و«عصافير النيل».','<b>فكرة «الكنيسة نورت»:</b> تعبر عن عراقة الوحدة الوطنية بين أبناء مصر، وتصور الحالة الوطنية بتداخل النسيج الإسلامي والمسيحي مع قدوم رمضان؛ إذ يهنئ المسيحيون أشقاءهم المسلمين بقدوم الشهر الفضيل. يشارك الإخوة المسيحيون في تزيين الحارة وشراء أدوات الزينة، ويصرون على الإفطار مع الأذان. وتنتظر الأطفال لحظة مدفع الإفطار على شاطئ النهر، فتضاء نوافذ الكنيسة وتهلل الجماعة بالغناء: «الكنيسة نورت».','<b>الأسلوب:</b> استخدم الراوي ضمير المتكلم الجمعي، ورصد المشاهد الصغيرة اليومية (حمل الحصر والأواني، لعب الأولاد، السمر والشاي، جمع الحوائج ساعة السحور) بتصوير دقيق وأحداث قليلة.'],
sum:['القصة القصيرة: إيجاز وإحكام وقلة شخصيات وأحداث.','رائدها: سنتها الجديدة (نعيمة) وفي القطار (تيمور).','أصلان من جيل الستينيات.','الفكرة: الوحدة الوطنية بين المسلمين والمسيحيين في رمضان.'],
qb:[
Q(1,'تتميز القصة القصيرة بـ:',['قصر الحجم وإحكام البناء','كثرة الشخصيات','طول الزمن','كثرة الوصف'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(1,'قصة «الكنيسة نورت» لـ:',['إبراهيم أصلان','نجيب محفوظ','يوسف إدريس','بهاء طاهر'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(2,'فكرتها الرئيسة:',['الوحدة الوطنية بين المسلمين والمسيحيين','الحرب','الفقر','الرحلة'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(2,'من أول القصص القصيرة الرائدة عربيًا:',['في القطار','زينب','الثلاثية','مالك الحزين'],0,['صحيح، لمحمد تيمور.','رواية.','ثلاثية روائية.','رواية لأصلان.'],''),
Q(2,'الفارق الحاسم بين الرواية والقصة القصيرة يرجع إلى:',['طبيعة البناء الفني','اللغة فقط','الكاتب','العنوان'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(2,'من أعمال أصلان:',['مالك الحزين','زينب','الغربال','النسور'],0,['صحيح.','هيكل.','نعيمة.','قصيدة.'],''),
Q(3,'تنتهي القصة بهتاف الجماعة:',['الكنيسة نورت','هلّ الهلال','كل عام وأنتم بخير','الله أكبر'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(3,'المشهد الذي ينتظره الأطفال:',['مدفع الإفطار','الحصاد','الصلاة','العيد'],0,['صحيح.','لا.','لا.','لا.'],'')]}
);})();


;
/* ===== ar69.js ===== */
(function(){const Q=BQ; const U=SUBJ_AR.units.find(u=>u.id==='a15'); U.lessons.push(
{t:'تحليل «الكنيسة نورت» وسمات القصة القصيرة',
long:['<b>القضية:</b> جمع الكاتب بين الأديان السماوية في فكرة الإنسانية المشتركة. ويعود بالذاكرة إلى دخول الإسلام مصر على يد عمرو بن العاص في عهد عمر بن الخطاب رضي الله عنه، حين أمّن أهلها من الإخوة المسيحيين وأقام الفسطاط، وإلى العهدة العمرية التي تحفظ لأهل إيليا شعائرهم ومقدساتهم. ثم يذكر ثورة 1919 بقيادة سعد زغلول، حيث التحم المصريون جميعًا مسلمين ومسيحيين، وتجمعهم ضفاف النيل.','<b>الحوار والرمز:</b> يقارن الكاتب بين الراوي وصديقه إدوار الخراط، فكل منهما يعرف دين الآخر وشعائره، ويتبادلان السؤال والجواب عن أسماء الكنائس ومواقعها. وتنتهي المقارنة بين القاهرة القديمة وما فيها من زحام وعمران، فالمباني الشاهقة تحجب رؤية كنيسة العذراء بأنوارها الرمضانية، وكان زمن الصبا مصدرًا للسعادة.','<b>التعليق:</b> القصة القصيرة عمل فني يتميز بإحكام البناء، وشخصياتها محدودة والتعبير فيها في غاية الإيجاز، وكل عبارة لها دلالتها. والمحرك الأساسي للأحداث هو الراوي، وتظهر في نهاية القصة شخصية صديقه. ومن الصور التي أبرزت الفكرة: «كان النهر مكشوفًا» توحي بالفراغ الممتد قبل الزحام، «يكون النهر طافحًا» توحي بموسم الفيضان، «البلح الأحمر طلع» توحي بالدخول في الصيف، «عيوننا معلقة» توحي بالترقب، «أكثر الصور التصاقًا بذاكرتي» توحي بتأثير الذكريات، «عيوننا مصوبة» توحي بالاهتمام والتركيز.','<b>سمات القصة القصيرة:</b> إحكام البناء، وحدة الانطباع، الإيجاز، محدودية الشخصيات، الدلالات الإيحائية بدل التقرير المباشر.'],
sum:['القضية: الوحدة الوطنية والإنسانية المشتركة.','أحداث تاريخية: الفتح الإسلامي، العهدة العمرية، ثورة 1919.','الراوي محرك الأحداث وصديقه إدوار الخراط يظهر في النهاية.','الصور توحي بالترقب والتركيز والذكريات.'],
qb:[
Q(1,'صديق الراوي في القصة:',['إدوار الخراط','نجيب محفوظ','سعد زغلول','عمرو بن العاص'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(2,'«عيوننا معلقة» توحي بـ:',['الترقب','الحزن','النوم','الغضب'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(2,'«عيوننا مصوبة» توحي بـ:',['الاهتمام والتركيز','الخوف','الجوع','اللهو'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(2,'«البلح الأحمر طلع» توحي بـ:',['الدخول في الصيف','الشتاء','العيد','الحصاد'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(2,'العهدة العمرية تحفظ لأهل إيليا:',['شعائرهم ومقدساتهم','أراضيهم فقط','جيشهم','ضرائبهم'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(3,'المحرك الأساسي للأحداث في القصة:',['الراوي','الخراط','مدفع الإفطار','الكنيسة'],0,['صحيح.','يظهر في النهاية.','حدث.','مكان.'],''),
Q(3,'ثورة 1919 كانت بقيادة:',['سعد زغلول','عمر بن الخطاب','عمرو بن العاص','إدوار الخراط'],0,['صحيح.','خليفة.','قائد الفتح.','صديق الراوي.'],''),
Q(3,'تدل المباني الشاهقة في الخاتمة على:',['حجب الماضي الجميل','فرح الراوي','العمران بلا أثر','انتصار الكنيسة'],0,['صحيح.','لا.','لا.','لا.'],'')]},
{t:'المسرحية: مفهومها وهيكلها وأسس بنائها',
long:['<b>التعريف:</b> المسرحية قصة تمثيلية تعرض فكرة أو موضوعًا أو موقفًا من خلال حوار يدور بين شخصيات مختلفة، يتطور الموقف المعروض عن طريق الصراع بين هذه الشخصيات حتى يبلغ قمة التعقيد، ثم يستمر التطور فيفضي التعقيد إلى انفراج ويصل إلى الحل المطلوب.','<b>أدب المسرح:</b> من أقدم العصور مقترن بالتمثيل والحركة. والنص الأدبي يعطي قيمته بقراءة المسرحية، ويتخيل القارئ ممثلة أمامه في فصول ومشاهد. قد تقع في فصل واحد كمسرحية «ملك القطن» ليوسف إدريس، أو في ثلاثة فصول أو خمسة كمسرحية «الصفقة» لتوفيق الحكيم. وقديمًا اشترطت وحدة الزمان (لا يستغرق الحدث أكثر من أربع وعشرين ساعة) ووحدة المكان ووحدة الحدث. أما الكاتب الحديث فلا تعنيه وحدة الزمان والمكان بقدر ما تعنيه الدقة والتوازن بين الفصول وتحذف التفاصيل التي لا تؤدي إلى النهاية.','<b>هيكلها:</b> كالكائن الحي، من ثلاثة أجزاء: <b>العرض</b> (يأتي عادة في الفصل الأول، ويتم فيه التعريف بالموضوع والشخصيات المهمة)، <b>التعقيد</b> (تتابع الأحداث في تسلسل طبيعي من البداية إلى الوسط إلى النهاية)، <b>الحل</b> (خاتمة المسرحية، تكشف العقدة).','<b>أسس البناء:</b> (أ) الفكرة: تنهض عليها المسرحية، ويجسدها الكاتب بالأحداث والأشخاص، وقد تكون اجتماعية كمسرحية «الست هدى» لأمير الشعراء، أو سياسية كمسرحية «وطني عكا» لعبد الرحمن الشرقاوي، ويجب ألا تساق الفكرة مجردة مباشرة. (ب) الحكاية: جسد الفكرة، يتركز فيها الصراع حول فكرة أو قضية بحيث يتطور بتوزيعه بين الشخصيات لا بسرد الأحداث، وتترتب الأحداث على بعضها بالحتمية المنطقية. (ج) الشخصيات: النماذج البشرية التي تنفذ الأحداث وتوجهها، وبألسنتها يدور الحوار، كشخصية كليوباترا والعباسة في مسرحيات «مصرع كليوباترا» لأحمد شوقي و«العباسة» لعزيز أباظة، وشخصية «مهران» في «الفتى مهران». قد تكون الشخصية محورية كشخصية «مبروكة» في «الصفقة»، وقد تكون ثانوية يقتصر تأثيرها على المشاركة في تطوير الحدث.'],
sum:['المسرحية: قصة تمثيلية حوارها صراع.','هيكلها: عرض، تعقيد، حل.','أسسها: الفكرة، الحكاية، الشخصيات (وغيرها في الصفحة التالية).','الوحدات القديمة: زمان ومكان وحدث.'],
qb:[
Q(1,'أجزاء هيكل المسرحية:',['العرض والتعقيد والحل','المطلع والخاتمة','الفكرة والحبكة','الحوار والصراع'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(1,'الذي يتم فيه التعريف بالموضوع والشخصيات:',['العرض','التعقيد','الحل','الخاتمة'],0,['صحيح.','تتابع الأحداث.','يكشف العقدة.','الحل.'],''),
Q(2,'مسرحية «ملك القطن» تقع في:',['فصل واحد','ثلاثة فصول','خمسة فصول','عشرة فصول'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(2,'قديمًا كان زمن الحدث المسرحي لا يزيد على:',['أربع وعشرين ساعة','أسبوع','شهر','ساعة'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(2,'«الست هدى» لأمير الشعراء فكرتها:',['اجتماعية','سياسية','علمية','دينية'],0,['صحيح.','«وطني عكا» سياسية.','لا.','لا.'],''),
Q(2,'«وطني عكا» لـ:',['عبد الرحمن الشرقاوي','توفيق الحكيم','يوسف إدريس','عزيز أباظة'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(3,'«مبروكة» شخصية محورية في:',['الصفقة','مصرع كليوباترا','العباسة','الفتى مهران'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(3,'يتطور الصراع في الحكاية المسرحية عن طريق:',['توزيعه بين الشخصيات','سرد الأحداث','الراوي','الوصف'],0,['صحيح.','لا يكون بالسرد.','لا.','لا.'],'')]}
);})();


;
/* ===== ar70.js ===== */
(function(){const Q=BQ; const U=SUBJ_AR.units.find(u=>u.id==='a15'); U.lessons.push(
{t:'المسرحية: الشخصيات والصراع والحوار واتجاهاتها في مصر',
long:['<b>تابع الشخصيات:</b> قد تكون الشخصية ثابتة كالصراف أو حلاق القرية، تقدم عبر فصول المسرحية في صورة لا تتغير، وأكثر ما يكون هذا في مسرحيات السلوك والعادات كشخصية البخيل. وقد تكون نامية متطورة اجتماعيًا ووطنيًا ونفسيًا، مثل شخصية «سعد» في «اللحظة الحرجة» ليوسف إدريس. ولكل شخصية جوانب شكلية (الطول والقصر) واجتماعية (الثراء والفقر) ونفسية (الحب والبغض)، والكاتب الجيد يرسمها كلها من خلال الأحداث والحوار.','<b>(د) الصراع:</b> لو اكتفى الكاتب بأن يقدم شخصياته دون أن يضعها في موقف يجلو ما بينها من صراع فلا يكون قد كتب مسرحية حقيقية. وقيمة المسرحية في اجتماع شخصياتها إزاء قضية أو فكرة فيما بينها من صراع. وقد يكون الصراع اجتماعيًا أو خلقيًا أو ذهنيًا كما في «أهل الكهف» لتوفيق الحكيم، حيث يدور الصراع بين الإنسان والزمن مؤمنًا بأن منطق الزمن أقوى من طاقة الإنسان.','<b>(هـ) الحوار والأسلوب:</b> يوزع الحوار على ألسنة الشخصيات، وتسمى العبارة التي تنطقها الشخصية في الموقف الواحد «الجملة المسرحية»، وتتفاوت في فصاحتها حسب مستوى الشخصية وطبيعة الفكرة، وكلها مناسبة لمستوى الشخصية وقادرة على إيصال الفكرة. والحوار هو المظهر الحسي للمسرحية، والصراع هو قوامها المعنوي، وهما العنصران اللذان يميزان فن المسرحية.','<b>الاتجاهات المصرية الحديثة:</b> عقب ثورة 1919 تهيأت الظروف لتطور المسرح المصري. ومحمد تيمور (1892 - 1921م) رسخ المسرحية الاجتماعية، ومنها «العصفور في القفص» (تربية الأبناء القاسية) و«الهاوية» (الإدمان وانحلال الأسرة). وتبعه أخوه محمود تيمور بالمسرحية التاريخية مثل «اليوم خمر». وفي الربع الثاني من القرن العشرين ازدهرت المسرحية على يد أحمد شوقي وتوفيق الحكيم. كتب شوقي «مصرع كليوباترا» (1927م)، «مجنون ليلى» (1931م)، «قمبيز»، «عنترة»، «أميرة الأندلس»، «الست هدى»، وكلها شعرية ما عدا «الست هدى». وبدأ توفيق الحكيم بـ«الضيف الثقيل» (1918م) ثم «المرأة الجديدة»، والمسرح الذهني: «أهل الكهف» (1933م)، «شهرزاد» (1934م)، المسرحية الاجتماعية: «الأيدي الناعمة» (1954م)، «الصفقة» (1956م)، والتحليلية النفسية «أريد أن أقتل». وكتب المسرحية الوطنية ذات الفصل الواحد «ميلاد بطل».','<b>الجديد في المسرحية العربية:</b> بعد ثورة 1952م (إلغاء الملكية، إعلان الجمهورية، تأميم قناة السويس) نقد المسرح سلبيات المجتمع قبل الثورة، ومنه «المزيفون» لمحمود تيمور، «الأيدي الناعمة»، «الناس اللي تحت والناس اللي فوق» لنعمان عاشور. ونوع آخر صور القرية وكفاح الفلاح كـ«الصفقة» و«ملك القطن». ونوع ثالث عالج المقاومة بعد العدوان الثلاثي 1956م كـ«اللحظة الحرجة» ليوسف إدريس. وفي الستينيات والسبعينيات عاد الكتاب إلى التاريخ والتراث الشعبي، وكتب عبد الرحمن الشرقاوي «مأساة جميلة» (1962م) و«الفتى مهران» (1966م) و«الحسين ثائرًا» و«الحسين شهيدًا». وكتب صلاح عبد الصبور «مأساة الحلاج» و«ليلى والمجنون».'],
sum:['الشخصية ثابتة أو نامية.','الحوار مظهر حسي، والصراع قوام معنوي.','تيمور: اجتماعية؛ شوقي: شعرية؛ الحكيم: ذهنية واجتماعية.','بعد 1952: نقد المجتمع، وكفاح الفلاح، والمقاومة، ثم التراث.'],
qb:[
Q(1,'شخصية «سعد» في «اللحظة الحرجة» شخصية:',['نامية','ثابتة','ثانوية فقط','رمزية جامدة'],0,['صحيح.','تتحول من حال إلى حال.','لا.','لا.'],''),
Q(1,'المظهر الحسي للمسرحية:',['الحوار','الصراع','الفكرة','الحل'],0,['صحيح.','معنوي.','لا.','لا.'],''),
Q(2,'«أهل الكهف» صراعها بين:',['الإنسان والزمن','الأخ وأخيه','الغني والفقير','الملك والشعب'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(2,'رسخ المسرحية الاجتماعية:',['محمد تيمور','أحمد شوقي','صلاح عبد الصبور','الشرقاوي'],0,['صحيح.','شعرية.','لا.','لا.'],''),
Q(2,'مسرحيات شوقي كلها شعرية ما عدا:',['الست هدى','مصرع كليوباترا','مجنون ليلى','عنترة'],0,['صحيح.','شعر.','شعر.','شعر.'],''),
Q(2,'«الأيدي الناعمة» للحكيم سنة:',['1954م','1933م','1918م','1962م'],0,['صحيح.','أهل الكهف.','الضيف الثقيل.','مأساة جميلة.'],''),
Q(3,'العبارة التي تنطقها الشخصية في الموقف الواحد تسمى:',['الجملة المسرحية','الفصل','المشهد','العقدة'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(3,'«مأساة الحلاج» لـ:',['صلاح عبد الصبور','الشرقاوي','نعمان عاشور','الحكيم'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(3,'«الفتى مهران» ظهرت سنة:',['1966م','1927م','1956م','1931م'],0,['صحيح.','لا.','لا.','لا.'],'')]}
);})();


;
/* ===== ar71.js ===== */
(function(){const Q=BQ; SUBJ_AR.units.push({id:'a16',t:'البلاغة والمفاهيم النقدية',outcomes:'تحديد مفهوم التجربة الشعرية وعناصرها، وتوضيح الوحدة الفنية، وتطبيقهما على النصوص.',lessons:[
{t:'التجربة الشعرية وعناصرها',
long:['<b>المفهوم:</b> بعد دراسة وحدة الشعر وممارسة النصوص المتعددة نستخلص أن كل قصيدة صدرت عن تجربة شعرية ومعاناة صادقة أحسها الشاعر وانفعل بها ثم أخرجها في الصورة التي درسناها. والتجربة الشعرية هي الصورة النفسية والكونية الكاملة التي يصورها الشاعر حين يفكر في أمر من الأمور تفكيرًا يستحوذ على مشاعره وأحاسيسه، فلا يجد متنفسًا إلا فيما ينظمه من شعر.','<b>عناصرها:</b> (1) الوجدان: العاطفة أو الإحساس أو الانفعال. (2) الفكر. (3) الصورة التعبيرية بما تشتمل عليه من ألفاظ وتراكيب وصور وأخيلة وموسيقى. وعلى ذلك فالعنصر الفكري هو موضوع القصيدة والمعاني التي ساقها الشاعر، والعنصر الوجداني مجموع الانفعالات التي خضع لسيطرتها، والعنصر التعبيري هو الصياغة الشعرية التي تمتزج فيها الأفكار بالأحاسيس.','<b>أولًا: الوجدان:</b> أبرز عناصر التجربة، ووجوده يحقق لها الصدق الشعري وهو أساس التجربة وإلا تحولت إلى نظم بلا شعور. ولا يعد من التجارب الناجحة: ما يصدر عن مجرد الحس الظاهري ودون اندماج شعوري، وما يسوقه الشاعر تقليدًا لغيره أو نقلًا عن الآخرين، وما يحاكي فيه الطبيعة محاكاة صماء، وما يساق في المناسبات. وموضوع التجربة ليس محددًا، فهو يشمل النواحي الكونية أو النفسية أو الاجتماعية أو الإنسانية، وأساسها صدق الانفعال، وليس من الضروري أن تكون واقعية، فقد تكون خيالية وصادقة ما دام الشاعر أمينًا في نقل ما تخيله كما عاناه وتمثله.','<b>ثانيًا: الفكر:</b> التجربة الشعرية نتاج الوجدان والفكر معًا، ولابد أن يمتزج الوجدان والفكر في كل تجربة، لأن الوجدان هو الذي يعطيها ذاتيتها وروحها، والفكر هو الذي يضمن لها عنصر الدقة، ويساعد على تنسيق الخواطر والصور وإحكام الروابط بين أجزائها في خلق فني مكتمل. فإذا غلب على التجربة جانب الفكر فقدت روح الشعر وحرارته، وإن غلب جانب الشعور فقدت قيمتها وأصبحت انسيابًا عاطفيًا.'],
sum:['التجربة الشعرية: صورة نفسية كاملة يصورها الشاعر وقد استحوذ التفكير على مشاعره.','عناصرها: الوجدان، الفكر، الصورة التعبيرية.','الوجدان أساس الصدق الشعري.','غلبة الفكر تفقد الشعر حرارته، وغلبة العاطفة تفقده قيمته.'],
qb:[
Q(1,'عناصر التجربة الشعرية:',['الوجدان والفكر والصورة التعبيرية','الوزن والقافية فقط','الراوي والحوار','العرض والحل'],0,['صحيح.','جزء من الموسيقى.','للقصة والمسرح.','للمسرحية.'],''),
Q(1,'أساس الصدق الشعري:',['الوجدان','الوزن','القافية','الألفاظ'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(2,'العنصر الذي يضمن للتجربة الدقة وتنسيق الخواطر:',['الفكر','الوجدان وحده','القافية','السجع'],0,['صحيح.','يعطي الروح.','لا.','لا.'],''),
Q(2,'إذا غلب الفكر على التجربة:',['فقدت روح الشعر وحرارته','قويت','ازدادت صدقًا','صارت غنائية'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(2,'إذا غلب الشعور على الفكر:',['صار انسيابًا عاطفيًا بلا قيمة','قويت التجربة','ازدادت الدقة','صارت علمًا'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(2,'لا تعد تجربة ناجحة ما يساق:',['في المناسبات','عن معاناة','بصدق انفعال','بوجدان'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(3,'هل يشترط أن تكون التجربة واقعية؟',['لا، قد تكون خيالية وصادقة','نعم دائمًا','لا تكون خيالية أبدًا','لا قيمة لها'],0,['صحيح، ما دام الشاعر أمينًا.','لا.','لا.','لا.'],''),
Q(3,'العنصر الوجداني هو:',['مجموع الانفعالات التي خضع لها الشاعر','موضوع القصيدة','الوزن','الصورة'],0,['صحيح.','العنصر الفكري.','لا.','لا.'],'')]},
{t:'الصورة التعبيرية والموسيقى والوحدة الفنية',
long:['<b>الصورة التعبيرية:</b> تشمل الألفاظ، والصور والأخيلة، والموسيقى.','<b>الألفاظ:</b> ليس هناك لغة خاصة بالشعر، فكل لفظة يمكن أن يستخدمها الشاعر ويحملها من الدلالات والإيحاءات ما لا تغني في موقعها لفظة أخرى. وقد أفاض البلاغيون والنقاد القدامى في مقاييس الجمال في اللفظة الشعرية: وضوح الدلالة ودقتها، وبعدها عن التنافر في حروفها، وبلاغة التقديم والتأخير، والذكر والحذف، والتوكيد، والروابط بين الجمل.','<b>الصور والأخيلة:</b> مقاييسها: (أ) أن تكون الصورة من وحي الحس النفسي وصدى له وليست مبنية على مجرد الإدراك الحسي. (ب) أن تكون مادة الصورة متسقة مع الوجدان الذي أوحى بها. (ج) أن يكون للصورة وظيفة عضوية في التجربة بحيث تكون ذات أثر فعال في مسيرة الحركة النامية بها أو في تكملة الخلق الفني. (د) أن تكون الصورة أقرب إلى الإيحاء بالفكرة من التصريح المباشر. وقد تكون الصورة جزئية تبرز فكرة صغيرة عن طريق التشبيه أو الاستعارة أو الكناية، وقد تكون كلية تمثل الإطار الفني لتجربة الشاعر النفسية. ومنها ما هو تقليدي، ومنها ما هو ابتكاري تعتمد على خلق علاقات جديدة.','<b>الموسيقى:</b> لونان: لون ظاهر يعتمد على انتظام الوزن والقافية، ولون خفي تدركه النفس من خلال التجربة، يحدث فيها هزات وذبذبات خاصة، مصدرها تفاعل الألفاظ والعبارات والصور والأخيلة واتساقها في وحدة نغمية لها أثرها في النفس. <b>الوزن:</b> هو الوحدات الصوتية التي ينظم الشعراء عليها قصائدهم، وتسمى الوحدة «التفعيلة»، وكل مجموعة منها تكون بحرًا، وأول من جمع هذه البحور هو الخليل بن أحمد، ويسمى العلم الذي يبحث في أوزان الشعر «علم العَروض». <b>القافية:</b> اتفاق بيتين أو أكثر في الحرف الأخير، ويشترط في الكلمة التي تحقق القافية أن تكون نابعة من الموضوع، مستقرة في مكانها ليست مجلوبة للوزن.','<b>الوحدة الفنية:</b> قصائد المدرسة الرومانتيكية تتحدث عن موضوع واحد ويسيطر عليها إحساس واحد، وتتسلسل الخواطر وتترابط الصور وتتكامل في ظل هذه الوحدة. قوام الوحدة الفنية: وحدة الموضوع، ووحدة الشعور. وتسلسل الفكر والصور في ظل الوحدة الفكرية والشعورية وترابطها وتكاملها بحيث تؤدي كل فكرة أو صورة وظيفتها الحيوية في بناء التجربة.'],
sum:['الصورة التعبيرية: ألفاظ، صور وأخيلة، موسيقى.','موسيقى ظاهرة (وزن وقافية) وخفية.','الوزن: تفعيلات وبحور، علمه العروض، وأول من جمعها الخليل.','الوحدة الفنية: وحدة الموضوع ووحدة الشعور.'],
qb:[
Q(1,'قوام الوحدة الفنية:',['وحدة الموضوع ووحدة الشعور','الوزن والقافية','الزمان والمكان','الفكرة والحكاية'],0,['صحيح.','لا.','للمسرح قديمًا.','للمسرحية.'],''),
Q(1,'علم أوزان الشعر:',['علم العروض','علم المعاني','علم البيان','علم البديع'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(1,'أول من جمع بحور الشعر:',['الخليل بن أحمد','المتنبي','شوقي','البارودي'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(2,'الموسيقى الظاهرة تعتمد على:',['الوزن والقافية','الصور','الأفكار','الحوار'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(2,'الموسيقى الخفية مصدرها:',['تفاعل الألفاظ والصور والأخيلة واتساقها','الوزن فقط','القافية فقط','العروض'],0,['صحيح.','ظاهر.','ظاهرة.','ظاهرة.'],''),
Q(2,'يشترط في كلمة القافية أن تكون:',['نابعة من الموضوع غير مجلوبة للوزن','غريبة','مجلوبة للوزن','مكررة'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(3,'من مقاييس الصورة الجيدة:',['أقرب إلى الإيحاء من التصريح','تصريح مباشر','بلا وظيفة','حسية فقط'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(3,'القصائد التي تتميز بوحدة الموضوع والشعور ترتبط بمدرسة:',['الرومانتيكية','الإحياء فقط','الكلاسيكية القديمة','المقامات'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(3,'الوحدة الصوتية التي ينظم عليها الشعر:',['التفعيلة','القافية','الروي','السجع'],0,['صحيح.','حرف الاتفاق.','لا.','لا.'],'')]}
]});})();


;
/* ===== ar72.js ===== */
(function(){const Q=BQ; SUBJ_AR.units.push({id:'a17',t:'تدريبات اللغة: النطق والإملاء والأبنية',outcomes:'التمييز بين همزتي القطع والوصل وكتابتهما، واشتقاق المشتقات والمصادر من الأفعال وتثنية المقصور والممدود وجمعهما.',lessons:[
{t:'مراجعة: النطق والإملاء (همزة القطع والوصل)',
long:['الهمزة ترسم في أول الكلمة ألفًا، سواء أكانت همزة وصل أم همزة قطع.','<b>همزة الوصل:</b> هي التي تثبت نطقًا في الابتداء وتسقط في الوصل. مواضعها: (1) في أول عدد قليل من الأسماء: ابن، ابنة، امرؤ، امرأة، اسم، اثنان، اثنتان، ايم الله، ايمن الله. (2) «أل» بجميع أنواعها: الرجل، العباس، الضارب. (3) أمر الفعل الثلاثي: اكتب، افهم. (4) ماضي الخماسي والسداسي وأمرهما ومصدرهما: انطلق، انطلاقًا، استخرج، استخراجًا. ولا توضع الهمزة فوق هذه الألفات ولا تحتها.','<b>همزة القطع:</b> هي التي تثبت في الابتداء والوصل، وتكون في غير ما سبق من المواضع، مثل: أخ، أخت، أكل، أكلًا، أحسن، إحسانًا، إلى. وتكتب فوق الألف إن كانت حركتها الفتحة أو الضمة نحو (أَكرَم، أُكرِم)، وتحت الألف إن كانت مكسورة نحو (إيمان).','<b>لاحظ:</b> «ألّا» تتكون من «أنْ» المصدرية و«لا» النافية، مثل: عليه ألّا يتجاوز الحدود. و«إلّا» تتكون من «إنْ» الشرطية و«لا» النافية، مثل: يجب أن يفعل هذا وإلّا يفقد مكانته، وفعل الشرط بعدها محذوف تقديره «يفعل».','<b>الشمسية والقمرية:</b> الكلمات التي تبدأ بـ«أل» الشمسية مثل الشمس: لا ينطق فيها اللام ويُنطق الحرف بعدها مشددًا، والقمرية مثل القمر: تنطق فيها اللام.','<b>عمرو وعمر:</b> كلمة «عمرو» تكتب بواو في الرفع والجر، وتكتب بألف في النصب (عمرًا)، أما «عمر» فتمنع من الصرف (عُمَر، عُمَرَ، عُمَرَ).'],
sum:['همزة الوصل تسقط في الوصل، والقطع تثبت.','الأسماء العشرة الخاصة بالوصل، «أل»، أمر الثلاثي، ماضي الخماسي والسداسي.','ألّا = أن + لا. وإلّا = إن + لا.','عمرو بواو رفعًا وجرًّا، وعمر ممنوع من الصرف.'],
qb:[
Q(1,'الهمزة في «ابن» همزة:',['وصل','قطع','متوسطة','متطرفة'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(1,'الهمزة في «أخ» همزة:',['قطع','وصل','متوسطة','متطرفة'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(1,'أمر الفعل الثلاثي «اكتب» همزته:',['وصل','قطع','تكتب فوق الألف','تكتب تحت الألف'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(2,'«استخرج» ومصدرها «استخراجًا» همزتهما:',['وصل','قطع','وصل في الماضي فقط','قطع في المصدر'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(2,'«أكرم» همزتها:',['قطع وتكتب فوق الألف','وصل','قطع وتكتب تحت الألف','لا همزة'],0,['صحيح.','لا.','للمكسورة.','لا.'],''),
Q(2,'«إيمان» تكتب همزتها:',['تحت الألف','فوق الألف','على واو','بلا همزة'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(2,'«ألّا» في «عليه ألّا يتجاوز الحدود» تتكون من:',['أنْ المصدرية ولا النافية','إنْ الشرطية ولا النافية','إلا الاستثنائية','أنّ ولا'],0,['صحيح.','هذه لـ«إلّا».','لا.','لا.'],''),
Q(3,'اللام في «الشمس» عند النطق:',['لا تنطق ويشدد ما بعدها','تنطق','تحذف كتابة','مشددة'],0,['صحيح.','القمرية.','تكتب.','لا.'],''),
Q(3,'كلمة «عمرو» في النصب:',['تكتب بألف: عمرًا','تكتب بواو','تحذف','بياء'],0,['صحيح.','للرفع والجر.','لا.','لا.'],'')]},
{t:'الأبنية: المشتقات والمصادر وتثنية المقصور والممدود',
long:['<b>اسم الفاعل:</b> من الثلاثي على وزن فاعل: ناصر، كاتب، قارئ. ومن غير الثلاثي على وزن مضارعه مع إبدال حرف المضارعة ميمًا مضمومة وكسر ما قبل آخره: مُكرِم، مقاتِل، منطلِق، مستعمِر.','<b>صيغ المبالغة:</b> أبنية تؤخذ من اسم الفاعل للدلالة على المبالغة في الوصف، وأوزانها المشهورة: فعّال، مفعال، فعول، فعيل، فعِل. مثل: شرّاب، مضياف، كَتوم، فهيم، حَذِر.','<b>اسم المفعول:</b> من الثلاثي على وزن مفعول: منصور، محمود، مرضيّ، مدعوّ. وإذا كان الفعل أجوف مثل قال ودان يأتي اسم المفعول منه: مَقول، مَدين. ومن غير الثلاثي على وزن مضارعه مع إبدال حرف المضارعة ميمًا مضمومة وفتح ما قبل آخره: مُكرَم، مُعطى، مستحَبّ.','<b>أفعل التفضيل:</b> اسم مشتق على وزن أفعل للدلالة على شيئين اشتركا في معنى واحد وزاد أحدهما على الآخر فيه. ويشترط لصوغه أن يكون الفعل ثلاثيًا متصرفًا تامًا مثبتًا مبنيًا للمعلوم، ليس الوصف منه على أفعل الذي مؤنثه فعلاء، قابلًا للتفاوت. مثل: الشمس أكبر من الأرض، فاطمة أكثر تعاونًا من زينب.','<b>اسم الزمان والمكان:</b> مَفعَل: ملعب، منظر، مرمى. ومَفعِل: موعد، مجلس، منزل. ومَفعَلة (للمكان فقط): مسبعة، مجزرة، ملحمة.','<b>المصدر:</b> يدل على الحدث مجردًا من الزمن: كتابة، قراءة، جلوس، وقوف، نوم. مصادر الرباعي: أحسن - إحسانًا، أقام - إقامة، كرّم - تكريمًا، ناقش - نِقاشًا ومناقشة، نمّى - تنمية، زحزح - زحزحة. وما بدئ بتاء زائدة: تعلّم - تعلُّمًا. والخماسي والسداسي المبدوء بهمزة وصل: انتصر - انتصارًا، استغفر - استغفارًا، استقال - استقالة، استولى - استيلاء.','<b>اسم المرة:</b> مصدر يدل على وقوع الحدث مرة واحدة. من الثلاثي على وزن فَعلة: أكلة، ضربة. ومن غير الثلاثي بزيادة تاء على مصدره الأصلي: إنعامة، استفهامة. وإذا تشابه المصدر الأصلي مع اسم المرة تأتي المرة منه بوصفه بكلمة واحدة: أقمت إقامة واحدة. <b>اسم الهيئة:</b> مصدر يدل على هيئة الفعل حين وقوعه، من الثلاثي على وزن فِعلة: جِلسة، مِشية. ويوصف أو يضاف إذا تشابه: رِخوة مريحة.','<b>تثنية المقصور وجمعه جمعًا سالمًا:</b> المقصور اسم معرب آخره ألف لازمة مفتوح ما قبلها. دعوى: دعويان. مصطفى: مصطفيان ومصطفَون. مستدعى: مستدعَيان ومستدعَون. هدى: هديان. عصا: عصوان. <b>الممدود:</b> اسم معرب آخره همزة قبلها ألف زائدة. إنشاء: إنشاءان، إنشاءات. كساء: كساءان، كساءات، كساوات. بناء: بناءان، بناؤون. صحراء: صحراوان، صحراوات.'],
sum:['اسم الفاعل: فاعل / مضارع بميم مضمومة وكسر قبل الآخر.','اسم المفعول: مفعول / ميم مضمومة وفتح قبل الآخر.','أفعل التفضيل: يشترط في فعله أن يكون ثلاثيًا تامًا متصرفًا مثبتًا مبنيًا للمعلوم.','مفعَل ومفعِل للزمان والمكان، ومفعلة للمكان فقط.','اسم المرة: فَعلة؛ اسم الهيئة: فِعلة.'],
qb:[
Q(1,'اسم الفاعل من «أكرم»:',['مكرِم','مكرَم','أكرم','كريم'],0,['صحيح.','اسم مفعول.','فعل.','صفة مشبهة.'],''),
Q(1,'اسم المفعول من «أكرم»:',['مكرَم','مكرِم','كريم','إكرام'],0,['صحيح.','اسم فاعل.','لا.','مصدر.'],''),
Q(1,'وزن «شرّاب»:',['فعّال','مفعال','فعول','فعيل'],0,['صحيح، صيغة مبالغة.','مضياف.','كتوم.','فهيم.'],''),
Q(2,'اسم المفعول من «قال»:',['مقول','قائل','مقال','مقيل'],0,['صحيح.','اسم فاعل.','لا.','لا.'],''),
Q(2,'«ملعب» اسم:',['زمان أو مكان على مفعل','مصدر','فاعل','مبالغة'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(2,'«مجزرة» خاصة بـ:',['المكان','الزمان','المصدر','الفاعل'],0,['صحيح، على مفعلة.','لا.','لا.','لا.'],''),
Q(2,'مصدر «انتصر»:',['انتصارًا','نصرًا','تنصيرًا','منتصر'],0,['صحيح.','مصدر الثلاثي.','لا.','اسم فاعل.'],''),
Q(2,'اسم المرة من «أكل»:',['أكلة','أكّال','أكول','مأكل'],0,['صحيح، على فَعلة.','صيغة مبالغة.','صيغة مبالغة.','اسم مكان.'],''),
Q(3,'اسم الهيئة من «جلس»:',['جِلسة','جَلسة','جلوس','مجلس'],0,['صحيح، على فِعلة.','للمرة.','مصدر.','مكان.'],''),
Q(3,'تثنية «هدى»:',['هديان','هدوان','هديين فقط','هداءان'],0,['صحيح.','لا.','تثنية نصب.','لا.'],''),
Q(3,'تثنية «صحراء»:',['صحراوان','صحراءان','صحرتان','صحرايان'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(3,'لا يصاغ أفعل التفضيل من:',['فعل غير ثلاثي كاستخرج','فعل ثلاثي تام','كبر','تعاون'],0,['صحيح، الشرط ثلاثي.','يصاغ.','يصاغ.','يصاغ.'],'')]}
]});})();


;
/* ===== ar73.js ===== */
(function(){const Q=BQ; const U=SUBJ_AR.units.find(u=>u.id==='a17'); U.lessons.push(
{t:'الاسم المنقوص: تثنيته وجمعه وحذف يائه',
long:['<b>الاسم المنقوص:</b> اسم معرب آخره ياء لازمة مكسور ما قبلها، مثل: الداعي. تثنيته: الداعيان (رفعًا) والداعيَيْن (نصبًا وجرًّا). جمعه جمع مذكر سالمًا: الداعُون رفعًا، والداعِين نصبًا وجرًّا.','<b>حذف الياء:</b> كل اسم منقوص إذا لم تدخل عليه «أل» مثل: «القاضي»، أو لم يكن مضافًا مثل: «قاضي المدينة»، فإن ياؤه تحذف في حالتي الرفع والجر مع تنوينه. فنقول: هذا إنسان ساعٍ إلى الخير داعٍ إلى الحق، وإننا بحاجة إلى قاضٍ يفهم روح القانون. وتبقى الياء في حالة النصب مثل: شاهدت قاضيًا عادلًا.'],
sum:['المنقوص: آخره ياء لازمة قبلها كسرة.','تحذف ياؤه رفعًا وجرًّا إن كان نكرة غير مضاف، وتبقى نصبًا.','الداعي: الداعيان، الداعُون / الداعِين.'],
qb:[
Q(1,'الاسم المنقوص آخره:',['ياء لازمة مكسور ما قبلها','ألف لازمة','همزة بعد ألف','واو'],0,['صحيح.','المقصور.','الممدود.','لا.'],''),
Q(1,'جمع «الداعي» رفعًا:',['الداعُون','الداعَيْن','الدعاة فقط','الداعِين'],0,['صحيح.','لا.','لا.','للنصب والجر.'],''),
Q(2,'تثنية «الداعي» في النصب:',['الداعيَيْن','الداعيان','الداعون','الداعيّان'],0,['صحيح.','رفع.','جمع.','لا.'],''),
Q(2,'«إنا بحاجة إلى قاضٍ»: حذفت الياء لأنه:',['نكرة غير مضاف مجرور','معرف بأل','مضاف','منصوب'],0,['صحيح.','تبقى مع أل.','تبقى مع الإضافة.','تبقى في النصب.'],''),
Q(3,'«شاهدت قاضيًا عادلًا» الياء باقية لأنه:',['منصوب','مرفوع','مجرور','مضاف'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(3,'«قاضي المدينة» تثبت ياؤه لأنه:',['مضاف','نكرة','منصوب فقط','مثنى'],0,['صحيح.','لا.','لا.','لا.'],'')]}
);})();


;
/* ===== ar74.js ===== */
(function(){const Q=BQ; const U=SUBJ_AR.units.find(u=>u.id==='a17'); U.lessons.push(
{t:'النواسخ (1): كان وأخواتها وأفعال المقاربة والرجاء والشروع',
long:['<b>كان وأخواتها</b> تدخل على الجملة الاسمية فترفع المبتدأ ويسمى اسمها، وتنصب الخبر ويسمى خبرها. منها: كان، أمسى، أصبح، ظل، بات، صار، ليس، مازال، مادام. ويجوز أن يتقدم الخبر على الاسم، كما في قوله تعالى: «وكان حقًّا علينا نصر المؤمنين».','<b>من أخوات كان:</b> أفعال المقاربة: كاد، كرب، أوشك. أفعال الرجاء: عسى، حرى، اخلولق. أفعال الشروع: أخذ، شرع، طفق.','أمثلة: كاد الليلُ ينتصف. أوشكت الأزمةُ أن تنفرج. عسى اللهُ أن يأتي بالفرج. طفق النسيمُ يداعب الأغصان.','خبر هذه الأفعال جملة فعلية فعلها مضارع. ويكثر تجرد الخبر من «أن» مع أفعال الشروع، وكذلك مع كاد وكرب، ويكثر اقترانه بها مع أوشك وعسى.'],
sum:['كان وأخواتها: ترفع المبتدأ اسمًا وتنصب الخبر.','المقاربة: كاد كرب أوشك. الرجاء: عسى حرى اخلولق. الشروع: أخذ شرع طفق.','خبرها جملة فعلية فعلها مضارع.'],
qb:[
Q(1,'عمل «كان» في الجملة الاسمية:',['ترفع المبتدأ وتنصب الخبر','تنصب المبتدأ وترفع الخبر','تجر المبتدأ','لا تعمل'],0,['صحيح.','عمل إن.','لا.','لا.'],''),
Q(1,'من أفعال المقاربة:',['كاد','عسى','طفق','صار'],0,['صحيح.','رجاء.','شروع.','من أخوات كان العامة.'],''),
Q(1,'من أفعال الرجاء:',['عسى','أوشك','شرع','أخذ'],0,['صحيح.','مقاربة.','شروع.','شروع.'],''),
Q(2,'من أفعال الشروع:',['طفق','كرب','حرى','ليس'],0,['صحيح.','مقاربة.','رجاء.','لا.'],''),
Q(2,'خبر «كاد» في «كاد الليل ينتصف»:',['جملة فعلية فعلها مضارع','اسم مفرد منصوب','جار ومجرور','جملة اسمية'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(2,'أكثر ما يقترن خبره بـ«أن» من الأفعال:',['أوشك وعسى','طفق','شرع','أخذ'],0,['صحيح.','يتجرد.','يتجرد.','يتجرد.'],''),
Q(3,'إعراب «الأزمةُ» في «أوشكت الأزمةُ أن تنفرج»:',['اسم أوشك مرفوع','مبتدأ','فاعل','خبر'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(3,'يجوز تقديم الخبر على الاسم في:',['كان وأخواتها','لا النافية للجنس دائمًا','الحروف كلها','كل ما سبق'],0,['صحيح، كالآية.','لا.','لا.','لا.'],'')]},
{t:'النواسخ (2): إنّ وأخواتها ومواضع كسر همزتها وفتحها',
long:['<b>إنّ وأخواتها:</b> إنّ، أنّ، كأنّ، لكنّ، ليت، لعلّ. تدخل على الجملة الاسمية فتنصب المبتدأ ويسمى اسمها، وترفع الخبر ويسمى خبرها. ويجوز تقديم الخبر على الاسم إذا كان ظرفًا أو جارًّا ومجرورًا، مثل: إن هناك مشكلةً، وإن ثَمَّة حلًّا لها.','<b>تكسر همزة إنّ</b> في: أول الكلام، وبعد ألا، وبعد القول، وفي جواب القسم، وفي صدر جملة الصلة، وفي بدء جملة الحال.','<b>تفتح همزة أنّ</b> إذا أمكن تأويلها مع اسمها وخبرها بمصدر يعرب حسب موقعه، مثل: علمتُ أنك ناجح، أي علمتُ نجاحك.','<b>لا النافية للجنس</b> تعمل عمل إنّ بشروط: أن يكون اسمها وخبرها نكرتين، وأن يكون اسمها متصلًا بها، وألا تسبق بحرف جر. مثل: لا طالبَ علمٍ فاشلٌ، لا مُتقنًا عملًا يضيعُ أجره.'],
sum:['إنّ وأخواتها: تنصب الاسم وترفع الخبر.','الكسر: أول الكلام، بعد ألا والقول، جواب القسم، الصلة، الحال.','تفتح إذا أُوِّلت بمصدر.','لا النافية للجنس: اسمها وخبرها نكرتان واسمها متصل بها.'],
qb:[
Q(1,'عمل «إنّ»:',['تنصب المبتدأ وترفع الخبر','ترفع المبتدأ وتنصب الخبر','تجر','تجزم'],0,['صحيح.','عمل كان.','لا.','لا.'],''),
Q(1,'ليست من أخوات إنّ:',['كان','ليت','لعل','كأن'],0,['من النواسخ الفعلية.','أخت إن.','أخت إن.','أخت إن.'],''),
Q(2,'كسرت الهمزة في «إنّ الله مع الصابرين» لأنها:',['في أول الكلام','بعد القول','في جواب القسم','في الصلة'],0,['صحيح.','لا قول هنا.','لا قسم.','لا صلة.'],''),
Q(2,'«قالوا: إنّ الحرب اندلعت» كسرت لأنها:',['بعد القول','أول الكلام','تؤول بمصدر','بعد ألا'],0,['صحيح.','ليست بأول الكلام.','لا.','لا.'],''),
Q(2,'«والله إنه لتلميذ مجتهد» الهمزة مكسورة لأنها:',['في جواب القسم','في الحال','بعد ألا','مؤولة'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(2,'تفتح الهمزة في «علمتُ أنك ناجح» لأنها:',['تؤول مع ما بعدها بمصدر','في أول الكلام','بعد ألا','في جواب القسم'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(3,'«إنّ هناك مشكلةً»: «هناك» في محل:',['خبر إنّ مقدم','اسم إنّ','مبتدأ','فاعل'],0,['صحيح لأنه ظرف.','الاسم مشكلةً.','لا.','لا.'],''),
Q(3,'من شروط عمل «لا» النافية للجنس:',['أن يكون اسمها نكرة متصلة بها','أن تسبق بجار','أن يكون الاسم معرفة','أن يتأخر الاسم عن الخبر دائمًا'],0,['صحيح.','يمنع.','يمنع.','لا.'],'')]}
);})();


;
/* ===== ar75.js ===== */
(function(){const Q=BQ; SUBJ_AR.units.push({id:'a18',t:'في إعراب الاسم',outcomes:'إعراب كلا وكلتا إعرابًا صحيحًا، وتمييز المنصوبات وإعرابها، وربط الإعراب بالمعنى.',lessons:[
{t:'كلا وكلتا والتقديم والتأخير في الجملة',
long:['في العربية يكثر التقديم والتأخير، ولا بد من ربط الإعراب بالمعنى.','<b>كلا وكلتا:</b> (أ) إذا أضيفتا إلى ضمير أعربتا إعراب المثنى: حضر كلاهما، مررت بكليهما، حضرت كلتاهما، مررت بكلتيهما. (ب) إذا أضيفتا إلى اسم ظاهر لزمتا الألف، وإعرابهما بحركة مقدرة على الألف رفعًا ونصبًا وجرًّا: حضر كلا الطالبين، مررت بكلا الطالبين، حضرت كلتا الطالبتين، مررت بكلتا الطالبتين.'],
sum:['كلا وكلتا مع الضمير: إعراب المثنى (بالألف والياء).','مع الاسم الظاهر: ألف ثابتة والحركة مقدرة.'],
qb:[
Q(1,'«حضر كلاهما»: «كلا» مرفوع بـ:',['الألف لأنه أضيف إلى ضمير','الضمة الظاهرة','الواو','الياء'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(2,'«مررت بكليهما»: علامة الجر:',['الياء','الكسرة الظاهرة','الألف','كسرة مقدرة'],0,['صحيح.','لا.','لا.','تلك للظاهر.'],''),
Q(2,'«مررت بكلا الطالبين»: «كلا» مجرور بـ:',['كسرة مقدرة على الألف','الياء','الكسرة الظاهرة','الفتحة'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(2,'«حضر كلا الطالبين»: «كلا»:',['فاعل مرفوع بضمة مقدرة على الألف','فاعل مرفوع بالألف','مفعول به','مبتدأ'],0,['صحيح.','لأنه أضيف لاسم ظاهر.','لا.','لا.'],''),
Q(3,'الصحيح لغويًّا:',['حضرت كلتا الطالبتين','حضرت كلتي الطالبتين','حضر كلتا الطالبتين','حضرت كلتان الطالبتين'],0,['صحيح.','لا.','تأنيث الفعل.','لا.'],'')]},
{t:'المنصوبات: المفعول به والمطلق ولأجله والحال والتمييز',
long:['من المنصوبات: <b>المفعول به:</b> زرتُ الأستاذَ. <b>المفعول المطلق:</b> «وكلم الله موسى تكليمًا»، وقد ينوب عنه غيره، مثل: فرحتُ جَذَلًا، لا تميلوا كلَّ الميل، اذكروا الله كثيرًا، ضربتُ اللص سوطًا. <b>المفعول لأجله:</b> زينت المدينةُ إكرامًا للضيف. <b>الحال:</b> عاد الجيشُ منتصرًا. <b>التمييز:</b> اشترى المدرس عشرين كتابًا.'],
sum:['المفعول به: من وقع عليه الفعل.','المطلق: يؤكد الفعل أو يبينه، وينوب عنه كلّ وكثير والآلة.','لأجله: علة الفعل.','الحال: هيئة صاحبها. التمييز: يزيل إبهام العدد.'],
qb:[
Q(1,'«عاد الجيش منتصرًا»: «منتصرًا»:',['حال','تمييز','مفعول به','مفعول لأجله'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(1,'«اشترى المدرس عشرين كتابًا»: «كتابًا»:',['تمييز','حال','مفعول مطلق','نعت'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(2,'«زينت المدينة إكرامًا للضيف»: «إكرامًا»:',['مفعول لأجله','مفعول مطلق','حال','تمييز'],0,['صحيح، علة التزيين.','لا.','لا.','لا.'],''),
Q(2,'«وكلم الله موسى تكليمًا»: «تكليمًا»:',['مفعول مطلق','مفعول لأجله','حال','تمييز'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(2,'«لا تميلوا كل الميل»: «كل» ينوب عن:',['المفعول المطلق','المفعول به','الحال','التمييز'],0,['صحيح لأنه أضيف إلى مصدر.','لا.','لا.','لا.'],''),
Q(3,'«ضربت اللص سوطًا»: «سوطًا» ينوب عن المفعول المطلق لأنه:',['آلة للفعل','حال','علة','تمييز'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(3,'«زرت الأستاذ»: إعراب «الأستاذ»:',['مفعول به منصوب','فاعل','مفعول مطلق','حال'],0,['صحيح.','الفاعل التاء.','لا.','لا.'],'')]}
]});})();


;
/* ===== ar76.js ===== */
(function(){const Q=BQ; SUBJ_AR.units.push({id:'a19',t:'في إعراب الفعل',outcomes:'بناء الماضي مع الضمائر، ومواضع بناء المضارع، ونصبه وجزمه، وأدوات الشرط الجازمة والأفعال الخمسة.',lessons:[
{t:'بناء الماضي والمضارع والأمر',
long:['<b>الفعل الماضي</b> يبنى على الفتح مثل: كَتَبَ، كَتَبَتْ، كَتَبَا. ويبنى على الضم إذا اتصل بواو الجماعة: كَتَبُوا. ويبنى على السكون إذا اتصل بضمير رفع متحرك: كَتَبْتُ، كَتَبْتَ، كَتَبْنا، كَتَبْنَ.','<b>المضارع</b> يبنى إذا اتصلت به نون التوكيد أو نون النسوة. مع التوكيد يبنى على الفتح: لَيَكْتُبَنَّ. ومع نون النسوة يبنى على السكون: يُرْضِعْنَ. وفيما عدا ذلك يعرب.','<b>فعل الأمر</b> يبنى على ما يجزم به مضارعه: اكتبْ مضارعه المجزوم لم يكتبْ (سكون). اسعَ مضارعه المجزوم لا تسعَ (حذف حرف العلة). افهموا مضارعه المجزوم لتفهموا (حذف النون).'],
sum:['الماضي: فتح، ضم مع الواو، سكون مع ضمير الرفع المتحرك.','المضارع يبنى مع نون التوكيد (فتح) ونون النسوة (سكون).','الأمر يبنى على ما يجزم به مضارعه.'],
qb:[
Q(1,'«كَتَبُوا» مبني على:',['الضم','الفتح','السكون','الكسر'],0,['صحيح لاتصاله بواو الجماعة.','هذا للمجرد.','لضمير متحرك.','لا.'],''),
Q(1,'«كَتَبْتُ» مبني على:',['السكون','الفتح','الضم','حذف النون'],0,['صحيح، ضمير رفع متحرك.','لا.','لا.','لا.'],''),
Q(2,'«لَيَكْتُبَنَّ» مبني على:',['الفتح لاتصاله بنون التوكيد','السكون','الضم','معرب مرفوع'],0,['صحيح.','للنسوة.','لا.','لا.'],''),
Q(2,'«يُرْضِعْنَ» مبني على:',['السكون لاتصاله بنون النسوة','الفتح','الضم','معرب'],0,['صحيح.','للتوكيد.','لا.','لا.'],''),
Q(2,'بناء الأمر «اكتبْ»:',['السكون','حذف النون','حذف حرف العلة','الفتح'],0,['صحيح لأن مضارعه لم يكتبْ.','للأفعال الخمسة.','لمعتل الآخر.','لا.'],''),
Q(3,'بناء الأمر «افهموا»:',['حذف النون','السكون','الفتح','حذف حرف العلة'],0,['صحيح، لتفهموا.','لا.','لا.','لا.'],''),
Q(3,'بناء الأمر «اسعَ»:',['حذف حرف العلة','السكون','حذف النون','الضم'],0,['صحيح، لا تسعَ.','لا.','لا.','لا.'],'')]},
{t:'نصب المضارع وجزمه والأفعال الخمسة',
long:['<b>ينصب المضارع</b> إذا سبقه ناصب: أن، لن، إذن، كي، حتى، لام التعليل، واو المعية، فاء السببية، لام الجحود.','<b>يجزم المضارع</b> إذا سبقه جازم: لم، لما، لام الأمر، لا الناهية. ويجزم أيضًا في جواب الطلب (الأمر والنهي) بشرط أن يتقدم الطلب على الفعل وأن يكون المضارع مترتبًا على الطلب، مثل: «ذُرني أَزُرْكَ»، «لا تَدْنُ من الأسد تسلمْ». ويجزم كذلك في جواب الطلب على تقدير شرط محذوف أداته (إنْ).','<b>أدوات الشرط الجازمة</b> تجزم فعلين: فعل الشرط وجواب الشرط. وهي: إنْ، مَنْ، ما، مهما، متى، أيّان، أينَ، حيثما.','النصب والجزم يكونان بالفتحة أو بالسكون أو بحذف حرف العلة.','<b>الأفعال الخمسة</b> ترفع بثبوت النون، وتنصب وتجزم بحذف النون: يكتبان / لن يكتبا / لم يكتبا؛ يكتبون / لن يكتبوا / لم يكتبوا؛ تكتبين / لن تكتبي / لم تكتبي.'],
sum:['نواصب: أن لن إذن كي حتى ولام التعليل وواو المعية وفاء السببية ولام الجحود.','جوازم: لم لما لام الأمر لا الناهية.','الشرط يجزم فعلين.','الأفعال الخمسة: الرفع بالنون، النصب والجزم بحذفها.'],
qb:[
Q(1,'من نواصب المضارع:',['لن','لم','لما','لا الناهية'],0,['صحيح.','جازمة.','جازمة.','جازمة.'],''),
Q(1,'من جوازم المضارع:',['لم','كي','حتى','إذن'],0,['صحيح.','ناصبة.','ناصبة.','ناصبة.'],''),
Q(2,'«لم يكتبا»: علامة الجزم:',['حذف النون','السكون','الفتحة','حذف حرف العلة'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(2,'«يكتبون» علامة الرفع:',['ثبوت النون','الضمة','الألف','حذف النون'],0,['صحيح.','لا.','لا.','للنصب.'],''),
Q(2,'«لن تكتبي»: علامة النصب:',['حذف النون','الفتحة','ثبوت النون','السكون'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(2,'أدوات الشرط الجازمة تجزم:',['فعل الشرط وجوابه','فعلًا واحدًا فقط','الاسم','الحرف'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(3,'من أدوات الشرط الجازمة:',['مهما','كي','حتى','لن'],0,['صحيح.','ناصبة.','ناصبة.','ناصبة.'],''),
Q(3,'«لا تدنُ من الأسد تسلمْ»: «تسلمْ» مجزوم لأنه:',['جواب الطلب (النهي)','فعل شرط','منصوب بأن','مرفوع'],0,['صحيح.','لا.','لا.','لا.'],'')]}
]});})();


;
/* ===== ar77.js ===== */
(function(){const Q=BQ; SUBJ_AR.units.push({id:'a20',t:'الأدوات: كم وحروف الجر والنداء',outcomes:'التمييز بين كم الخبرية والاستفهامية، وبين حروف الجر الأصلية والزائدة، وإعراب المنادى بأنواعه.',lessons:[
{t:'كم الاستفهامية والخبرية وحروف الجر الأصلية والزائدة',
long:['<b>كم الاستفهامية</b> للسؤال، وتمييزها منصوب: كم كتابًا قرأتَ اليوم؟ <b>كم الخبرية</b> للإخبار عن الكثرة، وتمييزها مجرور: كم من كتابٍ قرأتُه بدقة.','<b>حروف الجر الأصلية</b> هي التي لا يمكن الاستغناء عنها في الكلام: من، إلى، عن، على، في، الباء، الكاف، اللام، الواو، التاء، مذ، منذ، حتى، خلا، عدا، حاشا. يجر الاسم المفرد بالكسرة، والمثنى بالياء، وجمع المذكر السالم بالياء، والممنوع من الصرف بالفتحة إن لم يكن مضافًا أو معرفًا بأل، والأسماء الخمسة بالياء.','<b>حروف الجر الزائدة</b> يمكن الاستغناء عنها، وتأتي للتأكيد. منها: من، الباء، الكاف. تزاد «من» بشرط أن يسبقها نفي أو استفهام وأن يكون مجرورها نكرة: «هل من خالق غير الله»، «وما من إله إلا إله واحد». وتزاد الباء في خبر ليس وفي فاعل كفى: «وكفى بالله وليًّا». وتزاد الكاف قبل كلمة مثل للتشبيه: «ليس كمثله شيء».','<b>رُبَّ</b> حرف جر شبيه بالزائد: رُبَّ فاشلٍ بدأ حياة جادة ونجح فيها. وقد تحذف بعد الواو ويبقى عملها: «وليلٍ كموج البحر أرخى سدوله».'],
sum:['كم الاستفهامية تمييزها منصوب؛ والخبرية تمييزها مجرور.','الأصلية لا يستغنى عنها؛ الزائدة للتأكيد: من، الباء، الكاف.','تزاد من بعد نفي أو استفهام مع مجرور نكرة.'],
qb:[
Q(1,'«كم كتابًا قرأتَ اليوم؟» «كم» هنا:',['استفهامية','خبرية','حرف جر','حرف نفي'],0,['صحيح، تمييزها منصوب.','الخبرية تميزها مجرور.','لا.','لا.'],''),
Q(1,'«كم من كتابٍ قرأته بدقة» «كم» هنا:',['خبرية','استفهامية','ناسخة','أداة شرط'],0,['صحيح، للإخبار عن الكثرة.','لا.','لا.','لا.'],''),
Q(2,'شرط زيادة «من»:',['سبقها نفي أو استفهام وكان مجرورها نكرة','تسبق بإثبات','يكون مجرورها معرفة','تأتي بعد كان'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(2,'«وكفى بالله وليًّا» الباء:',['حرف جر زائد','أصلي','للقسم','للاستعانة'],0,['صحيح.','يمكن الاستغناء عنها.','لا.','لا.'],''),
Q(2,'«ليس كمثله شيء» الكاف:',['زائدة للتشبيه قبل مثل','أصلية','اسم','حرف عطف'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(2,'ليس من حروف الجر الأصلية:',['لن','حتى','مذ','عن'],0,['حرف نصب.','أصلي.','أصلي.','أصلي.'],''),
Q(3,'«رُبَّ فاشلٍ نجح» «رُبَّ»:',['حرف جر شبيه بالزائد','فعل','اسم مجرور','أداة نصب'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(3,'يجر جمع المذكر السالم بـ:',['الياء','الكسرة','الفتحة','الألف'],0,['صحيح.','للمفرد.','للممنوع من الصرف.','لا.'],'')]},
{t:'المنادى وأنواعه وإعرابه',
long:['<b>المنادى المضاف ينصب:</b> يا عبدَ الله. <b>الشبيه بالمضاف ينصب:</b> يا ساعيًا في الخير. <b>النكرة المقصودة تبنى على ما ترفع به:</b> يا فتيانِ، يا منصفون. <b>العلم المفرد (غير المضاف) يبنى على ما يرفع به:</b> يا محمدُ، يا محمدان، يا محمدون.','يجوز حذف أداة النداء (يا، هيا، أي، الهمزة): «يوسفُ أعرض عن هذا».','<b>نداء ما فيه أل:</b> نتوصل إليه بلفظة «أيّ» للمذكر و«أيّة» للمؤنث أو باسم الإشارة المناسب: أيها الطالبُ اجتهد في دروسك. يا أيتها الأمُّ أنتِ صانعة الأجيال. يا هذا الفتى اغتنم الشباب قبل الكبر.'],
sum:['المضاف والشبيه به: منصوبان.','العلم المفرد والنكرة المقصودة: مبنيان على ما يرفعان به.','ما فيه أل يُنادى بأيها أو باسم الإشارة.'],
qb:[
Q(1,'«يا عبدَ الله»: «عبد» منادى:',['منصوب لأنه مضاف','مبني على الضم','مرفوع','مجرور'],0,['صحيح.','لا يكون مضافًا.','لا.','لا.'],''),
Q(1,'«يا محمدُ»: «محمد» منادى:',['علم مبني على الضم','منصوب','مجرور','مضاف'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(2,'«يا ساعيًا في الخير» منادى:',['شبيه بالمضاف منصوب','علم مفرد','نكرة مقصودة','مرفوع'],0,['صحيح، لأن معموله جار ومجرور بعده.','لا.','لا.','لا.'],''),
Q(2,'«يا فتيانِ»: «فتيان» منادى:',['نكرة مقصودة مبنية على الألف','منصوب','مجرور','معرب'],0,['إنها تبنى على ما ترفع به، والمثنى يرفع بالألف.','ليس بمنصوب.','لا.','لا.'],''),
Q(2,'نداء «الطالب» يكون بـ:',['يا أيها الطالب','يا الطالب','يا طالب الـ','أيا الطالب'],0,['صحيح.','لا يدخل نداء على أل مباشرة.','لا.','لا.'],''),
Q(3,'«يا أيتها الأم» «أيتها» تستخدم للمنادى:',['المؤنث الذي فيه أل','المذكر','الجمع فقط','الجملة'],0,['صحيح.','لذلك أيها.','لا.','لا.'],''),
Q(3,'«يوسفُ أعرض عن هذا» فيه:',['حذف أداة النداء','حذف الفاعل','حذف الخبر','حذف الحال'],0,['صحيح.','لا.','لا.','لا.'],'')]}
]});})();


;
/* ===== ar78.js ===== */
(function(){const Q=BQ; SUBJ_AR.units.push({id:'a21',t:'الممنوع من الصرف',outcomes:'تمييز الأسماء الممنوعة من الصرف وإعرابها وبيان علة منعها.',lessons:[
{t:'الممنوع من الصرف: الأعلام والصفات وصيغة منتهى الجموع',
long:['<b>الممنوع من الصرف</b> لا ينوّن ويجر بالفتحة إذا لم يكن مضافًا أو معرفًا بأل. فإذا أضيف أو عُرِّف بأل جُرّ بالكسرة.','<b>الأعلام الممنوعة:</b> (أ) المؤنث: حقيقي مثل فاطمة وآمنة وسعاد، ولفظي مثل حمزة ومعاوية وطلحة. (ب) الأعجمي الزائد على ثلاثة أحرف: إدريس، بطليموس، إسحاق، يعقوب. (ج) المنتهي بألف ونون زائدتين: عثمان، رضوان، عدنان، عمران. (د) على وزن الفعل: أحمد، يزيد. (هـ) على وزن فُعَل: عُمَر، زُحَل. (و) المركب المزجي: بورسعيد، حضرموت.','<b>الصفات الممنوعة:</b> (أ) على وزن فَعلان: عطشان، جوعان، شبعان. (ب) على وزن أفعل: أفضل، أحسن، أقل، أصغر، أكبر. (ج) كلمات: مثنى، ثلاث، أخر.','<b>صيغة منتهى الجموع:</b> كل جمع بعد ألف تكسيره حرفان أو ثلاثة أحرف وسطها ياء ساكنة، مثل: (أ) مفاعل وفعائل: دراهم، مدارس، معاهد، منازل، مساجد، كتائب. (ب) مفاعيل وما يماثلها: دنانير، محاذير، قناطير.','إذا كانت هذه الكلمات مبدوءة بـ«أل» أو مضافة تعرب إعرابًا عاديًّا دون تنوين: ترفع بالضمة وتنصب بالفتحة وتجر بالكسرة. الأعلام المؤنثة مثل هند ومصر ونور يجوز فيها الصرف والمنع. والعلم الأعجمي الثلاثي الساكن الوسط يصرف نحو: نوح ولوط.'],
sum:['الممنوع: لا تنوين، جره بالفتحة.','مع أل أو الإضافة يجر بالكسرة.','يمنع: العلم (المؤنث، الأعجمي، ألف ونون، وزن فعل، فُعَل، مركب مزجي)، الصفة (فعلان، أفعل)، صيغة منتهى الجموع.','هند ومصر: الوجهان. نوح ولوط: يصرفان.'],
qb:[
Q(1,'الممنوع من الصرف يجر بـ:',['الفتحة','الكسرة دائمًا','الياء','الضمة'],0,['صحيح إذا لم يضف ولم يعرف بأل.','يجر بها إذا أضيف أو عرف بأل.','لا.','لا.'],''),
Q(1,'«فاطمة» ممنوع من الصرف لأنه:',['علم مؤنث','جمع تكسير','وزن فعلان','مثنى'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(2,'«عثمان» ممنوع للعلمية و:',['الألف والنون الزائدتين','التأنيث','وزن الفعل','العجمة'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(2,'«أفضل» صفة ممنوعة لأنها على وزن:',['أفعل','فعلان','فُعَل','فعائل'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(2,'«مساجد» ممنوع لأنه:',['على صيغة منتهى الجموع','علم','مؤنث','مركب مزجي'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(2,'«صليت في مساجدِ المدينة» جُرَّ بالكسرة لأنه:',['مضاف','علم','صفة','مركب'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(3,'«بورسعيد» ممنوع لأنه:',['علم مركب مزجي','جمع','صفة','عجمي'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(3,'العلم الذي يجوز فيه الصرف والمنع:',['هند','فاطمة','عثمان','إسحاق'],0,['صحيح، مؤنث ثلاثي ساكن الوسط.','يمنع.','يمنع.','يمنع.'],''),
Q(3,'العلم الأعجمي الثلاثي ساكن الوسط يصرف مثل:',['نوح','إدريس','بطليموس','يعقوب'],0,['صحيح.','يمنع.','يمنع.','يمنع.'],'')]}
]});})();


;
/* ===== ar79.js ===== */
(function(){const Q=BQ; SUBJ_AR.units.push({id:'a22',t:'كتاب «الأيام»: مدخل',outcomes:'تعريف فن السيرة الذاتية وخصائصه، وتمييز أسلوب طه حسين في «الأيام».',lessons:[
{t:'فن السيرة الذاتية',
long:['<b>السيرة الذاتية</b> فن أدبي يشبه الشعر والرواية والقصة القصيرة في أنه أدب، لكنه يختلف عنها لأنه لا يقوم على الخيال وحده، بل يرتبط ارتباطًا وثيقًا بحياة مؤلفه.','يمكن تعريفها بأنها قصة حياة مؤلف يرويها بنفسه نثرًا، معتمدًا على ذاكرته في استعادة تفاصيلها الماضية.','المؤلف لا ينقل من مذكرات مكتوبة، بل يستعيد بالذاكرة أحداثًا وشخصيات وأماكن مضى عليها زمن طويل. ولذلك تتلون صور الماضي بلون الحاضر وتتحرك بدوافعه؛ فإن كان الحاضر قاتمًا اختارت الذاكرة الألوان القاتمة من الطفولة وجمعتها في صورة لها معنى.','تتنوع دوافع كتابة السيرة: الحنين إلى الطفولة السعيدة، أو تقديم نموذج يحتذيه الشباب، أو مراجعة الذات والتاريخ، أو تحدي الحاضر، وقد يكون الدافع الانتقام من الحاضر.','يختار الكاتب من حياته ما يجعل السيرة رواية متماسكة الأحداث، فيهمل بعض الأحداث، ويضطر أحيانًا إلى سد فجوات الذاكرة ببعض الصور المتخيلة لإعطاء قدر من التماسك الفني. فهي تتخذ في الغالب شكل رواية مترابطة الأحداث والصور.','تقوم السيرة بتعليم القارئ على نحو غير مباشر، لأنها تنقل إليه خبرات كاتب كبير حول الحياة، وتقدم جانبًا من الواقع والتاريخ الحقيقي المشترك بين المؤلف وقارئه.','من أشهر الأعمال: «الأيام» لطه حسين، و«إبراهيم الكاتب» للمازني، و«عودة الروح» و«عصفور من الشرق» لتوفيق الحكيم.'],
sum:['السيرة الذاتية: قصة حياة المؤلف بقلمه نثرًا، معتمدة على الذاكرة.','لا تقوم على الخيال وحده، بل ترتبط بحياة المؤلف.','يختار الكاتب الأحداث ويرتبها في صورة رواية متماسكة.','تلون دوافع الحاضر صور الماضي المستعادة.','«الأيام» من أبرز الأمثلة في الأدب العربي الحديث.'],
qb:[
Q(1,'السيرة الذاتية هي:',['قصة حياة المؤلف يرويها بنفسه نثرًا','قصة خيالية بالكامل عن شخصية متخيلة','ترجمة حياة شخص يكتبها كاتب آخر','ديوان شعر يصف مشاعر الشاعر'],0,['صحيح: المؤلف نفسه يروي حياته معتمدًا على ذاكرته.','لا، فهي ترتبط بحياة المؤلف الحقيقية ولا تقوم على الخيال وحده.','هذه ترجمة غيرية، أما السيرة الذاتية فيكتبها صاحبها.','السيرة الذاتية فن نثري لا شعري.'],''),
Q(1,'تعتمد السيرة الذاتية في استعادة الأحداث على:',['الذاكرة','وثائق رسمية فقط','آراء النقاد','الخيال المحض'],0,['صحيح: يستعيد المؤلف تفاصيل الماضي بذاكرته لا بمذكرات مكتوبة.','الوثائق قد تساعد، لكن الأساس هو الذاكرة.','النقاد يحكمون على العمل بعد كتابته ولا يمدّونه بأحداثه.','الخيال وحده لا تقوم عليه السيرة.'],''),
Q(2,'ما أثر الحاضر القاتم في صور الماضي المستعادة؟',['تميل الذاكرة إلى الألوان القاتمة فتجمعها في صورة لها معنى','لا أثر له إطلاقًا','تحذف الذاكرة الماضي كله','تتحول الصور إلى صور مضيئة دائمًا'],0,['صحيح: الماضي يتلون بلون الحاضر وتحركه دوافعه.','غير صحيح، فالحاضر يؤثر في الاختيار والتلوين.','الذاكرة تنتقي وتعيد التشكيل ولا تحذف الماضي كله.','هذا عكس الفكرة: الحاضر القاتم يستدعي الألوان القاتمة.'],''),
Q(2,'أي مما يأتي ليس من دوافع كتابة السيرة الذاتية كما ورد؟',['الحصول على جائزة مالية مضمونة','الحنين إلى الطفولة','تقديم نموذج يحتذيه الشباب','مراجعة الذات والتاريخ'],0,['صحيح: لم يذكر الجائزة المالية بين الدوافع.','الحنين إلى الطفولة من الدوافع المذكورة.','تقديم نموذج للشباب دافع مذكور.','مراجعة الذات والتاريخ دافع مذكور.'],''),
Q(2,'لماذا يختار مؤلف السيرة بعض الأحداث ويهمل غيرها؟',['ليكتبها في صورة رواية متماسكة الأحداث','لأنه لا يتذكر شيئًا','لأن القارئ يرفض الأحداث الطويلة','لأن القواعد تمنع ذكر الطفولة'],0,['صحيح: الاختيار يحقق التماسك الفني.','المشكلة ليست النسيان وحده، بل غاية فنية في الاختيار.','لم يذكر ذلك سببًا للاختيار.','لا توجد قاعدة تمنع ذكر الطفولة، بل هي مادة أساسية للسيرة.'],''),
Q(1,'أي الأعمال الآتية من كتب السيرة الذاتية؟',['الأيام','ديوان الحماسة','ديوان الشعر الجاهلي','كليلة ودمنة'],0,['صحيح: «الأيام» لطه حسين من أبرز كتب السيرة الذاتية.','«ديوان الحماسة» مختارات شعرية وليس سيرة.','الديوان الجاهلي شعر.','كليلة ودمنة حكايات على ألسنة الحيوان.'],''),
Q(3,'كيف تعلّم السيرة الذاتية القارئ؟',['على نحو غير مباشر، بنقل خبرات كاتب كبير','بالأوامر المباشرة كالكتاب المدرسي','بالأرقام والمعادلات','لا تعلّم القارئ شيئًا'],0,['صحيح: تقدم الخبرة والواقع والتاريخ المشترك.','التعليم المباشر ليس طريقتها.','هذا لا يناسب الفن الأدبي.','بل تعلّم عبر المتعة والتأثر.'],''),
Q(3,'ما الذي يميز السيرة الذاتية عن الرواية الخيالية الخالصة؟',['ارتباطها الوثيق بحياة مؤلفها الحقيقية','خلوها من الأحداث','كتابتها بالشعر دائمًا','عدم احتياجها إلى الأسلوب الأدبي'],0,['صحيح: هذا هو الفرق الجوهري.','السيرة مليئة بالأحداث.','تُكتب نثرًا.','تحتاج إلى أسلوب أدبي مؤثر كسائر الفنون.'],'')]},
{t:'طه حسين وخصائص أسلوبه في «الأيام»',
long:['<b>طه حسين</b> (1889 - 1973) عميد الأدب العربي. وُلد في قرية الكيلو بمحافظة المنيا، وفقد بصره طفلًا، ثم التحق بالأزهر، ثم الجامعة الأهلية، ونال الدكتوراه من الجامعة المصرية سنة 1914، ثم سافر إلى فرنسا وعاد حاملًا شهادة الدكتوراه من السوربون.','كتب «الأيام» في ثلاثة أجزاء، وهو من فن السيرة الذاتية، وفيه يروي حياته بضمير الغائب.','<b>من خصائص أسلوبه:</b>','١) يخاطب القارئ ويحاوره ويؤثر فيه كأنه يستمع إلى صوت طه حسين يتحدث إليه.','٢) لغته موسيقية ذات إيقاع ورنة، ناتجة عن الجمل القصيرة واللوازم الأسلوبية المتكررة، مثل تكرار الفعلين «يذكر» و«لا يذكر» و«يرجّح» في الفقرة الافتتاحية.','٣) يستخدم ضمير الغائب بدل ضمير المتكلم، فيتحدث عن نفسه كأنه شخص آخر، ويسميه «صاحبنا»، ليبقى على قدر من الموضوعية في قصة شخصية جدًا.','٤) يعتمد على السمع وعلى حواس أخرى غير البصر، فيرسم العالم القصصي بتفاصيله عبر الأصوات والملموسات والروائح، كما في وصف قرية الطفل في أول الكتاب: صوت العودة من الحقول، وصياح الدجاج، وصوت الشاعر.','٥) صراحته في الحديث عن نقاط الضعف، وبراعته في تحويل التجربة الذاتية إلى عمل فني.'],
sum:['طه حسين عميد الأدب العربي، وكتب «الأيام» في ثلاثة أجزاء.','يستخدم ضمير الغائب ويسمي نفسه «صاحبنا».','أسلوبه موسيقي بالجمل القصيرة والتكرار.','يعتمد على السمع والحواس غير البصرية في الوصف.','يتحدث إلى القارئ ويخاطبه كأنه مستمع.'],
qb:[
Q(1,'لُقّب طه حسين بـ:',['عميد الأدب العربي','أمير الشعراء','شاعر النيل','أديب نوبل'],0,['صحيح.','أمير الشعراء لقب أحمد شوقي.','شاعر النيل لقب حافظ إبراهيم.','هذا ليس لقبه.'],''),
Q(1,'كتب طه حسين «الأيام» في:',['ثلاثة أجزاء','جزء واحد','عشرة أجزاء','جزأين'],0,['صحيح.','«الأيام» ثلاثة أجزاء.','العدد غير صحيح.','العدد غير صحيح.'],''),
Q(2,'الضمير الذي يروي به طه حسين سيرته في «الأيام» هو:',['ضمير الغائب','ضمير المتكلم','ضمير المخاطب','ضمير المثنى'],0,['صحيح: كأنه يتحدث عن شخص آخر.','المعتاد في السيرة هو المتكلم، لكنه خالفه هنا.','لا يروي بصيغة المخاطب.','ليس من الضمائر المستخدمة.'],''),
Q(2,'ماذا يسمي طه حسين نفسه في «الأيام»؟',['صاحبنا','الراوي العليم','الفتى المجهول','بطل الحكاية'],0,['صحيح.','لم يرد هذا الاسم في النص.','لا يسمى بذلك.','لا يسمي نفسه بذلك.'],''),
Q(2,'ما سبب تكرار «يذكر» و«لا يذكر» في الفقرة الافتتاحية؟',['يعطي اللغة إيقاعًا وموسيقى','للحشو بلا غاية','لأن الكاتب لا يجيد التعبير','لتقليل عدد الجمل'],0,['صحيح: من اللوازم الأسلوبية المكررة.','التكرار هنا له قيمة فنية.','الأسلوب متقن وليس ضعفًا.','الجمل قصيرة، والتكرار لا يقلل عددها.'],''),
Q(2,'تعتمد صور القرية في بداية «الأيام» على:',['الأصوات كصوت العودة من الحقول وصياح الدجاج','الألوان البراقة فقط','الخرائط الدقيقة','الأرقام والإحصاءات'],0,['صحيح: يرسم العالم بالسمع.','فاقد البصر لا يعتمد على الألوان.','لا ترد الخرائط.','ليس أسلوبه.'],''),
Q(3,'ما فائدة ضمير الغائب في «الأيام»؟',['يحفظ قدرًا من الموضوعية في قصة شخصية جدًا','يخفي أن الكاتب هو البطل تمامًا','يجعل الكتاب بحثًا علميًا','يمنع القارئ من التأثر'],0,['صحيح.','القارئ يعرف أنها سيرته؛ والغرض الموضوعية.','الكتاب أدبي.','بل يؤثر في القارئ.'],''),
Q(3,'من خصائص أسلوب طه حسين أنه:',['يخاطب القارئ ويؤثر فيه كأنه يتحدث إليه','يتجنب الجمل القصيرة','يعتمد على البصر وحده','يخفي نقاط ضعفه تمامًا'],0,['صحيح.','أسلوبه قائم على الجمل القصيرة المموسقة.','يعتمد على السمع وحواس أخرى.','بل يتصف بالصراحة في الحديث عن ضعفه.'],'')]}
]});})();


;
/* ===== ar80.js ===== */
(function(){const Q=BQ; SUBJ_AR.units.push({id:'a23',t:'«الأيام» الجزء الأول',outcomes:'فهم فصول الجزء الأول من «الأيام»، وتحليل صور الطفولة والخوف والأسرة.',lessons:[
{t:'كلمة المؤلف',
long:['كتب طه حسين هذه الكلمة بمناسبة طبع «الأيام» للمكفوفين، وتاريخها 15 ديسمبر 1954.','يذكر أنه أملى الحديث في أوقات الفراغ، ولم يرد أن يقرأه الناس، وإنما أراد أن يتخلص بإملائه من بعض الهموم والخواطر المحزنة.','ويرى أن الناس يتخففون من الهموم بطرق مختلفة: القراءة، أو الرياضة، أو الموسيقى والغناء. أما هو فلجأ إلى الحديث عن ذكريات الصبا.','أملى الكلام على صاحب له في رحلة صيف، ثم ألقاه جانبًا، وطلبت منه مجلة «الهلال» طائفة من الأحاديث فاعتذر، ثم ألحّ عليه الصديق فنُشر الكلام، ثم جُمع في سفر واحد غير إرادته.','يتمنى للأصدقاء المكفوفين أن يجدوا في الكتاب تسلية عن أثقال الحياة، وتشجيعًا على أن يستقبلوا الحياة مبتسمين، جادّين في أن ينفعوا أنفسهم وغيرهم، متغلبين على العقبات بالصبر وحسن الاحتمال.','الحياة لم تُمنح لفريق دون فريق من الناس، فالشدة واللين ليسا مقصورين على المكفوفين. وعلى الإنسان أن يحمل نصيبه من الأثقال ويؤدي واجباته، فلم نخلق عبثًا ولم نترك سدى.'],
sum:['الكلمة كُتبت بمناسبة طبع الكتاب للمكفوفين، 1954.','أملى طه حسين الكتاب ليتخلص من هموم الذكريات.','الحياة بحلوها ومرها ليست حكرًا على المكفوفين.','الدعوة إلى الصبر والجد وحسن الاحتمال.'],
qb:[
Q(1,'بأي مناسبة كتب طه حسين «كلمة المؤلف»؟',['طبع «الأيام» للمكفوفين','نيله جائزة الدولة','افتتاح الجامعة','عودته من فرنسا'],0,['صحيح.','لم تذكر الكلمة ذلك.','لا علاقة للمناسبة بالافتتاح.','العودة من فرنسا ليست مناسبة الكلمة.'],''),
Q(1,'كيف وضع طه حسين الحديث الأول للكتاب؟',['أملاه على صاحبه','كتبه بيده','قرأه في الإذاعة','نقله من مذكرات قديمة'],0,['صحيح: أملاه في أوقات الفراغ.','هو كفيف فأملى ولم يكتب بيده.','لم تذكر الإذاعة.','لم ينقل من مذكرات.'],''),
Q(2,'ما غاية الإملاء كما ذكرها المؤلف؟',['التخلص من بعض الهموم والخواطر المحزنة','طلب الشهرة','الكسب المادي','تلقين الطلاب النحو'],0,['صحيح.','لم يرد ذلك، وقد قال إنه لم يرد أن يقرأه الناس.','لم يذكر ذلك.','هدفه نفسي وأدبي.'],''),
Q(2,'ماذا تمنى المؤلف للأصدقاء المكفوفين؟',['أن يجدوا تسلية عن أثقال الحياة ويستقبلوها مبتسمين','أن يعتزلوا الناس','أن يتركوا العمل','أن يشكوا من حظهم'],0,['صحيح.','لم يدع إلى ذلك.','دعا إلى الجد والعمل.','دعا إلى الصبر لا الشكوى.'],''),
Q(2,'ما الفكرة التي تقررها الكلمة عن شدائد الحياة؟',['لا تقتصر على المكفوفين بل تصيب الناس جميعًا','تخص المكفوفين وحدهم','لا وجود لها','تزول بلا جهد'],0,['صحيح.','بل هي عامة.','لا تنكر الكلمة وجودها.','الكلمة تدعو إلى الجهد والصبر.'],''),
Q(3,'ماذا يترتب على أننا لم «نخلق عبثًا ولم نترك سدى» كما في الكلمة؟',['أن نؤدي واجباتنا ولا ننشغل بإرضاء الناس','أن نهمل الواجبات','أن نعيش لاهين','أن نرضي الناس في كل حال'],0,['صحيح: علينا الأداء وليس إرضاء الجميع.','عكس المعنى.','الحياة جد وليست لهوًا.','لم نكلف بإرضاء الناس.'],'')]},
{t:'خيالات الطفولة',
long:['افتتح طه حسين «الأيام» بقوله إنه لا يذكر لهذا اليوم اسمًا ولا يستطيع أن يضعه في شهر أو سنة، وإنما يقرّب ذلك تقريبًا. وتتكرر فيه الأفعال «يذكر» و«لا يذكر» و«يرجّح».','يذكر أنه كان في فجر اليوم أو عشائه، ويرجّح ذلك لأنه وجد في الجو شيئًا من البرد الخفيف الذي تذهب به حرارة الشمس، ولأنه يحسّ الظلمة كأنها لطيفة تغشى الحواس.','أوضح ذكرياته <b>سياج القصب</b> الذي كان أمام باب الدار على خطوات قصار. يذكر أنه أطول من قامته، وأنه يمتد عن يمينه وعن شماله، وأن آخر الدنيا من ناحية اليمين كانت <b>قناة</b>.','يذكر الأرانب التي كانت تخرج من الدار وتتخطى السياج، فيشغل ذلك خياله.','يذكر الشاعر الذي يجلس حوله الناس ينشد أخبار أبي زيد وخليفة ودياب، ويقطع السكوت بين وقت وآخر ثم يستأنف إنشاده.','حين تدعوه أخته إلى الدخول يأبى، فتحمله بين ذراعيها وتأخذه إلى حيث تنيمه على الأرض وتضع رأسه على فخذ أمها.','ينام في حجرة صغيرة على حصير، ويحس بالفزع في الليل، ويغطي وجهه خوفًا من العفاريت، ويكره أن ينام مكشوف الوجه.','يخاف من الأصوات الغريبة ومن الأشباح التي يتخيلها في زوايا الحجرة، فيلتف في لحافه من الرأس إلى القدم ولا يترك ثغرة.','يستيقظ مبكرًا قبل الفجر بسماع أصوات النساء يغنين، ويعرف بزوغ الفجر بصياح الديكة وأصوات البيت.','عند الفجر يتوضأ الشيخ ويصلي ويشرب قهوته ثم يمضي إلى عمله، فتنساب اللاعبة الصائحة في البيت.'],
sum:['الفصل يبدأ بتقريب زمن الذكرى لأن الكاتب لا يذكر اليوم بدقة.','سياج القصب والقناة أهم معالم الذاكرة المكانية.','الشاعر ينشد أخبار أبي زيد وخليفة ودياب.','الطفل يخاف العفاريت فيغطي وجهه كله.','يعرف الفجر بأصوات الديكة والبيت.'],
qb:[
Q(1,'بأي عبارة يبدأ الفصل الأول «خيالات الطفولة»؟',['لا يذكر لهذا اليوم اسمًا','في يوم من الأيام','كان يا ما كان','أذكر أنني ولدت'],0,['صحيح.','ليست بداية الفصل.','ليست بدايته.','يستخدم الغائب لا المتكلم.'],''),
Q(1,'ما الذي كان أمام باب الدار على خطوات قصار؟',['سياج من القصب','نهر النيل','شجرة كبيرة','سوق'],0,['صحيح.','لم يذكر النيل.','الذي ذكره سياج القصب.','لم يذكر سوقًا.'],''),
Q(2,'لماذا رجّح الكاتب أن وقت الذكرى فجر أو عشاء؟',['لإحساسه بالبرد الخفيف وبالظلمة اللطيفة','لأنه رأى الشمس','لأنه سمع الأذان','لأن أخته أخبرته'],0,['صحيح.','هو لا يرى.','لم يذكره دليلًا.','لم يذكر ذلك.'],''),
Q(2,'ما الذي ينشده الشاعر في الفصل؟',['أخبار أبي زيد وخليفة ودياب','قصائد عمودية في المدح','آيات من القرآن','أغاني الحصاد'],0,['صحيح.','لم يرد ذلك.','لا ينشد القرآن.','لم تذكر.'],''),
Q(2,'لماذا كان الطفل يغطي وجهه ليلًا؟',['خوفًا من العفاريت والأشباح','بردًا فقط','ليستمع إلى الشاعر','عادة بلا سبب'],0,['صحيح.','الخوف هو السبب.','لم يكن ذلك الهدف.','له سبب هو الخوف.'],''),
Q(2,'كيف عرف الطفل بزوغ الفجر؟',['بأصوات الديكة وحركة البيت','بضوء الشمس','بساعة الجدار','بنداء أخته'],0,['صحيح.','لا يرى الضوء.','لم تذكر الساعة.','لم يذكر ذلك.'],''),
Q(3,'ما أثر فقد البصر في تصوير الطفل للعالم في هذا الفصل؟',['يرسمه بالسمع والإحساس: أصوات وبرد وظلمة','يرسمه بالألوان','يقتصر على الأرقام','يتجنب وصف المكان'],0,['صحيح.','لا يعتمد على الألوان.','ليس منهجه.','وصف المكان وافر.'],''),
Q(3,'ما دلالة أنه لا يقول «سمعت» بل «يذكر ويرجّح» في بداية الفصل؟',['أنه يتحرى الدقة ويعترف بحدود الذاكرة','أنه ينسى كل شيء','أنه يمزح','أنه يخفي الحقيقة'],0,['صحيح: الذاكرة تقريبية.','يذكر أشياء كثيرة بوضوح.','النبرة جادة.','بل يصارح بحدود ذاكرته.'],'')]}
]});})();


;
/* ===== ar81.js ===== */
(function(){const Q=BQ; const U=SUBJ_AR.units.find(u=>u.id==='a23'); U.lessons.push(
{t:'ذاكرة صبي',
long:['يطمئن الصبي إلى أن الدنيا تنتهي عن يمينه بقناة بينه وبينها خطوات معدودة. وهو يقدّر عرضها ضئيلًا، لكنه يعلم يقينًا أنها عالم آخر مستقل عن عالمه.','يتخيل في القناة كائنات غريبة: التماسيح التي تزدرد الناس، والمسحورين الذين يعيشون تحت الماء بيض النهار سود الليل، وأسماكًا طويلة عريضة تزدرد الأطفال، وقد يوجد في بطونها خاتم الملك (خاتم سليمان) الذي يسخّر الجن والريح.','كان يحب أن يجد سمكة تبتلع الخاتم، لكنه يخشى الأهوال قبل أن يصل إليها.','كان شاطئ القناة محفوفًا بالخطر: عن يمينه العدويون في دار كبيرة، على بابها كلبان عظيمان، وعن شماله خيام «سعيد الأعرابي» وامرأته «كوابس» التي اتخذت في أنفها حلقة ذهبية كبيرة.','كان يخشى كلبي العدويين، ويخشى مكر سعيد وامرأته.','يعبّر الكاتب عن غرابة ذاكرة الأطفال: تتمثل بعض الحوادث واضحة جلية، ثم تُمحى كأن لم يكن بينها وبين غيرها عهد.','وفي الفصل أن الصبي كان يقضي ساعات على شاطئ القناة يسمع نغمات «حسن» الشاعر الذي يتغنى بشعره في أبي زيد وخليفة ودياب.','وفي كبره استطاع مرة أن يعبر القناة على كتف أحد إخوته، وأن يصل إلى حديقة المعلم ويأكل فيها تفاحًا، ثم يعجز عن تذكر كيف استحالت الحال وتغير وجه الأرض من طوره الأول إلى الجديد.'],
sum:['القناة عالم آخر في خيال الصبي، تسكنها كائنات غريبة.','على اليمين العدويون وكلباهم، وعلى الشمال سعيد الأعرابي وامرأته كوابس.','حسن الشاعر يتغنى على شاطئ القناة.','عبر الكاتب القناة مرة محمولًا على كتف أخيه.','ذاكرة الأطفال غريبة: بعض الحوادث جلية وبعضها يمحى.'],
qb:[
Q(1,'ما الذي تنتهي إليه الدنيا عن يمين الصبي؟',['قناة','جبل','بحر','صحراء'],0,['صحيح.','لم يذكر جبلًا.','لم يذكر بحرًا.','الذي ذكر قناة.'],''),
Q(1,'من هو الشاعر الذي كان يتغنى على شاطئ القناة؟',['حسن','سعيد','خليفة','أبو زيد'],0,['صحيح.','سعيد هو الأعرابي صاحب الخيام.','خليفة من أبطال السيرة التي يتغنى بها.','أبو زيد بطل السيرة وليس الشاعر.'],''),
Q(2,'من الذين كانوا على يمين الصبي في دارهم الكبيرة؟',['العدويون','الأعراب في الخيام','المعلمون','الجنود'],0,['صحيح: وعلى بابهم كلبان عظيمان.','هؤلاء عن شماله.','لم يذكرهم.','لم يذكرهم.'],''),
Q(2,'من هي «كوابس»؟',['امرأة سعيد الأعرابي','أخت الكاتب','أم الكاتب','شاعرة'],0,['صحيح.','أخته لم تُسمَّ هنا.','أمه ليست كوابس.','ليست شاعرة.'],''),
Q(2,'ما الكائنات التي تخيّلها الصبي في القناة؟',['تماسيح ومسحورون وأسماك ضخمة','حيتان زرقاء','طيور مهاجرة','أسود'],0,['صحيح.','لم تذكر الحيتان.','لم تذكر الطيور.','لم تذكر الأسود.'],''),
Q(3,'لماذا كان الصبي يحب أن تبتلع السمكة الخاتم؟',['رغبة في الحصول على خاتم الملك الذي يسخّر الجن والريح','ليأكل السمك','ليخيف أخته','ليبيع الخاتم'],0,['صحيح.','لم يكن الغرض الأكل.','ليس الغرض.','ليس الغرض.'],''),
Q(3,'ماذا تدل عبارة «ذاكرة الأطفال غريبة» على المؤلف؟',['أن بعض الحوادث تظل واضحة وبعضها يُمحى بلا سبب','أنه لا يتذكر شيئًا','أنها دقيقة دائمًا','أنها لا تتأثر بالخيال'],0,['صحيح.','يتذكر الكثير.','هذا عكس المعنى.','للخيال أثر كبير في الفصل.'],'')]},
{t:'أسرتي',
long:['كان الصبي سابع ثلاثة عشر من أبناء أبيه، وخامس أحد عشر من أشقائه.','كان يشعر بأن له بين هذا العدد الضخم مكانًا خاصًّا يمتاز به من إخوته وأخواته، ولا يعلم أيرضيه ذلك أم يؤذيه، ولا يستطيع الآن الحكم عليه.','كان يحس من أمه رحمة ورفقًا، ويجد من أبيه لينًا ورفقًا، ويشعر من إخوته بشيء من الاحتياط في تحدثهم إليه ومعاملتهم له.','ومع ذلك كان يجد إلى جانب الرحمة شيئًا من الإهمال أحيانًا، ومن أمه غلظة أحيانًا أخرى. وكان احتياط إخوته يؤذيه لأنه يجد فيه شيئًا من الإشفاق المشوب بشيء من الازدراء.','أحسّ أن لغيره من الناس عليه فضلًا، وأن إخوته وأخواته يستطيعون ما لا يستطيع، وينهضون للأمر لا ينهض له، وأن أمه تأذن لإخوته في أشياء تحظرها عليه، وكان ذلك يُحفظه (يغضبه).','ولم تلبث هذه الحفيظة أن استحالت إلى حزن صامت عميق، لأنه سمع إخوته يصفون ما لا علم له به، فعلم أنهم يرون ما لا يرى.'],
sum:['الصبي سابع ثلاثة عشر من أبناء أبيه.','كان يحس رحمة من أمه وأبيه وإشفاقًا من إخوته.','الإشفاق المشوب بالازدراء يؤذيه.','الحفيظة تتحول إلى حزن صامت حين يعلم أن إخوته يرون ما لا يرى.'],
qb:[
Q(1,'ما ترتيب الصبي بين أبناء أبيه؟',['سابع ثلاثة عشر','أول أبنائه','آخرهم','ثالث خمسة'],0,['صحيح.','ليس الأول.','ليس الأخير.','العدد غير صحيح.'],''),
Q(2,'بمَ كان يشعر الصبي من إخوته؟',['احتياط في التحدث إليه فيه إشفاق وازدراء','كراهية معلنة','حسد شديد','عدم اكتراث تام'],0,['صحيح.','لم يذكر ذلك.','لم يذكر ذلك.','كانوا يحتاطون في معاملته.'],''),
Q(2,'ماذا كانت الأم تفعل مع إخوته ولا تفعله معه؟',['تأذن لهم في أشياء تحظرها عليه','تعاقبهم دونه','تعلمهم القرآن','تطعمهم أكثر'],0,['صحيح.','لم يرد.','لم يرد.','لم يرد.'],''),
Q(3,'ما سبب الحزن الصامت العميق الذي أصاب الصبي؟',['علمه بأن إخوته يرون ما لا يراه','موت أحد إخوته','ضياع ماله','سفر أبيه'],0,['صحيح.','لم يذكر.','لم يذكر.','لم يذكر.'],''),
Q(3,'ماذا تدل عبارة «إشفاق مشوب بشيء من الازدراء»؟',['شفقة يخالطها احتقار خفي يؤذي الصبي','مديح خالص','عداء صريح','تجاهل تام'],0,['صحيح.','الإشفاق يخالطه ازدراء، وليس مديحًا.','ليس عداء صريحًا.','هم يحتاطون في معاملته لا يتجاهلونه.'],'')]},
{t:'مرارة الفشل',
long:['أصبح الصبي شيخًا وإن لم يتجاوز التاسعة، لأنه حفظ القرآن، ومن حفظ القرآن فهو شيخ مهما تكن سنه.','كان يدعوه أبوه شيخًا، وتدعوه أمه شيخًا، وسيدنا يدعوه شيخًا أمام أبويه، أو حين يرضى عنه، أما حين يريد أن يسترضيه لأمر ما فيدعوه باسمه، وربما دعاه «بالواد».','كان لا يعجبه هذا اللفظ في أول الأمر، وكان ينتظر شيئًا آخر من مظاهر المكافأة والتشجيع: أن يتخذ العمة ويلبس الجبة والقفطان.','على أن حقيقة الأمر أنه لم يكن يُدعى شيخًا إلا لأنه خليق أن يذهب إلى الكتاب.','ثم مضى شهر وشهر، وهو واثق بأنه حفظ القرآن. وفي يوم مشؤوم ذاق أول مرة مرارة الخزي والذلة والضعة.','عاد من الكتاب عصر ذلك اليوم مطمئنًا راضيًا، وما كاد يدخل الدار حتى دعاه أبوه بلقب الشيخ، فأقبل عليه ومعه صديق له، وسأله أسئلة عادية، ثم طلب إليه أن يقرأ «سورة الشعراء».','فوقع عليه السؤال وقع الصاعقة، وتحفز واستعاذ بالله وسمى. ولم يذكر من سورة الشعراء إلا أنها إحدى سور ثلاث، أولها «طسم»، فأخذ يردد «طسم» مرة ومرة دون أن يستطيع الانتقال إلى ما بعدها.','قال أبوه: فاقرأ سورة النمل، فتذكر أنها أول سورة «طس»، فأخذ يردد اللفظ ولم يستطع. ثم قال: فاقرأ سورة القصص، فتذكر أنها الثالثة، فلم يستطع.','قام الرجلان، وقام الصبي مضطربًا بالعرق يتصبب، وهو لا يدري أيلوم نفسه لأنه نسي القرآن، أم يلوم سيدنا لأنه أهمله، أم يلوم أباه لأنه امتحنه.'],
sum:['صار الصبي يُدعى شيخًا لأنه حفظ القرآن.','كان يتمنى مظاهر المكافأة كالعمة والجبة والقفطان.','امتحنه أبوه في سورة الشعراء أمام صديقه فتعثر.','فشله في الامتحان أذاقه الخزي والذلة.'],
qb:[
Q(1,'لماذا أصبح الصبي «شيخًا»؟',['لأنه حفظ القرآن','لأنه كبر في السن','لأنه تعلم النحو','لأنه سافر إلى الأزهر'],0,['صحيح.','لم يتجاوز التاسعة.','لم يذكره سببًا.','لم يذهب بعد.'],''),
Q(2,'ما المكافأة التي كان الصبي ينتظرها؟',['أن يتخذ العمة ويلبس الجبة والقفطان','مبلغ من المال','رحلة','حلوى'],0,['صحيح.','لم يذكر.','لم يذكر.','لم يذكر.'],''),
Q(2,'ما السورة التي طلب الأب أن يقرأها الصبي أولًا؟',['الشعراء','النمل','القصص','البقرة'],0,['صحيح.','النمل طلبها بعد ذلك.','القصص طلبها ثالثًا.','لم تُطلب.'],''),
Q(2,'ماذا حدث للصبي في الامتحان؟',['لم يستطع تجاوز كلمة «طسم»','قرأ السورة كاملة','رفض القراءة','هرب'],0,['صحيح.','لم يقرأها.','لم يرفض.','لم يهرب بل اضطرب.'],''),
Q(3,'ما معنى «مرارة الفشل» في هذا الفصل؟',['إحساسه بالخزي والذلة حين عجز عن القراءة','سروره بالنجاح','شعوره بالنعاس','فرحه بالمكافأة'],0,['صحيح.','عكس المعنى.','لا علاقة.','لا علاقة.'],''),
Q(3,'ما الذي حيّر الصبي بعد انتهاء الامتحان؟',['من يلوم: نفسه أم سيدنا أم أباه','أين يذهب غدًا','كيف يتزوج','ماذا يأكل'],0,['صحيح.','لم يذكر.','لم يذكر.','لم يذكر.'],'')]},
{t:'الشيخ الصغير',
long:['أقبل سيدنا إلى الكتّاب مسرورًا مبتهجًا، فدعا الصبي بلقب الشيخ قائلًا: أما اليوم فأنت تستحق أن تُدعى شيخًا.','قال إنه رفع رأسه وابيضّ وجهه وتشرّفت لحيته مكانًا، واضطر أبوك إلى أن يعطيني الجبة. وأنه كان يتلو القرآن كسلاسل الذهب.','أراد سيدنا أن يأخذ على الصبي عهدًا، فقال الصبي: لك عليّ الوفاء. فوضع سيدنا يد الصبي على لحيته، فأقسم الصبي ثلاثًا بالله العظيم وبحق القرآن المجيد ألا يهين هذه اللحية.','سأل سيدنا: كم في القرآن من جزء؟ قال: ثلاثون. وكم تشتغل في الكتّاب من يوم؟ قال: خمسة أيام. فكم تقرأ كل يوم؟ فقال ستة أجزاء. قال: فتلتزم أن تتلو ستة أجزاء في كل يوم من أيام العمل، لتكوّن هذه التلاوة أول ما تأتي به حين تصل إلى الكتّاب.','أعطى الصبي هذا العهد، ودعا سيدنا العريف فأخذ عليه عهدًا مثله، ليسمعنّ للصبي في كل يوم ستة أجزاء من القرآن.','انتهى المنظر وصبيان الكتّاب ينظرون ويعجبون.'],
sum:['سيدنا دعا الصبي شيخًا بعد أن أحسن التلاوة.','أخذ سيدنا عليه عهدًا بتلاوة ستة أجزاء كل يوم عمل.','أخذ على العريف عهدًا أن يسمع له.','الصبيان ينظرون ويعجبون.'],
qb:[
Q(1,'كم جزءًا طلب سيدنا من الصبي أن يتلوه كل يوم عمل؟',['ستة','ثلاثة','عشرة','جزءًا واحدًا'],0,['صحيح.','العدد غير صحيح.','العدد غير صحيح.','العدد غير صحيح.'],''),
Q(1,'كم جزءًا في القرآن كما أجاب الصبي؟',['ثلاثون','عشرون','أربعون','ستون'],0,['صحيح.','غير صحيح.','غير صحيح.','غير صحيح.'],''),
Q(2,'كم يومًا يشتغل الصبي في الكتّاب في الأسبوع؟',['خمسة أيام','ستة أيام','أربعة أيام','سبعة أيام'],0,['صحيح.','غير صحيح.','غير صحيح.','غير صحيح.'],''),
Q(2,'من الذي أُمر بأن يسمع للصبي كل يوم؟',['العريف','الأب','الأخت','شاعر القرية'],0,['صحيح.','لم يكلف الأب.','لم تكلف الأخت.','لم يكلف الشاعر.'],''),
Q(3,'ما غاية العهد الذي أخذه سيدنا على الصبي؟',['أن يداوم على التلاوة ولا ينسى ما حفظ','أن يترك الكتّاب','أن يعلّم الصبيان','أن يسافر'],0,['صحيح: لتكون التلاوة أول ما يأتي به.','عكس الغاية.','لم يذكر.','لم يذكر.'],'')]}
);})();


;
/* ===== ar82.js ===== */
(function(){const Q=BQ; const U=SUBJ_AR.units.find(u=>u.id==='a23'); U.lessons.push(
{t:'سعادة لا تدوم',
long:['انقطع الصبي عن الكتّاب لأن فقيهًا آخر جاء إلى القرية، ويقرئه أبوه كل يوم جزءًا من القرآن، ثم يبقى الصبي حرًّا ساعة أو ساعتين، ثم يبقى الصبي حرًّا يلعب.','كان إذا جاء العصر أقبل عليه أصحابه ورفاقه منصرفين من الكتّاب، فيقصون عليه ما كان في الكتّاب وما قاله الفقيه والعريف.','خيّل إليه أن الأمر قد انبتّ (انقطع) بينه وبين الكتّاب، فأطلق لسانه في الفقيه والعريف يكشف عيوبهما.','كان سعيدًا في هذه الأيام لأن أخاه الأزهري سيسافر إلى القاهرة، وكان يتطلع إلى السفر إلى القاهرة حيث الأزهر، وحيث سيدنا الحسين والسيدة زينب وغيرهما من الأولياء والصالحين.','لكن هذه السعادة لم تدم، فقد لم يحتمل سيدنا فقد تلميذه، فاستعان بالشيخ عبد الجواد، وأمر الصبي بالعودة إلى الكتّاب.','عاد الصبي إلى الكتّاب كارهًا.','تعلم الصبي بعد عودته الحذر في كلامه مما شاع من الكذب والوشاية، ومن أيمان سيدنا بالطلاق، ثم تجاوز ذلك وصبر.',''],
sum:['انقطع الصبي عن الكتّاب ففرح وأطلق لسانه في الفقيه والعريف.','كان يتطلع إلى السفر إلى القاهرة والأزهر.','عاد إلى الكتّاب بعد أن استعان سيدنا بالشيخ عبد الجواد.','تعلم الحذر في الكلام.','تجاوز الأمر وصبر.'],
qb:[
Q(1,'لماذا انقطع الصبي عن الكتّاب في هذا الفصل؟',['لأن فقيهًا آخر كان يأتي إلى البيت ليقرئه','لأنه مرض','لأن الكتّاب أُغلق','لأنه سافر'],0,['صحيح.','لم يذكر مرضًا.','لم يذكر إغلاقًا.','لم يسافر بعد.'],''),
Q(1,'ما شعور الصبي أيام انقطاعه؟',['سعادة وتفوق على رفاقه','حزن','خوف دائم','ملل'],0,['صحيح.','حزنه جاء بعد العودة.','الخوف كان عند العودة.','الفصل يصف السعادة.'],''),
Q(2,'ما معنى «أطلق لسانه في الرجلين»؟',['أظهر عيوبهما وسيئاتهما ما كان يخفيه','أثنى عليهما','أدّى لهما حاجة','كتم أسرارهما'],0,['صحيح.','عكس المعنى.','لا علاقة.','أذاع ولم يكتم.'],''),
Q(2,'إلى أين كان الصبي يتطلع في هذه الأيام؟',['السفر إلى القاهرة والأزهر','الإسكندرية','مدرسة جديدة','الحقول'],0,['صحيح.','لم يذكر.','لم يذكر.','لم يذكر.'],''),
Q(2,'كيف أُعيد الصبي إلى الكتّاب؟',['بعد أن استعان سيدنا بالشيخ عبد الجواد','بقرار من الأب','بقرار من الأم','بمبادرة من الصبي'],0,['صحيح.','لم يذكر.','لم يذكر.','عاد كارهًا.'],''),
Q(3,'ما الدرس الذي تعلمه الصبي في هذا الأسبوع؟',['الحذر في كلامه مما شاع من الكذب والوشاية','أن يترك الكتّاب','أن يكذب','أن يغضب'],0,['صحيح.','لم يتعلم ذلك.','لم يذكر.','لم يذكر.'],''),
Q(3,'كيف انتهى فرح الصبي بالانقطاع؟',['لم يحتمل سيدنا فقد تلميذه فاستعان بالشيخ عبد الجواد','مات سيدنا','أُغلق الكتّاب','سافر الصبي'],0,['صحيح.','لم يحدث.','لم يحدث.','لم يسافر بعد.'],'')]},
{t:'الاستعداد للأزهر',
long:['مضى الشهر ورجع أخو الصبي الأزهري إلى القاهرة وظل صاحبنا حيث هو كما هو، لم يسافر إلى الأزهر، ولم يتخذ العمة، ولم يدخل في جبة أو قفطان.','لم يكن الصبي مستعدًّا بعد للسفر.','وأشار أخوه بأن يقضي هذه السنة في الاستعداد للأزهر: يحفظ كتابًا ويراجع آخر.','الكتاب الأول ألفية ابن مالك، والآخر مجموع المتون. وأوصى أخوه بأن يبدأ بحفظ الألفية.','حفظ الصبي أسماء غريبة مثل الجوهرة والخريدة ولامية الأفعال دون أن يفهم لها معنى. وكانت هذه الأسماء تقع من نفس الصبي مواقع تيه وإعجاب لأنه لا يفهم لها معنى.','','وفي مولد النبي عاد الأخ فلقي من الإكرام والحفاوة أمرًا عظيمًا: اتخذ الناس له قفطانًا جديدًا وجبة جديدة وطربوشًا جديدًا و«مركوبًا» جديدًا. وخرج في هذا اليوم بثيابه الجديدة وعمامة خضراء، وعلى كتفيه شال من الكشمير.','وقد اتخذ أهل المدينة هذا الفتى الأزهري خليفة في هذا المهرجان الباهر لأنه قرأ العلم وحفظ الألفية والجوهرة والخريدة.','ويرتسم من ذلك في نفس الصبي صورة العلم والعلماء: مكانة وإكرام وتكريم.'],
sum:['أخو الصبي الأزهري أشار بأن يستعد سنة قبل السفر.','الكتابان: ألفية ابن مالك ومجموع المتون.','الصبي يحفظ دون أن يفهم لأن الأسماء غريبة عليه.','أكرمت القرية الأخ الأزهري يوم مولد النبي.','هذا الإكرام يكوّن صورة العلم والعلماء في نفس الصبي.'],
qb:[
Q(1,'ما الكتاب الذي أوصى الأخ الأزهري بحفظه أولًا؟',['ألفية ابن مالك','مجموع المتون','رياض الصالحين','ديوان المتنبي'],0,['صحيح.','المتون الكتاب الآخر.','لم يذكر.','لم يذكر.'],''),
Q(1,'لماذا لم يسافر الصبي إلى الأزهر في ذلك الشهر؟',['لم يكن مستعدًّا بعد، وأشير عليه بسنة من الاستعداد','لأنه مريض','لأن الأب رفض','لأنه أراد البقاء'],0,['صحيح.','لم يذكر.','لم يذكر.','لم يذكر ذلك.'],''),
Q(2,'كيف وقعت أسماء المتون («الجوهرة» و«الخريدة») في نفس الصبي؟',['وقع تيه وإعجاب لأنه لا يفهم لها معنى','وقع خوف','وقع ملل','وقع فهم'],0,['صحيح.','لم يذكر.','لم يذكر.','لا يفهم لها معنى.'],''),
Q(2,'ماذا لقي أخو الصبي الأزهري يوم مولد النبي؟',['إكرامًا وحفاوة وملابس جديدة','عقابًا','تجاهلًا','مرضًا'],0,['صحيح.','عكس المعنى.','عكس المعنى.','لم يذكر.'],''),
Q(2,'لماذا اتخذ الناس الفتى الأزهري خليفة في مهرجان المولد؟',['لأنه قرأ العلم وحفظ المتون','لأنه غني','لأنه كبير السن','لأنه شاعر'],0,['صحيح.','لم يذكر.','كان شابًا.','لم يذكر.'],''),
Q(3,'ما الصورة التي تتكون في نفس الصبي عن العلم والعلماء؟',['مكانة وإكرام وتقدير عند الناس','تعب فقط','فقر','عزلة'],0,['صحيح.','المشهد مشهد تكريم.','المشهد مشهد غنى وجاه.','المشهد مشهد احتفاء.'],'')]}
);})();


;
/* ===== ar83.js ===== */
(function(){const Q=BQ; const U=SUBJ_AR.units.find(u=>u.id==='a23'); U.lessons.push(
{t:'العلم بين مكانتين',
long:['يرى الكاتب أن للعلم في القرى ومدن الأقاليم جلالًا ليس له مثله في العاصمة، وأن العلم يجري عليه قانون العرض والطلب كغيره مما يباع ويشترى.','في القاهرة يروح العلماء ويغدون فلا يحفل بهم أحد، أما في الأقاليم فشأن العالم عظيم عند أهل الريف، فيكبرونه ويتهيبون جلاله.','وكان صاحب النفسية الريفية يكبّر العلماء، ويؤمن بأنهم فُطروا من طينة نقية ممتازة غير الطينة التي فُطر منها الناس جميعًا.','كان علماء المدينة ثلاثة أو أربعة، تقاسموا إعجاب الناس ومودتهم. أحدهم كاتب في المحكمة الشرعية، قصير ضخم غليظ الصوت، تمتلئ شدقاه بالألفاظ الضخمة. وقد طمح إلى القضاء فلم يوفّق، فقنع بمنصب الكاتب.','كان حنفي المذهب، وأتباع أبي حنيفة في المدينة قليلون. وكان ما يغيظه ويحنقه خصومه من العلماء الآخرين الذين يتبعون الشافعي أو مالكًا، ويجدون في أهل المدينة صدى لعلمهم.','كانت بين هذا الشيخ والفتى الأزهري منافسة عنيفة، إذ كان الفتى ينتخب خليفة في كل سنة. فلما سمع الشيخ أن الفتى سيلقي خطبة الجمعة جاء إلى المسجد وصعد المنبر قبل الفتى، وقال: هذا الشاب حديث السن وما ينبغي له أن يصعد المنبر.','كاد الناس يقتتلون لولا أن نهض الإمام فخطبهم وصلى بهم. واجتهد الفتى في حفظ الخطبة وتلاها على أبيه، وكان أبوه ينتظر هذه الساعة أشد الانتظار.','وكان في المدينة عالم آخر شافعي، إمام المسجد وصاحب الخطبة والصلاة، معروف بالتقى والورع، يتبرك الناس به ويلتمسون عنده شفاء مرضاهم.','وشيخ ثالث مالكي المذهب كان يعمل في الأرض ويتجر، ويجلس إلى الناس يقرأ لهم الحديث، متواضعًا في دينه لا تيه ولا فخور.','وعلماء آخرون كانوا منبثين في هذه المدينة وقراها وريفها، أقل تأثيرًا من العلماء الرسميين في عقول الناس: منهم الخياط، ومنهم من يزدري العلماء لأنهم يأخذون علمهم من الكتب لا من الشيوخ، ويرى أن العلم الصحيح هو العلم اللدني الذي يهبط على القلب من عند الله دون أن تقرأ أو تكتب.','اختلط في ذهن الصبي من كل هؤلاء علم ضخم مضطرب متناقض، وكان لذلك عمل غير قليل في تكوين عقله.'],
sum:['للعلم في الأقاليم جلال ليس له مثله في العاصمة.','في القاهرة يخضع العلم للعرض والطلب، وفي الريف يُكبَّر العلماء.','تنافس الشيخ الحنفي والفتى الأزهري على المنبر.','تنوعت مذاهب علماء المدينة وطرائقهم.','اجتمع في ذهن الصبي علم مضطرب متناقض.'],
qb:[
Q(1,'أين يلقى العلم جلالًا أعظم بحسب النص؟',['في القرى ومدن الأقاليم','في العاصمة','في الخارج','في الأسواق'],0,['صحيح.','العاصمة يجري فيها قانون العرض والطلب.','لم يذكر.','لم يذكر.'],''),
Q(2,'ما القانون الذي يجري عليه العلم في القاهرة بحسب الكاتب؟',['قانون العرض والطلب','قانون الوراثة','قانون الجوار','قانون المنافسة الدينية'],0,['صحيح.','لم يذكر.','لم يذكر.','المقصود العرض والطلب.'],''),
Q(2,'كيف ينظر صاحب النفسية الريفية إلى العلماء؟',['يكبّرهم ويؤمن بأنهم من طينة نقية ممتازة','يزدريهم','لا يبالي بهم','يخافهم دون إكبار'],0,['صحيح.','هذا موقف آخر.','عكس النص.','النص يذكر الإكبار.'],''),
Q(2,'ما مذهب كاتب المحكمة الشرعية؟',['حنفي','شافعي','مالكي','حنبلي'],0,['صحيح.','الشافعي إمام المسجد.','المالكي هو الشيخ الثالث.','لم يذكر.'],''),
Q(2,'لماذا صعد الشيخ الحنفي المنبر قبل الفتى الأزهري؟',['ليمنعه من الخطبة بحجة حداثة سنه','ليكرمه','ليصلي به','لأنه الإمام'],0,['صحيح.','بل منعه.','لم يكن غرضه ذلك.','ليس هو الإمام.'],''),
Q(2,'كيف عُرف العالم الشافعي إمام المسجد في المدينة؟',['بالتقى والورع، ويتبرك الناس به','بالتجارة','بالشعر','بالقضاء'],0,['صحيح.','التجارة للشيخ المالكي.','لم يذكر.','لم يذكر.'],''),
Q(3,'ما معنى «العلم اللدني» كما أشار الحاشية؟',['علم يصل صاحبه عن طريق الإلهام','علم يؤخذ من الكتب','علم الحساب','علم النحو'],0,['صحيح.','هذا رأي المنتقدين.','لا علاقة.','لا علاقة.'],''),
Q(3,'ما أثر اختلاف هؤلاء العلماء في عقل الصبي؟',['اجتمع له علم ضخم مضطرب متناقض','تكوّن عقل منظم','تعلق بمذهب واحد','ترك العلم'],0,['صحيح.','النص يصف الاضطراب.','لم يتعلق بمذهب.','لم يذكر ذلك.'],'')]}
);})();


;
/* ===== ar84.js ===== */
(function(){const Q=BQ; const U=SUBJ_AR.units.find(u=>u.id==='a23'); U.lessons.push(
{t:'سهام القدر',
long:['اتصلت أيام الصبي بين البيت والكتّاب والمحكمة والمسجد، بين مجالس العلماء وحلقات الذكر. ولم تكن الحياة حلوة ولا مرة، بل تحلو حينًا وتُمر حينًا، حتى ذاق الصبي الألم الصحيح، وعرف أن الدهر قادر على أن يؤلم الناس ويؤذيهم ويحبب إليهم الحياة ويهونها في وقت واحد.','كانت للصبي أخت هي صغرى أبناء الأسرة، في الرابعة من عمرها، خفيفة الروح طلقة الوجه فصيحة اللسان عذبة الحديث قوية الخيال، تلعب باللعب وتبعث فيها روحًا وتسبغ عليها شخصية. وكانت الأسرة تستمع إلى أحاديثها وتنظر إلى ألوان اللعب.','أقبل عيد الأضحى، وأخذت الأم تعد الدار للعيد وتجهز الخبز وألوان الفطير، واستعد الإخوة للعيد بالملابس والأحذية. ومع ذلك أصبحت الطفلة ذات يوم في فتور وهمود، فلم يلتفت إليها أحد، لأن الأطفال في القرى والأقاليم معرضون للإهمال ولا سيما إذا كثر عدد الأسرة وكثر عمل ربة البيت.','أصابت الطفلة علة، وجاء الليل فزاد صياحها واضطرابها، وفزع الشيخ والصبيان، ولم يفكر أحد في الطبيب في أول الأمر. ثم خف صوت الطفلة وخفت حتى انقطع نفسها، وفارقت الحياة.','وكان ذلك يوم الأضحى والدار قد هُيئت للعيد، فاتصلت منذ ذلك اليوم الأواصر بين الحزن وبين هذه الأسرة، وما هي إلا شهر حتى فقد الشيخ أباه الهرم.','وكان هذا اليوم المنكر الذي أصاب الأسرة في الحادي والعشرين من أغسطس سنة 1902، وكان الصيف منكرًا، قد هبط وباء الكوليرا إلى مصر ففتك بأهلها فتكًا ذريعًا.','كان للأسرة ابن في الثامنة عشرة جميل المنظر رائع الطلعة نجيب ذكي القلب، أنجب الأسرة وأذكاها وأرقها قلبًا، وقد ظفر بشهادة البكالوريا وانتسب إلى مدرسة الطب، وكان ينتظر آخر الصيف ليذهب إلى القاهرة.','عاد الفتى آخر النهار وقضى ساعة في ضحك مع إخوته، وأكل الثوم وقاية من الكوليرا، ثم نام. وفي منتصف الليل سمعت الدار صيحة غريبة: كان الفتى يعالج القيء، وقد أصابه الوباء. وفزعت الأسرة وجاء الطبيب.'],
sum:['ذاق الصبي الألم الصحيح حين فقد أخته الصغيرة.','أهملت الطفلة في أول مرضها لأن الأسرة كبيرة وعمل ربة البيت كثير.','توالت الأحزان على الأسرة بعد فقد الطفلة.','في صيف 1902 هبط وباء الكوليرا إلى مصر.','أصيب الأخ الذي انتسب إلى مدرسة الطب بالوباء.'],
qb:[
Q(1,'ماذا عرف الصبي من الألم في هذا الفصل؟',['أن الدهر قادر على أن يؤلم الناس ويؤذيهم','أن الحياة كلها حلاوة','أن العلم يغني عن الدنيا','أن الأزهر قريب'],0,['صحيح.','النص يصف الألم.','ليس هذا المقصود.','ليس هذا المقصود.'],''),
Q(1,'من هي أخت الصبي في هذا الفصل؟',['صغرى أبناء الأسرة وفي الرابعة من عمرها','كبرى الإخوة','عمة','جارة'],0,['صحيح.','وصفت بأنها الصغرى.','لم يذكر.','لم يذكر.'],''),
Q(2,'كيف وصف الكاتب الطفلة؟',['خفيفة الروح فصيحة اللسان قوية الخيال','ثقيلة الطبع','قليلة الكلام','عنيدة'],0,['صحيح.','عكس الوصف.','وصفها فصيحة.','لم يذكر.'],''),
Q(2,'ما سبب إهمال الأسرة للطفلة في بداية مرضها؟',['كثرة عدد الأسرة وكثرة عمل ربة البيت وانشغالهم بالعيد','قسوة الأم','بعد الطبيب','سفر الأب'],0,['صحيح.','لم يذكر.','لم يذكر كعلة الإهمال.','لم يذكر.'],''),
Q(2,'أي عيد كانت الأسرة تستعد له؟',['عيد الأضحى','عيد الفطر','المولد النبوي','شم النسيم'],0,['صحيح.','لم يذكر.','هو موضوع فصل سابق.','لم يذكر.'],''),
Q(2,'ما الوباء الذي هبط إلى مصر سنة 1902؟',['الكوليرا','الطاعون','الجدري','الملاريا'],0,['صحيح.','لم يذكر.','لم يذكر.','لم يذكر.'],''),
Q(3,'ما الدراسة التي انتسب إليها الابن ذو الثامنة عشرة؟',['مدرسة الطب','الأزهر','مدرسة الحقوق','الكتّاب'],0,['صحيح.','الأزهري هو الأخ الآخر.','لم يذكر.','لم يذكر.'],''),
Q(3,'لماذا أكل الفتى الثوم وحث إخوته عليه؟',['وقاية من الكوليرا','لأنه يحبه','للعلاج من الجوع','لأنه دواء للقيء'],0,['صحيح.','لا علاقة بالنص.','لا علاقة.','أُكل قبل المرض وقاية.'],'')]}
);})();


;
/* ===== ar85.js ===== */
(function(){const Q=BQ; const U=SUBJ_AR.units.find(u=>u.id==='a23'); U.lessons.push(
{t:'سهام القدر: وفاة الأخ وأثرها',
long:['انصرف الطبيب من الحجرة يائسًا، وأقبل الرجلان من أقرب أصحاب الشيخ فدخلا الحجرة على الفتى ومعه أمه، وكانت الساعة الثالثة من يوم الخميس 21 أغسطس سنة 1902.','كان الفتى يتصور أنه سيموت، فيقول لمن حوله: لست خيرًا من النبي، أليس النبي قد مات؟ وكان يئن أنينًا خفيفًا حتى سكت.','نهضت أمه وقد انتهى صبرها ووهى جلدها، وأسندها الرجلان حتى خرجت من الحجرة. وأقبل الرجلان إلى الشيخ فهيآه وعصباه وألقيا على وجهه لثامًا. ثم ذكرا أن الصبي في ناحية الحجرة فجذبه أحدهما وهو ذاهل حتى انتهى به إلى مكان بين الناس.','ما هي إلا ساعة أو بعض ساعة حتى هيئ الفتى للدفن وخرج به الرجال على أعناقهم، ولم يمض إلا قليل حتى بلغوا النعش مقبرة الفتى.','من ذلك اليوم استقر الحزن العميق في الدار، وأصبح إظهار الابتهاج أو السرور بأي حادث ينبغي أن يتجنبه الشبان والأطفال جميعًا. وصار الشيخ لا يجلس إلى غدائه ولا عشائه حتى يذكر ابنه ويبكيه ساعة.','وصارت الأسرة تعبر النيل من حين إلى حين إلى مقر الموتى فتزور الموتى.','من ذلك اليوم تغيرت نفسية الصبي تغيرًا تامًا، فعرف الله حقًّا، وحرص على أن يتقرب إليه بكل ألوان التقرب: بالصدقة والصلاة وتلاوة القرآن.','فكر الصبي في الإحسان إلى أخيه بعد وفاته، فقدر أن أخاه كان مقصرًا في أداء واجباته الدينية، فأخذ على نفسه أن يصلي الخمس مرتين في كل يوم، مرة لنفسه ومرة لأخيه، وأن يصوم شهرين من السنة، شهرًا لنفسه وشهرًا لأخيه، وكتم ذلك عن الناس. كما أخذ يقرأ سورة الإخلاص آلاف المرات.','وعرف الصبي الأرق، وعرف الأحلام المروعة: كانت علة أخيه تتمثل له في كل ليلة، واستمرت الحال أعوامًا حتى بعد أن تقدمت به السن وعمل في الأزهر.','وتعزى إخوته وأخواته ونسوه، لكن اثنين يذكرانه أبدًا: أمه وهذا الصبي.'],
sum:['مات الأخ الشاب بالكوليرا في الحادي والعشرين من أغسطس 1902.','استقر الحزن في الدار وأمسك الشيخ عن لذة الطعام.','تغيرت نفسية الصبي فازداد تقربًا إلى الله.','صلى وصام عن أخيه سرًّا.','بقي أثر الأخ في أحلامه أعوامًا ولم يبق ذاكرًا له إلا أمه وهو.'],
qb:[
Q(1,'في أي سنة وقعت وفاة الأخ الشاب؟',['1902','1892','1912','1922'],0,['صحيح.','بعيدة عن النص.','بعيدة عن النص.','بعيدة عن النص.'],''),
Q(2,'ما أثر وفاة الأخ في الدار؟',['استقر الحزن العميق وتجنب الجميع إظهار الابتهاج','عمّ الفرح','سافرت الأسرة','هجروا الدار'],0,['صحيح.','عكس النص.','لم يذكر.','لم يذكر.'],''),
Q(2,'كيف تغيرت نفسية الصبي بعد وفاة أخيه؟',['عرف الله حقًّا وحرص على التقرب إليه بالصدقة والصلاة وتلاوة القرآن','أهمل دينه','ترك الدار','كره الناس'],0,['صحيح.','عكس النص.','لم يذكر.','لم يذكر.'],''),
Q(3,'كيف فكر الصبي في الإحسان إلى أخيه بعد وفاته؟',['صلى الخمس مرتين وصام شهرين في السنة، شهرًا لنفسه وشهرًا لأخيه','أقام له ضريحًا','ترك الدرس','وزع ماله'],0,['صحيح.','لم يذكر.','لم يذكر.','لم يذكر.'],''),
Q(3,'لماذا كتم الصبي هذا العهد عن أهله؟',['ليجعل العهد بينه وبين الله خاصة','خوفًا من أبيه','خجلًا','نسيانًا'],0,['صحيح: ليجعله عهدًا بينه وبين الله.','لم يذكر.','لم يذكر.','لم يذكر.'],''),
Q(3,'ما معنى «كانت علة أخيه تتمثل له كل ليلة»؟',['كانت صورة مرض أخيه تتراءى له في أحلامه المروعة','كان يعالج مرضه','كان يمرض كل ليلة','كان يزور المقبرة'],0,['صحيح.','لم يكن طبيبًا حينها.','لا.','لا.'],''),
Q(2,'من بقي يذكر الأخ أبدًا بحسب آخر الفصل؟',['أمه وهذا الصبي','أبوه فقط','إخوته جميعًا','أصحابه'],0,['صحيح.','لا.','تعزى إخوته ونسوه.','لا.'],'')]}
);})();


;
/* ===== ar86.js ===== */
(function(){const Q=BQ; const U=SUBJ_AR.units.find(u=>u.id==='a23'); U.lessons.push(
{t:'بشرى صادقة',
long:['قال الشيخ لابنه الصبي آخر النهار في يوم من خريف سنة 1902: في هذه المرة ستذهب إلى القاهرة مع أخيك وتصبح مجاورًا، وأرجو أن أعيش حتى أرى أخاك قاضيًا وأراك من علماء الأزهر.','سمع الصبي هذا الكلام فلم يصدق ولم يكذب، لكنه آثر أن ينتظر تصديق الأيام أو تكذيبها له. وكثيرًا ما قال أبوه مثل هذا الكلام وكثيرًا ما وعده أخوه الأزهري مثل هذا الوعد.','ثم أخبر الصبي يوم أنه مسافر بعد أيام، ففتح الصبي عينيه، وإذا هو يرى نفسه يتأهب للسفر حقًّا، وسمع أكبر إخوته ينهره في لطف حين رآه جالسًا منكس الرأس محزونًا: لا تنكس رأسك هكذا.','كان الصبي حزينًا لفراق أمه، لا لأنه لن يلعب. وكان يتذكر أخاه الذي يرقد هناك من وراء النيل، ويذكر أنه كان سيكون معه تلميذًا في مدرسة الطب.','وفي يوم الجمعة دخل الصبي الأزهر، وسمع خطيبًا شيخًا ضخم الصوت عاليه، فرأى أن الخطبة هي نفسها ما كان يسمع في المدينة، وأن الحديث هو هو والنعت هو هو، وأن الصلاة أقصر من صلاة المدينة.','وعاد الصبي إلى بيته حزينًا، وسأله أخوه عن رأيه في تجويد القرآن ودرس القراءات، فقال الصبي إنه ليس في حاجة إليها، وإنما يريد أن يدرس الفقه والنحو والمنطق والتوحيد.','قال أخوه: حسبك أن تدرس الفقه والنحو في هذه السنة. وفي يوم السبت أيقظ الأخ الصبي مع الفجر، وقال له إنه سيذهب إلى مسجد ليحضر درسًا، ثم بعد ذلك يذهب به إلى الأزهر فيلتمس له شيخًا.','وسأل الصبي عن درس الفقه، فقال أخوه: هو درس الفقه وهو ابن عابدين على الدر. وهو الشيخ. وكان الصبي قد سمع اسم الشيخ ألف مرة ومرة، فقد كان أبوه يذكر هذا الاسم ويفتخر بأنه عرف الشيخ حين كان قاضيًا للإقليم.'],
sum:['وعد الأب ابنه بأن يسافر مع أخيه إلى القاهرة ويصير مجاورًا.','لم يصدق الصبي الوعد حتى أخبره أخوه أنه مسافر.','حزن الصبي لفراق أمه.','دخل الأزهر يوم الجمعة فوجد الخطبة كخطبة المدينة.','أراد أن يدرس الفقه والنحو والمنطق والتوحيد.'],
qb:[
Q(1,'ماذا تمنى الأب لولديه في هذه البشرى؟',['أن يكون أحدهما قاضيًا والآخر من علماء الأزهر','أن يكونا تاجرين','أن يبقيا في القرية','أن يكونا شاعرين'],0,['صحيح.','لم يذكر.','لم يذكر.','لم يذكر.'],''),
Q(2,'لماذا لم يصدق الصبي كلام أبيه ولم يكذبه؟',['لأن أباه وأخاه كثيرًا ما وعداه بمثله فآثر انتظار الأيام','لأنه لا يهتم','لأنه لا يسمع','لأنه مريض'],0,['صحيح.','لم يذكر.','لم يذكر.','لم يذكر.'],''),
Q(2,'ما سبب حزن الصبي عند السفر؟',['فراق أمه','عدم اللعب','ترك الكتّاب','قلة المال'],0,['صحيح.','النص ينفي ذلك.','لم يذكر.','لم يذكر.'],''),
Q(2,'بماذا قارن الصبي خطبة الأزهر؟',['وجدها مثل خطبة المدينة','وجدها أفضل بكثير','لم يسمعها','وجدها أطول'],0,['صحيح.','لم يذكر.','سمعها.','الصلاة كانت أقصر.'],''),
Q(3,'ما العلوم التي أراد الصبي دراستها أولًا؟',['الفقه والنحو والمنطق والتوحيد','القراءات والتجويد','الطب والحساب','الأدب والشعر'],0,['صحيح.','قال إنه ليس في حاجة إليها.','لم يذكر.','لم يذكر.'],''),
Q(3,'بم نصح الأخ الصبي بشأن دراسته في تلك السنة؟',['أن يكتفي بدراسة الفقه والنحو','أن يدرس القراءات','أن يترك الدراسة','أن يعمل'],0,['صحيح.','رفضها الصبي.','لا.','لا.'],''),
Q(3,'لماذا كان الصبي يعرف اسم الشيخ؟',['لأن أباه كان يذكره ويفتخر بأنه عرفه حين كان قاضيًا للإقليم','لأنه رآه من قبل','لأنه كتب عنه','لأنه جاره'],0,['صحيح.','لم يذكر.','لم يذكر.','لم يذكر.'],'')]},
{t:'بين أب وابنته',
long:['هذا الفصل رسالة موجهة من الكاتب إلى ابنته، وهي في التاسعة من عمرها، وهي سن يعجب فيها الأطفال بآبائهم وأمهاتهم ويتخذونهم مثلًا عليا.','يقول لها: أليس الأمر كما أقول؟ أليس أبوك خير الرجال؟ ثم يبين أن أباه حين كان في الثامنة من عمره كان يعيش عيشة أشق، وأن أباه يبذل من الجهد ما يملك ويتكلف من المشقة ما لا يطيق ليجنبها شقاء حياته صبيًّا.','يقول إنه لا يحدثها عن هذا الطور من حياته الآن، لأنه يخشى أن تحزن، وأنه سيحدثها حين تتقدم بها السن وتفهم وتحكم.','ثم يروي أنه رأى ابنته ذات يوم جالسة على حجر أبيها وهو يقص عليها قصة «أوديب ملكًا» فقادته أنتيجون. فلما رأته ابنته أجهشت بالبكاء، وقد فهمت أنه أيضًا لا يبصر ولا يستطيع أن يهتدي وحده، فبكت لأبيك كما بكيت لأوديب.','وفي الثالثة عشرة من عمره أرسل إلى القاهرة ليختلف إلى دروس العلم في الأزهر، وكان نحيفًا شاحب اللون مهمل الزي، تقتحمه العين اقتحامًا في عباءته القذرة، وفي قميصه الذي اتخذ ألوانًا مختلفة من كثرة ما سقط عليه من الطعام، ومن نعليه البائيتين المرقعتين.','ولكن هذا الفتى كان يتبسم، واضح الجبين مبتسم الثغر، يسرع مع قائده إلى الأزهر، ولا يتردد في مشيته. ولم يكن من أترابه من يلهو أو يتبرم.','ويحدث ابنته أن أباه كان ينفق اليوم والأسبوع والشهر والسنة لا يأكل إلا لونًا واحدًا، ولا يشكو ولا يتبرم ولا يتجلد. كان يعيش على خبز الأزهر، ولا يغمسه في العسل الأسود الذي تعرفينه.','وكان يعيش جادًّا مبتسمًا للحياة والدرس محرومًا، لكنه لا يكاد يشعر بالحرمان. حتى إذا انقضت السنة وعاد إلى أبويه سألاه كيف يأكل وكيف يعيش، فأخذ ينظم لهما الأكاذيب كما تعود أن ينظم لك القصص، وكان يدفعه إلى الكذب حب أهله.'],
sum:['الفصل رسالة من الكاتب إلى ابنته في التاسعة.','يبين لها أن أباه كان قاسي العيش في صباه.','بكت الابنة له كما بكى أوديب لعماه.','عاش في الأزهر على الخبز الجاف ولا يشكو.','كان يتبسم للحياة ويكذب على أهله حبًّا لهم.'],
qb:[
Q(1,'إلى من يوجه الكاتب هذا الفصل؟',['إلى ابنته','إلى أخيه','إلى طلابه','إلى أمه'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(1,'كم كان عمر الابنة؟',['تسع سنوات','ثلاث عشرة','ست','خمس عشرة'],0,['صحيح.','هذا عمر الكاتب عند سفره.','لا.','لا.'],''),
Q(2,'لماذا لا يحدثها عن صباه الآن؟',['يخشى أن تحزن وسيحدثها حين تتقدم بها السن وتفهم','لأنه نسي','لأنه مشغول','لأنها لا تسأل'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(2,'لماذا بكت الابنة حين قص عليها قصة «أوديب ملكًا»؟',['فهمت أن أباها لا يبصر ولا يهتدي وحده كأوديب','لخوفها من القصة','لتعبها','لفقدها لعبة'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(2,'كم كان عمر الكاتب حين أرسل إلى الأزهر؟',['ثلاث عشرة سنة','تسع','ثماني عشرة','عشرون'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(3,'كيف كان يعيش الفتى في الأزهر؟',['يأكل خبز الأزهر لونًا واحدًا دون شكوى','يأكل أنواع الطعام','يعمل في التجارة','يسكن قصرًا'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(3,'لماذا كان الفتى ينظم الأكاذيب لأبويه حين عاد؟',['حبًّا لأهله ولئلا يحزنهم','ليخدعهم','ليتفاخر','ليلهو'],0,['صحيح: يدفعه حب الأهل.','لا.','لا.','لا.'],'')]}
);})();


;
/* ===== ar87.js ===== */
(function(){const Q=BQ; SUBJ_AR.units.push({id:'a24',t:'«الأيام» الجزء الثاني',outcomes:['يتتبع طريق الصبي من بيته إلى الأزهر','يصف مكان سكنه وحياته فيه'],lessons:[
{t:'من البيت إلى الأزهر',
long:['أقام الصبي في القاهرة أسبوعين أو أكثر لا يعرف من أمره إلا أنه انتقل من الريف إلى العاصمة ليطيل فيها المقام طالبًا للعلم، يختلف إلى مجالس الدرس في الأزهر، ويقضي يومه في أحد الأطوار الثلاثة التي لا يتخيلها ولا يحققها.','كان يسكن بيتًا يسلك إليه طريقًا غريبة: ينحرف نحو اليمين إذا عاد من الأزهر، فيدخل من باب يفتح أثناء النهار ويغلق في الليل، وتفتح في وسطه فجوة ضيقة بعد أن تصلى العشاء.','إذا تجاوز هذا الباب أحس عن يمينه حرًّا خفيفًا يبلغ صفحة وجهه اليمنى، ودخانًا خفيفًا يداعب خياشيمه، وأحس من شماله صوتًا غريبًا يبلغ سمعه ويثير في نفسه شيئًا من العجب.','كان مصدر الحر والدخان قهوة يملكها بعض تجار الحي، ثم يخرج إلى طريق مكشوفة تنبعث منها روائح غريبة معقدة، تنبعث هادئة بغيضة في أول النهار وحين يقبل الليل، وتنبعث شديدة عنيفة حين يتقدم النهار ويشتد حر الشمس.','وتنبعث من الطريق أصوات مختلفة أشد الاختلاف: أصوات النساء يختصمن، وأصوات الرجال يتنادون، وأصوات الأثقال تحط وتعتل، وصوت السقاء يتغنى ببيع الماء، وصوت الحوذي يزجر حماره أو بغله أو فرسه، وصوت العربة تئز عجلاتها أزًّا.','كان الصبي يمضي بين هذا كله مشرد النفس غافلًا عن كل أمره، حتى إذا بلغ مكانًا من هذه الطريق فتح عن شماله باب يؤدي إلى سلم متوسط ضيق، قد اتخذ درجات من الحجر ولا يتعهد بالنظافة، فتراكم عليه تراب كثيف.','وكان السلم يؤدي إلى الطبقة الأولى التي أقام فيها الصبي أعوامًا طوالًا. ثم يبلغ الصبي بيته، وهو أشبه بالدهليز، قد تجمعت فيه المرافق المادية للبيت، وتنتهي به إلى غرفة أخرى واسعة غير مستقيمة تجمعت فيها المرافق العقلية: غرفة النوم والطعام والقراءة والدرس وغرفة الحديث وغرفة السمر.','وكان مجلس الصبي من هذه الغرفة معروفًا محدودًا: مجلسه عن شماله إذا دخل الغرفة، حصير قد بسط على الأرض قديم، ويجلس بجواره أخوه الشيخ.'],
sum:['أقام الصبي في القاهرة طالبًا للعلم يختلف إلى الأزهر.','طريقه إلى بيته غريبة مليئة بالأصوات والروائح.','سكن في طبقة علوية يصل إليها بسلم ضيق قذر.','للبيت غرفة واسعة تجمعت فيها المرافق العقلية.','له في الغرفة مجلس معروف على حصير قديم.'],
qb:[
Q(1,'لماذا أقام الصبي في القاهرة؟',['ليطيل المقام طالبًا للعلم في الأزهر','للتجارة','للعلاج','للسياحة'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(2,'ما مصدر الحر والدخان عند مدخل الطريق إلى بيته؟',['قهوة يملكها بعض تجار الحي','فرن','مصنع','مطبخ بيته'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(2,'أي الأصوات مما ذكر في الطريق؟',['صوت السقاء وصوت الحوذي وصوت العربة','صوت القطار','صوت المذياع','صوت الجرس'],0,['صحيح.','لم يذكر.','لم يذكر.','لم يذكر.'],''),
Q(2,'ما وصف السلم الذي يؤدي إلى بيته؟',['متوسط ضيق من الحجر عليه تراب كثيف','واسع من الرخام','خشبي جديد','حلزوني نظيف'],0,['صحيح.','عكس النص.','لا.','لا.'],''),
Q(3,'ما حال الصبي أثناء مروره بتلك الطريق؟',['مشرد النفس غافل عن كل أمره','منتبه لكل شيء','يلهو','يغني'],0,['صحيح.','عكس النص.','لا.','لا.'],''),
Q(3,'ما الغرفة التي تجمعت فيها المرافق العقلية للبيت؟',['الغرفة الواسعة غير المستقيمة','الدهليز','السطح','السلم'],0,['صحيح.','الدهليز تجمعت فيه المرافق المادية.','لا.','لا.'],''),
Q(3,'على ماذا كان مجلس الصبي في الغرفة؟',['حصير قديم بسط على الأرض','أريكة','كرسي','سرير'],0,['صحيح.','لا.','لا.','السرير لاحقًا مجلس الفتى الشيخ.'],'')]}
]});})();


;
/* ===== ar88.js ===== */
(function(){const Q=BQ; SUBJ_AR.units.find(u=>u.id==='a24').lessons.push(
{t:'حب الصبي للأزهر',
long:['أحب الصبي من أطوار حياته في القاهرة ثلاثة: طورًا في غرفته، وطورًا في طريقه بين البيت والأزهر، وطورًا في صحن الأزهر. وكان أحبها إليه آخرها وأكثرها أثرًا عنده.','في غرفته كان يشعر بالغربة شعورًا قاسيًا، لأنه لا يعرف ما اشتملت عليه من الأثاث والمتاع، فهو لا يعيش فيها كما كان يعيش في بيته الريفي، وكان يعيش غريبًا عن الناس وعن الأشياء، وضيقًا بالهواء الثقيل الذي لا يجد فيه راحة ولا حياة.','وفي طريقه كان مشردًا مفرق النفس، مضطرب الخطى، ممتلئ القلب بالحيرة المضلة الباهظة التي تفسد على المرء أمره، وكان مصروفًا عن نفسه بما يرتفع حوله من الأصوات.','أما في طوره الثالث فقد كان يجد راحة وطمأنينة واستقرارًا: كان النسيم الذي يترقرق في صحن الأزهر حين تصلى الفجر يتلقى وجهه بالتحية فيملأ قلبه أمنًا وأملًا.','كان يشبه وقع هذا النسيم على جبهته القبلات التي كانت أمه تضعها على جبهته بين حين وحين، فكانت تلك القبلات تنعش قلبه وتشيع في نفسه أمنًا وأملًا وحنانًا.','ولم يكن يعرف من أمر الأزهر شيئًا، وإنما كان يكفيه أن تمس قدميه الحافيتين أرض هذا الصحن، وأن يحس الأزهر من حوله نائمًا يريد أن يستيقظ.','وكان الصبي يشعر شعورًا غامضًا بأن العلم لا بد منه، وأن الناس ينفقون حياتهم كلها ولا يبلغون منه إلا أيسره، وكان يريد أن ينفق حياته كلها وأن يبلغ من هذا العلم الأكثر ما يستطيع.','وكان يسمع من أبيه الشيخ أن العلم بحر لا ساحل له. وأقبل إلى القاهرة وإلى الأزهر يريد أن يلقي نفسه في هذا البحر، وأحب إليه أن يموت غرقًا في العلم.','وكان يسعى مع صاحبه إلى الأزهر حتى يقطع الصحن ويصعد الدرجة اليسيرة التي يبتدئ بها الأزهر نفسه، فيمتلئ قلبه خشوعًا وخضوعًا وإكبارًا.','وكان الأزهر في فجر الصبي هادئًا، ثم تتصاعد فيه أصوات الشيوخ في درس الفجر وفي درس الظهر؛ فأصوات الفجر فاترة حلوة فيها بقية من نوم، وأصوات الظهر قوية عنيفة ممتلئة تصور امتلاء البطون بطعام الأزهريين من الفول والمخلل.'],
sum:['أحب الصبي من أطواره الثلاثة طوره في صحن الأزهر أكثر.','كان يشعر في غرفته بالغربة وفي طريقه بالحيرة والتشرد.','في صحن الأزهر وجد راحة وطمأنينة واستقرارًا.','أراد أن يغرق في بحر العلم.','تختلف أصوات الشيوخ في الفجر عنها في الظهر.'],
qb:[
Q(1,'أي أطوار حياته أحب إلى الصبي؟',['طوره في صحن الأزهر','طوره في غرفته','طوره في الطريق','طوره في البيت الريفي'],0,['صحيح.','كان فيه غربة قاسية.','كان فيه حيرة وتشرد.','لا ينتمي لأطوار القاهرة.'],''),
Q(2,'بم شعر الصبي في غرفته؟',['بغربة قاسية','بالراحة','بالسعادة','بالنعاس'],0,['صحيح.','عكس النص.','عكس النص.','لا.'],''),
Q(2,'كيف كان حال الصبي في طريقه بين البيت والأزهر؟',['مشردًا مفرق النفس مضطرب الخطى','هادئًا مطمئنًا','مسرعًا مبتهجًا','نائمًا'],0,['صحيح.','عكس النص.','لا.','لا.'],''),
Q(2,'بماذا شبّه الكاتب وقع نسيم الفجر على جبهة الصبي؟',['بقبلات أمه على جبهته','بالماء البارد','بالعطر','بالموسيقى'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(3,'ما معنى قول أبيه «العلم بحر لا ساحل له»؟',['أنه لا نهاية لمداه','أنه سهل','أنه خطر','أنه محدود'],0,['صحيح.','عكس المعنى.','لا.','عكس المعنى.'],''),
Q(3,'ماذا أراد الصبي من إقباله على الأزهر؟',['أن يلقي نفسه في بحر العلم','أن يعمل','أن يتزوج','أن يتاجر'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(3,'بم تختلف أصوات الشيوخ في الفجر عنها في الظهر؟',['الفجر فاترة حلوة فيها بقية نوم، والظهر قوية عنيفة','الفجر قوية والظهر فاترة','لا اختلاف','الفجر صاخبة'],0,['صحيح.','عكس النص.','النص يبين الاختلاف.','لا.'],'')]}
);})();


;
/* ===== ar89.js ===== */
(function(){const Q=BQ; SUBJ_AR.units.find(u=>u.id==='a24').lessons.push(
{t:'الصبي في دروس الأزهر',
long:['كان الصبي يمضي مع صاحبه إلى درس في أصول الفقه، يلقيه الشيخ راضي، وكتابه «التحرير» للكمال بن الهمام. وكان الصبي يسمع هذه الألفاظ كلها فيمتلئ قلبه رهبة ورغبة ومهابة وإجلالًا، ويتساءل عن معنى هذين الاسمين العظيمين.','وكان يسمع أخاه ورفاقه يطالعون الدرس قبل حضوره فيقرءون كلامًا غريبًا ولكنه حلو الموقع في النفس، فيحترق شوقًا إلى أن يتقدم به السن أعوامًا ليفهم ويجادل كما يجادل الشبان البارعون.','سمع جملة «والحق هدم الهدم» فأرقته ليلة من لياليه، وجعلت تدور في رأسه كما يدور هذيان الحمى في رأس المريض، حتى أقبل عليه ذات يوم أحد رفاقه فأفهمه معناها فتحدث معه وجادل فيه.','وكان الصبي يجلس إلى جانب عمود، ويسمع الشيخ يلقي دروسه في وضوح وجلاء، ولا ينكر إلا تلك الأسماء التي كانت تساقط على الطلبة يتبع بعضها بعضًا، تسبقها كلمة «حدثنا» وتفصل بينها كلمة «عن». وهذه هي «العنعنة» وكان يتمنى أن تنقطع حتى يصل الشيخ إلى الحديث.','وكان يرى الشيوخ الآخرين في الأروقة يلقون دروسهم، وتنتهي دروسهم بعبارة «والله أعلم». وكان ينتظر درس الفقه عند شيخ آخر هو الشيخ بخيت، وكان الشيخ بخيت يحب الإطالة في الدرس ولا يقطعه حتى يرتفع الضحى.','ثم يعود إليه صاحبه فيأخذ بيده في غير كلام، ويمضي به حتى يردّه إلى غرفته، فيلقيه على حصير بال عتيق، ومن ذلك الوقت يتهيأ الصبي لاستقبال حظه من العذاب.'],
sum:['تردد الصبي على دروس أصول الفقه والحديث والفقه.','أثارت عبارات الدرس فضوله وإجلاله للعلم.','العنعنة هي تتابع الأسماء بكلمتي حدثنا وعن في سند الحديث.','بعد الدرس يعيده صاحبه إلى غرفته فيعود إلى عذابه.'],
qb:[
Q(1,'ما العلم الذي كان درسه الشيخ راضي؟',['أصول الفقه','النحو','التفسير','المنطق'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(2,'ما أثر الألفاظ العلمية الغريبة في الصبي؟',['امتلأ قلبه رهبة ورغبة ومهابة وإجلالًا','أحس بالملل','نام','غضب'],0,['صحيح.','عكس النص.','لا.','لا.'],''),
Q(2,'كيف أثرت جملة «والحق هدم الهدم» في الصبي؟',['أرقته ليلة وظلت تدور في رأسه حتى فهم معناها','أضحكته','لم ينتبه إليها','حفظها ونسيها'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(2,'ما «العنعنة» كما أنكرها الصبي؟',['تتابع الأسماء في سند الحديث بكلمتي «حدثنا» و«عن»','تفسير القرآن','علم النحو','كتاب في المنطق'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(3,'لماذا لم يفهم الصبي معنى الأسماء في العنعنة؟',['لأنها سلسلة طويلة لا يفهم الغاية منها وكان يتمنى انتهاءها ليبلغ الحديث','لأنها بالإنجليزية','لأنه نائم','لأنه لا يسمع'],0,['صحيح.','لا.','لا.','سمعها بوضوح.'],''),
Q(3,'ما العبارة التي ينتهي بها الشيوخ دروسهم؟',['والله أعلم','والسلام عليكم','تم الدرس','إلى اللقاء'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(3,'إلى أين يعود الصبي بعد انتهاء الدرس؟',['إلى غرفته على حصير عتيق ليستقبل حظه من العذاب','إلى القرية','إلى الكتّاب','إلى المسجد'],0,['صحيح.','لا.','لا.','لا.'],'')]},
{t:'وحدة الصبي في غرفته',
long:['كانت الوحدة المتصلة مصدر عذاب الصبي، فقد كان يستقر في مجلسه من الغرفة قبيل العصر بقليل، ثم ينصرف أخوه فيذهب إلى غرفة أخرى من غرفات «الربع» عند أحد أصحابه.','لم يكن مجلس الجماعة يستقر في غرفة بعينها، وإنما هو عند أحدهم إذا أصبحوا، وعند ثان منهم إذا أمسوا، وعند ثالث منهم إذا تقدم الليل.','كان أخوه يتركه في غرفته بعد درس الظهر ويذهب إلى حيث يلقى أصحابه في إحدى الغرفات، فينفقون وقتًا طويلًا أو قصيرًا في شيء من الراحة والدعابة والتندر بالشيوخ والطلاب، وكانت أصواتهم ترتفع وضحكاتهم تدوي فتبلغ الصبي وهو جاثم في مكانه، فيتبسم لها شفقة ويحزن لها قلبه، لأنه لا يستطيع أن يشارك فيها إلا بابتسامة ضيقة.','وكان الصبي يعلم أن القوم سيجتمعون حول شاي العصر، فيتأنفون حول هذا الشاي حديثًا هادئًا منتظمًا، يستعيدون فيه ما يرون أنه ما تعلموا من درس الظهر مجادلين متناظرين، ثم يعيدون درس المساء الذي يلقيه الأستاذ الإمام الشيخ محمد عبده في بعض أيام الأسبوع في كتاب دلائل الإعجاز، وفي بعضها في تفسير القرآن الكريم.','وسيتحدثون عن هذا الدرس وعن رأي الشيوخ فيه، وعما كانوا يحفظون من أجوبة لبعض السائلين، فيفهمهم ويُضحك منهم زملاؤهم الطلاب.'],
sum:['الوحدة هي مصدر عذاب الصبي في غرفته.','يترك أخوه الصبي ليجتمع بأصحابه في غرف الربع.','يسمع الصبي ضحكاتهم دون أن يشارك.','يعلم أنهم يتحدثون عن درس الإمام محمد عبده في دلائل الإعجاز والتفسير.'],
qb:[
Q(1,'ما مصدر عذاب الصبي في غرفته؟',['الوحدة المتصلة','الجوع','الحر','الدرس'],0,['صحيح.','لم يذكر.','لم يذكر.','لم يذكر.'],''),
Q(2,'أين يذهب أخوه حين يتركه؟',['إلى غرفة من غرفات الربع عند أحد أصحابه','إلى الأزهر','إلى القرية','إلى المقهى'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(2,'بم يشعر الصبي حين تبلغه ضحكات الجماعة؟',['يتبسم شفقة ويحزن قلبه لأنه لا يشاركهم','يغضب منهم','يضحك معهم','ينام'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(2,'ما الكتاب الذي يدرس فيه الأستاذ الإمام الشيخ محمد عبده بعض الأيام؟',['دلائل الإعجاز','الألفية','التحرير','ابن عابدين'],0,['صحيح.','لا.','هو كتاب أصول فقه عند الشيخ راضي.','هو كتاب فقه.'],''),
Q(3,'ماذا يفعل القوم حول شاي العصر؟',['يستعيدون ما تعلموه من دروس الظهر مجادلين متناظرين','يلعبون','ينامون','يسافرون'],0,['صحيح.','لا.','لا.','لا.'],'')]}
);})();


;
/* ===== ar90.js ===== */
(function(){const Q=BQ; const L=SUBJ_AR.units.find(u=>u.id==='a24').lessons;
const ch3=L.find(l=>l.t==='وحدة الصبي في غرفته');
ch3.long.push('وكان الصبي محبًّا لهذا كله مشوقًا إليه، وربما أحس في دخيلة نفسه الحاجة إلى كوب من الشاي تدور أكواب منه هناك، فقد كلف هو أيضًا بالشاي وشعر بالحاجة إلى أن يشربه صباحًا ومساءً. لكنه حُرم منه هذا كله، فهؤلاء القوم يتندرون ويتناظرون ويدرسون ويشربون الشاي غير بعيد، وهو لا يستطيع أن يشارك في شيء، ولا يستطيع أن يطلب إلى أخيه الإذن بأن يحضر مجلس هؤلاء الشبان.','وكان أبغض شيء إليه أن يطلب إلى أحد شيئًا، ولو طلب لما ردّه أخوه، لكنه مؤثر لنفسه أن يملك على كل حال أمره ويكتم حاجة عقله إلى العلم وحاجة أذنه إلى الحديث وحاجة جسمه إلى الشاي، ويظل قابعًا في مجلسه مطرقًا مغرقًا في تفكيره.','وكان يحن إلى قريته، فيتذكر حين كان يعود من الكتّاب وقد أرضى حاجته إلى اللعب فيبلغ بكسرة من الخبز المجفف يمازح بها إخوته، ثم يمضي إلى حانوت الشيخ محمد عبد الواحد وأخيه الحاج محمود، فيجلس يستمع إلى أحاديث الريف الساذجة.','فإذا غربت الشمس لم يكن الصبي يشعر بالوحدة ولا بألم الجوع ولا بألم الحرمان، وكان يتذكر صوت المؤذن في جامع بيبرس الذي كان صوتًا منكرًا لكنه كان يذكّر الصبي بصوت المؤذن في بلده، وكم أحب أن يشارك في الأذان لكنه لا يعرف طريق المئذنة.','وكان السكون يطول عليه فيجهده، وربما أخذته إغفاءة، وكان إذا سمع من أمه أن نوم العصر بغيض يتحاشاه، فإذا غلبه فزع مذعورًا حين يسمع أخاه يقول «مولانا أنائم أنت؟».','وكان عشاؤه لذيذًا حقًّا، من الجبن الرومي والحلاوة الطحينية، ثم يودّعه أخوه ويذهب إلى درس الإمام. فإذا فرغ الصبي من طعامه عاد إلى سكونه، وأخذ النهار ينقضي إلى مغربه، فيعرف أن الليل قد أقبل، ويتمنى لو كان معه من يضيء المصباح.','وكانت الغرفة قديمة من غرفات الأوقاف، كثرت في جدرانها الشقوق وعمرتها الحشرات وصغار الحيوان، فكانت تفزعه أصواتها وحركاتها، وكان يخاف من أمرها ولا يجرؤ على أن يذكره لأحد.','فإذا أقبل أخوه أضاء المصباح وتبددت الأصوات، ثم ينام الصبي بعد أن ينصرف أخوه ويغلق الباب.');
ch3.sum.push('كان الصبي يتشوق للشاي والعلم لكنه يكتم حاجته ولا يطلب من أخيه.','كان يحن إلى قريته وصوت المؤذن.','كانت غرفته قديمة مليئة بالشقوق والحشرات فيخاف أصواتها في الليل.');
ch3.qb.push(
Q(2,'لماذا لم يطلب الصبي من أخيه أن يحضر مجلس الشبان؟',['لأن أبغض شيء إليه أن يطلب إلى أحد شيئًا ويؤثر أن يملك أمره','لأن أخاه منعه','لأنه لا يحب الشاي','لأنه لا يعرف الطريق'],0,['صحيح: كتم حاجته واحتمل وحدته.','النص يقول إن أخاه لم يكن ليرده.','النص يقول إنه كُلف بالشاي.','المشكلة لم تكن في الطريق.'],''),
Q(2,'ما أثر صوت المؤذن في جامع بيبرس في الصبي؟',['ذكّره بصوت مؤذن بلده رغم نكارته','أزعجه ففرّ منه','أنامه','لم يسمعه'],0,['صحيح.','هو لم يفر منه بل شارك بقلبه.','لا.','سمعه فعلًا.'],''),
Q(2,'ما سبب خوف الصبي ليلًا في غرفته؟',['الأصوات والحركات الصادرة عن الحشرات وصغار الحيوان في الشقوق','اللصوص','ضوء المصباح','أخوه'],0,['صحيح.','لم يذكر.','المصباح كان يطرد الأصوات.','أخوه كان يطمئنه.'],''),
Q(3,'ماذا كان عشاء الصبي؟',['جبن رومي أو حلاوة طحينية','لحم','خضار','فول'],0,['صحيح.','لم يذكر.','لم يذكر.','لم يذكر في عشائه.'],''));
})();


;
/* ===== ar91.js ===== */
(function(){const Q=BQ; const L=SUBJ_AR.units.find(u=>u.id==='a24').lessons;
const ch3=L.find(l=>l.t==='وحدة الصبي في غرفته');
ch3.long.push('وكان أخوه يعود بعد ساعتين أو بعد ساعات، وقد طعم وشرب الشاي وناظر أصحابه وأعدّ معهم ما شاء الله أن يُعدّ من درس الغد، فيدير المفتاح في الباب ثم يضيء المصباح، والصبي يظن أنه مغرق في نوم هادئ لذيذ، وإنما ينتظر جزعًا عودة أخيه.','فإذا استلقى أخوه على فراشه بعد أن أطفأ مصباحه وأخذ تنفسه المضطرب أو المنتظم يدل على أنه نام، أخذ الصبي يحس الأمن والدعة، ويدير في نفسه خواطر الآمن الوادع وتفكير الهادئ المطمئن.');
ch3.qb.push(
Q(2,'ما الأثر الذي تركته الوحدة في الصبي رغم رغبته في مجالسة الجماعة؟',['حزن وضيق وخوف وشعور بالحرمان','سعادة','نشاط','استغراق في النوم'],0,['صحيح: كان يتألم من الغربة والسكون.','عكس النص.','النص يصف سكونًا لا نشاطًا.','كان ينام مفزعًا لا هانئًا.'],''),
Q(2,'ما شعور الصبي عندما يستلقي أخوه على فراشه وينام؟',['الأمن والدعة','الحزن','الغضب','الخوف'],0,['صحيح: ينتهي خوفه بوجود أخيه.','عكس النص.','لا.','الخوف كان في غياب أخيه.'],'')); 
L.push({t:'الحاج علي وشباب الأزهر',
long:['كان الصبي يوقظه فزعٌ كل يوم في أول الثلث الأخير من الليل: صوتان غريبان يردانه فجأة إلى يقظة فزعة. أحدهما صوت عصا غليظة تضرب الأرض ضربًا عنيفًا، والآخر صوت إنساني متهدج مضطرب لا هو بالغليظ ولا هو بالنحيف، يذكر الله ويسبح بحمده، ويمد في ذكره وتسبيحه مدًّا طويلًا غريبًا.','وكان الصبي يراع لهذين الصوتين ولا يعرف لهما مصدرًا، ولا يجرؤ على أن يسأل أخاه أو غيره عنهما. وكان أخوه إذا سمعهما هبّ عجلًا عنيفًا ليدرك درس الأصول والحديث في الأزهر، فيهبطان السلم يجدّان في طريقهما.','وفي فجر الجمعة لم يهبّ أخوه عجلًا عنيفًا كعادته، فلم يكن الشيخ الفتى ولا الصبي في حاجة إلى أن يقطع نومهما الصوتان. وكان الصبي يعجب لهذين الصوتين اللذين يسكنان حين يسكن الليل وينام الناس، ويرقّان ويلطفان حين ينشط النهار.','ثم سمع الصبي صوتًا يقرع الباب وعصا تقرع الأرض، وصاحبه يصيح ساخطًا على النائمين: هلمّ يا هؤلاء، أفيقوا إلى متى تنامون! فعرف الصبي أن صاحب العصا وصاحب الصوت رجل واحد.','وعرف الصبي هذا الرجل: هو عمّ الحاج علي. كان رجلًا شيخًا جاوز السبعين لكنه احتفظ بقوته: ماهر ظريف لبق، معتدل القامة، متين البنية، لا يحسن أن يخافت صوته وإنما هو صائح دائمًا.','وكان قد ولد في الإسكندرية وشبّ فيها، وكان تاجرًا يتجر في الأرز، ولذلك سمي «الحاج علي الرزاز»، فلما تقدمت به السن أعرض عن التجارة. وكان له بيت في القاهرة يغل عليه شيئًا من مال، فاتخذ لنفسه غرفة في هذا الربع.','وكان يتلطف إلى الشبان من طلاب العلم فيضحكهم ويراوقهم، فتتصل بينهم مودة حلوة نقية، وكانت له يد في قلوبهم. فإذا كان يوم الجمعة لم يتركهم، فيوقظ صاحبهم ويدبر طعامهم ولهوهم البريء، فيقترح عليهم طعام الإفطار ويشرف على إعداده، ثم يصحبهم إلى صلاة الجمعة.','وكان يتكلف التقوى والورع، يظهر ذلك في الغزوة التي يجددها في الثلث الأخير من كل ليلة، فيخرج صائحًا بذكر الله والتسبيح بحمده ضاربًا الأرض بعصاه حتى يبلغ مسجد سيدنا الحسين.'],
sum:['صوتان غريبان يوقظان الصبي في آخر الليل: عصا تضرب الأرض وصوت يذكر الله.','صاحبهما الحاج علي، شيخ جاوز السبعين، تاجر أرز سابق من الإسكندرية.','كان يحب شباب الأزهر ويدبر لهم طعام الجمعة ولهوهم.'],
qb:[
Q(1,'ما الصوتان اللذان كانا يوقظان الصبي في آخر الليل؟',['صوت عصا تضرب الأرض وصوت إنساني يذكر الله ويسبح','صوت المؤذن وصوت الأجراس','صوت المطر والرعد','صوت الشيخ راضي وأخيه'],0,['صحيح.','المؤذن يؤذن للفجر لاحقًا.','لم يذكر.','لم يذكر.'],''),
Q(2,'لماذا لم يسأل الصبي عن الصوتين؟',['لأنه لا يجرؤ أن يسأل أخاه أو غيره','لأنه عرفهما','لأنه لم يسمعهما','لأنه نائم'],0,['صحيح.','لم يعرف مصدرهما.','سمعهما فأفزعاه.','أيقظاه.'],''),
Q(2,'من صاحب الصوتين؟',['الحاج علي','الشيخ راضي','الإمام محمد عبده','الشيخ بخيت'],0,['صحيح.','شيخ يدرس أصول الفقه.','يلقي درسًا في الأزهر.','يدرس الفقه.'],''),
Q(2,'كم كان عمر الحاج علي تقريبًا؟',['جاوز السبعين','ثلاثين','خمسين','عشرين'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(3,'ولماذا لقب بـ«الرزاز»؟',['لأنه كان يتجر في الأرز','لأنه يصنع الأرز','لأنه يطبخه','لأنه من قرية اسمها الرز'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(3,'أين وُلد الحاج علي وشبّ؟',['الإسكندرية','القاهرة','طنطا','أسيوط'],0,['صحيح.','سكن القاهرة بعد ذلك.','لا.','لا.'],''),
Q(3,'ماذا كان يفعل بشباب الأزهر يوم الجمعة؟',['يدبر طعامهم ولهوهم البريء ويصحبهم إلى صلاة الجمعة','يترك لهم الدرس','يعلّمهم التجارة','يمنعهم من الخروج'],0,['صحيح.','لا.','لا.','عكس النص.'],'')]});
})();


;
/* ===== ar92.js ===== */
(function(){const Q=BQ; const L=SUBJ_AR.units.find(u=>u.id==='a24').lessons;
const c=L.find(l=>l.t==='الحاج علي وشباب الأزهر');
c.long.push('وإذا فرغ من صلاة الفجر عاد إلى غرفته فيستريح. فإذا حانت أوقات الصلوات في غرفته وقد فتح بابها جهر بالقراءة والتكبير ليسمعه أهل الربع جميعًا. وكان إذا خلا إلى أصحابه الشباب أسرعهم خاطرًا وأظرفهم نكتة وأطولهم لسانًا، لا يتحفظ في لفظ ولا يتحرج من كلمة نابية.','وكان الشباب يحبونه أشد الحب، لأنه كان يخرجهم من جد العلم والدرس ويفتح لهم بابًا من اللهو يخلون فيه إلى أنفسهم. وكانوا يضحكون من ألفاظه حتى تكاد تنقد جنوبهم من الضحك، ولا يبيحون لأنفسهم أن يدنوا منه أو يسمعوا إليه ما لا يليق.','وكان الصبي يسمع هذا كله فيفهم ويحفظ ويعجب، ويسأل نفسه كيف يجتمع طلب العلم والجد مع هذا التهالك على الهزل والتساقط على السخف، وكان يعاهد نفسه أنه إن شبّ وبلغ طور هؤلاء الطلاب الذين يكبرهم فلن يسير سيرتهم.','وكان يوم الجمعة يوم البطون في حياة هؤلاء الطلاب وصديقهم الشيخ، فكانوا إذا أصبحوا اجتمعوا إلى إفطار غزير دسم صاحبه: قوامه الفول والبيض ثم الشاي. وكانوا يذكرون الفطائر الجافة التي كانت أمهاتهم تزودهم بها وتبذل جهدها فيها، ويذكرون حنانهن عليهم.','وكان الشيخ وأصدقاؤه الطلاب يدبرون عشاءهم في أثناء الدورة الثانية والثالثة من الشاي، فيشترون اللحم والبطاطس والطماطم والبصل والقرع والحمص بما يجمعونه من نقد، وكان الشيخ يشرف على ذلك كله ويقسم الطعام بينهم بالعدل.','وكان الشيخ يغفل عن نفسه فلا يتحفظ، ويضحك الجماعة ولا يؤذيهم، فيما ينبغي لهم من الحياء.','وأنفق هؤلاء الشباب أعوامًا طويلة مع هذا الشيخ، وشبّ الصبي في هذه الحياة الضاحكة بفضل الشيخ علي، على الرغم من أنه كان يعترض طريقها من أسباب الألم والأسى.','ثم تفرقت الجماعة، وذهب كل من هؤلاء الشباب لوجهه، وتركوا الربع واستقروا في أطراف متباعدة من المدينة، وقلت زيارتهم للشيخ ثم انقطعت، ثم تناساه الجميع.','وفي ذات يوم حمل أفراد هذه الجماعة نعي الشيخ، فحزنت قلوبهم ولم يبلغ الحزن عيونهم. وأخبر المخبر الصادق أن آخر كلمة نطق بها الشيخ وهو يحتضر إنما كانت دعاءه لأخي الصبي.','فرحم الله عمي الحاج علي! لقد كان ظله على الصبي ثقيلًا وإن ذكره ليملأ قلبه بعد ذلك رحمة وحنانًا.');
c.long=c.long.filter(x=>!x.startsWith('وكان الشيخ يغفل'));
c.sum.push('كان الحاج علي خفيف الظل فكهًا يدبر طعام الجمعة للشباب.','تفرق الشباب بعد سنوات، ثم جاء نعيه فحزنوا.','كان آخر ما نطق به دعاءه لأخي الصبي.');
c.qb.push(
Q(2,'ما موقف الصبي من لهو الحاج علي وأصحابه وسخفهم؟',['تعجب كيف يجتمع طلب العلم مع الهزل وعاهد نفسه ألا يسير سيرتهم','شاركهم فيه','أعجب به دون تحفظ','لم يسمعه'],0,['صحيح.','لم يكن يشاركهم.','تحفظ عليه ولم يطمئن إليه.','سمعه وحفظه.'],''),
Q(2,'لماذا أحب الشباب الحاج علي؟',['لأنه يخرجهم من جد الدرس إلى لهو وضحك','لأنه يدرّسهم','لأنه غني','لأنه حاد الطبع'],0,['صحيح.','لم يكن مدرسًا لهم.','لم يُذكر ذلك سببًا لحبهم.','عكس النص.'],''),
Q(3,'ماذا كان يوم الجمعة عند الشباب؟',['يوم البطون: إفطار غزير وعشاء يدبرونه بأنفسهم','يوم سفر','يوم صيام','يوم امتحان'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(3,'ماذا كان آخر ما نطق به الحاج علي وهو يحتضر؟',['دعاء لأخي الصبي','وصية بماله','طلب لأصحابه','ذكر الإسكندرية'],0,['صحيح.','لم يذكر.','لم يذكر.','لم يذكر.'],''),
Q(3,'كيف كان وقع نعي الشيخ على الجماعة؟',['حزنت قلوبهم ولم يبلغ الحزن عيونهم','بكوا بكاءً شديدًا','لم يهتموا','فرحوا'],0,['صحيح.','عكس النص.','النص يذكر حزن القلوب.','لا.'],''));
})();


;
/* ===== ar93.js ===== */
(function(){const Q=BQ; const L=SUBJ_AR.units.find(u=>u.id==='a24').lessons;
const c4=L.find(l=>l.t==='الحاج علي وشباب الأزهر');
c4.qb.push(
Q(3,'ما التناقض الواضح في شخصية الحاج علي؟',['يتكلف التقوى والورع بينما يلهو ويتفكه ويطلق ألفاظًا نابية','يحب العلم ويكره الناس','غني وبخيل','شاب وعجوز'],0,['صحيح: جمع بين مظهر الورع وسخف الهزل.','لم يذكر ذلك.','لم يذكر ذلك.','لا تناقض في ذلك.'],''),
Q(3,'ماذا يفهم من «كانت نار هذا الفحم البلدي بطيئة طويلة البال، فكان ذلك يطيل لذة قوم ويمد ألم آخرين»؟',['أن طول انتظار الطعام يلذّ للمنتظرين ويؤلم الجائعين الصابرين','أن الفحم ينفد سريعًا','أن الطعام احترق','أن الجميع سعداء'],0,['صحيح: تأخر نضج الطعام أثر في الناس بحسب أحوالهم.','العبارة تصف البطء لا النفاد.','لا يذكر النص احتراقه.','النص يذكر ألم آخرين.'],''));
L.push({t:'الإمام محمد عبده والأزهر',
long:['وفي غرفة أخرى من غرفات هذا الربع، تقوم غير بعيد عن شمالك إذا صعدت السلم، كانت مصدر فكاهة ودعابة ولهو لهؤلاء الشباب أيضًا. كان يسكنها شاب لعله كان أكبر من هؤلاء الطلاب شيئًا، وقد كان أقدم منهم عهدًا بالأزهر، ولكنه كان من جيلهم ومن طبقتهم على كل حال.','وكان نحيف الصوت يكفي أن تسمعه لتضحك من صوته. وكان ضيق العقل لم يأذن الله له أن يستقر في رأسه ألوان العلم، لأن عقله كان محدودًا محصورًا. ومع ذلك كان واسع الثقة بنفسه، بعيد الطمع، لا يتكلف في غير ثقة أن يعيش مع أصحابه الذين يشاركهم في أكثر ما يختلفون إليه من الدروس.','كان يشهد معهم درس الفقه ودرس البلاغة ودرس الأستاذ الإمام، ولم يكن يخف لدرس الأصول. وكان هؤلاء الشباب يضيقون بكتب الأزهر ضيقًا شديدًا، يتأثرون في ذلك برأي أستاذهم الإمام في كتب الأزهر ومناهجه.','وكانوا يسمعون من الأستاذ الإمام حين يشهدون درسه أو حين يزورونه في داره أسماء كتب قيمة في النحو والبلاغة والتوحيد والأدب أيضًا. وكانت هذه الكتب القيمة بغيضة إلى شيوخ الأزهر لأنهم لم يألفوها، وربما اشتد بغضهم لهذه الكتب لأن الأستاذ الإمام قد دل عليها ونوّه بها.','وكان هؤلاء الطلاب لا يكادون يسمعون اسم كتاب من هذه الكتب حتى يسرعوا إلى شرائه إن وسعهم ذلك، وربما كلفوا أنفسهم في هذا الشراء جهدًا ثقيلًا وحرمانًا شديدًا. فإن أعياهم ذلك استعاروه من مكتبة الأزهر، ثم أقبلوا عليه ينظرون فيه، ثم اتفقوا على أن يقرءوه جماعة ويتعاونوا على فهمه.','وكان يدفعهم إلى ذلك حبهم الصادق للأستاذ الإمام ورغبتهم الصادقة في العلم والاطلاع، وربما دفعهم إلى ذلك مع هذه العاطفة شيء من غرور الشباب، فقد كانوا يفخرون بتلمذتهم للأستاذ الإمام وللشيخ بخيت وللشيخ أبي خطوة وللشيخ راضي، ويملأون أفواههم بأنهم تلاميذ هؤلاء الأئمة.','وقد وصلوا بهذا كله إلى شيء ظاهر من الامتياز بين زملائهم، حتى عُرفوا في الأزهر كله بأنهم أنجب طلاب الأزهر وأخلقهم بالمستقبل السعيد. فكان من المعقول أن يسعى إليهم الأوساط من زملائهم يلتمسون التفوق في الاتصال بهم.','وكان غرور الشباب يحبب إلى هذه الجماعة هذا النوع من الامتياز، ويهون عليها قبول هؤلاء الطفيليين من ضعاف الطلاب وأوساطهم، ثم يتيح لهم بعد ذلك حين يخلون إلى أنفسهم أن يضحكوا من جهالاتهم وسخافاتهم.','وكان الشاب الذي يسكن تلك الغرفة، وقد اتصل بهم ثم أصبح واحدًا منهم، يشاركهم في الدرس والشاي والزيارات، لكن الله لم يفتح عليه قط بأن يشاركهم في العلم والفهم. وكان أوسع منهم يدًا وأكثر منهم مالًا، فيقدم إليهم من المال ما يريدون رفيقًا بهم، وكانوا يحمدونه ولا يخلصون له.','وكان يطالع معهم كتابًا في النحو، وأكثر ما تعرض الشواهد في كتب النحو من بحر العروض، وهو لا يعرف الشعر ولا الوزن، فيتخبط حين يعرض عليه البيت، وكان البيت يكون من «الطويل» وقد يكون من «الوافر» وقد يكون من أي بحر، ولكنه كان «بسيطًا» دائمًا في نظره.','فكانوا يضحكون منه، ويتخذون من ذلك مادة للضحك والفكاهة، ولا يغضب هو بل يلقاهم بابتسامة راضية لا تعرف الغضب ولا الغيظ.'],
sum:['كان الأستاذ الإمام محمد عبده أستاذًا محبوبًا عند جماعة من الشباب.','كان هؤلاء الشباب يضيقون بكتب الأزهر ومناهجه.','كانوا يقرءون الكتب القيمة جماعة ويتعاونون على فهمها.','اتصل بهم شاب ضعيف العلم فصار موضع فكاهتهم، وكان يتقبل ذلك راضيًا.'],
qb:[
Q(1,'من الأستاذ الذي أحبه الشباب حبًّا صادقًا؟',['الإمام محمد عبده','الحاج علي','الشيخ راضي وحده','أخو الصبي'],0,['صحيح.','هو صديق الشباب لا أستاذهم.','هو شيخ يحبونه لكن النص يخص الإمام.','لا.'],''),
Q(2,'ما رأي هؤلاء الشباب في كتب الأزهر؟',['كانوا يضيقون بها ضيقًا شديدًا متأثرين برأي الإمام','كانوا يحبونها','لا يقرءونها أبدًا','يكتفون بها وحدها'],0,['صحيح.','عكس النص.','قرأوا ما دلّ عليه الإمام لا غيره.','عكس النص.'],''),
Q(2,'كيف كان الشباب يحصلون على الكتب القيمة التي ينوه بها الإمام؟',['يشترونها وإن كلفهم حرمانًا شديدًا أو يستعيرونها من مكتبة الأزهر','يسرقونها','ينسخونها من الأستاذ','يشترونها بيسر'],0,['صحيح.','لا يذكر النص ذلك.','لا.','قال النص إنهم كلفوا أنفسهم جهدًا.'],''),
Q(2,'ما موقف الأزهريين من الكتب التي دل عليها الإمام؟',['بغيضة إلى شيوخ الأزهر لأنهم لم يألفوها','أحبوها','طبعوها','قرءوها في دروسهم'],0,['صحيح.','عكس النص.','لا.','لا تُقرأ في الأزهر.'],''),
Q(3,'ما الذي دفع الشباب إلى هذا الشغف بالكتب؟',['حبهم للإمام ورغبتهم في العلم وشيء من غرور الشباب','الإجبار','المال','الشهرة وحدها'],0,['صحيح.','لم يجبرهم أحد.','لم يكن غرضهم المال.','الشهرة جزء لكنها ليست السبب الوحيد.'],''),
Q(3,'ما الذي كان يميّز هذه الجماعة بين طلاب الأزهر؟',['أنهم أنجب الطلاب وأخلقهم بالمستقبل السعيد','أنهم أكبرهم سنًّا','أنهم أغناهم','أنهم أقلهم دروسًا'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(3,'لماذا كان الشاب الجديد موضع فكاهتهم؟',['لأنه ضعيف الفهم لا يعرف الشعر ولا الوزن ويرى كل بيت من البسيط','لأنه فقير','لأنه كثير الغضب','لأنه أصغرهم'],0,['صحيح.','كان أكثر منهم مالًا.','كان يتلقى ذلك بابتسامة راضية.','كان أكبر منهم سنًّا.'],'')]});
})();


;
/* ===== ar94.js ===== */
(function(){const Q=BQ; const L=SUBJ_AR.units.find(u=>u.id==='a24').lessons;
const c5=L.find(l=>l.t==='الإمام محمد عبده والأزهر');
c5.long.push('وإذا هذا الرجل يظل محسوبًا على الأزهر طالبًا فيه مشاركًا لأصحابه في الناحية الاجتماعية من حياتهم. وقد ارتقت حياتهم بعض الشيء، رقّاها ذكاؤهم وجدهم وتفوقهم ورضا الأستاذ الإمام عنهم، فإذا هم يتصلون بفلان وفلان من أبناء الأسر الغنية الثرية الذين كانوا يطلبون العلم في الأزهر إذ ذاك.','وصاحبنا معهم يزور ويزار، وترتقي حياته الاجتماعية كما ارتقت حياة أصحابه، لكن أصحابه لا يحسون هذا الارتقاء ولا يكادون يشعرون به، أما صاحبنا فهو الذي يراه المجد كل المجد، ويستمد منه الغبطة والغرور، ويستغله بعض منافعه المادية أحيانًا، ويتحدث به دائمًا إلى من أراد أن يسمع له ومن لم يرد.','وتمضي الأيام ويتفرق هؤلاء الطلاب، وقد أخذ كل واحد منهم طريقه في الحياة. ولكن هذا الرجل لا ينساهم ولا يسمح لهم أن ينسوه. وقد عجز عن تتبعهم في العلم فليتتبعهم في غيره مما تمتلئ به الحياة، يزورهم وإن لم يزوروه، ويلقاهم في زيارتهم عند فلان أو فلان من أصحاب المنزلة والثراء.','وقد خرج الأستاذ الإمام من الأزهر في تلك المحنة السياسية المعروفة، وإذا صاحبنا متصل بالأستاذ وشيعته. ثم اضطرب الأزهر، ودخلت السياسة في ذلك الاضطراب، وإذا صاحبنا يتصل بالمضربين مشاركًا لهم في الإضراب. ثم ينقطع بالأزهر وأصحابه عنه، ويقيم في غرفته تلك في الربع وقد خسر الناس جميعًا ولم يخسره أحد، يقتات حياته الخاملة وحيدًا يائسًا محتملًا خموله على مضض مكتسبًا عيشه في مشقة.','ثم ينبئ ذات يوم بأنه قد مات. أمات من علة؟ أمات من حسرة؟ أم مات من الحرمان؟ ولكن أصدقاءه يسمعون النعي فلا يأخذهم حزن، وإنما يتلون الآية الكريمة التي يتلوها الناس حين ينعى إليهم أحد: «إنا لله وإنا إليه راجعون».');
c5.sum.push('ظل الشاب معهم طالبًا ومحسوبًا عليهم يستغل صلته بهم.','تفرق الطلاب وبقي هو في غرفته وحيدًا ثم مات فلم يحزن عليه أصدقاؤه.');
c5.qb.push(
Q(2,'ما الذي كان يراه الشاب «المجد كل المجد»؟',['ارتقاء حياته الاجتماعية باتصاله بالأغنياء','تفوقه العلمي','كتبه','حفظه للقرآن'],0,['صحيح.','لم يكن متفوقًا.','لا.','لا.'],''),
Q(3,'كيف انتهت حياة هذا الشاب؟',['وحيدًا يائسًا ثم مات فلم يحزن عليه أصدقاؤه','غنيًا مشهورًا','أستاذًا في الأزهر','مسافرًا إلى بلده'],0,['صحيح.','عكس النص.','لا.','لا.'],''),
Q(3,'ماذا تلا أصدقاؤه حين سمعوا نعيه؟',['إنا لله وإنا إليه راجعون','سبحان الله','الحمد لله','لا حول ولا قوة إلا بالله'],0,['صحيح.','لم يذكر.','لم يذكر.','لم يذكر.'],''));
L.push({t:'انتساب الصبي للأزهر',
long:['على هذا الربع أقبل الصبي، وفي هذه البيئة عاش. وأكبر الظن أن ما اكتسب فيها من العلم بالحياة وشؤونها والحياء وأخلاقهم لم يكن أقل خطرًا مما اكتسبه في بيئته الأزهرية من العلم بالفقه والنحو والمنطق والتوحيد.','ولم يكد الصبي يستقر في ربعه يومين أو ثلاثة حتى أسلمه أخوه إلى أستاذ كان قد ظفر بالدرجة العالمية أثناء الصيف، وكان سيبدأ الدرس وسيجلس مجلس الأستاذ لأول مرة في حياته. وكان قد بلغ الأربعين أو كاد يبلغها، وكان معروفًا بالتفوق مشهورًا بالذكاء، وقد غالب الحظ فغلبه.','وكان ذكاؤه مقصورًا على العلم، فإذا تجاوزه إلى الحياة العملية فقد كان إلى السذاجة أدنى منه إلى أي شيء آخر. وكان يعرف بين أصدقائه من الطلاب والعلماء أنه محب لبعض لذاته المادية متهالك عليها، وكان كثير الأكل قد شهر بأنه يتهالك على اللحم ولا يستطيع أن يقطع عن أكله والإسراف فيه يومًا واحدًا.','وكان إلى هذا غريب الصوت متهدجًا متكسرًا، تتراكم حروفه بعضها فوق بعض، وتنفرج شفتاه عن كلامه أكثر مما ينبغي، فلا يكاد يسمعه المتحدث إليه حتى يضحك.','ولم يكد يظفر بالدرجة العالمية حتى أسرع إلى شارة العلماء فاتخذها ولبس «الفراجية» متعجلًا لبسها. ولم يكن العلماء يتخذون هذه الشارة إلا بعد أن يبعد عهدهم بالدرجة وتعرف لهم في العلم سابقة. فأضحك منه أصحابه من الطلاب وأساتذته من الشيوخ، وازداد ضحكًا منه وتندرًا عليه أنه كان يلبس الفراجية ويمشي حافيًا في نعليه.','وقد عرف الصبي رجليه قبل أن يسمع صوته، فقد أقبل على مكان درسه لأول مرة كما تعود أن يمشي، فعثر بالصبي وكاد يسقط من عثرته، فمست رجلاه العاريتان جلد يد الصبي فكادت تنقطع. ثم مضى حتى جلس وأسند ظهره لأول مرة إلى ذلك العمود الذي تمنى أن يسند ظهره إليه معلمًا.','وكان كغيره من أقرانه في ذلك الوقت بارعًا في العلوم الأزهرية، ساخطًا على طريقة تعليمها سخطًا شديدًا. قد بلغت تعاليم الإمام قلبه فأثرت فيه، ولكنها لم تصل إلى أعماقه. ولم يكد يبدأ درسه الأول في الفقه حتى أعلن إلى تلاميذه أنه لن يقرأ لهم كتاب «مراقي الفلاح على نور الإيضاح».','ثم أخذ في درسه فكان قيمًا ممتعًا، وسار هذه السيرة في درس النحو، فلم يقرأ للتلاميذ «شرح الكفراوي»، ولم يعلمهم الأوجه التسعة لقراءة بسم الله الرحمن الرحيم وإعرابها، وإنما هيأهم للنحو تهيئة حسنة، وعرفهم الكلمة والكلام والاسم والفعل والحرف؛ فكان درسه سهلًا ممتعًا أيضًا.','وسئل الصبي أثناء شاي العصر عما سمع من أستاذه في الفقه والنحو، فلما أعاد على أخيه وأصحابه ما سمع رضيت الجماعة عن الشيخ وعن منهجه وأقرت طريقته في التعليم.','وجعل الصبي يختلف إلى هذين الدرسين لا يتجاوزهما أيامًا لا يذكر عددها، ولكنه كان يسأل نفسه متى ينتسب إلى الأزهر ويصبح طالبًا مقيدًا في سجلاته.'],
sum:['أسلم أخو الصبي أخاه إلى أستاذ جديد حاصل على الدرجة العالمية.','كان الأستاذ ذكيًّا في العلم ساذجًا في الحياة كثير الأكل.','لبس الفراجية مبكرًا فضحك منه الطلاب والشيوخ.','درّس بطريقة جديدة ممتعة في الفقه والنحو ورضيت الجماعة عنه.'],
qb:[
Q(1,'إلى من أسلم أخو الصبي أخاه حين استقر في الربع؟',['أستاذ ظفر بالدرجة العالمية في الصيف','الإمام محمد عبده','الحاج علي','الشيخ بخيت'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(2,'ما سبب تندر الناس بالأستاذ الجديد؟',['لبسه الفراجية مبكرًا ومشيه حافيًا في نعليه وصوته المتهدج','فقره','كسله','أنه لا يعرف الفقه'],0,['صحيح.','لم يذكر.','لم يذكر.','كان بارعًا في العلم.'],''),
Q(2,'كيف كان الأستاذ في الحياة العملية؟',['أقرب إلى السذاجة','شديد الدهاء','تاجرًا ماهرًا','خبيرًا بالناس'],0,['صحيح.','عكس النص.','لا.','لا.'],''),
Q(2,'بماذا اشتهر الأستاذ من لذاته المادية؟',['الإسراف في أكل اللحم','السفر','اللباس','الشراء'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(3,'ما أول ما فعله في درس الفقه؟',['أعلن أنه لن يقرأ كتاب «مراقي الفلاح»','قرأ المراقي','ترك الدرس','امتحن الطلاب'],0,['صحيح.','عكس ما فعل.','لا.','لا.'],''),
Q(3,'كيف علّم النحو؟',['هيأهم تهيئة حسنة وعرفهم الكلمة والكلام والاسم والفعل والحرف','قرأ شرح الكفراوي','علمهم الأوجه التسعة للبسملة','أملى عليهم القواعد'],0,['صحيح.','أعلن ترك الشرح.','تركه أيضًا.','لم يذكر.'],''),
Q(3,'ما موقف جماعة الربع من طريقته في التعليم؟',['رضوا عن الشيخ ومنهجه وأقروا طريقته','سخروا منها','رفضوها','لم يهتموا'],0,['صحيح.','سخروا من لباسه لا من منهجه.','عكس النص.','لا.'],'')]});
})();


;
/* ===== ar95.js ===== */
(function(){const Q=BQ; const L=SUBJ_AR.units.find(u=>u.id==='a24').lessons;
const c6=L.find(l=>l.t==='انتساب الصبي للأزهر');
c6.long.push('وقد أقبل اليوم المشهود، فأنبئ الصبي بعد درس الفقه أنه سيذهب إلى الامتحان في حفظ القرآن توطئة لانتسابه إلى الأزهر، ولم يكن الصبي قد أنبئ بذلك من قبل. فلم يتهيأ لهذا الامتحان ولو قد أنبئ به لقرأ القرآن على نفسه مرة أو مرتين قبل ذلك اليوم، ولكنه لم يفكر في تلاوة القرآن منذ وصل إلى القاهرة.','فلما أنبئ بأنه سيمتحن بعد ساعة خفق قلبه وجلًا، وسعى إلى مكان الامتحان في زاوية العميان خائفًا أشد الخوف مضطرب النفس، لكنه لم يكد يدنو من المتحنين حتى ذهب عنه الوجل فجأة، وامتلأ قلبه حسرة وألمًا، وثارت في نفسه خواطر لاذعة لا ينساها قط؛ فقد انتظر أن يفرغ المتحنين من الطالب الذي كان أمامهما، وإذا هو يسمع أحد المتحنين يدعوه بهذه الجملة التي وقعت من أذنه ومن قلبه أسوأ وقع: «اقبل يا أعمى».','ولولا أن أخاه أخذ بذراعه فأنهضه في غير رفق وقاده إلى المتحنين في غير كلام، لما صدق أن هذه الدعوة قد سيقت إليه؛ فقد كان تعود من أهله كثيرًا من الرفق به وتجنبهم أن يذكروا له الآفة التي ابتلي بها.','وجلس أمام المتحنين وطلب إليه أن يقرأ سورة الكهف، فلم يكد يمضي في الآيات الأولى منها حتى طلب إليه أن يقرأ سورة العنكبوت، فلم يكد يمضي في الآيات الأولى منها حتى قال له أحد المتحنين: «انصرف يا أعمى، فتح الله عليك».','وقد دهش الصبي لهذا الامتحان الذي لا يصور شيئًا ولا يدل على حفظ، فقد كان ينتظر أن تمتحنه اللجنة على نحو ما كان يمتحنه أبوه الشيخ. وانصرف عن زاوية العميان ساخطًا على ممتحنيه، محتقرًا لامتحانهم.','ثم تلقاه أحد الفراشين فأخذ ذراعه اليمنى وأدار حول معصمه سوارًا من الخيط جمع طرفيه بقطعة مختومة من الرصاص، وقال له: انصرف فتح الله عليك.','ولم يفهم الصبي لهذا السوار معنى، ولكن أخاه أنبأه بأن هذا السوار سيظل حول معصمه أسبوعًا كاملًا حتى يمر أمام الطبيب الذي سيمتحن صحته ويقدر سنه ويطعمه التطعيم الواقي من الجدري.','وقد كان الصبي يبتهج بهذا السوار الجديد الذي يدل على أنه مرشح للانتساب إلى الأزهر، قد جاز المرحلة الأولى من مراحله. وأنفق أسبوعه يختلف إلى الأزهر وإلى درس الفقه والنحو، فلما جاء يوم الامتحان الطبي ذهب إليه فدعاه الطبيب وإنما دفعه أخوه دفعًا، فأخذ ذراعه وخط فيها خطوطًا، وقال: «خمسة عشر»، وانتهى الأمر عند هذا الحد.','وأصبح الصبي طالبًا منتسبًا إلى الأزهر، ولم يكن قد بلغ السن التي ذكرها الطبيب والتي لم يكن بد منها لصحة الانتساب، وإنما كان في الثالثة عشرة من عمره، وقد حُلّ السوار عن معصمه وعاد إلى غرفته وفي نفسه شك مؤلم لذيذ في أمانة المتحنين وفي صدق الطبيب.');
c6.sum.push('امتحن الصبي في القرآن فلم يتجاوز الآيات الأولى من سورتين، ثم دعي «يا أعمى».','وضع في معصمه سوار من الخيط والرصاص إلى أن يمر على الطبيب.','قدّر الطبيب سنه خمس عشرة وهو في الثالثة عشرة، فصار منتسبًا للأزهر.');
c6.qb.push(
Q(1,'في أي شيء امتُحن الصبي لانتسابه إلى الأزهر أولًا؟',['حفظ القرآن','النحو','الفقه','الحساب'],0,['صحيح.','لم يمتحن فيه.','لم يمتحن فيه.','لا.'],''),
Q(2,'كيف كان شعور الصبي حين أنبئ بالامتحان؟',['خفق قلبه وجلًا لأنه لم يتهيأ ولم يقرأ القرآن منذ وصل القاهرة','فرح واطمأن','لم يهتم','ضحك'],0,['صحيح.','عكس النص.','لا.','لا.'],''),
Q(3,'لماذا ثارت في نفسه خواطر لاذعة عند الامتحان؟',['لأن أحد المتحنين ناداه «اقبل يا أعمى»','لأنه رسب','لأنه ضرب','لأنه تأخر'],0,['صحيح.','لم يُعلن رسوبه بل قيل له انصرف.','لا.','لا.'],''),
Q(2,'لماذا دهش الصبي من هذا الامتحان؟',['لأنه لا يصور شيئًا ولا يدل على حفظ','لأنه صعب جدًّا','لأنه طويل','لأنه كتابي'],0,['صحيح.','لم يكن صعبًا.','انتهى سريعًا.','كان شفهيًّا.'],''),
Q(2,'ما فائدة السوار الذي وُضع في معصمه؟',['علامة أنه جاز المرحلة الأولى حتى يمر على الطبيب','زينة','عقاب','للعلاج'],0,['صحيح.','لا.','لا.','الطبيب يطعمه ضد الجدري بعد ذلك.'],''),
Q(3,'كم قدّر الطبيب سن الصبي، وكم كان عمره حقًّا؟',['خمس عشرة وكان في الثالثة عشرة','عشر سنين وكان في السادسة عشرة','ثلاث عشرة وكان في الخامسة عشرة','أربع عشرة وكان في الرابعة عشرة'],0,['صحيح.','لا.','معكوسة.','لا.'],''),
Q(3,'ما معنى «شك مؤلم لذيذ» الذي ملأ نفس الصبي؟',['شك في أمانة المتحنين وصدق الطبيب مع لذة النجاح','يقين بنجاحه','خوف من الطبيب','حزن على أخيه'],0,['صحيح.','هو شك لا يقين.','لا.','لا.'],''));
L.push({t:'قسوة الوحدة',
long:['كانت الحياة شاقة على الصبي وعلى أخيه معًا. أما الصبي فقد كان يستقل ما كان يُقدَّم إليه من العلم ويتشوق إلى أن يشهد أكثر مما كان يشهد من الدروس، ويبدأ أكثر مما كان قد بدأ من الفنون.','وكانت وحدته في الغرفة بعد درس النحو قد ثقلت عليه حتى لم يكن يستطيع لها احتمالًا، وكان يود لو استطاع الحركة أكثر مما كان يتحرك والكلام أكثر مما كان يتكلم.','وأما أخوه فقد ثقل عليه اضطراره إلى أن يقود الصبي إلى الأزهر وإلى البيت مصبحًا وممسيًا، وثقل عليه أيضًا أن يترك الصبي وحده أكثر الوقت. ولم يكن يستطيع أن يفعل غير هذا، فلم يكن من الممكن ولا من الملائم لحياته أن يهجر أصدقاءه ودرسه ويتخلف عن دروسه ويقيم في تلك الغرفة ملازمًا للصبي مؤنسًا له.','ولم يتحدث الصبي بذات نفسه إلى أحد، ولم يتحدث أخو الصبي إليه بذات نفسه أيضًا. وأكبر الظن أنه تحدث بذلك إلى أصدقائه غير مرة. ولكن المشكلة بلغت أقصاها ذات ليلة وانتهت بعد ذلك إلى الحل دون أن يقول الصبي لأخيه شيئًا أو أن يقول له أخوه شيئًا.','دعيت الجماعة ذات يوم إلى أن تسمر عند صديق لها سوري لا يسكن الربع ولا يسكن الحي. وقبلت الجماعة دعوة الصديق، ومضى اليوم كما تعودت الأيام أن تمضي. وذهبت الجماعة إلى درس الأستاذ الإمام ثم عادت منه بعد صلاة العشاء.','وهيأ الشيخ الفتى أخاه الصبي لنومه كما كان يفعل كل ليلة وانصرف عنه بعد أن أطفأ المصباح كما كان ينصرف كل ليلة، ولكنه لم يكد يبلغ الباب حتى كان الحزن قد غلب الصبي على نفسه فأجهش ببكاء كظمه ما استطاع، ولكنه وصل في أكبر الظن إلى أذن الفتى، فلم يغير رأيه ولم يصرفه عن سمره، وإنما أغلق الباب ومضى في وجهه.','وأرضى الصبي حاجة نفسه إلى البكاء ثم عاد إليه اطمئنانه شيئًا فشيئًا. ولكنه أصبح فإذا أخوه يقدم إليه بعد درس الفقه ألوانًا من الحلوى كان قد اشتراها له في طريقه من سمره. وقد فهم الصبي عن أخيه وفهم أخوه عنه، فلم يقل أحدهما لصاحبه شيئًا.','ومضى يوم ويوم آخر، وأخذ الشيخ الفتى كتابًا من الحاج فيروز ففضه ونظر فيه ثم قال لأخيه وقد وضع يده على كتفه وامتلأ صوته حنانًا ورفقًا: «لن تكون وحدك في الغرفة منذ غد، فسيحضر ابن خالتك طالبًا للعلم، وستجد منه مؤنسًا ورفيقًا».'],
sum:['ثقلت الوحدة على الصبي وثقل على أخيه أن يتركه وحده.','بكى الصبي ذات ليلة حين انصرف أخوه إلى سمر عند صديق.','فهم كل منهما الآخر دون أن يتحدثا، وجاء أخوه بالحلوى.','أخبره أخوه أن ابن خالته سيأتي ليكون رفيقه في الغرفة.'],
qb:[
Q(1,'ما المشكلة التي واجهت الصبي وأخاه؟',['وحدة الصبي في الغرفة وثقل ملازمة أخيه له','قلة المال','المرض','بعد الأزهر'],0,['صحيح.','لم تذكر.','لم تذكر.','لم تذكر مشكلة.'],''),
Q(2,'ما سبب بكاء الصبي تلك الليلة؟',['غلبه الحزن حين انصرف أخوه إلى سمر عند صديق وتركه','ضربه أخوه','جاع','مرض'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(2,'كيف عبّر أخوه عن فهمه لحزنه؟',['أحضر له ألوانًا من الحلوى دون كلام','تحدث إليه طويلًا','ترك السمر','عاقبه'],0,['صحيح.','لم يتحدثا.','لم يترك السمر تلك الليلة.','لا.'],''),
Q(3,'ما الحل الذي انتهت إليه المشكلة؟',['حضور ابن خالته ليكون رفيقه في الغرفة','انتقاله إلى القرية','ترك الدراسة','تغيير الغرفة'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(3,'كيف تعامل الأخوان مع المشكلة؟',['فهم كل منهما الآخر دون أن يتحدثا','تشاجرا','تحدثا طويلًا','أخبرا الشيخ'],0,['صحيح.','لا.','النص يقول لم يتحدثا.','لا.'],'')]});
})();


;
/* ===== ar96.js ===== */
(function(){const Q=BQ; const L=SUBJ_AR.units.find(u=>u.id==='a24').lessons;
L.push({t:'فرحة الصبي',
long:['كان ابن خالة الصبي رفيق طفولته؛ يذهبان معًا إلى الكتّاب وإلى المسجد ويقرآن القصص، ويمشيان إلى أشجار التوت يتبادلان الأحلام والآمال. وكانا قد اتفقا على أن يأتيا القاهرة معًا ليطلبا العلم في الأزهر.','وقد زوّدت أمُّ ابن الخالة ابنها بالمال والزاد ليسافر إلى القاهرة.','وفي الليلة التي سبقت وصوله لم ينم الصبي. وفي الصباح ذهب إلى درس الحديث وسمع صوت الشيخ فلم يفهم شيئًا، ثم ذهب إلى درس الفقه فلم يفهم كذلك، وعاد إلى الغرفة في وقت الضحى.','وجلس ينتظر قلقًا. وقد أذّن المؤذن لصلاة العصر ولم يبق بين الصبي وابن خالته إلا هذه الساعة القصيرة، وكانت الأسرة قد أرسلت معه من الطُّرَف إلى الطالبين ما أرسلت من الطعام. ولما التقيا تعانقا ضاحكين، وعلم الصبي أن هذه الليلة ستكون سمرًا يشارك فيه الأصدقاء جميعًا.','وكان من المحقق أن حياة الصبي قد تغيرت منذ ذلك اليوم، فذهبت عنه العزلة حتى رغب فيها أحيانًا، وكثر عليه العلم حتى شاق به أحيانًا أخرى.'],
sum:['كان ابن الخالة رفيق طفولة الصبي واتفقا على طلب العلم في الأزهر.','انتظر الصبي قدومه بقلق وفرح.','انتهت وحدة الصبي بقدوم رفيقه وتغيرت حياته.'],
qb:[
Q(1,'من الذي جاء ليؤنس الصبي في غرفته؟',['ابن خالته','أخوه الأكبر','والده','صديق سوري'],0,['صحيح.','كان معه أصلًا.','لا.','دعا الجماعة إلى سمر فقط.'],''),
Q(2,'ما الذي كان يجمع الصبي وابن خالته في طفولتهما؟',['الكتّاب والمسجد وقراءة القصص والأحلام المشتركة','العمل في الحقل','التجارة','السفر'],0,['صحيح.','لم يذكر.','لم يذكر.','لم يسافرا معًا من قبل.'],''),
Q(2,'علام اتفق الصبي وابن خالته؟',['أن يطلبا العلم في الأزهر بالقاهرة','أن يعملا بالتجارة','أن يبقيا في القرية','أن يدرسا الطب'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(3,'كيف تغيرت حياة الصبي بعد مجيء ابن الخالة؟',['ذهبت عنه العزلة وكثر عليه العلم حتى شاق به أحيانًا','ازدادت وحدته','ترك الأزهر','سافر إلى القرية'],0,['صحيح.','عكس النص.','لا.','لا.'],'')]});
L.push({t:'تغير حياة الصبي',
long:['من أيسر ما تغير في حياة الصبي المادية أنه هجر مجلسه من الغرفة على البساط القديم الذي بُسط على الحصير البالي العتيق، فلم يعرفه إلا حين كان يجلس للإفطار أو للعشاء، وحين كان يأوي إلى مضجعه حين يتقدم الليل.','وكان يقضي يومه كله أو أكثره في الأزهر، وفي أروقته ومساجده المجاورة يختلف إلى بعض الدروس. فإذا عاد إلى «الربع» لم يدخل الغرفة إلا ليتخفف من عباءته، ثم يعود فيجلس مع صاحبه على فراش ضيق، وقد جلس أمامه رجلان أو ثلاثة.','وفي هذا المجلس كان الصبيان يلهوان بالحديث قليلًا وبالقراءة كثيرًا، وكان أحدهما يسمع ما يجري في الطبقة السفلى من حركة وحديث ويفسره لصاحبه الذي لا يرى.','وهكذا عرف الصبي الربع أكثر مما كان يعرفه، وعرف من شئون أهله أكثر مما كان يعرف، لكن حياته الخصبة لم تكن في الغرفة ولا في الربع وإنما كانت في الأزهر.','فإذا حان وقت الدرس خرج مع صاحبه إلى الأزهر، فسلكا الطريق نفسه الذي كان يسلكه مع أخيه، ولكنهما يسلكانه متحدثين بالجد مرة وبالهزل مرة أخرى؛ ينحرفان عن حارة الوطاويط ثم إلى شارع خان جعفر، ثم إلى شارع سيدنا الحسين، وكان الصبي الغريب يعود إلى مسجد سيدنا الحسين ولا يدخله إلا قرأ الفاتحة.','وكان أخو الصبي قد خصص له ولصاحبه مقدارًا يسيرًا جدًّا من النقد ثمنًا لإفطارهما، على أن يأخذا بعد درس الفقه جراية الشيخ الفتى من رواق الحنفية، فيأكلان منها أربعة أرغفة ويحتفظان منها برغيفين للعشاء.','ومع أن هذا المقدار من النقد لم يكن يتجاوز القرش الواحد في كل يوم، فقد عرفا كيف يحتالان وكيف يقتصدان ليمتعا أنفسهما ببعض ما كانت نفوسهما تتوق إليه من طرائف الطعام والشراب.','فكانا يقفان عند بائع البليلة فيأخذ كل منهما قدرًا من هذا الطعام الذي كانا يحبانه أشد الحب، ويأكلان ما يأكلان من الفول والفطير أو من الهريسة والبسبوسة، وليس على عشائهما بأس.','وقد حرص الصبي على درس شيخه المجدد المحافظ في الفقه والنحو طاعة لأخيه وإرضاء لنفسه، ولكنه كان شديد الطمع في أن يسمع غير هذا الشيخ، وأن يذوق غير هذين اللونين من ألوان العلم؛ فقرر الصديقان أن يحضرا شرح الكفراوي في الضحى من كل يوم عند شيخ جديد في الدرجة قديم في الصلة بالأزهر.','وكان الصبي يسمع من شيخه الأول ومن أخيه وأصحابه عبثًا كثيرًا بشرح الكفراوي وسخطًا كثيرًا عليه، فكان ذلك يغريه به ويرغبه فيه.'],
sum:['هجر الصبي مجلسه القديم في الغرفة وصار يقضي يومه في الأزهر.','عرف الربع وأهله أكثر مما كان يعرف.','كان له ولصاحبه نقد يسير للإفطار وجراية من رواق الحنفية يقتصدان فيها.','قررا حضور درس شرح الكفراوي في الضحى عند شيخ جديد.'],
qb:[
Q(1,'أين كانت حياة الصبي الخصبة بعد تغير حياته؟',['في الأزهر','في الغرفة','في الربع','في السوق'],0,['صحيح.','لم تكن في الغرفة.','لم تكن في الربع.','لا.'],''),
Q(2,'ماذا كانا يأكلان من جراية الشيخ الفتى؟',['أربعة أرغفة، يأكلان منها ويحتفظان برغيفين للعشاء','عشرة أرغفة','لا شيء','فطيرًا'],0,['صحيح.','لا.','لا.','الفطير مما يشتريان بنقدهما.'],''),
Q(2,'ما مقدار النقد الذي كان لهما كل يوم؟',['لا يتجاوز القرش الواحد','جنيه','عشرة قروش','لا شيء'],0,['صحيح.','لا.','لا.','كان لهما نقد يسير.'],''),
Q(3,'لماذا قرر الصديقان حضور شرح الكفراوي؟',['طمعًا في لون آخر من العلم ولأن سماعهما عنه كان يغريهما','لأن أخاه أمره','لأنه سهل','للراحة'],0,['صحيح.','لا؛ بل كان درس شيخه محافظ على القديم.','لا.','لا.'],''),
Q(3,'ماذا كان الصبي يفعل عند مروره بمسجد سيدنا الحسين؟',['لا يدخله إلا قرأ الفاتحة','يدخل ويخطب','يتجاوزه دون التفات','يصلي ركعتين'],0,['صحيح.','لا.','لا.','لا.'],'')]});
})();


;
/* ===== ar97.js ===== */
(function(){const Q=BQ; const L=SUBJ_AR.units.find(u=>u.id==='a24').lessons;
const c9=L.find(l=>l.t==='تغير حياة الصبي');
c9.long.push('وكان الصديقان إذا فرغا من درس الضحى انتقلا إلى درس الظهر، ثم عادا إلى غرفتهما فيقرآن مع صاحبه مطالع دروس الغد كما يفعل أصحاب الجد من الطلاب، فإذا دعيت الشمس إلى غروبها أقبل الصديقان على عشائهما.','فإن كان قد بقي لهما نصف القرش قسماه نصفين فاشتريا بنصفه شيئًا من الحلوى الطحينية وبالنصف الآخر شيئًا من الجبن وقطعة من الحلاوة. فإن جارت البليلة أو التين أو كلاهما على نقدهما فلم يبق لهما منه شيء، فليس عليهما بأس، فقد حفظا رغيفيهما، وفي الغرفة صفحة من العسل الأسود وأخرى من العسل الأبيض، فيأخذان منه ويغمسان فيه رغيفيهما.','وقد جعلت الشمس تسرع إلى غروبها، فيسرع الصديقان إلى الأزهر ليحضرا درسًا بعد صلاة المغرب كما يفعل أولئك الطلاب الكبار؛ هما يحضران درسًا في المنطق، يحضران متن السلم للأخضري. والحق أنهما كانا يحضران هذا الدرس على شيخ كان يرى نفسه عالمًا وإن لم يعترف له الأزهر بالعالمية، وقد طال عليه الوقت واشتد إلحاحه في طلب الدرجة فلم يظفر بها، ولكنه لم ييأس منها ولم يرض بحكم المتحنين فيه.','فجعل يطاولهم من جهة ويغيظهم من جهة أخرى، يطاولهم بحضور الدرس والتقدم للامتحان، ويغيظهم بالجلوس إلى أحد الأعمدة إذا صليت المغرب ومن حوله جماعة من الطلاب وهو يقرأ لهم كتابًا في المنطق كما يقرأ العلماء المتازون؛ فلم يكن يهجم على تعليم المنطق إلا هؤلاء العلماء المتازون.','ومن الحق أن الطالب الشيخ لم يكن بارعًا في العلم ولا ماهرًا في التعليم، وأن جهله وعجزه كانا يظهران حتى لهؤلاء التلاميذ المبتدئين. وكان محتفظًا بلهجته الإقليمية؛ فهو من أقصى الصعيد. وكان سريع الغضب شديد الحدة، لكنه لم يكن يجرؤ على شتم التلاميذ وضربهم إلا بإذن ضمني من الأزهر.','وكل هذا كان حقًّا وكان الصديقان يعرفانه، ولكنه لم يمنعهما من حضور الدرس والمواظبة عليه، ويقولان لأنفسهما إنهما يدرسان المنطق ويذهبان إلى الأزهر بعد صلاة المغرب ويعودان بعد صلاة العشاء كما يفعل الطلاب الكبار المتقدمون.','وما أسرع ما انقضت السنة الأولى! وما أسرع ما ختمت دروس الفقه والنحو وخلوا إلى الرحيل ثم التفرق إلى حيث ينفقون الصيف بين أهليهم في المدن والقرى! وما أشد ما كان الصبي يتشوق إلى هذه الإجازة ويتحرق حنينًا إلى الريف!','ولكن الإجازة قد أقبلت، وإذا هو يريد أن يمتنع عن الرحيل وأن يبقى في القاهرة. أكان صادقًا في هذا التمنع؟ كان صادقًا وكان متكلفًا معًا؛ كان صادقًا لأنه أحب القاهرة وكلف بها وشق عليه فراقها وكره الرحيل دائمًا، وكان متكلفًا فقد كان أخوه يقضي أكثر إجازاته في القاهرة، وكانت الأسرة تكبر منه ذلك وتراه آية جد واجتهاد.','وكان يريد أن يصنع صنع أخيه وأن يُظن به ما كان يُظن بأخيه، ولكن تمنعه لم يغن عنه شيئًا. وها هو ذا يركب مع صاحبه عربة من عربات النقل ومعهما ثيابهما قد لفت في حزمتين، وقد وضعا في عربة مزدحمة من عربات الدرجة الثالثة، ثم تحرك القطار، ولم يكد يمضي قليلًا ويبلغ محطة بعد القاهرة أو محطتين حتى نسي الصديقان أزهرهما وقاهرتهما وربعهما ولم يذكرا إلا شيئًا واحدًا هو الريف وما سيكون فيه من لذة ونعيم.');
c9.sum.push('كانا يعودان من الظهر إلى الغرفة ثم يتعشيان بنقدهما القليل.','حضرا بعد المغرب درس المنطق عند شيخ ضعيف العلم سريع الغضب.','انقضت السنة الأولى، وتمنع الصبي عن السفر ثم ركب القطار إلى الريف.');
c9.qb.push(
Q(2,'لماذا كان الصبي يحرص على درس شيخه المجدد المحافظ في الفقه والنحو؟',['طاعة لأخيه وإرضاءً لنفسه','لأنه مجبر','لأنه أسهل','لأنه قريب'],0,['صحيح.','لم يذكر إجبارًا.','لا.','لا.'],''),
Q(2,'بم وُصف الشيخ الذي كان يقرأ لهم المنطق؟',['قليل العلم ضعيف التعليم، سريع الغضب، شديد الحدة','عالم جليل','هادئ كريم','طويل الصبر'],0,['صحيح.','عكس النص.','عكس النص.','عكس النص.'],''),
Q(3,'ما الذي جعل الطالب يتمنع عن الرحيل في الإجازة؟',['حبه للقاهرة وتكلفه محاكاة أخيه','خوفه من القطار','مرض','طلب أسرته'],0,['صحيح.','لا.','لا.','لا، الأسرة كانت تنتظره.'],''),
Q(3,'ماذا فعل الصديقان حين تحرك القطار؟',['نسيا الأزهر والقاهرة ولم يذكرا إلا الريف','بكيا','عادا','ناما'],0,['صحيح.','لا.','لا.','لا.'],''));
L.push({t:'تمرد الصبي',
long:['كانت العشاء قد صليت حين نزل الصبيان من القطار فلم يجدا في المحطة أحدًا، فأنكرا ذلك ولكنهما وصلا إلى الدار، فإذا كل شيء يجري فيها كما كانت تجري الأمور كل يوم.','قد فرغت الأسرة من عشائها منذ وقت طويل، وأتم الشيخ صلاته ثم خرج كعادته فجلس مع أصحابه غير بعيد من الدار، وتنام الصبية وتنام الصغرى، وكان الجو سكونًا وهدوءًا إلا ما يتناوح من الكلاب وتصايح الديكة.','فلما دخل الصبيان وجمعت الأسرة لدخولهما ولم تكن قد أثبتت بعودتهما، فلم تعد لهما عشاء خاصًّا ولم تنتظرهما بالعشاء المألوف ولم ترسل أحدًا لتلقيهما عند نزولهما من القطار.','وكذلك أضيع على الصبي ما كان يدير في نفسه من الأماني، وما كان يقدر من أنه سيستقبل كما كان يستقبل أخوه الشيخ في ابتهاج وحفاوة واستعداد عظيم. وقدم إليه وإلى صاحبه عشاء كعشائهما في القاهرة، وأقبل الشيخ فأعطى ابنه يده ليقبلها ثم سأله عن أخيه في القاهرة.','وأوت الأسرة كلها إلى مضاجعها ونام الصبي في مضجعه القديم وهو يكتم في صدره كثيرًا من الغيظ وكثيرًا من خيبة الأمل أيضًا.','ومضت الحياة بعد ذلك في الدار والقرية كما كانت تمضي قبل أن يذهب الصبي إلى القاهرة ويطلب العلم في الأزهر، كأنه لم يذهب إلى القاهرة ولم يجلس إلى العلماء ولم يدرس الفقه والنحو والمنطق والحديث.','وإذا هو مضطر كما كان يضطر من قبل إلى أن يلقى «سيدنا» بالتحية والإكرام ويقبل يده كما كان يفعل من قبل، ويسمع منه كلامه الفارغ الكثير، وإذا هو مضطر إلى أن يذهب بين وقت وآخر إلى الكتّاب لينفق الوقت، وإذا التلاميذ يلقونه كما كانوا يلقونه قديمًا، لا يكادون يشعرون بأنه غاب عنهم ولا يكادون يسألونه عما رأى وسمع في القاهرة.','وأكثر من هذا أنه لم يقبل أحد من أهل القرية على الدار ليسلم على الصبي الشيخ بعد أن عاد إليها وقد غاب عنها سنة دراسية كاملة، وإنما كان يلقاه منهم هذا الرجل أو ذاك فيلقى عليه في فتور وإعراض هذا السؤال: ما أنت ذا؟ أعدت من القاهرة؟ كيف أنت؟ ثم يلقي عليه هذا السؤال الآخر معه رافعًا به صوته: وكيف تركت أخاك الشيخ؟','وقد استقر إذن في نفس الصبي أنه ما زال، كما كان قبل رحلته إلى القاهرة، ضئيل الشأن قليل الخطر لا يستحق عناية به ولا سؤالًا عنه. فآذى ذلك غروره وكان غروره شديدًا، وزاده ذلك إمعانًا في الصمت وعكوفًا على نفسه وانصرافًا إليها.','ولكنه لم يكد يقضي أيامًا بين أسرته وأهل قريته حتى رأى الناس فيه غير رأيهم وألفتهم إليه، لا لفت عطف ومودة، ولكن لفت إنكار وإعراض وازورار. ولكنه لم يطق على ذلك صبرًا، وإذا هو ينبو على ما كان يألف وينكر ما كان يعرف ويتمرد على من كان يظهر لهم الإذعان والخضوع.','ولو وقف الأمر عند هذا الحد لاستقامت الأمور، ولكن صاحبنا سمع أباه يقرأ «دلائل الخيرات» كما كان يفعل دائمًا إذا فرغ من صلاة الصبح أو من صلاة العصر، فرفع كتفيه وهز رأسه ثم ضحك، ثم قال لإخوته: إن قراءة الدلائل عبث لا غناء فيه.'],
sum:['وصل الصبي وصاحبه فلم يستقبلهما أحد ولم يعد لهما عشاء خاص.','خاب أمله في استقبال كاستقبال أخيه الشيخ.','رأى أن أهل القرية لا يعتنون به، وزادته ذلك غرورًا وانطواء.','ثم بدأ يتمرد على ما ألف، فقال إن قراءة «دلائل الخيرات» عبث.'],
qb:[
Q(1,'كيف استقبلت الأسرة الصبي حين عاد؟',['دون حفاوة؛ لم تنتظره ولم يُعدّ له عشاء خاص','بحفاوة عظيمة','بوليمة','بالزغاريد'],0,['صحيح.','عكس النص.','عكس النص.','لا.'],''),
Q(2,'ماذا تمنى الصبي من استقبال أهله؟',['أن يستقبل كما كان يستقبل أخوه الشيخ بابتهاج وحفاوة','أن يُترك وحده','أن يُعاقب','أن يُسأل عن القاهرة'],0,['صحيح.','لا.','لا.','لم يسأله أحد، وكان هذا من خيبة أمله.'],''),
Q(2,'كيف لقيه أهل القرية؟',['في فتور وإعراض، وسألوه عن أخيه الشيخ','بالتبجيل','بالهدايا','بالتحية الحارة'],0,['صحيح.','عكس النص.','لا.','لا.'],''),
Q(3,'كيف أثر ذلك في نفس الصبي؟',['آذى غروره فزاد صمتًا وانطواءً ثم تمردًا على ما ألف','فرح','لم يتأثر','ترك القرية فورًا'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(3,'ما الذي قاله الصبي عن «دلائل الخيرات»؟',['إن قراءتها عبث لا غناء فيه','إنها مفيدة','إنها واجبة','إنها صعبة'],0,['صحيح.','عكس ما قال.','لا.','لا.'],'')]});
})();


;
/* ===== ar98.js ===== */
(function(){const Q=BQ; const L=SUBJ_AR.units.find(u=>u.id==='a24').lessons;
const c=L.find(l=>l.t==='تمرد الصبي');
c.long.push('أما الصغار من إخوته وأخواته فلم يفهموا عنه ولم يلتفتوا إليه، ولكن أخته الكبرى زجرته زجرًا عنيفًا ورفعت صوتها بهذا الزجر، فسمعها الشيخ ولم يقطع قراءته. فلما فرغ منها أقبل على الصبي هادئًا باسمًا يسأله ماذا كان يقول، فأعاد الصبي قوله.','فهز الشيخ رأسه وضحك ضحكة قصيرة وقال لابنه في ازدراء: «ما أنت وذاك! هذا ما تعلمته في الأزهر!». فغضب الصبي وقال لأبيه: «نعم، وتعلمت في الأزهر أن كثيرًا مما تقرؤه في هذا الكتاب حرام يضر ولا ينفع؛ فما ينبغي أن يتوسل إنسان بالأنبياء ولا بالأولياء، وما ينبغي أن يكون بين الله وبين الناس واسطة، وإنما هذا لون من الوثنية».','فغضب الشيخ غضبًا شديدًا ولكنه كظم غضبه واحتفظ بابتسامته وقال: «اخرس قطع الله لسانك، لا تعد إلى هذا الكلام، وإني أقسم لئن فعلت لأمسكنك في القرية ولأقطعنك عن الأزهر، ولأجعلنك فقيهًا تقرأ القرآن في المآتم والبيوت». ثم انصرف، وتضاحكت الأسرة من حول الصبي، ولكن هذه القصة على قسوتها الساخرة لم تزد صاحبها إلا عنادًا وإصرارًا.','وقد نسيها الشيخ بعد ساعات وأقبل على عشائه ومن حوله أبناؤه وبناته كعادته، وجعل يسأل الصبي عن الشيخ الفتى ماذا يصنع في القاهرة؟ وماذا يقرأ من الكتب وعلى من يختلف من الأساتذة؟','وكان الشيخ يجد لذة عظيمة في إلقاء هذه الأسئلة وفي الاستماع لأجوبتها. وكان الصبي يعيد على أصحابه بعض ما كان يقص عليه من زيارات الشيخ الفتى للأستاذ الإمام والشيخ بخيت، ومن اعتراض الشيخ الفتى على أساتذته في أثناء الدرس وإحراجه لهم، وردهم عليه بالعنف وبالشتم وبالضرب أحيانًا.','وكان الصبي يشعر بلذة أبيه لهذه الأحاديث ورضاه عنها، فيزيد ويكثر ويخترع منها ما لم يكن، ويحفظ ذلك في نفسه ليقصه على أخيه إذا عاد إلى القاهرة.','فلما جلست الأسرة للعشاء في تلك الليلة وجدد الشيخ أسئلته عن ابنه الفتى: ماذا يصنع في القاهرة؟ وماذا يقرأ من الكتب؟ قال الصبي في دهاء وخبث وكيد: إنه يزور قبور الأولياء، وينفق نهاره في قراءة دلائل الخيرات. ولم يكد الصبي ينطق بهذا الجواب حتى أغرقت الأسرة كلها في ضحك شديد، وكان الشيخ نفسه أسرعهم إلى الضحك وأشدهم إغراقًا فيه.','وكذلك استحال نقد الصبي لأبيه في قراءته للدلائل والأوراد موضوعًا للهو الأسرة وعبثها أعوامًا وأعوامًا. والظريف أن هذا الأمر كان يُحفظ الشيخ حقًّا ويؤذيه في نفسه وفيما ورث من عادة واعتقاد، ولكن الشيخ على ذلك كان يدعو ابنه إلى هذا النقد ويغريه به ويجد في هذا الألم لذة ومتاعًا.','ومهما يكن من شيء فإن شذوذ الصبي لم يلبث أن تجاوز الدار إلى مجلس الشيخ قريبًا منها، وإلى دكان الشيخ محمد عبد الواحد، وإلى المسجد حيث كان الشيخ محمد أبو أحمد رئيس الفقهاء في المدينة يقرئ القرآن للصبية والشباب، ويصلي بالناس ويفقههم في دينهم أحيانًا.','بل وصل شذوذ الصبي إلى المحكمة الشرعية، فسمعه القاضي وسمعه خاصة ذلك الكاتب الذي كان يكتب للقاضي، ويرى أنه أعلم من القاضي بالشرع وأفقه منه بالدين وأحق منه بالقضاء، لولا أنه لم يظفر بهذه الورقة التي تسمى درجة العالمية والتي تُشترط لتولي منصب القضاء.','تسامع هؤلاء الناس جميعًا بمقالات هذا الصبي وإنكاره لكثير مما يعرفون، واستهزائه بكرامات الأولياء، وتحريمه التوسل بهم وبالأنبياء. وقال بعضهم: إن هذا الصبي ضال مضل، قد ذهب إلى القاهرة فسمع مقالات الشيخ محمد عبده الضارة وآراءه الفاسدة المفسدة، ثم عاد بها إلى المدينة ليضلل الناس.','وكان أبو الصبي يشهد هذه الخصومات بين ابنه وبين هؤلاء الشيوخ فيدهش غبطة وسرورًا. ومع أنه لم يصدق قط أن التوسل بالأولياء والأنبياء حرام، ولم يطمئن قط إلى عجز الأولياء عن إحداث الكرامات، ولم يساير قط ابنه فيما يقول من تلك المقالات، فقد كان يحب أن يرى ابنه محاورًا مخاصمًا، وكان يسمع ويحفظ ما يتحدث به الناس عن أمر هذا الصبي الغريب.','وعلى كل حال فقد انتقم الصبي لنفسه، وخرج من عزلته وشغل الناس بالحديث عنه والتفكير فيه، وتغير مكانه في الأسرة؛ مكانه المعنوي. وانقطع ذلك النذير الذي سمعه الصبي في أول الإجازة بأنه قد يبقى في القرية ويقطع عن الأزهر فقيهًا يقرأ القرآن في المآتم والبيوت.','وآية ذلك يوم أصبح فيه الصبي فنهض الأسرة كلها مع الفجر، ورأى الصبي نفسه بين ذراعي أمه وهي تقبله وتذرف دموعًا صامتة. ثم رأى نفسه في المحطة مع صاحبه وأبوه يجلس معهما في القطار رفيقًا به، ثم يعطيه يده ليقبلها ثم ينصرف عنه وهو يسأل الله أن يفتح عليه. ورأى الصبي نفسه ينزل من القطار في محطة القاهرة وإذا أخوه يتلقاه مبتسمًا له، ثم يدعو حمالًا ليحمل ما كان معه، وجلس مع أخيه في عربة وأعطى السائق عنوان «الربع».');
c.sum.push('وبخه أبوه حين أنكر «دلائل الخيرات» وهدده بقطعه عن الأزهر.','حوّل الأب والأسرة إنكار الصبي إلى مادة للضحك، ثم انتشر خبره في المدينة.','انتصر الصبي لنفسه وشغل الناس بحديثه، وعاد إلى القاهرة مودَّعًا بحنان.');
c.qb.push(
Q(2,'بم هدد الأب الصبي حين أنكر قراءة «دلائل الخيرات»؟',['بإبقائه في القرية وقطعه عن الأزهر ليقرأ القرآن في المآتم والبيوت','بضربه','بحرمانه من الطعام','بنقله إلى القاهرة'],0,['صحيح.','لم يذكر ضربًا.','لا.','لا.'],''),
Q(2,'ماذا كان رأي الصبي في التوسل بالأنبياء والأولياء؟',['لا ينبغي؛ فلا يكون بين الله والناس واسطة وهو لون من الوثنية','واجب','مستحب','لا رأي له'],0,['صحيح.','عكس قوله.','عكس قوله.','لا.'],''),
Q(3,'كيف أجاب الصبي أباه عما يفعله أخوه في القاهرة؟',['إنه يزور قبور الأولياء وينفق نهاره في قراءة الدلائل، فضحكت الأسرة','إنه يدرس الطب','إنه يعمل','إنه مريض'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(3,'ماذا قال بعض أهل القرية عن الصبي؟',['إنه ضال مضل تأثر بمقالات الشيخ محمد عبده','إنه عالم','إنه ولي','إنه مظلوم'],0,['صحيح.','عكس النص.','لا.','لا.'],''),
Q(3,'كيف كان موقف الأب من خصومات ابنه مع الشيوخ؟',['لم يوافقه على رأيه لكنه أحب أن يراه محاورًا مخاصمًا','أيده تمامًا','عاقبه','أنكر عليه صمته'],0,['صحيح.','لم يصدق أن التوسل حرام.','لا.','لا.'],''),
Q(3,'كيف تغير مكان الصبي في الأسرة آخر الإجازة؟',['صار موضع اهتمام ورعاية وودّعته أسرته بحنان ودموع','أُهمل','طُرد','عوقب'],0,['صحيح.','عكس النص.','لا.','لا.'],''));
})();


;
/* ===== ar99.js ===== */
(function(){const Q=BQ; const L=SUBJ_AR.units.find(u=>u.id==='a24').lessons;
L.push({t:'إقبال الصبي على الأدب',
long:['لم يكد الصبي يبلغ القاهرة ويستقر فيها حتى سمع ذكر الأدب والأدباء، كما سمع العلم والعلماء. سمع حديث الأدب بين هؤلاء الطلاب الكبار حين كانوا يذكرون الشيخ الشنقيطي، رحمه الله، وحماية الأستاذ الإمام له وبره به. وقد وقع هذا الاسم الأجنبي على نفس الصبي موقعًا غريبًا، وزاد موقعه غرابة ما كان الصبي يسمعه من أعاجيب الشيخ وأطواره وآرائه الشاذة التي كانت تضحك قومًا وتغضب قومًا آخرين.','كان أولئك الطلاب الكبار يتحدثون بأنهم لم يروا قط مثيلًا للشيخ الشنقيطي في حفظ اللغة ورواية الحديث سندًا ومتنًا عن ظهر قلب. وكانوا يتحدثون بحدته وشدته وسرعته إلى الغضب وانطلاق لسانه بما لا يطاق من القول، وكانوا يذكرون إقامته في المدينة ورحلته إلى قسطنطينية وزيارته للأندلس، وأنه لا يقنع بهذه المكتبة وإنما ينفق أكثر وقته في دار الكتب قارئًا أو ناسخًا.','ثم كانوا بعد ذلك متضاحكين قصته الكبرى تلك التي شغلته بالناس وشغلت الناس به، وهي رأيه في أن «عمر» مصروف لا ممنوع من الصرف.','وكان الصبي يسمع حديث «عمر» هذا فلا يفهم منه شيئًا أول الأمر، ولكنه لم يلبث أن فهمه في وضوح حين تقدم في درس النحو وعرف الصرف والممنوع من الصرف. وكان أولئك الشباب يذكرون مناظرات الشيخ مع جماعات من علماء الأزهر في صرف «عمر» هذا أو منعه من الصرف، ويتحدثون ضاحكين بأن العلماء اجتمعوا للشيخ ذات يوم في الأزهر برئاسة شيخ الجامع فطلبوا إليه أن يعرض عليهم رأيه في صرف عمر.','فقال الشيخ في لهجته المغربية المتحضرة: لا أعرض عليكم هذا الرأي حتى تجلسوا مني مجلس التلاميذ من الأستاذ، فتردد الشيوخ، ولكن واحدًا منهم ماكرًا ماهرًا نهض عن مجلسه وسعى حتى كان بين يدي الشيخ فجلس على الأرض متربعًا، وأخذ الشيخ في عرض رأيه فقال: أنشد الخليل: «يا أيها الزاري على عُمَرٍ ... قد قلت فيه غير ما تعلم».','قال الشيخ الجالس مجلس التلميذ بصوته الماكر النحيف: لقد رأيت الخليل أمس فأنشدني البيت على هذا النحو «يا أيها الزاري على عُمَرَ». ولم يدعه الشنقيطي يتم إنشاده، وإنما قطع عليه الإنشاد محتدًّا وهو يقول: كذبت! لقد مات الخليل منذ قرون طويلة فكيف يمكن لقاء الموتى؟! وجعل بعد ذلك يُشهد الشيوخ على تعمد صاحبهم للكذب وعلى جهله بالنحو والعروض. وضحك القوم وتفرق المجلس دون أن يقضى في أمر «عمر» أممنوع من الصرف كما يقول النحاة أم مصروف كما يقول هذا الشيخ الغريب. وكان الصبي يسمع هذا الكلام فيحفظه ويجد اللذة فيما فهم منه ويعجب بما لم يفهم.','وكان الشيخ يقرأ لبعض الطلاب هذه القصائد التي تعرف بالمعلقات. وكان أخو الصبي وبعض أصدقائه يسمعون هذا الدرس في يوم الخميس أو في يوم الجمعة من كل أسبوع، وكانوا يعدون هذا الدرس كغيره من الدروس. وكذلك سمع الصبي لأول مرة: «قفا نبك من ذكرى حبيب ومنزل ... بسقط اللوى بين الدخول فحومل».','وما أسرع ما انصرف هؤلاء الطلاب الكبار عن هذا الدرس الذي لم يسيغوه! ولكن الصبي حاول أن يحفظ المعلقات، فحفظ منها معلقة امرئ القيس ومعلقة طرفة. كان يردد الأبيات بصوت مرتفع والصبي يسمع فيحفظ، ثم لم يلبث أن أشرك الصبي معه في الحفظ. ولكنه لم يتجاوز هاتين المعلقتين وانصرف إلى دروسه الأزهرية الأخرى. واستقرت المعلقتان في نفس الصبي يحفظهما ولا يفهم منهما إلا قليلًا.','وكان هؤلاء الطلاب يتحدثون عن درس آخر كان يلقى في الأزهر يُعلِّم الأزهريين صناعة الإنشاء. وكان يلقيه شيخ سوري من خاصة الأستاذ الإمام، وقد اختلف إليه هؤلاء الطلاب فاشتروا الدفاتر وكتبوا موضوعات الإنشاء، ولكنهم عدلوا عنه بعد قليل كما عدلوا عن درس المعلقات.','وأقبل أخو الصبي ذات يوم ومعه مقامات الحريري، فجعل بعضها يحفظ رافعًا صوته بالقراءة والصبي يحفظ صامتًا، ثم أشركه في الحفظ حتى حفظا عشر مقامات. ثم انصرف الشيخ الفتى إلى الأصول والفقه والتوحيد كما انصرف عن المعلقات ودرس الإنشاء.','وأقبل مرة أخرى ومعه كتاب ضخم يسمى نهج البلاغة فيه خطب الإمام علي وقد شرحه الأستاذ الإمام نفسه. فجعل يحفظ من هذه الخطب ويحفظ الصبي معه، ثم أعرض عن هذا الكتاب كما أعرض عن غيره بعد أن حفظ الصبي طائفة من الخطب.','وصنع الشيخ الفتى هذا الصنيع نفسه بمقامات بديع الزمان الهمذاني. ولم ينس الصبي قط قصيدة أبي فراس: «أراك عصيَّ الدمع شيمتك الصبر ... أما للهوى نهي عليك ولا أمر».','وفي ذات يوم من أول العام الدراسي أقبل أولئك الشباب متحمسين أشد التحمس لدرس جديد يلقى في الضحى في الرواق العباسي، ويلقيه الشيخ سيد المرصفي في الأدب، وسمعوا ديوان الحماسة.','وكانوا قد فتنوا بهذا الدرس حين سمعوه فلم يعودوا إلى غرفاتهم حتى اشتروا هذا الديوان، وأزمعوا أن يحضروا الدرس وأن يعنوا به وأن يحفظوا الديوان نفسه. وأسرع أخو الصبي كعادته فاشترى شرح التبريزي لديوان الحماسة وجلده تجليدًا ظريفًا. وقد جعل أخو الصبي يحفظ ديوان الحماسة ويحفظه لأخيه، وربما قرأ عليه شيئًا منه.','ولكن أولئك الشباب لم يلبثوا أن أعرضوا عن هذا الدرس كما أعرضوا عن غيره من دروس الأدب، لأنهم لم يروه جدًّا، ولأنه لم يكن من الدروس الأساسية في الأزهر وإنما كان درسًا إضافيًّا من هذه الدروس التي أنشأها الأستاذ الإمام وكانت تسمى دروس العلوم الحديثة، ومنها الجغرافيا والحساب والأدب. ولأن الشيخ كان يسخر منهم فيسرف في السخرية ويعبث بهم فيغلو في العبث.','وكانوا مع ذلك حراصًا على ألا يحضروا هذا الدرس لأن الأستاذ الإمام كان يحميه، ولأن الشيخ كان مقربًا من الأستاذ الإمام، ينتهز كل فرصة لينشئ في مدحه قصيدة يرفعها إليه ثم يمليها على الطلاب، ويأخذ بعضهم بحفظها على أنها من جيد الشعر وروائعه.','وقد بذلوا ما استطاعوا من الجهد للمواظبة على هذا الدرس، ولكنهم لم يطيقوا عليه صبرًا فانصرفوا عنه وعادوا إلى شايهم يستمتعون به في الضحى على مهل. وانقطع عن صاحبنا ذكر الأدب بعد أن حفظ من ديوان الحماسة جزءًا صالحًا.','ثم أشيع ذات يوم أن الشيخ المرصفي سيخصص يومين من أيام الأسبوع لقراءة المفصل للزمخشري في النحو. فسعى صاحبنا إلى هذا الدرس فسمع للشيخ مرة ومرة حتى أحبه وكلف به، وحضر درس الأدب في أيامه من الأسبوع، ولزم الشيخ منذ ذلك الوقت. وكان الصبي قوي الذاكرة، فكان لا يسمع من الشيخ كلمة إلا حفظها، ولا رأيًا إلا وعاه، ولا تفسيرًا إلا قيده في نفسه.'],
sum:['سمع الصبي في القاهرة حديث الأدب من الطلاب الكبار عن الشيخ الشنقيطي ومناظرته في صرف «عمر».','حفظ مع أخيه معلقتي امرئ القيس وطرفة، وعشر مقامات من الحريري، وطائفة من خطب نهج البلاغة.','انصرف الطلاب الكبار عن دروس الأدب الإضافية وبقي الصبي، فلزم الشيخ المرصفي.'],
qb:[
Q(1,'ما المعلقتان اللتان حفظهما الصبي من درس الشيخ الشنقيطي؟',['معلقتا امرئ القيس وطرفة','معلقتا زهير وعنترة','معلقتا لبيد وعمرو','المعلقات السبع كلها'],0,['صحيح.','لم تذكرا.','لم تذكرا.','لم يتجاوز اثنتين.'],''),
Q(2,'ما موضوع قصة الشيخ الشنقيطي مع علماء الأزهر؟',['رأيه في أن «عمر» مصروف لا ممنوع من الصرف','رأيه في الفقه','رأيه في الحديث','رأيه في العروض فقط'],0,['صحيح.','لا.','لا.','العروض ذُكر في اتهامه لضيفه فقط.'],''),
Q(2,'كم مقامة من مقامات الحريري حفظها الصبي مع أخيه؟',['عشر مقامات','مقامة واحدة','خمسون','لم يحفظ'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(2,'ماذا كان في كتاب «نهج البلاغة» الذي حفظ الصبي منه؟',['خطب الإمام علي رضي الله عنه وقد شرحه الأستاذ الإمام','قصائد الحماسة','المقامات','متون النحو'],0,['صحيح.','ديوان الحماسة كتاب آخر.','المقامات كتاب آخر.','لا.'],''),
Q(3,'لماذا أعرض الطلاب الكبار عن درس الأدب الإضافي؟',['لم يروه جدًّا ولم يكن من الدروس الأساسية وكان الشيخ يسخر منهم','لأنه صعب','لأنه بعيد','لأنه مدفوع'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(3,'ماذا فعل الصبي حين أُشيع أن الشيخ المرصفي سيقرأ المفصل للزمخشري؟',['سعى إلى الدرس وأحب الشيخ ولزمه','أعرض','سافر','سخر منه'],0,['صحيح.','عكس النص.','لا.','لا.'],'')]});
})();


;
/* ===== ar100.js ===== */
(function(){const Q=BQ; const L=SUBJ_AR.units.find(u=>u.id==='a24').lessons;
const c=L.find(l=>l.t==='إقبال الصبي على الأدب');
c.long.push('وكثيرًا ما كان يعرض البيت وفيه كلمة قد مضى تفسيرها أو إشارة إلى قصة قد قصها الشيخ فيما قدم من درسه، فكان صاحبنا يعيد على الشيخ ما حفظ من قصصه وتفسيره وما قيد من آرائه وخواطره وتقده لصاحب الحماسة وشراحها، وتصحيحه لرواية أبي تمام، وإكماله للمقطوعات التي كان أبو تمام يرويها.','وكان الشيخ يحب الفتى ويكلف به، ويوجه إليه الحديث في أثناء الدرس، ويدعوه إليه بعد الدرس فيصحبه إلى باب الأزهر ثم يدعوه إلى أن يصحبه في بعض الطريق، وقد دعاه ذات يوم إلى أن يبعد معه في السير حتى انتهى الشيخ وتلاميذه إلى قهوة فجلسوا فيها، وكان هذا أول عهد الفتى بالقهوات. وقد طال المجلس منذ صليت الظهر حتى دعا المؤذن إلى صلاة العصر، وعاد الفتى سعيدًا مغتبطًا قوي الأمل شديد النشاط.','ولم يكن للشيخ حديث إلى تلاميذه إذا تجاوز درس الأدب إلا الأزهر وشيوخه وسوء مناهج التعليم فيه. وكان الشيخ قاسيًا إذا طرق هذا الموضوع، وكان نقده لازعًا وتشنيعه على أساتذته وزملائه أليمًا حقًّا، ولكنه كان يجد من نفوس تلاميذه هوى، وكان يؤثر في نفس هذا الفتى خاصة تأثير أبلغ وأعمقه.','وإذا الفتى يُؤثِر هذا الدرس على غيره من الدروس شيئًا فشيئًا، ويختص اثنين من التلاميذ المقربين إلى الشيخ بمودته ثم بوقته. وإذا هم يلتقون إذا كان الضحى فيسمعون للشيخ، ثم يذهبون إلى دار الكتب فيقرؤون فيها الأدب القديم، ثم يعودون إلى الأزهر بعد العصر فيجلسون في هذا المر بين الإدارة والرواق العباسي، فيتحدثون عن شيخهم وعما قرؤوا في دار الكتب، ويعبثون بشيوخهم الآخرين، ويعبثون بالداخلين والخارجين من الشيوخ والطلاب. فإذا صليت المغرب دخلوا الرواق العباسي فسمعوا درس الشيخ بخيت الذي كان يقرأ في تفسير القرآن مكان الأستاذ الإمام بعد أن توفي.','وما أعرف شيئًا يدفع النفوس، ولا سيما النفوس الناشئة، إلى الحرية والإسراف فيها أحيانًا كالأدب. وكان الشيخ المرصفي يدرس لتلاميذه حين كان يفسر لهم الحماسة أو يفسر لهم الكامل نقد حر للشاعر أولًا وللراوي ثانيًا وللشرح بعد ذلك، وللغويين على اختلافهم بعد أولئك وهؤلاء. ثم امتحان للذوق ورياضة له على تعرف باطن الجمال في الشعر أو النثر، في المعنى جملة وتفصيلًا، وفي الوزن والقافية وفي مكان الكلمة بين أخواتها.','ثم اختبار للذوق الحديث في هذه البيئة التي كان يلقى فيها الدرس، وموازنة بين غلظة الذوق الأزهري ورقة الذوق القديم، وبين كلال العقل الأزهري ونفاذ العقل القديم، وانتهاء به كل هذا إلى تحطيم القيود الأزهرية جملة، وإلى الثورة على الشيوخ في علمهم وذوقهم وفي سيرتهم وأحاديثهم بالحق في كثير من الأحيان، والإسراف والتجني في بعض الأحيان.','ومن أجل هذا لم يثبت حول الشيخ من تلاميذه الذين كثروا أول الأمر إلا نفر قليل، وامتاز منهم هؤلاء الثلاثة خاصة؛ فكونوا عصبة صغيرة ولكنها لم تلبث أن بعد صوتها في الأزهر، وتسامع بها الطلاب والشيوخ، وتسامعوا خاصة بنقدها للأزهر وثورتها على التقاليد، وبما كانت تنظم من الشعر في هجاء الشيوخ والطلاب، وإذا هي بغيضة إلى الأزهريين مهيبة منهم في وقت واحد.','ولم يكن الشيخ أستاذًا فحسب، ولكنه كان أديبًا أيضًا، ومعنى ذلك أنه كان يصطنع وقار العلماء إذا لقي الناس أو جلس للتعليم في الأزهر، فإذا خلا إلى أصدقائه وخاصته عاش معهم عيشة الأديب، فتحدث في حرية مطلقة عن كل إنسان وعن كل موضوع، وروى لخاصته من شعر القدماء ونثرهم وسيرتهم ما يثبت أنهم كانوا أحرارًا مثله، يقولون في كل شيء وفي كل إنسان لا متنطعين ولا متحفظين كما كان يقول.','وكان أيسر شيء وأهونه أن يذهب الطلاب مذهب شيخهم، ولا سيما إذا أحبوه وأكبروه، ورأوا فيه المثل الأعلى للصبر على المكروه والرضا بالقليل، والتعفف عما لا يليق بالعلماء وأصحاب السلطان.','وكان تلاميذ الشيخ يرون منه ذلك رأي العين ويلمسونه بأيديهم ويعيشون معه، في حين كانوا يزورونه في منزله ذلك المتهدم الخرب القديم في حارة قذرة من حارات باب البحر يقال لها «حارة الركراكي». هناك في أقصى هذه الحارة بيت قدر متهدم يسكنه الشيخ، تدخل فيه من بابه فإذا أنت في ممر ضيق رطب تنبعث فيه روائح كريهة، قد خلا من كل شيء إلا هذه الدكة الخشبية الضيقة الطويلة العارية قد أسندت إلى حائط يتساقط منه التراب.','وكان الشيخ ينزل لتلاميذه فيجلس معهم على هذه الدكة ولكنه يجلس راضيًا مطمئنًا، يسمع لهم باسمًا ويتحدث إليهم أرق الحديث وأعذبه وأصفاه وأبرأه من التكلف. وربما كان مشغولًا حين يقبل تلاميذه لزيارته، فيدعوهم إلى غرفته فيصعدون إليها في سلم متهدم، حتى إذا بلغوها دخلوا على شيخ منحن قد جلس على الأرض ومن حوله عشرات الكتب يبحث فيها عن مقطوعة يريد أن يتمها، أو بيت يريد أن يفسره، أو لفظ يريد أن يحققه، وعن يمينه أدوات القهوة. فإذا دخلوا عليه لم يقم لهم وإنما تلقاهم مستبشرًا فرحًا، ثم دعاهم إلى الجلوس حيث يستطيعون ودعا أحدهم إلى صنع القهوة وإدارتها عليه وعليهم.','ولم ينس الفتى وأحد صديقيه أنهما زارا الشيخ ذات يوم حين صليت العصر، فلما صعدا إليه لقيا شيخًا قد جلس على فراش متواضع ألقى في الدهليز، وإلى جانبيه امرأة محطمة قد انحنت حتى كاد رأسها يبلغ الأرض والشيخ يطعمها بيده. فلما رأى تلميذيه هش لهما وأمرهما أن ينتظراه في غرفته شيئًا. ثم أقبل عليهما بعد حين وهو يقول ضاحكًا راضي النفس: «كنت أعشى أمي».','وكان هذا الشيخ إذا خرج من داره صورة الوقار والدعة وأمن النفس وطمأنينة القلب وصفاء الضمير. وكان صورة الغنى واليسار. ولكن تلاميذه وخاصته كانوا يعلمون حق العلم أنه كان من أشد الناس فقرًا وأضيقهم يدًا، وأنه كان ينفق الأسبوع أو الأسابيع لا يطعم إلا خبز الجراية يغمسه في شيء من الملح، وكان على ذلك يعلم ابنه تعليمًا ممتازًا، ويرعى غيره من أبنائه الذين كانوا يطلبون العلم في الأزهر رعاية حسنة، ويدلل ابنته تدليلًا مؤثرًا.','وكان تلاميذه يرون ويشاركونه في حياته تلك البائسة الحرة الممتازة، وكانوا يرون ويسمعون من أمر شيوخ آخرين ما كان يملأ قلوبهم غيظًا وحقدًا، ونفوسهم ازدراء واحتقارًا. فأي غرابة في أن يقتنوا بشيخهم ويتأثروا في سيرته وفي مذهبه وفي ازدرائه للأزهريين وثورته على ما لهم من تقاليد!','ولم ينكر تلاميذ الشيخ عليه في ذلك العهد إلا أنه انحرف ذات يوم عن الوفاء للأستاذ الإمام حين تولى الشيخ الشربيني مشيخة الأزهر، فنظم قصيدة يمدح فيها الشيخ الجديد، وكان تلميذًا للشيخ ومحبًّا له. وكان الشيخ الشربيني خليق بالحب والإعجاب. وأملى الشيخ المرصفي على تلاميذه قصيدة سماها ثمانية المعلقات، والتي عارض بها قصيدة طرفة. فلما فرغ من إملائها والتف حوله تلاميذه، مضى في الثناء على أستاذه، وعرض بالأستاذ الإمام شيئًا، فرده بعض تلاميذه في رفق، فارتد أسفًا خجلًا واستغفر الله من خطيئته.','وكذلك اندفع هؤلاء التلاميذ فيما دفعهم إليه حبهم للشيخ وتأثرهم به، فأسرفوا على أنفسهم وعلى شيخهم أيضًا. ولم يكتفوا بهذا العبث الذي كانوا يعبثونه بالشيوخ والطلاب، ولكنهم جعلوا يجهرون بقراءة الكتب القديمة وتفضيلها على الكتب الأزهرية، يقرؤون كتاب سيبويه أو كتاب المفصل في النحو، ويقرؤون كتابي عبد القاهر الجرجاني في البلاغة، ويقرؤون دواوين الشعراء لا يتحرجون في اختيار هذه الدواوين ولا في الجهر بإنشاد ما كان فيها من شعر المجون أحيانًا في الأزهر، ويقلدون هذا الشعر ويتناشدون ما ينشئون إذا التقوا. والطلاب ينظرون إليهم شزرًا ويتربصون بهم الدوائر وينتهزون بهم الفرص.','وإن فتيانًا الثلاثة لقي مجلسهم حول الشيخ عبد الحكم عطا وإذا هم يُدعون إلى حجرة شيخ الجامع، فيذهبون واجمين لا يفهمون شيئًا. فإذا دخلوا على الشيخ «حسونة» لم يجدوه وحده وإنما وجدوا من حوله...');
c.sum.push('أحب الشيخ المرصفي الفتى وكان يصحبه ويحدثه، فصار الفتى وصديقان يلزمونه.','كان الشيخ ينقد الأزهر وشيوخه ويحرر تلاميذه من التقاليد، فكونوا عصبة صغيرة بغيضة إلى الأزهريين.','عاش الشيخ فقيرًا في منزل متهدم، ورأى تلاميذه فيه المثل الأعلى للصبر والتعفف.','أسرف التلاميذ في العبث بالشيوخ وفي قراءة الكتب القديمة، فدعوا إلى حجرة شيخ الجامع.');
c.qb.push(
Q(2,'ما أثر درس الأدب في نفوس الطلاب الناشئين كما يرى الكاتب؟',['يدفعها إلى الحرية والإسراف فيها أحيانًا','يزيدها خوفًا','يبعدها عن الأزهر فقط','لا أثر له'],0,['صحيح.','عكس النص.','لا.','لا.'],''),
Q(2,'أين كان يسكن الشيخ المرصفي؟',['في بيت متهدم خرب في حارة قذرة من حارات باب البحر','في قصر','في الريف','في دار الكتب'],0,['صحيح.','عكس النص.','لا.','لا.'],''),
Q(3,'ما التناقض بين صورة الشيخ خارج داره وحقيقته؟',['يظهر وقورًا غنيًّا وهو في الواقع شديد الفقر','فقير في الظاهر وغني في الحقيقة','عالم ظاهرًا وجاهل حقيقة','لا تناقض'],0,['صحيح.','عكس النص.','لا.','لا.'],''),
Q(3,'ماذا كان الشيخ يعلم ابنه رغم فقره؟',['تعليمًا ممتازًا','لا شيء','الحرف','التجارة'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(3,'لماذا كانت عصبة الشيخ بغيضة مهيبة للأزهريين؟',['لنقدها للأزهر وثورتها على التقاليد وهجائها شيوخه وطلابه بالشعر','لثرائها','لكثرة عددها','لتقواها'],0,['صحيح.','لا.','كانت قليلة العدد.','لا.'],''),
Q(3,'ما الذي أنكره التلاميذ على شيخهم في ذلك العهد؟',['مدحه الشيخ الشربيني عند توليه المشيخة وانحرافه عن وفائه للأستاذ الإمام','فقره','تدريسه','ضحكه'],0,['صحيح.','لا.','لا.','لا.'],''));
})();


;
/* ===== ar101.js ===== */
(function(){const Q=BQ; const L=SUBJ_AR.units.find(u=>u.id==='a24').lessons;
const c=L.find(l=>l.t==='إقبال الصبي على الأدب');
c.long[c.long.length-1]=c.long[c.long.length-1].replace('وجدوا من حوله...','وجدوا من حوله أعضاء مجلس إدارة الأزهر وهم من كبار العلماء، فيهم الشيخ بخيت والشيخ محمد حسنين العدوي والشيخ راضي وآخرون. ويلقاهم الشيخ متجهمًا، ثم يأمر رضوان رئيس المنشدين أن يدعو من عنده من الطلاب.');
c.long.push('فيقبل جماعة من الطلاب فيسألهم الشيخ عما عندهم، ويتقدم أحدهم فيتهم هؤلاء الفتية بالكفر لمقالتهم في الحجاج، ثم يقص من أمرهم الأعاجيب. وكان هذا الطالب ماهرًا حقًّا؛ فقد أحصى على هؤلاء الفتية كثيرًا جدًّا مما كانوا يعيبون به الشيوخ، وشهد طلاب آخرون بصدق هذا الطالب في كل ما قاله، وسئل الفتية فلم ينكروا مما سمعوا شيئًا.','لكن الشيخ لم يحاورهم ولم يداورهم، وإنما دعا إليه رضوان فأمره في شدة بمحو أسماء هؤلاء الطلاب الثلاثة من الأزهر، لأنه لا يريد مثل هذا الكلام الفارغ. فخرجوا وجلين وقد سقط في أيديهم لا يعرفون ماذا يصنعون، ولكيف يصورون هذه القصة لأهلهم.','فانصرف الشيخ محزونًا ومضى معه تلاميذه الثلاثة خجلين وجلين. حتى إذا كانوا في بعض الطريق خطر لهم أن يذهبوا إلى الشيخ بخيت ليستعطفوه ويوسطوه عند شيخ الجامع، فلما أدخلوا عليه عرفهم فتلقاهم ضاحكًا ثم سألهم عن جلية أمرهم في فتور، فلما أخذوا يدافعون عن أنفسهم قال لهم في فتور أيضًا: ولكنكم تدرسون الكامل للمبرد، وقد كان المبرد من المعتزلة، فدرس كتابه إثم. وهناك نسي الفتية أنهم جاؤوا مستعطفين وأخذوا يجادلون الشيخ حتى أحفظوه، وانصرفوا عنه وقد ملأهم الغضب وملأهم اليأس.','ولقوا شيخهم من الغد، فأنبأهم بأن شيخ الجامع قد حظر عليه قراءة الكامل وكلفه قراءة المغني لابن هشام، ونقله من الرواق العباسي إلى عمود في داخل الأزهر. ثم جعل الأستاذ يعبث بشيخ الجامع، ويزعم لتلاميذه أنه لم يخلق للعلم ولا للمشيخة، وإنما خلق ليبيع العسل الأسود في سرياقوس. وكان قد فقد أسنانه فكان ينطق السين ثاء.','ولكن بائع سرياقوس هذا كان شديدًا حازمًا وكان مهيبًا صارمًا يخافه الشيوخ جميعًا ومنهم الشيخ المرصفي؛ فقد أخذ يقرأ كتاب المغني، وذهب إليه تلاميذه مطمئنين. وكان تلاميذه يسمعون منه كلمة ما يمر بها الشيخ فيقول: «لا، لا، عاوزين ناكل عيش». ولم يكن الفتى يعرف أنه حزن كما حزن حين سمع هذه الجملة من أستاذه، فانصرف عنه ومعه صديقاه وإن قلوبهم ليملؤها حزن عميق.','على أنهم لم يرضوا بهذه العقوبة، وإنما فكروا في الطريق التي يجب أن يسلكوها ليرفعوا عن أنفسهم هذا الظلم. فأما أحدهم فقد آثر العافية وفارق صاحبيه واتخذ لنفسه مجلسًا في جامع المؤيد بمعزل من العدو والصديق. وأما الآخر فقص الأمر على أبيه، وجعل أبوه يسعى في إصلاح شأن ابنه. وأما الفتى فلم يحتج إلى أن يقص الأمر على أخيه، فقد انتهى الأمر إلى أخيه من طريق لا يعرفها، ولكن أخاه لم يلمه ولم يعنف عليه، وإنما قال له: «أنت وما تشاء فستجني ثمرة هذا العبث وستجدها شديدة المرارة».','ولكن الفتى لم يكن يعرف رفقًا ولا لينًا، فلم يسع إلى أحد ولم يتوسل إلى الشيخ بأحد، وإنما كتب مقالًا عنيفًا يهاجم فيه الأزهر كله وشيخ الأزهر خاصة، وذهب بمقاله إلى مدير الجريدة فتلقاه لقاء حسنًا فيه كثير من العطف والإشفاق. وقرأ المقال ثم دفعه ضاحكًا إلى صديق له كان في مجلسه يومئذ، فألقى الصديق نظرة على المقال ثم قال غاضبًا: لو لم تكن قد عوقبت على ما جنيت من ذنب لكانت هذه المقالة وحدها كافية لعقابك.','فقال مدير الجريدة مترفقًا: إن الذي يحدثك هو حسن صبري مفتش العلوم الحديثة في الأزهر. ثم قال له: أتريد أن تشتم الشيخ وتعيب الأزهر، أم تريد أن يرفع عنك هذا العقاب؟ قال الفتى: بل أريد أن يرفع عني هذا العقاب وأن أستمتع بحقي في الحرية. قال مدير الجريدة: فدعني إذن هذه القصة وانصرف راشدًا.','وقد انصرف الفتى، ثم لم يلبث أن تبين وتبين معه صاحباه أن شيخ الجامع لم يعاقبهم ولم يمح أسماءهم من سجلات الأزهر، وإنما أراد تخويفهم ليس غير. ومنذ ذلك الوقت اتصل الفتى بمدير الجريدة وجعل يتردد عليه حتى جاء وقت كان يلقاه فيه كل يوم.','وفي مكتب مدير الجريدة ظفر الفتى بشيء طالما تمناه، وهو أن يتصل ببيئة الطرابيش بعد أن سئم بيئة العمائم، ولكنه اتصل من بيئة الطرابيش بأرقاها منزلة وأثراها ثراءً، وكان وهو فقير متوسط الحال في أسرته سيئ الحال جدًّا إذا قام في القاهرة. فأتاح له ذلك أن يفكر فيما يكون من هذه الفروق الحائلة بين الأغنياء المترفين والفقراء البائسين.');
c.sum.push('أمر شيخ الجامع بمحو أسماء الفتية الثلاثة ثم تبين أنه أراد تخويفهم فقط، ونقل الشيخ المرصفي إلى عمود آخر.','انفض الرفاق، وكتب الفتى مقالًا عنيفًا ضد الأزهر، فاتصل بمدير الجريدة.','وجد الفتى في بيئة الطرابيش عالمًا جديدًا وفكر في الفروق بين الأغنياء والفقراء.');
c.qb.push(
Q(2,'ماذا فعل شيخ الجامع بالفتية الثلاثة؟',['أمر بمحو أسمائهم، ثم تبين أنه أراد تخويفهم فقط','طردهم نهائيًّا','كافأهم','سجنهم'],0,['صحيح.','لم يحدث فعلًا.','لا.','لا.'],''),
Q(2,'ماذا فعل الشيخ بخيت حين ذهبوا إليه ليستعطفوه؟',['استقبلهم ضاحكًا ثم احتد عليهم لدرسهم الكامل للمبرد المعتزلي','وسط لهم','أعفاهم','طردهم دون سماع'],0,['صحيح.','لم يتوسط.','لا.','استمع إليهم أولًا.'],''),
Q(3,'ما العقوبة التي نزلت بالشيخ المرصفي؟',['حظرت عليه قراءة الكامل وكلف قراءة المغني ونقل إلى عمود داخل الأزهر','طرد من الأزهر','سجن','رفع راتبه'],0,['صحيح.','لا.','لا.','لا.'],''),
Q(3,'كيف تصرف الرفاق الثلاثة بعد العقوبة؟',['آثر أحدهم العافية، وسعى أبو الثاني لإصلاح شأنه، وكتب الفتى مقالًا عنيفًا','اتفقوا جميعًا','سافروا','اعتذروا للشيخ'],0,['صحيح.','لم يتفقوا.','لا.','لا.'],''),
Q(3,'بم قال أخو الفتى حين علم بالأمر؟',['إنه سيجني ثمرة هذا العبث وستكون شديدة المرارة، ولم يعنفه','عنفه','ضربه','لم يعلم'],0,['صحيح.','لم يعنف عليه.','لا.','علم من طريق لا يعرفها الفتى.'],''),
Q(3,'ماذا رأى الفتى في بيئة الطرابيش؟',['اتصل بأثرى الناس وفكر في الفروق بين الأغنياء والفقراء','رأى فقرًا','لم يرَ شيئًا','رأى بيئة العمائم'],0,['صحيح.','لا.','لا.','سئم بيئة العمائم.'],''));
})();


;
/* ===== ar102.js ===== */
(function(){const Q=BQ; const L=SUBJ_AR.units.find(u=>u.id==='a24').lessons;
L.push({t:'مراجعة عامة على «الأيام»',
long:['هذه مراجعة تجمع محاور الجزء الثاني: وحدة الصبي في القاهرة وعلاقته بأخيه، انتسابه للأزهر، رفيقه ابن خالته، تغير حياته، عودته إلى القرية وتمرده على «دلائل الخيرات»، ثم إقباله على الأدب ولزومه الشيخ المرصفي وما جرّه ذلك عليه.','من محاور الأسئلة العامة: ملاءمة عنوان الكتاب لسيرة مؤلفه، واقتراح عنوان بديل مع بيان السبب، والفصل الذي استأثر باهتمامك ولماذا، وما يميز شخصية طه حسين، وما يتوافر اليوم لذوي الحاجات الخاصة من رعاية، وأسلوبه الواضح ولغته السلسة، وموازنته بين الأصالة والمعاصرة، والمقارنة بين طلاب العلم قديمًا وحديثًا، وعلاقات الصبي بأسرته وزملائه، وجهود الحكومة في النهوض بالتعليم الجامعي، وما اتسمت به حياته من الحدة والاندفاع.','وفي وصف غرفة الصبي في الجزء الأول: «الدهليز» يقصد به المر، والمرافق المادية للبيت هي الحجرات، والمسكن مكون من غرفتين أو أكثر حسب النص، و«رائق الطعام» يدل على لين العيش.'],
sum:['مراجعة لمحاور الجزء الثاني.','تدريب على الأسئلة العامة: العنوان، الأسلوب، الأصالة والمعاصرة، ذوو الحاجات الخاصة.'],
qb:[
Q(2,'أي الخصال تميز أسلوب طه حسين كما في الأسئلة العامة؟',['أسلوب واضح ولغة سلسة طبيعية ومفردات غزيرة','أسلوب مغلق','لغة عامية','ألفاظ غريبة'],0,['صحيح.','عكس الوصف.','لا.','لا.'],''),
Q(2,'ما المقصود بالدهليز في وصف مسكن الصبي؟',['المر','السلم','المدخل فقط','الطريق'],0,['صحيح؛ المر الممتد قبل الغرفة.','لا.','لا.','لا.'],''),
Q(3,'ما الذي تدل عليه عبارة «بعض رقائق الطعام» في الوصف؟',['لين العيش','قلة الطعام','دقة الصنع','خشونة العيش'],0,['صحيح.','لا.','لا.','عكس المعنى.'],''),
Q(3,'ما الذي يتصل بموازنة طه حسين بين الأصالة والمعاصرة في سيرته؟',['تمسكه بالتراث القديم مع تطلعه إلى العلوم الحديثة والتحرر من القيود','رفضه التراث كله','قبوله القديم فقط','انعزاله'],0,['صحيح؛ ظهر في أدب القدماء وثورته على الجمود.','لا.','لا.','لا.'],'')]});
})();


;
/* ===== ar_new1.js ===== */
// Arabic lessons written from standard Arabic spelling/grammar rules (pending review against the user's teacher source). Lessons 1-3 of 9.
window.AR_NEW=window.AR_NEW||{};
(function(){
const Q=(lv,q,o,a,why,ox)=>({lv,q,o,a,why,ox});
const SRC='مكتوب من القواعد المعروفة ومراجعته على مصدر المعلم قيد الانتظار (من إعداد التطبيق، ليس من الكتاب الرسمي)';
AR_NEW['اللام الشمسية واللام القمرية']={t:'اللام الشمسية واللام القمرية',src:SRC,
long:[
'<b>الفكرة:</b> تدخل «أل» التعريف على الاسم فتعرّفه، مثل: كتاب ← الكتاب. ولام «أل» لها حالتان في النطق: تُنطق واضحة، أو لا تُنطق ويُشدَّد الحرف الذي بعدها. وفي الكتابة تُكتب اللام دائمًا.',
'<b>اللام القمرية:</b> هي اللام التي تُنطق واضحة ويكون ما بعدها ساكنًا، إذا جاء بعدها حرف من هذه الحروف الأربعة عشر: <b>أ ب ج ح خ ع غ ف ق ك م و ه ي</b>. ويجمعها قولك: «ابغ حجك وخف عقيمه». أمثلة: الْقَمَر، الْكِتَاب، الْجَبَل، الْحَيَاة، الْغَد، الْيَد.',
'<b>اللام الشمسية:</b> هي اللام التي لا تُنطق ويُشدَّد الحرف الذي بعدها، إذا جاء بعدها حرف من الحروف الأربعة عشر الباقية: <b>ت ث د ذ ر ز س ش ص ض ط ظ ل ن</b>. أمثلة: الشَّمس (تُنطق: أَشْشَمس)، الطَّالِب، النُّور، الرَّجُل، السَّمَاء، الدَّرس.',
'<b>الكتابة:</b> نكتب اللام في الحالتين: الشمس والقمر. لكن في الشمسية نضع الشدّة على الحرف الذي بعد اللام عند الضبط: الشَّمس، وفي القمرية نضع السكون على اللام: الْقمر.',
'<b>حالات تستحق الانتباه:</b> (1) كلمة «اللَّيل» و«اللَّحم»: اللام الشمسية بعدها لام، فيلتقي لامان ويُشدَّد النطق. (2) همزة «أل» همزة وصل: تُنطق في بداية الكلام «الْكتاب»، وتسقط في وسطه: «قرأتُ الكتاب» فننطق «قرأتُلكتاب». (3) إذا سبق «أل» حرف مثل الواو أو الفاء أو الباء: «والشمس» تُنطق «وَشْشمس».',
'<b>شرح إضافي:</b> السبب أن الحروف الشمسية تخرج من طرف اللسان قرب مخرج اللام، فيسهل إدغام اللام فيها. أما الحروف القمرية فمخارجها بعيدة، فتبقى اللام واضحة. لذلك نسمّيها «شمسية» نسبة إلى الشمس لأن الحرف بعدها يُدغم، و«قمرية» نسبة إلى القمر لأن اللام فيها تظهر.'],
sum:['اللام القمرية تُنطق، وحروفها: أ ب ج ح خ ع غ ف ق ك م و ه ي (يجمعها: ابغ حجك وخف عقيمه).','اللام الشمسية لا تُنطق ويُشدَّد ما بعدها، وحروفها الأربعة عشر الباقية: ت ث د ذ ر ز س ش ص ض ط ظ ل ن.','تُكتب اللام في الحالتين.','طريقة الحكم: انظر إلى الحرف الذي بعد «أل»، فإن كان من الشمسية فاللام شمسية، وإلا فقمرية.'],
q:[],
qb:[
Q(1,'اللام في كلمة «الطالب»:',['قمرية','شمسية','زائدة','أصلية'],1,'الطاء من الحروف الشمسية فلا تُنطق اللام ويُشدَّد الطاء.',['القمرية حروفها: أ ب ج ح خ ع غ ف ق ك م و ه ي، وليس منها الطاء.','صحيح: الطاء من الحروف الشمسية.','اللام الزائدة نوع آخر لا علاقة له بهذا الدرس.','اللام الأصلية تكون جزءًا من بنية الكلمة، أما هنا فهي لام «أل» التعريف.']),
Q(1,'أي الكلمات التالية لامها قمرية؟',['النهر','الجبل','الصباح','الزهرة'],1,'الجيم من الحروف القمرية، أما النون والصاد والزاي فشمسية.',['النون شمسية.','صحيح: الجيم قمرية، فتُنطق اللام: الْجَبَل.','الصاد شمسية.','الزاي شمسية.']),
Q(1,'عدد الحروف الشمسية في اللغة العربية:',['10','12','14','16'],2,'الحروف الشمسية أربعة عشر حرفًا، والقمرية أربعة عشر حرفًا أيضًا، والمجموع 28.',['العدد أقل من الصحيح.','العدد أقل من الصحيح.','صحيح: 14 شمسية و14 قمرية.','العدد أكبر من الصحيح، فمجموع الحرفين 28 فقط.']),
Q(2,'كيف تُنطق كلمة «الرجل» عند البدء بها؟',['الْرَّجُل بلام واضحة','أَرْرَجُل بلا نطق للام وتشديد الراء','أَلْرَجُل بلام ساكنة وراء مخففة','أَرَجُل بحذف الراء'],1,'الراء شمسية، فتُدغم اللام فيها وتُنطق الراء مشددة.',['اللام تظهر في القمرية فقط، والراء شمسية.','صحيح: اللام لا تُنطق ويُشدَّد الراء.','هذا نطق القمرية، والراء ليست منها.','لا يُحذف حرف الراء، إنما تُدغم اللام فيه.']),
Q(2,'أي مجموعة كل كلماتها لامها شمسية؟',['الذهب، الزمن، السماء','الأرض، الذهب، النور','الليل، الكتاب، القلم','الشجرة، الحقل، التفاح'],0,'الذال والزاي والسين كلها حروف شمسية.',['صحيح: ذ، ز، س كلها شمسية.','الأرض لامها قمرية لأن الهمزة قمرية.','الكتاب والقلم لامهما قمرية (ك، ق).','الحقل لامها قمرية لأن الحاء قمرية.']),
Q(3,'في قولنا «والشمس والقمر» اللام في الكلمتين على الترتيب:',['شمسية ثم قمرية','قمرية ثم شمسية','شمسية ثم شمسية','قمرية ثم قمرية'],0,'الشين شمسية والقاف قمرية.',['صحيح: الشمس (ش) شمسية، والقمر (ق) قمرية.','هذا ترتيب معكوس.','القاف ليست من الشمسية.','الشين ليست من القمرية.'])
]};
AR_NEW['التاء المربوطة والتاء المفتوحة والهاء']={t:'التاء المربوطة والتاء المفتوحة والهاء',src:SRC,
long:[
'<b>الفكرة:</b> تنتهي بعض الكلمات بصوت التاء أو الهاء، وكل صوت له رسم يناسب نوع الكلمة. والمطلوب أن تعرف متى تكتب <b>ة</b> (مربوطة) ومتى تكتب <b>ت</b> (مفتوحة) ومتى تكتب <b>ه</b>.',
'<b>التاء المربوطة (ة):</b> تُنطق هاءً عند الوقف، وتُنطق تاءً عند الوصل بالحركة. تُكتب في آخر: (1) الاسم المفرد المؤنث: مدرسة، شجرة، فاطمة. (2) جمع التكسير الذي ينتهي بتاء مربوطة: قضاة، دعاة، رماة. (3) أسماء الأعلام المذكرة المختومة بها: حمزة، معاوية، طلحة. (4) صيغ المبالغة: علّامة، راوية. وعلامتها أن تتحول إلى تاء عند الإضافة أو التثنية: مدرستُك، مدرستان.',
'<b>التاء المفتوحة (ت):</b> تُكتب في: (1) الفعل ولواحقه: كتبتْ، كتبتَ، كتبتُ. (2) جمع المؤنث السالم: معلمات، مسلمات، سماوات. (3) الأسماء التي تاؤها أصلية من بنية الكلمة: بيت، وقت، صوت، زيت، حوت. (4) الاسم الذي قبل تائه ساكن صحيح: أخت، بنت. (5) بعض الحروف: ثمَّتَ، رُبَّتَ، لاتَ.',
'<b>الهاء (ه):</b> تُكتب في: (1) ضمير الغائب المفرد المذكر: كتابُه، رأيتُه، له. (2) الهاء الأصلية في بنية الكلمة: وجه، فقه، شبه، سفيه. (3) هاء السكت التي تُزاد للوقف: لِمَهْ، هيّه، واحَسْرتاهْ.',
'<b>حيلة للتفريق:</b> أضِف ضميرًا أو ثَنِّ الاسم. إن ظهرت <b>التاء</b> فالأصل مربوطة: «مدرسة ← مدرستُه/مدرستان». وإن بقيت <b>التاء ثابتة قبل</b> التثنية فهي أصلية مفتوحة: «بيت ← بيتان، بيتُه». وإن بدا الحرف الأخير <b>هاء</b> بالوقف ولا يتغير: «وجه ← وجهان» فهي هاء أصلية.',
'<b>شرح إضافي:</b> التمييز بين «ة» و«ه» مهم في المعنى: «كلمة» غير «كلمه»، فالأولى اسم مؤنث، والثانية خطأ إملائي. وكذلك «مدرسته» تعني «مدرسة + ضمير الهاء» أي أن التاء المربوطة صارت مفتوحة قبل الضمير، وهذا شائع في الامتحان.'],
sum:['التاء المربوطة ة: للمؤنث المفرد وجمع التكسير المنتهي بها وبعض الأعلام وصيغ المبالغة، وتتحول تاءً مع الإضافة.','التاء المفتوحة ت: في الفعل وجمع المؤنث السالم والأسماء الأصلية التاء (بيت، وقت) وأخت وبنت.','الهاء ه: ضمير الغائب، والهاء الأصلية (وجه، فقه)، وهاء السكت.','اختبار سريع: ثنِّ الكلمة، فإن ظهرت التاء مع التثنية بقيت مربوطة، وإن كانت تاء ثابتة فمفتوحة.'],
q:[],
qb:[
Q(1,'أي الكلمات تُكتب بتاء مربوطة؟',['بيت','مدرسة','وقت','صوت'],1,'«مدرسة» اسم مؤنث مفرد، وتصير «مدرستان» في التثنية. أما بيت ووقت وصوت فتاؤها أصلية.',['تاؤها أصلية من بنية الكلمة وتبقى في التثنية: بيتان.','صحيح: مؤنث مفرد، وتثنيتها مدرستان.','تاؤها أصلية: وقتان.','تاؤها أصلية: صوتان.']),
Q(1,'التاء في «معلمات» تُكتب:',['مربوطة','مفتوحة','هاء','ألفًا'],1,'جمع المؤنث السالم يُكتب بالتاء المفتوحة في آخره: معلمات.',['المربوطة تُكتب في المفرد المؤنث لا في جمع المؤنث السالم.','صحيح: جمع المؤنث السالم ينتهي بألف وتاء مفتوحة.','الهاء لا تُستعمل في جمع المؤنث السالم.','هذا ليس رسم التاء هنا.']),
Q(2,'اختر الكتابة الصحيحة:',['كتابه جميلة','كتابة جميلة','كتابت جميلة','كتابه جميله'],1,'«كتابة» اسم مؤنث مفرد (بمعنى الخط أو التأليف)، فتُكتب بتاء مربوطة، وصفتها «جميلة» كذلك.',['الهاء لا تصلح هنا: «كتابه» فيها ضمير يعود على مذكر، والصفة بعدها مؤنثة فلا تناسب.','صحيح: الاسم المؤنث ينتهي بتاء مربوطة، والصفة جميلة كذلك.','التاء المفتوحة لا تُكتب في المفرد المؤنث.','كلتا الكلمتين مكتوبتان بهاء بدل التاء المربوطة.']),
Q(2,'الهاء في «كتابُه» هي:',['تاء مربوطة','ضمير الغائب','هاء السكت','هاء أصلية'],1,'«كتابُه» = كتاب + ضمير الغائب المفرد المذكر (الهاء) في محل جر بالإضافة.',['لا تتحول إلى تاء، فالكلمة مذكرة والهاء ضمير.','صحيح: الهاء ضمير يدل على المفرد الغائب المذكر.','هاء السكت لا يتصل بها حركة قبلها بهذا الشكل ولا تدل على ضمير.','الهاء الأصلية جزء من الكلمة مثل «وجه»، أما هنا فالأصل «كتاب» ثم الضمير.']),
Q(2,'أي كلمة تُكتب بتاء مفتوحة؟',['شجرة','أخت','فاطمة','معلمة'],1,'«أخت» وبنت من الأسماء التي تُكتب بتاء مفتوحة لأن ما قبل تائها ساكن.',['مؤنث مفرد: تاؤها مربوطة.','صحيح: تاؤها مفتوحة وقبلها حرف ساكن صحيح.','اسم علم مؤنث مفرد: تاؤها مربوطة.','مؤنث مفرد: تاؤها مربوطة.']),
Q(3,'في الجملة: «سعدتُ بنجاحِه» الكلمة الأخيرة تُكتب بالهاء لأن:',['الاسم مؤنث','الهاء ضمير للمفرد الغائب','التاء مربوطة','للتفريق بين الأسماء'],1,'الأصل «نجاح» (مذكر) ثم الضمير «ه»؛ ولو كانت «نجاة» لكتبناها «نجاته» والتاء مفتوحة قبل الضمير.',['«نجاح» اسم مذكر.','صحيح: «نجاح» + ضمير الغائب، والهاء ضمير.','لا توجد تاء مربوطة في «نجاحه».','ليس هذا قاعدة إملائية صحيحة.'])
]};
AR_NEW['كتابة الهمزة المتوسطة والمتطرفة']={t:'كتابة الهمزة المتوسطة والمتطرفة',src:SRC,
long:[
'<b>الفكرة:</b> الهمزة المتوسطة والمتطرفة تُكتب على حرف يناسب الحركة الأقوى، فنحتاج أن نعرف قوة الحركات، وحركة الهمزة، وحركة ما قبلها، أو سكونه.',
'<b>قوة الحركات:</b> الكسرة أقوى ثم الضمة ثم الفتحة ثم السكون. فالكسرة تناسبها <b>الياء</b> (ئ)، والضمة تناسبها <b>الواو</b> (ؤ)، والفتحة تناسبها <b>الألف</b> (أ)، والسكون يناسبه الكتابة على السطر (ء) في الأغلب.',
'<b>الهمزة المتوسطة:</b> انظر إلى حركة الهمزة وحركة الحرف الذي قبلها واختر الأقوى: «سَأَلَ» (فتحة وفتحة ← ألف)، «سُئِلَ» (ضمة وكسرة ← ياء لأن الكسرة أقوى)، «رُؤُوس» (ضمة وضمة ← واو)، «يَئِسَ» (فتحة وكسرة ← ياء). وإذا كان قبلها حرف ساكن فالمعتبر حركة الهمزة: «مَسْأَلة» (همزة مفتوحة ← ألف)، «بُؤْس» (همزة ساكنة بعد ضمة ← واو)، «ذِئْب» (ساكنة بعد كسرة ← ياء).',
'<b>بعد الألف:</b> إذا كانت المتوسطة بعد ألف ساكنة: المفتوحة تُكتب <b>على السطر</b>: قِراءة، مُساءَلة. والمضمومة على <b>واو</b>: تفاؤل، تساؤل. والمكسورة على <b>ياء</b>: رسائل، قبائل، مسائل.',
'<b>الهمزة المتطرفة (في آخر الكلمة):</b> (1) إن كان قبلها حرف <b>ساكن</b> (صحيح أو حرف مد) كُتبت على السطر: جزء، شيء، بطيء، ضوء، سماء، دفء. (2) إن كان قبلها حرف <b>متحرك</b> كُتبت على حرف يناسب حركة ما قبلها: قرأَ (فتحة ← ألف)، لؤلؤ (ضمة ← واو)، شاطئ (كسرة ← ياء)، مبتدأ (فتحة ← ألف).',
'<b>شرح إضافي:</b> عند الشك في الهمزة المتطرفة ابدأ بالسؤال: هل ما قبلها ساكن؟ إن كان ساكنًا فالجواب فورًا: على السطر. وإن كان متحركًا فحركة ما قبلها وحدها تحدد الحرف. مثال: «يقرأ» (فتحة قبل الهمزة ← أ)، «يقرؤُه» (ضمة ← ؤ)، «شاطِئ» (كسرة ← ئ).'],
sum:['قوة الحركات: كسرة ثم ضمة ثم فتحة ثم سكون، والمناسب لها: ياء ثم واو ثم ألف ثم السطر.','المتوسطة: تُكتب على حرف الحركة الأقوى بين حركتها وحركة ما قبلها، وبعد الساكن الصحيح تُراعى حركتها.','بعد الألف: مفتوحة على السطر (قراءة)، مضمومة على واو (تفاؤل)، مكسورة على ياء (رسائل).','المتطرفة: بعد الساكن على السطر (جزء، شيء، سماء)، وبعد المتحرك على حرف حركة ما قبلها (قرأ، لؤلؤ، شاطئ).'],
q:[],
qb:[
Q(1,'الهمزة في «سَأَلَ» تُكتب على:',['ياء','واو','ألف','السطر'],2,'الهمزة مفتوحة وقبلها مفتوح، فالفتحة تناسبها الألف: سأل.',['الياء للكسرة، وليس في «سأل» كسرة.','الواو للضمة، وليس في «سأل» ضمة.','صحيح: فتحة وفتحة ← ألف.','السطر لا يناسب هنا لأن الهمزة بعد حرف متحرك.']),
Q(1,'الهمزة المتطرفة في «جزء» تُكتب:',['على ألف','على واو','على ياء','على السطر'],3,'قبل الهمزة حرف ساكن (الزاي)، فتُكتب على السطر.',['الألف تكون إذا كان قبلها حرف مفتوح.','الواو إذا كان قبلها حرف مضموم.','الياء إذا كان قبلها حرف مكسور.','صحيح: قبلها حرف ساكن.']),
Q(2,'اختر الكتابة الصحيحة:',['سُؤِل','سُئِل','سُأِل','سُءِل'],1,'الهمزة مكسورة وقبلها مضموم، والكسرة أقوى، فتُكتب على ياء: سُئِل.',['الواو للضمة، لكن الكسرة أقوى من الضمة.','صحيح: الكسرة أقوى فتكتب ياء.','الألف للفتحة، لكن الكسرة أقوى.','لا تُكتب الهمزة على السطر بين حرفين متحركين.']),
Q(2,'«رسائل» الهمزة فيها على:',['ياء','واو','ألف','السطر'],0,'الهمزة مكسورة بعد ألف ساكنة، فتُكتب على ياء.',['صحيح: المكسورة بعد الألف تُكتب على ياء.','الواو للمضمومة.','الألف للمفتوحة بعد حرف متحرك مفتوح.','السطر للمفتوحة بعد الألف مثل قراءة.']),
Q(3,'أي الكلمات التالية همزتها المتطرفة على السطر؟',['قرأَ','شاطئ','لؤلؤ','بطيء'],3,'«بطيء»: قبل الهمزة ياء ساكنة (حرف مد)، فتُكتب على السطر.',['قبل الهمزة فتحة، فتكتب على ألف.','قبل الهمزة كسرة، فتكتب على ياء.','قبل الهمزة ضمة، فتكتب على واو.','صحيح: قبلها حرف ساكن فتكتب على السطر.']),
Q(3,'«تفاؤل»: الهمزة فيها على واو لأنها:',['مفتوحة بعد ألف','مضمومة بعد ألف','مكسورة بعد ألف','ساكنة'],1,'الهمزة مضمومة بعد ألف ساكنة، والمضمومة بعد الألف تُكتب على واو.',['المفتوحة بعد الألف تُكتب على السطر.','صحيح: مضمومة بعد ألف ← واو.','المكسورة بعد الألف تُكتب على ياء.','هي متحركة بالضم وليست ساكنة.'])
]};
})();


;
/* ===== ar_new2.js ===== */
// Arabic lessons 4-6 of 9, written from standard rules (pending review against the user's teacher source).
window.AR_NEW=window.AR_NEW||{};
(function(){
const Q=(lv,q,o,a,why,ox)=>({lv,q,o,a,why,ox});
const SRC='مكتوب من القواعد المعروفة ومراجعته على مصدر المعلم قيد الانتظار (من إعداد التطبيق، ليس من الكتاب الرسمي)';
AR_NEW['أحكام إملائية: ألا وإلا، ثم وثمة، عمرو، حذف ألف ابن']={t:'أحكام إملائية: ألا وإلا، ثم وثمة، عمرو، حذف ألف ابن',src:SRC,
long:[
'<b>الفكرة:</b> أربع مسائل إملائية تتكرر في الأخطاء: التفريق بين «ألا» و«إلا»، وبين «ثُمَّ» و«ثَمَّةَ»، وكتابة «عمرو»، ومتى تُحذف ألف «ابن».',
'<b>ألا وإلا:</b> (1) <b>«ألا»</b> بفتح الهمزة: إما أداة استفتاح وتنبيه: «ألا إن الصدق منجاة»، وإما «أنْ» المصدرية + «لا» مدغمتين: «أرجو ألا تتأخر». (2) <b>«إلا»</b> بكسر الهمزة: أداة استثناء: «حضر الطلاب إلا خالدًا»، أو «إنْ» الشرطية + «لا»: «إلا تجتهد تندم». وعلامة التفريق: إن أمكن وضع «أنْ لا» مكانها فهي «ألا»؛ وإن أفادت الاستثناء فهي «إلا».',
'<b>ثم وثمة:</b> <b>«ثُمَّ»</b> حرف عطف يفيد الترتيب مع التراخي: «دخلتُ ثم جلستُ». و<b>«ثَمَّةَ»</b> (وتُكتب ثمة) ظرف مكان بمعنى «هناك»: «ثمة طريق آخر». وتُكتب «ثمة» بتاء مربوطة، و«ثم» بغير تاء.',
'<b>عمرو:</b> تُكتب الواو في «عَمْرو» في حالتي الرفع والجر للتفريق بينه وبين «عُمَر»، ولا تُنطق: «جاء عمرٌو»، «سلّمتُ على عمرٍو». وفي النصب تُكتب بالألف ولا واو: «رأيتُ عمرًا». ومثلها واو «أولئك» و«أولو» و«أولات» تُكتب ولا تُنطق.',
'<b>حذف ألف «ابن»:</b> تُحذف ألف «ابن» إذا وقعت <b>بين علمين</b>، والثاني أبو الأول، وكانت <b>صفة</b> لا خبرًا، وليست في أول السطر: «محمدُ بن عبد الله». وتثبت الألف في غير ذلك: (1) في أول السطر أو الجملة: «ابنُ سينا عالمٌ». (2) إذا كانت خبرًا مقصودًا: «محمدٌ ابنُ عبد الله» (إخبار بالنسب). (3) إذا لم يكن ما بعدها علمًا للأب: «ابنُ السبيل».',
'<b>شرح إضافي:</b> انتبه في «محمد بن عبد الله»: لو أردت الإخبار قلت «محمدٌ ابنُ عبد الله» (تُكتب الألف)، ولو أردت التعريف بالنسب كتبتها «بن» بلا ألف.'],
sum:['ألا: استفتاح أو (أنْ + لا). وإلا: استثناء أو (إنْ + لا).','ثُمَّ حرف عطف للترتيب والتراخي، وثَمَّةَ ظرف بمعنى هناك وتُكتب بتاء مربوطة.','عمرو: الواو تُكتب في الرفع والجر ولا تُنطق، وتُحذف في النصب (عمرًا).','ألف ابن تُحذف بين علمين إذا كانت صفة وليست أول السطر، وتثبت في غير ذلك.'],
q:[],
qb:[
Q(1,'أي الجمل التالية صحيحة إملائيًا؟',['حضر الجميع ألا خالدًا','حضر الجميع إلا خالدًا','حضر الجميع الا خالدًا','حضر الجميع ألّا خالدًا'],1,'الاستثناء يكون بـ«إلا» (بكسر الهمزة).',['«ألا» ليست أداة استثناء.','صحيح: «إلا» أداة استثناء.','«الا» بلا همزة مكسورة خطأ إملائي، فالهمزة تُكتب تحت الألف.','«ألّا» هي «أنْ لا» المدغمة.']),
Q(1,'«ثمة» في قولنا «ثمة فرصة أخرى» معناها:',['حرف عطف','ظرف بمعنى هناك','فعل','ضمير'],1,'«ثمة» ظرف مكان بمعنى «هناك» أو «يوجد».',['حرف العطف هو «ثُمَّ» بلا تاء.','صحيح: ظرف مكان يشير إلى وجود الشيء.','«ثمة» ليست فعلًا.','«ثمة» ليست ضميرًا.']),
Q(2,'كيف نكتب «رأيت عمر...» إذا قصدنا الاسم عمرو؟',['رأيت عمروا','رأيت عمرو','رأيت عمرًا','رأيت عمرى'],2,'في النصب لا تُكتب الواو، ويُكتب الاسم «عمرًا» بتنوين النصب.',['لا تُكتب الواو مع الألف في حالة النصب.','الواو تُكتب في الرفع والجر فقط.','صحيح: «عمرًا» في النصب.','الألف المقصورة لا تصلح هنا.']),
Q(2,'أي ما يلي تُحذف فيه ألف «ابن»؟',['ابنُ سينا عالمٌ','محمدُ بن عبد الله','هذا ابنُ عبد الله','ابنُ السبيل'],1,'«بن» وقعت صفة بين علمين: محمد وعبد الله، وليست أول السطر.',['«ابن» في أول الجملة فتثبت ألفها.','صحيح: بين علمين وصفة وليست في أول السطر.','«ابن» هنا خبر فتثبت ألفها.','لم يتبعها اسم أب علم فتثبت ألفها.']),
Q(3,'في جملة «أرجو ... تتأخر» نكمل بـ:',['إلا','ألا','ثم','ثمة'],1,'نريد «أنْ لا» المدغمة: أرجو ألا تتأخر.',['«إلا» تُستعمل للاستثناء، ولا استثناء هنا.','صحيح: «أنْ» المصدرية + «لا» فكُتبتا «ألا».','«ثم» حرف عطف لا يناسب المعنى.','«ثمة» ظرف مكان بمعنى هناك.']),
Q(3,'أي الجمل التالية صحيحة؟',['كتبَ رسالة ثمة أرسلها','كتبَ رسالة ثم أرسلها','ثم رسالة كتب','ثمة كتب رسالة أرسلها'],1,'«ثم» حرف عطف للترتيب مع التراخي، فيعطف الفعل الثاني على الأول.',['«ثمة» ظرف مكان ولا يعطف الأفعال.','صحيح: «ثم» عطفت «أرسلها» على «كتب».','المعنى غير مفهوم لأن «ثم» وُضعت قبل الاسم بلا عطف.','«ثمة» ظرف مكان ولا يصلح هنا.'])
]};
AR_NEW['أنواع الواو في آخر الكلمة: واو الجماعة وواو الجمع والواو الأصلية']={t:'أنواع الواو في آخر الكلمة: واو الجماعة وواو الجمع والواو الأصلية',src:SRC,
long:[
'<b>الفكرة:</b> قد تنتهي الكلمة بواو، وليست كل واو تُتبع بألف. المعيار هو نوع الواو، فنحن نكتب ألفًا بعد بعض الأنواع (واو الجماعة في الفعل) ولا نكتبها بعد غيرها.',
'<b>واو الجماعة:</b> ضمير رفع متصل يدل على جماعة الذكور الفاعلين في الفعل: «كتبوا»، «اكتبوا»، «لن يكتبوا». <b>تُكتب بعدها ألف</b> (ألف الفصل) في الماضي والأمر والمضارع المنصوب والمجزوم. أما المضارع المرفوع فلا ألف فيه لأن بعد الواو نونًا: «يكتبون».',
'<b>الواو الأصلية:</b> هي لام الفعل أو جزء من الكلمة، مثل: «يدعو»، «يرجو»، «يسمو»، «ينمو». <b>لا تُكتب بعدها ألف</b>: «الطالب يدعو»، «لم يدعُ».',
'<b>واو جمع المذكر السالم:</b> تأتي عند إضافة الجمع إلى ما بعده فتُحذف النون وتبقى الواو: «معلمو المدرسة»، «مسلمو العالم». <b>لا تُكتب بعدها ألف</b> لأنها ليست واو جماعة الفعل.',
'<b>واو الأسماء الخمسة:</b> «أبو» و«أخو» و«ذو»: «جاء أبو خالد»، <b>لا ألف بعدها</b>.',
'<b>الحيلة:</b> اسأل: هل الكلمة <b>فعل</b> وفاعله واو الجماعة؟ فإن كان الفعل ماضيًا أو أمرًا أو مضارعًا منصوبًا أو مجزومًا فاكتب الألف. وإن كانت الواو لام الفعل «يدعو» أو جمع مذكر مضاف «معلمو» أو من الأسماء الخمسة «أبو» فلا ألف.',
'<b>شرح إضافي:</b> مقارنة تكشف الفرق: «الطلابُ يكتبون» (واو جماعة بلا ألف لأن بعدها نونًا)، «لن يكتبوا» (واو جماعة وألف)، «محمدٌ يدعو» (واو أصلية بلا ألف)، «هم يدعون» (واو جماعة بلا ألف لأن بعدها نونًا).'],
sum:['واو الجماعة في الماضي والأمر والمضارع المنصوب والمجزوم تُكتب بعدها ألف (كتبوا، اكتبوا، لن يكتبوا).','المضارع المرفوع بواو الجماعة ينتهي بنون ولا ألف فيه (يكتبون).','الواو الأصلية (يدعو، يرجو) بلا ألف.','واو جمع المذكر المضاف (معلمو) وواو الأسماء الخمسة (أبو) بلا ألف.'],
q:[],
qb:[
Q(1,'أي الأفعال التالية تُكتب بعدها ألف بعد الواو؟',['يدعو','يكتبون','كتبوا','يرجو'],2,'«كتبوا» فعل ماضٍ والواو للجماعة، فتُكتب بعدها ألف.',['واو أصلية: لا ألف.','مضارع مرفوع: بعد الواو نون ولا ألف.','صحيح: واو الجماعة في الماضي تُتبع بألف.','واو أصلية لام الفعل: لا ألف.']),
Q(1,'الواو في «يدعو» هي:',['واو الجماعة','واو أصلية','واو الجمع','واو العطف'],1,'«يدعو» من الفعل دعا، والواو لام الفعل.',['لا يوجد فاعل جماعة هنا.','صحيح: لام الفعل أي حرف أصلي فيه.','ليست جمع مذكر سالم.','لا تعطف بين شيئين.']),
Q(2,'اختر الكتابة الصحيحة:',['لم يكتبو','لم يكتبوا','لم يكتبوان','لم يكتبون'],1,'«لم يكتبوا» مضارع مجزوم بلم، وواو الجماعة تُتبع بألف.',['تنقص الألف بعد واو الجماعة.','صحيح: مضارع مجزوم، تُحذف النون وتُكتب الألف.','هذه الكتابة غير موجودة في العربية.','النون تثبت مع المرفوع لا مع المجزوم.']),
Q(2,'«معلمو المدرسة» الواو فيها:',['واو الجماعة','واو الجمع المذكر السالم','واو أصلية','واو أبو'],1,'جمع مذكر سالم مضاف، حُذفت نونه وبقيت واوه بلا ألف.',['واو الجماعة تكون في الفعل لا الاسم.','صحيح: واو جمع المذكر السالم عند الإضافة.','ليست حرفًا أصليًا في الكلمة.','ليست من الأسماء الخمسة.']),
Q(3,'أي الجمل تحتوي خطأ إملائيًا؟',['لن يكتبوا الدرس','اكتبوا الواجب','الطلاب يكتبوا الدرس','الله يدعو لك'],2,'«يكتبوا» مرفوع بحاجة نون: «يكتبون». ولا تُكتب الألف بعد واو الجماعة في المضارع المرفوع.',['صحيحة: مضارع منصوب بلن.','صحيحة: فعل أمر.','صحيح (هذا هو الخطأ): المضارع المرفوع ينتهي بنون ولا ألف.','صحيحة: واو أصلية.']),
Q(3,'«جاء أبو خالد» الواو في «أبو» لا تُتبع بألف لأنها:',['واو الجماعة','من الأسماء الخمسة','جمع مذكر','واو أصلية'],1,'«أبو» من الأسماء الخمسة المرفوعة بالواو.',['ليست فعلًا.','صحيح: اسم من الأسماء الخمسة.','ليست جمع مذكر.','ليست الواو الأصلية في الأفعال.'])
]};
AR_NEW['أنواع «ما» و«مَن» و«لا» و«لم»']={t:'أنواع «ما» و«مَن» و«لا» و«لم»',src:SRC,
long:[
'<b>الفكرة:</b> هذه الكلمات الأربع تأتي بمعانٍ مختلفة، ونحدد نوع كل منها بمعناها وموقعها في الجملة.',
'<b>«ما»:</b> (1) <b>نافية:</b> «ما حضر الطالب». (2) <b>استفهامية:</b> «ما اسمك؟». (3) <b>موصولة</b> بمعنى «الذي»: «أعجبني ما قلتَه». (4) <b>شرطية:</b> «ما تفعلْ من خير تجدْه». (5) <b>مصدرية:</b> «يسرني ما فعلتَ» أي فعلك. (6) <b>تعجبية:</b> «ما أجملَ السماء!». (7) <b>زائدة</b> أو كافة: «إنما الأعمال بالنيات».',
'<b>«مَن»:</b> (1) <b>استفهامية:</b> «من جاء؟». (2) <b>شرطية:</b> «من يجتهدْ ينجحْ». (3) <b>موصولة:</b> «أكرمتُ من أحسن إليّ». (4) <b>حرف جر</b> «مِن» (بكسر الميم): «خرجتُ من البيت».',
'<b>«لا»:</b> (1) <b>نافية:</b> «لا يكذب المؤمن». (2) <b>ناهية:</b> «لا تهمل واجبك» (تجزم المضارع). (3) <b>نافية للجنس:</b> «لا شكَّ في ذلك» (تنفي الجنس كله). (4) <b>عاطفة:</b> «جاء محمد لا خالد».',
'<b>«لم»:</b> حرف نفي وجزم وقلب: تجزم المضارع وتنفيه وتجعل زمنه ماضيًا: «لم يكتبْ» أي ما كتب. وتفترق عن «لن» التي تنفي المستقبل وتنصب: «لن يكتبَ». وعن «لمّا» التي تنفي وتجزم مع توقع حدوث المنفي: «لمّا يحضرْ» أي لم يحضر بعد ويُنتظر.',
'<b>كيف أحدد نوع «ما»؟</b> (1) إن كان بعدها فعل ويصح وضع «ليس» أو كان المعنى نفيًا فهي نافية. (2) إن كانت تسأل عن شيء فاستفهامية. (3) إن صح وضع «الذي» مكانها فموصولة. (4) إن جزمت فعلين فشرطية. (5) إن صح تأويلها مع الفعل بمصدر فمصدرية. (6) إن جاءت بعدها صيغة «أفعلَ» للتعجب فتعجبية.',
'<b>شرح إضافي:</b> مثال على تعدد المعنى: «ما فعلتَ» تحتمل: «ما فعلتَ الأمر» (نافية)، و«ما فعلتَ؟» (استفهام)، و«أعجبني ما فعلتَ» (موصولة أو مصدرية). السياق وعلامات الترقيم والتشكيل تحدد المقصود.'],
sum:['ما: نافية، استفهامية، موصولة، شرطية، مصدرية، تعجبية، زائدة.','مَن: استفهامية، شرطية، موصولة، وحرف الجر «مِن».','لا: نافية، ناهية، نافية للجنس، عاطفة.','لم: نفي وجزم وقلب للمضارع إلى الماضي، ولن: نفي ونصب للمستقبل، ولمّا: نفي وجزم مع توقع.'],
q:[],
qb:[
Q(1,'«ما» في قولنا «ما اسمك؟» هي:',['نافية','استفهامية','موصولة','شرطية'],1,'تسأل عن اسم المخاطب.',['النافية تنفي حدوث شيء.','صحيح: تُستعمل للسؤال.','الموصولة بمعنى «الذي».','الشرطية تجزم فعلين.']),
Q(1,'«لا» في «لا تهمل واجبك» هي:',['نافية','ناهية','نافية للجنس','عاطفة'],1,'تطلب ترك الفعل وتجزم المضارع.',['النافية تخبر بنفي الفعل ولا تجزم.','صحيح: «لا» الناهية جزمت «تهمل».','النافية للجنس تدخل على الأسماء.','العاطفة تأتي بين معطوف ومعطوف عليه.']),
Q(2,'«لم» في «لم يكتبِ الطالب» تفيد:',['نفي المستقبل','نفي الماضي مع الجزم','الاستفهام','الأمر'],1,'«لم» حرف نفي وجزم وقلب، فتجعل المضارع بمعنى الماضي.',['نفي المستقبل تؤديه «لن».','صحيح: ما كتب في الماضي، والمضارع بعدها مجزوم.','الاستفهام لا يكون بـ«لم» هنا.','الأمر يكون بـ«اكتبْ».']),
Q(2,'«من» في «من يجتهدْ ينجحْ» هي:',['استفهامية','شرطية','حرف جر','موصولة'],1,'جزمت فعلين: يجتهد وينجح.',['الاستفهامية تسأل عن عاقل.','صحيح: «من» الشرطية تجزم فعل الشرط وجوابه.','حرف الجر لا يجزم فعلين.','الموصولة بمعنى الذي ولا تجزم.']),
Q(3,'«ما» في «ما أجملَ الربيعَ!» هي:',['نافية','استفهامية','تعجبية','مصدرية'],2,'صيغة التعجب القياسية: ما + أفعلَ + المتعجَّب منه.',['النافية تنفي ولا يتبعها هذا الأسلوب.','الاستفهام لا يأتي بعد صيغة «أفعل» هكذا.','صحيح: هذه صيغة «ما أفعله» للتعجب.','المصدرية تؤول مع فعلها بمصدر.']),
Q(3,'أي الجمل فيها «لا» نافية للجنس؟',['لا يذهب أحد','لا تذهب','لا شكَّ في الأمر','جاء علي لا خالد'],2,'«لا شكَّ» تنفي جنس الشك كله، واسمها «شكَّ» مبني على الفتح.',['«لا» نافية للفعل.','ناهية.','صحيح: نافية للجنس، اسمها نكرة مبني على الفتح.','عاطفة.'])
]};
})();


;
/* ===== ar_new3.js ===== */
// Arabic ta'bir lessons 7-9, written from standard guidance (pending review against the user's teacher source).
window.AR_NEW=window.AR_NEW||{};
(function(){
const Q=(lv,q,o,a,why,ox)=>({lv,q,o,a,why,ox});
const SRC='مكتوب من القواعد المعروفة ومراجعته على مصدر المعلم قيد الانتظار (من إعداد التطبيق، ليس من الكتاب الرسمي)';
AR_NEW['التعبير الوظيفي والإبداعي: الفقرة والمقال القصير وكلمة الافتتاح وقواعدها']={t:'التعبير الوظيفي والإبداعي: الفقرة والمقال القصير وكلمة الافتتاح وقواعدها',src:SRC,
long:[
'<b>الفكرة:</b> التعبير نوعان: <b>وظيفي</b> يخدم غرضًا عمليًا (رسالة، تقرير، كلمة، إعلان)، و<b>إبداعي</b> يعبّر عن الشعور والخيال (وصف، قصة، مقال). وفي النوعين تقوم الكتابة على بناء واضح.',
'<b>بناء الفقرة:</b> (1) جملة رئيسة تحمل الفكرة. (2) جمل داعمة: شرح وأمثلة وأدلة. (3) جملة ختامية تُغلق الفكرة. وتكون الفقرة الواحدة لفكرة واحدة.',
'<b>المقال القصير:</b> مقدمة تلفت الانتباه وتعرض الموضوع، وعرض من فقرات كل فقرة لفكرة، وخاتمة تلخص وتترك أثرًا.',
'<b>كلمة الافتتاح (كلمة الإذاعة المدرسية مثلًا):</b> تبدأ بالبسملة أو التحية، ثم تعريف بالمناسبة، ثم الفكرة الأساسية، ثم خاتمة تشكر الحضور. أسلوبها واضح ومباشر وجمل قصيرة.',
'<b>قواعد عامة:</b> اختر لغة سليمة، وابتعد عن العامية، واربط الجمل بأدوات الربط، وراجع الإملاء وعلامات الترقيم في النهاية.',
'<b>شرح إضافي:</b> قبل الكتابة، دوّن الأفكار في ثلاث نقاط، ثم رتّبها من الأهم إلى الأقل، ثم اكتب. هذا يمنع التكرار ويحافظ على وحدة الموضوع.'],
sum:['الفقرة: جملة رئيسة + جمل داعمة + جملة ختامية.','المقال: مقدمة + عرض (فقرات) + خاتمة.','كلمة الافتتاح: تحية + مناسبة + فكرة + شكر.','راجع اللغة والإملاء والترقيم في النهاية.'],
q:[],
qb:[
Q(1,'الجملة التي تحمل فكرة الفقرة تسمى:',['الجملة الداعمة','الجملة الرئيسة','الجملة الختامية','العنوان'],1,'الجملة الرئيسة هي التي تحمل الفكرة التي تدور حولها الفقرة.',['تشرح الفكرة وتدعمها.','صحيح: تعبّر عن الفكرة الأساسية.','تغلق الفقرة.','العنوان ليس جملة من الفقرة.']),
Q(1,'أي مما يلي ليس من بناء المقال؟',['المقدمة','العرض','الخاتمة','الجدول'],3,'المقال يتكون من مقدمة وعرض وخاتمة.',['من بناء المقال.','من بناء المقال.','من بناء المقال.','صحيح: ليس من البناء المعتاد للمقال.']),
Q(2,'أفضل ما تبدأ به كلمة الافتتاح:',['الخاتمة','التحية أو البسملة','الأمثلة','الشكر فقط'],1,'تبدأ الكلمة بالتحية أو البسملة ثم تعرّف بالمناسبة.',['الخاتمة في النهاية.','صحيح.','الأمثلة تأتي في العرض.','الشكر يأتي في النهاية.']),
Q(2,'الفقرة الواحدة ينبغي أن تحمل:',['عدة أفكار','فكرة واحدة','عنوانين','أسئلة فقط'],1,'وحدة الفكرة من أساس بناء الفقرة.',['تشتت القارئ.','صحيح.','لا حاجة لذلك.','الأسئلة وحدها لا تبني الفقرة.']),
Q(3,'وظيفة الجملة الختامية في الفقرة:',['فتح فكرة جديدة','إغلاق الفكرة وتلخيصها','تكرار العنوان','تقديم الأمثلة'],1,'تُنهي الفقرة وتؤكد معناها.',['الفكرة الجديدة تكون في فقرة جديدة.','صحيح.','التكرار الحرفي ضعف.','الأمثلة تكون في الجمل الداعمة.']),
Q(3,'قبل الكتابة، أنسب خطوة:',['الكتابة بلا تخطيط','تدوين الأفكار وترتيبها','نسخ نص جاهز','حذف المقدمة'],1,'التخطيط يضمن ترتيب الأفكار ووحدة الموضوع.',['يؤدي إلى التشتت.','صحيح.','لا يصح نسخ نص جاهز.','المقدمة جزء أساسي.'])
]};
AR_NEW['التعبير الموضوعي: الربط وترتيب الفقرة']={t:'التعبير الموضوعي: الربط وترتيب الفقرة',src:SRC,
long:[
'<b>الفكرة:</b> التعبير الموضوعي يعرض فكرة بالتحليل والترتيب والأدلة، ويعتمد على <b>الربط</b> بين الجمل و<b>ترتيب</b> الفقرة ترتيبًا منطقيًا.',
'<b>أدوات الربط ومعانيها:</b> الإضافة: و، كما، فضلًا عن. التعليل: لأن، إذ، لذلك. الاستدراك: لكن، غير أن. التتابع: أولًا، ثم، أخيرًا. التمثيل: مثل، نحو، على سبيل المثال. النتيجة: ومن ثم، لذا، وبذلك. التضاد: بينما، على النقيض.',
'<b>ترتيب الفقرة:</b> قد يكون الترتيب منطقيًا من العام إلى الخاص، أو زمنيًا، أو من السبب إلى النتيجة. وإذا اختلف الترتيب عاد القارئ إلى الجملة الرئيسة.',
'<b>إعادة ترتيب جمل مبعثرة:</b> ابحث أولًا عن الجملة الرئيسة (العامة)، ثم عن أدوات التتابع (أولًا، ثم)، ثم عن الضمائر التي تحيل إلى ما سبق، فلا يبدأ النص بجملة فيها ضمير لا مرجع له.',
'<b>شرح إضافي:</b> الجملة التي تبدأ بـ«لذلك» أو «ومن ثم» لا تكون أول الفقرة، لأنها تحتاج إلى سبب قبلها.'],
sum:['الربط: إضافة، تعليل، استدراك، تتابع، تمثيل، نتيجة، تضاد.','يبدأ ترتيب الفقرة عادة بالجملة العامة الرئيسة.','الضمير يحتاج إلى مرجع قبله.','«لذلك» و«ومن ثم» تأتي بعد سبب.'],
q:[],
qb:[
Q(1,'أداة الربط «لكن» تفيد:',['الإضافة','الاستدراك','التتابع','التمثيل'],1,'«لكن» تستدرك على ما قبلها.',['الإضافة: و، كما.','صحيح.','التتابع: أولًا، ثم.','التمثيل: مثل.']),
Q(1,'أداة «لأن» تفيد:',['التعليل','التضاد','النتيجة','التتابع'],0,'«لأن» تذكر سبب ما قبلها.',['صحيح.','التضاد: بينما.','النتيجة: لذلك.','التتابع: ثم.']),
Q(2,'أي أداة تدل على النتيجة؟',['أولًا','لذلك','مثل','بينما'],1,'«لذلك» تأتي بعد سبب لتذكر نتيجته.',['للتتابع.','صحيح.','للتمثيل.','للتضاد.']),
Q(2,'عند ترتيب جمل مبعثرة نبدأ عادة بـ:',['جملة فيها ضمير بلا مرجع','الجملة العامة الرئيسة','الجملة الختامية','جملة تبدأ بلذلك'],1,'الجملة العامة تُقدّم الفكرة.',['الضمير يحتاج إلى مرجع سابق.','صحيح.','الخاتمة تأتي في النهاية.','لذلك تحتاج إلى سبب قبلها.']),
Q(3,'أي ترتيب أدوات التتابع صحيح؟',['أخيرًا، أولًا، ثم','أولًا، ثم، أخيرًا','ثم، أخيرًا، أولًا','أخيرًا، ثم، أولًا'],1,'الترتيب الطبيعي: أولًا ثم ثم أخيرًا.',['الترتيب معكوس.','صحيح.','البداية خطأ.','الترتيب معكوس.']),
Q(3,'«بينما» أداة ربط تفيد:',['التضاد','التعليل','الإضافة','التمثيل'],0,'تقابل بين معنيين.',['صحيح.','التعليل: لأن.','الإضافة: و، كما.','التمثيل: مثل.'])
]};
AR_NEW['التعبير الموضوعي: الرأي والحقيقة، والدعوى والتفنيد']={t:'التعبير الموضوعي: الرأي والحقيقة، والدعوى والتفنيد',src:SRC,
long:[
'<b>الفكرة:</b> يميّز الكاتب الموضوعي بين <b>الحقيقة</b> (ما يمكن إثباته) و<b>الرأي</b> (ما يتفاوت فيه الناس)، ويعرض <b>دعواه</b> بأدلة، ويناقش ما يخالفها بـ<b>التفنيد</b>.',
'<b>الحقيقة:</b> معلومة ثابتة يمكن التحقق منها بالأرقام أو التجربة أو المصدر: «يتكون الماء من الهيدروجين والأكسجين».',
'<b>الرأي:</b> حكم شخصي يتغير بتغير الناس، وتدل عليه عبارات: أرى، أعتقد، في رأيي، أفضل، أجمل، أحسن.',
'<b>الدعوى:</b> الفكرة التي يريد الكاتب إثباتها: «القراءة تنمّي الفكر». ولا تكون مقنعة إلا بدليل: مثال أو إحصاء أو شاهد.',
'<b>التفنيد:</b> رد الدعوى المخالفة بعرضها أولًا ثم بيان ضعفها بدليل، وتبدأ عادة بعبارات مثل: قد يقول قائل... لكن، أو: يزعم بعضهم... والصحيح أن.',
'<b>شرح إضافي:</b> يخلط الطلاب بين الرأي والحقيقة حين يحتوي الرأي على رقم. فالجملة الأقوى أن تفصل بين الرقم الموثق وحكمك عليه.'],
sum:['الحقيقة تُثبت بدليل؛ الرأي حكم شخصي.','الدعوى فكرة يراد إثباتها ولا بد لها من دليل.','التفنيد: عرض الرأي المخالف ثم بيان ضعفه بدليل.','من عبارات الرأي: أرى، أعتقد، في رأيي، الأفضل.'],
q:[],
qb:[
Q(1,'أي ما يلي حقيقة؟',['الرياضيات أصعب المواد','القاهرة عاصمة مصر','الشتاء أجمل الفصول','الأحمر أحسن الألوان'],1,'يمكن التحقق منها.',['حكم شخصي.','صحيح: معلومة ثابتة.','حكم شخصي.','حكم شخصي.']),
Q(1,'عبارة «في رأيي» تدل على:',['حقيقة','رأي','دعوى بلا دليل','تفنيد'],1,'تدل على حكم شخصي.',['الحقيقة لا تحتاج إلى هذه العبارة.','صحيح.','لا يلزم ذلك.','التفنيد رد على رأي مخالف.']),
Q(2,'الدعوى المقنعة تحتاج إلى:',['تكرار','دليل','تضخيم','عنوان'],1,'الدليل يُثبت الدعوى.',['لا يُقنع.','صحيح.','لا يُقنع.','العنوان لا يثبت.']),
Q(2,'التفنيد هو:',['إثبات رأيك فقط','عرض رأي مخالف وبيان ضعفه بدليل','نقل الرأي كما هو','حذف الرأي'],1,'التفنيد رد مدعوم بدليل.',['هذا إثبات لا تفنيد.','صحيح.','لا ينقد.','لا يفنده.']),
Q(3,'أي العبارات بداية مناسبة للتفنيد؟',['قد يقول قائل... لكن','أولًا','في الختام','لذلك'],0,'تعرض الرأي المخالف ثم تردّ عليه.',['صحيح.','للتتابع.','للخاتمة.','للنتيجة.']),
Q(3,'«الماء يغلي عند 100 درجة مئوية عند مستوى سطح البحر» هي:',['رأي','حقيقة','دعوى','تفنيد'],1,'يمكن التحقق منها بالتجربة.',['ليست حكمًا شخصيًا.','صحيح.','الدعوى فكرة يُراد إثباتها.','ليست رد.'])
]};
})();


;
/* ===== ar_struct.js ===== */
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


;
/* ===== restruct.js ===== */
// Curriculum restructure (runs after all content + fixes load, before app.js).
// 1) freezes every question's original ID and every lesson's original location, 2) reorders units/lessons, 3) migrates saved progress once.
(function(){
const SUBS={ph:window.SUBJ_PH,ar:window.SUBJ_AR};
const strip=s=>String(s).replace(/<[^>]+>/g,'');
const OLD={}; // sid -> array of units (original) for id freeze
Object.keys(SUBS).forEach(sid=>{const S=SUBS[sid];if(!S||!S.units)return;
 S.units.forEach((u,ui)=>u.lessons.forEach((L,li)=>{L._k=[sid,'u',ui,li];
  (L.q||[]).forEach((q,i)=>{if(!q._id)q._id=sid+'|'+u.t+'|'+i+'|'+String(q.q||'').slice(0,20)});
  (L.qb||[]).forEach((q,i)=>{if(!q._id)q._id=sid+'|'+u.t+'|qb|'+i+'|'+String(q.q||'').slice(0,20)})}))});
// ---------- Physics: current intensity and all its laws first ----------
(function(){const S=SUBS.ph;if(!S||!S.units||!S.units[0])return;const u=S.units[0],old=u.lessons[0];
 if(!old||!/المقاومة وقانون أوم/.test(old.t)||old._split)return;
 const mv=[0,4,7,8,9,10,11,12,13,14,15,16,17,18],ei=[45,47,48,49,44,50,51,56,52];
 const nw={t:'1-1 شدة التيار الكهربي وقوانينها',src:old.src,
  long:[old.long[1]].concat(ei.map(i=>old.ext[i])),
  sum:['I = Q ÷ t (A = C/s): معدل مرور الشحنة عبر مقطع الموصل، وQ = I t.','Q = N e حيث e = 1.6×10⁻¹⁹ C، ومنه 1 C = 6.25×10¹⁸ إلكترونًا، وN = I t ÷ e.','التيار الاصطلاحي من القطب الموجب إلى السالب خارج المصدر، وهو عكس حركة الإلكترونات.','I = n e v A: عند ثبات I إذا زادت مساحة المقطع قلت سرعة الانجراف.'],
  qb:mv.map(i=>old.qb[i]),q:[],_k:null};
 // remove moved material from the old lesson (kept as the resistance and Ohm lesson)
 old.qb=old.qb.filter((_,i)=>!mv.includes(i));
 old.ext=old.ext.filter((_,i)=>!ei.includes(i));
 old.long=old.long.map((p,i)=>i==1?'':p);
 old._split=1;old.full=old.full;
 u.lessons.unshift(nw);
 // renumber chapter-1 titles 1-1.. -> 1-2..
 u.lessons.forEach((L,j)=>{if(j>0)L.t=L.t.replace(/^1-(\d+)/,(m,n)=>'1-'+(+n+1))});
 u.lessons[1].t=u.lessons[1].t.replace(/^1-\d+/,'1-2');
})();
// ---------- Arabic: see ar_struct.js (adds window.AR_STRUCT_APPLY) ----------
if(window.AR_STRUCT_APPLY)try{window.AR_STRUCT_APPLY(SUBS.ar)}catch(e){console.error(e)}
// ---------- one-time migration of saved progress ----------
const VER=1,SK='nib_struct';let cur=0;try{cur=+localStorage.getItem(SK)||0}catch(e){}
if(cur<VER){try{
 const map={};Object.keys(SUBS).forEach(sid=>{const S=SUBS[sid];if(!S||!S.units)return;S.units.forEach((u,ui)=>u.lessons.forEach((L,li)=>{if(L._k)map[L._k.join('|')]=[sid,'u',ui,li].join('|')}))});
 const KRX=/^(ph|ar)\|u\|\d+\|\d+$/;
 const mk=k=>map[k]||'old|'+k;
 const walk=v=>{if(Array.isArray(v))return v.map(walk);if(v&&typeof v=='object'){
   const ks=Object.keys(v);
   if(ks.length&&ks.every(k=>KRX.test(k))){const o={};ks.forEach(k=>{o[mk(k)]=walk(v[k])});return o}
   const o={};ks.forEach(k=>{o[k]=walk(v[k])});
   const sid=o.s||o.sid,i=('i' in o)?'i':'ui',l=('l' in o)?'l':'li';
   if((sid=='ph'||sid=='ar')&&o.sec=='u'&&typeof o[i]=='number'&&typeof o[l]=='number'){const nk=map[[sid,'u',o[i],o[l]].join('|')];if(nk){const p=nk.split('|');o[i]=+p[2];o[l]=+p[3]}}
   return o}return v};
 ['mh27','nib_tools','nib_sched'].forEach(k=>{const raw=localStorage.getItem(k);if(!raw)return;try{localStorage.setItem(k,JSON.stringify(walk(JSON.parse(raw))))}catch(e){}});
 localStorage.setItem(SK,String(VER));
}catch(e){console.error('migration',e)}}
})();


;
