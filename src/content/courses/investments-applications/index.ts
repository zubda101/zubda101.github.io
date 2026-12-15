import type { Course } from '../../courses'
import { L } from '../../helpers'

// Outline only (listed in src/content/outlines.ts, not in the app yet): follows the Coursera course “Investments II:
// Lessons and Applications for Investors” (University of Illinois), part of the Financial Management specialization,
// one unit per week of it. Write its modules with the add-module skill.
// Overlaps with Investing Fundamentals, which touches retirement accounts, investor behaviour and fund performance.
export const investmentsApplications: Course = {
  id: 'investments-applications',
  category: 'business',
  audiences: ['professionals'],
  format: 'reading',
  title: L('Investments II: Lessons and Applications for Investors', 'الاستثمار (2): دروس وتطبيقات للمستثمرين'),
  description: L(
    'What the research says about real investors: where returns come from, retirement plan choices, the biases that cost individuals money, and whether funds earn their fees.',
    'ما يقوله البحث عن المستثمرين الحقيقيين: من أين تأتي العوائد، وخيارات خطط التقاعد، والتحيزات التي تكلّف الأفراد مالهم، وهل تستحق الصناديق رسومها.',
  ),
  audience: L(
    'Anyone saving for retirement or choosing funds who wants evidence rather than tips.',
    'لكل من يدّخر للتقاعد أو يختار صناديق ويريد أدلة لا نصائح عابرة.',
  ),
  notice: L(
    'Educational only, not financial advice. Follows the outline of “Investments II: Lessons and Applications for Investors” (University of Illinois, on Coursera), written anew; not affiliated.',
    'لأغراض تعليمية فقط، وليس نصيحة مالية. يتبع مخطط مقرر «الاستثمار (2): دروس وتطبيقات للمستثمرين» (جامعة إلينوي، على منصة كورسيرا)، بصياغة جديدة، ودون أي ارتباط بهم.',
  ),
  groups: [
    {
      label: L('Where returns come from', 'من أين تأتي العوائد'),
      items: [{ id: 'returns', title: L('Dividends, capital gains and taxes', 'توزيعات الأرباح والأرباح الرأسمالية والضرائب') }],
    },
    {
      label: L('Retirement plans', 'خطط التقاعد'),
      items: [{ id: 'pensions', title: L('How people invest in workplace retirement plans', 'كيف يستثمر الناس في خطط التقاعد لدى أصحاب العمل') }],
    },
    {
      label: L('Individual investors', 'المستثمرون الأفراد'),
      items: [{ id: 'individuals', title: L('Overconfidence, loss aversion and other costly habits', 'الثقة المفرطة وكره الخسارة وعادات أخرى مكلفة') }],
    },
    {
      label: L('Funds and alpha', 'الصناديق وألفا'),
      items: [{ id: 'funds', title: L('Do mutual funds beat the market after fees?', 'هل تتفوق صناديق الاستثمار على السوق بعد الرسوم؟') }],
    },
  ],
  loaders: {},
}
