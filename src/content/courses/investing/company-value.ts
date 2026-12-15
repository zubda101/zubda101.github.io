// Original course content. Companies are fictional and every figure is an illustration, not a recommendation.
// Judging and valuing, unit 15: valuing a whole company. Noor (نور) and Karim (كريم) value a private snack maker by
// comparison and by its cash, test how much rests on growth, and see why falling rates make pension promises dearer.
import type { Module } from '../../types'
import { L, box, cover, diagram, exercise, formula, html, keyIdea, mcq, objectives, predict, section, table, takeaways } from '../../helpers'

const W = 'company-value'
const P = 'invcv'

const questions = [
  mcq(P, W, 1, 'multiples',
    L('Similar companies trade at 15 times their yearly profit. A company earns 4 million a year. What does that multiple suggest it is worth?', 'تُتداول شركات مماثلة بـ15 ضعف أرباحها السنوية. وتربح شركة 4 ملايين سنويًا. كم يشير هذا المضاعف إلى قيمتها؟'),
    [L('60 million', '60 مليونًا'), L('19 million', '19 مليونًا'), L('3.75 million', '3.75 ملايين')], 0,
    L('Multiply the peers’ multiple by the company’s own profit: 15 × 4 million = 60 million. A starting point, not a final answer.', 'اضرب مضاعف النظراء في أرباح الشركة نفسها: 15 × 4 ملايين = 60 مليونًا. نقطة بداية، لا إجابة نهائية.')),
  mcq(P, W, 2, 'multiples',
    L('Why might an analyst value a young company with price-to-sales instead of P/E?', 'لماذا قد يقيّم محلل شركة ناشئة بمضاعف السعر إلى المبيعات بدل مكرر الربحية؟'),
    [L('It has sales but no profit yet, so a P/E cannot be used', 'لها مبيعات لكن لا أرباح بعد، فلا يمكن استخدام مكرر الربحية'), L('Sales figures are always more honest', 'أرقام المبيعات أصدق دائمًا'), L('The law requires it', 'القانون يفرض ذلك')], 0,
    L('With no profit, a P/E has nothing to divide by. Price-to-sales still works, though it says nothing about whether the company will ever make a profit.', 'دون أرباح لا يجد مكرر الربحية ما يقسم عليه. أما السعر إلى المبيعات فيعمل، مع أنه لا يقول شيئًا عمّا إذا كانت الشركة ستربح يومًا.')),
  mcq(P, W, 3, 'multiples',
    L('What is the main weakness of valuing a company with multiples?', 'ما نقطة الضعف الرئيسية في تقييم شركة بالمضاعفات؟'),
    [L('If its peers are mispriced, the estimate inherits the error', 'إن كانت نظيراتها مسعّرة خطأً، ورث التقدير الخطأ'), L('It needs forecasts for every year forever', 'يحتاج توقعات لكل سنة إلى الأبد'), L('It ignores market prices completely', 'يتجاهل أسعار السوق تمامًا')], 0,
    L('Multiples copy the market’s current view of similar companies. When that view is too rosy, as WeWork showed, so is the estimate.', 'المضاعفات تنسخ نظرة السوق الحالية إلى شركات مماثلة. وحين تكون هذه النظرة متفائلة أكثر من اللازم، كما أظهرت WeWork، يكون التقدير كذلك.')),
  mcq(P, W, 4, 'dcf',
    L('Free cash flow next year is 10, it grows 2% a year forever, and the discount rate is 7%. What is the business worth?', 'التدفق النقدي الحر العام المقبل 10، وينمو 2% سنويًا إلى الأبد، ومعدل الخصم 7%. كم تساوي الشركة؟'),
    [L('200', '200'), L('143', '143'), L('500', '500')], 0,
    L('Value = 10 ÷ (0.07 − 0.02) = 10 ÷ 0.05 = 200. Without growth it would be 10 ÷ 0.07 ≈ 143.', 'القيمة = 10 ÷ (0.07 − 0.02) = 10 ÷ 0.05 = 200. ودون نمو كانت ستساوي 10 ÷ 0.07 ≈ 143.')),
  mcq(P, W, 5, 'dcf',
    L('Free cash flow is…', 'التدفق النقدي الحر هو…'),
    [L('Cash from running the business minus spending on new equipment and buildings', 'النقد من تشغيل الشركة ناقص الإنفاق على معدات ومبانٍ جديدة'), L('The same as profit', 'الربح نفسه'), L('Revenue minus taxes', 'الإيرادات ناقص الضرائب')], 0,
    L('It is the cash the business could hand its owners and lenders after paying for what it needs to keep running and growing. Profit can differ a lot from it.', 'إنه النقد الذي تستطيع الشركة تسليمه لمالكيها ومقرضيها بعد دفع ما تحتاجه لتستمر وتنمو. وقد يختلف الربح عنه كثيرًا.')),
  mcq(P, W, 6, 'dcf',
    L('Where does the CAPM come in when valuing a company’s cash flows?', 'أين يدخل نموذج CAPM في تقييم التدفقات النقدية لشركة؟'),
    [L('It gives the return shareholders require, which goes into the discount rate', 'يعطي العائد الذي يطلبه المساهمون، فيدخل في معدل الخصم'), L('It forecasts the company’s sales', 'يتوقع مبيعات الشركة'), L('It sets the long-run growth rate', 'يحدد معدل النمو طويل الأجل')], 0,
    L('Safe rate + beta × market premium is the return shareholders expect for the risk. Blended with the cost of borrowing, it becomes the discount rate.', 'المعدل الآمن + بيتا × علاوة السوق هو العائد الذي يتوقعه المساهمون مقابل المخاطرة. وبمزجه مع تكلفة الاقتراض يصبح معدل الخصم.')),
  mcq(P, W, 7, 'growth',
    L('Free cash flow next year is 8 and the discount rate 9%. Growth goes from 3% to 5%. The value 8 ÷ (r − g) goes from 133 to…', 'التدفق النقدي الحر العام المقبل 8 ومعدل الخصم 9%. يرتفع النمو من 3% إلى 5%. القيمة 8 ÷ (r − g) ترتفع من 133 إلى…'),
    [L('200', '200'), L('160', '160'), L('140', '140')], 0,
    L('8 ÷ (0.09 − 0.05) = 8 ÷ 0.04 = 200. Two more points of growth raise the value by half, because the gap r − g shrinks from 6 points to 4.', '8 ÷ (0.09 − 0.05) = 8 ÷ 0.04 = 200. نقطتان إضافيتان من النمو ترفعان القيمة بمقدار النصف، لأن الفجوة r − g تضيق من 6 نقاط إلى 4.')),
  mcq(P, W, 8, 'growth',
    L('Why should the growth rate used “forever” in a valuation stay modest?', 'لماذا يجب أن يبقى معدل النمو المستخدم «إلى الأبد» في التقييم متواضعًا؟'),
    [L('No company can outgrow the economy forever, and high growth rarely lasts', 'لا شركة تستطيع أن تنمو أسرع من الاقتصاد إلى الأبد، والنمو المرتفع نادرًا ما يدوم'), L('Regulators cap company growth', 'الجهات الرقابية تضع سقفًا لنمو الشركات'), L('Higher growth always lowers the value', 'النمو الأعلى يخفض القيمة دائمًا')], 0,
    L('A company growing faster than the economy forever would end up bigger than the economy. Studies find high growth rarely persists, so keep long-run growth near the economy’s.', 'الشركة التي تنمو أسرع من الاقتصاد إلى الأبد ستصبح أكبر من الاقتصاد نفسه. وتجد الدراسات أن النمو المرتفع نادرًا ما يستمر، فأبقِ النمو طويل الأجل قريبًا من نمو الاقتصاد.')),
  mcq(P, W, 9, 'growth',
    L('Small changes in the discount rate and growth move a valuation a lot. So a careful valuer presents…', 'التغيرات الصغيرة في معدل الخصم والنمو تحرك التقييم كثيرًا. لذا يقدّم المقيّم الحذر…'),
    [L('A range of values under different assumptions', 'نطاقًا من القيم بافتراضات مختلفة'), L('One precise number', 'رقمًا دقيقًا واحدًا'), L('Only the highest value', 'أعلى قيمة فقط')], 0,
    L('Showing values for several discount rates and growth rates makes clear how much rests on assumptions nobody can know for sure.', 'عرض القيم بعدة معدلات خصم ونمو يوضح كم يعتمد التقييم على افتراضات لا يعرفها أحد يقينًا.')),
  mcq(P, W, 10, 'liabilities',
    L('When interest rates fall, the present value of a pension fund’s promises…', 'حين تنخفض أسعار الفائدة، فإن القيمة الحالية لوعود صندوق التقاعد…'),
    [L('Rises', 'ترتفع'), L('Falls', 'تنخفض'), L('Stays the same', 'تبقى كما هي')], 0,
    L('Each future payment is discounted less, so it is worth more today. Lower rates make pension promises more expensive to cover.', 'كل دفعة مستقبلية تُخصم بأقل، فتساوي أكثر اليوم. الأسعار الأدنى تجعل تغطية وعود التقاعد أغلى.')),
  mcq(P, W, 11, 'liabilities',
    L('A pension fund holds assets worth 900 against promises worth 1,000. Its funding ratio is…', 'يملك صندوق تقاعد أصولًا قيمتها 900 مقابل وعود قيمتها 1,000. نسبة تمويله…'),
    [L('90%', '90%'), L('111%', '111%'), L('10%', '10%')], 0,
    L('Funding ratio = assets ÷ value of the promises = 900 ÷ 1,000 = 90%. The fund is 10% short of what its promises are worth today.', 'نسبة التمويل = الأصول ÷ قيمة الوعود = 900 ÷ 1,000 = 90%. ينقص الصندوق 10% عمّا تساويه وعوده اليوم.')),
  mcq(P, W, 12, 'liabilities',
    L('What is the aim of liability-driven investing?', 'ما هدف الاستثمار الموجّه بالالتزامات؟'),
    [L('To hold assets whose value moves with the promises, so the gap stays small', 'امتلاك أصول تتحرك قيمتها مع الوعود، فتبقى الفجوة صغيرة'), L('To earn the highest possible return', 'تحقيق أعلى عائد ممكن'), L('To avoid bonds altogether', 'تجنّب السندات تمامًا')], 0,
    L('Long-term bonds rise in value when rates fall, just as the promises do, so the gap between assets and promises moves much less.', 'السندات طويلة الأجل ترتفع قيمتها حين تنخفض الأسعار، تمامًا كالوعود، فتتحرك الفجوة بين الأصول والوعود أقل بكثير.')),
]

export const companyValue: Module = {
  id: W,
  courseId: 'investing',
  order: 15,
  cover: cover(
    L('Judging and valuing · Module 15', 'الحكم والتقييم · الوحدة 15'),
    L('Valuing a whole company', 'تقييم شركة كاملة'),
    L('≈ 25 min', '≈ 25 دقيقة'),
  ),
  sections: [
    section({
      id: 'multiples',
      lessons: ['multiples'],
      label: L('Lesson 1', 'الدرس 1'),
      nav: L('Multiples and discounted cash flow', 'المضاعفات والتدفقات النقدية المخصومة'),
      title: L('Two ways to value a company', 'طريقتان لتقييم شركة'),
      standfirst: L('Price it like its peers, or value the cash it will make.', 'سعّرها كنظيراتها، أو قيّم النقد الذي ستولّده.'),
      blocks: [
        objectives([
          L('How market multiples price a company like its peers', 'كيف تسعّر مضاعفات السوق الشركة كنظيراتها'),
          L('What enterprise value is, and how it differs from the value of the shares', 'ما قيمة المنشأة، وكيف تختلف عن قيمة الأسهم'),
          L('How a discounted cash flow valuation works', 'كيف يعمل التقييم بالتدفقات النقدية المخصومة'),
          L('Where the discount rate and the terminal value come from', 'من أين يأتي معدل الخصم والقيمة النهائية'),
        ]),
        html(L(
          '<h3>Pricing by comparison</h3><p>Karim’s cousin runs <strong>Sahara Snacks (fictional)</strong>, a private snack maker, and offers Karim a small stake. Last year it earned <strong>10 million</strong> in profit. There is no share price to look up. Noor suggests starting with what investors pay for similar food companies that are listed on the stock market.</p>',
          '<h3>التسعير بالمقارنة</h3><p>يدير ابن عم كريم شركة <strong>سهارا سناكس (خيالية)</strong>، وهي شركة وجبات خفيفة خاصة، ويعرض على كريم حصة صغيرة. ربحت العام الماضي <strong>10 ملايين</strong>. ليس لها سعر سهم يمكن البحث عنه. تقترح نور أن يبدأ بما يدفعه المستثمرون في شركات أغذية مماثلة مدرجة في البورصة.</p>',
        )),
        predict(
          L('Three listed food makers trade at 10, 12 and 14 times their yearly profit. Roughly what is Sahara Snacks worth?', 'ثلاث شركات أغذية مدرجة تُتداول بـ10 و12 و14 ضعف أرباحها السنوية. كم تساوي سهارا سناكس تقريبًا؟'),
          [L('About 12 million', 'نحو 12 مليونًا'), L('About 120 million', 'نحو 120 مليونًا'), L('About 1.2 billion', 'نحو 1.2 مليار')],
          1,
          L(
            'About 120 million: the middle multiple, 12, times its profit of 10 million. A quick first answer, borrowed from the market’s view of its peers. (Illustrative figures.)',
            'نحو 120 مليونًا: المضاعف الأوسط، 12، مضروبًا في أرباحها البالغة 10 ملايين. إجابة أولى سريعة، مستعارة من نظرة السوق إلى نظيراتها. (أرقام توضيحية.)',
          ),
        ),
        html(L(
          '<p>This is the <strong>market multiples</strong> approach, also called comparables: find similar listed companies, see what the market pays for each 1 of their profit, sales or cash flow, and apply that to your company. It is quick, and it rests on real prices. Analysts check several multiples, because each one suits a different kind of company.</p>',
          '<p>هذا هو أسلوب <strong>مضاعفات السوق</strong> (<span lang="en">Market Multiples</span>)، ويُسمّى أيضًا المقارنات: ابحث عن شركات مدرجة مماثلة، وانظر كم يدفع السوق مقابل كل 1 من أرباحها أو مبيعاتها أو تدفقها النقدي، ثم طبّق ذلك على شركتك. إنه سريع ويستند إلى أسعار حقيقية. ويفحص المحللون عدة مضاعفات، لأن كلًّا منها يناسب نوعًا مختلفًا من الشركات.</p>',
        )),
        table(
          [L('Multiple', 'المضاعف'), L('Compares the price with', 'يقارن السعر بـ'), L('Handy for', 'مفيد لـ')],
          [
            [L('P/E', 'مكرر الربحية'), L('Profit', 'الأرباح'), L('Steady, profitable firms', 'الشركات المستقرة الرابحة')],
            [L('EV/EBITDA', 'EV/EBITDA'), L('Profit before interest, tax and depreciation', 'الأرباح قبل الفوائد والضرائب والإهلاك'), L('Firms with different amounts of debt', 'شركات بمستويات ديون مختلفة')],
            [L('Price-to-sales', 'السعر إلى المبيعات'), L('Revenue', 'الإيرادات'), L('Young firms with no profit yet', 'الشركات الناشئة التي لم تربح بعد')],
          ],
        ),
        html(L(
          '<p><strong>Enterprise value (EV)</strong> is the price of the whole business: the value of its shares plus its debt, minus its cash. Sahara Snacks earns 15 million before interest, tax and depreciation; at 8 times that, the business is worth 120 million. Take off 20 million of debt, add 5 million of cash, and its shares are worth 105 million.</p>',
          '<p><strong>قيمة المنشأة (EV)</strong> هي ثمن الشركة كلها: قيمة أسهمها زائد ديونها ناقص نقدها. تربح سهارا سناكس 15 مليونًا قبل الفوائد والضرائب والإهلاك؛ وبـ8 أضعاف ذلك تساوي الشركة 120 مليونًا. اطرح ديونًا قدرها 20 مليونًا، وأضف نقدًا قدره 5 ملايين، فتساوي أسهمها 105 ملايين.</p>',
        )),
        diagram({
          fig: L('Illustration', 'توضيح'),
          title: L('Three multiples, three answers', 'ثلاثة مضاعفات، ثلاث إجابات'),
          src: '/diagrams/cv-multiples.svg',
          alt: L(
            'Three bars, the value of Sahara Snacks’ shares in millions: 120 from profit, 105 from EV/EBITDA and 150 from sales.',
            'ثلاثة أعمدة لقيمة أسهم سهارا سناكس بالملايين: 120 من الأرباح، و105 من EV/EBITDA، و150 من المبيعات.',
          ),
          caption: L('1: 12 × profit. 2: 8 × EBITDA, less debt, plus cash. 3: 1.5 × sales of 100 million. Sahara Snacks (fictional); illustrative figures.', '1: ‏12 × الأرباح. 2: ‏8 × الأرباح قبل الفوائد والضرائب والإهلاك، ناقص الديون، زائد النقد. 3: ‏1.5 × مبيعات قدرها 100 مليون. سهارا سناكس (خيالية)؛ أرقام توضيحية.'),
        }),
        html(L(
          '<p>Multiples borrow the market’s mood. If the whole group of peers is overpriced, your estimate is too. Choosing the peers is a judgement: a snack maker growing 20% a year is not like one growing 2%. Valuers also adjust: a private stake that is hard to sell is usually worth less than a listed share.</p>',
          '<p>المضاعفات تستعير مزاج السوق. إن كانت مجموعة النظراء كلها مسعّرة بأكثر من قيمتها، فتقديرك كذلك. واختيار النظراء مسألة تقدير: شركة وجبات تنمو 20% سنويًا ليست كأخرى تنمو 2%. ويُجري المقيّمون تعديلات أيضًا: الحصة الخاصة التي يصعب بيعها تساوي عادةً أقل من سهم مدرج.</p>',
        )),
        box('example', L('In real life', 'من الواقع'), L(
          'In January 2019 a funding round valued WeWork, an office-rental company, at about $47 billion: priced more like a tech firm than a landlord. Investors balked when it tried to list, and the listing was withdrawn that September. It went public in 2021 at about $9 billion, and filed for bankruptcy in November 2023.',
          'في يناير 2019 قيّمت جولة تمويل شركة WeWork لتأجير المكاتب بنحو 47 مليار دولار: سعر يليق بشركة تقنية أكثر من مؤجّر مكاتب. وحين حاولت الإدراج تردد المستثمرون، فسُحب الطرح في سبتمبر من العام نفسه. ثم أُدرجت في 2021 بنحو 9 مليارات دولار، وأشهرت إفلاسها في نوفمبر 2023.',
        )),
        keyIdea(L(
          '<p>A <strong>multiple</strong> prices a company like its peers: quick and grounded in real prices, but only as good as the peers you pick and the mood they trade in.</p>',
          '<p><strong>المضاعف</strong> يسعّر الشركة كنظيراتها: سريع ويستند إلى أسعار حقيقية، لكنه لا يتجاوز جودة النظراء الذين تختارهم والمزاج الذي يُتداولون فيه.</p>',
        )),
        exercise('invcv-q001'),
        exercise('invcv-q002'),
        exercise('invcv-q003'),
        html(L(
          '<h3>Valuing the cash a business makes</h3><p>Noor wants a second opinion that does not lean on other companies’ prices. What does Sahara Snacks really give its owners? Cash. After paying for new ovens and delivery vans, it should have <strong>8 million</strong> left over next year, growing about <strong>3%</strong> a year. Investors want <strong>9%</strong> a year for this kind of risk.</p>',
          '<h3>تقييم النقد الذي تولّده الشركة</h3><p>تريد نور رأيًا ثانيًا لا يعتمد على أسعار شركات أخرى. ماذا تعطي سهارا سناكس مالكيها فعلًا؟ النقد. بعد دفع ثمن أفران وسيارات توصيل جديدة، يُتوقع أن يبقى لديها <strong>8 ملايين</strong> العام المقبل، تنمو نحو <strong>3%</strong> سنويًا. ويريد المستثمرون <strong>9%</strong> سنويًا مقابل هذا النوع من المخاطرة.</p>',
        )),
        predict(
          L('If that 8 million grows 3% a year forever, discounted at 9%, what is the business worth?', 'إن نمت هذه الملايين الثمانية 3% سنويًا إلى الأبد، وخُصمت بـ9%، فكم تساوي الشركة؟'),
          [L('About 89 million', 'نحو 89 مليونًا'), L('About 133 million', 'نحو 133 مليونًا'), L('About 267 million', 'نحو 267 مليونًا')],
          1,
          L(
            'About 133 million: 8 ÷ (0.09 − 0.03). It is the growing-perpetuity sum of the dividend model in unit 9, applied to the cash of the whole business. (Illustrative figures.)',
            'نحو 133 مليونًا: ‏8 ÷ (0.09 − 0.03). إنها معادلة الدفعة الدائمة المتنامية نفسها في نموذج التوزيعات بالوحدة 9، مطبّقة على نقد الشركة كلها. (أرقام توضيحية.)',
          ),
        ),
        html(L(
          '<p>This is the income approach, or <strong>discounted cash flow (DCF)</strong>: a business is worth the present value of the cash it will hand its owners and lenders. That cash is <strong>free cash flow</strong>, not profit: profit counts sales not yet paid for, and spreads the cost of equipment over many years.</p>',
          '<p>هذا هو أسلوب الدخل، أو <strong>التدفقات النقدية المخصومة (DCF)</strong>: تساوي الشركة القيمة الحالية للنقد الذي ستسلّمه لمالكيها ومقرضيها. وهذا النقد هو <strong>التدفق النقدي الحر</strong> (<span lang="en">Free Cash Flow</span>)، لا الربح: فالربح يحسب مبيعات لم تُحصَّل بعد، ويوزّع تكلفة المعدات على سنوات كثيرة.</p>',
        )),
        formula('Free cash flow = cash from operations − capital spending', L(
          'Capital spending is money put into equipment, buildings and vehicles that last for years.',
          'الإنفاق الرأسمالي هو المال الموضوع في معدات ومبانٍ ومركبات تدوم سنوات.',
        )),
        html(L(
          '<p>The discount rate is the return investors require for the risk. For the shares, the CAPM gives it: a safe 3% plus a beta of 1.2 times a 5% premium is 9%. With debt, blend the costs of shares and borrowing: the <strong>weighted average cost of capital</strong>. Then forecast free cash flow for five to ten years, add a <strong>terminal value</strong> for all the years after, and discount everything to today.</p>',
          '<p>معدل الخصم (<span lang="en">Discount Rate</span>) هو العائد الذي يطلبه المستثمرون مقابل المخاطرة. للأسهم (<span lang="en">Stocks</span>) يعطيه نموذج CAPM: ‏3% آمنة زائد بيتا 1.2 مضروبة في علاوة 5% يساوي 9%. ومع وجود ديون، امزج تكلفة الأسهم وتكلفة الاقتراض: <strong>المتوسط المرجح لتكلفة رأس المال</strong>. ثم توقّع التدفق النقدي الحر لخمس إلى عشر سنوات، وأضف <strong>قيمة نهائية</strong> (<span lang="en">Terminal Value</span>) لكل السنوات بعدها، واخصم كل ذلك إلى اليوم.</p>',
        )),
        box('example', L('In real life', 'من الواقع'), L(
          'In June 2014 Uber raised money at a $17 billion valuation. Finance professor Aswath Damodaran ran a DCF assuming it would win 10% of a $100 billion taxi market, and got about $5.9 billion. An early investor argued the market would be far bigger; with that story, the same method gave about $53 billion. Same maths, different forecasts.',
          'في يونيو 2014 جمعت أوبر تمويلًا بتقييم 17 مليار دولار. أجرى أستاذ التمويل أسواث داموداران تقييمًا بالتدفقات المخصومة، مفترضًا أنها ستفوز بـ10% من سوق سيارات أجرة قيمته 100 مليار دولار، فحصل على نحو 5.9 مليارات. وجادل مستثمر مبكر بأن السوق أكبر بكثير؛ وبهذه القصة أعطى الأسلوب نفسه نحو 53 مليارًا. الحساب واحد، والتوقعات مختلفة.',
        )),
        formula('Terminal value = next year’s free cash flow ÷ (r − g)', L(
          'The growing perpetuity again, valued at the end of the forecast years, then discounted to today. Sahara Snacks after year 5: 9.27 ÷ (0.09 − 0.03) ≈ 155 million, worth about 100 million today.',
          'إنها الدفعة الدائمة المتنامية مجددًا، تُقيَّم في نهاية سنوات التوقع ثم تُخصم إلى اليوم. سهارا سناكس بعد السنة الخامسة: ‏9.27 ÷ (0.09 − 0.03) ≈ 155 مليونًا، تساوي نحو 100 مليون اليوم.',
        )),
        diagram({
          fig: L('Illustration', 'توضيح'),
          title: L('Where Sahara Snacks’ value comes from', 'من أين تأتي قيمة سهارا سناكس'),
          src: '/diagrams/cv-dcf.svg',
          alt: L(
            'Three bars in millions: about 33 from years 1 to 5, about 100 from all the years after, and about 133 in total.',
            'ثلاثة أعمدة بالملايين: نحو 33 من السنوات 1 إلى 5، ونحو 100 من كل السنوات بعدها، ونحو 133 إجمالًا.',
          ),
          caption: L('1: present value of years 1 to 5. 2: of everything after year 5. 3: total. In millions; Sahara Snacks (fictional), illustrative.', '1: القيمة الحالية للسنوات 1 إلى 5. 2: لكل ما بعد السنة الخامسة. 3: الإجمالي. بالملايين؛ سهارا سناكس (خيالية)، أرقام توضيحية.'),
        }),
        keyIdea(L(
          '<p>A business is worth the <strong>present value of its free cash flow</strong>; most of that value usually lies beyond the years anyone can forecast.</p>',
          '<p>تساوي الشركة <strong>القيمة الحالية لتدفقها النقدي الحر</strong>؛ ومعظم هذه القيمة يقع عادةً بعد السنوات التي يستطيع أحد توقعها.</p>',
        )),
        exercise('invcv-q004'),
        exercise('invcv-q005'),
        exercise('invcv-q006'),
        takeaways([
          L('Multiples price a company like its peers: quick, but they copy the market’s mood.', 'المضاعفات تسعّر الشركة كنظيراتها: سريعة، لكنها تنسخ مزاج السوق.'),
          L('Enterprise value covers the whole business; take off the debt and add the cash to reach the shares.', 'قيمة المنشأة تغطي الشركة كلها؛ اطرح منها الديون وأضف النقد لتصل إلى قيمة الأسهم.'),
          L('A DCF values the free cash flow a business will produce.', 'التقييم بالتدفقات المخصومة يقيّم التدفق النقدي الحر الذي ستولّده الشركة.'),
          L('The discount rate comes from the CAPM; the terminal value, from a growing perpetuity, is often most of the value.', 'معدل الخصم يأتي من نموذج CAPM، والقيمة النهائية، من دفعة دائمة متنامية، كثيرًا ما تكون معظم القيمة.'),
        ]),
      ],
    }),

    section({
      id: 'growth',
      lessons: ['growth'],
      label: L('Lesson 2', 'الدرس 2'),
      nav: L('Growth assumptions and pension promises', 'افتراضات النمو ووعود التقاعد'),
      title: L('Careful with growth, and valuing a promise', 'الحذر مع النمو، وتقييم الوعد'),
      standfirst: L('Why one hopeful number can double a value, and what a pension promise costs today.', 'لماذا قد يضاعف رقم متفائل واحد القيمة، وكم يكلّف وعد التقاعد اليوم.'),
      blocks: [
        objectives([
          L('Why small changes in growth or the discount rate swing a valuation', 'لماذا تهزّ التغيرات الصغيرة في النمو أو معدل الخصم التقييم'),
          L('Why fast growth rarely lasts', 'لماذا نادرًا ما يدوم النمو السريع'),
          L('How to value a defined-benefit pension promise, and its funding ratio', 'كيف تقيّم وعد تقاعد محدد المزايا، ونسبة تمويله'),
          L('What liability-driven investing is, and its risks', 'ما الاستثمار الموجّه بالالتزامات، وما مخاطره'),
        ]),
        html(L(
          '<h3>One hopeful number, twice the price</h3><p>Karim redoes Noor’s sums. “Sahara Snacks grew 20% last year,” he says. “Why assume only 3% a year forever? Put in 6%.” Noor changes that one number and leaves everything else alone: the same 8 million of free cash flow next year, the same 9% discount rate.</p>',
          '<h3>رقم متفائل واحد، وسعر مضاعف</h3><p>يعيد كريم حسابات نور. يقول: «نمت سهارا سناكس 20% العام الماضي. لماذا نفترض 3% فقط سنويًا إلى الأبد؟ ضعي 6%». تغيّر نور هذا الرقم وحده وتترك كل شيء آخر: التدفق النقدي الحر (<span lang="en">Free Cash Flow</span>) نفسه البالغ 8 ملايين العام المقبل، ومعدل الخصم (<span lang="en">Discount Rate</span>) نفسه البالغ 9%.</p>',
        )),
        predict(
          L('Long-run growth goes from 3% to 6%. What happens to the value of 133 million?', 'يرتفع النمو طويل الأجل من 3% إلى 6%. ماذا يحدث لقيمة الـ133 مليونًا؟'),
          [L('It rises about 20%', 'ترتفع نحو 20%'), L('It roughly doubles', 'تتضاعف تقريبًا'), L('It barely moves', 'بالكاد تتحرك')],
          1,
          L(
            'It doubles, to about 267 million: 8 ÷ (0.09 − 0.06). The gap r − g shrinks from 6 points to 3, so the value doubles. One hopeful number, twice the price. (Illustrative figures.)',
            'تتضاعف إلى نحو 267 مليونًا: ‏8 ÷ (0.09 − 0.06). الفجوة r − g تضيق من 6 نقاط إلى 3، فتتضاعف القيمة. رقم متفائل واحد، وسعر مضاعف. (أرقام توضيحية.)',
          ),
        ),
        html(L(
          '<p>The terminal value rests on the gap between the discount rate and growth, r − g, so small changes in either swing the answer. In Noor’s model, growth of 2% gives 114 million and 4% gives 160 million. A careful valuer shows a range of values under different assumptions, not one precise number.</p>',
          '<p>تعتمد القيمة النهائية (<span lang="en">Terminal Value</span>) على الفجوة بين معدل الخصم والنمو، r − g، فأي تغيير صغير في أحدهما يهزّ الإجابة. في نموذج نور، يعطي نمو 2% قيمة 114 مليونًا، ونمو 4% قيمة 160 مليونًا. والمقيّم الحذر يعرض نطاقًا من القيم بافتراضات مختلفة، لا رقمًا دقيقًا واحدًا.</p>',
        )),
        diagram({
          fig: L('Illustration', 'توضيح'),
          title: L('One business, six growth guesses', 'شركة واحدة، ستة تخمينات للنمو'),
          src: '/diagrams/cv-growth.svg',
          alt: L(
            'Bars in millions for long-run growth of 1% to 6%: 100, 114, 133, 160, 200 and 267.',
            'أعمدة بالملايين لنمو طويل الأجل من 1% إلى 6%: ‏100 و114 و133 و160 و200 و267.',
          ),
          caption: L('Across: long-run yearly growth. Up: value in millions of 8 next year, discounted at 9%. Illustrative figures.', 'أفقيًا: النمو السنوي طويل الأجل. رأسيًا: القيمة بالملايين لـ8 ملايين العام المقبل، مخصومة بـ9%. أرقام توضيحية.'),
        }),
        table(
          [L('Long-run growth', 'النمو طويل الأجل'), L('Value at an 8% rate', 'القيمة بخصم 8%'), L('Value at a 10% rate', 'القيمة بخصم 10%')],
          [
            [L('2%', '2%'), L('133 million', '133 مليونًا'), L('100 million', '100 مليون')],
            [L('3%', '3%'), L('160 million', '160 مليونًا'), L('114 million', '114 مليونًا')],
            [L('4%', '4%'), L('200 million', '200 مليون'), L('133 million', '133 مليونًا')],
          ],
        ),
        html(L(
          '<p>Growth also fades. High growth draws in rivals and gets harder as a company gets bigger, and no company can outgrow the economy forever: it would end up larger than the economy itself. So the growth used for “forever” should be modest, near the economy’s long-run growth or below. A few years of fast growth belong in the forecast years instead.</p>',
          '<p>والنمو يتلاشى أيضًا. النمو المرتفع يجذب المنافسين ويصعب كلما كبرت الشركة، ولا شركة تستطيع أن تنمو أسرع من الاقتصاد إلى الأبد، وإلا لصارت أكبر من الاقتصاد نفسه. لذا يجب أن يكون النمو المستخدم «إلى الأبد» متواضعًا، قريبًا من نمو الاقتصاد طويل الأجل أو أقل. أما سنوات النمو السريع القليلة فمكانها سنوات التوقع.</p>',
        )),
        box('example', L('In real life', 'من الواقع'), L(
          'In 2003 three finance professors, Louis Chan, Jason Karceski and Josef Lakonishok, studied decades of US company results. They found no persistence in long-term earnings growth beyond what chance would produce, and that analysts’ long-term growth forecasts were too optimistic. Fast growth happens; predicting who keeps it up is the hard part.',
          'في 2003 درس ثلاثة أساتذة تمويل، لويس تشان وجيسون كارتشيسكي وجوزيف لاكونيشوك، عقودًا من نتائج الشركات الأمريكية. ولم يجدوا استمرارًا في نمو الأرباح طويل الأجل يتجاوز ما تصنعه الصدفة، ووجدوا أن توقعات المحللين للنمو طويل الأجل كانت متفائلة أكثر من اللازم. النمو السريع يحدث؛ والصعب هو التنبؤ بمن سيحافظ عليه.',
        )),
        keyIdea(L(
          '<p>Small changes in <strong>long-run growth</strong> or the discount rate swing a valuation hugely: assume modest growth, and test a range, not one number.</p>',
          '<p>التغيرات الصغيرة في <strong>النمو طويل الأجل</strong> أو معدل الخصم تهزّ التقييم بشدة: افترض نموًا متواضعًا، واختبر نطاقًا لا رقمًا واحدًا.</p>',
        )),
        exercise('invcv-q007'),
        exercise('invcv-q008'),
        exercise('invcv-q009'),
        html(L(
          '<h3>What a promise costs today</h3><p>Noor’s employer runs a <strong>defined-benefit pension</strong>. It has promised a retiring engineer <strong>20,000 a year for 20 years</strong>. Its trustees must decide how much money the fund needs today to keep that promise. The answer, Noor learns, depends on one number: the interest rate used to discount it.</p>',
          '<h3>كم يكلّف الوعد اليوم</h3><p>يدير صاحب عمل نور <strong>خطة تقاعد بمنافع محددة</strong> (<span lang="en">Defined-benefit Pension</span>). وقد وعد مهندسًا يتقاعد بـ<strong>20,000 سنويًا لمدة 20 سنة</strong>. وعلى أمناء الصندوق أن يقرروا كم من المال يحتاجه الصندوق اليوم للوفاء بهذا الوعد. والإجابة، كما تتعلم نور، تعتمد على رقم واحد: سعر الفائدة المستخدم لخصمه.</p>',
        )),
        predict(
          L('At a 5% rate the promise is worth about 249,000 today. If rates fall to 3%, what is it worth?', 'بسعر 5% يساوي الوعد نحو 249,000 اليوم. إن انخفضت الأسعار إلى 3%، فكم يساوي؟'),
          [L('About 200,000', 'نحو 200,000'), L('About 249,000', 'نحو 249,000'), L('About 298,000', 'نحو 298,000')],
          2,
          L(
            'About 298,000: the same payments, discounted less, are worth about a fifth more today. Nothing about the promise changed; only interest rates did. (Illustrative figures.)',
            'نحو 298,000: الدفعات نفسها، مخصومة بأقل، تساوي اليوم نحو الخُمس أكثر. لم يتغير شيء في الوعد؛ تغيرت أسعار الفائدة فقط. (أرقام توضيحية.)',
          ),
        ),
        html(L(
          '<p>A pension promise is a stream of fixed payments, valued like the annuities of unit 7. When rates fall, its present value rises. Trustees watch the <strong>funding ratio</strong>: the fund’s assets divided by the value of its promises. Below 100%, the employer may have to pay in more.</p>',
          '<p>وعد التقاعد سلسلة من الدفعات الثابتة، تُقيَّم كالدفعات المنتظمة في الوحدة 7. وحين تنخفض الأسعار ترتفع قيمتها الحالية. ويراقب الأمناء <strong>نسبة التمويل</strong> (<span lang="en">Funding Ratio</span>): أصول الصندوق مقسومة على قيمة وعوده. وتحت 100% قد يضطر صاحب العمل إلى دفع المزيد.</p>',
        )),
        formula('Funding ratio = assets ÷ value of the promises', L(
          'A fund holding 250,000 against promises worth 298,000 is about 84% funded.',
          'الصندوق الذي يملك 250,000 مقابل وعود قيمتها 298,000 ممول بنحو 84%.',
        )),
        diagram({
          fig: L('Illustration', 'توضيح'),
          title: L('One promise, three interest rates', 'وعد واحد، ثلاثة أسعار فائدة'),
          src: '/diagrams/cv-pension.svg',
          alt: L(
            'Bars in thousands: the promise is worth about 212 at 7%, 249 at 5% and 298 at 3%.',
            'أعمدة بالآلاف: يساوي الوعد نحو 212 بسعر 7%، و249 بسعر 5%، و298 بسعر 3%.',
          ),
          caption: L('Across: discount rate. Up: present value, in thousands, of 20,000 a year for 20 years. Illustrative figures.', 'أفقيًا: معدل الخصم. رأسيًا: القيمة الحالية بالآلاف لـ20,000 سنويًا لمدة 20 سنة. أرقام توضيحية.'),
        }),
        html(L(
          '<p>Here is the trap: if the fund holds mostly shares, a market fall and a fall in rates can strike together, shrinking the assets just as the promises grow. <strong>Liability-driven investing</strong> holds long-term bonds instead, whose prices rise when rates fall, in step with the promises. The risk that matters is the gap between assets and promises, not the swings of the assets alone.</p>',
          '<p>وهنا الفخ: إن كان الصندوق يملك أسهمًا في الغالب، فقد يضرب هبوط السوق وهبوط الأسعار معًا، فتنكمش الأصول في الوقت الذي تكبر فيه الوعود. أما <strong>الاستثمار الموجّه بالالتزامات</strong> (<span lang="en">Liability-driven Investing</span>) فيملك بدلًا منها سندات طويلة الأجل ترتفع أسعارها حين تنخفض الفائدة، بالتوازي مع الوعود. فالمخاطرة المهمة هي الفجوة بين الأصول والوعود، لا تأرجحات الأصول وحدها.</p>',
        )),
        box('example', L('In real life', 'من الواقع'), L(
          'In late September 2022, after a UK budget that markets disliked, 30-year government bond yields jumped about 1.3 points in three days. Many pension funds had borrowed to boost their bond-matching strategies and had to find cash fast, so they sold bonds, pushing yields higher still. The Bank of England stepped in, buying £19.3 billion of bonds.',
          'في أواخر سبتمبر 2022، بعد ميزانية بريطانية لم ترُق للأسواق، قفز عائد السندات الحكومية لأجل 30 سنة نحو 1.3 نقطة في ثلاثة أيام. وكانت صناديق تقاعد كثيرة قد اقترضت لتعزيز استراتيجيات مطابقة السندات، فاضطرت إلى تدبير النقد بسرعة، فباعت سندات ودفعت العوائد إلى ارتفاع أكبر. فتدخّل بنك إنجلترا واشترى سندات بقيمة 19.3 مليار جنيه إسترليني.',
        )),
        keyIdea(L(
          '<p>A pension promise is a stream of fixed payments: <strong>its value rises when rates fall</strong>. Match it with assets that move the same way, and beware of borrowing to do it.</p>',
          '<p>وعد التقاعد سلسلة من الدفعات الثابتة: <strong>ترتفع قيمته حين تنخفض الأسعار</strong>. طابِقه بأصول تتحرك بالاتجاه نفسه، واحذر الاقتراض لفعل ذلك.</p>',
        )),
        exercise('invcv-q010'),
        exercise('invcv-q011'),
        exercise('invcv-q012'),
        takeaways([
          L('Small changes in long-run growth or the discount rate swing a valuation hugely.', 'التغيرات الصغيرة في النمو طويل الأجل أو معدل الخصم تهزّ التقييم بشدة.'),
          L('Assume modest long-run growth, and test a range, not one number.', 'افترض نموًا متواضعًا على المدى الطويل، واختبر نطاقًا لا رقمًا واحدًا.'),
          L('A pension promise is worth more when interest rates fall.', 'تزيد قيمة وعد التقاعد حين تنخفض أسعار الفائدة.'),
          L('Match promises with assets that move the same way, and beware of borrowing to do it.', 'طابِق الوعود بأصول تتحرك بالاتجاه نفسه، واحذر الاقتراض لفعل ذلك.'),
        ]),
      ],
    }),
  ],
  questions,
}
