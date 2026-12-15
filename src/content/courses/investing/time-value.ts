// Original course content. Every figure is an illustration, not a forecast or a recommendation.
// Markets and assets, unit 7: the maths under every price. Noor (نور) and Karim (كريم) learn to move money through
// time: present value, streams of payments, loans and the retirement sum.
import type { Module } from '../../types'
import { L, box, choice, cover, diagram, exercise, formula, html, keyIdea, mcq, myth, objectives, predict, section, sort, takeaways } from '../../helpers'

const W = 'time-value'
const P = 'invt'

const questions = [
  mcq(P, W, 1, 'present-value',
    L('At 5% a year, what is 1,050 paid one year from now worth today?', 'بمعدل 5% سنويًا، كم تساوي اليوم 1,050 تُدفع بعد سنة من الآن؟'),
    [L('1,000', '1,000'), L('1,050', '1,050'), L('1,102.50', '1,102.50')], 0,
    L('Discount it once: 1,050 ÷ 1.05 = 1,000. Put 1,000 away at 5% today and you have 1,050 in a year.', 'اخصمها مرة واحدة: 1,050 ÷ 1.05 = 1,000. ضع 1,000 اليوم بعائد 5% وستملك 1,050 بعد سنة.')),
  mcq(P, W, 2, 'present-value',
    L('Why is money today worth more than the same amount next year?', 'لماذا يساوي المال اليوم أكثر من المبلغ نفسه في العام القادم؟'),
    [L('It can earn a return in the meantime, and a later payment is less certain', 'يمكنه تحقيق عائد في هذه الأثناء، والدفعة اللاحقة أقل يقينًا'), L('Banks charge a fee for waiting', 'البنوك تفرض رسومًا على الانتظار'), L('Notes wear out over time', 'الأوراق النقدية تبلى مع الوقت')], 0,
    L('Money in hand can be invested now, prices may rise while you wait, and a promise to pay later might not be kept.', 'المال في يدك يمكن استثماره الآن، وقد ترتفع الأسعار أثناء انتظارك، والوعد بالدفع لاحقًا قد لا يُوفى.')),
  mcq(P, W, 3, 'present-value',
    L('If the discount rate goes up, the present value of a payment due in ten years…', 'إذا ارتفع معدل الخصم، فإن القيمة الحالية لدفعة مستحقة بعد عشر سنوات…'),
    [L('Falls', 'تنخفض'), L('Rises', 'ترتفع'), L('Stays the same', 'تبقى كما هي')], 0,
    L('You divide by (1 + r) ten times, so a bigger r shrinks the result. Higher rates make future money worth less today.', 'تقسم على (1 + r) عشر مرات، فكلما كبر r صغرت النتيجة. المعدلات الأعلى تجعل المال المستقبلي أقل قيمة اليوم.')),
  mcq(P, W, 4, 'present-value',
    L('1,000 grows at 10% a year for two years. How much is there at the end?', 'تنمو 1,000 بمعدل 10% سنويًا لمدة سنتين. كم يصبح المبلغ في النهاية؟'),
    [L('1,210', '1,210'), L('1,200', '1,200'), L('1,100', '1,100')], 0,
    L('1,000 × 1.1 × 1.1 = 1,210. The second year earns 10% on 1,100, not on 1,000: that extra 10 is compounding.', '1,000 × 1.1 × 1.1 = 1,210. السنة الثانية تربح 10% على 1,100 لا على 1,000: هذه العشرة الإضافية هي الفائدة المركبة.')),
  mcq(P, W, 5, 'annuity',
    L('At a 4% rate, what is 200 a year forever worth today?', 'بمعدل 4%، كم تساوي اليوم دفعة 200 كل عام إلى الأبد؟'),
    [L('5,000', '5,000'), L('Infinitely much', 'ما لا نهاية'), L('800', '800')], 0,
    L('A perpetuity is worth the payment divided by the rate: 200 ÷ 0.04 = 5,000. Far-off payments add almost nothing today.', 'الدفعة الدائمة تساوي الدفعة مقسومة على المعدل: 200 ÷ 0.04 = 5,000. والدفعات البعيدة جدًا لا تضيف شيئًا يُذكر اليوم.')),
  mcq(P, W, 6, 'annuity',
    L('Why is 500 a year for 20 years worth less today than 20 × 500 = 10,000?', 'لماذا تساوي 500 كل عام لمدة 20 سنة أقل اليوم من 20 × 500 = 10,000؟'),
    [L('Each later payment is discounted, so it counts for less today', 'كل دفعة لاحقة تُخصم، فتساوي أقل اليوم'), L('Payments are taxed at 50%', 'الدفعات تخضع لضريبة 50%'), L('Only the first payment counts', 'الدفعة الأولى وحدها هي المهمة')], 0,
    L('A payment 20 years away is worth much less than one next year. Add up the present values, not the amounts.', 'دفعة بعد 20 سنة تساوي أقل بكثير من دفعة في العام القادم. اجمع القيم الحالية، لا المبالغ.')),
  mcq(P, W, 7, 'loans',
    L('Early in a long loan, most of each payment goes to…', 'في بداية قرض طويل، يذهب معظم كل قسط إلى…'),
    [L('Interest', 'الفائدة'), L('Paying off the loan itself', 'سداد أصل القرض'), L('Fees', 'الرسوم')], 0,
    L('Interest is charged on what is still owed, and at the start almost all of the loan is still owed.', 'تُحسب الفائدة على المبلغ المتبقي، وفي البداية يكون القرض كله تقريبًا متبقيًا.')),
  mcq(P, W, 8, 'loans',
    L('Same loan and rate, 15 years instead of 25. What happens?', 'القرض نفسه والمعدل نفسه، لكن 15 سنة بدل 25. ماذا يحدث؟'),
    [L('A higher payment, but much less interest in total', 'قسط أعلى، لكن فائدة إجمالية أقل بكثير'), L('A lower payment and less interest', 'قسط أقل وفائدة أقل'), L('No change in total interest', 'لا تغيّر في الفائدة الإجمالية')], 0,
    L('Paying the loan off faster means less money is owed for less time, so less interest builds up, at the cost of bigger payments.', 'سداد القرض أسرع يعني أن مبلغًا أقل يبقى مستحقًا لوقت أقل، فتتراكم فائدة أقل، مقابل أقساط أكبر.')),
  mcq(P, W, 9, 'retirement',
    L('Two people aim for the same sum at 65. One starts saving at 35, the other at 45. The late starter must…', 'شخصان يستهدفان المبلغ نفسه عند 65. أحدهما يبدأ الادخار في 35، والآخر في 45. على المتأخر أن…'),
    [L('Save much more each year', 'يدخر أكثر بكثير كل عام'), L('Save the same each year', 'يدخر المبلغ نفسه كل عام'), L('Save a little less each year', 'يدخر أقل قليلًا كل عام')], 0,
    L('Fewer years of saving and fewer years of growth: in the lesson, 15,739 a year from 45 against 8,356 from 35.', 'سنوات ادخار أقل وسنوات نمو أقل: في الدرس، 15,739 سنويًا من سن 45 مقابل 8,356 من سن 35.')),
  mcq(P, W, 10, 'retirement',
    L('How do you find the sum needed on the day you retire?', 'كيف تجد المبلغ اللازم يوم التقاعد؟'),
    [L('Take the present value, at that date, of the yearly spending you plan', 'احسب القيمة الحالية، في ذلك اليوم، للإنفاق السنوي الذي تخطط له'), L('Multiply yearly spending by the years in retirement', 'اضرب الإنفاق السنوي في سنوات التقاعد'), L('Use your salary in the last year', 'استخدم راتبك في السنة الأخيرة')], 0,
    L('Retirement spending is an annuity. The money left invested keeps earning, so the pot needed is its present value, not the plain sum.', 'الإنفاق في التقاعد سلسلة دفعات. والمال الذي يبقى مستثمرًا يواصل الربح، فالمبلغ اللازم هو قيمتها الحالية لا مجموعها البسيط.')),
]

export const timeValue: Module = {
  id: W,
  courseId: 'investing',
  order: 7,
  cover: cover(
    L('Markets and assets · Module 7', 'الأسواق والأصول · الوحدة 7'),
    L('The time value of money', 'القيمة الزمنية للنقود'),
    L('≈ 25 min', '≈ 25 دقيقة'),
  ),
  sections: [
    section({
      id: 'present-value',
      lessons: ['present-value'],
      label: L('Lesson 1', 'الدرس 1'),
      nav: L('Present value and streams of payments', 'القيمة الحالية وسلاسل الدفعات'),
      title: L('Money has a date: present value and annuities', 'للمال تاريخ: القيمة الحالية والدفعات المتساوية'),
      standfirst: L('How to compare money paid at different times, one amount or a whole stream.', 'كيف تقارن مالًا يُدفع في أوقات مختلفة، مبلغًا واحدًا أو سلسلة كاملة.'),
      blocks: [
        objectives([
          L('Why money today is worth more than the same money later', 'لماذا يساوي المال اليوم أكثر من المبلغ نفسه لاحقًا'),
          L('How to grow money forward and discount it back', 'كيف تنمّي المال إلى الأمام وتخصمه إلى الوراء'),
          L('How to value an annuity and a perpetuity', 'كيف تقيّم سلسلة دفعات متساوية ودفعة دائمة'),
        ]),
        html(L(
          '<h3>1,000 now or 1,100 later?</h3><p>Noor sells her old car. The buyer offers two deals: <strong>1,000 now</strong>, or <strong>1,100 in two years</strong>. “An extra 100 just for waiting,” says Karim. “Easy choice.” Noor’s savings account pays 6% a year, and she is not sure the extra 100 is worth the wait.</p>',
          '<h3>1,000 الآن أم 1,100 لاحقًا؟</h3><p>تبيع نور سيارتها القديمة. يعرض المشتري صفقتين: <strong>1,000 الآن</strong>، أو <strong>1,100 بعد سنتين</strong>. يقول كريم: «100 إضافية مقابل الانتظار فقط. الخيار سهل». حساب التوفير لدى نور يدفع 6% سنويًا، وهي ليست متأكدة أن الـ100 الإضافية تستحق الانتظار.</p>',
        )),
        predict(
          L('Which deal is worth more to Noor today?', 'أي الصفقتين تساوي أكثر لنور اليوم؟'),
          [L('1,000 now', '1,000 الآن'), L('1,100 in two years', '1,100 بعد سنتين'), L('They are worth the same', 'تتساويان')],
          0,
          L(
            '1,000 now. At 6% a year it grows to 1,060 after one year and about 1,124 after two, more than the 1,100 on offer. (Illustrative figures.)',
            '1,000 الآن. بعائد 6% سنويًا تصبح 1,060 بعد سنة ونحو 1,124 بعد سنتين، أي أكثر من الـ1,100 المعروضة. (أرقام توضيحية.)',
          ),
        ),
        html(L(
          '<p>Money today is worth more than the same money later. You can put it to work and earn a return in the meantime, prices may rise while you wait, and a promise to pay later might not be kept. This is the <strong>time value of money</strong>. To compare amounts paid on different dates, first move them all to the same date.</p>',
          '<p>المال اليوم يساوي أكثر من المبلغ نفسه لاحقًا. يمكنك تشغيله وتحقيق عائد في هذه الأثناء، وقد ترتفع الأسعار أثناء انتظارك، والوعد بالدفع لاحقًا قد لا يُوفى. هذه هي <strong>القيمة الزمنية للنقود</strong> (<span lang="en">Time Value of Money</span>). ولمقارنة مبالغ تُدفع في تواريخ مختلفة، انقلها كلها أولًا إلى التاريخ نفسه.</p>',
        )),
        formula('FV = PV × (1 + r) ^ n', L(
          'FV is the future value, PV the present value (the amount today), r the yearly rate and n the number of years. Example: 1,000 × 1.06 ^ 2 ≈ 1,124.',
          'حيث FV القيمة المستقبلية، وPV القيمة الحالية (المبلغ اليوم)، وr المعدل السنوي، وn عدد السنوات. مثال: 1,000 × 1.06 ^ 2 ≈ 1,124.',
        )),
        html(L(
          '<p>Going the other way is called <strong>discounting</strong>: divide by (1 + r) once for every year of waiting. The 1,100 in two years is worth 1,100 ÷ 1.06 ^ 2 ≈ 979 today, less than 1,000. The rate r is the <strong>discount rate</strong>: what the money could earn elsewhere at similar risk.</p>',
          '<p>السير في الاتجاه المعاكس يُسمّى <strong>الخصم</strong>: اقسم على (1 + r) مرة عن كل سنة انتظار. الـ1,100 بعد سنتين تساوي اليوم 1,100 ÷ 1.06 ^ 2 ≈ 979، أي أقل من 1,000. والمعدل r هو <strong>معدل الخصم</strong> (<span lang="en">Discount Rate</span>): ما يمكن أن يربحه المال في مكان آخر بمخاطرة مماثلة.</p>',
        )),
        diagram({
          fig: L('Illustration', 'توضيح'),
          title: L('1,000 today against 1,100 in two years', '1,000 اليوم مقابل 1,100 بعد سنتين'),
          src: '/diagrams/tv-present.svg',
          alt: L(
            'Bar chart: 1,000 today grows to 1,060 after one year and 1,124 after two, above a dashed line at 1,100.',
            'رسم بالأعمدة: 1,000 اليوم تصبح 1,060 بعد سنة و1,124 بعد سنتين، فوق خط متقطع عند 1,100.',
          ),
          caption: L('Years from now, at 6% a year. Dashed: the 1,100 offered in two years. Illustrative figures.', 'السنوات من الآن، بعائد 6% سنويًا. الخط المتقطع: الـ1,100 المعروضة بعد سنتين. أرقام توضيحية.'),
        }),
        formula('PV = FV ÷ (1 + r) ^ n', L(
          'The present value of an amount FV paid in n years, at discount rate r. Example: 1,100 ÷ 1.06 ^ 2 ≈ 979.',
          'القيمة الحالية لمبلغ FV يُدفع بعد n سنة، بمعدل خصم r. مثال: 1,100 ÷ 1.06 ^ 2 ≈ 979.',
        )),
        box('keypoint', L('Every price is a present value', 'كل سعر قيمة حالية'), L(
          'A bond, a share, a flat or a whole company: what a buyer pays today is the present value of the money they expect from it later. A shakier promise is discounted at a higher rate, so it is worth less today. The next units use this one idea to price bonds and shares.',
          'سند أو سهم أو شقة أو شركة كاملة: ما يدفعه المشتري اليوم هو القيمة الحالية للمال الذي يتوقعه منها لاحقًا. والوعد الأقل ثقة يُخصم بمعدل أعلى، فيساوي أقل اليوم. وتستخدم الوحدات القادمة هذه الفكرة الواحدة لتسعير السندات والأسهم.',
        )),
        keyIdea(L(
          '<p>To compare money at different dates, move it to one date: grow it with (1 + r) ^ n, or <strong>discount</strong> it back to today.</p>',
          '<p>لمقارنة المال في تواريخ مختلفة، انقله إلى تاريخ واحد: نمِّه بـ(1 + r) ^ n، أو <strong>اخصمه</strong> إلى اليوم.</p>',
        )),
        exercise('invt-q001'),
        exercise('invt-q002'),
        exercise('invt-q003'),
        exercise('invt-q004'),
        html(L(
          '<h3>Streams of payments</h3><p>Karim wins a writing competition run by a large, reliable foundation. He must choose how to be paid: <strong>8,000 now</strong>, <strong>500 a year for 20 years</strong>, or <strong>500 a year forever</strong>, passed on to his heirs. Money elsewhere earns about 5% a year at similar risk.</p>',
          '<h3>سلاسل الدفعات</h3><p>يفوز كريم بمسابقة كتابة تنظمها مؤسسة كبيرة موثوقة. عليه أن يختار طريقة الدفع: <strong>8,000 الآن</strong>، أو <strong>500 كل عام لمدة 20 سنة</strong>، أو <strong>500 كل عام إلى الأبد</strong> تنتقل إلى ورثته. والمال في مكان آخر يربح نحو 5% سنويًا بمخاطرة مماثلة.</p>',
        )),
        choice(L('Which prize would you take?', 'أي جائزة كنت ستختار؟'), [
          [
            L('8,000 now', '8,000 الآن'),
            L('Safe and simple, but worth less than the forever prize: that one is worth 10,000 today. It does beat the 20-year stream.', 'آمنة وبسيطة، لكنها أقل من الجائزة الدائمة: تلك تساوي اليوم 10,000. لكنها تتفوق على دفعات العشرين سنة.'),
          ],
          [
            L('500 a year for 20 years', '500 كل عام لمدة 20 سنة'),
            L('It adds up to 10,000, but today it is worth only about 6,231 at 5%, because the later payments are discounted.', 'مجموعها 10,000، لكنها تساوي اليوم نحو 6,231 فقط بمعدل 5%، لأن الدفعات اللاحقة تُخصم.'),
          ],
          [
            L('500 a year forever', '500 كل عام إلى الأبد'),
            L('At 5%, it is worth 500 ÷ 0.05 = 10,000 today, the most of the three, as long as the foundation keeps paying.', 'بمعدل 5% تساوي اليوم 500 ÷ 0.05 = 10,000، وهي الأعلى بين الثلاث، ما دامت المؤسسة تواصل الدفع.'),
          ],
        ]),
        html(L(
          '<p>Equal payments at regular dates form an <strong>annuity</strong>: rent, a pension, loan repayments. One that never ends is a <strong>perpetuity</strong>. To value either, find the present value of each payment and add them up. Each one counts for less the further away it is, so even a never-ending stream has a finite value today.</p>',
          '<p>الدفعات المتساوية في مواعيد منتظمة تُسمّى <strong>سلسلة دفعات متساوية</strong> (annuity): الإيجار، والمعاش، وأقساط القرض. والسلسلة التي لا تنتهي تُسمّى <strong>الدفعة الدائمة</strong> (<span lang="en">Perpetuity</span>). ولتقييم أي منهما، احسب القيمة الحالية لكل دفعة ثم اجمعها. كل دفعة تساوي أقل كلما بعدت، لذا حتى السلسلة التي لا تنتهي لها قيمة محدودة اليوم.</p>',
        )),
        formula('Perpetuity: PV = C ÷ r', L(
          'C is the payment each year and r the discount rate. Example: 500 ÷ 0.05 = 10,000.',
          'حيث C الدفعة كل عام وr معدل الخصم. مثال: 500 ÷ 0.05 = 10,000.',
        )),
        formula('Annuity: PV = C × (1 − (1 + r) ^ −n) ÷ r', L(
          'n equal payments of C, the first one year from now. Example: 500 for 20 years at 5% ≈ 6,231.',
          'n دفعة متساوية قيمة كل منها C، أولاها بعد سنة من الآن. مثال: 500 لمدة 20 سنة بمعدل 5% ≈ 6,231.',
        )),
        html(L(
          '<p>Why are 20 payments worth so much less than “forever”? Look at what a single 500 is worth today. Paid next year, it is worth 476. Paid in 20 years, only 188. Paid in 40 years, just 71. The payments beyond year 20 are many, but each one is small today.</p>',
          '<p>لماذا تساوي 20 دفعة أقل بكثير من «إلى الأبد»؟ انظر إلى ما تساويه دفعة واحدة من 500 اليوم. إن دُفعت العام القادم، تساوي 476. وإن دُفعت بعد 20 سنة، 188 فقط. وبعد 40 سنة، 71 لا غير. الدفعات بعد السنة العشرين كثيرة، لكن كل واحدة منها صغيرة اليوم.</p>',
        )),
        diagram({
          fig: L('Illustration', 'توضيح'),
          title: L('What one payment of 500 is worth today', 'ما تساويه اليوم دفعة واحدة من 500'),
          src: '/diagrams/tv-annuity.svg',
          alt: L(
            'Bar chart: 500 paid in 1 year is worth 476 today, in 5 years 392, in 10 years 307, in 20 years 188 and in 40 years 71.',
            'رسم بالأعمدة: 500 تُدفع بعد سنة تساوي اليوم 476، وبعد 5 سنوات 392، وبعد 10 سنوات 307، وبعد 20 سنة 188، وبعد 40 سنة 71.',
          ),
          caption: L('Years until the payment, discounted at 5% a year. Dashed: the 500 itself. Illustrative figures.', 'السنوات حتى الدفعة، مخصومة بمعدل 5% سنويًا. الخط المتقطع: الـ500 نفسها. أرقام توضيحية.'),
        }),
        box('mistake', L('Common mistake', 'خطأ شائع'), L(
          'Adding up payments as if they were all paid today. 20 × 500 = 10,000 looks the same as the forever prize, but today it is worth about 6,231. Always compare present values, and check how reliable the payer is: a stream is only worth something if it keeps arriving.',
          'جمع الدفعات كأنها تُدفع كلها اليوم. 20 × 500 = 10,000 تبدو مساوية للجائزة الدائمة، لكنها تساوي اليوم نحو 6,231. قارن دائمًا القيم الحالية، وتحقق من موثوقية الجهة الدافعة: السلسلة لا تساوي شيئًا إن توقفت الدفعات.',
        )),
        keyIdea(L(
          '<p>A stream of payments is worth the <strong>sum of their present values</strong>; far-off payments count for little today.</p>',
          '<p>سلسلة الدفعات تساوي <strong>مجموع قيمها الحالية</strong>؛ والدفعات البعيدة لا تساوي إلا القليل اليوم.</p>',
        )),
        exercise('invt-q005'),
        exercise('invt-q006'),
        takeaways([
          L('To compare money at different dates, move it to one date.', 'لمقارنة المال في تواريخ مختلفة، انقله إلى تاريخ واحد.'),
          L('FV = PV × (1 + r) ^ n; PV = FV ÷ (1 + r) ^ n.', 'FV = PV × (1 + r) ^ n؛ وPV = FV ÷ (1 + r) ^ n.'),
          L('A stream of payments is worth the sum of their present values.', 'سلسلة الدفعات تساوي مجموع قيمها الحالية.'),
          L('A perpetuity is worth C ÷ r; far-off payments count for little today.', 'الدفعة الدائمة تساوي C ÷ r، والدفعات البعيدة لا تساوي إلا القليل اليوم.'),
        ]),
      ],
    }),

    section({
      id: 'loans',
      lessons: ['loans'],
      label: L('Lesson 2', 'الدرس 2'),
      nav: L('Loans and the retirement sum', 'القروض ومبلغ التقاعد'),
      title: L('Putting it to work: loans and retirement', 'التطبيق: القروض والتقاعد'),
      standfirst: L('Where loan payments go, and how much a retirement needs, with the same tools.', 'إلى أين تذهب أقساط القرض، وكم يحتاج التقاعد، بالأدوات نفسها.'),
      blocks: [
        objectives([
          L('How a loan’s payments split into interest and principal', 'كيف تنقسم أقساط القرض إلى فائدة وأصل'),
          L('Why the rate and the length drive a loan’s total cost', 'لماذا يحدد المعدل والمدة التكلفة الإجمالية للقرض'),
          L('How to work out a retirement pot, and the saving that reaches it', 'كيف تحسب مبلغ التقاعد، والادخار الذي يوصلك إليه'),
        ]),
        html(L(
          '<h3>What a loan really costs</h3><p>Noor finds a small flat. The bank will lend her <strong>200,000 at 6% a year for 25 years</strong>, repaid in equal yearly payments. (Real home loans are usually paid monthly; the idea is the same.) The bank’s leaflet shows the payment, but not the total she will hand over.</p>',
          '<h3>كم يكلّف القرض فعلًا</h3><p>تجد نور شقة صغيرة. سيقرضها البنك <strong>200,000 بفائدة 6% سنويًا لمدة 25 سنة</strong>، تُسدَّد بأقساط سنوية متساوية. (قروض السكن الحقيقية تُسدَّد عادةً شهريًا؛ والفكرة نفسها.) تعرض نشرة البنك القسط، لكنها لا تعرض المجموع الذي ستدفعه.</p>',
        )),
        predict(
          L('In total, about how much will Noor pay the bank over 25 years?', 'كم ستدفع نور للبنك تقريبًا في المجموع خلال 25 سنة؟'),
          [L('About 212,000', 'نحو 212,000'), L('About 260,000', 'نحو 260,000'), L('About 390,000', 'نحو 390,000'), L('About 500,000', 'نحو 500,000')],
          2,
          L(
            'About 391,000: 25 payments of about 15,645. Nearly half of it, about 191,000, is interest. (Illustrative figures.)',
            'نحو 391,000: خمسة وعشرون قسطًا قيمة كل منها نحو 15,645. ونحو نصفها تقريبًا، أي قرابة 191,000، فائدة. (أرقام توضيحية.)',
          ),
        ),
        html(L(
          '<p>A loan is an annuity seen from the bank’s side. The bank hands over 200,000 today; in return Noor makes 25 equal payments whose present value, at 6%, is exactly 200,000. Turn the annuity formula around and you get the payment.</p>',
          '<p>القرض سلسلة دفعات متساوية (<span lang="en">Annuity</span>) من وجهة نظر البنك. يدفع البنك 200,000 اليوم؛ وفي المقابل تسدد نور 25 قسطًا متساويًا قيمتها الحالية، بمعدل 6%، تساوي 200,000 بالضبط. اقلب معادلة السلسلة فتحصل على القسط.</p>',
        )),
        formula('Payment = loan × r ÷ (1 − (1 + r) ^ −n)', L(
          'r is the rate per period and n the number of payments. Example: 200,000 × 0.06 ÷ (1 − 1.06 ^ −25) ≈ 15,645 a year.',
          'حيث r المعدل لكل فترة وn عدد الأقساط. مثال: 200,000 × 0.06 ÷ (1 − 1.06 ^ −25) ≈ 15,645 سنويًا.',
        )),
        html(L(
          '<p>Each payment has two parts: <strong>interest</strong> on what is still owed, and the rest, which pays down the loan itself, the <strong>principal</strong>. At first the balance is large, so most of the payment is interest. By the last years almost all of it pays off the loan. This schedule is called <strong>amortisation</strong>.</p>',
          '<p>لكل قسط جزآن: <strong>فائدة</strong> على المبلغ المتبقي، والباقي يسدد القرض نفسه، أي <strong>أصل القرض</strong> (<span lang="en">Principal</span>). في البداية يكون الرصيد كبيرًا، فيذهب معظم القسط إلى الفائدة. وفي السنوات الأخيرة يذهب كله تقريبًا إلى سداد القرض. ويُسمّى هذا الجدول <strong>إطفاء القرض</strong> (<span lang="en">Amortisation</span>).</p>',
        )),
        diagram({
          fig: L('Illustration', 'توضيح'),
          title: L('Where each payment of 15,645 goes', 'أين يذهب كل قسط قيمته 15,645'),
          src: '/diagrams/tv-loan.svg',
          alt: L(
            'Stacked bars: in year 1 the payment is 12,000 interest and 3,645 principal; year 10, 9,487 and 6,159; year 20, 4,616 and 11,029; year 25, 886 and 14,760.',
            'أعمدة مكدسة: في السنة 1 القسط 12,000 فائدة و3,645 أصل قرض؛ السنة 10: 9,487 و6,159؛ السنة 20: 4,616 و11,029؛ السنة 25: 886 و14,760.',
          ),
          caption: L('Year of the loan. Light: interest. Dark: loan paid off. 200,000 at 6% over 25 years; illustrative figures.', 'سنة القرض. الفاتح: الفائدة. الداكن: ما يُسدَّد من أصل القرض. 200,000 بفائدة 6% على 25 سنة؛ أرقام توضيحية.'),
        }),
        box('example', L('Example', 'مثال'), L(
          'The same 200,000 at 6% over 15 years costs about 20,593 a year instead of 15,645, but total interest falls from about 191,000 to about 109,000. Paying a loan off sooner, or paying extra early on, cuts interest the most. (Illustrative figures.)',
          'الـ200,000 نفسها بفائدة 6% على 15 سنة تكلّف نحو 20,593 سنويًا بدل 15,645، لكن الفائدة الإجمالية تنخفض من نحو 191,000 إلى نحو 109,000. سداد القرض أبكر، أو دفع مبالغ إضافية في بدايته، يخفض الفائدة أكثر من أي شيء. (أرقام توضيحية.)',
        )),
        keyIdea(L(
          '<p>A loan’s payments are an annuity worth the amount borrowed; early payments are <strong>mostly interest</strong>, so time and rate drive the total cost.</p>',
          '<p>أقساط القرض سلسلة دفعات تساوي المبلغ المقترض؛ والأقساط الأولى <strong>فائدة في معظمها</strong>، لذا تحدد المدة والمعدل التكلفة الإجمالية.</p>',
        )),
        exercise('invt-q007'),
        exercise('invt-q008'),
        html(L(
          '<h3>How much is enough, and how much a year?</h3><p>Karim is 35. He hopes to stop work at 65 and spend <strong>30,000 a year for 25 years</strong> from his savings, in today’s money. He assumes his investments earn <strong>4% a year after inflation</strong>. “Easy,” he says. “30,000 times 25 is 750,000. That is my target.”</p>',
          '<h3>كم يكفي، وكم كل عام؟</h3><p>كريم عمره 35 سنة. يأمل أن يتوقف عن العمل في 65 وأن ينفق <strong>30,000 كل عام لمدة 25 سنة</strong> من مدخراته، بقيمة مال اليوم. ويفترض أن استثماراته تربح <strong>4% سنويًا بعد التضخم</strong> (<span lang="en">Inflation</span>). يقول: «سهلة. 30,000 ضرب 25 تساوي 750,000. هذا هدفي».</p>',
        )),
        myth(
          L('To spend 30,000 a year for 25 years, Karim needs 750,000 on the day he retires.', 'لينفق 30,000 كل عام لمدة 25 سنة، يحتاج كريم إلى 750,000 يوم تقاعده.'),
          false,
          L(
            'He needs about 469,000. The money not yet spent stays invested and keeps earning 4%, so the pot is the present value of his spending, not the plain sum. (Illustrative figures.)',
            'يحتاج إلى نحو 469,000. المال الذي لم يُنفق بعد يبقى مستثمرًا ويواصل ربح 4%، فالمبلغ اللازم هو القيمة الحالية لإنفاقه، لا مجموعه البسيط. (أرقام توضيحية.)',
          ),
        ),
        html(L(
          '<p>A retirement plan is two annuities back to back. <strong>Step one:</strong> the pot needed at 65 is the present value, on that day, of 25 payments of 30,000. At 4% that is about 468,662. <strong>Step two:</strong> find the yearly saving that grows into that pot by 65.</p>',
          '<p>خطة التقاعد سلسلتا دفعات متتاليتان. <strong>الخطوة الأولى:</strong> المبلغ اللازم عند 65 هو القيمة الحالية، في ذلك اليوم، لخمس وعشرين دفعة من 30,000. وبمعدل 4% يساوي نحو 468,662. <strong>الخطوة الثانية:</strong> أوجد الادخار السنوي الذي ينمو إلى هذا المبلغ عند 65.</p>',
        )),
        formula('Saving a year = target × r ÷ ((1 + r) ^ n − 1)', L(
          'n is the number of years of saving. Example: 468,662 × 0.04 ÷ (1.04 ^ 30 − 1) ≈ 8,356 a year from 35 to 65.',
          'حيث n عدد سنوات الادخار. مثال: 468,662 × 0.04 ÷ (1.04 ^ 30 − 1) ≈ 8,356 سنويًا من 35 إلى 65.',
        )),
        html(L(
          '<p>Now try starting later. The target stays 468,662, but each lost decade leaves fewer years to save and, worse, fewer years for the money to grow. Starting at 45 nearly doubles the yearly saving; starting at 55 multiplies it almost five times.</p>',
          '<p>جرّب الآن البدء متأخرًا. يبقى الهدف 468,662، لكن كل عقد ضائع يترك سنوات أقل للادخار، والأسوأ: سنوات أقل لينمو المال. البدء في 45 يضاعف الادخار السنوي تقريبًا؛ والبدء في 55 يضربه في نحو خمسة أضعاف.</p>',
        )),
        diagram({
          fig: L('Illustration', 'توضيح'),
          title: L('Yearly saving needed to reach 468,662 at 65', 'الادخار السنوي اللازم لبلوغ 468,662 عند 65'),
          src: '/diagrams/tv-retire.svg',
          alt: L(
            'Bar chart: starting at 35 takes 8,356 a year; starting at 45, 15,739; starting at 55, 39,035.',
            'رسم بالأعمدة: البدء في 35 يتطلب 8,356 سنويًا؛ والبدء في 45 يتطلب 15,739؛ والبدء في 55 يتطلب 39,035.',
          ),
          caption: L('Age when saving starts, at 4% a year after inflation. Illustrative figures.', 'العمر عند بدء الادخار، بعائد 4% سنويًا بعد التضخم. أرقام توضيحية.'),
        }),
        sort(
          L('Which way does each change move Karim’s yearly saving?', 'في أي اتجاه يحرّك كل تغيير ادخار كريم السنوي؟'),
          [L('Saving goes up', 'الادخار يرتفع'), L('Saving goes down', 'الادخار ينخفض')],
          [
            [L('He starts ten years later', 'يبدأ بعد عشر سنوات'), 0],
            [L('His returns are 5% instead of 4%', 'عائده 5% بدل 4%'), 1],
            [L('He plans to spend 35,000 a year', 'يخطط لإنفاق 35,000 سنويًا'), 0],
            [L('He retires at 67 instead of 65', 'يتقاعد في 67 بدل 65'), 1],
          ],
          L(
            'Anything that raises the target or shortens the saving years raises the yearly saving. Higher returns and a later retirement lower it, though returns are never certain.',
            'كل ما يرفع الهدف أو يقصّر سنوات الادخار يرفع الادخار السنوي. والعوائد الأعلى والتقاعد الأبعد يخفضانه، وإن كانت العوائد غير مضمونة أبدًا.',
          ),
        ),
        keyIdea(L(
          '<p>Retirement maths is two annuities: the pot is the <strong>present value of your spending</strong>, and the saving is what grows into that pot. Time does most of the work.</p>',
          '<p>حساب التقاعد سلسلتا دفعات: المبلغ هو <strong>القيمة الحالية لإنفاقك</strong>، والادخار هو ما ينمو إلى ذلك المبلغ. والوقت يقوم بمعظم العمل.</p>',
        )),
        exercise('invt-q009'),
        exercise('invt-q010'),
        takeaways([
          L('A loan’s payments are an annuity worth the amount borrowed.', 'أقساط القرض سلسلة دفعات تساوي المبلغ المقترض.'),
          L('Early payments are mostly interest; shorter loans cost less in total.', 'الأقساط الأولى فائدة في معظمها، والقروض الأقصر أقل تكلفة إجمالًا.'),
          L('The retirement pot is the present value of the spending it must cover.', 'مبلغ التقاعد هو القيمة الحالية للإنفاق الذي عليه أن يغطيه.'),
          L('The saving is what grows into that pot, and starting early does most of the work.', 'والادخار هو ما ينمو إلى ذلك المبلغ، والبدء المبكر يقوم بمعظم العمل.'),
        ]),
      ],
    }),
  ],
  questions,
}
