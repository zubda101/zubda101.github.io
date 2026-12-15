// Original course content. Companies are fictional and every figure is an illustration, not a recommendation.
// Markets and assets, unit 10: how trading works. Karim (كريم) learns what happens after he taps Buy; Noor (نور)
// looks behind the screen at dealers, exchanges, algorithms, margin and short selling.
import type { Module } from '../../types'
import { L, box, cover, diagram, exercise, formula, html, keyIdea, mcq, objectives, predict, section, sort, table, takeaways } from '../../helpers'

const W = 'trading'
const P = 'invm'

const questions = [
  mcq(P, W, 1, 'markets',
    L('Where does a company raise new money by selling shares?', 'أين تجمع الشركة مالًا جديدًا ببيع الأسهم؟'),
    [L('In the primary market, for example an IPO', 'في السوق الأولية، مثل الطرح العام الأولي'), L('In the secondary market, whenever its shares trade', 'في السوق الثانوية، كلما تُداولت أسهمها'), L('At the central bank', 'لدى البنك المركزي')], 0,
    L('New shares and bonds are sold in the primary market. Later trades between investors move money from buyer to seller, not to the company.', 'الأسهم والسندات الجديدة تُباع في السوق الأولية. أما الصفقات اللاحقة بين المستثمرين فتنقل المال من المشتري إلى البائع، لا إلى الشركة.')),
  mcq(P, W, 2, 'markets',
    L('Karim buys existing shares from another investor on an exchange. How much does the company receive?', 'يشتري كريم أسهمًا قائمة من مستثمر آخر في البورصة. كم تتسلم الشركة؟'),
    [L('Nothing', 'لا شيء'), L('The whole amount', 'المبلغ كله'), L('A small fee on each trade', 'رسمًا صغيرًا على كل صفقة')], 0,
    L('The money goes to the seller. Companies still care about the secondary market: shares that are easy to sell fetch a better price when issued.', 'يذهب المال إلى البائع. ومع ذلك تهتم الشركات بالسوق الثانوية: فالأسهم سهلة البيع تجلب سعرًا أفضل عند إصدارها.')),
  mcq(P, W, 3, 'markets',
    L('“Price discovery” means…', '«اكتشاف السعر» يعني…'),
    [L('Trading pools what buyers and sellers know and expect into one price', 'أن التداول يجمع ما يعرفه المشترون والبائعون ويتوقعونه في سعر واحد'), L('The government sets a fair price each morning', 'أن الحكومة تحدد سعرًا عادلًا كل صباح'), L('A company announces its share price', 'أن الشركة تعلن سعر سهمها')], 0,
    L('Each trade is a buyer and a seller agreeing on a price. As news arrives, they change their prices, and the share moves.', 'كل صفقة اتفاق بين مشترٍ وبائع على سعر. ومع وصول الأخبار يغيّران أسعارهما، فيتحرك السهم.')),
  mcq(P, W, 4, 'orders',
    L('A share shows a bid of 9.98 and an ask of 10.02. You send a market order to buy. You pay about…', 'يُظهر سهم سعر طلب 9.98 وسعر عرض 10.02. ترسل أمر سوق للشراء. ستدفع نحو…'),
    [L('10.02', '10.02'), L('9.98', '9.98'), L('10.00', '10.00')], 0,
    L('Buyers pay the ask, the lowest price a seller accepts; sellers get the bid. The 0.04 gap is the spread.', 'المشترون يدفعون سعر العرض، أدنى سعر يقبله بائع؛ والبائعون يحصلون على سعر الطلب. والفرق 0.04 هو الفارق.')),
  mcq(P, W, 5, 'orders',
    L('What is the main risk of a limit order?', 'ما الخطر الرئيسي لأمر محدد السعر؟'),
    [L('It may never be filled', 'قد لا يُنفَّذ أبدًا'), L('You may pay far more than you set', 'قد تدفع أكثر بكثير مما حددت'), L('It is cancelled after one second', 'يُلغى بعد ثانية واحدة')], 0,
    L('A limit order fixes the worst price you accept. If the market never reaches it, the order waits in the book and you may miss the trade.', 'الأمر محدد السعر يثبّت أسوأ سعر تقبله. وإن لم يبلغه السوق أبدًا، ينتظر الأمر في السجل وقد تفوتك الصفقة.')),
  mcq(P, W, 6, 'orders',
    L('A stop order to sell at 90 on a share now at 100…', 'أمر إيقاف للبيع عند 90 على سهم سعره الآن 100…'),
    [L('Becomes a market order to sell if the price falls to 90', 'يصبح أمر سوق للبيع إذا هبط السعر إلى 90'), L('Sells right away at 90', 'يبيع فورًا بـ90'), L('Guarantees you get exactly 90', 'يضمن لك 90 بالضبط')], 0,
    L('It is a trigger. In a sudden drop, the market order it becomes can fill well below 90.', 'إنه زناد. وفي هبوط مفاجئ، قد يُنفَّذ أمر السوق الذي يتحول إليه بسعر أقل بكثير من 90.')),
  mcq(P, W, 7, 'venues',
    L('In a dealer market…', 'في سوق المتعاملين…'),
    [L('Dealers quote a bid and an ask and trade from their own inventory', 'يعرض المتعاملون سعر طلب وسعر عرض ويتداولون من مخزونهم'), L('All orders meet in one auction at noon', 'تلتقي كل الأوامر في مزاد واحد عند الظهر'), L('Buyers and sellers never see a price', 'لا يرى المشترون والبائعون أي سعر')], 0,
    L('Dealers earn the spread and carry the risk of holding stock. Most bonds and currencies trade this way.', 'يربح المتعاملون الفارق ويتحملون خطر الاحتفاظ بالمخزون. ومعظم السندات والعملات تُتداول بهذه الطريقة.')),
  mcq(P, W, 8, 'venues',
    L('High-frequency trading firms…', 'شركات التداول عالي التردد…'),
    [L('Trade in tiny fractions of a second, earning small amounts on huge volumes', 'تتداول في أجزاء ضئيلة من الثانية، وتربح مبالغ صغيرة على أحجام هائلة'), L('Hold shares for many years', 'تحتفظ بالأسهم سنوات طويلة'), L('Only trade once a day', 'تتداول مرة واحدة يوميًا')], 0,
    L('Speed is their edge. They often narrow spreads in calm markets but can pull back sharply in a panic.', 'السرعة ميزتها. وكثيرًا ما تضيّق الفوارق في الأسواق الهادئة، لكنها قد تنسحب بحدة في الذعر.')),
  mcq(P, W, 9, 'venues',
    L('A dark pool is…', 'التجمع المظلم هو…'),
    [L('A private trading venue where orders are not shown before the trade', 'منصة تداول خاصة لا تُعرض فيها الأوامر قبل الصفقة'), L('An illegal market', 'سوق غير قانونية'), L('A fund that invests in energy', 'صندوق يستثمر في الطاقة')], 0,
    L('Big investors use dark pools so others cannot trade ahead of their large orders. Trades are reported afterwards.', 'يستخدم كبار المستثمرين التجمعات المظلمة كي لا يسبقهم الآخرون إلى أوامرهم الكبيرة. وتُعلن الصفقات بعد إتمامها.')),
  mcq(P, W, 10, 'margin',
    L('Noor puts in 5,000 and borrows 5,000 to buy 10,000 of shares. They rise 20%. Before interest, her own money grows by…', 'تضع نور 5,000 وتقترض 5,000 لتشتري أسهمًا بـ10,000. ترتفع 20%. قبل الفائدة، ينمو مالها الخاص بنسبة…'),
    [L('40%', '40%'), L('20%', '20%'), L('10%', '10%')], 0,
    L('The shares gain 2,000, all of it on her 5,000: 40%. A 20% fall would cost her 40% just the same.', 'تربح الأسهم 2,000، كلها على الـ5,000 التي تملكها: 40%. وهبوط 20% سيكلّفها 40% بالمثل.')),
  mcq(P, W, 11, 'margin',
    L('What is the most a short seller can lose?', 'ما أقصى ما يمكن أن يخسره البائع على المكشوف؟'),
    [L('There is no limit', 'لا حد للخسارة'), L('The price they sold at', 'السعر الذي باعوا به'), L('The fee to borrow the shares', 'رسم اقتراض الأسهم')], 0,
    L('They must buy the shares back later. A price can fall only to zero, but it can rise without limit.', 'عليهم شراء الأسهم لاحقًا. والسعر لا يهبط إلا إلى الصفر، لكنه قد يرتفع بلا حد.')),
  mcq(P, W, 12, 'margin',
    L('After a fall, a broker issues a margin call. What does it mean?', 'بعد هبوط، يُصدر الوسيط طلب تغطية الهامش. ماذا يعني ذلك؟'),
    [L('Add cash, or the broker sells your shares', 'أضِف نقدًا، وإلا باع الوسيط أسهمك'), L('You have earned interest', 'لقد ربحت فائدة'), L('Your loan is forgiven', 'أُعفيت من قرضك')], 0,
    L('Your own share of the account has dropped below the minimum. Forced sales often come at the worst prices.', 'انخفضت حصتك الخاصة من الحساب عن الحد الأدنى. والبيع القسري يأتي غالبًا بأسوأ الأسعار.')),
]

export const trading: Module = {
  id: W,
  courseId: 'investing',
  order: 10,
  cover: cover(
    L('Markets and assets · Module 10', 'الأسواق والأصول · الوحدة 10'),
    L('How markets and trading work', 'كيف تعمل الأسواق والتداول'),
    L('≈ 25 min', '≈ 25 دقيقة'),
  ),
  sections: [
    section({
      id: 'market-players',
      lessons: ['market-players'],
      label: L('Lesson 1', 'الدرس 1'),
      nav: L('Markets, prices and orders', 'الأسواق والأسعار والأوامر'),
      title: L('Who trades, and what happens when you tap Buy', 'من يتداول، وماذا يحدث حين تضغط «شراء»'),
      standfirst: L('Primary and secondary markets, bids and asks, and the ways to place a trade.', 'السوق الأولية والثانوية، وأسعار الطلب والعرض، وطرق تنفيذ صفقة.'),
      blocks: [
        objectives([
          L('How companies raise money in an initial public offering, and where trading happens after', 'كيف تجمع الشركات المال في الطرح العام الأولي، وأين يجري التداول بعده'),
          L('How trading discovers prices', 'كيف يكتشف التداول الأسعار'),
          L('Bids, asks, the spread and the order book', 'أسعار الطلب والعرض والفارق وسجل الأوامر'),
          L('Market, limit and stop orders', 'أوامر السوق والأوامر محددة السعر وأوامر الإيقاف'),
        ]),
        html(L(
          '<h3>Who is in the market, and where prices come from</h3><p><strong>Desert Tech (fictional)</strong> goes public. In its <strong>initial public offering (IPO)</strong> it sells 10 million new shares at <strong>20</strong>, raising 200 million to build a factory. A month later Karim buys 100 shares on the exchange at <strong>26</strong>, paying 2,600. He is proud to be “funding” the factory.</p>',
          '<h3>من في السوق، ومن أين تأتي الأسعار</h3><p>تطرح <strong>ديزرت تك (خيالية)</strong> أسهمها للعموم. في <strong>طرحها العام الأولي</strong> (<span lang="en">Initial Public Offering</span>) تبيع 10 ملايين سهم جديد بسعر <strong>20</strong>، فتجمع 200 مليون لبناء مصنع. وبعد شهر يشتري كريم 100 سهم في البورصة بسعر <strong>26</strong>، فيدفع 2,600. ويفخر بأنه «يموّل» المصنع.</p>',
        )),
        predict(
          L('How much of Karim’s 2,600 goes to Desert Tech?', 'كم من الـ2,600 التي دفعها كريم يذهب إلى ديزرت تك؟'),
          [L('All 2,600', 'الـ2,600 كلها'), L('2,000, the IPO price', '2,000، أي سعر الطرح'), L('None of it', 'لا شيء منها')],
          2,
          L(
            'None. Karim bought from another investor, so his 2,600 went to that seller. Desert Tech raised its money once, in the IPO. (Illustrative figures.)',
            'لا شيء. اشترى كريم من مستثمر آخر، فذهبت الـ2,600 إلى ذلك البائع. أما ديزرت تك فجمعت مالها مرة واحدة، في الطرح العام الأولي. (أرقام توضيحية.)',
          ),
        ),
        html(L(
          '<p>Four groups meet in financial markets. <strong>Households</strong> save, mostly through banks, pension funds and their own accounts. <strong>Companies</strong> raise money to build and grow. <strong>Governments</strong> borrow to cover their deficits, and also set the rules. <strong>Intermediaries</strong>, such as banks, brokers, funds and insurers, stand between them, while the central bank steers interest rates.</p>',
          '<p>تلتقي أربع فئات في الأسواق المالية. <strong>الأسر</strong> تدّخر، غالبًا عبر البنوك وصناديق التقاعد وحساباتها الخاصة. و<strong>الشركات</strong> تجمع المال لتبني وتنمو. و<strong>الحكومات</strong> تقترض لتغطية عجزها، وتضع القواعد أيضًا. و<strong>الوسطاء</strong>، مثل البنوك والوسطاء الماليين (<span lang="en">Financial Intermediaries</span>) والصناديق وشركات التأمين، يقفون بينها، بينما يوجّه البنك المركزي أسعار الفائدة.</p>',
        )),
        html(L(
          '<p>New shares and bonds are sold in the <strong>primary market</strong>: that is where companies and governments actually raise money. After that, investors trade with one another in the <strong>secondary market</strong>. Desert Tech gets nothing from Karim’s trade, but it still needs that market: buyers pay more in an IPO when they know they can sell later.</p>',
          '<p>تُباع الأسهم (<span lang="en">Stocks</span>) والسندات (<span lang="en">Bonds</span>) الجديدة في <strong>السوق الأولية</strong> (<span lang="en">Primary Market</span>): هناك تجمع الشركات والحكومات المال فعلًا. بعد ذلك يتداول المستثمرون فيما بينهم في <strong>السوق الثانوية</strong> (<span lang="en">Secondary Market</span>). لا تحصل ديزرت تك على شيء من صفقة كريم، لكنها تحتاج تلك السوق: فالمشترون يدفعون أكثر في الطرح الأولي حين يعرفون أنهم يستطيعون البيع لاحقًا.</p>',
        )),
        html(L(
          '<p>Every trade is a buyer and a seller agreeing on a price. Together, millions of trades pool what everyone knows and expects into one number: this is <strong>price discovery</strong>. When news arrives, a strong quarter, a lawsuit, a change in interest rates, buyers and sellers change their prices, and the share moves within seconds.</p>',
          '<p>كل صفقة اتفاق بين مشترٍ وبائع على سعر. وملايين الصفقات معًا تجمع ما يعرفه الجميع ويتوقعونه في رقم واحد: هذا هو <strong>اكتشاف السعر</strong> (<span lang="en">Price Discovery</span>). وحين تصل الأخبار، ربع قوي أو دعوى قضائية أو تغير في أسعار الفائدة، يغيّر المشترون والبائعون أسعارهم، فيتحرك السهم خلال ثوانٍ.</p>',
        )),
        diagram({
          fig: L('Illustration', 'توضيح'),
          title: L('After the IPO: the price investors set', 'بعد الطرح: السعر الذي يحدده المستثمرون'),
          src: '/diagrams/mk-discovery.svg',
          alt: L(
            'Line chart: shares sold at 20 in the IPO trade at 24, 26, 23 and 25 at the end of the next four months.',
            'رسم خطي: أسهم بيعت بـ20 في الطرح تُتداول عند 24 و26 و23 و25 في نهاية الأشهر الأربعة التالية.',
          ),
          caption: L('Months after the IPO. Dashed: the IPO price. Desert Tech (fictional); illustrative figures.', 'الأشهر بعد الطرح. المتقطع: سعر الطرح. ديزرت تك (خيالية)؛ أرقام توضيحية.'),
        }),
        keyIdea(L(
          '<p>Companies raise money in the <strong>primary market</strong>; investors then trade with each other in the <strong>secondary market</strong>, where trading sets the price.</p>',
          '<p>تجمع الشركات المال في <strong>السوق الأولية</strong>؛ ثم يتداول المستثمرون فيما بينهم في <strong>السوق الثانوية</strong>، حيث يحدد التداول السعر.</p>',
        )),
        exercise('invm-q001'),
        exercise('invm-q002'),
        exercise('invm-q003'),
        html(L(
          '<h3>What happens when you tap Buy</h3><p>Karim wants 100 shares of <strong>Nile Foods (fictional)</strong>. His app shows two prices: <strong>9.98</strong> and <strong>10.02</strong>. He taps Buy “at market”, then changes his mind and sells the 100 shares straight away, also at market. In those few seconds, nothing in the news or the price has changed.</p>',
          '<h3>ماذا يحدث حين تضغط «شراء»</h3><p>يريد كريم 100 سهم من <strong>نايل فودز (خيالية)</strong>. يُظهر تطبيقه سعرين: <strong>9.98</strong> و<strong>10.02</strong>. يضغط «شراء» بسعر السوق، ثم يغيّر رأيه ويبيع الأسهم المئة فورًا، بسعر السوق أيضًا. وخلال تلك الثواني القليلة، لم يتغير شيء في الأخبار ولا في السعر.</p>',
        )),
        predict(
          L('What does Karim get back from the round trip?', 'ماذا يسترد كريم من هذه الجولة؟'),
          [L('Exactly what he paid', 'ما دفعه بالضبط'), L('About 4 less', 'نحو 4 أقل'), L('About 4 more', 'نحو 4 أكثر')],
          1,
          L(
            'About 4 less, before any fees: he bought at 10.02 (1,002) and sold at 9.98 (998). The gap between the two prices is a cost of every trade. (Illustrative figures.)',
            'نحو 4 أقل، قبل أي رسوم: اشترى بـ10.02 (1,002) وباع بـ9.98 (998). الفرق بين السعرين تكلفة في كل صفقة. (أرقام توضيحية.)',
          ),
        ),
        html(L(
          '<p>Every quote has two prices. The <strong>bid</strong> is the highest price a buyer is offering right now; the <strong>ask</strong> is the lowest a seller will accept. You buy at the ask and sell at the bid. The gap, the <strong>bid–ask spread</strong>, is a hidden cost of trading. Busy shares have spreads of a cent or less; rarely traded ones can be far wider.</p>',
          '<p>لكل تسعيرة سعران. <strong>سعر الطلب</strong> (<span lang="en">Bid</span>) أعلى سعر يعرضه مشترٍ الآن؛ و<strong>سعر العرض</strong> (<span lang="en">Ask</span>) أدنى سعر يقبله بائع. تشتري بسعر العرض وتبيع بسعر الطلب. والفرق بينهما، <strong>فارق الطلب والعرض</strong> (<span lang="en">Bid–ask Spread</span>)، تكلفة خفية للتداول. للأسهم النشطة فوارق بسنت أو أقل؛ وقد تكون أوسع بكثير للأسهم نادرة التداول.</p>',
        )),
        table(
          [L('Order', 'الأمر'), L('What it does', 'ما يفعله'), L('The risk', 'الخطر')],
          [
            [L('Market order', 'أمر السوق'), L('Trades at once at the best price available', 'يُنفَّذ فورًا بأفضل سعر متاح'), L('In a fast or thin market, the price can be worse than you saw', 'في سوق سريعة أو ضعيفة، قد يكون السعر أسوأ مما رأيت')],
            [L('Limit order', 'الأمر محدد السعر'), L('Buys only at or below your price, or sells at or above it', 'يشتري بسعرك أو أقل فقط، أو يبيع بسعرك أو أعلى'), L('It may never fill', 'قد لا يُنفَّذ أبدًا')],
            [L('Stop order', 'أمر الإيقاف'), L('Becomes a market order once the price touches a trigger, often to limit a loss', 'يصبح أمر سوق حين يلمس السعر حدًا معينًا، غالبًا لحصر خسارة'), L('In a sudden drop, it can fill far below the trigger', 'في هبوط مفاجئ، قد يُنفَّذ بسعر أقل بكثير من الحد')],
          ],
        ),
        html(L(
          '<p>Limit orders that do not fill wait in the <strong>order book</strong>, sorted by price. A market order to buy 600 shares here takes the 400 offered at 10.02, then 200 at 10.03. Big market orders “walk the book” and pay more as they go, which is why large investors split their orders or use limits.</p>',
          '<p>الأوامر محددة السعر التي لم تُنفَّذ تنتظر في <strong>سجل الأوامر</strong> (<span lang="en">Order Book</span>)، مرتبة حسب السعر. أمر سوق لشراء 600 سهم هنا يأخذ الـ400 المعروضة بـ10.02، ثم 200 بـ10.03. أوامر السوق الكبيرة «تمشي في السجل» وتدفع أكثر كلما تقدمت، لذا يقسّم كبار المستثمرين أوامرهم أو يستخدمون الأوامر محددة السعر.</p>',
        )),
        diagram({
          fig: L('Illustration', 'توضيح'),
          title: L('An order book for Nile Foods', 'سجل أوامر لنايل فودز'),
          src: '/diagrams/mk-book.svg',
          alt: L(
            'Order book: buyers bid 9.98 for 500 shares, 9.97 for 800 and 9.96 for 1,200; sellers ask 10.02 for 400, 10.03 for 900 and 10.04 for 1,500.',
            'سجل أوامر: المشترون يطلبون 500 سهم بـ9.98، و800 بـ9.97، و1,200 بـ9.96؛ والبائعون يعرضون 400 بـ10.02، و900 بـ10.03، و1,500 بـ10.04.',
          ),
          caption: L('Green: bids from buyers. Rust: asks from sellers. Each label: price · shares waiting. Fictional company; illustrative figures.', 'الأخضر: طلبات المشترين. الأحمر: عروض البائعين. كل تسمية: السعر · الأسهم المنتظرة. شركة خيالية؛ أرقام توضيحية.'),
        }),
        keyIdea(L(
          '<p>You buy at the ask and sell at the bid. A <strong>market order</strong> is fast but its price is not certain; a <strong>limit order</strong> fixes the price but may never fill.</p>',
          '<p>تشتري بسعر العرض وتبيع بسعر الطلب. <strong>أمر السوق</strong> (<span lang="en">Market Order</span>) سريع لكن سعره غير مؤكد؛ و<strong>الأمر محدد السعر</strong> (<span lang="en">Limit Order</span>) يثبّت السعر لكنه قد لا يُنفَّذ أبدًا.</p>',
        )),
        exercise('invm-q004'),
        exercise('invm-q005'),
        exercise('invm-q006'),
        takeaways([
          L('Companies raise money in the primary market; investors trade in the secondary market.', 'الشركات تجمع المال في السوق الأولية، والمستثمرون يتداولون في السوق الثانوية.'),
          L('Trading discovers prices from what buyers and sellers know.', 'التداول يكتشف الأسعار مما يعرفه المشترون والبائعون.'),
          L('You buy at the ask and sell at the bid; the spread is a cost.', 'تشتري بسعر العرض وتبيع بسعر الطلب، والفارق تكلفة.'),
          L('A market order is fast; a limit order fixes the price but may never fill; a stop order is a trigger.', 'أمر السوق سريع، والأمر محدد السعر يثبّت السعر لكنه قد لا يُنفَّذ أبدًا، وأمر الإيقاف زناد.'),
        ]),
      ],
    }),

    section({
      id: 'venues',
      lessons: ['venues'],
      label: L('Lesson 2', 'الدرس 2'),
      nav: L('Trading venues, margin and shorting', 'منصات التداول والهامش والبيع على المكشوف'),
      title: L('The other side of the trade, and borrowing to trade', 'الطرف الآخر من الصفقة، والاقتراض للتداول'),
      standfirst: L('Dealers, auctions and algorithms, then the two ways traders magnify a bet.', 'المتعاملون والمزادات والخوارزميات، ثم الطريقتان اللتان يضخّم بهما المتداولون رهانهم.'),
      blocks: [
        objectives([
          L('How dealer markets and auction markets differ', 'كيف تختلف أسواق المتعاملين عن أسواق المزاد'),
          L('What algorithmic and high-frequency trading do, and what dark pools are', 'ماذا يفعل التداول الخوارزمي وعالي التردد، وما التجمعات المظلمة'),
          L('How buying on margin magnifies gains and losses', 'كيف يضخّم الشراء بالهامش المكاسب والخسائر'),
          L('How short selling works, and why its loss has no limit', 'كيف يعمل البيع على المكشوف، ولماذا لا حد لخسارته'),
        ]),
        html(L(
          '<h3>Who is on the other side of your trade?</h3><p>Noor wonders who actually sells her a share when she taps Buy. Is it a person, a bank, a computer? Karim says it depends on what she buys and where. Markets are organised in two main ways: some run through <strong>dealers</strong>, others through <strong>auctions</strong> that match buyers with sellers.</p>',
          '<h3>من في الطرف الآخر من صفقتك؟</h3><p>تتساءل نور: من يبيعها السهم فعلًا حين تضغط «شراء»؟ شخص أم بنك أم حاسوب؟ يقول كريم إن ذلك يعتمد على ما تشتريه وأين. تُنظَّم الأسواق بطريقتين رئيسيتين: بعضها يعمل عبر <strong>المتعاملين</strong>، وبعضها عبر <strong>مزادات</strong> تطابق المشترين مع البائعين.</p>',
        )),
        sort(
          L('Dealer market or auction market?', 'سوق متعاملين أم سوق مزاد؟'),
          [L('Dealer', 'متعاملون'), L('Auction', 'مزاد')],
          [
            [L('A bank’s bond desk quotes a price and sells from its own stock', 'مكتب السندات في بنك يعرض سعرًا ويبيع من مخزونه'), 0],
            [L('An exchange matches buyers’ and sellers’ orders by price', 'بورصة تطابق أوامر المشترين والبائعين حسب السعر'), 1],
            [L('A currency trader offers to buy or sell euros at two prices', 'متداول عملات يعرض شراء اليورو أو بيعه بسعرين'), 0],
            [L('An opening auction sets one price from all the orders in', 'مزاد افتتاح يحدد سعرًا واحدًا من كل الأوامر الواردة'), 1],
          ],
          L(
            'Dealers trade from their own inventory and earn the spread. In an auction, buyers’ and sellers’ orders meet each other directly.',
            'المتعاملون يتداولون من مخزونهم ويربحون الفارق. وفي المزاد تلتقي أوامر المشترين والبائعين مباشرة.',
          ),
        ),
        html(L(
          '<p>In a <strong>dealer market</strong>, dealers, also called market makers, quote a bid and an ask and trade from their own inventory. They earn the spread and carry the risk of holding stock. Most bonds and currencies trade this way. In an <strong>auction market</strong>, orders meet directly and are matched by price, then by time. Most stock exchanges work like this, with market makers adding quotes.</p>',
          '<p>في <strong>سوق المتعاملين</strong> (<span lang="en">Dealer Market</span>)، يعرض المتعاملون، ويُسمَّون أيضًا صانعي السوق، سعر طلب وسعر عرض ويتداولون من مخزونهم. يربحون الفارق ويتحملون خطر الاحتفاظ بالمخزون. ومعظم السندات (<span lang="en">Bonds</span>) والعملات تُتداول هكذا. وفي <strong>سوق المزاد</strong> (<span lang="en">Auction Market</span>) تلتقي الأوامر مباشرة وتُطابَق حسب السعر ثم الوقت. ومعظم بورصات الأسهم (<span lang="en">Stocks</span>) تعمل هكذا، مع صانعي سوق يضيفون عروضهم.</p>',
        )),
        html(L(
          '<p>Trading floors full of shouting brokers have given way to computers. <strong>Algorithmic trading</strong> uses programs to place orders: a pension fund may slice one big order into thousands of small ones. <strong>High-frequency trading</strong> firms trade in millionths of a second, earning tiny amounts on huge volumes. They narrow spreads in calm times, but can vanish in a panic, as in the 2010 “flash crash”, when US shares plunged and rebounded within minutes.</p>',
          '<p>قاعات التداول المليئة بالوسطاء الصاخبين أفسحت المجال للحواسيب. <strong>التداول الخوارزمي</strong> (<span lang="en">Algorithmic Trading</span>) يستخدم برامج لإرسال الأوامر: قد يقسّم صندوق تقاعد أمرًا كبيرًا واحدًا إلى آلاف الأوامر الصغيرة. وشركات <strong>التداول عالي التردد</strong> (<span lang="en">High-frequency Trading</span>) تتداول في أجزاء من المليون من الثانية، وتربح مبالغ ضئيلة على أحجام هائلة. تضيّق الفوارق في الأوقات الهادئة، لكنها قد تختفي في الذعر، كما في «الانهيار الخاطف» عام 2010، حين هوت الأسهم الأمريكية ثم ارتدت خلال دقائق.</p>',
        )),
        diagram({
          fig: L('Illustration', 'توضيح'),
          title: L('How long one trade takes, in seconds', 'كم تستغرق صفقة واحدة بالثواني'),
          src: '/diagrams/mk-speed.svg',
          alt: L(
            'Bar chart on a log scale: a person clicking takes about 1 second, an ordinary trading program about 0.001, a high-frequency trader about 0.000001.',
            'رسم بالأعمدة بمقياس لوغاريتمي: شخص يضغط يستغرق نحو ثانية، وبرنامج تداول عادي نحو 0.001، ومتداول عالي التردد نحو 0.000001.',
          ),
          caption: L('1: a person. 2: an ordinary program. 3: a high-frequency trader. Each step is a thousand times faster. Rough orders of size.', '1: شخص. 2: برنامج عادي. 3: متداول عالي التردد. كل خطوة أسرع ألف مرة. مقادير تقريبية.'),
        }),
        box('keypoint', L('Dark pools', 'التجمعات المظلمة'), L(
          'Dark pools are private venues where big investors trade without showing their orders first, so others cannot trade ahead of them. Trades are reported only afterwards. They help large orders, but they leave the public price with less information, so regulators watch them closely.',
          'التجمعات المظلمة منصات خاصة يتداول فيها كبار المستثمرين دون أن يُظهروا أوامرهم مسبقًا، كي لا يسبقهم الآخرون إليها. ولا تُعلن الصفقات إلا بعد إتمامها. إنها تفيد الأوامر الكبيرة، لكنها تترك السعر العلني بمعلومات أقل، لذا يراقبها المنظمون عن كثب.',
        )),
        keyIdea(L(
          '<p><strong>Dealers</strong> trade from their own stock and earn the spread; <strong>auction markets</strong> match buyers and sellers directly. Today most trading is electronic, much of it by algorithms.</p>',
          '<p><strong>المتعاملون</strong> يتداولون من مخزونهم ويربحون الفارق؛ و<strong>أسواق المزاد</strong> تطابق المشترين والبائعين مباشرة. واليوم معظم التداول إلكتروني، وكثير منه بالخوارزميات.</p>',
        )),
        exercise('invm-q007'),
        exercise('invm-q008'),
        exercise('invm-q009'),
        html(L(
          '<h3>Borrowing to buy, and selling what you do not own</h3><p>Karim has <strong>10,000</strong>. His broker offers to lend him another <strong>10,000</strong>, so he can buy 20,000 of shares. “Twice the shares, twice the gains,” he says. Noor asks about the other direction. A few months later the shares are down <strong>25%</strong>.</p>',
          '<h3>الاقتراض للشراء، وبيع ما لا تملك</h3><p>لدى كريم <strong>10,000</strong>. يعرض وسيطه إقراضه <strong>10,000</strong> أخرى، ليشتري أسهمًا بـ20,000. يقول: «ضعف الأسهم، ضعف المكاسب». وتسأله نور عن الاتجاه الآخر. وبعد بضعة أشهر تنخفض الأسهم <strong>25%</strong>.</p>',
        )),
        predict(
          L('What is left of Karim’s own 10,000?', 'ماذا يتبقى من الـ10,000 الخاصة بكريم؟'),
          [L('7,500, down 25%', '7,500، بانخفاض 25%'), L('5,000, down 50%', '5,000، بانخفاض 50%'), L('8,750, down 12.5%', '8,750، بانخفاض 12.5%')],
          1,
          L(
            '5,000. His shares are now worth 15,000, and he still owes the 10,000 loan, plus interest. A 25% fall halved his own money. (Illustrative figures.)',
            '5,000. أسهمه تساوي الآن 15,000، وما زال مدينًا بالقرض البالغ 10,000، إضافة إلى الفائدة. هبوط 25% قسم ماله الخاص إلى النصف. (أرقام توضيحية.)',
          ),
        ),
        html(L(
          '<p><strong>Buying on margin</strong> means borrowing from your broker to buy more than your cash allows. It is <strong>leverage</strong>: with half the money borrowed, every move in the shares hits your own money twice as hard, and you pay interest on the loan. A 25% rise would turn Karim’s 10,000 into 15,000; a 25% fall cuts it to 5,000.</p>',
          '<p><strong>الشراء بالهامش</strong> (<span lang="en">Buying on Margin</span>) يعني الاقتراض من وسيطك لتشتري أكثر مما يسمح به نقدك. إنه <strong>رافعة مالية</strong> (<span lang="en">Leverage</span>): حين يكون نصف المال مقترضًا، تضرب كل حركة في الأسهم مالك الخاص بقوة مضاعفة، وتدفع فائدة على القرض. ارتفاع 25% يحوّل الـ10,000 لدى كريم إلى 15,000؛ وهبوط 25% يخفضها إلى 5,000.</p>',
        )),
        diagram({
          fig: L('Illustration', 'توضيح'),
          title: L('Karim’s own 10,000 after a 25% move', 'الـ10,000 الخاصة بكريم بعد حركة 25%'),
          src: '/diagrams/mk-margin.svg',
          alt: L(
            'Grouped bars: after a 25% fall, 7,500 without borrowing and 5,000 on margin; after a 25% rise, 12,500 without borrowing and 15,000 on margin.',
            'أعمدة مجمّعة: بعد هبوط 25%، تبقى 7,500 دون اقتراض و5,000 بالهامش؛ وبعد ارتفاع 25%، تصبح 12,500 دون اقتراض و15,000 بالهامش.',
          ),
          caption: L('Move in the shares. Light: no borrowing. Dark: 10,000 borrowed. Dashed: the 10,000 he started with. Before interest; illustrative figures.', 'حركة الأسهم. الفاتح: دون اقتراض. الداكن: 10,000 مقترضة. المتقطع: الـ10,000 التي بدأ بها. قبل الفائدة؛ أرقام توضيحية.'),
        }),
        formula('Margin = (value of shares − loan) ÷ value of shares', L(
          'Your own share of the account. Karim after the fall: (15,000 − 10,000) ÷ 15,000 ≈ 33%. Brokers set a minimum, often from 25% to 30%; below it comes a margin call.',
          'حصتك الخاصة من الحساب. كريم بعد الهبوط: (15,000 − 10,000) ÷ 15,000 ≈ 33%. يضع الوسطاء حدًا أدنى، غالبًا من 25% إلى 30%؛ وتحته يأتي طلب تغطية الهامش.',
        )),
        html(L(
          '<p>A <strong>margin call</strong> means: add cash, or the broker sells your shares, often at the worst moment. <strong>Short selling</strong> is the mirror image: you borrow shares, sell them, and hope to buy them back cheaper. Short at 50 and the price falls to 40, you gain 10; if it climbs to 80, you lose 30. Since a price can keep rising, the possible loss has no limit.</p>',
          '<p><strong>طلب تغطية الهامش</strong> (<span lang="en">Margin Call</span>) يعني: أضِف نقدًا، وإلا باع الوسيط أسهمك، غالبًا في أسوأ لحظة. و<strong>البيع على المكشوف</strong> (<span lang="en">Short Selling</span>) صورته المعكوسة: تقترض أسهمًا وتبيعها، وتأمل أن تعيد شراءها بأرخص. إن بعت على المكشوف عند 50 وهبط السعر إلى 40، تربح 10؛ وإن صعد إلى 80، تخسر 30. ولأن السعر قد يواصل الصعود، فلا حد للخسارة الممكنة.</p>',
        )),
        box('keypoint', L('Why short sellers matter', 'لماذا يهم البائعون على المكشوف'), L(
          'Short sellers pay to borrow the shares and must cover any dividends, so they need to be right fairly soon. They are often unpopular, but they hunt for overpriced or fraudulent companies, and their selling pulls prices towards value. Some countries ban shorting in a crisis; critics say bans raise trading costs without stopping falls.',
          'يدفع البائعون على المكشوف ثمن اقتراض الأسهم ويغطّون أي توزيعات، لذا عليهم أن يصيبوا قريبًا نسبيًا. كثيرًا ما يُكرهون، لكنهم يبحثون عن الشركات المبالغ في سعرها أو المحتالة، وبيعهم يقرّب الأسعار من القيمة. وتحظر بعض الدول البيع على المكشوف في الأزمات؛ ويقول المنتقدون إن الحظر يرفع تكاليف التداول دون أن يوقف الهبوط.',
        )),
        keyIdea(L(
          '<p><strong>Margin</strong> magnifies gains and losses and can force you to sell at the bottom; a <strong>short sale</strong> profits from a fall, but its loss has no limit.</p>',
          '<p><strong>الهامش</strong> يضخّم المكاسب والخسائر وقد يجبرك على البيع في القاع؛ و<strong>البيع على المكشوف</strong> يربح من الهبوط، لكن خسارته بلا حد.</p>',
        )),
        exercise('invm-q010'),
        exercise('invm-q011'),
        exercise('invm-q012'),
        takeaways([
          L('Dealers trade from their own stock and earn the spread; auctions match buyers and sellers.', 'المتعاملون يتداولون من مخزونهم ويربحون الفارق، والمزادات تطابق المشترين والبائعين.'),
          L('Most trading today is electronic, much of it by algorithms.', 'معظم التداول اليوم إلكتروني، وكثير منه بالخوارزميات.'),
          L('Margin magnifies losses and can force a sale at the bottom.', 'الهامش يضخّم الخسائر وقد يجبرك على البيع في القاع.'),
          L('A short sale profits from a fall, but its loss has no limit.', 'البيع على المكشوف يربح من الهبوط، لكن خسارته بلا حد.'),
        ]),
      ],
    }),
  ],
  questions,
}
