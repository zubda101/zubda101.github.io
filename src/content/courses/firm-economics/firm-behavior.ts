// Firm Level Economics, Unit 4: firm behavior: profit maximization (MR = MC), profit on the graph, and the shutdown
// decision. It follows the outline and the examples of the course's lectures (module 4), written anew. Unit 3's
// illustrative jar-filling line carries the numbers: 12, 28, 40, 48, 54, 58, 61 cases an hour with 1 to 7 workers,
// fixed cost $120 an hour, each worker $48, so marginal cost per case 4, 3, 4, 6, 8, 12, 16.
import type { Module } from '../../types'
import { L, box, cover, diagram, exercise, formula, html, mcq, objectives, section, table, takeaways } from '../../helpers'

const W = 'firm-behavior'
const P = 'fbeh'

const questions = [
  mcq(P, W, 1, 'price-taker',
    L('Why can’t a single corn farmer charge more than the market price for her corn?', 'لماذا لا تستطيع مزارعة ذرة واحدة أن تطلب أكثر من سعر السوق لذرتها؟'),
    [L('Her crop is too small to matter: buyers would simply buy elsewhere at the market price', 'محصولها أصغر من أن يؤثر: سيشتري المشترون ببساطة من غيرها بسعر السوق'), L('The law forbids it', 'القانون يمنع ذلك'), L('Her costs are too high', 'تكاليفها مرتفعة جدًا')], 0,
    L('Corn is the same whoever grows it, and its price is set by the whole market. Ask more and she sells nothing; ask less and she gives money away. She takes the price as given: a price taker.', 'الذرة هي نفسها أيًّا كان من زرعها، وسعرها تحدده السوق كلها. إذا طلبت أكثر لن تبيع شيئًا، وإذا طلبت أقل تنازلت عن مال. فهي تأخذ السعر كما هو: آخذة للسعر.')),
  mcq(P, W, 2, 'best-output',
    L('At $10 a case, the line’s profit is $136 at 40 cases, $168 at 48, $180 at 54 and $172 at 58. Which output should it choose?', 'بسعر 10 دولارات للصندوق يكون ربح الخط 136 دولارًا عند 40 صندوقًا، و168 عند 48، و180 عند 54، و172 عند 58. أي ناتج ينبغي أن يختار؟'),
    [L('54 cases, where the gap between revenue and cost is widest', '54 صندوقًا، حيث تكون الفجوة بين الإيراد والتكلفة أوسع ما يمكن'), L('58 cases, because more output brings more revenue', '58 صندوقًا، لأن الناتج الأكبر يجلب إيرادًا أكبر'), L('48 cases, where average total cost is lowest', '48 صندوقًا، حيث يكون متوسط التكلفة الكلية في أدناه')], 0,
    L('The goal is profit, not revenue and not the lowest average cost. Profit peaks at $180 with 54 cases. Going to 58 adds $40 of revenue but $48 of cost.', 'الهدف هو الربح، لا الإيراد ولا أدنى متوسط تكلفة. ويبلغ الربح ذروته 180 دولارًا عند 54 صندوقًا. والانتقال إلى 58 يضيف 40 دولارًا من الإيراد لكنه يضيف 48 من التكلفة.')),
  mcq(P, W, 3, 'mr-mc',
    L('A price-taking firm sells at $10. Making one more unit would cost $8. Should it make it?', 'منشأة آخذة للسعر تبيع بـ 10 دولارات. صنع وحدة إضافية سيكلف 8 دولارات. هل ينبغي أن تصنعها؟'),
    [L('Yes: it adds $10 of revenue and $8 of cost, so profit rises by $2', 'نعم: تضيف 10 دولارات إلى الإيراد و8 إلى التكلفة، فيرتفع الربح دولارين'), L('No: it should stop where average cost is lowest', 'لا: ينبغي أن تتوقف حيث يكون متوسط التكلفة في أدناه'), L('Only if average total cost is below $8', 'فقط إذا كان متوسط التكلفة الكلية أقل من 8 دولارات')], 0,
    L('Marginal revenue ($10) is above marginal cost ($8), so the unit widens the gap between revenue and cost. The firm should keep adding units until marginal cost reaches the price.', 'الإيراد الحدي (10 دولارات) أعلى من التكلفة الحدية (8 دولارات)، فالوحدة توسع الفجوة بين الإيراد والتكلفة. وينبغي أن تواصل المنشأة إضافة وحدات حتى تبلغ التكلفة الحدية السعر.')),
  mcq(P, W, 4, 'two-crossings',
    L('The price line crosses marginal cost twice: at 8 units, where marginal cost is falling, and at 34, where it is rising. Which output maximizes profit?', 'يقطع خط السعر التكلفة الحدية مرتين: عند 8 وحدات حيث تنخفض التكلفة الحدية، وعند 34 حيث ترتفع. أي ناتج يعظّم الربح؟'),
    [L('34: the crossing on the rising part of marginal cost', '34: نقطة التقاطع على الجزء الصاعد من التكلفة الحدية'), L('8: the first crossing', '8: نقطة التقاطع الأولى'), L('Either one: both satisfy MR = MC', 'أي منهما: كلتاهما تحققان MR = MC')], 0,
    L('Between 8 and 34, every extra unit brings in more than it costs, so profit keeps rising. At 8 profit is at its lowest: every unit before it cost more than it earned. Use the rising part of marginal cost.', 'بين 8 و34 تجلب كل وحدة إضافية أكثر مما تكلف، فيستمر الربح في الارتفاع. وعند 8 يكون الربح في أدناه: كل وحدة قبلها كلفت أكثر مما كسبت. استخدم الجزء الصاعد من التكلفة الحدية.')),
  mcq(P, W, 5, 'rectangle',
    L('At a price of $10 the line fills 54 cases an hour, and average total cost there is $6.67. What is its profit an hour?', 'بسعر 10 دولارات يملأ الخط 54 صندوقًا في الساعة، ومتوسط التكلفة الكلية عندها 6.67 دولار. ما ربحه في الساعة؟'),
    [L('About $180: (10 − 6.67) × 54', 'نحو 180 دولارًا: (10 − 6.67) × 54'), L('$540: 10 × 54', '540 دولارًا: 10 × 54'), L('$3.33', '3.33 دولار')], 0,
    L('Profit is the margin on each case times the number of cases: 3.33 × 54 ≈ 180. $540 is total revenue, and $3.33 is the profit on one case.', 'الربح هو الهامش على كل صندوق مضروبًا في عدد الصناديق: 3.33 × 54 ≈ 180. أما 540 دولارًا فهو الإيراد الكلي، و3.33 دولار ربح صندوق واحد.')),
  mcq(P, W, 6, 'loss',
    L('At the output where price equals marginal cost, price is below average total cost. What does the rectangle between them show?', 'عند الناتج الذي يساوي فيه السعر التكلفة الحدية، يكون السعر أقل من متوسط التكلفة الكلية. ماذا يبيّن المستطيل بينهما؟'),
    [L('A loss: each unit costs more on average than it sells for', 'خسارة: كل وحدة تكلف في المتوسط أكثر مما تُباع به'), L('A profit, because price equals marginal cost', 'ربحًا، لأن السعر يساوي التكلفة الحدية'), L('The fixed cost only', 'التكلفة الثابتة فقط')], 0,
    L('P − ATC is negative, so q × (P − ATC) is a loss. Choosing P = MC still gives the best result available, but here the best is the smallest loss.', 'P − ATC سالب، فيكون q × (P − ATC) خسارة. واختيار P = MC يبقى أفضل نتيجة ممكنة، لكن الأفضل هنا هو أصغر خسارة.')),
  mcq(P, W, 7, 'zero-profit',
    L('A firm’s economic profit is exactly zero. What does that mean?', 'الربح الاقتصادي لمنشأة صفر تمامًا. ماذا يعني ذلك؟'),
    [L('Its owners earn exactly what they could earn in their best alternative', 'يكسب مالكوها بالضبط ما كانوا سيكسبونه في أفضل بديل لهم'), L('Its accountant reports no profit at all', 'محاسبها لا يُظهر أي ربح على الإطلاق'), L('It should close at once', 'ينبغي أن تغلق فورًا')], 0,
    L('Economic cost includes the return the owners could get elsewhere. Zero economic profit means that return is fully earned, so the accountant still shows a profit and the owners have no reason to leave.', 'التكلفة الاقتصادية تشمل العائد الذي يستطيع المالكون الحصول عليه في مكان آخر. والربح الاقتصادي الصفري يعني أن هذا العائد مكتسب بالكامل، فيبقى المحاسب يُظهر ربحًا ولا سبب لدى المالكين للمغادرة.')),
  mcq(P, W, 8, 'flat-charge',
    L('A city adds a flat yearly charge on every business. What happens to the line’s best output?', 'تفرض مدينة رسمًا سنويًا ثابتًا على كل منشأة. ماذا يحدث لأفضل ناتج للخط؟'),
    [L('Nothing: price and marginal cost are unchanged', 'لا شيء: السعر والتكلفة الحدية لم يتغيرا'), L('It falls, because costs went up', 'ينخفض، لأن التكاليف ارتفعت'), L('It rises, to spread the charge over more units', 'يرتفع، لتوزيع الرسم على وحدات أكثر')], 0,
    L('The charge is a fixed cost. It raises average total cost and lowers profit, but the cost of one more case is the same, and so is the price. P = MC at the same output, 54 cases.', 'الرسم تكلفة ثابتة. يرفع متوسط التكلفة الكلية ويخفض الربح، لكن تكلفة صندوق إضافي هي نفسها، وكذلك السعر. فيتحقق P = MC عند الناتج نفسه، 54 صندوقًا.')),
  mcq(P, W, 9, 'keep-going',
    L('The price falls to $5 a case. At 40 cases, revenue is $200 an hour, wages are $144 and the fixed cost is $120. What should the line do in the short run?', 'ينخفض السعر إلى 5 دولارات للصندوق. عند 40 صندوقًا يكون الإيراد 200 دولار في الساعة، والأجور 144، والتكلفة الثابتة 120. ماذا ينبغي أن يفعل الخط في المدى القصير؟'),
    [L('Keep producing: it loses $64 instead of the $120 it would lose shut', 'يواصل الإنتاج: يخسر 64 دولارًا بدل الـ 120 التي سيخسرها مغلقًا'), L('Shut down, because it is making a loss', 'يغلق، لأنه يحقق خسارة'), L('Raise its price back to $10', 'يعيد رفع سعره إلى 10 دولارات')], 0,
    L('Revenue ($200) covers the wages ($144) and leaves $56 toward the fixed cost. Shut, it would still owe the whole $120. The price is above average variable cost, so producing loses less.', 'الإيراد (200 دولار) يغطي الأجور (144) ويترك 56 دولارًا لسداد جزء من التكلفة الثابتة. ولو أُغلق لبقي مدينًا بالـ 120 كلها. السعر أعلى من متوسط التكلفة المتغيرة، فالإنتاج يخسر أقل.')),
  mcq(P, W, 10, 'shutdown',
    L('Running a plant for a month would cost $40,000 in wages and materials, but the output would sell for only $30,000. The fixed costs are $1 million either way. In the short run, the plant should…', 'تشغيل مصنع لمدة شهر سيكلف 40,000 دولار من الأجور والمواد، لكن الناتج لن يُباع إلا بـ 30,000 دولار. والتكاليف الثابتة مليون دولار في الحالتين. في المدى القصير، ينبغي أن…'),
    [L('Shut down: running it would add $10,000 to the loss', 'يُغلق المصنع: تشغيله سيضيف 10,000 دولار إلى الخسارة'), L('Keep running, to help pay the $1 million', 'يستمر في العمل، للمساعدة في سداد المليون دولار'), L('Keep running, because closing wastes the fixed costs', 'يستمر في العمل، لأن الإغلاق يهدر التكاليف الثابتة')], 0,
    L('The $1 million is owed whether the plant runs or not, so it should not sway the choice. Revenue below variable cost (P < AVC) means each month of running makes things $10,000 worse.', 'المليون دولار مستحق سواء عمل المصنع أم لا، فلا ينبغي أن يؤثر في القرار. والإيراد الأقل من التكلفة المتغيرة (P < AVC) يعني أن كل شهر تشغيل يزيد الوضع سوءًا بـ 10,000 دولار.')),
]

export const firmBehavior: Module = {
  id: W,
  courseId: 'firm-economics',
  order: 4,
  cover: cover(L('Unit 4', 'الوحدة 4'), L('How much should a firm produce, and when should it stop?', 'كم يجب أن تنتج المنشأة، ومتى تتوقف؟'), L('≈ 45 min', '≈ 45 دقيقة')),
  sections: [
    section({
      id: 'profit-max',
      lessons: ['profit-max'],
      label: L('Lesson 1', 'الدرس 1'),
      nav: L('Profit maximization', 'تعظيم الربح'),
      title: L('How much to make: MR = MC', 'كم تنتج: MR = MC'),
      standfirst: L('A firm that takes its price from the market, its revenue line, and the rule that finds the most profitable output.', 'منشأة تأخذ سعرها من السوق، وخط إيرادها، والقاعدة التي تجد الناتج الأكثر ربحًا.'),
      blocks: [
        objectives([
          L('What it means for a firm to take the price as given', 'ماذا يعني أن تأخذ المنشأة السعر كما هو'),
          L('Total revenue and marginal revenue for a price taker', 'الإيراد الكلي والإيراد الحدي للآخذ للسعر'),
          L('Profit as the gap between total revenue and total cost', 'الربح بوصفه الفجوة بين الإيراد الكلي والتكلفة الكلية'),
          L('Why profit is greatest where MR = MC, and which crossing to choose', 'لماذا يكون الربح أكبر حيث MR = MC، وأي نقطة تقاطع نختار'),
        ]),
        html(L(
          `<h3>A firm that takes the price</h3><p>Unit 3 gave the firm its costs. A firm knows those from its own records. Now it needs the other half of profit: revenue, and for that it needs a price.</p><p>Think of a corn farmer. Corn is traded on exchanges such as the Chicago Board of Trade, and its price is set by the whole market. One farm’s harvest is far too small to move it. Ask more than the market price and buyers go elsewhere; ask less and you give money away. For this firm, the price is <strong>exogenous</strong>: it comes from outside, and the firm takes it as given. Call it P0. A firm in this position is a <strong>price taker</strong>.</p>`,
          `<h3>منشأة تأخذ السعر</h3><p>أعطت الوحدة الثالثة المنشأة تكاليفها. والمنشأة تعرفها من سجلاتها. وهي تحتاج الآن إلى النصف الآخر من الربح: الإيراد، ولذلك تحتاج إلى سعر.</p><p>فكر في مزارع ذرة. تُتداول الذرة في بورصات مثل مجلس شيكاغو للتجارة، وتحدد سعرها السوق كلها. ومحصول مزرعة واحدة أصغر بكثير من أن يحركه. اطلب أكثر من سعر السوق فيذهب المشترون إلى غيرك، واطلب أقل فتتنازل عن مال. بالنسبة إلى هذه المنشأة يكون السعر <strong>خارجيًا</strong>: يأتي من خارجها، وهي تأخذه كما هو. لنسمه P0. والمنشأة في هذا الوضع <strong>آخذة للسعر</strong>.</p>`,
        )),
        exercise('fbeh-q001'),
        html(L(
          `<h3>Revenue is a straight line</h3><p>If every unit sells for the same price P0, total revenue is P0 times output. Drawn against output, it is a straight line rising from zero. <strong>Marginal revenue</strong>, the extra revenue from one more unit, is the same for every unit: the price itself.</p>`,
          `<h3>الإيراد خط مستقيم</h3><p>إذا بيعت كل وحدة بالسعر نفسه P0، فالإيراد الكلي هو P0 مضروبًا في الناتج. وإذا رُسم مقابل الناتج كان خطًا مستقيمًا يصعد من الصفر. و<strong>الإيراد الحدي</strong>، أي الإيراد الإضافي من وحدة إضافية، هو نفسه لكل وحدة: السعر ذاته.</p>`,
        )),
        formula('MR = ΔTR ÷ Δq = P0', L('For a price taker, each extra unit adds exactly the price to revenue, so marginal revenue equals the price.', 'للآخذ للسعر، تضيف كل وحدة إضافية السعر تمامًا إلى الإيراد، فيساوي الإيراد الحدي السعر.')),
        html(L(
          `<h3>Profit is the gap between two curves</h3><p>Draw total revenue and total cost on one graph. At any output, profit is the vertical gap between them. At zero output, revenue is zero but the fixed cost must still be paid, so profit is minus the fixed cost. Where the two curves cross, profit is zero; between those crossings it is positive.</p><p>Take the jar-filling line from Unit 3 and suppose cases sell for $10. The table shows revenue, cost and profit at each output. The gap is widest at 54 cases, with a profit of $180 an hour.</p>`,
          `<h3>الربح هو الفجوة بين منحنيين</h3><p>ارسم الإيراد الكلي والتكلفة الكلية على رسم واحد. عند أي ناتج يكون الربح هو المسافة العمودية بينهما. عند ناتج صفري يكون الإيراد صفرًا لكن التكلفة الثابتة يجب أن تُدفع، فيكون الربح سالب التكلفة الثابتة. وحيث يتقاطع المنحنيان يكون الربح صفرًا، وبين نقطتي التقاطع يكون موجبًا.</p><p>خذ خط تعبئة البرطمانات من الوحدة الثالثة وافترض أن الصندوق يُباع بـ 10 دولارات. يبيّن الجدول الإيراد والتكلفة والربح عند كل ناتج. والفجوة أوسع ما تكون عند 54 صندوقًا، بربح 180 دولارًا في الساعة.</p>`,
        )),
        table(
          [L('Cases an hour', 'الصناديق في الساعة'), L('Revenue', 'الإيراد'), L('Total cost', 'التكلفة الكلية'), L('Profit', 'الربح')],
          [
            [L('0', '0'), L('$0', '0'), L('$120', '120'), L('−$120', '−120')],
            [L('12', '12'), L('$120', '120'), L('$168', '168'), L('−$48', '−48')],
            [L('28', '28'), L('$280', '280'), L('$216', '216'), L('$64', '64')],
            [L('40', '40'), L('$400', '400'), L('$264', '264'), L('$136', '136')],
            [L('48', '48'), L('$480', '480'), L('$312', '312'), L('$168', '168')],
            [L('54', '54'), L('$540', '540'), L('$360', '360'), L('$180 (most)', '180 (الأكبر)')],
            [L('58', '58'), L('$580', '580'), L('$408', '408'), L('$172', '172')],
            [L('61', '61'), L('$610', '610'), L('$456', '456'), L('$154', '154')],
          ],
        ),
        diagram({
          fig: L('Illustration', 'توضيح'),
          title: L('Revenue, cost and the widest gap', 'الإيراد والتكلفة وأوسع فجوة'),
          src: '/diagrams/fe-revenue-cost.svg',
          alt: L(
            'A straight revenue line rising from zero, and a total cost curve starting at 120. The cost curve is above the line at first, crosses below it, and the gap is widest at 54 cases: revenue 540, cost 360.',
            'خط إيراد مستقيم يصعد من الصفر، ومنحنى تكلفة كلية يبدأ من 120. منحنى التكلفة فوق الخط أولًا، ثم يعبر إلى تحته، وتكون الفجوة أوسع ما يمكن عند 54 صندوقًا: إيراد 540 وتكلفة 360.',
          ),
          caption: L('Blue line: revenue at $10 a case. Dark curve: total cost, 120 even at zero output. The gap between them is the profit, widest at 54 cases: 540 − 360 = 180. Illustrative numbers.', 'الخط الأزرق: الإيراد بسعر 10 دولارات للصندوق. المنحنى الداكن: التكلفة الكلية، 120 حتى عند ناتج صفري. والفجوة بينهما هي الربح، وأوسع ما تكون عند 54 صندوقًا: 540 − 360 = 180. أرقام توضيحية.'),
        }),
        exercise('fbeh-q002'),
        html(L(
          `<h3>The gap is widest where the slopes are equal</h3><p>Why is the gap widest just there? Look at the slopes. If total cost is rising more slowly than total revenue, one more unit widens the gap, so make it. If cost is rising faster, one more unit narrows the gap, so stop. The gap is widest where the two slopes are equal.</p><p>The slope of total revenue is marginal revenue; the slope of total cost is marginal cost. So profit is greatest where <strong>MR = MC</strong>. In calculus, it is where the derivative of profit is zero. For a price taker MR is the price, so the rule becomes: produce where price equals marginal cost.</p>`,
          `<h3>الفجوة أوسع حيث يتساوى الميلان</h3><p>لماذا تكون الفجوة أوسع هناك بالذات؟ انظر إلى الميلين. إذا كانت التكلفة الكلية ترتفع أبطأ من الإيراد الكلي، فوحدة إضافية توسع الفجوة، فاصنعها. وإذا كانت التكلفة ترتفع أسرع، فوحدة إضافية تضيّق الفجوة، فتوقف. وتكون الفجوة أوسع حيث يتساوى الميلان.</p><p>ميل الإيراد الكلي هو الإيراد الحدي، وميل التكلفة الكلية هو التكلفة الحدية. إذن يكون الربح أكبر حيث <strong>MR = MC</strong>. وفي التفاضل هو حيث تساوي مشتقة الربح صفرًا. وللآخذ للسعر يكون MR هو السعر، فتصبح القاعدة: أنتج حيث يساوي السعر التكلفة الحدية.</p>`,
        )),
        formula('MR = MC', L('Profit is greatest at the output where the extra revenue from one more unit equals its extra cost. For a price taker: P0 = MC.', 'يكون الربح أكبر عند الناتج الذي يتساوى فيه الإيراد الإضافي من وحدة إضافية مع تكلفتها الإضافية. وللآخذ للسعر: P0 = MC.')),
        html(L(
          `<p>Check it on the line. The fifth worker’s cases cost $8 each to make and sell for $10: worth making. The sixth worker’s cases would cost $12 each: not worth it. So the line stops at 54 cases, exactly where the table found the most profit.</p>`,
          `<p>تحقق من ذلك على الخط. صناديق العامل الخامس يكلف صنع كل منها 8 دولارات وتُباع بـ 10: تستحق الصنع. أما صناديق العامل السادس فسيكلف كل منها 12 دولارًا: لا تستحق. إذن يتوقف الخط عند 54 صندوقًا، حيث وجد الجدول أكبر ربح تمامًا.</p>`,
        )),
        exercise('fbeh-q003'),
        html(L(
          `<h3>Two crossings: pick the rising one</h3><p>There is a catch. Marginal revenue is a flat line at the price; marginal cost is U-shaped. A flat line can cross a U twice: once while marginal cost is falling, and again while it is rising. Both crossings satisfy MR = MC. Which one is right?</p><p>Walk along the output, one unit at a time. Before the first crossing, each unit costs more than it brings in, so the losses pile up. Between the crossings, each unit brings in more than it costs, so profit rises with every unit. After the second crossing, each unit costs more than it brings in again. So the first crossing is where profit is at its lowest, and the second is where it is at its highest. The rule in full: MR = MC, on the rising part of marginal cost.</p>`,
          `<h3>نقطتا تقاطع: اختر الصاعدة</h3><p>لكن هناك تفصيلًا. الإيراد الحدي خط مستوٍ عند السعر، والتكلفة الحدية على شكل U. والخط المستوي يستطيع أن يقطع حرف U مرتين: مرة والتكلفة الحدية تنخفض، ومرة وهي ترتفع. وكلتا النقطتين تحققان MR = MC. فأيهما الصحيحة؟</p><p>امشِ على الناتج وحدة وحدة. قبل نقطة التقاطع الأولى تكلف كل وحدة أكثر مما تجلب، فتتراكم الخسائر. وبين النقطتين تجلب كل وحدة أكثر مما تكلف، فيرتفع الربح مع كل وحدة. وبعد النقطة الثانية تعود كل وحدة لتكلف أكثر مما تجلب. إذن نقطة التقاطع الأولى هي حيث يكون الربح في أدناه، والثانية حيث يكون في أعلاه. والقاعدة كاملة: MR = MC على الجزء الصاعد من التكلفة الحدية.</p>`,
        )),
        diagram({
          fig: L('Illustration', 'توضيح'),
          title: L('Price meets marginal cost twice', 'السعر يلتقي التكلفة الحدية مرتين'),
          src: '/diagrams/fe-two-crossings.svg',
          alt: L(
            'A U-shaped marginal cost curve and a flat price line at 4. They cross at 8 units, where marginal cost is falling (open circle), and at 34 units, where it is rising (solid circle).',
            'منحنى تكلفة حدية على شكل U وخط سعر مستوٍ عند 4. يتقاطعان عند 8 وحدات حيث تنخفض التكلفة الحدية (دائرة مفرغة)، وعند 34 وحدة حيث ترتفع (دائرة مصمتة).',
          ),
          caption: L('Dashed: the price, which is also marginal revenue. Dark: marginal cost. At 8 (open circle) profit is at its lowest; at 34 (solid circle) it is at its highest. Illustrative numbers.', 'المتقطع: السعر، وهو أيضًا الإيراد الحدي. الداكن: التكلفة الحدية. عند 8 (الدائرة المفرغة) يكون الربح في أدناه، وعند 34 (الدائرة المصمتة) يكون في أعلاه. أرقام توضيحية.'),
        }),
        exercise('fbeh-q004'),
        takeaways([
          L('A price taker accepts the market price, P0, as given: it can sell all it wants at that price and nothing above it.', 'الآخذ للسعر يقبل سعر السوق P0 كما هو: يستطيع بيع كل ما يريد بهذا السعر، ولا شيء فوقه.'),
          L('Its revenue is a straight line, and its marginal revenue equals the price.', 'إيراده خط مستقيم، وإيراده الحدي يساوي السعر.'),
          L('Profit is the gap between total revenue and total cost, widest where the slopes are equal: MR = MC.', 'الربح هو الفجوة بين الإيراد الكلي والتكلفة الكلية، وتكون أوسع حيث يتساوى الميلان: MR = MC.'),
          L('Of the two crossings, choose the one on the rising part of marginal cost. The other is where profit is lowest.', 'من نقطتي التقاطع، اختر التي على الجزء الصاعد من التكلفة الحدية. أما الأخرى فحيث يكون الربح في أدناه.'),
        ]),
      ],
    }),
    section({
      id: 'profit-graph',
      lessons: ['profit-graph'],
      label: L('Lesson 2', 'الدرس 2'),
      nav: L('Profit on the graph', 'الربح على الرسم'),
      title: L('Seeing profit as a rectangle', 'رؤية الربح مستطيلًا'),
      standfirst: L('The same answer on the per-unit graph: revenue, cost and profit as rectangles, and what a profit or a loss there really means.', 'الإجابة نفسها على رسم الوحدة الواحدة: الإيراد والتكلفة والربح مستطيلات، وما يعنيه الربح أو الخسارة هناك حقًا.'),
      blocks: [
        objectives([
          L('Total revenue and total cost as rectangles on the per-unit graph', 'الإيراد الكلي والتكلفة الكلية مستطيلين على رسم الوحدة الواحدة'),
          L('Why total cost comes from average total cost, not marginal cost', 'لماذا تأتي التكلفة الكلية من متوسط التكلفة الكلية، لا من التكلفة الحدية'),
          L('Profit as the margin per unit times the number of units', 'الربح بوصفه الهامش لكل وحدة مضروبًا في عدد الوحدات'),
          L('What positive, zero and negative economic profit mean', 'ما يعنيه الربح الاقتصادي الموجب والصفري والسالب'),
        ]),
        html(L(
          `<h3>Back to the per-unit graph</h3><p>Lesson 1 worked with totals. Managers more often look at the per-unit curves from Unit 3: marginal cost and average total cost, with the price drawn as a flat line at P0. The answer is the same: produce the output where the price line meets the rising part of marginal cost. Call it q*. On our line, at $10 a case, q* is 54 cases an hour.</p>`,
          `<h3>العودة إلى رسم الوحدة الواحدة</h3><p>عمل الدرس الأول بالمجاميع. أما المديرون فينظرون في الغالب إلى منحنيات الوحدة الواحدة من الوحدة الثالثة: التكلفة الحدية ومتوسط التكلفة الكلية، مع رسم السعر خطًا مستويًا عند P0. والإجابة نفسها: أنتج الكمية التي يلتقي عندها خط السعر بالجزء الصاعد من التكلفة الحدية. لنسمها q*. وعلى خطنا، بسعر 10 دولارات للصندوق، تكون q* هي 54 صندوقًا في الساعة.</p>`,
        )),
        html(L(
          `<h3>Revenue as a rectangle</h3><p>Total revenue is the price times the output, P0 × q*. On the graph that is a rectangle: from the origin, as wide as q* and as tall as the price. On our line: 54 × $10 = $540 an hour.</p><h3>Cost as a rectangle</h3><p>Total cost is output times average total cost, q* × ATC. That is another rectangle, as wide as q* and as tall as average total cost at q*: 54 × $6.67 = $360. Why not add up the marginal costs of each unit instead? Because that sum gives only the variable cost. Fixed cost does not change with output, so it never shows up in marginal cost, and no amount of adding can bring it back. For total cost, use average total cost.</p>`,
          `<h3>الإيراد مستطيلًا</h3><p>الإيراد الكلي هو السعر مضروبًا في الناتج، P0 × q*. وعلى الرسم هو مستطيل: يبدأ من نقطة الأصل، عرضه q* وارتفاعه السعر. وعلى خطنا: 54 × 10 دولارات = 540 دولارًا في الساعة.</p><h3>التكلفة مستطيلًا</h3><p>التكلفة الكلية هي الناتج مضروبًا في متوسط التكلفة الكلية، q* × ATC. وهذا مستطيل آخر، عرضه q* وارتفاعه متوسط التكلفة الكلية عند q*: 54 × 6.67 دولار = 360 دولارًا. ولماذا لا نجمع التكاليف الحدية لكل وحدة بدلًا من ذلك؟ لأن هذا المجموع لا يعطي إلا التكلفة المتغيرة. التكلفة الثابتة لا تتغير مع الناتج، فلا تظهر أبدًا في التكلفة الحدية، ولا يعيدها أي جمع. وللتكلفة الكلية استخدم متوسط التكلفة الكلية.</p>`,
        )),
        exercise('fbeh-q005'),
        html(L(
          `<h3>Profit as a rectangle</h3><p>Subtract one rectangle from the other and what is left is profit: the area between the price and average total cost, as wide as q*. Put another way, profit is the margin on each unit, P − ATC, times the number of units. On our line: ($10 − $6.67) × 54 ≈ $180 an hour. That is the same $180 as the widest gap in Lesson 1, seen from another angle.</p>`,
          `<h3>الربح مستطيلًا</h3><p>اطرح أحد المستطيلين من الآخر فيكون الباقي هو الربح: المساحة بين السعر ومتوسط التكلفة الكلية، بعرض q*. وبعبارة أخرى، الربح هو الهامش على كل وحدة، P − ATC، مضروبًا في عدد الوحدات. وعلى خطنا: (10 − 6.67) × 54 ≈ 180 دولارًا في الساعة. وهي الـ 180 دولارًا نفسها التي كانت أوسع فجوة في الدرس الأول، منظورًا إليها من زاوية أخرى.</p>`,
        )),
        formula('π = q × (P − ATC)', L('Profit is the number of units times the margin on each: price minus average total cost.', 'الربح هو عدد الوحدات مضروبًا في الهامش على كل منها: السعر ناقص متوسط التكلفة الكلية.')),
        diagram({
          fig: L('Illustration', 'توضيح'),
          title: L('Profit at a price of 10', 'الربح بسعر 10'),
          src: '/diagrams/fe-profit.svg',
          alt: L(
            'A dashed price line at 10 meets the rising marginal cost curve at 54 cases. Average total cost there is 6.67. The shaded rectangle between 10 and 6.67, from 0 to 54 cases, is the profit.',
            'خط سعر متقطع عند 10 يلتقي منحنى التكلفة الحدية الصاعد عند 54 صندوقًا. ومتوسط التكلفة الكلية هناك 6.67. والمستطيل المظلل بين 10 و6.67، من 0 إلى 54 صندوقًا، هو الربح.',
          ),
          caption: L('Dashed: the price. Dark: marginal cost. Blue: average total cost. The shaded rectangle is (10 − 6.67) × 54 ≈ 180, the profit an hour. Illustrative numbers.', 'المتقطع: السعر. الداكن: التكلفة الحدية. الأزرق: متوسط التكلفة الكلية. والمستطيل المظلل هو (10 − 6.67) × 54 ≈ 180، أي الربح في الساعة. أرقام توضيحية.'),
        }),
        html(L(
          `<h3>When the rectangle shows a loss</h3><p>Nothing guarantees that the price sits above average total cost. If, at q*, average total cost is above the price, then P − ATC is negative. The rectangle now lies above the price line, and it measures a loss. Producing at P = MC is still the best the firm can do, but the best is now the smallest loss. Lesson 3 asks what the firm should do about it.</p>`,
          `<h3>حين يبيّن المستطيل خسارة</h3><p>لا شيء يضمن أن يكون السعر فوق متوسط التكلفة الكلية. فإذا كان متوسط التكلفة الكلية عند q* أعلى من السعر، كان P − ATC سالبًا. يقع المستطيل الآن فوق خط السعر، ويقيس خسارة. ويبقى الإنتاج عند P = MC أفضل ما تستطيعه المنشأة، لكن الأفضل الآن هو أصغر خسارة. ويسأل الدرس الثالث ماذا ينبغي أن تفعل المنشأة حيال ذلك.</p>`,
        )),
        table(
          [L('At q*', 'عند q*'), L('The rectangle shows', 'المستطيل يبيّن'), L('What it means', 'ماذا يعني')],
          [
            [L('P > ATC', 'P > ATC'), L('An economic profit', 'ربحًا اقتصاديًا'), L('Better than the best alternative', 'أفضل من أفضل بديل')],
            [L('P = ATC', 'P = ATC'), L('Zero profit', 'ربحًا صفريًا'), L('Exactly as good as the best alternative', 'جيد تمامًا بقدر أفضل بديل')],
            [L('P < ATC', 'P < ATC'), L('A loss', 'خسارة'), L('Worse than the best alternative', 'أسوأ من أفضل بديل')],
          ],
        ),
        exercise('fbeh-q006'),
        html(L(
          `<h3>What a positive profit really means</h3><p>Remember from Unit 3 that the costs in these curves include opportunity costs. So a positive economic profit means more than “the books show a profit”. It means the money, the people and the building are earning more here than in their best other use.</p><p>Zero economic profit is not failure: the owners earn exactly what they could earn elsewhere, and have no reason to leave. A negative profit means they would do better elsewhere, which raises the question of the next lesson.</p>`,
          `<h3>ما يعنيه الربح الموجب حقًا</h3><p>تذكر من الوحدة الثالثة أن التكاليف في هذه المنحنيات تشمل تكاليف الفرصة البديلة. فالربح الاقتصادي الموجب يعني أكثر من «الدفاتر تُظهر ربحًا». إنه يعني أن المال والناس والمبنى يكسبون هنا أكثر مما يكسبون في أفضل استخدام آخر لهم.</p><p>والربح الاقتصادي الصفري ليس فشلًا: يكسب المالكون بالضبط ما كانوا سيكسبونه في مكان آخر، ولا سبب لديهم للمغادرة. أما الربح السالب فيعني أنهم سيكونون أفضل حالًا في مكان آخر، وهذا يطرح سؤال الدرس التالي.</p>`,
        )),
        exercise('fbeh-q007'),
        takeaways([
          L('On the per-unit graph, total revenue is the rectangle P0 × q*, and total cost is q* × ATC.', 'على رسم الوحدة الواحدة، الإيراد الكلي هو المستطيل P0 × q*، والتكلفة الكلية q* × ATC.'),
          L('Adding up marginal costs gives only variable cost; fixed cost never appears in marginal cost.', 'جمع التكاليف الحدية لا يعطي إلا التكلفة المتغيرة، والتكلفة الثابتة لا تظهر أبدًا في التكلفة الحدية.'),
          L('Profit is q × (P − ATC): the margin per unit times the units. It matches the widest gap between the totals.', 'الربح هو q × (P − ATC): الهامش لكل وحدة مضروبًا في الوحدات. ويطابق أوسع فجوة بين المجموعين.'),
          L('Because costs include opportunity costs, zero economic profit is a normal return, and a negative one says the resources would earn more elsewhere.', 'لأن التكاليف تشمل تكاليف الفرصة البديلة، فالربح الاقتصادي الصفري عائد عادي، والسالب يقول إن الموارد ستكسب أكثر في مكان آخر.'),
        ]),
      ],
    }),
    section({
      id: 'shutdown',
      lessons: ['shutdown'],
      label: L('Lesson 3', 'الدرس 3'),
      nav: L('The shutdown decision', 'قرار الإغلاق'),
      title: L('Losing money: stay open or shut down?', 'الخسارة: تستمر أم تغلق؟'),
      standfirst: L('What a new fixed charge does to output and profit, the choices of a firm that is losing money, and the rule that tells it when to stop producing.', 'ماذا يفعل رسم ثابت جديد بالناتج والربح، وخيارات منشأة تخسر، والقاعدة التي تقول لها متى تتوقف عن الإنتاج.'),
      blocks: [
        objectives([
          L('Why a fixed charge changes profit but not output', 'لماذا يغير الرسم الثابت الربح ولا يغير الناتج'),
          L('What a firm losing money can and cannot do', 'ما تستطيعه منشأة خاسرة وما لا تستطيعه'),
          L('The shutdown rule: shut down if revenue is below variable cost, P < AVC', 'قاعدة الإغلاق: أغلق إذا كان الإيراد أقل من التكلفة المتغيرة، P < AVC'),
          L('The short run versus the long run: shutting down versus leaving', 'المدى القصير مقابل المدى الطويل: الإغلاق مقابل الخروج'),
        ]),
        html(L(
          `<h3>A new charge from the city</h3><p>Suppose the city where our jar-filling line stands adds a flat yearly charge on every business, whatever it sells. Spread over the hours of the year, say it comes to $300 an hour. This is a fixed cost, so Unit 3 tells us what moves: average fixed cost and average total cost rise; marginal cost does not.</p><p>The price is still $10, and marginal cost is unchanged, so the best output is unchanged too: 54 cases. But average total cost at 54 cases is now (360 + 300) ÷ 54 ≈ $12.22, above the price. The profit rectangle has turned into a loss: ($10 − $12.22) × 54 ≈ −$120 an hour.</p>`,
          `<h3>رسم جديد من المدينة</h3><p>افترض أن المدينة التي يقع فيها خط تعبئة البرطمانات فرضت رسمًا سنويًا ثابتًا على كل منشأة، مهما باعت. وإذا وُزع على ساعات السنة فلنقل إنه يبلغ 300 دولار في الساعة. هذه تكلفة ثابتة، فتخبرنا الوحدة الثالثة بما يتحرك: يرتفع متوسط التكلفة الثابتة ومتوسط التكلفة الكلية، ولا تتحرك التكلفة الحدية.</p><p>السعر لا يزال 10 دولارات، والتكلفة الحدية لم تتغير، فأفضل ناتج لم يتغير أيضًا: 54 صندوقًا. لكن متوسط التكلفة الكلية عند 54 صندوقًا صار (360 + 300) ÷ 54 ≈ 12.22 دولار، أعلى من السعر. وتحول مستطيل الربح إلى خسارة: (10 − 12.22) × 54 ≈ −120 دولارًا في الساعة.</p>`,
        )),
        diagram({
          fig: L('Illustration', 'توضيح'),
          title: L('A fixed charge turns profit into a loss', 'رسم ثابت يحول الربح إلى خسارة'),
          src: '/diagrams/fe-loss.svg',
          alt: L(
            'A dashed price line at 10 meets marginal cost at 54 cases. Average total cost, raised by the charge, is 12.22 at 54 cases, above the price. A shaded rectangle between 10 and 12.22, from 0 to 54 cases, is the loss.',
            'خط سعر متقطع عند 10 يلتقي التكلفة الحدية عند 54 صندوقًا. ومتوسط التكلفة الكلية، بعد أن رفعه الرسم، 12.22 عند 54 صندوقًا، أي فوق السعر. ومستطيل مظلل بين 10 و12.22، من 0 إلى 54 صندوقًا، هو الخسارة.',
          ),
          caption: L('Dashed: the price, 10. Dark: marginal cost, unmoved, so output stays at 54. Blue: average total cost, now 12.22 at 54. The shaded rectangle is the loss: about 120 an hour. Illustrative numbers.', 'المتقطع: السعر 10. الداكن: التكلفة الحدية، لم تتحرك، فيبقى الناتج 54. الأزرق: متوسط التكلفة الكلية، صار 12.22 عند 54. والمستطيل المظلل هو الخسارة: نحو 120 في الساعة. أرقام توضيحية.'),
        }),
        exercise('fbeh-q008'),
        html(L(
          `<h3>What can a losing firm do?</h3><p>Less than you might think. It cannot raise its price: it is a price taker, and buyers would go elsewhere. It cannot simply cut costs: if it knew a cheaper way to make each case, it would already be using it. And in the short run it cannot leave: it has a lease, a building, machines bought or rented for years.</p><p>In the <strong>long run</strong>, the answer is plain: if losses are expected to last, the firm leaves the industry. In the <strong>short run</strong> it has just two choices. Produce at the output where P = MC and take the loss, or <strong>shut down</strong>: produce nothing for now, and still pay the fixed cost.</p>`,
          `<h3>ماذا تستطيع منشأة خاسرة أن تفعل؟</h3><p>أقل مما تظن. لا تستطيع رفع سعرها: إنها آخذة للسعر، وسيذهب المشترون إلى غيرها. ولا تستطيع ببساطة خفض تكاليفها: لو عرفت طريقة أرخص لصنع كل صندوق لكانت تستخدمها أصلًا. وفي المدى القصير لا تستطيع المغادرة: لديها عقد إيجار ومبنى وآلات اشترتها أو استأجرتها لسنوات.</p><p>في <strong>المدى الطويل</strong> الجواب واضح: إذا كان يُتوقع أن تستمر الخسائر تخرج المنشأة من الصناعة. أما في <strong>المدى القصير</strong> فلديها خياران فقط. أن تنتج عند الناتج الذي يحقق P = MC وتتحمل الخسارة، أو أن <strong>تغلق</strong>: لا تنتج شيئًا الآن، وتبقى تدفع التكلفة الثابتة.</p>`,
        )),
        html(L(
          `<h3>The shutdown rule</h3><p>Compare the two choices. Shut down, and the loss is the whole fixed cost. Keep producing, and the loss is the fixed cost minus whatever revenue is left after paying the variable costs. So producing is better whenever revenue covers the variable cost, and the leftover chips away at the fixed cost.</p><p>Say a month of running costs $40,000 in wages and materials, and the output sells for $45,000. That leaves $5,000 toward the fixed cost: keep going. If the output would sell for only $30,000, every month of running adds $10,000 to the loss: shut down. The fixed cost, say $1 million, is like a 900-pound gorilla in the room. It is huge, but it is owed either way, so it should not sway the choice.</p>`,
          `<h3>قاعدة الإغلاق</h3><p>قارن الخيارين. إذا أغلقت فالخسارة هي التكلفة الثابتة كلها. وإذا واصلت الإنتاج فالخسارة هي التكلفة الثابتة ناقص ما يتبقى من الإيراد بعد دفع التكاليف المتغيرة. إذن الإنتاج أفضل كلما غطى الإيراد التكلفة المتغيرة، وما يتبقى يقتطع من التكلفة الثابتة.</p><p>لنقل إن تشغيل شهر يكلف 40,000 دولار من الأجور والمواد، وإن الناتج يُباع بـ 45,000 دولار. يبقى 5,000 دولار لسداد جزء من التكلفة الثابتة: استمر. أما إذا كان الناتج لن يُباع إلا بـ 30,000 دولار، فكل شهر تشغيل يضيف 10,000 دولار إلى الخسارة: أغلق. والتكلفة الثابتة، لنقل مليون دولار، أشبه بغوريلا تزن 900 رطل في الغرفة. إنها ضخمة، لكنها مستحقة في الحالتين، فلا ينبغي أن تؤثر في القرار.</p>`,
        )),
        formula('TR < VC  ⇔  P < AVC', L('Shut down when revenue would not cover variable cost. Divide both sides by the output and the rule reads: shut down when the price is below average variable cost.', 'أغلق حين لا يغطي الإيراد التكلفة المتغيرة. اقسم الطرفين على الناتج فتصبح القاعدة: أغلق حين يكون السعر أقل من متوسط التكلفة المتغيرة.')),
        exercise('fbeh-q009'),
        html(L(
          `<h3>Reading the rule off the graph</h3><p>So two prices matter on the cost graph. The lowest point of average total cost, $6.50 on our line, is the <strong>break-even price</strong>: above it the firm makes an economic profit. The lowest point of average variable cost, $3.43, is the <strong>shutdown price</strong>: below it the firm should stop producing for now.</p><p>Between the two, the firm loses money but keeps producing. At $5 a case, for example, it fills 40 cases: revenue $200, wages $144, so $56 goes toward the $120 fixed cost. The loss is $64, against $120 if it shut down.</p>`,
          `<h3>قراءة القاعدة من الرسم</h3><p>إذن يهم سعران على رسم التكلفة. أدنى نقطة لمتوسط التكلفة الكلية، 6.50 دولار على خطنا، هي <strong>سعر التعادل</strong>: فوقه تحقق المنشأة ربحًا اقتصاديًا. وأدنى نقطة لمتوسط التكلفة المتغيرة، 3.43 دولار، هي <strong>سعر الإغلاق</strong>: تحته ينبغي أن تتوقف المنشأة عن الإنتاج مؤقتًا.</p><p>وبين السعرين تخسر المنشأة لكنها تواصل الإنتاج. فبسعر 5 دولارات للصندوق مثلًا تملأ 40 صندوقًا: إيراد 200 دولار وأجور 144، فيذهب 56 دولارًا لسداد جزء من التكلفة الثابتة البالغة 120. والخسارة 64 دولارًا، مقابل 120 لو أغلقت.</p>`,
        )),
        table(
          [L('Price', 'السعر'), L('Compared with costs', 'مقارنة بالتكاليف'), L('What the line does', 'ما يفعله الخط')],
          [
            [L('Above $6.50', 'فوق 6.50 دولار'), L('Above average total cost', 'فوق متوسط التكلفة الكلية'), L('Produces where P = MC and makes a profit', 'ينتج حيث P = MC ويحقق ربحًا')],
            [L('$3.43 to $6.50', 'من 3.43 إلى 6.50 دولار'), L('Covers average variable cost only', 'يغطي متوسط التكلفة المتغيرة فقط'), L('Produces where P = MC; loses less than the fixed cost', 'ينتج حيث P = MC، ويخسر أقل من التكلفة الثابتة')],
            [L('Below $3.43', 'تحت 3.43 دولار'), L('Below average variable cost', 'تحت متوسط التكلفة المتغيرة'), L('Shuts down for now; loses the fixed cost', 'يغلق مؤقتًا، ويخسر التكلفة الثابتة')],
          ],
        ),
        diagram({
          fig: L('Illustration', 'توضيح'),
          title: L('The break-even and shutdown prices', 'سعر التعادل وسعر الإغلاق'),
          src: '/diagrams/fe-shutdown.svg',
          alt: L(
            'Marginal cost, average variable cost and average total cost. Open circles mark the lowest average total cost, 6.50, and the lowest average variable cost, 3.43. Dashed price lines at 10 and 5 meet marginal cost at 54 and 40 cases.',
            'التكلفة الحدية ومتوسط التكلفة المتغيرة ومتوسط التكلفة الكلية. دائرتان مفرغتان تحددان أدنى متوسط للتكلفة الكلية، 6.50، وأدنى متوسط للتكلفة المتغيرة، 3.43. وخطا سعر متقطعان عند 10 و5 يلتقيان التكلفة الحدية عند 54 و40 صندوقًا.',
          ),
          caption: L('Open circles: the break-even price, 6.50, and the shutdown price, 3.43. At 10 the line makes 54 cases at a profit; at 5 it makes 40 at a loss smaller than its fixed cost. Illustrative numbers.', 'الدائرتان المفرغتان: سعر التعادل 6.50 وسعر الإغلاق 3.43. عند 10 يصنع الخط 54 صندوقًا بربح، وعند 5 يصنع 40 بخسارة أصغر من تكلفته الثابتة. أرقام توضيحية.'),
        }),
        box('mistake', L('“We are losing money, so close today”', '«نحن نخسر، فلنغلق اليوم»'), L(
          `<p>A loss alone is not a reason to stop producing in the short run. The fixed cost is owed whether the doors are open or not. The only question is whether running covers its own variable costs. If it does, every case sold makes the loss smaller. Leaving for good is a long-run decision, taken when losses are expected to last.</p>`,
          `<p>الخسارة وحدها ليست سببًا للتوقف عن الإنتاج في المدى القصير. فالتكلفة الثابتة مستحقة سواء كانت الأبواب مفتوحة أم لا. والسؤال الوحيد هو هل يغطي التشغيل تكاليفه المتغيرة. فإذا غطاها جعل كل صندوق يُباع الخسارة أصغر. أما الخروج نهائيًا فقرار في المدى الطويل، يُتخذ حين يُتوقع أن تستمر الخسائر.</p>`,
        )),
        exercise('fbeh-q010'),
        takeaways([
          L('A fixed charge raises average total cost and can turn profit into a loss, but it does not change the best output.', 'الرسم الثابت يرفع متوسط التكلفة الكلية وقد يحول الربح إلى خسارة، لكنه لا يغير أفضل ناتج.'),
          L('A losing price taker cannot raise its price, has already cut what costs it can, and cannot leave in the short run.', 'الآخذ للسعر الخاسر لا يستطيع رفع سعره، وقد خفض ما يستطيع من تكاليف، ولا يستطيع المغادرة في المدى القصير.'),
          L('In the short run, shut down only if revenue would not cover variable cost: P < AVC. The fixed cost does not enter the choice.', 'في المدى القصير، أغلق فقط إذا كان الإيراد لن يغطي التكلفة المتغيرة: P < AVC. والتكلفة الثابتة لا تدخل في القرار.'),
          L('Above the lowest ATC the firm profits; between the lowest AVC and ATC it produces at a loss; below the lowest AVC it shuts down. In the long run, lasting losses mean exit.', 'فوق أدنى ATC تربح المنشأة، وبين أدنى AVC وأدنى ATC تنتج بخسارة، وتحت أدنى AVC تغلق. وفي المدى الطويل تعني الخسائر المستمرة الخروج.'),
        ]),
      ],
    }),
  ],
  questions,
}
