// Original course content. Companies are fictional and every figure is an illustration, not a recommendation.
// Markets and assets, unit 9: what shares, options, futures and alternatives promise. Noor (نور) and Karim (كريم)
// follow the cash each one pays, and who carries the risk.
import type { Module } from '../../types'
import { L, box, choice, cover, diagram, exercise, formula, html, keyIdea, mcq, myth, objectives, predict, section, table, takeaways } from '../../helpers'

const W = 'stocks-derivatives'
const P = 'invsd'

const questions = [
  mcq(P, W, 1, 'equity',
    L('If a company is wound up, common shareholders are paid…', 'إذا صُفّيت شركة، يتقاضى حملة الأسهم العادية…'),
    [L('Last, after lenders and preferred shareholders', 'أخيرًا، بعد المقرضين وحملة الأسهم الممتازة'), L('First', 'أولًا'), L('At the same time as bondholders', 'في الوقت نفسه مع حملة السندات')], 0,
    L('Shareholders own what is left once everyone else is paid: the residual claim. In a failure, that is often nothing.', 'يملك المساهمون ما يتبقى بعد أن يُدفع للجميع: الحق المتبقي. وفي حالة الإفلاس، كثيرًا ما يكون لا شيء.')),
  mcq(P, W, 2, 'equity',
    L('Preferred stock usually…', 'الأسهم الممتازة عادةً…'),
    [L('Pays a fixed dividend before common shareholders get any, but has no vote', 'تدفع توزيعات ثابتة قبل أن يحصل حملة الأسهم العادية على شيء، لكن بلا تصويت'), L('Votes twice and shares all growth', 'تصوّت مرتين وتشارك في كل النمو'), L('Is a loan the company must repay', 'قرض يجب على الشركة سداده')], 0,
    L('It sits between bonds and common shares: a fixed payment like a bond, but one the company can skip without defaulting.', 'تقع بين السندات والأسهم العادية: دفعة ثابتة كالسند، لكن الشركة تستطيع تخطيها دون أن تتعثر.')),
  mcq(P, W, 3, 'equity',
    L('A company’s profits double. What happens to its bondholders’ payments?', 'تتضاعف أرباح شركة. ماذا يحدث لدفعات حملة سنداتها؟'),
    [L('They stay the same', 'تبقى كما هي'), L('They double', 'تتضاعف'), L('They stop', 'تتوقف')], 0,
    L('Bondholders get the fixed coupon whatever happens. The gains from growth go to the shareholders.', 'يحصل حملة السندات على الكوبون الثابت مهما حدث. أما مكاسب النمو فتذهب إلى المساهمين.')),
  mcq(P, W, 4, 'ddm',
    L('Next year’s dividend is 2, investors want 9% a year and dividends grow 4% a year. What is the share worth?', 'توزيعات العام القادم 2، والمستثمرون يطلبون 9% سنويًا، والتوزيعات تنمو 4% سنويًا. كم يساوي السهم؟'),
    [L('40', '40'), L('22.22', '22.22'), L('50', '50')], 0,
    L('P = D1 ÷ (r − g) = 2 ÷ (0.09 − 0.04) = 2 ÷ 0.05 = 40.', 'P = D1 ÷ (r − g) = 2 ÷ (0.09 − 0.04) = 2 ÷ 0.05 = 40.')),
  mcq(P, W, 5, 'ddm',
    L('A share costs 50, will pay a dividend of 2 next year, and dividends grow 5% a year. What return does the model expect?', 'سهم سعره 50، سيدفع توزيعات 2 العام القادم، والتوزيعات تنمو 5% سنويًا. ما العائد الذي يتوقعه النموذج؟'),
    [L('9%', '9%'), L('4%', '4%'), L('5%', '5%')], 0,
    L('Turn the model around: r = D1 ÷ P + g = 2 ÷ 50 + 5% = 4% + 5% = 9%. The dividend yield plus the growth.', 'اعكس النموذج: r = D1 ÷ P + g = 2 ÷ 50 + 5% = 4% + 5% = 9%. أي عائد التوزيعات مضافًا إليه النمو.')),
  mcq(P, W, 6, 'ddm',
    L('In the dividend discount model, if investors demand a higher return, the share’s value…', 'في نموذج خصم التوزيعات، إذا طلب المستثمرون عائدًا أعلى، فإن قيمة السهم…'),
    [L('Falls', 'تنخفض'), L('Rises', 'ترتفع'), L('Stays the same', 'تبقى كما هي')], 0,
    L('A higher r makes the gap r − g bigger, so D1 ÷ (r − g) gets smaller: future dividends are discounted more heavily.', 'المعدل r الأعلى يوسّع الفرق r − g، فتصغر D1 ÷ (r − g): التوزيعات المستقبلية تُخصم بقوة أكبر.')),
  mcq(P, W, 7, 'options',
    L('Karim pays 3 for a call with a strike of 50. At expiry the share is 60. What is his profit?', 'يدفع كريم 3 مقابل خيار شراء بسعر تنفيذ 50. عند الانتهاء، سعر السهم 60. كم ربحه؟'),
    [L('7', '7'), L('10', '10'), L('13', '13')], 0,
    L('He can buy at 50 a share worth 60, a payoff of 10, minus the 3 he paid for the option: 7.', 'يستطيع الشراء بـ50 سهمًا قيمته 60، أي عائد 10، مطروحًا منه الـ3 التي دفعها ثمنًا للخيار: 7.')),
  mcq(P, W, 8, 'options',
    L('A put option makes money when, at expiry, the share price is…', 'خيار البيع يحقق ربحًا عندما يكون سعر السهم عند الانتهاء…'),
    [L('Below the strike by more than the premium', 'تحت سعر التنفيذ بأكثر من ثمن الخيار'), L('Above the strike', 'فوق سعر التنفيذ'), L('Exactly at the strike', 'عند سعر التنفيذ تمامًا')], 0,
    L('A put is the right to sell at the strike. It pays when the price falls below it, and profits once that gap is bigger than the premium.', 'خيار البيع حق البيع بسعر التنفيذ. يدفع حين يهبط السعر تحته، ويربح حين يصبح الفرق أكبر من ثمن الخيار.')),
  mcq(P, W, 9, 'options',
    L('What is the most the buyer of an option can lose?', 'ما أقصى ما يمكن أن يخسره مشتري الخيار؟'),
    [L('The premium paid', 'الثمن المدفوع للخيار'), L('Nothing at all', 'لا شيء'), L('There is no limit', 'لا حد للخسارة')], 0,
    L('The buyer has a right, not a duty: if the option is worthless, they simply let it expire. The seller is the one who can lose much more.', 'للمشتري حق لا واجب: إن صار الخيار بلا قيمة، يتركه ينتهي ببساطة. أما البائع فهو من قد يخسر أكثر بكثير.')),
  mcq(P, W, 10, 'futures',
    L('What makes a futures contract different from a forward?', 'ما الذي يميز العقد المستقبلي عن العقد الآجل؟'),
    [L('It is standard, traded on an exchange and settled every day through a clearing house', 'موحّد، ويُتداول في بورصة، ويُسوّى يوميًا عبر غرفة مقاصة'), L('It is a private deal tailored to two parties', 'صفقة خاصة مفصّلة لطرفين'), L('It gives a right but no duty', 'يعطي حقًا بلا واجب')], 0,
    L('Standard terms make futures easy to trade, and daily settlement with margin means a losing side cannot simply walk away.', 'الشروط الموحّدة تجعل العقود المستقبلية سهلة التداول، والتسوية اليومية مع الهامش تعني أن الطرف الخاسر لا يستطيع ببساطة أن ينسحب.')),
  mcq(P, W, 11, 'futures',
    L('Why might a wheat farmer sell wheat futures before the harvest?', 'لماذا قد يبيع مزارع قمح عقودًا مستقبلية للقمح قبل الحصاد؟'),
    [L('To lock in a price and cut the risk of a fall', 'ليثبّت السعر ويقلل خطر الهبوط'), L('To bet that prices will rise', 'ليراهن على ارتفاع الأسعار'), L('To avoid delivering any wheat', 'ليتجنب تسليم أي قمح')], 0,
    L('This is hedging: the farmer gives up the chance of a higher price in exchange for knowing what the crop will fetch.', 'هذا هو التحوط: يتخلى المزارع عن فرصة سعر أعلى مقابل أن يعرف ما سيجلبه محصوله.')),
  mcq(P, W, 12, 'alternatives',
    L('Compared with listed shares and bonds, alternative investments are usually…', 'مقارنة بالأسهم والسندات المدرجة، تكون الاستثمارات البديلة عادةً…'),
    [L('Harder to sell and to value, with higher fees', 'أصعب بيعًا وتقييمًا، وبرسوم أعلى'), L('Cheaper and easier to sell', 'أرخص وأسهل بيعًا'), L('Guaranteed to beat the market', 'مضمونة التفوق على السوق')], 0,
    L('Money is often locked up for years, prices are estimates rather than trades, and fees such as “2 and 20” are high.', 'كثيرًا ما يُحبس المال لسنوات، والأسعار تقديرات لا صفقات، والرسوم مثل «2 و20» مرتفعة.')),
  mcq(P, W, 13, 'alternatives',
    L('A fund charges “2 and 20”. What is the 20?', 'صندوق يتقاضى «2 و20». ما هي الـ20؟'),
    [L('20% of the gains', '20% من الأرباح'), L('20% of the money every year', '20% من المال كل عام'), L('A 20-year lock-up', 'حبس المال 20 سنة')], 0,
    L('The 2 is a yearly fee on the money managed; the 20 is a share of the gains. On a good year they can take a large slice of the return.', 'الـ2 رسم سنوي على المال المُدار؛ والـ20 حصة من الأرباح. وفي عام جيد قد يقتطعان شريحة كبيرة من العائد.')),
]

export const stocksDerivatives: Module = {
  id: W,
  courseId: 'investing',
  order: 9,
  cover: cover(
    L('Markets and assets · Module 9', 'الأسواق والأصول · الوحدة 9'),
    L('Stocks, derivatives and alternatives', 'الأسهم والمشتقات والبدائل'),
    L('≈ 30 min', '≈ 30 دقيقة'),
  ),
  sections: [
    section({
      id: 'equity-claims',
      lessons: ['equity-claims'],
      label: L('Lesson 1', 'الدرس 1'),
      nav: L('Shares as claims, and their value', 'الأسهم بوصفها حقوقًا، وقيمتها'),
      title: L('Who gets paid first, and what a share is worth', 'من يُدفع له أولًا، وكم يساوي السهم'),
      standfirst: L('Bonds, preferred and common stock in order of payment, and valuing a share by its dividends.', 'السندات والأسهم الممتازة والعادية حسب ترتيب الدفع، وتقييم السهم بتوزيعاته.'),
      blocks: [
        objectives([
          L('The order in which bondholders and shareholders are paid', 'ترتيب الدفع لحملة السندات وحملة الأسهم'),
          L('How common and preferred stock differ', 'كيف تختلف الأسهم العادية عن الممتازة'),
          L('How the dividend discount model values a share', 'كيف يقيّم نموذج خصم التوزيعات السهم'),
          L('Why small changes in r or g move the price a lot', 'لماذا تحرّك التغيرات الصغيرة في r أو g السعر كثيرًا'),
        ]),
        html(L(
          '<h3>Who gets paid, and in what order</h3><p>Noor owns a <strong>Nile Foods (fictional)</strong> bond; Karim owns its common shares. After years of losses the company is wound up. Its factories and brands sell for <strong>100 million</strong>. It owes <strong>80 million</strong> to bondholders, and its preferred shareholders are owed <strong>30 million</strong>.</p>',
          '<h3>من يُدفع له، وبأي ترتيب</h3><p>تملك نور سندًا من <strong>نايل فودز (خيالية)</strong>؛ ويملك كريم أسهمها العادية. بعد سنوات من الخسائر تُصفّى الشركة. تُباع مصانعها وعلاماتها التجارية بـ<strong>100 مليون</strong>. وهي مدينة بـ<strong>80 مليونًا</strong> لحملة السندات (<span lang="en">Bonds</span>)، ولحملة الأسهم الممتازة (<span lang="en">Preferred Stock</span>) <strong>30 مليونًا</strong>.</p>',
        )),
        predict(
          L('What do common shareholders like Karim receive?', 'ماذا يتسلم حملة الأسهم العادية مثل كريم؟'),
          [L('Nothing', 'لا شيء'), L('About 10 million', 'نحو 10 ملايين'), L('About 33 million', 'نحو 33 مليونًا')],
          0,
          L(
            'Nothing. Bondholders take their 80 million first, preferred shareholders get the 20 million left of the 30 they are owed, and nothing remains. (Illustrative figures.)',
            'لا شيء. يأخذ حملة السندات 80 مليونًا أولًا، ويحصل حملة الأسهم الممتازة على الـ20 مليونًا المتبقية من الـ30 المستحقة لهم، ولا يتبقى شيء. (أرقام توضيحية.)',
          ),
        ),
        html(L(
          '<p>A bond is <strong>fixed income</strong>: it promises set payments, and if the company thrives the bondholder still gets just the coupon. A share is <strong>equity</strong>: it promises nothing, and shareholders get whatever is left after everyone else is paid, the <strong>residual claim</strong>. That is why shares fall further in bad times, and can rise without limit in good ones.</p>',
          '<p>السند <strong>دخل ثابت</strong> (<span lang="en">Fixed Income</span>): يعد بدفعات محددة، وإن ازدهرت الشركة فلا يحصل حامله إلا على الكوبون (<span lang="en">Coupon</span>). والسهم <strong>ملكية</strong>: لا يعد بشيء، ويحصل المساهمون على ما يتبقى بعد أن يُدفع للجميع، أي <strong>الحق المتبقي</strong> (<span lang="en">Residual Claim</span>). لهذا تهبط الأسهم (<span lang="en">Stocks</span>) أكثر في الأوقات السيئة، وقد ترتفع بلا حد في الأوقات الجيدة.</p>',
        )),
        diagram({
          fig: L('Illustration', 'توضيح'),
          title: L('Sharing out 100 million, in order', 'توزيع 100 مليون بالترتيب'),
          src: '/diagrams/eq-waterfall.svg',
          alt: L(
            'Bar chart: (1) bondholders, owed 80, get 80; (2) preferred shareholders, owed 30, get 20; (3) common shareholders get 0.',
            'رسم بالأعمدة: (1) حملة السندات، المستحق لهم 80، يحصلون على 80؛ (2) حملة الأسهم الممتازة، المستحق لهم 30، يحصلون على 20؛ (3) حملة الأسهم العادية يحصلون على 0.',
          ),
          caption: L('1: bondholders. 2: preferred shareholders. 3: common shareholders. Dashed: what was owed. In millions; illustrative figures.', '1: حملة السندات. 2: حملة الأسهم الممتازة. 3: حملة الأسهم العادية. المتقطع: ما كان مستحقًا. بالملايين؛ أرقام توضيحية.'),
        }),
        table(
          [L('Claim', 'الحق'), L('What it pays', 'ما يدفعه'), L('If things go wrong', 'إذا ساءت الأمور')],
          [
            [L('Bond', 'السند'), L('Fixed coupons and the face value', 'كوبونات ثابتة والقيمة الاسمية'), L('Paid first; missing a payment is a default', 'يُدفع أولًا؛ وتفويت دفعة تعثّر')],
            [L('Preferred stock', 'السهم الممتاز'), L('A fixed dividend, ahead of common shares; usually no vote', 'توزيعات ثابتة قبل الأسهم العادية؛ وعادةً بلا تصويت'), L('Can be skipped; skipped dividends usually pile up', 'يمكن تخطيها؛ والتوزيعات المتخطاة تتراكم عادةً')],
            [L('Common stock', 'السهم العادي'), L('Dividends if the board decides, plus any growth; a vote', 'توزيعات إن قرر المجلس، وأي نمو؛ وحق التصويت'), L('Paid last, often nothing', 'يُدفع أخيرًا، وكثيرًا لا شيء')],
          ],
        ),
        html(L(
          '<p><strong>Preferred stock</strong> behaves more like a bond than a share. Its fixed dividend never grows, so it is often valued like a perpetuity: a preferred share paying 6 a year, when investors want 8%, is worth about 6 ÷ 0.08 = 75. Common shares are harder to value, because their payments can grow.</p>',
          '<p><strong>السهم الممتاز</strong> يتصرف كسند أكثر منه كسهم. توزيعاته الثابتة لا تنمو، لذا يُقيَّم غالبًا كدفعة دائمة: سهم ممتاز يدفع 6 سنويًا، حين يطلب المستثمرون 8%، يساوي نحو 6 ÷ 0.08 = 75. أما الأسهم العادية فتقييمها أصعب، لأن دفعاتها قد تنمو.</p>',
        )),
        keyIdea(L(
          '<p>Bondholders are promised fixed payments and paid first; common shareholders get <strong>whatever is left</strong>, the most risk and the most upside. Preferred stock sits in between.</p>',
          '<p>حملة السندات موعودون بدفعات ثابتة ويُدفع لهم أولًا؛ وحملة الأسهم العادية يحصلون على <strong>ما يتبقى</strong>، أكثر مخاطرة وأكثر فرصة للربح. والأسهم الممتازة بينهما.</p>',
        )),
        exercise('invsd-q001'),
        exercise('invsd-q002'),
        exercise('invsd-q003'),
        html(L(
          '<h3>Valuing a share by its dividends</h3><p>Noor studies <strong>Oasis Water (fictional)</strong>, a steady utility. It will pay a dividend of <strong>3</strong> per share next year, and its dividends have grown about <strong>2% a year</strong> for decades. Investors want about <strong>8% a year</strong> from shares this safe. What is one share worth?</p>',
          '<h3>تقييم السهم بتوزيعاته</h3><p>تدرس نور <strong>أوايسس ووتر (خيالية)</strong>، وهي شركة مرافق مستقرة. ستدفع توزيعات قدرها <strong>3</strong> للسهم العام القادم، ونمت توزيعاتها نحو <strong>2% سنويًا</strong> لعقود. ويطلب المستثمرون نحو <strong>8% سنويًا</strong> من أسهم بهذه الدرجة من الأمان. كم يساوي السهم الواحد؟</p>',
        )),
        predict(
          L('What is a share of Oasis Water worth?', 'كم يساوي سهم أوايسس ووتر؟'),
          [L('About 37.50', 'نحو 37.50'), L('About 50', 'نحو 50'), L('About 150', 'نحو 150')],
          1,
          L(
            'About 50: 3 ÷ (0.08 − 0.02). Without growth it would be 3 ÷ 0.08 = 37.50; the 2% growth adds a third. (Illustrative figures.)',
            'نحو 50: 3 ÷ (0.08 − 0.02). ولولا النمو لكان 3 ÷ 0.08 = 37.50؛ فالنمو البالغ 2% يضيف الثلث. (أرقام توضيحية.)',
          ),
        ),
        html(L(
          '<p>A share is worth the present value of all the dividends it will ever pay. A company has no end date, so the stream runs forever. Even if you sell next year, the buyer pays you for the dividends after that. When dividends grow at a steady rate, that endless sum shrinks to one line: the <strong>dividend discount model</strong>, or Gordon growth model.</p>',
          '<p>يساوي السهم القيمة الحالية لكل التوزيعات التي سيدفعها. وليس للشركة تاريخ انتهاء، فالسلسلة تستمر إلى الأبد. وحتى إن بعت العام القادم، فإن المشتري يدفع لك ثمن التوزيعات التي تليه. وحين تنمو التوزيعات بمعدل ثابت، يتقلص ذلك المجموع اللانهائي إلى سطر واحد: <strong>نموذج خصم التوزيعات</strong> (<span lang="en">Dividend Discount Model</span>)، أو نموذج جوردون للنمو.</p>',
        )),
        formula('P = D1 ÷ (r − g)', L(
          'D1 is next year’s dividend, r the yearly return investors require and g the yearly growth of dividends, forever. It only works when g is below r. Example: 3 ÷ (0.08 − 0.02) = 50.',
          'حيث D1 توزيعات العام القادم، وr العائد السنوي الذي يطلبه المستثمرون، وg النمو السنوي للتوزيعات إلى الأبد. ولا يصلح إلا حين يكون g أقل من r. مثال: 3 ÷ (0.08 − 0.02) = 50.',
        )),
        html(L(
          '<p>The model is very sensitive. With growth of 3% instead of 2%, the price jumps to 3 ÷ 0.05 = 60. If investors want 9% instead of 8%, it drops to 3 ÷ 0.07 ≈ 42.86. That is why share prices move so much on news about growth or interest rates. Turned around, it says a share’s expected return is its dividend yield plus its growth.</p>',
          '<p>النموذج شديد الحساسية. بنمو 3% بدل 2%، يقفز السعر إلى 3 ÷ 0.05 = 60. وإن طلب المستثمرون 9% بدل 8%، ينخفض إلى 3 ÷ 0.07 ≈ 42.86. لهذا تتحرك أسعار الأسهم كثيرًا مع أخبار النمو أو أسعار الفائدة. ومعكوسًا، يقول النموذج إن العائد المتوقع (<span lang="en">Expected Return</span>) للسهم هو عائد توزيعاته مضافًا إليه نموه.</p>',
        )),
        diagram({
          fig: L('Illustration', 'توضيح'),
          title: L('One dividend, five growth rates', 'توزيعات واحدة وخمسة معدلات نمو'),
          src: '/diagrams/eq-ddm.svg',
          alt: L(
            'Bar chart: with a dividend of 3 and a required return of 8%, the share is worth 37.50 at 0% growth, 42.86 at 1%, 50 at 2%, 60 at 3% and 75 at 4%.',
            'رسم بالأعمدة: بتوزيعات 3 وعائد مطلوب 8%، يساوي السهم 37.50 بنمو 0%، و42.86 بنمو 1%، و50 بنمو 2%، و60 بنمو 3%، و75 بنمو 4%.',
          ),
          caption: L('Yearly dividend growth. Price = 3 ÷ (8% − growth). Oasis Water (fictional); illustrative figures.', 'النمو السنوي للتوزيعات. السعر = 3 ÷ (8% − النمو). أوايسس ووتر (خيالية)؛ أرقام توضيحية.'),
        }),
        box('mistake', L('Common mistake', 'خطأ شائع'), L(
          'Using the model for a fast grower. When g gets close to r, the answer explodes: at 7% growth, 3 ÷ 0.01 = 300. No company outgrows the economy forever, so use a modest long-run growth rate and treat the result as a rough guide, not a precise price.',
          'استخدام النموذج لشركة سريعة النمو. حين يقترب g من r، تنفجر النتيجة: بنمو 7%، 3 ÷ 0.01 = 300. ولا توجد شركة تنمو أسرع من الاقتصاد إلى الأبد، لذا استخدم معدل نمو متواضعًا طويل الأجل، وعامل النتيجة دليلًا تقريبيًا لا سعرًا دقيقًا.',
        )),
        keyIdea(L(
          '<p>A share is worth the <strong>present value of its future dividends</strong>. With steady growth, P = D1 ÷ (r − g), and small changes in r or g move the price a lot.</p>',
          '<p>يساوي السهم <strong>القيمة الحالية لتوزيعاته المستقبلية</strong>. ومع نمو ثابت، P = D1 ÷ (r − g)، والتغيرات الصغيرة في r أو g تحرّك السعر كثيرًا.</p>',
        )),
        exercise('invsd-q004'),
        exercise('invsd-q005'),
        exercise('invsd-q006'),
        takeaways([
          L('Bondholders are paid first; common shareholders own whatever is left.', 'حملة السندات يُدفع لهم أولًا، وحملة الأسهم العادية يملكون ما يتبقى.'),
          L('Preferred stock pays a fixed dividend and behaves like a bond.', 'السهم الممتاز يدفع توزيعات ثابتة ويتصرف كالسند.'),
          L('A share is worth the present value of its future dividends: P = D1 ÷ (r − g).', 'يساوي السهم القيمة الحالية لتوزيعاته المستقبلية: P = D1 ÷ (r − g).'),
          L('The model breaks down for fast growers, when g gets close to r.', 'ينهار النموذج مع الشركات سريعة النمو، حين تقترب g من r.'),
        ]),
      ],
    }),

    section({
      id: 'options',
      lessons: ['options'],
      label: L('Lesson 2', 'الدرس 2'),
      nav: L('Derivatives and alternatives', 'المشتقات والبدائل'),
      title: L('Options, futures, and assets beyond the usual', 'الخيارات والعقود المستقبلية، والأصول غير المألوفة'),
      standfirst: L('Rights, obligations and private funds: what each offers, and what it can cost.', 'حقوق والتزامات وصناديق خاصة: ما يقدمه كل منها، وما قد يكلّفه.'),
      blocks: [
        objectives([
          L('How calls and puts pay, and who carries the risk', 'كيف تدفع خيارات الشراء والبيع، ومن يتحمّل المخاطرة'),
          L('How forwards and futures lock in a price today', 'كيف تثبّت العقود الآجلة والمستقبلية سعرًا اليوم'),
          L('Why futures are settled every day', 'لماذا تُسوّى العقود المستقبلية كل يوم'),
          L('What alternative assets offer, and what they cost', 'ما تقدمه الأصول البديلة، وما تكلّفه'),
        ]),
        html(L(
          '<h3>Paying for a right, not a duty</h3><p>Karim thinks <strong>Desert Tech (fictional)</strong>, now at <strong>100</strong>, could jump after a product launch, but he fears a flop. A friend suggests a <strong>call option</strong>: pay <strong>5</strong> today for the right to buy one share at 100 at any point in the next three months. Three months later, the share is at <strong>120</strong>.</p>',
          '<h3>أن تدفع ثمن حق لا واجب</h3><p>يظن كريم أن سهم <strong>ديزرت تك (خيالية)</strong>، وسعره الآن <strong>100</strong>، قد يقفز بعد إطلاق منتج، لكنه يخشى الفشل. يقترح صديق <strong>خيار شراء</strong> (<span lang="en">Call Option</span>): ادفع <strong>5</strong> اليوم مقابل حق شراء سهم واحد بـ100 في أي وقت خلال الأشهر الثلاثة القادمة. وبعد ثلاثة أشهر، صار السهم <strong>120</strong>.</p>',
        )),
        predict(
          L('What is Karim’s profit on the call?', 'كم ربح كريم من خيار الشراء؟'),
          [L('15', '15'), L('20', '20'), L('25', '25')],
          0,
          L(
            '15. He buys at 100 a share worth 120, a payoff of 20, but he paid 5 for the right. Had the share ended at 90, he would have let the option lapse and lost just the 5. (Illustrative figures.)',
            '15. يشتري بـ100 سهمًا قيمته 120، أي عائد 20، لكنه دفع 5 ثمنًا للحق. ولو انتهى السهم عند 90، لترك الخيار ينتهي وخسر الـ5 فقط. (أرقام توضيحية.)',
          ),
        ),
        html(L(
          '<p>A <strong>derivative</strong> is a contract whose value comes from something else: a share, a bond, a currency, a barrel of oil. <strong>Options</strong> are one kind. A <strong>call</strong> gives the right, not the duty, to buy at a fixed price, the <strong>strike</strong>, until a set date. A <strong>put</strong> gives the right to sell. The buyer pays for that right: the <strong>premium</strong>.</p>',
          '<p><strong>المشتق</strong> (<span lang="en">Derivatives</span>) عقد تأتي قيمته من شيء آخر: سهم أو سند أو عملة أو برميل نفط. و<strong>الخيارات</strong> نوع منه. <strong>خيار الشراء</strong> يعطي الحق، لا الواجب، في الشراء بسعر ثابت هو <strong>سعر التنفيذ</strong> (<span lang="en">Strike Price</span>)، حتى تاريخ محدد. و<strong>خيار البيع</strong> (<span lang="en">Put Option</span>) يعطي الحق في البيع. ويدفع المشتري ثمن هذا الحق: <strong>علاوة الخيار</strong>.</p>',
        )),
        diagram({
          fig: L('Illustration', 'توضيح'),
          title: L('Profit at expiry: a call and a put', 'الربح عند الانتهاء: خيار شراء وخيار بيع'),
          src: '/diagrams/opt-payoff.svg',
          alt: L(
            'Line chart of profit against the share price at expiry, from 70 to 130. The call loses 5 below 100 and gains up to 25 at 130; the put gains up to 25 at 70 and loses 5 above 100.',
            'رسم خطي للربح مقابل سعر السهم عند الانتهاء، من 70 إلى 130. خيار الشراء يخسر 5 تحت 100 ويربح حتى 25 عند 130؛ وخيار البيع يربح حتى 25 عند 70 ويخسر 5 فوق 100.',
          ),
          caption: L('Share price at expiry. Blue: a call. Rust: a put. Strike 100, premium 5. Illustrative figures.', 'سعر السهم عند الانتهاء. الأزرق: خيار شراء. الأحمر: خيار بيع. سعر التنفيذ 100 والعلاوة 5. أرقام توضيحية.'),
        }),
        html(L(
          '<p>Whoever <strong>buys</strong> an option can lose only the premium. Whoever <strong>sells</strong> one pockets the premium but takes the other side: on a call, the loss has no limit. Options let investors protect a holding, since a put works like insurance against a fall, or bet with leverage: a small premium controls a large position, and many options bought expire worthless.</p>',
          '<p>من <strong>يشتري</strong> خيارًا لا يخسر إلا العلاوة. ومن <strong>يبيعه</strong> يقبض العلاوة لكنه يأخذ الطرف الآخر: في خيار الشراء لا حد للخسارة. تتيح الخيارات للمستثمرين حماية ما يملكون، إذ يعمل خيار البيع كتأمين ضد الهبوط، أو المراهنة بالرافعة المالية (<span lang="en">Leverage</span>): علاوة صغيرة تتحكم في مركز كبير، وكثير من الخيارات المشتراة تنتهي بلا قيمة.</p>',
        )),
        keyIdea(L(
          '<p>A call pays when the price ends <strong>above</strong> the strike, a put when it ends <strong>below</strong>. The buyer can lose only the premium; the seller can lose much more.</p>',
          '<p>خيار الشراء يدفع حين ينتهي السعر <strong>فوق</strong> سعر التنفيذ، وخيار البيع حين ينتهي <strong>تحته</strong>. المشتري لا يخسر إلا العلاوة؛ والبائع قد يخسر أكثر بكثير.</p>',
        )),
        exercise('invsd-q007'),
        exercise('invsd-q008'),
        exercise('invsd-q009'),
        html(L(
          '<h3>Fixing a price today for a trade later</h3><p>Noor’s uncle grows wheat. The harvest is six months away, and he fears the price will <strong>fall</strong> by then. A local miller fears the opposite: a <strong>rise</strong> would squeeze his margins. Today wheat sells for <strong>200</strong> a tonne. The miller offers to agree on 200 now, for delivery at harvest.</p>',
          '<h3>تثبيت سعر اليوم لصفقة لاحقة</h3><p>خال نور يزرع القمح. يفصله عن الحصاد ستة أشهر، ويخشى أن <strong>يهبط</strong> السعر بحلول ذلك الوقت. ويخشى طحّان محلي العكس: <strong>الارتفاع</strong> سيضغط هوامشه. يُباع القمح اليوم بـ<strong>200</strong> للطن. يعرض الطحّان الاتفاق على 200 الآن، مع التسليم عند الحصاد.</p>',
        )),
        choice(L('What would you do in the uncle’s place?', 'ماذا كنت ستفعل مكان الخال؟'), [
          [
            L('Wait and sell at whatever the harvest price is', 'أنتظر وأبيع بأي سعر يكون عند الحصاد'),
            L('If wheat climbs to 240 he gains; if it slides to 160 his year’s work is worth a fifth less. He carries all the risk.', 'إن صعد القمح إلى 240 ربح؛ وإن انزلق إلى 160 خسر عمل عامه خُمس قيمته. يتحمل المخاطرة كلها.'),
          ],
          [
            L('Agree 200 now for the whole crop', 'أتفق على 200 الآن للمحصول كله'),
            L('He knows exactly what he will get, whatever happens. He gives up any rise, and depends on the miller keeping his word.', 'يعرف تمامًا ما سيحصل عليه مهما حدث. يتخلى عن أي ارتفاع، ويعتمد على وفاء الطحّان بوعده.'),
          ],
          [
            L('Agree 200 now for half the crop', 'أتفق على 200 الآن لنصف المحصول'),
            L('Half his income is fixed and half rides the market: a fall hurts less, and a rise still helps a little.', 'نصف دخله ثابت ونصفه يتبع السوق: الهبوط يؤلم أقل، والارتفاع يفيد قليلًا.'),
          ],
        ]),
        html(L(
          '<p>That deal is a <strong>forward contract</strong>: a private agreement to trade something at a set price on a set future date. No money changes hands at the start, and both sides lose their uncertainty. But each depends on the other honouring the deal, and getting out early is hard. A <strong>futures contract</strong> fixes those problems by trading the same idea on an exchange.</p>',
          '<p>هذه الصفقة <strong>عقد آجل</strong> (<span lang="en">Forward Contract</span>): اتفاق خاص لتبادل شيء بسعر محدد في تاريخ مستقبلي محدد. لا يتغير المال بين الأيدي في البداية، ويتخلص الطرفان من عدم اليقين. لكن كلًا منهما يعتمد على وفاء الآخر، والخروج المبكر صعب. و<strong>العقد المستقبلي</strong> (<span lang="en">Futures Contract</span>) يحل هذه المشكلات بتداول الفكرة نفسها في بورصة.</p>',
        )),
        table(
          [L('Feature', 'الخاصية'), L('Forward', 'العقد الآجل'), L('Futures', 'العقد المستقبلي')],
          [
            [L('Where', 'أين'), L('A private deal between two parties', 'صفقة خاصة بين طرفين'), L('On an exchange', 'في بورصة')],
            [L('Terms', 'الشروط'), L('Tailored', 'مفصّلة'), L('Standard sizes and dates', 'أحجام ومواعيد موحّدة')],
            [L('Settlement', 'التسوية'), L('Once, at the end', 'مرة واحدة في النهاية'), L('Every day', 'كل يوم')],
            [L('If one side fails', 'إذا تعثر طرف'), L('The other may lose', 'قد يخسر الآخر'), L('A clearing house stands behind both, backed by margin', 'غرفة مقاصة تضمن الطرفين، مدعومة بالهامش')],
          ],
        ),
        html(L(
          '<p>Futures are settled every day, which is called <strong>marking to market</strong>. If the price rises, the buyer’s account gains that day and the seller’s loses the same amount. Both sides keep a deposit, the <strong>margin</strong>, so a loser cannot walk away. Farmers and millers use futures to hedge; speculators use them to bet on prices.</p>',
          '<p>تُسوّى العقود المستقبلية كل يوم، وهو ما يُسمّى <strong>التسوية بسعر السوق</strong> (<span lang="en">Marking to Market</span>). إن ارتفع السعر، ربح حساب المشتري ذلك اليوم وخسر حساب البائع المبلغ نفسه. ويحتفظ الطرفان بوديعة هي <strong>الهامش</strong>، فلا يستطيع الخاسر أن ينسحب. يستخدم المزارعون والطحّانون العقود المستقبلية للتحوط؛ ويستخدمها المضاربون للمراهنة على الأسعار.</p>',
        )),
        diagram({
          fig: L('Illustration', 'توضيح'),
          title: L('Four days of a futures contract bought at 200', 'أربعة أيام لعقد مستقبلي اشتُري بـ200'),
          src: '/diagrams/fut-mtm.svg',
          alt: L(
            'Bar chart of daily gains and losses: day 1 −4, day 2 +7, day 3 +2, day 4 +5.',
            'رسم بالأعمدة للمكاسب والخسائر اليومية: اليوم 1 ‏−4، واليوم 2 ‏+7، واليوم 3 ‏+2، واليوم 4 ‏+5.',
          ),
          caption: L('Trading day. The price closes at 196, 203, 205 and 210; the buyer’s account moves by the change each day. Illustrative figures.', 'يوم التداول. يُغلق السعر عند 196 و203 و205 و210؛ ويتحرك حساب المشتري بمقدار التغير كل يوم. أرقام توضيحية.'),
        }),
        keyIdea(L(
          '<p>Forwards and futures <strong>lock in a price today</strong> for a trade later. Futures are standard, traded on exchanges and settled daily, so the risk that the other side fails almost disappears.</p>',
          '<p>العقود الآجلة والمستقبلية <strong>تثبّت سعرًا اليوم</strong> لصفقة لاحقة. والعقود المستقبلية موحّدة، وتُتداول في البورصات وتُسوّى يوميًا، فيكاد يختفي خطر تعثر الطرف الآخر.</p>',
        )),
        exercise('invsd-q010'),
        exercise('invsd-q011'),
        html(L(
          '<h3>Beyond shares, bonds and cash</h3><p>At a dinner, Karim meets a manager who invites him into a <strong>private fund</strong>. Money is locked in for five years, the fee is “<strong>2 and 20</strong>”, and the brochure says the world’s largest pension funds hold investments like it. Karim is flattered. Noor asks what 2 and 20 means.</p>',
          '<h3>ما وراء الأسهم والسندات والنقد</h3><p>في عشاء، يلتقي كريم بمدير يدعوه إلى <strong>صندوق خاص</strong>. يُحبس المال خمس سنوات، والرسوم «<strong>2 و20</strong>»، وتقول النشرة إن أكبر صناديق التقاعد في العالم تملك استثمارات مثله. يشعر كريم بالإطراء. وتسأله نور: ماذا تعني 2 و20؟</p>',
        )),
        myth(
          L('If big pension funds hold alternatives, they must be a better deal for everyone.', 'إن كانت صناديق التقاعد الكبرى تملك البدائل، فلا بد أنها صفقة أفضل للجميع.'),
          false,
          L(
            'Big funds can lock money away for decades, check managers closely and bargain down fees. A small investor gets the high fees and the lock-up without those advantages.',
            'الصناديق الكبرى تستطيع حبس المال لعقود، وتدقيق المديرين عن قرب، والتفاوض لخفض الرسوم. أما المستثمر الصغير فيتحمل الرسوم المرتفعة وحبس المال دون هذه المزايا.',
          ),
        ),
        html(L(
          '<p><strong>Traditional assets</strong> are shares, bonds and cash, traded every day at public prices. <strong>Alternatives</strong> are the rest: hedge funds, private equity and venture capital, property and infrastructure, commodities, even art and wine. Large investors hold them to spread risk and to be paid for locking money away. Four you will hear about:</p>',
          '<p><strong>الأصول التقليدية</strong> هي الأسهم (<span lang="en">Stocks</span>) والسندات (<span lang="en">Bonds</span>) والنقد، وتُتداول كل يوم بأسعار علنية. و<strong>البدائل</strong> هي ما سواها: صناديق التحوط، والملكية الخاصة ورأس المال الجريء، والعقار والبنية التحتية، والسلع، وحتى الفن والنبيذ. يملكها كبار المستثمرين لتوزيع المخاطر ولتقاضي ثمن حبس أموالهم. إليك أربعة ستسمع عنها:</p>',
        )),
        table(
          [L('Alternative', 'البديل'), L('What it is', 'ما هو')],
          [
            [L('Hedge fund', 'صندوق التحوط'), L('A lightly regulated fund that can bet on falls, borrow and trade almost anything', 'صندوق خفيف التنظيم يستطيع المراهنة على الهبوط والاقتراض وتداول أي شيء تقريبًا')],
            [L('Private equity', 'الملكية الخاصة'), L('Buys whole companies, often with borrowed money, to improve and sell them years later', 'تشتري شركات كاملة، غالبًا بمال مقترض، لتحسّنها وتبيعها بعد سنوات')],
            [L('Venture capital', 'رأس المال الجريء'), L('Backs young start-ups; most fail, and a few winners pay for the rest', 'يموّل الشركات الناشئة؛ يفشل معظمها، وقلة رابحة تعوّض الباقي')],
            [L('Commodities', 'السلع'), L('Raw materials such as oil, metals and grain, usually held through futures', 'مواد خام مثل النفط والمعادن والحبوب، تُملك عادةً عبر العقود المستقبلية')],
          ],
        ),
        html(L(
          '<p>The catch: alternatives are often <strong>illiquid</strong>, with money locked for years; <strong>opaque</strong>, since prices are estimates rather than trades; and <strong>expensive</strong>. Under “2 and 20”, the fund takes 2% of the money every year plus 20% of the gains. In a year when 100 grows by 10, the investor keeps about 6.</p>',
          '<p>المشكلة: البدائل كثيرًا ما تكون <strong>غير سائلة</strong>، يُحبس فيها المال لسنوات؛ و<strong>غامضة</strong>، إذ الأسعار تقديرات لا صفقات؛ و<strong>مكلفة</strong>. وفق «2 و20» يأخذ الصندوق 2% من المال كل عام و20% من الأرباح. وفي عام تنمو فيه 100 بمقدار 10، لا يبقى للمستثمر إلا نحو 6.</p>',
        )),
        diagram({
          fig: L('Illustration', 'توضيح'),
          title: L('A gain of 10 under “2 and 20”', 'ربح قدره 10 وفق «2 و20»'),
          src: '/diagrams/alt-fees.svg',
          alt: L(
            'Waterfall chart: a gain of 10 on 100, minus 2 for the yearly fee and 2 for 20% of the gain, leaves 6.',
            'رسم شلالي: ربح 10 على 100، مطروحًا منه 2 للرسم السنوي و2 مقابل 20% من الربح، يترك 6.',
          ),
          caption: L('Left to right: the gain before fees, the 2% yearly fee, 20% of the gain, what the investor keeps. Illustrative figures.', 'من اليسار إلى اليمين: الربح قبل الرسوم، والرسم السنوي 2%، و20% من الربح، وما يبقى للمستثمر. أرقام توضيحية.'),
        }),
        keyIdea(L(
          '<p>Alternatives can spread risk, but they are <strong>harder to sell, harder to value and costly</strong>; their fees can eat a large share of the return.</p>',
          '<p>البدائل قد توزّع المخاطر، لكنها <strong>أصعب بيعًا وأصعب تقييمًا ومكلفة</strong>؛ وقد تلتهم رسومها حصة كبيرة من العائد.</p>',
        )),
        exercise('invsd-q012'),
        exercise('invsd-q013'),
        takeaways([
          L('A call pays above the strike, a put below; the buyer risks only the premium.', 'خيار الشراء يدفع فوق سعر التنفيذ، وخيار البيع تحته، والمشتري لا يخاطر إلا بالعلاوة.'),
          L('An option seller can lose much more than the premium.', 'بائع الخيار قد يخسر أكثر بكثير من العلاوة.'),
          L('Futures are standard forwards, traded on exchanges and settled daily.', 'العقود المستقبلية عقود آجلة موحّدة، تُتداول في البورصات وتُسوّى يوميًا.'),
          L('Alternatives are harder to sell, harder to value and costly; fees can eat much of the return.', 'البدائل أصعب بيعًا وأصعب تقييمًا ومكلفة، وقد تلتهم رسومها كثيرًا من العائد.'),
        ]),
      ],
    }),
  ],
  questions,
}
