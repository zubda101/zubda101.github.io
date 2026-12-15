// Original course content. Real companies and events are described from public facts as examples, not endorsements.
// Sunrise Bakery is fictional, the course's running example.
import type { Module } from '../../types'
import { L, box, cover, exercise, html, mcq, objectives, section, takeaways } from '../../helpers'

const W = 'glocal'
const P = 'dmglo'

const questions = [
  mcq(P, W, 1, 'synergy',
    L('In this course, when do digital and analog show “synergy”?', 'في هذا المساق، متى يُظهر الرقمي والتناظري «تآزرًا»؟'),
    [L('When combining them gives customers more than either could alone', 'حين يمنح الجمعُ بينهما العملاءَ أكثر مما يمنحه أيٌّ منهما وحده'), L('When the digital version replaces the analog one', 'حين تحلّ النسخة الرقمية محل التناظرية'), L('When the analog version survives without any digital help', 'حين تصمد النسخة التناظرية دون أي مساعدة رقمية')], 0,
    L('Synergy is the third pattern: neither side wins alone. The digital benefits amplify the analog ones, and the mix beats both.', 'التآزر هو النمط الثالث: لا ينتصر أي طرف وحده. الميزات الرقمية تضخّم الميزات التناظرية، والمزيج يتفوّق على الاثنين.')),
  mcq(P, W, 2, 'warby',
    L('Why would an online glasses seller such as Warby Parker open hundreds of physical shops?', 'لماذا يفتح بائع نظارات عبر الإنترنت مثل Warby Parker مئات المتاجر الفعلية؟'),
    [L('People want to try frames on and get advice in person, and the shops also help online sales', 'لأن الناس يريدون تجربة الإطارات وتلقّي النصيحة وجهًا لوجه، والمتاجر تساعد المبيعات الإلكترونية أيضًا'), L('Selling online had become illegal', 'لأن البيع عبر الإنترنت صار ممنوعًا'), L('Shops are always cheaper to run than a website', 'لأن تشغيل المتاجر أرخص دائمًا من الموقع الإلكتروني')], 0,
    L('Glasses sit on your face, so touch and advice matter. The website and the shops feed each other, which is synergy.', 'النظارة توضع على الوجه، فاللمس والنصيحة مهمّان. والموقع والمتاجر يغذّي كلٌّ منهما الآخر، وهذا هو التآزر.')),
  mcq(P, W, 3, 'glocal',
    L('Which pair of features does “glocal” bring together?', 'أي ميزتين يجمع بينهما «الغلوكال»؟'),
    [L('Analog sociability and digital visibility', 'الأُنس الاجتماعي التناظري والظهور الرقمي'), L('Analog anonymity and digital trackability', 'إخفاء الهوية التناظري وقابلية التتبّع الرقمية'), L('Analog excitability and digital affordability', 'الإثارة التناظرية وانخفاض التكلفة الرقمي')], 0,
    L('Glocal joins a local, face-to-face community (sociability) with the worldwide reach of the internet (visibility).', 'الغلوكال يجمع مجتمعًا محليًا يلتقي وجهًا لوجه (الأُنس الاجتماعي) مع الوصول العالمي للإنترنت (الظهور).')),
  mcq(P, W, 4, 'parkrun',
    L('parkrun is a free 5 km run held every Saturday in thousands of parks, with online sign-up and results. Why is it a good glocal example?', 'parkrun جري مجاني لمسافة 5 كيلومترات يُقام كل سبت في آلاف الحدائق، مع تسجيل ونتائج عبر الإنترنت. لماذا هو مثال جيد على الغلوكال؟'),
    [L('Each run is a local, in-person community, and the digital network spreads it worldwide', 'كل جري مجتمع محلي يلتقي حضوريًا، والشبكة الرقمية تنشره في أنحاء العالم'), L('Runners race against people in other countries on a screen', 'لأن العدّائين يتسابقون مع أشخاص في بلدان أخرى عبر الشاشة'), L('It replaced running clubs with an app', 'لأنه استبدل تطبيقًا بأندية الجري')], 0,
    L('The run itself is analog and social; the website, barcodes and emailed results make it easy to find, join and repeat anywhere.', 'الجري نفسه تناظري واجتماعي، أما الموقع والرموز الشريطية والنتائج المرسلة بالبريد فتجعله سهل الاكتشاف والانضمام والتكرار في أي مكان.')),
  mcq(P, W, 5, 'go-local',
    L('McDonald’s sells a potato burger in India and grilled chicken in flatbread in the Gulf. Which direction of glocal is this?', 'تبيع ماكدونالدز برغر بالبطاطس في الهند ودجاجًا مشويًا في خبز عربي في الخليج. أي اتجاه من الغلوكال هذا؟'),
    [L('A global brand going local', 'علامة عالمية تتحوّل إلى محلية'), L('A local business going global', 'نشاط محلي يتحوّل إلى عالمي'), L('Neither: it is digital dominance', 'لا هذا ولا ذاك: إنها هيمنة رقمية')], 0,
    L('The brand and its systems are global, but the menu is shaped by local tastes and customs.', 'العلامة وأنظمتها عالمية، لكن قائمة الطعام تتشكّل وفق الأذواق والعادات المحلية.')),
  mcq(P, W, 6, 'findable',
    L('A small café has loyal regulars but few new customers. Which glocal tip should it try first?', 'لمقهى صغير زبائن دائمون أوفياء لكن زبائنه الجدد قليلون. أي نصيحة من نصائح الغلوكال عليه أن يجرّبها أولًا؟'),
    [L('Be findable: a complete map listing, photos and replies to reviews', 'كن سهل الإيجاد: بطاقة مكتملة على الخرائط، وصور، وردود على المراجعات'), L('Close the shop and sell only online', 'أغلق المحل وبِع عبر الإنترنت فقط'), L('Stop talking to regulars to save time', 'توقّف عن الحديث مع الزبائن الدائمين لتوفير الوقت')], 0,
    L('Most people now look for local places on a phone first. Digital visibility brings new people to the analog experience.', 'معظم الناس يبحثون اليوم عن الأماكن المحلية على الهاتف أولًا. والظهور الرقمي يجلب أناسًا جددًا إلى التجربة التناظرية.')),
  mcq(P, W, 7, 'just-walk-out',
    L('In an Amazon Go shop you take what you want and walk out, and the bill arrives in the app. Which features does it combine?', 'في متجر Amazon Go تأخذ ما تريد وتخرج، وتصلك الفاتورة في التطبيق. أي ميزات يجمع بينها؟'),
    [L('Tangibility (real products in your hand) and trackability (cameras and sensors follow what you take)', 'الملموسية (منتجات حقيقية في يدك) وقابلية التتبّع (الكاميرات والمستشعرات تتابع ما تأخذه)'), L('Anonymity and conversability', 'إخفاء الهوية وقابلية الحوار'), L('Excitability and affordability', 'الإثارة وانخفاض التكلفة')], 0,
    L('You pick up real food, as in any shop; the technology tracks each item so checkout disappears.', 'تلتقط طعامًا حقيقيًا كما في أي متجر، والتقنية تتتبّع كل سلعة فيختفي طابور الدفع.')),
  mcq(P, W, 8, 'cash',
    L('Why did Amazon start accepting cash in some Go shops in 2019?', 'لماذا بدأت أمازون قبول النقود في بعض متاجر Go عام 2019؟'),
    [L('Some cities banned cash-free shops, to protect people without bank cards and those who prefer privacy', 'لأن بعض المدن منعت المتاجر التي لا تقبل النقود، حمايةً لمن لا يملكون بطاقات مصرفية ولمن يفضّلون الخصوصية'), L('Cash is faster than the app', 'لأن النقود أسرع من التطبيق'), L('The cameras stopped working', 'لأن الكاميرات توقفت عن العمل')], 0,
    L('A fully tracked shop leaves out people without bank accounts and removes the anonymity of cash. Protection still matters in a synergy.', 'المتجر المتتبَّع بالكامل يستبعد من لا يملكون حسابات مصرفية ويلغي إخفاء الهوية الذي يمنحه النقد. الحماية تبقى مهمة حتى في التآزر.')),
  mcq(P, W, 9, 'go-limits',
    L('Amazon closed some Go shops and dropped “Just Walk Out” from its larger US grocery stores. What is the lesson?', 'أغلقت أمازون بعض متاجر Go وأوقفت «اخرج فحسب» في متاجر البقالة الأكبر في الولايات المتحدة. ما الدرس؟'),
    [L('Clever technology still has to pay for itself and fit the shop and its customers', 'التقنية الذكية يجب أن تغطي تكلفتها وأن تناسب المتجر وعملاءه'), L('Physical shops have no future', 'المتاجر الفعلية لا مستقبل لها'), L('Customers dislike fresh food', 'العملاء لا يحبون الطعام الطازج')], 0,
    L('The system was costly and suited quick, small baskets better than big weekly shops. Synergy has to work for the business too.', 'كان النظام مكلفًا ويناسب المشتريات الصغيرة السريعة أكثر من التسوق الأسبوعي الكبير. التآزر يجب أن ينجح للمشروع أيضًا.')),
]

export const glocal: Module = {
  id: W,
  courseId: 'digital-marketing',
  order: 6,
  cover: cover(L('Unit 6', 'الوحدة 6'), L('Synergy through glocal', 'التآزر عبر الغلوكال'), L('≈ 35 min', '≈ 35 دقيقة')),
  sections: [
    section({
      id: 'what-synergy',
      lessons: ['what-synergy'],
      label: L('Lesson 1', 'الدرس 1'),
      nav: L('When the two worlds work together', 'حين يعمل العالمان معًا'),
      title: L('Synergy: when digital and analog work together', 'التآزر: حين يعمل الرقمي والتناظري معًا'),
      standfirst: L('The third pattern: neither side wins alone, because the mix is worth more than either part.', 'النمط الثالث: لا ينتصر أي طرف وحده، لأن المزيج يساوي أكثر من كل جزء على حدة.'),
      blocks: [
        objectives([
          L('What “synergy” between digital and analog means', 'ما معنى «التآزر» بين الرقمي والتناظري'),
          L('Why online companies open physical shops', 'لماذا تفتح الشركات الإلكترونية متاجر فعلية'),
          L('What “glocal” means, and which features it joins', 'ما معنى «الغلوكال»، وأي ميزات يجمع بينها'),
        ]),
        html(L(
          `<h3>Beyond winners and losers</h3><p>So far this course has treated digital and analog as rivals. In units 2 and 3, the digital version won: customers preferred it for its efficiency or its democracy. In units 4 and 5, the analog version held its ground through physicality and protection. But unit 1 named two more patterns, and this unit and the next look at the first of them: <strong>synergy</strong>.</p><p>Synergy is the condition in which combining digital and analog creates more value for customers than either could alone. It works best when the benefits of the digital amplify the benefits of the analog: the website makes the shop easier to find, and the shop makes the website easier to trust. Instead of asking “digital or analog?”, synergy asks “which parts of each, and how do they fit?”</p>`,
          `<h3>أبعد من رابح وخاسر</h3><p>حتى الآن تعامل هذا المساق مع الرقمي والتناظري (<span lang="en">Analog</span>) بوصفهما متنافسين. في الوحدتين الثانية والثالثة فازت النسخة الرقمية: فضّلها العملاء لكفاءتها أو لديمقراطيتها. وفي الوحدتين الرابعة والخامسة صمدت النسخة التناظرية بفضل طابعها المادي وما توفّره من حماية. لكن الوحدة الأولى سمّت نمطين آخرين، وتتناول هذه الوحدة والتي تليها أولهما: <strong>التآزر</strong> (<span lang="en">Synergy</span>).</p><p>التآزر هو الحالة التي يمنح فيها الجمعُ بين الرقمي والتناظري العملاءَ قيمة أكبر مما يمنحه أيٌّ منهما وحده. وهو ينجح أكثر حين تضخّم ميزاتُ الرقمي ميزاتِ التناظري: الموقع الإلكتروني يجعل المتجر أسهل اكتشافًا، والمتجر يجعل الموقع أجدر بالثقة. فبدل أن يسأل التآزر «رقمي أم تناظري؟» يسأل «أي أجزاء من كلٍّ منهما، وكيف تتلاءم معًا؟»</p>`,
        )),
        exercise('dmglo-q001'),
        html(L(
          `<h3>Online sellers who open shops</h3><p>One clear sign of synergy is the online company that opens physical shops. Warby Parker started in 2010 by selling glasses online at low prices, with a home try-on scheme: it posted five frames to try for free. Yet glasses sit on your face, and many people want to try them in a mirror and get advice. In 2013 the company opened its first stand-alone shop in New York, and by 2024 it had more than 250. It has said that a new shop also lifts online sales in the area around it, so each side helps the other.</p><p>Amazon took a similar path. It began in the 1990s as an online bookshop, then opened bookshops of its own in 2015, bought the Whole Foods grocery chain in 2017 and opened cashier-free convenience shops in 2018, the case study of this unit. Many shops now work the other way round too: you order online and collect in the shop, often within the hour. The order is digital and efficient; the pick-up is local and personal.</p>`,
          `<h3>بائعون عبر الإنترنت يفتحون متاجر</h3><p>من العلامات الواضحة على التآزر أن تفتح شركة إلكترونية متاجر فعلية. بدأت Warby Parker عام 2010 ببيع النظارات عبر الإنترنت بأسعار منخفضة، مع برنامج للتجربة في البيت: كانت ترسل بالبريد خمسة إطارات لتجربتها مجانًا. لكن النظارة توضع على الوجه، وكثيرون يريدون تجربتها أمام مرآة وتلقّي النصيحة. فافتتحت الشركة عام 2013 أول متجر مستقل لها في نيويورك، وبحلول عام 2024 صار لديها أكثر من 250 متجرًا. وقد ذكرت أن افتتاح متجر جديد يرفع أيضًا المبيعات الإلكترونية في المنطقة المحيطة به، فيساعد كل جانب الآخر.</p><p>وسلكت أمازون طريقًا مشابهًا. بدأت في التسعينيات متجرًا إلكترونيًا للكتب، ثم افتتحت مكتبات خاصة بها عام 2015، واشترت سلسلة البقالة Whole Foods عام 2017، وافتتحت عام 2018 متاجر صغيرة بلا صناديق دفع، وهي الحالة الدراسية في هذه الوحدة. وكثير من المتاجر يعمل اليوم في الاتجاه المعاكس أيضًا: تطلب عبر الإنترنت وتستلم من المتجر، غالبًا خلال ساعة. الطلب رقمي وفعّال، والاستلام محلي وشخصي.</p>`,
        )),
        exercise('dmglo-q002'),
        html(L(
          `<h3>Glocal: local communities, global reach</h3><p>This unit looks at the first form of synergy, which we call <strong>glocal</strong>, a blend of “global” and “local”. Glocal is the synergy between an analog benefit, <strong>sociability</strong>, and a digital one, <strong>visibility</strong>. Sociability is local: people meet face to face in a shop, a market, a club or a class. Visibility is global: the internet lets almost anyone, anywhere, find you. Put together, a local offering can reach the world, and a global one can feel at home in a neighbourhood.</p><p>Etsy, founded in 2005, is a marketplace for handmade and vintage goods. A potter in a small town who once sold only at a weekend market can now sell to buyers on other continents, while each piece is still made by hand and often sent with a hand-written note. Airbnb Experiences, launched in 2016, works the same way: a local host runs a cooking class or a walk through an old quarter, and travellers from everywhere find and book it online. The experience stays local and social; the audience becomes global.</p>`,
          `<h3>الغلوكال: مجتمعات محلية ووصول عالمي</h3><p>تتناول هذه الوحدة الشكل الأول من التآزر، ونسمّيه <strong>الغلوكال</strong> (<span lang="en">Glocal</span>)، وهي كلمة تمزج بين «عالمي» و«محلي» بالإنجليزية. الغلوكال هو التآزر بين ميزة تناظرية هي <strong>الأُنس الاجتماعي</strong> (<span lang="en">Sociability</span>) وميزة رقمية هي <strong>الظهور</strong> (<span lang="en">Visibility</span>). الأُنس الاجتماعي محلي: يلتقي الناس وجهًا لوجه في متجر أو سوق أو نادٍ أو صف. أما الظهور فعالمي: الإنترنت يتيح لأي شخص تقريبًا، في أي مكان، أن يجدك. وحين يجتمعان يستطيع العرض المحلي أن يصل إلى العالم، ويستطيع العرض العالمي أن يبدو مألوفًا في حيّ صغير.</p><p>Etsy، التي تأسست عام 2005، سوق للمنتجات اليدوية والقديمة. فالخزّاف في بلدة صغيرة، الذي كان يبيع في سوق نهاية الأسبوع فقط، يستطيع اليوم أن يبيع لمشترين في قارات أخرى، مع أن كل قطعة ما زالت تُصنع باليد وتُرسل غالبًا مع رسالة مكتوبة باليد. وتعمل تجارب Airbnb، التي انطلقت عام 2016، بالطريقة نفسها: مضيف محلي يقدّم درسًا في الطبخ أو جولة في حيّ قديم، ويجدها مسافرون من كل مكان ويحجزونها عبر الإنترنت. التجربة تبقى محلية واجتماعية، والجمهور يصير عالميًا.</p>`,
        )),
        exercise('dmglo-q003'),
        box('example', L('Sunrise Bakery: glocal in one street', 'مخبز الشروق: الغلوكال في شارع واحد'), L(
          `<p>The bakery’s shop is as local as it gets: neighbours, the smell of bread, a chat at the counter. Its online order form and map listing are its visibility. The glocal step is to join them: a monthly Saturday bread class in the shop, booked online, with photos the guests share afterwards. The class is social and local; the bookings and photos carry it to people who have never walked down that street.</p>`,
          `<p>محل المخبز محلي إلى أبعد حد: جيران، ورائحة خبز، وحديث عند المنضدة. ونموذج الطلب الإلكتروني وبطاقته على الخرائط هما ظهوره. وخطوة الغلوكال أن يجمع بينهما: درس خبز شهري صباح السبت في المحل، يُحجز عبر الإنترنت، ويتشارك الضيوف صوره بعد ذلك. الدرس اجتماعي ومحلي، والحجوزات والصور تحمله إلى أناس لم يمشوا في ذلك الشارع قط.</p>`,
        )),
        takeaways([
          L('Synergy: combining digital and analog gives more value than either alone.', 'التآزر: الجمع بين الرقمي والتناظري يمنح قيمة أكبر مما يمنحه أيٌّ منهما وحده.'),
          L('Online sellers open shops because touch and advice still matter, and each channel lifts the other.', 'البائعون عبر الإنترنت يفتحون متاجر لأن اللمس والنصيحة ما زالا مهمّين، وكل قناة ترفع الأخرى.'),
          L('Glocal joins analog sociability with digital visibility: local communities with global reach.', 'الغلوكال يجمع الأُنس الاجتماعي التناظري مع الظهور الرقمي: مجتمعات محلية بوصول عالمي.'),
        ]),
      ],
    }),

    section({
      id: 'glocal-ideas',
      lessons: ['glocal-ideas'],
      label: L('Lesson 2', 'الدرس 2'),
      nav: L('Going global, going local', 'من المحلي إلى العالمي وبالعكس'),
      title: L('Glocal: going global and going local', 'الغلوكال: من المحلي إلى العالمي وبالعكس'),
      standfirst: L('Two directions, one idea: a real community near you, made visible to the world.', 'اتجاهان وفكرة واحدة: مجتمع حقيقي قريب منك، يراه العالم.'),
      blocks: [
        objectives([
          L('The two directions of glocal: local to global, and global to local', 'اتجاها الغلوكال: من المحلي إلى العالمي، ومن العالمي إلى المحلي'),
          L('How online networks can grow offline communities', 'كيف تستطيع الشبكات الإلكترونية تنمية مجتمعات حضورية'),
          L('Four tips for marketing a glocal offering', 'أربع نصائح لتسويق عرض غلوكال'),
        ]),
        html(L(
          `<h3>1. Local goes global</h3><p>The first direction starts with something rooted in one place and uses the internet to find people far away. parkrun is a striking case. It began in 2004 with 13 runners on a timed 5 km run in a London park; today free parkruns are held every Saturday morning in more than 2,700 places in 23 countries. The run is completely analog: real people, a real park, volunteers in bright vests. The digital layer is light but essential: you register once online, bring a personal barcode, and your time arrives by email. Wherever you travel, you can find a parkrun nearby and join the local community for a morning.</p><p>Meetup, founded in 2002, does something similar for hobbies of every kind: groups are found online, but they exist to meet in person, from hiking clubs to coding evenings. In both cases digital visibility does not replace the gathering; it fills it.</p>`,
          `<h3>1. المحلي يصير عالميًا</h3><p>يبدأ الاتجاه الأول بشيء متجذّر في مكان واحد، ويستخدم الإنترنت للوصول إلى أناس بعيدين. وparkrun حالة لافتة. بدأ عام 2004 بـ13 عدّاءً في جري موقوت مسافته 5 كيلومترات في حديقة بلندن، واليوم تُقام جولات parkrun المجانية صباح كل سبت في أكثر من 2,700 مكان في 23 بلدًا. الجري نفسه تناظري (<span lang="en">Analog</span>) بالكامل: أناس حقيقيون، وحديقة حقيقية، ومتطوعون بسترات زاهية. أما الطبقة الرقمية فخفيفة لكنها أساسية: تسجّل مرة واحدة عبر الإنترنت، وتحمل رمزًا شريطيًا شخصيًا، ويصلك زمنك بالبريد الإلكتروني. وأينما سافرت تستطيع أن تجد parkrun قريبًا وتنضم إلى المجتمع المحلي لصباح واحد.</p><p>ويقدّم Meetup، الذي تأسس عام 2002، شيئًا مشابهًا لكل أنواع الهوايات: تُكتشف المجموعات عبر الإنترنت، لكنها موجودة لتلتقي حضوريًا، من نوادي المشي الجبلي إلى أمسيات البرمجة. وفي الحالتين لا يحلّ الظهور (<span lang="en">Visibility</span>) الرقمي محل اللقاء، بل يملؤه بالناس.</p>`,
        )),
        exercise('dmglo-q004'),
        html(L(
          `<h3>2. Global goes local</h3><p>The second direction starts with a global company and makes it feel local. The old business saying is “think global, act local”. McDonald’s runs the same kitchens, brand and systems worldwide, yet its menus differ by country. In India, where many people do not eat beef, it sells the McAloo Tikki, a spiced potato burger. In the Gulf it has offered the McArabia, grilled chicken in Arabic flatbread. Global brands that open physical shops face the same task: a shop is in a particular street, with particular neighbours, weather and habits. Starbucks, for example, has designed some of its shops to echo local buildings and materials.</p><p>Digital tools make acting local easier for global firms. Local pages, reviews and maps show each branch as a place of its own, with its opening hours, photos and a manager who replies. The brand is global, but the reasons to walk in are local.</p>`,
          `<h3>2. العالمي يصير محليًا</h3><p>يبدأ الاتجاه الثاني بشركة عالمية ويجعلها تبدو محلية. ويقول المثل القديم في عالم الأعمال: «فكّر عالميًا، وتصرّف محليًا». تدير ماكدونالدز المطابخ نفسها والعلامة نفسها والأنظمة نفسها في أنحاء العالم، لكن قوائمها تختلف من بلد إلى آخر. ففي الهند، حيث لا يأكل كثيرون لحم البقر، تبيع McAloo Tikki، وهو برغر من البطاطس المتبّلة. وفي الخليج قدّمت ماك عربية، دجاجًا مشويًا في خبز عربي. والعلامات العالمية التي تفتح متاجر فعلية تواجه المهمة نفسها: المتجر يقع في شارع بعينه، مع جيران وطقس وعادات بعينها. فقد صمّمت ستاربكس مثلًا بعض متاجرها لتحاكي المباني والمواد المحلية.</p><p>والأدوات الرقمية تسهّل على الشركات العالمية أن تتصرف محليًا. فالصفحات المحلية والمراجعات والخرائط تُظهر كل فرع مكانًا قائمًا بذاته، بساعات عمله وصوره ومدير يردّ على الناس. العلامة عالمية، لكن أسباب الدخول إلى المتجر محلية.</p>`,
        )),
        exercise('dmglo-q005'),
        html(L(
          `<h3>Four tips for marketers</h3><ol><li><strong>Be findable.</strong> Most people now look for a local place on a phone before they visit. A complete map listing, real photos, accurate opening hours and polite replies to reviews are the cheapest glocal tools there are.</li><li><strong>Let your community tell the story.</strong> Regulars’ photos, a class’s group picture or a runner’s first finish are more convincing than an advert. Ask permission, give credit, and share them widely.</li><li><strong>Adapt to the place.</strong> Whether you are a global brand or a small shop selling far away, respect local tastes, languages, holidays and habits. A product that feels made for “here” travels better.</li><li><strong>Bring online people offline.</strong> Followers are not yet a community. Events, classes, tastings and meet-ups turn visibility into sociability, and those meetings create the next round of stories to share.</li></ol>`,
          `<h3>أربع نصائح للمسوّقين</h3><ol><li><strong>كن سهل الإيجاد.</strong> معظم الناس يبحثون اليوم عن المكان المحلي على الهاتف قبل زيارته. بطاقة مكتملة على الخرائط، وصور حقيقية، وساعات عمل دقيقة، وردود مهذبة على المراجعات: هذه أرخص أدوات الغلوكال (<span lang="en">Glocal</span>) على الإطلاق.</li><li><strong>دع مجتمعك يروي القصة.</strong> صور الزبائن الدائمين، والصورة الجماعية لصف ما، وأول سباق يُنهيه عدّاء، كلها أكثر إقناعًا من الإعلان. استأذن، وانسب الفضل لأصحابه، وانشرها على نطاق واسع.</li><li><strong>تكيّف مع المكان.</strong> سواء كنت علامة عالمية أو متجرًا صغيرًا يبيع بعيدًا، احترم الأذواق واللغات والأعياد والعادات المحلية. فالمنتج الذي يبدو مصنوعًا «لهذا المكان» ينتقل أفضل.</li><li><strong>انقل الناس من الإنترنت إلى اللقاء.</strong> المتابعون ليسوا مجتمعًا بعد. الفعاليات والدروس وجلسات التذوق واللقاءات تحوّل الظهور إلى أُنس اجتماعي، وهذه اللقاءات تصنع الجولة التالية من القصص التي تُشارَك.</li></ol>`,
        )),
        exercise('dmglo-q006'),
        box('example', L('Sunrise Bakery: four tips, four small steps', 'مخبز الشروق: أربع نصائح وأربع خطوات صغيرة'), L(
          `<p><strong>Findable:</strong> the map listing gets new photos each season and every review a reply within two days. <strong>Community:</strong> a “cake of the week” post shows a customer’s celebration, with permission. <strong>Adapt:</strong> date-filled pastries for Ramadan and Eid, and a Christmas loaf for the neighbours who celebrate it. <strong>Offline:</strong> the Saturday bread class, where online followers become faces the bakers know.</p>`,
          `<p><strong>سهولة الإيجاد:</strong> صور جديدة على بطاقة الخرائط كل موسم، وردّ على كل مراجعة خلال يومين. <strong>المجتمع:</strong> منشور «كعكة الأسبوع» يعرض احتفال أحد الزبائن بإذنه. <strong>التكيّف:</strong> معجنات محشوة بالتمر لرمضان والعيد، وخبز احتفالي في عيد الميلاد للجيران الذين يحتفلون به. <strong>اللقاء:</strong> درس الخبز يوم السبت، حيث يصير المتابعون على الإنترنت وجوهًا يعرفها الخبّازون.</p>`,
        )),
        takeaways([
          L('Glocal runs both ways: local offerings reach the world, and global brands act local.', 'الغلوكال يسير في الاتجاهين: العروض المحلية تصل إلى العالم، والعلامات العالمية تتصرف محليًا.'),
          L('The best digital layer is light: it helps people find, join and return to a real community.', 'أفضل طبقة رقمية هي الخفيفة: تساعد الناس على إيجاد مجتمع حقيقي والانضمام إليه والعودة إليه.'),
          L('Be findable, let your community tell the story, adapt to the place, and bring online people offline.', 'كن سهل الإيجاد، ودع مجتمعك يروي القصة، وتكيّف مع المكان، وانقل الناس من الإنترنت إلى اللقاء.'),
        ]),
      ],
    }),

    section({
      id: 'amazon-go',
      lessons: ['amazon-go'],
      label: L('Lesson 3', 'الدرس 3'),
      nav: L('Case study: Amazon Go', 'حالة دراسية: Amazon Go'),
      title: L('Case study: Amazon Go, a shop with no checkout', 'حالة دراسية: Amazon Go، متجر بلا صندوق دفع'),
      standfirst: L('The world’s biggest online shop opened small corner shops. What it got right, and what it learned.', 'أكبر متجر إلكتروني في العالم افتتح متاجر حيّ صغيرة. ما الذي أصاب فيه، وما الذي تعلّمه.'),
      blocks: [
        objectives([
          L('How a “just walk out” shop works', 'كيف يعمل متجر «اخرج فحسب»'),
          L('Which digital and analog features it combines', 'أي ميزات رقمية وتناظرية يجمع بينها'),
          L('Why the idea met limits, and what that teaches about synergy', 'لماذا واجهت الفكرة حدودًا، وماذا يعلّمنا ذلك عن التآزر'),
        ]),
        html(L(
          `<h3>From online bookshop to corner shop</h3><p>Amazon was founded in 1994 and opened its website as an online bookshop in 1995. For two decades it was the symbol of digital dominance in retail: huge choice, low prices and delivery to the door. So it surprised many people when Amazon began to open physical shops. The most striking were Amazon Go convenience shops. After a trial with its own staff in Seattle, the first one opened to the public in January 2018.</p><p>An Amazon Go shop looks like an ordinary small grocery, with sandwiches, salads, drinks and snacks. What is missing is the checkout. You scan the Amazon app (later also a bank card or your palm) at a gate, take what you want from the shelves and simply walk out. Cameras in the ceiling and sensors in the shelves follow which items you pick up or put back, and a few minutes later a receipt appears in the app. Amazon called the system “Just Walk Out”.</p>`,
          `<h3>من متجر كتب إلكتروني إلى متجر حيّ</h3><p>تأسست أمازون عام 1994 وأطلقت موقعها متجرًا إلكترونيًا للكتب عام 1995. ولعقدين كانت رمز الهيمنة الرقمية (<span lang="en">Digital Dominance</span>) في تجارة التجزئة: خيارات هائلة، وأسعار منخفضة، وتوصيل إلى الباب. لذلك فاجأت كثيرين حين بدأت تفتح متاجر فعلية. وأكثرها لفتًا للنظر متاجر Amazon Go الصغيرة. فبعد تجربة مع موظفيها في سياتل، افتُتح أولها للجمهور في يناير 2018.</p><p>يبدو متجر Amazon Go كبقالة صغيرة عادية، فيه شطائر وسلطات ومشروبات ووجبات خفيفة. أما ما ينقصه فهو صندوق الدفع. تمسح تطبيق أمازون (ولاحقًا بطاقة مصرفية أو كف يدك) عند بوابة، وتأخذ ما تريد من الرفوف، ثم تخرج ببساطة. الكاميرات في السقف والمستشعرات في الرفوف تتابع ما تلتقطه من سلع وما تعيده، وبعد دقائق تظهر الفاتورة في التطبيق. وسمّت أمازون النظام «اخرج فحسب» (Just Walk Out).</p>`,
        )),
        exercise('dmglo-q007'),
        html(L(
          `<h3>Where the synergy lies</h3><p>Amazon Go is a neat example of both kinds of synergy in this course. It is glocal: a global digital company taking a local, physical form in office districts and city centres, where people want lunch now, not tomorrow. And it is what the next unit calls TouchTech: you touch, smell and choose real food, while technology quietly handles the counting and paying. For customers the benefits are clear. Tangibility: fresh food in your hand at once. Efficiency: no queue at lunchtime. For Amazon there is trackability: it learns exactly what sells, when and to whom.</p><p>Not everyone welcomed a shop that sees everything. In 2019 several American cities, including Philadelphia and San Francisco, and the state of New Jersey banned shops that refuse cash. Their reasons were protection: people without bank cards would be shut out, and cash leaves no record of what you bought. Amazon responded by accepting cash in its Go shops. Synergy still has to respect the analog benefit of anonymity that unit 5 explored.</p>`,
          `<h3>أين يكمن التآزر</h3><p>Amazon Go مثال أنيق على نوعَي التآزر (<span lang="en">Synergy</span>) في هذا المساق. فهو غلوكال: شركة رقمية عالمية تتخذ شكلًا محليًا ماديًا في أحياء المكاتب ووسط المدن، حيث يريد الناس غداءهم الآن لا غدًا. وهو أيضًا ما تسمّيه الوحدة التالية «تاتش تك (<span lang="en">TouchTech</span>)»: تلمس الطعام الحقيقي وتشمّه وتختاره، بينما تتولّى التقنية بهدوء العدّ والدفع. وفوائد العملاء واضحة. الملموسية (<span lang="en">Tangibility</span>): طعام طازج في يدك فورًا. والكفاءة (<span lang="en">Efficiency</span>): لا طابور وقت الغداء. أما أمازون فتحصل على قابلية التتبّع (<span lang="en">Trackability</span>): تعرف بدقة ما يُباع، ومتى، ولمن.</p><p>ولم يرحّب الجميع بمتجر يرى كل شيء. ففي عام 2019 منعت عدة مدن أمريكية، منها فيلادلفيا وسان فرانسيسكو، وكذلك ولاية نيوجيرسي، المتاجرَ التي ترفض النقود. وكانت أسبابها تتعلق بالحماية: من لا يملكون بطاقات مصرفية سيُستبعدون، والنقد لا يترك سجلًا بما اشتريته. فاستجابت أمازون بقبول النقود في متاجر Go. فالتآزر ما زال مطالبًا باحترام الميزة التناظرية (<span lang="en">Analog</span>) لإخفاء الهوية التي تناولتها الوحدة الخامسة.</p>`,
        )),
        exercise('dmglo-q008'),
        html(L(
          `<h3>The limits of the magic</h3><p>The technology was expensive: many cameras, sensors and computers for each small shop. In 2023 Amazon closed several Go shops in Seattle, New York and San Francisco, as office workers spent more days at home. In 2024 it removed Just Walk Out from its larger Amazon Fresh grocery stores in the United States and moved to smart trolleys that count items as you shop, which suit big weekly baskets better. A news report also said that many purchases had been checked by staff in India watching the video; Amazon replied that those staff mainly labelled video to train and improve the system.</p><p>The idea did not disappear. Amazon now sells Just Walk Out to other businesses, and it runs in many stadiums, airports and university shops, places where crowds want a drink or a snack quickly. That may be its real home: the synergy works best where speed matters most and baskets are small.</p>`,
          `<h3>حدود السحر</h3><p>كانت التقنية مكلفة: كاميرات ومستشعرات وحواسيب كثيرة لكل متجر صغير. وفي عام 2023 أغلقت أمازون عدة متاجر Go في سياتل ونيويورك وسان فرانسيسكو، مع قضاء موظفي المكاتب أيامًا أكثر في بيوتهم. وفي عام 2024 أزالت «اخرج فحسب» من متاجر البقالة الأكبر Amazon Fresh في الولايات المتحدة، وانتقلت إلى عربات تسوق ذكية تعدّ السلع أثناء التسوق، وهي أنسب للمشتريات الأسبوعية الكبيرة. وذكر تقرير صحفي أيضًا أن كثيرًا من المشتريات كان يراجعها موظفون في الهند يشاهدون الفيديو، فردّت أمازون بأن هؤلاء الموظفين كانوا أساسًا يصنّفون مقاطع الفيديو لتدريب النظام وتحسينه.</p><p>ولم تختفِ الفكرة. فأمازون تبيع اليوم «اخرج فحسب» لشركات أخرى، ويعمل النظام في كثير من الملاعب والمطارات ومتاجر الجامعات، وهي أماكن تريد فيها الحشود مشروبًا أو وجبة خفيفة بسرعة. وربما يكون هذا موطنه الحقيقي: التآزر ينجح أكثر حيث تهمّ السرعة أكثر وتكون السلال صغيرة.</p>`,
        )),
        exercise('dmglo-q009'),
        box('analogy', L('Think about the case', 'فكّر في الحالة'), L(
          `<p>Use three questions, as in the course’s case discussions. <strong>1.</strong> Is Amazon Go a success, a failure, or an experiment that found its right place? Why? <strong>2.</strong> When you can order almost anything online, what makes a physical shop worth visiting? Name two analog benefits. <strong>3.</strong> Would a just-walk-out shop work where you live? Think about cash, trust, privacy and how people like to shop.</p>`,
          `<p>استعن بثلاثة أسئلة، كما في نقاشات الحالات في المساق. <strong>1.</strong> هل Amazon Go نجاح أم فشل أم تجربة وجدت مكانها المناسب؟ لماذا؟ <strong>2.</strong> حين تستطيع طلب كل شيء تقريبًا عبر الإنترنت، ما الذي يجعل المتجر الفعلي جديرًا بالزيارة؟ اذكر ميزتين تناظريتين. <strong>3.</strong> هل ينجح متجر «اخرج فحسب» حيث تعيش؟ فكّر في النقد والثقة والخصوصية والطريقة التي يحب الناس أن يتسوقوا بها.</p>`,
        )),
        box('example', L('Sunrise Bakery: no queue, still a chat', 'مخبز الشروق: بلا طابور، ومع ذلك حديث'), L(
          `<p>The bakery cannot afford ceiling cameras, but it can borrow the idea. Regulars who order ahead online find their bag waiting on a named shelf by the door, already paid, so the morning rush moves faster. Everyone else still queues at the counter, pays by card or cash, and gets the chat and the free taste that keep the shop warm.</p>`,
          `<p>لا يستطيع المخبز تحمّل تكلفة كاميرات السقف، لكنه يستطيع استعارة الفكرة. فالزبائن الدائمون الذين يطلبون مسبقًا عبر الإنترنت يجدون أكياسهم تنتظرهم على رف عند الباب عليه أسماؤهم، مدفوعة مسبقًا، فيتحرك زحام الصباح أسرع. أما الباقون فيقفون عند المنضدة كالمعتاد، ويدفعون بالبطاقة أو نقدًا، ويحظون بالحديث والتذوّق المجاني اللذين يُبقيان المحل دافئًا.</p>`,
        )),
        takeaways([
          L('Amazon Go joins real products you touch with tracking that removes the checkout.', 'Amazon Go يجمع منتجات حقيقية تلمسها مع تتبّع يُلغي صندوق الدفع.'),
          L('Synergy must still respect analog benefits such as the anonymity of cash.', 'التآزر يجب أن يحترم الميزات التناظرية، مثل إخفاء الهوية الذي يمنحه النقد.'),
          L('Clever technology has to pay for itself; it found its place where speed matters most.', 'التقنية الذكية يجب أن تغطي تكلفتها، وقد وجدت مكانها حيث تهمّ السرعة أكثر.'),
        ]),
      ],
    }),
  ],
  questions,
}
