// Original course content. Companies are fictional and every figure is an illustration, not a recommendation.
// Portfolio science, unit 13: the capital asset pricing model and factor models. Noor (نور) and Karim (كريم) ask
// what the best risky portfolio is if everyone uses the same maths, and which risks earn a reward.
import type { Module } from '../../types'
import { L, box, cover, diagram, exercise, formula, html, keyIdea, mcq, myth, objectives, predict, section, table, takeaways } from '../../helpers'

const W = 'capm'
const P = 'invcm'

const questions = [
  mcq(P, W, 1, 'market',
    L('In the CAPM, the market portfolio holds…', 'في نموذج CAPM، تملك محفظة السوق…'),
    [L('Every risky asset, in proportion to its market value', 'كل أصل خطر، بنسبة قيمته السوقية'), L('Equal amounts of every share', 'مبالغ متساوية من كل سهم'), L('Only the safest shares', 'الأسهم الأكثر أمانًا فقط')], 0,
    L('A company worth 5% of the whole market makes up 5% of the market portfolio. That is what a broad index fund weighted by value holds.', 'الشركة التي تساوي 5% من السوق كله تشكّل 5% من محفظة السوق. وهذا ما يملكه صندوق مؤشر واسع مرجّح بالقيمة.')),
  mcq(P, W, 2, 'market',
    L('Why does the CAPM support low-cost passive investing?', 'لماذا يدعم نموذج CAPM الاستثمار السلبي منخفض التكلفة؟'),
    [L('Everyone’s best risky portfolio turns out to be the whole market', 'لأن أفضل محفظة خطرة للجميع تبيّن أنها السوق كله'), L('Index funds are guaranteed to rise', 'لأن صناديق المؤشرات مضمونة الارتفاع'), L('Active funds are banned', 'لأن الصناديق النشطة محظورة')], 0,
    L('If the market is the optimal risky portfolio, holding it cheaply and adding safety to taste is hard to beat.', 'إن كان السوق هو المحفظة الخطرة المثلى، فامتلاكه بتكلفة منخفضة وإضافة الأمان حسب الرغبة يصعب التفوق عليه.')),
  mcq(P, W, 3, 'market',
    L('The market is expected to return 7% and the safe rate is 2%. The market risk premium is…', 'العائد المتوقع للسوق 7% والمعدل الآمن 2%. علاوة مخاطرة السوق…'),
    [L('5%', '5%'), L('7%', '7%'), L('9%', '9%')], 0,
    L('It is the extra return expected from the whole market over the safe rate: 7% − 2% = 5%.', 'إنها العائد الإضافي المتوقع من السوق كله فوق المعدل الآمن: 7% − 2% = 5%.')),
  mcq(P, W, 4, 'beta',
    L('A share has a beta of 1.2. When the market rises 10%, the share tends to…', 'سهم له بيتا قدرها 1.2. حين يرتفع السوق 10%، يميل السهم إلى…'),
    [L('Rise about 12%', 'الارتفاع نحو 12%'), L('Rise about 10%', 'الارتفاع نحو 10%'), L('Fall about 12%', 'الهبوط نحو 12%')], 0,
    L('Beta measures how strongly a share moves with the market: 1.2 × 10% = 12%. It falls more than the market too.', 'بيتا تقيس قوة تحرك السهم مع السوق: 1.2 × 10% = 12%. وهو يهبط أكثر من السوق أيضًا.')),
  mcq(P, W, 5, 'beta',
    L('The safe rate is 2%, the market risk premium is 6% and a share’s beta is 1.5. What return does the CAPM expect?', 'المعدل الآمن 2%، وعلاوة مخاطرة السوق 6%، وبيتا السهم 1.5. ما العائد الذي يتوقعه نموذج CAPM؟'),
    [L('11%', '11%'), L('9%', '9%'), L('8%', '8%')], 0,
    L('E(r) = rf + β × premium = 2% + 1.5 × 6% = 2% + 9% = 11%.', 'E(r) = rf + β × العلاوة = 2% + 1.5 × 6% = 2% + 9% = 11%.')),
  mcq(P, W, 6, 'beta',
    L('In the CAPM, which kind of risk earns a higher expected return?', 'في نموذج CAPM، أي نوع من المخاطرة يكسب عائدًا متوقعًا أعلى؟'),
    [L('Only systematic risk, measured by beta', 'المخاطرة المنتظمة وحدها، مقيسة ببيتا'), L('Any volatility at all', 'أي تقلب كان'), L('Only firm-specific risk', 'المخاطرة الخاصة بالشركة وحدها')], 0,
    L('Firm-specific risk disappears in a diversified portfolio, so it earns nothing. A volatile share with a low beta is expected to earn little.', 'المخاطرة الخاصة بالشركة تختفي في محفظة متنوعة، فلا تكسب شيئًا. والسهم المتقلب ذو البيتا المنخفضة يُتوقع أن يكسب قليلًا.')),
  mcq(P, W, 7, 'factors',
    L('The Fama–French three-factor model explains returns with…', 'يفسّر نموذج فاما وفرنش ثلاثي العوامل العوائد بـ…'),
    [L('The market, size and value', 'السوق والحجم والقيمة'), L('Interest rates, oil and gold', 'أسعار الفائدة والنفط والذهب'), L('Beta alone', 'بيتا وحدها')], 0,
    L('It adds two factors to the market: small companies minus big ones (SMB), and cheap companies minus expensive ones by book-to-market (HML).', 'يضيف عاملين إلى السوق: الشركات الصغيرة ناقص الكبيرة (SMB)، والشركات الرخيصة ناقص الغالية حسب القيمة الدفترية إلى السوقية (HML).')),
  mcq(P, W, 8, 'factors',
    L('In factor models, “value” (HML) compares…', 'في نماذج العوامل، يقارن عامل «القيمة» (HML) بين…'),
    [L('Companies cheap relative to their book value with expensive ones', 'شركات رخيصة نسبةً إلى قيمتها الدفترية وأخرى غالية'), L('Big companies with small ones', 'الشركات الكبيرة والصغيرة'), L('Shares with bonds', 'الأسهم والسندات')], 0,
    L('HML is “high minus low” book-to-market: shares priced low against their accounts minus those priced high.', 'HML تعني «المرتفع ناقص المنخفض» في نسبة القيمة الدفترية إلى السوقية: أسهم منخفضة السعر قياسًا بحساباتها ناقص أسهم مرتفعة السعر.')),
  mcq(P, W, 9, 'factors',
    L('A fund beat the market, but it held mostly small, cheap companies. A factor model might show that…', 'تفوّق صندوق على السوق، لكنه كان يملك غالبًا شركات صغيرة ورخيصة. قد يُظهر نموذج العوامل أن…'),
    [L('Much of its extra return came from size and value, not skill', 'كثيرًا من عائده الإضافي جاء من الحجم والقيمة لا من المهارة'), L('The manager is certainly a genius', 'المدير عبقري بلا شك'), L('The fund took no risk', 'الصندوق لم يتحمل أي مخاطرة')], 0,
    L('Factor models separate returns that come from leaning into known factors from what is left over, the alpha, which may reflect skill.', 'نماذج العوامل تفصل العوائد الناتجة عن الميل إلى عوامل معروفة عن الباقي، أي ألفا، التي قد تعكس المهارة.')),
  mcq(P, W, 10, 'capm-test',
    L('Researchers buy 1,000 of high-beta shares and sell short 1,000 of low-beta shares. What does this portfolio cost to set up?', 'يشتري باحثون بـ1,000 أسهمًا عالية البيتا ويبيعون على المكشوف بـ1,000 أسهمًا منخفضة البيتا. كم يكلّف إنشاء هذه المحفظة؟'),
    [L('Nothing: the short sale pays for the purchase', 'لا شيء: البيع على المكشوف يموّل الشراء'), L('1,000', '1,000'), L('2,000', '2,000')], 0,
    L('It is a zero-cost, or long–short, portfolio. Its return is the gap between the two groups, which is exactly what a test of beta needs to measure.', 'إنها محفظة صفرية التكلفة، أو محفظة شراء وبيع على المكشوف. عائدها هو الفارق بين المجموعتين، وهو بالضبط ما يحتاج اختبار بيتا إلى قياسه.')),
  mcq(P, W, 11, 'capm-test',
    L('What have tests of the CAPM, such as Fama and French in 1992, found about beta?', 'ماذا وجدت اختبارات النموذج، مثل دراسة فاما وفرنش عام 1992، بشأن بيتا؟'),
    [L('Average returns rose less with beta than the model predicts', 'متوسط العوائد ارتفع مع بيتا أقل مما يتوقعه النموذج'), L('Returns rose exactly as the model predicts', 'العوائد ارتفعت تمامًا كما يتوقع النموذج'), L('High-beta shares always lost money', 'الأسهم عالية البيتا خسرت دائمًا')], 0,
    L('The measured line is flatter than the theory: low-beta shares did better, and high-beta shares worse, than predicted. Over 1963–1990, Fama and French found it nearly flat.', 'الخط المقيس أكثر استواءً من النظرية: أدّت الأسهم منخفضة البيتا أفضل، والمرتفعة أسوأ، مما كان متوقعًا. وبين 1963 و1990 وجده فاما وفرنش شبه مستوٍ.')),
  mcq(P, W, 12, 'capm-test',
    L('Why do most companies still use the CAPM to estimate the return their shareholders expect?', 'لماذا ما زالت معظم الشركات تستخدم النموذج لتقدير العائد الذي يتوقعه مساهموها؟'),
    [L('It is simple and gives a reasonable benchmark, even if it is not exact', 'لأنه بسيط ويعطي معيارًا معقولًا، وإن لم يكن دقيقًا'), L('It has been proven exactly right', 'لأنه ثبت أنه صحيح تمامًا'), L('The law requires it', 'لأن القانون يفرضه')], 0,
    L('In a 2001 survey, 73.5% of the finance chiefs asked used it. Its inputs are easy to find and its logic is clear: more market risk calls for more return.', 'في استطلاع عام 2001 كان 73.5% من المديرين الماليين المشاركين يستخدمونه. مدخلاته سهلة المنال ومنطقه واضح: مخاطرة سوق أكثر تتطلب عائدًا أكثر.')),
]

export const capm: Module = {
  id: W,
  courseId: 'investing',
  order: 13,
  cover: cover(
    L('Portfolio science · Module 13', 'علم المحافظ · الوحدة 13'),
    L('CAPM and factor models', 'نموذج تسعير الأصول الرأسمالية ونماذج العوامل'),
    L('≈ 25 min', '≈ 25 دقيقة'),
  ),
  sections: [
    section({
      id: 'market-portfolio',
      lessons: ['market-portfolio'],
      label: L('Lesson 1', 'الدرس 1'),
      nav: L('The market portfolio and beta', 'محفظة السوق وبيتا'),
      title: L('The capital asset pricing model', 'نموذج تسعير الأصول الرأسمالية'),
      standfirst: L('If everyone did the maths, everyone would hold the market, and beta would set each share’s return.', 'لو أجرى الجميع الحساب، لملك الجميع السوق، ولحدّدت بيتا عائد كل سهم.'),
      blocks: [
        objectives([
          L('Why, in the CAPM, everyone holds the market portfolio', 'لماذا يملك الجميع محفظة السوق في نموذج CAPM'),
          L('What the market risk premium is', 'ما علاوة مخاطرة السوق'),
          L('What beta measures, and how it sets expected return', 'ماذا تقيس بيتا، وكيف تحدد العائد المتوقع'),
          L('What alpha means', 'ما معنى ألفا'),
        ]),
        html(L(
          '<h3>If everyone did the maths</h3><p>Karim has a thought experiment. “Suppose every investor used Noor’s method: the same forecasts, the same safe rate, each choosing the risky mix with the best Sharpe ratio. They would all pick the <strong>same risky portfolio</strong>.” Noor nods. “Then which portfolio would it have to be?”</p>',
          '<h3>لو أجرى الجميع الحساب</h3><p>لدى كريم تجربة ذهنية. «لنفترض أن كل مستثمر استخدم طريقة نور: التوقعات نفسها والمعدل الآمن نفسه، وكل منهم يختار المزيج الخطر ذا أفضل نسبة شارب (<span lang="en">Sharpe Ratio</span>). سيختارون جميعًا <strong>المحفظة الخطرة نفسها</strong>». تومئ نور: «فأي محفظة يجب أن تكون؟»</p>',
        )),
        predict(
          L('If every investor held the same risky portfolio, what would it have to be?', 'لو امتلك كل المستثمرين المحفظة الخطرة نفسها، فماذا يجب أن تكون؟'),
          [L('The whole market, each asset in proportion to its value', 'السوق كله، كل أصل بنسبة قيمته'), L('The ten safest shares', 'الأسهم العشرة الأكثر أمانًا'), L('Only fast-growing tech shares', 'أسهم التقنية سريعة النمو فقط')],
          0,
          L(
            'The whole market. Every share must be owned by someone, so if everyone holds the same mix, that mix must contain every share in proportion to its market value.',
            'السوق كله. كل سهم يجب أن يملكه أحد، فإن امتلك الجميع المزيج نفسه، وجب أن يضم كل سهم بنسبة قيمته السوقية.',
          ),
        ),
        html(L(
          '<p>This is the reasoning behind the <strong>capital asset pricing model (CAPM)</strong>. It starts from bold assumptions: investors care only about expected return and volatility, they all see the same numbers, and they can borrow and lend at one safe rate. Then the optimal risky portfolio is the <strong>market portfolio</strong>, and each investor simply chooses how much safety to mix with it.</p>',
          '<p>هذا هو منطق <strong>نموذج تسعير الأصول الرأسمالية (CAPM)</strong>. يبدأ من افتراضات جريئة: المستثمرون لا يهتمون إلا بالعائد المتوقع (<span lang="en">Expected Return</span>) والتقلب (<span lang="en">Volatility</span>)، ويرون جميعًا الأرقام نفسها، ويستطيعون الاقتراض والإقراض بمعدل آمن واحد. عندها تكون المحفظة الخطرة المثلى (<span lang="en">Optimal Risky Portfolio</span>) هي <strong>محفظة السوق</strong> (<span lang="en">Market Portfolio</span>)، ويختار كل مستثمر ببساطة مقدار الأمان الذي يمزجه بها.</p>',
        )),
        diagram({
          fig: L('Illustration', 'توضيح'),
          title: L('A market of four companies', 'سوق من أربع شركات'),
          src: '/diagrams/capm-weights.svg',
          alt: L(
            'Bar split in four: companies worth 500, 300, 150 and 50 make up 50%, 30%, 15% and 5% of the market portfolio.',
            'شريط مقسوم إلى أربعة: شركات قيمتها 500 و300 و150 و50 تشكّل 50% و30% و15% و5% من محفظة السوق.',
          ),
          caption: L('Top: each company’s market value. Inside: its share of the market portfolio. Illustrative figures.', 'في الأعلى: القيمة السوقية لكل شركة. في الداخل: حصتها من محفظة السوق. أرقام توضيحية.'),
        }),
        html(L(
          '<p>The conclusion is striking: a <strong>low-cost fund that tracks the whole market</strong> is efficient. Real life breaks the assumptions, but the evidence that most active funds trail their index after fees over long periods fits the idea. The reward for holding the market rather than the safe asset is the <strong>market risk premium</strong>.</p>',
          '<p>الخلاصة لافتة: <strong>صندوق منخفض التكلفة يتتبع السوق كله</strong> صندوق كفء. الواقع يخرق الافتراضات، لكن الأدلة على أن معظم الصناديق النشطة تتخلف عن مؤشرها بعد الرسوم على المدى الطويل تتفق مع الفكرة. والمكافأة على امتلاك السوق بدل الأصل الآمن هي <strong>علاوة مخاطرة السوق</strong> (<span lang="en">Market Risk Premium</span>).</p>',
        )),
        formula('Market risk premium = E(rm) − rf', L(
          'E(rm) is the expected return of the market and rf the safe rate. Example: 8% − 3% = 5%.',
          'حيث E(rm) العائد المتوقع للسوق وrf المعدل الآمن. مثال: 8% − 3% = 5%.',
        )),
        keyIdea(L(
          '<p>In the CAPM everyone holds the <strong>market portfolio</strong>: owning the whole market cheaply is efficient, and its reward is the market risk premium.</p>',
          '<p>في نموذج CAPM يملك الجميع <strong>محفظة السوق</strong>: امتلاك السوق كله بتكلفة منخفضة كفء، ومكافأته علاوة مخاطرة السوق.</p>',
        )),
        exercise('invcm-q001'),
        exercise('invcm-q002'),
        exercise('invcm-q003'),
        html(L(
          '<h3>Beta: the only risk that pays</h3><p>Noor compares <strong>Oasis Water (fictional)</strong> and <strong>Desert Tech (fictional)</strong>. When the market moves 10%, Oasis Water tends to move about 5%, and Desert Tech about <strong>15%</strong>. The safe rate is <strong>3%</strong>, and investors expect the market to pay <strong>5%</strong> more than that.</p>',
          '<h3>بيتا: المخاطرة الوحيدة التي تدفع</h3><p>تقارن نور بين <strong>أوايسس ووتر (خيالية)</strong> و<strong>ديزرت تك (خيالية)</strong>. حين يتحرك السوق 10%، تميل أوايسس ووتر إلى التحرك نحو 5%، وديزرت تك نحو <strong>15%</strong>. المعدل الآمن <strong>3%</strong>، ويتوقع المستثمرون أن يدفع السوق <strong>5%</strong> أكثر منه.</p>',
        )),
        predict(
          L('What return should Desert Tech be expected to offer?', 'ما العائد الذي ينبغي أن يُتوقع من ديزرت تك؟'),
          [L('8%', '8%'), L('10.5%', '10.5%'), L('15%', '15%')],
          1,
          L(
            '10.5%: the safe 3% plus 1.5 times the market’s 5% premium. It carries one and a half times the market’s risk, so it must pay one and a half times the premium. (Illustrative figures.)',
            '10.5%: الـ3% الآمنة زائد 1.5 ضعف علاوة السوق البالغة 5%. إنها تحمل مخاطرة السوق مرة ونصفًا، فعليها أن تدفع العلاوة مرة ونصفًا. (أرقام توضيحية.)',
          ),
        ),
        html(L(
          '<p>In the CAPM, only systematic risk is rewarded, and it is measured by <strong>beta</strong>: how strongly a share tends to move with the market. The market itself has a beta of 1. A beta of 0.5 means half the market’s swings; 1.5 means swings 50% bigger. A share’s own ups and downs do not count, because diversification removes them.</p>',
          '<p>في نموذج CAPM، لا تُكافأ إلا المخاطرة المنتظمة (<span lang="en">Systematic Risk</span>)، وتُقاس بـ<strong>بيتا</strong>: مدى قوة تحرك السهم مع السوق. بيتا السوق نفسه 1. بيتا 0.5 تعني نصف تأرجحات السوق؛ و1.5 تعني تأرجحات أكبر بنسبة 50%. أما صعود السهم وهبوطه الخاصان به فلا يُحسبان، لأن التنويع (<span lang="en">Diversification</span>) يزيلهما.</p>',
        )),
        formula('E(r) = rf + β × (E(rm) − rf)', L(
          'The security market line. Oasis Water, β = 0.5: 3% + 0.5 × 5% = 5.5%. Desert Tech, β = 1.5: 3% + 1.5 × 5% = 10.5%.',
          'خط سوق الأوراق المالية. أوايسس ووتر، β = 0.5: ‏3% + 0.5 × 5% = 5.5%. ديزرت تك، β = 1.5: ‏3% + 1.5 × 5% = 10.5%.',
        )),
        html(L(
          '<p>A share expected to beat its line has a positive <strong>alpha</strong>; one below it, a negative alpha. In theory buyers rush into positive-alpha shares, their price rises and the alpha disappears. In practice beta explains less than the model hopes: low-beta shares have often done better, and high-beta shares worse, than the line predicts.</p>',
          '<p>السهم الذي يُتوقع أن يتجاوز خطه له <strong>ألفا</strong> موجبة؛ والذي يقع تحته له ألفا سالبة. نظريًا، يندفع المشترون إلى أسهم الألفا الموجبة، فيرتفع سعرها وتختفي الألفا. وعمليًا، تفسّر بيتا أقل مما يأمله النموذج: كثيرًا ما أدت الأسهم (<span lang="en">Stocks</span>) منخفضة البيتا أفضل، والأسهم مرتفعة البيتا أسوأ، مما يتوقعه الخط.</p>',
        )),
        diagram({
          fig: L('Illustration', 'توضيح'),
          title: L('The security market line', 'خط سوق الأوراق المالية'),
          src: '/diagrams/capm-sml.svg',
          alt: L(
            'Straight line of expected return against beta: beta 0 gives 3%, 0.5 gives 5.5%, 1 gives 8% and 1.5 gives 10.5%.',
            'خط مستقيم للعائد المتوقع مقابل بيتا: بيتا 0 تعطي 3%، و0.5 تعطي 5.5%، و1 تعطي 8%، و1.5 تعطي 10.5%.',
          ),
          caption: L('Across: beta. Up: expected return. Green: the safe asset. Beta 1 is the market. Illustrative figures.', 'أفقيًا: بيتا. رأسيًا: العائد المتوقع. الأخضر: الأصل الآمن. بيتا 1 هي السوق. أرقام توضيحية.'),
        }),
        keyIdea(L(
          '<p>In the CAPM a share’s expected return depends only on its <strong>beta</strong>: E(r) = rf + β × the market risk premium.</p>',
          '<p>في نموذج CAPM يعتمد العائد المتوقع للسهم على <strong>بيتا</strong> وحدها: E(r) = rf + β × علاوة مخاطرة السوق.</p>',
        )),
        exercise('invcm-q004'),
        exercise('invcm-q005'),
        exercise('invcm-q006'),
        takeaways([
          L('In the CAPM everyone holds the market portfolio, plus some safety.', 'في نموذج CAPM يملك الجميع محفظة السوق، مع بعض الأمان.'),
          L('A low-cost fund that tracks the whole market is efficient.', 'الصندوق منخفض التكلفة الذي يتتبع السوق كله كفء.'),
          L('Expected return = safe rate + beta × market risk premium.', 'العائد المتوقع = المعدل الآمن + بيتا × علاوة مخاطرة السوق.'),
          L('Alpha is return above the line; it tends not to last.', 'ألفا هي العائد فوق الخط، ونادرًا ما تدوم.'),
        ]),
      ],
    }),

    section({
      id: 'capm-test',
      lessons: ['capm-test'],
      label: L('Lesson 2', 'الدرس 2'),
      nav: L('Testing the model, and more factors', 'اختبار النموذج، وعوامل أكثر'),
      title: L('Does the CAPM hold, and what came next?', 'هل يصمد النموذج، وماذا جاء بعده؟'),
      standfirst: L('What the tests found, why the model is still used, and the factors added to it.', 'ماذا وجدت الاختبارات، ولماذا ما زال النموذج مستخدمًا، والعوامل التي أُضيفت إليه.'),
      blocks: [
        objectives([
          L('How researchers test the CAPM with zero-cost portfolios', 'كيف يختبر الباحثون النموذج بمحافظ صفرية التكلفة'),
          L('What the tests found, and why companies still use the model', 'ماذا وجدت الاختبارات، ولماذا ما زالت الشركات تستخدم النموذج'),
          L('The size and value factors, and the Fama–French three-factor model', 'عاملا الحجم والقيمة، ونموذج فاما وفرنش ثلاثي العوامل'),
        ]),
        html(L(
          '<h3>Does the CAPM pass the test?</h3><p>Karim wants proof. “The CAPM says a higher beta means a higher return. Has anyone checked?” Noor finds that researchers have, since the 1970s. They sort shares into groups by beta, from the calmest to the jumpiest, then compare each group’s average return with the line the model predicts.</p>',
          '<h3>هل ينجح النموذج في الاختبار؟</h3><p>يريد كريم دليلًا: «يقول نموذج CAPM إن البيتا الأعلى تعني عائدًا أعلى. هل تحقق أحد من ذلك؟» تجد نور أن الباحثين فعلوا منذ سبعينيات القرن الماضي. يرتّبون الأسهم (<span lang="en">Stocks</span>) في مجموعات حسب بيتا، من الأهدأ إلى الأكثر تقلبًا، ثم يقارنون متوسط عائد كل مجموعة بالخط الذي يتوقعه النموذج.</p>',
        )),
        predict(
          L('US shares sorted by beta, 1963 to 1990: how did average returns change as beta rose?', 'أسهم أمريكية مرتّبة حسب بيتا من 1963 إلى 1990: كيف تغيّر متوسط العائد مع ارتفاع بيتا؟'),
          [L('They rose steeply, as the model predicts', 'ارتفع بحدة كما يتوقع النموذج'), L('They barely rose at all', 'بالكاد ارتفع'), L('They fell sharply', 'هبط بحدة')],
          1,
          L(
            'They barely rose. In 1992 Eugene Fama and Kenneth French found that, once company size was allowed for, beta did little to explain average returns over 1963–1990. Earlier tests had found a link, but a flatter one than the CAPM predicts.',
            'بالكاد ارتفع. في 1992 وجد يوجين فاما وكينيث فرنش أن بيتا، بعد احتساب حجم الشركة، لم تفسّر إلا القليل من متوسط العوائد بين 1963 و1990. وكانت اختبارات سابقة قد وجدت علاقة، لكنها أضعف مما يتوقعه النموذج.',
          ),
        ),
        html(L(
          '<p>A neat way to run the test is a <strong>zero-cost portfolio</strong>, also called long–short: buy 1,000 of high-beta shares and sell short 1,000 of low-beta ones. The short sale pays for the purchase, so it costs nothing to set up, and its return is the gap between the two groups. If the CAPM holds, that gap should pay for the extra beta.</p>',
          '<p>من الطرق الأنيقة لإجراء الاختبار <strong>المحفظة صفرية التكلفة</strong> (<span lang="en">Zero-cost Portfolio</span>)، وتُسمّى أيضًا محفظة الشراء والبيع على المكشوف (<span lang="en">Short Selling</span>): اشترِ بـ1,000 أسهمًا عالية البيتا، وبِع على المكشوف بـ1,000 أسهمًا منخفضة البيتا. البيع على المكشوف يموّل الشراء، فلا يكلّف إنشاؤها شيئًا، وعائدها هو الفارق بين المجموعتين. إن صحّ النموذج، فعلى هذا الفارق أن يدفع ثمن البيتا الإضافية.</p>',
        )),
        formula('Long–short return = return bought − return sold short', L(
          'Betas of 1.5 and 0.5 with a 5% market premium: the CAPM expects about (1.5 − 0.5) × 5% = 5% a year. Size (SMB) and value (HML) are built the same way.',
          'ببيتا 1.5 و0.5 وعلاوة سوق 5%، يتوقع النموذج نحو (1.5 − 0.5) × 5% = 5% سنويًا. ويُبنى عاملا الحجم (SMB) والقيمة (HML) بالطريقة نفسها.',
        )),
        diagram({
          fig: L('Illustration', 'توضيح'),
          title: L('What the CAPM predicts, and what tests often find', 'ما يتوقعه النموذج، وما تجده الاختبارات غالبًا'),
          src: '/diagrams/capm-test.svg',
          alt: L(
            'Two lines of average return against beta. The CAPM line rises from 3% at beta 0 to 13% at beta 2; a flatter measured line rises from 6% to 9%.',
            'خطان لمتوسط العائد مقابل بيتا. خط النموذج يرتفع من 3% عند بيتا 0 إلى 13% عند بيتا 2؛ وخط مقيس أكثر استواءً يرتفع من 6% إلى 9%.',
          ),
          caption: L('Across: beta. Up: average return. Blue: the CAPM’s line. Rust, dashed: a flatter line like those tests find. Illustrative figures.', 'أفقيًا: بيتا. رأسيًا: متوسط العائد. الأزرق: خط النموذج. البني المتقطع: خط أكثر استواءً كالذي تجده الاختبارات. أرقام توضيحية.'),
        }),
        html(L(
          '<p>Why so flat? In 1977 Richard Roll pointed out that the true market portfolio holds every asset, from property to private firms, so no share index can test the model exactly. And many investors cannot borrow: to take more risk they buy high-beta shares instead, bidding up their prices and lowering their later returns.</p>',
          '<p>لماذا هذا الاستواء؟ في 1977 أشار ريتشارد رول إلى أن محفظة السوق (<span lang="en">Market Portfolio</span>) الحقيقية تضم كل الأصول، من العقارات إلى الشركات الخاصة، فلا يستطيع أي مؤشر أسهم اختبار النموذج بدقة. ثم إن كثيرًا من المستثمرين لا يستطيعون الاقتراض، فيشترون بدلًا منه أسهمًا عالية البيتا ليزيدوا مخاطرتهم، فيرفعون أسعارها ويخفضون عوائدها اللاحقة.</p>',
        )),
        box('example', L('In real life', 'من الواقع'), L(
          'Flawed or not, it is the workhorse. In a 2001 survey of 392 company finance chiefs, John Graham and Campbell Harvey found that 73.5% used the CAPM to estimate the return their shareholders expect, more than any other method.',
          'معيب أم لا، يبقى أداة العمل الأولى. في استطلاع عام 2001 شمل 392 مديرًا ماليًا لشركات، وجد جون غراهام وكامبل هارفي أن 73.5% منهم يستخدمون النموذج لتقدير العائد الذي يتوقعه مساهموهم، أكثر من أي طريقة أخرى.',
        )),
        keyIdea(L(
          '<p>Tests find the real line <strong>flatter than the CAPM predicts</strong>, yet it remains the standard tool: treat it as a benchmark, not a law.</p>',
          '<p>تجد الاختبارات الخط الحقيقي <strong>أكثر استواءً مما يتوقعه النموذج</strong>، ومع ذلك يبقى الأداة المعتمدة: عامِله معيارًا للمقارنة، لا قانونًا.</p>',
        )),
        exercise('invcm-q010'),
        exercise('invcm-q011'),
        exercise('invcm-q012'),
        html(L(
          '<h3>More than one kind of risk</h3><p>Karim reads that, over long periods, <strong>small companies</strong> and <strong>cheap companies</strong>, priced low compared with the value in their accounts, have earned more than their betas predict. “So beta is not the whole story,” he says. Noor points out that the extra return may pay for risks of its own.</p>',
          '<h3>أكثر من نوع واحد من المخاطرة</h3><p>يقرأ كريم أن <strong>الشركات الصغيرة</strong> و<strong>الشركات الرخيصة</strong>، ذات الأسعار المنخفضة قياسًا بالقيمة في حساباتها، حققت على مدى طويل أكثر مما تتوقعه بيتا. يقول: «إذن بيتا ليست القصة كلها». وتشير نور إلى أن العائد الإضافي قد يكون ثمنًا لمخاطر خاصة به.</p>',
        )),
        myth(
          L('Beta alone explains why some shares earn more than others.', 'بيتا وحدها تفسّر لماذا تكسب بعض الأسهم أكثر من غيرها.'),
          false,
          L(
            'Beta explains part of it. Researchers found other common patterns, such as size and value, that help explain returns, which is why multi-factor models were built.',
            'بيتا تفسّر جزءًا من ذلك. وجد الباحثون أنماطًا مشتركة أخرى، مثل الحجم والقيمة، تساعد في تفسير العوائد، ولهذا بُنيت نماذج العوامل المتعددة.',
          ),
        ),
        html(L(
          '<p><strong>Multi-factor models</strong> allow more than one source of systematic risk. Arbitrage pricing theory accepts several factors, such as surprises in growth, inflation or interest rates. The best known, the <strong>Fama–French three-factor model</strong> of 1993, adds two to the market: <strong>size</strong>, small companies minus big ones (SMB), and <strong>value</strong>, cheap companies minus expensive ones by book-to-market (HML).</p>',
          '<p><strong>نماذج العوامل المتعددة</strong> (<span lang="en">Multi-factor Models</span>) تسمح بأكثر من مصدر واحد للمخاطرة المنتظمة (<span lang="en">Systematic Risk</span>). نظرية التسعير بالمراجحة تقبل عدة عوامل، مثل مفاجآت النمو أو التضخم (<span lang="en">Inflation</span>) أو أسعار الفائدة. وأشهرها، <strong>نموذج فاما وفرنش ثلاثي العوامل</strong> (<span lang="en">Fama–French Three-factor Model</span>) لعام 1993، يضيف عاملين إلى السوق: <strong>الحجم</strong>، الشركات الصغيرة ناقص الكبيرة (SMB)، و<strong>القيمة</strong>، الشركات الرخيصة ناقص الغالية حسب القيمة الدفترية إلى السوقية (HML).</p>',
        )),
        formula('E(r) − rf = β × market + s × SMB + h × HML', L(
          'Each coefficient (β, s, h) measures how much a share or fund leans into that factor; market, SMB and HML are the factors’ premiums.',
          'كل معامل (β وs وh) يقيس مدى ميل السهم أو الصندوق إلى ذلك العامل؛ والسوق وSMB وHML علاوات هذه العوامل.',
        )),
        table(
          [L('Factor', 'العامل'), L('What it captures', 'ما يقيسه'), L('A possible reason', 'سبب محتمل')],
          [
            [L('Market', 'السوق'), L('The move of the whole market', 'حركة السوق كله'), L('The basic reward for market risk', 'المكافأة الأساسية على مخاطرة السوق')],
            [L('Size (SMB)', 'الحجم (SMB)'), L('Small companies minus big ones', 'الشركات الصغيرة ناقص الكبيرة'), L('Small firms are riskier and harder to trade', 'الشركات الصغيرة أخطر وأصعب تداولًا')],
            [L('Value (HML)', 'القيمة (HML)'), L('Cheap companies minus expensive ones', 'الشركات الرخيصة ناقص الغالية'), L('Cheap firms may be in distress, or investors overpay for glamour', 'قد تكون الشركات الرخيصة متعثرة، أو يبالغ المستثمرون في دفع ثمن البريق')],
          ],
        ),
        html(L(
          '<p>Investors use factor models to judge managers: did a fund beat the market through skill, or by holding small and cheap shares? They also build factor funds. But premiums come and go: value and size were weak for long stretches of recent decades, and newer models add more factors, such as profitability and momentum.</p>',
          '<p>يستخدم المستثمرون نماذج العوامل للحكم على المديرين: هل تفوّق صندوق على السوق بالمهارة، أم بامتلاك أسهم صغيرة ورخيصة؟ ويبنون بها أيضًا صناديق العوامل. لكن العلاوات تأتي وتذهب: كان عاملا القيمة والحجم ضعيفين لفترات طويلة في العقود الأخيرة، وتضيف النماذج الأحدث عوامل أخرى، مثل الربحية والزخم.</p>',
        )),
        diagram({
          fig: L('Illustration', 'توضيح'),
          title: L('Three premiums, rough long-run averages', 'ثلاث علاوات، متوسطات تقريبية طويلة الأجل'),
          src: '/diagrams/ff-factors.svg',
          alt: L(
            'Bar chart of average yearly premiums in percentage points: market 6, size 2 and value 3.',
            'رسم بالأعمدة لمتوسط العلاوات السنوية بالنقاط المئوية: السوق 6، والحجم 2، والقيمة 3.',
          ),
          caption: L('1: market over safe bills. 2: size. 3: value. Rough, illustrative figures; they vary a lot by period and country.', '1: السوق فوق الأذونات الآمنة. 2: الحجم. 3: القيمة. أرقام تقريبية وتوضيحية؛ تختلف كثيرًا حسب الفترة والبلد.'),
        }),
        keyIdea(L(
          '<p>Factor models add <strong>size and value</strong> to the market. The CAPM’s core lesson survives: extra expected return comes with risk you cannot diversify away.</p>',
          '<p>نماذج العوامل تضيف <strong>الحجم والقيمة</strong> إلى السوق. ويبقى درس CAPM الجوهري: العائد المتوقع (<span lang="en">Expected Return</span>) الإضافي يأتي مع مخاطرة لا يمكن إزالتها بالتنويع (<span lang="en">Diversification</span>).</p>',
        )),
        exercise('invcm-q007'),
        exercise('invcm-q008'),
        exercise('invcm-q009'),
        takeaways([
          L('Tests find the line flatter than the CAPM predicts.', 'تجد الاختبارات الخط أكثر استواءً مما يتوقعه النموذج.'),
          L('It stays the standard tool: treat it as a benchmark, not a law.', 'لكنه يبقى الأداة المعتمدة: عامِله معيارًا للمقارنة، لا قانونًا.'),
          L('Fama–French adds size and value to the market; factor premiums come and go.', 'يضيف فاما وفرنش الحجم والقيمة إلى السوق، وعلاوات العوامل تأتي وتذهب.'),
          L('Extra expected return still comes with risk you cannot diversify away.', 'ما زال العائد المتوقع الإضافي يأتي مع مخاطرة لا يمكن إزالتها بالتنويع.'),
        ]),
      ],
    }),
  ],
  questions,
}
