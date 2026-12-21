/* Original Quiz Plus mode by Random Selection. No network or third-party assets. */
(() => {
'use strict';
const BANK=[
['علوم','ما الغاز الذي تمتصه النباتات في عملية البناء الضوئي؟','ثاني أكسيد الكربون','الأكسجين','الهيليوم','النيتروجين','تستخدم النباتات ثاني أكسيد الكربون والماء والضوء لتصنيع السكريات.'],
['علوم','ما الكوكب الأقرب إلى الشمس؟','عطارد','الزهرة','الأرض','المريخ','عطارد هو أقرب الكواكب إلى الشمس.'],
['علوم','كم حجرة في قلب الإنسان؟','أربع','اثنتان','ثلاث','خمس','يتكون القلب من أذينين وبطينين.'],
['علوم','ما وحدة قياس شدة التيار الكهربائي؟','الأمبير','الفولت','الواط','الأوم','الأمبير يقيس شدة التيار.'],
['علوم','أي عضو ينتج الإنسولين؟','البنكرياس','الكبد','الرئة','الطحال','خلايا بيتا في البنكرياس تنتج الإنسولين.'],
['علوم','أي من هذه المواد موصل جيد للكهرباء؟','النحاس','الخشب الجاف','الزجاج','المطاط','النحاس موصل فعال للكهرباء.'],
['علوم','ما أكبر كواكب المجموعة الشمسية؟','المشتري','زحل','نبتون','الأرض','المشتري أكبر الكواكب حجمًا وكتلة.'],
['علوم','ما اسم تحول السائل إلى غاز؟','التبخر','التجمد','التكثف','الانصهار','يحدث التبخر عند انتقال جزيئات السائل إلى الحالة الغازية.'],
['علوم','أي جزء من العين يتحكم في كمية الضوء الداخلة؟','القزحية','الشبكية','العصب البصري','القرنية','تغير القزحية قطر بؤبؤ العين.'],
['علوم','ما الرمز الكيميائي للذهب؟','Au','Ag','Fe','Cu','رمز الذهب Au مشتق من اسمه اللاتيني.'],
['جغرافيا','ما عاصمة سلطنة عُمان؟','مسقط','صلالة','صحار','نزوى','مسقط عاصمة سلطنة عُمان.'],
['جغرافيا','في أي قارة تقع البرازيل؟','أمريكا الجنوبية','أفريقيا','آسيا','أوروبا','البرازيل أكبر دول أمريكا الجنوبية مساحة.'],
['جغرافيا','أي بحر يقع غرب المملكة العربية السعودية؟','البحر الأحمر','بحر العرب','الخليج العربي','البحر الأسود','يمتد ساحل المملكة الغربي على البحر الأحمر.'],
['جغرافيا','في أي منطقة سعودية تقع جزر فرسان؟','جازان','عسير','تبوك','المدينة المنورة','تقع جزر فرسان في البحر الأحمر قبالة ساحل جازان.'],
['جغرافيا','ما المحيط الأكبر مساحة؟','الهادئ','الأطلسي','الهندي','المتجمد الشمالي','المحيط الهادئ أكبر محيطات العالم مساحة.'],
['جغرافيا','ما عاصمة اليابان؟','طوكيو','أوساكا','كيوتو','ناغويا','طوكيو عاصمة اليابان.'],
['جغرافيا','ما القارة التي تقع فيها جبال الألب؟','أوروبا','آسيا','أفريقيا','أستراليا','تمتد جبال الألب عبر عدة دول أوروبية.'],
['جغرافيا','أي دولة تشتهر بمدينة البتراء؟','الأردن','مصر','العراق','المغرب','البتراء مدينة أثرية في الأردن.'],
['جغرافيا','ما عاصمة كندا؟','أوتاوا','تورونتو','فانكوفر','مونتريال','أوتاوا عاصمة كندا.'],
['جغرافيا','ما الدولة التي تقع فيها مدينة كيب تاون؟','جنوب أفريقيا','كينيا','المغرب','ناميبيا','كيب تاون إحدى المدن الرئيسية في جنوب أفريقيا.'],
['تقنية','ماذا يشير الاختصار CPU؟','وحدة المعالجة المركزية','ذاكرة عشوائية','وحدة تخزين خارجية','بطاقة رسوميات','تقوم وحدة المعالجة المركزية بتنفيذ التعليمات.'],
['تقنية','أي مما يلي نظام تشغيل مفتوح المصدر؟','Linux','Windows','iOS','macOS','نواة لينكس متاحة بموجب ترخيص مفتوح المصدر.'],
['تقنية','ما الغرض من النسخة الاحتياطية؟','استعادة البيانات','زيادة سطوع الشاشة','رفع الصوت','إزالة لوحة المفاتيح','تساعد النسخ الاحتياطية على استرجاع الملفات عند فقدها.'],
['تقنية','أي جهاز يحول الإشارة اللاسلكية إلى اتصال بالشبكة المحلية للأجهزة؟','نقطة وصول Wi-Fi','شاشة','طابعة','ميكروفون','توفر نقطة الوصول اتصال الشبكة للأجهزة اللاسلكية.'],
['تقنية','ما نوع الملف الذي ينتهي غالبًا بـ PNG؟','صورة','صوت','جدول بيانات','فيديو','PNG تنسيق للصور النقطية.'],
['تقنية','ماذا تقيس وحدة الهرتز؟','التردد','المسافة','الضغط','الكتلة','الهرتز يساوي دورة واحدة في الثانية.'],
['تقنية','كم بت يوجد في البايت الواحد؟','8','4','16','32','البايت يتألف من ثمانية بتات.'],
['تقنية','ما الوظيفة الأساسية لذاكرة RAM؟','تخزين بيانات العمل مؤقتًا','طباعة الورق','شحن البطارية','تبريد الشاشة','تستخدم ذاكرة RAM للاحتفاظ بالبيانات أثناء التشغيل.'],
['تقنية','ما الذي يضيفه HTTPS إلى HTTP؟','تشفير الاتصال','زيادة حجم الشاشة','إلغاء كلمات المرور','تغيير لغة الموقع','يستخدم HTTPS تشفير TLS لحماية الاتصال.'],
['تقنية','أي لغة تستخدم أساسًا لتنسيق صفحات الويب؟','CSS','SQL','Python','Bash','CSS تحدد المظهر وتنسيق عناصر الصفحة.'],
['رياضة','كم لاعبًا يبدأ مباراة كرة القدم لكل فريق؟','11','9','10','12','يبدأ الفريق الكامل المباراة بأحد عشر لاعبًا بينهم حارس المرمى.'],
['رياضة','كم حلقة يتكون منها الرمز الأولمبي؟','5','4','6','7','يتكون الرمز الأولمبي من خمس حلقات متشابكة.'],
['رياضة','في أي رياضة يُستخدم المضرب والريشة؟','الريشة الطائرة','كرة اليد','السباحة','الرماية','تستخدم الريشة الطائرة مضربًا وريشة.'],
['رياضة','كم نقطة تُحتسب عادة للسلة من خارج قوس الثلاثيات؟','3','1','2','4','التسديدة الناجحة من خارج القوس تساوي ثلاث نقاط.'],
['رياضة','ما لون بطاقة الطرد في كرة القدم؟','أحمر','أصفر','أخضر','أزرق','البطاقة الحمراء تعني طرد اللاعب.'],
['رياضة','ما الرياضة المرتبطة بسباق 100 متر؟','ألعاب القوى','كرة السلة','كرة الطائرة','التنس','سباق 100 متر من مسابقات العدو في ألعاب القوى.'],
['رياضة','أي رياضة تُلعب على طاولة وشبكة صغيرة؟','تنس الطاولة','الجولف','كرة القدم','الجمباز','تنس الطاولة تُلعب بمضارب صغيرة وكرة خفيفة.'],
['رياضة','ما اسم الحركة التي يبدأ بها اللعب في الكرة الطائرة؟','الإرسال','التسلل','الرمية الجانبية','ركلة الجزاء','يبدأ تبادل الكرة بالإرسال.'],
['رياضة','كم لاعبًا في فريق كرة السلة داخل الملعب؟','5','6','7','8','يلعب كل فريق بخمسة لاعبين داخل الملعب.'],
['رياضة','أي رياضة تتضمن سباحة وركوب دراجة وجريًا؟','الترايثلون','المبارزة','التجديف','الجودو','الترايثلون يجمع بين هذه الرياضات الثلاث.'],
['لغة','ما جمع كلمة كتاب؟','كتب','كتابة','كاتب','مكتبة','كتب جمع تكسير لكلمة كتاب.'],
['لغة','أي كلمة ضد كلمة سريع؟','بطيء','قريب','بعيد','صغير','البطء عكس السرعة.'],
['لغة','ما الحرف الذي يلي السين في الترتيب الهجائي؟','الشين','الصاد','الراء','الضاد','يأتي حرف الشين بعد السين.'],
['لغة','ما نوع كلمة «في» في النحو؟','حرف جر','فعل ماضٍ','اسم علم','صفة','في من حروف الجر.'],
['لغة','أي من هذه الكلمات مثنى؟','طالبان','طلاب','طالب','طالبات','علامة رفع المثنى الألف.'],
['لغة','ما الاسم الذي يدل على فعل من قام بالكتابة؟','كاتب','مكتوب','كتاب','مكتبة','كاتب اسم فاعل من كتب.'],
['لغة','ما مفرد كلمة أشجار؟','شجرة','شجرات','شجير','شجيرات','شجرة مفرد أشجار.'],
['لغة','أي كلمة تبدأ بهمزة وصل؟','ابن','أحمد','إيمان','أستاذ','ابن من الأسماء التي تبدأ بهمزة وصل.'],
['لغة','ما معنى «الندى»؟','قطرات ماء تتكثف على الأسطح','الرياح القوية','ضوء الشمس','السحاب الداكن','الندى قطرات ماء تتكون على الأسطح الباردة.'],
['لغة','ما علامة رفع جمع المذكر السالم؟','الواو','الياء','الكسرة','الألف','يرفع جمع المذكر السالم بالواو.'],
];
const KEY='tyk-plus-v1';
const defaults=()=>({games:0,correct:0,answered:0,best:0,combo:0,days:{},missed:[]});
let data;try{data={...defaults(),...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch{data=defaults()}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(data))}catch{}};
const day=()=>{const d=new Date();return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')};
function rng(seed){let n=2166136261;for(const c of seed)n=Math.imul(n^c.charCodeAt(0),16777619);return()=>{n=(Math.imul(n,1664525)+1013904223)>>>0;return n/4294967296}}
function shuffle(a,r=Math.random){a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function pack(mode,cat){const r=mode==='daily'?rng(day()):Math.random;const pool= BANK.map((q,i)=>({q,i})).filter(({q,i})=>mode==='review'?data.missed.includes(i):cat==='الكل'||mode==='daily'||q[0]===cat);return shuffle(pool,r).slice(0,10).map(({q,i})=>({id:i,cat:q[0],text:q[1],ans:q[2],opts:shuffle(q.slice(2,6),r),why:q[6]}))}
const style=document.createElement('style');style.textContent=`
#qp-launch{position:fixed;z-index:30;inset-block-start:calc(env(safe-area-inset-top,0px) + 8px);left:50%;transform:translateX(-50%);background:#174b53;color:#e0ffef;border:1px solid #80f2cb;border-radius:999px;font:700 15px Arial,sans-serif;padding:10px 18px;cursor:pointer;box-shadow:0 4px 18px #0005}
#qp-launch[hidden],#qp-root[hidden]{display:none!important}
#qp-root{position:fixed;inset:0;z-index:999;background:#101b25;color:#f5f7fa;overflow:auto;overscroll-behavior:contain;touch-action:pan-y;text-align:right;box-sizing:border-box;direction:rtl;font:400 17px/1.65 Cairo,Arial,sans-serif;padding:calc(env(safe-area-inset-top,0px) + 18px) max(env(safe-area-inset-right,0px),18px) calc(env(safe-area-inset-bottom,0px) + 22px) max(env(safe-area-inset-left,0px),18px);}
#qp-root *{box-sizing:border-box}#qp-root .qp-wrap{max-width:680px;margin:auto}#qp-root h1,#qp-root h2,#qp-root p{margin:0}#qp-root h1{font-size:clamp(30px,6vw,48px);line-height:1.35}#qp-root h2{font-size:clamp(22px,4vw,29px);line-height:1.5}#qp-root p{color:#b7c8d3}#qp-root .qp-row{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}#qp-root .qp-card{padding:20px;border:1px solid #354d5e;border-radius:24px;background:#1a2a38;margin:14px 0}#qp-root .qp-hero{background:linear-gradient(135deg,#264b57,#14343a);border-color:#4e8c88}#qp-root .qp-muted{color:#b7c8d3;font-size:14px}#qp-root .qp-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}#qp-root button{font:inherit;cursor:pointer;border:1px solid #486473;background:#263a49;color:#fff;min-height:48px;border-radius:15px;padding:10px 15px;text-align:center;touch-action:manipulation}#qp-root button:focus-visible{outline:3px solid #91f5cd;outline-offset:3px}#qp-root button:disabled{opacity:.65;cursor:default}#qp-root .qp-main{background:#8ceac6;color:#102a27;font-weight:700;border-color:#8ceac6}#qp-root .qp-full{width:100%;margin-top:10px}#qp-root .qp-option{display:block;width:100%;margin-top:9px;text-align:right;font-weight:700}#qp-root .qp-good{background:#155f46;border-color:#8ceac6;opacity:1!important}#qp-root .qp-bad{background:#6a3038;border-color:#ffa6a6;opacity:1!important}#qp-root .qp-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;text-align:center}#qp-root strong{font-size:24px;display:block}#qp-root .qp-progress{height:9px;background:#30495a;border-radius:10px;margin:15px 0;overflow:hidden}#qp-root .qp-progress i{display:block;height:100%;background:#8ceac6;transition:width .2s}#qp-root .qp-tags{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}#qp-root .qp-tags button[aria-pressed=true]{background:#8ceac6;color:#123}#qp-root .qp-note{padding:12px;border-radius:14px;background:#10232b;margin-top:12px;color:#d7f6eb}#qp-root .qp-small{font-size:14px}#qp-root .qp-points{color:#93f1cc;font-size:30px;font-weight:700}#qp-root .qp-amber{color:#ffd179}#qp-root .qp-badtext{color:#ffb3b3}
@media(max-width:335px){#qp-root .qp-grid{grid-template-columns:1fr}}@media(prefers-reduced-motion:reduce){#qp-root *{transition:none!important}}
`;document.head.append(style);
const launch=document.createElement('button');launch.id='qp-launch';launch.textContent='✦ تحديات المعرفة';launch.hidden=true;
const root=document.createElement('section');root.id='qp-root';root.lang='ar';root.hidden=true;root.setAttribute('aria-label','تحديات المعرفة');document.body.append(launch,root);
let cat='الكل',session=null,timer=null,view='home',paused=false,priorFocus=null;
const el=(s)=>root.querySelector(s);
const btn=(s,f)=>el(s).addEventListener('click',f);
const render=(html)=>{root.innerHTML='<div class="qp-wrap">'+html+'</div>';root.scrollTop=0};
const header=(back='رجوع')=>'<div class="qp-row"><button id="qp-back">'+back+'</button><span class="qp-muted">اختبر معلوماتك · PLUS</span></div>';
const home=()=>{clearInterval(timer);session=null;view='home';paused=false;
const acc=data.answered?Math.round(data.correct/data.answered*100):0;
const badges=[data.games>=1?'أول تحدٍ':null,data.combo>=5?'خمس متتالية':null,data.correct>=25?'خبير المعرفة':null,Object.keys(data.days).length>=3?'ثلاثة تحديات يومية':null].filter(Boolean);
render(header('العودة للألعاب')+'<div class="qp-card qp-hero"><p>أطوار جديدة · العب دون إنترنت</p><h1>تحديات المعرفة</h1><p>اختبر سرعتك، طوّر معرفتك، وتعلّم من أخطائك.</p><button class="qp-full qp-main" id="qp-daily">'+(data.days[day()]?'إعادة التحدي اليومي':'ابدأ التحدي اليومي')+'</button></div><div class="qp-card qp-stats"><div><strong>'+data.best+'</strong><span class="qp-muted">أفضل نتيجة</span></div><div><strong>'+acc+'%</strong><span class="qp-muted">الدقة</span></div><div><strong>'+data.games+'</strong><span class="qp-muted">جولات</span></div></div><div class="qp-card"><h2>اختر التصنيف</h2><div id="qp-cats" class="qp-tags"></div><div class="qp-grid" style="margin-top:16px"><button id="qp-normal">لعب حر</button><button id="qp-speed">⚡ سباق الوقت</button><button id="qp-review" '+(data.missed.length?'':'disabled')+'>مراجعة الأخطاء ('+data.missed.length+')</button><button id="qp-stats">🏆 الإنجازات</button></div></div><div class="qp-card"><h2>ميدالياتك</h2><p>'+ (badges.join(' · ')||'أكمل أول تحدٍ لفتح إنجازاتك.')+'</p></div>');
btn('#qp-back',close);btn('#qp-daily',()=>start('daily'));btn('#qp-normal',()=>start('normal'));btn('#qp-speed',()=>start('speed'));btn('#qp-review',()=>start('review'));btn('#qp-stats',stats);
for(const c of ['الكل',...new Set(BANK.map(q=>q[0]))]){const b=document.createElement('button');b.textContent=c;b.setAttribute('aria-pressed',String(c===cat));b.onclick=()=>{cat=c;for(const n of el('#qp-cats').children)n.setAttribute('aria-pressed',String(n===b))};el('#qp-cats').append(b)}};
function stats(){view='stats';render(header()+'<div class="qp-card"><h1>الإنجازات</h1><p>سجل تقدمك محفوظ على هذا الجهاز.</p></div><div class="qp-card"><h2>الميداليات</h2>'+[[data.games>=1,'أول تحدٍ','أكمل جولة'],[data.combo>=5,'خمس متتالية','أجب إجابة صحيحة خمس مرات متتالية'],[data.correct>=25,'خبير المعرفة','اجمع 25 إجابة صحيحة'],[Object.keys(data.days).length>=3,'المثابر','أكمل تحديات ثلاثة أيام مختلفة']].map(([ok,t,d])=>'<div class="qp-note"><b>'+(ok?'🏅 ':'🔒 ')+t+'</b><p>'+d+'</p></div>').join('')+'</div><div class="qp-card"><h2>أفضل سلسلة: '+data.combo+'</h2><p>تحديات يومية مكتملة: '+Object.keys(data.days).length+'</p><p>إجابات صحيحة: '+data.correct+' من '+data.answered+'</p></div>');btn('#qp-back',home)}
function start(mode){const questions=pack(mode,mode==='review'?'الكل':cat);if(!questions.length)return;session={mode,date:day(),questions,i:0,score:0,right:0,combo:0,maxCombo:0,results:[],answered:false,left:15000};question()}
function question(){clearInterval(timer);view='question';paused=false;const s=session,q=s.questions[s.i],timed=s.mode==='speed';s.answered=false;s.left=15000;s.start=performance.now();
render(header()+'<div class="qp-card"><div class="qp-row"><span>'+q.cat+'</span><span class="qp-muted">'+(s.i+1)+' / '+s.questions.length+'</span><span class="qp-points">'+s.score+'</span></div><div class="qp-progress"><i style="width:'+s.i/s.questions.length*100+'%"></i></div>'+(timed?'<div class="qp-row"><span id="qp-time" class="qp-amber" role="timer">15 ثانية</span><button id="qp-pause">إيقاف مؤقت</button></div>':'')+'<h2>'+q.text+'</h2><div id="qp-opts"></div><div id="qp-feedback" aria-live="polite"></div></div><p>سلسلة الإجابات: '+s.combo+'</p>');
btn('#qp-back',()=>{if(confirm('إنهاء الجولة الحالية؟'))home()});
for(const [i,o] of q.opts.entries()){const b=document.createElement('button');b.className='qp-option';b.textContent=(i+1)+'. '+o;b.onclick=()=>answer(o);el('#qp-opts').append(b)}
if(timed){btn('#qp-pause',()=>paused?resume():pause());timer=setInterval(tick,100)}}
function tick(){if(!session||session.answered||paused)return;const left=Math.max(0,session.left-(performance.now()-session.start));el('#qp-time').textContent=Math.ceil(left/1000)+' ثانية';if(left<=0)answer(null)}
function pause(){if(!session||session.answered||paused||session.mode!=='speed')return;session.left=Math.max(0,session.left-(performance.now()-session.start));paused=true;el('#qp-pause').textContent='متابعة';el('#qp-time').textContent='متوقف';for(const b of el('#qp-opts').children)b.disabled=true}
function resume(){if(!session||!paused)return;paused=false;session.start=performance.now();el('#qp-pause').textContent='إيقاف مؤقت';for(const b of el('#qp-opts').children)b.disabled=false;tick()}
function answer(choice){const s=session;if(!s||s.answered||paused)return;const q=s.questions[s.i];const left=Math.max(0,s.left-(performance.now()-s.start));if(s.mode==='speed'&&left<=0)choice=null;s.answered=true;clearInterval(timer);const ok=choice===q.ans;data.answered++;if(ok){data.correct++;s.right++;s.combo++;s.maxCombo=Math.max(s.maxCombo,s.combo);s.score+=100+Math.min(5,s.combo-1)*20+(s.mode==='speed'?Math.floor(left/1000)*5:0);data.missed=data.missed.filter(id=>id!==q.id)}else{s.combo=0;if(!data.missed.includes(q.id))data.missed.push(q.id)}data.combo=Math.max(data.combo,s.maxCombo);save();s.results.push({q,choice,ok});for(const [i,b] of [...el('#qp-opts').children].entries()){b.disabled=true;if(q.opts[i]===q.ans)b.classList.add('qp-good');else if(q.opts[i]===choice)b.classList.add('qp-bad')}if(el('#qp-pause'))el('#qp-pause').disabled=true;if(el('#qp-time')&&choice===null)el('#qp-time').textContent='انتهى الوقت';try{navigator.vibrate?.(ok?25:[30,50,30])}catch{}
el('#qp-feedback').innerHTML='<div class="qp-note"><b class="'+(ok?'':'qp-badtext')+'">'+(ok?'إجابة صحيحة!':choice===null?'انتهى الوقت':'إجابة غير صحيحة')+'</b><p>'+q.why+'</p></div><button id="qp-next" class="qp-main qp-full">'+(s.i+1===s.questions.length?'النتيجة':'السؤال التالي')+'</button>';btn('#qp-next',()=>{if(++s.i===s.questions.length)finish();else question()});el('#qp-next').focus({preventScroll:true})}
function finish(){clearInterval(timer);view='result';const s=session;data.games++;data.best=Math.max(data.best,s.score);if(s.mode==='daily')data.days[s.date]=Math.max(data.days[s.date]||0,s.score);save();render(header('الرئيسية')+'<div class="qp-card qp-hero"><h1>أحسنت!</h1><p>أكملت الجولة</p><div class="qp-points">'+s.score+' نقطة</div><p>'+s.right+' من '+s.questions.length+' صحيحة · أفضل سلسلة '+s.maxCombo+'</p><button class="qp-main qp-full" id="qp-again">جولة أخرى</button></div><div class="qp-card"><h2>تفاصيل الإجابات</h2>'+s.results.map(({q,choice,ok})=>'<div class="qp-note"><b>'+(ok?'✓ ':'✗ ')+q.text+'</b><p>الإجابة الصحيحة: '+q.ans+'</p>'+(!ok?'<p>إجابتك: '+(choice||'انتهى الوقت')+'</p>':'')+'<p>'+q.why+'</p></div>').join('')+'<button class="qp-full" id="qp-review-now" '+(data.missed.length?'':'disabled')+'>راجع أخطاءك</button></div>');btn('#qp-back',home);btn('#qp-again',()=>start(s.mode));btn('#qp-review-now',()=>start('review'))}
function open(){priorFocus=document.activeElement;root.hidden=false;launch.hidden=true;document.getElementById('cv')?.setAttribute('aria-hidden','true');root.tabIndex=-1;home();root.focus()}
function close(){clearInterval(timer);root.hidden=true;session=null;document.getElementById('cv')?.removeAttribute('aria-hidden');launch.hidden=false;if(priorFocus&&priorFocus.focus)priorFocus.focus()}
launch.onclick=open;setInterval(()=>{const t=window.__tyk;launch.hidden=!(root.hidden&&t&&t.scene===t.Chooser&&!t.Chooser.busy)},200);
document.addEventListener('visibilitychange',()=>{if(document.hidden&&!root.hidden)pause()});
window.addEventListener('keydown',e=>{if(root.hidden)return;e.stopImmediatePropagation();if(e.key==='Escape'){e.preventDefault();el('#qp-back')?.click()}else if(view==='question'&&/^[1-4]$/.test(e.key)){e.preventDefault();el('#qp-opts')?.children[Number(e.key)-1]?.click()}},true);
// Unit-testable question selection without exposing user statistics.
if(typeof window!=='undefined')window.__quizPlus={bankSize:BANK.length,pack};
})();
