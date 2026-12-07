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
{t:'Lesson 1: How Should Secondary Students Choose Their Universities? (Reading)',src:null,pdfs:[{"k": "شرح", "t": "شرح ASCEND — 12-1 How Should Secondary Students Choose Their Universities? · إنجليزي", "p": "units/en/en_u12_l1_sharh.pdf", "mb": 0.42,"pg": 10}, {"k": "ملخص", "t": "إنجليزي - الوحدة 12 - الدرس 1 - ملخص", "p": "units/en/en_u12_l1_molakhas.pdf", "mb": 0.1}, {"k": "مراجعة", "t": "إنجليزي - الوحدة 12 - الدرس 1 - مراجعة", "p": "units/en/en_u12_l1_moragaa.pdf", "mb": 0.11}, {"k": "أسئلة", "t": "إنجليزي - الوحدة 12 - الدرس 1 - أسئلة", "p": "units/en/en_u12_l1_asela.pdf", "mb": 0.28}, {"k": "إجابات", "t": "إنجليزي - الوحدة 12 - الدرس 1 - إجابات", "p": "units/en/en_u12_l1_egabat.pdf", "mb": 0.45}],
long:['<b>فكرة النص:</b> اختيار الجامعة من أهم قرارات الطالب لأنه يؤثر في مهنته وصداقاته ونمط حياته، فعليه أخذ وقته. الخطوات: (1) التفكير في <b>المادة</b> التي يحبها وتناسب اهتماماته وقدراته. (2) النظر في <b>الجامعة نفسها</b>: شهرتها في تخصص، ومكتباتها ومرافقها الرياضية وفرصها الدولية. (3) <b>الموقع</b>: قرب الأسرة أو تجربة مدينة/بلد جديد (الدراسة بالخارج تعطي استقلالًا ووعيًا ثقافيًا لكنها تحتاج شجاعة وتخطيطًا ماليًا). (4) <b>طلب النصيحة</b> من المعلمين والأهل ومستشاري المهن وطلاب أقدم. الخلاصة: لا توجد جامعة "أفضل" للجميع.',
'<b>مفردات التدريب:</b>'+V([['reputation','the opinion people have about something or someone'],['independence','freedom to make your own decisions'],['cultural awareness','knowledge about different traditions and lifestyles'],['career','a job or professional path in life'],['counselor','a person who gives advice and guidance']]),
AP+'<b>3a:</b> 1 لأنه يؤثر في المهنة والصداقات ونمط الحياة. 2 المادة التي يريد دراستها. 3 مرافق مثل المكتبات والمرافق الرياضية، والفرص الدولية، والسمعة في تخصص. 4 الاستقلال والوعي الثقافي. 5 المعلمون والأهل ومستشارو المهن وطلاب أقدم.',
'<b>3b:</b> 1 F، 2 T، 3 F، 4 T، 5 F.',
'<b>Writing 4 (مقال رأي 180-200 كلمة):</b> هيكل: claim (أهم عامل مثلًا: المادة المناسبة للاهتمام) ← reason 1 + مثال ← reason 2 ← مقابل/تحدٍّ ← conclusion.'],
sum:['4 عوامل: المادة، الجامعة، الموقع، النصيحة.','الدراسة بالخارج: استقلال ووعي ثقافي لكن شجاعة وتخطيط مالي.','لا توجد جامعة أفضل للجميع.'],
q:[{q:'What should students consider first?',o:['the subject they want to study','the location','rankings only','parents\' job'],a:0},{q:'"Counselor" means:',o:['a person who gives advice and guidance','a student','a job','a library'],a:0},{q:'Studying abroad can give students ___.',o:['independence and cultural awareness','nothing','free money','less work'],a:0}]},
{t:'Lesson 2: Apprenticeships (Listening & Vocabulary)',src:null,pdfs:[{"k": "شرح", "t": "شرح ASCEND — 12-2 Apprenticeships · إنجليزي", "p": "units/en/en_u12_l2_sharh.pdf", "mb": 0.44,"pg": 10}, {"k": "ملخص", "t": "إنجليزي - الوحدة 12 - الدرس 2 - ملخص", "p": "units/en/en_u12_l2_molakhas.pdf", "mb": 0.11}, {"k": "مراجعة", "t": "إنجليزي - الوحدة 12 - الدرس 2 - مراجعة", "p": "units/en/en_u12_l2_moragaa.pdf", "mb": 0.11}, {"k": "أسئلة", "t": "إنجليزي - الوحدة 12 - الدرس 2 - أسئلة", "p": "units/en/en_u12_l2_asela.pdf", "mb": 0.22}, {"k": "إجابات", "t": "إنجليزي - الوحدة 12 - الدرس 2 - إجابات", "p": "units/en/en_u12_l2_egabat.pdf", "mb": 0.33}],
long:['<b>فكرة الدرس:</b> قصة Mona وتدريبها المهني (apprenticeship) في الخياطة/الأزياء. الصوت غير متاح فلا أجيب تمارين 3b و3c.',
'<b>مفردات التدريب:</b>'+V([['apprenticeship','a period of training in a job'],['terrified','very scared'],['rehearsal','practice before the final performance'],['inspiring','motivating and encouraging']]),
AP+'<b>التدريب:</b> 1 d clothing، 2 a terrified، 3 b apprenticeship، 4 a applicants، 5 b inspiring، 6 c rehearsal.',
'<b>Role-play:</b> A مستشار مهني ينصح بين الجامعة والتدريب المهني؛ B طالب أنهى الثانوية يشرح اهتماماته ومخاوفه وأهدافه، ويقرران معًا.'],
sum:['apprenticeship, terrified, rehearsal, inspiring.','الصوت غير متاح.'],
q:[{q:'An apprenticeship is:',o:['a period of training in a job','a type of clothes','a test','a rehearsal'],a:0},{q:'"Rehearsal" means:',o:['practice before the final performance','a job','a fear','a dress'],a:0}]},
{t:'Lesson 3: University Life vs. School Life (Grammar: Question Tags)',src:null,pdfs:[{"k": "شرح", "t": "شرح ASCEND — 12-3 University Life vs. School Life · إنجليزي", "p": "units/en/en_u12_l3_sharh.pdf", "mb": 0.49,"pg": 10}, {"k": "ملخص", "t": "إنجليزي - الوحدة 12 - الدرس 3 - ملخص", "p": "units/en/en_u12_l3_molakhas.pdf", "mb": 0.12}, {"k": "مراجعة", "t": "إنجليزي - الوحدة 12 - الدرس 3 - مراجعة", "p": "units/en/en_u12_l3_moragaa.pdf", "mb": 0.12}, {"k": "أسئلة", "t": "إنجليزي - الوحدة 12 - الدرس 3 - أسئلة", "p": "units/en/en_u12_l3_asela.pdf", "mb": 0.27}, {"k": "إجابات", "t": "إنجليزي - الوحدة 12 - الدرس 3 - إجابات", "p": "units/en/en_u12_l3_egabat.pdf", "mb": 0.45}],
long:['<b>التعريف:</b> Question tag = سؤال قصير في نهاية الجملة، نستخدمه لـ (1) التحقق من معلومة: You\'re Egyptian, aren\'t you? (2) طلب الموافقة: This movie is great, isn\'t it?',
'<b>القواعد الثماني:</b>'+V([['1 Positive → negative tag','You are a student, aren\'t you? / He can swim, can\'t he?'],['2 Negative → positive tag','She isn\'t here, is she? / They don\'t eat meat, do they?'],['3 Same auxiliary','He is a teacher, isn\'t he?'],['4 No auxiliary → do/does/did','You like football, don\'t you? / He went to Cairo, didn\'t he?'],['5 I am','I\'m late, aren\'t I?'],['6 Everyone','Everyone knows the answer, don\'t they? (فعل مفرد والضمير جمع)'],['7 Let\'s','Let\'s go out, shall we?'],['8 Imperatives','Clean your room, will you/won\'t you? Don\'t go, will you/won\'t you?']]),
'<b>طريقة الحل:</b> 1) حدد الفعل المساعد (أو do/does/did) 2) اعكس الإثبات والنفي 3) استخدم الضمير المناسب للفاعل.',
AP+'<b>التدريب:</b> 1 don\'t they، 2 do they، 3 can\'t it، 4 aren\'t they، 5 isn\'t it.',
'<b>التدريب:</b> 1 b، 2 a، 3 a، 4 a، 5 b.',
'<b>التدريب (التصحيح):</b> 1 shall we. 2 do they. 3 aren\'t you. 4 can\'t he. 5 weren\'t we. 6 does she. 7 aren\'t I. 8 didn\'t he. 9 don\'t they. 10 didn\'t they.',
'<b>الاستماع 1-2:</b> يحتاج الصوت.'],
sum:['إيجاب ← tag سلبي، سلب ← tag إيجابي.','نفس المساعد؛ بدون مساعد do/does/did.','I am → aren\'t I؛ Let\'s → shall we؛ أمر → will you.'],
q:[{q:'She\'s a doctor, ___?',o:['isn\'t she','is she','doesn\'t she','wasn\'t she'],a:0},{q:'You don\'t like coffee, ___?',o:['do you','don\'t you','did you','aren\'t you'],a:0},{q:'I\'m your best friend, ___?',o:['aren\'t I','don\'t I','isn\'t I','didn\'t I'],a:0},{q:'Let\'s play together, ___?',o:['shall we','don\'t we','will we','do we'],a:0},{q:'He went to Luxor last summer, ___?',o:['didn\'t he','doesn\'t he','isn\'t he','won\'t he'],a:0}]},
{t:'Lesson 4: Real Paths, Real Passions (Reading)',src:null,pdfs:[{"k": "شرح", "t": "إنجليزي - الوحدة 12 - الدرس 4 - شرح", "p": "units/en/en_u12_l4_sharh.pdf", "mb": 0.16}, {"k": "ملخص", "t": "إنجليزي - الوحدة 12 - الدرس 4 - ملخص", "p": "units/en/en_u12_l4_molakhas.pdf", "mb": 0.11}, {"k": "مراجعة", "t": "إنجليزي - الوحدة 12 - الدرس 4 - مراجعة", "p": "units/en/en_u12_l4_moragaa.pdf", "mb": 0.11}, {"k": "أسئلة", "t": "إنجليزي - الوحدة 12 - الدرس 4 - أسئلة", "p": "units/en/en_u12_l4_asela.pdf", "mb": 0.22}, {"k": "إجابات", "t": "إنجليزي - الوحدة 12 - الدرس 4 - إجابات", "p": "units/en/en_u12_l4_egabat.pdf", "mb": 0.35}],
long:['<b>النصوص:</b> ثلاثة طلاب يتحدثون عن تخصصاتهم. <b>A (Rana):</b> Digital and Social Media، عملي جدًا، 12 أسبوعًا خبرة عمل في وكالة رقمية، و91% يجدون عملًا مباشرة بعد التخرج، وتشمل الجوانب الفلسفية والأخلاقية للسوشيال ميديا. <b>B (Adel):</b> تاريخ مصر القديمة؛ الناس يظنونه ضيقًا لكنه واسع: الهيروغليفية وثقافة مصر الحديثة، وفي السنة الثالثة يقضي وقتًا في جامعة في مصر. <b>C (Hind):</b> Red Sea Diving Science and Technology، دورة سنتين: تاريخ الغوص، علم النفس البحري، تصميم معدات؛ تحب زملاءها لأنهم يتشاركون الشغف ويعملون كفريق. الإجابة عن سؤال المقدمة: Hind تدرس علوم وتكنولوجيا الغوص في البحر الأحمر.',
AP+'<b>3a:</b> 1 Hind، 2 Adel، 3 Adel، 4 Rana، 5 Hind.',
'<b>3b:</b> 1 c (91%)، 2 b، 3 b.',
'<b>3c:</b> 1 digital agency، 2 Ancient، 3 psychology، 4 philosophical، 5 mummies.',
'<b>Speaking 4:</b> اختر تخصصًا من: architecture, business studies, dentistry, engineering, geology, law, nursing مع سبب.'],
sum:['Rana: عملي، 91% عمل.','Adel: مصر القديمة ليست ضيقة.','Hind: غوص، سنتان، شغف مشترك.'],
q:[{q:'What percentage of students in Rana\'s course get jobs after graduation?',o:['91%','100%','75%','50%'],a:0},{q:'What do Red Sea Diving students share?',o:['Passion','Food','Books','Travel'],a:0}]},
{t:'Lesson 5: Writing a Biography (Writing)',src:null,pdfs:[{"k": "شرح", "t": "إنجليزي - الوحدة 12 - الدرس 5 - شرح", "p": "units/en/en_u12_l5_sharh.pdf", "mb": 0.37}, {"k": "ملخص", "t": "إنجليزي - الوحدة 12 - الدرس 5 - ملخص", "p": "units/en/en_u12_l5_molakhas.pdf", "mb": 0.1}, {"k": "مراجعة", "t": "إنجليزي - الوحدة 12 - الدرس 5 - مراجعة", "p": "units/en/en_u12_l5_moragaa.pdf", "mb": 0.11}, {"k": "أسئلة", "t": "إنجليزي - الوحدة 12 - الدرس 5 - أسئلة", "p": "units/en/en_u12_l5_asela.pdf", "mb": 0.26}, {"k": "إجابات", "t": "إنجليزي - الوحدة 12 - الدرس 5 - إجابات", "p": "units/en/en_u12_l5_egabat.pdf", "mb": 0.42}],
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
