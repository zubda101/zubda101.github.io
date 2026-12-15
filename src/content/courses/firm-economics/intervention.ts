// Firm Level Economics, Unit 2: government intervention: price floors, price ceilings, excise taxes and their
// incidence, and elasticity. It follows the outline and the examples of the course's lectures (module 2), written anew.
// The floor, the ceiling and the elasticity line use Unit 1's illustrative market, 5-kilo boxes of tomatoes priced in
// dollars (demand 1,400 − 100P, supply 100P − 200: $8 a box, 600 boxes a day); the tax picture
// is a small city's gasoline (thousands of gallons a day): demand P = 6 − 0.03Q, supply P = 2 + 0.01Q, so a $1 tax
// moves $3 to $3.75 for buyers and $2.75 for sellers; the same tax on a box of tomatoes splits half and half ($8.50, $7.50).
import type { Module } from '../../types'
import { L, box, cover, diagram, exercise, formula, html, mcq, objectives, section, table, takeaways } from '../../helpers'

const W = 'intervention'
const P = 'fgov'

const questions = [
  mcq(P, W, 1, 'subsidy',
    L('A government pays 25% of the price of every solar panel a household buys. In this unit’s terms, that is…', 'تدفع حكومة 25% من سعر كل لوح شمسي تشتريه أسرة. بلغة هذه الوحدة، هذا…'),
    [L('A subsidy, which works like a negative tax', 'دعم، ويعمل مثل ضريبة سالبة'), L('A price floor', 'سعر أدنى'), L('A price ceiling', 'سعر أقصى')], 0,
    L('The government does not fix the price by law; it changes what buyers pay by adding money instead of taking it. A subsidy is a tax with the sign turned around.', 'الحكومة لا تحدد السعر بالقانون، بل تغير ما يدفعه المشترون بإضافة مال بدل أخذه. الدعم ضريبة معكوسة الإشارة.')),
  mcq(P, W, 2, 'floor-cost',
    L('A floor of $10 a box holds the tomato market in the picture: buyers take 400 boxes a day and growers bring 800. If the government buys the rest, what does it spend each day?', 'سعر أدنى قدره 10 دولارات للصندوق يحكم سوق الطماطم في الرسم: يأخذ المشترون 400 صندوق يوميًا ويجلب المزارعون 800. إذا اشترت الحكومة الباقي، فكم تنفق كل يوم؟'),
    [L('$4,000: the floor times the 400 boxes left over', '4,000 دولار: السعر الأدنى مضروبًا في الـ 400 صندوق المتبقية'), L('$8,000: the floor times everything sold', '8,000 دولار: السعر الأدنى مضروبًا في كل ما بيع'), L('$800: the 400 boxes left over times the gap of $2', '800 دولار: الـ 400 صندوق المتبقية مضروبة في الفرق، دولارين')], 0,
    L('The government pays the full floor price for each box nobody else buys: $10 × (800 − 400) = $4,000 a day. On the graph it is the rectangle under the floor, between the two quantities.', 'تدفع الحكومة السعر الأدنى كاملًا عن كل صندوق لا يشتريه أحد غيرها: 10 دولارات × (800 − 400) = 4,000 دولار يوميًا. وعلى الرسم هي المستطيل تحت السعر الأدنى، بين الكميتين.')),
  mcq(P, W, 3, 'floor-below',
    L('Tomatoes sell for $8 a box. The government sets a price floor of $6 a box. What happens?', 'يُباع صندوق الطماطم بـ8 دولارات. تضع الحكومة سعرًا أدنى قدره 6 دولارات للصندوق. ماذا يحدث؟'),
    [L('Nothing: the floor does not bind', 'لا شيء: السعر الأدنى غير مُلزم'), L('A surplus appears', 'يظهر فائض'), L('The price falls to $6', 'ينخفض السعر إلى 6 دولارات')], 0,
    L('A floor forbids prices below it. The market price of $8 is already above $6, so the law rules out nothing that was happening. A floor bites only when it is set above equilibrium.', 'السعر الأدنى يمنع ما تحته من أسعار. وسعر السوق، 8 دولارات، أعلى أصلًا من 6 دولارات، فلا يمنع القانون شيئًا كان يحدث. السعر الأدنى لا يؤثر إلا إذا وُضع فوق التوازن.')),
  mcq(P, W, 4, 'ceiling-shortage',
    L('A ceiling of $6 a box is set in the tomato market in the picture, where the market price is $8. What follows?', 'وُضع سعر أقصى قدره 6 دولارات للصندوق في سوق الطماطم التي في الرسم، حيث سعر السوق 8 دولارات. ماذا يتبع ذلك؟'),
    [L('Buyers want 800 boxes, growers offer 400: a shortage of 400', 'يريد المشترون 800 صندوق ويعرض المزارعون 400: نقص قدره 400'), L('A surplus of 400 boxes', 'فائض قدره 400 صندوق'), L('Nothing, because $6 is below $8', 'لا شيء، لأن 6 دولارات أقل من 8')], 0,
    L('A ceiling below equilibrium binds. At $6, buyers want more boxes and growers send fewer, so 400 boxes a day that buyers would gladly pay $6 for never arrive.', 'السعر الأقصى تحت التوازن مُلزم. عند 6 دولارات يريد المشترون صناديق أكثر ويرسل المزارعون أقل، فلا تصل 400 صندوق يوميًا كان المشترون سيدفعون فيها 6 دولارات عن طيب خاطر.')),
  mcq(P, W, 5, 'upkeep',
    L('A landlord’s rent is capped well below the market rate. What is she most likely to do over time?', 'إيجار مالكة عقار محدد بسقف أقل بكثير من سعر السوق. ما الذي يُرجح أن تفعله مع الوقت؟'),
    [L('Spend less on upkeep, or take the flat off the rental market', 'تنفق أقل على الصيانة، أو تسحب الشقة من سوق الإيجار'), L('Spend more on upkeep to attract tenants', 'تنفق أكثر على الصيانة لجذب المستأجرين'), L('Raise the rent anyway', 'ترفع الإيجار رغم ذلك')], 0,
    L('She cannot raise the rent and has a queue of tenants, so better upkeep earns her nothing. Cutting costs, or using the flat some other way, is what still pays. Quality falls and supply shrinks.', 'لا تستطيع رفع الإيجار ولديها طابور من المستأجرين، فالصيانة الأفضل لا تكسبها شيئًا. خفض التكاليف، أو استخدام الشقة بطريقة أخرى، هو ما يبقى مجديًا. فتنخفض الجودة ويتقلص العرض.')),
  mcq(P, W, 6, 'who-gets-it',
    L('A rent-controlled flat comes free and hundreds of people apply. Who is likely to get it?', 'تفرغ شقة خاضعة لتحديد الإيجار ويتقدم لها المئات. من يُرجح أن يحصل عليها؟'),
    [L('Whoever the owner thinks is the safest tenant, often not the poorest', 'من يراه المالك أضمن مستأجر، وكثيرًا ما لا يكون الأفقر'), L('The family with the lowest income', 'الأسرة ذات الدخل الأدنى'), L('Whoever offers the highest rent', 'من يعرض أعلى إيجار')], 0,
    L('The price cannot ration the flat, and higher offers are not allowed. The owner’s choice and the queue decide instead, and owners tend to pick tenants with steady, high incomes.', 'السعر لا يستطيع توزيع الشقة، والعروض الأعلى ممنوعة. فيقرر بدلًا منه اختيار المالك والطابور، ويميل الملاك إلى اختيار مستأجرين بدخول ثابتة ومرتفعة.')),
  mcq(P, W, 7, 'tax-split',
    L('Gasoline sells at $3.00 a gallon. A new $1 tax is collected from stations, and the pump price settles at $3.75. How much does a station keep per gallon?', 'يُباع البنزين بـ 3.00 دولارات للغالون. تُجبى ضريبة جديدة قدرها دولار واحد من المحطات، فيستقر السعر عند 3.75 دولارات. كم تحتفظ المحطة به عن كل غالون؟'),
    [L('$2.75', '2.75 دولار'), L('$3.00', '3.00 دولارات'), L('$3.75', '3.75 دولارات')], 0,
    L('The station collects $3.75 and sends $1 to the government, so it keeps $2.75. Buyers pay 75 cents more than before, and sellers get 25 cents less. Together that is the $1 tax.', 'تحصّل المحطة 3.75 دولارات وترسل دولارًا إلى الحكومة، فتحتفظ بـ 2.75 دولار. يدفع المشترون 75 سنتًا أكثر من قبل، ويحصل البائعون على 25 سنتًا أقل. ومجموعهما هو ضريبة الدولار.')),
  mcq(P, W, 8, 'steep-demand',
    L('Demand for a good is very steep: buyers barely cut back when its price rises. Who bears most of a new per-unit tax on it?', 'الطلب على سلعة حاد الانحدار جدًا: لا يقلل المشترون إلا قليلًا حين يرتفع سعرها. من يتحمل معظم ضريبة جديدة على كل وحدة منها؟'),
    [L('Buyers: the price they pay rises by nearly the whole tax', 'المشترون: السعر الذي يدفعونه يرتفع بما يقارب الضريبة كلها'), L('Sellers: they have to absorb it', 'البائعون: عليهم أن يتحملوها'), L('It is always split half and half', 'تُقسم دائمًا مناصفة')], 0,
    L('Buyers who keep buying almost the same amount cannot dodge the tax by buying less, so the price can rise almost the full amount. That is the gasoline case: about 97 cents of a $1 tax.', 'المشترون الذين يواصلون شراء الكمية نفسها تقريبًا لا يستطيعون التهرب من الضريبة بالشراء أقل، فيستطيع السعر أن يرتفع بما يقارب الضريبة كلها. وهذه حالة البنزين: نحو 97 سنتًا من ضريبة الدولار.')),
  mcq(P, W, 9, 'who-writes-check',
    L('Instead of collecting the $1 gas tax from stations, the law makes drivers pay it at the pump. What changes?', 'بدل جباية ضريبة الدولار على البنزين من المحطات، يجعل القانون السائقين يدفعونها عند المضخة. ما الذي يتغير؟'),
    [L('Nothing that matters: buyers and sellers end up with the same prices', 'لا شيء مهم: ينتهي المشترون والبائعون إلى الأسعار نفسها'), L('Drivers now pay the whole tax', 'صار السائقون يدفعون الضريبة كلها'), L('Stations now pay nothing', 'صارت المحطات لا تدفع شيئًا')], 0,
    L('Who writes the check to the government does not decide who bears the tax. The two curves do. Either way, the gap between what buyers pay and sellers keep is $1, and it splits the same way.', 'من يكتب الشيك للحكومة لا يقرر من يتحمل الضريبة، بل يقرر ذلك المنحنيان. وفي الحالتين تكون الفجوة بين ما يدفعه المشترون وما يحتفظ به البائعون دولارًا واحدًا، وتُقسم بالطريقة نفسها.')),
  mcq(P, W, 10, 'tuition',
    L('A university raised tuition by 70% over ten years, and applications still went up. Does this break the law of demand?', 'رفعت جامعة رسومها الدراسية بنسبة 70% خلال عشر سنوات، ومع ذلك ارتفعت طلبات الالتحاق. هل يخالف هذا قانون الطلب؟'),
    [L('No: demand shifted right while the price rose', 'لا: انتقل الطلب إلى اليمين بينما ارتفع السعر'), L('Yes: higher prices attracted more buyers', 'نعم: الأسعار الأعلى جذبت مشترين أكثر'), L('Yes: education has no demand curve', 'نعم: التعليم ليس له منحنى طلب')], 0,
    L('The law of demand compares prices on one curve, everything else the same. Over ten years much else changed: more students and a higher value of a degree pushed the whole curve right.', 'قانون الطلب يقارن الأسعار على منحنى واحد مع بقاء كل شيء آخر على حاله. وخلال عشر سنوات تغير الكثير: طلاب أكثر وقيمة أعلى للشهادة دفعا المنحنى كله إلى اليمين.')),
  mcq(P, W, 11, 'classify',
    L('A cinema raises its ticket price by 20% and sells 30% fewer tickets. Demand for its tickets is…', 'ترفع دار سينما سعر تذكرتها بنسبة 20% فتبيع تذاكر أقل بنسبة 30%. الطلب على تذاكرها…'),
    [L('Elastic: |E| = 1.5', 'مرن: |E| = 1.5'), L('Inelastic: |E| = 0.67', 'غير مرن: |E| = 0.67'), L('Unit elastic', 'أحادي المرونة')], 0,
    L('E = −30% ÷ 20% = −1.5. The absolute value, 1.5, is above 1: buyers respond more than in proportion to the price, so demand is elastic.', 'E = −30% ÷ 20% = −1.5. والقيمة المطلقة 1.5 أكبر من 1: يستجيب المشترون أكثر من نسبة تغير السعر، فالطلب مرن.')),
  mcq(P, W, 13, 'compute',
    L('A gym raises its monthly fee from $40 to $50, and its members fall from 500 to 450. What is the absolute value of the price elasticity of demand?', 'ترفع صالة رياضية اشتراكها الشهري من 40 دولارًا إلى 50 دولارًا، فينخفض عدد أعضائها من 500 إلى 450. ما القيمة المطلقة لمرونة الطلب السعرية؟'),
    [L('0.4', '0.4'), L('2.5', '2.5'), L('5', '5')], 0,
    L('The fee rises $10 on $40: +25%. Members fall 50 on 500: −10%. E = −10% ÷ 25% = −0.4, so |E| = 0.4. 2.5 divides the other way round; 5 divides the raw changes, 50 members by $10, which has units and is not an elasticity.', 'ترتفع الرسوم 10 دولارات من 40: أي +25%. وينخفض الأعضاء 50 من 500: أي −10%. E = −10% ÷ 25% = −0.4، فتكون |E| = 0.4. أما 2.5 فتأتي من القسمة بالعكس، و5 من قسمة التغيرين نفسيهما، 50 عضوًا على 10 دولارات، وهو رقم له وحدات وليس مرونة.')),
  mcq(P, W, 14, 'tax-revenue',
    L('A city taxes bottled water at $0.20 a bottle. Sales fall from 500,000 bottles a week to 450,000. How much does the tax raise each week?', 'تفرض مدينة ضريبة على المياه المعبأة قدرها 0.20 دولار للزجاجة، فتنخفض المبيعات من 500,000 زجاجة أسبوعيًا إلى 450,000. كم تجمع الضريبة كل أسبوع؟'),
    [L('$90,000', '90,000 دولار'), L('$100,000', '100,000 دولار'), L('$10,000', '10,000 دولار')], 0,
    L('Revenue is the tax times the bottles still sold: $0.20 × 450,000 = $90,000. $100,000 uses the old quantity, which no longer sells; $10,000 taxes only the 50,000 bottles that were lost.', 'الإيراد هو الضريبة مضروبة في الزجاجات التي لا تزال تُباع: 0.20 × 450,000 = 90,000 دولار. أما 100,000 فتستخدم الكمية القديمة التي لم تعد تُباع، و10,000 تفرض الضريبة على الـ 50,000 زجاجة المفقودة وحدها.')),
  mcq(P, W, 12, 'along-line',
    L('On a straight-line demand curve, where is demand elastic?', 'على منحنى طلب مستقيم، أين يكون الطلب مرنًا؟'),
    [L('Above the midpoint, where the price is high and the quantity low', 'فوق نقطة المنتصف، حيث السعر مرتفع والكمية منخفضة'), L('Everywhere, if the line is flat enough', 'في كل مكان، إذا كان الخط مسطحًا بما يكفي'), L('Below the midpoint', 'تحت نقطة المنتصف')], 0,
    L('E = (ΔQ ÷ ΔP) × (P ÷ Q). On a straight line the first part is fixed, and P ÷ Q is large near the top and small near the bottom. So the top half is elastic, the bottom half inelastic, and the midpoint unit elastic.', 'E = (ΔQ ÷ ΔP) × (P ÷ Q). على الخط المستقيم الجزء الأول ثابت، وP ÷ Q كبير قرب الأعلى وصغير قرب الأسفل. فالنصف الأعلى مرن، والنصف الأسفل غير مرن، والمنتصف أحادي المرونة.')),
]

export const intervention: Module = {
  id: W,
  courseId: 'firm-economics',
  order: 2,
  cover: cover(L('Unit 2', 'الوحدة 2'), L('What happens when the government steps in?', 'ماذا يحدث حين تتدخل الحكومة؟'), L('≈ 60 min', '≈ 60 دقيقة')),
  sections: [
    section({
      id: 'price-floors',
      lessons: ['price-floors'],
      label: L('Lesson 1', 'الدرس 1'),
      nav: L('Price floors', 'السعر الأدنى'),
      title: L('When the law sets a minimum price', 'حين يحدد القانون سعرًا أدنى'),
      standfirst: L('The two ways governments step into markets, and what happens when a floor holds the price up: surpluses, and a government that has to buy them.', 'الطريقتان اللتان تتدخل بهما الحكومات في الأسواق، وما يحدث حين يرفع سعر أدنى السعر: فوائض، وحكومة مضطرة لشرائها.'),
      blocks: [
        objectives([
          L('The two forms of intervention: price controls, and taxes or subsidies', 'شكلا التدخل: التحكم في الأسعار، والضرائب أو الدعم'),
          L('When a price floor binds, and why it creates a surplus', 'متى يكون السعر الأدنى مُلزمًا، ولماذا يخلق فائضًا'),
          L('What it costs a government to hold a floor', 'كم يكلف الحكومة الإبقاء على سعر أدنى'),
          L('Europe’s butter mountain: what a floor piles up', 'جبل الزبدة في أوروبا: ما يكدّسه السعر الأدنى'),
        ]),
        html(L(
          `<h3>Two ways to step in</h3><p>Unit 1 left governments out: buyers and sellers alone set the price. Now bring them in. Governments act on markets in two ways.</p><p>The first is to <strong>control the price directly</strong>, by law: a minimum price, called a <strong>price floor</strong>, or a maximum, called a <strong>price ceiling</strong>. The second is to <strong>tax or subsidise</strong> the good, which changes the price indirectly and leaves the market to find the rest.</p>`,
          `<h3>طريقتان للتدخل</h3><p>تركت الوحدة الأولى الحكومات جانبًا: المشترون والبائعون وحدهم يحددون السعر. لنُدخلها الآن. تؤثر الحكومات في الأسواق بطريقتين.</p><p>الأولى هي <strong>التحكم المباشر في السعر</strong> بالقانون: حد أدنى للسعر يسمى <strong>السعر الأدنى</strong> (<span lang="en">Price Floor</span>)، أو حد أقصى يسمى <strong>السعر الأقصى</strong> (<span lang="en">Price Ceiling</span>). والثانية هي <strong>فرض ضريبة أو تقديم دعم</strong> على السلعة، وهو ما يغير السعر بشكل غير مباشر ويترك للسوق تحديد الباقي.</p>`,
        )),
        html(L(
          `<p>A <strong>subsidy</strong> is simply a negative tax: instead of taking money on each unit, the government adds some. A government that pays 25% of the cost of solar panels for homes is subsidising them. At the other end, taxes on cigarettes and alcohol, often called sin taxes, raise large sums year after year. Lesson 4 explains why: smokers barely cut back when the price goes up.</p>`,
          `<p><strong>الدعم</strong> (<span lang="en">Subsidy</span>) ببساطة ضريبة سالبة: بدل أن تأخذ الحكومة مالًا عن كل وحدة، تضيف مالًا. والحكومة التي تدفع 25% من تكلفة الألواح الشمسية للمنازل تدعمها. وفي الطرف الآخر، الضرائب على السجائر والكحول، وتسمى غالبًا ضرائب الخطيئة، تجمع مبالغ كبيرة عامًا بعد عام. ويشرح الدرس الرابع السبب: المدخنون لا يقللون إلا قليلًا حين يرتفع السعر.</p>`,
        )),
        exercise('fgov-q001'),
        html(L(
          `<h3>A floor bites only above the market</h3><p>A price floor makes it illegal to sell below a set price. If the floor is below the equilibrium price, it changes nothing: the market price is already higher, so the law forbids something nobody was doing. A floor only <strong>binds</strong> when it is set above equilibrium.</p><p>Take Unit 1’s tomato market, where the price settles at $8 a box and 600 boxes change hands each day. Suppose the government, to protect growers’ incomes, rules that no box may sell for less than $10. Buyers, facing the higher price, want only 400 boxes a day. Growers, offered $10, bring 800. That leaves 400 boxes a day that nobody will buy: a <strong>surplus</strong>.</p>`,
          `<h3>السعر الأدنى لا يؤثر إلا فوق سعر السوق</h3><p>السعر الأدنى يجعل البيع تحت سعر معين مخالفًا للقانون. فإذا كان تحت سعر التوازن (<span lang="en">Equilibrium Price</span>) فلا يغير شيئًا: سعر السوق أعلى منه أصلًا، فيمنع القانون شيئًا لم يكن أحد يفعله. ولا يكون السعر الأدنى <strong>مُلزمًا</strong> إلا إذا وُضع فوق التوازن (<span lang="en">Equilibrium</span>).</p><p>خذ سوق الطماطم من الوحدة الأولى، حيث يستقر السعر عند 8 دولارات للصندوق ويُباع 600 صندوق يوميًا. افترض أن الحكومة، لتحمي دخل المزارعين، قررت ألا يُباع صندوق بأقل من 10 دولارات. يريد المشترون أمام السعر الأعلى 400 صندوق فقط يوميًا. ويجلب المزارعون، وقد عُرض عليهم 10 دولارات، 800 صندوق. فتبقى 400 صندوق يوميًا لا يشتريها أحد: <strong>فائض</strong>.</p>`,
        )),
        diagram({
          fig: L('Illustration', 'توضيح'),
          title: L('A floor of $10 a box, and who buys the surplus', 'سعر أدنى قدره 10 دولارات للصندوق، ومن يشتري الفائض'),
          src: '/diagrams/fe-price-floor.svg',
          alt: L(
            'Demand and supply for boxes of tomatoes cross at $8 and 600 boxes a day. A dashed line at $10 meets demand at 400 boxes and supply at 800. A shaded rectangle under the line at $10, between 400 and 800, shows the government’s purchase.',
            'يتقاطع الطلب والعرض على صناديق الطماطم عند 8 دولارات و600 صندوق يوميًا. وخط متقطع عند 10 دولارات يلتقي الطلب عند 400 صندوق والعرض عند 800. ومستطيل مظلل تحت الخط عند 10 دولارات، بين 400 و800، يبيّن مشتريات الحكومة.',
          ),
          caption: L('Side: dollars a box. Bottom: boxes a day. The floor (dashed) sits above the market price of $8. Buyers take 400 boxes, growers bring 800. The shaded rectangle, $10 × 400 = $4,000 a day, is what the government pays to buy the surplus. Illustrative numbers.', 'على الجانب: الدولارات للصندوق. في الأسفل: الصناديق يوميًا. السعر الأدنى (المتقطع) فوق سعر السوق، 8 دولارات. يأخذ المشترون 400 صندوق، ويجلب المزارعون 800. والمستطيل المظلل، 10 دولارات × 400 = 4,000 دولار يوميًا، هو ما تدفعه الحكومة لشراء الفائض. أرقام توضيحية.'),
        }),
        html(L(
          `<h3>Someone has to buy the surplus</h3><p>A surplus cannot simply sit there. Sellers with unsold goods would start to undercut one another, and the floor would break. So governments that set floors for farm goods usually promised something more: to buy whatever was left over at the floor price. In the tomato market that is 400 boxes a day, which the government must then store, give away or throw out before they rot.</p><p>That promise has a price, and it is easy to see on the graph. The government buys the surplus, Qs − Qd, at the floor price. Its bill is the rectangle under the floor, between the two quantities. The higher the floor, the wider the gap and the bigger the bill, which taxpayers pay.</p>`,
          `<h3>لا بد أن يشتري أحد الفائض</h3><p>لا يمكن أن يبقى الفائض مكانه ببساطة. فالبائعون الذين لديهم سلع غير مبيعة سيبدؤون بتخفيض أسعارهم بعضهم أمام بعض، فينكسر السعر الأدنى. لذلك اعتادت الحكومات التي وضعت أسعارًا دنيا لمنتجات المزارع أن تَعِد بشيء إضافي: أن تشتري كل ما يتبقى بالسعر الأدنى. وفي سوق الطماطم يعني ذلك 400 صندوق يوميًا، على الحكومة بعد ذلك أن تخزنها أو تهبها أو تتخلص منها قبل أن تفسد.</p><p>ولهذا الوعد ثمن يسهل رؤيته على الرسم. تشتري الحكومة الفائض، Qs − Qd، بالسعر الأدنى. وفاتورتها هي المستطيل تحت السعر الأدنى بين الكميتين. وكلما ارتفع السعر الأدنى اتسعت الفجوة وكبرت الفاتورة، ويدفعها دافعو الضرائب.</p>`,
        )),
        formula('Pfloor × (Qs − Qd)', L('What the government spends to hold a floor: the floor price times the surplus. Here $10 × (800 − 400) boxes = $4,000 a day.', 'ما تنفقه الحكومة للإبقاء على السعر الأدنى: السعر الأدنى مضروبًا في الفائض. هنا 10 دولارات × (800 − 400) صندوق = 4,000 دولار يوميًا.')),
        exercise('fgov-q002'),
        html(L(
          `<h3>Europe’s butter mountain</h3><p>For years the European Community promised its dairy farmers a minimum price, and bought whatever they could not sell at it. Farmers did what the graph predicts: they produced more, and the stores filled up. By August 1986 the Community held about 1.3 million tonnes of butter, the famous “butter mountain”.</p><p>Much of it was later sold off cheaply, some to the Soviet Union. Quotas on milk, from 1984, and cuts to the support price finally brought the mountain down: by the end of 1988 it was about 90% smaller.</p>`,
          `<h3>جبل الزبدة في أوروبا</h3><p>لسنوات وعدت المجموعة الأوروبية مزارعي الألبان بسعر أدنى، واشترت كل ما لم يستطيعوا بيعه به. ففعل المزارعون ما يتوقعه الرسم: أنتجوا أكثر، وامتلأت المخازن. وبحلول أغسطس 1986 كانت المجموعة تحتفظ بنحو 1.3 مليون طن من الزبدة، وهو «جبل الزبدة» الشهير.</p><p>وبيع كثير منها لاحقًا بثمن بخس، وذهب بعضها إلى الاتحاد السوفيتي. ولم ينخفض الجبل إلا بحصص على إنتاج الحليب منذ عام 1984 وبخفض سعر الدعم: فبنهاية 1988 صار أصغر بنحو 90%.</p>`,
        )),
        html(L(
          `<p>When a floor ends or is cut, the price falls back toward the market level. Farmers who had expanded behind the floor, adding cows and barns, must adjust: some shrink, some leave the business. Many countries still hold floors under farm prices today, and face the same surplus question.</p>`,
          `<p>حين ينتهي السعر الأدنى أو يُخفض يعود السعر نحو مستوى السوق. والمزارعون الذين توسعوا في حمايته، فأضافوا أبقارًا وحظائر، عليهم أن يتكيفوا: بعضهم يصغر، وبعضهم يخرج من النشاط. ولا تزال دول كثيرة تضع أسعارًا دنيا لمنتجات المزارع اليوم، وتواجه سؤال الفائض نفسه.</p>`,
        )),
        box('mistake', L('“A floor helps the industry”', '«السعر الأدنى يساعد القطاع»'), L(
          `<p>A floor helps the sellers who sell at it. But buyers pay more and buy less, taxpayers pay for the surplus, and the surplus itself is output nobody wanted at that price. The floor also keeps more producers in the business than the market would, so when it ends the industry has to shrink.</p>`,
          `<p>السعر الأدنى يساعد البائعين الذين يبيعون به. لكن المشترين يدفعون أكثر ويشترون أقل، ودافعي الضرائب يدفعون ثمن الفائض، والفائض نفسه إنتاج لم يرده أحد بذلك السعر. ويُبقي السعر الأدنى أيضًا منتجين في النشاط أكثر مما تُبقيه السوق، فحين ينتهي يضطر القطاع إلى الانكماش.</p>`,
        )),
        exercise('fgov-q003'),
        takeaways([
          L('Governments intervene directly, with floors and ceilings, or indirectly, with taxes and subsidies. A subsidy is a negative tax.', 'تتدخل الحكومات مباشرة بالأسعار الدنيا والقصوى، أو بشكل غير مباشر بالضرائب والدعم. والدعم ضريبة سالبة.'),
          L('A floor binds only above equilibrium. Then sellers offer more than buyers want: a surplus.', 'السعر الأدنى لا يكون مُلزمًا إلا فوق التوازن. وعندها يعرض البائعون أكثر مما يريد المشترون: فائض.'),
          L('To hold a floor, the government buys the surplus: the floor price times Qs − Qd.', 'للإبقاء على السعر الأدنى تشتري الحكومة الفائض: السعر الأدنى مضروبًا في Qs − Qd.'),
          L('When a floor ends, the price falls and producers who grew behind it must adjust.', 'حين ينتهي السعر الأدنى ينخفض السعر، وعلى المنتجين الذين توسعوا في حمايته أن يتكيفوا.'),
        ]),
      ],
    }),
    section({
      id: 'price-ceilings',
      lessons: ['price-ceilings'],
      label: L('Lesson 2', 'الدرس 2'),
      nav: L('Price ceilings', 'السعر الأقصى'),
      title: L('When the law sets a maximum price', 'حين يحدد القانون سعرًا أقصى'),
      standfirst: L('Rent control as the classic case: why a cap creates a shortage, how owners respond, and who ends up with the cheap flats.', 'تحديد الإيجارات نموذجًا: لماذا يخلق السقف نقصًا، وكيف يستجيب الملاك، ومن يحصل في النهاية على الشقق الرخيصة.'),
      blocks: [
        objectives([
          L('When a price ceiling binds, and why it creates a shortage', 'متى يكون السعر الأقصى مُلزمًا، ولماذا يخلق نقصًا'),
          L('How owners respond when rents are capped', 'كيف يستجيب الملاك حين تُحدد الإيجارات'),
          L('Who gets the good when the price cannot ration it', 'من يحصل على السلعة حين لا يستطيع السعر توزيعها'),
          L('Why the intended beneficiaries can lose out', 'لماذا قد يخسر من وُضع القانون لمساعدتهم'),
        ]),
        html(L(
          `<h3>A ceiling bites only below the market</h3><p>A price ceiling makes it illegal to charge more than a set price. It is the mirror image of a floor. Set above the equilibrium price, it changes nothing. Set below it, it <strong>binds</strong>.</p><p>In Unit 1’s tomato market the price settles at $8 a box. Suppose that after a run of rising food prices, the government caps it at $6. Buyers, enjoying the lower price, want 800 boxes a day. Growers, paid less, send only 400. Four hundred boxes a day are wanted and not available: a <strong>shortage</strong>. Stalls sell out early, and late shoppers go home without tomatoes.</p>`,
          `<h3>السعر الأقصى لا يؤثر إلا تحت سعر السوق</h3><p>السعر الأقصى (<span lang="en">Price Ceiling</span>) يجعل طلب أكثر من سعر معين مخالفًا للقانون. وهو صورة معكوسة للسعر الأدنى (<span lang="en">Price Floor</span>). إذا وُضع فوق سعر التوازن (<span lang="en">Equilibrium Price</span>) لا يغير شيئًا، وإذا وُضع تحته صار <strong>مُلزمًا</strong>.</p><p>في سوق الطماطم من الوحدة الأولى يستقر السعر عند 8 دولارات للصندوق. افترض أن الحكومة، بعد موجة من ارتفاع أسعار الغذاء، حددت له سقفًا قدره 6 دولارات. يريد المشترون، مستمتعين بالسعر الأقل، 800 صندوق يوميًا. ويرسل المزارعون، وقد قل ما يُدفع لهم، 400 فقط. أربعمئة صندوق يوميًا مطلوبة وغير متاحة: <strong>نقص</strong>. تنفد البضاعة من الأكشاك مبكرًا، ويعود المتأخرون إلى بيوتهم بلا طماطم.</p>`,
        )),
        diagram({
          fig: L('Illustration', 'توضيح'),
          title: L('A price ceiling of $6 a box', 'سعر أقصى قدره 6 دولارات للصندوق'),
          src: '/diagrams/fe-price-ceiling.svg',
          alt: L(
            'Demand and supply for boxes of tomatoes cross at $8 and 600 boxes a day. A dashed line at $6 meets supply at 400 boxes and demand at 800.',
            'يتقاطع الطلب والعرض على صناديق الطماطم عند 8 دولارات و600 صندوق يوميًا. وخط متقطع عند 6 دولارات يلتقي العرض عند 400 صندوق والطلب عند 800.',
          ),
          caption: L('Side: dollars a box. Bottom: boxes a day. The ceiling (dashed) sits below the market price of $8. Growers offer 400 boxes, buyers want 800: a shortage of 400 boxes. Illustrative numbers.', 'على الجانب: الدولارات للصندوق. في الأسفل: الصناديق يوميًا. السعر الأقصى (المتقطع) تحت سعر السوق، 8 دولارات. يعرض المزارعون 400 صندوق ويريد المشترون 800: نقص قدره 400 صندوق. أرقام توضيحية.'),
        }),
        exercise('fgov-q004'),
        html(L(
          `<h3>Rent control: the Stockholm queue</h3><p>The best-known ceiling is rent control. Cities cap rents so that housing stays within reach of ordinary families, a sincere aim. In Stockholm, rents are set by negotiation, well below what the market would charge, and flats are handed out through a queue run by the city.</p><p>In 2023 about 810,000 people were in that queue. The average wait for a flat was about 9 years, and much longer for one in the city centre. The graph above predicts exactly this: a shortage.</p>`,
          `<h3>تحديد الإيجارات: طابور ستوكهولم</h3><p>أشهر سعر أقصى هو تحديد الإيجارات. تضع المدن سقفًا للإيجارات كي يبقى السكن في متناول الأسر العادية، وهو هدف صادق. وفي ستوكهولم تُحدد الإيجارات بالتفاوض، أقل بكثير مما كانت السوق ستطلبه، وتوزَّع الشقق عبر طابور تديره المدينة.</p><p>في عام 2023 كان في هذا الطابور نحو 810,000 شخص. وكان متوسط الانتظار للحصول على شقة نحو 9 سنوات، وأطول بكثير لشقة في وسط المدينة. والرسم أعلاه يتوقع هذا تمامًا: نقص.</p>`,
        )),
        html(L(
          `<h3>How owners respond</h3><p>An owner who cannot raise the rent still has choices. She can take the flat off the rental market: sell it, or let a family member live there. She can cut what she spends on it. With a queue of tenants waiting, better upkeep earns her nothing, so the paint peels and repairs wait.</p><p>Builders, seeing capped rents, put up fewer new rental buildings. Each of these responses shrinks the supply of decent flats. Over the years the shortage can grow, even though the law has not changed.</p>`,
          `<h3>كيف يستجيب الملاك</h3><p>المالكة التي لا تستطيع رفع الإيجار لا تزال لديها خيارات. تستطيع أن تسحب الشقة من سوق الإيجار: تبيعها، أو تُسكن فيها أحد أفراد أسرتها. وتستطيع أن تخفض ما تنفقه عليها. ومع طابور من المستأجرين المنتظرين لا تكسبها الصيانة الأفضل شيئًا، فيتقشر الطلاء وتتأخر الإصلاحات.</p><p>والمقاولون، حين يرون الإيجارات محددة، يبنون مباني إيجار جديدة أقل. وكل استجابة من هذه تقلص عرض الشقق اللائقة. ومع السنين قد يكبر النقص، مع أن القانون لم يتغير.</p>`,
        )),
        exercise('fgov-q005'),
        html(L(
          `<h3>Who gets the flat?</h3><p>When the price cannot ration, something else does. In Stockholm it is the queue: whoever has waited longest. Where there is no queue, the owner chooses, and most owners choose the tenants who look safest, such as a couple with two steady professional incomes.</p><p>Either way, a low-income family that is new to the city, the very household the law was written for, starts at the back of the line.</p>`,
          `<h3>من يحصل على الشقة؟</h3><p>حين لا يستطيع السعر التوزيع يقوم بذلك شيء آخر. في ستوكهولم هو الطابور: من انتظر أطول. وحيث لا يوجد طابور يختار المالك، ومعظم الملاك يختارون المستأجرين الذين يبدون أضمن، مثل زوجين لهما دخلان مهنيان ثابتان.</p><p>وفي الحالتين تبدأ من آخر الطابور الأسرةُ محدودة الدخل الجديدة في المدينة، وهي بالضبط الأسرة التي كُتب القانون من أجلها.</p>`,
        )),
        html(L(
          `<p>So the benefit of the low rent goes to whoever wins the queue or the owner’s favour, not necessarily to those in need. Some programmes later added income tests, so that controlled flats go to the households they were meant for. That fixes who benefits, but not the shortage.</p>`,
          `<p>إذن تذهب فائدة الإيجار المنخفض إلى من يفوز بالطابور أو برضا المالك، لا بالضرورة إلى المحتاجين. وأضافت بعض البرامج لاحقًا اختبارات للدخل، كي تذهب الشقق الخاضعة للتحديد إلى الأسر التي وُضعت لها. وهذا يصلح مسألة من يستفيد، لكنه لا يعالج النقص.</p>`,
        )),
        box('example', L('Lines at the pump', 'طوابير عند المضخة'), L(
          `<p>Rent is not the only price that has been capped. In the 1970s the United States held gasoline prices below the market. When the oil shock of 1979 cut supplies, drivers waited for hours in long lines at stations, and some states rationed fuel by the last digit of the licence plate: odd numbers one day, even the next. The cap kept the price down, and time did the rationing.</p>`,
          `<p>الإيجار ليس السعر الوحيد الذي وُضع له سقف. ففي السبعينيات أبقت الولايات المتحدة أسعار البنزين تحت مستوى السوق. وحين قلصت صدمة النفط عام 1979 الإمدادات، انتظر السائقون ساعات في طوابير طويلة عند المحطات، ووزعت بعض الولايات الوقود حسب آخر رقم في لوحة السيارة: الأرقام الفردية في يوم والزوجية في اليوم التالي. أبقى السقف السعر منخفضًا، وتولى الوقت التوزيع.</p>`,
        )),
        box('keypoint', L('Scarcity does not go away', 'الندرة لا تزول'), L(
          `<p>This is Unit 1’s lesson again. Capping a price does not create more flats, any more than free tickets created more seats in Central Park. It only moves the rationing from money to queues, connections and falling quality.</p>`,
          `<p>هذا درس الوحدة الأولى مرة أخرى. تحديد السعر بسقف لا يخلق شققًا أكثر، كما أن التذاكر المجانية لم تخلق مقاعد أكثر في سنترال بارك. إنه ينقل التوزيع فقط من المال إلى الطوابير والمعارف وتراجع الجودة.</p>`,
        )),
        exercise('fgov-q006'),
        takeaways([
          L('A ceiling binds only below equilibrium. Then buyers want more than sellers offer: a shortage.', 'السعر الأقصى لا يكون مُلزمًا إلا تحت التوازن. وعندها يريد المشترون أكثر مما يعرض البائعون: نقص.'),
          L('Owners respond by withdrawing units and cutting upkeep, so supply and quality fall.', 'يستجيب الملاك بسحب الوحدات وخفض الصيانة، فينخفض العرض والجودة.'),
          L('With the price capped, queues and the owner’s choice ration the good, often away from the people the law meant to help.', 'مع تحديد السعر توزع الطوابير واختيار المالك السلعة، وكثيرًا ما تبعدها عمن أراد القانون مساعدتهم.'),
          L('Income tests can steer who benefits, but they do not end the shortage.', 'اختبارات الدخل تستطيع توجيه من يستفيد، لكنها لا تنهي النقص.'),
        ]),
      ],
    }),
    section({
      id: 'taxes',
      lessons: ['taxes'],
      label: L('Lesson 3', 'الدرس 3'),
      nav: L('Taxes and who pays them', 'الضرائب ومن يدفعها'),
      title: L('Who really pays a tax?', 'من يدفع الضريبة فعلًا؟'),
      standfirst: L('A $1 tax on gasoline, followed step by step: what happens to price and quantity, and how the burden splits between buyers and sellers.', 'ضريبة دولار على البنزين، نتابعها خطوة بخطوة: ماذا يحدث للسعر والكمية، وكيف يُقسم العبء بين المشترين والبائعين.'),
      blocks: [
        objectives([
          L('What an excise tax is', 'ما ضريبة الإنتاج على الوحدة'),
          L('Why a per-unit tax moves the supply curve up by exactly the tax', 'لماذا ترفع الضريبة على كل وحدة منحنى العرض بمقدار الضريبة تمامًا'),
          L('Why the price usually rises by less than the tax', 'لماذا يرتفع السعر عادة بأقل من الضريبة'),
          L('What the government collects', 'ما تجمعه الحكومة'),
          L('Tax incidence: how the burden splits, and why the side with the steeper curve bears more', 'عبء الضريبة: كيف يُقسم، ولماذا يتحمل الطرف صاحب المنحنى الأحد جزءًا أكبر'),
          L('Four tempting wrong answers about taxes', 'أربعة أجوبة خاطئة مغرية عن الضرائب'),
        ]),
        html(L(
          `<h3>Layers of tax at the pump</h3><p>Look closely at the price of a gallon of gasoline in the United States and you find several taxes stacked inside it. The federal tax has been 18.4 cents a gallon since 1993. Each state adds its own, and some counties and cities add more.</p><p>Two questions follow for any such tax. What happens to the price and the quantity sold? And who really pays it?</p>`,
          `<h3>طبقات من الضرائب عند المضخة</h3><p>انظر جيدًا في سعر غالون البنزين في الولايات المتحدة تجد عدة ضرائب متراكمة داخله. الضريبة الاتحادية 18.4 سنتًا للغالون منذ عام 1993. وتضيف كل ولاية ضريبتها، وتضيف بعض المقاطعات والمدن المزيد.</p><p>ويتبع أي ضريبة كهذه سؤالان. ماذا يحدث للسعر والكمية المبيعة؟ ومن يدفعها فعلًا؟</p>`,
        )),
        html(L(
          `<h3>An excise tax</h3><p>A tax charged per unit of a good is an <strong>excise tax</strong>: so many cents per gallon, per pack of cigarettes, per bottle, per tyre, per plastic bag. It differs from a sales tax, which takes a percentage of the price. The logic below works for both, but a per-unit tax is the easiest to draw.</p><p>Ask a room of people what a tax of $1 a gallon does to gasoline selling at $3 a gallon, and nearly all will say the price goes to $4. That answer is natural, and it is usually wrong.</p>`,
          `<h3>ضريبة على الوحدة</h3><p>الضريبة التي تُفرض على كل وحدة من سلعة هي <strong>ضريبة إنتاج على الوحدة</strong> (<span lang="en">Excise Tax</span>): عدد من السنتات لكل غالون، أو لكل علبة سجائر، أو لكل زجاجة، أو لكل إطار، أو لكل كيس بلاستيك. وهي تختلف عن ضريبة المبيعات التي تأخذ نسبة من السعر. والمنطق التالي يصلح للاثنتين، لكن الضريبة على الوحدة أسهل في الرسم.</p><p>اسأل قاعة من الناس ماذا تفعل ضريبة دولار على كل غالون بالبنزين الذي يُباع بـ 3 دولارات للغالون، وسيقول جميعهم تقريبًا إن السعر يصبح 4 دولارات. وهذا جواب طبيعي، لكنه غالبًا خطأ.</p>`,
        )),
        html(L(
          `<h3>The supply curve moves up by $1</h3><p>Suppose the law collects the tax from the station. Before the tax, the station was willing to sell a given quantity at some price. Now, for that same quantity, it needs that price plus $1, since the $1 goes straight to the government. That is true at every quantity, so the whole supply curve moves up by exactly $1.</p><p>Demand has not moved: drivers want what they wanted at each price. The new equilibrium is where demand meets the new supply curve.</p><p>The picture follows a small city whose stations sell 100,000 gallons a day at $3.00 a gallon. To make the move easy to see, its drivers cut back more than real drivers do; we come back to that below. With the tax, drivers pay $3.75 a gallon, and stations keep $2.75 after sending $1 to the government. Sales fall to 75,000 gallons a day.</p>`,
          `<h3>منحنى العرض يرتفع دولارًا</h3><p>افترض أن القانون يجبي الضريبة من المحطة. قبل الضريبة كانت المحطة مستعدة لبيع كمية معينة بسعر ما. أما الآن فتحتاج للكمية نفسها ذلك السعر مضافًا إليه دولار، لأن الدولار يذهب مباشرة إلى الحكومة. وهذا صحيح عند كل كمية، فيرتفع منحنى العرض (<span lang="en">Supply Curve</span>) كله بدولار واحد تمامًا.</p><p>الطلب لم يتحرك: يريد السائقون ما كانوا يريدونه عند كل سعر. والتوازن (<span lang="en">Equilibrium</span>) الجديد حيث يلتقي الطلب بمنحنى العرض الجديد.</p><p>يتابع الرسم مدينة صغيرة تبيع محطاتها 100,000 غالون يوميًا بسعر 3.00 دولارات للغالون. وليسهل رؤية الانتقال، يقلل السائقون فيه مشترياتهم أكثر مما يفعل السائقون في الواقع، وسنعود إلى ذلك أدناه. ومع الضريبة يدفع السائقون 3.75 دولارات للغالون، وتحتفظ المحطات بـ 2.75 دولار بعد أن ترسل دولارًا إلى الحكومة. وتنخفض المبيعات إلى 75,000 غالون يوميًا.</p>`,
        )),
        diagram({
          fig: L('Illustration', 'توضيح'),
          title: L('A $1 tax on gasoline', 'ضريبة دولار على البنزين'),
          src: '/diagrams/fe-tax.svg',
          alt: L(
            'Demand and supply for a city’s gasoline cross at $3 a gallon and 100,000 gallons a day. A dashed supply line, $1 higher, crosses demand at $3.75 and 75,000 gallons. A bar at 75,000 runs from $2.75 up to $3.75.',
            'يتقاطع الطلب على البنزين في مدينة والعرض عند 3 دولارات للغالون و100,000 غالون يوميًا. وخط عرض متقطع أعلى بدولار يقطع الطلب عند 3.75 دولارات و75,000 غالون. وعمود عند 75,000 يمتد من 2.75 إلى 3.75 دولارات.',
          ),
          caption: L('Side: dollars a gallon, from $2. Bottom: thousands of gallons a day. Supply moves up by the $1 tax (dashed). Drivers pay $3.75, stations keep $2.75, and sales fall from 100,000 to 75,000 gallons. The bar is the $1 sent to the government. Illustrative numbers.', 'على الجانب: الدولارات للغالون، من دولارين. في الأسفل: آلاف الغالونات يوميًا. يرتفع العرض بضريبة الدولار (المتقطع). يدفع السائقون 3.75 دولارات، وتحتفظ المحطات بـ 2.75، وتنخفض المبيعات من 100,000 إلى 75,000 غالون. والعمود هو الدولار المرسل إلى الحكومة. أرقام توضيحية.'),
        }),
        html(L(
          `<h3>What the government collects</h3><p>The government gets the tax on every gallon still sold: $1 × 75,000 = $75,000 a day. Use the quantity after the tax, not before: the 25,000 gallons drivers no longer buy pay no tax at all. On the picture the revenue is a rectangle: the bar from $2.75 to $3.75 is its height, and the 75,000 gallons its width.</p>`,
          `<h3>ما تجمعه الحكومة</h3><p>تحصل الحكومة على إيراد الضريبة (<span lang="en">Tax Revenue</span>) عن كل غالون لا يزال يُباع: 1 × 75,000 = 75,000 دولار يوميًا. استخدم الكمية بعد الضريبة لا قبلها: فالـ 25,000 غالون التي لم يعد السائقون يشترونها لا تدفع ضريبة أصلًا. وفي الرسم يكون الإيراد مستطيلًا: العمود من 2.75 إلى 3.75 دولارات ارتفاعه، والـ 75,000 غالون عرضه.</p>`,
        )),
        exercise('fgov-q007'),
        html(L(
          `<h3>Incidence: who bears the burden</h3><p>The tax is $1, but nobody pays the whole of it. Buyers pay 75 cents more than before: that is the <strong>consumer incidence</strong>. Sellers receive 25 cents less: the <strong>producer incidence</strong>. The two always add up to the tax.</p><p>How it splits depends on the curves. Put the same $1 tax on each box in Unit 1’s tomato market, whose two lines slope equally. Shoppers then pay $8.50 a box instead of $8, growers keep $7.50, and sales fall from 600 to 550 boxes a day: the burden splits half and half. Notice what does not matter: who hands the money to the government. If the law charged drivers instead of stations, the split would be the same.</p><p>What decides the split is how strongly each side responds to the price, so the rule runs both ways. The side whose curve is steeper bears more: steep demand puts most of the tax on buyers, and steep supply puts most of it on sellers. The size of the tax changes how much there is to share, not which side bears the larger part.</p>`,
          `<h3>العبء: من يتحمل الضريبة</h3><p>الضريبة دولار، لكن أحدًا لا يدفعها كلها. يدفع المشترون 75 سنتًا أكثر من قبل: وهذا <strong>عبء المستهلك</strong> (<span lang="en">Consumer Incidence</span>). ويتلقى البائعون 25 سنتًا أقل: <strong>عبء المنتج</strong> (<span lang="en">Producer Incidence</span>). ومجموعهما دائمًا يساوي الضريبة.</p><p>وطريقة التقسيم تعتمد على المنحنيين. ضع ضريبة الدولار نفسها على كل صندوق في سوق الطماطم من الوحدة الأولى، حيث ينحدر الخطان بالقدر نفسه. يدفع المشترون عندئذ 8.50 دولارات للصندوق بدل 8، ويحتفظ المزارعون بـ 7.50 دولارات، وتنخفض المبيعات من 600 إلى 550 صندوقًا يوميًا: فينقسم العبء مناصفة. ولاحظ ما لا يهم: من يسلّم المال إلى الحكومة. لو فرض القانون الضريبة على السائقين بدل المحطات لكان التقسيم نفسه.</p><p>والذي يقرر التقسيم هو مدى استجابة كل طرف للسعر، لذا تعمل القاعدة في الاتجاهين. الطرف الذي منحناه أحد يتحمل أكثر: الطلب الحاد يضع معظم الضريبة على المشترين، والعرض الحاد يضع معظمها على البائعين. أما حجم الضريبة فيغيّر مقدار ما يُقسم، لا الطرف الذي يتحمل الجزء الأكبر.</p>`,
        )),
        formula('1.00 = 0.75 + 0.25', L('The $1 tax splits into the rise in what buyers pay (75 cents) and the fall in what sellers keep (25 cents).', 'ضريبة الدولار تنقسم إلى ارتفاع ما يدفعه المشترون (75 سنتًا) وانخفاض ما يحتفظ به البائعون (25 سنتًا).')),
        exercise('fgov-q008'),
        html(L(
          `<h3>Gasoline: when demand is steep</h3><p>Gasoline’s demand curve is very steep. In the short run people still have to drive to work and school, whatever the price. When buyers barely respond, sellers can pass on almost all of a tax. Starting from $3 a gallon, a $1 tax might take the pump price to about $3.97, with stations keeping $2.97.</p><p>So the people who guessed $4 were nearly right for gasoline, but for the wrong reason: not because a tax always passes through in full, but because this particular demand curve is so steep.</p>`,
          `<h3>البنزين: حين يكون الطلب حادًا</h3><p>منحنى الطلب (<span lang="en">Demand Curve</span>) على البنزين حاد الانحدار جدًا. في المدى القصير (<span lang="en">Short Run</span>) لا يزال الناس مضطرين للقيادة إلى العمل والمدرسة مهما كان السعر. وحين لا يستجيب المشترون إلا قليلًا يستطيع البائعون تمرير الضريبة كلها تقريبًا. فمن سعر 3 دولارات للغالون قد ترفع ضريبة الدولار سعر المضخة إلى نحو 3.97 دولارات، وتحتفظ المحطات بـ 2.97.</p><p>إذن كان من خمّنوا 4 دولارات على حق تقريبًا في حالة البنزين، لكن للسبب الخطأ: ليس لأن الضريبة تمر دائمًا كاملة، بل لأن منحنى الطلب هذا حاد جدًا.</p>`,
        )),
        table(
          [L('Market', 'السوق'), L('Price before', 'السعر قبل'), L('Buyers pay', 'يدفع المشترون'), L('Sellers keep', 'يحتفظ البائعون')],
          [
            [L('Gasoline as drawn in the picture, a gallon', 'البنزين كما في الرسم، للغالون'), L('$3.00', '3.00 دولارات'), L('$3.75', '3.75 دولارات'), L('$2.75', '2.75 دولار')],
            [L('Unit 1’s tomatoes, a box', 'طماطم الوحدة الأولى، للصندوق'), L('$8.00', '8.00 دولارات'), L('$8.50', '8.50 دولارات'), L('$7.50', '7.50 دولارات')],
            [L('Gasoline with its real, steep demand, a gallon', 'البنزين بطلبه الحاد الحقيقي، للغالون'), L('$3.00', '3.00 دولارات'), L('$3.97', '3.97 دولارات'), L('$2.97', '2.97 دولار')],
          ],
        ),
        box('analogy', L('Any cost works the same way', 'أي تكلفة تعمل بالطريقة نفسها'), L(
          `<p>A tax is just one kind of cost per unit. A rise in the minimum wage, or in the price of crude oil, also moves the supply curve up. And again the price rises by less than the cost increase, unless demand is very steep.</p>`,
          `<p>الضريبة مجرد نوع من التكلفة على كل وحدة. ورفع الحد الأدنى للأجور (<span lang="en">Minimum Wage</span>)، أو ارتفاع سعر النفط الخام، يرفع منحنى العرض أيضًا. ومرة أخرى يرتفع السعر بأقل من زيادة التكلفة، إلا إذا كان الطلب حادًا جدًا.</p>`,
        )),
        exercise('fgov-q009'),
        box('mistake', L('Four tempting wrong answers', 'أربعة أجوبة خاطئة مغرية'), L(
          `<p><strong>“The price rises by the whole tax.”</strong> Only if demand is vertical. Usually buyers pay part of it and sellers the rest.</p><p><strong>“Demand falls.”</strong> The demand curve stays where it is. Buyers take less because they pay more: a move along their curve.</p><p><strong>“Sellers make more to make up for it.”</strong> They keep less on each unit, so they make less.</p><p><strong>“Revenue is the tax times the old quantity.”</strong> It is the tax times the quantity sold after the tax.</p>`,
          `<p><strong>«السعر يرتفع بالضريبة كلها».</strong> فقط إذا كان الطلب عموديًا. وعادة يدفع المشترون جزءًا منها والبائعون الباقي.</p><p><strong>«الطلب ينخفض».</strong> منحنى الطلب يبقى مكانه. يشتري الناس أقل لأنهم يدفعون أكثر: حركة على منحناهم.</p><p><strong>«البائعون ينتجون أكثر ليعوّضوا».</strong> يحتفظون بأقل عن كل وحدة، فينتجون أقل.</p><p><strong>«الإيراد هو الضريبة مضروبة في الكمية القديمة».</strong> بل في الكمية المبيعة بعد الضريبة.</p>`,
        )),
        exercise('fgov-q014'),
        takeaways([
          L('An excise tax is charged per unit. It moves the supply curve up by exactly the tax.', 'ضريبة الإنتاج تُفرض على كل وحدة. وترفع منحنى العرض بمقدار الضريبة تمامًا.'),
          L('The price buyers pay usually rises by less than the tax, and the quantity sold falls.', 'السعر الذي يدفعه المشترون يرتفع عادة بأقل من الضريبة، وتنخفض الكمية المبيعة.'),
          L('The government collects the tax times the quantity sold after the tax.', 'تجمع الحكومة الضريبة مضروبة في الكمية المبيعة بعد الضريبة.'),
          L('Consumer incidence plus producer incidence equals the tax. The curves, not the law, decide the split.', 'عبء المستهلك مع عبء المنتج يساويان الضريبة. والمنحنيان، لا القانون، يقرران التقسيم.'),
          L('The side with the steeper curve bears more of the tax. Gasoline’s steep demand puts nearly all of it on drivers.', 'الطرف صاحب المنحنى الأحد يتحمل جزءًا أكبر من الضريبة. والطلب الحاد على البنزين يضعها كلها تقريبًا على السائقين.'),
        ]),
      ],
    }),
    section({
      id: 'elasticity',
      lessons: ['elasticity'],
      label: L('Lesson 4', 'الدرس 4'),
      nav: L('Elasticity', 'المرونة'),
      title: L('Elasticity: how much buyers respond', 'المرونة: بأي قدر يستجيب المشترون'),
      standfirst: L('A number for “steep” and “flat”: how to measure the response of buyers to a price change, how to work it out, what drives it, and why it changes along a straight line.', 'رقم يعبّر عن «الحاد» و«المسطح»: كيف نقيس استجابة المشترين لتغير السعر، وكيف نحسبها، وما الذي يحركها، ولماذا تتغير على الخط المستقيم.'),
      blocks: [
        objectives([
          L('Why slope is not a good measure of response, and what elasticity measures instead', 'لماذا لا يصلح الميل مقياسًا للاستجابة، وماذا تقيس المرونة بدلًا منه'),
          L('How to work out an elasticity, step by step', 'كيف تحسب المرونة خطوة بخطوة'),
          L('Elastic, inelastic and unit elastic demand, what makes demand one or the other, and what a price rise does to spending', 'الطلب المرن وغير المرن وأحادي المرونة، وما الذي يجعل الطلب هذا أو ذاك، وما يفعله ارتفاع السعر بالإنفاق'),
          L('Why elasticity is about one curve, not changes over time', 'لماذا تخص المرونة منحنى واحدًا، لا التغيرات عبر الزمن'),
          L('Why elasticity changes along a straight demand line', 'لماذا تتغير المرونة على خط طلب مستقيم'),
        ]),
        html(L(
          `<h3>Why slope is not enough</h3><p>Lesson 3 kept saying “steep” and “flat”. Economists want a number for that. The slope of the curve will not do, because it depends on units: measure gasoline in litres instead of gallons, or prices in cents instead of dollars, and the slope changes though nothing real has.</p><p>Percentages have no units. So the measure is the <strong>price elasticity of demand</strong>: the percentage change in quantity demanded divided by the percentage change in price. If coffee prices across a city rise 10% and people buy 5% fewer cups, the elasticity is −5% ÷ 10% = −0.5.</p>`,
          `<h3>لماذا لا يكفي الميل</h3><p>ظل الدرس الثالث يقول «حاد» و«مسطح». والاقتصاديون يريدون رقمًا لذلك. ميل المنحنى لا يصلح، لأنه يعتمد على الوحدات: قِس البنزين باللترات بدل الغالونات، أو الأسعار بالسنتات بدل الدولارات، فيتغير الميل مع أن شيئًا حقيقيًا لم يتغير.</p><p>أما النسب المئوية فلا وحدات لها. لذلك يكون المقياس <strong>مرونة الطلب السعرية</strong> (<span lang="en">Price Elasticity of Demand</span>): نسبة التغير في الكمية المطلوبة (<span lang="en">Change in Quantity Demanded</span>) مقسومة على نسبة التغير في السعر. فإذا ارتفعت أسعار القهوة في مدينة بنسبة 10% واشترى الناس فناجين أقل بنسبة 5%، كانت المرونة (<span lang="en">Elasticity</span>) −5% ÷ 10% = −0.5.</p>`,
        )),
        formula('E = %ΔQ ÷ %ΔP', L('Elasticity is the percentage change in quantity demanded divided by the percentage change in price. For demand it is always negative.', 'المرونة هي نسبة التغير في الكمية المطلوبة مقسومة على نسبة التغير في السعر. وهي في الطلب سالبة دائمًا.')),
        html(L(
          `<h3>Working it out, step by step</h3><p>Every elasticity question comes down to the same three steps. Take a city’s buses: the fare rises from $2.00 to $2.50, and riders fall from 40,000 a day to 35,000.</p><ol><li><strong>The percentage change in price:</strong> the change divided by the starting price. $0.50 ÷ $2.00 = +25%.</li><li><strong>The percentage change in quantity,</strong> the same way: −5,000 ÷ 40,000 = −12.5%.</li><li><strong>Divide the quantity change by the price change:</strong> −12.5% ÷ 25% = −0.5.</li></ol><p>Read the answer as a rate: each 1% added to the fare costs the buses 0.5% of their riders. Often a question hands you the two percentages, and only step 3 is left. Two slips are common. One is dividing the other way round, price over quantity, which turns 0.5 into 2. The other is dividing the changes themselves (5,000 riders, 50 cents) instead of the percentages, which brings the units back.</p>`,
          `<h3>الحساب خطوة بخطوة</h3><p>كل سؤال عن المرونة يعود إلى الخطوات الثلاث نفسها. خذ حافلات مدينة: ترتفع الأجرة من 2.00 دولار إلى 2.50 دولار، وينخفض عدد الركاب من 40,000 يوميًا إلى 35,000.</p><ol><li><strong>نسبة التغير في السعر:</strong> التغير مقسومًا على السعر الذي بدأنا منه. 0.50 ÷ 2.00 = +25%.</li><li><strong>نسبة التغير في الكمية،</strong> بالطريقة نفسها: −5,000 ÷ 40,000 = −12.5%.</li><li><strong>اقسم تغير الكمية على تغير السعر:</strong> −12.5% ÷ 25% = −0.5.</li></ol><p>واقرأ الجواب معدّلًا: كل 1% يُضاف إلى الأجرة يُفقد الحافلات 0.5% من ركابها. وكثيرًا ما يعطيك السؤال النسبتين جاهزتين، فلا تبقى إلا الخطوة الثالثة. وهناك خطآن شائعان: الأول القسمة بالعكس، السعر على الكمية، فتصبح 0.5 هي 2. والثاني قسمة التغيرين نفسيهما (5,000 راكب و50 سنتًا) بدل النسبتين، فتعود الوحدات.</p>`,
        )),
        exercise('fgov-q013'),
        html(L(
          `<h3>A puzzle: tuition up, applications up</h3><p>Suppose a large public university raises its tuition by about 70% over ten years, and applications keep rising. Has the law of demand failed? No. Elasticity, like the law of demand, compares prices along one curve, with everything else held the same.</p><p>Over ten years much else changed. More young people finished school, and the value of a degree in the job market rose. Demand shifted right while the price went up. To measure how buyers respond to price alone, you must hold those other forces still, which is exactly what statisticians try to do.</p>`,
          `<h3>لغز: الرسوم ترتفع والطلبات ترتفع</h3><p>افترض أن جامعة حكومية كبيرة رفعت رسومها الدراسية بنحو 70% خلال عشر سنوات، واستمرت طلبات الالتحاق في الارتفاع. هل سقط قانون الطلب (<span lang="en">Law of Demand</span>)؟ لا. فالمرونة، مثل قانون الطلب، تقارن الأسعار على منحنى واحد مع بقاء كل شيء آخر على حاله.</p><p>وخلال عشر سنوات تغير الكثير. أنهى الدراسة الثانوية شباب أكثر، وارتفعت قيمة الشهادة في سوق العمل. انتقل الطلب إلى اليمين بينما ارتفع السعر. ولقياس استجابة المشترين للسعر وحده يجب تثبيت هذه القوى الأخرى، وهذا بالضبط ما يحاول الإحصائيون فعله.</p>`,
        )),
        exercise('fgov-q010'),
        html(L(
          `<h3>Elastic, inelastic, unit elastic</h3><p>Because demand slopes down, its elasticity is always negative, so economists usually drop the sign and look at the absolute value, |E|. If |E| is greater than 1, demand is <strong>elastic</strong>: buyers respond more than in proportion to the price. If |E| is less than 1, it is <strong>inelastic</strong>. If |E| equals 1, it is <strong>unit elastic</strong>.</p><p>Economists have estimated elasticities for beer, tomatoes, corn, gasoline and crude oil, among many others. Short-run demand for gasoline is a classic inelastic case. That is why a tax on it raises money so reliably, and why most of the tax lands on drivers.</p>`,
          `<h3>مرن، وغير مرن، وأحادي المرونة</h3><p>لأن الطلب ينحدر إلى الأسفل فمرونته سالبة دائمًا، لذا يُسقط الاقتصاديون الإشارة عادة وينظرون إلى القيمة المطلقة |E|. إذا كانت |E| أكبر من 1 فالطلب <strong>مرن</strong> (<span lang="en">Elastic</span>): يستجيب المشترون أكثر من نسبة تغير السعر. وإذا كانت أقل من 1 فهو <strong>غير مرن</strong> (<span lang="en">Inelastic</span>). وإذا ساوت 1 فهو <strong>أحادي المرونة</strong> (<span lang="en">Unit Elastic</span>).</p><p>قدّر الاقتصاديون المرونة للبيرة والطماطم والذرة والبنزين والنفط الخام وغيرها كثير. والطلب على البنزين في المدى القصير (<span lang="en">Short Run</span>) مثال كلاسيكي على الطلب غير المرن. ولهذا تجمع الضريبة عليه المال بثبات، ولهذا يقع معظمها على السائقين.</p>`,
        )),
        html(L(
          `<h3>What makes demand elastic or inelastic</h3><p>Four things push buyers one way or the other.</p><ul><li><strong>Substitutes.</strong> The more close alternatives, the more elastic. Demand for one café’s coffee is elastic, since the café next door sells much the same; demand for coffee as a whole is far less so.</li><li><strong>Need.</strong> Insulin is bought almost whatever the price; a concert ticket can wait.</li><li><strong>Share of the budget.</strong> Salt costs so little that a dearer packet goes unnoticed; a car or the rent is another matter.</li><li><strong>Time.</strong> In a week, drivers can do little about dearer gasoline. In a few years they can buy smaller cars or live nearer work, so demand is more elastic in the long run.</li></ul>`,
          `<h3>ما الذي يجعل الطلب مرنًا أو غير مرن</h3><p>أربعة أمور تدفع المشترين في هذا الاتجاه أو ذاك.</p><ul><li><strong>البدائل</strong> (<span lang="en">Substitutes</span>). كلما كثرت البدائل القريبة زادت المرونة. فالطلب على قهوة مقهى واحد مرن، لأن المقهى المجاور يبيع مثلها تقريبًا، أما الطلب على القهوة كلها فأقل مرونة بكثير.</li><li><strong>الحاجة.</strong> الإنسولين يُشترى تقريبًا مهما كان سعره، أما تذكرة الحفل فيمكن أن تنتظر.</li><li><strong>الحصة من الميزانية.</strong> الملح رخيص إلى حد أن غلاء علبته يمر دون أن يُلاحظ، أما السيارة أو الإيجار فأمر آخر.</li><li><strong>الوقت.</strong> في أسبوع لا يستطيع السائقون فعل الكثير أمام بنزين أغلى. وفي بضع سنوات يمكنهم شراء سيارات أصغر أو السكن قرب أعمالهم، لذا يكون الطلب أكثر مرونة في المدى الطويل (<span lang="en">Long Run</span>).</li></ul>`,
        )),
        html(L(
          `<h3>Why it matters: what buyers spend</h3><p>What buyers spend is what sellers take in: price times quantity, the <strong>total revenue</strong>. Elasticity tells you which way it moves when the price rises. Demand for the buses is inelastic: 40,000 riders at $2.00 paid $80,000 a day, and 35,000 at $2.50 pay $87,500. The fare rise brought in more. Had demand been elastic, the riders lost would have outweighed the higher fare, and takings would have fallen. At unit elasticity they stay the same.</p>`,
          `<h3>لماذا يهم ذلك: ما ينفقه المشترون</h3><p>ما ينفقه المشترون هو ما يحصّله البائعون: السعر مضروبًا في الكمية، أي <strong>الإيراد الكلي</strong> (<span lang="en">Total Revenue</span>). والمرونة تخبرك في أي اتجاه يتحرك حين يرتفع السعر. الطلب على الحافلات غير مرن: 40,000 راكب بدولارين دفعوا 80,000 دولار يوميًا، و35,000 راكب بـ 2.50 دولار يدفعون 87,500 دولار. فجلب رفع الأجرة مالًا أكثر. ولو كان الطلب مرنًا لغلب أثرُ الركاب الذين خسرتهم الحافلات أثرَ الأجرة الأعلى، ولانخفض الدخل. وعند المرونة الأحادية يبقى كما هو.</p>`,
        )),
        table(
          [L('Demand', 'الطلب'), L('Price up 10%: buyers cut back by', 'السعر يرتفع 10%: يقلل المشترون'), L('Spending', 'الإنفاق')],
          [
            [L('Elastic: |E|\u00a0>\u00a01', 'مرن: |E|\u00a0>\u00a01'), L('More than 10%', 'بأكثر من 10%'), L('Falls', 'ينخفض')],
            [L('Unit elastic: |E|\u00a0=\u00a01', 'أحادي المرونة: |E|\u00a0=\u00a01'), L('Exactly 10%', 'بنسبة 10% تمامًا'), L('Same', 'لا يتغير')],
            [L('Inelastic: |E|\u00a0<\u00a01', 'غير مرن: |E|\u00a0<\u00a01'), L('Less than 10%', 'بأقل من 10%'), L('Rises', 'يرتفع')],
          ],
        ),
        exercise('fgov-q011'),
        html(L(
          `<h3>Elasticity changes along a straight line</h3><p>Here is a surprise. A percentage change is the change divided by where you started: %ΔQ is ΔQ ÷ Q, and %ΔP is ΔP ÷ P. Divide one by the other, and the definition splits into two parts multiplied together: ΔQ ÷ ΔP, and P ÷ Q. On a straight line, the first part never changes: it is one over the line’s slope. The second part does. Near the top of the line the price is high and the quantity low, so P ÷ Q is large; near the bottom it is small.</p><p>So one straight demand line is elastic in its upper half, inelastic in its lower half, and unit elastic exactly at its midpoint. Read it from left to right and |E| falls all the way: very large near the price axis, 1 at the midpoint, and zero where the line meets the quantity axis. The picture uses Unit 1’s tomato demand line: the elasticity is 2.5 at $10 a box, 1 at $7 and 0.4 at $4, all on the same line.</p>`,
          `<h3>المرونة تتغير على الخط المستقيم</h3><p>وهنا مفاجأة. نسبة التغير هي التغير مقسومًا على نقطة البداية: %ΔQ هي ΔQ ÷ Q، و%ΔP هي ΔP ÷ P. اقسم إحداهما على الأخرى، فينقسم التعريف إلى جزأين مضروبين معًا: ΔQ ÷ ΔP، وP ÷ Q. على الخط المستقيم لا يتغير الجزء الأول أبدًا: إنه مقلوب ميل الخط. أما الثاني فيتغير. قرب أعلى الخط يكون السعر مرتفعًا والكمية منخفضة، فيكون P ÷ Q كبيرًا، وقرب أسفله يكون صغيرًا.</p><p>إذن خط الطلب المستقيم الواحد مرن في نصفه الأعلى، وغير مرن في نصفه الأسفل، وأحادي المرونة عند منتصفه تمامًا. واقرأه من اليسار إلى اليمين تجد |E| تنخفض طوال الطريق: كبيرة جدًا قرب محور السعر، و1 عند المنتصف، وصفرًا حيث يلتقي الخط بمحور الكمية. يستخدم الرسم خط الطلب على الطماطم من الوحدة الأولى: المرونة 2.5 عند 10 دولارات للصندوق، و1 عند 7 دولارات، و0.4 عند 4 دولارات، وكلها على الخط نفسه.</p>`,
        )),
        formula('E = (ΔQ ÷ ΔP) × (P ÷ Q)', L('On the tomato line, Q = 1,400 − 100P, ΔQ ÷ ΔP is always −100 boxes per dollar. At $10 a box: −100 × 10 ÷ 400 = −2.5. At $7: −100 × 7 ÷ 700 = −1. At $4: −100 × 4 ÷ 1,000 = −0.4.', 'على خط الطماطم، Q = 1,400 − 100P، تكون ΔQ ÷ ΔP دائمًا −100 صندوق لكل دولار. عند 10 دولارات للصندوق: −100 × 10 ÷ 400 = −2.5. وعند 7 دولارات: −100 × 7 ÷ 700 = −1. وعند 4 دولارات: −100 × 4 ÷ 1,000 = −0.4.')),
        diagram({
          fig: L('Illustration', 'توضيح'),
          title: L('One line, three elasticities', 'خط واحد وثلاث مرونات'),
          src: '/diagrams/fe-elasticity.svg',
          alt: L(
            'A straight demand line for boxes of tomatoes, from $14 a box down to 1,400 boxes a day. Marked points: elasticity 2.5 at $10 and 400 boxes, 1 at $7 and 700, and 0.4 at $4 and 1,000.',
            'خط طلب مستقيم على صناديق الطماطم، من 14 دولارًا للصندوق نزولًا إلى 1,400 صندوق يوميًا. نقاط مُعلَّمة: مرونة 2.5 عند 10 دولارات و400 صندوق، و1 عند 7 دولارات و700، و0.4 عند 4 دولارات و1,000.',
          ),
          caption: L('Side: dollars a box. Bottom: boxes a day. The blue numbers are the absolute elasticity at each point. Above the midpoint ($7) demand is elastic, below it inelastic. Illustrative numbers.', 'على الجانب: الدولارات للصندوق. في الأسفل: الصناديق يوميًا. الأرقام الزرقاء هي القيمة المطلقة للمرونة عند كل نقطة. فوق المنتصف (7 دولارات) يكون الطلب مرنًا، وتحته غير مرن. أرقام توضيحية.'),
        }),
        box('mistake', L('“A steep line is inelastic everywhere”', '«الخط الحاد غير مرن في كل مكان»'), L(
          `<p>When we draw a “steep” or a “flat” demand curve, we are really showing a small stretch of a longer straight line. A steep stretch near the bottom of its line is inelastic; the same line further up is elastic. Curves with the same elasticity everywhere do exist, but they are bowed, not straight.</p>`,
          `<p>حين نرسم منحنى طلب «حادًا» أو «مسطحًا» فنحن في الحقيقة نعرض جزءًا صغيرًا من خط مستقيم أطول. والجزء الحاد قرب أسفل خطه غير مرن، أما الخط نفسه في موضع أعلى فمرن. والمنحنيات ذات المرونة الثابتة في كل مكان موجودة، لكنها مقوسة لا مستقيمة.</p>`,
        )),
        exercise('fgov-q012'),
        takeaways([
          L('Elasticity is %ΔQ ÷ %ΔP. It has no units, so it compares markets fairly.', 'المرونة هي %ΔQ ÷ %ΔP. ولا وحدات لها، فتقارن الأسواق بإنصاف.'),
          L('To work it out, divide each change by its starting value, then divide the quantity’s percentage by the price’s.', 'لحسابها، اقسم كل تغير على قيمته الأولى، ثم اقسم نسبة تغير الكمية على نسبة تغير السعر.'),
          L('|E| > 1 is elastic, |E| < 1 inelastic, |E| = 1 unit elastic. Close substitutes and time make demand more elastic.', '|E| > 1 مرن، و|E| < 1 غير مرن، و|E| = 1 أحادي المرونة. والبدائل القريبة والوقت تجعل الطلب أكثر مرونة.'),
          L('When demand is inelastic, a price rise raises what buyers spend; when it is elastic, spending falls.', 'حين يكون الطلب غير مرن يرفع ارتفاعُ السعر ما ينفقه المشترون، وحين يكون مرنًا ينخفض الإنفاق.'),
          L('Elasticity is measured along one curve. A price and a quantity that rise together usually mean the curve shifted.', 'تُقاس المرونة على منحنى واحد. والسعر والكمية اللذان يرتفعان معًا يعنيان عادة أن المنحنى انتقل.'),
          L('On a straight line, demand is elastic above the midpoint and inelastic below it: |E| falls from left to right.', 'على الخط المستقيم يكون الطلب مرنًا فوق المنتصف وغير مرن تحته: تنخفض |E| من اليسار إلى اليمين.'),
        ]),
      ],
    }),
  ],
  questions,
}
