// Original course content. Funds are fictional and every figure is an illustration, not a recommendation.
// Judging and valuing, unit 14: how to judge a fund's performance. Noor (نور) and Karim (كريم) measure alpha and beta,
// ask whether a winning record is luck or skill, compare funds fairly and test the idea of efficient markets.
import type { Module } from '../../types'
import { L, box, cover, diagram, exercise, formula, html, keyIdea, mcq, myth, objectives, predict, section, table, takeaways } from '../../helpers'

const W = 'performance'
const P = 'invpe'

const questions = [
  mcq(P, W, 1, 'alpha-beta',
    L('The safe rate is 3% and the market returned 9%. A fund with a beta of 0.8 returned 9%. What was its alpha?', 'المعدل الآمن 3% وحقق السوق 9%. صندوق بيتا 0.8 حقق 9%. كم كانت ألفا الصندوق؟'),
    [L('1.2%', '1.2%'), L('0%', '0%'), L('6%', '6%')], 0,
    L('Its risk called for 3% + 0.8 × (9% − 3%) = 7.8%. It earned 9%, so alpha = 9% − 7.8% = 1.2%. It matched the market while taking less market risk.', 'مخاطرته تستدعي 3% + 0.8 × (9% − 3%) = 7.8%. وحقق 9%، فألفا = 9% − 7.8% = 1.2%. لقد جارى السوق بمخاطرة سوق أقل.')),
  mcq(P, W, 2, 'alpha-beta',
    L('In the line through a fund’s excess returns against the market’s, beta is…', 'في الخط المار بالعوائد الفائضة لصندوق مقابل عوائد السوق الفائضة، بيتا هي…'),
    [L('The slope of the line', 'ميل الخط'), L('Where the line crosses the up axis', 'نقطة تقاطع الخط مع المحور الرأسي'), L('How tightly the dots hug the line', 'مدى التصاق النقاط بالخط')], 0,
    L('Beta is the slope: how much the fund tends to move for each point the market moves. Where the line crosses the axis is alpha; how tightly the dots fit is R².', 'بيتا هي الميل: مقدار ما يتحركه الصندوق عادةً مع كل نقطة يتحركها السوق. ونقطة التقاطع مع المحور هي ألفا، ومدى التصاق النقاط بالخط هو R².')),
  mcq(P, W, 3, 'alpha-beta',
    L('A fund’s R² against the market is 0.95. What does that tell you?', 'معامل التحديد R² لصندوق مقابل السوق 0.95. ماذا يخبرك ذلك؟'),
    [L('About 95% of its ups and downs move with the market', 'نحو 95% من صعوده وهبوطه يتحرك مع السوق'), L('It returned 95% of the market’s return', 'حقق 95% من عائد السوق'), L('It beat the market in 95% of years', 'تفوّق على السوق في 95% من السنوات')], 0,
    L('R² measures how much of a fund’s movement the market explains. Near 1, the fund behaves much like the market; when it is low, the market tells only part of its story.', 'يقيس R² قدر ما يفسّره السوق من حركة الصندوق. قرب 1 يتصرف الصندوق كالسوق تقريبًا؛ وحين ينخفض لا يروي السوق إلا جزءًا من قصته.')),
  mcq(P, W, 4, 'luck-skill',
    L('1,000 managers with no skill each have an even chance of beating the market in any year. About how many beat it three years in a row?', '1,000 مدير بلا مهارة، لكل منهم فرصة متساوية للتفوق على السوق في أي سنة. كم منهم تقريبًا يتفوق ثلاث سنوات متتالية؟'),
    [L('About 125', 'نحو 125'), L('About 10', 'نحو 10'), L('None', 'لا أحد')], 0,
    L('Half survive each year: 1,000 → 500 → 250 → 125. Luck alone produces plenty of short winning streaks.', 'ينجو النصف كل سنة: 1,000 ← 500 ← 250 ← 125. الحظ وحده يصنع كثيرًا من سلاسل النجاح القصيرة.')),
  mcq(P, W, 5, 'luck-skill',
    L('Why is a five-year record weak evidence of a manager’s skill?', 'لماذا يُعد سجل خمس سنوات دليلًا ضعيفًا على مهارة المدير؟'),
    [L('Returns are noisy, so a few years cannot separate skill from luck', 'العوائد كثيرة الضجيج، فبضع سنوات لا تفصل المهارة عن الحظ'), L('Fund data is kept secret', 'بيانات الصناديق سرية'), L('Skill never exists', 'المهارة غير موجودة أبدًا')], 0,
    L('With typical tracking errors, an alpha of a few points a year needs decades of data before luck becomes an unlikely explanation.', 'مع أخطاء التتبع المعتادة، تحتاج ألفا من بضع نقاط سنويًا إلى عقود من البيانات قبل أن يصبح الحظ تفسيرًا مستبعدًا.')),
  mcq(P, W, 6, 'luck-skill',
    L('Survivorship bias in fund records means…', 'انحياز البقاء في سجلات الصناديق يعني…'),
    [L('Closed funds drop out, so the survivors’ average looks better than what investors actually got', 'الصناديق المغلقة تختفي، فيبدو متوسط الباقية أفضل مما ناله المستثمرون فعلًا'), L('Only the oldest funds are any good', 'الصناديق الأقدم وحدها جيدة'), L('Funds survive by luck alone', 'الصناديق تبقى بالحظ وحده')], 0,
    L('Poor funds are often closed or merged into others. Leaving them out of the averages flatters the record of the ones still running.', 'كثيرًا ما تُغلق الصناديق الضعيفة أو تُدمج في غيرها. واستبعادها من المتوسطات يجمّل سجل الصناديق التي ما زالت تعمل.')),
  mcq(P, W, 7, 'fair-compare',
    L('A fund will be one of 20 in Noor’s well-diversified portfolio. Which ratio fits best?', 'سيكون صندوق واحدًا من 20 في محفظة نور المتنوعة جيدًا. أي نسبة تناسبه أكثر؟'),
    [L('The Treynor ratio', 'نسبة ترينور'), L('The Sharpe ratio', 'نسبة شارب'), L('The dividend yield', 'عائد التوزيعات')], 0,
    L('Inside a well-diversified portfolio a fund’s own swings mostly cancel out; what it adds is market risk, its beta. The Treynor ratio rewards return per unit of beta.', 'داخل محفظة متنوعة جيدًا تُلغى تأرجحات الصندوق الخاصة في معظمها؛ وما يضيفه هو مخاطرة السوق، أي بيتا. ونسبة ترينور تقيس العائد لكل وحدة بيتا.')),
  mcq(P, W, 8, 'fair-compare',
    L('A fund’s alpha against its benchmark is 2% a year and its tracking error is 8%. Its information ratio is…', 'ألفا صندوق مقابل مؤشره المرجعي 2% سنويًا وخطأ تتبعه 8%. نسبة المعلومات لديه…'),
    [L('0.25', '0.25'), L('4', '4'), L('10%', '10%')], 0,
    L('Information ratio = alpha ÷ tracking error = 2% ÷ 8% = 0.25: a quarter of a point of extra return for each point the fund strays from its benchmark.', 'نسبة المعلومات = ألفا ÷ خطأ التتبع = 2% ÷ 8% = 0.25: ربع نقطة من العائد الإضافي لكل نقطة يبتعد فيها الصندوق عن مؤشره.')),
  mcq(P, W, 9, 'fair-compare',
    L('A fund that buys small companies should be judged against…', 'الصندوق الذي يشتري شركات صغيرة يجب أن يُقاس بـ…'),
    [L('An index of similar small companies, or a factor model', 'مؤشر لشركات صغيرة مماثلة، أو نموذج عوامل'), L('The index of the biggest companies', 'مؤشر أكبر الشركات'), L('A savings account', 'حساب توفير')], 0,
    L('Comparing it with big companies mixes up the size premium with skill. The right benchmark holds what the fund holds.', 'مقارنته بالشركات الكبيرة تخلط بين علاوة الحجم والمهارة. المؤشر المرجعي الصحيح يملك ما يملكه الصندوق.')),
  mcq(P, W, 10, 'efficiency',
    L('The semi-strong form of the efficient market hypothesis says that…', 'تقول الدرجة شبه القوية من فرضية كفاءة السوق إن…'),
    [L('Prices reflect all public information, so studying reports and news will not reliably beat the market', 'الأسعار تعكس كل المعلومات العلنية، فدراسة التقارير والأخبار لن تتفوق على السوق بانتظام'), L('Prices never move', 'الأسعار لا تتحرك أبدًا'), L('Insiders cannot profit from secrets', 'المطّلعون لا يربحون من الأسرار')], 0,
    L('Public news is in the price within moments of being released. Only the strong form claims that even private information is already in prices.', 'الأخبار العلنية تدخل السعر خلال لحظات من صدورها. والدرجة القوية وحدها تزعم أن حتى المعلومات الخاصة موجودة في الأسعار.')),
  mcq(P, W, 11, 'efficiency',
    L('After researchers publish a profitable pattern, its returns typically…', 'بعد أن ينشر الباحثون نمطًا مربحًا، عادةً ما تكون عوائده…'),
    [L('Shrink', 'أصغر'), L('Grow', 'أكبر'), L('Stay the same', 'كما هي')], 0,
    L('Traders act on it, pushing prices until the gap narrows. A study of 97 published patterns found returns about 58% lower after publication.', 'يتداول عليه المتداولون فيدفعون الأسعار حتى تضيق الفجوة. وجدت دراسة شملت 97 نمطًا منشورًا أن العوائد انخفضت نحو 58% بعد النشر.')),
  mcq(P, W, 12, 'efficiency',
    L('A strategy was found by testing thousands of rules on the same past data. Its great past results may be…', 'وُجدت استراتيجية باختبار آلاف القواعد على البيانات السابقة نفسها. نتائجها الماضية الرائعة قد تكون…'),
    [L('Luck: the best of many tries looks good by chance', 'حظًا: أفضل المحاولات الكثيرة يبدو جيدًا بالصدفة'), L('Proof of a risk-free profit', 'دليلًا على ربح بلا مخاطرة'), L('Certain to repeat', 'مؤكدة التكرار')], 0,
    L('This is data mining. Test enough ideas and some will shine by chance; check them on new data or other markets before believing them.', 'هذا هو التنقيب في البيانات. اختبر أفكارًا كافية وسيلمع بعضها بالصدفة؛ فاختبرها على بيانات جديدة أو أسواق أخرى قبل أن تصدّقها.')),
]

export const performance: Module = {
  id: W,
  courseId: 'investing',
  order: 14,
  cover: cover(
    L('Judging and valuing · Module 14', 'الحكم والتقييم · الوحدة 14'),
    L('Judging a fund’s performance', 'الحكم على أداء الصندوق'),
    L('≈ 25 min', '≈ 25 دقيقة'),
  ),
  sections: [
    section({
      id: 'alpha-beta',
      lessons: ['alpha-beta'],
      label: L('Lesson 1', 'الدرس 1'),
      nav: L('Alpha, luck and skill', 'ألفا والحظ والمهارة'),
      title: L('Did the fund beat its risk, and was it skill?', 'هل تفوّق الصندوق على مخاطرته، وهل كانت مهارة؟'),
      standfirst: L('Measuring a fund against the return its risk called for, and why a winning streak proves little.', 'قياس الصندوق بالعائد الذي تستدعيه مخاطرته، ولماذا لا تثبت سلسلة النجاح إلا القليل.'),
      blocks: [
        objectives([
          L('How to measure a fund’s alpha against its beta', 'كيف تقيس ألفا الصندوق مقابل بيتا'),
          L('What R² tells you about a fund', 'ماذا يخبرك معامل التحديد عن الصندوق'),
          L('Why luck produces winning streaks', 'لماذا يصنع الحظ سلاسل نجاح'),
          L('How many years it takes to tell skill from luck', 'كم سنة يتطلب التمييز بين المهارة والحظ'),
        ]),
        html(L(
          '<h3>Did the fund beat its risk?</h3><p>Karim’s colleague is thrilled with <strong>Horizon Fund (fictional)</strong>: over ten years it returned <strong>14%</strong> a year, while the market returned <strong>10%</strong>. “Four points a year better than the market!” Noor asks one question first: how much risk did it take? The fund’s beta was <strong>1.5</strong>, and safe government bills paid <strong>2%</strong>.</p>',
          '<h3>هل تفوّق الصندوق على مخاطرته؟</h3><p>زميل كريم متحمس لـ<strong>صندوق الأفق (خيالي)</strong>: خلال عشر سنوات حقق <strong>14%</strong> سنويًا، بينما حقق السوق <strong>10%</strong>. «أفضل من السوق بأربع نقاط سنويًا!» تسأل نور سؤالًا واحدًا أولًا: ما قدر المخاطرة التي تحمّلها؟ كانت بيتا الصندوق <strong>1.5</strong>، وكانت الأذونات الحكومية الآمنة تدفع <strong>2%</strong>.</p>',
        )),
        predict(
          L('With a beta of 1.5, what return did Horizon’s market risk alone call for?', 'ببيتا 1.5، ما العائد الذي تستدعيه مخاطرة السوق في صندوق الأفق وحدها؟'),
          [L('10%', '10%'), L('14%', '14%'), L('16%', '16%')],
          1,
          L(
            '14%: 2% + 1.5 × (10% − 2%) = 14%, exactly what it earned. The four extra points paid for taking one and a half times the market’s risk, not for skill. (Illustrative figures.)',
            '14%: ‏2% + 1.5 × (10% − 2%) = 14%، أي ما حققه بالضبط. النقاط الأربع الإضافية كانت ثمنًا لتحمّل مخاطرة السوق مرة ونصفًا، لا للمهارة. (أرقام توضيحية.)',
          ),
        ),
        html(L(
          '<p>So judge a fund against the return its risk called for. Analysts use <strong>excess returns</strong>, each year’s return minus the safe rate, and fit a straight line through the fund’s excess returns plotted against the market’s. The slope is the fund’s beta. Where the line crosses the up axis is its <strong>alpha</strong>, or Jensen’s alpha, after Michael Jensen, who used it in 1968.</p>',
          '<p>لذلك احكم على الصندوق مقارنةً بالعائد الذي تستدعيه مخاطرته. يستخدم المحللون <strong>العوائد الفائضة</strong> (<span lang="en">Excess Returns</span>)، أي عائد كل سنة ناقص المعدل الآمن، ويمرّرون خطًا مستقيمًا بين العوائد الفائضة للصندوق مرسومةً مقابل عوائد السوق. ميل الخط هو بيتا الصندوق، ونقطة تقاطعه مع المحور الرأسي هي <strong>ألفا</strong>، أو ألفا جنسن، نسبةً إلى مايكل جنسن الذي استخدمها عام 1968.</p>',
        )),
        diagram({
          fig: L('Illustration', 'توضيح'),
          title: L('A fund’s yearly returns against the market’s', 'عوائد صندوق السنوية مقابل عوائد السوق'),
          src: '/diagrams/pe-line.svg',
          alt: L(
            'Twelve dots, one per year, with a straight line through them. The line rises 1.2 points for each point of market return and crosses the vertical axis at 2%.',
            'اثنتا عشرة نقطة، واحدة لكل سنة، يمر بينها خط مستقيم. يرتفع الخط 1.2 نقطة مع كل نقطة من عائد السوق، ويقطع المحور الرأسي عند 2%.',
          ),
          caption: L('Across: the market’s return above the safe rate. Up: the fund’s. Blue: slope (beta) 1.2. Green: alpha, 2%. Illustrative figures.', 'أفقيًا: عائد السوق فوق المعدل الآمن. رأسيًا: عائد الصندوق. الأزرق: الميل (بيتا) 1.2. الأخضر: ألفا، 2%. أرقام توضيحية.'),
        }),
        formula('Alpha = fund return − (rf + β × (rm − rf))', L(
          'rf is the safe rate and rm the market’s return over the same years. Horizon: 14% − (2% + 1.5 × 8%) = 0. A positive alpha is return the fund’s market risk does not explain.',
          'حيث rf المعدل الآمن وrm عائد السوق في السنوات نفسها. صندوق الأفق: ‏14% − (2% + 1.5 × 8%) = 0. وألفا الموجبة عائد لا تفسّره مخاطرة السوق في الصندوق.',
        )),
        html(L(
          '<p>The same line gives a third number, <strong>R-squared (R²)</strong>: the share of the fund’s ups and downs that the market explains, from 0 to 1. A broad index fund scores close to 1. A fund of a few unusual shares may score 0.6: the market tells only part of its story, so it may be the wrong yardstick.</p>',
          '<p>ويعطي الخط نفسه رقمًا ثالثًا هو <strong>معامل التحديد (R²)</strong>: الحصة التي يفسّرها السوق من صعود الصندوق وهبوطه، من 0 إلى 1. صندوق المؤشر (<span lang="en">Index Fund</span>) الواسع يقترب من 1. أما صندوق يملك أسهمًا قليلة غير مألوفة فقد يسجّل 0.6: السوق لا يروي إلا جزءًا من قصته، فقد يكون المقياس الخطأ.</p>',
        )),
        keyIdea(L(
          '<p>Judge a fund by its <strong>alpha</strong>, the return beyond what its beta called for, and check its <strong>R²</strong> to see how much of its story the market tells.</p>',
          '<p>احكم على الصندوق بـ<strong>ألفا</strong>، أي العائد الزائد عمّا تستدعيه بيتا، وتحقق من <strong>معامل التحديد</strong> لترى كم يروي السوق من قصته.</p>',
        )),
        exercise('invpe-q001'),
        exercise('invpe-q002'),
        exercise('invpe-q003'),
        html(L(
          '<h3>Five winning years in a row</h3><p>Karim reads about a manager who beat the market <strong>five years in a row</strong>. “That cannot be luck,” he says. Noor suggests a game: picture <strong>1,000 managers</strong> with no skill at all, each with an even chance of beating the market in any year, like tossing a coin.</p>',
          '<h3>خمس سنوات رابحة متتالية</h3><p>يقرأ كريم عن مدير تفوّق على السوق <strong>خمس سنوات متتالية</strong>. يقول: «هذا لا يمكن أن يكون حظًا». تقترح نور لعبة: تخيّل <strong>1,000 مدير</strong> بلا أي مهارة، لكل منهم فرصة متساوية للتفوق على السوق في أي سنة، كرمي قطعة نقود.</p>',
        )),
        predict(
          L('How many of the 1,000 beat the market five years in a row, by luck alone?', 'كم مديرًا من الألف يتفوق على السوق خمس سنوات متتالية بالحظ وحده؟'),
          [L('About 1', 'نحو 1'), L('About 31', 'نحو 31'), L('About 200', 'نحو 200')],
          1,
          L(
            'About 31: half survive each year, so 1,000 × ½ × ½ × ½ × ½ × ½ ≈ 31. Dozens of five-year stars, with no skill at all. (Illustrative figures.)',
            'نحو 31: ينجو النصف كل سنة، فـ1,000 × ½ × ½ × ½ × ½ × ½ ≈ 31. عشرات «النجوم» في خمس سنوات، بلا أي مهارة. (أرقام توضيحية.)',
          ),
        ),
        diagram({
          fig: L('Illustration', 'توضيح'),
          title: L('1,000 managers with no skill, year by year', '1,000 مدير بلا مهارة، سنة بعد سنة'),
          src: '/diagrams/pe-coins.svg',
          alt: L(
            'Bars halving each year: 1,000 managers at the start, then 500, 250, 125, 63 and 31 still beating the market after five years.',
            'أعمدة تتناقص إلى النصف كل سنة: 1,000 مدير في البداية، ثم 500 و250 و125 و63، و31 ما زالوا يتفوقون على السوق بعد خمس سنوات.',
          ),
          caption: L('Across: years. Up: managers who have beaten the market every year so far, each with a 50% chance a year. Illustrative.', 'أفقيًا: السنوات. رأسيًا: المديرون الذين تفوّقوا على السوق كل سنة حتى الآن، بفرصة 50% سنويًا لكل منهم. توضيحي.'),
        }),
        html(L(
          '<p>Returns are noisy, so a few good years prove little. Statisticians weigh a fund’s alpha against its <strong>tracking error</strong>, how far its return wanders from its benchmark’s each year, and the number of years. With an alpha of 2% and a tracking error of 8%, telling skill from luck takes about <strong>64 years</strong> of data.</p>',
          '<p>العوائد كثيرة الضجيج، فبضع سنوات جيدة لا تثبت إلا القليل. يزن الإحصائيون ألفا الصندوق مقابل <strong>خطأ التتبع</strong> (<span lang="en">Tracking Error</span>)، أي مقدار ابتعاد عائده عن عائد مؤشره المرجعي كل سنة، ومقابل عدد السنوات. وبألفا 2% وخطأ تتبع 8%، يتطلب التمييز بين المهارة والحظ نحو <strong>64 سنة</strong> من البيانات.</p>',
        )),
        formula('t ≈ alpha ÷ tracking error × √years', L(
          'Above about 2, luck becomes an unlikely explanation. 2% ÷ 8% × √64 = 0.25 × 8 = 2.',
          'فوق 2 تقريبًا يصبح الحظ تفسيرًا مستبعدًا. ‏2% ÷ 8% × √64 = 0.25 × 8 = 2.',
        )),
        html(L(
          '<p>If skill were common, past winners would keep winning. S&amp;P’s yearly scorecards find little sign of it: of the US share funds in the top quarter at the end of 2020, none stayed in the top quarter in each of the next four years. Records also flatter the survivors: weak funds are often closed or merged and drop out of the averages, a <strong>survivorship bias</strong>.</p>',
          '<p>لو كانت المهارة شائعة لاستمر الفائزون في الفوز. لكن التقارير السنوية لمؤسسة S&amp;P لا تجد إلا القليل من ذلك: من صناديق الأسهم (<span lang="en">Stocks</span>) الأمريكية التي كانت في الربع الأعلى نهاية 2020، لم يبقَ أي منها في الربع الأعلى في كل سنة من السنوات الأربع التالية. والسجلات تجامل الناجين أيضًا: كثيرًا ما تُغلق الصناديق الضعيفة أو تُدمج فتختفي من المتوسطات، وهذا <strong>انحياز البقاء</strong> (<span lang="en">Survivorship Bias</span>).</p>',
        )),
        box('example', L('In real life', 'من الواقع'), L(
          'Bill Miller’s Legg Mason Value Trust beat the S&amp;P 500 every year from 1991 to 2005: fifteen in a row. It then trailed the index in 2006 and 2007, and in 2008 lost about 55% while the index fell 37%. A streak can come from skill, luck or both; the numbers alone cannot say which.',
          'تفوّق صندوق «ليغ ميسون فاليو ترست» بإدارة بيل ميلر على مؤشر S&amp;P 500 كل سنة من 1991 إلى 2005: خمس عشرة سنة متتالية. ثم تخلّف عن المؤشر في 2006 و2007، وفي 2008 خسر نحو 55% بينما هبط المؤشر 37%. قد تأتي السلسلة من المهارة أو الحظ أو كليهما، والأرقام وحدها لا تقول أيّها.',
        )),
        keyIdea(L(
          '<p>A few good years prove little: <strong>luck produces streaks</strong>, and telling skill from luck takes decades of data.</p>',
          '<p>بضع سنوات جيدة لا تثبت إلا القليل: <strong>الحظ يصنع سلاسل نجاح</strong>، والتمييز بين المهارة والحظ يتطلب عقودًا من البيانات.</p>',
        )),
        exercise('invpe-q004'),
        exercise('invpe-q005'),
        exercise('invpe-q006'),
        takeaways([
          L('Judge a fund by its alpha: the return beyond what its beta called for.', 'احكم على الصندوق بألفا: العائد الزائد عمّا تستدعيه بيتا.'),
          L('R² shows how much of a fund’s movement the market explains.', 'معامل التحديد يبيّن كم يفسّر السوق من حركة الصندوق.'),
          L('Luck produces streaks; proving skill takes decades of data.', 'الحظ يصنع سلاسل نجاح، وإثبات المهارة يتطلب عقودًا من البيانات.'),
          L('Survivorship bias hides the funds that closed, so the averages look better than they were.', 'انحياز البقاء يخفي الصناديق التي أُغلقت، فتبدو المتوسطات أفضل مما كانت.'),
        ]),
      ],
    }),

    section({
      id: 'fair-compare',
      lessons: ['fair-compare'],
      label: L('Lesson 2', 'الدرس 2'),
      nav: L('Fair comparisons and efficient markets', 'المقارنة المنصفة وكفاءة الأسواق'),
      title: L('The right yardstick, and whether anyone can win', 'المقياس الصحيح، وهل يمكن لأحد أن يربح'),
      standfirst: L('Ratios and benchmarks that compare funds fairly, and what efficient markets mean for beating them.', 'نسب ومؤشرات تقارن الصناديق بإنصاف، وماذا تعني كفاءة الأسواق لمن يريد التفوق عليها.'),
      blocks: [
        objectives([
          L('When to use the Sharpe ratio, the Treynor ratio and the information ratio', 'متى تستخدم نسبة شارب ونسبة ترينور ونسبة المعلومات'),
          L('How factor models and matching give a fair benchmark', 'كيف تعطي نماذج العوامل والمطابقة مؤشرًا مرجعيًا منصفًا'),
          L('The efficient market hypothesis and its three forms', 'فرضية كفاءة السوق وأشكالها الثلاثة'),
          L('Why anomalies fade once they are published', 'لماذا تتلاشى الظواهر الشاذة بعد نشرها'),
        ]),
        html(L(
          '<h3>The right yardstick</h3><p>Noor keeps most of her savings in a low-cost index fund and wants to add one active fund. <strong>Cedar Fund (fictional)</strong>, which buys small, cheap companies, beat the market index by <strong>3 points</strong> a year for a decade. Noor wonders whether that is skill, or just the kind of shares it holds.</p>',
          '<h3>المقياس الصحيح</h3><p>تحتفظ نور بمعظم مدخراتها في صندوق مؤشر (<span lang="en">Index Fund</span>) منخفض التكلفة، وتريد إضافة صندوق نشط واحد. <strong>صندوق الأرز (خيالي)</strong>، الذي يشتري شركات صغيرة ورخيصة، تفوّق على مؤشر السوق بـ<strong>3 نقاط</strong> سنويًا طوال عقد. تتساءل نور: هل هذه مهارة، أم مجرد نوع الأسهم (<span lang="en">Stocks</span>) التي يملكها؟</p>',
        )),
        predict(
          L('Measured against the market, size and value factors, how much of Cedar’s 3-point edge is left?', 'بالقياس إلى عوامل السوق والحجم والقيمة، كم يبقى من تفوّق صندوق الأرز البالغ 3 نقاط؟'),
          [L('All 3 points', 'النقاط الثلاث كلها'), L('About 2 points', 'نحو نقطتين'), L('About half a point', 'نحو نصف نقطة')],
          2,
          L(
            'About half a point. Small, cheap companies beat the market over that decade, and Cedar simply held them. A low-cost index fund of small value companies would have captured most of the edge. (Illustrative figures.)',
            'نحو نصف نقطة. تفوّقت الشركات الصغيرة والرخيصة على السوق في ذلك العقد، والصندوق كان يملكها فحسب. وكان صندوق مؤشر منخفض التكلفة لشركات القيمة الصغيرة سيحقق معظم هذا التفوق. (أرقام توضيحية.)',
          ),
        ),
        html(L(
          '<p>Measure a fund against what it actually holds: a fund of small value companies should face small value shares, not the big-company index. A <strong>factor model</strong> does this, explaining the fund’s returns with the market, size and value; what is left is its factor alpha. Or use <strong>matching</strong>: compare it with a cheap mix of index funds with the same leanings.</p>',
          '<p>قِس الصندوق بما يملكه فعلًا: صندوق شركات القيمة الصغيرة يُقارن بأسهم القيمة الصغيرة، لا بمؤشر الشركات الكبيرة. و<strong>نموذج العوامل</strong> (<span lang="en">Factor Model</span>) يفعل ذلك، فيفسّر عوائد الصندوق بالسوق والحجم والقيمة؛ وما يتبقى هو ألفا العوامل. أو استخدم <strong>المطابقة</strong>: قارنه بمزيج رخيص من صناديق المؤشرات بالميول نفسها.</p>',
        )),
        diagram({
          fig: L('Illustration', 'توضيح'),
          title: L('Cedar Fund’s yearly alpha, two yardsticks', 'ألفا صندوق الأرز السنوية بمقياسين'),
          src: '/diagrams/pe-benchmark.svg',
          alt: L(
            'Two bars: 3 points of alpha against the market index, half a point against a model with the market, size and value.',
            'عمودان: ألفا 3 نقاط مقابل مؤشر السوق، ونصف نقطة مقابل نموذج يضم السوق والحجم والقيمة.',
          ),
          caption: L('1: against the market index. 2: against the market, size and value. Cedar Fund (fictional); illustrative figures.', '1: مقابل مؤشر السوق. 2: مقابل السوق والحجم والقيمة. صندوق الأرز (خيالي)؛ أرقام توضيحية.'),
        }),
        box('example', L('In real life', 'من الواقع'), L(
          'Berkshire Hathaway, run by Warren Buffett, beat the US market by a wide margin for decades. A 2018 study by Frazzini, Kabiller and Pedersen found that much of its edge matched a recipe: cheap, safe, high-quality shares, held with some borrowed money. Allowing for those factors, little clear alpha was left. Finding the recipe early was the rare part.',
          'تفوّقت بيركشاير هاثاواي، التي يديرها وارن بافيت، على السوق الأمريكية بفارق كبير لعقود. وجدت دراسة عام 2018 لفرازيني وكابيلر وبيدرسن أن كثيرًا من تفوّقها يطابق وصفة: أسهم رخيصة وآمنة وعالية الجودة، تُحمل ببعض المال المقترض. وبعد احتساب هذه العوامل لم يبقَ إلا القليل من ألفا واضحة. الجزء النادر كان اكتشاف الوصفة مبكرًا.',
        )),
        html(L(
          '<p>Which ratio to use depends on the fund’s job. If it holds all your risky money, its total swings matter: use the Sharpe ratio. If it is one fund among many, diversification cancels its own swings and only its beta counts: use the <strong>Treynor ratio</strong>. If it is meant to beat a benchmark, ask how steady its edge is: use the <strong>information ratio</strong>.</p>',
          '<p>النسبة المناسبة تعتمد على مهمة الصندوق. إن كان يضم كل أموالك الخطرة، فتأرجحاته الكلية هي المهمة: استخدم نسبة شارب (<span lang="en">Sharpe Ratio</span>). وإن كان صندوقًا بين صناديق كثيرة، فالتنويع (<span lang="en">Diversification</span>) يلغي تأرجحاته الخاصة ولا تُحسب إلا بيتا: استخدم <strong>نسبة ترينور</strong> (<span lang="en">Treynor Ratio</span>). وإن كان هدفه التفوق على مؤشر مرجعي، فاسأل عن ثبات تفوّقه: استخدم <strong>نسبة المعلومات</strong> (<span lang="en">Information Ratio</span>).</p>',
        )),
        table(
          [L('Measure', 'المقياس'), L('Formula', 'الصيغة'), L('Use it when', 'استخدمه حين')],
          [
            [L('Sharpe ratio', 'نسبة شارب'), L('(return − safe rate) ÷ volatility', '(العائد − المعدل الآمن) ÷ التقلب'), L('The fund holds all, or most, of your risky money', 'يضم الصندوق كل أموالك الخطرة أو معظمها')],
            [L('Treynor ratio', 'نسبة ترينور'), L('(return − safe rate) ÷ beta', '(العائد − المعدل الآمن) ÷ بيتا'), L('The fund is one of many in a diversified portfolio', 'الصندوق واحد من صناديق كثيرة في محفظة متنوعة')],
            [L('Information ratio', 'نسبة المعلومات'), L('alpha ÷ tracking error', 'ألفا ÷ خطأ التتبع'), L('The fund is meant to beat a benchmark', 'هدف الصندوق التفوق على مؤشر مرجعي')],
          ],
        ),
        keyIdea(L(
          '<p>Pick the ratio that fits the fund’s job, and measure it against <strong>what it really holds</strong>: much apparent alpha is cheap factor exposure.</p>',
          '<p>اختر النسبة التي تناسب مهمة الصندوق، وقِسه بـ<strong>ما يملكه فعلًا</strong>: كثير مما يبدو ألفا هو ميل رخيص إلى العوامل.</p>',
        )),
        exercise('invpe-q007'),
        exercise('invpe-q008'),
        exercise('invpe-q009'),
        html(L(
          '<h3>Can anyone beat the market?</h3><p>Karim finds a tip online: “Shares tend to fall on Mondays. Buy on Monday afternoon, sell on Friday, and beat the market.” The pattern looks great in old data. Noor asks a simple question: if it is that easy, why has no one already traded it away?</p>',
          '<h3>هل يمكن لأحد أن يتفوق على السوق؟</h3><p>يجد كريم نصيحة على الإنترنت: «الأسهم تميل إلى الهبوط أيام الاثنين. اشترِ بعد ظهر الاثنين وبِع يوم الجمعة، وتفوّق على السوق». يبدو النمط رائعًا في البيانات القديمة. تسأل نور سؤالًا بسيطًا: إن كان بهذه السهولة، فلماذا لم يستغله أحد حتى يختفي؟</p>',
        )),
        myth(
          L('A pattern that made easy money in the past will keep making money once it is widely known.', 'النمط الذي حقق أرباحًا سهلة في الماضي سيواصل تحقيقها بعد أن يعرفه الجميع.'),
          false,
          L(
            'Once traders know a pattern, they trade on it until it shrinks. A 2016 study of 97 published patterns found their returns about 58% lower after publication.',
            'حين يعرف المتداولون نمطًا، يتداولون عليه حتى يتقلص. وجدت دراسة عام 2016 شملت 97 نمطًا منشورًا أن عوائدها انخفضت نحو 58% بعد النشر.',
          ),
        ),
        html(L(
          '<p>The <strong>efficient market hypothesis</strong>, set out by Eugene Fama in 1970, says prices already reflect the information available. They move on news, and real news cannot be predicted, so price moves cannot be predicted either. It comes in three strengths, depending on which information prices are said to include.</p>',
          '<p>تقول <strong>فرضية كفاءة السوق</strong> (<span lang="en">Efficient Market Hypothesis</span>)، التي صاغها يوجين فاما عام 1970، إن الأسعار تعكس مسبقًا المعلومات المتاحة. فهي تتحرك مع الأخبار، والأخبار الحقيقية لا يمكن التنبؤ بها، فلا يمكن التنبؤ بحركة الأسعار أيضًا. ولها ثلاث درجات، حسب المعلومات التي يُفترض أن الأسعار تتضمنها.</p>',
        )),
        table(
          [L('Form', 'الدرجة'), L('Prices reflect', 'الأسعار تعكس'), L('So this cannot reliably beat the market', 'لذا لا يتفوق هذا على السوق بانتظام')],
          [
            [L('Weak', 'الضعيفة'), L('All past prices and trading', 'كل الأسعار والتداولات السابقة'), L('Chart patterns and past price moves', 'أنماط الرسوم البيانية وحركات الأسعار السابقة')],
            [L('Semi-strong', 'شبه القوية'), L('All public information', 'كل المعلومات العلنية'), L('Studying reports and news', 'دراسة التقارير والأخبار')],
            [L('Strong', 'القوية'), L('All information, even private', 'كل المعلومات، حتى الخاصة'), L('Even inside knowledge, and trading on it is usually illegal', 'حتى المعلومات الداخلية، والتداول بها غير قانوني عادةً')],
          ],
        ),
        box('example', L('In real life', 'من الواقع'), L(
          'In 2013 the Nobel prize in economics went to Eugene Fama, Lars Peter Hansen and Robert Shiller. Fama had found short-term price moves very hard to predict; Shiller showed that over several years prices can stray far from what dividends justify, then drift back. Both can be true: hard to beat, yet not always right.',
          'في 2013 مُنحت جائزة نوبل في الاقتصاد ليوجين فاما ولارس بيتر هانسن وروبرت شيلر. كان فاما قد وجد أن حركات الأسعار القصيرة يصعب التنبؤ بها جدًا، وبيّن شيلر أن الأسعار قد تبتعد على مدى سنوات عمّا تبرره التوزيعات، ثم تعود. والأمران قد يصحّان معًا: يصعب التفوق على السوق، لكنه ليس محقًا دائمًا.',
        )),
        html(L(
          '<p>Researchers have found <strong>anomalies</strong>, patterns efficient prices should not allow, such as the size and value effects. Three explanations compete. <strong>Risk</strong>: the extra return pays for a hidden danger. <strong>Mispricing</strong>: habits such as overpaying for exciting stories push prices off course. <strong>Data mining</strong>: test enough ideas on one dataset and some shine by chance.</p>',
          '<p>وجد الباحثون <strong>ظواهر شاذة</strong> (<span lang="en">Anomalies</span>)، أي أنماطًا لا ينبغي أن تسمح بها الأسعار الكفؤة، مثل أثرَي الحجم والقيمة. وتتنافس ثلاثة تفسيرات. <strong>المخاطرة</strong>: العائد الإضافي ثمن لخطر خفي. <strong>سوء التسعير</strong> (<span lang="en">Mispricing</span>): عادات كالمبالغة في دفع ثمن القصص المثيرة تدفع الأسعار عن مسارها. <strong>التنقيب في البيانات</strong> (<span lang="en">Data Mining</span>): اختبر أفكارًا كافية على مجموعة بيانات واحدة وسيلمع بعضها بالصدفة.</p>',
        )),
        diagram({
          fig: L('Figure', 'شكل'),
          title: L('97 published patterns: what happened to their returns', '97 نمطًا منشورًا: ماذا حدث لعوائدها'),
          src: '/diagrams/pe-decay.svg',
          alt: L(
            'Three bars: 100 in the original study period, about 74 after it but before publication, and about 42 after publication.',
            'ثلاثة أعمدة: 100 في فترة الدراسة الأصلية، ونحو 74 بعدها وقبل النشر، ونحو 42 بعد النشر.',
          ),
          caption: L('1: in the study period, set to 100. 2: after it, before publication. 3: after publication. McLean and Pontiff, 2016; rounded.', '1: في فترة الدراسة، وتساوي 100. 2: بعدها وقبل النشر. 3: بعد النشر. ماكلين وبونتيف، 2016؛ أرقام مقرّبة.'),
        }),
        keyIdea(L(
          '<p>Prices take in news fast, so <strong>easy profits rarely last</strong>: patterns fade once they are known, and what remains may be pay for risk.</p>',
          '<p>تدخل الأخبار في الأسعار بسرعة، لذا <strong>نادرًا ما تدوم الأرباح السهلة</strong>: تتلاشى الأنماط حين تُعرف، وما يبقى قد يكون ثمنًا للمخاطرة.</p>',
        )),
        exercise('invpe-q010'),
        exercise('invpe-q011'),
        exercise('invpe-q012'),
        takeaways([
          L('Sharpe for all your risky money, Treynor for one fund of many, the information ratio against a benchmark.', 'شارب لكل أموالك الخطرة، وترينور لصندوق بين كثيرة، ونسبة المعلومات مقابل مؤشر مرجعي.'),
          L('Measure a fund against what it really holds: much apparent alpha is cheap factor exposure.', 'قِس الصندوق بما يملكه فعلًا: كثير مما يبدو ألفا هو ميل رخيص إلى العوامل.'),
          L('Prices take in news fast, so easy profits rarely last.', 'تدخل الأخبار في الأسعار بسرعة، لذا نادرًا ما تدوم الأرباح السهلة.'),
          L('Published patterns tend to fade; what remains may be pay for risk.', 'الأنماط المنشورة تميل إلى التلاشي، وما يبقى قد يكون ثمنًا للمخاطرة.'),
        ]),
      ],
    }),
  ],
  questions,
}
