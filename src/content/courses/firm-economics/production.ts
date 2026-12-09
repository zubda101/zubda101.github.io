// Original course content for Firm Level Economics, Unit 3: firms, production and costs. The stories come from public
// sources named in the text. Wadi Farm is fictional: 1 to 7 workers make 12, 28, 40, 48, 54, 58, 61 crates a day in one
// greenhouse; fixed cost $120 a day, wage $48. Unit 4 uses the same numbers.
import type { Module } from '../../types'
import { L, box, cover, diagram, exercise, formula, html, mcq, objectives, section, table, takeaways } from '../../helpers'

const W = 'production'
const P = 'fprd'

const questions = [
  mcq(P, W, 1, 'short-run',
    L('A bakery is in the second year of a five-year lease. Which of these is a short-run decision?', 'مخبز في السنة الثانية من عقد إيجار مدته خمس سنوات. أي هذه القرارات قرار على المدى القصير؟'),
    [L('Hiring an extra baker for the weekend', 'توظيف خباز إضافي لعطلة نهاية الأسبوع'), L('Moving to a bigger shop', 'الانتقال إلى محل أكبر'), L('Opening a second bakery across town', 'افتتاح مخبز ثانٍ في الطرف الآخر من المدينة')], 0,
    L('In the short run at least one input is fixed, here the shop under its lease. The bakery can still change how many people it employs; changing the shop itself is a long-run decision.', 'على المدى القصير يكون مُدخل واحد على الأقل ثابتًا، وهنا المحل المؤجر بعقد. يستطيع المخبز أن يغير عدد من يوظفهم، أما تغيير المحل نفسه فقرار على المدى الطويل.')),
  mcq(P, W, 2, 'price-taker',
    L('Which firm is closest to a price taker?', 'أي هذه المنشآت أقرب إلى أن تكون آخذة للسعر؟'),
    [L('A wheat farmer selling at the national market price', 'مزارع قمح يبيع بسعر السوق الوطني'), L('The only water company in a city', 'شركة المياه الوحيدة في مدينة'), L('One of three mobile network operators', 'واحدة من ثلاث شركات اتصالات متنقلة')], 0,
    L('Thousands of farmers sell the same wheat, so none can charge more than the market price and sell anything. The water company is a monopoly, and three mobile operators are an oligopoly: each can set its own prices.', 'آلاف المزارعين يبيعون القمح نفسه، فلا يستطيع أحدهم أن يطلب أكثر من سعر السوق ويبيع شيئًا. أما شركة المياه فمحتكرة، وشركات الاتصالات الثلاث احتكار قلة: كل منها تستطيع تحديد أسعارها.')),
  mcq(P, W, 3, 'hire-rule',
    L('The price of a crate falls to $5; the wage stays $48 a day. How many workers should Wadi Farm hire?', 'انخفض سعر الصندوق إلى 5 دولارات، وبقي الأجر 48 دولارًا في اليوم. كم عاملًا يجب أن توظف مزرعة الوادي؟'),
    [L('3', '3'), L('5', '5'), L('1', '1')], 0,
    L('At $5 the value of each worker’s extra crates is 60, 80, 60, 40… dollars. The first three add more than their $48 wage; the fourth adds only $40, so the farm stops at three.', 'عند 5 دولارات تكون قيمة الصناديق الإضافية لكل عامل 60 و80 و60 و40 دولارًا… الثلاثة الأوائل يضيفون أكثر من أجرهم البالغ 48 دولارًا، والرابع لا يضيف إلا 40، فتتوقف المزرعة عند ثلاثة.')),
  mcq(P, W, 4, 'input-mix',
    L('One more worker costs $48 a day and adds 8 crates. One more machine costs $40 a day and adds 4 crates. Where should the next dollar go?', 'عامل إضافي يكلف 48 دولارًا في اليوم ويضيف 8 صناديق. وآلة إضافية تكلف 40 دولارًا في اليوم وتضيف 4 صناديق. أين يجب أن يذهب الدولار التالي؟'),
    [L('To the worker: about 0.17 crates per dollar against 0.1', 'إلى العامل: نحو 0.17 صندوق لكل دولار مقابل 0.1'), L('To the machine, because machines are cheaper', 'إلى الآلة، لأن الآلات أرخص'), L('It makes no difference', 'لا فرق')], 0,
    L('Compare extra output per dollar: 8 ÷ 48 ≈ 0.17 crates for the worker, 4 ÷ 40 = 0.1 for the machine. The cheaper input is not the better buy; the one that adds more per dollar is.', 'قارن الناتج الإضافي لكل دولار: 8 ÷ 48 ≈ 0.17 صندوق للعامل، و4 ÷ 40 = 0.1 للآلة. المُدخل الأرخص ليس الشراء الأفضل، بل الذي يضيف أكثر لكل دولار.')),
  mcq(P, W, 5, 'diminishing',
    L('Why does each worker after the second add fewer crates at Wadi Farm?', 'لماذا يضيف كل عامل بعد الثاني صناديق أقل في مزرعة الوادي؟'),
    [L('They all share the same fixed greenhouse', 'لأنهم جميعًا يتقاسمون البيت المحمي الثابت نفسه'), L('Later workers are less skilled', 'لأن العمال اللاحقين أقل مهارة'), L('Wages rise as more people are hired', 'لأن الأجور ترتفع كلما وُظف عدد أكبر')], 0,
    L('All the workers are equally good and paid the same. What limits them is the fixed input: the same rows, paths and pump shared by more people. That is the law of diminishing marginal returns.', 'العمال كلهم متساوون في المهارة والأجر. ما يحدّهم هو المُدخل الثابت: الصفوف والممرات والمضخة نفسها يتقاسمها عدد أكبر من الناس. هذا هو قانون تناقص الغلة الحدية.')),
  mcq(P, W, 6, 'total-cost',
    L('At 40 crates (3 workers), what is Wadi Farm’s total cost per day?', 'عند 40 صندوقًا (3 عمال)، ما التكلفة الكلية لمزرعة الوادي في اليوم؟'),
    [L('$264', '264 دولارًا'), L('$144', '144 دولارًا'), L('$120', '120 دولارًا')], 0,
    L('Total cost = fixed cost + variable cost = $120 + 3 × $48 = $120 + $144 = $264. The $144 alone is the variable cost; the $120 alone is the fixed cost.', 'التكلفة الكلية = الثابتة + المتغيرة = 120 + 3 × 48 = 120 + 144 = 264 دولارًا. والـ 144 وحدها هي التكلفة المتغيرة، والـ 120 وحدها هي الثابتة.')),
  mcq(P, W, 7, 'atc',
    L('At 54 crates Wadi Farm’s total cost is $360. What is its average total cost?', 'عند 54 صندوقًا تبلغ التكلفة الكلية لمزرعة الوادي 360 دولارًا. ما متوسط التكلفة الكلية؟'),
    [L('About $6.67 a crate', 'نحو 6.67 دولار للصندوق'), L('About $4.44 a crate', 'نحو 4.44 دولار للصندوق'), L('About $2.22 a crate', 'نحو 2.22 دولار للصندوق')], 0,
    L('Average total cost = total cost ÷ crates = 360 ÷ 54 ≈ $6.67. Of that, $240 ÷ 54 ≈ $4.44 is average variable cost and $120 ÷ 54 ≈ $2.22 is average fixed cost.', 'متوسط التكلفة الكلية = التكلفة الكلية ÷ الصناديق = 360 ÷ 54 ≈ 6.67 دولار. منها 240 ÷ 54 ≈ 4.44 متوسط التكلفة المتغيرة، و120 ÷ 54 ≈ 2.22 متوسط التكلفة الثابتة.')),
  mcq(P, W, 8, 'afc-gap',
    L('On a graph, why does the gap between average total cost and average variable cost shrink as output grows?', 'على الرسم، لماذا تضيق المسافة بين متوسط التكلفة الكلية ومتوسط التكلفة المتغيرة كلما زاد الإنتاج؟'),
    [L('The gap is average fixed cost, and the same fixed cost is spread over more crates', 'لأن المسافة هي متوسط التكلفة الثابتة، والتكلفة الثابتة نفسها تتوزع على صناديق أكثر'), L('Fixed costs fall when the farm produces more', 'لأن التكاليف الثابتة تنخفض حين تنتج المزرعة أكثر'), L('Variable costs stop rising', 'لأن التكاليف المتغيرة تتوقف عن الارتفاع')], 0,
    L('Average total cost = average fixed cost + average variable cost, so the gap is average fixed cost. The $120 itself never changes, but divided by more crates it gets smaller: $10 at 12 crates, $2.22 at 54.', 'متوسط التكلفة الكلية = متوسط الثابتة + متوسط المتغيرة، فالمسافة هي متوسط التكلفة الثابتة. الـ 120 دولارًا لا تتغير أبدًا، لكنها مقسومة على صناديق أكثر تصغر: 10 دولارات عند 12 صندوقًا، و2.22 عند 54.')),
  mcq(P, W, 9, 'mc-calc',
    L('Going from 48 to 54 crates costs Wadi Farm one more worker, $48. What is the marginal cost of a crate in that step?', 'الانتقال من 48 إلى 54 صندوقًا يكلف مزرعة الوادي عاملًا إضافيًا، أي 48 دولارًا. ما التكلفة الحدية للصندوق في هذه الخطوة؟'),
    [L('$8', '8 دولارات'), L('$6.67', '6.67 دولار'), L('$48', '48 دولارًا')], 0,
    L('Marginal cost = change in total cost ÷ change in quantity = $48 ÷ 6 crates = $8. $6.67 is the average total cost at 54 crates, a different number for a different question.', 'التكلفة الحدية = التغير في التكلفة الكلية ÷ التغير في الكمية = 48 ÷ 6 صناديق = 8 دولارات. أما 6.67 فهو متوسط التكلفة الكلية عند 54 صندوقًا، رقم مختلف لسؤال مختلف.')),
  mcq(P, W, 10, 'mc-shape',
    L('Why does Wadi Farm’s marginal cost rise beyond 28 crates?', 'لماذا ترتفع التكلفة الحدية لمزرعة الوادي بعد 28 صندوقًا؟'),
    [L('Each extra worker adds fewer crates for the same wage', 'لأن كل عامل إضافي يضيف صناديق أقل بالأجر نفسه'), L('The fixed cost rises with output', 'لأن التكلفة الثابتة ترتفع مع الإنتاج'), L('Tomato prices rise', 'لأن أسعار الطماطم ترتفع')], 0,
    L('Marginal cost = wage ÷ marginal product. The wage stays $48, but after the second worker the extra crates fall: 12, 8, 6, 4, 3. Dividing the same $48 by fewer crates gives a higher cost per crate.', 'التكلفة الحدية = الأجر ÷ الناتج الحدي. الأجر يبقى 48 دولارًا، لكن الصناديق الإضافية تنخفض بعد العامل الثاني: 12 و8 و6 و4 و3. وقسمة الـ 48 نفسها على صناديق أقل تعطي تكلفة أعلى للصندوق.')),
  mcq(P, W, 11, 'mc-average',
    L('The marginal cost of the next crate is below the current average total cost. What happens to average total cost when it is produced?', 'التكلفة الحدية للصندوق التالي أقل من متوسط التكلفة الكلية الحالي. ماذا يحدث لمتوسط التكلفة الكلية حين يُنتَج؟'),
    [L('It falls', 'ينخفض'), L('It rises', 'يرتفع'), L('It stays the same', 'يبقى كما هو')], 0,
    L('Adding a number below the average pulls the average down, as a low exam grade lowers your average. That is why marginal cost crosses each average curve at its lowest point.', 'إضافة رقم أقل من المتوسط تسحب المتوسط إلى الأسفل، كما تخفض درجة امتحان منخفضة معدلك. ولهذا تقطع التكلفة الحدية كل منحنى متوسط عند أدنى نقطة فيه.')),
]

export const production: Module = {
  id: W,
  courseId: 'firm-economics',
  order: 3,
  cover: cover(L('Unit 3', 'الوحدة 3'), L('What does it cost to make one more?', 'كم يكلّف إنتاج وحدة إضافية؟'), L('≈ 60 min', '≈ 60 دقيقة')),
  sections: [
    section({
      id: 'production-function',
      lessons: ['production-function'],
      label: L('Lesson 1', 'الدرس 1'),
      nav: L('The production function', 'دالة الإنتاج'),
      title: L('From inputs to output', 'من المدخلات إلى الناتج'),
      standfirst: L('Amazon’s warehouse robots, what an economist means by a production function, and the kind of firm this course follows.', 'روبوتات مستودعات Amazon، وما يقصده الاقتصادي بدالة الإنتاج، ونوع المنشأة الذي يتابعه هذا المساق.'),
      blocks: [
        objectives([
          L('What an economist means by a production function', 'ما يقصده الاقتصادي بدالة الإنتاج'),
          L('Inputs, the short run and the long run', 'المدخلات، والمدى القصير، والمدى الطويل'),
          L('The kinds of firms economists study, and the one this course follows', 'أنواع المنشآت التي يدرسها الاقتصاديون، والنوع الذي يتابعه المساق'),
          L('Wadi Farm, our running example', 'مزرعة الوادي، مثالنا المستمر'),
        ]),
        html(L(
          `<h3>The story: shelves that walk</h3><p>In 2012 Amazon paid $775 million for Kiva Systems, a company whose small orange robots slide under whole shelves of goods and carry them to a worker, instead of the worker walking the aisles to the shelves. By 2023 Amazon said it had more than 750,000 robots working alongside its staff. The warehouses do what they always did: they turn goods on shelves into packed orders. What changed is the mix of people, machines and buildings used to do it, and how many orders that mix can produce in an hour.</p><p>Units 1 and 2 looked at markets from the outside. From here on we step inside one firm and ask how it turns inputs into output, what that costs, and, in Unit 4, how much it should produce.</p>`,
          `<h3>القصة: رفوف تمشي</h3><p>في 2012 دفعت Amazon مبلغ 775 مليون دولار لشراء Kiva Systems، وهي شركة تنزلق روبوتاتها البرتقالية الصغيرة تحت رفوف كاملة من البضائع وتحملها إلى العامل، بدل أن يمشي العامل بين الممرات إلى الرفوف. وبحلول 2023 قالت Amazon إن لديها أكثر من 750,000 روبوت يعمل إلى جانب موظفيها. المستودعات تفعل ما كانت تفعله دائمًا: تحوّل البضائع على الرفوف إلى طلبات مغلفة. ما تغير هو مزيج الناس والآلات والمباني المستخدم لذلك، وكم طلبًا يستطيع هذا المزيج إنتاجه في الساعة.</p><p>نظرت الوحدتان 1 و2 إلى الأسواق من الخارج. ومن هنا ندخل منشأة واحدة ونسأل كيف تحوّل المدخلات إلى ناتج، وكم يكلف ذلك، ثم في الوحدة 4: كم يجب أن تنتج.</p>`,
        )),
        html(L(
          `<h3>The production function</h3><p>To an economist, a firm is a machine for turning <strong>inputs</strong> into <strong>output</strong>. The inputs are labor (people’s time and skill), capital (machines, buildings, software, robots), land and natural resources, and materials. The <strong>production function</strong> says the most output a firm can make from each combination of inputs, with the know-how it has. A firm that wastes inputs, leaving robots idle or workers waiting, is producing less than its production function allows.</p><p>Technology changes the function itself. Amazon’s robots did not just add machines; with them, the same number of people and square meters could ship more orders. That is what economists mean when they say productivity rose.</p><h3>The short run and the long run</h3><p>Some inputs can change quickly, others can’t. In the <strong>short run</strong> at least one input is fixed: a factory, a lease, a greenhouse, a fleet of planes. The firm can only change the others, usually labor and materials. In the <strong>long run</strong> every input can change: the firm can build a second factory, sign a new lease, or replace people with robots, or robots with people.</p><p>These are not calendar lengths. A food truck’s long run may be a few weeks, the time to buy a second truck; a chipmaker’s is several years, the time to build a new factory.</p>`,
          `<h3>دالة الإنتاج</h3><p>المنشأة عند الاقتصادي آلة لتحويل <strong>المدخلات</strong> إلى <strong>ناتج</strong>. والمدخلات هي العمل (وقت الناس ومهاراتهم)، ورأس المال (الآلات والمباني والبرمجيات والروبوتات)، والأرض والموارد الطبيعية، والمواد. و<strong>دالة الإنتاج</strong> تقول أقصى ناتج تستطيع المنشأة صنعه من كل مزيج من المدخلات، بالمعرفة التي تملكها. والمنشأة التي تهدر مدخلاتها، فتترك الروبوتات بلا عمل أو العمال في انتظار، تنتج أقل مما تسمح به دالة إنتاجها.</p><p>والتكنولوجيا تغير الدالة نفسها. فروبوتات Amazon لم تضف آلات فحسب، بل صار العدد نفسه من الناس والأمتار المربعة يشحن بها طلبات أكثر. هذا ما يقصده الاقتصاديون حين يقولون إن الإنتاجية ارتفعت.</p><h3>المدى القصير والمدى الطويل</h3><p>بعض المدخلات يمكن تغييرها بسرعة، وبعضها لا. على <strong>المدى القصير</strong> يكون مُدخل واحد على الأقل ثابتًا: مصنع، أو عقد إيجار، أو بيت محمي، أو أسطول طائرات. ولا تستطيع المنشأة إلا تغيير الباقي، وهو عادة العمل والمواد. وعلى <strong>المدى الطويل</strong> يمكن تغيير كل المدخلات: تستطيع المنشأة بناء مصنع ثانٍ، أو توقيع عقد إيجار جديد، أو استبدال الناس بالروبوتات، أو الروبوتات بالناس.</p><p>وهذه ليست مُددًا في التقويم. فالمدى الطويل لعربة طعام قد يكون بضعة أسابيع، هي الوقت اللازم لشراء عربة ثانية، أما لصانع الرقائق فهو عدة سنوات، هي الوقت اللازم لبناء مصنع جديد.</p>`,
        )),
        exercise('fprd-q001'),
        html(L(
          `<h3>Types of firms</h3><p>Economists sort firms in two ways. The first is by <strong>who owns them</strong>: a sole owner, a partnership, or a company whose owners have <strong>limited liability</strong>, meaning they can lose what they put in but not their homes. The legal form changes taxes and paperwork, but the economic goal is the same: profit for the owners.</p><p>The second way matters more for this course: <strong>the market a firm sells in</strong>, and how much control that gives it over its price.</p>`,
          `<h3>أنواع المنشآت</h3><p>يصنف الاقتصاديون المنشآت بطريقتين. الأولى حسب <strong>من يملكها</strong>: مالك فرد، أو شراكة، أو شركة لأصحابها <strong>مسؤولية محدودة</strong>، أي يمكن أن يخسروا ما وضعوه فيها لكن لا يخسرون بيوتهم. والشكل القانوني يغير الضرائب والأوراق، لكن الهدف الاقتصادي واحد: الربح للمالكين.</p><p>والطريقة الثانية أهم لهذا المساق: <strong>السوق التي تبيع فيها المنشأة</strong>، وكم تمنحها من تحكم في سعرها.</p>`,
        )),
        table(
          [L('Market type', 'نوع السوق'), L('Sellers', 'البائعون'), L('Product', 'المنتج'), L('Control over price', 'التحكم في السعر'), L('Example', 'مثال')],
          [
            [L('Perfect competition', 'المنافسة الكاملة'), L('Very many', 'كثيرون جدًا'), L('Identical', 'متطابق'), L('None: a price taker', 'لا شيء: آخذ للسعر'), L('Wheat, tomatoes at a wholesale market', 'القمح، والطماطم في سوق الجملة')],
            [L('Monopolistic competition', 'المنافسة الاحتكارية'), L('Many', 'كثيرون'), L('A little different', 'مختلف قليلًا'), L('A little', 'قليل'), L('Restaurants, hair salons', 'المطاعم، وصالونات الحلاقة')],
            [L('Oligopoly', 'احتكار القلة'), L('A few large ones', 'قلة كبار'), L('Same or different', 'متشابه أو مختلف'), L('Some, while watching rivals', 'بعض التحكم، مع مراقبة المنافسين'), L('Mobile operators, aircraft makers', 'شركات الاتصالات، وصانعو الطائرات')],
            [L('Monopoly', 'الاحتكار'), L('One', 'واحد'), L('No close substitute', 'بلا بديل قريب'), L('A lot', 'كبير'), L('A city’s water company', 'شركة المياه في مدينة')],
          ],
        ),
        html(L(
          `<p>This course follows the first kind: a firm in perfect competition, a <strong>price taker</strong>. It is the simplest case, because the firm faces one question only, how much to produce at the market price, and the logic it uses carries over to all the others.</p>`,
          `<p>يتابع هذا المساق النوع الأول: منشأة في منافسة كاملة، أي <strong>آخذ للسعر</strong>. إنها أبسط حالة، لأن المنشأة تواجه سؤالًا واحدًا فقط: كم تنتج بسعر السوق، والمنطق الذي تستخدمه ينتقل إلى كل الأنواع الأخرى.</p>`,
        )),
        box('example', L('Our running example: Wadi Farm (fictional)', 'مثالنا المستمر: مزرعة الوادي (خيالية)'), L(
          `<p>Wadi Farm grows tomatoes in one greenhouse in the Jordan Valley and sells them by the crate at the central wholesale market. Hundreds of farms sell the same tomatoes there, so Wadi Farm takes the day’s price as given. In the short run its greenhouse, irrigation and pumps are fixed; what it can change from day to day is how many workers it hires. With the same greenhouse, here is what each number of workers can pick and pack in a day:</p>`,
          `<p>تزرع مزرعة الوادي الطماطم في بيت محمي واحد في غور الأردن، وتبيعها بالصندوق في سوق الجملة المركزي. ومئات المزارع تبيع الطماطم نفسها هناك، فتأخذ مزرعة الوادي سعر اليوم كما هو. وعلى المدى القصير يكون البيت المحمي ونظام الري والمضخات ثابتة، وما تستطيع تغييره من يوم إلى يوم هو عدد العمال الذين توظفهم. وبالبيت المحمي نفسه، هذا ما يستطيع كل عدد من العمال قطفه وتعبئته في اليوم:</p>`,
        )),
        table(
          [L('Workers', 'العمال'), L('0', '0'), L('1', '1'), L('2', '2'), L('3', '3'), L('4', '4'), L('5', '5'), L('6', '6'), L('7', '7')],
          [[L('Crates a day', 'الصناديق يوميًا'), L('0', '0'), L('12', '12'), L('28', '28'), L('40', '40'), L('48', '48'), L('54', '54'), L('58', '58'), L('61', '61')]],
        ),
        diagram({
          fig: L('Illustration', 'توضيح'),
          title: L('Wadi Farm’s production function', 'دالة الإنتاج لمزرعة الوادي'),
          src: '/diagrams/fe-total-product.svg',
          alt: L(
            'A curve of crates a day against workers from 1 to 7. It rises steeply to 28 crates with 2 workers, then flattens: 54 crates with 5 workers and 61 with 7.',
            'منحنى الصناديق اليومية مقابل العمال من 1 إلى 7. يصعد بحدة إلى 28 صندوقًا مع عاملين، ثم يتسطح: 54 صندوقًا مع 5 عمال و61 مع 7.',
          ),
          caption: L('Bottom: workers. Side: crates a day. Output keeps rising with each worker, but more and more slowly. Lesson 2 explains why. Illustrative numbers for a fictional farm.', 'في الأسفل: العمال. على الجانب: الصناديق يوميًا. يستمر الناتج في الارتفاع مع كل عامل، لكن ببطء متزايد. والدرس 2 يشرح السبب. أرقام توضيحية لمزرعة خيالية.'),
        }),
        html(L(
          `<p>The rest of the course runs on these eight numbers. Keep them in mind: in the next lessons they become costs, and in Unit 4, the farm’s decision about how much to sell.</p>`,
          `<p>بقية المساق تعمل على هذه الأرقام الثمانية. احفظها في ذهنك: في الدروس القادمة تصبح تكاليف، وفي الوحدة 4 قرار المزرعة بشأن الكمية التي تبيعها.</p>`,
        )),
        exercise('fprd-q002'),
        takeaways([
          L('A production function gives the most output from each mix of inputs; technology changes it.', 'دالة الإنتاج تعطي أقصى ناتج من كل مزيج من المدخلات، والتكنولوجيا تغيرها.'),
          L('Short run: at least one input is fixed. Long run: every input can change.', 'المدى القصير: مُدخل واحد على الأقل ثابت. المدى الطويل: كل المدخلات قابلة للتغيير.'),
          L('Firms are sorted by ownership and by market: from price takers to monopolies.', 'تُصنف المنشآت حسب الملكية وحسب السوق: من الآخذة للسعر إلى المحتكرة.'),
          L('This course follows a price taker, Wadi Farm (fictional).', 'يتابع المساق منشأة آخذة للسعر، هي مزرعة الوادي (خيالية).'),
        ]),
      ],
    }),
    section({
      id: 'behavior-rule',
      lessons: ['behavior-rule'],
      label: L('Lesson 2', 'الدرس 2'),
      nav: L('The behavior rule and diminishing returns', 'قاعدة السلوك وتناقص الغلة'),
      title: L('Think at the margin', 'فكّر عند الحد'),
      standfirst: L('The one rule behind every decision in this course, how a firm uses it to hire and to mix inputs, and why the tenth worker adds less than the second.', 'القاعدة الوحيدة وراء كل قرار في هذا المساق، وكيف تستخدمها المنشأة لتوظف وتمزج مدخلاتها، ولماذا يضيف العامل العاشر أقل من الثاني.'),
      blocks: [
        objectives([
          L('The firm’s goal: the largest possible profit', 'هدف المنشأة: أكبر ربح ممكن'),
          L('The behavior rule: compare the extra benefit with the extra cost', 'قاعدة السلوك: قارن المنفعة الإضافية بالتكلفة الإضافية'),
          L('Using the rule to hire workers and to mix inputs', 'استخدام القاعدة لتوظيف العمال ولمزج المدخلات'),
          L('The law of diminishing marginal returns', 'قانون تناقص الغلة الحدية'),
        ]),
        html(L(
          `<h3>The goal: profit</h3><p>Economists assume a firm aims to make the largest possible <strong>profit</strong>: its revenue minus all its costs, including the opportunity costs from Unit 1. Real firms care about other things too, such as growth, reputation, or a founder’s pride. But profit is what keeps a firm alive, and assuming firms chase it predicts what they do remarkably well.</p><h3>The behavior rule</h3><p>How do you find the largest profit? Not by asking big questions such as “is this greenhouse a good business?”, but by asking small ones, again and again. The <strong>behavior rule</strong>:</p><p><strong>Do more of something as long as the extra benefit of one more unit is at least its extra cost. Stop when the next unit would cost more than it brings.</strong></p><p>Economists call the “one more” the <strong>margin</strong>, and the extra cost and benefit <strong>marginal</strong> cost and benefit. The rule works for any decision that comes in steps: one more worker, one more crate, one more hour of opening, one more advert. Every decision in the rest of this course is this rule, applied to a different step.</p>`,
          `<h3>الهدف: الربح</h3><p>يفترض الاقتصاديون أن المنشأة تهدف إلى أكبر <strong>ربح</strong> ممكن: إيرادها ناقص كل تكاليفها، بما فيها تكاليف الفرصة البديلة من الوحدة 1. والمنشآت الحقيقية تهتم بأشياء أخرى أيضًا، مثل النمو أو السمعة أو اعتزاز المؤسس. لكن الربح هو ما يبقي المنشأة حية، وافتراض أنها تسعى إليه يتنبأ بما تفعله بدقة لافتة.</p><h3>قاعدة السلوك</h3><p>كيف تجد أكبر ربح؟ لا بطرح أسئلة كبيرة مثل «هل هذا البيت المحمي عمل جيد؟»، بل بطرح أسئلة صغيرة، مرة بعد مرة. <strong>قاعدة السلوك</strong>:</p><p><strong>افعل المزيد من شيء ما دامت المنفعة الإضافية لوحدة واحدة أخرى لا تقل عن تكلفتها الإضافية. وتوقف حين تكلف الوحدة التالية أكثر مما تجلب.</strong></p><p>ويسمي الاقتصاديون «الوحدة الأخرى» <strong>الحد</strong>، والتكلفة والمنفعة الإضافيتين التكلفة والمنفعة <strong>الحديتين</strong>. وتعمل القاعدة مع أي قرار يأتي على خطوات: عامل إضافي، صندوق إضافي، ساعة عمل إضافية للمحل، إعلان إضافي. وكل قرار في بقية هذا المساق هو هذه القاعدة، مطبقة على خطوة مختلفة.</p>`,
        )),
        html(L(
          `<h3>The rule, applied to hiring</h3><p>Each worker’s <strong>marginal product</strong> is the extra output that worker adds. At Wadi Farm, with the day’s price at $10 a crate and a wage of $48 a day, the farm compares what each worker’s extra crates sell for, the <strong>value of the marginal product</strong>, with the wage:</p>`,
          `<h3>القاعدة مطبقة على التوظيف</h3><p><strong>الناتج الحدي</strong> لكل عامل هو الناتج الإضافي الذي يضيفه. وفي مزرعة الوادي، وسعر اليوم 10 دولارات للصندوق والأجر 48 دولارًا في اليوم، تقارن المزرعة ثمن الصناديق الإضافية لكل عامل، أي <strong>قيمة الناتج الحدي</strong>، بالأجر:</p>`,
        )),
        table(
          [L('Workers', 'العمال'), L('Crates a day', 'الصناديق يوميًا'), L('Marginal product (crates)', 'الناتج الحدي (صناديق)'), L('Value at $10 a crate ($)', 'القيمة بسعر 10 دولارات للصندوق (دولار)'), L('Worth the $48 wage?', 'هل يستحق أجر 48 دولارًا؟')],
          [
            [L('1', '1'), L('12', '12'), L('12', '12'), L('120', '120'), L('Yes', 'نعم')],
            [L('2', '2'), L('28', '28'), L('16', '16'), L('160', '160'), L('Yes', 'نعم')],
            [L('3', '3'), L('40', '40'), L('12', '12'), L('120', '120'), L('Yes', 'نعم')],
            [L('4', '4'), L('48', '48'), L('8', '8'), L('80', '80'), L('Yes', 'نعم')],
            [L('5', '5'), L('54', '54'), L('6', '6'), L('60', '60'), L('Yes', 'نعم')],
            [L('6', '6'), L('58', '58'), L('4', '4'), L('40', '40'), L('No', 'لا')],
            [L('7', '7'), L('61', '61'), L('3', '3'), L('30', '30'), L('No', 'لا')],
          ],
        ),
        html(L(
          `<p>The fifth worker brings in $60 of tomatoes for a $48 wage, so the farm gains $12 by hiring them. The sixth would bring in only $40, so hiring them would lose $8. The rule says: hire five. Notice that the answer depends on the price. If tomatoes fetch less, each worker’s crates are worth less, and the farm hires fewer.</p>`,
          `<p>العامل الخامس يجلب طماطم بـ 60 دولارًا مقابل أجر 48، فتكسب المزرعة 12 دولارًا بتوظيفه. أما السادس فلا يجلب إلا 40 دولارًا، فتوظيفه يخسر 8 دولارات. والقاعدة تقول: وظّف خمسة. ولاحظ أن الجواب يعتمد على السعر. فإذا بيعت الطماطم بأقل، صارت صناديق كل عامل أقل قيمة، فتوظف المزرعة عددًا أقل.</p>`,
        )),
        exercise('fprd-q003'),
        html(L(
          `<h3>The rule, applied to the mix of inputs</h3><p>The same rule decides between inputs. Suppose Wadi Farm could also rent a small harvesting cart. One more worker adds 6 crates for $48, one crate for every $8. If the cart adds 6 crates for $30 a day, one crate for every $5, the cart is the better buy. So the farm spends the next dollar where it buys the most extra output, and keeps shifting until the last dollar on each input adds the same amount:</p>`,
          `<h3>القاعدة مطبقة على مزيج المدخلات</h3><p>والقاعدة نفسها تختار بين المدخلات. افترض أن مزرعة الوادي تستطيع أيضًا استئجار عربة حصاد صغيرة. العامل الإضافي يضيف 6 صناديق مقابل 48 دولارًا، أي صندوقًا لكل 8 دولارات. فإذا أضافت العربة 6 صناديق مقابل 30 دولارًا في اليوم، أي صندوقًا لكل 5 دولارات، فالعربة هي الشراء الأفضل. فتنفق المزرعة الدولار التالي حيث يشتري أكبر ناتج إضافي، وتستمر في التحويل حتى يضيف آخر دولار على كل مُدخل المقدار نفسه:</p>`,
        )),
        formula('MPL ÷ w = MPK ÷ r', L('MPL is the marginal product of labor and w the wage; MPK is the marginal product of capital and r its rental price. When the two sides are equal, no switch between inputs can make more for the same money.', 'حيث MPL الناتج الحدي للعمل وw الأجر، وMPK الناتج الحدي لرأس المال وr سعر استئجاره. وحين يتساوى الطرفان، لا يستطيع أي تحويل بين المدخلات أن يصنع أكثر بالمال نفسه.')),
        html(L(
          `<p>This is the long-run version of Amazon’s story. As robots became cheaper and better, the extra output per dollar spent on them rose, so the mix in its warehouses shifted toward robots, while the people who stayed did more of the work robots do badly.</p>`,
          `<p>وهذه هي الصيغة الطويلة المدى لقصة Amazon. فكلما صارت الروبوتات أرخص وأفضل، ارتفع الناتج الإضافي لكل دولار يُنفق عليها، فتحول المزيج في مستودعاتها نحو الروبوتات، بينما صار من بقي من الناس يقومون أكثر بالأعمال التي تؤديها الروبوتات بشكل سيئ.</p>`,
        )),
        exercise('fprd-q004'),
        html(L(
          `<h3>The law of diminishing marginal returns</h3><p>Look again at the marginal product column: 12, 16, then 12, 8, 6, 4, 3. The second worker adds more than the first, because two people can split the work, one picking and one packing. But from the third worker on, each adds less than the one before. Not because later workers are lazier: they are all equally good and equally paid. It is because they all share one fixed greenhouse, with the same rows, the same narrow paths and the same pump.</p><p>This is the <strong>law of diminishing marginal returns</strong>: when you keep adding a variable input to a fixed one, the extra output from each additional unit eventually falls. Keep going, and it can even turn negative, when people get in each other’s way.</p>`,
          `<h3>قانون تناقص الغلة الحدية</h3><p>انظر مرة أخرى إلى عمود الناتج الحدي: 12، ثم 16، ثم 12 و8 و6 و4 و3. العامل الثاني يضيف أكثر من الأول، لأن شخصين يستطيعان تقسيم العمل، أحدهما يقطف والآخر يعبئ. لكن من العامل الثالث فصاعدًا، يضيف كل منهم أقل من الذي قبله. ليس لأن العمال اللاحقين أكسل، فهم جميعًا بالمهارة نفسها والأجر نفسه، بل لأنهم جميعًا يتقاسمون بيتًا محميًا واحدًا ثابتًا، بالصفوف نفسها والممرات الضيقة نفسها والمضخة نفسها.</p><p>هذا هو <strong>قانون تناقص الغلة الحدية</strong>: حين تستمر في إضافة مُدخل متغير إلى مُدخل ثابت، ينخفض في النهاية الناتج الإضافي من كل وحدة إضافية. وإذا استمررت، قد يصبح سالبًا، حين يعيق الناس بعضهم بعضًا.</p>`,
        )),
        diagram({
          fig: L('Illustration', 'توضيح'),
          title: L('What each worker adds', 'ما يضيفه كل عامل'),
          src: '/diagrams/fe-marginal-product.svg',
          alt: L(
            'Seven bars for workers 1 to 7: 12, 16, 12, 8, 6, 4 and 3 extra crates. The first two bars are light, the rest dark and falling.',
            'سبعة أعمدة للعمال من 1 إلى 7: 12 و16 و12 و8 و6 و4 و3 صناديق إضافية. أول عمودين فاتحان، والباقي داكنة ومتناقصة.',
          ),
          caption: L('Bottom: the 1st to the 7th worker. Bars: the extra crates each one adds. Light bars: the gain from splitting the work. Dark bars: diminishing marginal returns. Illustrative numbers for a fictional farm.', 'في الأسفل: العامل الأول حتى السابع. الأعمدة: الصناديق الإضافية التي يضيفها كل منهم. الأعمدة الفاتحة: مكسب تقسيم العمل. الأعمدة الداكنة: تناقص الغلة الحدية. أرقام توضيحية لمزرعة خيالية.'),
        }),
        html(L(
          `<p>Offices know the same law. In 1975 Fred Brooks, who had managed one of IBM’s largest software projects, wrote that adding people to a late software project makes it later: newcomers must be trained, and every extra person adds conversations. The fixed input there is the project itself, its code and its plan. Diminishing returns is a short-run law: it holds while something stays fixed. In the long run Wadi Farm could build a second greenhouse, and a software team could split the project.</p>`,
          `<p>والمكاتب تعرف القانون نفسه. ففي 1975 كتب فريد بروكس، الذي أدار أحد أكبر مشاريع البرمجيات في IBM، أن إضافة أشخاص إلى مشروع برمجيات متأخر تزيده تأخرًا: فالقادمون الجدد يحتاجون إلى تدريب، وكل شخص إضافي يضيف محادثات. والمُدخل الثابت هناك هو المشروع نفسه، بشيفرته وخطته. وتناقص الغلة قانون للمدى القصير: يصح ما دام شيء ما ثابتًا. أما على المدى الطويل فتستطيع مزرعة الوادي بناء بيت محمي ثانٍ، ويستطيع فريق البرمجيات تقسيم المشروع.</p>`,
        )),
        exercise('fprd-q005'),
        takeaways([
          L('Firms are assumed to seek the largest profit: revenue minus all costs.', 'يُفترض أن المنشآت تسعى إلى أكبر ربح: الإيراد ناقص كل التكاليف.'),
          L('The behavior rule: do more while the extra benefit is at least the extra cost.', 'قاعدة السلوك: افعل المزيد ما دامت المنفعة الإضافية لا تقل عن التكلفة الإضافية.'),
          L('Hire while the value of a worker’s marginal product is at least the wage; mix inputs so the last dollar on each adds the same.', 'وظّف ما دامت قيمة الناتج الحدي للعامل لا تقل عن الأجر، وامزج المدخلات بحيث يضيف آخر دولار على كل منها المقدار نفسه.'),
          L('With an input fixed, each extra unit of another input eventually adds less: diminishing marginal returns.', 'مع ثبات مُدخل ما، تضيف كل وحدة إضافية من مُدخل آخر أقل في النهاية: تناقص الغلة الحدية.'),
        ]),
      ],
    }),
    section({
      id: 'cost-curves',
      lessons: ['cost-curves'],
      label: L('Lesson 3', 'الدرس 3'),
      nav: L('Total and average cost curves', 'منحنيات التكلفة الكلية والمتوسطة'),
      title: L('The cost families', 'عائلات التكلفة'),
      standfirst: L('From crates to dollars: the total cost family, the average cost family, and the shapes their curves take.', 'من الصناديق إلى الدولارات: عائلة التكلفة الكلية، وعائلة التكلفة المتوسطة، والأشكال التي تأخذها منحنياتهما.'),
      blocks: [
        objectives([
          L('How production turns into costs', 'كيف يتحول الإنتاج إلى تكاليف'),
          L('The total cost family: fixed, variable and total cost', 'عائلة التكلفة الكلية: الثابتة والمتغيرة والكلية'),
          L('The average cost family, and why its curves are shaped as they are', 'عائلة التكلفة المتوسطة، ولماذا تأخذ منحنياتها أشكالها'),
          L('What each curve tells a manager', 'ماذا يقول كل منحنى للمدير'),
        ]),
        html(L(
          `<h3>The story: $20 billion before the first chip</h3><p>A new factory for the most advanced computer chips can cost $20 billion or more before a single chip comes out of it: the building, the clean rooms, the machines. Once it runs, each extra chip costs a tiny fraction of that. Chip factories are an extreme case of a cost structure every firm has: some costs are there whatever the output, and others grow with every unit made. How those costs add up, and how they divide by the number of units, decides the prices a firm needs to survive.</p><p>Wadi Farm’s numbers are smaller, but the structure is the same.</p>`,
          `<h3>القصة: 20 مليار دولار قبل أول رقاقة</h3><p>قد يكلف مصنع جديد لأكثر رقائق الحاسوب تقدمًا 20 مليار دولار أو أكثر قبل أن تخرج منه رقاقة واحدة: المبنى، والغرف النظيفة، والآلات. وحين يعمل، تكلف كل رقاقة إضافية جزءًا ضئيلًا من ذلك. مصانع الرقائق حالة متطرفة لبنية تكاليف تملكها كل منشأة: بعض التكاليف موجودة مهما كان الإنتاج، وبعضها يكبر مع كل وحدة تُصنع. وكيف تُجمع هذه التكاليف، وكيف تُقسم على عدد الوحدات، يقرر الأسعار التي تحتاجها المنشأة كي تبقى.</p><p>أرقام مزرعة الوادي أصغر، لكن البنية نفسها.</p>`,
        )),
        html(L(
          `<h3>The total cost family</h3><ul><li><strong>Total fixed cost</strong> does not change with output in the short run. Wadi Farm pays $120 a day for the greenhouse lease, the pumps and the irrigation, whether it picks 61 crates or none.</li><li><strong>Total variable cost</strong> rises with output. Here it is the wages: $48 a day for each worker.</li><li><strong>Total cost</strong> is the two added together.</li></ul>`,
          `<h3>عائلة التكلفة الكلية</h3><ul><li><strong>التكلفة الثابتة الكلية</strong> لا تتغير مع الإنتاج على المدى القصير. تدفع مزرعة الوادي 120 دولارًا يوميًا لإيجار البيت المحمي والمضخات والري، سواء قطفت 61 صندوقًا أم لم تقطف شيئًا.</li><li><strong>التكلفة المتغيرة الكلية</strong> ترتفع مع الإنتاج. وهي هنا الأجور: 48 دولارًا يوميًا لكل عامل.</li><li><strong>التكلفة الكلية</strong> هي مجموع الاثنتين.</li></ul>`,
        )),
        formula('TC = TFC + TVC', L('Total cost = total fixed cost + total variable cost. With 3 workers: 120 + 3 × 48 = 264.', 'التكلفة الكلية = التكلفة الثابتة الكلية + التكلفة المتغيرة الكلية. مع 3 عمال: 120 + 3 × 48 = 264.')),
        table(
          [L('Crates a day', 'الصناديق يوميًا'), L('Workers', 'العمال'), L('Fixed cost ($)', 'التكلفة الثابتة (دولار)'), L('Variable cost ($)', 'التكلفة المتغيرة (دولار)'), L('Total cost ($)', 'التكلفة الكلية (دولار)')],
          [
            [L('0', '0'), L('0', '0'), L('120', '120'), L('0', '0'), L('120', '120')],
            [L('12', '12'), L('1', '1'), L('120', '120'), L('48', '48'), L('168', '168')],
            [L('28', '28'), L('2', '2'), L('120', '120'), L('96', '96'), L('216', '216')],
            [L('40', '40'), L('3', '3'), L('120', '120'), L('144', '144'), L('264', '264')],
            [L('48', '48'), L('4', '4'), L('120', '120'), L('192', '192'), L('312', '312')],
            [L('54', '54'), L('5', '5'), L('120', '120'), L('240', '240'), L('360', '360')],
            [L('58', '58'), L('6', '6'), L('120', '120'), L('288', '288'), L('408', '408')],
            [L('61', '61'), L('7', '7'), L('120', '120'), L('336', '336'), L('456', '456')],
          ],
        ),
        diagram({
          fig: L('Illustration', 'توضيح'),
          title: L('The total cost family', 'عائلة التكلفة الكلية'),
          src: '/diagrams/fe-total-cost.svg',
          alt: L(
            'Three cost lines against crates a day. Fixed cost is flat at 120. Variable cost starts at 0 and rises, slowly at first and then faster. Total cost follows the same shape, 120 higher: 216 at 28 crates and 312 at 48.',
            'ثلاثة خطوط تكلفة مقابل الصناديق اليومية. التكلفة الثابتة أفقية عند 120. والمتغيرة تبدأ من 0 وترتفع، ببطء أولًا ثم أسرع. والكلية تتبع الشكل نفسه أعلى بـ 120: 216 عند 28 صندوقًا و312 عند 48.',
          ),
          caption: L('Flat light line: fixed cost. Blue curve: variable cost. Dark curve: total cost, the variable cost lifted by the fixed 120. Bottom: crates a day. Illustrative numbers for a fictional farm.', 'الخط الفاتح الأفقي: التكلفة الثابتة. المنحنى الأزرق: التكلفة المتغيرة. المنحنى الداكن: التكلفة الكلية، أي المتغيرة مرفوعة بالثابتة البالغة 120. في الأسفل: الصناديق يوميًا. أرقام توضيحية لمزرعة خيالية.'),
        }),
        html(L(
          `<p>Notice the shape of variable cost: it climbs slowly at first, then faster and faster. Each step costs the same $48, but after the second worker each step buys fewer crates. That is diminishing marginal returns from Lesson 2, seen from the cost side. Total cost has exactly the same shape, lifted by the $120 that is paid anyway.</p>`,
          `<p>لاحظ شكل التكلفة المتغيرة: تصعد ببطء في البداية، ثم أسرع فأسرع. كل خطوة تكلف 48 دولارًا نفسها، لكن بعد العامل الثاني تشتري كل خطوة صناديق أقل. هذا هو تناقص الغلة الحدية من الدرس 2، مرئيًا من جانب التكلفة. وللتكلفة الكلية الشكل نفسه تمامًا، مرفوعًا بالـ 120 دولارًا التي تُدفع على أي حال.</p>`,
        )),
        exercise('fprd-q006'),
        html(L(
          `<h3>The average cost family</h3><p>Managers often think per unit: what does one crate cost us? Divide each member of the total family by the number of crates and you get the average family:</p><ul><li><strong>Average fixed cost</strong> = fixed cost ÷ crates.</li><li><strong>Average variable cost</strong> = variable cost ÷ crates.</li><li><strong>Average total cost</strong> = total cost ÷ crates = average fixed cost + average variable cost.</li></ul>`,
          `<h3>عائلة التكلفة المتوسطة</h3><p>كثيرًا ما يفكر المديرون بالوحدة: كم يكلفنا الصندوق الواحد؟ اقسم كل فرد من عائلة التكلفة الكلية على عدد الصناديق، تحصل على عائلة التكلفة المتوسطة:</p><ul><li><strong>متوسط التكلفة الثابتة</strong> = التكلفة الثابتة ÷ الصناديق.</li><li><strong>متوسط التكلفة المتغيرة</strong> = التكلفة المتغيرة ÷ الصناديق.</li><li><strong>متوسط التكلفة الكلية</strong> = التكلفة الكلية ÷ الصناديق = متوسط الثابتة + متوسط المتغيرة.</li></ul>`,
        )),
        table(
          [L('Crates a day', 'الصناديق يوميًا'), L('Average fixed cost ($)', 'متوسط التكلفة الثابتة (دولار)'), L('Average variable cost ($)', 'متوسط التكلفة المتغيرة (دولار)'), L('Average total cost ($)', 'متوسط التكلفة الكلية (دولار)')],
          [
            [L('12', '12'), L('10.00', '10.00'), L('4.00', '4.00'), L('14.00', '14.00')],
            [L('28', '28'), L('4.29', '4.29'), L('3.43', '3.43'), L('7.71', '7.71')],
            [L('40', '40'), L('3.00', '3.00'), L('3.60', '3.60'), L('6.60', '6.60')],
            [L('48', '48'), L('2.50', '2.50'), L('4.00', '4.00'), L('6.50', '6.50')],
            [L('54', '54'), L('2.22', '2.22'), L('4.44', '4.44'), L('6.67', '6.67')],
            [L('58', '58'), L('2.07', '2.07'), L('4.97', '4.97'), L('7.03', '7.03')],
            [L('61', '61'), L('1.97', '1.97'), L('5.51', '5.51'), L('7.48', '7.48')],
          ],
        ),
        diagram({
          fig: L('Illustration', 'توضيح'),
          title: L('The average cost family', 'عائلة التكلفة المتوسطة'),
          src: '/diagrams/fe-average-cost.svg',
          alt: L(
            'Three curves against crates a day. Average fixed cost falls all the way. Average variable cost is U-shaped, lowest at 3.43 at 28 crates. Average total cost is U-shaped, lowest at 6.50 at 48 crates; a short bar at 48 crates spans the gap between the two U-shaped curves.',
            'ثلاثة منحنيات مقابل الصناديق اليومية. متوسط التكلفة الثابتة ينخفض طوال الوقت. ومتوسط التكلفة المتغيرة على شكل حرف U، أدناه 3.43 عند 28 صندوقًا. ومتوسط التكلفة الكلية على شكل حرف U، أدناه 6.50 عند 48 صندوقًا، وشريط قصير عند 48 صندوقًا يغطي المسافة بين المنحنيين.',
          ),
          caption: L('Grey curve: average fixed cost. Light curve: average variable cost, lowest (3.43) at 28 crates. Blue curve: average total cost, lowest (6.50) at 48. Dark bar: the gap between them, which is average fixed cost. Illustrative numbers for a fictional farm.', 'المنحنى الرمادي: متوسط التكلفة الثابتة. المنحنى الفاتح: متوسط التكلفة المتغيرة، أدناه (3.43) عند 28 صندوقًا. المنحنى الأزرق: متوسط التكلفة الكلية، أدناه (6.50) عند 48. الشريط الداكن: المسافة بينهما، وهي متوسط التكلفة الثابتة. أرقام توضيحية لمزرعة خيالية.'),
        }),
        html(L(
          `<p>Each curve has a shape with a reason:</p><ul><li><strong>Average fixed cost always falls.</strong> The same $120 spread over more crates: $10 a crate at 12, under $2 at 61. This is why firms with large fixed costs, like chipmakers, push hard for volume.</li><li><strong>Average variable cost is U-shaped.</strong> It falls while workers split the work, is lowest at 28 crates ($3.43), and rises once diminishing returns take over.</li><li><strong>Average total cost is U-shaped too,</strong> lowest at 48 crates ($6.50). It is the sum of the other two, so the gap between it and average variable cost is average fixed cost, and that gap narrows as output grows.</li></ul><p>For a manager, average total cost answers “what price covers all our costs at this output?”, and average variable cost answers “what price covers the costs we could avoid by not producing?” Unit 4 shows why both questions matter, and when each one decides.</p>`,
          `<p>ولكل منحنى شكل له سبب:</p><ul><li><strong>متوسط التكلفة الثابتة ينخفض دائمًا.</strong> الـ 120 دولارًا نفسها موزعة على صناديق أكثر: 10 دولارات للصندوق عند 12، وأقل من دولارين عند 61. ولهذا تضغط المنشآت ذات التكاليف الثابتة الكبيرة، مثل صانعي الرقائق، بقوة نحو الحجم.</li><li><strong>متوسط التكلفة المتغيرة على شكل حرف U.</strong> ينخفض ما دام العمال يقسمون العمل، ويبلغ أدناه عند 28 صندوقًا (3.43 دولار)، ثم يرتفع حين يسيطر تناقص الغلة.</li><li><strong>ومتوسط التكلفة الكلية على شكل حرف U أيضًا،</strong> وأدناه عند 48 صندوقًا (6.50 دولار). وهو مجموع الاثنين الآخرين، فالمسافة بينه وبين متوسط التكلفة المتغيرة هي متوسط التكلفة الثابتة، وتضيق هذه المسافة كلما زاد الإنتاج.</li></ul><p>وبالنسبة للمدير، يجيب متوسط التكلفة الكلية عن سؤال «أي سعر يغطي كل تكاليفنا عند هذا الإنتاج؟»، ويجيب متوسط التكلفة المتغيرة عن سؤال «أي سعر يغطي التكاليف التي نستطيع تجنبها إن لم ننتج؟». والوحدة 4 تبين لماذا يهم السؤالان، ومتى يقرر كل منهما.</p>`,
        )),
        exercise('fprd-q007'),
        exercise('fprd-q008'),
        takeaways([
          L('Total cost = fixed cost + variable cost; fixed cost is paid whatever the output in the short run.', 'التكلفة الكلية = الثابتة + المتغيرة، والثابتة تُدفع مهما كان الإنتاج على المدى القصير.'),
          L('Variable cost climbs faster and faster because of diminishing marginal returns.', 'التكلفة المتغيرة تصعد أسرع فأسرع بسبب تناقص الغلة الحدية.'),
          L('Average fixed cost always falls; average variable and average total cost are U-shaped.', 'متوسط التكلفة الثابتة ينخفض دائمًا، ومتوسطا التكلفة المتغيرة والكلية على شكل حرف U.'),
          L('The gap between average total and average variable cost is average fixed cost, and it narrows with output.', 'المسافة بين متوسط التكلفة الكلية ومتوسط المتغيرة هي متوسط التكلفة الثابتة، وتضيق مع الإنتاج.'),
        ]),
      ],
    }),
    section({
      id: 'marginal-cost',
      lessons: ['marginal-cost'],
      label: L('Lesson 4', 'الدرس 4'),
      nav: L('Marginal cost and its shape', 'التكلفة الحدية وشكلها'),
      title: L('The cost of one more', 'تكلفة الوحدة الإضافية'),
      standfirst: L('The cost curve that matters most for decisions, why it falls and then climbs, and why it cuts the averages at their lowest points.', 'منحنى التكلفة الأهم في القرارات، ولماذا ينخفض ثم يصعد، ولماذا يقطع منحنيي المتوسط عند أدنى نقطة فيهما.'),
      blocks: [
        objectives([
          L('Marginal cost, and how to calculate it', 'التكلفة الحدية، وكيف تحسبها'),
          L('Why marginal cost first falls, then rises', 'لماذا تنخفض التكلفة الحدية أولًا ثم ترتفع'),
          L('The link between marginal cost and marginal product', 'العلاقة بين التكلفة الحدية والناتج الحدي'),
          L('Why marginal cost crosses the average curves at their lowest points', 'لماذا تقطع التكلفة الحدية منحنيي المتوسط عند أدنى نقطة فيهما'),
        ]),
        html(L(
          `<h3>The definition</h3><p>Of all the cost curves, one matters most for decisions, because the behavior rule of Lesson 2 is written in it: <strong>marginal cost</strong>, the extra cost of producing one more unit. You find it by dividing the change in total cost by the change in quantity.</p>`,
          `<h3>التعريف</h3><p>من بين كل منحنيات التكلفة، هناك منحنى واحد هو الأهم في القرارات، لأن قاعدة السلوك في الدرس 2 مكتوبة به: <strong>التكلفة الحدية</strong>، أي التكلفة الإضافية لإنتاج وحدة واحدة أخرى. وتجدها بقسمة التغير في التكلفة الكلية على التغير في الكمية.</p>`,
        )),
        formula('MC = ΔTC ÷ ΔQ', L('Δ means “the change in”. From 40 to 48 crates total cost rises from 264 to 312: MC = 48 ÷ 8 = 6 a crate.', 'حيث Δ تعني «التغير في». من 40 إلى 48 صندوقًا ترتفع التكلفة الكلية من 264 إلى 312: MC = 48 ÷ 8 = 6 للصندوق.')),
        html(L(
          `<p>Fixed cost plays no part in it. The $120 is the same at every output, so it never changes when output changes: the change in total cost is just the change in variable cost. A higher rent makes every crate more expensive on average, but not the next one. At Wadi Farm each step is one more worker, $48, so marginal cost is $48 divided by the extra crates that worker brings:</p>`,
          `<p>والتكلفة الثابتة لا دور لها فيها. فالـ 120 دولارًا واحدة عند كل إنتاج، فلا تتغير أبدًا حين يتغير الإنتاج: التغير في التكلفة الكلية هو فقط التغير في التكلفة المتغيرة. والإيجار الأعلى يجعل كل صندوق أغلى في المتوسط، لكنه لا يجعل الصندوق التالي أغلى. وفي مزرعة الوادي كل خطوة عامل إضافي، أي 48 دولارًا، فالتكلفة الحدية هي 48 دولارًا مقسومة على الصناديق الإضافية التي يأتي بها ذلك العامل:</p>`,
        )),
        table(
          [L('From → to (crates)', 'من ← إلى (صناديق)'), L('Extra cost ($)', 'التكلفة الإضافية (دولار)'), L('Extra crates', 'الصناديق الإضافية'), L('Marginal cost a crate ($)', 'التكلفة الحدية للصندوق (دولار)')],
          [
            [L('0 → 12', '0 ← 12'), L('48', '48'), L('12', '12'), L('4', '4')],
            [L('12 → 28', '12 ← 28'), L('48', '48'), L('16', '16'), L('3', '3')],
            [L('28 → 40', '28 ← 40'), L('48', '48'), L('12', '12'), L('4', '4')],
            [L('40 → 48', '40 ← 48'), L('48', '48'), L('8', '8'), L('6', '6')],
            [L('48 → 54', '48 ← 54'), L('48', '48'), L('6', '6'), L('8', '8')],
            [L('54 → 58', '54 ← 58'), L('48', '48'), L('4', '4'), L('12', '12')],
            [L('58 → 61', '58 ← 61'), L('48', '48'), L('3', '3'), L('16', '16')],
          ],
        ),
        exercise('fprd-q009'),
        html(L(
          `<h3>Why it falls, then climbs</h3><p>Put the marginal product column of Lesson 2 next to this one: 12, 16, 12, 8, 6, 4, 3 crates, and 4, 3, 4, 6, 8, 12, 16 dollars. They are mirror images. When a worker adds more crates, each crate costs less; when diminishing returns set in, the same wage buys fewer crates and the cost of each one climbs:</p>`,
          `<h3>لماذا تنخفض ثم تصعد</h3><p>ضع عمود الناتج الحدي من الدرس 2 بجانب هذا العمود: 12 و16 و12 و8 و6 و4 و3 صناديق، و4 و3 و4 و6 و8 و12 و16 دولارًا. إنهما صورتان متعاكستان. حين يضيف العامل صناديق أكثر يكلف كل صندوق أقل، وحين يبدأ تناقص الغلة يشتري الأجر نفسه صناديق أقل فتصعد تكلفة كل منها:</p>`,
        )),
        formula('MC = w ÷ MPL', L('Marginal cost = the wage ÷ the marginal product of labor. For the 6th worker: 48 ÷ 4 = 12 a crate.', 'التكلفة الحدية = الأجر ÷ الناتج الحدي للعمل. للعامل السادس: 48 ÷ 4 = 12 للصندوق.')),
        html(L(
          `<p>So the U shape of cost curves is not a fact about money. It comes from production: from people sharing a fixed greenhouse. Change the production function, with a second greenhouse or a better harvesting cart, and the cost curves move with it.</p><p>A tech company shows the extreme opposite. The first copy of a piece of software or a streaming series can cost millions; the next download costs almost nothing. With marginal cost close to zero, the whole game for such firms is covering a huge fixed cost, which is why they think so hard about prices, subscriptions and scale.</p>`,
          `<p>إذن شكل حرف U في منحنيات التكلفة ليس حقيقة عن المال، بل يأتي من الإنتاج: من أناس يتقاسمون بيتًا محميًا ثابتًا. غيّر دالة الإنتاج، ببيت محمي ثانٍ أو عربة حصاد أفضل، فتتحرك منحنيات التكلفة معها.</p><p>وشركات التكنولوجيا تبين النقيض المتطرف. فالنسخة الأولى من برنامج أو مسلسل للبث قد تكلف الملايين، أما التنزيل التالي فلا يكلف شيئًا تقريبًا. ومع تكلفة حدية قريبة من الصفر، تصبح اللعبة كلها لهذه المنشآت تغطية تكلفة ثابتة ضخمة، ولهذا تفكر بعمق في الأسعار والاشتراكات والحجم.</p>`,
        )),
        exercise('fprd-q010'),
        html(L(
          `<h3>Marginal cost and the averages</h3><p>Think of your grades. If your average is 70 and your next exam scores 60, your average falls; if it scores 80, your average rises. The new mark pulls the average toward itself. Costs work the same way:</p><ul><li>While the marginal cost of the next crate is <strong>below</strong> an average, producing it pulls that average <strong>down</strong>.</li><li>Once marginal cost is <strong>above</strong> the average, producing more pulls it <strong>up</strong>.</li></ul><p>So the marginal cost curve must cross each average curve exactly at its lowest point. At Wadi Farm, marginal cost is $3 on the way to 28 crates, below average variable cost, which falls to $3.43; then it is $4, above it, and average variable cost starts to rise. Likewise marginal cost is $6 on the way to 48 crates, below average total cost, which falls to $6.50; then $8, and average total cost rises.</p>`,
          `<h3>التكلفة الحدية والمتوسطات</h3><p>فكّر في درجاتك. إذا كان معدلك 70 وحصلت في امتحانك التالي على 60، ينخفض معدلك، وإذا حصلت على 80 يرتفع. الدرجة الجديدة تسحب المعدل نحوها. والتكاليف تعمل بالطريقة نفسها:</p><ul><li>ما دامت التكلفة الحدية للصندوق التالي <strong>أقل</strong> من متوسط ما، فإن إنتاجه يسحب ذلك المتوسط <strong>إلى الأسفل</strong>.</li><li>وحين تصبح التكلفة الحدية <strong>أعلى</strong> من المتوسط، يسحبه الإنتاج الإضافي <strong>إلى الأعلى</strong>.</li></ul><p>إذن لا بد أن يقطع منحنى التكلفة الحدية كل منحنى متوسط عند أدنى نقطة فيه بالضبط. في مزرعة الوادي تكون التكلفة الحدية 3 دولارات في الطريق إلى 28 صندوقًا، أقل من متوسط التكلفة المتغيرة الذي ينخفض إلى 3.43، ثم تصبح 4 دولارات، أعلى منه، فيبدأ متوسط التكلفة المتغيرة في الارتفاع. وبالمثل تكون التكلفة الحدية 6 دولارات في الطريق إلى 48 صندوقًا، أقل من متوسط التكلفة الكلية الذي ينخفض إلى 6.50، ثم 8 دولارات، فيرتفع متوسط التكلفة الكلية.</p>`,
        )),
        diagram({
          fig: L('Illustration', 'توضيح'),
          title: L('Marginal cost crosses the averages at their lowest points', 'التكلفة الحدية تقطع المتوسطين عند أدنى نقطة فيهما'),
          src: '/diagrams/fe-marginal-cost.svg',
          alt: L(
            'Three curves against crates a day. The dark marginal cost curve dips, then rises steeply. It crosses the light average variable cost curve at its lowest point, 3.43 at 28 crates, and the blue average total cost curve at its lowest point, 6.50 at 48 crates.',
            'ثلاثة منحنيات مقابل الصناديق اليومية. منحنى التكلفة الحدية الداكن ينخفض ثم يصعد بحدة. ويقطع منحنى متوسط التكلفة المتغيرة الفاتح عند أدنى نقطة فيه، 3.43 عند 28 صندوقًا، ومنحنى متوسط التكلفة الكلية الأزرق عند أدنى نقطة فيه، 6.50 عند 48 صندوقًا.',
          ),
          caption: L('Dark curve: marginal cost. Light curve: average variable cost. Blue curve: average total cost. Open circles: where marginal cost crosses each average at its lowest point. Illustrative numbers for a fictional farm.', 'المنحنى الداكن: التكلفة الحدية. المنحنى الفاتح: متوسط التكلفة المتغيرة. المنحنى الأزرق: متوسط التكلفة الكلية. الدوائر الفارغة: حيث تقطع التكلفة الحدية كل متوسط عند أدنى نقطة فيه. أرقام توضيحية لمزرعة خيالية.'),
        }),
        html(L(
          `<p>Keep those two points in mind: $3.43 and $6.50. In Unit 4 they become the two most important prices in Wadi Farm’s life.</p>`,
          `<p>احفظ هاتين النقطتين في ذهنك: 3.43 و6.50 دولار. ففي الوحدة 4 تصبحان أهم سعرين في حياة مزرعة الوادي.</p>`,
        )),
        exercise('fprd-q011'),
        takeaways([
          L('Marginal cost = change in total cost ÷ change in quantity; fixed cost does not affect it.', 'التكلفة الحدية = التغير في التكلفة الكلية ÷ التغير في الكمية، والتكلفة الثابتة لا تؤثر فيها.'),
          L('Marginal cost = wage ÷ marginal product, so it mirrors production: it falls, then climbs.', 'التكلفة الحدية = الأجر ÷ الناتج الحدي، فهي صورة معكوسة للإنتاج: تنخفض ثم تصعد.'),
          L('Below an average, marginal cost pulls it down; above it, pulls it up.', 'إذا كانت التكلفة الحدية أقل من المتوسط سحبته إلى الأسفل، وإذا كانت أعلى سحبته إلى الأعلى.'),
          L('So marginal cost crosses average variable and average total cost at their lowest points.', 'ولهذا تقطع التكلفة الحدية متوسطي التكلفة المتغيرة والكلية عند أدنى نقطة فيهما.'),
        ]),
      ],
    }),
  ],
  questions,
}
