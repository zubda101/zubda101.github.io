// Firm Level Economics, Unit 3: production, the firm and its goal, and costs. It follows the outline and the examples
// of the course's lectures (module 3), written anew. The numbers are an illustrative jar-filling line: 1 to 7 workers
// fill 12, 28, 40, 48, 54, 58, 61 cases of mayonnaise (six jars a case) an hour; fixed cost $120 an hour, each worker
// $48 an hour. Unit 4 uses them too. Every price says dollars and every quantity cases, so no number is left bare.
import type { Module } from '../../types'
import { L, box, cover, diagram, exercise, formula, html, mcq, objectives, section, table, takeaways } from '../../helpers'

const W = 'production'
const P = 'fprd'

const questions = [
  mcq(P, W, 1, 'notation',
    L('In this course, what does a capital Q stand for, next to a lowercase q?', 'في هذا المساق، ماذا يعني الحرف الكبير Q إلى جانب الحرف الصغير q؟'),
    [L('The whole market’s output: the sum of every firm’s q', 'ناتج السوق كلها: مجموع q لكل المنشآت'), L('One firm’s output, measured in larger units', 'ناتج منشأة واحدة بوحدات أكبر'), L('The quality of the output', 'جودة الناتج')], 0,
    L('Lowercase q is what one firm makes. Capital Q is the market quantity from Units 1 and 2, which is all the firms’ q added together.', 'الحرف الصغير q هو ما تنتجه منشأة واحدة. والحرف الكبير Q هو كمية السوق في الوحدتين الأولى والثانية، أي مجموع q لكل المنشآت.')),
  mcq(P, W, 2, 'short-run',
    L('A food plant expects sales to jump about 10% for the two weeks before a holiday. What will it most likely do?', 'يتوقع مصنع أغذية أن ترتفع المبيعات نحو 10% في الأسبوعين السابقين لعطلة. ما الذي يُرجح أن يفعله؟'),
    [L('Add overtime shifts: change labour, keep the same lines', 'يضيف ورديات إضافية: يغير العمل ويُبقي خطوط الإنتاج نفسها'), L('Build a new production line in time', 'يبني خط إنتاج جديدًا في الوقت المناسب'), L('Nothing: output cannot change in the short run', 'لا شيء: لا يمكن أن يتغير الناتج في المدى القصير')], 0,
    L('Two weeks is the short run for this plant: its lines and building are fixed. It can still change the variable input, labour, by adding overtime and temporary workers.', 'أسبوعان مدى قصير لهذا المصنع: خطوطه ومبناه ثابتة. لكنه يستطيع تغيير المُدخل المتغير، العمل، بإضافة ساعات عمل إضافية وعمال مؤقتين.')),
  mcq(P, W, 3, 'marginal-product',
    L('With 4 workers the line fills 48 cases an hour; with 5 workers, 54. What is the marginal product of the fifth worker?', 'مع 4 عمال يملأ الخط 48 صندوقًا في الساعة، ومع 5 عمال 54. ما الناتج الحدي للعامل الخامس؟'),
    [L('6 cases an hour', '6 صناديق في الساعة'), L('54 cases an hour', '54 صندوقًا في الساعة'), L('10.8 cases an hour', '10.8 صندوق في الساعة')], 0,
    L('Marginal means the change from one more unit. The fifth worker raises output from 48 to 54, so adds 6 cases. 10.8 is the average per worker, a different thing.', 'الحدي يعني التغير الناتج عن وحدة إضافية. العامل الخامس يرفع الناتج من 48 إلى 54، فيضيف 6 صناديق. أما 10.8 فهو المتوسط لكل عامل، وهو شيء مختلف.')),
  mcq(P, W, 4, 'liability',
    L('A one-person tree-trimming business drops a tree on a house: $300,000 of damage. The business itself has $50,000. If it is a sole proprietorship, what is at risk?', 'منشأة فردية لتقليم الأشجار أسقطت شجرة على منزل: أضرار بقيمة 300,000 دولار. لدى المنشأة نفسها 50,000 دولار. إذا كانت منشأة فردية، فما المعرّض للخطر؟'),
    [L('The owner’s own savings and house as well', 'مدخرات المالك ومنزله أيضًا'), L('Only the $50,000 in the business', 'فقط الـ 50,000 دولار في المنشأة'), L('Nothing: the insurance company must pay', 'لا شيء: على شركة التأمين أن تدفع')], 0,
    L('A sole proprietor is the business, so liability is unlimited: once the business’s money runs out, personal assets can be taken. Owners of a corporation risk only what they put in.', 'صاحب المنشأة الفردية هو المنشأة نفسها، فمسؤوليته غير محدودة: حين تنفد أموال المنشأة يمكن أن تؤخذ أصوله الشخصية. أما مالكو الشركة المساهمة فلا يخاطرون إلا بما وضعوه فيها.')),
  mcq(P, W, 5, 'double-tax',
    L('Why are corporate profits said to be taxed twice?', 'لماذا يُقال إن أرباح الشركات المساهمة تُفرض عليها الضريبة مرتين؟'),
    [L('The company pays tax on its profit, then owners pay tax again on what is paid out to them', 'تدفع الشركة ضريبة على ربحها، ثم يدفع المالكون الضريبة مرة أخرى على ما يُوزع عليهم'), L('Corporations file two tax returns a year', 'تقدم الشركات إقرارين ضريبيين في السنة'), L('Both the state and the city tax every sale', 'الولاية والمدينة تفرضان ضريبة على كل عملية بيع')], 0,
    L('At a 21% corporate rate, $1,000 of profit leaves $790. When that is paid out as dividends, the owners pay personal income tax on it. Sole proprietors and partners are taxed once.', 'بمعدل ضريبة شركات 21% يبقى من ربح 1,000 دولار 790 دولارًا. وحين يُوزع ذلك أرباحًا يدفع المالكون عليه ضريبة دخل شخصية. أما أصحاب المنشآت الفردية والشركاء فتُفرض عليهم الضريبة مرة واحدة.')),
  mcq(P, W, 6, 'economic-profit',
    L('Sam left a $100,000-a-year job to run a hot dog cart. After paying for food, the permit and the cart, $78,000 is left. What is his economic profit?', 'ترك سام وظيفة بـ 100,000 دولار في السنة ليدير عربة نقانق. بعد دفع ثمن الطعام والتصريح والعربة يتبقى 78,000 دولار. ما ربحه الاقتصادي؟'),
    [L('−$22,000', '−22,000 دولار'), L('$78,000', '78,000 دولار'), L('$178,000', '178,000 دولار')], 0,
    L('His accounting profit is $78,000. But running the cart costs him the $100,000 he could earn in his job. Economic profit subtracts that too: 78,000 − 100,000 = −22,000.', 'ربحه المحاسبي 78,000 دولار. لكن إدارة العربة تكلفه الـ 100,000 دولار التي كان يستطيع كسبها في وظيفته. والربح الاقتصادي يطرحها أيضًا: 78,000 − 100,000 = −22,000.')),
  mcq(P, W, 7, 'fixed-cost',
    L('For the jar-filling line, which of these is a fixed cost in the short run?', 'بالنسبة إلى خط تعبئة البرطمانات، أي هذه تكلفة ثابتة في المدى القصير؟'),
    [L('The lease on the filling machines', 'إيجار آلات التعبئة'), L('The eggs and oil for each batch', 'البيض والزيت لكل دفعة'), L('The jars and labels', 'البرطمانات والملصقات')], 0,
    L('The lease must be paid whether the line fills one case or a thousand, even none. Eggs, oil, jars and labels rise with every case: those are variable costs.', 'الإيجار يجب دفعه سواء ملأ الخط صندوقًا واحدًا أو ألفًا، أو لم يملأ شيئًا. أما البيض والزيت والبرطمانات والملصقات فتزيد مع كل صندوق: إنها تكاليف متغيرة.')),
  mcq(P, W, 8, 'afc',
    L('The line’s fixed cost is $120 an hour. What happens to average fixed cost as it fills more cases?', 'التكلفة الثابتة للخط 120 دولارًا في الساعة. ماذا يحدث لمتوسط التكلفة الثابتة كلما ملأ صناديق أكثر؟'),
    [L('It keeps falling but never reaches zero: $10 at 12 cases, $2.50 at 48', 'يستمر في الانخفاض لكنه لا يصل إلى الصفر أبدًا: 10 دولارات عند 12 صندوقًا و2.50 عند 48'), L('It stays at $120', 'يبقى 120 دولارًا'), L('It falls, then rises', 'ينخفض ثم يرتفع')], 0,
    L('The same $120 is spread over more and more cases: 120 ÷ 12 = 10, 120 ÷ 48 = 2.50. The share per case shrinks toward zero without ever getting there.', 'الـ 120 دولارًا نفسها تُوزع على صناديق أكثر فأكثر: 120 ÷ 12 = 10، و120 ÷ 48 = 2.50. فتتقلص الحصة لكل صندوق نحو الصفر دون أن تبلغه.')),
  mcq(P, W, 9, 'marginal-cost',
    L('The sixth worker costs $48 an hour and adds 4 cases an hour. What is the marginal cost of a case at this point?', 'العامل السادس يكلف 48 دولارًا في الساعة ويضيف 4 صناديق في الساعة. ما التكلفة الحدية للصندوق عند هذه النقطة؟'),
    [L('$12', '12 دولارًا'), L('$48', '48 دولارًا'), L('$4', '4 دولارات')], 0,
    L('Marginal cost is the extra cost divided by the extra output: $48 ÷ 4 cases = $12 a case. The second worker added 16 cases for the same $48, only $3 a case. That is diminishing marginal product, seen as rising cost.', 'التكلفة الحدية هي التكلفة الإضافية مقسومة على الناتج الإضافي: 48 دولارًا ÷ 4 صناديق = 12 دولارًا للصندوق. وأضاف العامل الثاني 16 صندوقًا بالـ 48 دولارًا نفسها، أي 3 دولارات فقط للصندوق. هذا تناقص الناتج الحدي، ظاهرًا في صورة تكلفة متزايدة.')),
  mcq(P, W, 10, 'average',
    L('Your bowling average is 150. Tonight you bowl 120. What happens to your average, and what does it say about cost curves?', 'متوسط نقاطك في البولينغ 150. الليلة سجلت 120. ماذا يحدث لمتوسطك، وماذا يقول ذلك عن منحنيات التكلفة؟'),
    [L('It falls: when marginal cost is below average cost, the average falls', 'ينخفض: حين تكون التكلفة الحدية أقل من متوسط التكلفة ينخفض المتوسط'), L('It rises: any new game raises the average', 'يرتفع: أي مباراة جديدة ترفع المتوسط'), L('It stays at 150', 'يبقى 150')], 0,
    L('A new score below the average pulls the average down; one above pulls it up. Likewise, average cost falls while marginal cost is below it and rises once marginal cost is above it. So they meet at the average’s lowest point.', 'النتيجة الجديدة الأقل من المتوسط تسحبه إلى الأسفل، والأعلى منه ترفعه. وبالمثل ينخفض متوسط التكلفة ما دامت التكلفة الحدية تحته، ويرتفع حين تصبح فوقه. لذلك يلتقيان عند أدنى نقطة للمتوسط.')),
  mcq(P, W, 11, 'fixed-charge',
    L('A city adds a flat $10,000 yearly charge on every store, whatever it sells. Which of a store’s cost curves move?', 'تفرض مدينة رسمًا ثابتًا قدره 10,000 دولار سنويًا على كل متجر، مهما باع. أي منحنيات التكلفة للمتجر تتحرك؟'),
    [L('Average fixed cost and average total cost rise; average variable cost and marginal cost stay put', 'يرتفع متوسط التكلفة الثابتة ومتوسط التكلفة الكلية، ويبقى متوسط التكلفة المتغيرة والتكلفة الحدية مكانهما'), L('All four curves rise', 'ترتفع المنحنيات الأربعة كلها'), L('Only marginal cost rises', 'ترتفع التكلفة الحدية وحدها')], 0,
    L('The charge does not depend on output, so it is a fixed cost. It raises average fixed cost and so average total cost. It adds nothing to the cost of one more unit, so marginal cost and average variable cost do not move.', 'الرسم لا يعتمد على الناتج، فهو تكلفة ثابتة. يرفع متوسط التكلفة الثابتة، وبالتالي متوسط التكلفة الكلية. ولا يضيف شيئًا إلى تكلفة وحدة إضافية، فلا تتحرك التكلفة الحدية ولا متوسط التكلفة المتغيرة.')),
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
      standfirst: L('Costs come from production. How inputs turn into output, what the short run and the long run are, and the one law of production nobody has broken.', 'التكاليف تأتي من الإنتاج. كيف تتحول المدخلات إلى ناتج، وما المدى القصير والمدى الطويل، وقانون الإنتاج الوحيد الذي لم يكسره أحد.'),
      blocks: [
        objectives([
          L('Why the study of costs starts with production', 'لماذا تبدأ دراسة التكاليف بالإنتاج'),
          L('The production function q = f(L, K), and the notation q and Q', 'دالة الإنتاج q = f(L, K)، والرمزان q وQ'),
          L('The short run and the long run', 'المدى القصير والمدى الطويل'),
          L('The law of diminishing marginal product', 'قانون تناقص الناتج الحدي'),
        ]),
        html(L(
          `<h3>No magic elves</h3><p>Unit 2 kept moving supply curves up when costs rose. But where do a firm’s costs come from? Not from elves who leave bills on the desk at night. They come from production: from the things a firm uses to make what it sells.</p><p>Picture a large food plant that makes mayonnaise. In go eggs, oil and vinegar, empty jars and labels, the work of the people on each shift, and the use of mixers, filling machines and the building itself. Out come cases of jars, six jars to a case. Before pricing any of this, we need to know how the inputs turn into output.</p>`,
          `<h3>لا أقزام سحريون</h3><p>ظلت الوحدة الثانية ترفع منحنيات العرض حين ترتفع التكاليف. لكن من أين تأتي تكاليف المنشأة؟ ليس من أقزام يتركون الفواتير على المكتب ليلًا. إنها تأتي من الإنتاج: من الأشياء التي تستخدمها المنشأة لصنع ما تبيعه.</p><p>تخيل مصنع أغذية كبيرًا يصنع المايونيز. يدخل إليه البيض والزيت والخل، والبرطمانات الفارغة والملصقات، وعمل الناس في كل وردية، واستخدام الخلاطات وآلات التعبئة والمبنى نفسه. ويخرج منه صناديق من البرطمانات، في كل صندوق ستة برطمانات. وقبل تسعير أي من ذلك، نحتاج إلى معرفة كيف تتحول المدخلات إلى ناتج.</p>`,
        )),
        html(L(
          `<h3>The production function</h3><p>Economists sort inputs into two groups: <strong>labour</strong>, L, the work of people, and <strong>capital</strong>, K, the machines and buildings. The <strong>production function</strong> says how much output a firm can make from each mix of them.</p><p>A note on letters. A lowercase q is the output of one firm. A capital Q is the output of the whole market, the Q of Units 1 and 2, and it is the sum of every firm’s q. From here on, most of the story is about one firm and its q.</p>`,
          `<h3>دالة الإنتاج</h3><p>يصنف الاقتصاديون المدخلات في مجموعتين: <strong>العمل</strong> L، أي جهد الناس، و<strong>رأس المال</strong> K، أي الآلات والمباني. و<strong>دالة الإنتاج</strong> (<span lang="en">Production Function</span>) تبيّن كم تستطيع المنشأة أن تنتج من كل مزيج منهما.</p><p>ملاحظة على الحروف. الحرف الصغير q هو ناتج منشأة واحدة. والحرف الكبير Q هو ناتج السوق كلها، أي Q في الوحدتين الأولى والثانية، وهو مجموع q لكل المنشآت. ومن هنا فصاعدًا يدور معظم القصة حول منشأة واحدة وناتجها q.</p>`,
        )),
        formula('q = f(L, K)', L('A firm’s output, q, depends on how much labour, L, and capital, K, it uses.', 'ناتج المنشأة q يعتمد على مقدار ما تستخدمه من العمل L ورأس المال K.')),
        box('example', L('Watching from a balloon', 'المراقبة من منطاد'), L(
          `<p>Imagine floating above the plant in a hot-air balloon for a year, notebook in hand. Each day you count the trucks of eggs and oil that roll in, the workers who arrive for each shift, the machines that run, and the cases that leave. After enough days, a statistician could estimate the production function from your notes. Firms do the same from their own records.</p>`,
          `<p>تخيل أنك تحلق فوق المصنع في منطاد هوائي طوال عام، والدفتر في يدك. كل يوم تعد شاحنات البيض والزيت التي تدخل، والعمال الذين يصلون لكل وردية، والآلات التي تعمل، والصناديق التي تخرج. وبعد أيام كافية يستطيع إحصائي أن يقدّر دالة الإنتاج من ملاحظاتك. والمنشآت تفعل الشيء نفسه من سجلاتها.</p>`,
        )),
        exercise('fprd-q001'),
        html(L(
          `<h3>Short run and long run</h3><p>Some inputs can be changed quickly and some cannot. In the <strong>short run</strong>, at least one input is fixed, usually the capital: the building and the production lines. In the <strong>long run</strong>, every input can change.</p><p>Suppose sales of mayonnaise jump 10 to 12% in the weeks before a big summer holiday. The plant cannot build a new line in time. It adds overtime shifts and temporary workers instead: more labour on the same capital. That is a short-run decision.</p>`,
          `<h3>المدى القصير والمدى الطويل</h3><p>بعض المدخلات يمكن تغييرها بسرعة وبعضها لا يمكن. في <strong>المدى القصير</strong> (<span lang="en">Short Run</span>) يكون مُدخل واحد على الأقل ثابتًا، وهو عادة رأس المال: المبنى وخطوط الإنتاج. وفي <strong>المدى الطويل</strong> (<span lang="en">Long Run</span>) يمكن تغيير كل المدخلات.</p><p>افترض أن مبيعات المايونيز ترتفع بنسبة تتراوح بين 10 و12 في المئة في الأسابيع السابقة لعطلة صيفية كبيرة. لا يستطيع المصنع بناء خط جديد في الوقت المناسب. فيضيف بدلًا من ذلك ورديات إضافية وعمالًا مؤقتين: عمل أكثر على رأس المال نفسه. وهذا قرار في المدى القصير.</p>`,
        )),
        html(L(
          `<p>The long run is not a fixed length of time; it depends on the business. A pizza shop on a 30-day lease can move or expand within a month. A tree-trimming firm can buy a second chainsaw in half an hour. An oil refinery takes years to build, so its long run is very long.</p>`,
          `<p>المدى الطويل ليس مدة زمنية ثابتة، بل يعتمد على النشاط. محل بيتزا بعقد إيجار مدته 30 يومًا يستطيع أن ينتقل أو يتوسع في غضون شهر. ومنشأة تقليم أشجار تستطيع شراء منشار ثانٍ في نصف ساعة. أما مصفاة النفط فبناؤها يستغرق سنوات، فمداها الطويل طويل جدًا.</p>`,
        )),
        exercise('fprd-q002'),
        html(L(
          `<h3>Adding workers to a fixed line</h3><p>Now hold the capital fixed and add workers. At first output rises fast. One worker alone on an assembly line has to hop from task to task, losing time at every switch. With two workers, each takes one side of the line. With four, each does one step and gets good at it. Output more than keeps pace with the number of workers.</p><p>But the line and its machines stay the same. Past some point, extra workers start waiting for the same filler and getting in each other’s way. Output still rises, but each new worker adds less than the one before. The table follows an illustrative jar-filling line.</p>`,
          `<h3>إضافة عمال إلى خط ثابت</h3><p>لنثبّت رأس المال الآن ونضيف عمالًا. في البداية يرتفع الناتج بسرعة. العامل الوحيد على خط التجميع عليه أن يتنقل من مهمة إلى أخرى، فيضيع الوقت مع كل تبديل. ومع عاملين يتولى كل منهما جانبًا من الخط. ومع أربعة يؤدي كل منهم خطوة واحدة ويتقنها. فيزيد الناتج بوتيرة تفوق زيادة عدد العمال.</p><p>لكن الخط وآلاته تبقى كما هي. وبعد نقطة معينة يبدأ العمال الإضافيون في انتظار آلة التعبئة نفسها وإعاقة بعضهم بعضًا. يستمر الناتج في الارتفاع، لكن كل عامل جديد يضيف أقل من سابقه. ويتابع الجدول خطًا توضيحيًا لتعبئة البرطمانات.</p>`,
        )),
        table(
          [L('Workers', 'العمال'), L('Cases an hour', 'الصناديق في الساعة'), L('Extra cases from the last worker', 'الصناديق الإضافية من آخر عامل')],
          [
            [L('1', '1'), L('12', '12'), L('12', '12')],
            [L('2', '2'), L('28', '28'), L('16', '16')],
            [L('3', '3'), L('40', '40'), L('12', '12')],
            [L('4', '4'), L('48', '48'), L('8', '8')],
            [L('5', '5'), L('54', '54'), L('6', '6')],
            [L('6', '6'), L('58', '58'), L('4', '4')],
            [L('7', '7'), L('61', '61'), L('3', '3')],
          ],
        ),
        diagram({
          fig: L('Illustration', 'توضيح'),
          title: L('The short-run production function', 'دالة الإنتاج في المدى القصير'),
          src: '/diagrams/fe-total-product.svg',
          alt: L(
            'A curve of cases an hour against workers from 1 to 7. It rises steeply to 28 cases with 2 workers, then bends and flattens: 54 cases with 5 workers and 61 with 7.',
            'منحنى الصناديق في الساعة مقابل العمال من 1 إلى 7. يصعد بحدة إلى 28 صندوقًا مع عاملين، ثم ينحني ويتسطح: 54 صندوقًا مع 5 عمال و61 مع 7.',
          ),
          caption: L('Bottom: workers. Side: cases an hour, with the line fixed. Output rises faster at first, then the curve bends and flattens. Illustrative numbers.', 'في الأسفل: العمال. على الجانب: الصناديق في الساعة، مع ثبات الخط. يرتفع الناتج بسرعة متزايدة في البداية، ثم ينحني المنحنى ويتسطح. أرقام توضيحية.'),
        }),
        html(L(
          `<h3>The law of diminishing marginal product</h3><p>In economics, <strong>marginal</strong> means the change from one more unit: the slope of a curve, or in calculus its derivative. The <strong>marginal product</strong> of labour is the extra output from one more worker. In the table it rises to 16 with the second worker, then falls: 12, 8, 6, 4, 3.</p><p>The <strong>law of diminishing marginal product</strong> says that, with other inputs fixed, after some point each extra unit of an input adds less output than the one before. It is called a law because nobody has found an exception. It is a short-run law, caused by the fixed capital. Pack 30,000 workers into one plant and they would block each other so badly that output would fall. In some industries returns diminish from the very first worker.</p>`,
          `<h3>قانون تناقص الناتج الحدي</h3><p>في الاقتصاد تعني كلمة <strong>حدي</strong> التغير الناتج عن وحدة إضافية واحدة: ميل المنحنى، أو مشتقته في التفاضل. و<strong>الناتج الحدي</strong> (<span lang="en">Marginal Product</span>) للعمل هو الناتج الإضافي من عامل إضافي. في الجدول يرتفع إلى 16 مع العامل الثاني، ثم ينخفض: 12 ثم 8 ثم 6 ثم 4 ثم 3.</p><p>و<strong>قانون تناقص الناتج الحدي</strong> (<span lang="en">Law of Diminishing Marginal Product</span>) يقول إنه، مع ثبات المدخلات الأخرى، تضيف كل وحدة إضافية من مُدخل ما بعد نقطة معينة ناتجًا أقل من سابقتها. ويسمى قانونًا لأن أحدًا لم يجد له استثناء. وهو قانون في المدى القصير، سببه رأس المال الثابت. احشر 30,000 عامل في مصنع واحد وسيعيق بعضهم بعضًا إلى حد أن ينخفض الناتج. وفي بعض الصناعات يبدأ التناقص من العامل الأول.</p>`,
        )),
        diagram({
          fig: L('Illustration', 'توضيح'),
          title: L('What each worker adds', 'ما يضيفه كل عامل'),
          src: '/diagrams/fe-marginal-product.svg',
          alt: L(
            'Seven bars, one per worker: 12, 16, 12, 8, 6, 4 and 3 extra cases an hour. The first two bars are light and rising; the rest are dark and falling.',
            'سبعة أعمدة، عمود لكل عامل: 12 و16 و12 و8 و6 و4 و3 صناديق إضافية في الساعة. أول عمودين فاتحان وصاعدان، والبقية داكنة ومتناقصة.',
          ),
          caption: L('Bottom: the first to the seventh worker. Each bar is the extra cases that worker adds. After the second worker, the bars shrink: diminishing marginal product. Illustrative numbers.', 'في الأسفل: من العامل الأول إلى السابع. كل عمود هو الصناديق الإضافية التي يضيفها ذلك العامل. بعد العامل الثاني تتقلص الأعمدة: تناقص الناتج الحدي. أرقام توضيحية.'),
        }),
        exercise('fprd-q003'),
        takeaways([
          L('Costs come from production: the inputs a firm uses to make its output.', 'التكاليف تأتي من الإنتاج: المدخلات التي تستخدمها المنشأة لصنع ناتجها.'),
          L('The production function, q = f(L, K), gives the output from each mix of labour and capital. Q is the market’s total of every firm’s q.', 'دالة الإنتاج q = f(L, K) تعطي الناتج من كل مزيج من العمل ورأس المال. وQ مجموع q لكل منشآت السوق.'),
          L('In the short run at least one input is fixed; in the long run all can change. How long that takes depends on the business.', 'في المدى القصير يكون مُدخل واحد على الأقل ثابتًا، وفي المدى الطويل يمكن تغييرها كلها. وطول ذلك يعتمد على النشاط.'),
          L('With capital fixed, each extra worker eventually adds less than the one before: diminishing marginal product.', 'مع ثبات رأس المال، يضيف كل عامل إضافي في النهاية أقل من سابقه: تناقص الناتج الحدي.'),
        ]),
      ],
    }),
    section({
      id: 'behavior-rule',
      lessons: ['behavior-rule'],
      label: L('Lesson 2', 'الدرس 2'),
      nav: L('Firms and their goal', 'المنشآت وهدفها'),
      title: L('What firms are, and what they want', 'ما المنشآت، وماذا تريد'),
      standfirst: L('The three legal forms of business, what their owners can lose, and the rule economists use to predict what any firm will do: maximize profit.', 'الأشكال القانونية الثلاثة للأعمال، وما قد يخسره مالكوها، والقاعدة التي يستخدمها الاقتصاديون لتوقع ما ستفعله أي منشأة: تعظيم الربح.'),
      blocks: [
        objectives([
          L('Sole proprietorships, partnerships and corporations', 'المنشآت الفردية وشركات التضامن والشركات المساهمة'),
          L('Limited liability, and its price: double taxation', 'المسؤولية المحدودة، وثمنها: الازدواج الضريبي'),
          L('The behavior rule: firms maximize profit', 'قاعدة السلوك: المنشآت تعظّم الربح'),
          L('Economic profit versus accounting profit, and total revenue', 'الربح الاقتصادي مقابل الربح المحاسبي، والإيراد الكلي'),
        ]),
        html(L(
          `<h3>Three kinds of firm</h3><p>Before asking what firms want, it helps to know what they are. In US law there are three main legal forms. A <strong>sole proprietorship</strong> has one owner, who in law is the business. A <strong>partnership</strong> has two or more owners who share it. A <strong>corporation</strong> is a separate legal person, owned by shareholders.</p><p>These are legal forms, not kinds of market: a corporation can be a small family company or a global giant. The table compares them, with an everyday example of each.</p>`,
          `<h3>ثلاثة أنواع من المنشآت</h3><p>قبل أن نسأل ماذا تريد المنشآت، يفيد أن نعرف ما هي. في القانون الأمريكي ثلاثة أشكال قانونية رئيسية. <strong>المنشأة الفردية</strong> (<span lang="en">Sole Proprietorship</span>) لها مالك واحد، وهو في نظر القانون المنشأة نفسها. و<strong>شركة التضامن</strong> (<span lang="en">Partnership</span>) لها مالكان أو أكثر يتشاركونها. و<strong>الشركة المساهمة</strong> (<span lang="en">Corporation</span>) شخص قانوني مستقل يملكه المساهمون.</p><p>هذه أشكال قانونية، لا أنواع أسواق: فالشركة المساهمة قد تكون شركة عائلية صغيرة أو عملاقًا عالميًا. ويقارن الجدول بينها، مع مثال يومي لكل منها.</p>`,
        )),
        table(
          [L('Form', 'الشكل'), L('Owners', 'المالكون'), L('An everyday example', 'مثال يومي'), L('Owners can lose', 'ما قد يخسره المالكون')],
          [
            [L('Sole proprietorship', 'منشأة فردية'), L('One', 'مالك واحد'), L('A plumber who works alone', 'سباك يعمل وحده'), L('Everything they own', 'كل ما يملكون')],
            [L('Partnership', 'شركة تضامن'), L('Two or more', 'اثنان أو أكثر'), L('Two friends who run a café together', 'صديقان يديران مقهى معًا'), L('Everything they own', 'كل ما يملكون')],
            [L('Corporation', 'شركة مساهمة'), L('Shareholders, any number', 'مساهمون بأي عدد'), L('A small family company, or a global giant', 'شركة عائلية صغيرة، أو عملاق عالمي'), L('What they put in', 'ما وضعوه فيها')],
          ],
        ),
        html(L(
          `<p>Count firms, and one-owner businesses are by far the most common. Count sales, and corporations take most of the money: nearly every large firm is one.</p>`,
          `<p>إذا عددت المنشآت كانت المنشآت ذات المالك الواحد هي الأكثر بفارق كبير. وإذا عددت المبيعات أخذت الشركات المساهمة معظم المال: فكل منشأة كبيرة تقريبًا شركة مساهمة.</p>`,
        )),
        html(L(
          `<h3>Liability: how much can the owners lose?</h3><p>Take a small tree-trimming business. One day a tree comes down the wrong way, onto a house and the car parked beside it: $300,000 of damage. If the business is a sole proprietorship, the owner is personally liable. Once the business’s money runs out, the owner’s savings and even home can go to pay. In a partnership, each partner is on the hook in the same way.</p><p>If the business is a corporation whose owners bought 10 shares at $100 each, they can lose that $1,000 and no more. The company may fail, but their homes are safe. That is <strong>limited liability</strong>, and it is why people will invest in firms they do not run.</p>`,
          `<h3>المسؤولية: كم قد يخسر المالكون؟</h3><p>خذ منشأة صغيرة لتقليم الأشجار. في يوم ما تسقط شجرة في الاتجاه الخطأ، على منزل وعلى السيارة المتوقفة بجانبه: أضرار بقيمة 300,000 دولار. إذا كانت المنشأة فردية فالمالك مسؤول شخصيًا. حين تنفد أموال المنشأة يمكن أن تذهب مدخرات المالك وحتى منزله للسداد. وفي شركة التضامن يكون كل شريك مسؤولًا بالطريقة نفسها.</p><p>أما إذا كانت شركة مساهمة اشترى مالكوها 10 أسهم بـ 100 دولار للسهم، فقد يخسرون تلك الـ 1,000 دولار ولا أكثر. قد تفشل الشركة، لكن بيوتهم في أمان. هذه هي <strong>المسؤولية المحدودة</strong> (<span lang="en">Limited Liability</span>)، ولهذا يقبل الناس الاستثمار في منشآت لا يديرونها.</p>`,
        )),
        exercise('fprd-q004'),
        html(L(
          `<h3>The price of limited liability</h3><p>Corporations pay for that protection in tax. The company pays corporate income tax on its profit: at the US federal rate of 21%, $1,000 of profit leaves $790. When the company pays that out to its owners as dividends, they pay personal income tax on it again. That is <strong>double taxation</strong>. Sole proprietors and partners are taxed once, on their share of the profit.</p>`,
          `<h3>ثمن المسؤولية المحدودة</h3><p>تدفع الشركات المساهمة ثمن هذه الحماية ضريبةً. تدفع الشركة ضريبة دخل الشركات على ربحها: بالمعدل الاتحادي الأمريكي البالغ 21% يبقى من ربح 1,000 دولار 790 دولارًا. وحين توزع الشركة ذلك على مالكيها أرباحًا، يدفعون عليه ضريبة دخل شخصية مرة أخرى. هذا هو <strong>الازدواج الضريبي</strong> (<span lang="en">Double Taxation</span>). أما أصحاب المنشآت الفردية والشركاء فتُفرض عليهم الضريبة مرة واحدة على حصتهم من الربح.</p>`,
        )),
        exercise('fprd-q005'),
        html(L(
          `<h3>The behavior rule: maximize profit</h3><p>To predict what a firm will do, economists assume one goal: the firm tries to make its <strong>profit</strong> as large as possible. Even a non-profit maximizes something, such as the number of people it serves, within its budget, and the same tools apply.</p><p>Profit, written with the Greek letter π, is total revenue minus total cost. The rest of this course is about the two pieces of that sum, and how a firm chooses its output to make the gap between them as large as it can.</p>`,
          `<h3>قاعدة السلوك: تعظيم الربح</h3><p>لتوقع ما ستفعله منشأة يفترض الاقتصاديون هدفًا واحدًا: تسعى المنشأة إلى جعل <strong>ربحها</strong> أكبر ما يمكن. حتى المنظمة غير الربحية تعظّم شيئًا ما، مثل عدد من تخدمهم، في حدود ميزانيتها، والأدوات نفسها تنطبق.</p><p>الربح، ويُكتب بالحرف اليوناني π، هو الإيراد الكلي (<span lang="en">Total Revenue</span>) مطروحًا منه التكلفة الكلية. وبقية هذا المساق عن جزأي هذه المعادلة، وكيف تختار المنشأة ناتجها لتجعل الفجوة بينهما أكبر ما تستطيع.</p>`,
        )),
        formula('π = TR − TC', L('Profit (π) is total revenue (TR) minus total cost (TC). In economics, total cost includes opportunity costs.', 'الربح (π) هو الإيراد الكلي (TR) مطروحًا منه التكلفة الكلية (TC). وفي الاقتصاد تشمل التكلفة الكلية تكاليف الفرصة البديلة.')),
        html(L(
          `<h3>Economic profit, not accounting profit</h3><p><strong>Accounting profit</strong> is revenue minus the costs a firm actually pays: wages, materials, rent. <strong>Economic profit</strong> also subtracts opportunity costs, from Unit 1: what the owner’s own time and money could earn in their best other use.</p><p>Sam leaves a job paying $100,000 a year to run a hot dog cart. After paying for sausages, buns, the permit and the cart, $78,000 is left. His accountant reports a $78,000 profit. An economist reports a loss of $22,000, because Sam gave up $100,000 to earn it.</p>`,
          `<h3>الربح الاقتصادي، لا الربح المحاسبي</h3><p><strong>الربح المحاسبي</strong> (<span lang="en">Accounting Profit</span>) هو الإيراد مطروحًا منه التكاليف التي تدفعها المنشأة فعلًا: الأجور والمواد والإيجار. أما <strong>الربح الاقتصادي</strong> (<span lang="en">Economic Profit</span>) فيطرح أيضًا تكاليف الفرصة البديلة من الوحدة الأولى: ما كان وقت المالك وماله يستطيعان كسبه في أفضل استخدام آخر.</p><p>يترك سام وظيفة تدفع 100,000 دولار في السنة ليدير عربة نقانق. بعد دفع ثمن النقانق والخبز والتصريح والعربة يتبقى 78,000 دولار. يقول محاسبه إنه ربح 78,000 دولار. ويقول الاقتصادي إنه خسر 22,000 دولار، لأن سام تخلى عن 100,000 دولار ليكسبها.</p>`,
        )),
        table(
          [L('Sam’s hot dog cart', 'عربة نقانق سام'), L('Accountant', 'المحاسب'), L('Economist', 'الاقتصادي')],
          [
            [L('Revenue minus costs paid', 'الإيراد ناقص التكاليف المدفوعة'), L('$78,000', '78,000 دولار'), L('$78,000', '78,000 دولار')],
            [L('Salary given up', 'الراتب المتروك'), L('Not counted', 'لا يُحسب'), L('−$100,000', '−100,000 دولار')],
            [L('Profit', 'الربح'), L('$78,000', '78,000 دولار'), L('−$22,000', '−22,000 دولار')],
          ],
        ),
        html(L(
          `<p>The same goes for large firms. A company that earned $7 million last quarter should ask what the same assets could have earned elsewhere. In this course, profit always means economic profit. So zero profit is not a disaster: it means the owners earn exactly what they could earn in their best alternative.</p>`,
          `<p>والأمر نفسه ينطبق على المنشآت الكبيرة. الشركة التي كسبت 7 ملايين دولار في الربع الماضي ينبغي أن تسأل كم كانت الأصول نفسها ستكسب في مكان آخر. وفي هذا المساق يعني الربح دائمًا الربح الاقتصادي. لذلك فالربح الصفري ليس كارثة: إنه يعني أن المالكين يكسبون بالضبط ما كانوا سيكسبونه في أفضل بديل لهم.</p>`,
        )),
        exercise('fprd-q006'),
        html(L(
          `<h3>Total revenue</h3><p>The first piece of profit is simple. <strong>Total revenue</strong> is the price times the quantity sold. On a graph with price up the side and quantity along the bottom, it is a rectangle: as tall as the price and as wide as the quantity. The other piece, cost, takes the rest of this unit.</p>`,
          `<h3>الإيراد الكلي</h3><p>الجزء الأول من الربح بسيط. <strong>الإيراد الكلي</strong> هو السعر مضروبًا في الكمية المبيعة. وعلى رسم فيه السعر على الجانب والكمية في الأسفل يكون مستطيلًا: ارتفاعه السعر وعرضه الكمية. أما الجزء الآخر، التكلفة، فيأخذ بقية هذه الوحدة.</p>`,
        )),
        formula('TR = P × q', L('Total revenue is the price times the firm’s output. At $10 a case, 54 cases bring in $540.', 'الإيراد الكلي هو السعر مضروبًا في ناتج المنشأة. بسعر 10 دولارات للصندوق يجلب 54 صندوقًا 540 دولارًا.')),
        takeaways([
          L('The three legal forms are sole proprietorships, partnerships and corporations. Most firms are the first; most revenue goes through the last.', 'الأشكال القانونية الثلاثة هي المنشآت الفردية وشركات التضامن والشركات المساهمة. معظم المنشآت من الأولى، ومعظم الإيرادات تمر عبر الأخيرة.'),
          L('Corporations give owners limited liability, at the price of double taxation.', 'تمنح الشركات المساهمة مالكيها مسؤولية محدودة، مقابل الازدواج الضريبي.'),
          L('Economists assume firms maximize profit: π = TR − TC.', 'يفترض الاقتصاديون أن المنشآت تعظّم الربح: π = TR − TC.'),
          L('Economic profit subtracts opportunity costs too, so zero economic profit means a normal return.', 'الربح الاقتصادي يطرح تكاليف الفرصة البديلة أيضًا، فالربح الاقتصادي الصفري يعني عائدًا عاديًا.'),
        ]),
      ],
    }),
    section({
      id: 'cost-curves',
      lessons: ['cost-curves'],
      label: L('Lesson 3', 'الدرس 3'),
      nav: L('Cost curves', 'منحنيات التكلفة'),
      title: L('Fixed, variable and average costs', 'التكاليف الثابتة والمتغيرة والمتوسطة'),
      standfirst: L('Put prices on the inputs and the production function becomes a set of cost curves. Their shapes all come from Lesson 1.', 'ضع أسعارًا للمدخلات فتتحول دالة الإنتاج إلى مجموعة من منحنيات التكلفة. وأشكالها كلها تأتي من الدرس الأول.'),
      blocks: [
        objectives([
          L('Fixed cost, variable cost and total cost', 'التكلفة الثابتة والتكلفة المتغيرة والتكلفة الكلية'),
          L('Why variable cost has the shape it has', 'لماذا يتخذ منحنى التكلفة المتغيرة شكله'),
          L('Average total cost as the sum of average fixed and average variable cost', 'متوسط التكلفة الكلية مجموعًا لمتوسط التكلفة الثابتة ومتوسط التكلفة المتغيرة'),
          L('Why average fixed cost always falls, and average variable cost is U-shaped', 'لماذا ينخفض متوسط التكلفة الثابتة دائمًا، ولماذا يتخذ متوسط التكلفة المتغيرة شكل U'),
        ]),
        html(L(
          `<h3>From inputs to dollars</h3><p>A firm’s costs are its inputs, each multiplied by its price: eggs and oil, jars and labels, hours of work, the use of machines and space. In the short run some inputs are fixed, and so are their costs. A <strong>fixed cost</strong> does not change with output: the lease on the line, insurance, the manager’s salary. It must be paid even if the line fills nothing.</p><p>A <strong>variable cost</strong> rises with output: every extra case needs more eggs, more jars and more hours of work. Total cost is the two together.</p>`,
          `<h3>من المدخلات إلى الدولارات</h3><p>تكاليف المنشأة هي مدخلاتها، كل منها مضروب في سعره: البيض والزيت، والبرطمانات والملصقات، وساعات العمل، واستخدام الآلات والمكان. في المدى القصير (<span lang="en">Short Run</span>) تكون بعض المدخلات ثابتة، وكذلك تكاليفها. <strong>التكلفة الثابتة</strong> (<span lang="en">Fixed Cost</span>) لا تتغير مع الناتج: إيجار الخط، والتأمين، وراتب المدير. ويجب دفعها حتى لو لم يملأ الخط شيئًا.</p><p>أما <strong>التكلفة المتغيرة</strong> (<span lang="en">Variable Cost</span>) فترتفع مع الناتج: كل صندوق إضافي يحتاج إلى بيض أكثر وبرطمانات أكثر وساعات عمل أكثر. والتكلفة الكلية هي الاثنتان معًا.</p>`,
        )),
        formula('TC = FC + VC', L('Total cost = fixed cost + variable cost. On the illustrative line, with 4 workers: 120 + 4 × 48 = 312 dollars an hour.', 'التكلفة الكلية = التكلفة الثابتة + التكلفة المتغيرة. على الخط التوضيحي، مع 4 عمال: 120 + 4 × 48 = 312 دولارًا في الساعة.')),
        html(L(
          `<h3>The shape of variable cost</h3><p>Go back to the jar-filling line. Say its fixed cost is $120 an hour, and each worker costs $48 an hour, the only variable input for now. Variable cost is the production function seen from the other side: how many workers, and so how many dollars, it takes to reach each output.</p><p>While extra workers add a lot, each extra case needs little extra work, and variable cost climbs slowly. Once diminishing marginal product sets in, each extra case needs more and more work, and variable cost climbs faster and faster. Total cost has the same shape, lifted up by the fixed cost.</p>`,
          `<h3>شكل التكلفة المتغيرة</h3><p>عد إلى خط تعبئة البرطمانات. لنقل إن تكلفته الثابتة 120 دولارًا في الساعة، وإن كل عامل يكلف 48 دولارًا في الساعة، وهو المُدخل المتغير الوحيد الآن. والتكلفة المتغيرة هي دالة الإنتاج (<span lang="en">Production Function</span>) منظورًا إليها من الجهة الأخرى: كم عاملًا، وبالتالي كم دولارًا، يلزم لبلوغ كل ناتج.</p><p>ما دام العمال الإضافيون يضيفون كثيرًا، يحتاج كل صندوق إضافي إلى عمل إضافي قليل، فترتفع التكلفة المتغيرة ببطء. وحين يبدأ تناقص الناتج الحدي (<span lang="en">Diminishing Marginal Product</span>)، يحتاج كل صندوق إضافي إلى عمل أكثر فأكثر، فترتفع التكلفة المتغيرة أسرع فأسرع. وللتكلفة الكلية الشكل نفسه، مرفوعًا بمقدار التكلفة الثابتة.</p>`,
        )),
        table(
          [L('Workers', 'العمال'), L('Cases an hour', 'الصناديق في الساعة'), L('Fixed cost', 'التكلفة الثابتة'), L('Variable cost', 'التكلفة المتغيرة'), L('Total cost', 'التكلفة الكلية')],
          [
            [L('1', '1'), L('12', '12'), L('$120', '120 دولارًا'), L('$48', '48 دولارًا'), L('$168', '168 دولارًا')],
            [L('2', '2'), L('28', '28'), L('$120', '120 دولارًا'), L('$96', '96 دولارًا'), L('$216', '216 دولارًا')],
            [L('3', '3'), L('40', '40'), L('$120', '120 دولارًا'), L('$144', '144 دولارًا'), L('$264', '264 دولارًا')],
            [L('4', '4'), L('48', '48'), L('$120', '120 دولارًا'), L('$192', '192 دولارًا'), L('$312', '312 دولارًا')],
            [L('5', '5'), L('54', '54'), L('$120', '120 دولارًا'), L('$240', '240 دولارًا'), L('$360', '360 دولارًا')],
            [L('6', '6'), L('58', '58'), L('$120', '120 دولارًا'), L('$288', '288 دولارًا'), L('$408', '408 دولارات')],
            [L('7', '7'), L('61', '61'), L('$120', '120 دولارًا'), L('$336', '336 دولارًا'), L('$456', '456 دولارًا')],
          ],
        ),
        diagram({
          fig: L('Illustration', 'توضيح'),
          title: L('Fixed, variable and total cost', 'التكلفة الثابتة والمتغيرة والكلية'),
          src: '/diagrams/fe-total-cost.svg',
          alt: L(
            'Three cost lines, in dollars an hour, against cases an hour. A flat line at $120 for fixed cost. A rising curve for variable cost. Total cost runs above it by $120: $216 at 28 cases and $312 at 48.',
            'ثلاثة خطوط تكلفة، بالدولار في الساعة، مقابل الصناديق في الساعة. خط مستوٍ عند 120 دولارًا للتكلفة الثابتة. ومنحنى صاعد للتكلفة المتغيرة. والتكلفة الكلية فوقه بمقدار 120 دولارًا: 216 دولارًا عند 28 صندوقًا و312 دولارًا عند 48.',
          ),
          caption: L('Side: dollars an hour. Bottom: cases an hour. Light flat line: fixed cost. Blue curve: variable cost. Dark curve: total cost, the variable curve lifted by $120. Both curves rise slowly at first, then faster. Illustrative numbers.', 'على الجانب: الدولارات في الساعة. في الأسفل: الصناديق في الساعة. الخط المستوي الفاتح: التكلفة الثابتة. المنحنى الأزرق: التكلفة المتغيرة. المنحنى الداكن: التكلفة الكلية، أي المتغيرة مرفوعة بـ 120 دولارًا. يرتفع المنحنيان ببطء ثم أسرع. أرقام توضيحية.'),
        }),
        exercise('fprd-q007'),
        html(L(
          `<h3>Average cost: cost per unit</h3><p>Managers think in cost per unit, because that is what they compare with the price. <strong>Average total cost</strong> is total cost divided by output. If a case of mayonnaise costs $6.67 to make on average and sells for $6.50, every case sold loses 17 cents.</p><p>Average total cost splits in two. <strong>Average fixed cost</strong> is the fixed cost divided by output. <strong>Average variable cost</strong> is the variable cost divided by output. Add them and you get average total cost.</p>`,
          `<h3>متوسط التكلفة: التكلفة لكل وحدة</h3><p>يفكر المديرون بالتكلفة لكل وحدة، لأنها ما يقارنونه بالسعر. <strong>متوسط التكلفة الكلية</strong> (<span lang="en">Average Total Cost</span>) هو التكلفة الكلية مقسومة على الناتج. فإذا كان صنع صندوق المايونيز يكلف في المتوسط 6.67 دولار ويُباع بـ 6.50 دولار، فكل صندوق يُباع يخسر 17 سنتًا.</p><p>وينقسم متوسط التكلفة الكلية إلى جزأين. <strong>متوسط التكلفة الثابتة</strong> (<span lang="en">Average Fixed Cost</span>) هو التكلفة الثابتة مقسومة على الناتج. و<strong>متوسط التكلفة المتغيرة</strong> (<span lang="en">Average Variable Cost</span>) هو التكلفة المتغيرة مقسومة على الناتج. اجمعهما تحصل على متوسط التكلفة الكلية.</p>`,
        )),
        formula('ATC = TC ÷ q = AFC + AVC', L('Average total cost is total cost per unit, and equals average fixed cost plus average variable cost.', 'متوسط التكلفة الكلية هو التكلفة الكلية لكل وحدة، ويساوي متوسط التكلفة الثابتة مضافًا إليه متوسط التكلفة المتغيرة.')),
        html(L(
          `<h3>Average fixed cost always falls</h3><p>The same $120 an hour is shared by more and more cases as output grows: $10 a case at 12 cases, $2.50 at 48, under $2 at 61. On a graph, average fixed cost slopes down forever, getting closer and closer to zero without ever reaching it.</p><h3>Average variable cost is U-shaped</h3><p>Average variable cost first falls, then rises. On the graph of variable cost, it is the slope of a line drawn from the origin to the curve. While specialisation pays off, that line gets flatter; once diminishing marginal product bites, it gets steeper. On our line it bottoms out at $3.43 a case, at 28 cases an hour.</p>`,
          `<h3>متوسط التكلفة الثابتة ينخفض دائمًا</h3><p>الـ 120 دولارًا نفسها في الساعة تتقاسمها صناديق أكثر فأكثر كلما زاد الناتج: 10 دولارات للصندوق عند 12 صندوقًا، و2.50 عند 48، وأقل من دولارين عند 61. وعلى الرسم ينحدر متوسط التكلفة الثابتة إلى الأبد، مقتربًا من الصفر أكثر فأكثر دون أن يبلغه.</p><h3>متوسط التكلفة المتغيرة على شكل U</h3><p>ينخفض متوسط التكلفة المتغيرة أولًا ثم يرتفع. وعلى رسم التكلفة المتغيرة هو ميل خط مرسوم من نقطة الأصل إلى المنحنى. ما دام التخصص مجديًا يصبح هذا الخط أكثر تسطحًا، وحين يبدأ تناقص الناتج الحدي يصبح أكثر حدة. وعلى خطنا يبلغ أدناه 3.43 دولار للصندوق، عند 28 صندوقًا في الساعة.</p>`,
        )),
        table(
          [L('Cases an hour', 'الصناديق في الساعة'), L('AFC', 'متوسط الثابتة'), L('AVC', 'متوسط المتغيرة'), L('ATC', 'متوسط الكلية')],
          [
            [L('12', '12'), L('$10.00', '10.00'), L('$4.00', '4.00'), L('$14.00', '14.00')],
            [L('28', '28'), L('$4.29', '4.29'), L('$3.43 (lowest)', '3.43 (الأدنى)'), L('$7.71', '7.71')],
            [L('40', '40'), L('$3.00', '3.00'), L('$3.60', '3.60'), L('$6.60', '6.60')],
            [L('48', '48'), L('$2.50', '2.50'), L('$4.00', '4.00'), L('$6.50 (lowest)', '6.50 (الأدنى)')],
            [L('54', '54'), L('$2.22', '2.22'), L('$4.44', '4.44'), L('$6.67', '6.67')],
            [L('61', '61'), L('$1.97', '1.97'), L('$5.51', '5.51'), L('$7.48', '7.48')],
          ],
        ),
        diagram({
          fig: L('Illustration', 'توضيح'),
          title: L('The average cost curves', 'منحنيات متوسط التكلفة'),
          src: '/diagrams/fe-average-cost.svg',
          alt: L(
            'Three curves against cases an hour. Average fixed cost falls steadily. Average variable cost is U-shaped, lowest at $3.43 a case at 28 cases. Average total cost is U-shaped, lowest at $6.50 a case at 48 cases, and the gap between the two averages narrows.',
            'ثلاثة منحنيات مقابل الصناديق في الساعة. متوسط التكلفة الثابتة ينخفض باستمرار. ومتوسط التكلفة المتغيرة على شكل U، أدناه 3.43 دولار للصندوق عند 28 صندوقًا. ومتوسط التكلفة الكلية على شكل U، أدناه 6.50 دولار للصندوق عند 48 صندوقًا، والفجوة بين المتوسطين تضيق.',
          ),
          caption: L('Side: dollars a case. Bottom: cases an hour. Grey: average fixed cost, always falling. Light: average variable cost, lowest at $3.43. Blue: average total cost, lowest at $6.50. The gap between the U-shapes is the average fixed cost. Illustrative numbers.', 'على الجانب: الدولارات للصندوق. في الأسفل: الصناديق في الساعة. الرمادي: متوسط التكلفة الثابتة، ينخفض دائمًا. الفاتح: متوسط التكلفة المتغيرة، أدناه 3.43 دولار. الأزرق: متوسط التكلفة الكلية، أدناه 6.50 دولار. والفجوة بين المنحنيين هي متوسط التكلفة الثابتة. أرقام توضيحية.'),
        }),
        exercise('fprd-q008'),
        takeaways([
          L('Total cost is fixed cost, which does not change with output, plus variable cost, which does.', 'التكلفة الكلية هي التكلفة الثابتة، التي لا تتغير مع الناتج، مضافًا إليها التكلفة المتغيرة، التي تتغير.'),
          L('Variable cost is the production function seen from the other side: slow to rise at first, then faster as marginal product diminishes.', 'التكلفة المتغيرة هي دالة الإنتاج منظورًا إليها من الجهة الأخرى: بطيئة الارتفاع أولًا، ثم أسرع مع تناقص الناتج الحدي.'),
          L('Average total cost = average fixed cost + average variable cost.', 'متوسط التكلفة الكلية = متوسط التكلفة الثابتة + متوسط التكلفة المتغيرة.'),
          L('Average fixed cost always falls; average variable cost and average total cost are U-shaped.', 'متوسط التكلفة الثابتة ينخفض دائمًا، ومتوسطا التكلفة المتغيرة والكلية على شكل U.'),
        ]),
      ],
    }),
    section({
      id: 'marginal-cost',
      lessons: ['marginal-cost'],
      label: L('Lesson 4', 'الدرس 4'),
      nav: L('Marginal cost', 'التكلفة الحدية'),
      title: L('Marginal cost: the cost of one more', 'التكلفة الحدية: تكلفة وحدة إضافية'),
      standfirst: L('The most useful cost curve of all, why it crosses the averages at their lowest points, and what a fixed charge does and does not move.', 'أنفع منحنيات التكلفة كلها، ولماذا يقطع المتوسطات عند أدنى نقاطها، وما الذي يحركه رسم ثابت وما لا يحركه.'),
      blocks: [
        objectives([
          L('What marginal cost is, and how it relates to total cost', 'ما التكلفة الحدية، وما علاقتها بالتكلفة الكلية'),
          L('Why marginal cost is U-shaped', 'لماذا تتخذ التكلفة الحدية شكل U'),
          L('Why marginal cost crosses average cost at its lowest point', 'لماذا تقطع التكلفة الحدية متوسط التكلفة عند أدنى نقطة له'),
          L('Which curves a fixed charge moves, and which it leaves alone', 'أي المنحنيات يحركها الرسم الثابت، وأيها يتركه مكانه'),
        ]),
        html(L(
          `<h3>The cost of one more</h3><p><strong>Marginal cost</strong> is the extra cost of making one more unit. For one more jar of mayonnaise it is a couple of eggs, some oil, a jar, a label and a few seconds of someone’s work. Businesses often call it <strong>incremental cost</strong>.</p><p>Formally, it is the change in total cost divided by the change in output. On a graph, it is the slope of the total cost curve; in calculus, its derivative. Since fixed cost does not change with output, marginal cost is also the slope of the variable cost curve.</p>`,
          `<h3>تكلفة وحدة إضافية</h3><p><strong>التكلفة الحدية</strong> (<span lang="en">Marginal Cost</span>) هي التكلفة الإضافية لصنع وحدة إضافية واحدة. لبرطمان مايونيز إضافي هي بيضتان وبعض الزيت وبرطمان وملصق وثوانٍ من عمل أحدهم. وكثيرًا ما تسميها الشركات <strong>التكلفة الإضافية</strong>.</p><p>وبشكل رسمي هي التغير في التكلفة الكلية مقسومًا على التغير في الناتج. وعلى الرسم هي ميل منحنى التكلفة الكلية، وفي التفاضل مشتقته. ولأن التكلفة الثابتة (<span lang="en">Fixed Cost</span>) لا تتغير مع الناتج، فالتكلفة الحدية هي أيضًا ميل منحنى التكلفة المتغيرة (<span lang="en">Variable Cost</span>).</p>`,
        )),
        formula('MC = ΔTC ÷ Δq', L('Marginal cost is the change in total cost divided by the change in output: the slope of the total cost curve.', 'التكلفة الحدية هي التغير في التكلفة الكلية مقسومًا على التغير في الناتج: ميل منحنى التكلفة الكلية.')),
        html(L(
          `<h3>Why marginal cost is U-shaped</h3><p>Marginal cost is always positive: making more never costs less in total. But its size follows the marginal product of Lesson 1, turned upside down. On our line each worker costs $48 an hour. The second worker adds 16 cases, so each of those cases costs $48 ÷ 16 = $3. The sixth adds only 4, so each costs $12.</p><p>So marginal cost falls while marginal product is rising, reaches its lowest point where the total cost curve stops bending one way and starts bending the other, and then climbs as diminishing marginal product bites.</p>`,
          `<h3>لماذا تتخذ التكلفة الحدية شكل U</h3><p>التكلفة الحدية موجبة دائمًا: إنتاج المزيد لا يكلف أقل في المجموع أبدًا. لكن حجمها يتبع الناتج الحدي (<span lang="en">Marginal Product</span>) في الدرس الأول مقلوبًا. على خطنا يكلف كل عامل 48 دولارًا في الساعة. يضيف العامل الثاني 16 صندوقًا، فيكلف كل صندوق منها 48 ÷ 16 = 3 دولارات. ويضيف السادس 4 فقط، فيكلف كل صندوق 12 دولارًا.</p><p>إذن تنخفض التكلفة الحدية ما دام الناتج الحدي يرتفع، وتبلغ أدنى نقطة لها حيث يتوقف منحنى التكلفة الكلية عن الانحناء في اتجاه ويبدأ في الانحناء في الاتجاه الآخر، ثم ترتفع حين يبدأ تناقص الناتج الحدي (<span lang="en">Diminishing Marginal Product</span>).</p>`,
        )),
        table(
          [L('Worker', 'العامل'), L('Extra cases', 'الصناديق الإضافية'), L('Extra cost', 'التكلفة الإضافية'), L('Marginal cost per case', 'التكلفة الحدية للصندوق')],
          [
            [L('1st', 'الأول'), L('12', '12'), L('$48', '48 دولارًا'), L('$4.00', '4.00')],
            [L('2nd', 'الثاني'), L('16', '16'), L('$48', '48 دولارًا'), L('$3.00', '3.00')],
            [L('3rd', 'الثالث'), L('12', '12'), L('$48', '48 دولارًا'), L('$4.00', '4.00')],
            [L('4th', 'الرابع'), L('8', '8'), L('$48', '48 دولارًا'), L('$6.00', '6.00')],
            [L('5th', 'الخامس'), L('6', '6'), L('$48', '48 دولارًا'), L('$8.00', '8.00')],
            [L('6th', 'السادس'), L('4', '4'), L('$48', '48 دولارًا'), L('$12.00', '12.00')],
            [L('7th', 'السابع'), L('3', '3'), L('$48', '48 دولارًا'), L('$16.00', '16.00')],
          ],
        ),
        exercise('fprd-q009'),
        html(L(
          `<h3>Why marginal cost crosses the average at its lowest point</h3><p>Think of grades. A student has a 3.5 grade point average. If the next course brings a B, worth 3.0, the average falls. If it brings an A, worth 4.0, the average rises. Or think of bowling: with a 150 average, a game of 180 pulls it up and a game of 120 pulls it down.</p><p>Costs work the same way. While the cost of the next unit is below the average cost, it pulls the average down. Once it is above, it pulls the average up. So the marginal cost curve must cross average total cost exactly at its lowest point. On our line that is $6.50 at 48 cases. The same reasoning makes it cross average variable cost at its lowest point too: $3.43 at 28 cases.</p>`,
          `<h3>لماذا تقطع التكلفة الحدية المتوسط عند أدنى نقطة له</h3><p>فكر في الدرجات. معدل طالب 3.5. إذا جاء المقرر التالي بتقدير B، وقيمته 3.0، ينخفض المعدل. وإذا جاء بتقدير A، وقيمته 4.0، يرتفع المعدل. أو فكر في البولينغ: مع متوسط 150 ترفعه مباراة بـ 180 وتخفضه مباراة بـ 120.</p><p>التكاليف تعمل بالطريقة نفسها. ما دامت تكلفة الوحدة التالية أقل من متوسط التكلفة فهي تسحب المتوسط إلى الأسفل. وحين تصبح أعلى منه ترفعه. لذلك يجب أن يقطع منحنى التكلفة الحدية متوسط التكلفة الكلية (<span lang="en">Average Total Cost</span>) عند أدنى نقطة له تمامًا. وعلى خطنا هي 6.50 دولار عند 48 صندوقًا. والمنطق نفسه يجعلها تقطع متوسط التكلفة المتغيرة (<span lang="en">Average Variable Cost</span>) عند أدنى نقطة له أيضًا: 3.43 دولار عند 28 صندوقًا.</p>`,
        )),
        diagram({
          fig: L('Illustration', 'توضيح'),
          title: L('Marginal cost crosses both averages at their lowest points', 'التكلفة الحدية تقطع المتوسطين عند أدنى نقاطهما'),
          src: '/diagrams/fe-marginal-cost.svg',
          alt: L(
            'A U-shaped marginal cost curve falls to about $3 a case, then rises steeply. It passes through the lowest point of average variable cost, $3.43 at 28 cases, and the lowest point of average total cost, $6.50 at 48 cases.',
            'منحنى تكلفة حدية على شكل U ينخفض إلى نحو 3 دولارات للصندوق ثم يرتفع بحدة. ويمر بأدنى نقطة لمتوسط التكلفة المتغيرة، 3.43 دولار عند 28 صندوقًا، وبأدنى نقطة لمتوسط التكلفة الكلية، 6.50 دولار عند 48 صندوقًا.',
          ),
          caption: L('Side: dollars a case. Bottom: cases an hour. Dark: marginal cost. Light: average variable cost. Blue: average total cost. Marginal cost meets each average at its lowest point (open circles): $3.43 and $6.50. Illustrative numbers.', 'على الجانب: الدولارات للصندوق. في الأسفل: الصناديق في الساعة. الداكن: التكلفة الحدية. الفاتح: متوسط التكلفة المتغيرة. الأزرق: متوسط التكلفة الكلية. تلتقي التكلفة الحدية بكل متوسط عند أدنى نقطة له (الدائرتان المفرغتان): 3.43 و6.50 دولار. أرقام توضيحية.'),
        }),
        exercise('fprd-q010'),
        html(L(
          `<h3>The whole family</h3><p>Put the curves together and a few more facts follow. Average total cost and average variable cost get closer as output grows, because the gap between them is average fixed cost, which keeps shrinking. Where marginal cost happens to cross average fixed cost means nothing at all: fixed cost does not change with output, so it has no marginal cost.</p><p>That last point matters in Unit 4. Suppose a city adds a flat $10,000 yearly charge on every store, whatever it sells. That is a fixed cost. Average fixed cost and average total cost rise. But the cost of one more unit is unchanged, so marginal cost and average variable cost stay exactly where they were.</p>`,
          `<h3>العائلة كلها</h3><p>ضع المنحنيات معًا فتتبعها حقائق أخرى. يقترب متوسط التكلفة الكلية ومتوسط التكلفة المتغيرة كلما زاد الناتج، لأن الفجوة بينهما هي متوسط التكلفة الثابتة (<span lang="en">Average Fixed Cost</span>)، وهو يواصل التقلص. أما النقطة التي تقطع فيها التكلفة الحدية متوسط التكلفة الثابتة فلا تعني شيئًا على الإطلاق: التكلفة الثابتة لا تتغير مع الناتج، فلا تكلفة حدية لها.</p><p>وهذه النقطة الأخيرة مهمة في الوحدة الرابعة. افترض أن مدينة فرضت رسمًا ثابتًا قدره 10,000 دولار سنويًا على كل متجر، مهما باع. هذه تكلفة ثابتة. يرتفع متوسط التكلفة الثابتة ومتوسط التكلفة الكلية. لكن تكلفة وحدة إضافية لا تتغير، فتبقى التكلفة الحدية ومتوسط التكلفة المتغيرة حيث كانا تمامًا.</p>`,
        )),
        exercise('fprd-q011'),
        takeaways([
          L('Marginal cost is the cost of one more unit: the slope of total cost, and of variable cost.', 'التكلفة الحدية هي تكلفة وحدة إضافية: ميل التكلفة الكلية، وميل التكلفة المتغيرة.'),
          L('It mirrors marginal product: low while workers add a lot, rising once marginal product diminishes.', 'إنها صورة معكوسة للناتج الحدي: منخفضة ما دام العمال يضيفون كثيرًا، وترتفع حين يتناقص الناتج الحدي.'),
          L('A marginal value below the average pulls it down, and one above pulls it up, so marginal cost crosses each average at its lowest point.', 'القيمة الحدية الأقل من المتوسط تسحبه إلى الأسفل، والأعلى منه ترفعه، لذلك تقطع التكلفة الحدية كل متوسط عند أدنى نقطة له.'),
          L('A fixed charge raises average fixed and average total cost, but leaves marginal cost and average variable cost unchanged.', 'الرسم الثابت يرفع متوسط التكلفة الثابتة ومتوسط التكلفة الكلية، لكنه لا يغير التكلفة الحدية ولا متوسط التكلفة المتغيرة.'),
        ]),
      ],
    }),
  ],
  questions,
}
