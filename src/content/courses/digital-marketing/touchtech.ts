// Original course content. Real companies and products are described from public facts as examples, not
// endorsements. Sunrise Bakery is fictional, the course's running example.
import type { Module } from '../../types'
import { L, box, cover, exercise, html, mcq, objectives, section, takeaways } from '../../helpers'

const W = 'touchtech'
const P = 'dmtch'

const questions = [
  mcq(P, W, 1, 'definition',
    L('What does “TouchTech” mean in this course?', 'ما معنى «تاتش تك» في هذا المساق؟'),
    [L('A physical thing you can touch, made smarter by digital technology inside or around it', 'شيء مادي يمكنك لمسه، تجعله التقنية الرقمية بداخله أو حوله أذكى'), L('A touch screen that replaces a physical product', 'شاشة لمس تحلّ محل منتج مادي'), L('A shop that sells only technology', 'متجر لا يبيع إلا التقنية')], 0,
    L('TouchTech keeps the tangible object or place and adds digital benefits such as tracking, guidance and connection.', 'تاتش تك يُبقي الشيء أو المكان الملموس ويضيف إليه ميزات رقمية مثل التتبّع والإرشاد والتواصل.')),
  mcq(P, W, 2, 'peloton',
    L('An exercise bike with a screen streams live classes and shows your output against other riders. What does each side add?', 'دراجة تمارين بشاشة تبثّ حصصًا مباشرة وتعرض أداءك مقارنةً بغيرك من الراكبين. ماذا يضيف كل جانب؟'),
    [L('The bike gives the real physical workout; the screen adds a coach, a class and your numbers', 'الدراجة تمنح التمرين البدني الحقيقي، والشاشة تضيف مدربًا وحصة وأرقامك'), L('The screen does the exercise for you', 'الشاشة تؤدي التمرين عنك'), L('The bike is only there to hold the screen', 'الدراجة موجودة فقط لحمل الشاشة')], 0,
    L('Neither half works as well alone: a video without a bike is passive, and a bike without a class is lonely and dull.', 'لا ينجح أي نصف بالقدر نفسه وحده: فيديو بلا دراجة تجربة سلبية، ودراجة بلا حصة تجربة موحشة ومملّة.')),
  mcq(P, W, 3, 'lego',
    L('A toy set mixes plastic bricks with an electronic figure that reads coloured bricks and makes sounds. Why is this TouchTech rather than a video game?', 'مجموعة ألعاب تمزج مكعبات بلاستيكية مع شخصية إلكترونية تقرأ المكعبات الملوّنة وتُصدر أصواتًا. لماذا هي تاتش تك وليست لعبة فيديو؟'),
    [L('Children still build and play with their hands; the electronics react to what they build', 'لأن الأطفال ما زالوا يبنون ويلعبون بأيديهم، والإلكترونيات تتفاعل مع ما يبنونه'), L('It has no physical parts', 'لأنها بلا أجزاء مادية'), L('It must be played on a television', 'لأنها لا تُلعب إلا على التلفاز')], 0,
    L('The play stays tangible and social; the technology adds feedback and surprise on top of the bricks.', 'اللعب يبقى ملموسًا واجتماعيًا، والتقنية تضيف ردود الفعل والمفاجأة فوق المكعبات.')),
  mcq(P, W, 4, 'ar',
    L('An app shows a life-size virtual sofa standing in your own living room through the phone’s camera. What is this called?', 'تطبيق يُظهر أريكة افتراضية بحجمها الحقيقي في غرفة جلوسك عبر كاميرا الهاتف. ماذا يسمّى ذلك؟'),
    [L('Augmented reality', 'الواقع المعزّز'), L('Virtual reality', 'الواقع الافتراضي'), L('Digital detox', 'التخلّص من السموم الرقمية')], 0,
    L('Augmented reality adds digital images to the real world you still see. Virtual reality replaces the world with a digital one.', 'الواقع المعزّز يضيف صورًا رقمية إلى العالم الحقيقي الذي ما زلت تراه، أما الواقع الافتراضي فيستبدل بالعالم عالمًا رقميًا.')),
  mcq(P, W, 5, 'serve-touch',
    L('Which is the best TouchTech design rule from this lesson?', 'أي قاعدة تصميم من قواعد تاتش تك في هذا الدرس هي الأفضل؟'),
    [L('The technology should serve the physical experience, not pull people away from it', 'على التقنية أن تخدم التجربة المادية، لا أن تسحب الناس بعيدًا عنها'), L('Add as many screens as possible', 'أضف أكبر عدد ممكن من الشاشات'), L('Hide the physical product behind an app', 'أخفِ المنتج المادي خلف تطبيق')], 0,
    L('Customers chose the physical thing for a reason. Good tech adds data, guidance or fun without stealing the moment.', 'اختار العملاء الشيء المادي لسبب. والتقنية الجيدة تضيف بيانات أو إرشادًا أو متعة دون أن تسرق اللحظة.')),
  mcq(P, W, 6, 'data',
    L('A smart product collects data about where and how people use it. What should its maker do?', 'منتج ذكي يجمع بيانات عن أماكن استخدامه وطريقته. ماذا يجب على صانعه أن يفعل؟'),
    [L('Collect only what it needs, explain it clearly and let people switch it off', 'أن يجمع ما يحتاجه فقط، ويشرحه بوضوح، ويتيح للناس إيقافه'), L('Collect everything, just in case', 'أن يجمع كل شيء احتياطًا'), L('Keep the data collection secret', 'أن يُبقي جمع البيانات سرًا')], 0,
    L('Trackability is the digital benefit that worries people most. Trust is part of the product.', 'قابلية التتبّع هي الميزة الرقمية التي تقلق الناس أكثر من غيرها، والثقة جزء من المنتج.')),
  mcq(P, W, 7, 'try-on',
    L('Why can a virtual try-on of glasses or make-up help sales?', 'لماذا قد تساعد التجربة الافتراضية للنظارات أو مستحضرات التجميل على زيادة المبيعات؟'),
    [L('It lets people see the product on their own face before they buy, which lowers the risk of a wrong choice', 'لأنها تتيح للناس رؤية المنتج على وجوههم قبل الشراء، فتقلّ مخاطرة الاختيار الخاطئ'), L('It removes the need for the product', 'لأنها تُغني عن المنتج'), L('It makes the product cheaper to make', 'لأنها تجعل صنع المنتج أرخص')], 0,
    L('Seeing it on you brings back some of the tangibility that online shopping loses.', 'رؤيته عليك تعيد شيئًا من الملموسية التي يفقدها التسوق الإلكتروني.')),
  mcq(P, W, 8, 'ar-fails',
    L('When does an augmented reality feature add least value?', 'متى تضيف ميزة الواقع المعزّز أقل قيمة؟'),
    [L('When it is a gimmick that does not help people decide, learn or enjoy something real', 'حين تكون حيلة لا تساعد الناس على اتخاذ قرار أو تعلّم شيء أو الاستمتاع بشيء حقيقي'), L('When it shows a product at its real size', 'حين تعرض المنتج بحجمه الحقيقي'), L('When it works on an ordinary phone', 'حين تعمل على هاتف عادي')], 0,
    L('AR is worth it when it answers a real question, such as “will it fit?” or “will it suit me?”', 'الواقع المعزّز يستحق حين يجيب عن سؤال حقيقي، مثل «هل سيتسع؟» أو «هل سيناسبني؟»')),
  mcq(P, W, 9, 'privacy',
    L('During the exercise, an AR feature asks for your camera, location and face data. Which analog benefit should you weigh this against?', 'أثناء التمرين تطلب ميزة واقع معزّز الوصول إلى كاميرتك وموقعك وبيانات وجهك. مقابل أي ميزة تناظرية ينبغي أن تزن ذلك؟'),
    [L('Anonymity', 'إخفاء الهوية'), L('Excitability', 'الإثارة'), L('Sociability', 'الأُنس الاجتماعي')], 0,
    L('The more a feature sees and records, the less private the experience. A good feature asks only for what it needs.', 'كلما رأت الميزة وسجّلت أكثر قلّت خصوصية التجربة. والميزة الجيدة لا تطلب إلا ما تحتاجه.')),
]

export const touchtech: Module = {
  id: W,
  courseId: 'digital-marketing',
  order: 7,
  cover: cover(L('Unit 7', 'الوحدة 7'), L('Synergy through TouchTech', 'التآزر عبر تاتش تك'), L('≈ 35 min', '≈ 35 دقيقة')),
  sections: [
    section({
      id: 'what-touchtech',
      lessons: ['what-touchtech'],
      label: L('Lesson 1', 'الدرس 1'),
      nav: L('Smart things you can hold', 'أشياء ذكية تمسكها بيدك'),
      title: L('TouchTech: smart things you can hold', 'تاتش تك: أشياء ذكية تمسكها بيدك'),
      standfirst: L('The second form of synergy: keep the touch, add the technology.', 'الشكل الثاني من التآزر: أبقِ اللمس، وأضف التقنية.'),
      blocks: [
        objectives([
          L('What “TouchTech” means, and which features it combines', 'ما معنى «تاتش تك»، وأي ميزات يجمع بينها'),
          L('Two real examples: a connected exercise bike and an interactive toy', 'مثالان حقيقيان: دراجة تمارين متصلة، ولعبة تفاعلية'),
          L('Why TouchTech can be powerful and also fragile', 'لماذا قد يكون تاتش تك قويًا وهشًّا في آن'),
        ]),
        html(L(
          `<h3>Keep the touch, add the tech</h3><p>The last unit looked at glocal, the synergy between local sociability and global visibility. This unit turns to a second form of synergy, which we call <strong>TouchTech</strong>. TouchTech is the synergy between the analog benefit of <strong>tangibility</strong> and digital benefits such as <strong>trackability</strong> and <strong>conversability</strong>. The product or place stays physical: you hold it, ride it, wear it or walk through it. Digital technology inside or around it adds what the physical thing alone cannot: measurement, guidance, connection to other people and a stream of fresh content.</p><p>TouchTech differs from digital dominance. In dominance, the digital version replaces the analog one, as a music file replaced the CD for most listeners. In TouchTech nothing is replaced. The physical experience remains the reason to buy, and the technology makes it richer, easier or more fun.</p>`,
          `<h3>أبقِ اللمس، وأضف التقنية</h3><p>تناولت الوحدة السابقة الغلوكال (<span lang="en">Glocal</span>)، أي التآزر (<span lang="en">Synergy</span>) بين الأُنس الاجتماعي (<span lang="en">Sociability</span>) المحلي والظهور (<span lang="en">Visibility</span>) العالمي. وتنتقل هذه الوحدة إلى شكل ثانٍ من التآزر نسمّيه <strong>تاتش تك</strong> (اللمس والتقنية). تاتش تك هو التآزر بين الميزة التناظرية (<span lang="en">Analog</span>) <strong>الملموسية</strong> (<span lang="en">Tangibility</span>) وميزات رقمية مثل <strong>قابلية التتبّع</strong> (<span lang="en">Trackability</span>) و<strong>قابلية الحوار</strong> (<span lang="en">Conversability</span>). يبقى المنتج أو المكان ماديًا: تمسكه أو تركبه أو ترتديه أو تمشي فيه. والتقنية الرقمية بداخله أو حوله تضيف ما لا يستطيعه الشيء المادي وحده: القياس، والإرشاد، والتواصل مع الآخرين، وتدفّقًا من المحتوى المتجدد.</p><p>ويختلف تاتش تك عن الهيمنة الرقمية (<span lang="en">Digital Dominance</span>). ففي الهيمنة (<span lang="en">Dominance</span>) تحلّ النسخة الرقمية محل التناظرية، كما حلّ الملف الموسيقي محل القرص المدمج عند معظم المستمعين. أما في تاتش تك فلا شيء يُستبدل. تبقى التجربة المادية هي سبب الشراء، والتقنية تجعلها أغنى أو أسهل أو أمتع.</p>`,
        )),
        exercise('dmtch-q001'),
        html(L(
          `<h3>A bike with a class inside</h3><p>Peloton, founded in New York in 2012, began selling its exercise bike in 2014. The bike is a solid, heavy machine, and the workout is entirely physical: your legs, your heart rate, your sweat. Its screen streams live and recorded classes led by instructors, and a leaderboard shows your output next to other riders taking the same class at home. The bike supplies tangibility; the screen supplies a coach, a community and your numbers over time. Neither half would be as appealing alone.</p><p>When gyms closed in 2020, demand soared and the company struggled to deliver bikes fast enough. Then, as gyms reopened, sales fell sharply, a treadmill had to be recalled after safety problems, and the company’s shares lost most of their value. Peloton shows both sides of TouchTech: the mix can be very attractive, but hardware is expensive to build, store and ship, and a physical product cannot be updated as easily as an app.</p>`,
          `<h3>دراجة بداخلها حصة تمارين</h3><p>بدأت Peloton، التي تأسست في نيويورك عام 2012، ببيع دراجة التمارين الخاصة بها عام 2014. الدراجة آلة متينة وثقيلة، والتمرين مادي بالكامل: ساقاك ونبض قلبك وعرقك. وشاشتها تبثّ حصصًا مباشرة ومسجّلة يقودها مدربون، ولوحة للنتائج تعرض أداءك إلى جانب راكبين آخرين يحضرون الحصة نفسها في بيوتهم. الدراجة توفّر الملموسية، والشاشة توفّر مدربًا ومجتمعًا وأرقامك عبر الزمن. ولن يكون أيٌّ من النصفين جذابًا بالقدر نفسه وحده.</p><p>وحين أُغلقت الصالات الرياضية عام 2020 ارتفع الطلب بشدة وعانت الشركة لتوصيل الدراجات بالسرعة الكافية. ثم مع عودة الصالات تراجعت المبيعات بحدّة، واضطرت الشركة إلى سحب جهاز مشي من السوق بعد مشكلات تتعلق بالسلامة، وخسرت أسهمها معظم قيمتها. تُظهر Peloton وجهَي تاتش تك: المزيج قد يكون جذابًا جدًا، لكن صنع الأجهزة وتخزينها وشحنها مكلف، والمنتج المادي لا يمكن تحديثه بسهولة التطبيق.</p>`,
        )),
        exercise('dmtch-q002'),
        html(L(
          `<h3>Bricks that talk back</h3><p>Toys offer a gentler example. In 2020 LEGO launched LEGO Super Mario. Children build courses from ordinary bricks, then move an electronic Mario figure across them. The figure has a small colour sensor and a speaker: it reads special coloured bricks to know whether Mario is on grass, in lava or near an enemy, collects virtual coins and plays the familiar sounds. A companion app suggests builds and keeps scores.</p><p>The heart of the toy is still analog. Children build, rebuild and play with their hands, often with a sibling or a friend at the same table. The technology reacts to what they build instead of pulling them onto a screen. That is the mark of good TouchTech: the digital part follows the physical one. Parents worried about screen time see bricks first; children see a game. Both get what they came for.</p><p>Watches that track a run, rings that measure sleep and pianos that light up the next key follow the same recipe: a physical activity people enjoy, made easier to follow, learn or share.</p>`,
          `<h3>مكعبات تردّ عليك</h3><p>تقدّم الألعاب مثالًا ألطف. ففي عام 2020 أطلقت ليغو مجموعة LEGO Super Mario. يبني الأطفال مسارات من المكعبات العادية، ثم يحرّكون عليها شخصية ماريو إلكترونية. للشخصية مستشعر ألوان صغير ومكبّر صوت: تقرأ مكعبات ملوّنة خاصة لتعرف هل ماريو على العشب أم في الحمم أم قرب عدو، وتجمع عملات افتراضية، وتُصدر الأصوات المألوفة. وتطبيق مرافق يقترح تصاميم ويحفظ النتائج.</p><p>قلب اللعبة ما زال تناظريًا. يبني الأطفال ويعيدون البناء ويلعبون بأيديهم، غالبًا مع أخ أو صديق على الطاولة نفسها. والتقنية تتفاعل مع ما يبنونه بدل أن تسحبهم إلى شاشة. وهذه علامة تاتش تك الجيد: الجزء الرقمي يتبع الجزء المادي. يرى الأهل القلقون من وقت الشاشات المكعباتِ أولًا، ويرى الأطفال لعبة. وكلاهما يحصل على ما جاء من أجله.</p><p>والساعات التي تتتبّع الجري، والخواتم التي تقيس النوم، والبيانو الذي يضيء المفتاح التالي، تتبع الوصفة نفسها: نشاط مادي يستمتع به الناس، يصبح أسهل في المتابعة أو التعلّم أو المشاركة.</p>`,
        )),
        exercise('dmtch-q003'),
        box('example', L('Sunrise Bakery: a touch of tech', 'مخبز الشروق: لمسة من التقنية'), L(
          `<p>The bakery’s sourdough starter lives in a jar on the shelf, and customers love hearing about it. A cheap thermometer with an app now logs the dough’s temperature overnight, so the bakers sleep better and the bread is more consistent. Nothing about the loaf changes for the customer except that it is good every day, which is TouchTech working quietly behind the counter.</p>`,
          `<p>تعيش خميرة العجين المخمّر في المخبز في وعاء على الرف، ويحب الزبائن سماع حكايتها. والآن يسجّل ميزان حرارة رخيص مع تطبيق حرارةَ العجين طوال الليل، فينام الخبّازون أهدأ ويصير الخبز أكثر انتظامًا. لا يتغيّر شيء في الرغيف بالنسبة للزبون سوى أنه جيد كل يوم، وهذا تاتش تك يعمل بهدوء خلف المنضدة.</p>`,
        )),
        takeaways([
          L('TouchTech joins analog tangibility with digital benefits such as tracking and connection.', 'تاتش تك يجمع الملموسية التناظرية مع ميزات رقمية مثل التتبّع والتواصل.'),
          L('Nothing is replaced: the physical experience stays the reason to buy.', 'لا شيء يُستبدل: تبقى التجربة المادية هي سبب الشراء.'),
          L('The mix can be powerful, but hardware is costly and slow to change.', 'المزيج قد يكون قويًا، لكن الأجهزة مكلفة وبطيئة التغيير.'),
        ]),
      ],
    }),

    section({
      id: 'touchtech-tips',
      lessons: ['touchtech-tips'],
      label: L('Lesson 2', 'الدرس 2'),
      nav: L('Augmented reality and three tips', 'الواقع المعزّز وثلاث نصائح'),
      title: L('TouchTech: augmented reality and three tips', 'تاتش تك: الواقع المعزّز وثلاث نصائح'),
      standfirst: L('Digital pictures laid over the real world, and how to make technology serve the touch.', 'صور رقمية فوق العالم الحقيقي، وكيف تجعل التقنية في خدمة اللمس.'),
      blocks: [
        objectives([
          L('What augmented reality is, and how it differs from virtual reality', 'ما الواقع المعزّز، وكيف يختلف عن الواقع الافتراضي'),
          L('How brands use it to bring back some of the touch that online shopping loses', 'كيف تستخدمه العلامات لاستعادة شيء من اللمس الذي يفقده التسوق الإلكتروني'),
          L('Three tips for designing TouchTech', 'ثلاث نصائح لتصميم تاتش تك'),
        ]),
        html(L(
          `<h3>Augmented reality: the world, plus</h3><p><strong>Augmented reality</strong> (AR) lays digital images over the real world you still see, usually through a phone’s camera. It differs from <strong>virtual reality</strong> (VR), which shuts out the real world behind a headset and replaces it with a digital one. AR is a natural TouchTech tool because it keeps you in your physical surroundings.</p><p>The game Pokémon GO, launched in 2016, made AR famous almost overnight. Players walked through real streets and parks to find virtual creatures that appeared on their screens, and parks filled with strangers chatting about the game. It was downloaded hundreds of millions of times within months. For marketers the lesson was striking: a digital game had pushed people outdoors and into shops, cafés and landmarks that took part.</p>`,
          `<h3>الواقع المعزّز: العالم، وأكثر</h3><p><strong>الواقع المعزّز</strong> (<span lang="en">Augmented Reality</span>) يضع صورًا رقمية فوق العالم الحقيقي الذي ما زلت تراه، عادةً عبر كاميرا الهاتف. وهو يختلف عن <strong>الواقع الافتراضي</strong> (<span lang="en">Virtual Reality</span>) الذي يحجب العالم الحقيقي خلف نظارة خاصة ويستبدل به عالمًا رقميًا. والواقع المعزّز أداة طبيعية لتاتش تك (<span lang="en">TouchTech</span>) لأنه يُبقيك في محيطك المادي.</p><p>جعلت لعبة Pokémon GO، التي أُطلقت عام 2016، الواقعَ المعزّز مشهورًا بين ليلة وضحاها تقريبًا. كان اللاعبون يمشون في شوارع وحدائق حقيقية ليجدوا مخلوقات افتراضية تظهر على شاشاتهم، وامتلأت الحدائق بغرباء يتحدثون عن اللعبة. ونُزّلت مئات ملايين المرات خلال أشهر. وكان الدرس للمسوّقين لافتًا: لعبة رقمية دفعت الناس إلى الخروج من البيوت والدخول إلى المتاجر والمقاهي والمعالم التي شاركت فيها.</p>`,
        )),
        exercise('dmtch-q004'),
        html(L(
          `<h3>Bringing touch back to online shopping</h3><p>Online shopping is efficient, but unit 1 showed what it loses: you cannot touch, try or measure. AR wins some of that back. IKEA’s app can scan your room with the phone’s camera, erase your own furniture from the picture and fill it with true-to-scale IKEA pieces, so you can see whether a sofa fits and suits the walls before you buy. Glasses sellers let you try frames on a live video of your face, and beauty brands let you test a lipstick shade the same way. Shoe and watch brands show their products on your foot or wrist.</p><p>These tools answer the questions that stop people buying online: “Will it fit?” and “Will it suit me?” They do not replace the real thing, since the sofa still arrives in a box, but they lower the risk of a wrong choice and the cost of returns. In the language of this course, AR lends a little tangibility to a digital purchase.</p>`,
          `<h3>إعادة اللمس إلى التسوق الإلكتروني</h3><p>التسوق الإلكتروني فعّال، لكن الوحدة الأولى بيّنت ما يفقده: لا تستطيع اللمس ولا التجربة ولا القياس. والواقع المعزّز يستعيد بعض ذلك. فتطبيق إيكيا يستطيع أن يمسح غرفتك بكاميرا الهاتف، ويمحو أثاثك من الصورة، ويملؤها بقطع من إيكيا بحجمها الحقيقي، فترى هل تتسع الأريكة وهل تلائم الجدران قبل أن تشتريها. ويتيح بائعو النظارات تجربة الإطارات على صورة حية لوجهك، وتتيح علامات التجميل اختبار لون أحمر الشفاه بالطريقة نفسها. وتعرض علامات الأحذية والساعات منتجاتها على قدمك أو معصمك.</p><p>تجيب هذه الأدوات عن الأسئلة التي تمنع الناس من الشراء عبر الإنترنت: «هل سيتسع؟» و«هل سيناسبني؟» وهي لا تحلّ محل الشيء الحقيقي، فالأريكة ما زالت تصل في صندوق، لكنها تقلّل مخاطرة الاختيار الخاطئ وتكلفة الإرجاع. وبلغة هذا المساق، يُعير الواقع المعزّز الشراءَ الرقمي شيئًا من الملموسية (<span lang="en">Tangibility</span>).</p>`,
        )),
        exercise('dmtch-q007'),
        html(L(
          `<h3>Three tips for TouchTech</h3><ol><li><strong>Let the tech serve the touch.</strong> People chose the physical product for a reason: the ride, the build, the taste, the fit. Good TouchTech adds data, guidance or fun without stealing the moment. If the screen becomes the main event, you have built a weaker version of a digital product.</li><li><strong>Make it easy and optional.</strong> The best technology here feels invisible: no long set-up, no forced app, no account just to use a kettle. People who want the plain physical product should still be able to enjoy it.</li><li><strong>Earn trust with data.</strong> Connected products collect information about homes, bodies and habits. Trackability is the digital benefit that worries people most, as unit 5 showed. Collect only what you need, say clearly what you collect and why, keep it safe and let people switch it off.</li></ol><p>A simple test for any TouchTech idea: would customers miss the technology if it disappeared tomorrow, and would they still love the physical product without it? The best ideas earn “yes” to both.</p>`,
          `<h3>ثلاث نصائح لتاتش تك</h3><ol><li><strong>اجعل التقنية في خدمة اللمس.</strong> اختار الناس المنتج المادي لسبب: الركوب، أو البناء، أو الطعم، أو المقاس. وتاتش تك الجيد يضيف بيانات أو إرشادًا أو متعة دون أن يسرق اللحظة. فإذا صارت الشاشة هي الحدث الرئيسي فقد صنعت نسخة أضعف من منتج رقمي.</li><li><strong>اجعلها سهلة واختيارية.</strong> أفضل تقنية هنا هي التي لا تكاد تُرى: لا إعداد طويل، ولا تطبيق مفروض، ولا حساب لمجرد استعمال غلاية. ومن يريد المنتج المادي البسيط ينبغي أن يظل قادرًا على الاستمتاع به.</li><li><strong>اكسب الثقة بالبيانات.</strong> المنتجات المتصلة تجمع معلومات عن البيوت والأجسام والعادات. وقابلية التتبّع (<span lang="en">Trackability</span>) هي الميزة الرقمية التي تقلق الناس أكثر من غيرها، كما أظهرت الوحدة الخامسة. اجمع ما تحتاجه فقط، وقل بوضوح ماذا تجمع ولماذا، واحفظه بأمان، ودع الناس يوقفونه.</li></ol><p>اختبار بسيط لأي فكرة من أفكار تاتش تك: هل سيفتقد العملاء التقنية لو اختفت غدًا، وهل سيظلون يحبون المنتج المادي من دونها؟ أفضل الأفكار تنال «نعم» على السؤالين.</p>`,
        )),
        exercise('dmtch-q005'),
        exercise('dmtch-q006'),
        box('example', L('Sunrise Bakery: a cake you can see first', 'مخبز الشروق: كعكة تراها أولًا'), L(
          `<p>Customers ordering a celebration cake online often ask how big it really is. The bakery adds a photo of each size next to a coffee cup and a hand, and a short video of the cake being boxed. It is not AR, but it answers the same question, “will it be enough?”, with a lighter touch. If the shop later tries an AR preview, the test stays the same: does it help people choose?</p>`,
          `<p>كثيرًا ما يسأل الزبائن الذين يطلبون كعكة مناسبة عبر الإنترنت عن حجمها الحقيقي. فيضيف المخبز صورة لكل حجم بجانب فنجان قهوة ويد، ومقطعًا قصيرًا للكعكة وهي توضع في العلبة. ليس هذا واقعًا معزّزًا، لكنه يجيب عن السؤال نفسه، «هل ستكفي؟»، بلمسة أخف. وإن جرّب المحل لاحقًا معاينة بالواقع المعزّز فالاختبار يبقى نفسه: هل تساعد الناس على الاختيار؟</p>`,
        )),
        takeaways([
          L('Augmented reality adds digital images to the real world; virtual reality replaces it.', 'الواقع المعزّز يضيف صورًا رقمية إلى العالم الحقيقي، أما الواقع الافتراضي فيستبدل به عالمًا آخر.'),
          L('AR lends online shopping some tangibility by answering “will it fit?” and “will it suit me?”', 'الواقع المعزّز يمنح التسوق الإلكتروني شيئًا من الملموسية بالإجابة عن «هل سيتسع؟» و«هل سيناسبني؟»'),
          L('Let the tech serve the touch, keep it easy and optional, and earn trust with data.', 'اجعل التقنية في خدمة اللمس، واجعلها سهلة واختيارية، واكسب الثقة بالبيانات.'),
        ]),
      ],
    }),

    section({
      id: 'ar-app',
      lessons: ['ar-app'],
      label: L('Lesson 3', 'الدرس 3'),
      nav: L('Exercise: try an AR app', 'تمرين: جرّب تطبيق واقع معزّز'),
      title: L('Exercise: try an augmented reality app', 'تمرين: جرّب تطبيقًا للواقع المعزّز'),
      standfirst: L('Use AR in a real place for fifteen minutes, then judge it as a marketer.', 'استخدم الواقع المعزّز في مكان حقيقي لربع ساعة، ثم احكم عليه كمسوّق.'),
      blocks: [
        objectives([
          L('Where augmented reality is used in marketing today', 'أين يُستخدم الواقع المعزّز في التسويق اليوم'),
          L('How to try an AR feature and judge what it adds', 'كيف تجرّب ميزة واقع معزّز وتحكم على ما تضيفه'),
          L('What makes AR helpful rather than a gimmick', 'ما الذي يجعل الواقع المعزّز مفيدًا لا مجرد حيلة'),
        ]),
        html(L(
          `<h3>AR is already in your pocket</h3><p>You do not need special glasses to use augmented reality. Most smartphones sold in recent years can run it, and many people use it without thinking of it as AR. Camera filters that put ears or sunglasses on your face are AR. So are apps that measure a table with the camera, star maps that label the stars when you point your phone at the night sky, and search results that let you place a life-size 3D animal or object in your room. In shopping, AR appears in furniture apps, virtual try-ons for glasses, make-up, shoes and watches, and in packaging that comes to life when you point a camera at it.</p><p>Brands like AR because it is memorable and shareable, and because it can make an online product feel present. But it costs money to build and keep up to date, and many AR features are opened once and forgotten. The question for a marketer is always the same: does it help people decide, learn or enjoy something real?</p>`,
          `<h3>الواقع المعزّز في جيبك أصلًا</h3><p>لا تحتاج إلى نظارة خاصة لتستخدم الواقع المعزّز (<span lang="en">Augmented Reality</span>). فمعظم الهواتف الذكية التي بيعت في السنوات الأخيرة تستطيع تشغيله، وكثيرون يستخدمونه دون أن يفكروا فيه بهذا الاسم. فمرشحات الكاميرا التي تضع أذنين أو نظارة شمسية على وجهك واقع معزّز. وكذلك التطبيقات التي تقيس طاولة بالكاميرا، وخرائط النجوم التي تسمّي النجوم حين توجّه هاتفك إلى سماء الليل، ونتائج البحث التي تتيح لك وضع حيوان أو شيء ثلاثي الأبعاد بحجمه الحقيقي في غرفتك. وفي التسوق يظهر الواقع المعزّز في تطبيقات الأثاث، والتجربة الافتراضية للنظارات ومستحضرات التجميل والأحذية والساعات، وفي عبوات تنبض بالحياة حين توجّه إليها الكاميرا.</p><p>تحب العلامات التجارية الواقع المعزّز لأنه يبقى في الذاكرة ويسهل تشاركه، ولأنه قد يجعل المنتج المعروض عبر الإنترنت يبدو حاضرًا. لكن بناءه وتحديثه يكلّفان مالًا، وكثير من ميزاته يُفتح مرة ثم يُنسى. والسؤال للمسوّق دائمًا واحد: هل يساعد الناس على اتخاذ قرار أو تعلّم شيء أو الاستمتاع بشيء حقيقي؟</p>`,
        )),
        exercise('dmtch-q008'),
        html(L(
          `<h3>The exercise</h3><p>Set aside about half an hour.</p><ol><li><strong>Choose one AR feature.</strong> It can be a furniture app that places items in your room, a virtual try-on for glasses or make-up, a star map, a measuring app, a museum or zoo app, or a camera filter from a brand. Free features are fine.</li><li><strong>Use it in a real place for fifteen minutes.</strong> Try it in your room, on your street or in a park. If possible, use it with another person.</li><li><strong>Write down three things.</strong> What did the digital layer add that the physical place or product could not give alone? What did the physical side give that a screen alone could not? Would it make you more or less likely to buy, visit or recommend something, and why?</li><li><strong>Note one problem.</strong> Was it slow, inaccurate, tiring for the eyes or awkward in public? Did it ask for data you did not want to share?</li></ol><p>If you are studying with others, compare notes. You will often find that the same feature delights one person and annoys another, which is useful to know before you build one.</p>`,
          `<h3>التمرين</h3><p>خصّص نحو نصف ساعة.</p><ol><li><strong>اختر ميزة واحدة للواقع المعزّز.</strong> قد تكون تطبيق أثاث يضع القطع في غرفتك، أو تجربة افتراضية للنظارات أو مستحضرات التجميل، أو خريطة للنجوم، أو تطبيقًا للقياس، أو تطبيقًا لمتحف أو حديقة حيوان، أو مرشح كاميرا من إحدى العلامات. والميزات المجانية تفي بالغرض.</li><li><strong>استخدمها في مكان حقيقي لربع ساعة.</strong> جرّبها في غرفتك، أو في شارعك، أو في حديقة. واستخدمها مع شخص آخر إن أمكن.</li><li><strong>دوّن ثلاثة أمور.</strong> ماذا أضافت الطبقة الرقمية مما لا يستطيع المكان أو المنتج المادي تقديمه وحده؟ وماذا قدّم الجانب المادي مما لا تستطيعه الشاشة وحدها؟ وهل تزيد احتمال أن تشتري شيئًا أو تزوره أو توصي به، أم تقلّله، ولماذا؟</li><li><strong>سجّل مشكلة واحدة.</strong> هل كانت بطيئة، أو غير دقيقة، أو متعبة للعينين، أو محرجة أمام الناس؟ وهل طلبت بيانات لم ترغب في مشاركتها؟</li></ol><p>إن كنت تدرس مع آخرين فقارنوا ملاحظاتكم. ستجدون غالبًا أن الميزة نفسها تُسعد شخصًا وتزعج آخر، وهذا أمر مفيد أن تعرفه قبل أن تبني ميزة كهذه.</p>`,
        )),
        box('analogy', L('Reading your notes as a marketer', 'اقرأ ملاحظاتك كمسوّق'), L(
          `<p>Sort what you found into the course’s features. If the AR answered “will it fit?” or “will it suit me?”, it lent <strong>tangibility</strong> to a digital choice. If you laughed about it with someone, it added <strong>sociability</strong>. If it surprised you, that was <strong>excitability</strong>. If it asked for your camera, location or face data, weigh that against <strong>anonymity</strong>. A feature that scores on the first three without costing much of the fourth is worth building.</p>`,
          `<p>صنّف ما وجدته وفق ميزات المساق. إن أجاب الواقع المعزّز عن «هل سيتسع؟» أو «هل سيناسبني؟» فقد أعار الاختيار الرقمي شيئًا من <strong>الملموسية</strong> (<span lang="en">Tangibility</span>). وإن ضحكت بسببه مع أحد فقد أضاف <strong>أُنسًا اجتماعيًا</strong>. وإن فاجأك فتلك <strong>إثارة</strong>. وإن طلب كاميرتك أو موقعك أو بيانات وجهك فزِن ذلك مقابل <strong>إخفاء الهوية</strong>. والميزة التي تكسب في الثلاث الأولى دون أن تكلّف كثيرًا من الرابعة تستحق البناء.</p>`,
        )),
        exercise('dmtch-q009'),
        box('example', L('Sunrise Bakery: the bakery’s test', 'مخبز الشروق: اختبار المخبز'), L(
          `<p>The owner tried a free AR app that places 3D objects on a table. A model of a three-tier cake looked impressive, but customers still asked the same thing: “What does it taste like?” The bakery decided the money was better spent on tasting slices for wedding customers. AR may come later for wedding displays; for now, the real cake wins.</p>`,
          `<p>جرّب صاحب المخبز تطبيقًا مجانيًا للواقع المعزّز يضع أشياء ثلاثية الأبعاد على طاولة. بدا نموذج كعكة من ثلاث طبقات مبهرًا، لكن الزبائن ظلوا يسألون السؤال نفسه: «ما طعمها؟» فقرّر المخبز أن المال يُنفق على نحو أفضل في شرائح تذوّق لزبائن الأعراس. قد يأتي الواقع المعزّز لاحقًا لعرض كعكات الأعراس، أما الآن فالكعكة الحقيقية هي الرابحة.</p>`,
        )),
        takeaways([
          L('Augmented reality is already on most phones, in filters, measuring tools, star maps and try-ons.', 'الواقع المعزّز موجود أصلًا في معظم الهواتف: في المرشحات وأدوات القياس وخرائط النجوم والتجارب الافتراضية.'),
          L('Judge an AR feature by what it adds to a real place or product, and what it costs in privacy.', 'احكم على ميزة الواقع المعزّز بما تضيفه إلى مكان أو منتج حقيقي، وبما تكلّفه من الخصوصية.'),
          L('AR is worth building when it helps people decide, learn or enjoy something real.', 'الواقع المعزّز يستحق البناء حين يساعد الناس على اتخاذ قرار أو تعلّم شيء أو الاستمتاع بشيء حقيقي.'),
        ]),
      ],
    }),
  ],
  questions,
}
