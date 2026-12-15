// Original course content. Real companies, schools and organisations are described from public facts as examples,
// not endorsements. Sunrise Bakery is fictional, the course's running example.
import type { Module } from '../../types'
import { L, box, cover, exercise, html, mcq, objectives, section, table, takeaways } from '../../helpers'

const W = 'distancing'
const P = 'dmdis'

const questions = [
  mcq(P, W, 1, 'definition',
    L('What does it mean for an analog offering to transform by “distancing”?', 'ماذا يعني أن يتحوّل عرض تناظري عبر «الابتعاد»؟'),
    [L('It redefines itself as a way to escape screens, and sells less technology as a benefit', 'أن يعيد تعريف نفسه وسيلةً للهرب من الشاشات، ويبيع قلة التقنية بوصفها ميزة'), L('It moves its business to another country', 'أن ينقل نشاطه إلى بلد آخر'), L('It adds as many digital features as possible', 'أن يضيف أكبر عدد ممكن من الميزات الرقمية')], 0,
    L('Distancing turns “no screens” into the product’s promise: attention, calm, sleep or real conversation.', 'الابتعاد يجعل «لا شاشات» وعدَ المنتج: الانتباه، والهدوء، والنوم، أو الحديث الحقيقي.')),
  mcq(P, W, 2, 'vs-resistance',
    L('How does distancing differ from the resistance of units 4 and 5?', 'كيف يختلف الابتعاد عن المقاومة في الوحدتين الرابعة والخامسة؟'),
    [L('Resistance is analog lasting despite the digital; distancing is analog deliberately reshaped as an answer to it', 'المقاومة صمود التناظري رغم الرقمي، أما الابتعاد فإعادة تشكيل متعمّدة للتناظري ردًّا عليه'), L('They are exactly the same', 'هما الشيء نفسه تمامًا'), L('Distancing only applies to schools', 'الابتعاد ينطبق على المدارس فقط')], 0,
    L('A paper ballot simply survived. A phone with no apps was designed because smartphones exist.', 'ورقة الاقتراع صمدت ببساطة، أما الهاتف الخالي من التطبيقات فقد صُمّم لأن الهواتف الذكية موجودة.')),
  mcq(P, W, 3, 'freewrite',
    L('A writing device has a keyboard and a small e-ink screen, no internet browser, and saves drafts to the cloud. What does this show?', 'جهاز للكتابة فيه لوحة مفاتيح وشاشة صغيرة من الحبر الإلكتروني، ولا متصفح فيه، ويحفظ المسودات في السحابة. ماذا يُظهر ذلك؟'),
    [L('Distancing is selective: it removes the distractions but can keep useful digital features', 'أن الابتعاد انتقائي: يزيل المشتّتات لكنه قد يحتفظ بالميزات الرقمية المفيدة'), L('Distancing means using no electricity at all', 'أن الابتعاد يعني عدم استخدام الكهرباء إطلاقًا'), L('Writers no longer need computers', 'أن الكتّاب لم يعودوا بحاجة إلى الحواسيب')], 0,
    L('People are not against all technology; they are against the parts that steal their attention.', 'الناس ليسوا ضد كل التقنية، بل ضد الأجزاء التي تسرق انتباههم.')),
  mcq(P, W, 4, 'gain',
    L('Which message sells a phone-free event best?', 'أي رسالة تسوّق فعالية بلا هواتف على أفضل وجه؟'),
    [L('What people gain: full attention, real conversation and a night they will remember', 'ما يكسبه الناس: انتباه كامل، وحديث حقيقي، وليلة سيتذكرونها'), L('What people lose: no phones allowed, no exceptions', 'ما يخسره الناس: الهواتف ممنوعة بلا استثناء'), L('Phones are bad for you', 'الهواتف مضرّة بك')], 0,
    L('Distancing works when it promises a benefit, not a punishment. Lead with what the experience gives.', 'الابتعاد ينجح حين يَعِد بفائدة لا بعقوبة. ابدأ بما تمنحه التجربة.')),
  mcq(P, W, 5, 'easy',
    L('Why do some concerts lock phones in pouches that open only at the exit, instead of just asking people not to use them?', 'لماذا تُقفل بعض الحفلات الهواتف في أكياس لا تُفتح إلا عند المخرج، بدل أن تطلب من الناس عدم استخدامها فحسب؟'),
    [L('Making distance easy works better than relying on willpower', 'لأن تسهيل الابتعاد ينجح أكثر من الاعتماد على قوة الإرادة'), L('Pouches are a form of payment', 'لأن الأكياس وسيلة دفع'), L('Phones damage the sound system', 'لأن الهواتف تتلف نظام الصوت')], 0,
    L('A pouch removes the temptation while letting people keep their phones, which is a small design that changes behaviour.', 'الكيس يزيل الإغراء ويُبقي الهاتف مع صاحبه، وهو تصميم صغير يغيّر السلوك.')),
  mcq(P, W, 6, 'found-online',
    L('A phone-free retreat has a website and an Instagram account. Is that a contradiction?', 'منتجع خالٍ من الهواتف له موقع إلكتروني وحساب على إنستغرام. هل هذا تناقض؟'),
    [L('No: distancing brands still use digital tools to be found, as resistance coexists with the digital', 'لا: علامات الابتعاد تستخدم الأدوات الرقمية لتُكتشف، كما تتعايش المقاومة مع الرقمي'), L('Yes: it should close its accounts', 'نعم: عليه أن يغلق حساباته'), L('Yes: guests will not trust it', 'نعم: لن يثق به النزلاء')], 0,
    L('People look for an escape from screens on a screen. Being honest about that is part of the brand.', 'يبحث الناس عن مهرب من الشاشات على شاشة، والصدق بشأن ذلك جزء من العلامة.')),
  mcq(P, W, 7, 'detox',
    L('After a day without a smartphone, someone says they read a book, slept better but missed group chats. What is the marketing lesson?', 'بعد يوم بلا هاتف ذكي، قال أحدهم إنه قرأ كتابًا ونام أفضل لكنه افتقد المجموعات الإخبارية. ما الدرس التسويقي؟'),
    [L('Both sides have real value; offerings that help people find a balance meet a real need', 'للجانبين قيمة حقيقية، والعروض التي تساعد الناس على إيجاد التوازن تلبّي حاجة حقيقية'), L('Smartphones have no value', 'الهواتف الذكية بلا قيمة'), L('Nobody wants to reduce screen time', 'لا أحد يريد تقليل وقت الشاشة')], 0,
    L('A detox shows what digital gives and what it takes. Marketers can serve the balance people want.', 'التخلّص من السموم الرقمية يكشف ما يمنحه الرقمي وما يأخذه، ويستطيع المسوّقون خدمة التوازن الذي يريده الناس.')),
  mcq(P, W, 8, 'four-patterns',
    L('A bookshop opens a website, a café is designed for photos, and a camp collects phones at the gate. Which patterns are these, in order?', 'مكتبة تفتح موقعًا إلكترونيًا، ومقهى صُمّم للصور، ومخيّم يجمع الهواتف عند البوابة. أي أنماط هذه بالترتيب؟'),
    [L('Synergy, transformation by embracing, transformation by distancing', 'تآزر، ثم تحوّل عبر الاحتضان، ثم تحوّل عبر الابتعاد'), L('Dominance, resistance, synergy', 'هيمنة، ثم مقاومة، ثم تآزر'), L('Resistance, dominance, embracing', 'مقاومة، ثم هيمنة، ثم احتضان')], 0,
    L('The website works alongside the shop (synergy), the café’s design changed for cameras (embracing), and the camp sells escape (distancing).', 'الموقع يعمل إلى جانب المكتبة (تآزر)، وتصميم المقهى تغيّر من أجل الكاميرات (احتضان)، والمخيّم يبيع الهرب (ابتعاد).')),
  mcq(P, W, 9, 'start-question',
    L('Which question does this course suggest asking first about any product?', 'أي سؤال يقترح هذا المساق طرحه أولًا عن أي منتج؟'),
    [L('Which digital and analog benefits matter most to its customers?', 'أي الميزات الرقمية والتناظرية أهمّ عند عملائه؟'), L('Which new app should we build?', 'أي تطبيق جديد علينا أن نبني؟'), L('How do we remove everything analog?', 'كيف نزيل كل ما هو تناظري؟')], 0,
    L('The pattern follows from the customer: weigh the eight features, then decide to digitise, keep, combine or transform.', 'النمط يتبع العميل: زِن الميزات الثماني، ثم قرّر أن ترقمن أو تُبقي أو تجمع أو تحوّل.')),
]

export const distancing: Module = {
  id: W,
  courseId: 'digital-marketing',
  order: 9,
  cover: cover(L('Unit 9', 'الوحدة 9'), L('Transformation through distancing', 'التحوّل عبر الابتعاد عن الرقمي'), L('≈ 35 min', '≈ 35 دقيقة')),
  sections: [
    section({
      id: 'what-distancing',
      lessons: ['what-distancing'],
      label: L('Lesson 1', 'الدرس 1'),
      nav: L('Selling the escape from screens', 'بيع المهرب من الشاشات'),
      title: L('Distancing: selling the escape from screens', 'الابتعاد: بيع المهرب من الشاشات'),
      standfirst: L('The second way to transform: an analog offering that defines itself against the digital.', 'الطريق الثاني للتحوّل: عرض تناظري يعرّف نفسه في مواجهة الرقمي.'),
      blocks: [
        objectives([
          L('What transformation by “distancing” means', 'ما معنى التحوّل عبر «الابتعاد»'),
          L('How it differs from the resistance of units 4 and 5', 'كيف يختلف عن المقاومة في الوحدتين الرابعة والخامسة'),
          L('Real examples: phone-free classrooms, a writing device and a minimalist phone', 'أمثلة حقيقية: فصول بلا هواتف، وجهاز للكتابة، وهاتف بسيط'),
        ]),
        html(L(
          `<h3>Less tech as a promise</h3><p>The last unit looked at analog offerings that transform by embracing the digital. This unit looks at the opposite route: <strong>distancing</strong>. An analog offering transforms by distancing when it redefines itself against the digital world, so that offering <em>less</em> technology becomes its main benefit. Its promise is attention, calm, sleep, privacy or real conversation, the very things many people feel their screens have taken.</p><p>Distancing is close to the resistance of units 4 and 5, but it is not the same. In resistance, an analog product lasts because its physical or protective benefits still beat the digital alternative: vinyl, paper ballots and paper calendars simply survived. In distancing, an offering is deliberately reshaped, or even invented, as an answer to digital overload. A phone with no apps only makes sense because smartphones exist. The digital world is part of its story.</p>`,
          `<h3>قلة التقنية وعدًا</h3><p>تناولت الوحدة السابقة العروض التناظرية (<span lang="en">Analog</span>) التي تتحوّل باحتضان الرقمي. وتتناول هذه الوحدة الطريق المعاكس: <strong>الابتعاد</strong> (<span lang="en">Distancing</span>). يتحوّل العرض التناظري بالابتعاد حين يعيد تعريف نفسه في مواجهة العالم الرقمي، فيصير تقديم تقنية <em>أقل</em> ميزته الرئيسية. ووعده هو الانتباه، والهدوء، والنوم، والخصوصية، أو الحديث الحقيقي، وهي الأشياء نفسها التي يشعر كثيرون أن شاشاتهم أخذتها منهم.</p><p>الابتعاد قريب من المقاومة (<span lang="en">Resistance</span>) في الوحدتين الرابعة والخامسة، لكنه ليس مثلها. ففي المقاومة يصمد المنتج التناظري لأن ميزاته المادية أو ما يوفّره من حماية ما زالت تتفوّق على البديل الرقمي: أسطوانات الفينيل وأوراق الاقتراع والتقاويم الورقية صمدت ببساطة. أما في الابتعاد فيُعاد تشكيل العرض عمدًا، أو يُبتكر أصلًا، ردًّا على التخمة الرقمية. فالهاتف الخالي من التطبيقات لا معنى له إلا لأن الهواتف الذكية موجودة. العالم الرقمي جزء من قصته.</p>`,
        )),
        exercise('dmdis-q001'),
        exercise('dmdis-q002'),
        html(L(
          `<h3>Schools that keep screens out</h3><p>Since January 2024, secondary schools in the Netherlands have kept phones out of the classroom. In 2025 a study for the government asked 317 of these schools how it was going: three in four said pupils concentrated better, and about two in three said the social climate had improved. These were the schools’ own impressions, not test scores, yet they show what a little distance from screens can be worth.</p><p>The idea is spreading far beyond the Netherlands. In 2023 UNESCO counted almost one in four countries with laws or policies banning smartphones in schools, and more governments have followed since, citing attention, learning and wellbeing. Whatever one thinks of the evidence, the school day is being transformed: what used to be ordinary, a classroom without phones, has become a feature that parents look for and schools advertise.</p>`,
          `<h3>مدارس تُبقي الشاشات خارجها</h3><p>منذ يناير 2024 تُبقي المدارس الثانوية في هولندا الهواتف خارج الفصول. وفي عام 2025 سألت دراسة أُجريت للحكومة 317 مدرسة منها عن النتيجة: قالت ثلاث من كل أربع إن التلاميذ صاروا أكثر تركيزًا، وقال نحو ثلثيها إن الأجواء الاجتماعية تحسّنت. كانت هذه انطباعات المدارس نفسها لا نتائج اختبارات، لكنها تُظهر كم قد تساوي مسافة صغيرة عن الشاشات.</p><p>والفكرة تنتشر اليوم أبعد بكثير من هولندا. ففي عام 2023 أحصت اليونسكو قرابة ربع دول العالم بقوانين أو سياسات تمنع الهواتف الذكية في المدارس، وتبعتها حكومات أخرى منذ ذلك الحين، مستندة إلى الانتباه والتعلّم والصحة النفسية. وأيًّا كان رأي المرء في الأدلة، فإن اليوم الدراسي يتحوّل: ما كان عاديًا، أي صف بلا هواتف، صار ميزة يبحث عنها الأهل وتُعلن عنها المدارس.</p>`,
        )),
        html(L(
          `<h3>Products built to do less</h3><p>Some new products are designed around distance. The Freewrite, made by the Detroit company Astrohaus and first funded on Kickstarter in 2014, looks like a small typewriter with a mechanical keyboard and an e-ink screen. It has no web browser, no email and no notifications; it does one thing, writing, and quietly saves drafts to the cloud. The Light Phone II, launched in 2019, is a small phone with an e-ink screen for calls, messages and a few simple tools, but no social media, no browser and no app store. Its makers describe it as a phone designed to be used as little as possible.</p><p>Both examples show that distancing is selective. These products do use digital technology: cloud saving, mobile networks, software updates. What they remove is the part people feel steals their attention. That is a useful insight for marketers: customers are rarely against technology as a whole; they are against what it does to their time and focus.</p>`,
          `<h3>منتجات صُنعت لتفعل أقل</h3><p>بعض المنتجات الجديدة مصمّم حول فكرة الابتعاد. فجهاز Freewrite، الذي تصنعه شركة Astrohaus في ديترويت وحصل على تمويله الأول عبر Kickstarter عام 2014، يشبه آلة كاتبة صغيرة بلوحة مفاتيح ميكانيكية وشاشة من الحبر الإلكتروني. لا متصفح فيه ولا بريد ولا إشعارات، فهو يفعل شيئًا واحدًا هو الكتابة، ويحفظ المسودات بهدوء في السحابة. أما Light Phone II، الذي أُطلق عام 2019، فهاتف صغير بشاشة من الحبر الإلكتروني للمكالمات والرسائل وبعض الأدوات البسيطة، ولكن بلا مواقع تواصل ولا متصفح ولا متجر تطبيقات. ويصفه صانعوه بأنه هاتف صُمّم ليُستخدم أقل ما يمكن.</p><p>يُظهر المثالان أن الابتعاد انتقائي. فهذه المنتجات تستخدم التقنية الرقمية فعلًا: الحفظ في السحابة، وشبكات الهاتف، وتحديثات البرامج. وما تزيله هو الجزء الذي يشعر الناس أنه يسرق انتباههم. وهذه فكرة مفيدة للمسوّقين: نادرًا ما يكون العملاء ضد التقنية ككل، بل ضد ما تفعله بوقتهم وتركيزهم.</p>`,
        )),
        exercise('dmdis-q003'),
        box('example', L('Sunrise Bakery: a table without phones', 'مخبز الشروق: طاولة بلا هواتف'), L(
          `<p>The bakery has one long table where neighbours often share breakfast on Fridays. The owner adds a small basket and a hand-written sign: “Phones rest here; conversation is on the house.” Nobody is forced, and there is no ban elsewhere in the shop. But the table becomes known as the place to talk, and some people come on Fridays just for it.</p>`,
          `<p>في المخبز طاولة طويلة واحدة كثيرًا ما يتشارك عليها الجيران الفطور أيام الجمعة. فيضع صاحب المخبز سلة صغيرة ولافتة مكتوبة باليد: «الهواتف تستريح هنا، والحديث على حساب المحل». لا أحد يُجبَر، ولا منع في باقي المحل. لكن الطاولة تصبح معروفة بأنها مكان الحديث، ويأتي بعض الناس أيام الجمعة من أجلها وحدها.</p>`,
        )),
        takeaways([
          L('Distancing: an analog offering reshaped so that less technology becomes its main benefit.', 'الابتعاد: عرض تناظري أُعيد تشكيله لتصير قلة التقنية ميزته الرئيسية.'),
          L('Resistance survives the digital; distancing is designed as an answer to it.', 'المقاومة تصمد أمام الرقمي، أما الابتعاد فمصمّم ردًّا عليه.'),
          L('Distancing is selective: it removes distractions, not every useful digital feature.', 'الابتعاد انتقائي: يزيل المشتّتات، لا كل ميزة رقمية مفيدة.'),
        ]),
      ],
    }),

    section({
      id: 'distancing-tips',
      lessons: ['distancing-tips'],
      label: L('Lesson 2', 'الدرس 2'),
      nav: L('Four tips for distancing', 'أربع نصائح للابتعاد'),
      title: L('Distancing: four tips for marketers', 'الابتعاد: أربع نصائح للمسوّقين'),
      standfirst: L('Phone-free concerts, unplugged holidays, and how to sell distance without preaching.', 'حفلات بلا هواتف، وعطلات بلا اتصال، وكيف تبيع الابتعاد دون وعظ.'),
      blocks: [
        objectives([
          L('How concerts, clubs and hotels sell time away from screens', 'كيف تبيع الحفلات والنوادي والفنادق وقتًا بعيدًا عن الشاشات'),
          L('Four tips for marketing an offering that distances itself from the digital', 'أربع نصائح لتسويق عرض يبتعد عن الرقمي'),
          L('Why distancing brands still need the digital to be found', 'لماذا تحتاج علامات الابتعاد إلى الرقمي لتُكتشف'),
        ]),
        html(L(
          `<h3>Paying to be unplugged</h3><p>A growing number of businesses sell time away from screens. Yondr, founded in San Francisco in 2014, makes small fabric pouches that lock a phone at the entrance of a concert, a comedy show or a school; you keep your phone, but you can only unlock it at a base near the exit. Comedians and musicians use it so that audiences watch the show rather than film it, and jokes do not leak online. In Amsterdam, three friends started the Offline Club, which sells tickets to evenings where guests hand in their phones at the door, then read, talk or play board games. It has since opened in other cities, London and Paris among them.</p><p>Hotels and holiday homes now offer “digital detox” stays with a lockbox for devices, no television and books on the shelves. Some restaurants offer a small discount to diners who leave their phones at the door. In each case, the absence of technology is the product, and people pay for it.</p>`,
          `<h3>أن تدفع لتنفصل</h3><p>يتزايد عدد المشاريع التي تبيع وقتًا بعيدًا عن الشاشات. فشركة Yondr، التي تأسست في سان فرانسيسكو عام 2014، تصنع أكياسًا صغيرة من القماش تُقفل الهاتف عند مدخل حفل موسيقي أو عرض كوميدي أو مدرسة، فيبقى هاتفك معك لكنك لا تستطيع فتحه إلا عند قاعدة قرب المخرج. ويستخدمها الكوميديون والموسيقيون ليشاهد الجمهور العرض بدل تصويره، ولكي لا تتسرّب النكات إلى الإنترنت. وفي أمستردام أسّس ثلاثة أصدقاء Offline Club، الذي يبيع تذاكر لأمسيات يسلّم فيها الضيوف هواتفهم عند الباب، ثم يقرؤون أو يتحدثون أو يلعبون ألعاب الطاولة. وقد افتُتح منذ ذلك الحين في مدن أخرى، منها لندن وباريس.</p><p>وتقدّم الفنادق وبيوت العطلات اليوم إقامات «للتخلّص من السموم الرقمية (<span lang="en">Digital Detox</span>)» فيها صندوق مقفل للأجهزة، وبلا تلفاز، مع كتب على الرفوف. وتمنح بعض المطاعم خصمًا صغيرًا لمن يترك هاتفه عند الباب. وفي كل حالة يكون غياب التقنية هو المنتج، ويدفع الناس مقابله.</p>`,
        )),
        exercise('dmdis-q005'),
        html(L(
          `<h3>Four tips for distancing</h3><ol><li><strong>Sell the gain, not the ban.</strong> “No phones” sounds like a rule; “your full attention for two hours” sounds like a gift. Lead with what people get: presence, conversation, sleep, focus, a memory that is theirs alone.</li><li><strong>Make distance easy.</strong> Willpower is weak against a buzzing phone. Lockboxes, pouches, baskets, alarm clocks in hotel rooms and a quiet room in an office remove the temptation instead of asking people to resist it.</li><li><strong>Keep a lifeline.</strong> People worry about emergencies, children and work. A landline at the desk, a staffed phone, or an agreed time to check messages makes distance feel safe rather than reckless. Distancing that feels like a punishment drives people away.</li><li><strong>Don’t preach.</strong> Many customers love their phones and simply want a break. Respect that. A brand that lectures people about screen time will seem smug; a brand that offers a pleasant alternative will seem kind.</li></ol>`,
          `<h3>أربع نصائح للابتعاد</h3><ol><li><strong>بِع المكسب لا المنع.</strong> «ممنوع الهواتف» تبدو قاعدة، أما «انتباهك الكامل لساعتين» فتبدو هدية. ابدأ بما يحصل عليه الناس: الحضور، والحديث، والنوم، والتركيز، وذكرى تخصّهم وحدهم.</li><li><strong>سهّل الابتعاد (<span lang="en">Distancing</span>).</strong> قوة الإرادة ضعيفة أمام هاتف يهتزّ. فالصناديق المقفلة والأكياس والسلال والمنبّهات في غرف الفنادق وغرفة هادئة في مكتب تزيل الإغراء بدل أن تطلب من الناس مقاومته.</li><li><strong>احتفظ بخط نجاة.</strong> يقلق الناس بشأن الطوارئ والأطفال والعمل. هاتف أرضي في مكتب الاستقبال، أو هاتف يردّ عليه موظف، أو وقت متفق عليه لتفقّد الرسائل، يجعل الابتعاد آمنًا لا متهوّرًا. والابتعاد الذي يبدو عقوبة يُبعد الناس.</li><li><strong>لا تعِظ.</strong> كثير من العملاء يحبون هواتفهم ويريدون استراحة فحسب. احترم ذلك. فالعلامة التي تلقي على الناس محاضرات عن وقت الشاشة تبدو متعالية، والعلامة التي تقدّم بديلًا ممتعًا تبدو لطيفة.</li></ol>`,
        )),
        exercise('dmdis-q004'),
        html(L(
          `<h3>Found online, enjoyed offline</h3><p>There is an irony in distancing: people usually discover an escape from screens on a screen. A phone-free retreat needs a website, reviews and photos; a low-tech school publishes its philosophy online; the Light Phone is sold through its website and social media. This is not hypocrisy. It is the same coexistence we saw with vinyl records and bookstores in unit 4. Distancing brands use digital tools to be found and booked, and then deliver an experience that keeps those tools out of the way.</p><p>Be honest about it. Say clearly where phones are welcome and where they rest, how bookings and payments work, and how to reach guests in an emergency. Customers forgive a brand for using the internet; they do not forgive one that promises calm and then floods them with emails. A distancing brand should send few messages, and make each one worth reading.</p>`,
          `<h3>يُكتشف على الإنترنت، ويُستمتع به بعيدًا عنه</h3><p>في الابتعاد مفارقة: الناس يكتشفون عادةً المهرب من الشاشات على شاشة. فالمنتجع الخالي من الهواتف يحتاج إلى موقع ومراجعات وصور، والمدرسة قليلة التقنية تنشر فلسفتها على الإنترنت، وهاتف Light Phone يُباع عبر موقعه ومواقع التواصل. وهذا ليس نفاقًا، بل هو التعايش نفسه الذي رأيناه مع أسطوانات الفينيل والمكتبات في الوحدة الرابعة. فعلامات الابتعاد تستخدم الأدوات الرقمية لتُكتشف وتُحجز، ثم تقدّم تجربة تُبعد هذه الأدوات عن الطريق.</p><p>كن صادقًا في ذلك. قل بوضوح أين الهواتف مرحّب بها وأين تستريح، وكيف يجري الحجز والدفع، وكيف يمكن الوصول إلى النزلاء في حالة طارئة. فالعملاء يسامحون العلامة على استخدامها الإنترنت، لكنهم لا يسامحون علامة تَعِد بالهدوء ثم تُغرقهم بالرسائل. وعلى علامة الابتعاد أن ترسل رسائل قليلة، وأن تجعل كل واحدة منها جديرة بالقراءة.</p>`,
        )),
        exercise('dmdis-q006'),
        box('example', L('Sunrise Bakery: four tips at the long table', 'مخبز الشروق: أربع نصائح عند الطاولة الطويلة'), L(
          `<p><strong>Gain:</strong> the sign promises conversation, not a ban. <strong>Easy:</strong> a basket with a soft cloth for phones, in sight of their owners. <strong>Lifeline:</strong> the bakery’s landline number is on the sign for anyone who must be reachable. <strong>No preaching:</strong> the rest of the shop has Wi-Fi, and the Friday post online simply says, “The long table is waiting.”</p>`,
          `<p><strong>المكسب:</strong> اللافتة تَعِد بالحديث لا بالمنع. <strong>السهولة:</strong> سلة فيها قطعة قماش ناعمة للهواتف، على مرأى من أصحابها. <strong>خط النجاة:</strong> رقم الهاتف الأرضي للمخبز مكتوب على اللافتة لمن يجب أن يبقى متاحًا. <strong>بلا وعظ:</strong> في باقي المحل شبكة إنترنت لاسلكية، ومنشور الجمعة على الإنترنت يقول ببساطة: «الطاولة الطويلة بانتظاركم».</p>`,
        )),
        takeaways([
          L('Concerts, clubs, hotels and restaurants now sell time away from screens.', 'الحفلات والنوادي والفنادق والمطاعم تبيع اليوم وقتًا بعيدًا عن الشاشات.'),
          L('Sell the gain, make distance easy, keep a lifeline, and don’t preach.', 'بِع المكسب، وسهّل الابتعاد، واحتفظ بخط نجاة، ولا تعِظ.'),
          L('Distancing brands still use digital tools to be found; be honest about where screens fit.', 'علامات الابتعاد تستخدم الأدوات الرقمية لتُكتشف، فكن صادقًا بشأن مكان الشاشات.'),
        ]),
      ],
    }),

    section({
      id: 'digital-detox',
      lessons: ['digital-detox'],
      label: L('Lesson 3', 'الدرس 3'),
      nav: L('Exercise: a digital detox', 'تمرين: يوم بلا شاشات'),
      title: L('Exercise: a digital detox, and the course in one picture', 'تمرين: يوم بلا شاشات، والمساق في صورة واحدة'),
      standfirst: L('Spend a day away from your screens, then put the course’s four patterns together.', 'اقضِ يومًا بعيدًا عن شاشاتك، ثم اجمع أنماط المساق الأربعة معًا.'),
      blocks: [
        objectives([
          L('How to run a short digital detox and learn from it', 'كيف تجري تجربة قصيرة للابتعاد عن الشاشات وتتعلّم منها'),
          L('What a detox reveals about digital and analog benefits', 'ماذا تكشف هذه التجربة عن الميزات الرقمية والتناظرية'),
          L('How the four patterns of the course fit together', 'كيف تتلاءم أنماط المساق الأربعة معًا'),
        ]),
        html(L(
          `<h3>The exercise: one day, unplugged</h3><p>The best way to understand distancing is to try it. Choose one day, or at least one evening, in the coming week, and plan a <strong>digital detox</strong>: time without your smartphone and other non-essential screens.</p><ol><li><strong>Prepare.</strong> Tell the people who usually reach you, and give them another way to contact you in an emergency, such as a landline or a family member’s number. Turn off notifications the night before.</li><li><strong>Put the phone away.</strong> Switch it off or leave it in a drawer. If you must keep it for safety, keep it out of sight and use it only for calls. Avoid swapping it for a tablet or a laptop.</li><li><strong>Plan analog things to do.</strong> A walk, a meal with someone, a book, a board game, cooking, a museum, a sport or simply rest. Use a paper map, a watch or a paper list if you need them.</li><li><strong>Notice.</strong> Each time you reach for your phone, note the moment and what you wanted it for.</li></ol>`,
          `<h3>التمرين: يوم واحد بلا اتصال</h3><p>أفضل طريقة لفهم الابتعاد (<span lang="en">Distancing</span>) أن تجرّبه. اختر يومًا واحدًا، أو مساءً واحدًا على الأقل، في الأسبوع القادم، وخطّط لـ<strong>التخلّص من السموم الرقمية</strong> (<span lang="en">Digital Detox</span>): وقت بلا هاتفك الذكي وبلا الشاشات الأخرى غير الضرورية.</p><ol><li><strong>استعدّ.</strong> أخبر من يتواصلون معك عادةً، وأعطهم وسيلة أخرى للاتصال بك في حالة طارئة، مثل هاتف أرضي أو رقم أحد أفراد العائلة. وأوقف الإشعارات في الليلة السابقة.</li><li><strong>ضع الهاتف جانبًا.</strong> أطفئه أو اتركه في درج. وإن كان لا بد أن تُبقيه معك للسلامة فأبقِه بعيدًا عن نظرك واستخدمه للمكالمات فقط. وتجنّب أن تستبدل به جهازًا لوحيًا أو حاسوبًا محمولًا.</li><li><strong>خطّط لأنشطة تناظرية (<span lang="en">Analog</span>).</strong> نزهة، أو وجبة مع أحد، أو كتاب، أو لعبة لوحية، أو طبخ، أو متحف، أو رياضة، أو مجرد راحة. واستخدم خريطة ورقية أو ساعة يد أو قائمة على الورق إن احتجت إليها.</li><li><strong>لاحظ.</strong> في كل مرة تمدّ فيها يدك إلى هاتفك، دوّن اللحظة وما الذي أردته منه.</li></ol>`,
        )),
        html(L(
          `<h3>Afterwards: three questions</h3><p>When the day is over, write a few lines on each question. <strong>1.</strong> What did you miss most, and which digital benefit was it: affordability, visibility, conversability or trackability? <strong>2.</strong> What did you gain, and which analog benefit was it: sociability, tangibility, excitability or anonymity? <strong>3.</strong> Would you pay for a product, place or service that made this kind of break easier? What would it be, and how would you market it without preaching?</p><p>Most people find the answers surprising. They miss maps, messages and music more than social feeds. They notice how often they reach for the phone out of habit. And they remember the day more clearly than an ordinary one. Your notes are a small market study of the need that distancing brands serve.</p>`,
          `<h3>بعد ذلك: ثلاثة أسئلة</h3><p>حين ينتهي اليوم اكتب بضعة أسطر عن كل سؤال. <strong>1.</strong> ما أكثر ما افتقدته، وأي ميزة رقمية كانت: انخفاض التكلفة (<span lang="en">Affordability</span>)، أم الظهور (<span lang="en">Visibility</span>)، أم قابلية الحوار (<span lang="en">Conversability</span>)، أم قابلية التتبّع (<span lang="en">Trackability</span>)؟ <strong>2.</strong> ماذا كسبت، وأي ميزة تناظرية كانت: الأُنس الاجتماعي (<span lang="en">Sociability</span>)، أم الملموسية (<span lang="en">Tangibility</span>)، أم الإثارة (<span lang="en">Excitability</span>)، أم إخفاء الهوية؟ <strong>3.</strong> هل ستدفع مقابل منتج أو مكان أو خدمة تجعل هذا النوع من الاستراحة أسهل؟ ما هو، وكيف تسوّقه دون وعظ؟</p><p>يجد معظم الناس الإجابات مفاجئة. فهم يفتقدون الخرائط والرسائل والموسيقى أكثر مما يفتقدون مواقع التواصل. ويلاحظون كم مرة يمدّون أيديهم إلى الهاتف بحكم العادة. ويتذكّرون ذلك اليوم بوضوح أكبر من يوم عادي. وملاحظاتك دراسة سوق صغيرة للحاجة التي تخدمها علامات الابتعاد.</p>`,
        )),
        exercise('dmdis-q007'),
        html(L(
          `<h3>The course in one picture</h3><p>You have now met all four patterns of the digital marketing revolution, each with two routes. Every product or service sits somewhere on this map, and it can move as technology and customers change.</p>`,
          `<h3>المساق في صورة واحدة</h3><p>تعرّفت الآن على أنماط ثورة التسويق الرقمي الأربعة، ولكل منها طريقان. وكل منتج أو خدمة يقع في مكان ما على هذه الخريطة، وقد ينتقل مع تغيّر التقنية والعملاء.</p>`,
        )),
        table(
          [L('Pattern', 'النمط'), L('What happens', 'ماذا يحدث'), L('Routes', 'الطريقان'), L('Examples from the course', 'أمثلة من المساق')],
          [
            [L('Dominance', 'الهيمنة'), L('Digital wins', 'ينتصر الرقمي'), L('Efficiency, democracy', 'الكفاءة، الديمقراطية'), L('Item trackers, online reviews', 'أجهزة التتبّع، المراجعات الإلكترونية')],
            [L('Resistance', 'المقاومة'), L('Analog holds its ground', 'يصمد التناظري'), L('Physicality, protection', 'الطابع المادي، الحماية'), L('Vinyl records, paper ballots', 'أسطوانات الفينيل، أوراق الاقتراع')],
            [L('Synergy', 'التآزر'), L('Both together add up to more', 'الاثنان معًا يحقّقان أكثر'), L('Glocal, TouchTech', 'الغلوكال، تاتش تك'), L('parkrun, Amazon Go, AR try-ons', 'parkrun، Amazon Go، التجربة بالواقع المعزّز')],
            [L('Transformation', 'التحوّل'), L('Analog changes shape', 'يتغيّر شكل التناظري'), L('Embracing, distancing', 'الاحتضان، الابتعاد'), L('Museum of Ice Cream, phone-free schools', 'متحف الآيس كريم، مدارس بلا هواتف')],
          ],
        ),
        exercise('dmdis-q008'),
        html(L(
          `<h3>Where to start</h3><p>The map is only useful if it starts with customers. For any product, begin with the question that has run through the whole course: which digital and analog benefits matter most to the people who buy it? Weigh the eight features, then choose: digitise what customers want faster, cheaper or more open; keep what they value for its touch, its people or its protection; combine what works better together; and reshape what the digital world has changed around you. The last unit of the course turns that question into a practical plan.</p>`,
          `<h3>من أين تبدأ</h3><p>الخريطة لا تفيد إلا إذا بدأت بالعملاء. فلأي منتج ابدأ بالسؤال الذي رافق المساق كله: أي الميزات الرقمية والتناظرية أهمّ عند من يشترونه؟ زِن الميزات الثماني، ثم اختر: رقمِن ما يريده العملاء أسرع أو أرخص أو أكثر انفتاحًا، وأبقِ ما يقدّرونه للمسه أو لناسه أو لما يوفّره من حماية، واجمع ما ينجح أكثر معًا، وأعد تشكيل ما غيّره العالم الرقمي من حولك. والوحدة الأخيرة من المساق تحوّل هذا السؤال إلى خطة عملية.</p>`,
        )),
        exercise('dmdis-q009'),
        takeaways([
          L('A short digital detox shows what digital gives, what it takes, and the need distancing brands serve.', 'تجربة قصيرة بعيدًا عن الشاشات تكشف ما يمنحه الرقمي وما يأخذه، والحاجة التي تخدمها علامات الابتعاد.'),
          L('Four patterns, eight routes: dominance, resistance, synergy and transformation.', 'أربعة أنماط وثمانية طرق: الهيمنة، والمقاومة، والتآزر، والتحوّل.'),
          L('Always start from customers: which digital and analog benefits matter most to them?', 'ابدأ دائمًا من العملاء: أي الميزات الرقمية والتناظرية أهمّ عندهم؟'),
        ]),
      ],
    }),
  ],
  questions,
}
