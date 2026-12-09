// Original course content for Firm Level Economics, Unit 2: government intervention in markets. The stories come from
// public sources named in the text; the tomato market is Unit 1's illustration (demand 1,400 − 100P, supply 100P − 200).
import type { Module } from '../../types'
import { L, box, cover, diagram, exercise, formula, html, mcq, objectives, section, table, takeaways } from '../../helpers'

const W = 'intervention'
const P = 'fgov'

const questions = [
  mcq(P, W, 1, 'floor-surplus',
    L('In the tomato market (equilibrium $8 and 600 crates), the government sets a floor of $12 a crate. What happens?', 'في سوق الطماطم (التوازن عند 8 دولارات و600 صندوق) تضع الحكومة حدًا أدنى للسعر قدره 12 دولارًا للصندوق. ماذا يحدث؟'),
    [L('Buyers want 200 crates, sellers offer 1,000: a surplus of 800', 'يريد المشترون 200 صندوق ويعرض البائعون 1,000: فائض قدره 800'), L('Buyers want 400 crates, sellers offer 800: a surplus of 400', 'يريد المشترون 400 صندوق ويعرض البائعون 800: فائض قدره 400'), L('Nothing changes, because the floor is above the market price', 'لا يتغير شيء، لأن الحد الأدنى أعلى من سعر السوق')], 0,
    L('Read both tables at $12: buyers want 200 crates and sellers offer 1,000. A floor above the equilibrium binds, and the higher it is, the bigger the surplus.', 'اقرأ الجدولين عند 12 دولارًا: يريد المشترون 200 صندوق ويعرض البائعون 1,000. الحد الأدنى الأعلى من سعر التوازن يكون ملزمًا، وكلما ارتفع كبر الفائض.')),
  mcq(P, W, 2, 'floor-cost',
    L('With a floor of $10, the government promises to buy every crate nobody else buys. How much does it spend each day?', 'مع حد أدنى قدره 10 دولارات، تتعهد الحكومة بشراء كل صندوق لا يشتريه أحد غيرها. كم تنفق كل يوم؟'),
    [L('$4,000: the 400 surplus crates at $10 each', '4,000 دولار: صناديق الفائض الـ 400 بسعر 10 دولارات لكل منها'), L('$8,000: all 800 crates at $10 each', '8,000 دولار: كل الصناديق الـ 800 بسعر 10 دولارات'), L('$800: the 400 surplus crates at the $2 difference', '800 دولار: صناديق الفائض الـ 400 بفرق دولارين')], 0,
    L('At $10 buyers take 400 of the 800 crates offered. The government buys the other 400 at the floor price: 400 × $10 = $4,000 a day, before the cost of storing them.', 'عند 10 دولارات يأخذ المشترون 400 من الـ 800 صندوق المعروضة، وتشتري الحكومة الـ 400 الباقية بسعر الحد الأدنى: 400 × 10 = 4,000 دولار يوميًا، قبل تكلفة تخزينها.')),
  mcq(P, W, 3, 'floor-nonbinding',
    L('What happens if the government sets a floor of $6 in the same market?', 'ماذا يحدث إذا وضعت الحكومة حدًا أدنى قدره 6 دولارات في السوق نفسها؟'),
    [L('Nothing: the market stays at $8 and 600 crates', 'لا شيء: تبقى السوق عند 8 دولارات و600 صندوق'), L('The price falls to $6', 'ينخفض السعر إلى 6 دولارات'), L('A shortage of 400 crates appears', 'يظهر نقص قدره 400 صندوق')], 0,
    L('A floor only forbids prices below it. The market price of $8 is already above $6, so the floor does not bind and nothing changes.', 'الحد الأدنى يمنع فقط الأسعار التي تحته. وسعر السوق، 8 دولارات، أعلى من 6 أصلًا، فلا يكون الحد ملزمًا ولا يتغير شيء.')),
  mcq(P, W, 4, 'ceiling-shortage',
    L('A ceiling of $4 a crate is set in the tomato market. What is the shortage?', 'وُضع سقف للسعر قدره 4 دولارات للصندوق في سوق الطماطم. ما حجم النقص؟'),
    [L('800 crates: buyers want 1,000, sellers offer 200', '800 صندوق: يريد المشترون 1,000 ويعرض البائعون 200'), L('400 crates: buyers want 800, sellers offer 400', '400 صندوق: يريد المشترون 800 ويعرض البائعون 400'), L('None, because a lower price helps everyone', 'لا نقص، لأن السعر الأقل يفيد الجميع')], 0,
    L('At $4 buyers want 1,000 crates a day, but sellers offer only 200. The lower the ceiling below the equilibrium, the bigger the shortage.', 'عند 4 دولارات يريد المشترون 1,000 صندوق يوميًا، لكن البائعين لا يعرضون إلا 200. وكلما انخفض السقف تحت التوازن كبر النقص.')),
  mcq(P, W, 5, 'surge-cap',
    L('During a storm a city caps ride-hailing prices below what the market would charge. What is most likely?', 'أثناء عاصفة تضع مدينة سقفًا لأسعار تطبيقات النقل أقل مما كانت ستفرضه السوق. ما الأرجح؟'),
    [L('Longer waits and more people with no car at all', 'انتظار أطول، وأناس أكثر لا يجدون سيارة على الإطلاق'), L('More drivers come out, because riders are happier', 'يخرج سائقون أكثر، لأن الركاب أكثر رضا'), L('Nothing, because the app still matches riders and drivers', 'لا شيء، لأن التطبيق لا يزال يطابق الركاب والسائقين')], 0,
    L('A capped price means more people want rides than drivers are willing to give at that price. The shortage does not vanish; it shows up as waiting, and as rides nobody gets.', 'السعر المسقوف يعني أن من يريدون الرحلات أكثر ممن يرغب السائقون في نقلهم بهذا السعر. النقص لا يختفي، بل يظهر في صورة انتظار ورحلات لا يحصل عليها أحد.')),
  mcq(P, W, 6, 'bread',
    L('Egypt fixes the price of subsidized bread far below its cost. What keeps bakeries baking it?', 'تثبّت مصر سعر الخبز المدعوم أقل بكثير من تكلفته. ما الذي يجعل المخابز تستمر في خبزه؟'),
    [L('The government pays bakeries the gap between the cost and the fixed price', 'الحكومة تدفع للمخابز الفرق بين التكلفة والسعر الثابت'), L('Bakeries earn more on bread than on anything else', 'المخابز تربح من الخبز أكثر من أي شيء آخر'), L('Buyers pay extra in secret', 'المشترون يدفعون مبلغًا إضافيًا سرًا')], 0,
    L('A ceiling alone would make bakeries bake less. Paired with a subsidy that covers their costs, supply can keep going, but taxpayers carry the cost, and a rule (ration cards) decides who may buy.', 'السقف وحده يجعل المخابز تخبز أقل. أما مع دعم يغطي تكاليفها فيمكن أن يستمر العرض، لكن دافعي الضرائب يتحملون التكلفة، وقاعدة (بطاقات التموين) تقرر من يحق له الشراء.')),
  mcq(P, W, 7, 'tax-split',
    L('A tax of $4 a crate is charged to tomato sellers. The price buyers pay rises from $8 to $10. How much of the tax do buyers bear?', 'فُرضت ضريبة قدرها 4 دولارات للصندوق على بائعي الطماطم، فارتفع السعر الذي يدفعه المشترون من 8 إلى 10 دولارات. كم من الضريبة يتحمل المشترون؟'),
    [L('$2 a crate, half of it; sellers keep $6 instead of $8 and bear the other $2', 'دولارين للصندوق، أي نصفها؛ والبائعون يحتفظون بـ 6 دولارات بدل 8 ويتحملون الدولارين الآخرين'), L('Nothing: the law charges the sellers', 'لا شيء: القانون يفرضها على البائعين'), L('All $4', 'الدولارات الأربعة كلها')], 0,
    L('Buyers pay $2 more than before. Of the $10 they pay, $4 goes to the government and sellers keep $6, $2 less than before. The law named the sellers, but the market split the tax.', 'يدفع المشترون دولارين أكثر من قبل. ومن الـ 10 دولارات التي يدفعونها تذهب 4 إلى الحكومة ويحتفظ البائعون بـ 6، أي أقل بدولارين من قبل. سمّى القانون البائعين، لكن السوق قسمت الضريبة.')),
  mcq(P, W, 8, 'incidence',
    L('Smokers keep buying when the price rises; cigarette makers can easily sell in other countries. Who bears most of a new cigarette tax?', 'المدخنون يستمرون في الشراء حين يرتفع السعر، وشركات السجائر تستطيع البيع بسهولة في بلدان أخرى. من يتحمل معظم ضريبة جديدة على السجائر؟'),
    [L('Smokers, the side that can’t easily walk away', 'المدخنون، الطرف الذي لا يستطيع الابتعاد بسهولة'), L('The makers, because the law usually charges them', 'الشركات، لأن القانون يفرضها عليها عادة'), L('Both equally, always', 'الطرفان بالتساوي دائمًا')], 0,
    L('The side that responds less to the price bears more of the tax. Smokers’ demand is inelastic and sellers have other markets, so most of the tax shows up in the price smokers pay.', 'الطرف الأقل استجابة للسعر يتحمل الجزء الأكبر من الضريبة. طلب المدخنين قليل المرونة، وللبائعين أسواق أخرى، فيظهر معظم الضريبة في السعر الذي يدفعه المدخنون.')),
  mcq(P, W, 9, 'statutory',
    L('Does it matter whether the law charges a tax to the buyers or to the sellers?', 'هل يهم أن يفرض القانون الضريبة على المشترين أم على البائعين؟'),
    [L('No: who really pays depends on how buyers and sellers respond to the price', 'لا: من يدفع فعلًا يعتمد على استجابة المشترين والبائعين للسعر'), L('Yes: whoever hands the money to the state bears all of it', 'نعم: من يسلّم المال للدولة يتحمله كله'), L('Yes: taxes on buyers are always smaller', 'نعم: الضرائب على المشترين أصغر دائمًا')], 0,
    L('Charge the sellers and supply moves up by the tax; charge the buyers and demand moves down by it. Either way buyers end up paying $10 in total and sellers keep $6. Who writes the cheque does not decide who bears the tax.', 'افرضها على البائعين فيرتفع العرض بمقدار الضريبة، أو افرضها على المشترين فينخفض الطلب بمقدارها. في الحالتين يدفع المشترون 10 دولارات في المجموع ويحتفظ البائعون بـ 6. من يكتب الشيك لا يقرر من يتحمل الضريبة.')),
  mcq(P, W, 10, 'elasticity-calc',
    L('A cinema raises its ticket price by 20% and sells 10% fewer tickets. What is the elasticity, and what happens to revenue?', 'رفعت سينما سعر التذكرة 20% فباعت تذاكر أقل بنسبة 10%. ما المرونة، وماذا يحدث للإيراد؟'),
    [L('0.5: demand is inelastic, so revenue rises', '0.5: الطلب قليل المرونة، فيرتفع الإيراد'), L('2: demand is elastic, so revenue falls', '2: الطلب مرن، فينخفض الإيراد'), L('0.5: demand is inelastic, so revenue falls', '0.5: الطلب قليل المرونة، فينخفض الإيراد')], 0,
    L('10% ÷ 20% = 0.5, below 1, so demand is inelastic. The price rises by more, in percent, than the quantity falls, so revenue rises: for example 1.2 × 0.9 = 1.08, about 8% more.', '10% ÷ 20% = 0.5، أقل من 1، فالطلب قليل المرونة. السعر يرتفع بنسبة أكبر من نسبة انخفاض الكمية، فيرتفع الإيراد: مثلًا 1.2 × 0.9 = 1.08، أي نحو 8% أكثر.')),
  mcq(P, W, 11, 'linear',
    L('On the tomato demand line, the price is $4 a crate and the elasticity is 0.4. A seller group wants more revenue. Should the price go up or down?', 'على خط الطلب على الطماطم، السعر 4 دولارات للصندوق والمرونة 0.4. تريد مجموعة من البائعين إيرادًا أكبر. هل يجب أن يرتفع السعر أم ينخفض؟'),
    [L('Up: demand is inelastic here, so a higher price brings in more revenue', 'يرتفع: الطلب قليل المرونة هنا، فالسعر الأعلى يجلب إيرادًا أكبر'), L('Down: a lower price always sells more and earns more', 'ينخفض: السعر الأقل يبيع أكثر ويكسب أكثر دائمًا'), L('It makes no difference anywhere on a straight line', 'لا فرق في أي مكان على الخط المستقيم')], 0,
    L('On the lower half of a straight demand line, demand is inelastic, so raising the price adds revenue: from $4 (1,000 crates, $4,000) to $7 (700 crates, $4,900). Above the midpoint the opposite holds.', 'في النصف الأسفل من خط الطلب المستقيم يكون الطلب قليل المرونة، فرفع السعر يزيد الإيراد: من 4 دولارات (1,000 صندوق، 4,000 دولار) إلى 7 دولارات (700 صندوق، 4,900 دولار). وفوق نقطة المنتصف يحدث العكس.')),
  mcq(P, W, 12, 'tuition',
    L('Tuition rises year after year, and applications rise too. What is the best explanation?', 'ترتفع الرسوم الجامعية عامًا بعد عام، وترتفع الطلبات أيضًا. ما أفضل تفسير؟'),
    [L('Demand shifted right faster than the price rose', 'انتقل الطلب إلى اليمين أسرع من ارتفاع السعر'), L('The demand curve for education slopes up', 'منحنى الطلب على التعليم يصعد إلى الأعلى'), L('Students do not notice prices', 'الطلاب لا يلاحظون الأسعار')], 0,
    L('Two dots from different years are points on different demand curves. More school leavers, a bigger pay gap for graduates and easier online applications moved the curve right; along any one curve, a higher price still means fewer applicants.', 'نقطتان من سنتين مختلفتين تقعان على منحنيي طلب مختلفين. فالمزيد من خريجي المدارس، وفجوة الأجور الأكبر لصالح الخريجين، وسهولة التقديم الإلكتروني نقلت المنحنى إلى اليمين، أما على أي منحنى واحد فالسعر الأعلى يعني متقدمين أقل.')),
]

export const intervention: Module = {
  id: W,
  courseId: 'firm-economics',
  order: 2,
  cover: cover(L('Unit 2', 'الوحدة 2'), L('What happens when the government sets the price?', 'ماذا يحدث حين تحدد الحكومة السعر؟'), L('≈ 60 min', '≈ 60 دقيقة')),
  sections: [
    section({
      id: 'price-floors',
      lessons: ['price-floors'],
      label: L('Lesson 1', 'الدرس 1'),
      nav: L('Price floors', 'الحد الأدنى للسعر'),
      title: L('Milk lakes and butter mountains', 'بحيرات الحليب وجبال الزبدة'),
      standfirst: L('Why governments step into markets, the two ways they do it, and what a minimum price does.', 'لماذا تتدخل الحكومات في الأسواق، والطريقتان اللتان تتدخل بهما، وماذا يفعل الحد الأدنى للسعر.'),
      blocks: [
        objectives([
          L('Why governments intervene in markets', 'لماذا تتدخل الحكومات في الأسواق'),
          L('Direct price controls and indirect pressure through taxes and subsidies', 'التحكم المباشر في الأسعار، والضغط غير المباشر عبر الضرائب والدعم'),
          L('Price floors, and why one above the market price creates a surplus', 'الحد الأدنى للسعر، ولماذا يخلق فائضًا إذا كان فوق سعر السوق'),
          L('Who gains and who pays', 'من يكسب ومن يدفع'),
        ]),
        html(L(
          `<h3>The story: the government’s cheese</h3><p>In 1949 the United States promised its dairy farmers a minimum price for milk. The government would buy any butter, cheese or milk powder that could not be sold at the support price. For years this cost little. Then, in the late 1970s, the support price was raised quickly just as farms were becoming far more productive. Cows gave more milk, farms produced more, and Americans did not drink or eat more to match.</p><p>The government had to buy the difference. By the early 1980s it was storing hundreds of millions of pounds of cheese in warehouses across the country. In December 1981 it began giving some of it away to poor families: the “government cheese” that many Americans still remember. In 1986 it went further and paid farmers to leave dairying altogether; around one and a half million cows were slaughtered or exported.</p><p>Europe had the same problem under its farm policy. Guaranteed prices in the 1970s and 1980s produced so much that newspapers wrote of “butter mountains” and “milk lakes”. From 1984 the European Community capped how much milk each farm could sell, with quotas. When the quotas ended in 2015, production rose, prices fell, and in 2016 the EU paid farmers to produce less milk.</p>`,
          `<h3>القصة: جبن الحكومة</h3><p>في 1949 وعدت الولايات المتحدة مزارعي الألبان بحد أدنى لسعر الحليب: ستشتري الحكومة أي زبدة أو جبن أو حليب مجفف لا يُباع بسعر الدعم. ولسنوات كان ذلك قليل التكلفة. ثم في أواخر السبعينيات رُفع سعر الدعم بسرعة، في الوقت الذي أصبحت فيه المزارع أكثر إنتاجية بكثير. أعطت الأبقار حليبًا أكثر، وأنتجت المزارع أكثر، ولم يشرب الأمريكيون أو يأكلوا أكثر بالقدر نفسه.</p><p>فكان على الحكومة أن تشتري الفرق. وبحلول أوائل الثمانينيات كانت تخزن مئات الملايين من أرطال الجبن في مستودعات في أنحاء البلاد. وفي ديسمبر 1981 بدأت توزع جزءًا منه مجانًا على الأسر الفقيرة: «جبن الحكومة» الذي لا يزال كثير من الأمريكيين يتذكرونه. وفي 1986 ذهبت أبعد، فدفعت للمزارعين كي يتركوا إنتاج الألبان تمامًا، فذُبح أو صُدِّر نحو مليون ونصف مليون بقرة.</p><p>وواجهت أوروبا المشكلة نفسها في سياستها الزراعية. فالأسعار المضمونة في السبعينيات والثمانينيات أنتجت كميات جعلت الصحف تكتب عن «جبال الزبدة» و«بحيرات الحليب». ومنذ 1984 حددت المجموعة الأوروبية كمية الحليب التي يحق لكل مزرعة بيعها، عبر الحصص. وحين انتهت الحصص في 2015 ارتفع الإنتاج وانخفضت الأسعار، وفي 2016 دفع الاتحاد الأوروبي للمزارعين كي ينتجوا حليبًا أقل.</p>`,
        )),
        html(L(
          `<h3>Why governments step in, and how</h3><p>Markets are frequent targets of governments, for reasons that are often sincere:</p><ul><li>to protect the incomes of a group of sellers, such as farmers;</li><li>to protect buyers from prices that seem too high, such as rents or bread;</li><li>to raise money for the state;</li><li>to discourage something harmful, such as smoking, or encourage something useful, such as vaccination.</li></ul><p>They do it in two ways. <strong>Directly</strong>, by setting the price by law: a minimum (a <strong>price floor</strong>) or a maximum (a <strong>price ceiling</strong>). Or <strong>indirectly</strong>, with a tax or a subsidy that changes what buyers pay or sellers receive, and leaves the market to find the rest. This lesson and the next take the direct way; the third takes taxes.</p>`,
          `<h3>لماذا تتدخل الحكومات، وكيف</h3><p>الأسواق هدف متكرر للحكومات، ولأسباب تكون صادقة في الغالب:</p><ul><li>حماية دخول فئة من البائعين، مثل المزارعين؛</li><li>حماية المشترين من أسعار تبدو مرتفعة جدًا، مثل الإيجارات أو الخبز؛</li><li>جمع المال للدولة؛</li><li>تقليل شيء ضار، مثل التدخين، أو تشجيع شيء مفيد، مثل التطعيم.</li></ul><p>وتفعل ذلك بطريقتين. <strong>مباشرة</strong>، بتحديد السعر بالقانون: حد أدنى (<strong>الحد الأدنى للسعر</strong>) أو حد أقصى (<strong>سقف السعر</strong>). أو <strong>بشكل غير مباشر</strong>، بضريبة أو دعم يغير ما يدفعه المشترون أو يحصل عليه البائعون، ويترك للسوق أن تجد الباقي. هذا الدرس والذي يليه يتناولان الطريقة المباشرة، والثالث يتناول الضرائب.</p>`,
        )),
        html(L(
          `<h3>A price floor: a minimum by law</h3><p>A price floor forbids selling below a set price. It matters only if it is set <strong>above</strong> the equilibrium price; a floor below the market price changes nothing. Take Unit 1’s tomato market, where the equilibrium is $8 and 600 crates a day, and set a floor of $10.</p>`,
          `<h3>الحد الأدنى للسعر: حد أدنى بالقانون</h3><p>الحد الأدنى للسعر يمنع البيع بأقل من سعر محدد. ولا يكون له أثر إلا إذا وُضع <strong>فوق</strong> سعر التوازن، أما الحد الأدنى تحت سعر السوق فلا يغير شيئًا. خذ سوق الطماطم من الوحدة 1، حيث التوازن عند 8 دولارات و600 صندوق يوميًا، وضع حدًا أدنى قدره 10 دولارات.</p>`,
        )),
        diagram({
          fig: L('Illustration', 'توضيح'),
          title: L('A price floor creates a surplus', 'الحد الأدنى للسعر يخلق فائضًا'),
          src: '/diagrams/fe-price-floor.svg',
          alt: L(
            'Demand and supply cross at a price of 8 and 600 crates. A dashed line at a price of 10 meets demand at 400 crates and supply at 800 crates.',
            'الطلب والعرض يتقاطعان عند سعر 8 و600 صندوق. وخط متقطع عند سعر 10 يلتقي بالطلب عند 400 صندوق وبالعرض عند 800 صندوق.',
          ),
          caption: L('Dashed line: the floor of 10. Buyers want 400 crates (dark point) and sellers offer 800 (blue point); the gap between them, 400 crates a day, is the surplus. Open circle: the market without the floor. Illustrative numbers.', 'الخط المتقطع: الحد الأدنى عند 10. يريد المشترون 400 صندوق (النقطة الداكنة) ويعرض البائعون 800 (النقطة الزرقاء)، والفرق بينهما، 400 صندوق يوميًا، هو الفائض. الدائرة الفارغة: السوق بلا حد أدنى. أرقام توضيحية.'),
        }),
        html(L(
          `<p>At $10, buyers want only 400 crates while growers, attracted by the higher price, bring 800. Every day 400 crates find no buyer: a <strong>surplus</strong>. Something has to happen to them, and the dairy story shows the usual choices:</p><ul><li><strong>The government buys the surplus,</strong> as the US did with cheese. Taxpayers pay for it, and then for storing, destroying, giving away or exporting it cheaply.</li><li><strong>Nobody buys it.</strong> Sellers are left with unsold goods, and compete in other ways, with extras or better quality, since they can’t cut the price.</li><li><strong>The government limits production,</strong> as Europe did with milk quotas, so the surplus is never grown. Then the right to produce becomes valuable in itself.</li></ul><p>The best-known price floor of all is a <strong>minimum wage</strong>: a floor on the price of an hour of work. Whether it creates a “surplus” of workers depends on how employers respond, a question economists still study with care.</p>`,
          `<p>عند 10 دولارات لا يريد المشترون إلا 400 صندوق، بينما يأتي المزارعون، وقد جذبهم السعر الأعلى، بـ 800. وكل يوم تبقى 400 صندوق بلا مشترٍ: <strong>فائض</strong>. ولا بد أن يحدث لها شيء، وقصة الألبان تبين الخيارات المعتادة:</p><ul><li><strong>تشتري الحكومة الفائض،</strong> كما فعلت الولايات المتحدة بالجبن. ويدفع دافعو الضرائب ثمنه، ثم ثمن تخزينه أو إتلافه أو توزيعه مجانًا أو تصديره بثمن بخس.</li><li><strong>لا يشتريه أحد.</strong> فيبقى لدى البائعين سلع غير مبيعة، ويتنافسون بطرق أخرى، بإضافات أو جودة أفضل، ما داموا لا يستطيعون خفض السعر.</li><li><strong>تحدّ الحكومة من الإنتاج،</strong> كما فعلت أوروبا بحصص الحليب، فلا يُزرع الفائض أصلًا. وعندها يصبح حق الإنتاج نفسه ذا قيمة.</li></ul><p>وأشهر حد أدنى للسعر على الإطلاق هو <strong>الحد الأدنى للأجور</strong>: حد أدنى لسعر ساعة العمل. أما هل يخلق «فائضًا» من العمال، فذلك يعتمد على استجابة أصحاب العمل، وهو سؤال لا يزال الاقتصاديون يدرسونه بعناية.</p>`,
        )),
        exercise('fgov-q001'),
        html(L(
          `<h3>Who gains, and who pays</h3><p>The floor is meant to help sellers, and it does help some of them: those who still sell, now at $10 instead of $8. But look at everyone else:</p><ul><li><strong>Buyers</strong> pay more and buy less: 400 crates instead of 600.</li><li><strong>Taxpayers</strong> pay for any surplus the government buys: here 400 crates at $10, $4,000 a day.</li><li><strong>Society</strong> loses twice: 200 crates a day that buyers would have happily bought at a price growers would have accepted are no longer traded, and the resources used to grow 400 unwanted crates could have made something people wanted.</li></ul><p>That is why many economists prefer to help a group directly, for example with income support for small farmers, rather than by holding a price up for everyone. The US dairy program and Europe’s quotas were both, in the end, wound down after years of costly surpluses.</p>`,
          `<h3>من يكسب، ومن يدفع</h3><p>الحد الأدنى يهدف إلى مساعدة البائعين، وهو يساعد بعضهم فعلًا: من لا يزالون يبيعون، وصاروا يبيعون بـ 10 دولارات بدل 8. لكن انظر إلى الباقين:</p><ul><li><strong>المشترون</strong> يدفعون أكثر ويشترون أقل: 400 صندوق بدل 600.</li><li><strong>دافعو الضرائب</strong> يدفعون ثمن أي فائض تشتريه الحكومة: هنا 400 صندوق بـ 10 دولارات، أي 4,000 دولار يوميًا.</li><li><strong>والمجتمع</strong> يخسر مرتين: 200 صندوق يوميًا كان المشترون سيشترونها بسرور بسعر يقبله المزارعون لم تعد تُتداول، والموارد التي زرعت 400 صندوق لا يريدها أحد كان يمكن أن تصنع شيئًا يريده الناس.</li></ul><p>ولهذا يفضّل كثير من الاقتصاديين مساعدة الفئة المقصودة مباشرة، مثل دعم دخل صغار المزارعين، بدل رفع السعر على الجميع. وقد انتهى برنامج الألبان الأمريكي وحصص أوروبا كلاهما، في النهاية، إلى التقليص بعد سنوات من الفوائض المكلفة.</p>`,
        )),
        exercise('fgov-q002'),
        box('mistake', L('A common mistake', 'خطأ شائع'), L(
          `<p>Thinking that any floor raises the price. A floor of $6 in a market where the price is already $8 forbids nothing anyone was doing, so it changes nothing. A floor bites only when it is set above the equilibrium.</p>`,
          `<p>الظن أن أي حد أدنى يرفع السعر. فالحد الأدنى عند 6 دولارات في سوق سعرها 8 أصلًا لا يمنع شيئًا كان أحد يفعله، فلا يغير شيئًا. الحد الأدنى لا يؤثر إلا إذا وُضع فوق سعر التوازن.</p>`,
        )),
        exercise('fgov-q003'),
        takeaways([
          L('Governments intervene to protect sellers or buyers, raise money, or change behavior.', 'تتدخل الحكومات لحماية البائعين أو المشترين، أو لجمع المال، أو لتغيير السلوك.'),
          L('Direct controls set the price by law; taxes and subsidies push it indirectly.', 'التحكم المباشر يحدد السعر بالقانون، والضرائب والدعم تدفعه بشكل غير مباشر.'),
          L('A floor above the equilibrium creates a surplus: buyers want less, sellers offer more.', 'الحد الأدنى فوق التوازن يخلق فائضًا: المشترون يريدون أقل، والبائعون يعرضون أكثر.'),
          L('Some sellers gain; buyers, taxpayers and lost trades pay for it. A floor below the market price does nothing.', 'يكسب بعض البائعين، ويدفع الثمن المشترون ودافعو الضرائب والصفقات الضائعة. والحد الأدنى تحت سعر السوق لا يفعل شيئًا.'),
        ]),
      ],
    }),
    section({
      id: 'price-ceilings',
      lessons: ['price-ceilings'],
      label: L('Lesson 2', 'الدرس 2'),
      nav: L('Price ceilings', 'سقف السعر'),
      title: L('A cap on the rent', 'سقف على الإيجار'),
      standfirst: L('Berlin’s rent freeze, why a maximum price creates a shortage, and what Egypt’s bread shows about making a cap work.', 'تجميد الإيجارات في برلين، ولماذا يخلق الحد الأقصى للسعر نقصًا، وماذا يبين خبز مصر عن جعل السقف يعمل.'),
      blocks: [
        objectives([
          L('Price ceilings: a maximum price by law', 'سقف السعر: حد أقصى للسعر بالقانون'),
          L('Why a ceiling below the market price creates a shortage', 'لماذا يخلق السقف تحت سعر السوق نقصًا'),
          L('How a shortage gets rationed when the price can’t do it', 'كيف يُوزَّع النقص حين لا يستطيع السعر ذلك'),
          L('Ceilings with subsidies, and ceilings in emergencies', 'السقوف مع الدعم، والسقوف في حالات الطوارئ'),
        ]),
        html(L(
          `<h3>The story: Berlin freezes its rents</h3><p>In the decade before 2020, rents for new leases in Berlin had roughly doubled. Tenants were angry, and in February 2020 the city did something no German state had done before: it froze rents. For about one and a half million flats built before 2014, rents were frozen at their level of June 2019 for five years. New leases had to respect a table of maximum rents, and from November 2020 rents more than 20% above that table had to be cut.</p><p>Many tenants paid less at once. But studies by German economic institutes soon found that the number of flats advertised for rent in Berlin had fallen sharply compared with other big cities, while rents for flats outside the cap, such as new buildings, rose faster. Some landlords sold flats to owners who would live in them; others simply kept them off the market. In April 2021 Germany’s Federal Constitutional Court struck the law down, because rent law belongs to the federal government, not the states, and many tenants had to pay back the difference.</p>`,
          `<h3>القصة: برلين تجمّد إيجاراتها</h3><p>في العقد الذي سبق 2020 تضاعفت تقريبًا إيجارات العقود الجديدة في برلين. غضب المستأجرون، وفي فبراير 2020 فعلت المدينة شيئًا لم تفعله ولاية ألمانية من قبل: جمّدت الإيجارات. فلنحو مليون ونصف مليون شقة بُنيت قبل 2014، جُمّدت الإيجارات عند مستواها في يونيو 2019 لخمس سنوات. وكان على العقود الجديدة أن تلتزم بجدول للحد الأقصى للإيجار، ومنذ نوفمبر 2020 كان لا بد من خفض الإيجارات التي تتجاوز ذلك الجدول بأكثر من 20%.</p><p>دفع كثير من المستأجرين أقل على الفور. لكن دراسات لمعاهد اقتصادية ألمانية وجدت سريعًا أن عدد الشقق المعروضة للإيجار في برلين انخفض بحدة مقارنة بالمدن الكبرى الأخرى، بينما ارتفعت أسرع إيجارات الشقق الخارجة عن السقف، مثل المباني الجديدة. باع بعض الملاك شققهم لمن سيسكنونها بأنفسهم، وأبقاها آخرون ببساطة خارج السوق. وفي أبريل 2021 ألغت المحكمة الدستورية الاتحادية في ألمانيا القانون، لأن قانون الإيجار من اختصاص الحكومة الاتحادية لا الولايات، فاضطر كثير من المستأجرين إلى رد الفرق.</p>`,
        )),
        html(L(
          `<h3>A price ceiling: a maximum by law</h3><p>A price ceiling forbids selling above a set price. Like a floor, it matters only if it binds: a ceiling <strong>below</strong> the equilibrium price. In the tomato market, a ceiling of $6 means buyers want 800 crates a day, but growers offer only 400.</p>`,
          `<h3>سقف السعر: حد أقصى بالقانون</h3><p>سقف السعر يمنع البيع بأكثر من سعر محدد. ومثل الحد الأدنى، لا يكون له أثر إلا إذا كان ملزمًا: أي سقف <strong>تحت</strong> سعر التوازن. في سوق الطماطم، سقف قدره 6 دولارات يعني أن المشترين يريدون 800 صندوق يوميًا، لكن المزارعين لا يعرضون إلا 400.</p>`,
        )),
        diagram({
          fig: L('Illustration', 'توضيح'),
          title: L('A price ceiling creates a shortage', 'سقف السعر يخلق نقصًا'),
          src: '/diagrams/fe-price-ceiling.svg',
          alt: L(
            'Demand and supply cross at a price of 8 and 600 crates. A dashed line at a price of 6 meets supply at 400 crates and demand at 800 crates.',
            'الطلب والعرض يتقاطعان عند سعر 8 و600 صندوق. وخط متقطع عند سعر 6 يلتقي بالعرض عند 400 صندوق وبالطلب عند 800 صندوق.',
          ),
          caption: L('Dashed line: the ceiling of 6. Sellers offer 400 crates (blue point) and buyers want 800 (dark point); the gap, 400 crates a day, is the shortage. Open circle: the market without the ceiling. Illustrative numbers.', 'الخط المتقطع: السقف عند 6. يعرض البائعون 400 صندوق (النقطة الزرقاء) ويريد المشترون 800 (النقطة الداكنة)، والفرق، 400 صندوق يوميًا، هو النقص. الدائرة الفارغة: السوق بلا سقف. أرقام توضيحية.'),
        }),
        html(L(
          `<p>The <strong>shortage</strong> is 400 crates a day. Only 400 crates are sold, at most, so fewer buyers are served than before, at a lower price. And something must decide which 400 of the 800 hopeful buyers get them. If the price can’t do it, other mechanisms from Unit 1 take over:</p><ul><li><strong>Queues and searching.</strong> In Berlin, viewings for a single flat drew crowds of applicants.</li><li><strong>Connections and favoritism.</strong> The landlord picks the friend of a friend, or the applicant who “looks reliable”.</li><li><strong>Side payments.</strong> Money changes hands outside the contract. Read the demand curve up: buyers of the 400th crate would pay up to $10, well above the old price of $8, so a black market has room.</li><li><strong>Falling quality.</strong> A landlord who can’t raise the rent may spend less on repairs.</li><li><strong>Less supply over time.</strong> Sellers move to uses the cap does not cover, such as selling flats rather than renting them.</li></ul>`,
          `<p><strong>النقص</strong> 400 صندوق يوميًا. ولا يُباع إلا 400 صندوق على الأكثر، فيُخدَم مشترون أقل من قبل، بسعر أقل. ولا بد أن يقرر شيء ما أي 400 من المشترين الـ 800 الآملين يحصلون عليها. وإذا لم يستطع السعر ذلك، تحل محله آليات أخرى من الوحدة 1:</p><ul><li><strong>الطوابير والبحث.</strong> في برلين كانت معاينة شقة واحدة تجذب حشودًا من المتقدمين.</li><li><strong>العلاقات والمحاباة.</strong> يختار المالك صديق صديق، أو المتقدم الذي «يبدو موثوقًا».</li><li><strong>المدفوعات الجانبية.</strong> يتبادل الناس المال خارج العقد. اقرأ منحنى الطلب عموديًا: مشتري الصندوق رقم 400 مستعد لدفع ما يصل إلى 10 دولارات، أي أكثر بكثير من السعر القديم، 8، فللسوق السوداء مكان.</li><li><strong>تراجع الجودة.</strong> المالك الذي لا يستطيع رفع الإيجار قد ينفق أقل على الإصلاحات.</li><li><strong>عرض أقل مع الوقت.</strong> ينتقل البائعون إلى استخدامات لا يشملها السقف، مثل بيع الشقق بدل تأجيرها.</li></ul>`,
        )),
        exercise('fgov-q004'),
        html(L(
          `<h3>Ceilings in emergencies</h3><p>Ride-hailing apps raise prices when demand jumps, on a stormy evening or at midnight on New Year’s Eve. The higher price rations the rides there are, and pulls more drivers onto the road. In 2014 Uber agreed with New York’s attorney general to cap these surge prices during emergencies. A cap may feel fairer in a crisis, and many people think it is. The trade-off is that the shortage does not disappear: it shows up as longer waits, and as riders who get no car at all.</p>`,
          `<h3>السقوف في حالات الطوارئ</h3><p>ترفع تطبيقات النقل أسعارها حين يقفز الطلب، في مساء عاصف أو عند منتصف ليلة رأس السنة. السعر الأعلى يوزع الرحلات المتاحة، ويجذب سائقين أكثر إلى الطريق. وفي 2014 اتفقت Uber مع المدعي العام لولاية نيويورك على سقف لهذه الأسعار المرتفعة في حالات الطوارئ. قد يبدو السقف أعدل في الأزمة، ويرى كثيرون ذلك فعلًا. لكن المقابل أن النقص لا يختفي: يظهر في صورة انتظار أطول، وركاب لا يجدون سيارة على الإطلاق.</p>`,
        )),
        exercise('fgov-q005'),
        html(L(
          `<h3>A ceiling that works, at a price: Egypt’s bread</h3><p>Egypt fixes the price of its subsidized flat bread, <em>baladi</em> bread, by law. From the late 1980s it was 5 piastres a loaf, a twentieth of a pound; in June 2024 it was raised to 20 piastres, still far below what the bread costs to make. Tens of millions of Egyptians buy it with ration cards, five loaves a day each.</p><p>This ceiling does not empty the shelves the way Berlin’s cap emptied the listings, because it comes with two other tools. The government pays bakeries the gap between their cost and the fixed price, so baking stays worth their while: a <strong>subsidy</strong>. And a rule, the ration card, decides who may buy and how much. When the money or the flour ran short, as in 2008, long queues came back at once.</p><p>So a ceiling can protect buyers without a shortage, but only if someone pays the difference. The real choice is not “cheap or expensive bread” but who pays for the bread: buyers at the counter, or taxpayers through the budget.</p>`,
          `<h3>سقف يعمل، ولكن بثمن: خبز مصر</h3><p>تثبّت مصر بالقانون سعر خبزها المدعوم، الخبز البلدي. فمنذ أواخر الثمانينيات كان سعر الرغيف 5 قروش، أي جزءًا من عشرين من الجنيه، وفي يونيو 2024 رُفع إلى 20 قرشًا، وهو لا يزال أقل بكثير من تكلفة صنعه. وعشرات الملايين من المصريين يشترونه ببطاقات التموين، خمسة أرغفة يوميًا لكل فرد.</p><p>هذا السقف لا يُفرغ الرفوف كما أفرغ سقف برلين إعلانات الشقق، لأنه يأتي مع أداتين أخريين. تدفع الحكومة للمخابز الفرق بين تكلفتها والسعر الثابت، فيبقى الخبز مجديًا لها: هذا <strong>دعم</strong>. وتقرر قاعدة، هي بطاقة التموين، من يحق له الشراء وكم. وحين نقص المال أو الدقيق، كما في 2008، عادت الطوابير الطويلة فورًا.</p><p>إذن يستطيع السقف أن يحمي المشترين بلا نقص، لكن فقط إذا دفع أحد الفرق. فالاختيار الحقيقي ليس «خبزًا رخيصًا أم غاليًا»، بل من يدفع ثمن الخبز: المشترون عند المنضدة، أم دافعو الضرائب عبر الميزانية.</p>`,
        )),
        exercise('fgov-q006'),
        takeaways([
          L('A ceiling below the equilibrium creates a shortage: buyers want more, sellers offer less.', 'السقف تحت التوازن يخلق نقصًا: المشترون يريدون أكثر، والبائعون يعرضون أقل.'),
          L('When the price can’t ration, queues, connections, side payments and lower quality do.', 'حين لا يستطيع السعر التوزيع، تقوم بذلك الطوابير والعلاقات والمدفوعات الجانبية والجودة الأقل.'),
          L('Over time a cap can shrink supply, as Berlin’s rental listings showed.', 'مع الوقت قد يقلص السقف العرض، كما أظهرت إعلانات الإيجار في برلين.'),
          L('A ceiling plus a subsidy keeps supply going, but taxpayers pay the gap.', 'السقف مع الدعم يُبقي العرض مستمرًا، لكن دافعي الضرائب يدفعون الفرق.'),
        ]),
      ],
    }),
    section({
      id: 'taxes',
      lessons: ['taxes'],
      label: L('Lesson 3', 'الدرس 3'),
      nav: L('Excise taxes and who pays them', 'الضرائب الانتقائية ومن يدفعها'),
      title: L('Who really pays at the pump?', 'من يدفع فعلًا عند محطة الوقود؟'),
      standfirst: L('Germany’s summer fuel discount, what a tax on each unit does to a market, and why the law does not decide who pays.', 'خصم الوقود الصيفي في ألمانيا، وماذا تفعل ضريبة على كل وحدة بالسوق، ولماذا لا يقرر القانون من يدفع.'),
      blocks: [
        objectives([
          L('Excise taxes: a tax on each unit of a good', 'الضرائب الانتقائية: ضريبة على كل وحدة من سلعة'),
          L('What a tax does to the price buyers pay, the price sellers keep, and the quantity', 'ماذا تفعل الضريبة بالسعر الذي يدفعه المشترون، والسعر الذي يحتفظ به البائعون، والكمية'),
          L('Tax incidence: who really bears a tax', 'عبء الضريبة: من يتحمل الضريبة فعلًا'),
          L('Why the side that can’t walk away pays more', 'لماذا يدفع أكثر الطرفُ الذي لا يستطيع الابتعاد'),
        ]),
        html(L(
          `<h3>The story: the summer fuel discount</h3><p>In the spring of 2022, after Russia’s invasion of Ukraine, fuel in Germany passed €2 a litre. To help drivers, the government cut the energy tax on fuel to the lowest level EU rules allow, for three months, June to August: by about 30 cents a litre on petrol and about 14 cents on diesel. Critics warned that oil companies would simply keep the money, and the debate was loud all summer.</p><p>When economists studied the pump prices, they found that most of the cut had in fact reached drivers, though not all of it, and that many drivers still felt little relief, because other things moved the price at the same time. The question everyone was asking, “who gets a tax cut?”, is the same question as “who pays a tax?”, run backwards. This lesson answers it.</p>`,
          `<h3>القصة: خصم الوقود الصيفي</h3><p>في ربيع 2022، بعد الغزو الروسي لأوكرانيا، تجاوز سعر الوقود في ألمانيا 2 يورو لليتر. ولمساعدة السائقين خفّضت الحكومة ضريبة الطاقة على الوقود إلى أدنى مستوى تسمح به قواعد الاتحاد الأوروبي لثلاثة أشهر، من يونيو إلى أغسطس: بنحو 30 سنتًا لليتر من البنزين ونحو 14 سنتًا للديزل. وحذّر المنتقدون من أن شركات النفط ستحتفظ بالمال ببساطة، وظل النقاش صاخبًا طوال الصيف.</p><p>وحين درس الاقتصاديون أسعار المحطات، وجدوا أن معظم التخفيض وصل فعلًا إلى السائقين، وإن لم يصل كله، وأن كثيرًا من السائقين لم يشعروا مع ذلك بارتياح يُذكر، لأن عوامل أخرى حركت السعر في الوقت نفسه. والسؤال الذي كان الجميع يطرحونه، «من يستفيد من التخفيض الضريبي؟»، هو السؤال نفسه «من يدفع الضريبة؟» معكوسًا. وهذا الدرس يجيب عنه.</p>`,
        )),
        html(L(
          `<h3>Excise taxes</h3><p>An <strong>excise tax</strong> is a tax on a particular good, rather than on income or on everything sold. It can be an amount per unit, such as cents per litre of fuel, or a percentage of the price. Saudi Arabia and the UAE introduced excise taxes in 2017: 100% on tobacco and energy drinks, 50% on soft drinks. The aims were the ones from Lesson 1: raise money, and discourage something harmful.</p><p>Take the tomato market again, equilibrium $8 and 600 crates, and add a tax of $4 a crate that sellers must hand to the state. For every quantity, sellers now need $4 more from buyers to be as willing to sell as before, so the supply curve moves up by $4. The market finds a new equilibrium where buyers pay $10 and 400 crates are sold. Of each $10, $4 goes to the state and sellers keep $6.</p>`,
          `<h3>الضرائب الانتقائية</h3><p><strong>الضريبة الانتقائية</strong> ضريبة على سلعة بعينها، لا على الدخل ولا على كل ما يُباع. وقد تكون مبلغًا لكل وحدة، مثل سنتات لكل لتر وقود، أو نسبة من السعر. وقد طبّقت السعودية والإمارات ضرائب انتقائية في 2017: 100% على التبغ ومشروبات الطاقة، و50% على المشروبات الغازية. وكانت الأهداف هي ما رأيناه في الدرس 1: جمع المال، وتقليل شيء ضار.</p><p>خذ سوق الطماطم مرة أخرى، والتوازن عند 8 دولارات و600 صندوق، وأضف ضريبة قدرها 4 دولارات للصندوق يجب على البائعين تسليمها للدولة. عند كل كمية يحتاج البائعون الآن إلى 4 دولارات إضافية من المشترين ليكونوا مستعدين للبيع كما كانوا، فيرتفع منحنى العرض 4 دولارات. وتجد السوق توازنًا جديدًا يدفع فيه المشترون 10 دولارات وتُباع 400 صندوق. ومن كل 10 دولارات تذهب 4 إلى الدولة ويحتفظ البائعون بـ 6.</p>`,
        )),
        diagram({
          fig: L('Illustration', 'توضيح'),
          title: L('A tax drives a wedge between buyers and sellers', 'الضريبة تفصل بين ما يدفعه المشترون وما يحصل عليه البائعون'),
          src: '/diagrams/fe-tax.svg',
          alt: L(
            'Demand and supply cross at 8 and 600 crates. A dashed supply line 4 higher crosses demand at 10 and 400 crates. At 400 crates a thick bar runs from 6 up to 10.',
            'الطلب والعرض يتقاطعان عند 8 و600 صندوق. وخط عرض متقطع أعلى بـ 4 يقطع الطلب عند 10 و400 صندوق. وعند 400 صندوق يمتد شريط عريض من 6 إلى 10.',
          ),
          caption: L('Dashed line: supply with the tax, 4 higher. Buyers pay 10 (blue point), sellers keep 6 (light point); the bar between them is the tax of 4. Open circle: the market without the tax, 600 crates at 8. Illustrative numbers.', 'الخط المتقطع: العرض مع الضريبة، أعلى بـ 4. يدفع المشترون 10 (النقطة الزرقاء)، ويحتفظ البائعون بـ 6 (النقطة الفاتحة)، والشريط بينهما هو الضريبة، 4. الدائرة الفارغة: السوق بلا ضريبة، 600 صندوق عند 8. أرقام توضيحية.'),
        }),
        html(L(
          `<p>Three results come out of the picture:</p><ul><li><strong>Buyers pay more:</strong> $10 instead of $8.</li><li><strong>Sellers keep less:</strong> $6 instead of $8.</li><li><strong>Fewer crates are traded:</strong> 400 instead of 600. The state collects 400 × $4 = $1,600 a day, but the 200 crates that are no longer traded raise nothing for anyone. Economists call that lost value a <strong>deadweight loss</strong>.</li></ul>`,
          `<p>ومن الرسم تخرج ثلاث نتائج:</p><ul><li><strong>المشترون يدفعون أكثر:</strong> 10 دولارات بدل 8.</li><li><strong>البائعون يحتفظون بأقل:</strong> 6 دولارات بدل 8.</li><li><strong>تُتداول صناديق أقل:</strong> 400 بدل 600. تجمع الدولة 400 × 4 = 1,600 دولار يوميًا، أما الـ 200 صندوق التي لم تعد تُتداول فلا تجلب شيئًا لأحد. ويسمي الاقتصاديون هذه القيمة الضائعة <strong>الخسارة الصافية</strong>.</li></ul>`,
        )),
        exercise('fgov-q007'),
        html(L(
          `<h3>Tax incidence: the law does not decide who pays</h3><p><strong>Tax incidence</strong> is the question of who really bears a tax. In our example the law named the sellers, yet buyers bore half of it, through a higher price. Now charge the same $4 to the buyers instead. Every buyer is now willing to pay the sellers $4 less than before, so the demand curve moves down by $4. The new equilibrium: sellers receive $6, buyers pay $6 plus $4 of tax, $10 in total, and 400 crates are sold. The same result.</p><p>Here the tax split evenly because buyers and sellers respond equally strongly to the price. In general, <strong>the side that responds less bears more</strong>. Whoever has fewer alternatives, and so can’t walk away from the market, ends up paying most of the tax:</p><ul><li><strong>Fuel:</strong> in the short run most drivers can’t change their car, their job or their commute, so they keep buying. Fuel taxes fall mostly on drivers. That is also why, run backwards, most of Germany’s fuel tax cut reached them.</li><li><strong>Cigarettes:</strong> smokers are hooked, while tobacco companies sell around the world. Cigarette taxes fall mostly on smokers.</li><li><strong>A product with many substitutes:</strong> if buyers can easily switch, sellers have to absorb more of the tax, or lose their customers.</li></ul><p>The next lesson gives that “how strongly do they respond?” a number: elasticity.</p>`,
          `<h3>عبء الضريبة: القانون لا يقرر من يدفع</h3><p><strong>عبء الضريبة</strong> هو سؤال: من يتحمل الضريبة فعلًا؟ في مثالنا سمّى القانون البائعين، ومع ذلك تحمّل المشترون نصفها عبر سعر أعلى. والآن افرض الدولارات الأربعة نفسها على المشترين بدلًا منهم. يصبح كل مشترٍ مستعدًا لأن يدفع للبائعين 4 دولارات أقل من قبل، فينخفض منحنى الطلب 4 دولارات. والتوازن الجديد: يحصل البائعون على 6 دولارات، ويدفع المشترون 6 دولارات و4 دولارات ضريبة، 10 دولارات في المجموع، وتُباع 400 صندوق. النتيجة نفسها.</p><p>انقسمت الضريبة هنا بالتساوي لأن المشترين والبائعين يستجيبون للسعر بالقوة نفسها. وبشكل عام، <strong>الطرف الأقل استجابة يتحمل أكثر</strong>. من لديه بدائل أقل، فلا يستطيع الابتعاد عن السوق، ينتهي به الأمر إلى دفع معظم الضريبة:</p><ul><li><strong>الوقود:</strong> على المدى القصير لا يستطيع معظم السائقين تغيير سياراتهم أو أعمالهم أو طريقهم إلى العمل، فيستمرون في الشراء. فتقع ضرائب الوقود في معظمها على السائقين. ولهذا أيضًا، بالعكس، وصل معظم خصم الوقود الألماني إليهم.</li><li><strong>السجائر:</strong> المدخنون مدمنون، وشركات التبغ تبيع في أنحاء العالم. فتقع ضرائب السجائر في معظمها على المدخنين.</li><li><strong>منتج له بدائل كثيرة:</strong> إذا استطاع المشترون التحول بسهولة، فعلى البائعين أن يمتصوا جزءًا أكبر من الضريبة، أو يخسروا عملاءهم.</li></ul><p>والدرس التالي يعطي سؤال «بأي قوة يستجيبون؟» رقمًا: المرونة.</p>`,
        )),
        exercise('fgov-q008'),
        exercise('fgov-q009'),
        takeaways([
          L('An excise tax is a tax on one good, per unit or as a percentage.', 'الضريبة الانتقائية ضريبة على سلعة واحدة، لكل وحدة أو كنسبة من السعر.'),
          L('A tax raises the price buyers pay, lowers the price sellers keep, and cuts the quantity traded.', 'الضريبة ترفع السعر الذي يدفعه المشترون، وتخفض ما يحتفظ به البائعون، وتقلل الكمية المتداولة.'),
          L('Who the law charges does not decide who pays: the result is the same either way.', 'من يفرض عليه القانون الضريبة لا يقرر من يدفع: النتيجة واحدة في الحالتين.'),
          L('The side that responds less to the price, with fewer alternatives, bears more of the tax.', 'الطرف الأقل استجابة للسعر، صاحب البدائل الأقل، يتحمل جزءًا أكبر من الضريبة.'),
        ]),
      ],
    }),
    section({
      id: 'elasticity',
      lessons: ['elasticity'],
      label: L('Lesson 4', 'الدرس 4'),
      nav: L('Elasticity', 'المرونة'),
      title: L('Higher tuition, more applications?', 'رسوم أعلى، وطلبات أكثر؟'),
      standfirst: L('Why prices and quantities can rise together, the number that measures how buyers respond, and why it changes along a straight line.', 'لماذا قد يرتفع السعر والكمية معًا، والرقم الذي يقيس استجابة المشترين، ولماذا يتغير على امتداد خط مستقيم.'),
      blocks: [
        objectives([
          L('Why price and quantity can rise together without breaking the law of demand', 'لماذا قد يرتفع السعر والكمية معًا دون أن يُنقض قانون الطلب'),
          L('Price elasticity of demand, and how to calculate it', 'مرونة الطلب السعرية، وكيف تحسبها'),
          L('What makes demand elastic or inelastic, and what it means for revenue', 'ما الذي يجعل الطلب مرنًا أو قليل المرونة، وماذا يعني ذلك للإيراد'),
          L('Why elasticity changes along a straight demand line', 'لماذا تتغير المرونة على امتداد خط طلب مستقيم'),
        ]),
        html(L(
          `<h3>The story: dearer, and more popular</h3><p>For decades, tuition at American universities has risen faster than prices in general. By the logic of Unit 1, fewer students should have applied. Instead applications kept climbing, and at many of the most selective universities they grew fastest of all. Does education break the law of demand?</p><p>No. The two numbers we see each year are points on <strong>different</strong> demand curves. Over those decades more young people finished school, the pay gap between graduates and non-graduates widened, applying online made it easy to apply to more places, and for some families a high price even read as a sign of quality. All of that shifted demand to the right, faster than the price rose. Along any one demand curve, a higher price still means fewer applicants. The lesson for anyone reading business news: two dots on a timeline are not a demand curve.</p>`,
          `<h3>القصة: أغلى، وأكثر إقبالًا</h3><p>منذ عقود ترتفع الرسوم الجامعية في أمريكا أسرع من الأسعار عمومًا. وبمنطق الوحدة 1 كان يجب أن يتقدم طلاب أقل. لكن الطلبات استمرت في الصعود، وفي كثير من أكثر الجامعات انتقائية نمت أسرع من غيرها. فهل يكسر التعليم قانون الطلب؟</p><p>لا. فالرقمان اللذان نراهما كل عام نقطتان على منحنيي طلب <strong>مختلفين</strong>. خلال تلك العقود أنهى عدد أكبر من الشباب المدرسة، واتسعت فجوة الأجور بين الخريجين وغيرهم، وجعل التقديم الإلكتروني التقدم لأماكن أكثر سهلًا، وصار السعر المرتفع عند بعض الأسر علامة على الجودة. كل ذلك نقل الطلب إلى اليمين أسرع من ارتفاع السعر. أما على أي منحنى طلب واحد، فالسعر الأعلى لا يزال يعني متقدمين أقل. والدرس لكل من يقرأ أخبار الأعمال: نقطتان على خط زمني ليستا منحنى طلب.</p>`,
        )),
        exercise('fgov-q012'),
        html(L(
          `<h3>Elasticity: how strongly buyers respond</h3><p>The law of demand says buyers respond to price; it does not say how much. The <strong>price elasticity of demand</strong> puts a number on it: the percentage change in the quantity demanded divided by the percentage change in the price. Since one rises when the other falls, economists usually drop the minus sign.</p>`,
          `<h3>المرونة: بأي قوة يستجيب المشترون</h3><p>قانون الطلب يقول إن المشترين يستجيبون للسعر، لكنه لا يقول بأي قدر. و<strong>مرونة الطلب السعرية</strong> تعطي ذلك رقمًا: نسبة التغير في الكمية المطلوبة مقسومة على نسبة التغير في السعر. ولأن إحداهما ترتفع حين تنخفض الأخرى، يُسقط الاقتصاديون عادة إشارة السالب.</p>`,
        )),
        formula('E = %ΔQ ÷ %ΔP', L('A café raises the price of coffee by 10% and sells 20% fewer cups: E = 20% ÷ 10% = 2. If salt rises by 10% and sales fall by 1%: E = 0.1.', 'مقهى يرفع سعر القهوة 10% فيبيع أكوابًا أقل بنسبة 20%: E = 20% ÷ 10% = 2. وإذا ارتفع سعر الملح 10% وانخفضت مبيعاته 1%: E = 0.1.')),
        html(L(
          `<ul><li><strong>Elastic</strong> demand (E above 1): the quantity moves by more, in percent, than the price.</li><li><strong>Inelastic</strong> demand (E below 1): the quantity moves by less than the price.</li><li><strong>Unit elastic</strong> demand (E = 1): they move by the same percentage.</li></ul><p>What makes demand elastic? Mostly <strong>alternatives</strong>. Demand is more elastic when there are close substitutes (one brand of coffee rather than coffee in general), and when the good is a luxury rather than a necessity. It is also more elastic when the good takes a big share of the budget, and when buyers have time to adjust: in a week drivers can’t change their car, but in five years they can.</p><p>Elasticity tells a seller what a price change does to <strong>revenue</strong>, price times quantity. If demand is elastic, raising the price loses so many sales that revenue falls. If demand is inelastic, raising the price brings in more revenue. Netflix in 2011 met an elastic response, because a household could replace DVDs by post with many alternatives; a decade later, with far fewer ways to replace it, its price rises met an inelastic one. And it is why governments tax fuel and tobacco: inelastic demand means the tax raises a lot of money and cuts sales only a little. When the aim is to cut consumption, as with sugary drinks, a stronger response is exactly what the tax is for.</p>`,
          `<ul><li><strong>الطلب المرن</strong> (E أكبر من 1): تتحرك الكمية بنسبة أكبر من نسبة تحرك السعر.</li><li><strong>الطلب قليل المرونة</strong> (E أقل من 1): تتحرك الكمية بنسبة أقل من السعر.</li><li><strong>الطلب أحادي المرونة</strong> (E = 1): يتحركان بالنسبة نفسها.</li></ul><p>ما الذي يجعل الطلب مرنًا؟ <strong>البدائل</strong> في الأساس. يكون الطلب أكثر مرونة حين توجد سلع بديلة قريبة (علامة واحدة من القهوة لا القهوة عمومًا)، وحين تكون السلعة كمالية لا ضرورية. ويكون أكثر مرونة أيضًا حين تأخذ السلعة حصة كبيرة من الميزانية، وحين يكون لدى المشترين وقت للتكيف: في أسبوع لا يستطيع السائقون تغيير سياراتهم، أما في خمس سنوات فيستطيعون.</p><p>والمرونة تقول للبائع ماذا يفعل تغير السعر بـ<strong>الإيراد</strong>، أي السعر مضروبًا في الكمية. إذا كان الطلب مرنًا، فرفع السعر يخسر مبيعات كثيرة إلى درجة أن الإيراد ينخفض. وإذا كان قليل المرونة، فرفع السعر يجلب إيرادًا أكبر. وقد واجهت Netflix في 2011 استجابة مرنة، لأن البيت كان يستطيع استبدال الأقراص بالبريد ببدائل كثيرة، وبعد عقد، ومع طرق أقل بكثير لاستبدالها، واجهت زياداتها استجابة قليلة المرونة. ولهذا أيضًا تفرض الحكومات الضرائب على الوقود والتبغ: الطلب قليل المرونة يعني أن الضريبة تجمع مالًا كثيرًا ولا تقلل المبيعات إلا قليلًا. وحين يكون الهدف تقليل الاستهلاك، كما في المشروبات المحلاة، فالاستجابة الأقوى هي بالضبط ما تُفرض الضريبة من أجله.</p>`,
        )),
        exercise('fgov-q010'),
        html(L(
          `<h3>Elasticity along a straight demand line</h3><p>A common mistake is to think that a straight demand line has one elasticity. It has one <strong>slope</strong>, but its elasticity changes all along it, because a step of the same size is a large percentage at one end and a small one at the other. Take the tomato demand line, where each $1 off the price adds 100 crates a day:</p>`,
          `<h3>المرونة على امتداد خط طلب مستقيم</h3><p>من الأخطاء الشائعة الظن أن لخط الطلب المستقيم مرونة واحدة. له <strong>ميل</strong> واحد، لكن مرونته تتغير على امتداده كله، لأن الخطوة نفسها تكون نسبة كبيرة في أحد طرفيه وصغيرة في الطرف الآخر. خذ خط الطلب على الطماطم، حيث كل دولار يُخصم من السعر يضيف 100 صندوق يوميًا:</p>`,
        )),
        table(
          [L('Price ($)', 'السعر (دولار)'), L('Crates a day', 'الصناديق يوميًا'), L('$1 is…', 'الدولار الواحد يساوي…'), L('100 crates is…', 'الـ 100 صندوق تساوي…'), L('Elasticity', 'المرونة'), L('Revenue ($)', 'الإيراد (دولار)')],
          [
            [L('10', '10'), L('400', '400'), L('10% of the price', '10% من السعر'), L('25% of the quantity', '25% من الكمية'), L('2.5: elastic', '2.5: مرن'), L('4,000', '4,000')],
            [L('7', '7'), L('700', '700'), L('14% of the price', '14% من السعر'), L('14% of the quantity', '14% من الكمية'), L('1: unit elastic', '1: أحادي المرونة'), L('4,900', '4,900')],
            [L('4', '4'), L('1,000', '1,000'), L('25% of the price', '25% من السعر'), L('10% of the quantity', '10% من الكمية'), L('0.4: inelastic', '0.4: قليل المرونة'), L('4,000', '4,000')],
          ],
        ),
        diagram({
          fig: L('Illustration', 'توضيح'),
          title: L('One line, many elasticities', 'خط واحد، ومرونات كثيرة'),
          src: '/diagrams/fe-elasticity.svg',
          alt: L(
            'A straight falling demand line with three points: price 10 and 400 crates marked 2.5, price 7 and 700 crates marked 1, price 4 and 1,000 crates marked 0.4.',
            'خط طلب مستقيم نازل عليه ثلاث نقاط: سعر 10 و400 صندوق وبجانبها 2.5، وسعر 7 و700 صندوق وبجانبها 1، وسعر 4 و1,000 صندوق وبجانبها 0.4.',
          ),
          caption: L('Blue numbers: the elasticity at each point. Above the midpoint (7 and 700) demand is elastic; below it, inelastic. Revenue is largest at the midpoint. Illustrative numbers.', 'الأرقام الزرقاء: المرونة عند كل نقطة. فوق نقطة المنتصف (7 و700) الطلب مرن، وتحتها قليل المرونة. والإيراد في أكبر حالاته عند نقطة المنتصف. أرقام توضيحية.'),
        }),
        html(L(
          `<p>On the upper half of the line, demand is elastic, and cutting the price raises revenue. On the lower half, demand is inelastic, and raising the price raises revenue. At the midpoint, $7 and 700 crates, elasticity is exactly 1 and revenue reaches its peak, $4,900. So “should we raise the price?” has no answer until you know where on the curve you are. (Whether a higher revenue also means a higher profit is a question about costs, and that is where Unit 3 begins.)</p>`,
          `<p>في النصف الأعلى من الخط يكون الطلب مرنًا، وخفض السعر يرفع الإيراد. وفي النصف الأسفل يكون قليل المرونة، ورفع السعر يرفع الإيراد. وعند نقطة المنتصف، 7 دولارات و700 صندوق، تساوي المرونة 1 تمامًا ويبلغ الإيراد ذروته، 4,900 دولار. إذن لا جواب لسؤال «هل نرفع السعر؟» حتى تعرف أين أنت على المنحنى. (أما هل يعني الإيراد الأعلى ربحًا أعلى، فذلك سؤال عن التكاليف، ومن هنا تبدأ الوحدة 3.)</p>`,
        )),
        exercise('fgov-q011'),
        takeaways([
          L('Price and quantity rising together means demand shifted; it does not break the law of demand.', 'ارتفاع السعر والكمية معًا يعني أن الطلب انتقل، ولا ينقض قانون الطلب.'),
          L('Elasticity = % change in quantity ÷ % change in price; above 1 elastic, below 1 inelastic.', 'المرونة = نسبة تغير الكمية ÷ نسبة تغير السعر؛ فوق 1 مرن، وتحت 1 قليل المرونة.'),
          L('Substitutes, luxury, budget share and time make demand more elastic.', 'البدائل والكماليات وحصة الميزانية والوقت تجعل الطلب أكثر مرونة.'),
          L('Elastic: a price rise cuts revenue. Inelastic: it raises revenue. On a straight line, elasticity falls as you move down.', 'المرن: رفع السعر يخفض الإيراد. قليل المرونة: يرفعه. وعلى الخط المستقيم تنخفض المرونة كلما نزلت.'),
        ]),
      ],
    }),
  ],
  questions,
}
