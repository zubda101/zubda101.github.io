// Original course content for Firm Level Economics, Unit 1: scarcity, allocation and markets. The stories come from
// public sources named in the text; the tomato market numbers are illustrations, used again in Unit 2.
import type { Module } from '../../types'
import { L, box, cover, diagram, exercise, html, mcq, objectives, section, table, takeaways } from '../../helpers'

const W = 'markets'
const P = 'fmkt'

const questions = [
  mcq(P, W, 1, 'queue',
    L('A popular restaurant takes no bookings: people wait outside until a table is free. Which allocation mechanism is this?', 'مطعم مشهور لا يقبل الحجوزات، فينتظر الناس في الخارج حتى تفرغ طاولة. أي آلية توزيع هذه؟'),
    [L('First come, first served', 'من يأتي أولًا يُخدم أولًا'), L('Price', 'السعر'), L('Lottery', 'القرعة')], 0,
    L('Every diner pays the same menu price, so price does not decide who eats first; nor does luck. The table goes to whoever arrived earliest and waited longest, and the hidden cost is the time spent in the queue.', 'كل الزبائن يدفعون أسعار القائمة نفسها، فالسعر لا يقرر من يأكل أولًا، ولا الحظ كذلك. الطاولة تذهب لمن وصل أبكر وانتظر أطول، والتكلفة الخفية هي الوقت الضائع في الطابور.')),
  mcq(P, W, 2, 'opportunity-cost',
    L('Lina can spend Saturday on a paid shift for $80 or helping in her cousin’s shop for $50. She chooses to study for an exam. What is the opportunity cost of studying?', 'تستطيع لينا أن تقضي يوم السبت في وردية مدفوعة بـ 80 دولارًا، أو في مساعدة ابن عمها في متجره بـ 50 دولارًا. اختارت أن تذاكر لامتحان. ما تكلفة الفرصة البديلة للمذاكرة؟'),
    [L('$80, the value of the best option she gave up', '80 دولارًا، قيمة أفضل خيار تخلت عنه'), L('$130, the value of both options together', '130 دولارًا، قيمة الخيارين معًا'), L('Nothing, because studying costs no money', 'لا شيء، لأن المذاكرة لا تكلف مالًا')], 0,
    L('She could only have done one of the two jobs, so the cost of studying is the best single option she gave up: the $80 shift, not the sum of every alternative.', 'كانت تستطيع القيام بعمل واحد فقط من الاثنين، فتكلفة المذاكرة هي أفضل خيار واحد تخلت عنه: الوردية بـ 80 دولارًا، لا مجموع كل البدائل.')),
  mcq(P, W, 3, 'signals',
    L('Which question can prices answer that a lottery cannot?', 'أي سؤال تستطيع الأسعار أن تجيب عنه ولا تستطيع القرعة؟'),
    [L('What to produce and how much, because a rising price shows where more production would pay', 'ماذا يُنتَج وبأي كمية، لأن ارتفاع السعر يبيّن أين يكون الإنتاج الإضافي مجديًا'), L('Who deserves the good most', 'من يستحق السلعة أكثر من غيره'), L('How to make sure everyone gets the same amount', 'كيف نضمن أن يحصل الجميع على الكمية نفسها')], 0,
    L('A lottery can share out what already exists, but it sends no signal to producers. A price that rises tells buyers to use less and tells producers that making more would pay; a falling price says the opposite.', 'القرعة تستطيع أن توزع ما هو موجود، لكنها لا ترسل أي إشارة إلى المنتجين. أما السعر الذي يرتفع فيقول للمشترين: استهلكوا أقل، ويقول للمنتجين: إنتاج المزيد مجدٍ، والسعر الذي ينخفض يقول العكس.')),
  mcq(P, W, 4, 'read-demand',
    L('In the tomato market, the price falls from $10 to $8 a crate. What happens?', 'في سوق الطماطم، ينخفض السعر من 10 دولارات إلى 8 دولارات للصندوق. ماذا يحدث؟'),
    [L('The quantity demanded rises from 400 to 600 crates a day, a move along the demand curve', 'ترتفع الكمية المطلوبة من 400 إلى 600 صندوق في اليوم، أي حركة على منحنى الطلب نفسه'), L('Demand shifts to the right', 'ينتقل منحنى الطلب إلى اليمين'), L('The quantity demanded falls, because sellers offer less', 'تنخفض الكمية المطلوبة، لأن البائعين يعرضون أقل')], 0,
    L('A change in the good’s own price moves buyers along the same curve. The schedule says 400 crates at $10 and 600 at $8, so the quantity demanded rises; the curve itself does not move.', 'تغير سعر السلعة نفسها يحرك المشترين على المنحنى نفسه. الجدول يقول 400 صندوق عند 10 دولارات و600 عند 8 دولارات، فترتفع الكمية المطلوبة، أما المنحنى نفسه فلا يتحرك.')),
  mcq(P, W, 5, 'ev-bonus',
    L('In December 2023 Germany ended its purchase bonus for electric cars, so buyers paid more for the same car. In the market for new electric cars, this is…', 'في ديسمبر 2023 أنهت ألمانيا مكافأة شراء السيارات الكهربائية، فصار المشتري يدفع أكثر للسيارة نفسها. في سوق السيارات الكهربائية الجديدة، هذا…'),
    [L('A movement along the demand curve: a higher price, a smaller quantity demanded', 'حركة على منحنى الطلب: سعر أعلى وكمية مطلوبة أقل'), L('A shift of the demand curve to the left, because tastes changed', 'انتقال منحنى الطلب إلى اليسار، لأن الأذواق تغيرت'), L('A shift of the demand curve to the right', 'انتقال منحنى الطلب إلى اليمين')], 0,
    L('What changed was the price the buyer pays for the car itself, so buyers moved up along their demand curve and bought fewer: sales fell by about a quarter in 2024. Tastes for electric cars did not have to change for that to happen.', 'ما تغير هو السعر الذي يدفعه المشتري للسيارة نفسها، فتحرك المشترون صعودًا على منحنى طلبهم واشتروا أقل: انخفضت المبيعات بنحو الربع في 2024. لم يكن لازمًا أن تتغير الأذواق حتى يحدث ذلك.')),
  mcq(P, W, 6, 'complements',
    L('Game consoles become much cheaper. What happens to the demand for video games?', 'أصبحت أجهزة الألعاب أرخص بكثير. ماذا يحدث للطلب على ألعاب الفيديو؟'),
    [L('It shifts to the right: consoles and games are complements', 'ينتقل إلى اليمين: الأجهزة والألعاب سلع مكملة'), L('It shifts to the left: consoles and games are substitutes', 'ينتقل إلى اليسار: الأجهزة والألعاب سلع بديلة'), L('Nothing: only the price of games affects the demand for games', 'لا شيء: سعر الألعاب وحده يؤثر في الطلب على الألعاب')], 0,
    L('Consoles and games are used together. Cheaper consoles mean more people own one, so at every price of a game more games are wanted: the whole demand curve for games moves right.', 'الأجهزة والألعاب تُستخدم معًا. أجهزة أرخص تعني أن عددًا أكبر من الناس يملكونها، فيُطلب عدد أكبر من الألعاب عند كل سعر للعبة: ينتقل منحنى الطلب على الألعاب كله إلى اليمين.')),
  mcq(P, W, 7, 'supply-shift',
    L('Fertilizer becomes much more expensive for tomato growers. What happens?', 'أصبح السماد أغلى بكثير على مزارعي الطماطم. ماذا يحدث؟'),
    [L('Supply shifts left: fewer crates are offered at every price', 'ينتقل العرض إلى اليسار: يُعرض عدد أقل من الصناديق عند كل سعر'), L('A movement along the supply curve', 'حركة على منحنى العرض نفسه'), L('Supply shifts right, because growers need more money', 'ينتقل العرض إلى اليمين، لأن المزارعين يحتاجون إلى مال أكثر')], 0,
    L('Fertilizer is an input, not the price of tomatoes. A dearer input raises the cost of each crate, so at any given tomato price growers offer less: the supply curve moves left.', 'السماد مُدخل من مدخلات الإنتاج، وليس سعر الطماطم. المُدخل الأغلى يرفع تكلفة كل صندوق، فيعرض المزارعون أقل عند أي سعر للطماطم: ينتقل منحنى العرض إلى اليسار.')),
  mcq(P, W, 8, 'demand-up',
    L('Demand for tomatoes rises during Ramadan while supply stays the same. What happens in the market?', 'يرتفع الطلب على الطماطم في رمضان بينما يبقى العرض كما هو. ماذا يحدث في السوق؟'),
    [L('Both the price and the quantity sold rise', 'يرتفع السعر والكمية المبيعة معًا'), L('The price rises and the quantity sold falls', 'يرتفع السعر وتنخفض الكمية المبيعة'), L('The price falls and the quantity sold rises', 'ينخفض السعر وترتفع الكمية المبيعة')], 0,
    L('At the old price buyers now want more than sellers offer, a shortage. The price rises, and growers move up their supply curve and sell more, so the new equilibrium has a higher price and a higher quantity.', 'عند السعر القديم يريد المشترون الآن أكثر مما يعرضه البائعون، أي يحدث نقص. فيرتفع السعر، ويتحرك المزارعون صعودًا على منحنى العرض ويبيعون أكثر، فيكون التوازن الجديد بسعر أعلى وكمية أكبر.')),
  mcq(P, W, 9, 'both-shift',
    L('A good harvest increases supply while demand falls at the same time. What can we say for sure?', 'حصاد جيد يزيد العرض، وفي الوقت نفسه ينخفض الطلب. ماذا نستطيع أن نقول بثقة؟'),
    [L('The price falls; the quantity could go either way', 'ينخفض السعر، أما الكمية فقد ترتفع أو تنخفض'), L('Both the price and the quantity fall', 'ينخفض السعر والكمية معًا'), L('The price rises; the quantity falls', 'يرتفع السعر وتنخفض الكمية')], 0,
    L('Both changes push the price down, so it falls for sure. More supply pushes the quantity up and less demand pushes it down; which wins depends on how big each shift is.', 'التغيران كلاهما يدفعان السعر إلى الأسفل، فهو ينخفض حتمًا. أما الكمية فالعرض الأكبر يرفعها والطلب الأقل يخفضها، ومن يغلب يعتمد على حجم كل انتقال.')),
]

export const markets: Module = {
  id: W,
  courseId: 'firm-economics',
  order: 1,
  cover: cover(L('Unit 1', 'الوحدة 1'), L('Who gets what, and who decides?', 'من يحصل على ماذا، ومن يقرر؟'), L('≈ 45 min', '≈ 45 دقيقة')),
  sections: [
    section({
      id: 'scarcity',
      lessons: ['scarcity'],
      label: L('Lesson 1', 'الدرس 1'),
      nav: L('Scarcity and opportunity cost', 'الندرة وتكلفة الفرصة البديلة'),
      title: L('Not enough for everyone', 'لا يكفي الجميع'),
      standfirst: L('Why every society must decide who gets what, the five ways it can, and the price of every choice.', 'لماذا يجب على كل مجتمع أن يقرر من يحصل على ماذا، والطرق الخمس لذلك، وثمن كل اختيار.'),
      blocks: [
        objectives([
          L('The problem under every economic question: scarcity', 'المشكلة وراء كل سؤال اقتصادي: الندرة'),
          L('Five ways to decide who gets what', 'خمس طرق لتقرير من يحصل على ماذا'),
          L('Opportunity cost: the price of every choice', 'تكلفة الفرصة البديلة: ثمن كل اختيار'),
          L('Why this course follows markets and prices', 'لماذا يتابع هذا المساق الأسواق والأسعار'),
        ]),
        html(L(
          `<h3>The story: who gets the first doses?</h3><p>On 27 December 2020 Germany gave its first Covid-19 vaccinations. There were far too few doses for 83 million people, and every dose given to one person was a dose someone else did not get. So the government wrote a rule: people over 80, residents and staff of care homes, and the health workers most at risk came first. People over 70 came next, then those over 60. Only in June 2021, once supply had caught up, was the order dropped.</p><p>Nobody bought a place in that line. The doses went by <strong>need</strong>, as judged by a rule. For a few months, a rich country chose not to let money decide.</p><p>Most of the time we do let money decide. A ticket to a sold-out concert, a flat in a popular district, a seat on a Friday evening flight: each goes to whoever is willing and able to pay the price. This unit asks why, and what that choice costs.</p>`,
          `<h3>القصة: من يحصل على الجرعات الأولى؟</h3><p>في 27 ديسمبر 2020 أعطت ألمانيا أول لقاحات كوفيد-19. كانت الجرعات أقل بكثير مما يكفي 83 مليون إنسان، وكل جرعة تُعطى لشخص هي جرعة لم يحصل عليها شخص آخر. فكتبت الحكومة قاعدة: من تجاوزوا الثمانين، وسكان دور الرعاية والعاملون فيها، والعاملون الصحيون الأكثر عرضة للخطر يأتون أولًا، ثم من تجاوزوا السبعين، ثم من تجاوزوا الستين. ولم يُلغَ هذا الترتيب إلا في يونيو 2021، حين لحق العرض بالحاجة.</p><p>لم يشترِ أحد مكانه في ذلك الطابور. ذهبت الجرعات بحسب <strong>الحاجة</strong> كما تحددها قاعدة. ولبضعة أشهر اختار بلد غني ألا يترك المال يقرر.</p><p>لكننا في معظم الأوقات نترك المال يقرر. تذكرة حفلة نفدت تذاكرها، وشقة في حي مرغوب، ومقعد على رحلة مساء الجمعة: كل منها يذهب لمن يريد دفع السعر ويقدر عليه. هذه الوحدة تسأل: لماذا؟ وما ثمن هذا الاختيار؟</p>`,
        )),
        html(L(
          `<h3>Scarcity: the problem under every economic question</h3><p><strong>Scarcity</strong> means that what people want is more than the available resources can provide. It is not the same as poverty. A rich country still had too few vaccine doses in January 2021; a billionaire still has only 24 hours in a day. Land, workers, machines, raw materials and time are all limited, while wants keep growing.</p><p>Because of scarcity, every society has to answer three questions, whether it says so out loud or not:</p><ul><li><strong>What</strong> will be produced, and how much of it?</li><li><strong>How</strong> will it be produced: with which workers, machines and methods?</li><li><strong>For whom</strong>: who gets the result?</li></ul><p>The way a society answers the last question is called an <strong>allocation mechanism</strong>. There are only a handful of them, and each has a hidden price.</p>`,
          `<h3>الندرة: المشكلة وراء كل سؤال اقتصادي</h3><p><strong>الندرة</strong> تعني أن ما يريده الناس أكثر مما تستطيع الموارد المتاحة أن توفره. وهي ليست الفقر. فالبلد الغني كانت لديه جرعات قليلة جدًا في يناير 2021، والملياردير لا يملك إلا 24 ساعة في اليوم. الأرض والعمال والآلات والمواد الخام والوقت كلها محدودة، بينما الرغبات تزداد.</p><p>وبسبب الندرة، يجب على كل مجتمع أن يجيب عن ثلاثة أسئلة، سواء قالها بصوت عالٍ أم لم يقلها:</p><ul><li><strong>ماذا</strong> سيُنتَج، وبأي كمية؟</li><li><strong>كيف</strong> سيُنتَج: بأي عمال وآلات وطرق؟</li><li><strong>لمن</strong>: من يحصل على الناتج؟</li></ul><p>والطريقة التي يجيب بها المجتمع عن السؤال الأخير تسمى <strong>آلية التوزيع</strong>. وهي قليلة العدد، ولكل منها ثمن خفي.</p>`,
        )),
        table(
          [L('Mechanism', 'الآلية'), L('Who gets the good', 'من يحصل على السلعة'), L('The hidden price', 'الثمن الخفي')],
          [
            [L('Price (the market)', 'السعر (السوق)'), L('Whoever is willing and able to pay', 'من يريد الدفع ويقدر عليه'), L('Those with less money get less', 'من يملك مالًا أقل يحصل على أقل')],
            [L('First come, first served', 'من يأتي أولًا يُخدم أولًا'), L('Whoever queues longest or clicks fastest', 'من ينتظر أطول أو يضغط أسرع'), L('Time lost waiting', 'وقت يضيع في الانتظار')],
            [L('Lottery', 'القرعة'), L('Whoever is lucky', 'صاحب الحظ'), L('Ignores how much each person needs or values it', 'تتجاهل كم يحتاجها كل شخص أو يقدّرها')],
            [L('Rule or authority', 'القاعدة أو السلطة'), L('Whoever the rule names: age, need, a quota', 'من تسميه القاعدة: العمر أو الحاجة أو حصة'), L('Someone must write the rule, and people bend it', 'لا بد أن يكتب أحد القاعدة، والناس يلتفون عليها')],
            [L('Merit or contest', 'الجدارة أو المسابقة'), L('Whoever scores best', 'من يحقق أفضل نتيجة'), L('Rewards those already ahead; competing is costly', 'تكافئ من هم في المقدمة أصلًا، والمنافسة مكلفة')],
          ],
        ),
        html(L(
          `<p>Real systems mix them. Saudi Arabia gives each country a Hajj quota of roughly one pilgrim for every 1,000 Muslims who live there: an allocation by rule. Many countries then share out their places by lottery, or by a waiting list that can stretch for years. Germany’s vaccine order was a rule too, and within each group it was often first come, first served on a booking website.</p>`,
          `<p>والأنظمة الحقيقية تخلط بينها. فالسعودية تعطي كل بلد حصة من الحج تقارب حاجًا واحدًا لكل 1,000 مسلم يعيشون فيه، وهذا توزيع بقاعدة. ثم يوزع كثير من البلدان أماكنه بالقرعة، أو بقائمة انتظار قد تمتد سنوات. وترتيب اللقاحات في ألمانيا كان قاعدة أيضًا، وداخل كل فئة كان التوزيع غالبًا لمن يحجز أولًا على موقع الحجز.</p>`,
        )),
        exercise('fmkt-q001'),
        html(L(
          `<h3>Opportunity cost: the price of every choice</h3><p>Scarcity has a second consequence. If resources are limited, using them for one thing means not using them for another. Economists call the value of the best alternative you give up the <strong>opportunity cost</strong> of a choice.</p><p>An example from a tech company: for about ten years Apple had a large team working on an electric car. In February 2024 it stopped the project, and many of the people on it were reported to be moving to work on artificial intelligence. The real cost of the car was never only the money spent. It was also everything those engineers could have built instead, at a time when rivals were racing ahead in AI.</p><p>Opportunity cost is easy to miss, because nobody sends you a bill for it. Two habits help:</p><ul><li>Name the next best option out loud. Not “all the other things”, just the single best one.</li><li>Count time and the use of things you own, not only cash. An evening spent on a course costs the shift you could have worked; a warehouse you own costs the rent you could have earned from it.</li></ul>`,
          `<h3>تكلفة الفرصة البديلة: ثمن كل اختيار</h3><p>وللندرة نتيجة ثانية. إذا كانت الموارد محدودة، فاستخدامها في شيء يعني عدم استخدامها في شيء آخر. ويسمي الاقتصاديون قيمة أفضل بديل تتخلى عنه <strong>تكلفة الفرصة البديلة</strong> لهذا الاختيار.</p><p>مثال من شركة تكنولوجيا: نحو عشر سنوات كان لدى Apple فريق كبير يعمل على سيارة كهربائية. وفي فبراير 2024 أوقفت المشروع، وذكرت التقارير أن كثيرين من فريقه سينتقلون إلى العمل على الذكاء الاصطناعي. لم تكن التكلفة الحقيقية للسيارة هي المال المُنفق فقط، بل كانت أيضًا كل ما كان هؤلاء المهندسون سيبنونه بدلًا منها، في وقت كان فيه المنافسون يتسابقون في الذكاء الاصطناعي.</p><p>من السهل أن تغفل عن تكلفة الفرصة البديلة، لأن أحدًا لا يرسل لك فاتورة بها. وتساعدك عادتان:</p><ul><li>سمِّ الخيار التالي الأفضل بصوت عالٍ. لا «كل الأشياء الأخرى»، بل أفضل خيار واحد.</li><li>احسب الوقت واستخدام الأشياء التي تملكها، لا النقود فقط. المساء الذي تقضيه في دورة يكلفك الوردية التي كنت ستعملها، والمستودع الذي تملكه يكلفك الإيجار الذي كنت ستكسبه منه.</li></ul>`,
        )),
        box('example', L('An illustration', 'مثال توضيحي'), L(
          `<p>Lina can spend Saturday on a paid shift for $80, or helping in her cousin’s shop for $50. She decides to study for an exam instead. The opportunity cost of studying is $80: the value of the best option she gave up. It is not $130, because she could never have done both jobs on the same day.</p>`,
          `<p>تستطيع لينا أن تقضي يوم السبت في وردية مدفوعة بـ 80 دولارًا، أو في مساعدة ابن عمها في متجره بـ 50 دولارًا. لكنها قررت أن تذاكر لامتحان. تكلفة الفرصة البديلة للمذاكرة هي 80 دولارًا: قيمة أفضل خيار تخلت عنه. وليست 130 دولارًا، لأنها ما كانت لتستطيع القيام بالعملين في اليوم نفسه.</p>`,
        )),
        exercise('fmkt-q002'),
        html(L(
          `<h3>Why this course follows prices</h3><p>A queue, a lottery or a rule can all decide who gets something that already exists. But they say little about the first two questions: what to make, and how. Prices do. When many people want something and little of it exists, its price rises. That tells buyers to use less of it, and tells producers that making more would pay. When something is plentiful, its price falls, and the signals run the other way. Nobody has to plan it.</p><p>Prices are not perfect. They give more to those who have more money, which is why Germany did not sell its first vaccine doses to the highest bidder, and why in Unit 2 we will see governments step into markets. But for most goods in most economies, prices are the main allocation mechanism. So this course follows them: how buyers respond to a price (demand), how sellers respond (supply), where the two meet, what happens when a government changes the result, and finally, how a single firm decides what to do at the price it faces.</p>`,
          `<h3>لماذا يتابع هذا المساق الأسعار</h3><p>الطابور والقرعة والقاعدة كلها تستطيع أن تقرر من يحصل على شيء موجود بالفعل. لكنها لا تقول الكثير عن السؤالين الأولين: ماذا نصنع، وكيف. أما الأسعار فتقول. حين يريد كثيرون شيئًا والموجود منه قليل، يرتفع سعره. وهذا يقول للمشترين: استهلكوا منه أقل، ويقول للمنتجين: إنتاج المزيد منه مجدٍ. وحين يكون الشيء وفيرًا ينخفض سعره، فتنعكس الإشارات. ولا يحتاج أحد إلى أن يخطط لذلك.</p><p>الأسعار ليست كاملة. فهي تعطي أكثر لمن يملك مالًا أكثر، ولهذا لم تبع ألمانيا جرعاتها الأولى لمن يدفع أكثر، ولهذا سنرى في الوحدة 2 كيف تتدخل الحكومات في الأسواق. لكن الأسعار هي آلية التوزيع الرئيسية لمعظم السلع في معظم الاقتصادات. لذلك يتابعها هذا المساق: كيف يستجيب المشترون للسعر (الطلب)، وكيف يستجيب البائعون (العرض)، وأين يلتقيان، وماذا يحدث حين تغير الحكومة النتيجة، وأخيرًا كيف تقرر منشأة واحدة ما تفعله عند السعر الذي تواجهه.</p>`,
        )),
        exercise('fmkt-q003'),
        takeaways([
          L('Scarcity: wants are more than resources can provide, so every society decides what, how and for whom.', 'الندرة: الرغبات أكثر مما توفره الموارد، فيقرر كل مجتمع ماذا وكيف ولمن.'),
          L('Allocation mechanisms: price, queue, lottery, rule and merit, each with a hidden price.', 'آليات التوزيع: السعر والطابور والقرعة والقاعدة والجدارة، ولكل منها ثمن خفي.'),
          L('Opportunity cost is the value of the best alternative given up, including time and things you own.', 'تكلفة الفرصة البديلة هي قيمة أفضل بديل تخليت عنه، بما في ذلك الوقت والأشياء التي تملكها.'),
          L('Prices share out what exists and signal what to produce next, which is why this course follows markets.', 'الأسعار توزع ما هو موجود وتشير إلى ما يجب إنتاجه بعد ذلك، ولهذا يتابع المساق الأسواق.'),
        ]),
      ],
    }),
    section({
      id: 'demand',
      lessons: ['demand'],
      label: L('Lesson 2', 'الدرس 2'),
      nav: L('The demand curve', 'منحنى الطلب'),
      title: L('How much would you buy at this price?', 'كم ستشتري بهذا السعر؟'),
      standfirst: L('Netflix’s most famous price rise, the curve that explains it, and the difference between moving along a curve and moving the curve.', 'أشهر زيادة في أسعار Netflix، والمنحنى الذي يفسرها، والفرق بين التحرك على المنحنى وتحريك المنحنى نفسه.'),
      blocks: [
        objectives([
          L('The demand curve, and how to read it two ways', 'منحنى الطلب، وكيف تقرؤه بطريقتين'),
          L('Why it slopes down', 'لماذا ينحدر إلى الأسفل'),
          L('A movement along the curve versus a shift of the curve', 'الحركة على المنحنى مقابل انتقال المنحنى'),
          L('What shifts demand: income, related goods, tastes, expectations, buyers', 'ما الذي ينقل الطلب: الدخل، والسلع المرتبطة، والأذواق، والتوقعات، وعدد المشترين'),
        ]),
        html(L(
          `<h3>The story: a 60% price rise</h3><p>In July 2011 Netflix told its American customers that the plan combining streaming with DVDs by post, $9.99 a month, would become two separate plans at $7.99 each. For anyone who wanted both, the price rose by 60%, to $15.98. Customers were furious. In the next three months about 800,000 of them left, and the company’s share price fell by more than half within a few months.</p><p>Over the following decade Netflix raised its prices again and again, and lost far fewer customers each time. Same company, same direction of price change, very different responses. This lesson builds the tool that explains both: the demand curve. Unit 2 will add the number that measures how strongly buyers respond.</p>`,
          `<h3>القصة: زيادة في السعر بنسبة 60%</h3><p>في يوليو 2011 أبلغت Netflix عملاءها في أمريكا أن الباقة التي تجمع البث مع أقراص DVD بالبريد، بسعر 9.99 دولار شهريًا، ستصبح باقتين منفصلتين بسعر 7.99 دولار لكل منهما. فمن أراد الخدمتين ارتفع سعره 60% إلى 15.98 دولار. غضب العملاء، وفي الأشهر الثلاثة التالية غادر نحو 800,000 منهم، وهبط سعر سهم الشركة إلى أقل من النصف خلال بضعة أشهر.</p><p>وفي العقد التالي رفعت Netflix أسعارها مرة بعد مرة، وخسرت في كل مرة عملاء أقل بكثير. الشركة نفسها، والسعر يتحرك في الاتجاه نفسه، لكن الاستجابة مختلفة جدًا. هذا الدرس يبني الأداة التي تفسر الحالتين: منحنى الطلب. وستضيف الوحدة 2 الرقم الذي يقيس قوة استجابة المشترين.</p>`,
        )),
        html(L(
          `<h3>Demand: a list of “how much at this price”</h3><p><strong>Demand</strong> is the relationship between the price of a good and the quantity buyers want to buy at each price, over a period of time, with everything else held the same. Take the wholesale tomato market of a city, with illustrative numbers that we will use for the next two units:</p>`,
          `<h3>الطلب: قائمة بـ«كم عند هذا السعر»</h3><p><strong>الطلب</strong> هو العلاقة بين سعر السلعة والكمية التي يريد المشترون شراءها عند كل سعر، خلال فترة زمنية، مع بقاء كل شيء آخر على حاله. خذ سوق الطماطم بالجملة في إحدى المدن، بأرقام توضيحية سنستخدمها في الوحدتين القادمتين:</p>`,
        )),
        table(
          [L('Price of a crate ($)', 'سعر الصندوق (دولار)'), L('Crates buyers want each day', 'الصناديق التي يريدها المشترون يوميًا')],
          [
            [L('12', '12'), L('200', '200')],
            [L('10', '10'), L('400', '400')],
            [L('8', '8'), L('600', '600')],
            [L('6', '6'), L('800', '800')],
            [L('4', '4'), L('1,000', '1,000')],
          ],
        ),
        html(L(
          `<p>Plot those pairs, price up the side and quantity along the bottom, join them, and you have the <strong>demand curve</strong>. You can read it two ways. Read <strong>across</strong>: at a price of $10, buyers want 400 crates a day. Read <strong>up</strong>: for the 400th crate, the most any buyer will pay is $10. The height of the curve at each quantity is the willingness to pay of the buyer who values that crate least among those still buying.</p><h3>Why it slopes down</h3><p>Almost every demand curve falls from left to right, so much so that economists call it the <strong>law of demand</strong>: when the price rises, the quantity demanded falls. Three reasons work together:</p><ul><li><strong>Substitutes.</strong> When tomatoes cost more, a restaurant uses more cucumbers or canned tomatoes.</li><li><strong>Budgets.</strong> The same money buys fewer crates at a higher price.</li><li><strong>Falling value of each extra unit.</strong> The first crate a restaurant buys each day is essential; the tenth is a nice extra. Only a low price makes the tenth worth buying.</li></ul>`,
          `<p>ارسم هذه الأزواج، السعر على المحور العمودي والكمية على المحور الأفقي، وصِلها، فيكون لديك <strong>منحنى الطلب</strong>. ويمكنك أن تقرأه بطريقتين. اقرأه <strong>أفقيًا</strong>: عند سعر 10 دولارات يريد المشترون 400 صندوق يوميًا. واقرأه <strong>عموديًا</strong>: للصندوق رقم 400، أقصى ما سيدفعه أي مشترٍ هو 10 دولارات. فارتفاع المنحنى عند كل كمية هو استعداد الدفع لدى المشتري الذي يقدّر ذلك الصندوق أقل من غيره بين من لا يزالون يشترون.</p><h3>لماذا ينحدر إلى الأسفل</h3><p>تقريبًا كل منحنيات الطلب تنخفض من اليسار إلى اليمين، حتى إن الاقتصاديين يسمون ذلك <strong>قانون الطلب</strong>: حين يرتفع السعر تنخفض الكمية المطلوبة. وتعمل ثلاثة أسباب معًا:</p><ul><li><strong>البدائل.</strong> حين تغلو الطماطم، يستخدم المطعم خيارًا أكثر أو طماطم معلبة.</li><li><strong>الميزانيات.</strong> المال نفسه يشتري صناديق أقل بسعر أعلى.</li><li><strong>تناقص قيمة كل وحدة إضافية.</strong> الصندوق الأول الذي يشتريه المطعم كل يوم ضروري، والعاشر إضافة لطيفة. ولا يجعل العاشر جديرًا بالشراء إلا سعر منخفض.</li></ul>`,
        )),
        exercise('fmkt-q004'),
        html(L(
          `<h3>Moving along the curve, or moving the curve</h3><p>This is the distinction that trips up most beginners, and most news headlines.</p><ul><li>A change in the good’s <strong>own price</strong> moves buyers <strong>along</strong> the curve. Economists call this a change in the <strong>quantity demanded</strong>.</li><li>A change in <strong>anything else</strong> that affects buyers moves the <strong>whole curve</strong>. This is a change in <strong>demand</strong>: at every price, buyers now want more (a shift to the right) or less (a shift to the left).</li></ul>`,
          `<h3>التحرك على المنحنى، أو تحريك المنحنى</h3><p>هذا هو التمييز الذي يتعثر فيه معظم المبتدئين، ومعظم العناوين الإخبارية.</p><ul><li>تغير <strong>سعر السلعة نفسها</strong> يحرك المشترين <strong>على</strong> المنحنى. ويسمي الاقتصاديون ذلك تغيرًا في <strong>الكمية المطلوبة</strong>.</li><li>تغير <strong>أي شيء آخر</strong> يؤثر في المشترين يحرك <strong>المنحنى كله</strong>. وهذا تغير في <strong>الطلب</strong>: عند كل سعر يريد المشترون الآن أكثر (انتقال إلى اليمين) أو أقل (انتقال إلى اليسار).</li></ul>`,
        )),
        diagram({
          fig: L('Illustration', 'توضيح'),
          title: L('A movement along demand, and a shift of demand', 'حركة على منحنى الطلب، وانتقال منحنى الطلب'),
          src: '/diagrams/fe-demand.svg',
          alt: L(
            'A falling demand line. A grey arrow runs along it from a price of 10 and 400 crates down to a price of 6 and 800 crates. A dashed line further right is the demand after a shift; a blue arrow at the price of 10 runs from 400 to 800 crates on it.',
            'خط طلب نازل. سهم رمادي يمتد عليه من سعر 10 و400 صندوق نزولًا إلى سعر 6 و800 صندوق. وخط متقطع إلى اليمين هو الطلب بعد الانتقال، وسهم أزرق عند سعر 10 يمتد من 400 إلى 800 صندوق عليه.',
          ),
          caption: L('Solid line: demand. Grey arrow: the price falls from 10 to 6 and buyers move along the same line, from 400 to 800 crates. Dashed line: demand after a shift; at the same price of 10, buyers now want 800. Illustrative numbers.', 'الخط المتصل: الطلب. السهم الرمادي: ينخفض السعر من 10 إلى 6 فيتحرك المشترون على الخط نفسه من 400 إلى 800 صندوق. الخط المتقطع: الطلب بعد انتقاله؛ فعند السعر نفسه، 10، يريد المشترون الآن 800. أرقام توضيحية.'),
        }),
        html(L(
          `<p>Germany gave a sharp example. In December 2023 it ended, at a few days’ notice, the purchase bonus it had paid to buyers of electric cars. The cars did not change; the price buyers paid for them rose. In 2024 sales of new electric cars fell by about a quarter. That is a movement along the demand curve for electric cars, not a change in how much people liked them.</p>`,
          `<p>وقد قدمت ألمانيا مثالًا واضحًا. ففي ديسمبر 2023 أنهت، بإشعار لم يتجاوز أيامًا، مكافأة الشراء التي كانت تدفعها لمشتري السيارات الكهربائية. لم تتغير السيارات، لكن السعر الذي يدفعه المشترون ارتفع. وفي 2024 انخفضت مبيعات السيارات الكهربائية الجديدة بنحو الربع. هذه حركة على منحنى الطلب على السيارات الكهربائية، لا تغير في مدى إعجاب الناس بها.</p>`,
        )),
        exercise('fmkt-q005'),
        html(L(
          `<h3>What shifts demand</h3><ul><li><strong>Income.</strong> For a <strong>normal good</strong>, demand rises when incomes rise: restaurant meals, travel. For an <strong>inferior good</strong>, it falls: people who earn more take fewer long bus trips and more flights.</li><li><strong>Prices of related goods.</strong> <strong>Substitutes</strong> are used instead of each other: if coffee becomes dearer, demand for tea rises. <strong>Complements</strong> are used together: if printers become cheaper, demand for ink rises.</li><li><strong>Tastes and seasons.</strong> Across the Arab world, demand for dates, juices and sweets jumps in Ramadan at the same prices as the month before.</li><li><strong>Expectations.</strong> An announced tax rise, such as Saudi Arabia raising its VAT from 5% to 15% in July 2020, gives buyers a reason to buy before the date.</li><li><strong>The number of buyers.</strong> A growing city, or a new export market, adds demand at every price.</li></ul><p>Back to Netflix. The 2011 rise moved customers up along a demand curve with many nearby options for a DVD-and-streaming household. Over the next decade more films and series, more countries and the habit of streaming shifted Netflix’s demand curve far to the right, and made it harder to replace. That is how later price rises cost it far fewer customers.</p>`,
          `<h3>ما الذي ينقل الطلب</h3><ul><li><strong>الدخل.</strong> في <strong>السلعة العادية</strong> يرتفع الطلب حين ترتفع الدخول: وجبات المطاعم والسفر. وفي <strong>السلعة الدنيا</strong> ينخفض: من يكسب أكثر يركب حافلات المسافات الطويلة أقل ويسافر بالطائرة أكثر.</li><li><strong>أسعار السلع المرتبطة.</strong> <strong>السلع البديلة</strong> يُستخدم بعضها بدل بعض: إذا غلت القهوة ارتفع الطلب على الشاي. و<strong>السلع المكملة</strong> تُستخدم معًا: إذا رخصت الطابعات ارتفع الطلب على الحبر.</li><li><strong>الأذواق والمواسم.</strong> في أنحاء العالم العربي يقفز الطلب على التمر والعصائر والحلويات في رمضان بالأسعار نفسها التي كانت في الشهر السابق.</li><li><strong>التوقعات.</strong> زيادة ضريبية معلنة، مثل رفع السعودية ضريبة القيمة المضافة من 5% إلى 15% في يوليو 2020، تعطي المشترين سببًا للشراء قبل الموعد.</li><li><strong>عدد المشترين.</strong> مدينة تكبر، أو سوق تصدير جديدة، تضيف طلبًا عند كل سعر.</li></ul><p>ولنعد إلى Netflix. زيادة 2011 حركت العملاء صعودًا على منحنى طلب كانت أمامه بدائل قريبة كثيرة لبيت يجمع الأقراص والبث. وفي العقد التالي، نقلت الأفلام والمسلسلات الأكثر، والبلدان الأكثر، وعادة المشاهدة بالبث، منحنى الطلب على Netflix بعيدًا إلى اليمين، وجعلتها أصعب استبدالًا. ولهذا كلفتها الزيادات اللاحقة عملاء أقل بكثير.</p>`,
        )),
        exercise('fmkt-q006'),
        takeaways([
          L('Demand: the quantity buyers want at each price, everything else the same; the curve slopes down.', 'الطلب: الكمية التي يريدها المشترون عند كل سعر مع بقاء كل شيء آخر على حاله، والمنحنى ينحدر إلى الأسفل.'),
          L('Read it across (how many at this price) or up (the most the next buyer will pay).', 'اقرأه أفقيًا (كم عند هذا السعر) أو عموديًا (أقصى ما سيدفعه المشتري التالي).'),
          L('A change in the good’s own price moves along the curve; anything else shifts the curve.', 'تغير سعر السلعة نفسها حركة على المنحنى، وأي شيء آخر ينقل المنحنى.'),
          L('Demand shifters: income, substitutes and complements, tastes, expectations, the number of buyers.', 'ما ينقل الطلب: الدخل، والسلع البديلة والمكملة، والأذواق، والتوقعات، وعدد المشترين.'),
        ]),
      ],
    }),
    section({
      id: 'supply',
      lessons: ['supply'],
      label: L('Lesson 3', 'الدرس 3'),
      nav: L('Supply and the new equilibrium', 'العرض والتوازن الجديد'),
      title: L('Where buyers and sellers meet', 'حيث يلتقي المشترون والبائعون'),
      standfirst: L('Two dry years in Spain, how a supply curve is built, and how a market finds its way to a new price.', 'عامان من الجفاف في إسبانيا، وكيف يُبنى منحنى العرض، وكيف تجد السوق طريقها إلى سعر جديد.'),
      blocks: [
        objectives([
          L('How a supply curve is built from sellers’ costs', 'كيف يُبنى منحنى العرض من تكاليف البائعين'),
          L('What shifts supply', 'ما الذي ينقل العرض'),
          L('Equilibrium: the price at which plans match', 'التوازن: السعر الذي تتطابق عنده الخطط'),
          L('How a market moves to a new equilibrium', 'كيف تنتقل السوق إلى توازن جديد'),
        ]),
        html(L(
          `<h3>The story: the olive oil shock</h3><p>Spain normally produces close to half of the world’s olive oil. In 2022 and 2023 it had two years of drought and record heat, and its harvests fell to around half of a normal year. The price that mills received for their oil more than doubled. Shoppers bought less, and some supermarkets put security tags on bottles that used to sit on the shelf like any other product. Then the rain returned. The 2024 harvest recovered, and during 2025 prices fell back sharply.</p><p>No minister set those prices, and no company decided them alone. They came out of millions of decisions by growers, mills, traders and shoppers. This lesson adds the sellers’ side of the market and puts the two sides together.</p>`,
          `<h3>القصة: صدمة زيت الزيتون</h3><p>تنتج إسبانيا عادة قرابة نصف زيت الزيتون في العالم. وفي 2022 و2023 مرت بعامين من الجفاف والحر القياسي، فانخفض حصادها إلى نحو نصف العام العادي. وتضاعف السعر الذي تحصل عليه المعاصر لزيتها أكثر من مرتين. فاشترى المتسوقون أقل، ووضعت بعض المتاجر الكبرى علامات مضادة للسرقة على زجاجات كانت تقف على الرف مثل أي منتج آخر. ثم عاد المطر، فتعافى حصاد 2024، وخلال 2025 انخفضت الأسعار بحدة.</p><p>لم يحدد وزير تلك الأسعار، ولم تقررها شركة وحدها. لقد خرجت من ملايين القرارات التي اتخذها المزارعون والمعاصر والتجار والمتسوقون. هذا الدرس يضيف جانب البائعين من السوق، ثم يجمع الجانبين معًا.</p>`,
        )),
        html(L(
          `<h3>Building the supply curve</h3><p><strong>Supply</strong> is the relationship between the price of a good and the quantity sellers are willing to offer at each price, everything else held the same. Each seller decides from its own costs: it offers one more crate only if the price at least covers what that extra crate costs to grow and pick. Low-cost growers sell even at low prices; higher-cost growers join only when the price is high enough.</p><p>The market supply is the sum, at each price, of what every seller offers. Here are three small farms, and a city market with a hundred groups like them:</p>`,
          `<h3>بناء منحنى العرض</h3><p><strong>العرض</strong> هو العلاقة بين سعر السلعة والكمية التي يرغب البائعون في عرضها عند كل سعر، مع بقاء كل شيء آخر على حاله. وكل بائع يقرر من تكاليفه: يعرض صندوقًا إضافيًا فقط إذا غطى السعر على الأقل تكلفة زراعة ذلك الصندوق وقطفه. المزارعون ذوو التكلفة المنخفضة يبيعون حتى بأسعار منخفضة، وأصحاب التكلفة الأعلى لا ينضمون إلا حين يرتفع السعر بما يكفي.</p><p>وعرض السوق هو مجموع ما يعرضه كل البائعين عند كل سعر. هذه ثلاث مزارع صغيرة، وسوق مدينة فيها مئة مجموعة مثلها:</p>`,
        )),
        table(
          [L('Price of a crate ($)', 'سعر الصندوق (دولار)'), L('Farm A', 'المزرعة أ'), L('Farm B', 'المزرعة ب'), L('Farm C', 'المزرعة ج'), L('Whole market (×100)', 'السوق كلها (×100)')],
          [
            [L('4', '4'), L('2', '2'), L('0', '0'), L('0', '0'), L('200', '200')],
            [L('6', '6'), L('3', '3'), L('1', '1'), L('0', '0'), L('400', '400')],
            [L('8', '8'), L('3', '3'), L('2', '2'), L('1', '1'), L('600', '600')],
            [L('10', '10'), L('4', '4'), L('2', '2'), L('2', '2'), L('800', '800')],
          ],
        ),
        html(L(
          `<p>The curve slopes up for two reasons: a higher price covers the higher cost of squeezing more out of the same land and greenhouses (Unit 3 shows why that cost rises), and it brings in growers who could not cover their costs at a lower price.</p><p>As with demand, a change in the good’s own price moves sellers <strong>along</strong> the supply curve. Anything else that changes what selling costs or pays <strong>shifts</strong> the curve:</p><ul><li><strong>Input prices:</strong> wages, fertilizer, fuel, water.</li><li><strong>Technology:</strong> better seeds or drip irrigation lower the cost of each crate.</li><li><strong>Nature:</strong> drought, heat, disease.</li><li><strong>The number of sellers:</strong> new farms, or imports from another country.</li><li><strong>Other goods the seller could make:</strong> if cucumbers start paying much better, some greenhouses switch.</li><li><strong>Expectations:</strong> sellers who expect higher prices next month may hold stock back now.</li></ul>`,
          `<p>ويصعد المنحنى لسببين: السعر الأعلى يغطي التكلفة الأعلى لاستخراج إنتاج أكثر من الأرض والبيوت المحمية نفسها (وتبين الوحدة 3 لماذا ترتفع هذه التكلفة)، ويجذب مزارعين لم يكونوا يغطون تكاليفهم بسعر أقل.</p><p>وكما في الطلب، تغير سعر السلعة نفسها يحرك البائعين <strong>على</strong> منحنى العرض. وأي شيء آخر يغير تكلفة البيع أو عائده <strong>ينقل</strong> المنحنى:</p><ul><li><strong>أسعار المدخلات:</strong> الأجور، والسماد، والوقود، والمياه.</li><li><strong>التكنولوجيا:</strong> البذور الأفضل أو الري بالتنقيط تخفض تكلفة كل صندوق.</li><li><strong>الطبيعة:</strong> الجفاف، والحر، والأمراض.</li><li><strong>عدد البائعين:</strong> مزارع جديدة، أو واردات من بلد آخر.</li><li><strong>سلع أخرى يستطيع البائع إنتاجها:</strong> إذا صار الخيار يدر أكثر بكثير، تتحول بعض البيوت المحمية إليه.</li><li><strong>التوقعات:</strong> البائعون الذين يتوقعون أسعارًا أعلى الشهر القادم قد يحتفظون بالمخزون الآن.</li></ul>`,
        )),
        exercise('fmkt-q007'),
        html(L(
          `<h3>Equilibrium: where plans match</h3><p>Put the two tables together. At $8 a crate, buyers want 600 crates a day and sellers offer 600. Every buyer willing to pay $8 finds a crate and every seller willing to sell at $8 finds a buyer. This is the <strong>equilibrium</strong>: the price at which the quantity demanded equals the quantity supplied.</p><p>At any other price, plans clash, and the clash pushes the price back:</p><ul><li>At $10, sellers bring 800 crates but buyers want only 400. The <strong>surplus</strong> of 400 crates sits unsold, so sellers cut their prices.</li><li>At $6, buyers want 800 crates but sellers bring only 400. The <strong>shortage</strong> of 400 means buyers who leave empty-handed offer more, and sellers raise prices.</li></ul><h3>Moving to a new equilibrium</h3><p>Now a heat wave hits. At every price growers can offer 400 fewer crates than before. At the old price of $8 they bring only 200, while buyers still want 600. The shortage pushes the price up, and as it rises buyers move up their demand curve and buy less, and growers move up their new supply curve and sell more. The market settles at $10 and 400 crates.</p>`,
          `<h3>التوازن: حيث تتطابق الخطط</h3><p>ضع الجدولين معًا. عند 8 دولارات للصندوق يريد المشترون 600 صندوق يوميًا ويعرض البائعون 600. كل مشترٍ مستعد لدفع 8 دولارات يجد صندوقًا، وكل بائع مستعد للبيع بـ 8 دولارات يجد مشتريًا. هذا هو <strong>التوازن</strong>: السعر الذي تتساوى عنده الكمية المطلوبة والكمية المعروضة.</p><p>وعند أي سعر آخر تتصادم الخطط، ويدفع التصادم السعر إلى العودة:</p><ul><li>عند 10 دولارات يأتي البائعون بـ 800 صندوق، لكن المشترين لا يريدون إلا 400. فيبقى <strong>فائض</strong> 400 صندوق بلا بيع، فيخفض البائعون أسعارهم.</li><li>وعند 6 دولارات يريد المشترون 800 صندوق، لكن البائعين لا يأتون إلا بـ 400. و<strong>النقص</strong> البالغ 400 يعني أن المشترين الذين يخرجون بأيدٍ فارغة يعرضون أكثر، فيرفع البائعون الأسعار.</li></ul><h3>الانتقال إلى توازن جديد</h3><p>ثم تضرب موجة حر. عند كل سعر يستطيع المزارعون أن يعرضوا 400 صندوق أقل من قبل. فعند السعر القديم، 8 دولارات، لا يأتون إلا بـ 200، بينما لا يزال المشترون يريدون 600. يدفع النقص السعر إلى الأعلى، ومع ارتفاعه يتحرك المشترون صعودًا على منحنى الطلب ويشترون أقل، ويتحرك المزارعون صعودًا على منحنى العرض الجديد ويبيعون أكثر. وتستقر السوق عند 10 دولارات و400 صندوق.</p>`,
        )),
        diagram({
          fig: L('Illustration', 'توضيح'),
          title: L('From one equilibrium to the next', 'من توازن إلى التوازن التالي'),
          src: '/diagrams/fe-equilibrium.svg',
          alt: L(
            'A falling demand line and a rising supply line cross at a price of 8 and 600 crates. A dashed supply line further left crosses demand at a price of 10 and 400 crates.',
            'خط طلب نازل وخط عرض صاعد يتقاطعان عند سعر 8 و600 صندوق. وخط عرض متقطع إلى اليسار يقطع الطلب عند سعر 10 و400 صندوق.',
          ),
          caption: L('Falling line: demand. Rising light line: supply. Open circle: the equilibrium, 600 crates at 8. Dashed line: supply after the heat wave; the new equilibrium (blue point) is 400 crates at 10. Illustrative numbers.', 'الخط النازل: الطلب. الخط الفاتح الصاعد: العرض. الدائرة الفارغة: التوازن، 600 صندوق عند 8. الخط المتقطع: العرض بعد موجة الحر، والتوازن الجديد (النقطة الزرقاء) 400 صندوق عند 10. أرقام توضيحية.'),
        }),
        html(L(
          `<p>Every shift of one curve has a predictable result:</p>`,
          `<p>ولكل انتقال لمنحنى واحد نتيجة يمكن توقعها:</p>`,
        )),
        table(
          [L('What happens', 'ما يحدث'), L('Price', 'السعر'), L('Quantity sold', 'الكمية المبيعة')],
          [
            [L('Demand rises (shifts right)', 'يرتفع الطلب (ينتقل يمينًا)'), L('Up', 'يرتفع'), L('Up', 'ترتفع')],
            [L('Demand falls (shifts left)', 'ينخفض الطلب (ينتقل يسارًا)'), L('Down', 'ينخفض'), L('Down', 'تنخفض')],
            [L('Supply rises (shifts right)', 'يرتفع العرض (ينتقل يمينًا)'), L('Down', 'ينخفض'), L('Up', 'ترتفع')],
            [L('Supply falls (shifts left)', 'ينخفض العرض (ينتقل يسارًا)'), L('Up', 'يرتفع'), L('Down', 'تنخفض')],
          ],
        ),
        html(L(
          `<p>The olive oil story is the last row, then the third: two bad harvests cut supply, so the price rose and the quantity sold fell; the good harvest of 2024 raised supply again, so the price fell and more oil was sold.</p>`,
          `<p>وقصة زيت الزيتون هي الصف الأخير ثم الثالث: حصادان سيئان خفضا العرض، فارتفع السعر وانخفضت الكمية المبيعة، ثم رفع الحصاد الجيد في 2024 العرض من جديد، فانخفض السعر وبيع زيت أكثر.</p>`,
        )),
        exercise('fmkt-q008'),
        html(L(
          `<p>When both curves move at once, one of the two results becomes uncertain. If supply falls while demand rises, the price rises for sure, but the quantity sold depends on which shift is bigger. If you can’t tell which shift is bigger, say so: that is the honest economic answer.</p>`,
          `<p>وحين يتحرك المنحنيان معًا، تصبح إحدى النتيجتين غير مؤكدة. فإذا انخفض العرض بينما ارتفع الطلب، يرتفع السعر حتمًا، لكن الكمية المبيعة تعتمد على أي الانتقالين أكبر. وإن لم تستطع أن تعرف أيهما أكبر فقل ذلك: هذا هو الجواب الاقتصادي الصادق.</p>`,
        )),
        exercise('fmkt-q009'),
        takeaways([
          L('Supply: the quantity sellers offer at each price; it slopes up, and the market curve adds up every seller.', 'العرض: الكمية التي يعرضها البائعون عند كل سعر، وهو يصعد، ومنحنى السوق يجمع كل البائعين.'),
          L('Input prices, technology, nature, the number of sellers and expectations shift supply.', 'أسعار المدخلات والتكنولوجيا والطبيعة وعدد البائعين والتوقعات تنقل العرض.'),
          L('At equilibrium the quantity demanded equals the quantity supplied; surpluses and shortages push the price there.', 'عند التوازن تتساوى الكمية المطلوبة والمعروضة، والفوائض والنقص يدفعان السعر إليه.'),
          L('One curve shifts: both results are predictable. Both shift: one result depends on the sizes.', 'إذا انتقل منحنى واحد فالنتيجتان متوقعتان، وإذا انتقل الاثنان فإحدى النتيجتين تعتمد على الأحجام.'),
        ]),
      ],
    }),
  ],
  questions,
}
