import type { Course } from '../../courses'
import { L } from '../../helpers'

// Outline only (listed in src/content/outlines.ts, not in the app yet): follows the Coursera course “Investments I:
// Fundamentals of Performance Evaluation” (University of Illinois), part of the Financial Management specialization,
// one unit per week of it. Write its modules with the add-module skill.
// Overlaps with Investing Fundamentals, whose Portfolio science and Judging and valuing units already cover much of it.
export const investmentsPerformance: Course = {
  id: 'investments-performance',
  category: 'business',
  audiences: ['professionals'],
  format: 'reading',
  title: L('Investments I: Fundamentals of Performance Evaluation', 'الاستثمار (1): أساسيات تقييم الأداء'),
  description: L(
    'How professionals measure an investment: risk and return, efficient portfolios, the CAPM and its tests, factor models, market efficiency and valuing a firm.',
    'كيف يقيس المختصون الاستثمار: المخاطرة والعائد، والمحافظ الكفؤة، ونموذج تسعير الأصول الرأسمالية واختباراته، ونماذج العوامل، وكفاءة السوق، وتقييم الشركة.',
  ),
  audience: L(
    'Investors and finance students who want the tools behind judging a portfolio or a fund.',
    'للمستثمرين وطلاب المالية الذين يريدون الأدوات التي يُحكم بها على محفظة أو صندوق.',
  ),
  notice: L(
    'Educational only, not financial advice. Follows the outline of “Investments I: Fundamentals of Performance Evaluation” (University of Illinois, on Coursera), written anew; not affiliated.',
    'لأغراض تعليمية فقط، وليس نصيحة مالية. يتبع مخطط مقرر «الاستثمار (1): أساسيات تقييم الأداء» (جامعة إلينوي، على منصة كورسيرا)، بصياغة جديدة، ودون أي ارتباط بهم.',
  ),
  groups: [
    {
      label: L('Risk, return and portfolios', 'المخاطرة والعائد والمحافظ'),
      items: [{ id: 'portfolios', title: L('Measuring returns and forming efficient portfolios', 'قياس العوائد وتكوين محافظ كفؤة') }],
    },
    {
      label: L('The CAPM', 'نموذج تسعير الأصول الرأسمالية'),
      items: [{ id: 'capm', title: L('Why the CAPM holds, and measuring beta and alpha', 'لماذا يصح النموذج، وقياس بيتا وألفا') }],
    },
    {
      label: L('Factors and efficiency', 'العوامل وكفاءة السوق'),
      items: [{ id: 'factors', title: L('Testing the CAPM, multifactor models and market efficiency', 'اختبار النموذج، والنماذج متعددة العوامل، وكفاءة السوق') }],
    },
    {
      label: L('Valuing a firm', 'تقييم الشركة'),
      items: [{ id: 'valuation', title: L('Perpetuities, multiples and discounted cash flow', 'الدفعات الدائمة والمضاعفات والتدفقات النقدية المخصومة') }],
    },
  ],
  loaders: {},
}
