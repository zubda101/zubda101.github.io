// Original course content. Companies are fictional and every figure is an illustration, not a recommendation.
// Markets and assets, unit 8: bonds up close. Noor (نور) follows her savings through the financial system; Karim
// (كريم) prices bills and bonds and meets credit risk.
import type { Module } from '../../types'
import { L, box, cover, diagram, exercise, formula, html, keyIdea, mcq, myth, objectives, predict, section, sort, table, takeaways } from '../../helpers'

const W = 'fixed-income'
const P = 'invf'

const questions = [
  mcq(P, W, 1, 'system',
    L('Which of these is a real asset?', 'أي مما يلي أصل حقيقي؟'),
    [L('A machine in a factory', 'آلة في مصنع'), L('A share in the factory’s owner', 'سهم في الشركة المالكة للمصنع'), L('A bank deposit', 'وديعة مصرفية')], 0,
    L('Real assets produce goods and services. Shares, bonds and deposits are financial assets: claims on real assets or on the income they make.', 'الأصول الحقيقية تنتج السلع والخدمات. أما الأسهم والسندات والودائع فأصول مالية: حقوق على الأصول الحقيقية أو على الدخل الذي تحققه.')),
  mcq(P, W, 2, 'system',
    L('What does the financial system mainly do?', 'ما الدور الرئيسي للنظام المالي؟'),
    [L('Moves savings to people and firms who can put them to work', 'ينقل المدخرات إلى الأفراد والشركات القادرين على تشغيلها'), L('Prints money for savers', 'يطبع النقود للمدخرين'), L('Guarantees every investment', 'يضمن كل استثمار')], 0,
    L('Markets and intermediaries such as banks and funds connect savers with borrowers: a deposit can become a bakery’s new oven.', 'الأسواق والوسطاء مثل البنوك والصناديق يربطون المدخرين بالمقترضين: قد تصبح الوديعة فرنًا جديدًا لمخبز.')),
  mcq(P, W, 3, 'money-market',
    L('Money market instruments such as treasury bills are…', 'أدوات سوق النقد مثل أذونات الخزانة هي…'),
    [L('Short-term, usually safe and easy to sell', 'قصيرة الأجل، وعادةً آمنة وسهلة البيع'), L('Long-term and very risky', 'طويلة الأجل وعالية المخاطر جدًا'), L('Shares in banks', 'أسهم في البنوك')], 0,
    L('They lend for less than a year, mostly to governments, banks and large firms, so they sit close to cash.', 'تُقرض لأقل من سنة، غالبًا للحكومات والبنوك والشركات الكبرى، فهي قريبة من النقد.')),
  mcq(P, W, 4, 'zero',
    L('A one-year bill pays 1,000 at the end and costs 960 today. Its yield is about…', 'إذن لمدة سنة يدفع 1,000 في نهايتها ويكلّف اليوم 960. عائده نحو…'),
    [L('4.2%', '4.2%'), L('4%', '4%'), L('9.6%', '9.6%')], 0,
    L('You earn 40 on 960 paid in: 40 ÷ 960 ≈ 4.2%. Dividing by the 1,000 face value would understate it.', 'تربح 40 على 960 دفعتها: 40 ÷ 960 ≈ 4.2%. والقسمة على القيمة الاسمية 1,000 تُظهره أقل من حقيقته.')),
  mcq(P, W, 5, 'zero',
    L('Yields rise from 5% to 6%. Which zero-coupon bond loses the most?', 'ترتفع العوائد من 5% إلى 6%. أي سند صفري الكوبون يخسر أكثر؟'),
    [L('One that pays in 30 years', 'سند يدفع بعد 30 سنة'), L('One that pays in 10 years', 'سند يدفع بعد 10 سنوات'), L('One that pays in 1 year', 'سند يدفع بعد سنة')], 0,
    L('The single payment is discounted once for every year of waiting, so the longest bond is hit hardest: about 25% against 9% and 1%.', 'الدفعة الوحيدة تُخصم مرة عن كل سنة انتظار، فيتأثر السند الأطول أكثر: نحو 25% مقابل 9% و1%.')),
  mcq(P, W, 6, 'coupon',
    L('A bond pays a 6% coupon while similar bonds yield 4%. It trades…', 'سند يدفع كوبونًا 6% بينما تعطي السندات المماثلة عائدًا 4%. يُتداول…'),
    [L('Above its face value', 'فوق قيمته الاسمية'), L('At its face value', 'عند قيمته الاسمية'), L('Below its face value', 'تحت قيمته الاسمية')], 0,
    L('Its payments beat what the market offers, so buyers pay extra for it: a premium. At the end the price returns to face value.', 'دفعاته تتفوق على ما يعرضه السوق، فيدفع المشترون مبلغًا إضافيًا مقابله: علاوة. وفي النهاية يعود السعر إلى القيمة الاسمية.')),
  mcq(P, W, 7, 'coupon',
    L('The yield to maturity of a bond is…', 'العائد حتى الاستحقاق لسند ما هو…'),
    [L('The rate that makes the present value of its payments equal its price', 'المعدل الذي يجعل القيمة الحالية لدفعاته تساوي سعره'), L('The coupon divided by the face value', 'الكوبون مقسومًا على القيمة الاسمية'), L('The rate the central bank sets', 'المعدل الذي يحدده البنك المركزي')], 0,
    L('It is the return a buyer earns by holding to the end, counting both the coupons and the move of the price to face value, if every payment arrives.', 'هو العائد الذي يحققه المشتري إن احتفظ بالسند حتى نهايته، محتسبًا الكوبونات وتحرّك السعر نحو القيمة الاسمية، إن وصلت كل الدفعات.')),
  mcq(P, W, 8, 'coupon',
    L('When market yields fall, the prices of existing bonds…', 'عندما تنخفض عوائد السوق، فإن أسعار السندات القائمة…'),
    [L('Rise', 'ترتفع'), L('Fall', 'تنخفض'), L('Do not change', 'لا تتغير')], 0,
    L('Their fixed payments are discounted at a lower rate, so they are worth more. Price and yield always move in opposite directions.', 'دفعاتها الثابتة تُخصم بمعدل أقل، فتساوي أكثر. السعر والعائد يتحركان دائمًا في اتجاهين متعاكسين.')),
  mcq(P, W, 9, 'credit',
    L('Why does a company’s bond usually yield more than a government bond of the same length?', 'لماذا يعطي سند الشركة عادةً عائدًا أعلى من سند حكومي بالمدة نفسها؟'),
    [L('To pay buyers for the risk that the company defaults', 'لتعويض المشترين عن خطر تعثّر الشركة'), L('Companies are more generous', 'الشركات أكثر سخاءً'), L('Company bonds never fall in price', 'سندات الشركات لا تنخفض أسعارها أبدًا')], 0,
    L('A company can run out of money and miss payments. The extra yield, the credit spread, is the price of that risk.', 'قد ينفد مال الشركة فتتخلف عن الدفعات. والعائد الإضافي، أي هامش الائتمان، هو ثمن هذا الخطر.')),
  mcq(P, W, 10, 'credit',
    L('Mortgage-backed securities carry an extra risk. When interest rates fall…', 'تحمل الأوراق المالية المدعومة بالرهون العقارية خطرًا إضافيًا. عندما تنخفض أسعار الفائدة…'),
    [L('Homeowners repay early, and investors must reinvest at the lower rates', 'يسدد أصحاب المنازل مبكرًا، فيضطر المستثمرون لإعادة الاستثمار بالمعدلات الأدنى'), L('Homeowners stop paying', 'يتوقف أصحاب المنازل عن الدفع'), L('The payments go up', 'ترتفع الدفعات')], 0,
    L('Cheaper loans let homeowners refinance, so investors get their money back exactly when it earns less elsewhere: prepayment risk.', 'القروض الأرخص تتيح لأصحاب المنازل إعادة التمويل، فيستعيد المستثمرون مالهم في الوقت الذي يربح فيه أقل في أي مكان آخر: خطر السداد المبكر.')),
  mcq(P, W, 11, 'credit',
    L('A government that borrows in a foreign currency…', 'الحكومة التي تقترض بعملة أجنبية…'),
    [L('Can run short of that currency and default', 'قد ينفد منها ما يكفي من تلك العملة فتتعثر'), L('Can always print the money to repay', 'تستطيع دائمًا طباعة النقود للسداد'), L('Never pays a credit spread', 'لا تدفع أبدًا هامش ائتمان')], 0,
    L('It cannot print another country’s money. If its own currency falls, the debt grows in local terms and default becomes possible.', 'لا تستطيع طباعة نقود بلد آخر. وإن هبطت عملتها، يكبر الدين بالعملة المحلية ويصبح التعثر ممكنًا.')),
]

export const fixedIncome: Module = {
  id: W,
  courseId: 'investing',
  order: 8,
  cover: cover(
    L('Markets and assets · Module 8', 'الأسواق والأصول · الوحدة 8'),
    L('Bonds up close', 'السندات عن قرب'),
    L('≈ 25 min', '≈ 25 دقيقة'),
  ),
  sections: [
    section({
      id: 'financial-system',
      lessons: ['financial-system'],
      label: L('Lesson 1', 'الدرس 1'),
      nav: L('The financial system and bills', 'النظام المالي والأذونات'),
      title: L('Where savings go, and bonds that pay once', 'إلى أين تذهب المدخرات، وسندات تدفع مرة واحدة'),
      standfirst: L('Real and financial assets, the money market, and how to price a single future payment.', 'الأصول الحقيقية والمالية، وسوق النقد، وكيف تسعّر دفعة مستقبلية واحدة.'),
      blocks: [
        objectives([
          L('The difference between real assets and financial assets', 'الفرق بين الأصول الحقيقية والأصول المالية'),
          L('How the financial system moves savings to those who can use them', 'كيف ينقل النظام المالي المدخرات إلى من يستطيع تشغيلها'),
          L('What the money market lends: bills, certificates of deposit, commercial paper and repos', 'ما يُقرضه سوق النقد: الأذونات وشهادات الإيداع والأوراق التجارية والريبو'),
          L('How to price a zero-coupon bond, and why long ones move more', 'كيف تسعّر سندًا صفري الكوبون، ولماذا تتحرك السندات الطويلة أكثر'),
        ]),
        html(L(
          '<h3>Where your savings go</h3><p>Noor keeps her emergency fund at the bank. One morning she sees her local baker unloading a shiny new oven. “Your savings helped pay for that,” Karim jokes. He is half right: the bank lent the baker money that savers like Noor had deposited. So what does each of them own?</p>',
          '<h3>إلى أين تذهب مدخراتك</h3><p>تحتفظ نور بصندوق طوارئها في البنك. وذات صباح ترى الخبّاز في حيّها يُنزل فرنًا جديدًا لامعًا. يمازحها كريم: «مدخراتك ساعدت في دفع ثمنه». وهو محق جزئيًا: فالبنك أقرض الخبّاز مالًا أودعه مدخرون مثل نور. فماذا يملك كل منهم؟</p>',
        )),
        sort(
          L('Real asset or financial asset?', 'أصل حقيقي أم أصل مالي؟'),
          [L('Real asset', 'أصل حقيقي'), L('Financial asset', 'أصل مالي')],
          [
            [L('The baker’s new oven', 'فرن الخبّاز الجديد'), 0],
            [L('Noor’s bank deposit', 'وديعة نور في البنك'), 1],
            [L('The bank’s loan to the baker', 'قرض البنك للخبّاز'), 1],
            [L('The bakery’s delivery van', 'شاحنة توصيل المخبز'), 0],
          ],
          L(
            'The oven and the van make bread and deliver it: they are real assets. The deposit and the loan are claims on money: financial assets.',
            'الفرن والشاحنة يصنعان الخبز ويوصلانه: إنهما أصلان حقيقيان. أما الوديعة والقرض فحقوق على مال: أصول مالية.',
          ),
        ),
        html(L(
          '<p><strong>Real assets</strong> produce goods and services: land, buildings, machines, and the know-how of the people using them. <strong>Financial assets</strong> are claims on real assets or on the income they make: shares, bonds, deposits and loans. A country’s wealth is its real assets; financial assets decide who owns them and who gets paid.</p>',
          '<p><strong>الأصول الحقيقية</strong> (<span lang="en">Real Assets</span>) تنتج السلع والخدمات: الأرض والمباني والآلات، ومعرفة من يستخدمونها. أما <strong>الأصول المالية</strong> (<span lang="en">Financial Assets</span>) فحقوق على الأصول الحقيقية أو على الدخل الذي تحققه: الأسهم (<span lang="en">Stocks</span>) والسندات (<span lang="en">Bonds</span>) والودائع والقروض. ثروة البلد هي أصوله الحقيقية؛ والأصول المالية تحدد من يملكها ومن يتقاضى دخلها.</p>',
        )),
        html(L(
          '<p>The <strong>financial system</strong> connects savers who have spare money with borrowers who can put it to work. Sometimes directly, through markets where companies and governments sell shares and bonds. Often through <strong>intermediaries</strong>: banks, insurers, pension funds and investment funds pool many savers’ money, then lend or invest it.</p>',
          '<p><strong>النظام المالي</strong> يربط المدخرين الذين لديهم مال فائض بالمقترضين القادرين على تشغيله. أحيانًا مباشرة، عبر أسواق تبيع فيها الشركات والحكومات الأسهم والسندات. وكثيرًا عبر <strong>الوسطاء</strong>: البنوك وشركات التأمين وصناديق التقاعد وصناديق الاستثمار تجمع أموال مدخرين كثيرين، ثم تُقرضها أو تستثمرها.</p>',
        )),
        diagram({
          fig: L('Illustration', 'توضيح'),
          title: L('From savers to a borrower, through a bank', 'من المدخرين إلى المقترض عبر البنك'),
          src: '/diagrams/fi-system.svg',
          alt: L(
            'Savers deposit 100 at a bank, which lends 100 to a business. The business pays the bank 6% interest; the bank pays savers 2%.',
            'يودع المدخرون 100 في بنك، فيقرض البنك 100 لشركة. تدفع الشركة للبنك فائدة 6%؛ ويدفع البنك للمدخرين 2%.',
          ),
          caption: L('Left: savers. Middle: the bank. Right: a business. The gap between 6% and 2% pays for the bank’s costs and its bad loans. Illustrative figures.', 'يسارًا: المدخرون. في الوسط: البنك. يمينًا: شركة. الفرق بين 6% و2% يغطي تكاليف البنك وقروضه المتعثرة. أرقام توضيحية.'),
        }),
        html(L(
          '<p>Lending for less than a year happens in the <strong>money market</strong>. Its instruments are short, usually safe and easy to sell, so they sit close to cash. Money market funds hold them and pay a rate near the central bank’s. Four you will meet:</p>',
          '<p>الإقراض لأقل من سنة يجري في <strong>سوق النقد</strong> (<span lang="en">Money Market</span>). أدواته قصيرة الأجل، وعادةً آمنة وسهلة البيع، فهي قريبة من النقد. وصناديق سوق النقد تحتفظ بها وتدفع معدلًا قريبًا من معدل البنك المركزي. إليك أربعًا منها:</p>',
        )),
        table(
          [L('Instrument', 'الأداة'), L('Who borrows', 'من يقترض'), L('How long', 'المدة')],
          [
            [L('Treasury bill', 'إذن الخزانة'), L('The government', 'الحكومة'), L('Up to a year', 'حتى سنة')],
            [L('Certificate of deposit (CD)', 'شهادة الإيداع'), L('A bank', 'بنك'), L('Months', 'أشهر')],
            [L('Commercial paper', 'الأوراق التجارية'), L('A large company', 'شركة كبيرة'), L('Days to months', 'من أيام إلى أشهر')],
            [L('Repurchase agreement (repo)', 'اتفاقية إعادة الشراء (الريبو)'), L('Banks and dealers, against bonds as security', 'البنوك والمتعاملون، بضمان سندات'), L('Overnight to weeks', 'من ليلة إلى أسابيع')],
          ],
        ),
        keyIdea(L(
          '<p><strong>Real assets</strong> make the income; <strong>financial assets</strong> are claims on it. The financial system moves savings to whoever can put them to work.</p>',
          '<p><strong>الأصول الحقيقية</strong> تصنع الدخل؛ و<strong>الأصول المالية</strong> حقوق عليه. والنظام المالي ينقل المدخرات إلى من يستطيع تشغيلها.</p>',
        )),
        exercise('invf-q001'),
        exercise('invf-q002'),
        exercise('invf-q003'),
        html(L(
          '<h3>Bills, notes and bonds that pay once</h3><p>Karim buys his first government security: a one-year <strong>treasury bill</strong> that will pay <strong>1,000</strong> in a year. He pays <strong>952</strong> for it today. “But it pays no interest,” he says, puzzled. Noor points at the price: the 48 gap is his return.</p>',
          '<h3>أذونات وسندات تدفع مرة واحدة</h3><p>يشتري كريم أول ورقة مالية حكومية: <strong>إذن خزانة</strong> (<span lang="en">Treasury Bill</span>) لمدة سنة سيدفع <strong>1,000</strong> بعد عام. ويدفع ثمنه اليوم <strong>952</strong>. يقول متحيرًا: «لكنه لا يدفع فائدة». تشير نور إلى السعر: الفرق البالغ 48 هو عائده.</p>',
        )),
        predict(
          L('What yearly return does Karim earn on the bill?', 'ما العائد السنوي الذي يحققه كريم من الإذن؟'),
          [L('About 4.8%', 'نحو 4.8%'), L('About 5%', 'نحو 5%'), L('About 9.5%', 'نحو 9.5%')],
          1,
          L(
            'About 5%: he earns 48 on the 952 he paid in, and 48 ÷ 952 ≈ 5.04%. Dividing by 1,000 would understate it. (Illustrative figures.)',
            'نحو 5%: يربح 48 على 952 دفعها، و48 ÷ 952 ≈ 5.04%. والقسمة على 1,000 تُظهره أقل من حقيقته. (أرقام توضيحية.)',
          ),
        ),
        html(L(
          '<p>Governments borrow by selling IOUs named by their length: <strong>bills</strong> run up to a year, <strong>notes</strong> from about two to ten years, and <strong>bonds</strong> longer. The United States calls them Treasury bills, notes and bonds; other countries use other names. Bills pay no interest: they are sold below their face value and repaid at face value.</p>',
          '<p>تقترض الحكومات ببيع سندات دين تُسمّى حسب مدتها: <strong>الأذونات</strong> حتى سنة، و<strong>السندات المتوسطة</strong> من سنتين إلى عشر سنوات تقريبًا، و<strong>السندات الطويلة</strong> لمدد أطول. في الولايات المتحدة تُسمّى أذونات الخزانة وسنداتها؛ وتستخدم بلدان أخرى أسماء أخرى. والأذونات لا تدفع فائدة: تُباع بأقل من قيمتها الاسمية وتُسدَّد بقيمتها الاسمية.</p>',
        )),
        formula('Price = face ÷ (1 + y) ^ n', L(
          'The price of a zero-coupon bond: y is its yield and n the years until it pays. Example: 1,000 ÷ 1.05 ^ 10 ≈ 614.',
          'سعر السند صفري الكوبون: y عائده وn عدد السنوات حتى يدفع. مثال: 1,000 ÷ 1.05 ^ 10 ≈ 614.',
        )),
        html(L(
          '<p>Any bond that pays only once, at the end, is a <strong>zero-coupon bond</strong>. Its price is simply the present value of that one payment. The longer the wait, the lower the price, and the more it moves when yields change. If yields rise from 5% to 6%, a one-year zero barely moves, but a thirty-year zero loses a quarter of its value.</p>',
          '<p>كل سند يدفع مرة واحدة فقط، في نهايته، هو <strong>سند صفري الكوبون</strong> (<span lang="en">Zero-coupon Bond</span>). سعره ببساطة القيمة الحالية لتلك الدفعة الوحيدة. كلما طال الانتظار انخفض السعر، وزاد تحركه حين تتغير العوائد. فإذا ارتفعت العوائد من 5% إلى 6%، بالكاد يتحرك سند صفري لسنة، أما سند صفري لثلاثين سنة فيخسر ربع قيمته.</p>',
        )),
        diagram({
          fig: L('Illustration', 'توضيح'),
          title: L('Yields rise from 5% to 6%: what zero-coupon bonds lose', 'العوائد ترتفع من 5% إلى 6%: ما تخسره السندات صفرية الكوبون'),
          src: '/diagrams/fi-zero.svg',
          alt: L(
            'Bar chart: a zero paying in 1 year loses 0.9%, in 10 years 9% and in 30 years 25%.',
            'رسم بالأعمدة: السند الصفري الذي يدفع بعد سنة يخسر 0.9%، وبعد 10 سنوات 9%، وبعد 30 سنة 25%.',
          ),
          caption: L('Years until the bond pays 1,000. Prices fall from 952 to 943, 614 to 558 and 231 to 174. Illustrative figures.', 'السنوات حتى يدفع السند 1,000. تنخفض الأسعار من 952 إلى 943، ومن 614 إلى 558، ومن 231 إلى 174. أرقام توضيحية.'),
        }),
        box('example', L('Example', 'مثال'), L(
          'A ten-year zero priced 614 for 1,000 yields 5% a year; priced 558, it yields 6%. Traders quote bonds by yield as often as by price, because a higher yield and a lower price are the same news told two ways. (Illustrative figures.)',
          'سند صفري لعشر سنوات سعره 614 مقابل 1,000 يعطي عائدًا 5% سنويًا؛ وبسعر 558 يعطي 6%. يسعّر المتداولون السندات بالعائد بقدر ما يسعّرونها بالسعر، لأن العائد الأعلى والسعر الأدنى خبر واحد يُروى بطريقتين. (أرقام توضيحية.)',
        )),
        keyIdea(L(
          '<p>A zero-coupon bond is worth the <strong>present value of its one payment</strong>; the longer it runs, the more its price moves when yields change.</p>',
          '<p>السند صفري الكوبون (<span lang="en">Coupon</span>) يساوي <strong>القيمة الحالية لدفعته الوحيدة</strong>؛ وكلما طالت مدته، زاد تحرك سعره حين تتغير العوائد.</p>',
        )),
        exercise('invf-q004'),
        exercise('invf-q005'),
        takeaways([
          L('Real assets make the income; financial assets are claims on it.', 'الأصول الحقيقية تصنع الدخل، والأصول المالية حقوق عليه.'),
          L('The money market lends for under a year.', 'سوق النقد يُقرض لأقل من سنة.'),
          L('A zero-coupon bond is worth the present value of its one payment.', 'السند صفري الكوبون يساوي القيمة الحالية لدفعته الوحيدة.'),
          L('The longer a bond runs, the more its price moves when yields change.', 'كلما طالت مدة السند، زاد تحرك سعره حين تتغير العوائد.'),
        ]),
      ],
    }),

    section({
      id: 'coupon-bonds',
      lessons: ['coupon-bonds'],
      label: L('Lesson 2', 'الدرس 2'),
      nav: L('Coupon bonds and credit risk', 'السندات ذات الكوبون ومخاطر الائتمان'),
      title: L('Pricing coupon bonds, and the risk of not being paid', 'تسعير السندات ذات الكوبون، وخطر ألا يُدفع لك'),
      standfirst: L('Why price and yield move apart, and what the extra yield on riskier bonds pays for.', 'لماذا يتحرك السعر والعائد في اتجاهين متعاكسين، وماذا يعوّض العائد الإضافي على السندات الأخطر.'),
      blocks: [
        objectives([
          L('How to price a bond that pays a coupon every year', 'كيف تسعّر سندًا يدفع كوبونًا كل عام'),
          L('Yield to maturity, and why price and yield move in opposite directions', 'العائد حتى الاستحقاق، ولماذا يتحرك السعر والعائد في اتجاهين متعاكسين'),
          L('Default risk and the credit spread', 'خطر التعثر وهامش الائتمان'),
          L('The extra risks in mortgage-backed securities and sovereign debt', 'المخاطر الإضافية في الأوراق المدعومة بالرهون والديون السيادية'),
        ]),
        html(L(
          '<h3>Pricing a bond that pays every year</h3><p>Noor finds a bond with <strong>three years</strong> left. It pays a <strong>5% coupon</strong>, 50 a year, and its 1,000 face value at the end. New bonds of the same quality now yield only <strong>4%</strong>. The seller wants more than 1,000 for it, and Noor wonders if that is fair.</p>',
          '<h3>تسعير سند يدفع كل عام</h3><p>تجد نور سندًا بقيت على استحقاقه <strong>ثلاث سنوات</strong>. يدفع <strong>كوبونًا 5%</strong>، أي 50 كل عام، وقيمته الاسمية 1,000 في النهاية. والسندات (<span lang="en">Bonds</span>) الجديدة بالجودة نفسها تعطي الآن <strong>4%</strong> فقط. يطلب البائع أكثر من 1,000 مقابله، وتتساءل نور هل هذا عادل.</p>',
        )),
        predict(
          L('What is a fair price for Noor’s bond, if similar bonds yield 4%?', 'ما السعر العادل لسند نور، إن كانت السندات المماثلة تعطي 4%؟'),
          [L('Below 1,000', 'أقل من 1,000'), L('Exactly 1,000', '1,000 بالضبط'), L('About 1,028', 'نحو 1,028'), L('About 1,150', 'نحو 1,150')],
          2,
          L(
            'About 1,028. It pays 10 a year more than a new 4% bond, so buyers pay a little extra for it, about the present value of those three extra payments. (Illustrative figures.)',
            'نحو 1,028. إنه يدفع 10 سنويًا أكثر من سند جديد بعائد 4%، فيدفع المشترون مبلغًا إضافيًا صغيرًا مقابله، يقارب القيمة الحالية لتلك الدفعات الإضافية الثلاث. (أرقام توضيحية.)',
          ),
        ),
        html(L(
          '<p>A <strong>coupon bond</strong> pays interest, the coupon, every year (often in two halves) and its face value at the end. Its price is the present value of all those payments, each discounted at the yield the market wants on similar bonds. For Noor’s bond: 50 ÷ 1.04 + 50 ÷ 1.04 ^ 2 + 1,050 ÷ 1.04 ^ 3 ≈ 1,027.75.</p>',
          '<p><strong>السند ذو الكوبون</strong> (<span lang="en">Coupon Bond</span>) يدفع فائدة، أي الكوبون (<span lang="en">Coupon</span>)، كل عام (غالبًا على دفعتين) وقيمته الاسمية في النهاية. سعره القيمة الحالية لكل هذه الدفعات، كل منها مخصومة بالعائد الذي يطلبه السوق على سندات مماثلة. لسند نور: 50 ÷ 1.04 + 50 ÷ 1.04 ^ 2 + 1,050 ÷ 1.04 ^ 3 ≈ 1,027.75.</p>',
        )),
        formula('Price = C ÷ (1 + y) + … + (C + F) ÷ (1 + y) ^ n', L(
          'C is the yearly coupon, F the face value, y the yield and n the years left. The last payment adds the face value to the coupon.',
          'حيث C الكوبون السنوي، وF القيمة الاسمية، وy العائد، وn السنوات المتبقية. الدفعة الأخيرة تضيف القيمة الاسمية إلى الكوبون.',
        )),
        html(L(
          '<p>Turn it around and you get the <strong>yield to maturity</strong> (YTM): the one rate that makes the discounted payments equal the price. It is what a buyer earns holding to the end, if every payment arrives. A bond paying more than the market rate trades above face value, at a premium; one paying less trades below, at a discount.</p>',
          '<p>اعكس المعادلة فتحصل على <strong>العائد حتى الاستحقاق</strong> (<span lang="en">Yield to Maturity</span>): المعدل الوحيد الذي يجعل الدفعات المخصومة تساوي السعر. وهو ما يربحه المشتري إن احتفظ بالسند حتى نهايته، إن وصلت كل الدفعات. والسند الذي يدفع أكثر من معدل السوق يُتداول فوق قيمته الاسمية، بعلاوة؛ والذي يدفع أقل يُتداول تحتها، بخصم.</p>',
        )),
        diagram({
          fig: L('Illustration', 'توضيح'),
          title: L('One bond, five market yields', 'سند واحد وخمسة عوائد للسوق'),
          src: '/diagrams/fi-coupon.svg',
          alt: L(
            'Line chart: the 5% three-year bond is priced 1,057 at a 3% yield, 1,028 at 4%, 1,000 at 5%, 973 at 6% and 948 at 7%.',
            'رسم خطي: السند ذو الكوبون 5% لثلاث سنوات سعره 1,057 عند عائد 3%، و1,028 عند 4%، و1,000 عند 5%، و973 عند 6%، و948 عند 7%.',
          ),
          caption: L('Market yield for similar bonds. Dashed: the 1,000 face value. A 5% coupon on 1,000, three years left. Illustrative figures.', 'عائد السوق للسندات المماثلة. الخط المتقطع: القيمة الاسمية 1,000. كوبون 5% على 1,000 وثلاث سنوات متبقية. أرقام توضيحية.'),
        }),
        box('mistake', L('Common mistake', 'خطأ شائع'), L(
          'Taking the current yield for the whole return. Coupon ÷ price, 50 ÷ 1,027.75 ≈ 4.9%, ignores that Noor’s 1,027.75 shrinks to 1,000 by the end. The yield to maturity, 4%, counts both the coupons and that loss of the premium.',
          'اعتبار العائد الجاري هو العائد كله. الكوبون ÷ السعر، 50 ÷ 1,027.75 ≈ 4.9%، يتجاهل أن الـ1,027.75 التي دفعتها نور ستنكمش إلى 1,000 في النهاية. أما العائد حتى الاستحقاق، 4%، فيحتسب الكوبونات وخسارة تلك العلاوة معًا.',
        )),
        keyIdea(L(
          '<p>A bond’s price is the present value of its coupons and face value, so <strong>price and yield move in opposite directions</strong>.</p>',
          '<p>سعر السند هو القيمة الحالية لكوبوناته وقيمته الاسمية، لذا <strong>يتحرك السعر والعائد في اتجاهين متعاكسين</strong>.</p>',
        )),
        exercise('invf-q006'),
        exercise('invf-q007'),
        exercise('invf-q008'),
        html(L(
          '<h3>When the borrower might not pay</h3><p>Karim compares two five-year bonds. The government’s yields <strong>4%</strong>. One from <strong>Desert Tech (fictional)</strong>, a young company with large debts, yields <strong>7%</strong>. “Same length, three points more,” he says, ready to buy. Noor asks why anyone would still buy the government bond.</p>',
          '<h3>حين قد لا يدفع المقترض</h3><p>يقارن كريم بين سندين لخمس سنوات. سند الحكومة يعطي <strong>4%</strong>. وسند من <strong>ديزرت تك (خيالية)</strong>، وهي شركة ناشئة مثقلة بالديون، يعطي <strong>7%</strong>. يقول وهو مستعد للشراء: «المدة نفسها وثلاث نقاط إضافية». تسأله نور: لماذا إذن ما زال أحد يشتري سند الحكومة؟</p>',
        )),
        myth(
          L('A bond with a higher yield is simply a better deal.', 'السند ذو العائد الأعلى صفقة أفضل ببساطة.'),
          false,
          L(
            'The extra yield pays for the chance that Desert Tech misses payments or repays less. If it defaults, Karim can lose far more than the extra three points.',
            'العائد الإضافي ثمن احتمال أن تتخلف ديزرت تك عن الدفعات أو تسدد أقل. وإن تعثرت، قد يخسر كريم أكثر بكثير من النقاط الثلاث الإضافية.',
          ),
        ),
        html(L(
          '<p>Companies borrow by issuing <strong>corporate bonds</strong>. Unlike a government that issues its own currency, a company can run out of money and <strong>default</strong>. Buyers want extra yield for that risk, the <strong>credit spread</strong>: here 7% − 4% = 3 points. Rating agencies grade each borrower, and lower grades must pay wider spreads.</p>',
          '<p>تقترض الشركات بإصدار <strong>سندات الشركات</strong> (<span lang="en">Corporate Bonds</span>). وبخلاف حكومة تُصدر عملتها، قد ينفد مال الشركة <strong>فتتعثر</strong>. يطلب المشترون عائدًا إضافيًا مقابل هذا الخطر، هو <strong>هامش الائتمان</strong> (<span lang="en">Credit Spread</span>): هنا 7% − 4% = 3 نقاط. وتمنح وكالات التصنيف كل مقترض درجة، وعلى الدرجات الأدنى دفع هوامش أوسع.</p>',
        )),
        diagram({
          fig: L('Illustration', 'توضيح'),
          title: L('Extra yield over a government bond, by rating', 'العائد الإضافي فوق السند الحكومي حسب التصنيف'),
          src: '/diagrams/fi-spread.svg',
          alt: L(
            'Bar chart of credit spreads in percentage points: AAA 0.2, AA 0.6, BBB 1.5, BB 3 and B 4.5.',
            'رسم بالأعمدة لهوامش الائتمان بالنقاط المئوية: AAA ‏0.2، وAA ‏0.6، وBBB ‏1.5، وBB ‏3، وB ‏4.5.',
          ),
          caption: L('Five-year bonds; the government bond yields 4%. AAA to BBB: investment grade. BB and below: high yield, or “junk”. Illustrative figures.', 'سندات لخمس سنوات؛ السند الحكومي يعطي 4%. من AAA إلى BBB: درجة استثمارية. BB وما دونها: عائد مرتفع، أو «خردة». أرقام توضيحية.'),
        }),
        html(L(
          '<p><strong>Mortgage-backed securities</strong> pool thousands of home loans and pass the payments on to investors. They add a twist: when rates fall, homeowners repay early, so investors get their money back just when it earns less elsewhere. In the crisis of 2007 and 2008, losses on badly made mortgage pools spread through banks worldwide.</p>',
          '<p><strong>الأوراق المالية المدعومة بالرهون العقارية</strong> (<span lang="en">Mortgage-backed Securities</span>) تجمع آلاف قروض السكن وتمرر دفعاتها إلى المستثمرين. وفيها التواء: حين تنخفض الفائدة يسدد أصحاب المنازل مبكرًا، فيستعيد المستثمرون مالهم في الوقت الذي يربح فيه أقل في أي مكان آخر. وفي أزمة عامَي 2007 و2008، انتشرت خسائر مجمّعات رهون رديئة الصنع في البنوك حول العالم.</p>',
        )),
        box('keypoint', L('Sovereign debt', 'الديون السيادية'), L(
          'Governments borrow too. One that borrows in its own currency rarely defaults outright, though it may repay in money that inflation has eaten. One that borrows in a foreign currency can run short of it, as several countries have when their currency fell. So government bonds carry spreads too.',
          'الحكومات تقترض أيضًا. والحكومة التي تقترض بعملتها نادرًا ما تتعثر صراحة، وإن كانت قد تسدد بمال أكله التضخم. أما التي تقترض بعملة أجنبية فقد ينفد منها ما يكفي منها، كما حدث لعدة دول حين هبطت عملاتها. لذا تحمل السندات الحكومية هوامش أيضًا.',
        )),
        keyIdea(L(
          '<p>Extra yield is <strong>payment for risk</strong>: the chance of not being paid in full, or of being paid back at the wrong time. It is never a free gift.</p>',
          '<p>العائد الإضافي <strong>ثمن للمخاطرة</strong>: احتمال ألا تُدفع لك كاملًا، أو أن تُسدَّد لك في الوقت الخطأ. وهو ليس هدية مجانية أبدًا.</p>',
        )),
        exercise('invf-q009'),
        exercise('invf-q010'),
        exercise('invf-q011'),
        takeaways([
          L('A bond’s price is the present value of its coupons and face value.', 'سعر السند هو القيمة الحالية لكوبوناته وقيمته الاسمية.'),
          L('Price and yield move in opposite directions.', 'السعر والعائد يتحركان في اتجاهين متعاكسين.'),
          L('Credit spreads pay for default risk; mortgage-backed securities add prepayment risk.', 'هوامش الائتمان ثمن خطر التعثر، والأوراق المدعومة بالرهون تضيف خطر السداد المبكر.'),
          L('Extra yield is payment for risk, never a free gift.', 'العائد الإضافي ثمن للمخاطرة، وليس هدية مجانية أبدًا.'),
        ]),
      ],
    }),
  ],
  questions,
}
