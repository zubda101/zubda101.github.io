// Firm Level Economics, Unit 2: government intervention: price floors, price ceilings, excise taxes and their
// incidence, and elasticity. It follows the outline and the examples of the course's lectures (module 2), written anew.
// The floor and ceiling use Unit 1's illustrative market (demand 1,400 − 100P, supply 100P − 200); the tax picture
// uses its own: demand P = 6 − 0.03Q, supply P = 2 + 0.01Q, so a $1 tax moves $3 to $3.75 for buyers and $2.75 for sellers.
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
    L('A floor of 10 holds the market in the picture: buyers take 400 units a day and sellers bring 800. If the government buys the rest, what does it spend each day?', 'سعر أدنى قدره 10 يحكم السوق في الرسم: يأخذ المشترون 400 وحدة يوميًا ويجلب البائعون 800. إذا اشترت الحكومة الباقي، فكم تنفق كل يوم؟'),
    [L('4,000: the floor times the 400 left over', '4,000: السعر الأدنى مضروبًا في الـ 400 المتبقية'), L('8,000: the floor times everything sold', '8,000: السعر الأدنى مضروبًا في كل ما بيع'), L('800: the 400 left over times the gap of 2', '800: الـ 400 المتبقية مضروبة في الفرق 2')], 0,
    L('The government pays the full floor price for each unit nobody else buys: 10 × (800 − 400) = 4,000 a day. On the graph it is the rectangle under the floor, between the two quantities.', 'تدفع الحكومة السعر الأدنى كاملًا عن كل وحدة لا يشتريها أحد غيرها: 10 × (800 − 400) = 4,000 يوميًا. وعلى الرسم هي المستطيل تحت السعر الأدنى، بين الكميتين.')),
  mcq(P, W, 3, 'floor-below',
    L('The market price of a good is 8. The government sets a price floor of 6. What happens?', 'سعر السوق لسلعة هو 8. تضع الحكومة سعرًا أدنى قدره 6. ماذا يحدث؟'),
    [L('Nothing: the floor does not bind', 'لا شيء: السعر الأدنى غير مُلزم'), L('A surplus appears', 'يظهر فائض'), L('The price falls to 6', 'ينخفض السعر إلى 6')], 0,
    L('A floor forbids prices below it. The market price of 8 is already above 6, so the law rules out nothing that was happening. A floor bites only when it is set above equilibrium.', 'السعر الأدنى يمنع ما تحته من أسعار. وسعر السوق 8 أعلى أصلًا من 6، فلا يمنع القانون شيئًا كان يحدث. السعر الأدنى لا يؤثر إلا إذا وُضع فوق التوازن.')),
  mcq(P, W, 4, 'ceiling-shortage',
    L('A ceiling of 6 is set in the market in the picture, where the market price is 8. What follows?', 'وُضع سعر أقصى قدره 6 في السوق التي في الرسم، حيث سعر السوق 8. ماذا يتبع ذلك؟'),
    [L('Buyers want 800, sellers offer 400: a shortage of 400', 'يريد المشترون 800 ويعرض البائعون 400: نقص قدره 400'), L('A surplus of 400', 'فائض قدره 400'), L('Nothing, because 6 is below 8', 'لا شيء، لأن 6 أقل من 8')], 0,
    L('A ceiling below equilibrium binds. At 6, more people want the good and fewer sellers offer it, so 400 buyers who would pay 6 go without.', 'السعر الأقصى تحت التوازن مُلزم. عند 6 يريد السلعة أناس أكثر ويعرضها بائعون أقل، فيبقى 400 مشترٍ مستعدون لدفع 6 بلا سلعة.')),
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
    L('A price rises by 20% and the quantity demanded falls by 30%. Demand here is…', 'يرتفع سعر بنسبة 20% وتنخفض الكمية المطلوبة بنسبة 30%. الطلب هنا…'),
    [L('Elastic: |E| = 1.5', 'مرن: |E| = 1.5'), L('Inelastic: |E| = 0.67', 'غير مرن: |E| = 0.67'), L('Unit elastic', 'أحادي المرونة')], 0,
    L('E = −30% ÷ 20% = −1.5. The absolute value, 1.5, is above 1: buyers respond more than in proportion to the price, so demand is elastic.', 'E = −30% ÷ 20% = −1.5. والقيمة المطلقة 1.5 أكبر من 1: يستجيب المشترون أكثر من نسبة تغير السعر، فالطلب مرن.')),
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
          L('The story of milk, cheese and the end of a floor', 'قصة الحليب والجبن ونهاية سعر أدنى'),
        ]),
        html(L(
          `<h3>Two ways to step in</h3><p>Unit 1 left governments out: buyers and sellers alone set the price. Now bring them in. Governments act on markets in two ways.</p><p>The first is to <strong>control the price directly</strong>, by law: a minimum price, called a <strong>price floor</strong>, or a maximum, called a <strong>price ceiling</strong>. The second is to <strong>tax or subsidise</strong> the good, which changes the price indirectly and leaves the market to find the rest.</p>`,
          `<h3>طريقتان للتدخل</h3><p>تركت الوحدة الأولى الحكومات جانبًا: المشترون والبائعون وحدهم يحددون السعر. لنُدخلها الآن. تؤثر الحكومات في الأسواق بطريقتين.</p><p>الأولى هي <strong>التحكم المباشر في السعر</strong> بالقانون: حد أدنى للسعر يسمى <strong>السعر الأدنى</strong>، أو حد أقصى يسمى <strong>السعر الأقصى</strong>. والثانية هي <strong>فرض ضريبة أو تقديم دعم</strong> على السلعة، وهو ما يغير السعر بشكل غير مباشر ويترك للسوق تحديد الباقي.</p>`,
        )),
        html(L(
          `<p>A <strong>subsidy</strong> is simply a negative tax: instead of taking money on each unit, the government adds some. A government that pays 25% of the cost of solar panels for homes is subsidising them. At the other end, taxes on cigarettes and alcohol, often called sin taxes, raise large sums year after year. Lesson 4 explains why: smokers barely cut back when the price goes up.</p>`,
          `<p><strong>الدعم</strong> ببساطة ضريبة سالبة: بدل أن تأخذ الحكومة مالًا عن كل وحدة، تضيف مالًا. والحكومة التي تدفع 25% من تكلفة الألواح الشمسية للمنازل تدعمها. وفي الطرف الآخر، الضرائب على السجائر والكحول، وتسمى غالبًا ضرائب الخطيئة، تجمع مبالغ كبيرة عامًا بعد عام. ويشرح الدرس الرابع السبب: المدخنون لا يقللون إلا قليلًا حين يرتفع السعر.</p>`,
        )),
        exercise('fgov-q001'),
        html(L(
          `<h3>A floor bites only above the market</h3><p>A price floor makes it illegal to sell below a set price. If the floor is below the equilibrium price, it changes nothing: the market price is already higher, so the law forbids something nobody was doing. A floor only <strong>binds</strong> when it is set above equilibrium.</p><p>Take Unit 1’s market, where the price settles at 8 and 600 units a day change hands. Set a floor of 10. Buyers, facing the higher price, want only 400. Sellers, offered 10, bring 800. That leaves 400 units a day that nobody will buy: a <strong>surplus</strong>.</p>`,
          `<h3>السعر الأدنى لا يؤثر إلا فوق سعر السوق</h3><p>السعر الأدنى يجعل البيع تحت سعر معين مخالفًا للقانون. فإذا كان تحت سعر التوازن فلا يغير شيئًا: سعر السوق أعلى منه أصلًا، فيمنع القانون شيئًا لم يكن أحد يفعله. ولا يكون السعر الأدنى <strong>مُلزمًا</strong> إلا إذا وُضع فوق التوازن.</p><p>خذ سوق الوحدة الأولى، حيث يستقر السعر عند 8 ويتداول الناس 600 وحدة يوميًا. ضع سعرًا أدنى قدره 10. يريد المشترون أمام السعر الأعلى 400 فقط. ويجلب البائعون، وقد عُرض عليهم 10، ما مقداره 800. فتبقى 400 وحدة يوميًا لا يشتريها أحد: <strong>فائض</strong>.</p>`,
        )),
        diagram({
          fig: L('Illustration', 'توضيح'),
          title: L('A price floor of 10, and who buys the surplus', 'سعر أدنى قدره 10، ومن يشتري الفائض'),
          src: '/diagrams/fe-price-floor.svg',
          alt: L(
            'Demand and supply cross at 8 and 600 units. A dashed line at 10 meets demand at 400 and supply at 800. A shaded rectangle under the line at 10, between 400 and 800, shows the government’s purchase.',
            'يتقاطع الطلب والعرض عند 8 و600 وحدة. وخط متقطع عند 10 يلتقي الطلب عند 400 والعرض عند 800. ومستطيل مظلل تحت الخط عند 10، بين 400 و800، يبيّن مشتريات الحكومة.',
          ),
          caption: L('The floor (dashed) sits above the market price of 8. Buyers take 400, sellers bring 800. The shaded rectangle, 10 × 400 = 4,000 a day, is what the government pays to buy the surplus. Illustrative numbers.', 'السعر الأدنى (المتقطع) فوق سعر السوق 8. يأخذ المشترون 400، ويجلب البائعون 800. والمستطيل المظلل، 10 × 400 = 4,000 يوميًا، هو ما تدفعه الحكومة لشراء الفائض. أرقام توضيحية.'),
        }),
        html(L(
          `<h3>Someone has to buy the surplus</h3><p>A surplus cannot simply sit there. Sellers with unsold goods would start to undercut one another, and the floor would break. So governments that set floors for farm goods usually promised something more: to buy whatever was left over at the floor price.</p><p>That promise has a price, and it is easy to see on the graph. The government buys the surplus, Qs − Qd, at the floor price. Its bill is the rectangle under the floor, between the two quantities. The higher the floor, the wider the gap and the bigger the bill, which taxpayers pay.</p>`,
          `<h3>لا بد أن يشتري أحد الفائض</h3><p>لا يمكن أن يبقى الفائض مكانه ببساطة. فالبائعون الذين لديهم سلع غير مبيعة سيبدؤون بتخفيض أسعارهم بعضهم أمام بعض، فينكسر السعر الأدنى. لذلك اعتادت الحكومات التي وضعت أسعارًا دنيا لمنتجات المزارع أن تَعِد بشيء إضافي: أن تشتري كل ما يتبقى بالسعر الأدنى.</p><p>ولهذا الوعد ثمن يسهل رؤيته على الرسم. تشتري الحكومة الفائض، Qs − Qd، بالسعر الأدنى. وفاتورتها هي المستطيل تحت السعر الأدنى بين الكميتين. وكلما ارتفع السعر الأدنى اتسعت الفجوة وكبرت الفاتورة، ويدفعها دافعو الضرائب.</p>`,
        )),
        formula('Pfloor × (Qs − Qd)', L('What the government spends to hold a floor: the floor price times the surplus. Here 10 × (800 − 400) = 4,000 a day.', 'ما تنفقه الحكومة للإبقاء على السعر الأدنى: السعر الأدنى مضروبًا في الفائض. هنا 10 × (800 − 400) = 4,000 يوميًا.')),
        exercise('fgov-q002'),
        html(L(
          `<h3>Milk, cheese and the end of a floor</h3><p>For much of the twentieth century the United States held floors under the prices of many farm goods, to steady farmers’ incomes. Most were wound down in later decades. Milk kept its support longer than most.</p><p>To hold the milk floor, the government bought surplus dairy products: butter, powdered milk and cheese. By the early 1980s it was storing vast amounts of cheese in warehouses, and it began handing out “government cheese” to low-income families and food banks. The dairy price support program finally ended under the 2014 farm law.</p>`,
          `<h3>الحليب والجبن ونهاية سعر أدنى</h3><p>طوال معظم القرن العشرين أبقت الولايات المتحدة أسعارًا دنيا لكثير من منتجات المزارع، لتثبيت دخول المزارعين. وأُلغي معظمها تدريجيًا في العقود اللاحقة. وبقي دعم الحليب مدة أطول من معظمها.</p><p>للإبقاء على السعر الأدنى للحليب كانت الحكومة تشتري فائض منتجات الألبان: الزبدة والحليب المجفف والجبن. وبحلول أوائل الثمانينيات كانت تخزن كميات هائلة من الجبن في المستودعات، فبدأت توزع «جبن الحكومة» على الأسر محدودة الدخل وبنوك الطعام. وانتهى برنامج دعم أسعار الألبان أخيرًا بقانون الزراعة لعام 2014.</p>`,
        )),
        html(L(
          `<p>When a floor ends, the price falls back toward the market level. Farmers who had expanded behind the floor, adding cows and barns, must adjust: some shrink, some leave the business. Many countries still hold floors under farm prices today, and face the same surplus question.</p>`,
          `<p>حين ينتهي السعر الأدنى يعود السعر نحو مستوى السوق. والمزارعون الذين توسعوا في حمايته، فأضافوا أبقارًا وحظائر، عليهم أن يتكيفوا: بعضهم يصغر، وبعضهم يخرج من النشاط. ولا تزال دول كثيرة تضع أسعارًا دنيا لمنتجات المزارع اليوم، وتواجه سؤال الفائض نفسه.</p>`,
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
          `<h3>A ceiling bites only below the market</h3><p>A price ceiling makes it illegal to charge more than a set price. It is the mirror image of a floor. Set above the equilibrium price, it changes nothing. Set below it, it <strong>binds</strong>.</p><p>In Unit 1’s market the price settles at 8. Cap it at 6. Buyers, enjoying the lower price, want 800 units a day. Sellers, paid less, offer only 400. Four hundred units a day are wanted and not available: a <strong>shortage</strong>.</p>`,
          `<h3>السعر الأقصى لا يؤثر إلا تحت سعر السوق</h3><p>السعر الأقصى يجعل طلب أكثر من سعر معين مخالفًا للقانون. وهو صورة معكوسة للسعر الأدنى. إذا وُضع فوق سعر التوازن لا يغير شيئًا، وإذا وُضع تحته صار <strong>مُلزمًا</strong>.</p><p>في سوق الوحدة الأولى يستقر السعر عند 8. حدده بسقف 6. يريد المشترون، مستمتعين بالسعر الأقل، 800 وحدة يوميًا. ويعرض البائعون، وقد قل ما يُدفع لهم، 400 فقط. أربعمئة وحدة يوميًا مطلوبة وغير متاحة: <strong>نقص</strong>.</p>`,
        )),
        diagram({
          fig: L('Illustration', 'توضيح'),
          title: L('A price ceiling of 6', 'سعر أقصى قدره 6'),
          src: '/diagrams/fe-price-ceiling.svg',
          alt: L(
            'Demand and supply cross at 8 and 600 units. A dashed line at 6 meets supply at 400 and demand at 800.',
            'يتقاطع الطلب والعرض عند 8 و600 وحدة. وخط متقطع عند 6 يلتقي العرض عند 400 والطلب عند 800.',
          ),
          caption: L('The ceiling (dashed) sits below the market price of 8. Sellers offer 400, buyers want 800: a shortage of 400. Illustrative numbers.', 'السعر الأقصى (المتقطع) تحت سعر السوق 8. يعرض البائعون 400 ويريد المشترون 800: نقص قدره 400. أرقام توضيحية.'),
        }),
        exercise('fgov-q004'),
        html(L(
          `<h3>Rent control</h3><p>The best-known ceiling is rent control. Cities cap rents so that housing stays within reach of ordinary families, a sincere aim. Consider midtown Manhattan, where a one-bedroom flat can rent for more than $4,000 a month. Now imagine a law that caps such rents at $900.</p><p>At $900, many more people want a midtown flat than at $4,000. Owners, for their part, want to offer fewer flats for rent. The graph above predicts the result, and the result is a shortage.</p>`,
          `<h3>تحديد الإيجارات</h3><p>أشهر سعر أقصى هو تحديد الإيجارات. تضع المدن سقفًا للإيجارات كي يبقى السكن في متناول الأسر العادية، وهو هدف صادق. خذ وسط مانهاتن، حيث قد يزيد إيجار شقة بغرفة نوم واحدة على 4,000 دولار في الشهر. ثم تخيل قانونًا يحدد هذه الإيجارات بسقف 900 دولار.</p><p>عند 900 دولار يريد شقة في وسط المدينة أناس أكثر بكثير مما عند 4,000. أما الملاك فيريدون عرض شقق أقل للإيجار. والرسم أعلاه يتوقع النتيجة، والنتيجة نقص.</p>`,
        )),
        html(L(
          `<h3>How owners respond</h3><p>An owner who cannot raise the rent still has choices. She can take the flat off the rental market: sell it, or let a family member live there. She can cut what she spends on it. With a queue of tenants waiting, better upkeep earns her nothing, so the paint peels and repairs wait.</p><p>Builders, seeing capped rents, put up fewer new rental buildings. Each of these responses shrinks the supply of decent flats. Over the years the shortage can grow, even though the law has not changed.</p>`,
          `<h3>كيف يستجيب الملاك</h3><p>المالكة التي لا تستطيع رفع الإيجار لا تزال لديها خيارات. تستطيع أن تسحب الشقة من سوق الإيجار: تبيعها، أو تُسكن فيها أحد أفراد أسرتها. وتستطيع أن تخفض ما تنفقه عليها. ومع طابور من المستأجرين المنتظرين لا تكسبها الصيانة الأفضل شيئًا، فيتقشر الطلاء وتتأخر الإصلاحات.</p><p>والمقاولون، حين يرون الإيجارات محددة، يبنون مباني إيجار جديدة أقل. وكل استجابة من هذه تقلص عرض الشقق اللائقة. ومع السنين قد يكبر النقص، مع أن القانون لم يتغير.</p>`,
        )),
        exercise('fgov-q005'),
        html(L(
          `<h3>Who gets the flat?</h3><p>When the price cannot ration, something else does. Picture a controlled flat at a few hundred dollars a month in a city where similar flats rent for $1,300. Word gets out that it is free, and hundreds of people line up before dawn to apply.</p><p>The owner may choose anyone, and most choose the tenants who look safest: say, a couple with two steady professional incomes. They move in, and over time even pay to upgrade the flat themselves. The low-income family the law was written for is still at the back of the queue.</p>`,
          `<h3>من يحصل على الشقة؟</h3><p>حين لا يستطيع السعر التوزيع يقوم بذلك شيء آخر. تخيل شقة خاضعة لتحديد الإيجار ببضع مئات من الدولارات شهريًا، في مدينة تؤجَّر فيها شقق مشابهة بـ 1,300 دولار. ينتشر خبر أنها فرغت، فيصطف المئات قبل الفجر للتقدم إليها.</p><p>يستطيع المالك أن يختار من يشاء، ومعظم الملاك يختارون المستأجرين الذين يبدون أضمن: لنقل زوجين لكل منهما دخل مهني ثابت. ينتقلان إليها، ومع الوقت يدفعان حتى لتجديد الشقة بأنفسهما. أما الأسرة محدودة الدخل التي كُتب القانون من أجلها فلا تزال في آخر الطابور.</p>`,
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
          `<p>This is Unit 1’s lesson again. Capping a price does not create more flats, any more than free tickets created more seats at Duke. It only moves the rationing from money to queues, connections and falling quality.</p>`,
          `<p>هذا درس الوحدة الأولى مرة أخرى. تحديد السعر بسقف لا يخلق شققًا أكثر، كما أن التذاكر المجانية لم تخلق مقاعد أكثر في ملعب ديوك. إنه ينقل التوزيع فقط من المال إلى الطوابير والمعارف وتراجع الجودة.</p>`,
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
          L('Tax incidence: how the burden splits, and why steep demand puts it on buyers', 'عبء الضريبة: كيف يُقسم، ولماذا يضعه الطلب الحاد على المشترين'),
        ]),
        html(L(
          `<h3>Layers of tax at the pump</h3><p>Look closely at the price of a gallon of gasoline in the United States and you find several taxes stacked inside it. The federal tax has been 18.4 cents a gallon since 1993. Each state adds its own, and some counties and cities add more. A tenth of a cent of the federal tax even goes to a fund for cleaning up leaking underground fuel tanks.</p><p>Two questions follow for any such tax. What happens to the price and the quantity sold? And who really pays it?</p>`,
          `<h3>طبقات من الضرائب عند المضخة</h3><p>انظر جيدًا في سعر غالون البنزين في الولايات المتحدة تجد عدة ضرائب متراكمة داخله. الضريبة الاتحادية 18.4 سنتًا للغالون منذ عام 1993. وتضيف كل ولاية ضريبتها، وتضيف بعض المقاطعات والمدن المزيد. بل إن عُشر سنت من الضريبة الاتحادية يذهب إلى صندوق لتنظيف خزانات الوقود الجوفية المسربة.</p><p>ويتبع أي ضريبة كهذه سؤالان. ماذا يحدث للسعر والكمية المبيعة؟ ومن يدفعها فعلًا؟</p>`,
        )),
        html(L(
          `<h3>An excise tax</h3><p>A tax charged per unit of a good is an <strong>excise tax</strong>: so many cents per gallon, per pack of cigarettes, per bottle, per tyre, per plastic bag. It differs from a sales tax, which takes a percentage of the price. The logic below works for both, but a per-unit tax is the easiest to draw.</p><p>Ask a room of people what a $1 tax does to gasoline selling at $3, and nearly all will say the price goes to $4. That answer is natural, and it is usually wrong.</p>`,
          `<h3>ضريبة على الوحدة</h3><p>الضريبة التي تُفرض على كل وحدة من سلعة هي <strong>ضريبة إنتاج على الوحدة</strong>: عدد من السنتات لكل غالون، أو لكل علبة سجائر، أو لكل زجاجة، أو لكل إطار، أو لكل كيس بلاستيك. وهي تختلف عن ضريبة المبيعات التي تأخذ نسبة من السعر. والمنطق التالي يصلح للاثنتين، لكن الضريبة على الوحدة أسهل في الرسم.</p><p>اسأل قاعة من الناس ماذا تفعل ضريبة دولار بالبنزين الذي يُباع بـ 3 دولارات، وسيقول جميعهم تقريبًا إن السعر يصبح 4 دولارات. وهذا جواب طبيعي، لكنه غالبًا خطأ.</p>`,
        )),
        html(L(
          `<h3>The supply curve moves up by $1</h3><p>Suppose the law collects the tax from the station. Before the tax, the station was willing to sell a given quantity at some price. Now, for that same quantity, it needs that price plus $1, since the $1 goes straight to the government. That is true at every quantity, so the whole supply curve moves up by exactly $1.</p><p>Demand has not moved: drivers want what they wanted at each price. The new equilibrium is where demand meets the new supply curve. In the picture, the price buyers pay rises from $3.00 to $3.75, and the station keeps $2.75 after sending $1 to the government. Sales fall from 100 to 75.</p>`,
          `<h3>منحنى العرض يرتفع دولارًا</h3><p>افترض أن القانون يجبي الضريبة من المحطة. قبل الضريبة كانت المحطة مستعدة لبيع كمية معينة بسعر ما. أما الآن فتحتاج للكمية نفسها ذلك السعر مضافًا إليه دولار، لأن الدولار يذهب مباشرة إلى الحكومة. وهذا صحيح عند كل كمية، فيرتفع منحنى العرض كله بدولار واحد تمامًا.</p><p>الطلب لم يتحرك: يريد السائقون ما كانوا يريدونه عند كل سعر. والتوازن الجديد حيث يلتقي الطلب بمنحنى العرض الجديد. في الرسم يرتفع السعر الذي يدفعه المشترون من 3.00 إلى 3.75 دولارات، وتحتفظ المحطة بـ 2.75 دولار بعد أن ترسل دولارًا إلى الحكومة. وتنخفض المبيعات من 100 إلى 75.</p>`,
        )),
        diagram({
          fig: L('Illustration', 'توضيح'),
          title: L('A $1 tax on gasoline', 'ضريبة دولار على البنزين'),
          src: '/diagrams/fe-tax.svg',
          alt: L(
            'Demand and supply cross at $3 and 100. A dashed supply line, $1 higher, crosses demand at $3.75 and 75. A bar at 75 runs from $2.75 up to $3.75.',
            'يتقاطع الطلب والعرض عند 3 دولارات و100. وخط عرض متقطع أعلى بدولار يقطع الطلب عند 3.75 و75. وعمود عند 75 يمتد من 2.75 إلى 3.75.',
          ),
          caption: L('Supply moves up by the $1 tax (dashed). Buyers now pay 3.75, sellers keep 2.75, and sales fall from 100 to 75. The bar is the $1 that goes to the government. Illustrative numbers; the price axis starts at 2.', 'يرتفع العرض بمقدار ضريبة الدولار (المتقطع). يدفع المشترون الآن 3.75، ويحتفظ البائعون بـ 2.75، وتنخفض المبيعات من 100 إلى 75. والعمود هو الدولار الذي يذهب إلى الحكومة. أرقام توضيحية، ومحور السعر يبدأ من 2.'),
        }),
        exercise('fgov-q007'),
        html(L(
          `<h3>Incidence: who bears the burden</h3><p>The tax is $1, but nobody pays the whole of it. Buyers pay 75 cents more than before: that is the <strong>consumer incidence</strong>. Sellers receive 25 cents less: the <strong>producer incidence</strong>. The two always add up to the tax.</p><p>How it splits depends on the curves. In another market, starting from a $5 price, the same $1 tax might leave buyers paying $5.55 and sellers keeping $4.55: 55 cents on buyers, 45 on sellers. Notice what does not matter: who hands the money to the government. If the law charged drivers instead of stations, the split would be the same.</p>`,
          `<h3>العبء: من يتحمل الضريبة</h3><p>الضريبة دولار، لكن أحدًا لا يدفعها كلها. يدفع المشترون 75 سنتًا أكثر من قبل: وهذا <strong>عبء المستهلك</strong>. ويتلقى البائعون 25 سنتًا أقل: <strong>عبء المنتج</strong>. ومجموعهما دائمًا يساوي الضريبة.</p><p>وطريقة التقسيم تعتمد على المنحنيين. في سوق أخرى تبدأ من سعر 5 دولارات قد تجعل ضريبة الدولار نفسها المشترين يدفعون 5.55 والبائعين يحتفظون بـ 4.55: 55 سنتًا على المشترين و45 على البائعين. ولاحظ ما لا يهم: من يسلّم المال إلى الحكومة. لو فرض القانون الضريبة على السائقين بدل المحطات لكان التقسيم نفسه.</p>`,
        )),
        formula('1.00 = 0.75 + 0.25', L('The $1 tax splits into the rise in what buyers pay (75 cents) and the fall in what sellers keep (25 cents).', 'ضريبة الدولار تنقسم إلى ارتفاع ما يدفعه المشترون (75 سنتًا) وانخفاض ما يحتفظ به البائعون (25 سنتًا).')),
        exercise('fgov-q008'),
        html(L(
          `<h3>Gasoline: when demand is steep</h3><p>Gasoline’s demand curve is very steep. In the short run people still have to drive to work and school, whatever the price. When buyers barely respond, sellers can pass on almost all of a tax. Starting from $3, a $1 tax might take the pump price to about $3.97, with stations keeping $2.97.</p><p>So the people who guessed $4 were nearly right for gasoline, but for the wrong reason: not because a tax always passes through in full, but because this particular demand curve is so steep. Pump prices also swing for other reasons. In the mid-2010s, as crude oil fell, prices in many US towns dropped from over $4 to near $2 within two years.</p>`,
          `<h3>البنزين: حين يكون الطلب حادًا</h3><p>منحنى الطلب على البنزين حاد الانحدار جدًا. في المدى القصير لا يزال الناس مضطرين للقيادة إلى العمل والمدرسة مهما كان السعر. وحين لا يستجيب المشترون إلا قليلًا يستطيع البائعون تمرير الضريبة كلها تقريبًا. فمن سعر 3 دولارات قد ترفع ضريبة الدولار سعر المضخة إلى نحو 3.97، وتحتفظ المحطات بـ 2.97.</p><p>إذن كان من خمّنوا 4 دولارات على حق تقريبًا في حالة البنزين، لكن للسبب الخطأ: ليس لأن الضريبة تمر دائمًا كاملة، بل لأن منحنى الطلب هذا حاد جدًا. وتتقلب أسعار المضخات لأسباب أخرى أيضًا. ففي منتصف العقد الثاني من هذا القرن، مع هبوط النفط الخام، نزلت الأسعار في كثير من البلدات الأمريكية من أكثر من 4 دولارات إلى قرب دولارين في غضون عامين.</p>`,
        )),
        table(
          [L('Market', 'السوق'), L('Before', 'قبل'), L('Buyers pay', 'يدفع المشترون'), L('Sellers keep', 'يحتفظ البائعون')],
          [
            [L('As in the picture', 'كما في الرسم'), L('$3.00', '3.00 دولارات'), L('$3.75', '3.75 دولارات'), L('$2.75', '2.75 دولار')],
            [L('Another market', 'سوق أخرى'), L('$5.00', '5.00 دولارات'), L('$5.55', '5.55 دولارات'), L('$4.55', '4.55 دولارات')],
            [L('Gasoline, steep demand', 'البنزين، طلب حاد'), L('$3.00', '3.00 دولارات'), L('$3.97', '3.97 دولارات'), L('$2.97', '2.97 دولار')],
          ],
        ),
        box('analogy', L('Any cost works the same way', 'أي تكلفة تعمل بالطريقة نفسها'), L(
          `<p>A tax is just one kind of cost per unit. A rise in the minimum wage, or in the price of crude oil, also moves the supply curve up. And again the price rises by less than the cost increase, unless demand is very steep.</p>`,
          `<p>الضريبة مجرد نوع من التكلفة على كل وحدة. ورفع الحد الأدنى للأجور، أو ارتفاع سعر النفط الخام، يرفع منحنى العرض أيضًا. ومرة أخرى يرتفع السعر بأقل من زيادة التكلفة، إلا إذا كان الطلب حادًا جدًا.</p>`,
        )),
        exercise('fgov-q009'),
        takeaways([
          L('An excise tax is charged per unit. It moves the supply curve up by exactly the tax.', 'ضريبة الإنتاج تُفرض على كل وحدة. وترفع منحنى العرض بمقدار الضريبة تمامًا.'),
          L('The price buyers pay usually rises by less than the tax, and the quantity sold falls.', 'السعر الذي يدفعه المشترون يرتفع عادة بأقل من الضريبة، وتنخفض الكمية المبيعة.'),
          L('Consumer incidence plus producer incidence equals the tax. The curves, not the law, decide the split.', 'عبء المستهلك مع عبء المنتج يساويان الضريبة. والمنحنيان، لا القانون، يقرران التقسيم.'),
          L('The steeper demand is, the more of the tax falls on buyers. For gasoline it is nearly all.', 'كلما كان الطلب أحد وقع جزء أكبر من الضريبة على المشترين. وفي البنزين يقع كله تقريبًا.'),
        ]),
      ],
    }),
    section({
      id: 'elasticity',
      lessons: ['elasticity'],
      label: L('Lesson 4', 'الدرس 4'),
      nav: L('Elasticity', 'المرونة'),
      title: L('Elasticity: how much buyers respond', 'المرونة: بأي قدر يستجيب المشترون'),
      standfirst: L('A number for “steep” and “flat”: how to measure the response of buyers to a price change, and why it changes along a straight line.', 'رقم يعبّر عن «الحاد» و«المسطح»: كيف نقيس استجابة المشترين لتغير السعر، ولماذا تتغير على الخط المستقيم.'),
      blocks: [
        objectives([
          L('Why slope is not a good measure of response, and what elasticity measures instead', 'لماذا لا يصلح الميل مقياسًا للاستجابة، وماذا تقيس المرونة بدلًا منه'),
          L('Elastic, inelastic and unit elastic demand', 'الطلب المرن وغير المرن وأحادي المرونة'),
          L('Why elasticity is about one curve, not changes over time', 'لماذا تخص المرونة منحنى واحدًا، لا التغيرات عبر الزمن'),
          L('Why elasticity changes along a straight demand line', 'لماذا تتغير المرونة على خط طلب مستقيم'),
        ]),
        html(L(
          `<h3>Why slope is not enough</h3><p>Lesson 3 kept saying “steep” and “flat”. Economists want a number for that. The slope of the curve will not do, because it depends on units: measure gasoline in litres instead of gallons, or prices in cents instead of dollars, and the slope changes though nothing real has.</p><p>Percentages have no units. So the measure is the <strong>price elasticity of demand</strong>: the percentage change in quantity demanded divided by the percentage change in price. If a 10% price rise cuts the quantity by 5%, the elasticity is −5% ÷ 10% = −0.5.</p>`,
          `<h3>لماذا لا يكفي الميل</h3><p>ظل الدرس الثالث يقول «حاد» و«مسطح». والاقتصاديون يريدون رقمًا لذلك. ميل المنحنى لا يصلح، لأنه يعتمد على الوحدات: قِس البنزين باللترات بدل الغالونات، أو الأسعار بالسنتات بدل الدولارات، فيتغير الميل مع أن شيئًا حقيقيًا لم يتغير.</p><p>أما النسب المئوية فلا وحدات لها. لذلك يكون المقياس <strong>مرونة الطلب السعرية</strong>: نسبة التغير في الكمية المطلوبة مقسومة على نسبة التغير في السعر. فإذا خفض ارتفاع السعر بنسبة 10% الكمية بنسبة 5%، كانت المرونة −5% ÷ 10% = −0.5.</p>`,
        )),
        formula('E = %ΔQ ÷ %ΔP', L('Elasticity is the percentage change in quantity demanded divided by the percentage change in price. For demand it is always negative.', 'المرونة هي نسبة التغير في الكمية المطلوبة مقسومة على نسبة التغير في السعر. وهي في الطلب سالبة دائمًا.')),
        html(L(
          `<h3>A puzzle: tuition up, applications up</h3><p>Suppose a large public university raises its tuition by about 70% over ten years, and applications keep rising. Has the law of demand failed? No. Elasticity, like the law of demand, compares prices along one curve, with everything else held the same.</p><p>Over ten years much else changed. More young people finished school, and the value of a degree in the job market rose. Demand shifted right while the price went up. To measure how buyers respond to price alone, you must hold those other forces still, which is exactly what statisticians try to do.</p>`,
          `<h3>لغز: الرسوم ترتفع والطلبات ترتفع</h3><p>افترض أن جامعة حكومية كبيرة رفعت رسومها الدراسية بنحو 70% خلال عشر سنوات، واستمرت طلبات الالتحاق في الارتفاع. هل سقط قانون الطلب؟ لا. فالمرونة، مثل قانون الطلب، تقارن الأسعار على منحنى واحد مع بقاء كل شيء آخر على حاله.</p><p>وخلال عشر سنوات تغير الكثير. أنهى الدراسة الثانوية شباب أكثر، وارتفعت قيمة الشهادة في سوق العمل. انتقل الطلب إلى اليمين بينما ارتفع السعر. ولقياس استجابة المشترين للسعر وحده يجب تثبيت هذه القوى الأخرى، وهذا بالضبط ما يحاول الإحصائيون فعله.</p>`,
        )),
        exercise('fgov-q010'),
        html(L(
          `<h3>Elastic, inelastic, unit elastic</h3><p>Because demand slopes down, its elasticity is always negative, so economists usually drop the sign and look at the absolute value, |E|. If |E| is greater than 1, demand is <strong>elastic</strong>: buyers respond more than in proportion to the price. If |E| is less than 1, it is <strong>inelastic</strong>. If |E| equals 1, it is <strong>unit elastic</strong>.</p><p>Economists have estimated elasticities for beer, tomatoes, corn, gasoline and crude oil, among many others. Short-run demand for gasoline is a classic inelastic case. That is why a tax on it raises money so reliably, and why most of the tax lands on drivers.</p>`,
          `<h3>مرن، وغير مرن، وأحادي المرونة</h3><p>لأن الطلب ينحدر إلى الأسفل فمرونته سالبة دائمًا، لذا يُسقط الاقتصاديون الإشارة عادة وينظرون إلى القيمة المطلقة |E|. إذا كانت |E| أكبر من 1 فالطلب <strong>مرن</strong>: يستجيب المشترون أكثر من نسبة تغير السعر. وإذا كانت أقل من 1 فهو <strong>غير مرن</strong>. وإذا ساوت 1 فهو <strong>أحادي المرونة</strong>.</p><p>قدّر الاقتصاديون المرونة للبيرة والطماطم والذرة والبنزين والنفط الخام وغيرها كثير. والطلب على البنزين في المدى القصير مثال كلاسيكي على الطلب غير المرن. ولهذا تجمع الضريبة عليه المال بثبات، ولهذا يقع معظمها على السائقين.</p>`,
        )),
        table(
          [L('Absolute value', 'القيمة المطلقة'), L('Name', 'الاسم'), L('What buyers do when the price rises 10%', 'ما يفعله المشترون حين يرتفع السعر 10%')],
          [
            [L('|E| > 1', '|E| > 1'), L('Elastic', 'مرن'), L('Cut back by more than 10%', 'يقللون بأكثر من 10%')],
            [L('|E| = 1', '|E| = 1'), L('Unit elastic', 'أحادي المرونة'), L('Cut back by exactly 10%', 'يقللون بنسبة 10% تمامًا')],
            [L('|E| < 1', '|E| < 1'), L('Inelastic', 'غير مرن'), L('Cut back by less than 10%', 'يقللون بأقل من 10%')],
          ],
        ),
        exercise('fgov-q011'),
        html(L(
          `<h3>Elasticity changes along a straight line</h3><p>Here is a surprise. Rewrite the definition with the changes spelled out, and it becomes two parts multiplied together: ΔQ ÷ ΔP, and P ÷ Q. On a straight line, the first part never changes. The second part does. Near the top of the line the price is high and the quantity low, so P ÷ Q is large; near the bottom it is small.</p><p>So one straight demand line is elastic in its upper half, inelastic in its lower half, and unit elastic exactly at its midpoint. In the picture the elasticity is 2.5 at a price of 10, 1 at 7, and 0.4 at 4, all on the same line.</p>`,
          `<h3>المرونة تتغير على الخط المستقيم</h3><p>وهنا مفاجأة. أعد كتابة التعريف مع توضيح التغيرات، فيصبح جزأين مضروبين معًا: ΔQ ÷ ΔP، وP ÷ Q. على الخط المستقيم لا يتغير الجزء الأول أبدًا. أما الثاني فيتغير. قرب أعلى الخط يكون السعر مرتفعًا والكمية منخفضة، فيكون P ÷ Q كبيرًا، وقرب أسفله يكون صغيرًا.</p><p>إذن خط الطلب المستقيم الواحد مرن في نصفه الأعلى، وغير مرن في نصفه الأسفل، وأحادي المرونة عند منتصفه تمامًا. في الرسم تكون المرونة 2.5 عند سعر 10، و1 عند 7، و0.4 عند 4، وكلها على الخط نفسه.</p>`,
        )),
        formula('E = (ΔQ ÷ ΔP) × (P ÷ Q)', L('On the line Q = 1,400 − 100P, ΔQ ÷ ΔP is always −100. At a price of 10: −100 × 10 ÷ 400 = −2.5.', 'على الخط Q = 1,400 − 100P تكون ΔQ ÷ ΔP دائمًا −100. عند سعر 10: −100 × 10 ÷ 400 = −2.5.')),
        diagram({
          fig: L('Illustration', 'توضيح'),
          title: L('One line, three elasticities', 'خط واحد وثلاث مرونات'),
          src: '/diagrams/fe-elasticity.svg',
          alt: L(
            'A straight demand line from a price of 14 down to 1,400 units. Marked points: elasticity 2.5 at a price of 10 and 400 units, 1 at 7 and 700, and 0.4 at 4 and 1,000.',
            'خط طلب مستقيم من سعر 14 نزولًا إلى 1,400 وحدة. نقاط مُعلَّمة: مرونة 2.5 عند سعر 10 و400 وحدة، و1 عند 7 و700، و0.4 عند 4 و1,000.',
          ),
          caption: L('The blue numbers are the absolute elasticity at each point. Above the midpoint (7) demand is elastic, below it inelastic. Illustrative numbers.', 'الأرقام الزرقاء هي القيمة المطلقة للمرونة عند كل نقطة. فوق المنتصف (7) يكون الطلب مرنًا، وتحته غير مرن. أرقام توضيحية.'),
        }),
        box('mistake', L('“A steep line is inelastic everywhere”', '«الخط الحاد غير مرن في كل مكان»'), L(
          `<p>When we draw a “steep” or a “flat” demand curve, we are really showing a small stretch of a longer straight line. A steep stretch near the bottom of its line is inelastic; the same line further up is elastic. Curves with the same elasticity everywhere do exist, but they are bowed, not straight.</p>`,
          `<p>حين نرسم منحنى طلب «حادًا» أو «مسطحًا» فنحن في الحقيقة نعرض جزءًا صغيرًا من خط مستقيم أطول. والجزء الحاد قرب أسفل خطه غير مرن، أما الخط نفسه في موضع أعلى فمرن. والمنحنيات ذات المرونة الثابتة في كل مكان موجودة، لكنها مقوسة لا مستقيمة.</p>`,
        )),
        exercise('fgov-q012'),
        takeaways([
          L('Elasticity is %ΔQ ÷ %ΔP. It has no units, so it compares markets fairly.', 'المرونة هي %ΔQ ÷ %ΔP. ولا وحدات لها، فتقارن الأسواق بإنصاف.'),
          L('|E| > 1 is elastic, |E| < 1 inelastic, |E| = 1 unit elastic.', '|E| > 1 مرن، و|E| < 1 غير مرن، و|E| = 1 أحادي المرونة.'),
          L('Elasticity is measured along one curve. A price and a quantity that rise together usually mean the curve shifted.', 'تُقاس المرونة على منحنى واحد. والسعر والكمية اللذان يرتفعان معًا يعنيان عادة أن المنحنى انتقل.'),
          L('On a straight line, demand is elastic above the midpoint and inelastic below it.', 'على الخط المستقيم يكون الطلب مرنًا فوق المنتصف وغير مرن تحته.'),
        ]),
      ],
    }),
  ],
  questions,
}
