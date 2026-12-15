// Original course content. Real companies (Carillion, BP, Wirecard, Emirates) are described from public reports and
// widely reported facts, as examples, not judgements beyond what was reported. Palm Grocery is fictional and its
// figures are illustrations.
import type { Module } from '../../types'
import { L, box, cover, exercise, html, mcq, objectives, section, table, takeaways } from '../../helpers'

const W = 'concepts'
const P = 'accon'

const questions = [
  mcq(P, W, 1, 'qualities',
    L('A company shows its office building at what it paid 30 years ago. Which quality does this favour, and which does it give up?', 'تُظهر شركة مبنى مكاتبها بالثمن الذي دفعته قبل 30 عامًا. أي خاصية يخدمها ذلك، وأيها يضحّي بها؟'),
    [L('It favours faithful, verifiable measurement and gives up some relevance', 'يخدم القياس الصادق القابل للتحقق، ويضحّي ببعض الملاءمة'), L('It favours relevance and gives up verifiability', 'يخدم الملاءمة ويضحّي بقابلية التحقق'), L('It favours timeliness and gives up comparability', 'يخدم التوقيت المناسب ويضحّي بالقابلية للمقارنة')], 0,
    L('The old price is a checkable fact, so it is reliable, but it says little about what the building is worth today, which is what a reader may want to know.', 'الثمن القديم حقيقة يمكن التحقق منها فهو موثوق، لكنه لا يقول الكثير عن قيمة المبنى اليوم، وهي ما قد يريد القارئ معرفته.')),
  mcq(P, W, 2, 'entity',
    L('The owner of Palm Grocery pays the family’s home electricity bill from the shop’s bank account. How should the shop record it?', 'يدفع مالك بقالة النخلة فاتورة كهرباء بيت العائلة من حساب المتجر البنكي. كيف يسجّلها المتجر؟'),
    [L('As money taken out by the owner, not as a shop expense, because the business is a separate entity', 'سحبًا من المالك لا مصروفًا للمتجر، لأن العمل وحدة مستقلة'), L('As an electricity expense of the shop', 'مصروف كهرباء للمتجر'), L('It should not be recorded at all', 'لا يُسجَّل إطلاقًا')], 0,
    L('The shop’s books cover the shop only. Cash did leave the business, so it is recorded, but as a withdrawal that reduces the owner’s equity, not as a cost of running the shop.', 'دفاتر المتجر تخص المتجر وحده. وقد خرج نقد من العمل فعلًا فيُسجَّل، لكن سحبًا يخفّض حقوق المالك، لا تكلفةً لتشغيل المتجر.')),
  mcq(P, W, 3, 'consistency',
    L('A company switches its inventory method every year to whichever gives the highest profit. Which principle does it break?', 'تغيّر شركة طريقة تقييم مخزونها كل سنة إلى الطريقة التي تعطي أعلى ربح. أي مبدأ تخالفه؟'),
    [L('Consistency', 'الثبات'), L('Materiality', 'الأهمية النسبية'), L('Separate entity', 'الوحدة المستقلة')], 0,
    L('Consistency asks for the same methods from year to year, so readers can compare years. A change needs a good reason, a disclosure and the effect shown.', 'يطلب مبدأ الثبات استخدام الطرق نفسها من سنة إلى أخرى ليستطيع القارئ مقارنة السنوات. وأي تغيير يحتاج إلى سبب وجيه وإفصاح وبيان لأثره.')),
  mcq(P, W, 4, 'matching',
    L('A shop buys 100 bags of rice in March, sells 60 of them in March and 40 in April. When does the cost of the bags become an expense?', 'يشتري متجر 100 كيس أرز في مارس، ويبيع 60 منها في مارس و40 في أبريل. متى تصبح تكلفة الأكياس مصروفًا؟'),
    [L('The cost of 60 bags in March and of 40 in April, as they are sold', 'تكلفة 60 كيسًا في مارس و40 في أبريل، مع بيعها'), L('All of it in March, when they are bought', 'كلها في مارس عند الشراء'), L('All of it in April, when the last bag is sold', 'كلها في أبريل عند بيع آخر كيس')], 0,
    L('Matching puts each bag’s cost in the same period as the revenue from selling it. Until then the unsold bags are inventory, an asset.', 'تضع المقابلة تكلفة كل كيس في الفترة نفسها التي يأتي فيها إيراد بيعه. وحتى ذلك الحين تبقى الأكياس غير المباعة مخزونًا، أي أصلًا.')),
  mcq(P, W, 5, 'warranty',
    L('Why does a company record warranty costs in the year of the sale, before any product has come back?', 'لماذا تسجّل شركة تكاليف الضمان في سنة البيع، قبل أن يعود أي منتج؟'),
    [L('To match the expected cost with the revenue from the same sales', 'لتقابل التكلفة المتوقعة بإيراد المبيعات نفسها'), L('Because the tax office demands the cash in advance', 'لأن مصلحة الضرائب تطلب النقد مقدمًا'), L('To make the year’s profit look higher', 'ليبدو ربح السنة أعلى')], 0,
    L('The repairs are a cost of this year’s sales. Recording an estimate now, as an expense and a provision, keeps next year’s profit from paying for this year’s revenue.', 'الإصلاحات تكلفة لمبيعات هذه السنة. وتسجيل تقدير لها الآن، مصروفًا ومخصصًا، يمنع ربح السنة القادمة من أن يدفع ثمن إيراد هذه السنة.')),
  mcq(P, W, 6, 'earnings-quality',
    L('Over three years a company’s profit rose each year while its operating cash flow fell and its receivables tripled. What should a reader do?', 'على مدى ثلاث سنوات ارتفع ربح شركة كل سنة بينما انخفض تدفقها النقدي التشغيلي وتضاعفت ذممها المدينة ثلاث مرات. ماذا ينبغي أن يفعل القارئ؟'),
    [L('Look closer: the profit may rest on sales not yet collected, or recognised too early', 'يدقق أكثر: قد يقوم الربح على مبيعات لم تُحصَّل، أو اعتُرف بها مبكرًا'), L('Nothing: rising profit proves the company is healthy', 'لا شيء: ارتفاع الربح يثبت أن الشركة سليمة'), L('Assume fraud and ignore the statements', 'يفترض الاحتيال ويتجاهل القوائم')], 0,
    L('A widening gap between profit and cash is a reason to read the notes, not proof of trouble. Growth can explain it; so can over-optimistic revenue.', 'اتساع الفجوة بين الربح والنقد سبب لقراءة الإيضاحات، لا دليل على مشكلة. قد يفسرها النمو، وقد يفسرها إيراد مفرط في التفاؤل.')),
  mcq(P, W, 7, 'asymmetry',
    L('A shop’s lawyer says it will probably lose a $10,000 lawsuit, and will probably win $10,000 in its own claim against a supplier. What is recorded now?', 'يقول محامي متجر إنه سيخسر على الأرجح دعوى بـ10,000 دولار، وسيكسب على الأرجح 10,000 دولار في دعواه هو ضد مورد. ماذا يُسجَّل الآن؟'),
    [L('The expected loss, as an expense and a provision; the gain waits until it is virtually certain', 'الخسارة المتوقعة مصروفًا ومخصصًا، أما الربح فينتظر حتى يصبح شبه مؤكد'), L('Both, so they cancel out', 'كلاهما، فيلغي أحدهما الآخر'), L('Neither, until the courts decide', 'لا شيء منهما حتى تحكم المحاكم')], 0,
    L('Conservatism treats the two differently: a probable, measurable loss is recorded now, while a gain needs much stronger proof, at most a mention in the notes until then.', 'يعامل مبدأ الحيطة والحذر الحالتين بشكل مختلف: الخسارة المرجحة القابلة للقياس تُسجَّل الآن، أما الربح فيحتاج إلى دليل أقوى بكثير، ولا يُذكر قبل ذلك إلا في الإيضاحات على الأكثر.')),
  mcq(P, W, 8, 'nrv',
    L('Goods cost $40 each. They can now be sold for $35 each, with $5 of selling costs. At what value should each one be carried?', 'تكلفة كل وحدة من بضاعة 40 دولارًا، ويمكن بيعها الآن بـ35 دولارًا مع 5 دولارات تكاليف بيع. بأي قيمة تُدرج كل وحدة؟'),
    [L('$30', '30 دولارًا'), L('$35', '35 دولارًا'), L('$40', '40 دولارًا')], 0,
    L('Net realisable value is the selling price minus the costs of selling: 35 − 5 = 30. It is below the cost of 40, so the goods are written down to 30 and the loss is recorded now.', 'صافي القيمة القابلة للتحقق هو سعر البيع ناقص تكاليف البيع: 35 − 5 = 30. وهي أقل من التكلفة البالغة 40، فتُخفَّض البضاعة إلى 30 وتُسجَّل الخسارة الآن.')),
  mcq(P, W, 9, 'cookie-jar',
    L('A company records a huge provision in a bad year, then quietly releases part of it in later years. What is the risk?', 'تسجّل شركة مخصصًا ضخمًا في سنة سيئة، ثم تردّ جزءًا منه بهدوء في السنوات التالية. ما الخطر؟'),
    [L('Later profits look better than the business really performed', 'تبدو أرباح السنوات التالية أفضل من الأداء الحقيقي للعمل'), L('Later profits look worse than reality', 'تبدو أرباح السنوات التالية أسوأ من الواقع'), L('There is no risk: more caution is always better', 'لا خطر: المزيد من الحذر أفضل دائمًا')], 0,
    L('Releasing an over-generous provision adds to profit in the year it is released, even though nothing improved. That is why standards ask for neutral estimates.', 'ردّ مخصص مبالغ فيه يضيف إلى ربح سنة الرد، مع أن شيئًا لم يتحسن. ولهذا تطلب المعايير تقديرات محايدة.')),
  mcq(P, W, 10, 'control',
    L('Under the five-step model, when does a shop recognise revenue on goods it sells?', 'وفق نموذج الخطوات الخمس، متى يعترف متجر بإيراد البضاعة التي يبيعها؟'),
    [L('When control of the goods passes to the customer, usually on delivery', 'حين تنتقل السيطرة على البضاعة إلى العميل، عادة عند التسليم'), L('When the customer signs the order', 'حين يوقّع العميل الطلب'), L('When the cash is in the bank', 'حين يصبح النقد في البنك')], 0,
    L('Revenue follows the satisfaction of the promise. A signed order is only a contract; cash can come before or after. Delivery is when control usually passes.', 'يتبع الإيراد الوفاء بالوعد. فالطلب الموقّع عقد فقط، والنقد قد يأتي قبل التسليم أو بعده. والتسليم هو عادة لحظة انتقال السيطرة.')),
  mcq(P, W, 11, 'subscription',
    L('A customer pays $240 in January for a 12-month subscription. How much revenue does the company record in January?', 'يدفع عميل 240 دولارًا في يناير مقابل اشتراك لمدة 12 شهرًا. كم إيرادًا تسجّل الشركة في يناير؟'),
    [L('$20', '20 دولارًا'), L('$240', '240 دولارًا'), L('$0 until December', '0 دولار حتى ديسمبر')], 0,
    L('The service is delivered evenly over 12 months, so $240 ÷ 12 = $20 is earned in January. The other $220 is unearned revenue, a liability, at the end of January.', 'تُقدَّم الخدمة بالتساوي على 12 شهرًا، فيُكتسب في يناير 240 ÷ 12 = 20 دولارًا. والـ220 دولارًا الباقية إيراد غير مكتسب، أي التزام، في نهاية يناير.')),
  mcq(P, W, 12, 'bundle',
    L('A phone and a two-year plan sell together for $1,200. Sold alone, the phone costs $600 and the plan $900. How much revenue belongs to the phone?', 'يُباع هاتف مع باقة لسنتين معًا بـ1,200 دولار. ولو بيع كل منهما وحده لكان سعر الهاتف 600 دولار والباقة 900 دولار. كم من الإيراد يخص الهاتف؟'),
    [L('$480', '480 دولارًا'), L('$600', '600 دولار'), L('$1,200', '1,200 دولار')], 0,
    L('The price is split by stand-alone selling prices: the phone is 600 of 1,500, or 40%, and 40% of $1,200 is $480, recognised when the customer takes the phone.', 'يُوزَّع السعر بحسب أسعار البيع المنفردة: الهاتف 600 من 1,500، أي 40%، و40% من 1,200 دولار تساوي 480 دولارًا، يُعترف بها حين يستلم العميل الهاتف.')),
]

export const concepts: Module = {
  id: W,
  courseId: 'accounting',
  order: 3,
  cover: cover(L('Unit 3', 'الوحدة 3'), L('Accounting concepts and revenue recognition', 'المفاهيم المحاسبية والاعتراف بالإيراد'), L('≈ 50 min', '≈ 50 دقيقة')),
  sections: [
    section({
      id: 'framework',
      lessons: ['framework'],
      label: L('Lesson 1', 'الدرس 1'),
      nav: L('The rules behind the numbers', 'القواعد وراء الأرقام'),
      title: L('The rules behind the numbers', 'القواعد وراء الأرقام'),
      standfirst: L('Who writes accounting rules, what makes information useful, and the assumptions every set of statements rests on.', 'من يكتب القواعد المحاسبية، وما الذي يجعل المعلومات مفيدة، والافتراضات التي تقوم عليها كل مجموعة من القوائم.'),
      blocks: [
        objectives([
          L('Why accounting needs common rules, and who sets them', 'لماذا تحتاج المحاسبة إلى قواعد مشتركة، ومن يضعها'),
          L('What makes accounting information useful: relevance and faithful representation', 'ما الذي يجعل المعلومات المحاسبية مفيدة: الملاءمة والتمثيل الصادق'),
          L('Four basic assumptions: separate entity, going concern, monetary unit, periods', 'أربعة افتراضات أساسية: الوحدة المستقلة، والاستمرارية، ووحدة القياس النقدي، والدورية'),
          L('Four basic principles: historical cost, materiality, consistency, full disclosure', 'أربعة مبادئ أساسية: التكلفة التاريخية، والأهمية النسبية، والثبات، والإفصاح الكامل'),
        ]),
        html(L(
          `<h3>Why rules are needed</h3><p>Managers prepare their own company’s statements, and managers have reasons to look good: bonuses, share prices, the terms of their loans. Without common rules, every company could pick the methods that flatter it most, and readers could compare nothing. So accounting rests on published standards, applied by management, checked by an independent auditor, and enforced by regulators.</p><p>Two sets of standards dominate. <strong>IFRS</strong>, written by the International Accounting Standards Board in London, are required in most of the world, including the European Union and Gulf states such as Saudi Arabia and the UAE. <strong>US GAAP</strong>, written by the Financial Accounting Standards Board, apply to US companies. Both rest on a <strong>conceptual framework</strong>: a short set of ideas about what financial statements are for, from which the detailed rules are built. Knowing the framework helps you understand rules you have never seen.</p><h3>What makes information useful</h3><p>The framework names two fundamental qualities. Information must be <strong>relevant</strong>: able to change a decision, by helping to predict the future or to confirm the past. And it must be a <strong>faithful representation</strong>: complete, neutral and free from error, showing what really happened rather than what looks best. Four more qualities make it better still: <strong>comparability</strong> (with other companies and other years), <strong>verifiability</strong> (independent people would reach similar numbers), <strong>timeliness</strong> and <strong>understandability</strong>.</p><p>The two main qualities can pull against each other. A building’s market value today is relevant, but hard to measure faithfully; its purchase price is easy to verify, but may be decades old. Much of accounting is a balance between the two.</p>`,
          `<h3>لماذا نحتاج إلى قواعد</h3><p>يُعدّ المديرون قوائم شركاتهم بأنفسهم، وللمديرين أسباب ليظهروا بمظهر حسن: المكافآت، وأسعار الأسهم، وشروط قروضهم. ودون قواعد مشتركة تستطيع كل شركة أن تختار الطرق التي تجمّلها أكثر، فلا يستطيع القرّاء مقارنة أي شيء. لذلك تقوم المحاسبة على معايير منشورة، تطبّقها الإدارة، ويفحصها مدقق حسابات مستقل، وتفرضها الجهات الرقابية.</p><p>تهيمن مجموعتان من المعايير. <strong>IFRS</strong>، التي يكتبها مجلس معايير المحاسبة الدولية في لندن، مطلوبة في معظم العالم، ومنه الاتحاد الأوروبي ودول خليجية مثل السعودية والإمارات. و<strong>US GAAP</strong>، التي يكتبها مجلس معايير المحاسبة المالية (<span lang="en">Financial Accounting</span>)، تُطبَّق على الشركات الأمريكية. وتقوم المجموعتان على <strong>إطار مفاهيمي</strong> (<span lang="en">Conceptual Framework</span>): مجموعة قصيرة من الأفكار عن الغرض من القوائم المالية (<span lang="en">Financial Statements</span>)، تُبنى منها القواعد التفصيلية. ومعرفة الإطار تساعدك على فهم قواعد لم ترها من قبل.</p><h3>ما الذي يجعل المعلومات مفيدة</h3><p>يسمّي الإطار خاصيتين أساسيتين. يجب أن تكون المعلومات <strong>ملائمة</strong>: قادرة على تغيير قرار، بالمساعدة على توقّع المستقبل أو تأكيد الماضي. ويجب أن تكون <strong>تمثيلًا صادقًا</strong> (<span lang="en">Faithful Representation</span>): كاملة ومحايدة وخالية من الخطأ، تُظهر ما حدث فعلًا لا ما يبدو أجمل. وتزيدها جودةً أربع خصائص أخرى: <strong>القابلية للمقارنة</strong> (مع شركات أخرى وسنوات أخرى)، و<strong>القابلية للتحقق</strong> (يصل أشخاص مستقلون إلى أرقام متقاربة)، و<strong>التوقيت المناسب</strong> (<span lang="en">Timeliness</span>)، و<strong>القابلية للفهم</strong> (<span lang="en">Understandability</span>).</p><p>وقد تتجاذب الخاصيتان الأساسيتان. فالقيمة السوقية لمبنى اليوم ملائمة لكن يصعب قياسها بصدق، وثمن شرائه سهل التحقق لكنه قد يكون قديمًا بعقود. وجزء كبير من المحاسبة موازنة بين الاثنتين.</p>`,
        )),
        exercise('accon-q001'),
        html(L(
          `<h3>Four assumptions</h3><p>Every set of statements quietly assumes four things. When one of them stops being true, the numbers must change.</p>`,
          `<h3>أربعة افتراضات</h3><p>تفترض كل مجموعة من القوائم أربعة أمور بصمت، وحين يتوقف أحدها عن الصحة يجب أن تتغير الأرقام.</p>`,
        )),
        table(
          [L('Assumption', 'الافتراض'), L('Meaning', 'معناه'), L('At Palm Grocery (fictional)', 'في بقالة النخلة (خيالية)')],
          [
            [L('Separate entity', 'الوحدة المستقلة'), L('The business is accounted for apart from its owners', 'يُحاسب العمل بمعزل عن مالكيه'), L('The family car and home are not in the shop’s books', 'سيارة العائلة وبيتها ليسا في دفاتر المتجر')],
            [L('Going concern', 'الاستمرارية'), L('The business is expected to keep operating', 'يُتوقع أن يستمر العمل في نشاطه'), L('Fridges are shown at cost less depreciation, not at a fire-sale price', 'تظهر الثلاجات بالتكلفة ناقص الإهلاك، لا بسعر بيع اضطراري')],
            [L('Monetary unit', 'وحدة القياس النقدي'), L('Only what can be measured in money is recorded, in one currency', 'لا يُسجَّل إلا ما يمكن قياسه بالمال، وبعملة واحدة'), L('A friendly, loyal neighbourhood is not an asset', 'الحي الودود والوفي ليس أصلًا')],
            [L('Periodicity', 'الدورية'), L('The business’s life is cut into periods: months, quarters, years', 'تُقسم حياة العمل إلى فترات: أشهر وأرباع سنوات وسنوات'), L('January’s profit is measured apart from February’s', 'يُقاس ربح يناير بمعزل عن ربح فبراير')],
          ],
        ),
        html(L(
          `<p>The going-concern assumption matters most when it fails. If an auditor has serious doubt that a company can keep going for the next twelve months, the audit report must say so, and that warning alone can make lenders and suppliers pull back. If a company is expected to close, its assets are measured at what they would fetch in a sale, often far below their book values.</p>`,
          `<p>يظهر افتراض الاستمرارية بأهمية قصوى حين يسقط. فإذا ساور المدقق شك جدي في قدرة الشركة على الاستمرار خلال الاثني عشر شهرًا المقبلة، وجب أن يذكر ذلك في تقريره، وهذا التحذير وحده قد يدفع المقرضين والموردين إلى التراجع. وإذا كان متوقعًا أن تُغلق الشركة تُقاس أصولها بما ستجلبه عند البيع، وكثيرًا ما يكون أقل بكثير من قيمها الدفترية.</p>`,
        )),
        exercise('accon-q002'),
        html(L(
          `<h3>Four principles</h3><p><strong>Historical cost.</strong> Most assets are recorded at what was paid for them, because that price is a fact that can be checked. Some items, such as shares of other companies that trade on an exchange every day, are shown at their current market value (fair value) instead, because a reliable price is available every day.</p><p><strong>Materiality.</strong> An item matters if leaving it out or getting it wrong could change a reader’s decision. A $30 stapler expected to last ten years is simply expensed, not depreciated. For Walmart a $1 million error may be immaterial; for Palm Grocery it would be everything.</p><p><strong>Consistency.</strong> A company should use the same methods year after year, so years can be compared. It may change a method only for a good reason, and must then say so and show the effect.</p><p><strong>Full disclosure.</strong> Whatever a reader needs that the numbers cannot show goes in the notes: the methods used, a large lawsuit, the conditions attached to a loan, important events after the year end.</p>`,
          `<h3>أربعة مبادئ</h3><p><strong>التكلفة التاريخية (<span lang="en">Historical Cost</span>).</strong> تُسجَّل معظم الأصول (<span lang="en">Assets</span>) بما دُفع فيها، لأن هذا الثمن حقيقة يمكن التحقق منها. وبعض البنود، مثل أسهم شركات أخرى متداولة في البورصة، تظهر بقيمتها السوقية الحالية (القيمة العادلة) بدلًا من ذلك، لأن سعرًا موثوقًا متاح كل يوم.</p><p><strong>الأهمية النسبية.</strong> يكون البند مهمًا إذا كان إغفاله أو الخطأ فيه قادرًا على تغيير قرار القارئ. دبّاسة ثمنها 30 دولارًا ويُتوقع أن تدوم عشر سنوات تُسجَّل مصروفًا مباشرة دون إهلاك. وقد يكون خطأ بمليون دولار غير مهم نسبيًا لدى Walmart، بينما يكون كل شيء لدى بقالة النخلة.</p><p><strong>الثبات.</strong> ينبغي أن تستخدم الشركة الطرق نفسها سنة بعد سنة لتمكن مقارنة السنوات. ولا تغيّر طريقة إلا لسبب وجيه، وعليها حينئذ أن تفصح عن ذلك وتبيّن أثره.</p><p><strong>الإفصاح الكامل.</strong> كل ما يحتاجه القارئ ولا تستطيع الأرقام إظهاره يُذكر في الإيضاحات: الطرق المستخدمة، ودعوى قضائية كبيرة، والشروط المرفقة بقرض، والأحداث المهمة بعد نهاية السنة.</p>`,
        )),
        exercise('accon-q003'),
        takeaways([
          L('Standards (IFRS in most of the world, US GAAP in the United States) keep statements comparable and honest.', 'المعايير (IFRS في معظم العالم وUS GAAP في الولايات المتحدة) تُبقي القوائم قابلة للمقارنة وصادقة.'),
          L('Useful information is relevant and faithfully represented; comparability, verifiability, timeliness and understandability make it better.', 'المعلومات المفيدة ملائمة وممثَّلة بصدق، وتزيدها جودةً القابليةُ للمقارنة والتحقق والتوقيتُ المناسب والقابليةُ للفهم.'),
          L('Four assumptions: separate entity, going concern, monetary unit, periodicity.', 'أربعة افتراضات: الوحدة المستقلة، والاستمرارية، ووحدة القياس النقدي، والدورية.'),
          L('Four principles: historical cost, materiality, consistency, full disclosure.', 'أربعة مبادئ: التكلفة التاريخية، والأهمية النسبية، والثبات، والإفصاح الكامل.'),
        ]),
      ],
    }),

    section({
      id: 'accruals',
      lessons: ['accruals'],
      label: L('Lesson 2', 'الدرس 2'),
      nav: L('The accruals concept', 'مبدأ الاستحقاق'),
      title: L('The accruals concept: matching effort with reward', 'مبدأ الاستحقاق: مقابلة الجهد بالعائد'),
      standfirst: L('Why expenses follow the revenue they help earn, where estimates come in, and what the gap between profit and cash can tell you.', 'لماذا تتبع المصروفات الإيراد الذي تساعد على اكتسابه، وأين تدخل التقديرات، وماذا تخبرك الفجوة بين الربح والنقد.'),
      blocks: [
        objectives([
          L('The accruals concept, and matching expenses to revenue', 'مبدأ الاستحقاق، ومقابلة المصروفات بالإيرادات'),
          L('The estimates accrual accounting needs: useful lives, warranties, bad debts, bonuses', 'التقديرات التي يحتاجها أساس الاستحقاق: الأعمار الإنتاجية والضمانات والديون المعدومة والمكافآت'),
          L('How profit and cash relate over a business’s life', 'كيف يرتبط الربح بالنقد على مدى عمر العمل'),
          L('Reading the gap between profit and cash as a warning sign', 'قراءة الفجوة بين الربح والنقد إشارةَ تحذير'),
        ]),
        html(L(
          `<h3>Earning, not collecting</h3><p>Unit 2 showed the mechanics of accrual accounting. This lesson is about the idea behind it, which the standards call the accruals concept. A period’s profit should show what the business achieved in that period: the revenue it earned and the costs of earning it. When the cash arrives or leaves is a separate question, answered by the cash flow statement.</p><p>The heart of the concept is <strong>matching</strong>. Costs become expenses in the same period as the revenue they helped produce. The cost of a bag of rice becomes an expense when the bag is sold, not when it is bought. A salesperson’s commission is an expense in the month of the sale it rewards, even if it is paid next quarter. Costs that cannot be tied to particular sales, such as the shop manager’s salary or the rent, are expensed in the period in which they are used.</p>`,
          `<h3>الاكتساب لا التحصيل</h3><p>عرضت الوحدة 2 آليات أساس الاستحقاق (<span lang="en">Accrual Accounting</span>). أما هذا الدرس فعن الفكرة التي وراءها، التي تسميها المعايير مبدأ الاستحقاق. ينبغي أن يُظهر ربح الفترة ما حققه العمل فيها: الإيراد الذي اكتسبه وتكاليف اكتسابه. أما متى يدخل النقد أو يخرج فسؤال آخر، تجيب عنه قائمة التدفقات النقدية (<span lang="en">Cash Flow Statement</span>).</p><p>قلب المبدأ هو <strong>المقابلة</strong> (<span lang="en">Matching</span>). تصبح التكاليف مصروفات في الفترة نفسها التي يأتي فيها الإيراد الذي ساعدت على تحقيقه. فتكلفة كيس الأرز تصبح مصروفًا حين يُباع الكيس لا حين يُشترى. وعمولة مندوب المبيعات مصروف في شهر البيع الذي تكافئه، حتى لو دُفعت في الربع التالي. أما التكاليف التي لا يمكن ربطها بمبيعات بعينها، مثل راتب مدير المتجر أو الإيجار، فتُسجَّل مصروفًا في الفترة التي تُستهلك فيها.</p>`,
        )),
        exercise('accon-q004'),
        html(L(
          `<h3>Estimates are unavoidable</h3><p>Matching often means estimating, because the period ends before all the facts are known.</p>`,
          `<h3>التقديرات لا مفر منها</h3><p>كثيرًا ما تعني المقابلة التقدير، لأن الفترة تنتهي قبل أن تُعرف كل الحقائق.</p>`,
        )),
        table(
          [L('Item', 'البند'), L('What must be estimated', 'ما يجب تقديره')],
          [
            [L('Depreciation', 'الإهلاك'), L('How long the asset will last and what it will be worth at the end', 'كم سيدوم الأصل، وكم ستكون قيمته في النهاية')],
            [L('Warranties', 'الضمانات'), L('How many of this year’s sales will come back for repair, and at what cost', 'كم من مبيعات هذه السنة سيعود للإصلاح، وبأي تكلفة')],
            [L('Bad debts', 'الديون المعدومة'), L('How much of what customers owe will never be paid (Unit 4)', 'كم مما على العملاء لن يُدفع أبدًا (الوحدة 4)')],
            [L('Bonuses and holiday pay', 'المكافآت وأجور الإجازات'), L('What staff have earned so far but will be paid later', 'ما استحقه الموظفون حتى الآن وسيُدفع لاحقًا')],
          ],
        ),
        html(L(
          `<p>Take warranties. An electronics shop that sells 1,000 kettles with a one-year guarantee knows some will fail. If past experience says repairs cost about $3 for every kettle sold, it records a $3,000 warranty expense in the year of the sales, together with a <strong>provision</strong> (a liability) of $3,000. When a kettle comes back next year, the repair is charged against the provision, not against next year’s profit. The cost lands in the year that earned the revenue.</p>`,
          `<p>خذ الضمانات مثالًا. متجر إلكترونيات باع 1,000 غلاية بضمان لسنة واحدة يعرف أن بعضها سيتعطل. فإذا دلّت التجربة السابقة على أن الإصلاحات تكلّف نحو 3 دولارات عن كل غلاية مبيعة، سجّل مصروف ضمان قدره 3,000 دولار في سنة البيع، ومعه <strong>مخصص</strong> (التزام) قدره 3,000 دولار. وحين تعود غلاية في السنة التالية يُحمَّل إصلاحها على المخصص لا على ربح تلك السنة. فتقع التكلفة في السنة التي اكتسبت الإيراد.</p>`,
        )),
        exercise('accon-q005'),
        html(L(
          `<h3>Profit and cash over time</h3><p>Over the whole life of a business, its total profit equals all the cash it took in minus all the cash it paid out, leaving aside the money owners put in or took out and the loans borrowed and repaid. Accrual accounting changes only <em>when</em> amounts are counted, never the total. In any single year, though, profit and cash can differ a lot, and the difference, called <strong>accruals</strong>, is where judgement lives.</p><p>That makes the gap a useful check. When a company reports rising profits year after year while its cash from operations stays flat or falls, something is building up on its balance sheet: receivables customers have not paid, inventory that is not selling, or revenue recognised before it was really earned. It is not proof of trouble, since a fast-growing business ties up cash in goods and receivables, but it is a reason to read the notes.</p>`,
          `<h3>الربح والنقد على مر الزمن</h3><p>على مدى عمر العمل كله يساوي مجموع ربحه كل النقد الذي دخله ناقص كل النقد الذي دفعه، مع استبعاد المال الذي أدخله المالكون أو سحبوه والقروض المقترضة والمسددة. فأساس الاستحقاق يغيّر <em>متى</em> تُحسب المبالغ فقط، لا مجموعها أبدًا. لكن في أي سنة بمفردها قد يختلف الربح عن النقد كثيرًا، وهذا الفرق، الذي يُسمى <strong>المستحقات</strong> (<span lang="en">Accruals</span>)، هو موطن التقدير والاجتهاد.</p><p>وهذا ما يجعل الفجوة أداة فحص مفيدة. فحين تعلن شركة أرباحًا متزايدة سنة بعد سنة بينما يبقى نقدها التشغيلي ثابتًا أو ينخفض، فهناك شيء يتراكم في ميزانيتها العمومية: ذمم مدينة لم يدفعها العملاء، أو مخزون لا يُباع، أو إيراد اعتُرف به قبل أن يُكتسب فعلًا. وليس هذا دليلًا على مشكلة، فالعمل سريع النمو يجمّد نقدًا في البضاعة والذمم المدينة (<span lang="en">Accounts Receivable</span>)، لكنه سبب لقراءة الإيضاحات.</p>`,
        )),
        box('example', L('A real case: Carillion', 'حالة حقيقية: Carillion'), L(
          `<p>Carillion, one of Britain’s largest construction and services companies, reported a profit every year while its debts kept growing. Much of that profit was counted on long contracts as the work went on, from its own estimates of how each contract would end. In July 2017 it admitted the estimates had been too hopeful and set aside £845 million for losses. In January 2018 it went into liquidation.</p>`,
          `<p>كانت Carillion من أكبر شركات الإنشاءات والخدمات في بريطانيا، وأعلنت ربحًا كل سنة بينما كانت ديونها تكبر. وجاء كثير من هذا الربح من عقود طويلة يُحسب ربحها مع تقدّم العمل، بناءً على تقديراتها هي لما سينتهي إليه كل عقد. وفي يوليو 2017 اعترفت بأن تقديراتها كانت مفرطة في التفاؤل، وخصّصت 845 مليون جنيه إسترليني للخسائر. وفي يناير 2018 دخلت التصفية.</p>`,
        )),
        exercise('accon-q006'),
        takeaways([
          L('The accruals concept measures what a period earned and the costs of earning it.', 'يقيس مبدأ الاستحقاق ما اكتسبته الفترة وتكاليف اكتسابه.'),
          L('Matching puts costs in the same period as the revenue they produce; other costs go to the period in which they are used.', 'تضع المقابلة التكاليف في فترة الإيراد الذي تُنتجه، وتذهب التكاليف الأخرى إلى الفترة التي تُستهلك فيها.'),
          L('Accrual accounting needs estimates: useful lives, warranties, bad debts, bonuses.', 'يحتاج أساس الاستحقاق إلى تقديرات: الأعمار الإنتاجية والضمانات والديون المعدومة والمكافآت.'),
          L('Over a business’s life, profit and net cash agree; in a single year the gap shows where judgement lies.', 'على مدى عمر العمل يتفق الربح وصافي النقد، وفي السنة الواحدة تُظهر الفجوة موضع الاجتهاد.'),
          L('Profit rising while operating cash falls is a reason to look closer.', 'ارتفاع الربح مع انخفاض النقد التشغيلي سبب للتدقيق أكثر.'),
        ]),
      ],
    }),

    section({
      id: 'conservatism',
      lessons: ['conservatism'],
      label: L('Lesson 3', 'الدرس 3'),
      nav: L('Conservatism', 'الحيطة والحذر'),
      title: L('Conservatism: expect losses, wait for gains', 'الحيطة والحذر: توقّع الخسائر وانتظر الأرباح'),
      standfirst: L('Why accounting treats bad news and good news differently, where that shows in the statements, and where caution goes too far.', 'لماذا تعامل المحاسبة الأخبار السيئة والجيدة بشكل مختلف، وأين يظهر ذلك في القوائم، ومتى يتجاوز الحذر حده.'),
      blocks: [
        objectives([
          L('What conservatism (prudence) means, and why it exists', 'ما معنى الحيطة والحذر، ولماذا وُجد'),
          L('Inventory at the lower of cost and net realisable value', 'المخزون بالتكلفة أو صافي القيمة القابلة للتحقق، أيهما أقل'),
          L('Impairment of long-lived assets, provisions and contingencies', 'انخفاض قيمة الأصول طويلة الأجل، والمخصصات، والالتزامات المحتملة'),
          L('The cost of too much caution, and the limits of caution', 'ثمن الحذر الزائد، وحدود الحذر'),
        ]),
        html(L(
          `<h3>An asymmetric rule</h3><p>Accounting is full of uncertainty. Will this customer pay? Will those goods on the shelf sell? Will the lawsuit be lost? When in doubt, accountants lean one way: expected losses are recorded as soon as they are likely and can be estimated, while gains are recorded only when they actually happen. This is <strong>conservatism</strong>, also called <strong>prudence</strong>.</p><p>The reason is human. Managers are naturally optimistic and are often paid more when profits look good, while lenders and investors bear the cost if assets turn out to be worth less than shown. Demanding stronger proof for good news than for bad news offsets that optimism. Today’s standards put it carefully: estimates should be neutral, but under uncertainty, assets and income should not be overstated, nor liabilities and expenses understated.</p><h3>Provisions and contingencies</h3><p>A lawsuit, a guarantee or a promise to clean up a site may create an obligation whose amount or timing is uncertain. If a loss is probable and can be estimated reliably, it is recorded as a <strong>provision</strong>: an expense now and a liability on the balance sheet. If it is only possible, it is described in the notes without a number. If it is remote, nothing is said. Gains are treated far more strictly: a probable win in court is at most mentioned in the notes, and recorded only when it is virtually certain.</p>`,
          `<h3>قاعدة غير متماثلة</h3><p>المحاسبة مليئة بعدم اليقين. هل سيدفع هذا العميل؟ هل ستُباع تلك البضاعة؟ هل ستُخسر الدعوى؟ وعند الشك يميل المحاسبون في اتجاه واحد: تُسجَّل الخسائر المتوقعة حالما تصبح مرجحة ويمكن تقديرها، بينما لا تُسجَّل الأرباح إلا حين تتحقق فعلًا. هذا هو مبدأ <strong>الحيطة والحذر</strong> (<span lang="en">Conservatism</span>)، ويُسمى أيضًا <strong>التحفظ</strong> (<span lang="en">Prudence</span>).</p><p>والسبب إنساني. فالمديرون متفائلون بطبعهم، وكثيرًا ما يُكافأون أكثر حين تبدو الأرباح جيدة، بينما يتحمّل المقرضون والمستثمرون الثمن إذا تبيّن أن الأصول (<span lang="en">Assets</span>) أقل قيمة مما ظهرت. واشتراط دليل أقوى للأخبار الجيدة منه للسيئة يوازن ذلك التفاؤل. وتصوغ المعايير الحالية ذلك بعناية: ينبغي أن تكون التقديرات محايدة، لكن في ظل عدم اليقين يجب ألا تُضخَّم الأصول والدخل، ولا تُقلَّل الخصوم (<span lang="en">Liabilities</span>) والمصروفات (<span lang="en">Expenses</span>).</p><h3>المخصصات والالتزامات المحتملة</h3><p>قد تُنشئ دعوى قضائية أو كفالة أو تعهد بتنظيف موقع التزامًا غير مؤكد المبلغ أو التوقيت. فإذا كانت الخسارة مرجحة ويمكن تقديرها بموثوقية سُجّلت <strong>مخصصًا</strong>: مصروفًا الآن والتزامًا في الميزانية العمومية (<span lang="en">Balance Sheet</span>). وإذا كانت ممكنة فقط وُصفت في الإيضاحات دون رقم. وإذا كانت مستبعدة لا يُذكر شيء. أما الأرباح فتُعامل بصرامة أكبر بكثير: الفوز المرجح في المحكمة يُذكر على الأكثر في الإيضاحات، ولا يُسجَّل إلا حين يصبح شبه مؤكد.</p>`,
        )),
        exercise('accon-q007'),
        html(L(
          `<h3>Inventory: lower of cost and net realisable value</h3><p>Inventory is recorded at cost. If its value falls below cost, because goods are damaged, out of fashion or near their sell-by date, it must be written down to what it can still be sold for, minus the costs of selling it: its <strong>net realisable value</strong>. The loss hits profit now, not when the goods are finally sold. If the value rises above cost, nothing is recorded until the sale.</p><p>Suppose Palm Grocery (fictional) holds 200 boxes of mangoes that cost $10 a box. A heatwave ripens them early, and they can now be sold only at $6 a box, with $1 a box to deliver them. Net realisable value is $5 a box, so the shop writes the boxes down by $5 each, $1,000 in all, and records a $1,000 loss this month. Had mango prices doubled instead, the boxes would have stayed at $10 until they were sold.</p>`,
          `<h3>المخزون: التكلفة أو صافي القيمة القابلة للتحقق، أيهما أقل</h3><p>يُسجَّل المخزون (<span lang="en">Inventory</span>) بالتكلفة. فإذا انخفضت قيمته عن التكلفة، لأن البضاعة تالفة أو خرجت من الموضة أو اقترب تاريخ انتهائها، وجب تخفيضها إلى ما يمكن بيعها به ناقص تكاليف بيعها: <strong>صافي القيمة القابلة للتحقق</strong> (<span lang="en">Net Realisable Value</span>). وتصيب الخسارة الربح الآن، لا حين تُباع البضاعة أخيرًا. وإذا ارتفعت القيمة فوق التكلفة لا يُسجَّل شيء حتى البيع.</p><p>لنفترض أن لدى بقالة النخلة (خيالية) 200 صندوق مانجو كلّف كل منها 10 دولارات. ثم أنضجتها موجة حر قبل أوانها، فصار لا يمكن بيعها إلا بـ6 دولارات للصندوق، مع دولار واحد للصندوق لتوصيلها. صافي القيمة القابلة للتحقق 5 دولارات للصندوق، فيخفّض المتجر قيمة كل صندوق 5 دولارات، أي 1,000 دولار إجمالًا، ويسجّل خسارة قدرها 1,000 دولار هذا الشهر. ولو تضاعفت أسعار المانجو بدلًا من ذلك لبقيت الصناديق بـ10 دولارات حتى تُباع.</p>`,
        )),
        exercise('accon-q008'),
        html(L(
          `<h3>Impairment: when long-lived assets lose value</h3><p>The same logic applies to buildings, equipment and businesses that were bought. If an asset can no longer earn back the value it carries on the balance sheet, it is <strong>impaired</strong> and written down. In June 2020, early in the pandemic, the oil company BP cut its long-term forecast for oil prices and said it would write down the value of its oil and gas assets by up to $17.5 billion. No cash left the company; the write-down recorded that fields bought or developed in better times were now worth less. Under IFRS, which BP uses, an impairment can later be reversed if values recover (except for goodwill); under US GAAP, it cannot.</p><h3>When caution goes too far</h3><p>Conservatism has a cost. If a company writes down too much in a bad year, its profits in later years look better than they really are, as the over-cautious provisions are quietly released. Analysts call such over-generous provisions <strong>cookie-jar reserves</strong>: a jar of profit to dip into when needed. That is why modern standards ask for neutral estimates and treat deliberate over-caution as an error, just like over-optimism.</p><p>Nor can caution protect readers from fraud. At the German payments company Wirecard, €1.9 billion of cash shown on the balance sheet turned out in June 2020 to be missing, and probably never to have existed; the company filed for insolvency within days. Prudent estimates help only when the underlying facts are real, which is why audits check the facts themselves, such as asking banks directly to confirm balances.</p>`,
          `<h3>انخفاض القيمة: حين تفقد الأصول طويلة الأجل قيمتها</h3><p>ينطبق المنطق نفسه على المباني والمعدات والأعمال المشتراة. فإذا لم يعد الأصل قادرًا على استرداد القيمة التي يظهر بها في الميزانية العمومية، تكون قيمته قد <strong>انخفضت</strong> ويُخفَّض. في يونيو 2020، في بداية الجائحة، خفّضت شركة النفط BP توقعاتها لأسعار النفط على المدى الطويل، وأعلنت أنها ستخفّض قيمة أصولها من النفط والغاز بما يصل إلى 17.5 مليار دولار. لم يخرج أي نقد من الشركة، بل سجّل التخفيض أن حقولًا اشتُريت أو طُوّرت في أوقات أفضل صارت تساوي أقل. ووفق IFRS، التي تطبّقها BP، يجوز عكس انخفاض القيمة لاحقًا إذا تعافت القيم (عدا الشهرة)، أما وفق US GAAP فلا يجوز.</p><h3>حين يتجاوز الحذر حده</h3><p>للحيطة والحذر ثمن. فإذا خفّضت شركة أكثر من اللازم في سنة سيئة، بدت أرباحها في السنوات التالية أفضل من حقيقتها، حين تُردّ المخصصات المبالغ فيها بهدوء. ويسمي المحللون هذه المخصصات السخية <strong>احتياطيات جرة البسكويت</strong> (<span lang="en">Cookie-jar Reserves</span>): جرة من الربح تُغرف منها عند الحاجة. ولهذا تطلب المعايير الحديثة تقديرات محايدة، وتعدّ الحذر المتعمد المبالغ فيه خطأً مثل التفاؤل المبالغ فيه.</p><p>ولا يستطيع الحذر أن يحمي القرّاء من الاحتيال. ففي شركة المدفوعات الألمانية Wirecard، تبيّن في يونيو 2020 أن 1.9 مليار يورو من النقد الظاهر في الميزانية العمومية مفقودة، وأنها على الأرجح لم توجد قط، وتقدّمت الشركة بطلب إعسار خلال أيام. فالتقديرات الحذرة لا تنفع إلا حين تكون الحقائق الأساسية حقيقية، ولهذا يفحص التدقيق الحقائق نفسها، كأن يطلب من البنوك مباشرة تأكيد الأرصدة.</p>`,
        )),
        exercise('accon-q009'),
        takeaways([
          L('Conservatism records expected losses early and gains only when they happen.', 'يسجّل مبدأ الحيطة والحذر الخسائر المتوقعة مبكرًا، والأرباح فقط حين تتحقق.'),
          L('Probable, measurable losses become provisions; possible ones go in the notes; gains wait until virtually certain.', 'الخسائر المرجحة القابلة للقياس تصبح مخصصات، والممكنة تُذكر في الإيضاحات، والأرباح تنتظر حتى تصبح شبه مؤكدة.'),
          L('Inventory is carried at the lower of cost and net realisable value.', 'يُدرج المخزون بالتكلفة أو صافي القيمة القابلة للتحقق، أيهما أقل.'),
          L('Impaired long-lived assets are written down; IFRS allows reversals, US GAAP does not.', 'تُخفَّض الأصول طويلة الأجل التي انخفضت قيمتها، وتسمح IFRS بعكس ذلك ولا تسمح به US GAAP.'),
          L('Too much caution distorts later profits, and no caution replaces checking the facts.', 'الحذر الزائد يشوّه أرباح السنوات التالية، ولا يغني أي حذر عن فحص الحقائق.'),
        ]),
      ],
    }),

    section({
      id: 'revenue',
      lessons: ['revenue'],
      label: L('Lesson 4', 'الدرس 4'),
      nav: L('Revenue recognition', 'الاعتراف بالإيراد'),
      title: L('Revenue recognition: when is a sale a sale?', 'الاعتراف بالإيراد: متى يكون البيع بيعًا؟'),
      standfirst: L('The five steps companies follow to decide when, and how much, revenue to record, from gift vouchers to airline tickets and phone bundles.', 'الخطوات الخمس التي تتبعها الشركات لتقرر متى تسجّل الإيراد وكم تسجّل، من قسائم الهدايا إلى تذاكر الطيران وباقات الهواتف.'),
      blocks: [
        objectives([
          L('The principle: revenue is recognised when control passes to the customer', 'المبدأ: يُعترف بالإيراد حين تنتقل السيطرة إلى العميل'),
          L('The five steps shared by IFRS and US GAAP', 'الخطوات الخمس المشتركة بين IFRS وUS GAAP'),
          L('Cash received in advance: vouchers, tickets and subscriptions', 'النقد المقبوض مقدمًا: القسائم والتذاكر والاشتراكات'),
          L('Bundles, long contracts and the risk of recognising revenue too early', 'الباقات والعقود الطويلة وخطر الاعتراف بالإيراد مبكرًا'),
        ]),
        html(L(
          `<h3>The most important number</h3><p>Revenue is usually the largest number on the income statement, and it drives almost every other: margins, growth, the value investors put on a company. It is also where many accounting scandals began, because the temptation is always to count a sale a little sooner. Since 2018 the rules have been almost word for word the same under IFRS (the standard IFRS 15) and US GAAP (Topic 606): revenue is recognised when, or as, the business transfers control of the promised goods or services to the customer, at the amount it expects to be entitled to.</p><h3>Five steps</h3><p>Both standards apply that principle through the same five steps.</p>`,
          `<h3>أهم رقم</h3><p>الإيراد عادةً أكبر رقم في قائمة الدخل (<span lang="en">Income Statement</span>)، ويحرّك كل رقم آخر تقريبًا: الهوامش، والنمو، والقيمة التي يعطيها المستثمرون للشركة. وهو أيضًا المكان الذي بدأت منه فضائح محاسبية كثيرة، لأن الإغراء دائمًا أن يُحسب البيع قبل أوانه بقليل. ومنذ 2018 صارت القواعد متطابقة تقريبًا حرفًا بحرف في IFRS (المعيار IFRS 15) وUS GAAP (الموضوع 606): يُعترف بالإيراد عندما، أو بقدر ما، ينقل العمل إلى العميل السيطرة على البضائع أو الخدمات الموعودة، وبالمبلغ الذي يتوقع أن يستحقه.</p><h3>خمس خطوات</h3><p>يطبّق المعياران هذا المبدأ عبر الخطوات الخمس نفسها.</p>`,
        )),
        table(
          [L('Step', 'الخطوة'), L('Question', 'السؤال'), L('Palm Grocery (fictional) selling to a café', 'بقالة النخلة (خيالية) تبيع لمقهى')],
          [
            [L('1. Identify the contract', '1. تحديد العقد'), L('Is there an agreement that creates rights and obligations?', 'هل هناك اتفاق يُنشئ حقوقًا والتزامات؟'), L('The café orders goods on the shop’s usual credit terms', 'يطلب المقهى بضاعة بشروط الآجل المعتادة للمتجر')],
            [L('2. Identify the performance obligations', '2. تحديد التزامات الأداء'), L('What distinct things were promised?', 'ما الأشياء المستقلة التي وُعد بها؟'), L('Delivering the goods', 'تسليم البضاعة')],
            [L('3. Determine the transaction price', '3. تحديد سعر المعاملة'), L('How much does the business expect to receive?', 'كم يتوقع العمل أن يقبض؟'), L('$1,000, less any expected discount or returns', '1,000 دولار، ناقص أي خصم أو مردودات متوقعة')],
            [L('4. Allocate the price', '4. توزيع السعر'), L('If several things were promised, how much belongs to each?', 'إذا وُعد بعدة أشياء، فكم يخص كلًّا منها؟'), L('One obligation, so all of it', 'التزام واحد، فيخصه السعر كله')],
            [L('5. Recognise revenue', '5. الاعتراف بالإيراد'), L('When is each promise kept: at a point in time, or over time?', 'متى يُوفى بكل وعد: في لحظة أم على مدى زمني؟'), L('When the goods are delivered to the café', 'حين تُسلَّم البضاعة إلى المقهى')],
          ],
        ),
        html(L(
          `<p>For a grocery selling at the till, all five steps happen in a second. The steps matter when promises and payments are spread out in time.</p>`,
          `<p>في البيع عند صندوق البقالة تحدث الخطوات الخمس في ثانية واحدة. وتظهر أهميتها حين تتوزع الوعود والمدفوعات على الزمن.</p>`,
        )),
        exercise('accon-q010'),
        html(L(
          `<h3>Paid in advance: a liability first</h3><p>In December, Palm Grocery sells $1,000 of gift vouchers for the holidays. Cash rises by $1,000, but nothing has been delivered yet, so this is not revenue. The shop owes its customers goods, so it records a liability: <strong>unearned revenue</strong> (also called deferred revenue or a contract liability). When a $50 voucher is spent in January, $50 moves from the liability to revenue. If experience shows that about 5% of vouchers are never used, that expected <strong>breakage</strong> is recognised as revenue gradually, in step with the vouchers that are used.</p><p>Airlines work the same way on a huge scale. When a passenger buys a ticket for a flight in three months, carriers such as Emirates record the money as a liability, and the revenue only when the flight takes place. Subscriptions spread revenue over time: a $120 yearly streaming plan gives the provider $10 of revenue for each month the service is available.</p>`,
          `<h3>مدفوع مقدمًا: التزام أولًا</h3><p>في ديسمبر تبيع بقالة النخلة قسائم هدايا للأعياد بقيمة 1,000 دولار. يرتفع النقد 1,000 دولار، لكن لم يُسلَّم شيء بعد، فهذا ليس إيرادًا. فالمتجر مدين لعملائه ببضاعة، فيسجّل التزامًا: <strong>الإيراد غير المكتسب</strong> (ويُسمى أيضًا الإيراد المؤجل أو التزام العقد). وحين تُنفق قسيمة بـ50 دولارًا في يناير تنتقل 50 دولارًا من الالتزام إلى الإيراد. وإذا دلّت التجربة على أن نحو 5% من القسائم لا تُستخدم أبدًا، يُعترف بهذا الجزء المتوقع ألا يُستخدم إيرادًا بالتدريج، بالتوازي مع القسائم المستخدمة.</p><p>وتعمل شركات الطيران بالطريقة نفسها على نطاق هائل. فحين يشتري مسافر تذكرة لرحلة بعد ثلاثة أشهر، تسجّل شركات مثل طيران الإمارات المال التزامًا، ولا تسجّل الإيراد إلا حين تتم الرحلة. والاشتراكات توزّع الإيراد على الزمن: باقة بث سنوية بـ120 دولارًا تعطي مقدّم الخدمة 10 دولارات إيرادًا عن كل شهر تتاح فيه الخدمة.</p>`,
        )),
        exercise('accon-q011'),
        html(L(
          `<h3>Bundles and long contracts</h3><p>When one price covers several promises, it is split among them in proportion to their stand-alone selling prices. A mobile operator that sells a phone with a two-year plan for $50 a month, $1,200 in all, delivers two things: the phone, today, and the network service, over two years. If the phone alone sells for $600 and the plan alone for $900, the phone gets 600 ÷ 1,500 = 40% of the price, or $480, recognised when the customer walks out of the shop. The other $720 is spread over the 24 months, $30 a month.</p><p>Some promises are kept over time: building a road, writing custom software, a year of office cleaning. Revenue is then recognised as the work progresses, often measured by the share of the total expected costs spent so far. That makes profit depend on estimates of the costs still to come, which is how Carillion, in Lesson 2, came to recognise profits that never arrived.</p>`,
          `<h3>الباقات والعقود الطويلة</h3><p>حين يغطي سعر واحد عدة وعود، يُوزَّع عليها بنسبة أسعار بيعها المنفردة. مشغّل اتصالات يبيع هاتفًا مع باقة لسنتين بـ50 دولارًا شهريًا، أي 1,200 دولار إجمالًا، يقدّم شيئين: الهاتف اليوم، وخدمة الشبكة على مدى سنتين. فإذا كان الهاتف يُباع وحده بـ600 دولار والباقة وحدها بـ900 دولار، يأخذ الهاتف 600 ÷ 1,500 = 40% من السعر، أي 480 دولارًا، يُعترف بها حين يغادر العميل المتجر. وتُوزَّع الـ720 دولارًا الباقية على الأشهر الـ24، بواقع 30 دولارًا شهريًا.</p><p>وبعض الوعود يُوفى بها على مدى زمني: بناء طريق، أو كتابة برنامج حسب الطلب، أو عام من تنظيف المكاتب. فيُعترف بالإيراد مع تقدّم العمل، ويُقاس ذلك غالبًا بنسبة ما أُنفق حتى الآن من التكاليف الكلية المتوقعة. وهذا يجعل الربح معتمدًا على تقديرات التكاليف المتبقية، وهكذا اعترفت Carillion، التي رأيناها في الدرس 2، بأرباح لم تصل أبدًا.</p>`,
        )),
        exercise('accon-q012'),
        box('mistake', L('Common mistake: recognising revenue too early', 'خطأ شائع: الاعتراف بالإيراد مبكرًا'), L(
          `<p>Shipping goods to a distributor that can send back whatever it cannot sell, booking a sale before the customer has accepted the product, or invoicing a year of service up front and calling it this month’s revenue: all count revenue before control has really passed. They make this year look better at next year’s expense, and they are among the first things auditors and analysts look for.</p>`,
          `<p>شحن بضاعة إلى موزع يستطيع أن يعيد كل ما لا يبيعه، أو تسجيل بيع قبل أن يقبل العميل المنتج، أو إصدار فاتورة بخدمة سنة كاملة مقدمًا وعدّها إيراد هذا الشهر: كلها تحسب الإيراد قبل أن تنتقل السيطرة فعلًا. وهي تجعل هذه السنة تبدو أفضل على حساب السنة القادمة، ومن أول ما يبحث عنه المدققون والمحللون.</p>`,
        )),
        takeaways([
          L('Revenue is recognised when, or as, control passes to the customer, at the amount the business expects to receive.', 'يُعترف بالإيراد عندما، أو بقدر ما، تنتقل السيطرة إلى العميل، وبالمبلغ الذي يتوقع العمل أن يقبضه.'),
          L('Five steps: contract, performance obligations, price, allocation, recognition.', 'خمس خطوات: العقد، والتزامات الأداء، والسعر، والتوزيع، والاعتراف.'),
          L('Cash received in advance is unearned revenue, a liability, until the goods or service are delivered.', 'النقد المقبوض مقدمًا إيراد غير مكتسب، أي التزام، حتى تُسلَّم البضاعة أو الخدمة.'),
          L('A bundle’s price is split by stand-alone selling prices; long contracts recognise revenue as the work progresses.', 'يُوزَّع سعر الباقة بحسب أسعار البيع المنفردة، وتعترف العقود الطويلة بالإيراد مع تقدّم العمل.'),
          L('Recognising revenue too early is one of the most common ways profits are overstated.', 'الاعتراف بالإيراد مبكرًا من أكثر الطرق شيوعًا لتضخيم الأرباح.'),
        ]),
      ],
    }),
  ],
  questions,
}
