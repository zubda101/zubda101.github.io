// Original course content. Walmart is described from its annual report (Form 10-K) for the year ended 31 January
// 2024, with figures rounded; other real-world facts are as widely reported. Palm Grocery is fictional and its figures
// are illustrations, as is the LIFO company in the last lesson.
import type { Module } from '../../types'
import { L, box, cover, diagram, exercise, html, mcq, objectives, section, table, takeaways } from '../../helpers'

const W = 'short-term-assets'
const P = 'acsta'

const questions = [
  mcq(P, W, 1, 'cash-discount',
    L('Terms are 2/10, net 30 on a $2,000 invoice. The customer pays on day 8. How much cash does the seller receive?', 'شروط فاتورة بقيمة 2,000 دولار هي 2/10، صافي 30. دفع العميل في اليوم الثامن. كم نقدًا يقبض البائع؟'),
    [L('$1,960', '1,960 دولارًا'), L('$2,000', '2,000 دولار'), L('$1,800', '1,800 دولار')], 0,
    L('Paying within 10 days earns the 2% discount: 2% of $2,000 is $40, so the customer pays $1,960. The $40 is recorded as a sales discount.', 'الدفع خلال 10 أيام يمنح خصم 2%: و2% من 2,000 دولار تساوي 40 دولارًا، فيدفع العميل 1,960 دولارًا. وتُسجَّل الـ40 دولارًا خصمَ مبيعات.')),
  mcq(P, W, 2, 'discount-cost',
    L('Why can skipping a 2/10, net 30 discount be expensive for the buyer?', 'لماذا قد يكون التخلي عن خصم 2/10، صافي 30 مكلفًا للمشتري؟'),
    [L('Keeping the money 20 extra days costs about 2%, roughly 37% a year', 'الاحتفاظ بالمال 20 يومًا إضافيًا يكلّف نحو 2%، أي نحو 37% سنويًا'), L('The seller charges interest from the first day', 'لأن البائع يفرض فائدة من اليوم الأول'), L('It is never expensive; 2% is small', 'ليس مكلفًا أبدًا، فـ2% مبلغ صغير')], 0,
    L('There are about 18 periods of 20 days in a year, so giving up 2% for 20 days of credit is like borrowing at about 37% a year, far above most bank rates.', 'في السنة نحو 18 فترة من 20 يومًا، فالتخلي عن 2% مقابل 20 يومًا من الائتمان يشبه الاقتراض بنحو 37% سنويًا، وهذا أعلى بكثير من معظم أسعار البنوك.')),
  mcq(P, W, 3, 'returns',
    L('A retailer sells $10,000 of goods in December and, from experience, expects $800 of them to come back in January. What December revenue should it report?', 'باع تاجر تجزئة بضاعة بقيمة 10,000 دولار في ديسمبر، ويتوقع من تجربته أن يعود منها ما قيمته 800 دولار في يناير. كم إيرادًا يعلن عن ديسمبر؟'),
    [L('$9,200, with $800 shown as a refund liability', '9,200 دولار، مع إظهار 800 دولار التزامًا بالرد'), L('$10,000, recording the returns in January', '10,000 دولار، وتسجيل المردودات في يناير'), L('$800', '800 دولار')], 0,
    L('Revenue should be what the business expects to keep. Estimating returns at the time of sale puts the reduction in December, the month of the sale.', 'ينبغي أن يكون الإيراد هو ما يتوقع العمل الاحتفاظ به. وتقدير المردودات وقت البيع يضع التخفيض في ديسمبر، شهر البيع.')),
  mcq(P, W, 4, 'allowance',
    L('Why does the allowance method record bad debts before any customer has actually failed to pay?', 'لماذا تسجّل طريقة المخصص الديون المعدومة قبل أن يتخلف أي عميل عن الدفع فعلًا؟'),
    [L('To put the expense in the same period as the sales that caused it', 'لتضع المصروف في الفترة نفسها التي حدثت فيها المبيعات المسببة له'), L('To reduce tax by guessing high', 'لتخفيض الضريبة بالمبالغة في التقدير'), L('Because the law requires every debt to be written off', 'لأن القانون يشترط شطب كل دين')], 0,
    L('Some credit sales will never be collected; that is a cost of making them. Estimating it now matches the cost with the revenue and shows receivables at what will really come in.', 'بعض المبيعات الآجلة لن تُحصَّل أبدًا، وهذه تكلفة لإجرائها. وتقديرها الآن يقابل التكلفة بالإيراد، ويُظهر الذمم المدينة بما سيُحصَّل فعلًا.')),
  mcq(P, W, 5, 'ageing',
    L('The ageing of receivables says the allowance should be $1,500. It already has a balance of $400. What is this year’s bad debt expense?', 'يُظهر تحليل أعمار الذمم أن المخصص يجب أن يكون 1,500 دولار، وفيه رصيد قائم قدره 400 دولار. كم مصروف الديون المعدومة هذه السنة؟'),
    [L('$1,100', '1,100 دولار'), L('$1,500', '1,500 دولار'), L('$1,900', '1,900 دولار')], 0,
    L('The ageing gives the balance the allowance needs. The expense is whatever brings it there: 1,500 − 400 = 1,100.', 'يعطي تحليل الأعمار الرصيد الذي يحتاجه المخصص، والمصروف هو ما يوصله إليه: 1,500 − 400 = 1,100.')),
  mcq(P, W, 6, 'write-off',
    L('A $600 receivable is written off against the allowance. What happens to net receivables and to profit?', 'شُطب دين مدين بقيمة 600 دولار مقابل المخصص. ماذا يحدث لصافي الذمم المدينة وللربح؟'),
    [L('Neither changes', 'لا يتغير أي منهما'), L('Both fall by $600', 'ينخفض كلاهما 600 دولار'), L('Net receivables fall by $600; profit is unchanged', 'ينخفض صافي الذمم المدينة 600 دولار ولا يتغير الربح')], 0,
    L('The receivable and the allowance both fall by $600, so their difference stays the same. The expense was recorded earlier, when the allowance was set up.', 'ينخفض الدين المدين والمخصص كلاهما 600 دولار، فيبقى الفرق بينهما كما هو. أما المصروف فسُجّل من قبل، حين كُوّن المخصص.')),
  mcq(P, W, 7, 'inventory-cost',
    L('Which cost is included in the cost of inventory?', 'أي تكلفة تدخل في تكلفة المخزون؟'),
    [L('Freight paid to bring the goods to the shop', 'أجرة الشحن المدفوعة لجلب البضاعة إلى المتجر'), L('Advertising the goods', 'الإعلان عن البضاعة'), L('Delivering goods to a customer', 'توصيل البضاعة إلى عميل')], 0,
    L('Inventory cost covers what it takes to get the goods ready for sale where they are. Advertising and delivery to customers are costs of selling, expensed in the period.', 'تشمل تكلفة المخزون ما يلزم لتجهيز البضاعة للبيع في مكانها. أما الإعلان والتوصيل للعملاء فتكاليف بيع، تُسجَّل مصروفًا في الفترة.')),
  mcq(P, W, 8, 'cogs',
    L('Beginning inventory $5,000, purchases $20,000, ending inventory $7,000. What is cost of goods sold?', 'مخزون أول المدة 5,000 دولار، والمشتريات 20,000 دولار، ومخزون آخر المدة 7,000 دولار. كم تكلفة البضاعة المباعة؟'),
    [L('$18,000', '18,000 دولار'), L('$32,000', '32,000 دولار'), L('$22,000', '22,000 دولار')], 0,
    L('Goods available for sale are 5,000 + 20,000 = 25,000. Whatever is not left at the end was sold: 25,000 − 7,000 = 18,000.', 'البضاعة المتاحة للبيع 5,000 + 20,000 = 25,000. وما لم يبقَ في آخر المدة فقد بيع: 25,000 − 7,000 = 18,000.')),
  mcq(P, W, 9, 'shrinkage',
    L('A perpetual system shows $12,000 of inventory, but the count finds $11,600. What is the $400 difference?', 'يُظهر نظام الجرد المستمر مخزونًا قيمته 12,000 دولار، لكن الجرد الفعلي يجد 11,600 دولار. ما فرق الـ400 دولار؟'),
    [L('Shrinkage (theft, damage or errors), recorded as an expense, usually within cost of goods sold', 'عجز في المخزون (سرقة أو تلف أو أخطاء)، يُسجَّل مصروفًا، عادةً ضمن تكلفة البضاعة المباعة'), L('Extra revenue', 'إيراد إضافي'), L('A liability to the supplier', 'التزام تجاه المورد')], 0,
    L('The records say what should be there; the count says what is. The missing goods are a loss, so the records are lowered to the count and the $400 becomes an expense.', 'تقول السجلات ما يجب أن يكون موجودًا، ويقول الجرد ما هو موجود فعلًا. والبضاعة الناقصة خسارة، فتُخفَّض السجلات إلى نتيجة الجرد وتصبح الـ400 دولار مصروفًا.')),
  mcq(P, W, 10, 'fifo',
    L('A shop buys 10 units at $5, then 10 units at $7, and sells 10 units. Under FIFO, what is cost of goods sold?', 'يشتري متجر 10 وحدات بـ5 دولارات، ثم 10 وحدات بـ7 دولارات، ويبيع 10 وحدات. كم تكلفة البضاعة المباعة وفق طريقة الوارد أولًا صادر أولًا؟'),
    [L('$50', '50 دولارًا'), L('$70', '70 دولارًا'), L('$60', '60 دولارًا')], 0,
    L('First in, first out: the 10 units sold carry the oldest cost, $5 each, so cost of goods sold is $50. The 10 units left carry the newer $7 cost.', 'الوارد أولًا صادر أولًا: الوحدات العشر المباعة تحمل أقدم تكلفة، 5 دولارات للوحدة، فتكون تكلفة البضاعة المباعة 50 دولارًا، وتحمل الوحدات العشر الباقية التكلفة الأحدث، 7 دولارات.')),
  mcq(P, W, 11, 'rising-prices',
    L('Prices have been rising all year. Which method reports the highest gross profit?', 'ظلت الأسعار ترتفع طوال السنة. أي طريقة تُظهر أعلى مجمل ربح؟'),
    [L('FIFO', 'الوارد أولًا صادر أولًا (FIFO)'), L('LIFO', 'الوارد أخيرًا صادر أولًا (LIFO)'), L('Weighted average', 'المتوسط المرجح')], 0,
    L('FIFO matches the oldest, cheapest costs against today’s prices, so cost of goods sold is lowest and gross profit highest. LIFO does the opposite; the average sits between.', 'تقابل طريقة FIFO أقدم التكاليف وأرخصها بأسعار اليوم، فتكون تكلفة البضاعة المباعة أدنى ومجمل الربح أعلى. وتفعل LIFO العكس، ويقع المتوسط بينهما.')),
  mcq(P, W, 12, 'ifrs-lifo',
    L('A Saudi retailer reporting under IFRS wants to use LIFO to lower its reported profit. Can it?', 'تاجر تجزئة سعودي يُعدّ قوائمه وفق IFRS يريد استخدام LIFO ليخفّض ربحه المعلن. هل يستطيع؟'),
    [L('No: IFRS does not permit LIFO; it can use FIFO or weighted average', 'لا: لا تسمح IFRS بطريقة LIFO، ويمكنه استخدام FIFO أو المتوسط المرجح'), L('Yes, if it tells its auditors', 'نعم، إذا أبلغ مدققيه'), L('Yes: IFRS requires LIFO', 'نعم: تشترط IFRS طريقة LIFO')], 0,
    L('LIFO is allowed only under US GAAP. Under IFRS, used in Saudi Arabia and most of the world, the choice is FIFO, weighted average, or specific identification for unique items.', 'لا تُسمح LIFO إلا وفق US GAAP. أما وفق IFRS، المطبقة في السعودية ومعظم العالم، فالخيار بين FIFO والمتوسط المرجح، أو التمييز المحدد للأصناف الفريدة.')),
  mcq(P, W, 13, 'walmart-receivables',
    L('Why are Walmart’s receivables so small compared with its revenue?', 'لماذا ذمم Walmart المدينة صغيرة جدًا مقارنة بإيراداتها؟'),
    [L('Most shoppers pay at the till, in cash or by card, so few sales are made on credit', 'معظم المتسوقين يدفعون عند الصندوق نقدًا أو بالبطاقة، فقليل من المبيعات يتم بالآجل'), L('Walmart writes off all its receivables each year', 'Walmart تشطب كل ذممها المدينة كل سنة'), L('US GAAP does not let retailers record receivables', 'US GAAP لا تسمح لتجار التجزئة بتسجيل الذمم المدينة')], 0,
    L('Receivables arise only when delivery comes before payment. In a supermarket, payment and delivery happen together at the till, and card payments settle within days.', 'تنشأ الذمم المدينة فقط حين يسبق التسليمُ الدفع. وفي السوبرماركت يحدث الدفع والتسليم معًا عند الصندوق، وتُسوّى مدفوعات البطاقات خلال أيام.')),
  mcq(P, W, 14, 'turnover',
    L('A retailer’s inventory turnover falls from 9 to 7 times a year. What does that suggest?', 'ينخفض معدل دوران المخزون لدى تاجر تجزئة من 9 مرات إلى 7 مرات في السنة. ماذا يشير ذلك؟'),
    [L('Goods are sitting longer before they sell; it may hold too many goods, or the wrong ones', 'البضاعة تبقى مدة أطول قبل بيعها، وقد يكون لديه مخزون زائد أو غير مناسب'), L('Goods are selling faster', 'البضاعة تُباع أسرع'), L('Its receivables are being collected faster', 'ذممه المدينة تُحصَّل أسرع')], 0,
    L('Turnover is cost of sales divided by average inventory. A fall means more inventory for the same sales: days in inventory rise from about 41 to about 52.', 'معدل الدوران هو تكلفة المبيعات مقسومة على متوسط المخزون. وانخفاضه يعني مخزونًا أكبر للمبيعات نفسها: ترتفع أيام المخزون من نحو 41 يومًا إلى نحو 52 يومًا.')),
  mcq(P, W, 15, 'lifo-reserve',
    L('Inventory at LIFO is $80 million and the LIFO reserve is $12 million. What would inventory be under FIFO?', 'المخزون وفق LIFO قيمته 80 مليون دولار، واحتياطي LIFO قيمته 12 مليون دولار. كم ستكون قيمة المخزون وفق FIFO؟'),
    [L('$92 million', '92 مليون دولار'), L('$68 million', '68 مليون دولار'), L('$80 million', '80 مليون دولار')], 0,
    L('The LIFO reserve is the amount by which FIFO inventory exceeds LIFO inventory, so FIFO inventory is 80 + 12 = 92 million.', 'احتياطي LIFO هو المقدار الذي يزيد به مخزون FIFO على مخزون LIFO، فيكون مخزون FIFO 80 + 12 = 92 مليونًا.')),
]

export const shortTermAssets: Module = {
  id: W,
  courseId: 'accounting',
  order: 4,
  cover: cover(L('Unit 4', 'الوحدة 4'), L('Receivables and inventories', 'الذمم المدينة والمخزون'), L('≈ 60 min', '≈ 60 دقيقة')),
  sections: [
    section({
      id: 'receivables',
      lessons: ['receivables'],
      label: L('Lesson 1', 'الدرس 1'),
      nav: L('Receivables: discounts and returns', 'الذمم المدينة: الخصومات والمردودات'),
      title: L('Receivables: discounts and returns', 'الذمم المدينة: الخصومات والمردودات'),
      standfirst: L('Selling on credit, paying customers to pay early, and taking goods back, and how each changes revenue and receivables.', 'البيع بالآجل، ومكافأة العملاء على الدفع المبكر، واسترداد البضاعة، وكيف يغيّر كل منها الإيراد والذمم المدينة.'),
      blocks: [
        objectives([
          L('What short-term assets and accounts receivable are, and why businesses sell on credit', 'ما الأصول قصيرة الأجل والذمم المدينة، ولماذا تبيع الأعمال بالآجل'),
          L('Cash discounts such as 2/10, net 30, and their true cost', 'خصومات تعجيل الدفع مثل 2/10، صافي 30، وتكلفتها الحقيقية'),
          L('Sales returns and allowances, and estimating them at the time of sale', 'مردودات المبيعات ومسموحاتها، وتقديرها وقت البيع'),
          L('From gross sales to net sales', 'من إجمالي المبيعات إلى صافي المبيعات'),
        ]),
        html(L(
          `<h3>Selling now, collecting later</h3><p>Short-term assets, also called current assets, are the ones a business expects to turn into cash or use up within a year. After cash itself, the two largest for most companies are <strong>accounts receivable</strong>, money customers owe, and <strong>inventories</strong>, goods waiting to be sold. This unit takes each in turn.</p><p>A receivable arises whenever a business delivers first and is paid later. Shops selling to families are paid at the till, but businesses that sell to other businesses almost always give time to pay, often 30 to 60 days, because customers expect it and competitors offer it. Credit wins sales, but it ties up cash and brings risks: customers may pay late, send goods back, or never pay at all. Accounting for receivables means showing what the business really expects to collect.</p><h3>Cash discounts: paying customers to pay early</h3><p>To speed up collection, a seller may offer a discount for early payment. Invoice terms of <strong>2/10, net 30</strong> mean: take 2% off if you pay within 10 days; otherwise pay the full amount within 30 days.</p><p>Palm Grocery (fictional) sells $5,000 of goods to a café on 2/10, net 30. It records the full sale: debit accounts receivable $5,000, credit sales $5,000. If the café pays within 10 days, it sends $4,900; the shop debits cash $4,900 and <strong>sales discounts</strong> $100, and credits receivables $5,000. Sales discounts is a <em>contra-revenue</em> account: it is subtracted from sales on the income statement. If the café pays on day 30, the shop simply receives $5,000. (Under today’s revenue standards, a seller that expects most customers to take the discount records the expected amount up front instead; the total effect is the same.)</p>`,
          `<h3>البيع الآن والتحصيل لاحقًا</h3><p>الأصول (<span lang="en">Assets</span>) قصيرة الأجل، وتُسمى أيضًا الأصول المتداولة (<span lang="en">Current Assets</span>)، هي التي يتوقع العمل أن يحوّلها إلى نقد أو يستهلكها خلال سنة. وبعد النقد نفسه يكون أكبرها في معظم الشركات <strong>الذمم المدينة</strong> (<span lang="en">Accounts Receivable</span>)، أي المال المستحق على العملاء، و<strong>المخزون</strong> (<span lang="en">Inventory</span>)، أي البضاعة التي تنتظر البيع. وتتناول هذه الوحدة كلًّا منهما.</p><p>تنشأ الذمة المدينة كلما سلّم العمل أولًا وقبض لاحقًا. المتاجر التي تبيع للعائلات تقبض عند الصندوق، لكن الأعمال التي تبيع لأعمال أخرى تمنح مهلة للدفع في كل الحالات تقريبًا، كثيرًا ما تكون من 30 إلى 60 يومًا، لأن العملاء يتوقعونها والمنافسين يقدّمونها. البيع بالآجل يجلب المبيعات، لكنه يجمّد النقد ويحمل مخاطر: قد يتأخر العملاء في الدفع، أو يعيدون البضاعة، أو لا يدفعون أبدًا. ومحاسبة الذمم المدينة تعني إظهار ما يتوقع العمل تحصيله فعلًا.</p><h3>خصم تعجيل الدفع: مكافأة العملاء على الدفع المبكر</h3><p>لتسريع التحصيل قد يعرض البائع خصمًا على الدفع المبكر. وشروط الفاتورة <strong>2/10، صافي 30</strong> تعني: اخصم 2% إن دفعت خلال 10 أيام، وإلا فادفع المبلغ كاملًا خلال 30 يومًا.</p><p>تبيع بقالة النخلة (خيالية) بضاعة بقيمة 5,000 دولار لمقهى بشروط 2/10، صافي 30. تسجّل البيع كاملًا: من حـ/ الذمم المدينة 5,000 إلى حـ/ المبيعات 5,000. فإذا دفع المقهى خلال 10 أيام أرسل 4,900 دولار، فيجعل المتجر النقدية مدينة بـ4,900 دولار و<strong>خصم المبيعات</strong> (<span lang="en">Sales Discounts</span>) مدينًا بـ100 دولار، والذمم المدينة دائنة بـ5,000 دولار. وخصم المبيعات حساب <em>مقابل للإيراد</em>: يُطرح من المبيعات في قائمة الدخل (<span lang="en">Income Statement</span>). أما إذا دفع المقهى في اليوم الثلاثين فيقبض المتجر 5,000 دولار ببساطة. (ووفق معايير الإيراد الحالية، البائع الذي يتوقع أن يأخذ معظم العملاء الخصم يسجّل المبلغ المتوقع منذ البداية، والأثر الإجمالي واحد.)</p>`,
        )),
        exercise('acsta-q001'),
        html(L(
          `<p>Is 2% a small price? For the café, skipping the discount means keeping $4,900 for 20 more days at a cost of $100. That is about 2% for 20 days, or roughly 37% a year. A café that can borrow at 10% should borrow and take the discount. For the seller, the same arithmetic says that early cash is expensive: it should offer the discount only if the faster cash, and fewer unpaid invoices, are worth it.</p>`,
          `<p>هل 2% ثمن صغير؟ بالنسبة للمقهى، التخلي عن الخصم يعني الاحتفاظ بـ4,900 دولار لعشرين يومًا إضافية بتكلفة 100 دولار. هذا نحو 2% مقابل 20 يومًا، أي نحو 37% سنويًا. فالمقهى الذي يستطيع الاقتراض بفائدة 10% ينبغي أن يقترض ويأخذ الخصم. وبالنسبة للبائع، يقول الحساب نفسه إن النقد المبكر مكلف: فلا يعرض الخصم إلا إذا كان النقد الأسرع وقلة الفواتير غير المدفوعة يستحقان ذلك.</p>`,
        )),
        exercise('acsta-q002'),
        html(L(
          `<h3>Sales returns and allowances</h3><p>Customers send goods back, or keep faulty goods in exchange for a price cut, called an <strong>allowance</strong>. Either way, the seller has earned less than its sales figure says. Returns and allowances go into another contra-revenue account, so the original sale stays visible and managers can see how much is coming back.</p><p>If a café returns $300 of spoiled cheese it bought on credit, Palm Grocery debits <strong>sales returns and allowances</strong> $300 and credits receivables $300. If returned goods can be sold again, their cost also moves back from cost of goods sold to inventory; spoiled cheese cannot, so its cost stays an expense.</p><p>Waiting for returns to happen would put them in the wrong period: a December sale returned in January would flatter December and hurt January. So companies with frequent returns estimate them at the time of sale, from experience, and record only the revenue they expect to keep. Online clothing sellers, whose customers often order several sizes and send most of them back, recognise revenue on only part of what they ship; the expected refunds sit on the balance sheet as a liability.</p>`,
          `<h3>مردودات المبيعات ومسموحاتها</h3><p>يعيد العملاء البضاعة، أو يحتفظون ببضاعة معيبة مقابل تخفيض في السعر يُسمى <strong>مسموحات</strong>. وفي الحالتين يكون البائع قد اكتسب أقل مما يقوله رقم مبيعاته. وتُسجَّل المردودات والمسموحات في حساب آخر مقابل للإيراد، فيبقى البيع الأصلي ظاهرًا ويستطيع المديرون رؤية حجم ما يعود.</p><p>إذا أعاد مقهى جبنًا تالفًا بقيمة 300 دولار اشتراه بالآجل، تجعل بقالة النخلة حساب <strong>مردودات المبيعات ومسموحاتها</strong> (<span lang="en">Sales Returns and Allowances</span>) مدينًا بـ300 دولار والذمم المدينة دائنة بـ300 دولار. وإذا أمكن بيع البضاعة المرتجعة من جديد تعود تكلفتها أيضًا من تكلفة البضاعة المباعة (<span lang="en">Cost of Goods Sold</span>) إلى المخزون، أما الجبن التالف فلا يمكن بيعه، فتبقى تكلفته مصروفًا.</p><p>وانتظار وقوع المردودات يضعها في الفترة الخاطئة: فبيع ديسمبر الذي يُرد في يناير يجمّل ديسمبر ويضر يناير. لذلك تقدّر الشركات التي تكثر لديها المردودات حجمها وقت البيع، من تجربتها، ولا تسجّل إلا الإيراد الذي تتوقع الاحتفاظ به. فبائعو الملابس عبر الإنترنت، الذين كثيرًا ما يطلب عملاؤهم عدة مقاسات ويعيدون معظمها، لا يعترفون بالإيراد إلا عن جزء مما يشحنونه، وتظهر المبالغ المتوقع ردها في الميزانية العمومية (<span lang="en">Balance Sheet</span>) التزامًا.</p>`,
        )),
        exercise('acsta-q003'),
        html(L(
          `<h3>From gross sales to net sales</h3><p>Here is how Palm Grocery’s sales to cafés in March come together.</p>`,
          `<h3>من إجمالي المبيعات إلى صافيها</h3><p>هكذا تتجمع مبيعات بقالة النخلة للمقاهي في مارس.</p>`,
        )),
        table(
          [L('Palm Grocery, sales to cafés in March', 'بقالة النخلة، المبيعات للمقاهي في مارس'), L('$', 'دولار')],
          [
            [L('Gross sales', 'إجمالي المبيعات'), L('40,000', '40,000')],
            [L('Less sales returns and allowances', 'ناقص مردودات المبيعات ومسموحاتها'), L('(1,200)', '(1,200)')],
            [L('Less sales discounts', 'ناقص خصم المبيعات'), L('(500)', '(500)')],
            [L('<strong>Net sales</strong>', '<strong>صافي المبيعات</strong> (<span lang="en">Net Sales</span>)'), L('<strong>38,300</strong>', '<strong>38,300</strong>')],
          ],
        ),
        html(L(
          `<p>Published income statements usually show only net sales; the contra accounts appear in the notes or in internal reports. Watching them over time tells managers a lot: rising returns point to quality problems, and rising discounts can mean that customers are short of cash or that competitors are pressing on price.</p>`,
          `<p>قوائم الدخل المنشورة تُظهر عادةً صافي المبيعات فقط، أما الحسابات المقابلة فتظهر في الإيضاحات أو في التقارير الداخلية. ومتابعتها على مر الزمن تخبر المديرين بالكثير: ارتفاع المردودات يشير إلى مشكلات في الجودة، وارتفاع الخصومات قد يعني أن العملاء يعانون نقصًا في النقد أو أن المنافسين يضغطون على الأسعار.</p>`,
        )),
        takeaways([
          L('Accounts receivable are amounts customers owe for goods or services already delivered.', 'الذمم المدينة مبالغ مستحقة على العملاء عن بضائع أو خدمات سُلّمت بالفعل.'),
          L('Terms such as 2/10, net 30 reward early payment; skipping the discount is costly for the buyer.', 'شروط مثل 2/10، صافي 30 تكافئ الدفع المبكر، والتخلي عن الخصم مكلف للمشتري.'),
          L('Sales discounts and sales returns and allowances are contra-revenue accounts subtracted from gross sales.', 'خصم المبيعات ومردودات المبيعات ومسموحاتها حسابات مقابلة للإيراد تُطرح من إجمالي المبيعات.'),
          L('Expected returns are estimated at the time of sale, so revenue lands in the right period.', 'تُقدَّر المردودات المتوقعة وقت البيع، ليقع الإيراد في فترته الصحيحة.'),
        ]),
      ],
    }),

    section({
      id: 'bad-debts',
      lessons: ['bad-debts'],
      label: L('Lesson 2', 'الدرس 2'),
      nav: L('Bad debts', 'الديون المعدومة'),
      title: L('Bad debts: when customers do not pay', 'الديون المعدومة: حين لا يدفع العملاء'),
      standfirst: L('Estimating what will never be collected, the allowance method, and what the allowance tells a reader.', 'تقدير ما لن يُحصَّل أبدًا، وطريقة المخصص، وما يخبر به المخصص القارئ.'),
      blocks: [
        objectives([
          L('Why bad debts are an expense of the period of the sale', 'لماذا الديون المعدومة مصروف لفترة البيع'),
          L('The direct write-off method, and why standards reject it', 'طريقة الشطب المباشر، ولماذا ترفضها المعايير'),
          L('The allowance method, by percentage of sales and by ageing', 'طريقة المخصص، بنسبة من المبيعات وبتحليل أعمار الذمم'),
          L('Writing off and recovering a debt, and reading days sales outstanding', 'شطب دين واسترداده، وقراءة متوسط فترة التحصيل'),
        ]),
        html(L(
          `<h3>A cost of selling on credit</h3><p>Some customers never pay. They go out of business, disappear, or dispute the bill forever. For any business that sells on credit this is a normal cost, like shoplifting for a shop. The question is when to record it.</p><p>The simplest answer is the <strong>direct write-off method</strong>: wait until a debt is clearly lost, then record an expense and remove the receivable. Its flaw is timing. A sale made in November may be written off the following June, so November’s profit looks too high and June’s too low, and at the year end the balance sheet shows receivables the business will never collect. Accounting standards therefore require, for any material amount, the <strong>allowance method</strong>.</p><h3>The allowance method</h3><p>Under the allowance method, the business estimates at the end of each period how much of its receivables will not be collected, and records that amount as an expense now, in the period of the sales. Because it does not yet know <em>which</em> customers will fail, it cannot reduce any single customer’s account. Instead it credits a separate account, the <strong>allowance for doubtful accounts</strong>, which is subtracted from receivables on the balance sheet. Today’s rules (IFRS 9, and the US standard known as CECL) describe this as recording the losses expected over the life of the receivables.</p>`,
          `<h3>تكلفة من تكاليف البيع بالآجل</h3><p>بعض العملاء لا يدفعون أبدًا: يخرجون من السوق، أو يختفون، أو يجادلون في الفاتورة بلا نهاية. وهذه تكلفة عادية لكل عمل يبيع بالآجل، مثل السرقة في المتاجر. والسؤال هو متى تُسجَّل.</p><p>أبسط إجابة هي <strong>طريقة الشطب المباشر</strong> (<span lang="en">Direct Write-off Method</span>): انتظر حتى يتضح أن الدين ضاع، ثم سجّل مصروفًا واحذف الذمة المدينة. وعيبها التوقيت. فبيع تم في نوفمبر قد يُشطب في يونيو التالي، فيبدو ربح نوفمبر أعلى من حقيقته وربح يونيو أدنى، وفي نهاية السنة تُظهر الميزانية العمومية (<span lang="en">Balance Sheet</span>) ذممًا مدينة لن يحصّلها العمل أبدًا. لذلك تشترط المعايير المحاسبية، في أي مبلغ ذي أهمية نسبية، <strong>طريقة المخصص</strong> (<span lang="en">Allowance Method</span>).</p><h3>طريقة المخصص</h3><p>وفق طريقة المخصص يقدّر العمل في نهاية كل فترة كم من ذممه المدينة لن يُحصَّل، ويسجّل هذا المبلغ مصروفًا الآن، في فترة المبيعات. ولأنه لا يعرف بعد <em>أي</em> العملاء سيتخلفون، لا يستطيع تخفيض حساب عميل بعينه، بل يجعل حسابًا مستقلًا دائنًا هو <strong>مخصص الديون المشكوك في تحصيلها</strong> (<span lang="en">Allowance for Doubtful Accounts</span>)، الذي يُطرح من الذمم المدينة (<span lang="en">Accounts Receivable</span>) في الميزانية العمومية. وتصف القواعد الحالية (IFRS 9، والمعيار الأمريكي المعروف باسم CECL) ذلك بأنه تسجيل للخسائر المتوقعة على مدى عمر الذمم المدينة.</p>`,
        )),
        table(
          [L('Palm Grocery (fictional), 31 December', 'بقالة النخلة (خيالية)، 31 ديسمبر'), L('$', 'دولار')],
          [
            [L('Accounts receivable', 'الذمم المدينة'), L('20,000', '20,000')],
            [L('Less allowance for doubtful accounts', 'ناقص مخصص الديون المشكوك في تحصيلها'), L('(1,000)', '(1,000)')],
            [L('<strong>Receivables, net</strong>', '<strong>صافي الذمم المدينة</strong>'), L('<strong>19,000</strong>', '<strong>19,000</strong>')],
          ],
        ),
        html(L(
          `<p>In its first year, with no allowance yet, the shop’s entry is: debit bad debt expense $1,000; credit allowance for doubtful accounts $1,000. Profit falls by $1,000 this year, and the balance sheet shows the $19,000 the shop actually expects to collect.</p>`,
          `<p>في سنته الأولى، ولا مخصص لديه بعد، يكون قيد المتجر: من حـ/ مصروف الديون المعدومة 1,000 إلى حـ/ مخصص الديون المشكوك في تحصيلها 1,000. فينخفض الربح 1,000 دولار هذه السنة، وتُظهر الميزانية العمومية الـ19,000 دولار التي يتوقع المتجر تحصيلها فعلًا.</p>`,
        )),
        exercise('acsta-q004'),
        html(L(
          `<h3>Two ways to estimate</h3><p><strong>Percentage of sales.</strong> If, over the years, about 1% of credit sales has never been collected, the expense each period is 1% of that period’s credit sales. It is quick and matches the expense to the sales well, but it can let the allowance drift away from what customers actually owe.</p><p><strong>Ageing of receivables.</strong> Receivables are sorted by how long they have been unpaid, and each group gets its own expected loss rate: the older the debt, the less likely it is to be paid. The total is the balance the allowance should have.</p>`,
          `<h3>طريقتان للتقدير</h3><p><strong>نسبة من المبيعات.</strong> إذا لم يُحصَّل على مر السنين نحو 1% من المبيعات الآجلة، يكون المصروف في كل فترة 1% من مبيعاتها الآجلة. إنها سريعة وتقابل المصروف بالمبيعات جيدًا، لكنها قد تترك المخصص يبتعد عما هو مستحق فعلًا على العملاء.</p><p><strong>تحليل أعمار الذمم.</strong> تُصنَّف الذمم المدينة بحسب مدة بقائها دون دفع، ولكل فئة نسبة خسارة متوقعة خاصة بها: كلما قدُم الدين قلّ احتمال دفعه. والمجموع هو الرصيد الذي يجب أن يكون عليه المخصص.</p>`,
        )),
        table(
          [L('Days unpaid', 'مدة عدم الدفع'), L('Amount ($)', 'المبلغ (دولار)'), L('Expected loss', 'الخسارة المتوقعة'), L('Allowance ($)', 'المخصص (دولار)')],
          [
            [L('Not yet due', 'لم تستحق بعد'), L('15,000', '15,000'), L('2%', '2%'), L('300', '300')],
            [L('1 to 30 days late', 'متأخرة من 1 إلى 30 يومًا'), L('3,000', '3,000'), L('5%', '5%'), L('150', '150')],
            [L('31 to 90 days late', 'متأخرة من 31 إلى 90 يومًا'), L('1,500', '1,500'), L('10%', '10%'), L('150', '150')],
            [L('Over 90 days late', 'متأخرة أكثر من 90 يومًا'), L('500', '500'), L('80%', '80%'), L('400', '400')],
            [L('<strong>Total</strong>', '<strong>المجموع</strong>'), L('<strong>20,000</strong>', '<strong>20,000</strong>'), L('', ''), L('<strong>1,000</strong>', '<strong>1,000</strong>')],
          ],
        ),
        html(L(
          `<p>The ageing shows that one small group, $500 of very old debts, accounts for 40% of the expected losses. That is useful to managers too: it says whose door to knock on first. And if the allowance already had $200 left from last year, the shop would record only $800 of expense this year, enough to bring the allowance to the $1,000 the ageing says it needs.</p>`,
          `<p>يُظهر تحليل الأعمار أن فئة صغيرة واحدة، 500 دولار من ديون قديمة جدًا، مسؤولة عن 40% من الخسائر المتوقعة. وهذا مفيد للمديرين أيضًا: إنه يقول لهم أي باب يطرقون أولًا. ولو كان في المخصص رصيد متبقٍ من السنة الماضية قدره 200 دولار، لما سجّل المتجر هذه السنة إلا 800 دولار مصروفًا، تكفي لإيصال المخصص إلى الـ1,000 دولار التي يقول التحليل إنه يحتاجها.</p>`,
        )),
        exercise('acsta-q005'),
        html(L(
          `<h3>Writing off, and getting lucky</h3><p>In February the shop learns that a café owing $600 has closed for good. It <strong>writes off</strong> the debt: debit the allowance $600, credit receivables $600. Notice what does not change. There is no expense, because the loss was already counted last year when the allowance was set up. And net receivables stay the same, because the receivable and the allowance both fall by $600.</p><p>If the café’s owner later pays after all, the write-off is reversed (debit receivables, credit the allowance), and the cash is then collected as usual. Again, profit is not affected.</p>`,
          `<h3>الشطب، والحظ الحسن</h3><p>في فبراير يعلم المتجر أن مقهى مدينًا له بـ600 دولار أغلق نهائيًا. فـ<strong>يشطب</strong> الدين: من حـ/ المخصص 600 إلى حـ/ الذمم المدينة 600. ولاحظ ما لا يتغير. لا مصروف، لأن الخسارة حُسبت في السنة الماضية حين كُوّن المخصص. ويبقى صافي الذمم المدينة كما هو، لأن الذمة المدينة والمخصص كليهما ينخفضان 600 دولار.</p><p>وإذا دفع صاحب المقهى لاحقًا رغم كل شيء، يُعكس الشطب (من حـ/ الذمم المدينة إلى حـ/ المخصص)، ثم يُحصَّل النقد كالمعتاد. ومرة أخرى لا يتأثر الربح.</p>`,
        )),
        exercise('acsta-q006'),
        html(L(
          `<h3>Reading the allowance</h3><p>Two quick checks help when reading real statements. First, the allowance as a share of gross receivables: if it falls while customers are paying more slowly, the company may be under-reserving to flatter its profit. Second, <strong>days sales outstanding</strong> (DSO): receivables ÷ revenue × 365, the average number of days customers take to pay. Palm Grocery’s $19,000 of net receivables against $160,000 of credit sales for the year gives about 43 days. A DSO that rises year after year means cash is coming in more slowly.</p>`,
          `<h3>قراءة المخصص</h3><p>فحصان سريعان يساعدان عند قراءة القوائم الحقيقية. الأول: المخصص نسبةً من إجمالي الذمم المدينة، فإذا انخفض بينما يتباطأ العملاء في الدفع، فقد تكون الشركة تقلّل المخصص لتجمّل ربحها. والثاني: <strong>متوسط فترة التحصيل</strong> (<span lang="en">Days Sales Outstanding</span>): الذمم المدينة ÷ الإيرادات (<span lang="en">Revenue</span>) × 365، أي متوسط عدد الأيام التي يستغرقها العملاء للدفع. فصافي الذمم المدينة لبقالة النخلة البالغ 19,000 دولار مقابل مبيعات آجلة سنوية قدرها 160,000 دولار يعطي نحو 43 يومًا. وارتفاع هذا المتوسط سنة بعد سنة يعني أن النقد يدخل أبطأ.</p>`,
        )),
        takeaways([
          L('Bad debts are a cost of credit sales and belong in the period of the sale.', 'الديون المعدومة تكلفة للمبيعات الآجلة وتخص فترة البيع.'),
          L('The direct write-off method is simple but mismatches; standards require the allowance method for material amounts.', 'طريقة الشطب المباشر بسيطة لكنها تُخل بالمقابلة، وتشترط المعايير طريقة المخصص للمبالغ ذات الأهمية النسبية.'),
          L('Estimate with a percentage of sales or by ageing receivables; older debts get higher loss rates.', 'يُقدَّر المخصص بنسبة من المبيعات أو بتحليل أعمار الذمم، وللديون الأقدم نسب خسارة أعلى.'),
          L('A write-off lowers the receivable and the allowance together; it changes neither profit nor net receivables.', 'الشطب يخفّض الذمة المدينة والمخصص معًا، ولا يغيّر الربح ولا صافي الذمم المدينة.'),
          L('Watch the allowance ratio and days sales outstanding over time.', 'راقب نسبة المخصص ومتوسط فترة التحصيل على مر الزمن.'),
        ]),
      ],
    }),

    section({
      id: 'inventories',
      lessons: ['inventories'],
      label: L('Lesson 3', 'الدرس 3'),
      nav: L('Inventories', 'المخزون'),
      title: L('Inventories: goods waiting to be sold', 'المخزون: بضاعة تنتظر البيع'),
      standfirst: L('What the cost of inventory includes, how cost of goods sold is worked out, and the two ways shops keep track of their goods.', 'ما تشمله تكلفة المخزون، وكيف تُحسب تكلفة البضاعة المباعة، والطريقتان اللتان تتابع بهما المتاجر بضاعتها.'),
      blocks: [
        objectives([
          L('What inventory is for a retailer and for a manufacturer', 'ما المخزون لدى تاجر التجزئة ولدى المصنّع'),
          L('Which costs go into inventory, and which do not', 'أي التكاليف تدخل في المخزون، وأيها لا يدخل'),
          L('The cost of goods sold equation', 'معادلة تكلفة البضاعة المباعة'),
          L('Perpetual and periodic systems, and shrinkage', 'نظام الجرد المستمر ونظام الجرد الدوري، وعجز المخزون'),
        ]),
        html(L(
          `<h3>The biggest asset in many businesses</h3><p>For a retailer, <strong>inventory</strong> is the goods on the shelves and in the warehouse, bought to be resold. For a manufacturer it comes in three stages: <strong>raw materials</strong>, <strong>work in progress</strong> (goods partly made) and <strong>finished goods</strong>. Either way it is often the largest current asset, and managing it well is one of the main jobs of a retailer: too little and customers leave empty-handed; too much and cash sits on the shelves, goods spoil, and prices must be cut.</p><p>Inventory links the two main statements. While goods are unsold, their cost is an asset on the balance sheet. When they are sold, their cost moves to the income statement as <strong>cost of goods sold</strong>, matched against the revenue from the sale.</p><h3>What goes into the cost</h3><p>The cost of inventory includes everything needed to get the goods ready for sale where they are: the purchase price, less any trade discounts, plus import duties, the freight to bring the goods in, and handling. Palm Grocery (fictional) imports a container of olive oil: $8,000 for the oil, $900 of shipping and $300 of customs duty. Its inventory cost is $9,200. The costs of selling the goods, such as advertising or delivery to customers, are not part of inventory; they are expenses of the period. Nor are storage costs once the goods are ready, or abnormal waste.</p>`,
          `<h3>أكبر الأصول في أعمال كثيرة</h3><p>لدى تاجر التجزئة <strong>المخزون</strong> (<span lang="en">Inventory</span>) هو البضاعة على الرفوف وفي المستودع، المشتراة لإعادة بيعها. ولدى المصنّع يأتي على ثلاث مراحل: <strong>المواد الخام</strong> (<span lang="en">Raw Materials</span>)، و<strong>الإنتاج تحت التشغيل</strong> (بضاعة صُنعت جزئيًا)، و<strong>البضاعة التامة الصنع</strong> (<span lang="en">Finished Goods</span>). وفي الحالتين كثيرًا ما يكون أكبر الأصول المتداولة (<span lang="en">Current Assets</span>)، وإدارته الجيدة من أهم مهام تاجر التجزئة: إن قلّ غادر العملاء بأيدٍ فارغة، وإن زاد جمد النقد على الرفوف، وتلفت البضاعة، واضطر التاجر إلى خفض الأسعار.</p><p>يربط المخزون القائمتين الرئيسيتين. فما دامت البضاعة لم تُبع، تبقى تكلفتها أصلًا في الميزانية العمومية (<span lang="en">Balance Sheet</span>). وحين تُباع تنتقل تكلفتها إلى قائمة الدخل (<span lang="en">Income Statement</span>) <strong>تكلفةً للبضاعة المباعة</strong>، تقابل إيراد البيع.</p><h3>ما الذي يدخل في التكلفة</h3><p>تشمل تكلفة المخزون كل ما يلزم لتجهيز البضاعة للبيع في مكانها: سعر الشراء ناقص أي خصم تجاري، زائد الرسوم الجمركية، وأجرة شحن البضاعة إلى الداخل، والمناولة. تستورد بقالة النخلة (خيالية) حاوية زيت زيتون: 8,000 دولار ثمن الزيت، و900 دولار للشحن، و300 دولار رسومًا جمركية. فتكلفة مخزونها 9,200 دولار. أما تكاليف بيع البضاعة، مثل الإعلان أو التوصيل للعملاء، فليست جزءًا من المخزون بل مصروفات للفترة، وكذلك تكاليف التخزين بعد أن تصبح البضاعة جاهزة، والهدر غير العادي.</p>`,
        )),
        exercise('acsta-q007'),
        html(L(
          `<h3>The cost of goods sold equation</h3><p>Every unit of inventory either was sold during the period or is still there at the end. That gives one of the most useful equations in accounting:</p><p><strong>Beginning inventory + Purchases = Goods available for sale = Cost of goods sold + Ending inventory</strong></p>`,
          `<h3>معادلة تكلفة البضاعة المباعة</h3><p>كل وحدة من المخزون إما بيعت خلال الفترة وإما ما زالت موجودة في نهايتها. وهذا يعطي إحدى أكثر المعادلات فائدة في المحاسبة:</p><p><strong>مخزون أول المدة + المشتريات = البضاعة المتاحة للبيع = تكلفة البضاعة المباعة (<span lang="en">Cost of Goods Sold</span>) + مخزون آخر المدة</strong></p>`,
        )),
        table(
          [L('Palm Grocery, February', 'بقالة النخلة، فبراير'), L('$', 'دولار')],
          [
            [L('Inventory on 1 February', 'المخزون في 1 فبراير'), L('9,000', '9,000')],
            [L('+ Purchases during February', '+ المشتريات خلال فبراير'), L('26,000', '26,000')],
            [L('= Goods available for sale', '= البضاعة المتاحة للبيع'), L('35,000', '35,000')],
            [L('− Inventory on 28 February (counted)', '− المخزون في 28 فبراير (بالجرد)'), L('(11,000)', '(11,000)')],
            [L('<strong>= Cost of goods sold</strong>', '<strong>= تكلفة البضاعة المباعة</strong>'), L('<strong>24,000</strong>', '<strong>24,000</strong>')],
          ],
        ),
        html(L(
          `<p>The equation also shows why the inventory count matters so much. Every dollar of inventory missed at the count becomes an extra dollar of cost of goods sold, and a dollar less profit. Every dollar counted twice is a dollar of profit that does not exist.</p>`,
          `<p>وتُظهر المعادلة أيضًا لماذا يهم جرد المخزون إلى هذا الحد. فكل دولار من المخزون يُغفل في الجرد يصبح دولارًا إضافيًا في تكلفة البضاعة المباعة، ودولارًا أقل في الربح. وكل دولار يُعدّ مرتين دولار من ربح غير موجود.</p>`,
        )),
        exercise('acsta-q008'),
        html(L(
          `<h3>Perpetual and periodic systems</h3><p>Businesses keep track of inventory in one of two ways. A <strong>perpetual system</strong> updates the inventory record with every purchase and every sale: each scan at the till also records the cost of the item sold. Managers can see how much of each item is left at any moment and reorder automatically. A <strong>periodic system</strong> records purchases only, and works out cost of goods sold at the end of the period from a physical count, using the equation above. It is cheaper to run, and small shops used it for generations.</p><p>Barcode scanners and cheap software have made perpetual systems standard even in small shops. But they do not remove the need to count. The gap between what the records say and what is on the shelves is <strong>shrinkage</strong>: theft, damage, spoilage and errors. Surveys of US retailers put it at around 1.5% of sales, a large number for businesses that keep only a few cents of every dollar. A perpetual system is what makes shrinkage visible: without a record of what should be there, the loss simply disappears into cost of goods sold.</p><p>Finally, as Unit 3 showed, inventory stays at cost only while it can be sold for at least that. Goods that are damaged, past their date or out of fashion are written down to net realisable value. For a grocery selling fresh food, such write-downs happen every week.</p>`,
          `<h3>نظام الجرد المستمر ونظام الجرد الدوري</h3><p>تتابع الأعمال مخزونها بإحدى طريقتين. <strong>نظام الجرد المستمر</strong> (<span lang="en">Perpetual Inventory System</span>) يحدّث سجل المخزون مع كل شراء وكل بيع: فكل مسح عند الصندوق يسجّل أيضًا تكلفة الصنف المباع. ويستطيع المديرون رؤية مستويات المخزون في أي لحظة وإعادة الطلب تلقائيًا. أما <strong>نظام الجرد الدوري</strong> (<span lang="en">Periodic Inventory System</span>) فيسجّل المشتريات فقط، ويحسب تكلفة البضاعة المباعة في نهاية الفترة من جرد فعلي، باستخدام المعادلة أعلاه. وهو أرخص تشغيلًا، واستخدمته المتاجر الصغيرة أجيالًا.</p><p>جعلت ماسحات الباركود والبرامج الرخيصة الجرد المستمر هو المعتاد حتى في المتاجر الصغيرة. لكنها لا تلغي الحاجة إلى الجرد الفعلي. فالفرق بين ما تقوله السجلات وما على الرفوف هو <strong>عجز المخزون</strong> (<span lang="en">Shrinkage</span>): السرقة والتلف والفساد والأخطاء. وتقدّره استطلاعات تجار التجزئة الأمريكيين بنحو 1.5% من المبيعات، وهو رقم كبير لأعمال لا تحتفظ إلا بسنتات قليلة من كل دولار. ونظام الجرد المستمر هو ما يجعل العجز ظاهرًا: فدون سجل لما يجب أن يكون موجودًا تختفي الخسارة ببساطة داخل تكلفة البضاعة المباعة.</p><p>وأخيرًا، كما رأينا في الوحدة 3، لا يبقى المخزون بالتكلفة إلا ما دام يمكن بيعه بها على الأقل. فالبضاعة التالفة أو المنتهية الصلاحية أو الخارجة من الموضة تُخفَّض إلى صافي القيمة القابلة للتحقق (<span lang="en">Net Realisable Value</span>). وفي متجر بقالة يبيع أطعمة طازجة يحدث هذا التخفيض كل أسبوع.</p>`,
        )),
        exercise('acsta-q009'),
        takeaways([
          L('Inventory is goods held for sale, or for a manufacturer, materials and goods in production.', 'المخزون بضاعة محتفظ بها للبيع، أو لدى المصنّع، مواد وبضاعة قيد الإنتاج.'),
          L('Its cost includes the purchase price and the costs of bringing the goods in; selling costs are expenses.', 'تشمل تكلفته سعر الشراء وتكاليف جلب البضاعة، أما تكاليف البيع فمصروفات.'),
          L('Beginning inventory + purchases − ending inventory = cost of goods sold.', 'مخزون أول المدة + المشتريات − مخزون آخر المدة = تكلفة البضاعة المباعة.'),
          L('Perpetual systems track every movement; periodic systems rely on a count. Counts reveal shrinkage.', 'الجرد المستمر يتابع كل حركة، والجرد الدوري يعتمد على العد الفعلي، والعد يكشف عجز المخزون.'),
          L('Inventory is carried at the lower of cost and net realisable value.', 'يُدرج المخزون بالتكلفة أو صافي القيمة القابلة للتحقق، أيهما أقل.'),
        ]),
      ],
    }),

    section({
      id: 'cost-flow',
      lessons: ['cost-flow'],
      label: L('Lesson 4', 'الدرس 4'),
      nav: L('FIFO, LIFO and the average', 'FIFO وLIFO والمتوسط'),
      title: L('FIFO, LIFO and the average: which cost leaves first?', 'FIFO وLIFO والمتوسط: أي تكلفة تخرج أولًا؟'),
      standfirst: L('When prices change, identical goods carry different costs. The method a company chooses changes its profit, its tax and its balance sheet.', 'حين تتغير الأسعار تحمل البضائع المتطابقة تكاليف مختلفة. والطريقة التي تختارها الشركة تغيّر ربحها وضريبتها وميزانيتها العمومية.'),
      blocks: [
        objectives([
          L('Why cost flow assumptions are needed', 'لماذا نحتاج إلى افتراضات لتدفق التكلفة'),
          L('FIFO, LIFO and weighted average, worked on one example', 'طرق FIFO وLIFO والمتوسط المرجح، مطبّقة على مثال واحد'),
          L('How each method changes profit, tax and the balance sheet when prices rise', 'كيف تغيّر كل طريقة الربح والضريبة والميزانية العمومية حين ترتفع الأسعار'),
          L('Where each method is allowed', 'أين يُسمح بكل طريقة'),
        ]),
        html(L(
          `<h3>Identical bags, different costs</h3><p>Palm Grocery (fictional) sells 25-kilo bags of rice. Rice prices rise through the spring, so the shop pays more for each delivery.</p>`,
          `<h3>أكياس متطابقة وتكاليف مختلفة</h3><p>تبيع بقالة النخلة (خيالية) أكياس أرز زنة 25 كيلوغرامًا. وترتفع أسعار الأرز طوال الربيع، فيدفع المتجر أكثر في كل توريد.</p>`,
        )),
        table(
          [L('Purchase', 'الشراء'), L('Bags', 'الأكياس'), L('Cost per bag ($)', 'تكلفة الكيس (دولار)'), L('Total ($)', 'المجموع (دولار)')],
          [
            [L('1 March', '1 مارس'), L('100', '100'), L('20', '20'), L('2,000', '2,000')],
            [L('1 April', '1 أبريل'), L('100', '100'), L('22', '22'), L('2,200', '2,200')],
            [L('1 May', '1 مايو'), L('100', '100'), L('26', '26'), L('2,600', '2,600')],
            [L('<strong>Available for sale</strong>', '<strong>المتاح للبيع</strong>'), L('<strong>300</strong>', '<strong>300</strong>'), L('', ''), L('<strong>6,800</strong>', '<strong>6,800</strong>')],
          ],
        ),
        html(L(
          `<p>By the end of May the shop has sold 200 bags at $35 each, for revenue of $7,000, and 100 bags are left. The bags are identical, and nobody tracks which delivery each sold bag came from. So which costs go to cost of goods sold, and which stay in inventory? The shop must assume a flow of costs, which does not have to match how the bags physically move. (To keep it simple we work the costs out at the end of the period, as a periodic system does.) The total, $6,800, is fixed; only its split between the income statement and the balance sheet changes.</p><h3>Three methods</h3><p><strong>FIFO, first in, first out</strong>, assumes the oldest goods are sold first. Cost of goods sold takes the March and April bags: 100 × $20 + 100 × $22 = $4,200. The 100 bags left carry May’s cost: $2,600.</p><p><strong>LIFO, last in, first out</strong>, assumes the newest goods are sold first. Cost of goods sold takes the May and April bags: 100 × $26 + 100 × $22 = $4,800. The bags left carry March’s old cost: $2,000.</p><p><strong>Weighted average</strong> gives every bag the same average cost: $6,800 ÷ 300 ≈ $22.67. Cost of goods sold is 200 bags at that cost, about $4,533, and the bags left carry about $2,267.</p>`,
          `<p>بحلول نهاية مايو باع المتجر 200 كيس بسعر 35 دولارًا للكيس، فبلغت إيراداته 7,000 دولار، وبقي 100 كيس. والأكياس متطابقة، ولا أحد يتتبع من أي توريد جاء كل كيس مباع. فأي التكاليف تذهب إلى تكلفة البضاعة المباعة (<span lang="en">Cost of Goods Sold</span>)، وأيها يبقى في المخزون (<span lang="en">Inventory</span>)؟ على المتجر أن يفترض تدفقًا للتكاليف، ولا يلزم أن يطابق حركة الأكياس الفعلية. (وللتبسيط نحسب التكاليف في نهاية الفترة، كما يفعل نظام الجرد الدوري.) والمجموع، 6,800 دولار، ثابت، ولا يتغير إلا توزيعه بين قائمة الدخل (<span lang="en">Income Statement</span>) والميزانية العمومية (<span lang="en">Balance Sheet</span>).</p><h3>ثلاث طرق</h3><p><strong>FIFO، الوارد أولًا صادر أولًا</strong>، تفترض أن أقدم البضاعة تُباع أولًا. فتأخذ تكلفة البضاعة المباعة أكياس مارس وأبريل: 100 × 20 + 100 × 22 = 4,200 دولار. وتحمل الأكياس المئة الباقية تكلفة مايو: 2,600 دولار.</p><p><strong>LIFO، الوارد أخيرًا صادر أولًا</strong>، تفترض أن أحدث البضاعة تُباع أولًا. فتأخذ تكلفة البضاعة المباعة أكياس مايو وأبريل: 100 × 26 + 100 × 22 = 4,800 دولار. وتحمل الأكياس الباقية تكلفة مارس القديمة: 2,000 دولار.</p><p><strong>المتوسط المرجح</strong> (<span lang="en">Weighted Average</span>) يعطي كل كيس التكلفة المتوسطة نفسها: 6,800 ÷ 300 ≈ 22.67 دولارًا. فتكون تكلفة البضاعة المباعة 200 كيس بهذه التكلفة، أي نحو 4,533 دولارًا، وتحمل الأكياس الباقية نحو 2,267 دولارًا.</p>`,
        )),
        exercise('acsta-q010'),
        html(L(
          `<h3>Same rice, three profits</h3>`,
          `<h3>الأرز نفسه، وثلاثة أرباح</h3>`,
        )),
        table(
          [L('Palm Grocery, March to May ($)', 'بقالة النخلة، من مارس إلى مايو (دولار)'), L('FIFO', 'FIFO'), L('Average', 'المتوسط'), L('LIFO', 'LIFO')],
          [
            [L('Revenue', 'الإيرادات'), L('7,000', '7,000'), L('7,000', '7,000'), L('7,000', '7,000')],
            [L('Cost of goods sold', 'تكلفة البضاعة المباعة'), L('(4,200)', '(4,200)'), L('(4,533)', '(4,533)'), L('(4,800)', '(4,800)')],
            [L('<strong>Gross profit</strong>', '<strong>مجمل الربح</strong> (<span lang="en">Gross Profit</span>)'), L('<strong>2,800</strong>', '<strong>2,800</strong>'), L('<strong>2,467</strong>', '<strong>2,467</strong>'), L('<strong>2,200</strong>', '<strong>2,200</strong>')],
            [L('Ending inventory', 'مخزون آخر المدة'), L('2,600', '2,600'), L('2,267', '2,267'), L('2,000', '2,000')],
          ],
        ),
        diagram({
          fig: L('Illustration', 'توضيح'),
          title: L('One cost of $6,800, split three ways', 'تكلفة واحدة قدرها 6,800 دولار، موزعة بثلاث طرق'),
          src: '/diagrams/acc-cost-flow.svg',
          alt: L(
            'Three bars of equal height, each 6,800. FIFO: 4,200 cost of goods sold and 2,600 ending inventory. Average: 4,533 and 2,267. LIFO: 4,800 and 2,000.',
            'ثلاثة أعمدة متساوية الارتفاع، كل منها 6,800. FIFO: تكلفة بضاعة مباعة 4,200 ومخزون آخر المدة 2,600. المتوسط: 4,533 و2,267. LIFO: 4,800 و2,000.',
          ),
          caption: L('Bars from left: FIFO, weighted average, LIFO. Dark: cost of goods sold. Light: ending inventory. Figures in dollars, from the table above.', 'الأعمدة من اليسار: FIFO، ثم المتوسط المرجح، ثم LIFO. الداكن: تكلفة البضاعة المباعة. الفاتح: مخزون آخر المدة. الأرقام بالدولار، من الجدول أعلاه.'),
        }),
        html(L(
          `<p>When prices are rising:</p><ul><li><strong>FIFO</strong> gives the highest profit, because the oldest, cheapest costs are matched against today’s prices, and the most up-to-date balance sheet, because the goods left carry recent costs.</li><li><strong>LIFO</strong> gives the lowest profit, and so the lowest income tax, because recent, higher costs are matched against revenue. But its balance sheet can be badly out of date: a company that has used LIFO for decades may carry inventory at prices from long ago.</li><li><strong>Weighted average</strong> sits between the two and smooths out price swings.</li></ul><p>When prices fall, the effects reverse. And no method changes the cash: the rice cost $6,800 whatever the bookkeeping says, except through the tax bill.</p>`,
          `<p>حين ترتفع الأسعار:</p><ul><li>تعطي <strong>FIFO</strong> أعلى ربح، لأن أقدم التكاليف وأرخصها تُقابل بأسعار اليوم، وأحدث ميزانية عمومية، لأن البضاعة الباقية تحمل تكاليف حديثة.</li><li>تعطي <strong>LIFO</strong> أدنى ربح، وبالتالي أدنى ضريبة دخل، لأن التكاليف الحديثة الأعلى تُقابل بالإيراد. لكن ميزانيتها العمومية قد تكون قديمة جدًا: فالشركة التي تستخدم LIFO منذ عقود قد تُدرج مخزونها بأسعار من زمن بعيد.</li><li>ويقع <strong>المتوسط المرجح</strong> بين الاثنتين ويخفف تقلبات الأسعار.</li></ul><p>وحين تنخفض الأسعار تنعكس الآثار. ولا تغيّر أي طريقة النقد: فقد كلّف الأرز 6,800 دولار مهما قالت الدفاتر، إلا من خلال فاتورة الضريبة.</p>`,
        )),
        exercise('acsta-q011'),
        html(L(
          `<h3>Who may use what</h3><p><strong>IFRS does not allow LIFO</strong>, so companies in Europe, the Gulf and most of the world choose between FIFO and weighted average, or, for unique items such as cars or jewellery, specific identification of each item’s own cost. <strong>US GAAP allows LIFO</strong>, and it is popular with US companies for one reason: tax. In the United States a company that uses LIFO on its tax return must also use it in its published statements, the “LIFO conformity rule”, so the lower profit shows in both places.</p><p>Whatever the choice, consistency applies: a company sticks to its method and explains it in the notes, so readers can compare years. When comparing two companies, check their methods first. A FIFO retailer and a LIFO retailer with identical businesses will report different profits and inventories in any year when prices move.</p>`,
          `<h3>من يستخدم ماذا</h3><p><strong>لا تسمح IFRS بطريقة LIFO</strong>، لذلك تختار الشركات في أوروبا والخليج ومعظم العالم بين FIFO والمتوسط المرجح، أو، للأصناف الفريدة مثل السيارات أو المجوهرات، التمييز المحدد لتكلفة كل صنف بعينه. أما <strong>US GAAP فتسمح بطريقة LIFO</strong>، وهي شائعة لدى الشركات الأمريكية لسبب واحد: الضريبة. ففي الولايات المتحدة، الشركة التي تستخدم LIFO في إقرارها الضريبي يجب أن تستخدمها أيضًا في قوائمها المنشورة، وهي «قاعدة التطابق في LIFO»، فيظهر الربح الأدنى في الموضعين.</p><p>وأيًّا كان الاختيار يسري مبدأ الثبات: تلتزم الشركة بطريقتها وتشرحها في الإيضاحات، ليستطيع القرّاء مقارنة السنوات. وعند مقارنة شركتين تحقق من طريقتيهما أولًا. فتاجر تجزئة يستخدم FIFO وآخر يستخدم LIFO، بعملين متطابقين، سيعلنان أرباحًا ومخزونًا مختلفين في أي سنة تتحرك فيها الأسعار.</p>`,
        )),
        exercise('acsta-q012'),
        takeaways([
          L('When prices change, a cost flow assumption decides which costs go to cost of goods sold and which stay in inventory.', 'حين تتغير الأسعار يحدد افتراض تدفق التكلفة أي التكاليف تذهب إلى تكلفة البضاعة المباعة وأيها يبقى في المخزون.'),
          L('FIFO sends the oldest costs to cost of goods sold, LIFO the newest, weighted average the mean.', 'ترسل FIFO أقدم التكاليف إلى تكلفة البضاعة المباعة، وLIFO أحدثها، والمتوسط المرجح متوسطها.'),
          L('With rising prices, FIFO shows higher profit and a current balance sheet; LIFO shows lower profit and tax but an older inventory value.', 'مع ارتفاع الأسعار تُظهر FIFO ربحًا أعلى وميزانية عمومية حديثة، وتُظهر LIFO ربحًا وضريبة أدنى لكن قيمة مخزون أقدم.'),
          L('IFRS bans LIFO; US GAAP allows it, and the conformity rule ties it to the tax return.', 'تمنع IFRS طريقة LIFO، وتسمح بها US GAAP، وتربطها قاعدة التطابق بالإقرار الضريبي.'),
          L('Compare companies only after checking their methods.', 'لا تقارن الشركات إلا بعد التحقق من طرقها.'),
        ]),
      ],
    }),

    section({
      id: 'walmart',
      lessons: ['walmart'],
      label: L('Lesson 5 · Case study', 'الدرس 5 · دراسة حالة'),
      nav: L('Case study: Walmart', 'دراسة حالة: Walmart'),
      title: L('Reading a real retailer: Walmart’s receivables and inventories', 'قراءة شركة تجزئة حقيقية: ذمم Walmart المدينة ومخزونها'),
      standfirst: L('The world’s largest retailer, read with the tools of this unit, and how to turn a LIFO company’s numbers into FIFO.', 'أكبر شركة تجزئة في العالم، مقروءة بأدوات هذه الوحدة، وكيف تُحوَّل أرقام شركة تستخدم LIFO إلى FIFO.'),
      blocks: [
        objectives([
          L('Where receivables and inventories sit in a real annual report', 'أين تقع الذمم المدينة والمخزون في تقرير سنوي حقيقي'),
          L('Why Walmart’s receivables are small, and what days sales outstanding shows', 'لماذا ذمم Walmart المدينة صغيرة، وماذا يُظهر متوسط فترة التحصيل'),
          L('Inventory turnover and days in inventory for a large grocer', 'معدل دوران المخزون وأيام المخزون لدى بقّال كبير'),
          L('The LIFO reserve, and converting LIFO numbers to FIFO', 'احتياطي LIFO، وتحويل أرقام LIFO إلى FIFO'),
        ]),
        html(L(
          `<h3>The world’s largest retailer</h3><p>Walmart runs more than 10,000 stores and clubs in about 20 countries and is the largest company in the world by revenue. In its financial year that ended on 31 January 2024, it reported total revenue of about $648 billion. Its annual report, the Form 10-K it files with the US Securities and Exchange Commission, is free to read online, and the two items of this unit sit near the top of its balance sheet. All the figures here are rounded from that report.</p><h3>Receivables: small for a reason</h3><p>At the end of that year Walmart’s balance sheet showed receivables, net of the allowance, of about $8.8 billion. Against $648 billion of revenue, that is tiny:</p><p><strong>Days sales outstanding = $8.8 billion ÷ $648 billion × 365 ≈ 5 days</strong></p><p>The reason is the business model. Shoppers pay at the till, in cash or by card, and card payments settle within days. So Walmart’s receivables are mostly not from shoppers at all. The notes to its accounts explain that they come mainly from sources such as insurance companies paying for pharmacy prescriptions, suppliers owing promotional allowances and rebates, and card payments still being settled. Its allowance for doubtful accounts is correspondingly small.</p><p>Compare a company that sells to other businesses on 30 to 60-day terms: its DSO might be 40 to 70 days, and its receivables a large share of its assets. Neither is good or bad in itself. What matters is the trend, and the comparison with direct competitors.</p>`,
          `<h3>أكبر شركة تجزئة في العالم</h3><p>تدير Walmart أكثر من 10,000 متجر ونادٍ للتسوق في نحو 20 دولة، وهي أكبر شركة في العالم من حيث الإيرادات (<span lang="en">Revenue</span>). وفي سنتها المالية المنتهية في 31 يناير 2024 أعلنت إيرادات إجمالية بلغت نحو 648 مليار دولار. وتقريرها السنوي، النموذج 10-K الذي تقدّمه إلى هيئة الأوراق المالية والبورصات الأمريكية، متاح للقراءة مجانًا على الإنترنت، ويقع البندان اللذان تتناولهما هذه الوحدة قرب أعلى ميزانيتها العمومية. وكل الأرقام هنا مقرّبة من ذلك التقرير.</p><h3>الذمم المدينة: صغيرة لسبب</h3><p>في نهاية تلك السنة أظهرت الميزانية العمومية (<span lang="en">Balance Sheet</span>) لـWalmart ذممًا مدينة، بعد طرح المخصص، بلغت نحو 8.8 مليار دولار. ومقارنة بإيرادات قدرها 648 مليار دولار، فهذا رقم ضئيل:</p><p><strong>متوسط فترة التحصيل (<span lang="en">Days Sales Outstanding</span>) = 8.8 مليار دولار ÷ 648 مليار دولار × 365 ≈ 5 أيام</strong></p><p>السبب هو نموذج العمل. فالمتسوقون يدفعون عند الصندوق نقدًا أو بالبطاقة، وتُسوّى مدفوعات البطاقات خلال أيام. لذلك فإن معظم ذمم Walmart المدينة ليست من المتسوقين أصلًا. وتشرح الإيضاحات المرفقة بقوائمها أنها تأتي أساسًا من مصادر مثل شركات التأمين التي تدفع ثمن وصفات الصيدلية، والموردين المدينين بمسموحات ترويجية وخصومات، ومدفوعات البطاقات التي لم تُسوَّ بعد. ومخصص ديونها المشكوك في تحصيلها صغير تبعًا لذلك.</p><p>قارن ذلك بشركة تبيع لأعمال أخرى بمهلة من 30 إلى 60 يومًا: قد يبلغ متوسط فترة التحصيل لديها بين 40 و70 يومًا، وتكون ذممها المدينة نسبة كبيرة من أصولها. وليس أي منهما جيدًا أو سيئًا في ذاته، فالمهم هو الاتجاه، والمقارنة مع المنافسين المباشرين.</p>`,
        )),
        exercise('acsta-q013'),
        html(L(
          `<h3>Inventories: the big number</h3><p>Inventories tell a different story. Walmart held about $55 billion of inventory at the end of the year, against about $57 billion a year earlier: its largest current asset. Its cost of sales for the year was about $490 billion. Two ratios turn these into something meaningful:</p><p><strong>Inventory turnover = cost of sales ÷ average inventory = $490 billion ÷ $56 billion ≈ 8.8 times a year</strong></p><p><strong>Days in inventory = 365 ÷ 8.8 ≈ 41 days</strong></p><p>On average, goods spend about six weeks between arriving and being sold; groceries turn much faster, electronics and clothing much slower. A falling turnover is an early warning. In 2022, as shoppers squeezed by inflation spent more on food and less on goods such as electronics and clothing, Walmart and other large retailers found themselves holding too much of the wrong merchandise, cut prices to clear it, and saw their profits fall. A turnover ratio watched quarter by quarter showed the build-up.</p>`,
          `<h3>المخزون: الرقم الكبير</h3><p>أما المخزون (<span lang="en">Inventory</span>) فيروي قصة مختلفة. فقد احتفظت Walmart بمخزون قيمته نحو 55 مليار دولار في نهاية السنة، مقابل نحو 57 مليار دولار قبل سنة: إنه أكبر أصولها المتداولة. وبلغت تكلفة مبيعاتها في السنة نحو 490 مليار دولار. ونسبتان تجعلان لهذه الأرقام معنى:</p><p><strong>معدل دوران المخزون = تكلفة المبيعات ÷ متوسط المخزون = 490 مليار دولار ÷ 56 مليار دولار ≈ 8.8 مرة في السنة</strong></p><p><strong>أيام المخزون = 365 ÷ 8.8 ≈ 41 يومًا</strong></p><p>في المتوسط تقضي البضاعة نحو ستة أسابيع بين وصولها وبيعها، والمواد الغذائية تدور أسرع بكثير، والإلكترونيات والملابس أبطأ بكثير. وانخفاض معدل الدوران إنذار مبكر. ففي 2022، حين أنفق المتسوقون تحت ضغط التضخم أكثر على الطعام وأقل على سلع مثل الإلكترونيات والملابس، وجدت Walmart وشركات تجزئة كبرى أخرى نفسها تحتفظ بكميات زائدة من البضائع غير المناسبة، فخفّضت الأسعار لتصريفها، وتراجعت أرباحها. وكان معدل دوران يُتابع ربعًا بعد ربع قد أظهر هذا التراكم.</p>`,
        )),
        exercise('acsta-q014'),
        html(L(
          `<h3>LIFO, and the LIFO reserve</h3><p>Walmart’s notes say it values most of its US inventories using LIFO, while its international inventories are mostly valued using FIFO. LIFO is common among US retailers, and it makes comparisons with IFRS retailers such as Carrefour or Tesco tricky: in years of rising prices, a LIFO company reports lower inventory and lower profit than a FIFO company with the same business.</p><p>To make comparisons possible, US companies using LIFO disclose a <strong>LIFO reserve</strong>: the difference between their inventory at FIFO and at LIFO. With it, an analyst can convert:</p><p><strong>Inventory at FIFO = inventory at LIFO + LIFO reserve</strong></p><p><strong>Cost of goods sold at FIFO = cost of goods sold at LIFO − the increase in the LIFO reserve during the year</strong></p>`,
          `<h3>LIFO واحتياطي LIFO</h3><p>تقول إيضاحات Walmart إنها تقيّم معظم مخزونها في الولايات المتحدة بطريقة LIFO، بينما يُقيَّم معظم مخزونها الدولي بطريقة FIFO. وطريقة LIFO شائعة بين تجار التجزئة الأمريكيين، وتجعل المقارنة مع تجار تجزئة يطبّقون IFRS، مثل Carrefour أو Tesco، صعبة: ففي سنوات ارتفاع الأسعار تُظهر الشركة التي تستخدم LIFO مخزونًا أدنى وربحًا أدنى من شركة تستخدم FIFO بالعمل نفسه.</p><p>ولتمكين المقارنة تفصح الشركات الأمريكية التي تستخدم LIFO عن <strong>احتياطي LIFO</strong>: الفرق بين مخزونها وفق FIFO ووفق LIFO. وبه يستطيع المحلل أن يحوّل:</p><p><strong>المخزون وفق FIFO = المخزون وفق LIFO + احتياطي LIFO</strong></p><p><strong>تكلفة البضاعة المباعة (<span lang="en">Cost of Goods Sold</span>) وفق FIFO = تكلفة البضاعة المباعة وفق LIFO − الزيادة في احتياطي LIFO خلال السنة</strong></p>`,
        )),
        box('example', L('An illustration (not Walmart)', 'مثال توضيحي (ليس Walmart)'), L(
          `<p>A US retailer reports inventory at LIFO of $50 million and cost of goods sold of $400 million. Its notes show a LIFO reserve of $6 million at the end of the year and $4 million at the start.</p><ul><li>Inventory at FIFO: 50 + 6 = $56 million.</li><li>Cost of goods sold at FIFO: 400 − (6 − 4) = $398 million.</li><li>So gross profit at FIFO is $2 million higher, before tax: the extra cost LIFO charged this year as prices rose.</li></ul><p>The reserve itself, built up over the years, shows how much lower LIFO has kept cumulative profit before tax since the company adopted it: here, $6 million.</p>`,
          `<p>تاجر تجزئة أمريكي يُظهر مخزونًا وفق LIFO قيمته 50 مليون دولار، وتكلفة بضاعة مباعة قدرها 400 مليون دولار. وتُظهر إيضاحاته احتياطي LIFO قدره 6 ملايين دولار في نهاية السنة و4 ملايين دولار في بدايتها.</p><ul><li>المخزون وفق FIFO: 50 + 6 = 56 مليون دولار.</li><li>تكلفة البضاعة المباعة وفق FIFO: 400 − (6 − 4) = 398 مليون دولار.</li><li>فيكون مجمل الربح (<span lang="en">Gross Profit</span>) وفق FIFO أعلى بمليوني دولار قبل الضريبة: وهي التكلفة الإضافية التي حمّلتها LIFO هذه السنة مع ارتفاع الأسعار.</li></ul><p>والاحتياطي نفسه، المتراكم عبر السنين، يُظهر بكم أبقت LIFO الربح التراكمي قبل الضريبة أدنى منذ أن اعتمدتها الشركة: هنا 6 ملايين دولار.</p>`,
        )),
        exercise('acsta-q015'),
        html(L(
          `<h3>What to ask of any report</h3><p>Reading the short-term assets of any company comes down to a few questions. How large are receivables and inventories compared with sales? Are days sales outstanding and days in inventory stable, rising or falling? Is the allowance keeping pace with receivables? Which inventory method is used, and is there a LIFO reserve to adjust for? The answers are in the balance sheet and the notes, and with them you can read a corner shop and the world’s largest retailer in the same language.</p>`,
          `<h3>ما الذي تسأله لأي تقرير</h3><p>قراءة الأصول (<span lang="en">Assets</span>) قصيرة الأجل لأي شركة ترجع إلى أسئلة قليلة. ما حجم الذمم المدينة (<span lang="en">Accounts Receivable</span>) والمخزون مقارنة بالمبيعات؟ هل متوسط فترة التحصيل وأيام المخزون مستقرة أم ترتفع أم تنخفض؟ هل يواكب المخصص نمو الذمم المدينة؟ أي طريقة لتقييم المخزون مستخدمة، وهل هناك احتياطي LIFO يجب التعديل به؟ الإجابات موجودة في الميزانية العمومية والإيضاحات، وبها تستطيع أن تقرأ متجر الحي وأكبر شركة تجزئة في العالم باللغة نفسها.</p>`,
        )),
        takeaways([
          L('Walmart’s receivables are about five days of sales, because shoppers pay at the till; inventories are its largest current asset.', 'ذمم Walmart المدينة تعادل نحو خمسة أيام من المبيعات لأن المتسوقين يدفعون عند الصندوق، والمخزون أكبر أصولها المتداولة.'),
          L('Days sales outstanding = receivables ÷ revenue × 365; inventory turnover = cost of sales ÷ average inventory.', 'متوسط فترة التحصيل = الذمم المدينة ÷ الإيرادات × 365، ومعدل دوران المخزون = تكلفة المبيعات ÷ متوسط المخزون.'),
          L('A falling turnover can warn of too many goods, or the wrong ones.', 'انخفاض معدل الدوران قد ينذر بمخزون زائد أو غير مناسب.'),
          L('LIFO companies disclose a LIFO reserve: FIFO inventory = LIFO inventory + reserve; FIFO cost of goods sold = LIFO cost of goods sold − the increase in the reserve.', 'تفصح شركات LIFO عن احتياطي LIFO: مخزون FIFO = مخزون LIFO + الاحتياطي، وتكلفة البضاعة المباعة وفق FIFO = تكلفتها وفق LIFO − الزيادة في الاحتياطي.'),
        ]),
      ],
    }),
  ],
  questions,
}
