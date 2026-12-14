// Firm Level Economics, Unit 1: scarcity, allocation, demand, supply and equilibrium. It follows the outline and the
// examples of the course's lectures (module 1), written anew. Market numbers are illustrations, used again in Unit 2.
import type { Module } from '../../types'
import { L, box, cover, diagram, exercise, formula, html, mcq, objectives, section, table, takeaways } from '../../helpers'

const W = 'markets'
const P = 'fmkt'

const questions = [
  mcq(P, W, 1, 'scarce',
    L('An economist calls a good scarce when…', 'يصف الاقتصادي سلعة بأنها نادرة حين…'),
    [L('At a price of zero, people would want more than there is', 'يريد الناس منها أكثر من الموجود لو كان سعرها صفرًا'), L('Only a handful of it exists anywhere', 'لا يوجد منها إلا عدد قليل في العالم'), L('It is expensive', 'يكون سعرها مرتفعًا')], 0,
    L('Scarce does not mean rare. Salt and water are common, yet if they were free people would use more than there is, so someone has to decide who gets them.', 'النادر لا يعني القليل. الملح والماء شائعان، لكن لو كانا مجانيين لاستخدم الناس منهما أكثر من الموجود، فلا بد أن يقرر أحد من يحصل عليهما.')),
  mcq(P, W, 2, 'queue',
    L('Free tickets to a summer play in a city park run out every day, so people line up for hours before they are handed out. What decides who gets a seat?', 'تنفد كل يوم التذاكر المجانية لمسرحية صيفية في حديقة المدينة، فيقف الناس في الطابور ساعات قبل توزيعها. ما الذي يقرر من يحصل على مقعد؟'),
    [L('Time: whoever is willing to wait longest', 'الوقت: من يقبل أن ينتظر أطول'), L('Nothing, because the tickets are free', 'لا شيء، لأن التذاكر مجانية'), L('Money: whoever can pay the most', 'المال: من يستطيع أن يدفع أكثر')], 0,
    L('A zero price does not remove scarcity; it only stops money from rationing the seats. Something else takes over, and here it is the queue. People pay in hours of waiting instead of dollars.', 'السعر الصفري لا يزيل الندرة، بل يمنع المال فقط من توزيع المقاعد. فيحل محله شيء آخر، وهو هنا الطابور. يدفع الناس ساعات من الانتظار بدل الدولارات.')),
  mcq(P, W, 3, 'cash-car',
    L('Omar pays $20,000 cash for a car and says, “At least I pay no interest.” His savings earned 5% a year. What did the car cost him in the first year, beyond the price?', 'دفع عمر 20,000 دولار نقدًا ثمنًا لسيارة وقال: «على الأقل لا أدفع فوائد». كانت مدخراته تكسب 5% في السنة. كم كلفته السيارة في السنة الأولى، فوق ثمنها؟'),
    [L('About $1,000 of interest he gave up', 'نحو 1,000 دولار من الفوائد التي تخلى عنها'), L('Nothing, because he borrowed nothing', 'لا شيء، لأنه لم يقترض شيئًا'), L('$20,000 a second time', '20,000 دولار مرة أخرى')], 0,
    L('Cash has an opportunity cost. The $20,000 could have kept earning 5%, about $1,000 a year. He pays that interest too, to himself, by giving it up.', 'للنقد تكلفة فرصة بديلة. كان يمكن أن تبقى الـ 20,000 دولار تكسب 5%، أي نحو 1,000 دولار في السنة. هو يدفع هذه الفائدة أيضًا، لنفسه، حين يتخلى عنها.')),
  mcq(P, W, 4, 'read-demand',
    L('On the demand curve in the picture, the price falls from 10 to 6. What happens?', 'على منحنى الطلب في الرسم، ينخفض السعر من 10 إلى 6. ماذا يحدث؟'),
    [L('The quantity demanded rises from 400 to 800: a move along the curve', 'ترتفع الكمية المطلوبة من 400 إلى 800: حركة على المنحنى نفسه'), L('Demand shifts to the right', 'ينتقل منحنى الطلب إلى اليمين'), L('The quantity demanded falls', 'تنخفض الكمية المطلوبة')], 0,
    L('A change in the good’s own price moves buyers along the same curve. That is a change in quantity demanded. The curve itself stays where it is.', 'تغير سعر السلعة نفسها يحرك المشترين على المنحنى نفسه. وهذا تغير في الكمية المطلوبة. أما المنحنى نفسه فيبقى مكانه.')),
  mcq(P, W, 5, 'tomato-study',
    L('A medical study reports that eating tomatoes lowers the risk of heart disease. In the tomato market, this is…', 'تقول دراسة طبية إن أكل الطماطم يخفض خطر أمراض القلب. في سوق الطماطم، هذا…'),
    [L('A change in demand: the curve shifts right', 'تغير في الطلب: ينتقل المنحنى إلى اليمين'), L('A change in quantity demanded: a move along the curve', 'تغير في الكمية المطلوبة: حركة على المنحنى'), L('A change in supply', 'تغير في العرض')], 0,
    L('The price of tomatoes did not change; the reason to want them did. At every price, buyers now want more, so the whole demand curve moves right.', 'سعر الطماطم لم يتغير، بل تغير سبب الرغبة فيها. صار المشترون يريدون أكثر عند كل سعر، فينتقل منحنى الطلب كله إلى اليمين.')),
  mcq(P, W, 6, 'gas-tax',
    L('A new tax raises the pump price of gasoline. What is the right way to describe what happens to buyers?', 'ضريبة جديدة ترفع سعر البنزين في المحطة. ما الوصف الصحيح لما يحدث للمشترين؟'),
    [L('Quantity demanded falls: they move up along the same demand curve', 'تنخفض الكمية المطلوبة: يتحركون صعودًا على منحنى الطلب نفسه'), L('Demand falls: the curve shifts left', 'ينخفض الطلب: ينتقل المنحنى إلى اليسار'), L('Nothing, because people need fuel', 'لا شيء، لأن الناس يحتاجون الوقود')], 0,
    L('The tax works through the price, and a price change is a movement along the curve. Buyers did not stop valuing fuel. Because gasoline demand is steep, the fall in quantity is small, but it is not zero.', 'الضريبة تعمل عبر السعر، وتغير السعر حركة على المنحنى. المشترون لم يتوقفوا عن تقدير الوقود. ولأن الطلب على البنزين حاد الانحدار فإن انخفاض الكمية صغير، لكنه ليس صفرًا.')),
  mcq(P, W, 7, 'drought',
    L('A drought hits the corn belt. What happens to the supply of corn?', 'يضرب الجفاف مناطق زراعة الذرة. ماذا يحدث لعرض الذرة؟'),
    [L('It shifts back: fewer bushels are offered at every price', 'ينتقل إلى الخلف: يُعرض عدد أقل من البوشلات عند كل سعر'), L('Farmers move down along the same supply curve', 'يتحرك المزارعون نزولًا على منحنى العرض نفسه'), L('It shifts right, because farmers need more income', 'ينتقل إلى اليمين، لأن المزارعين يحتاجون دخلًا أكبر')], 0,
    L('The drought is not the price of corn; it changes what farmers can grow. At any price, they now bring less to market, so the whole supply curve moves back, a change in supply.', 'الجفاف ليس سعر الذرة، بل يغير ما يستطيع المزارعون زراعته. عند أي سعر يجلبون الآن أقل إلى السوق، فينتقل منحنى العرض كله إلى الخلف، أي يتغير العرض.')),
  mcq(P, W, 8, 'surplus',
    L('In the market in the picture the price is 10, above the equilibrium of 8. What happens next?', 'في السوق التي في الرسم السعر 10، فوق سعر التوازن 8. ماذا يحدث بعد ذلك؟'),
    [L('Sellers offer 800 but buyers want 400, so sellers cut the price', 'يعرض البائعون 800 لكن المشترين يريدون 400، فيخفض البائعون السعر'), L('Buyers want more than is offered, so the price rises', 'يريد المشترون أكثر من المعروض، فيرتفع السعر'), L('Nothing: any price can last', 'لا شيء: أي سعر يمكن أن يستمر')], 0,
    L('Above equilibrium there is a surplus: goods pile up unsold. Sellers who want to sell them cut prices, and that pressure lasts until the price is back at 8.', 'فوق التوازن يوجد فائض: تتكدس سلع لا تُباع. والبائعون الذين يريدون بيعها يخفضون الأسعار، ويستمر هذا الضغط حتى يعود السعر إلى 8.')),
  mcq(P, W, 9, 'harvest',
    L('Bad weather and disease cut the cocoa harvest in West Africa, where most of the world’s cocoa grows. What happens in the cocoa market?', 'قلّص الطقس السيئ والأمراض محصول الكاكاو في غرب أفريقيا، حيث يُزرع معظم كاكاو العالم. ماذا يحدث في سوق الكاكاو؟'),
    [L('Supply shifts back: the price rises and the quantity sold falls', 'ينتقل العرض إلى الخلف: يرتفع السعر وتنخفض الكمية المبيعة'), L('Demand shifts back: the price and the quantity both fall', 'ينتقل الطلب إلى الخلف: ينخفض السعر والكمية معًا'), L('The price stays the same, but shops run out', 'يبقى السعر كما هو، لكن المتاجر تنفد منها السلعة')], 0,
    L('The poor harvest moves the supply curve back. At the old price there is a shortage, so the price rises until buyers want only what is left. That is what happened in 2024, when the cocoa price more than doubled in a few months.', 'المحصول الضعيف ينقل منحنى العرض إلى الخلف. عند السعر القديم يحدث نقص، فيرتفع السعر حتى لا يريد المشترون إلا ما تبقى. وهذا ما حدث في عام 2024، حين زاد سعر الكاكاو على الضعف في بضعة أشهر.')),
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
      title: L('Not enough to go around', 'لا يكفي الجميع'),
      standfirst: L('Why someone always has to decide who gets what, why prices do that job, and the real cost of every choice.', 'لماذا يجب دائمًا أن يقرر أحد من يحصل على ماذا، ولماذا تقوم الأسعار بهذه المهمة، وما التكلفة الحقيقية لكل اختيار.'),
      blocks: [
        objectives([
          L('What economists mean by scarcity, and why it is not the same as rare', 'ما يقصده الاقتصاديون بالندرة، ولماذا تختلف عن القلة'),
          L('The ways a society can decide who gets a scarce good', 'الطرق التي يقرر بها المجتمع من يحصل على سلعة نادرة'),
          L('Why prices ration, and what happens when they are not allowed to', 'لماذا توزع الأسعار السلع، وماذا يحدث حين لا يُسمح لها بذلك'),
          L('Opportunity cost: the value of the next best thing you give up', 'تكلفة الفرصة البديلة: قيمة أفضل خيار تالٍ تتخلى عنه'),
        ]),
        html(L(
          `<h3>Masks: scarce in March, cheap by July</h3><p>Early in 2020, as COVID-19 spread, the world suddenly wanted far more face masks than it had, and their prices shot up. A high price is a signal: there is money to be made here. Firms answered fast. BYD, a Chinese carmaker, set up mask lines in February, and by mid-March it said it was making 5 million masks a day.</p><p>Thousands of new makers joined in. By July, wholesale mask prices in China had fallen by around 90% from their March peak.</p>`,
          `<h3>الكمامات: نادرة في مارس، رخيصة في يوليو</h3><p>في أوائل عام 2020، ومع انتشار كوفيد-19، صار العالم فجأة يريد من الكمامات أكثر بكثير مما لديه، فقفزت أسعارها. والسعر المرتفع إشارة: هنا مال يمكن كسبه. واستجابت الشركات بسرعة. أقامت «بي واي دي»، وهي شركة سيارات صينية، خطوطًا لصنع الكمامات في فبراير، وفي منتصف مارس قالت إنها تصنع 5 ملايين كمامة يوميًا.</p><p>وانضم آلاف المصنّعين الجدد. وبحلول يوليو كانت أسعار الجملة للكمامات في الصين قد انخفضت بنحو 90% عن ذروتها في مارس.</p>`,
        )),
        html(L(
          `<p>This course is about stories like that one: how buyers and sellers meet, how prices form, and how a single firm decides how much to make. It all starts from one fact that no economy has ever escaped.</p>`,
          `<p>هذا المساق عن قصص كهذه: كيف يلتقي المشترون والبائعون، وكيف تتكون الأسعار، وكيف تقرر منشأة واحدة كم تنتج. وكل ذلك يبدأ من حقيقة واحدة لم يفلت منها أي اقتصاد.</p>`,
        )),
        html(L(
          `<h3>What scarcity means</h3><p>A good is <strong>scarce</strong> when there is not enough of it to go around: if it were free, people would want more than there is. Scarce does not mean rare. There is one Mona Lisa, and it is scarce. So is a seat at a World Cup final.</p><p>But so are ordinary things. Salt was once valuable enough to be carried across deserts. Clean air is scarce: cars must carry costly catalytic converters to keep it clean. Water is scarce: some farm regions pump underground water faster than rain refills it.</p>`,
          `<h3>ما معنى الندرة</h3><p>تكون السلعة <strong>نادرة</strong> حين لا يوجد منها ما يكفي الجميع: لو كانت مجانية لأراد الناس منها أكثر من الموجود. والنادر لا يعني القليل. هناك موناليزا واحدة، وهي نادرة. وكذلك مقعد في نهائي كأس العالم.</p><p>لكن الأشياء العادية نادرة كذلك. كان الملح يومًا ثمينًا بما يكفي لتحمله القوافل عبر الصحارى. والهواء النظيف نادر: يجب أن تحمل السيارات محولات حفازة مكلفة كي يبقى نظيفًا. والماء نادر: بعض المناطق الزراعية تضخ المياه الجوفية أسرع مما يعيدها المطر.</p>`,
        )),
        exercise('fmkt-q001'),
        html(L(
          `<h3>Someone has to make the call</h3><p>If there is not enough to go around, some way of deciding who gets what is needed: an <strong>allocation mechanism</strong>. For much of history the answer was a ruler. The king decided, and in the twentieth century planning offices in command economies did the same job.</p><p>Most economies now lean on markets, where prices decide. A price works as a <strong>rationing device</strong>. Whoever values the good at least as much as its price buys it; whoever does not, goes without. Nobody has to judge who deserves it.</p>`,
          `<h3>لا بد أن يقرر أحد</h3><p>إذا لم يكن هناك ما يكفي الجميع، فلا بد من طريقة لتقرير من يحصل على ماذا: <strong>آلية توزيع</strong>. في معظم التاريخ كان الجواب حاكمًا. الملك يقرر، وفي القرن العشرين قامت مكاتب التخطيط في الاقتصادات الموجهة بالمهمة نفسها.</p><p>أما معظم الاقتصادات اليوم فتعتمد على الأسواق، حيث تقرر الأسعار. السعر يعمل <strong>أداةً للتقنين</strong>. من يقدّر السلعة بقدر سعرها على الأقل يشتريها، ومن لا يقدّرها كذلك يستغني عنها. ولا يحتاج أحد إلى أن يحكم من يستحقها.</p>`,
        )),
        table(
          [L('Mechanism', 'الآلية'), L('Who gets the good', 'من يحصل على السلعة'), L('What people give up', 'ما يتخلى عنه الناس')],
          [
            [L('A ruler or planner', 'حاكم أو جهة تخطيط'), L('Whoever the decision favours', 'من يفضله القرار'), L('Effort spent winning favour', 'جهد يُبذل لكسب الرضا')],
            [L('Price', 'السعر'), L('Whoever pays the price', 'من يدفع السعر'), L('Money', 'المال')],
            [L('Queue', 'الطابور'), L('Whoever waits longest', 'من ينتظر أطول'), L('Time', 'الوقت')],
            [L('Lottery', 'القرعة'), L('Whoever is lucky', 'المحظوظ'), L('Nothing, but the winner may value it least', 'لا شيء، لكن الفائز قد يكون أقلهم تقديرًا لها')],
          ],
        ),
        html(L(
          `<h3>When the price is zero: a line in the park</h3><p>For more than sixty years, New York’s Public Theater has staged Shakespeare in the summer at an open-air theatre in Central Park, and given the tickets away. Far more people want to go than there are seats.</p><p>So the price cannot ration the seats, and time does instead. People join the line when the park opens at 6 a.m., hours before the tickets are handed out at noon. They pay in a morning of waiting instead of dollars. Scarcity was not wished away; only the currency changed.</p>`,
          `<h3>حين يكون السعر صفرًا: طابور في الحديقة</h3><p>منذ أكثر من ستين عامًا يقدّم «المسرح العام» في نيويورك مسرحيات شكسبير في الصيف على مسرح مكشوف في سنترال بارك، ويوزع تذاكرها مجانًا. ويريد الحضور أناس أكثر بكثير من المقاعد.</p><p>فلا يستطيع السعر توزيع المقاعد، ويقوم الوقت بذلك بدلًا منه. ينضم الناس إلى الطابور حين تفتح الحديقة في السادسة صباحًا، قبل ساعات من توزيع التذاكر عند الظهر. يدفعون صباحًا من الانتظار بدل الدولارات. لم تختفِ الندرة بالتمني، بل تغيرت العملة فقط.</p>`,
        )),
        box('example', L('Paying with money instead of time', 'الدفع بالمال بدل الوقت'), L(
          `<p>Many theme parks sell a front-of-the-line pass. Rides are scarce at peak hours, and most visitors pay for them in time, standing in line. The pass lets those who value their time more pay in money instead. Same scarcity, two ways to ration it.</p>`,
          `<p>تبيع كثير من مدن الملاهي تذكرة تتيح تجاوز الطابور. الألعاب نادرة في ساعات الذروة، ومعظم الزوار يدفعون ثمنها وقتًا، واقفين في الطابور. والتذكرة تسمح لمن يقدّر وقته أكثر بأن يدفع مالًا بدلًا منه. الندرة نفسها، وطريقتان لتقنينها.</p>`,
        )),
        exercise('fmkt-q002'),
        html(L(
          `<h3>Opportunity cost</h3><p>Scarcity means every choice shuts out another. The <strong>opportunity cost</strong> of a choice is the value of the next best alternative you give up. Spend a $5 bill on lunch and you cannot spend that same $5 on a book. Use an evening to study and you cannot use it for a paid shift.</p><p>The economist Milton Friedman made popular an old saying: there is no such thing as a free lunch. Even a lunch someone else pays for costs you the hour you spend eating it.</p>`,
          `<h3>تكلفة الفرصة البديلة</h3><p>الندرة تعني أن كل اختيار يغلق الباب أمام غيره. <strong>تكلفة الفرصة البديلة</strong> لأي اختيار هي قيمة أفضل بديل تالٍ تتخلى عنه. إذا أنفقت ورقة الخمسة دولارات على الغداء فلن تستطيع إنفاق الخمسة نفسها على كتاب. وإذا قضيت المساء في المذاكرة فلن تقضيه في وردية مدفوعة.</p><p>نشر الاقتصادي ميلتون فريدمان مقولة قديمة: لا يوجد غداء مجاني. حتى الغداء الذي يدفع ثمنه غيرك يكلفك الساعة التي تقضيها في أكله.</p>`,
        )),
        html(L(
          `<p>Opportunity costs are easy to miss because nobody sends a bill for them. Picture someone who pays cash for a car and is proud to pay no interest. The money he took out of the bank was earning interest. By spending it he gives that interest up, so he does pay interest: to himself, in the income he no longer gets.</p>`,
          `<p>من السهل أن تفوتنا تكاليف الفرصة البديلة لأن أحدًا لا يرسل فاتورة بها. تخيل شخصًا يدفع ثمن سيارة نقدًا ويفخر بأنه لا يدفع فوائد. المال الذي سحبه من البنك كان يكسب فائدة. وبإنفاقه يتخلى عن تلك الفائدة، فهو يدفع فائدة فعلًا: لنفسه، في صورة دخل لم يعد يحصل عليه.</p>`,
        )),
        box('keypoint', L('The manager’s question', 'سؤال المدير'), L(
          `<p>An accountant reports that a division made $3 million last year. A good manager asks one more question: what else could these buildings, machines and people have earned? If the same assets could earn $4 million doing something else, keeping the division costs $1 million a year. The books do not show that cost, but it is real.</p>`,
          `<p>يقول المحاسب إن أحد الأقسام ربح 3 ملايين دولار في العام الماضي. والمدير الجيد يسأل سؤالًا إضافيًا: كم كان يمكن أن تكسب هذه المباني والآلات والناس في عمل آخر؟ إذا كانت الأصول نفسها تستطيع أن تكسب 4 ملايين في نشاط آخر، فإن الإبقاء على القسم يكلف مليون دولار في السنة. الدفاتر لا تُظهر هذه التكلفة، لكنها حقيقية.</p>`,
        )),
        exercise('fmkt-q003'),
        takeaways([
          L('A good is scarce when, at a zero price, people would want more than there is. Most goods are scarce.', 'تكون السلعة نادرة حين يريد الناس منها أكثر من الموجود لو كان سعرها صفرًا. ومعظم السلع نادرة.'),
          L('Scarcity forces a choice of allocation mechanism: a ruler, prices, queues or luck.', 'الندرة تفرض اختيار آلية توزيع: حاكم أو أسعار أو طوابير أو حظ.'),
          L('Prices ration without anyone judging who deserves the good. Take the price away and something else, often time, rations instead.', 'الأسعار توزع دون أن يحكم أحد من يستحق السلعة. وإذا أُزيل السعر حل محله شيء آخر، غالبًا الوقت.'),
          L('Opportunity cost is the value of the next best alternative given up. It is real even when no bill arrives.', 'تكلفة الفرصة البديلة هي قيمة أفضل بديل تالٍ متروك. وهي حقيقية حتى لو لم تصل فاتورة بها.'),
        ]),
      ],
    }),
    section({
      id: 'demand',
      lessons: ['demand'],
      label: L('Lesson 2', 'الدرس 2'),
      nav: L('Demand', 'الطلب'),
      title: L('What buyers want, at every price', 'ما يريده المشترون عند كل سعر'),
      standfirst: L('The demand curve: what it shows, where firms get the numbers, and the one distinction that trips up even newspapers.', 'منحنى الطلب: ماذا يبيّن، ومن أين تأتي المنشآت بأرقامه، والتمييز الذي يخطئ فيه حتى الصحفيون.'),
      blocks: [
        objectives([
          L('What a demand curve shows, and why it slopes down', 'ماذا يبيّن منحنى الطلب، ولماذا ينحدر إلى الأسفل'),
          L('Why price sits on the vertical axis', 'لماذا يوضع السعر على المحور العمودي'),
          L('Where firms get the data to draw demand curves', 'من أين تأتي المنشآت بالبيانات لرسم منحنيات الطلب'),
          L('A change in demand versus a change in quantity demanded', 'التغير في الطلب مقابل التغير في الكمية المطلوبة'),
        ]),
        html(L(
          `<h3>Buyers and sellers set the price</h3><p>Lesson 1 said prices ration scarce goods. But where does a price come from? For now, leave governments out: no taxes, no price laws. Then a price is set by two groups only, the people who buy and the people who sell. This lesson is about the buyers.</p><p>The <strong>demand</strong> for a good is the whole list of how much consumers wish to buy at each possible price, with everything else held the same. It is not one number. It is a relationship between price and quantity.</p>`,
          `<h3>المشترون والبائعون يحددون السعر</h3><p>قال الدرس الأول إن الأسعار توزع السلع النادرة. لكن من أين يأتي السعر؟ لنترك الحكومات جانبًا الآن: لا ضرائب ولا قوانين للأسعار. عندها يحدد السعر فريقان فقط: من يشترون ومن يبيعون. وهذا الدرس عن المشترين.</p><p><strong>الطلب</strong> على سلعة هو القائمة الكاملة للكميات التي يرغب المستهلكون في شرائها عند كل سعر ممكن، مع بقاء كل شيء آخر على حاله. إنه ليس رقمًا واحدًا، بل علاقة بين السعر والكمية.</p>`,
        )),
        formula('Qd = f(P)', L('The quantity demanded, Qd, depends on the price, P. Change the price and the quantity buyers want changes.', 'الكمية المطلوبة Qd تعتمد على السعر P. إذا تغير السعر تغيرت الكمية التي يريدها المشترون.')),
        html(L(
          `<h3>Why price goes up the side</h3><p>In mathematics, the thing that causes a change goes on the horizontal axis. Here price causes the quantity, so price “should” go along the bottom. Economists put it up the side anyway, following Alfred Marshall, who drew it that way over a century ago. Strictly, the curve we draw is the inverse of the demand function. It changes nothing about how to read it.</p><p>The curve slopes down: at a lower price, people buy more. That is the <strong>law of demand</strong>, and every sale in every shop relies on it. Real demand curves are bumpy, but we draw them as straight lines, because straight lines are easy to work with.</p>`,
          `<h3>لماذا يُوضع السعر على الجانب</h3><p>في الرياضيات يُوضع ما يسبب التغير على المحور الأفقي. وهنا السعر هو ما يحدد الكمية، فكان «يجب» أن يكون في الأسفل. لكن الاقتصاديين يضعونه على الجانب، اتباعًا لألفرد مارشال الذي رسمه هكذا قبل أكثر من قرن. وبدقة، فالمنحنى الذي نرسمه هو معكوس دالة الطلب. وهذا لا يغير شيئًا في طريقة قراءته.</p><p>المنحنى ينحدر إلى الأسفل: عند سعر أقل يشتري الناس أكثر. هذا هو <strong>قانون الطلب</strong>، وكل تخفيضات المتاجر تعتمد عليه. منحنيات الطلب الحقيقية متعرجة، لكننا نرسمها خطوطًا مستقيمة، لأن الخطوط المستقيمة سهلة الاستخدام.</p>`,
        )),
        box('keypoint', L('Everything else held the same', 'مع بقاء كل شيء آخر على حاله'), L(
          `<p>Every demand curve carries a silent condition. While we change the price, incomes, tastes and the prices of other goods stay frozen. Economists use the Latin phrase <em>ceteris paribus</em>, “other things equal”. When one of those other things changes, the curve itself moves, which is the second half of this lesson.</p>`,
          `<p>كل منحنى طلب يحمل شرطًا صامتًا. بينما نغير السعر تبقى الدخول والأذواق وأسعار السلع الأخرى ثابتة. ويستخدم الاقتصاديون العبارة اللاتينية <em>ceteris paribus</em>، أي «مع بقاء الأشياء الأخرى متساوية». وحين يتغير أحد هذه الأشياء الأخرى ينتقل المنحنى نفسه، وهذا هو النصف الثاني من هذا الدرس.</p>`,
        )),
        diagram({
          fig: L('Illustration', 'توضيح'),
          title: L('Moving along demand, and shifting it', 'الحركة على منحنى الطلب، وانتقاله'),
          src: '/diagrams/fe-demand.svg',
          alt: L(
            'A straight demand line sloping down. A fall in price from 10 to 6 moves along it from 400 to 800 units. A dashed line to the right shows 800 units wanted at the same price of 10.',
            'خط طلب مستقيم ينحدر إلى الأسفل. انخفاض السعر من 10 إلى 6 يتحرك عليه من 400 إلى 800 وحدة. وخط متقطع إلى اليمين يبيّن أن 800 وحدة مطلوبة عند السعر نفسه 10.',
          ),
          caption: L('Side: price. Bottom: units a day. Grey arrow: a lower price, more bought, on the same line. Blue arrow: the whole line moves right, so more is wanted at the same price. Illustrative numbers.', 'على الجانب: السعر. في الأسفل: الوحدات يوميًا. السهم الرمادي: سعر أقل وشراء أكثر على الخط نفسه. السهم الأزرق: الخط كله ينتقل إلى اليمين، فيُطلب أكثر عند السعر نفسه. أرقام توضيحية.'),
        }),
        exercise('fmkt-q004'),
        html(L(
          `<h3>Where demand curves come from</h3><p>No two buyers are alike. At a price of 10, one family buys none, another buys three. The demand curve shows the quantity to expect at each price, an average over many buyers; individual choices scatter around it, most close by and a few far off.</p><p>Firms work hard to learn that average. A supermarket loyalty card records what each household buys, and at what price, week after week. Records of home sale prices are public in many places. Census data show incomes and family sizes street by street. Statisticians turn all this into estimated demand curves.</p>`,
          `<h3>من أين تأتي منحنيات الطلب</h3><p>لا يتشابه مشتريان. عند سعر 10 لا تشتري أسرة شيئًا، وتشتري أخرى ثلاث وحدات. منحنى الطلب يبيّن الكمية المتوقعة عند كل سعر، أي متوسطًا لكثير من المشترين. وتتوزع الاختيارات الفردية حوله: معظمها قريب، وقليل منها بعيد.</p><p>والمنشآت تبذل جهدًا كبيرًا لمعرفة هذا المتوسط. بطاقة الولاء في المتجر الكبير تسجل ما تشتريه كل أسرة، وبأي سعر، أسبوعًا بعد أسبوع. وسجلات أسعار بيع المنازل علنية في أماكن كثيرة. وبيانات التعداد تبيّن الدخول وأحجام الأسر شارعًا بشارع. ويحول الإحصائيون كل ذلك إلى منحنيات طلب تقديرية.</p>`,
        )),
        html(L(
          `<h3>Two kinds of change</h3><p>Economists use two phrases that sound alike and mean different things. A <strong>change in quantity demanded</strong> is a move along a fixed curve. Only one thing causes it: a change in the good’s own price.</p><p>A <strong>change in demand</strong> is a shift of the whole curve. Anything other than the good’s own price can cause it: tastes, incomes, the prices of other goods, news. Suppose a medical study reports that tomatoes help prevent heart disease. At every price, people now want more tomatoes. The curve moves right.</p>`,
          `<h3>نوعان من التغير</h3><p>يستخدم الاقتصاديون عبارتين متشابهتين في اللفظ مختلفتين في المعنى. <strong>التغير في الكمية المطلوبة</strong> حركة على منحنى ثابت. ولا يسببه إلا شيء واحد: تغير سعر السلعة نفسها.</p><p>أما <strong>التغير في الطلب</strong> فهو انتقال المنحنى كله. ويسببه أي شيء غير سعر السلعة نفسها: الأذواق والدخول وأسعار السلع الأخرى والأخبار. افترض أن دراسة طبية قالت إن الطماطم تساعد على الوقاية من أمراض القلب. عند كل سعر صار الناس يريدون طماطم أكثر. فينتقل المنحنى إلى اليمين.</p>`,
        )),
        table(
          [L('What happens', 'ما يحدث'), L('On the graph', 'على الرسم'), L('The right words', 'التعبير الصحيح')],
          [
            [L('Tomatoes go on sale at a lower price', 'تُعرض الطماطم بسعر أقل'), L('A move down the curve', 'حركة نزولًا على المنحنى'), L('Quantity demanded rises', 'ترتفع الكمية المطلوبة')],
            [L('A study says tomatoes protect the heart', 'دراسة تقول إن الطماطم تحمي القلب'), L('The curve shifts right', 'ينتقل المنحنى إلى اليمين'), L('Demand rises', 'يرتفع الطلب')],
            [L('A tax raises the price of tomatoes', 'ضريبة ترفع سعر الطماطم'), L('A move up the curve', 'حركة صعودًا على المنحنى'), L('Quantity demanded falls', 'تنخفض الكمية المطلوبة')],
          ],
        ),
        exercise('fmkt-q005'),
        box('mistake', L('“The gas tax will cut demand”', '«ضريبة البنزين ستخفض الطلب»'), L(
          `<p>Headlines often say a tax on gasoline will reduce the demand for it. It will not. The tax raises the price, and drivers respond by moving up along the demand curve they already had: the quantity demanded falls. Their wish for fuel at any given price has not changed. For gasoline the fall is small, because its demand curve is very steep: people still have to get to work.</p>`,
          `<p>كثيرًا ما تقول العناوين إن ضريبة على البنزين ستخفض الطلب عليه. وهذا غير صحيح. الضريبة ترفع السعر، فيستجيب السائقون بالتحرك صعودًا على منحنى الطلب الذي كان لديهم أصلًا: تنخفض الكمية المطلوبة. أما رغبتهم في الوقود عند أي سعر معين فلم تتغير. وفي حالة البنزين يكون الانخفاض صغيرًا، لأن منحنى الطلب عليه حاد الانحدار: لا يزال الناس مضطرين للذهاب إلى العمل.</p>`,
        )),
        exercise('fmkt-q006'),
        takeaways([
          L('Demand is the whole relationship between price and the quantity buyers want, everything else the same.', 'الطلب هو العلاقة الكاملة بين السعر والكمية التي يريدها المشترون، مع بقاء كل شيء آخر على حاله.'),
          L('Price sits on the vertical axis by tradition. The curve slopes down: the law of demand.', 'يوضع السعر على المحور العمودي اتباعًا للعرف. والمنحنى ينحدر إلى الأسفل: قانون الطلب.'),
          L('Firms estimate demand from data: loyalty cards, public records, census figures.', 'تقدّر المنشآت الطلب من البيانات: بطاقات الولاء والسجلات العامة وأرقام التعداد.'),
          L('A change in the good’s own price moves along the curve (quantity demanded). Anything else shifts it (demand).', 'تغير سعر السلعة نفسها حركة على المنحنى (الكمية المطلوبة). وأي شيء آخر ينقله (الطلب).'),
        ]),
      ],
    }),
    section({
      id: 'supply',
      lessons: ['supply'],
      label: L('Lesson 3', 'الدرس 3'),
      nav: L('Supply and equilibrium', 'العرض والتوازن'),
      title: L('Supply, and where the market settles', 'العرض، وأين تستقر السوق'),
      standfirst: L('The sellers’ side of the market, the one price at which nothing wants to change, and how to predict what a bad harvest will do.', 'جانب البائعين في السوق، والسعر الوحيد الذي لا يميل عنده شيء إلى التغير، وكيف نتوقع ما سيفعله محصول سيئ.'),
      blocks: [
        objectives([
          L('What a supply curve shows, and why it slopes up', 'ماذا يبيّن منحنى العرض، ولماذا يصعد إلى الأعلى'),
          L('A change in supply versus a change in quantity supplied', 'التغير في العرض مقابل التغير في الكمية المعروضة'),
          L('What equilibrium means, and why a market moves toward it', 'ما معنى التوازن، ولماذا تتجه السوق إليه'),
          L('How to predict what a shock does to price and quantity', 'كيف نتوقع أثر صدمة في السعر والكمية'),
        ]),
        html(L(
          `<h3>The supply curve</h3><p>The <strong>supply</strong> of a good is the list of how much sellers are willing to offer at each price, with everything else held the same. Like demand, it is a relationship, not a number.</p><p>Supply slopes up. To make more, a firm has to hire extra workers, run overtime at higher pay, or use machines and land less suited to the job. Each extra unit costs more to make than the one before, so sellers offer more only at a higher price.</p>`,
          `<h3>منحنى العرض</h3><p><strong>العرض</strong> من سلعة هو قائمة الكميات التي يرغب البائعون في عرضها عند كل سعر، مع بقاء كل شيء آخر على حاله. وهو مثل الطلب علاقة، لا رقم.</p><p>العرض يصعد إلى الأعلى. لكي تنتج المنشأة أكثر عليها أن توظف عمالًا إضافيين، أو تشغّل ساعات إضافية بأجر أعلى، أو تستخدم آلات وأراضي أقل ملاءمة للعمل. كل وحدة إضافية تكلف أكثر من سابقتها، فلا يعرض البائعون أكثر إلا بسعر أعلى.</p>`,
        )),
        formula('Qs = h(P)', L('The quantity supplied, Qs, depends on the price, P. A higher price brings out more.', 'الكمية المعروضة Qs تعتمد على السعر P. والسعر الأعلى يستدعي كمية أكبر.')),
        html(L(
          `<h3>Shifts and movements, again</h3><p>The same two phrases apply on this side. A change in the good’s own price moves sellers along their curve: a <strong>change in quantity supplied</strong>. Anything else that changes what sellers can or will offer at each price shifts the curve: a <strong>change in supply</strong>.</p><p>A drought in the corn belt is a change in supply. At any price farmers now have fewer bushels to sell, so the curve moves back, up and to the left. Cheaper fertilizer or a better seed would push it the other way.</p>`,
          `<h3>الانتقال والحركة مرة أخرى</h3><p>تنطبق العبارتان نفساهما على هذا الجانب. تغير سعر السلعة نفسها يحرك البائعين على منحناهم: <strong>تغير في الكمية المعروضة</strong>. وأي شيء آخر يغير ما يستطيع البائعون أو يرغبون في عرضه عند كل سعر ينقل المنحنى: <strong>تغير في العرض</strong>.</p><p>الجفاف في مناطق زراعة الذرة تغير في العرض. عند أي سعر صار لدى المزارعين بوشلات أقل للبيع، فينتقل المنحنى إلى الخلف، أي إلى الأعلى واليسار. أما سماد أرخص أو بذرة أفضل فيدفعانه في الاتجاه الآخر.</p>`,
        )),
        exercise('fmkt-q007'),
        html(L(
          `<h3>Equilibrium: no tendency to change</h3><p>Drop a marble into a bowl. It rolls around and comes to rest at the bottom. Nudge it, and it rolls back. Economists call that resting point an <strong>equilibrium</strong>: a state with no tendency to change.</p><p>In a market, the equilibrium is the price at which the quantity buyers want equals the quantity sellers offer. Put both curves on one graph, and it is where they cross. In the picture below, that is a price of 8 and 600 units a day.</p>`,
          `<h3>التوازن: لا ميل إلى التغير</h3><p>أسقط كرة زجاجية صغيرة في وعاء. ستتدحرج ثم تستقر في القاع. وإذا دفعتها قليلًا عادت. يسمي الاقتصاديون نقطة الاستقرار هذه <strong>توازنًا</strong>: حالة لا ميل فيها إلى التغير.</p><p>في السوق، التوازن هو السعر الذي تتساوى عنده الكمية التي يريدها المشترون والكمية التي يعرضها البائعون. ضع المنحنيين على رسم واحد، فيكون التوازن حيث يتقاطعان. في الرسم أدناه هو سعر 8 و600 وحدة يوميًا.</p>`,
        )),
        diagram({
          fig: L('Illustration', 'توضيح'),
          title: L('Where supply meets demand', 'حيث يلتقي العرض بالطلب'),
          src: '/diagrams/fe-market.svg',
          alt: L(
            'A falling demand line and a rising supply line cross at a price of 8 and 600 units. At a price of 10, a double arrow runs from 400 units on demand to 800 on supply; at 6, from 400 units on supply to 800 on demand.',
            'خط طلب منحدر وخط عرض صاعد يتقاطعان عند سعر 8 و600 وحدة. عند سعر 10 يمتد سهم مزدوج من 400 وحدة على الطلب إلى 800 على العرض، وعند 6 من 400 وحدة على العرض إلى 800 على الطلب.',
          ),
          caption: L('Side: price. Bottom: units a day. Dark line: demand. Light line: supply. They cross at 8 and 600, the equilibrium. At 10, sellers offer 400 more than buyers want, a surplus; at 6, buyers want 400 more than sellers offer, a shortage. Illustrative numbers.', 'على الجانب: السعر. في الأسفل: الوحدات يوميًا. الخط الداكن: الطلب. الخط الفاتح: العرض. يتقاطعان عند 8 و600، وهذا هو التوازن. عند 10 يعرض البائعون 400 وحدة أكثر مما يريده المشترون، أي فائض، وعند 6 يريد المشترون 400 وحدة أكثر مما يعرضه البائعون، أي نقص. أرقام توضيحية.'),
        }),
        html(L(
          `<h3>Why the market goes there</h3><p>The proof is by trying any other price. At 10, sellers offer 800 units but buyers want only 400: a <strong>surplus</strong>. Unsold goods pile up, and sellers cut prices to move them. At 6, buyers want 800 but only 400 are offered: a <strong>shortage</strong>. Buyers outbid one another and sellers raise prices.</p><p>Only at 8 does every unit offered find a buyer and every buyer who will pay 8 find a unit. Nothing pushes the price away, so it stays. Nobody has to plan it.</p>`,
          `<h3>لماذا تتجه السوق إلى هناك</h3><p>البرهان أن نجرب أي سعر آخر. عند 10 يعرض البائعون 800 وحدة لكن المشترين لا يريدون إلا 400: <strong>فائض</strong>. تتكدس السلع غير المبيعة، فيخفض البائعون الأسعار لتصريفها. وعند 6 يريد المشترون 800 ولا يُعرض إلا 400: <strong>نقص</strong>. يزايد المشترون بعضهم على بعض ويرفع البائعون الأسعار.</p><p>عند 8 فقط تجد كل وحدة معروضة مشتريًا، ويجد كل مشترٍ مستعد لدفع 8 وحدة. لا شيء يدفع السعر بعيدًا، فيبقى. ولا يحتاج أحد إلى التخطيط لذلك.</p>`,
        )),
        table(
          [L('Price', 'السعر'), L('Buyers want', 'يريد المشترون'), L('Sellers offer', 'يعرض البائعون'), L('Result', 'النتيجة')],
          [
            [L('10', '10'), L('400', '400'), L('800', '800'), L('Surplus of 400: price falls', 'فائض 400: ينخفض السعر')],
            [L('8', '8'), L('600', '600'), L('600', '600'), L('Equilibrium: price stays', 'توازن: يبقى السعر')],
            [L('6', '6'), L('800', '800'), L('400', '400'), L('Shortage of 400: price rises', 'نقص 400: يرتفع السعر')],
          ],
        ),
        exercise('fmkt-q008'),
        html(L(
          `<h3>Predicting a bad harvest</h3><p>Equilibrium is useful because it lets you predict. In 2023 and 2024, bad weather and disease hit the cocoa farms of Ghana and Côte d’Ivoire, where most of the world’s cocoa grows. Supply shifted back. At the old price there was a shortage, so the price rose until buyers wanted only what was left: early in 2024 it more than doubled in about three months.</p><p>Watch both sides adjust. Chocolate makers paid more for beans and raised their own prices, and some shoppers bought less chocolate, a move up along their demand curve. An analyst who knows the curves can say which way price and quantity will move before the market does.</p>`,
          `<h3>توقع أثر محصول سيئ</h3><p>التوازن مفيد لأنه يتيح التوقع. في عامي 2023 و2024 ضرب الطقس السيئ والأمراض مزارع الكاكاو في غانا وساحل العاج، حيث يُزرع معظم كاكاو العالم. فانتقل العرض إلى الخلف. عند السعر القديم حدث نقص، فارتفع السعر حتى لم يعد المشترون يريدون إلا ما تبقى: في أوائل 2024 زاد على الضعف في نحو ثلاثة أشهر.</p><p>راقب الجانبين يتكيفان. دفع صانعو الشوكولاتة ثمنًا أعلى للحبوب ورفعوا أسعارهم، واشترى بعض المتسوقين شوكولاتة أقل، وهي حركة صعودًا على منحنى طلبهم. والمحلل الذي يعرف المنحنيين يستطيع أن يقول في أي اتجاه سيتحرك السعر والكمية قبل أن تتحرك السوق.</p>`,
        )),
        diagram({
          fig: L('Illustration', 'توضيح'),
          title: L('A bad harvest moves supply back', 'المحصول السيئ ينقل العرض إلى الخلف'),
          src: '/diagrams/fe-equilibrium.svg',
          alt: L(
            'A falling demand line and a rising supply line cross at a price of 8 and 600 units. A dashed supply line further left crosses demand at 10 and 400 units.',
            'خط طلب منحدر وخط عرض صاعد يتقاطعان عند سعر 8 و600 وحدة. وخط عرض متقطع إلى اليسار يقطع الطلب عند 10 و400 وحدة.',
          ),
          caption: L('Dark line: demand. Light line: supply, crossing at 8 and 600. After the bad harvest, supply (dashed) moves back: the price rises to 10 and the quantity falls to 400. Illustrative numbers.', 'الخط الداكن: الطلب. الخط الفاتح: العرض، ويتقاطعان عند 8 و600. بعد المحصول السيئ ينتقل العرض (المتقطع) إلى الخلف: يرتفع السعر إلى 10 وتنخفض الكمية إلى 400. أرقام توضيحية.'),
        }),
        box('keypoint', L('An analyst’s three steps', 'خطوات المحلل الثلاث'), L(
          `<p>First, decide which curve the news moves: what buyers want, or what sellers can offer. Second, decide which way it moves. Third, find the new crossing and read off what happens to the price and to the quantity. For the cocoa harvest: supply, back, so the price rises and the quantity falls.</p>`,
          `<p>أولًا، حدد أي منحنى يحركه الخبر: ما يريده المشترون، أم ما يستطيع البائعون عرضه. ثانيًا، حدد في أي اتجاه يتحرك. ثالثًا، جد نقطة التقاطع الجديدة واقرأ ما يحدث للسعر والكمية. في حالة محصول الكاكاو: العرض، إلى الخلف، فيرتفع السعر وتنخفض الكمية.</p>`,
        )),
        exercise('fmkt-q009'),
        takeaways([
          L('Supply is how much sellers offer at each price. It slopes up because extra output costs more to make.', 'العرض هو ما يعرضه البائعون عند كل سعر. ويصعد إلى الأعلى لأن الإنتاج الإضافي أعلى تكلفة.'),
          L('The good’s own price moves sellers along the curve. Anything else, such as a drought, shifts it.', 'سعر السلعة نفسها يحرك البائعين على المنحنى. وأي شيء آخر، مثل الجفاف، ينقله.'),
          L('Equilibrium is where the curves cross: no surplus, no shortage, no tendency to change.', 'التوازن حيث يتقاطع المنحنيان: لا فائض ولا نقص ولا ميل إلى التغير.'),
          L('Shift a curve, find the new crossing, and you can predict the direction of price and quantity.', 'انقل منحنى، وجد نقطة التقاطع الجديدة، تستطع توقع اتجاه السعر والكمية.'),
        ]),
      ],
    }),
  ],
  questions,
}
