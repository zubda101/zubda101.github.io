// Original course content. Companies and funds are fictional and every figure is an illustration, not a
// recommendation. Portfolio science, unit 12: how mixing assets changes risk, and how to pick the best mix.
// Noor (نور) and Karim (كريم) build portfolios from correlation to the Sharpe ratio.
import type { Module } from '../../types'
import { L, box, choice, cover, diagram, exercise, formula, html, keyIdea, mcq, objectives, predict, section, takeaways } from '../../helpers'

const W = 'portfolios'
const P = 'invpf'

const questions = [
  mcq(P, W, 1, 'correlation',
    L('A portfolio is 60% in an asset expected to return 10% and 40% in one expected to return 4%. Its expected return is…', 'محفظة فيها 60% في أصل عائده المتوقع 10% و40% في أصل عائده المتوقع 4%. عائدها المتوقع…'),
    [L('7.6%', '7.6%'), L('7%', '7%'), L('14%', '14%')], 0,
    L('Expected return is a weighted average: 0.6 × 10% + 0.4 × 4% = 6% + 1.6% = 7.6%.', 'العائد المتوقع متوسط مرجّح: 0.6 × 10% + 0.4 × 4% = 6% + 1.6% = 7.6%.')),
  mcq(P, W, 2, 'correlation',
    L('Mixing two assets lowers risk the most when their correlation is…', 'مزج أصلين يخفض المخاطرة أكثر حين يكون الارتباط بينهما…'),
    [L('Close to −1', 'قريبًا من −1'), L('Close to 0', 'قريبًا من 0'), L('Close to +1', 'قريبًا من +1')], 0,
    L('At −1 they move in exact opposition, so the right mix cancels their swings. At +1 mixing removes no risk at all.', 'عند −1 يتحركان بتعاكس تام، فالمزيج الصحيح يلغي تأرجحهما. وعند +1 لا يزيل المزج أي مخاطرة.')),
  mcq(P, W, 3, 'correlation',
    L('Two assets are each 20% volatile and their correlation is +1. A half-and-half mix is…', 'أصلان تقلب كل منهما 20% والارتباط بينهما +1. المزيج مناصفة…'),
    [L('20% volatile, no less risky', 'تقلبه 20%، دون أي تخفيض للمخاطرة'), L('10% volatile', 'تقلبه 10%'), L('Not volatile at all', 'بلا تقلب إطلاقًا')], 0,
    L('If they always move together, holding both is like holding one. Diversification needs assets that do not move in lockstep.', 'إن كانا يتحركان معًا دائمًا، فامتلاكهما كامتلاك أحدهما. التنويع يحتاج أصولًا لا تتحرك بالخطى نفسها.')),
  mcq(P, W, 4, 'systematic',
    L('Which is an example of systematic risk?', 'أي مما يلي مثال على المخاطرة المنتظمة؟'),
    [L('A recession that hurts almost every company', 'ركود يضر بكل الشركات تقريبًا'), L('A factory fire at one company', 'حريق في مصنع شركة واحدة'), L('A chief executive resigning', 'استقالة رئيس تنفيذي')], 0,
    L('Systematic, or market, risk hits nearly all companies at once, so spreading money across more shares cannot remove it.', 'المخاطرة المنتظمة، أو مخاطرة السوق، تصيب كل الشركات تقريبًا في آن واحد، فتوزيع المال على أسهم أكثر لا يزيلها.')),
  mcq(P, W, 5, 'systematic',
    L('Why do markets not reward investors for firm-specific risk?', 'لماذا لا تكافئ الأسواق المستثمرين على المخاطرة الخاصة بالشركة؟'),
    [L('Anyone can remove it cheaply by diversifying', 'لأن أي أحد يستطيع إزالتها بثمن زهيد بالتنويع'), L('It does not exist', 'لأنها غير موجودة'), L('It is illegal to take', 'لأن تحمّلها غير قانوني')], 0,
    L('Risk you can shed for free with a fund earns no extra return. Holding one or two shares means taking risk that pays nothing extra.', 'المخاطرة التي يمكنك التخلص منها مجانًا بصندوق لا تكسب عائدًا إضافيًا. وامتلاك سهم أو سهمين يعني تحمّل مخاطرة لا تدفع شيئًا إضافيًا.')),
  mcq(P, W, 6, 'systematic',
    L('Why does spreading money across countries cut risk further?', 'لماذا يخفض توزيع المال على دول مختلفة المخاطرة أكثر؟'),
    [L('Economies and currencies do not move in lockstep, though they move together more in crises', 'لأن الاقتصادات والعملات لا تتحرك بالخطى نفسها، وإن تقاربت حركتها في الأزمات'), L('Foreign shares never fall', 'لأن الأسهم الأجنبية لا تهبط أبدًا'), L('Foreign markets have no fees', 'لأن الأسواق الأجنبية بلا رسوم')], 0,
    L('A slump in one region may be mild elsewhere. The benefit is real, but smaller in a crisis, when markets tend to fall together.', 'قد يكون الركود في منطقة خفيفًا في مكان آخر. الفائدة حقيقية، لكنها أصغر في الأزمات حين تميل الأسواق إلى الهبوط معًا.')),
  mcq(P, W, 7, 'frontier',
    L('The efficient frontier is the set of portfolios that…', 'الحد الكفء هو مجموعة المحافظ التي…'),
    [L('Give the highest expected return for each level of risk', 'تعطي أعلى عائد متوقع عند كل مستوى من المخاطرة'), L('Have no risk at all', 'لا تحمل أي مخاطرة'), L('Hold only one asset', 'تملك أصلًا واحدًا فقط')], 0,
    L('Every portfolio below it is beaten by one on it with the same risk and a higher expected return.', 'كل محفظة تحته تتفوق عليها محفظة عليه بالمخاطرة نفسها وعائد متوقع أعلى.')),
  mcq(P, W, 8, 'frontier',
    L('In the lesson, 100% in the bond fund is “dominated”. Why?', 'في الدرس، وضع 100% في صندوق السندات «مهيمَن عليه». لماذا؟'),
    [L('A mix with some stocks has the same risk and a higher expected return', 'مزيج فيه بعض الأسهم له المخاطرة نفسها وعائد متوقع أعلى'), L('Bonds always lose money', 'السندات تخسر دائمًا'), L('It has the highest risk', 'لأنه الأعلى مخاطرة')], 0,
    L('Adding 20% stocks keeps volatility at 6% but lifts the expected return from 4% to 4.8%. No one should choose the all-bond mix.', 'إضافة 20% أسهم تُبقي التقلب عند 6% لكنها ترفع العائد المتوقع من 4% إلى 4.8%. لا ينبغي لأحد اختيار مزيج السندات وحدها.')),
  mcq(P, W, 9, 'risk-aversion',
    L('With U = E(r) − ½ × A × σ², a fund has E(r) = 10% and σ = 20%. For an investor with A = 3, its score is…', 'باستخدام U = E(r) − ½ × A × σ²، صندوق فيه E(r) = 10% وσ = 20%. لمستثمر لديه A = 3، تكون درجته…'),
    [L('4%', '4%'), L('10%', '10%'), L('7%', '7%')], 0,
    L('0.10 − 0.5 × 3 × 0.04 = 0.10 − 0.06 = 0.04, or 4%. For this investor the fund is worth the same as a safe 4%.', '0.10 − 0.5 × 3 × 0.04 = 0.10 − 0.06 = 0.04، أي 4%. لهذا المستثمر يساوي الصندوق ما يساويه عائد آمن قدره 4%.')),
  mcq(P, W, 10, 'risk-aversion',
    L('A more risk-averse investor…', 'المستثمر الأكثر نفورًا من المخاطرة…'),
    [L('Demands more extra return for each extra unit of risk', 'يطلب عائدًا إضافيًا أكبر مقابل كل وحدة مخاطرة إضافية'), L('Never invests in shares', 'لا يستثمر في الأسهم أبدًا'), L('Prefers the most volatile fund', 'يفضّل الصندوق الأكثر تقلبًا')], 0,
    L('A higher A means a bigger penalty for volatility, so risky choices must offer more to be worth it.', 'A الأعلى يعني عقوبة أكبر على التقلب، فعلى الخيارات الخطرة أن تعرض أكثر لتستحق العناء.')),
  mcq(P, W, 11, 'sharpe',
    L('A fund is expected to return 8% with 12% volatility; the safe rate is 2%. Its Sharpe ratio is…', 'صندوق عائده المتوقع 8% وتقلبه 12%؛ والمعدل الآمن 2%. نسبة شارب له…'),
    [L('0.5', '0.5'), L('0.67', '0.67'), L('1.5', '1.5')], 0,
    L('(8% − 2%) ÷ 12% = 6 ÷ 12 = 0.5: half a point of extra return for each point of risk.', '(8% − 2%) ÷ 12% = 6 ÷ 12 = 0.5: نصف نقطة عائد إضافي عن كل نقطة مخاطرة.')),
  mcq(P, W, 12, 'sharpe',
    L('In this model, two investors who differ only in how much risk they accept should…', 'في هذا النموذج، مستثمران لا يختلفان إلا في مقدار المخاطرة التي يقبلانها ينبغي أن…'),
    [L('Hold the same risky portfolio, with different amounts in the safe asset', 'يملكا المحفظة الخطرة نفسها، بمبالغ مختلفة في الأصل الآمن'), L('Hold completely different shares', 'يملكا أسهمًا مختلفة تمامًا'), L('Both avoid risky assets', 'يتجنبا كلاهما الأصول الخطرة')], 0,
    L('This is the separation property: everyone wants the risky mix with the best Sharpe ratio, and the safe asset sets each person’s risk level.', 'هذه خاصية الفصل: الجميع يريد المزيج الخطر ذا أفضل نسبة شارب، والأصل الآمن يحدد مستوى المخاطرة لكل شخص.')),
  mcq(P, W, 13, 'sharpe',
    L('The optimal risky portfolio is the one with…', 'المحفظة الخطرة المثلى هي التي لها…'),
    [L('The highest Sharpe ratio', 'أعلى نسبة شارب'), L('The highest expected return', 'أعلى عائد متوقع'), L('The lowest volatility', 'أدنى تقلب')], 0,
    L('Combined with the safe asset, it gives the most return for any level of risk: its line from the safe rate is the steepest.', 'حين تُمزج بالأصل الآمن، تعطي أعلى عائد عند أي مستوى مخاطرة: خطها من المعدل الآمن هو الأشد انحدارًا.')),
]

export const portfolios: Module = {
  id: W,
  courseId: 'investing',
  order: 12,
  cover: cover(
    L('Portfolio science · Module 12', 'علم المحافظ · الوحدة 12'),
    L('Building efficient portfolios', 'بناء محافظ كفؤة'),
    L('≈ 30 min', '≈ 30 دقيقة'),
  ),
  sections: [
    section({
      id: 'correlation',
      lessons: ['correlation'],
      label: L('Lesson 1', 'الدرس 1'),
      nav: L('Correlation and the risk you can remove', 'الارتباط والمخاطرة القابلة للإزالة'),
      title: L('Why mixing works, and where it stops', 'لماذا ينجح المزج، وأين يتوقف'),
      standfirst: L('Two risky businesses can make a calm pair, but some risk never goes away.', 'نشاطان خطران قد يصنعان زوجًا هادئًا، لكن بعض المخاطرة لا يزول أبدًا.'),
      blocks: [
        objectives([
          L('How a portfolio’s return and risk are worked out', 'كيف يُحسب عائد المحفظة ومخاطرتها'),
          L('What covariance and correlation measure', 'ماذا يقيس التغاير والارتباط'),
          L('The difference between firm-specific and systematic risk', 'الفرق بين المخاطرة الخاصة بالشركة والمخاطرة المنتظمة'),
          L('Why markets reward only the risk you cannot diversify away', 'لماذا لا تكافئ الأسواق إلا المخاطرة التي لا يمكن إزالتها بالتنويع'),
        ]),
        html(L(
          '<h3>Ice cream and umbrellas</h3><p>Noor looks at two businesses. <strong>Polar Treats (fictional)</strong> sells ice cream: in sunny years its shares return <strong>+30%</strong>, in rainy years <strong>−10%</strong>. <strong>Rainy Day Co. (fictional)</strong> makes umbrellas and does the exact opposite. Each alone is a gamble on the weather. Noor splits 1,000 equally between them.</p>',
          '<h3>المثلجات والمظلات</h3><p>تنظر نور إلى نشاطين. <strong>بولار تريتس (خيالية)</strong> تبيع المثلجات: في السنوات المشمسة تعطي أسهمها <strong>+30%</strong>، وفي السنوات الممطرة <strong>−10%</strong>. و<strong>ريني داي (خيالية)</strong> تصنع المظلات وتفعل العكس تمامًا. كل منهما وحده رهان على الطقس. تقسم نور 1,000 بينهما مناصفة.</p>',
        )),
        predict(
          L('What does Noor’s half-and-half mix return?', 'كم يعطي مزيج نور المناصف؟'),
          [L('+10% every year, sun or rain', '+10% كل عام، شمسًا أو مطرًا'), L('Between +30% and −10%, like each share', 'بين +30% و−10%، مثل كل سهم'), L('0% every year', '0% كل عام')],
          0,
          L(
            '+10% every year: half of +30% plus half of −10%. Each share swings wildly, but their swings cancel, so the mix does not swing at all. (Illustrative figures.)',
            '+10% كل عام: نصف +30% زائد نصف −10%. كل سهم يتأرجح بعنف، لكن تأرجحهما يلغي بعضه، فلا يتأرجح المزيج إطلاقًا. (أرقام توضيحية.)',
          ),
        ),
        html(L(
          '<p>A portfolio’s <strong>expected return</strong> is simply the weighted average of its holdings’ returns. Its <strong>risk</strong> is not: it depends on how the holdings move together. That co-movement is measured by the <strong>covariance</strong>, or more simply by the <strong>correlation</strong>, a number from −1 to +1.</p>',
          '<p><strong>العائد المتوقع</strong> (<span lang="en">Expected Return</span>) لمحفظة هو ببساطة المتوسط المرجّح لعوائد مكوّناتها. أما <strong>مخاطرتها</strong> فليست كذلك: إنها تعتمد على كيفية تحرك المكونات معًا. ويُقاس هذا التحرك المشترك بـ<strong>التغاير</strong> (<span lang="en">Covariance</span>)، أو ببساطة أكبر بـ<strong>الارتباط</strong> (<span lang="en">Correlation</span>)، وهو رقم من −1 إلى +1.</p>',
        )),
        formula('Expected return = w1 × r1 + w2 × r2', L(
          'w are the shares of the money in each asset and r their expected returns. Noor: 0.5 × 30% + 0.5 × (−10%) = 10%.',
          'حيث w حصص المال في كل أصل وr عوائدها المتوقعة. نور: 0.5 × 30% + 0.5 × (−10%) = 10%.',
        )),
        html(L(
          '<p>A correlation of <strong>+1</strong> means two assets move in lockstep, and mixing them removes nothing. <strong>0</strong> means unrelated: mixing cuts risk a lot. <strong>−1</strong> means perfect opposites, like Noor’s pair: the right mix removes risk entirely. Real assets mostly sit between 0 and +1, so mixing cuts risk, but never all of it.</p>',
          '<p>ارتباط <strong>+1</strong> يعني أن الأصلين يتحركان بالخطى نفسها، ومزجهما لا يزيل شيئًا. و<strong>0</strong> يعني أنهما غير مرتبطين: المزج يخفض المخاطرة كثيرًا. و<strong>−1</strong> يعني تعاكسًا تامًا، مثل زوج نور: المزيج الصحيح يزيل المخاطرة كليًا. ومعظم الأصول الحقيقية (<span lang="en">Real Assets</span>) بين 0 و+1، فالمزج يخفض المخاطرة، لكن ليس كلها.</p>',
        )),
        diagram({
          fig: L('Illustration', 'توضيح'),
          title: L('A half-and-half mix of two 20%-volatile assets', 'مزيج مناصف من أصلين تقلب كل منهما 20%'),
          src: '/diagrams/pf-correlation.svg',
          alt: L(
            'Bar chart of the mix’s volatility by correlation: +1 gives 20%, +0.5 gives 17.3%, 0 gives 14.1%, −0.5 gives 10% and −1 gives 0%.',
            'رسم بالأعمدة لتقلب المزيج حسب الارتباط: +1 يعطي 20%، و+0.5 يعطي 17.3%، و0 يعطي 14.1%، و−0.5 يعطي 10%، و−1 يعطي 0%.',
          ),
          caption: L('Correlation between the two assets. The lower it is, the calmer the mix. Illustrative figures.', 'الارتباط بين الأصلين. كلما انخفض، هدأ المزيج. أرقام توضيحية.'),
        }),
        keyIdea(L(
          '<p>A portfolio’s return is the average of its parts, but its risk is lower whenever they do not move in lockstep: the <strong>lower the correlation</strong>, the bigger the cut.</p>',
          '<p>عائد المحفظة متوسط مكوّناتها، لكن مخاطرتها أقل كلما لم تتحرك بالخطى نفسها: <strong>كلما انخفض الارتباط</strong>، كبر التخفيض.</p>',
        )),
        exercise('invpf-q001'),
        exercise('invpf-q002'),
        exercise('invpf-q003'),
        html(L(
          '<h3>The risk you can remove, and the risk you cannot</h3><p>One share on its own swings about <strong>40% a year</strong> in Karim’s examples. He adds a second, then a fifth, then a tenth, choosing different industries each time, and watches the swings of the whole portfolio shrink. He is sure that with enough shares the risk will disappear. He keeps going to <strong>50</strong>.</p>',
          '<h3>المخاطرة التي يمكنك إزالتها، والتي لا يمكنك</h3><p>في أمثلة كريم، يتأرجح السهم الواحد وحده نحو <strong>40% سنويًا</strong>. يضيف سهمًا ثانيًا، ثم خامسًا، ثم عاشرًا، من قطاعات مختلفة كل مرة، ويرى تأرجح المحفظة كلها ينكمش. إنه واثق أن المخاطرة ستختفي مع أسهم كافية. ويواصل حتى <strong>50</strong>.</p>',
        )),
        predict(
          L('With 50 different shares, how much of the one-share swing is left?', 'مع 50 سهمًا مختلفًا، كم يتبقى من تأرجح السهم الواحد؟'),
          [L('None of it', 'لا شيء منه'), L('About half', 'نحو النصف'), L('About 90%', 'نحو 90%')],
          1,
          L(
            'About half: from about 40% to about 19%. The swings that belong to single companies cancel out; the swings the whole market shares stay. (Illustrative figures.)',
            'نحو النصف: من نحو 40% إلى نحو 19%. التأرجحات الخاصة بكل شركة تلغي بعضها؛ أما التأرجحات التي يتشاركها السوق كله فتبقى. (أرقام توضيحية.)',
          ),
        ),
        html(L(
          '<p>Each company’s risk has two parts. <strong>Firm-specific risk</strong>, also called idiosyncratic or diversifiable risk: a failed product, a lawsuit, a strike. It hits one company and cancels out across many. <strong>Systematic risk</strong>, or market risk: recessions, interest rates, wars and pandemics hit almost all companies at once, and no amount of spreading removes it.</p>',
          '<p>لمخاطرة كل شركة جزآن. <strong>المخاطرة الخاصة بالشركة</strong> (<span lang="en">Firm-specific Risk</span>)، وتُسمّى أيضًا المخاطرة الفردية أو القابلة للتنويع (<span lang="en">Diversification</span>): منتج فاشل، أو دعوى قضائية، أو إضراب. تصيب شركة واحدة وتلغي بعضها عبر شركات كثيرة. و<strong>المخاطرة المنتظمة</strong> (<span lang="en">Systematic Risk</span>)، أو مخاطرة السوق: الركود وأسعار الفائدة والحروب والأوبئة تصيب كل الشركات تقريبًا في آن واحد، ولا يزيلها أي قدر من التوزيع.</p>',
        )),
        diagram({
          fig: L('Illustration', 'توضيح'),
          title: L('More shares, less risk, down to a floor', 'أسهم أكثر ومخاطرة أقل، حتى حدّ أدنى'),
          src: '/diagrams/pf-systematic.svg',
          alt: L(
            'Bar chart of portfolio volatility: 1 share 40%, 5 shares 24%, 10 shares 21%, 20 shares 20%, 50 shares 19%, above a dashed floor at 18%.',
            'رسم بالأعمدة لتقلب المحفظة: سهم واحد 40%، و5 أسهم 24%، و10 أسهم 21%، و20 سهمًا 20%، و50 سهمًا 19%، فوق حد أدنى متقطع عند 18%.',
          ),
          caption: L('Number of shares, equal amounts in each. Dashed: market risk, which no number of shares removes. Illustrative figures.', 'عدد الأسهم، بمبالغ متساوية في كل منها. المتقطع: مخاطرة السوق، التي لا يزيلها أي عدد من الأسهم. أرقام توضيحية.'),
        }),
        html(L(
          '<p>That is why markets pay a premium only for systematic risk. Anyone can shed firm-specific risk cheaply by holding a fund, so no one is paid for carrying it. Spreading across <strong>countries</strong> cuts risk further, since economies and currencies do not move in lockstep. The gain is smaller than it was, because markets have grown more connected and tend to fall together in crises.</p>',
          '<p>لهذا لا تدفع الأسواق علاوة إلا على المخاطرة المنتظمة. فأي أحد يستطيع التخلص من المخاطرة الخاصة بالشركة بثمن زهيد بامتلاك صندوق، فلا يُدفع لأحد مقابل حملها. والتوزيع على <strong>دول</strong> مختلفة يخفض المخاطرة أكثر، لأن الاقتصادات والعملات لا تتحرك بالخطى نفسها. والمكسب أصغر مما كان، لأن الأسواق صارت أكثر ترابطًا وتميل إلى الهبوط معًا في الأزمات.</p>',
        )),
        box('mistake', L('Common mistake', 'خطأ شائع'), L(
          'Home bias: holding almost only shares from your own country because they feel familiar. It ties your savings to the same economy as your job and your home, and gives up an easy cut in risk. Many investors around the world do it.',
          'الانحياز المحلي: امتلاك أسهم بلدك وحده تقريبًا لأنها تبدو مألوفة. هذا يربط مدخراتك بالاقتصاد نفسه الذي يرتبط به عملك ومسكنك، ويُضيّع تخفيضًا سهلًا في المخاطرة. ويقع فيه مستثمرون كثيرون حول العالم.',
        )),
        keyIdea(L(
          '<p>Diversification removes <strong>firm-specific risk</strong>, not market risk; markets reward only the risk you cannot diversify away.</p>',
          '<p>التنويع يزيل <strong>المخاطرة الخاصة بالشركة</strong>، لا مخاطرة السوق؛ والأسواق لا تكافئ إلا المخاطرة التي لا يمكن إزالتها بالتنويع.</p>',
        )),
        exercise('invpf-q004'),
        exercise('invpf-q005'),
        exercise('invpf-q006'),
        takeaways([
          L('A portfolio’s return is the weighted average of its parts’ returns.', 'عائد المحفظة متوسط مرجّح لعوائد مكوّناتها.'),
          L('Its risk is lower whenever the parts do not move in lockstep: the lower the correlation, the bigger the cut.', 'ومخاطرتها أقل كلما لم تتحرك المكوّنات بالخطى نفسها: كلما انخفض الارتباط، كبر التخفيض.'),
          L('Diversification removes firm-specific risk, not market risk.', 'التنويع يزيل المخاطرة الخاصة بالشركة، لا مخاطرة السوق.'),
          L('Holding only your own country’s shares leaves risk you could remove.', 'امتلاك أسهم بلدك وحده يترك مخاطرة كان يمكنك إزالتها.'),
        ]),
      ],
    }),

    section({
      id: 'frontier',
      lessons: ['frontier'],
      label: L('Lesson 2', 'الدرس 2'),
      nav: L('The best mix for you', 'أفضل مزيج لك'),
      title: L('Efficient portfolios, and the right one for you', 'المحافظ الكفؤة، والمحفظة المناسبة لك'),
      standfirst: L('Some mixes are simply worse. Among the rest, one risky mix plus a safe asset suits everyone.', 'بعض الأمزجة أسوأ ببساطة. ومن بين البقية، مزيج خطر واحد مع أصل آمن يناسب الجميع.'),
      blocks: [
        objectives([
          L('The efficient frontier, and why some mixes are dominated', 'الحد الكفء، ولماذا يكون بعض الأمزجة مهيمَنًا عليه'),
          L('How risk aversion and utility describe what an investor wants', 'كيف يصف النفور من المخاطرة والمنفعة ما يريده المستثمر'),
          L('The Sharpe ratio and the capital allocation line', 'نسبة شارب وخط توزيع رأس المال'),
          L('Why one best risky portfolio, mixed with safety, suits everyone', 'لماذا تناسب أفضلُ محفظة خطرة واحدة، ممزوجةً بالأمان، الجميعَ'),
        ]),
        html(L(
          '<h3>The best mixes on the menu</h3><p>Noor can mix two funds. A <strong>bond fund</strong> is expected to return <strong>4%</strong> a year with <strong>6%</strong> volatility; a <strong>stock fund</strong>, <strong>8%</strong> with <strong>18%</strong>. In her example their returns are unrelated: a correlation of 0. Cautious by nature, she assumes the safest choice is all bonds.</p>',
          '<h3>أفضل الأمزجة في القائمة</h3><p>تستطيع نور مزج صندوقين. <strong>صندوق سندات</strong> عائده المتوقع <strong>4%</strong> سنويًا بتقلب <strong>6%</strong>؛ و<strong>صندوق أسهم</strong> عائده <strong>8%</strong> بتقلب <strong>18%</strong>. وفي مثالها لا ارتباط بين عوائدهما: ارتباط 0. ولأنها حذرة بطبعها، تفترض أن الخيار الأكثر أمانًا هو السندات (<span lang="en">Bonds</span>) وحدها.</p>',
        )),
        predict(
          L('Which mix has the lowest volatility?', 'أي مزيج له أدنى تقلب؟'),
          [L('100% bonds', '100% سندات'), L('About 90% bonds, 10% stocks', 'نحو 90% سندات و10% أسهم'), L('Half and half', 'مناصفة')],
          1,
          L(
            'About 90% bonds and 10% stocks: volatility falls to about 5.7%, and the expected return rises to 4.4%. A little of an unrelated risky asset cancels part of the bonds’ swings. (Illustrative figures.)',
            'نحو 90% سندات و10% أسهم: ينخفض التقلب إلى نحو 5.7%، ويرتفع العائد المتوقع إلى 4.4%. قليل من أصل خطر غير مرتبط يلغي جزءًا من تأرجح السندات. (أرقام توضيحية.)',
          ),
        ),
        html(L(
          '<p>Plot every possible mix by its risk (across) and expected return (up), and you get a curve that bulges to the left: the <strong>minimum-variance frontier</strong>. Its lowest-risk point is the <strong>minimum-variance portfolio</strong>. Below that point the curve doubles back: those mixes, like 100% bonds, are <strong>dominated</strong>, since another mix has the same risk and more return.</p>',
          '<p>ارسم كل مزيج ممكن حسب مخاطرته (أفقيًا) وعائده المتوقع (رأسيًا)، فتحصل على منحنى ينتفخ نحو اليسار: <strong>حد التباين الأدنى</strong> (<span lang="en">Minimum-variance Frontier</span>). وأدنى نقطة مخاطرة فيه هي <strong>محفظة التباين الأدنى</strong> (<span lang="en">Minimum-variance Portfolio</span>). وتحت تلك النقطة ينثني المنحنى: تلك الأمزجة، مثل 100% سندات، <strong>مهيمَن عليها</strong>، إذ يوجد مزيج آخر بالمخاطرة نفسها وعائد أعلى.</p>',
        )),
        diagram({
          fig: L('Illustration', 'توضيح'),
          title: L('Every mix of a bond fund and a stock fund', 'كل أمزجة صندوق سندات وصندوق أسهم'),
          src: '/diagrams/pf-frontier.svg',
          alt: L(
            'Curve of expected return against volatility: 0% stocks at 6% volatility and 4% return; 10% stocks at 5.7% and 4.4%; 50% at 9.5% and 6%; 100% at 18% and 8%.',
            'منحنى العائد المتوقع مقابل التقلب: 0% أسهم عند تقلب 6% وعائد 4%؛ و10% أسهم عند 5.7% و4.4%؛ و50% عند 9.5% و6%؛ و100% عند 18% و8%.',
          ),
          caption: L('Across: volatility. Up: expected return. Labels: share in the stock fund. Blue: the efficient part. Dotted: dominated. Illustrative figures.', 'أفقيًا: التقلب. رأسيًا: العائد المتوقع. التسميات: حصة صندوق الأسهم. الأزرق: الجزء الكفء. المنقّط: مهيمَن عليه. أرقام توضيحية.'),
        }),
        html(L(
          '<p>The upper part of the curve, from the minimum-variance point up, is the <strong>efficient frontier</strong>: the best expected return for each level of risk. With many assets the idea is the same, and the curve moves further up and to the left. Which point suits you depends on how much risk you can bear, the subject of the next lesson.</p>',
          '<p>الجزء العلوي من المنحنى، من نقطة التباين الأدنى صعودًا، هو <strong>الحد الكفء</strong> (<span lang="en">Efficient Frontier</span>): أفضل عائد متوقع عند كل مستوى من المخاطرة. ومع أصول كثيرة تبقى الفكرة نفسها، ويتحرك المنحنى أبعد نحو الأعلى واليسار. أما النقطة التي تناسبك فتعتمد على مقدار المخاطرة التي تتحملها، وهو موضوع الدرس التالي.</p>',
        )),
        box('analogy', L('Analogy', 'تشبيه'), L(
          'Think of a menu where some dishes cost more and taste worse than others. No one should order those. The efficient frontier crosses the bad deals off the menu; your own taste for risk then picks among the dishes that are left.',
          'تخيّل قائمة طعام فيها أطباق أغلى وأسوأ طعمًا من غيرها. لا ينبغي لأحد أن يطلبها. الحد الكفء يشطب الصفقات السيئة من القائمة؛ ثم يختار ذوقك الخاص في المخاطرة من بين الأطباق المتبقية.',
        )),
        keyIdea(L(
          '<p>Some mixes are simply worse than others. <strong>Efficient portfolios</strong> give the highest expected return for each level of risk.</p>',
          '<p>بعض الأمزجة أسوأ من غيرها ببساطة. <strong>المحافظ الكفؤة</strong> تعطي أعلى عائد متوقع عند كل مستوى من المخاطرة.</p>',
        )),
        exercise('invpf-q007'),
        exercise('invpf-q008'),
        html(L(
          '<h3>A sure 400 or a coin flip for 1,000?</h3><p>A quiz show offers Karim a choice: a sure <strong>400</strong>, or a coin flip that pays <strong>1,000</strong> or nothing. On average the flip is worth <strong>500</strong>, more than the sure prize. Noor would take the 400 without a second thought. Karim hesitates.</p>',
          '<h3>أربعمئة مؤكدة أم رمية عملة على 1,000؟</h3><p>يعرض برنامج مسابقات على كريم خيارًا: <strong>400</strong> مؤكدة، أو رمية عملة تدفع <strong>1,000</strong> أو لا شيء. في المتوسط تساوي الرمية <strong>500</strong>، أكثر من الجائزة المؤكدة. كانت نور ستأخذ الـ400 دون تردد. أما كريم فيتردد.</p>',
        )),
        choice(L('What would you take?', 'ماذا كنت ستختار؟'), [
          [
            L('The sure 400', 'الـ400 المؤكدة'),
            L('You give up 100 of average value to avoid the chance of nothing. That is risk aversion, and most people choose it.', 'تتخلى عن 100 من القيمة المتوسطة لتتجنب احتمال لا شيء. هذا هو النفور من المخاطرة، ومعظم الناس يختارونه.'),
          ],
          [
            L('The coin flip', 'رمية العملة'),
            L('You value the chance of 1,000 enough to risk leaving with nothing: you are less risk-averse than most, at least for this amount.', 'تقدّر فرصة الـ1,000 بما يكفي لتخاطر بالخروج دون شيء: أنت أقل نفورًا من المخاطرة من معظم الناس، على الأقل لهذا المبلغ.'),
          ],
          [
            L('It depends on the amount', 'يعتمد على المبلغ'),
            L('Very human: with 400,000 against a flip for 1,000,000, almost everyone takes the sure money. The more is at stake, the more risk hurts.', 'إنساني جدًا: مع 400,000 مقابل رمية على 1,000,000، يأخذ الجميع تقريبًا المال المؤكد. كلما زاد ما على المحك، زاد ألم المخاطرة.'),
          ],
        ]),
        html(L(
          '<p>Preferring a sure amount to a gamble worth more on average is <strong>risk aversion</strong>. Economists capture it with <strong>utility</strong>, a score for how good an outcome feels to you. With <strong>mean-variance preferences</strong>, an investor scores a portfolio by its expected return minus a penalty for its risk. The size of that penalty, A, is personal.</p>',
          '<p>تفضيل مبلغ مؤكد على رهان قيمته المتوسطة أعلى هو <strong>النفور من المخاطرة</strong> (<span lang="en">Risk Aversion</span>). ويعبّر عنه الاقتصاديون بـ<strong>المنفعة</strong> (<span lang="en">Utility</span>)، وهي درجة لمدى رضاك عن نتيجة ما. ومع <strong>تفضيلات المتوسط والتباين</strong>، يقيّم المستثمر المحفظة بعائدها المتوقع مطروحًا منه عقوبة على مخاطرتها. وحجم هذه العقوبة، A، شخصي.</p>',
        )),
        formula('U = E(r) − ½ × A × σ²', L(
          'E(r) is the expected return, σ the volatility and A the risk aversion: higher means more cautious. A fund with E(r) = 8% and σ = 20% scores 0.08 − 0.5 × A × 0.04.',
          'حيث E(r) العائد المتوقع، وσ التقلب، وA درجة النفور من المخاطرة: الأعلى يعني حذرًا أكبر. صندوق فيه E(r) = 8% وσ = 20% درجته 0.08 − 0.5 × A × 0.04.',
        )),
        html(L(
          '<p>Same fund, different people. For Karim, with A = 1, it scores 6%, well above a safe deposit at 3%. For Noor, with A = 4, it scores 0%, below the deposit. Neither is wrong: risk aversion depends on temperament, job security, wealth and time horizon. Treating risk as volatility alone is a simplification, but a useful one.</p>',
          '<p>الصندوق نفسه وأشخاص مختلفون. لكريم، مع A = 1، درجته 6%، أعلى بكثير من وديعة آمنة بـ3%. ولنور، مع A = 4، درجته 0%، أقل من الوديعة. لا أحد منهما مخطئ: النفور من المخاطرة يعتمد على الطبع واستقرار العمل والثروة والأفق الزمني (<span lang="en">Time Horizon</span>). واعتبار المخاطرة تقلبًا فقط تبسيط، لكنه مفيد.</p>',
        )),
        diagram({
          fig: L('Illustration', 'توضيح'),
          title: L('One fund, scored by four investors', 'صندوق واحد بتقييم أربعة مستثمرين'),
          src: '/diagrams/pf-utility.svg',
          alt: L(
            'Bar chart of the fund’s score for risk aversion 1, 2, 4 and 6: +6%, +4%, 0% and −4%, against a dashed line at a safe 3%.',
            'رسم بالأعمدة لدرجة الصندوق حسب النفور من المخاطرة 1 و2 و4 و6: ‏+6% و+4% و0% و−4%، مقابل خط متقطع عند 3% آمنة.',
          ),
          caption: L('Risk aversion A. The fund expects 8% with 20% volatility. Dashed: a safe deposit at 3%. Illustrative figures.', 'درجة النفور من المخاطرة A. الصندوق يتوقع 8% بتقلب 20%. المتقطع: وديعة آمنة بـ3%. أرقام توضيحية.'),
        }),
        keyIdea(L(
          '<p>Risk-averse investors judge a portfolio by its expected return <strong>minus a penalty for risk</strong>; the size of that penalty is personal.</p>',
          '<p>المستثمرون النافرون من المخاطرة يحكمون على المحفظة بعائدها المتوقع <strong>مطروحًا منه عقوبة على المخاطرة</strong>؛ وحجم هذه العقوبة شخصي.</p>',
        )),
        exercise('invpf-q009'),
        exercise('invpf-q010'),
        html(L(
          '<h3>One best risky portfolio, mixed with safety</h3><p>Noor can put money in a safe deposit paying <strong>3%</strong>, and in one risky fund. <strong>Fund X</strong> is expected to return <strong>7%</strong> with <strong>10%</strong> volatility. <strong>Fund Y</strong> is expected to return <strong>9%</strong> with <strong>18%</strong> volatility. Karim says Y is obviously better: it returns more.</p>',
          '<h3>أفضل محفظة خطرة واحدة، ممزوجة بالأمان</h3><p>تستطيع نور وضع مال في وديعة آمنة تدفع <strong>3%</strong>، وفي صندوق خطر واحد. <strong>الصندوق X</strong> عائده المتوقع <strong>7%</strong> بتقلب <strong>10%</strong>. و<strong>الصندوق Y</strong> عائده المتوقع <strong>9%</strong> بتقلب <strong>18%</strong>. يقول كريم إن Y أفضل بوضوح: إنه يعطي أكثر.</p>',
        )),
        predict(
          L('Which fund pays more extra return for each unit of risk?', 'أي صندوق يدفع عائدًا إضافيًا أكثر عن كل وحدة مخاطرة؟'),
          [L('Fund X', 'الصندوق X'), L('Fund Y', 'الصندوق Y'), L('They are the same', 'متساويان')],
          0,
          L(
            'Fund X: (7% − 3%) ÷ 10% = 0.40 against (9% − 3%) ÷ 18% ≈ 0.33 for Y. X pays more for each point of risk you take. (Illustrative figures.)',
            'الصندوق X: ‏(7% − 3%) ÷ 10% = 0.40 مقابل (9% − 3%) ÷ 18% ≈ 0.33 للصندوق Y. الصندوق X يدفع أكثر عن كل نقطة مخاطرة تتحملها. (أرقام توضيحية.)',
          ),
        ),
        html(L(
          '<p>Mixing the safe asset with a risky fund traces a straight line, the <strong>capital allocation line</strong>, from 3% with no risk up to the fund itself. Put 60% in Fund X and 40% in the deposit: expected return 0.6 × 7% + 0.4 × 3% = 5.4%, volatility 0.6 × 10% = 6%. The line’s slope is the reward for each unit of risk: the <strong>Sharpe ratio</strong>.</p>',
          '<p>مزج الأصل الآمن بصندوق خطر يرسم خطًا مستقيمًا، هو <strong>خط توزيع رأس المال</strong> (<span lang="en">Capital Allocation Line</span>)، من 3% بلا مخاطرة صعودًا إلى الصندوق نفسه. ضع 60% في الصندوق X و40% في الوديعة: العائد المتوقع (<span lang="en">Expected Return</span>) 0.6 × 7% + 0.4 × 3% = 5.4%، والتقلب (<span lang="en">Volatility</span>) 0.6 × 10% = 6%. وميل الخط هو المكافأة عن كل وحدة مخاطرة: <strong>نسبة شارب</strong> (<span lang="en">Sharpe Ratio</span>).</p>',
        )),
        formula('Sharpe ratio = (E(r) − rf) ÷ σ', L(
          'rf is the safe rate. Fund X: (7% − 3%) ÷ 10% = 0.40. Fund Y: (9% − 3%) ÷ 18% ≈ 0.33.',
          'حيث rf المعدل الآمن. الصندوق X: ‏(7% − 3%) ÷ 10% = 0.40. الصندوق Y: ‏(9% − 3%) ÷ 18% ≈ 0.33.',
        )),
        html(L(
          '<p>Every investor should want the risky portfolio with the steepest line, the highest Sharpe ratio. On the efficient frontier, it is the point where a line from the safe rate just touches the curve: the <strong>optimal risky portfolio</strong>. Then each person picks how far along the line to go. This is the <strong>separation property</strong>: one best risky mix for all, a different dose of safety for each.</p>',
          '<p>ينبغي لكل مستثمر أن يريد المحفظة الخطرة ذات الخط الأشد انحدارًا، أي أعلى نسبة شارب. وعلى الحد الكفء، هي النقطة التي يلامس فيها خط من المعدل الآمن المنحنى: <strong>المحفظة الخطرة المثلى</strong> (<span lang="en">Optimal Risky Portfolio</span>). ثم يختار كل شخص إلى أي مدى يسير على الخط. هذه <strong>خاصية الفصل</strong> (<span lang="en">Separation Property</span>): مزيج خطر واحد أفضل للجميع، وجرعة أمان مختلفة لكل شخص.</p>',
        )),
        diagram({
          fig: L('Illustration', 'توضيح'),
          title: L('Two capital allocation lines from a safe 3%', 'خطّا توزيع رأس المال من 3% آمنة'),
          src: '/diagrams/pf-cal.svg',
          alt: L(
            'Two straight lines from 3% at zero risk: one through Fund X (10% volatility, 7% return, slope 0.40), a steeper one, and one through Fund Y (18%, 9%, slope 0.33).',
            'خطان مستقيمان من 3% عند مخاطرة صفر: أحدهما عبر الصندوق X (تقلب 10%، عائد 7%، ميل 0.40) وهو الأشد انحدارًا، والآخر عبر الصندوق Y (‏18%، 9%، ميل 0.33).',
          ),
          caption: L('Across: volatility. Up: expected return. Blue: Fund X with the deposit. Rust: Fund Y with the deposit. Illustrative figures.', 'أفقيًا: التقلب. رأسيًا: العائد المتوقع. الأزرق: الصندوق X مع الوديعة. الأحمر: الصندوق Y مع الوديعة. أرقام توضيحية.'),
        }),
        box('mistake', L('Common mistake', 'خطأ شائع'), L(
          'Chasing the highest return instead of the highest Sharpe ratio. Fund Y returns more, but at the same 6% risk, Fund X with the deposit is expected to return 5.4%, while Fund Y with the deposit returns only 5%. Pick the steepest line, then set your risk with the safe asset.',
          'مطاردة أعلى عائد بدل أعلى نسبة شارب. الصندوق Y يعطي أكثر، لكن عند مخاطرة 6% نفسها، يُتوقع أن يعطي الصندوق X مع الوديعة 5.4%، بينما لا يعطي الصندوق Y مع الوديعة إلا 5%. اختر الخط الأشد انحدارًا، ثم اضبط مخاطرتك بالأصل الآمن.',
        )),
        keyIdea(L(
          '<p>Pick the risky portfolio with the <strong>highest Sharpe ratio</strong>, then use the safe asset to set your own level of risk.</p>',
          '<p>اختر المحفظة الخطرة ذات <strong>أعلى نسبة شارب</strong>، ثم استخدم الأصل الآمن لضبط مستوى مخاطرتك.</p>',
        )),
        exercise('invpf-q011'),
        exercise('invpf-q012'),
        exercise('invpf-q013'),
        takeaways([
          L('Efficient portfolios give the most expected return for each level of risk.', 'المحافظ الكفؤة تعطي أعلى عائد متوقع عند كل مستوى مخاطرة.'),
          L('Utility is expected return minus a penalty for risk, and the size of that penalty is personal.', 'المنفعة هي العائد المتوقع مطروحًا منه عقوبة على المخاطرة، وحجم هذه العقوبة شخصي.'),
          L('The Sharpe ratio is the extra return paid for each unit of risk.', 'نسبة شارب هي العائد الإضافي المدفوع عن كل وحدة مخاطرة.'),
          L('Hold the risky mix with the highest Sharpe ratio; set your own risk with the safe asset.', 'امتلك المزيج الخطر ذا أعلى نسبة شارب، واضبط مخاطرتك بالأصل الآمن.'),
        ]),
      ],
    }),
  ],
  questions,
}
