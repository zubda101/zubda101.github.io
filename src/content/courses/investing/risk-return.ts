// Original course content. Every figure is an illustration, not a forecast or a recommendation; long-run figures are
// rounded, rough averages. Portfolio science, unit 11: measuring risk and return. Karim (كريم) learns why an average
// can mislead; Noor (نور) learns to measure how bumpy a ride is, and what history says about the reward.
import type { Module } from '../../types'
import { L, box, choice, cover, diagram, exercise, formula, html, keyIdea, mcq, predict, section, table, takeaways } from '../../helpers'

const W = 'risk-return'
const P = 'invrr'

const questions = [
  mcq(P, W, 1, 'averages',
    L('1,000 gains 20% one year and loses 20% the next. What is left?', 'تربح 1,000 نسبة 20% في عام وتخسر 20% في العام التالي. كم يتبقى؟'),
    [L('960', '960'), L('1,000', '1,000'), L('1,040', '1,040')], 0,
    L('1,000 × 1.2 = 1,200, then 1,200 × 0.8 = 960. The arithmetic average says 0%, but the money shrank by about 2% a year.', '1,000 × 1.2 = 1,200، ثم 1,200 × 0.8 = 960. المتوسط الحسابي يقول 0%، لكن المال انكمش بنحو 2% سنويًا.')),
  mcq(P, W, 2, 'averages',
    L('Which average tells you how your money actually grew over many years?', 'أي متوسط يخبرك كيف نما مالك فعلًا على مدى سنوات كثيرة؟'),
    [L('The geometric average', 'المتوسط الهندسي'), L('The arithmetic average', 'المتوسط الحسابي'), L('The best year', 'أفضل عام')], 0,
    L('The geometric average is the steady yearly rate that turns the start into the end. It is also called the compound annual growth rate.', 'المتوسط الهندسي هو المعدل السنوي الثابت الذي يحوّل البداية إلى النهاية. ويُسمّى أيضًا معدل النمو السنوي المركب.')),
  mcq(P, W, 3, 'averages',
    L('Two funds have the same arithmetic average return; one swings much more. Its geometric average is…', 'صندوقان لهما متوسط العائد الحسابي نفسه؛ أحدهما يتأرجح أكثر بكثير. متوسطه الهندسي…'),
    [L('Lower', 'أقل'), L('Higher', 'أعلى'), L('The same', 'هو نفسه')], 0,
    L('Swings drag down compound growth: a loss needs a bigger gain to recover. The more volatile fund keeps less.', 'التأرجح يسحب النمو المركب للأسفل: الخسارة تحتاج مكسبًا أكبر لتعويضها. فالصندوق الأكثر تقلبًا يحتفظ بأقل.')),
  mcq(P, W, 4, 'volatility',
    L('A fund’s standard deviation, or volatility, measures…', 'الانحراف المعياري لصندوق، أي تقلبه، يقيس…'),
    [L('How widely its returns spread around their average', 'مدى انتشار عوائده حول متوسطها'), L('Its average return', 'متوسط عائده'), L('Its fees', 'رسومه')], 0,
    L('A high standard deviation means returns land far from the average, in both directions: a bumpier ride.', 'الانحراف المعياري المرتفع يعني أن العوائد تقع بعيدًا عن المتوسط، في الاتجاهين: رحلة أكثر اضطرابًا.')),
  mcq(P, W, 5, 'volatility',
    L('A fund averages 7% a year with a volatility of 10%. In about 19 years out of 20, its yearly return should fall roughly between…', 'صندوق متوسطه 7% سنويًا وتقلبه 10%. في نحو 19 عامًا من 20، ينبغي أن يقع عائده السنوي تقريبًا بين…'),
    [L('−13% and +27%', '−13% و+27%'), L('−3% and +17%', '−3% و+17%'), L('0% and +14%', '0% و+14%')], 0,
    L('Average ± two standard deviations: 7% − 20% = −13% and 7% + 20% = +27%, if returns are roughly bell-shaped.', 'المتوسط ± انحرافين معياريين: 7% − 20% = −13%، و7% + 20% = +27%، إن كانت العوائد على شكل الجرس تقريبًا.')),
  mcq(P, W, 6, 'volatility',
    L('The maximum drawdown of an investment is…', 'أقصى تراجع لاستثمار ما هو…'),
    [L('The biggest fall from a peak to a later low', 'أكبر هبوط من قمة إلى قاع لاحق'), L('Its worst single day', 'أسوأ يوم منفرد له'), L('The most you can withdraw', 'أقصى ما يمكنك سحبه')], 0,
    L('It answers the question investors feel most: how much could I have lost from the top before things improved?', 'يجيب عن السؤال الذي يشعر به المستثمرون أكثر: كم كان يمكن أن أخسر من القمة قبل أن تتحسن الأمور؟')),
  mcq(P, W, 7, 'history',
    L('The risk premium is…', 'علاوة المخاطرة هي…'),
    [L('The extra expected return for holding a risky asset instead of a safe one', 'العائد المتوقع الإضافي مقابل امتلاك أصل خطر بدل أصل آمن'), L('A fee for insuring a portfolio', 'رسم لتأمين محفظة'), L('A bonus paid by brokers', 'مكافأة يدفعها الوسطاء')], 0,
    L('Without it, no one would hold a volatile asset. It is an average over long periods, not a promise for any one year.', 'لولاها لما امتلك أحد أصلًا متقلبًا. إنها متوسط على مدى طويل، لا وعد لأي عام بعينه.')),
  mcq(P, W, 8, 'history',
    L('What does the long historical record suggest about shares compared with safe bills?', 'ماذا يشير السجل التاريخي الطويل بشأن الأسهم مقارنة بالأذونات الآمنة؟'),
    [L('Higher average returns over long periods, with deep falls and long bad stretches along the way', 'عوائد متوسطة أعلى على مدى طويل، مع هبوط عميق وفترات سيئة طويلة في الطريق'), L('Higher returns every single year', 'عوائد أعلى في كل عام دون استثناء'), L('About the same return with more risk', 'العائد نفسه تقريبًا بمخاطرة أكبر')], 0,
    L('Shares have earned more on average, but there have been whole decades when they trailed safe assets.', 'حققت الأسهم أكثر في المتوسط، لكن مرّت عقود كاملة تخلفت فيها عن الأصول الآمنة.')),
  mcq(P, W, 9, 'history',
    L('Why treat long-run averages with care?', 'لماذا يجب التعامل مع المتوسطات طويلة الأجل بحذر؟'),
    [L('Markets that collapsed are often left out of the data, and the past is no promise', 'الأسواق التي انهارت كثيرًا ما تُستبعد من البيانات، والماضي ليس وعدًا'), L('They are always made up', 'إنها مختلَقة دائمًا'), L('They ignore inflation by law', 'إنها تتجاهل التضخم بحكم القانون')], 0,
    L('Studying only the markets that survived overstates what investors earned: survivorship bias. History shows what is plausible, not what is certain.', 'دراسة الأسواق التي نجت فقط تبالغ فيما حققه المستثمرون: انحياز البقاء. التاريخ يُظهر ما هو معقول، لا ما هو مؤكد.')),
]

export const riskReturn: Module = {
  id: W,
  courseId: 'investing',
  order: 11,
  cover: cover(
    L('Portfolio science · Module 11', 'علم المحافظ · الوحدة 11'),
    L('Measuring risk and return', 'قياس المخاطرة والعائد'),
    L('≈ 20 min', '≈ 20 دقيقة'),
  ),
  sections: [
    section({
      id: 'averages',
      lessons: ['averages'],
      label: L('Intro', 'مقدمة'),
      nav: L('Arithmetic and geometric averages', 'المتوسط الحسابي والهندسي'),
      title: L('When the average lies', 'حين يكذب المتوسط'),
      standfirst: L('Karim’s fund “averaged 0%”. So why is his money down a quarter?', 'صندوق كريم «متوسطه 0%». فلماذا خسر ماله الربع؟'),
      time: L('5 min', '5 دقائق'),
      blocks: [
        html(L(
          '<p>Karim put <strong>1,000</strong> into a fund that rose <strong>50%</strong> in its first year and fell <strong>50%</strong> in its second. The fund’s leaflet proudly says its average return was 0%: (+50% − 50%) ÷ 2. Karim relaxes. Nothing lost, nothing gained. Then he opens his statement.</p>',
          '<p>وضع كريم <strong>1,000</strong> في صندوق ارتفع <strong>50%</strong> في عامه الأول وهبط <strong>50%</strong> في عامه الثاني. تقول نشرة الصندوق بفخر إن متوسط عائده كان 0%: (+50% − 50%) ÷ 2. يرتاح كريم: لا خسارة ولا ربح. ثم يفتح كشف حسابه.</p>',
        )),
        predict(
          L('What is Karim’s 1,000 worth after the two years?', 'كم تساوي الـ1,000 لدى كريم بعد العامين؟'),
          [L('Still 1,000', 'ما زالت 1,000'), L('750', '750'), L('500', '500')],
          1,
          L(
            '750. The 50% gain took 1,000 to 1,500; the 50% loss was taken from the bigger 1,500 and cut it to 750. A 50% fall needs a 100% rise to recover. (Illustrative figures.)',
            '750. ربح 50% رفع 1,000 إلى 1,500؛ وخسارة 50% أُخذت من الـ1,500 الأكبر فخفضتها إلى 750. الهبوط 50% يحتاج ارتفاع 100% للتعافي. (أرقام توضيحية.)',
          ),
        ),
        html(L(
          '<p>The <strong>arithmetic average</strong> adds the yearly returns and divides by the number of years. The <strong>geometric average</strong> asks a different question: what steady yearly return would turn the starting sum into the end sum? From 1,000 to 750 in two years is about −13.4% a year. The geometric average is what your money actually earned.</p>',
          '<p><strong>المتوسط الحسابي</strong> يجمع العوائد السنوية ويقسمها على عدد السنوات. أما <strong>المتوسط الهندسي</strong> فيطرح سؤالًا آخر: ما العائد السنوي الثابت الذي يحوّل المبلغ الأول إلى المبلغ الأخير؟ من 1,000 إلى 750 في عامين يعني نحو −13.4% سنويًا. والمتوسط الهندسي هو ما ربحه مالك فعلًا.</p>',
        )),
        formula('Geometric average = (end ÷ start) ^ (1 ÷ years) − 1', L(
          'Also called the compound annual growth rate. Example: (750 ÷ 1,000) ^ (1 ÷ 2) − 1 ≈ −13.4% a year.',
          'ويُسمّى أيضًا معدل النمو السنوي المركب. مثال: (750 ÷ 1,000) ^ (1 ÷ 2) − 1 ≈ −13.4% سنويًا.',
        )),
        html(L(
          '<p>The two averages match only when returns never change. The more they swing, the wider the gap. Take three funds over two years: a steady +5% a year ends at about 1,103; +30% then −20% averages the same 5% on paper but ends at 1,040; Karim’s +50% then −50% ends at 750. Volatility quietly eats into what you keep.</p>',
          '<p>يتطابق المتوسطان فقط حين لا تتغير العوائد أبدًا. وكلما زاد تأرجحها، اتسعت الفجوة. خذ ثلاثة صناديق على عامين: +5% ثابتة سنويًا تنتهي عند نحو 1,103؛ و+30% ثم −20% متوسطها 5% نفسها على الورق لكنها تنتهي عند 1,040؛ و+50% ثم −50% لدى كريم تنتهي عند 750. التقلب يأكل بصمت مما تحتفظ به.</p>',
        )),
        diagram({
          fig: L('Illustration', 'توضيح'),
          title: L('Three paths for 1,000 over two years', 'ثلاثة مسارات لـ1,000 على عامين'),
          src: '/diagrams/rr-average.svg',
          alt: L(
            'Line chart over two years: steady +5% ends at 1,103; +30% then −20% ends at 1,040; +50% then −50% ends at 750.',
            'رسم خطي على عامين: +5% ثابتة تنتهي عند 1,103؛ و+30% ثم −20% تنتهي عند 1,040؛ و+50% ثم −50% تنتهي عند 750.',
          ),
          caption: L('Years. Green: steady +5%. Blue: +30% then −20%. Rust: +50% then −50%. Illustrative figures.', 'السنوات. الأخضر: +5% ثابتة. الأزرق: +30% ثم −20%. الأحمر: +50% ثم −50%. أرقام توضيحية.'),
        }),
        box('keypoint', L('Which average to use', 'أي متوسط تستخدم'), L(
          'The arithmetic average is the better guess for any single year ahead. The geometric average tells you how wealth grew over many years, so use it to judge a fund’s past. When a report shows only the arithmetic figure for a bumpy fund, it flatters the result.',
          'المتوسط الحسابي هو التخمين الأفضل لأي عام قادم بمفرده. أما المتوسط الهندسي فيخبرك كيف نمت الثروة على مدى سنوات كثيرة، فاستخدمه للحكم على ماضي صندوق. وحين يعرض تقرير الرقم الحسابي وحده لصندوق متقلب، فهو يجمّل النتيجة.',
        )),
        keyIdea(L(
          '<p>Your money earns the <strong>geometric average</strong>, which is lower than the arithmetic one whenever returns swing: volatility has a cost.</p>',
          '<p>مالك يحقق <strong>المتوسط الهندسي</strong>، وهو أقل من الحسابي كلما تأرجحت العوائد: للتقلب ثمن.</p>',
        )),
        exercise('invrr-q001'),
        exercise('invrr-q002'),
        exercise('invrr-q003'),
      ],
    }),
    section({
      id: 'volatility',
      lessons: ['volatility'],
      label: L('Part 1', 'الجزء ١'),
      nav: L('Volatility and other risk measures', 'التقلب ومقاييس المخاطرة الأخرى'),
      title: L('How bumpy is the ride?', 'ما مدى اضطراب الرحلة؟'),
      standfirst: L('Two funds, the same 6% average, very different journeys.', 'صندوقان، متوسط 6% نفسه، ورحلتان مختلفتان جدًا.'),
      time: L('6 min', '6 دقائق'),
      blocks: [
        html(L(
          '<p>Noor compares two funds. Both averaged <strong>6% a year</strong> over the past twenty years. Fund A’s years ranged from about 0% to 12%. Fund B’s ranged from about −24% to +36%. She has money she will need for a flat deposit in two years.</p>',
          '<p>تقارن نور بين صندوقين. كلاهما حقق متوسط <strong>6% سنويًا</strong> خلال العشرين سنة الماضية. سنوات الصندوق A تراوحت بين نحو 0% و12%. وسنوات الصندوق B تراوحت بين نحو −24% و+36%. ولديها مال ستحتاجه لدفعة شقة بعد عامين.</p>',
        )),
        choice(L('Where would you put money needed in two years?', 'أين تضع مالًا ستحتاجه بعد عامين؟'), [
          [
            L('Fund A', 'الصندوق A'),
            L('Its worst years were around 0%, so in two years Noor is very likely to have close to what she put in, or a bit more.', 'أسوأ سنواته كانت نحو 0%، فمن المرجح جدًا أن تملك نور بعد عامين ما وضعته أو أكثر قليلًا.'),
          ],
          [
            L('Fund B', 'الصندوق B'),
            L('Same average, but one bad year could cut her deposit by a quarter just when she needs it.', 'المتوسط نفسه، لكن عامًا سيئًا واحدًا قد يقتطع ربع دفعتها في الوقت الذي تحتاجها فيه.'),
          ],
          [
            L('Half in each', 'نصفًا في كل منهما'),
            L('Less risk than Fund B alone, but for a short, fixed goal, Fund A or savings already does the job.', 'مخاطرة أقل من الصندوق B وحده، لكن لهدف قصير ومحدد، يكفي الصندوق A أو الادخار.'),
          ],
        ]),
        html(L(
          '<p>Investors measure risk by how widely returns spread around their average. The usual yardstick is the <strong>standard deviation</strong>, also called <strong>volatility</strong>. If returns are roughly bell-shaped, about two years in three land within one standard deviation of the average, and about 19 in 20 within two. Fund A’s volatility is about 3%; Fund B’s about 15%.</p>',
          '<p>يقيس المستثمرون المخاطرة بمدى انتشار العوائد حول متوسطها. والمقياس المعتاد هو <strong>الانحراف المعياري</strong>، ويُسمّى أيضًا <strong>التقلب</strong>. إن كانت العوائد على شكل الجرس تقريبًا، فنحو عامين من كل ثلاثة يقعان ضمن انحراف معياري واحد من المتوسط، ونحو 19 من 20 ضمن انحرافين. تقلب الصندوق A نحو 3%؛ والصندوق B نحو 15%.</p>',
        )),
        diagram({
          fig: L('Illustration', 'توضيح'),
          title: L('Same average, different spread', 'متوسط واحد وانتشار مختلف'),
          src: '/diagrams/rr-bell.svg',
          alt: L(
            'Two bell curves centred on 6%: a narrow one for volatility 3%, mostly between 0% and 12%, and a wide one for volatility 15%, mostly between −24% and +36%.',
            'منحنيا جرس حول 6%: منحنى ضيق لتقلب 3%، معظمه بين 0% و12%، ومنحنى عريض لتقلب 15%، معظمه بين −24% و+36%.',
          ),
          caption: L('Yearly return. Blue: Fund A. Rust: Fund B. Marks: average ± two standard deviations. Illustrative figures.', 'العائد السنوي. الأزرق: الصندوق A. الأحمر: الصندوق B. العلامات: المتوسط ± انحرافان معياريان. أرقام توضيحية.'),
        }),
        formula('Likely range ≈ average ± 2 × standard deviation', L(
          'Roughly 19 years in 20, for bell-shaped returns. Fund B: 6% ± 30%, from about −24% to +36%.',
          'نحو 19 عامًا من 20، للعوائد التي على شكل الجرس. الصندوق B: ‏6% ± 30%، أي من نحو −24% إلى +36%.',
        )),
        html(L(
          '<p>Standard deviation has limits. It treats a surprise gain like a surprise loss, and real markets have <strong>fat tails</strong>: crashes come more often than a bell curve says. So investors also use other measures:</p>',
          '<p>للانحراف المعياري حدود. فهو يعامل المكسب المفاجئ كالخسارة المفاجئة، والأسواق الحقيقية لها <strong>ذيول سميكة</strong>: الانهيارات تأتي أكثر مما يقول منحنى الجرس. لذا يستخدم المستثمرون مقاييس أخرى أيضًا:</p>',
        )),
        table(
          [L('Measure', 'المقياس'), L('What it asks', 'ما الذي يسأله')],
          [
            [L('Standard deviation', 'الانحراف المعياري'), L('How widely do returns spread around the average?', 'ما مدى انتشار العوائد حول المتوسط؟')],
            [L('Maximum drawdown', 'أقصى تراجع'), L('What was the biggest fall from a peak to a later low?', 'ما أكبر هبوط من قمة إلى قاع لاحق؟')],
            [L('Value at risk (VaR)', 'القيمة المعرّضة للخطر'), L('What loss is passed only in the worst 5% of periods?', 'ما الخسارة التي لا تُتجاوز إلا في أسوأ 5% من الفترات؟')],
            [L('Expected shortfall', 'العجز المتوقع'), L('In those worst periods, what is the average loss?', 'في تلك الفترات الأسوأ، ما متوسط الخسارة؟')],
          ],
        ),
        keyIdea(L(
          '<p><strong>Volatility</strong> measures how widely returns swing. Crashes come more often than the bell curve suggests, so look at <strong>drawdowns and tail losses</strong> too.</p>',
          '<p><strong>التقلب</strong> يقيس مدى تأرجح العوائد. والانهيارات تأتي أكثر مما يوحي به منحنى الجرس، فانظر أيضًا إلى <strong>التراجعات وخسائر الذيل</strong>.</p>',
        )),
        exercise('invrr-q004'),
        exercise('invrr-q005'),
        exercise('invrr-q006'),
      ],
    }),
    section({
      id: 'history',
      lessons: ['history'],
      label: L('Part 2', 'الجزء ٢'),
      nav: L('The historical record', 'السجل التاريخي'),
      title: L('What a century of markets says', 'ماذا يقول قرن من الأسواق'),
      standfirst: L('If shares are so risky, why does anyone own them?', 'إن كانت الأسهم بهذه الخطورة، فلماذا يملكها أحد؟'),
      time: L('5 min', '5 دقائق'),
      blocks: [
        html(L(
          '<p>“If shares can fall a third in a year,” Karim asks, “why does anyone hold them instead of safe government bills?” Noor finds long histories that track many countries’ markets for more than a century. The rough answer sits in the averages, after inflation.</p>',
          '<p>يسأل كريم: «إن كانت الأسهم قد تهبط الثلث في عام، فلماذا يملكها أحد بدل أذونات الحكومة الآمنة؟» تجد نور سجلات تاريخية طويلة تتبع أسواق دول كثيرة لأكثر من قرن. والجواب التقريبي في المتوسطات، بعد التضخم.</p>',
        )),
        predict(
          L('Over the long run, roughly how much more a year have shares earned than safe bills?', 'على المدى الطويل، كم تقريبًا حققت الأسهم سنويًا أكثر من الأذونات الآمنة؟'),
          [L('About 1 point', 'نحو نقطة واحدة'), L('About 4 points', 'نحو 4 نقاط'), L('About 10 points', 'نحو 10 نقاط')],
          1,
          L(
            'About 4 points a year: in long histories of many countries, shares have beaten safe bills by roughly 3 to 5 points a year on average. Rough figures that vary by country and period.',
            'نحو 4 نقاط سنويًا: في السجلات الطويلة لدول كثيرة، تفوقت الأسهم على الأذونات الآمنة بنحو 3 إلى 5 نقاط سنويًا في المتوسط. أرقام تقريبية تختلف حسب البلد والفترة.',
          ),
        ),
        html(L(
          '<p>That extra return is the <strong>risk premium</strong>: what investors have earned for bearing risk instead of holding a safe asset. It is the <strong>risk–return trade-off</strong> at work. No one would hold a volatile asset unless it was expected to pay more on average. But “expected” and “on average” matter: the premium shows up over decades, not every year.</p>',
          '<p>هذا العائد الإضافي هو <strong>علاوة المخاطرة</strong>: ما حققه المستثمرون مقابل تحمّل المخاطرة بدل امتلاك أصل آمن. إنها <strong>المقايضة بين المخاطرة والعائد</strong> وهي تعمل. لا أحد يمتلك أصلًا متقلبًا ما لم يُتوقع أن يدفع أكثر في المتوسط. لكن «متوقع» و«في المتوسط» مهمتان: العلاوة تظهر على مدى عقود، لا كل عام.</p>',
        )),
        diagram({
          fig: L('Illustration', 'توضيح'),
          title: L('Return and volatility after inflation, rough long-run averages', 'العائد والتقلب بعد التضخم، متوسطات تقريبية طويلة الأجل'),
          src: '/diagrams/rr-history.svg',
          alt: L(
            'Paired bars: safe bills return about 1% a year with volatility 4%; government bonds 2% with 10%; shares 5% with 18%.',
            'أعمدة مزدوجة: الأذونات الآمنة تعطي نحو 1% سنويًا بتقلب 4%؛ والسندات الحكومية 2% بتقلب 10%؛ والأسهم 5% بتقلب 18%.',
          ),
          caption: L('1: safe bills. 2: government bonds. 3: shares. Dark: yearly return. Light: volatility. Rounded, illustrative figures; they vary by country and period.', '1: أذونات آمنة. 2: سندات حكومية. 3: أسهم. الداكن: العائد السنوي. الفاتح: التقلب. أرقام مقرّبة وتوضيحية؛ تختلف حسب البلد والفترة.'),
        }),
        html(L(
          '<p>History also shows long bad stretches. US shares ended the 2000s lower than they began the decade. Japan’s market took about 34 years to climb back to its 1989 peak. A premium earned “on average” can still leave one investor, in one country and one era, behind safe assets for a very long time.</p>',
          '<p>ويُظهر التاريخ أيضًا فترات سيئة طويلة. انتهت الأسهم الأمريكية في العقد الأول من الألفية أدنى مما بدأته. واستغرقت سوق اليابان نحو 34 عامًا لتعود إلى قمة عام 1989. فالعلاوة المحققة «في المتوسط» قد تترك مستثمرًا بعينه، في بلد بعينه وحقبة بعينها، خلف الأصول الآمنة لوقت طويل جدًا.</p>',
        )),
        box('mistake', L('Common mistake', 'خطأ شائع'), L(
          'Reading history as a promise. Long-run figures often come from markets that survived and thrived; markets that were wiped out by war or revolution drop out of many datasets, which flatters the average. This is survivorship bias. Use history as a guide to what is plausible, not to what is certain.',
          'قراءة التاريخ على أنه وعد. الأرقام طويلة الأجل تأتي غالبًا من أسواق نجت وازدهرت؛ أما الأسواق التي محتها الحروب أو الثورات فتسقط من كثير من البيانات، فيبدو المتوسط أجمل. هذا انحياز البقاء. استخدم التاريخ دليلًا على ما هو معقول، لا على ما هو مؤكد.',
        )),
        keyIdea(L(
          '<p>Riskier assets have earned more on average over the long run, the <strong>risk premium</strong>, but only on average, and only over long periods: bad decades happen.</p>',
          '<p>حققت الأصول الأخطر أكثر في المتوسط على المدى الطويل، وهي <strong>علاوة المخاطرة</strong>، لكن في المتوسط فقط، وعلى مدى طويل فقط: العقود السيئة تحدث.</p>',
        )),
        exercise('invrr-q007'),
        exercise('invrr-q008'),
        exercise('invrr-q009'),
        takeaways([
          L('Your money earns the geometric average, not the arithmetic one', 'مالك يحقق المتوسط الهندسي لا الحسابي'),
          L('Volatility (standard deviation) measures how widely returns swing', 'التقلب (الانحراف المعياري) يقيس مدى تأرجح العوائد'),
          L('Average ± 2 standard deviations covers about 19 years in 20', 'المتوسط ± انحرافين معياريين يغطي نحو 19 عامًا من 20'),
          L('Crashes are more common than the bell curve says: watch drawdowns', 'الانهيارات أكثر مما يقول منحنى الجرس: راقب التراجعات'),
          L('Risk has paid a premium over the long run, never every year', 'المخاطرة دفعت علاوة على المدى الطويل، لا كل عام'),
        ]),
      ],
    }),
  ],
  questions,
}
