// Original course content. Palm Grocery is a fictional running example and its figures are illustrations; tax is
// ignored to keep it simple. The January numbers here build, transaction by transaction, the statements of unit 1.
import type { Module } from '../../types'
import { L, box, cover, exercise, html, mcq, objectives, section, table, takeaways } from '../../helpers'

const W = 'recording'
const P = 'acrec'

const questions = [
  mcq(P, W, 1, 'transaction',
    L('Which of these events is recorded as a transaction?', 'أي من هذه الأحداث يُسجَّل معاملةً؟'),
    [L('The shop pays this month’s electricity bill', 'يدفع المتجر فاتورة الكهرباء لهذا الشهر'), L('The shop signs a contract to buy goods next month', 'يوقّع المتجر عقدًا لشراء بضاعة الشهر القادم'), L('A rival grocery opens across the street', 'يفتح متجر بقالة منافس في الجهة المقابلة من الشارع')], 0,
    L('Paying a bill gives up cash, a change that can be measured in money. A contract with nothing delivered yet, or a rival opening, changes no asset, liability or equity today.', 'دفع الفاتورة يُخرج نقدًا، وهو تغيير يمكن قياسه بالمال. أما عقد لم يُسلَّم بموجبه شيء بعد، أو افتتاح منافس، فلا يغيّر اليوم أي أصل أو التزام أو حق ملكية.')),
  mcq(P, W, 2, 'dual-effect',
    L('Palm Grocery buys $30,000 of goods from a wholesaler and will pay in 30 days. What happens to the accounting equation?', 'تشتري بقالة النخلة بضاعة بقيمة 30,000 دولار من تاجر جملة وستدفع بعد 30 يومًا. ماذا يحدث للمعادلة المحاسبية؟'),
    [L('Assets and liabilities both rise by $30,000', 'ترتفع الأصول والخصوم كلتاهما 30,000 دولار'), L('Assets rise and equity falls by $30,000', 'ترتفع الأصول وتنخفض حقوق الملكية 30,000 دولار'), L('Nothing changes until the shop pays', 'لا يتغير شيء حتى يدفع المتجر')], 0,
    L('The shop now holds more inventory (an asset) and owes the wholesaler (a liability). Both sides rise by the same amount; equity is untouched because nothing has been sold yet.', 'صار لدى المتجر مخزون أكبر (أصل) وصار مدينًا لتاجر الجملة (التزام). يرتفع الطرفان بالمبلغ نفسه، ولا تتأثر حقوق الملكية لأنه لم يُبع شيء بعد.')),
  mcq(P, W, 3, 'sale',
    L('A shop sells, for $500 in cash, goods that cost it $300. What is the total effect on its assets?', 'يبيع متجر نقدًا بـ500 دولار بضاعة كلّفته 300 دولار. ما الأثر الإجمالي على أصوله؟'),
    [L('Up $200', 'ترتفع 200 دولار'), L('Up $500', 'ترتفع 500 دولار'), L('Down $300', 'تنخفض 300 دولار')], 0,
    L('Cash rises by 500 and inventory falls by 300, so assets rise by 200 in total. Equity rises by the same 200: the profit on the sale.', 'يرتفع النقد 500 وينخفض المخزون 300، فترتفع الأصول 200 إجمالًا. وترتفع حقوق الملكية بالـ200 نفسها: ربح عملية البيع.')),
  mcq(P, W, 4, 'collection',
    L('The cafés pay Palm Grocery $4,000 they owed for January deliveries. What is the effect on January’s revenue?', 'تدفع المقاهي لبقالة النخلة 4,000 دولار كانت مدينة بها عن توريدات يناير. ما الأثر على إيراد يناير؟'),
    [L('None: the revenue was recorded when the goods were delivered', 'لا أثر: سُجّل الإيراد عند تسليم البضاعة'), L('Revenue rises by $4,000', 'يرتفع الإيراد 4,000 دولار'), L('Revenue falls by $4,000', 'ينخفض الإيراد 4,000 دولار')], 0,
    L('The sale was already counted when the goods reached the cafés. Collecting the money only swaps one asset (receivables) for another (cash).', 'حُسب البيع عند وصول البضاعة إلى المقاهي. وتحصيل المال يبدّل أصلًا (الذمم المدينة) بأصل آخر (النقد) فقط.')),
  mcq(P, W, 5, 'payment',
    L('Palm Grocery paid its wholesaler $18,000 in January. Why is this payment not on the income statement?', 'دفعت بقالة النخلة لتاجر الجملة 18,000 دولار في يناير. لماذا لا تظهر هذه الدفعة في قائمة الدخل؟'),
    [L('It settles a debt; the cost of the goods becomes an expense when they are sold', 'لأنها تسدد دَينًا، أما تكلفة البضاعة فتصبح مصروفًا حين تُباع'), L('Payments to suppliers are never recorded', 'لأن المدفوعات للموردين لا تُسجَّل أبدًا'), L('It is recorded as revenue instead', 'لأنها تُسجَّل إيرادًا بدلًا من ذلك')], 0,
    L('Paying lowers cash and lowers accounts payable by the same amount. The expense is the cost of goods sold, recorded when the goods leave the shelf.', 'الدفع يخفّض النقد ويخفّض الذمم الدائنة بالمبلغ نفسه. أما المصروف فهو تكلفة البضاعة المباعة، وتُسجَّل حين تغادر البضاعة الرف.')),
  mcq(P, W, 6, 'unadjusted',
    L('Why do the transactions alone overstate Palm Grocery’s January profit?', 'لماذا تُظهر المعاملات وحدها ربح يناير لبقالة النخلة أعلى من حقيقته؟'),
    [L('Costs used in January but not paid then, such as a month of rent, depreciation and unpaid wages, are missing', 'لأن تكاليف استُهلكت في يناير ولم تُدفع فيه، مثل إيجار شهر والإهلاك والأجور غير المدفوعة، غائبة'), L('Every sale was recorded twice', 'لأن كل عملية بيع سُجّلت مرتين'), L('The bank loan was counted as revenue', 'لأن القرض البنكي حُسب إيرادًا')], 0,
    L('Costs that involve no cash during the month never show up as transactions. Adjusting entries at month end add them, which brings profit down to the true figure.', 'التكاليف التي لا يتحرك معها نقد خلال الشهر لا تظهر أبدًا معاملات. وقيود التسوية في نهاية الشهر تضيفها، فتنزل بالربح إلى رقمه الحقيقي.')),
  mcq(P, W, 7, 'debit-credit',
    L('Palm Grocery receives cash from a customer. On which side of the cash account is it recorded?', 'تقبض بقالة النخلة نقدًا من عميل. في أي جانب من حساب النقدية يُسجَّل؟'),
    [L('Debit (left), because cash is an asset and it increases', 'المدين (اليسار)، لأن النقدية أصل وقد زادت'), L('Credit (right), because the customer gave credit', 'الدائن (اليمين)، لأن العميل منح ائتمانًا'), L('Either side; it does not matter', 'أي جانب، فلا فرق')], 0,
    L('Assets increase on the debit side. Debit and credit only mean left and right; the everyday meaning of credit plays no part.', 'تزيد الأصول في الجانب المدين. فالمدين والدائن يعنيان اليسار واليمين فقط، ولا دور للمعنى اليومي لكلمة الائتمان.')),
  mcq(P, W, 8, 'journal',
    L('Which journal entry records $30,000 of goods bought on credit?', 'أي قيد يومية يسجّل شراء بضاعة بالآجل بقيمة 30,000 دولار؟'),
    [L('Debit inventory 30,000; credit accounts payable 30,000', 'من حـ/ المخزون 30,000 إلى حـ/ الذمم الدائنة 30,000'), L('Debit accounts payable 30,000; credit inventory 30,000', 'من حـ/ الذمم الدائنة 30,000 إلى حـ/ المخزون 30,000'), L('Debit inventory 30,000; credit cash 30,000', 'من حـ/ المخزون 30,000 إلى حـ/ النقدية 30,000')], 0,
    L('Inventory, an asset, increases: debit. Accounts payable, a liability, increases: credit. No cash moves yet, so cash is not touched.', 'المخزون أصل زاد فيكون مدينًا، والذمم الدائنة التزام زاد فتكون دائنة. ولم يتحرك نقد بعد، فلا يُمَس حساب النقدية.')),
  mcq(P, W, 9, 'trial-balance',
    L('A bookkeeper records $500 of wages as rent expense. Will the trial balance reveal it?', 'سجّل محاسب أجورًا قدرها 500 دولار مصروفَ إيجار. هل سيكشف ميزان المراجعة ذلك؟'),
    [L('No: debits still equal credits; only the wrong account was used', 'لا: المدين ما زال يساوي الدائن، والخطأ في اسم الحساب فقط'), L('Yes: the totals will differ by $500', 'نعم: سيختلف المجموعان بـ500 دولار'), L('Yes: the totals will differ by $1,000', 'نعم: سيختلف المجموعان بـ1,000 دولار')], 0,
    L('The entry still has a $500 debit and a $500 credit, so the totals agree. A trial balance checks the arithmetic, not whether the right account was chosen.', 'ما زال القيد يتضمن 500 دولار مدينًا و500 دولار دائنًا، فيتطابق المجموعان. ميزان المراجعة يفحص الحساب لا صحة اختيار الحساب.')),
  mcq(P, W, 10, 'accrual-basis',
    L('Under accrual accounting, when is the cost of three months’ rent paid in advance recorded as an expense?', 'وفق أساس الاستحقاق، متى تُسجَّل تكلفة إيجار ثلاثة أشهر مدفوع مقدمًا مصروفًا؟'),
    [L('One third in each of the three months, as the premises are used', 'ثلثها في كل شهر من الأشهر الثلاثة، مع استخدام المحل'), L('All of it in the month it is paid', 'كلها في شهر الدفع'), L('All of it in the third month', 'كلها في الشهر الثالث')], 0,
    L('Paying in advance buys an asset: the right to use the premises. Each month that right is used up, a third of the cost becomes that month’s expense.', 'الدفع المقدم يشتري أصلًا: حق استخدام المحل. وكل شهر يُستهلك فيه هذا الحق يصبح ثلث التكلفة مصروف ذلك الشهر.')),
  mcq(P, W, 11, 'accrued-wages',
    L('Staff earned $500 of wages on the last three days of January, to be paid on 7 February. What is January’s adjusting entry?', 'استحق الموظفون أجورًا قدرها 500 دولار عن آخر ثلاثة أيام من يناير، تُدفع في 7 فبراير. ما قيد التسوية في يناير؟'),
    [L('Debit wages expense 500; credit accrued wages (a liability) 500', 'من حـ/ مصروف الأجور 500 إلى حـ/ الأجور المستحقة (التزام) 500'), L('No entry until February, when the cash is paid', 'لا قيد حتى فبراير، حين يُدفع النقد'), L('Debit cash 500; credit wages expense 500', 'من حـ/ النقدية 500 إلى حـ/ مصروف الأجور 500')], 0,
    L('The work was done in January, so the cost belongs to January. Until it is paid, the business owes it: a liability. In February, paying clears the liability.', 'أُنجز العمل في يناير، فالتكلفة تخص يناير. وإلى أن تُدفع يكون العمل مدينًا بها، أي التزامًا. وفي فبراير يسدد الدفعُ الالتزام.')),
  mcq(P, W, 12, 'non-cash',
    L('Which of Palm Grocery’s January adjustments will never lead to a cash payment of its own?', 'أي تسويات يناير لبقالة النخلة لن تتبعها أبدًا دفعة نقدية خاصة بها؟'),
    [L('Depreciation of the shelves and fridges', 'إهلاك الرفوف والثلاجات'), L('Accrued wages', 'الأجور المستحقة'), L('Accrued interest on the loan', 'الفائدة المستحقة على القرض')], 0,
    L('The cash for the equipment left on 2 January, when it was bought; depreciation only spreads that cost. Accrued wages and interest will be paid in cash later.', 'خرج نقد المعدات في 2 يناير يوم شرائها، والإهلاك يوزّع تلك التكلفة فقط. أما الأجور والفائدة المستحقة فستُدفع نقدًا لاحقًا.')),
]

export const recording: Module = {
  id: W,
  courseId: 'accounting',
  order: 2,
  cover: cover(L('Unit 2', 'الوحدة 2'), L('Recording transactions and preparing statements', 'تسجيل المعاملات وإعداد القوائم المالية'), L('≈ 50 min', '≈ 50 دقيقة')),
  sections: [
    section({
      id: 'transactions',
      lessons: ['transactions'],
      label: L('Lesson 1', 'الدرس 1'),
      nav: L('Transactions and the equation', 'المعاملات والمعادلة'),
      title: L('Transactions: the raw material of accounting', 'المعاملات: المادة الخام للمحاسبة'),
      standfirst: L('What counts as a transaction, and how each one changes the accounting equation without ever unbalancing it.', 'ما الذي يُعد معاملة، وكيف تغيّر كل معاملة المعادلة المحاسبية دون أن تخلّ بتوازنها أبدًا.'),
      blocks: [
        objectives([
          L('What a transaction is, and which events are not recorded', 'ما المعاملة، وأي الأحداث لا تُسجَّل'),
          L('The dual effect: every transaction changes at least two items', 'الأثر المزدوج: كل معاملة تغيّر بندين على الأقل'),
          L('Recording Palm Grocery’s first transactions in the accounting equation', 'تسجيل أولى معاملات بقالة النخلة في المعادلة المحاسبية'),
          L('Where revenue and expenses fit in the equation', 'موقع الإيرادات والمصروفات في المعادلة'),
        ]),
        html(L(
          `<h3>From events to numbers</h3><p>In Unit 1 we read Palm Grocery’s (fictional) statements as finished products. Now we build them from their raw material: the <strong>transaction</strong>. A transaction is an event that changes the business’s assets, liabilities or equity and can be measured in money. Selling goods, buying goods, paying rent, borrowing from a bank and receiving the owner’s investment are all transactions.</p><p>Many important events are not. Hiring a brilliant manager, signing a contract for deliveries next month, or a competitor opening across the street may change the future of the business, but on the day they happen nothing has been exchanged, so nothing is recorded. The contract becomes a transaction when the first goods are delivered; the manager’s work becomes one as wages are earned.</p><p>Accountants use a simple test: has the business received or given up something it can measure in money? If yes, record it. If not, it may still deserve a mention in the notes to the accounts, but it does not go into the numbers.</p>`,
          `<h3>من الأحداث إلى الأرقام</h3><p>في الوحدة 1 قرأنا قوائم بقالة النخلة (خيالية) منتجاتٍ جاهزة. والآن نبنيها من مادتها الخام: <strong>المعاملة</strong> (<span lang="en">Transaction</span>). المعاملة حدث يغيّر أصول العمل أو خصومه أو حقوق ملكيته، ويمكن قياسه بالمال. بيع البضاعة وشراؤها ودفع الإيجار والاقتراض من بنك وتلقّي استثمار المالك، كلها معاملات.</p><p>وكثير من الأحداث المهمة ليست معاملات. توظيف مدير بارع، أو توقيع عقد لتوريدات الشهر القادم، أو افتتاح منافس في الجهة المقابلة من الشارع، قد يغيّر مستقبل العمل، لكن يوم وقوعه لا يُتبادل شيء، فلا يُسجَّل شيء. يصبح العقد معاملة حين تُسلَّم أول بضاعة، ويصبح عمل المدير معاملة كلما استحق أجرًا.</p><p>يستخدم المحاسبون اختبارًا بسيطًا: هل تلقّى العمل شيئًا أو تخلّى عن شيء يمكن قياسه بالمال؟ إن كان الجواب نعم فسجّله. وإن كان لا، فقد يستحق ذكرًا في الإيضاحات المرفقة بالقوائم، لكنه لا يدخل في الأرقام.</p>`,
        )),
        exercise('acrec-q001'),
        html(L(
          `<h3>Two sides to every transaction</h3><p>Every transaction has at least two effects. When Palm Grocery borrows $20,000, its cash goes up, and so does what it owes the bank. When it buys a fridge for cash, one asset (equipment) goes up and another (cash) goes down. This is the <strong>dual effect</strong>, and it is why the accounting equation never breaks:</p><p><strong>Assets = Liabilities + Shareholders’ equity</strong></p><p>A transaction can do only three things: raise both sides by the same amount, lower both sides by the same amount, or move an amount around within one side (one asset up and another down, or a liability up and equity down). Nothing else is possible, so if the equation does not balance after a transaction, the recording is wrong.</p><h3>Palm Grocery’s first week</h3><p>Here are the shop’s first five transactions. The left column of figures shows the effect on assets; the right column the effect on liabilities and equity.</p>`,
          `<h3>لكل معاملة وجهان</h3><p>لكل معاملة أثران على الأقل. حين تقترض بقالة النخلة 20,000 دولار يرتفع نقدها، ويرتفع معه ما تدين به للبنك. وحين تشتري ثلاجة نقدًا يرتفع أصل (المعدات) وينخفض أصل آخر (النقد). هذا هو <strong>الأثر المزدوج</strong> (<span lang="en">Dual Effect</span>)، وبسببه لا تختل المعادلة المحاسبية (<span lang="en">Accounting Equation</span>) أبدًا:</p><p><strong>الأصول (<span lang="en">Assets</span>) = الخصوم (<span lang="en">Liabilities</span>) + حقوق الملكية</strong> (<span lang="en">Equity</span>)</p><p>لا تستطيع المعاملة أن تفعل إلا واحدًا من ثلاثة: أن ترفع الطرفين بالمبلغ نفسه، أو تخفّضهما بالمبلغ نفسه، أو تنقل مبلغًا داخل طرف واحد (أصل يرتفع وآخر ينخفض، أو التزام يرتفع وحقوق ملكية تنخفض). ولا شيء غير ذلك ممكن، فإذا لم تتوازن المعادلة بعد معاملة فالتسجيل خاطئ.</p><h3>الأسبوع الأول لبقالة النخلة</h3><p>هذه أول خمس معاملات للمتجر. يُظهر عمود الأرقام الأول الأثر على الأصول، والثاني الأثر على الخصوم وحقوق الملكية.</p>`,
        )),
        table(
          [L('Transaction', 'المعاملة'), L('Assets', 'الأصول'), L('= Liabilities + Equity', '= الخصوم + حقوق الملكية')],
          [
            [L('1. 1 Jan: the owner pays $50,000 into the business for shares', '1. في 1 يناير: يدفع المالك 50,000 دولار للعمل مقابل أسهم'), L('Cash +50,000', 'النقد +50,000'), L('Share capital +50,000', 'رأس المال +50,000')],
            [L('2. 1 Jan: a two-year bank loan of $20,000', '2. في 1 يناير: قرض بنكي لسنتين بقيمة 20,000 دولار'), L('Cash +20,000', 'النقد +20,000'), L('Bank loan +20,000', 'القرض البنكي +20,000')],
            [L('3. 2 Jan: shelves and fridges bought for $24,000 cash', '3. في 2 يناير: شراء رفوف وثلاجات بـ24,000 دولار نقدًا'), L('Equipment +24,000; Cash −24,000', 'المعدات +24,000، النقد −24,000'), L('No change', 'لا تغيير')],
            [L('4. 2 Jan: three months’ rent paid in advance, $6,000', '4. في 2 يناير: دفع إيجار ثلاثة أشهر مقدمًا، 6,000 دولار'), L('Prepaid rent +6,000; Cash −6,000', 'إيجار مدفوع مقدمًا +6,000، النقد −6,000'), L('No change', 'لا تغيير')],
            [L('5. 5 Jan: goods bought on credit from a wholesaler, $30,000', '5. في 5 يناير: شراء بضاعة بالآجل من تاجر جملة، 30,000 دولار'), L('Inventory +30,000', 'المخزون +30,000'), L('Accounts payable +30,000', 'الذمم الدائنة +30,000')],
          ],
        ),
        html(L(
          `<p>After five transactions, Palm Grocery has assets of $100,000 (cash $40,000, prepaid rent $6,000, inventory $30,000, equipment $24,000) and liabilities plus equity of $100,000 (accounts payable $30,000, bank loan $20,000, share capital $50,000). Balanced, as it must be.</p><p>Look at transaction 4. Paying rent in advance is not yet an expense: the shop has bought the right to use its premises for three months, which is an asset. It becomes an expense month by month as the time is used up. Transaction 3 works the same way over a longer period: the equipment becomes an expense through depreciation over five years.</p>`,
          `<p>بعد خمس معاملات صارت أصول بقالة النخلة 100,000 دولار (نقد 40,000، وإيجار مدفوع مقدمًا 6,000، ومخزون 30,000، ومعدات 24,000)، والخصوم وحقوق الملكية 100,000 دولار (ذمم دائنة 30,000، وقرض بنكي 20,000، ورأس مال 50,000). متوازنة كما يجب.</p><p>انظر إلى المعاملة 4. دفع الإيجار مقدمًا ليس مصروفًا بعد: فقد اشترى المتجر حق استخدام محله ثلاثة أشهر، وهذا أصل. ويصبح مصروفًا شهرًا بعد شهر مع مرور الوقت. والمعاملة 3 تعمل بالطريقة نفسها على مدى أطول: تصبح المعدات مصروفًا عبر الإهلاك (<span lang="en">Depreciation</span>) خلال خمس سنوات.</p>`,
        )),
        exercise('acrec-q002'),
        html(L(
          `<h3>Revenue and expenses live in equity</h3><p>Where do sales and costs go? Into equity, through retained earnings. A sale increases an asset (cash or receivables) and increases equity, because it makes the owners richer. An expense does the opposite: it reduces an asset, or increases a liability, and reduces equity. Recording them in their own named accounts (sales revenue, wages expense, rent expense) is simply a way of keeping track of <em>why</em> equity changed. At the end of the period they are totalled into net profit and moved into retained earnings.</p><p>For a shop, a sale has a second half: the goods leave the shelf. When Palm Grocery sells for $1,000 goods that cost it $700, two things happen. Cash rises by $1,000 and revenue, part of equity, rises by $1,000. Inventory falls by $700 and cost of goods sold, an expense, reduces equity by $700. The net effect is assets up $300 and equity up $300: the profit on the sale.</p>`,
          `<h3>الإيرادات والمصروفات تسكن في حقوق الملكية</h3><p>أين تذهب المبيعات والتكاليف؟ إلى حقوق الملكية، عبر الأرباح المحتجزة (<span lang="en">Retained Earnings</span>). البيع يزيد أصلًا (النقد أو الذمم المدينة) ويزيد حقوق الملكية، لأنه يجعل المالكين أغنى. والمصروف يفعل العكس: يخفّض أصلًا أو يزيد التزامًا، ويخفّض حقوق الملكية. وتسجيلهما في حسابات مسمّاة خاصة بهما (إيراد المبيعات، مصروف الأجور، مصروف الإيجار) ليس إلا طريقة لمعرفة <em>سبب</em> تغيّر حقوق الملكية. وفي نهاية الفترة تُجمع لتعطي صافي الربح (<span lang="en">Net Profit</span>) وتُنقل إلى الأرباح المحتجزة.</p><p>وللبيع في المتجر نصف ثانٍ: البضاعة تغادر الرف. حين تبيع بقالة النخلة بـ1,000 دولار بضاعة كلّفتها 700 دولار يحدث أمران. يرتفع النقد 1,000 دولار ويرتفع الإيراد، وهو جزء من حقوق الملكية، 1,000 دولار. وينخفض المخزون (<span lang="en">Inventory</span>) 700 دولار، وتخفّض تكلفة البضاعة المباعة (<span lang="en">Cost of Goods Sold</span>)، وهي مصروف، حقوق الملكية 700 دولار. والأثر الصافي ارتفاع الأصول 300 دولار وحقوق الملكية 300 دولار: ربح عملية البيع.</p>`,
        )),
        exercise('acrec-q003'),
        takeaways([
          L('A transaction is a measurable exchange that changes assets, liabilities or equity; promises and plans are not recorded.', 'المعاملة تبادل قابل للقياس يغيّر الأصول أو الخصوم أو حقوق الملكية، أما الوعود والخطط فلا تُسجَّل.'),
          L('Every transaction has at least two effects, so the equation always balances.', 'لكل معاملة أثران على الأقل، لذلك تتوازن المعادلة دائمًا.'),
          L('Paying in advance creates an asset that becomes an expense as it is used.', 'الدفع المقدم يُنشئ أصلًا يصبح مصروفًا مع استهلاكه.'),
          L('Revenue raises equity and expenses lower it; a shop’s sale also moves goods from inventory to cost of goods sold.', 'الإيراد يرفع حقوق الملكية والمصروف يخفّضها، وبيع المتجر ينقل البضاعة أيضًا من المخزون إلى تكلفة البضاعة المباعة.'),
        ]),
      ],
    }),

    section({
      id: 'month-one',
      lessons: ['month-one'],
      label: L('Lesson 2', 'الدرس 2'),
      nav: L('Palm Grocery’s first month', 'الشهر الأول لبقالة النخلة'),
      title: L('Palm Grocery’s first month: from transactions to statements', 'الشهر الأول لبقالة النخلة: من المعاملات إلى القوائم'),
      standfirst: L('The rest of January’s transactions, recorded one by one, then summed into a first draft of the statements.', 'بقية معاملات يناير، مسجّلة واحدة واحدة، ثم مجموعة في مسودة أولى للقوائم.'),
      blocks: [
        objectives([
          L('Recording sales, collections, payments and wages', 'تسجيل المبيعات والتحصيلات والمدفوعات والأجور'),
          L('Telling collections and payments apart from revenue and expenses', 'التمييز بين التحصيلات والمدفوعات من جهة والإيرادات والمصروفات من جهة أخرى'),
          L('Keeping a running balance for every account', 'الاحتفاظ برصيد جارٍ لكل حساب'),
          L('Building a first draft of the income statement and balance sheet, and why it is not finished', 'إعداد مسودة أولى لقائمة الدخل والميزانية العمومية، ولماذا لم تكتمل'),
        ]),
        html(L(
          `<h3>The rest of January</h3><p>After its first week, Palm Grocery (fictional) opens its doors. Families shop at the till, three cafés nearby buy on credit and pay later, and the shop pays its wholesaler and its staff. Here are the rest of its January transactions, numbered on from the last lesson. Sales are shown as totals for the month, as a shop’s till system would sum them.</p>`,
          `<h3>بقية يناير</h3><p>بعد أسبوعها الأول تفتح بقالة النخلة (خيالية) أبوابها. تتسوق العائلات عند الصندوق، وتشتري ثلاثة مقاهٍ قريبة بالآجل وتدفع لاحقًا، ويدفع المتجر لتاجر الجملة ولموظفيه. وهذه بقية معاملات يناير، مرقّمة استمرارًا للدرس السابق. وتظهر المبيعات مجاميعَ للشهر، كما يجمعها نظام الصندوق في المتجر.</p>`,
        )),
        table(
          [L('Transaction', 'المعاملة'), L('Assets', 'الأصول'), L('= Liabilities + Equity', '= الخصوم + حقوق الملكية')],
          [
            [L('6. Sales at the till during January, $30,000 in cash', '6. المبيعات عند الصندوق خلال يناير، 30,000 دولار نقدًا'), L('Cash +30,000', 'النقد +30,000'), L('Revenue +30,000', 'الإيرادات +30,000')],
            [L('7. Sales to cafés on credit, $6,000', '7. مبيعات للمقاهي بالآجل، 6,000 دولار'), L('Receivables +6,000', 'الذمم المدينة +6,000'), L('Revenue +6,000', 'الإيرادات +6,000')],
            [L('8. Cost of all goods sold in January, $21,000', '8. تكلفة كل البضاعة المباعة في يناير، 21,000 دولار'), L('Inventory −21,000', 'المخزون −21,000'), L('Cost of goods sold −21,000', 'تكلفة البضاعة المباعة −21,000')],
            [L('9. 20 Jan: paid the wholesaler $18,000', '9. في 20 يناير: دفع 18,000 دولار لتاجر الجملة'), L('Cash −18,000', 'النقد −18,000'), L('Accounts payable −18,000', 'الذمم الدائنة −18,000')],
            [L('10. 25 Jan: cafés paid $4,000 of what they owe', '10. في 25 يناير: دفعت المقاهي 4,000 دولار مما عليها'), L('Cash +4,000; Receivables −4,000', 'النقد +4,000، الذمم المدينة −4,000'), L('No change', 'لا تغيير')],
            [L('11. 28 Jan: wages paid up to 28 January, $5,000', '11. في 28 يناير: دفع الأجور حتى 28 يناير، 5,000 دولار'), L('Cash −5,000', 'النقد −5,000'), L('Wages expense −5,000', 'مصروف الأجور −5,000')],
          ],
        ),
        html(L(
          `<p>Look closely at transactions 9 and 10. Paying a supplier is not an expense: the expense, cost of goods sold, was recorded when the goods were sold (transaction 8). Paying only settles a debt. Collecting from the cafés is not revenue either: the revenue was recorded when the goods were delivered (transaction 7). Collecting only turns one asset, receivables, into another, cash. Counting a sale twice, once on delivery and again on collection, or treating a payment to a supplier as a cost, are among the most common beginner errors.</p>`,
          `<p>تأمّل المعاملتين 9 و10. الدفع للمورد ليس مصروفًا: فالمصروف، أي تكلفة البضاعة المباعة (<span lang="en">Cost of Goods Sold</span>)، سُجّل حين بيعت البضاعة (المعاملة 8)، والدفع يسدد دَينًا فقط. وتحصيل المال من المقاهي ليس إيرادًا أيضًا: فالإيراد سُجّل حين سُلّمت البضاعة (المعاملة 7)، والتحصيل يحوّل أصلًا، هو الذمم المدينة (<span lang="en">Accounts Receivable</span>)، إلى أصل آخر، هو النقد. واحتساب البيع مرتين، مرة عند التسليم وأخرى عند التحصيل، أو معاملة الدفع للمورد على أنه تكلفة، من أكثر أخطاء المبتدئين شيوعًا.</p>`,
        )),
        exercise('acrec-q004'),
        exercise('acrec-q005'),
        html(L(
          `<h3>One running balance per account</h3><p>A real shop has thousands of transactions a month, so nobody rewrites the whole equation each time. Instead the business keeps a separate running balance, called an <strong>account</strong>, for every item: one for cash, one for receivables, one for each kind of expense. Adding up Palm Grocery’s eleven transactions account by account gives these balances on 31 January. Check the cash line yourself: 50,000 + 20,000 − 24,000 − 6,000 + 30,000 − 18,000 + 4,000 − 5,000 = 51,000.</p>`,
          `<h3>رصيد جارٍ لكل حساب</h3><p>للمتجر الحقيقي آلاف المعاملات في الشهر، فلا أحد يعيد كتابة المعادلة كلها في كل مرة. بل يحتفظ العمل برصيد جارٍ مستقل لكل بند يُسمى <strong>الحساب</strong>: حساب للنقدية، وآخر للذمم المدينة، وحساب لكل نوع من المصروفات (<span lang="en">Expenses</span>). وبجمع معاملات بقالة النخلة الإحدى عشرة حسابًا حسابًا نحصل على هذه الأرصدة في 31 يناير. تحقق من سطر النقد بنفسك: 50,000 + 20,000 − 24,000 − 6,000 + 30,000 − 18,000 + 4,000 − 5,000 = 51,000.</p>`,
        )),
        table(
          [L('Account', 'الحساب'), L('Balance on 31 January, before adjustments ($)', 'الرصيد في 31 يناير قبل التسويات (دولار)')],
          [
            [L('Cash', 'النقدية'), L('51,000', '51,000')],
            [L('Accounts receivable', 'الذمم المدينة'), L('2,000', '2,000')],
            [L('Inventory', 'المخزون'), L('9,000', '9,000')],
            [L('Prepaid rent', 'الإيجار المدفوع مقدمًا'), L('6,000', '6,000')],
            [L('Equipment', 'المعدات'), L('24,000', '24,000')],
            [L('Accounts payable', 'الذمم الدائنة'), L('12,000', '12,000')],
            [L('Bank loan', 'القرض البنكي'), L('20,000', '20,000')],
            [L('Share capital', 'رأس المال'), L('50,000', '50,000')],
            [L('Sales revenue', 'إيراد المبيعات'), L('36,000', '36,000')],
            [L('Cost of goods sold', 'تكلفة البضاعة المباعة'), L('21,000', '21,000')],
            [L('Wages expense', 'مصروف الأجور'), L('5,000', '5,000')],
          ],
        ),
        html(L(
          `<h3>A first draft of the statements</h3><p>The revenue and expense accounts make up the income statement; all the others make up the balance sheet. The draft income statement shows revenue of $36,000, minus cost of goods sold of $21,000 and wages of $5,000: a net profit, before adjustments, of <strong>$10,000</strong>.</p><p>Moving that $10,000 into retained earnings, the draft balance sheet balances. Assets are $92,000: cash 51,000, receivables 2,000, inventory 9,000, prepaid rent 6,000 and equipment 24,000. Against them stand liabilities of $32,000 (payables 12,000, loan 20,000) and equity of $60,000 (share capital 50,000, retained earnings 10,000).</p><h3>Not finished yet</h3><p>But $10,000 is not January’s real profit. Look at what the draft leaves out. The shop used one month of its prepaid rent, yet all $6,000 still sits on the balance sheet as an asset. The shelves and fridges are a month older, yet no depreciation has been charged. Staff worked the last three days of January without being paid yet; the electricity bill for January has not arrived; and a month of interest on the loan has built up. None of these involved cash in January, so none appears among the transactions.</p><p>Recording them is the job of <strong>adjusting entries</strong>, made at the end of every period. They will bring January’s profit down from $10,000 to $6,300, the figure you read in Unit 1. Before making them, we need the tool accountants actually use to record transactions: debits and credits.</p>`,
          `<h3>مسودة أولى للقوائم</h3><p>حسابات الإيرادات (<span lang="en">Revenue</span>) والمصروفات تكوّن قائمة الدخل (<span lang="en">Income Statement</span>)، وكل الحسابات الأخرى تكوّن الميزانية العمومية (<span lang="en">Balance Sheet</span>). تُظهر مسودة قائمة الدخل إيرادات قدرها 36,000 دولار، ناقص تكلفة بضاعة مباعة 21,000 دولار وأجورًا 5,000 دولار: صافي ربح قبل التسويات قدره <strong>10,000 دولار</strong>.</p><p>وبنقل الـ10,000 دولار إلى الأرباح المحتجزة (<span lang="en">Retained Earnings</span>) تتوازن مسودة الميزانية العمومية. فالأصول (<span lang="en">Assets</span>) 92,000 دولار: نقد 51,000، وذمم مدينة 2,000، ومخزون 9,000، وإيجار مدفوع مقدمًا 6,000، ومعدات 24,000. ويقابلها خصوم قدرها 32,000 دولار (ذمم دائنة 12,000، وقرض 20,000) وحقوق ملكية قدرها 60,000 دولار (رأس مال 50,000، وأرباح محتجزة 10,000).</p><h3>لم تكتمل بعد</h3><p>لكن الـ10,000 دولار ليست ربح يناير الحقيقي. انظر إلى ما تتركه المسودة. استهلك المتجر شهرًا من إيجاره المدفوع مقدمًا، ومع ذلك ما زالت الـ6,000 دولار كلها في الميزانية العمومية أصلًا. وصارت الرفوف والثلاجات أكبر بشهر، ولم يُحمَّل أي إهلاك. وعمل الموظفون آخر ثلاثة أيام من يناير دون أن يقبضوا بعد، ولم تصل فاتورة كهرباء يناير، وتراكمت فائدة شهر على القرض. لم يتحرك نقد في أي من هذه في يناير، فلم يظهر أي منها بين المعاملات.</p><p>تسجيلها مهمة <strong>قيود التسوية</strong> (<span lang="en">Adjusting Entries</span>)، التي تُجرى في نهاية كل فترة. وستنزل بربح يناير من 10,000 دولار إلى 6,300 دولار، وهو الرقم الذي قرأته في الوحدة 1. وقبل إجرائها نحتاج إلى الأداة التي يستخدمها المحاسبون فعلًا لتسجيل المعاملات: المدين (<span lang="en">Debit</span>) والدائن (<span lang="en">Credit</span>).</p>`,
        )),
        exercise('acrec-q006'),
        takeaways([
          L('Collections and supplier payments move cash; they are not revenue or expenses.', 'التحصيلات والمدفوعات للموردين تحرّك النقد، وليست إيرادات أو مصروفات.'),
          L('Each item keeps its own running balance, called an account.', 'لكل بند رصيده الجاري الخاص، ويُسمى الحساب.'),
          L('Revenue and expense accounts build the income statement; the rest build the balance sheet.', 'حسابات الإيرادات والمصروفات تبني قائمة الدخل، والباقي يبني الميزانية العمومية.'),
          L('Transactions alone miss costs used but not yet paid; adjusting entries fix that at the end of each period.', 'المعاملات وحدها تُغفل تكاليف استُهلكت ولم تُدفع بعد، وقيود التسوية تعالج ذلك في نهاية كل فترة.'),
        ]),
      ],
    }),

    section({
      id: 'accounts',
      lessons: ['accounts'],
      label: L('Lesson 3', 'الدرس 3'),
      nav: L('Debits, credits and the ledger', 'المدين والدائن ودفتر الأستاذ'),
      title: L('Debits, credits and the ledger', 'المدين والدائن ودفتر الأستاذ'),
      standfirst: L('The double-entry system that has recorded business for more than five centuries, in plain words.', 'نظام القيد المزدوج الذي يسجّل الأعمال منذ أكثر من خمسة قرون، بكلمات بسيطة.'),
      blocks: [
        objectives([
          L('What debit and credit mean, and what they do not mean', 'ما معنى المدين والدائن، وما ليس معناهما'),
          L('Which side increases each kind of account', 'أي جانب يزيد كل نوع من الحسابات'),
          L('Writing journal entries and posting them to T-accounts', 'كتابة قيود اليومية وترحيلها إلى حسابات على شكل حرف T'),
          L('What a trial balance checks, and what it cannot catch', 'ماذا يفحص ميزان المراجعة، وما الذي لا يستطيع كشفه'),
        ]),
        html(L(
          `<h3>An old and brilliant system</h3><p>The method used by nearly every business on earth was set out in print in 1494 by the Italian mathematician Luca Pacioli, who described how the merchants of Venice kept their books. It is called <strong>double-entry bookkeeping</strong>, because every transaction is entered twice, once on each side. It is the dual effect from Lesson 1, turned into a routine.</p><p>Each account can be drawn as a <strong>T-account</strong>: its name on top, a left side and a right side. The left side is called <strong>debit</strong> (Dr) and the right side <strong>credit</strong> (Cr). That is all the words mean: left and right. Forget the everyday sense of credit as something good. In bookkeeping, a credit to cash is money going out.</p><h3>Which side increases which account</h3><p>The rule follows from the equation. Assets sit on the left of the equation, so they increase on the left: a debit. Liabilities and equity sit on the right, so they increase on the right: a credit. Revenue increases equity, so it too increases with a credit; expenses and dividends reduce equity, so they increase with a debit.</p>`,
          `<h3>نظام قديم وبارع</h3><p>الطريقة التي يستخدمها كل عمل تقريبًا على وجه الأرض نشرها مطبوعةً عام 1494 عالم الرياضيات الإيطالي لوكا باتشولي، حين وصف كيف كان تجار البندقية يمسكون دفاترهم. وتُسمى <strong>القيد المزدوج</strong>، لأن كل معاملة تُقيَّد مرتين، مرة في كل جانب. إنها الأثر المزدوج (<span lang="en">Dual Effect</span>) الذي رأيناه في الدرس 1، وقد صار إجراءً منتظمًا.</p><p>يمكن رسم كل حساب على شكل حرف T: اسمه في الأعلى، وله جانبان. ويُسمى الجانب الأيسر <strong>المدين</strong> (<span lang="en">Debit</span>) والجانب الأيمن <strong>الدائن</strong> (<span lang="en">Credit</span>)، وهذا كل معناهما. انسَ أي معنى يومي للكلمتين: ففي مسك الدفاتر يعني قيد النقدية في الجانب الدائن أن المال خرج.</p><h3>أي جانب يزيد أي حساب</h3><p>تنبع القاعدة من المعادلة. الأصول (<span lang="en">Assets</span>) في الطرف الأيسر من المعادلة، فتزيد في الجانب الأيسر: المدين. والخصوم (<span lang="en">Liabilities</span>) وحقوق الملكية (<span lang="en">Equity</span>) في الطرف الأيمن، فتزيد في الجانب الأيمن: الدائن. والإيرادات (<span lang="en">Revenue</span>) تزيد حقوق الملكية، فتزيد هي أيضًا في الجانب الدائن، أما المصروفات (<span lang="en">Expenses</span>) وتوزيعات الأرباح فتخفّض حقوق الملكية، فتزيد في الجانب المدين.</p>`,
        )),
        table(
          [L('Account type', 'نوع الحساب'), L('Increases with', 'يزيد في الجانب'), L('Decreases with', 'ينقص في الجانب')],
          [
            [L('Assets', 'الأصول'), L('Debit', 'المدين'), L('Credit', 'الدائن')],
            [L('Expenses and dividends', 'المصروفات وتوزيعات الأرباح'), L('Debit', 'المدين'), L('Credit', 'الدائن')],
            [L('Liabilities', 'الخصوم'), L('Credit', 'الدائن'), L('Debit', 'المدين')],
            [L('Shareholders’ equity', 'حقوق الملكية'), L('Credit', 'الدائن'), L('Debit', 'المدين')],
            [L('Revenue', 'الإيرادات'), L('Credit', 'الدائن'), L('Debit', 'المدين')],
          ],
        ),
        html(L(
          `<p>In every entry the total of the debits must equal the total of the credits. That one rule keeps the equation in balance automatically, however many accounts an entry touches.</p>`,
          `<p>وفي كل قيد يجب أن يساوي مجموع المدين مجموع الدائن. هذه القاعدة الواحدة تُبقي المعادلة متوازنة تلقائيًا، مهما كان عدد الحسابات التي يمسها القيد.</p>`,
        )),
        exercise('acrec-q007'),
        html(L(
          `<h3>Journal entries</h3><p>Transactions are first written, in date order, in the <strong>journal</strong>. Each entry names the accounts debited and credited, with their amounts. By custom the debit comes first and the credit is written below it, set in. Here are three of Palm Grocery’s (fictional) January transactions as journal entries:</p>`,
          `<h3>قيود اليومية</h3><p>تُكتب المعاملات أولًا، بترتيب تواريخها، في <strong>دفتر اليومية</strong> (<span lang="en">Journal</span>). ويذكر كل قيد الحسابات المدينة والدائنة ومبالغها. وجرى العرف في الكتابة العربية أن يبدأ القيد بالطرف المدين «من حـ/» ثم الطرف الدائن «إلى حـ/». وهذه ثلاث من معاملات يناير لبقالة النخلة (خيالية) في صورة قيود يومية:</p>`,
        )),
        table(
          [L('Date and accounts', 'التاريخ والحسابات'), L('Debit', 'مدين'), L('Credit', 'دائن')],
          [
            [L('2 Jan: Equipment', '2 يناير: من حـ/ المعدات'), L('24,000', '24,000'), L('', '')],
            [L('&nbsp;&nbsp;&nbsp;&nbsp;Cash', '&nbsp;&nbsp;&nbsp;&nbsp;إلى حـ/ النقدية'), L('', ''), L('24,000', '24,000')],
            [L('5 Jan: Inventory', '5 يناير: من حـ/ المخزون'), L('30,000', '30,000'), L('', '')],
            [L('&nbsp;&nbsp;&nbsp;&nbsp;Accounts payable', '&nbsp;&nbsp;&nbsp;&nbsp;إلى حـ/ الذمم الدائنة'), L('', ''), L('30,000', '30,000')],
            [L('January: Accounts receivable', 'يناير: من حـ/ الذمم المدينة'), L('6,000', '6,000'), L('', '')],
            [L('&nbsp;&nbsp;&nbsp;&nbsp;Sales revenue', '&nbsp;&nbsp;&nbsp;&nbsp;إلى حـ/ إيراد المبيعات'), L('', ''), L('6,000', '6,000')],
          ],
        ),
        html(L(
          `<p>Each line is then copied, or <strong>posted</strong>, to its account in the <strong>ledger</strong>, the book that holds all the accounts. Today accounting software posts every entry the moment it is made, but the logic is the same one Pacioli described.</p><h3>Palm Grocery’s cash account</h3><p>Posting all of January’s cash movements gives this T-account. Money in is on the debit side, money out on the credit side, and the balance is the difference.</p>`,
          `<p>ثم يُنقل كل سطر، أي <strong>يُرحَّل</strong>، إلى حسابه في <strong>دفتر الأستاذ</strong> (<span lang="en">Ledger</span>)، وهو الدفتر الذي يضم الحسابات كلها. واليوم تُرحّل البرامج المحاسبية كل قيد لحظة كتابته، لكن المنطق هو نفسه الذي وصفه باتشولي.</p><h3>حساب النقدية لبقالة النخلة</h3><p>بترحيل كل حركات النقد في يناير نحصل على هذا الحساب. المال الداخل في الجانب المدين، والخارج في الجانب الدائن، والرصيد هو الفرق بينهما.</p>`,
        )),
        table(
          [L('Cash: debit (money in)', 'النقدية: مدين (مال داخل)'), L('Cash: credit (money out)', 'النقدية: دائن (مال خارج)')],
          [
            [L('Share capital 50,000', 'رأس المال 50,000'), L('Equipment 24,000', 'المعدات 24,000')],
            [L('Bank loan 20,000', 'القرض البنكي 20,000'), L('Prepaid rent 6,000', 'الإيجار المدفوع مقدمًا 6,000')],
            [L('Cash sales 30,000', 'المبيعات النقدية 30,000'), L('Wholesaler 18,000', 'تاجر الجملة 18,000')],
            [L('Cafés 4,000', 'المقاهي 4,000'), L('Wages 5,000', 'الأجور 5,000')],
            [L('<strong>Total 104,000</strong>', '<strong>المجموع 104,000</strong>'), L('<strong>Total 53,000</strong>', '<strong>المجموع 53,000</strong>')],
            [L('<strong>Balance 51,000</strong> (debit)', '<strong>الرصيد 51,000</strong> (مدين)'), L('', '')],
          ],
        ),
        exercise('acrec-q008'),
        html(L(
          `<h3>The trial balance</h3><p>At the end of the period the bookkeeper lists every account with its balance, debit balances in one column and credit balances in the other. This list is the <strong>trial balance</strong>. Palm Grocery’s, before adjustments, has debit balances of $118,000 (cash, receivables, inventory, prepaid rent, equipment, cost of goods sold and wages) and credit balances of $118,000 (payables, the loan, share capital and sales revenue).</p><p>If the two totals differ, there is an error to find. But a trial balance that balances does not prove the books are right. It cannot catch an entry left out altogether, an entry recorded twice, the right amount posted to the wrong account on the correct side (wages debited to rent), or a wrong amount used on both sides. It checks the arithmetic, not the judgement.</p>`,
          `<h3>ميزان المراجعة</h3><p>في نهاية الفترة يسرد المحاسب كل الحسابات بأرصدتها، الأرصدة المدينة في عمود والدائنة في آخر. هذه القائمة هي <strong>ميزان المراجعة</strong> (<span lang="en">Trial Balance</span>). وفي ميزان مراجعة بقالة النخلة قبل التسويات أرصدة مدينة قدرها 118,000 دولار (النقدية والذمم المدينة والمخزون والإيجار المدفوع مقدمًا والمعدات وتكلفة البضاعة المباعة والأجور)، وأرصدة دائنة قدرها 118,000 دولار (الذمم الدائنة والقرض ورأس المال وإيراد المبيعات).</p><p>إذا اختلف المجموعان فهناك خطأ يجب العثور عليه. لكن توازن ميزان المراجعة لا يثبت أن الدفاتر صحيحة. فهو لا يكشف قيدًا سقط بالكامل، ولا قيدًا سُجّل مرتين، ولا مبلغًا صحيحًا رُحّل إلى حساب خاطئ في الجانب الصحيح (أجور قُيّدت على الإيجار)، ولا مبلغًا خاطئًا استُخدم في الجانبين. إنه يفحص الحساب، لا الحكم المهني.</p>`,
        )),
        exercise('acrec-q009'),
        takeaways([
          L('Debit means left and credit means right; in every entry the debits equal the credits.', 'المدين يعني اليسار والدائن يعني اليمين، وفي كل قيد يساوي المدين الدائن.'),
          L('Assets, expenses and dividends increase with debits; liabilities, equity and revenue with credits.', 'الأصول والمصروفات وتوزيعات الأرباح تزيد في الجانب المدين، والخصوم وحقوق الملكية والإيرادات في الجانب الدائن.'),
          L('Entries go first to the journal, then are posted to the accounts in the ledger.', 'تُكتب القيود أولًا في دفتر اليومية، ثم تُرحَّل إلى الحسابات في دفتر الأستاذ.'),
          L('A balanced trial balance checks the arithmetic, not whether the right accounts and amounts were used.', 'توازن ميزان المراجعة يفحص الحساب، لا صحة الحسابات والمبالغ المستخدمة.'),
        ]),
      ],
    }),

    section({
      id: 'adjustments',
      lessons: ['adjustments'],
      label: L('Lesson 4', 'الدرس 4'),
      nav: L('Accrual accounting and adjustments', 'أساس الاستحقاق والتسويات'),
      title: L('Accrual accounting and adjusting entries', 'أساس الاستحقاق وقيود التسوية'),
      standfirst: L('Why profit follows what was earned and used, and the five adjustments that turn Palm Grocery’s $10,000 into $6,300.', 'لماذا يتبع الربح ما اكتُسب وما استُهلك، والتسويات الخمس التي تحوّل الـ10,000 دولار لبقالة النخلة إلى 6,300 دولار.'),
      blocks: [
        objectives([
          L('The difference between cash-basis and accrual accounting', 'الفرق بين الأساس النقدي وأساس الاستحقاق'),
          L('The four kinds of adjusting entry', 'الأنواع الأربعة لقيود التسوية'),
          L('Making Palm Grocery’s January adjustments', 'إجراء تسويات يناير لبقالة النخلة'),
          L('Closing the books at the end of a period', 'إقفال الدفاتر في نهاية الفترة'),
        ]),
        html(L(
          `<h3>Two ways to count profit</h3><p>Under <strong>cash-basis accounting</strong>, revenue is counted when cash comes in and expenses when cash goes out. It is simple, and many very small businesses and most households think this way. But it can paint a strange picture. Palm Grocery (fictional) paid three months of rent in January: on a cash basis, January carries all of it and February and March carry none, although the shop used its premises equally in all three months. In a month when it pays a big supplier bill, it would look as if it had a terrible month, whatever it sold.</p><p><strong>Accrual accounting</strong> fixes this. Revenue is recorded when it is earned, and expenses when they are used up to earn it, whatever the timing of the cash. Accounting standards require it for financial statements, because it shows the economic performance of each period. The cash side of the story is not lost: that is what the cash flow statement is for.</p>`,
          `<h3>طريقتان لحساب الربح</h3><p>وفق <strong>الأساس النقدي</strong> (<span lang="en">Cash Basis</span>) يُحسب الإيراد حين يدخل النقد، والمصروف حين يخرج. إنه بسيط، وكثير من الأعمال الصغيرة جدًا ومعظم الأسر تفكر بهذه الطريقة. لكنه قد يرسم صورة غريبة. فقد دفعت بقالة النخلة (خيالية) إيجار ثلاثة أشهر في يناير: وعلى الأساس النقدي يتحمّل يناير الإيجار كله ولا يتحمّل فبراير ومارس شيئًا، مع أن المتجر استخدم محله بالتساوي في الأشهر الثلاثة. وفي شهر يدفع فيه فاتورة كبيرة لمورد سيبدو كأنه مرّ بشهر سيئ جدًا، مهما باع.</p><p>ويعالج <strong>أساس الاستحقاق</strong> (<span lang="en">Accrual Accounting</span>) ذلك. يُسجَّل الإيراد حين يُكتسب، والمصروف حين يُستهلك لاكتساب الإيراد، أيًّا كان توقيت النقد. وتشترطه المعايير المحاسبية في القوائم المالية (<span lang="en">Financial Statements</span>) لأنه يُظهر الأداء الاقتصادي لكل فترة. ولا تضيع حكاية النقد: فهذا دور قائمة التدفقات النقدية (<span lang="en">Cash Flow Statement</span>).</p>`,
        )),
        exercise('acrec-q010'),
        html(L(
          `<h3>Four kinds of adjustment</h3><p>Adjusting entries are made at the end of each period, before the statements are prepared. Each one touches one income statement account and one balance sheet account, and none of them involves cash. They come in four kinds.</p>`,
          `<h3>أربعة أنواع من التسويات</h3><p>تُجرى قيود التسوية (<span lang="en">Adjusting Entries</span>) في نهاية كل فترة، قبل إعداد القوائم. ويمس كل منها حسابًا في قائمة الدخل (<span lang="en">Income Statement</span>) وحسابًا في الميزانية العمومية (<span lang="en">Balance Sheet</span>)، ولا يتضمن أي منها نقدًا. وهي أربعة أنواع.</p>`,
        )),
        table(
          [L('Kind', 'النوع'), L('What happened', 'ما الذي حدث'), L('Examples', 'أمثلة')],
          [
            [L('Prepaid expense', 'مصروف مدفوع مقدمًا'), L('Cash was paid before the cost is used', 'دُفع النقد قبل استهلاك التكلفة'), L('Rent or insurance paid in advance; equipment (through depreciation)', 'إيجار أو تأمين مدفوع مقدمًا، والمعدات (عبر الإهلاك)')],
            [L('Unearned revenue', 'إيراد غير مكتسب'), L('Cash was received before the goods or service are delivered', 'قُبض النقد قبل تسليم البضاعة أو الخدمة'), L('Gift vouchers, subscriptions, tickets', 'قسائم الهدايا، الاشتراكات، التذاكر')],
            [L('Accrued expense', 'مصروف مستحق'), L('A cost was used before the cash is paid', 'استُهلكت تكلفة قبل دفع النقد'), L('Wages earned, interest, utility bills', 'الأجور المستحقة، الفائدة، فواتير الخدمات')],
            [L('Accrued revenue', 'إيراد مستحق'), L('Revenue was earned before it is billed or paid', 'اكتُسب إيراد قبل إصدار فاتورته أو قبضه'), L('Interest earned on a deposit; work done, not yet invoiced', 'فائدة مكتسبة على وديعة، عمل أُنجز ولم تصدر فاتورته')],
          ],
        ),
        html(L(
          `<h3>Palm Grocery’s January adjustments</h3><p>At the end of January the shop makes five adjustments. Each adds an expense, and each changes one balance sheet account.</p>`,
          `<h3>تسويات يناير لبقالة النخلة</h3><p>في نهاية يناير يجري المتجر خمس تسويات، يضيف كل منها مصروفًا ويغيّر حسابًا واحدًا في الميزانية العمومية.</p>`,
        )),
        table(
          [L('Adjustment', 'التسوية'), L('Expense added ($)', 'المصروف المضاف (دولار)'), L('Balance sheet effect ($)', 'الأثر في الميزانية العمومية (دولار)')],
          [
            [L('a. One month of prepaid rent used', 'أ. استهلاك شهر من الإيجار المدفوع مقدمًا'), L('Rent 2,000', 'الإيجار 2,000'), L('Prepaid rent −2,000', 'الإيجار المدفوع مقدمًا −2,000')],
            [L('b. Depreciation of equipment (24,000 ÷ 60 months)', 'ب. إهلاك المعدات (24,000 ÷ 60 شهرًا)'), L('Depreciation 400', 'الإهلاك 400'), L('Accumulated depreciation +400', 'مجمع الإهلاك +400')],
            [L('c. Wages for 29, 30 and 31 January, not yet paid', 'ج. أجور 29 و30 و31 يناير، لم تُدفع بعد'), L('Wages 500', 'الأجور 500'), L('Accrued wages +500', 'أجور مستحقة +500')],
            [L('d. January electricity and water, bill not yet received', 'د. كهرباء وماء يناير، لم تصل الفاتورة بعد'), L('Utilities 700', 'الخدمات 700'), L('Accrued utilities +700', 'خدمات مستحقة +700')],
            [L('e. Interest on the loan (20,000 × 6% ÷ 12)', 'هـ. فائدة القرض (20,000 × 6% ÷ 12)'), L('Interest 100', 'الفائدة 100'), L('Accrued interest +100', 'فائدة مستحقة +100')],
            [L('<strong>Total</strong>', '<strong>المجموع</strong>'), L('<strong>3,700</strong>', '<strong>3,700</strong>'), L('', '')],
          ],
        ),
        html(L(
          `<p>Expenses rise by $3,700, so net profit falls from $10,000 to <strong>$6,300</strong>. On the balance sheet, prepaid rent drops to $4,000, equipment is shown at $23,600 after accumulated depreciation, and accrued expenses of $1,300 appear among the liabilities. These are exactly the January statements you read in Unit 1.</p><p>Depreciation is credited to a separate account, <strong>accumulated depreciation</strong>, rather than taken straight off the equipment. That way the balance sheet keeps showing both what the asset cost and how much of it has been used.</p>`,
          `<p>ترتفع المصروفات (<span lang="en">Expenses</span>) 3,700 دولار، فينخفض صافي الربح (<span lang="en">Net Profit</span>) من 10,000 دولار إلى <strong>6,300 دولار</strong>. وفي الميزانية العمومية ينخفض الإيجار المدفوع مقدمًا إلى 4,000 دولار، وتظهر المعدات بـ23,600 دولار بعد مجمع الإهلاك (<span lang="en">Accumulated Depreciation</span>)، وتظهر مصروفات مستحقة قدرها 1,300 دولار بين الخصوم (<span lang="en">Liabilities</span>). هذه بالضبط قوائم يناير التي قرأتها في الوحدة 1.</p><p>ويُقيَّد الإهلاك (<span lang="en">Depreciation</span>) في الجانب الدائن (<span lang="en">Credit</span>) لحساب مستقل هو <strong>مجمع الإهلاك</strong>، بدلًا من طرحه مباشرة من المعدات. وبذلك تظل الميزانية العمومية تُظهر تكلفة الأصل والجزء المستهلك منه معًا.</p>`,
        )),
        exercise('acrec-q011'),
        exercise('acrec-q012'),
        html(L(
          `<h3>Closing the books</h3><p>Revenue and expense accounts measure one period only. After the statements are prepared, they are <strong>closed</strong>: their balances are moved into retained earnings and they start the next period at zero. Palm Grocery’s January revenue of $36,000 and expenses of $29,700 leave $6,300 in retained earnings, and February begins with an empty income statement. Balance sheet accounts are never closed. Their balances carry forward, because on 1 February the business still has its cash, its goods and its debts.</p>`,
          `<h3>إقفال الدفاتر</h3><p>تقيس حسابات الإيرادات (<span lang="en">Revenue</span>) والمصروفات فترة واحدة فقط. فبعد إعداد القوائم <strong>تُقفل</strong>: تُنقل أرصدتها إلى الأرباح المحتجزة (<span lang="en">Retained Earnings</span>)، وتبدأ الفترة التالية من الصفر. فإيرادات بقالة النخلة في يناير البالغة 36,000 دولار ومصروفاتها البالغة 29,700 دولار تتركان 6,300 دولار في الأرباح المحتجزة، ويبدأ فبراير بقائمة دخل فارغة. أما حسابات الميزانية العمومية فلا تُقفل أبدًا، بل تنتقل أرصدتها إلى الفترة التالية، لأن العمل في 1 فبراير ما زال يملك نقده وبضاعته وعليه ديونه.</p>`,
        )),
        box('keypoint', L('The accounting cycle', 'الدورة المحاسبية'), L(
          `<p>Record transactions in the journal, post them to the ledger, prepare a trial balance, make the adjusting entries, prepare the statements, and close the revenue and expense accounts. Then start again. Software runs most of this cycle automatically today, but the judgements inside the adjustments, such as how long a fridge will last, still need a person.</p>`,
          `<p>سجّل المعاملات في دفتر اليومية (<span lang="en">Journal</span>)، ورحّلها إلى دفتر الأستاذ (<span lang="en">Ledger</span>)، وأعدّ ميزان المراجعة (<span lang="en">Trial Balance</span>)، وأجرِ قيود التسوية، وأعدّ القوائم، وأقفل حسابات الإيرادات والمصروفات. ثم ابدأ من جديد. تدير البرامج اليوم معظم هذه الدورة تلقائيًا، لكن التقديرات داخل التسويات، مثل المدة التي ستدومها الثلاجة، ما زالت تحتاج إلى إنسان.</p>`,
        )),
        takeaways([
          L('Accrual accounting records revenue when earned and expenses when used, whatever the timing of the cash.', 'يسجّل أساس الاستحقاق الإيراد عند اكتسابه والمصروف عند استهلاكه، أيًّا كان توقيت النقد.'),
          L('Adjusting entries cover prepaid expenses, unearned revenue, accrued expenses and accrued revenue; depreciation is one of them.', 'تشمل قيود التسوية المصروفات المدفوعة مقدمًا والإيرادات غير المكتسبة والمصروفات المستحقة والإيرادات المستحقة، والإهلاك واحد منها.'),
          L('Each adjustment changes one income statement account and one balance sheet account, never cash.', 'تغيّر كل تسوية حسابًا في قائمة الدخل وحسابًا في الميزانية العمومية، ولا تمس النقد أبدًا.'),
          L('Palm Grocery’s adjustments cut January’s profit from $10,000 to $6,300.', 'خفّضت تسويات بقالة النخلة ربح يناير من 10,000 دولار إلى 6,300 دولار.'),
          L('Revenue and expense accounts are closed into retained earnings; balance sheet accounts carry forward.', 'تُقفل حسابات الإيرادات والمصروفات في الأرباح المحتجزة، وتنتقل أرصدة حسابات الميزانية العمومية إلى الفترة التالية.'),
        ]),
      ],
    }),
  ],
  questions,
}
