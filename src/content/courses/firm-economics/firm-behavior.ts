// Original course content for Firm Level Economics, Unit 4: firm behavior. The stories come from public sources named
// in the text. Wadi Farm (fictional) keeps Unit 3's numbers: 12, 28, 40, 48, 54, 58, 61 crates with 1 to 7 workers,
// fixed cost $120 a day, wage $48, so marginal cost per crate 4, 3, 4, 6, 8, 12, 16.
import type { Module } from '../../types'
import { L, box, cover, diagram, exercise, formula, html, mcq, objectives, section, table, takeaways } from '../../helpers'

const W = 'firm-behavior'
const P = 'fbeh'

const questions = [
  mcq(P, W, 1, 'mr-price',
    L('Wadi Farm sells at the market price of $10 a crate. What is the marginal revenue of its 55th crate?', 'تبيع مزرعة الوادي بسعر السوق، 10 دولارات للصندوق. ما الإيراد الحدي للصندوق رقم 55؟'),
    [L('$10, the market price', '10 دولارات، سعر السوق'), L('Less than $10, because selling more lowers the price', 'أقل من 10 دولارات، لأن بيع المزيد يخفض السعر'), L('$540 ÷ 54, the revenue per crate so far', '540 ÷ 54، أي الإيراد لكل صندوق حتى الآن')], 0,
    L('A price taker can sell as many crates as it likes at the market price without moving it, so every extra crate brings in exactly that price: marginal revenue = price = $10.', 'الآخذ للسعر يستطيع أن يبيع ما يشاء من الصناديق بسعر السوق دون أن يحركه، فكل صندوق إضافي يجلب ذلك السعر بالضبط: الإيراد الحدي = السعر = 10 دولارات.')),
  mcq(P, W, 2, 'best-output',
    L('The market price rises to $14 a crate. How many crates should Wadi Farm produce?', 'ارتفع سعر السوق إلى 14 دولارًا للصندوق. كم صندوقًا يجب أن تنتج مزرعة الوادي؟'),
    [L('58', '58'), L('54', '54'), L('61', '61')], 0,
    L('Keep going while marginal cost is at most the price. The step from 54 to 58 crates costs $12 a crate, below $14, so take it; the step to 61 costs $16 a crate, above $14, so stop at 58.', 'استمر ما دامت التكلفة الحدية لا تتجاوز السعر. الخطوة من 54 إلى 58 صندوقًا تكلف 12 دولارًا للصندوق، أقل من 14، فاتخذها، والخطوة إلى 61 تكلف 16 دولارًا للصندوق، أعلى من 14، فتوقف عند 58.')),
  mcq(P, W, 3, 'per-unit-trap',
    L('At $10 a crate a manager says: “Our profit per crate is highest at 48 crates, so let’s stop there.” Why is that wrong?', 'عند سعر 10 دولارات للصندوق يقول مدير: «ربحنا لكل صندوق أعلى ما يكون عند 48 صندوقًا، فلنتوقف هناك». لماذا هذا خطأ؟'),
    [L('Crates 49 to 54 cost $8 each and sell for $10, so they add $12 to total profit', 'لأن الصناديق من 49 إلى 54 تكلف 8 دولارات لكل منها وتُباع بـ 10، فتضيف 12 دولارًا إلى الربح الكلي'), L('It isn’t wrong: profit per crate is what matters', 'ليس خطأ: الربح لكل صندوق هو ما يهم'), L('At 48 crates the farm makes a loss', 'لأن المزرعة تخسر عند 48 صندوقًا')], 0,
    L('The owner banks total profit, not profit per crate. At 48 crates it is $168; at 54 it is $180. Each extra crate lowers the average margin a little but still adds $2 to the total.', 'المالك يجني الربح الكلي، لا الربح لكل صندوق. عند 48 صندوقًا يبلغ 168 دولارًا، وعند 54 يبلغ 180. كل صندوق إضافي يخفض متوسط الهامش قليلًا لكنه يضيف دولارين إلى المجموع.')),
  mcq(P, W, 4, 'profit-area',
    L('At $14 Wadi Farm makes 58 crates, where its average total cost is $7.03. What is its profit, read as an area?', 'عند 14 دولارًا تنتج مزرعة الوادي 58 صندوقًا، حيث متوسط تكلفتها الكلية 7.03 دولار. كم ربحها، مقروءًا كمساحة؟'),
    [L('About $404: (14 − 7.03) × 58', 'نحو 404 دولارات: (14 − 7.03) × 58'), L('About $812: 14 × 58', 'نحو 812 دولارًا: 14 × 58'), L('About $408: 7.03 × 58', 'نحو 408 دولارات: 7.03 × 58')], 0,
    L('Profit is the rectangle between the price line and average total cost, as wide as the output: (14 − 7.03) × 58 ≈ $404. Check: revenue 812 − total cost 408 = 404. The $812 is revenue and the $408 is total cost.', 'الربح هو المستطيل بين خط السعر ومتوسط التكلفة الكلية، وعرضه بقدر الإنتاج: (14 − 7.03) × 58 ≈ 404 دولارات. وللتحقق: الإيراد 812 − التكلفة الكلية 408 = 404. أما 812 فهو الإيراد، و408 التكلفة الكلية.')),
  mcq(P, W, 5, 'loss-area',
    L('At its best output, the price line lies below the firm’s average total cost curve. What does that mean?', 'عند أفضل إنتاج، يقع خط السعر تحت منحنى متوسط التكلفة الكلية للمنشأة. ماذا يعني ذلك؟'),
    [L('A loss of (average total cost − price) × quantity', 'خسارة قدرها (متوسط التكلفة الكلية − السعر) × الكمية'), L('A profit, because it is still selling', 'ربح، لأنها لا تزال تبيع'), L('It must have chosen the wrong output', 'لا بد أنها اختارت إنتاجًا خاطئًا')], 0,
    L('Each crate sells for less than it costs on average, so the rectangle between the two lines is a loss. It can still be the best output: every other output would lose more.', 'كل صندوق يُباع بأقل من تكلفته في المتوسط، فالمستطيل بين الخطين خسارة. ومع ذلك قد يكون هذا أفضل إنتاج: فكل إنتاج آخر يخسر أكثر.')),
  mcq(P, W, 6, 'break-even',
    L('What is Wadi Farm’s break-even price?', 'ما سعر التعادل لمزرعة الوادي؟'),
    [L('$6.50, its lowest average total cost', '6.50 دولار، أدنى متوسط لتكلفتها الكلية'), L('$3.43, its lowest average variable cost', '3.43 دولار، أدنى متوسط لتكلفتها المتغيرة'), L('$10, the price it gets today', '10 دولارات، السعر الذي تحصل عليه اليوم')], 0,
    L('At $6.50 the price line just touches the bottom of the average total cost curve at 48 crates: revenue equals total cost and economic profit is zero. Any lower price means a loss.', 'عند 6.50 دولار يلامس خط السعر قاع منحنى متوسط التكلفة الكلية عند 48 صندوقًا: الإيراد يساوي التكلفة الكلية والربح الاقتصادي صفر. وأي سعر أقل يعني خسارة.')),
  mcq(P, W, 7, 'fixed-change',
    L('Wadi Farm’s lease rises by $60 a day. At a price of $10, what changes?', 'ارتفع إيجار مزرعة الوادي 60 دولارًا في اليوم. عند سعر 10 دولارات، ما الذي يتغير؟'),
    [L('Still 54 crates; profit falls by $60, to $120', 'تبقى 54 صندوقًا، وينخفض الربح 60 دولارًا إلى 120'), L('Fewer crates, to save on costs', 'صناديق أقل، لتوفير التكاليف'), L('More crates, to spread the higher rent', 'صناديق أكثر، لتوزيع الإيجار الأعلى')], 0,
    L('A fixed cost does not change marginal cost, so the step that pays and the step that doesn’t stay where they were: 54 crates is still best. The whole $60 comes out of profit.', 'التكلفة الثابتة لا تغير التكلفة الحدية، فتبقى الخطوة المجدية وغير المجدية في مكانهما: 54 صندوقًا لا تزال الأفضل. والـ 60 دولارًا كلها تُقتطع من الربح.')),
  mcq(P, W, 8, 'variable-change',
    L('The market starts charging a fee of $3 on every crate sold. At a price of $10, what is Wadi Farm’s best output?', 'بدأت السوق تفرض رسمًا قدره 3 دولارات على كل صندوق يُباع. عند سعر 10 دولارات، ما أفضل إنتاج لمزرعة الوادي؟'),
    [L('48 crates', '48 صندوقًا'), L('Still 54 crates', 'لا تزال 54 صندوقًا'), L('58 crates', '58 صندوقًا')], 0,
    L('A cost on every crate raises marginal cost by $3 at every step. The step from 48 to 54 now costs $8 + $3 = $11 a crate, more than the $10 price, so the farm stops at 48.', 'التكلفة على كل صندوق ترفع التكلفة الحدية 3 دولارات عند كل خطوة. فالخطوة من 48 إلى 54 تكلف الآن 8 + 3 = 11 دولارًا للصندوق، أكثر من سعر 10، فتتوقف المزرعة عند 48.')),
  mcq(P, W, 9, 'shutdown',
    L('The tomato price falls to $3 a crate for a few weeks; it is expected to recover. What should Wadi Farm do this week?', 'انخفض سعر الطماطم إلى 3 دولارات للصندوق لبضعة أسابيع، ويُتوقع أن يتعافى. ماذا يجب أن تفعل مزرعة الوادي هذا الأسبوع؟'),
    [L('Stop picking for sale, but keep the lease: $3 is below its lowest average variable cost', 'تتوقف عن القطف للبيع لكن تحتفظ بالإيجار: 3 دولارات أقل من أدنى متوسط لتكلفتها المتغيرة'), L('Keep producing 40 crates to cover part of the rent', 'تستمر في إنتاج 40 صندوقًا لتغطية جزء من الإيجار'), L('End the lease and leave farming for good', 'تنهي الإيجار وتترك الزراعة نهائيًا')], 0,
    L('At $3 no output earns enough to cover even the wages: the best it could do is lose $132 a day, more than the $120 it loses by not picking. So it shuts down for now. Leaving for good is a long-run choice, and the price is expected to recover.', 'عند 3 دولارات لا يجلب أي إنتاج ما يكفي لتغطية الأجور حتى: أفضل ما تستطيعه خسارة 132 دولارًا يوميًا، أكثر من الـ 120 التي تخسرها إن لم تقطف. فتغلق مؤقتًا. أما الخروج النهائي فاختيار للمدى الطويل، والسعر يُتوقع أن يتعافى.')),
  mcq(P, W, 10, 'supply-curve',
    L('Which part of Wadi Farm’s cost curves is its short-run supply curve?', 'أي جزء من منحنيات تكلفة مزرعة الوادي هو منحنى عرضها على المدى القصير؟'),
    [L('The marginal cost curve above the lowest average variable cost', 'منحنى التكلفة الحدية فوق أدنى متوسط للتكلفة المتغيرة'), L('The whole average total cost curve', 'منحنى متوسط التكلفة الكلية كله'), L('The marginal cost curve above the lowest average total cost only', 'منحنى التكلفة الحدية فوق أدنى متوسط للتكلفة الكلية فقط')], 0,
    L('At each price the farm produces where price meets marginal cost, as long as the price is at least $3.43, the lowest average variable cost. Below that it produces nothing. Between $3.43 and $6.50 it still supplies, at a loss smaller than closing.', 'عند كل سعر تنتج المزرعة حيث يلتقي السعر بالتكلفة الحدية، ما دام السعر لا يقل عن 3.43 دولار، أي أدنى متوسط للتكلفة المتغيرة. وتحته لا تنتج شيئًا. وبين 3.43 و6.50 لا تزال تعرض، بخسارة أقل من خسارة الإغلاق.')),
]

export const firmBehavior: Module = {
  id: W,
  courseId: 'firm-economics',
  order: 4,
  cover: cover(L('Unit 4', 'الوحدة 4'), L('How much should a firm produce, and when should it stop?', 'كم يجب أن تنتج المنشأة، ومتى تتوقف؟'), L('≈ 50 min', '≈ 50 دقيقة')),
  sections: [
    section({
      id: 'profit-max',
      lessons: ['profit-max'],
      label: L('Lesson 1', 'الدرس 1'),
      nav: L('Maximizing profit', 'تعظيم الربح'),
      title: L('The output that maximizes profit', 'الإنتاج الذي يعظّم الربح'),
      standfirst: L('Inside an olive mill when the price doubles, the firm’s optimization problem, and the rule that solves it.', 'داخل معصرة زيتون حين يتضاعف السعر، ومسألة التعظيم لدى المنشأة، والقاعدة التي تحلها.'),
      blocks: [
        objectives([
          L('Profit, revenue and the firm’s optimization problem', 'الربح والإيراد ومسألة التعظيم لدى المنشأة'),
          L('Why a price taker’s marginal revenue equals the price', 'لماذا يساوي الإيراد الحدي للآخذ للسعر السعرَ نفسه'),
          L('The profit-maximizing rule: produce where price equals marginal cost', 'قاعدة تعظيم الربح: أنتج حيث يتساوى السعر والتكلفة الحدية'),
          L('Two tempting mistakes: chasing revenue, chasing profit per unit', 'خطآن مغريان: ملاحقة الإيراد، وملاحقة الربح لكل وحدة'),
        ]),
        html(L(
          `<h3>The story: inside the mill</h3><p>In Unit 1 we watched the price of olive oil more than double after Spain’s droughts, from the outside. Now step inside one mill, in Tunisia or in Andalusia. For that mill, the price was not a choice. It came from the world market, from Spain’s weather and from millions of shoppers, and no single mill could move it. Tunisia, one of the largest exporters, earned record revenue from olive oil in the 2023/24 season.</p><p>What each mill could choose was how much to produce at that price: whether to buy olives from groves further away, run the presses through the night, hire more hands for the harvest. Those choices, made by thousands of mills and farms, are what turned a higher price into more oil. This lesson shows how a single firm makes them.</p>`,
          `<h3>القصة: داخل المعصرة</h3><p>في الوحدة 1 رأينا سعر زيت الزيتون يتضاعف أكثر من مرتين بعد جفاف إسبانيا، من الخارج. والآن ادخل معصرة واحدة، في تونس أو في الأندلس. بالنسبة لتلك المعصرة لم يكن السعر اختيارًا. لقد جاء من السوق العالمية، من طقس إسبانيا ومن ملايين المتسوقين، ولم تكن أي معصرة وحدها تستطيع أن تحركه. وقد حققت تونس، وهي من أكبر المصدرين، إيرادات قياسية من زيت الزيتون في موسم 2023/2024.</p><p>ما كانت كل معصرة تستطيع أن تختاره هو كم تنتج بذلك السعر: هل تشتري الزيتون من بساتين أبعد، وهل تشغّل المعاصر طوال الليل، وهل توظف أيديًا أكثر للحصاد. وهذه الاختيارات، التي اتخذتها آلاف المعاصر والمزارع، هي ما حوّل السعر الأعلى إلى زيت أكثر. وهذا الدرس يبين كيف تتخذها منشأة واحدة.</p>`,
        )),
        html(L(
          `<h3>The optimization problem</h3><p>A firm’s <strong>profit</strong> is its total revenue minus its total cost. The firm’s problem is to find the output that makes that difference as large as possible.</p>`,
          `<h3>مسألة التعظيم</h3><p><strong>ربح</strong> المنشأة هو إيرادها الكلي ناقص تكلفتها الكلية. ومسألة المنشأة هي أن تجد الإنتاج الذي يجعل هذا الفرق أكبر ما يمكن.</p>`,
        )),
        formula('π = TR − TC', L('π is profit, TR total revenue (price × quantity) and TC total cost.', 'حيث π الربح، وTR الإيراد الكلي (السعر × الكمية)، وTC التكلفة الكلية.')),
        html(L(
          `<p>For a price taker, revenue is simple. Every crate sells at the market price, and selling more does not push that price down. So each extra crate adds exactly the price to revenue: a price taker’s <strong>marginal revenue</strong> equals the price.</p><p>Now the behavior rule of Unit 3 applies directly: produce one more crate as long as its marginal revenue is at least its marginal cost. For a price taker, that means: <strong>keep going while price ≥ marginal cost, and stop where price = marginal cost</strong>.</p>`,
          `<p>وبالنسبة للآخذ للسعر، الإيراد بسيط. كل صندوق يُباع بسعر السوق، وبيع المزيد لا يدفع ذلك السعر إلى الأسفل. فكل صندوق إضافي يضيف إلى الإيراد السعرَ بالضبط: <strong>الإيراد الحدي</strong> للآخذ للسعر يساوي السعر.</p><p>والآن تنطبق قاعدة السلوك من الوحدة 3 مباشرة: أنتج صندوقًا إضافيًا ما دام إيراده الحدي لا يقل عن تكلفته الحدية. وبالنسبة للآخذ للسعر يعني ذلك: <strong>استمر ما دام السعر ≥ التكلفة الحدية، وتوقف حيث السعر = التكلفة الحدية</strong>.</p>`,
        )),
        formula('MR = P = MC', L('For a price taker marginal revenue (MR) is the price (P); the best output is where the price meets a rising marginal cost (MC).', 'للآخذ للسعر يساوي الإيراد الحدي (MR) السعرَ (P)، وأفضل إنتاج حيث يلتقي السعر بتكلفة حدية (MC) صاعدة.')),
        exercise('fbeh-q001'),
        html(L(
          `<h3>Wadi Farm at $10 a crate</h3><p>Say the day’s price at the central market is $10 a crate. Here are Wadi Farm’s revenue, cost and profit at every output it can choose, with the marginal cost of each step from Unit 3:</p>`,
          `<h3>مزرعة الوادي بسعر 10 دولارات للصندوق</h3><p>لنفترض أن سعر اليوم في السوق المركزي 10 دولارات للصندوق. هذا إيراد مزرعة الوادي وتكلفتها وربحها عند كل إنتاج تستطيع اختياره، مع التكلفة الحدية لكل خطوة من الوحدة 3:</p>`,
        )),
        table(
          [L('Crates a day', 'الصناديق يوميًا'), L('Revenue ($)', 'الإيراد (دولار)'), L('Total cost ($)', 'التكلفة الكلية (دولار)'), L('Profit ($)', 'الربح (دولار)'), L('Marginal cost of the step ($)', 'التكلفة الحدية للخطوة (دولار)')],
          [
            [L('0', '0'), L('0', '0'), L('120', '120'), L('−120', '−120'), L('–', '–')],
            [L('12', '12'), L('120', '120'), L('168', '168'), L('−48', '−48'), L('4', '4')],
            [L('28', '28'), L('280', '280'), L('216', '216'), L('64', '64'), L('3', '3')],
            [L('40', '40'), L('400', '400'), L('264', '264'), L('136', '136'), L('4', '4')],
            [L('48', '48'), L('480', '480'), L('312', '312'), L('168', '168'), L('6', '6')],
            [L('54', '54'), L('540', '540'), L('360', '360'), L('180', '180'), L('8', '8')],
            [L('58', '58'), L('580', '580'), L('408', '408'), L('172', '172'), L('12', '12')],
            [L('61', '61'), L('610', '610'), L('456', '456'), L('154', '154'), L('16', '16')],
          ],
        ),
        html(L(
          `<p>Two ways to read the table give the same answer. Look down the profit column: the largest is $180, at 54 crates. Or follow the behavior rule: every step up to 54 crates costs $8 a crate or less and sells for $10, so take it; the step to 58 costs $12 a crate, more than $10, so stop. Profit is highest exactly where marginal cost passes the price.</p><p>One detail: marginal cost can equal the price twice, once on its way down and once on its way up. On the way down, producing more still adds profit, so the rule always means the point where marginal cost is <strong>rising</strong>.</p>`,
          `<p>قراءتان للجدول تعطيان الجواب نفسه. انظر إلى عمود الربح: أكبره 180 دولارًا عند 54 صندوقًا. أو اتبع قاعدة السلوك: كل خطوة حتى 54 صندوقًا تكلف 8 دولارات للصندوق أو أقل وتُباع بـ 10، فاتخذها، والخطوة إلى 58 تكلف 12 دولارًا للصندوق، أكثر من 10، فتوقف. الربح أعلى ما يكون بالضبط حيث تتجاوز التكلفة الحدية السعر.</p><p>وتفصيل صغير: قد تساوي التكلفة الحدية السعر مرتين، مرة وهي تنخفض ومرة وهي تصعد. وحين تنخفض يظل الإنتاج الإضافي يضيف ربحًا، فالقاعدة تعني دائمًا النقطة التي تكون فيها التكلفة الحدية <strong>صاعدة</strong>.</p>`,
        )),
        exercise('fbeh-q002'),
        html(L(
          `<h3>Two tempting mistakes</h3><ul><li><strong>Chasing revenue.</strong> Revenue is highest at the most crates, 61. But the last 7 crates cost $12 and $16 each to pick and sell for $10, so profit falls from $180 to $154. More sales are not more profit.</li><li><strong>Chasing profit per crate.</strong> The margin per crate, price minus average total cost, is largest at 48 crates: $10 − $6.50 = $3.50, for $168 in all. At 54 crates it is only $3.33, yet total profit is $180. Each of the 6 extra crates costs $8 and sells for $10, so it lowers the average margin and still adds to the total. Owners bank total profit, not averages.</li></ul>`,
          `<h3>خطآن مغريان</h3><ul><li><strong>ملاحقة الإيراد.</strong> الإيراد أعلى ما يكون عند أكبر عدد من الصناديق، 61. لكن قطف الصناديق السبعة الأخيرة يكلف 12 و16 دولارًا لكل منها وتُباع بـ 10، فينخفض الربح من 180 إلى 154 دولارًا. المبيعات الأكثر ليست ربحًا أكثر.</li><li><strong>ملاحقة الربح لكل صندوق.</strong> الهامش لكل صندوق، أي السعر ناقص متوسط التكلفة الكلية، أكبر ما يكون عند 48 صندوقًا: 10 − 6.50 = 3.50 دولار، أي 168 دولارًا في المجموع. وعند 54 صندوقًا لا يتجاوز 3.33، ومع ذلك يبلغ الربح الكلي 180. كل صندوق من الصناديق الستة الإضافية يكلف 8 دولارات ويُباع بـ 10، فيخفض متوسط الهامش ومع ذلك يضيف إلى المجموع. المالكون يجنون الربح الكلي، لا المتوسطات.</li></ul>`,
        )),
        exercise('fbeh-q003'),
        takeaways([
          L('Profit = total revenue − total cost; the firm looks for the output that makes it largest.', 'الربح = الإيراد الكلي − التكلفة الكلية، والمنشأة تبحث عن الإنتاج الذي يجعله أكبر ما يمكن.'),
          L('For a price taker, marginal revenue equals the market price.', 'للآخذ للسعر يساوي الإيراد الحدي سعرَ السوق.'),
          L('Produce while price ≥ marginal cost; stop where price meets rising marginal cost.', 'أنتج ما دام السعر ≥ التكلفة الحدية، وتوقف حيث يلتقي السعر بالتكلفة الحدية الصاعدة.'),
          L('Neither the most revenue nor the highest profit per unit is the most profit.', 'لا أكبر إيراد ولا أعلى ربح لكل وحدة هو أكبر ربح.'),
        ]),
      ],
    }),
    section({
      id: 'profit-graph',
      lessons: ['profit-graph'],
      label: L('Lesson 2', 'الدرس 2'),
      nav: L('Profit and loss on a graph', 'الربح والخسارة على الرسم'),
      title: L('Reading profit on a graph', 'قراءة الربح على الرسم'),
      standfirst: L('Four steps to find the best output and the profit on a cost graph, how to show any point asked for, and what a loss looks like.', 'أربع خطوات لإيجاد أفضل إنتاج والربح على رسم التكاليف، وكيف تبين أي نقطة مطلوبة، وكيف تبدو الخسارة.'),
      blocks: [
        objectives([
          L('How to find the best output on a graph', 'كيف تجد أفضل إنتاج على الرسم'),
          L('How to read revenue, cost and profit as areas', 'كيف تقرأ الإيراد والتكلفة والربح كمساحات'),
          L('What a loss looks like, and the break-even price', 'كيف تبدو الخسارة، وما سعر التعادل'),
          L('Showing any point a question asks for', 'كيف تبين أي نقطة يطلبها السؤال'),
        ]),
        html(L(
          `<h3>Why a graph</h3><p>A table gives exact numbers for the outputs it lists. A graph shows every output at once, and lets you see at a glance whether a firm is making money, how much, and what would happen if the price moved. Economists, analysts and exam questions all use the same picture: the firm’s marginal cost and average total cost curves, with the market price drawn across them.</p><h3>Four steps</h3><ol><li><strong>Draw the price line.</strong> For a price taker it is a horizontal line at the market price. It is also the firm’s marginal revenue, and the demand the firm faces: it can sell any amount at that price.</li><li><strong>Find the best output.</strong> Go to where the price line meets the rising marginal cost curve, and read the quantity below it.</li><li><strong>Find the average total cost at that output.</strong> Go up or down from the best output to the average total cost curve, and read its height.</li><li><strong>Read the profit.</strong> Profit = (price − average total cost) × quantity: a rectangle between the price line and average total cost, as wide as the output.</li></ol><p>For Wadi Farm at $10: the price line meets marginal cost at 54 crates; average total cost there is $6.67; profit is ($10 − $6.67) × 54 ≈ $180, the same as the table.</p>`,
          `<h3>لماذا الرسم</h3><p>الجدول يعطي أرقامًا دقيقة للكميات التي يذكرها. أما الرسم فيبين كل الكميات معًا، ويتيح لك أن ترى بنظرة واحدة هل تكسب المنشأة، وكم، وماذا سيحدث لو تحرك السعر. والاقتصاديون والمحللون وأسئلة الامتحانات كلهم يستخدمون الصورة نفسها: منحنيا التكلفة الحدية ومتوسط التكلفة الكلية للمنشأة، وسعر السوق مرسوم عبرهما.</p><h3>أربع خطوات</h3><ol><li><strong>ارسم خط السعر.</strong> للآخذ للسعر هو خط أفقي عند سعر السوق. وهو أيضًا الإيراد الحدي للمنشأة، والطلب الذي تواجهه: تستطيع بيع أي كمية بذلك السعر.</li><li><strong>جد أفضل إنتاج.</strong> اذهب إلى حيث يلتقي خط السعر بمنحنى التكلفة الحدية الصاعد، واقرأ الكمية تحته.</li><li><strong>جد متوسط التكلفة الكلية عند ذلك الإنتاج.</strong> اصعد أو انزل من أفضل إنتاج إلى منحنى متوسط التكلفة الكلية، واقرأ ارتفاعه.</li><li><strong>اقرأ الربح.</strong> الربح = (السعر − متوسط التكلفة الكلية) × الكمية: مستطيل بين خط السعر ومتوسط التكلفة الكلية، عرضه بقدر الإنتاج.</li></ol><p>ولمزرعة الوادي بسعر 10 دولارات: يلتقي خط السعر بالتكلفة الحدية عند 54 صندوقًا، ومتوسط التكلفة الكلية هناك 6.67 دولار، والربح (10 − 6.67) × 54 ≈ 180 دولارًا، كما في الجدول.</p>`,
        )),
        diagram({
          fig: L('Illustration', 'توضيح'),
          title: L('Profit as an area', 'الربح كمساحة'),
          src: '/diagrams/fe-profit.svg',
          alt: L(
            'A dashed price line at 10 meets the rising marginal cost curve at 54 crates. Below that point the average total cost curve is at 6.67. A shaded rectangle from 0 to 54 crates, between 6.67 and 10, shows the profit.',
            'خط سعر متقطع عند 10 يلتقي بمنحنى التكلفة الحدية الصاعد عند 54 صندوقًا. وتحت تلك النقطة يكون منحنى متوسط التكلفة الكلية عند 6.67. ومستطيل مظلل من 0 إلى 54 صندوقًا، بين 6.67 و10، يبين الربح.',
          ),
          caption: L('Dashed line: the price of 10. Dark curve: marginal cost. Blue curve: average total cost. The shaded rectangle, (10 − 6.67) × 54 ≈ 180, is the profit. Illustrative numbers for a fictional farm.', 'الخط المتقطع: السعر، 10. المنحنى الداكن: التكلفة الحدية. المنحنى الأزرق: متوسط التكلفة الكلية. المستطيل المظلل، (10 − 6.67) × 54 ≈ 180، هو الربح. أرقام توضيحية لمزرعة خيالية.'),
        }),
        html(L(
          `<h3>Showing points on the graph</h3><p>Exam questions and business cases often ask you to show other things on the same picture. Each one is a height times the output, or a rectangle:</p>`,
          `<h3>تبيين النقاط على الرسم</h3><p>كثيرًا ما تطلب أسئلة الامتحانات وحالات الأعمال أن تبين أشياء أخرى على الصورة نفسها. وكل منها ارتفاع مضروب في الإنتاج، أي مستطيل:</p>`,
        )),
        table(
          [L('What to show', 'ما المطلوب'), L('Where it is', 'أين تجده'), L('Wadi Farm at $10 ($)', 'مزرعة الوادي بسعر 10 (دولار)')],
          [
            [L('Total revenue', 'الإيراد الكلي'), L('Price × output: up to the price line', 'السعر × الإنتاج: حتى خط السعر'), L('10 × 54 = 540', '10 × 54 = 540')],
            [L('Total cost', 'التكلفة الكلية'), L('Average total cost × output', 'متوسط التكلفة الكلية × الإنتاج'), L('6.67 × 54 = 360', '6.67 × 54 = 360')],
            [L('Total variable cost', 'التكلفة المتغيرة الكلية'), L('Average variable cost × output', 'متوسط التكلفة المتغيرة × الإنتاج'), L('4.44 × 54 = 240', '4.44 × 54 = 240')],
            [L('Total fixed cost', 'التكلفة الثابتة الكلية'), L('(Average total − average variable cost) × output', '(متوسط الكلية − متوسط المتغيرة) × الإنتاج'), L('2.22 × 54 = 120', '2.22 × 54 = 120')],
            [L('Profit', 'الربح'), L('(Price − average total cost) × output', '(السعر − متوسط التكلفة الكلية) × الإنتاج'), L('3.33 × 54 = 180', '3.33 × 54 = 180')],
          ],
        ),
        exercise('fbeh-q004'),
        html(L(
          `<h3>What a loss looks like</h3><p>Now let the price fall to $5. The price line meets marginal cost at 40 crates: the step to 40 costs $4 a crate, below $5, and the next step costs $6, above it. At 40 crates average total cost is $6.60, <strong>above</strong> the price. The rectangle between the two lines is now a loss: ($6.60 − $5) × 40 = $64 a day. The table agrees: revenue $200, total cost $264.</p><p>This is still the farm’s best output at $5: every other choice loses more. Being at the best output does not guarantee a profit; it guarantees the smallest loss or the largest profit the price allows. Whether to stay open at all with a loss is the question of the next lesson.</p><h3>The break-even price</h3><p>Between the profit at $10 and the loss at $5 there is one price where the rectangle disappears: when the price line just touches the bottom of the average total cost curve. For Wadi Farm that is <strong>$6.50</strong>, at 48 crates. There revenue equals total cost, and the profit is zero. This is the <strong>break-even price</strong>.</p><p>Zero here means zero <strong>economic</strong> profit. Because economic cost includes opportunity cost (Unit 1), a farm that breaks even still pays its owners what they could have earned elsewhere. It is doing as well as its next best option, no better and no worse.</p>`,
          `<h3>كيف تبدو الخسارة</h3><p>والآن دع السعر ينخفض إلى 5 دولارات. يلتقي خط السعر بالتكلفة الحدية عند 40 صندوقًا: الخطوة إلى 40 تكلف 4 دولارات للصندوق، أقل من 5، والخطوة التالية تكلف 6 دولارات، أعلى منها. وعند 40 صندوقًا يكون متوسط التكلفة الكلية 6.60 دولار، <strong>أعلى</strong> من السعر. فيصبح المستطيل بين الخطين خسارة: (6.60 − 5) × 40 = 64 دولارًا يوميًا. والجدول يتفق: الإيراد 200 دولار، والتكلفة الكلية 264.</p><p>ومع ذلك هذا أفضل إنتاج للمزرعة بسعر 5 دولارات: كل اختيار آخر يخسر أكثر. والوصول إلى أفضل إنتاج لا يضمن ربحًا، بل يضمن أصغر خسارة أو أكبر ربح يسمح به السعر. أما هل تبقى المنشأة مفتوحة أصلًا وهي تخسر، فذلك سؤال الدرس التالي.</p><h3>سعر التعادل</h3><p>بين الربح عند 10 دولارات والخسارة عند 5 هناك سعر واحد يختفي عنده المستطيل: حين يلامس خط السعر قاع منحنى متوسط التكلفة الكلية تمامًا. وهو لمزرعة الوادي <strong>6.50 دولار</strong>، عند 48 صندوقًا. هناك يساوي الإيراد التكلفة الكلية، والربح صفر. هذا هو <strong>سعر التعادل</strong>.</p><p>والصفر هنا يعني صفرًا من الربح <strong>الاقتصادي</strong>. ولأن التكلفة الاقتصادية تشمل تكلفة الفرصة البديلة (الوحدة 1)، فالمزرعة التي تبلغ التعادل لا تزال تدفع لأصحابها ما كانوا سيكسبونه في مكان آخر. إنها تحقق ما يحققه أفضل خيار تالٍ لها، لا أفضل ولا أسوأ.</p>`,
        )),
        exercise('fbeh-q005'),
        exercise('fbeh-q006'),
        takeaways([
          L('Four steps: price line, best output where it meets rising marginal cost, average total cost there, then the rectangle.', 'أربع خطوات: خط السعر، ثم أفضل إنتاج حيث يلتقي بالتكلفة الحدية الصاعدة، ثم متوسط التكلفة الكلية عنده، ثم المستطيل.'),
          L('Revenue, total cost, variable cost, fixed cost and profit are each a height times the output.', 'الإيراد والتكلفة الكلية والمتغيرة والثابتة والربح كل منها ارتفاع مضروب في الإنتاج.'),
          L('Price below average total cost at the best output means a loss, still the smallest one available.', 'السعر تحت متوسط التكلفة الكلية عند أفضل إنتاج يعني خسارة، لكنها أصغر خسارة ممكنة.'),
          L('The break-even price is the lowest average total cost: $6.50 for Wadi Farm.', 'سعر التعادل هو أدنى متوسط للتكلفة الكلية: 6.50 دولار لمزرعة الوادي.'),
        ]),
      ],
    }),
    section({
      id: 'shutdown',
      lessons: ['shutdown'],
      label: L('Lesson 3', 'الدرس 3'),
      nav: L('Cost changes and the shutdown decision', 'تغير التكاليف وقرار الإغلاق'),
      title: L('Stay open, or shut down?', 'تبقى مفتوحة، أم تغلق؟'),
      standfirst: L('The day oil cost less than nothing, what cost changes do to the best output, and the rule for when to stop producing.', 'اليوم الذي صار فيه النفط أرخص من لا شيء، وماذا تفعل تغيرات التكاليف بأفضل إنتاج، وقاعدة التوقف عن الإنتاج.'),
      blocks: [
        objectives([
          L('What a change in fixed cost does, and does not do, to the best output', 'ماذا يفعل تغير التكلفة الثابتة بأفضل إنتاج، وماذا لا يفعل'),
          L('What a change in variable cost does', 'ماذا يفعل تغير التكلفة المتغيرة'),
          L('The short-run shutdown rule, and the long-run exit rule', 'قاعدة الإغلاق على المدى القصير، وقاعدة الخروج على المدى الطويل'),
          L('The firm’s supply curve, and the whole course in one picture', 'منحنى عرض المنشأة، والمساق كله في صورة واحدة'),
        ]),
        html(L(
          `<h3>The story: oil below zero</h3><p>On 20 April 2020, with much of the world in lockdown and storage tanks nearly full, the price of a US oil futures contract fell below zero for the first time in history: sellers paid buyers to take oil off their hands. Across Texas and North Dakota, shale oil companies faced the question this lesson answers.</p><p>Most of them stopped drilling new wells. Within a few months the number of rigs drilling for oil in the US had fallen by roughly three quarters. But most wells that were already drilled kept pumping. Once a well exists, the cost of the next barrel is small; it was the cost of drilling a new well that prices no longer covered. Only where even that small cost was more than the oil would fetch did producers shut wells in and wait. Two decisions, two different costs: that is the shutdown rule.</p>`,
          `<h3>القصة: نفط تحت الصفر</h3><p>في 20 أبريل 2020، وكثير من العالم في إغلاق وصهاريج التخزين شبه ممتلئة، انخفض سعر عقد آجل للنفط الأمريكي تحت الصفر لأول مرة في التاريخ: صار البائعون يدفعون للمشترين كي يأخذوا النفط منهم. وفي أنحاء تكساس وداكوتا الشمالية واجهت شركات النفط الصخري السؤال الذي يجيب عنه هذا الدرس.</p><p>توقف معظمها عن حفر آبار جديدة. وخلال بضعة أشهر انخفض عدد منصات الحفر عن النفط في الولايات المتحدة بنحو ثلاثة أرباع. لكن معظم الآبار المحفورة أصلًا استمرت في الضخ. فحين تكون البئر موجودة، تكون تكلفة البرميل التالي صغيرة، وما لم تعد الأسعار تغطيه هو تكلفة حفر بئر جديدة. ولم يغلق المنتجون الآبار وينتظروا إلا حيث كانت حتى تلك التكلفة الصغيرة أكثر مما يجلبه النفط. قراران، وتكلفتان مختلفتان: هذه هي قاعدة الإغلاق.</p>`,
        )),
        html(L(
          `<h3>When costs change</h3><p>Start with Wadi Farm at $10 a crate, making 54 crates for a profit of $180, and change its costs in two different ways.</p><p><strong>A higher fixed cost.</strong> The landlord raises the greenhouse lease by $60, to $180 a day. Marginal cost does not change, because the lease is the same whatever the farm picks. So the step from 48 to 54 crates still costs $8 a crate and still pays, and the step to 58 still does not. The best output stays at 54 crates; profit simply falls by $60, to $120. In the short run, a fixed cost changes how much the firm makes, not what it should do.</p><p><strong>A higher variable cost.</strong> Instead, the market starts charging a fee of $3 on every crate sold. Now every step costs $3 a crate more: the marginal costs become 7, 6, 7, 9, 11, 15, 19. The step from 48 to 54 crates costs $11 a crate, more than the $10 price, so the farm now stops at 48. A cost that comes with each unit moves marginal cost, and so moves the best output. Profit at 48 crates: $480 − $312 − $144 = $24.</p>`,
          `<h3>حين تتغير التكاليف</h3><p>ابدأ بمزرعة الوادي بسعر 10 دولارات للصندوق، تنتج 54 صندوقًا بربح 180 دولارًا، وغيّر تكاليفها بطريقتين مختلفتين.</p><p><strong>تكلفة ثابتة أعلى.</strong> يرفع المالك إيجار البيت المحمي 60 دولارًا، إلى 180 دولارًا يوميًا. التكلفة الحدية لا تتغير، لأن الإيجار واحد مهما قطفت المزرعة. فالخطوة من 48 إلى 54 صندوقًا لا تزال تكلف 8 دولارات للصندوق ولا تزال مجدية، والخطوة إلى 58 لا تزال غير مجدية. يبقى أفضل إنتاج عند 54 صندوقًا، وينخفض الربح ببساطة 60 دولارًا، إلى 120. على المدى القصير، التكلفة الثابتة تغير كم تكسب المنشأة، لا ما يجب أن تفعله.</p><p><strong>تكلفة متغيرة أعلى.</strong> لنفترض بدلًا من ذلك أن السوق بدأت تفرض رسمًا قدره 3 دولارات على كل صندوق يُباع. الآن تكلف كل خطوة 3 دولارات أكثر للصندوق: تصبح التكاليف الحدية 7 و6 و7 و9 و11 و15 و19. الخطوة من 48 إلى 54 صندوقًا تكلف 11 دولارًا للصندوق، أكثر من سعر 10، فتتوقف المزرعة الآن عند 48. التكلفة التي تأتي مع كل وحدة تحرك التكلفة الحدية، فتحرك أفضل إنتاج. والربح عند 48 صندوقًا: 480 − 312 − 144 = 24 دولارًا.</p>`,
        )),
        exercise('fbeh-q007'),
        exercise('fbeh-q008'),
        html(L(
          `<h3>The shutdown rule</h3><p>When a firm is losing money, it is tempting to think it should stop. But in the short run, stopping does not make the fixed cost go away: Wadi Farm owes the $120 lease whether it picks or not. So the real choice is between two losses:</p><ul><li><strong>Close for now:</strong> revenue 0, variable cost 0, so the loss is the fixed cost, $120 a day.</li><li><strong>Keep producing:</strong> the loss is total cost minus revenue at the best output.</li></ul><p>Producing beats closing as long as revenue at least covers the variable cost, because every dollar above it helps pay the rent. Per crate: <strong>keep producing while the price is at least the average variable cost</strong>. The lowest average variable cost, <strong>$3.43</strong> for Wadi Farm, is the <strong>shutdown price</strong>. This is the shutdown rule.</p>`,
          `<h3>قاعدة الإغلاق</h3><p>حين تخسر المنشأة المال، يغري الظن بأن عليها أن تتوقف. لكن على المدى القصير لا يُذهب التوقف التكلفة الثابتة: مزرعة الوادي مدينة بإيجار 120 دولارًا سواء قطفت أم لم تقطف. فالاختيار الحقيقي بين خسارتين:</p><ul><li><strong>الإغلاق مؤقتًا:</strong> الإيراد 0 والتكلفة المتغيرة 0، فالخسارة هي التكلفة الثابتة، 120 دولارًا يوميًا.</li><li><strong>الاستمرار في الإنتاج:</strong> الخسارة هي التكلفة الكلية ناقص الإيراد عند أفضل إنتاج.</li></ul><p>والإنتاج يتفوق على الإغلاق ما دام الإيراد يغطي على الأقل التكلفة المتغيرة، لأن كل دولار فوقها يساعد في دفع الإيجار. وبالصندوق الواحد: <strong>استمر في الإنتاج ما دام السعر لا يقل عن متوسط التكلفة المتغيرة</strong>. وأدنى متوسط للتكلفة المتغيرة، <strong>3.43 دولار</strong> لمزرعة الوادي، هو <strong>سعر الإغلاق</strong>. هذه هي قاعدة الإغلاق.</p>`,
        )),
        table(
          [L('Price ($)', 'السعر (دولار)'), L('Best output (crates)', 'أفضل إنتاج (صناديق)'), L('Profit if open ($)', 'الربح إن بقيت مفتوحة (دولار)'), L('Profit if closed ($)', 'الربح إن أغلقت (دولار)'), L('Decision', 'القرار')],
          [
            [L('10', '10'), L('54', '54'), L('180', '180'), L('−120', '−120'), L('Produce, at a profit', 'تنتج، بربح')],
            [L('5', '5'), L('40', '40'), L('−64', '−64'), L('−120', '−120'), L('Produce, at a loss', 'تنتج، بخسارة')],
            [L('3', '3'), L('12 or 28', '12 أو 28'), L('−132', '−132'), L('−120', '−120'), L('Shut down for now', 'تغلق مؤقتًا')],
          ],
        ),
        html(L(
          `<p>At $5, revenue of $200 covers the $144 of wages and leaves $56 toward the rent, so the farm loses $64 instead of $120. At $3, the price is below even the lowest average variable cost; every crate picked loses money on wages alone, and closing is cheaper.</p><p>The <strong>long run</strong> is different. When the lease comes up for renewal, the fixed cost becomes avoidable too. If the price is expected to stay below the lowest average total cost, $6.50, the farm should not renew: it should <strong>exit</strong>. That is the shale story. Pumping an existing well is a short-run choice that needs the price to cover the variable cost; drilling a new well is a long-run one that needs it to cover the full cost.</p>`,
          `<p>عند 5 دولارات يغطي الإيراد البالغ 200 دولار أجور الـ 144 ويترك 56 للإيجار، فتخسر المزرعة 64 دولارًا بدل 120. وعند 3 دولارات يكون السعر تحت أدنى متوسط للتكلفة المتغيرة نفسه، وكل صندوق يُقطف يخسر مالًا على الأجور وحدها، فيكون الإغلاق أرخص.</p><p>أما <strong>المدى الطويل</strong> فمختلف. حين يحين تجديد الإيجار تصبح التكلفة الثابتة قابلة للتجنب أيضًا. فإذا كان يُتوقع أن يبقى السعر تحت أدنى متوسط للتكلفة الكلية، 6.50 دولار، فعلى المزرعة ألا تجدد: عليها أن <strong>تخرج</strong>. هذه هي قصة النفط الصخري. ضخ بئر موجودة اختيار على المدى القصير يحتاج إلى سعر يغطي التكلفة المتغيرة، وحفر بئر جديدة اختيار على المدى الطويل يحتاج إلى سعر يغطي التكلفة الكاملة.</p>`,
        )),
        exercise('fbeh-q009'),
        html(L(
          `<h3>The shutdown and break-even points on the graph</h3><p>Put the whole lesson on one picture. At each price, the farm produces where the price line meets marginal cost: 54 crates at $10, 40 at $5. Above the bottom of average total cost, the <strong>break-even point</strong>, it makes a profit. Between the bottom of average variable cost, the <strong>shutdown point</strong>, and the break-even point, it produces at a loss smaller than closing. Below the shutdown point it produces nothing.</p>`,
          `<h3>نقطتا الإغلاق والتعادل على الرسم</h3><p>ضع الدرس كله في صورة واحدة. عند كل سعر تنتج المزرعة حيث يلتقي خط السعر بالتكلفة الحدية: 54 صندوقًا عند 10 دولارات، و40 عند 5. وفوق قاع متوسط التكلفة الكلية، أي <strong>نقطة التعادل</strong>، تحقق ربحًا. وبين قاع متوسط التكلفة المتغيرة، أي <strong>نقطة الإغلاق</strong>، ونقطة التعادل، تنتج بخسارة أصغر من خسارة الإغلاق. وتحت نقطة الإغلاق لا تنتج شيئًا.</p>`,
        )),
        diagram({
          fig: L('Illustration', 'توضيح'),
          title: L('The shutdown point and the break-even point', 'نقطة الإغلاق ونقطة التعادل'),
          src: '/diagrams/fe-shutdown.svg',
          alt: L(
            'Marginal cost, average variable cost and average total cost curves. Dashed price lines at 10 and 5 meet marginal cost at 54 and 40 crates. Open circles mark the bottom of average variable cost at 3.43 and the bottom of average total cost at 6.50.',
            'منحنيات التكلفة الحدية ومتوسط التكلفة المتغيرة ومتوسط التكلفة الكلية. خطا سعر متقطعان عند 10 و5 يلتقيان بالتكلفة الحدية عند 54 و40 صندوقًا. ودائرتان فارغتان عند قاع متوسط التكلفة المتغيرة، 3.43، وقاع متوسط التكلفة الكلية، 6.50.',
          ),
          caption: L('Dark curve: marginal cost. Light curve: average variable cost. Blue curve: average total cost. Open circle at 3.43: the shutdown point. Open circle at 6.50: the break-even point. Dashed lines: prices of 10 and 5. Illustrative numbers for a fictional farm.', 'المنحنى الداكن: التكلفة الحدية. المنحنى الفاتح: متوسط التكلفة المتغيرة. المنحنى الأزرق: متوسط التكلفة الكلية. الدائرة الفارغة عند 3.43: نقطة الإغلاق. الدائرة الفارغة عند 6.50: نقطة التعادل. الخطان المتقطعان: سعرا 10 و5. أرقام توضيحية لمزرعة خيالية.'),
        }),
        html(L(
          `<p>Follow the dark curve upward from the shutdown point and you are reading Wadi Farm’s <strong>short-run supply curve</strong>: for each price, how many crates it offers. That closes the circle of this course. In Unit 1 we added up farms’ supplies to build the market supply curve; now you know where each farm’s supply comes from: its marginal cost, which comes from its production function, which comes from people sharing a fixed greenhouse. Scarcity sets the stage, prices allocate, governments sometimes step in, and every firm, at the price it faces, asks the same small question: is one more worth it?</p>`,
          `<p>تتبّع المنحنى الداكن صعودًا من نقطة الإغلاق، وستكون تقرأ <strong>منحنى العرض على المدى القصير</strong> لمزرعة الوادي: عند كل سعر، كم صندوقًا تعرض. وبهذا تكتمل دائرة المساق. ففي الوحدة 1 جمعنا عروض المزارع لنبني منحنى عرض السوق، والآن تعرف من أين يأتي عرض كل مزرعة: من تكلفتها الحدية، التي تأتي من دالة إنتاجها، التي تأتي من أناس يتقاسمون بيتًا محميًا ثابتًا. الندرة تُعد المسرح، والأسعار توزع، والحكومات تتدخل أحيانًا، وكل منشأة، عند السعر الذي تواجهه، تسأل السؤال الصغير نفسه: هل تستحق الوحدة الإضافية؟</p>`,
        )),
        box('keypoint', L('The course in four rules', 'المساق في أربع قواعد'), L(
          `<p>Count the best alternative you give up. A price change moves along a curve; anything else moves the curve. The side that can’t walk away pays the tax. Produce where price meets rising marginal cost, as long as price covers average variable cost.</p>`,
          `<p>احسب أفضل بديل تتخلى عنه. تغير السعر حركة على المنحنى، وأي شيء آخر يحرك المنحنى. الطرف الذي لا يستطيع الابتعاد يدفع الضريبة. أنتج حيث يلتقي السعر بالتكلفة الحدية الصاعدة، ما دام السعر يغطي متوسط التكلفة المتغيرة.</p>`,
        )),
        exercise('fbeh-q010'),
        takeaways([
          L('A higher fixed cost lowers profit but leaves the best output unchanged; a higher cost per unit lowers the best output.', 'التكلفة الثابتة الأعلى تخفض الربح وتترك أفضل إنتاج كما هو، والتكلفة الأعلى لكل وحدة تخفض أفضل إنتاج.'),
          L('Short run: produce while price ≥ average variable cost; the shutdown price is its lowest point.', 'المدى القصير: أنتج ما دام السعر ≥ متوسط التكلفة المتغيرة، وسعر الإغلاق هو أدنى نقطة فيه.'),
          L('Long run: exit if the price stays below the lowest average total cost, the break-even price.', 'المدى الطويل: اخرج إذا بقي السعر تحت أدنى متوسط للتكلفة الكلية، أي سعر التعادل.'),
          L('A firm’s short-run supply curve is its marginal cost curve above the shutdown point.', 'منحنى عرض المنشأة على المدى القصير هو منحنى تكلفتها الحدية فوق نقطة الإغلاق.'),
        ]),
      ],
    }),
  ],
  questions,
}
