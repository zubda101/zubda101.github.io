import type { Course } from '../../courses'
import { L } from '../../helpers'

// Outline only (listed in src/content/outlines.ts, not in the app yet): follows the Coursera course “Financial Analysis
// of Organizations” (University of Illinois), part of the Financial Analysis - Skills for Success specialization, one
// unit per week of it. Write its modules with the add-module skill.
export const financialAnalysisOrganizations: Course = {
  id: 'financial-analysis-organizations',
  category: 'careers',
  audiences: ['job-seekers', 'professionals'],
  format: 'reading',
  title: L('Financial Analysis of Organizations', 'التحليل المالي للمنظمات'),
  description: L(
    'Read a company’s position and performance from its statements, compare it with ratios, and forecast its statements and financing needs.',
    'اقرأ مركز الشركة وأداءها من قوائمها، وقارنها بالنسب المالية، وتنبأ بقوائمها واحتياجاتها التمويلية.',
  ),
  audience: L(
    'Analysts, job seekers and managers who need to judge a company from its numbers.',
    'للمحللين والباحثين عن عمل والمديرين الذين يحتاجون إلى الحكم على الشركة من أرقامها.',
  ),
  notice: L(
    'Educational only, not financial advice. Follows the outline of “Financial Analysis of Organizations” (University of Illinois, on Coursera), written anew; not affiliated.',
    'لأغراض تعليمية فقط، وليس نصيحة مالية. يتبع مخطط مقرر «التحليل المالي للمنظمات» (جامعة إلينوي، على منصة كورسيرا)، بصياغة جديدة، ودون أي ارتباط بهم.',
  ),
  groups: [
    {
      label: L('Financial position', 'المركز المالي'),
      items: [{ id: 'position', title: L('A closer look at the balance sheet', 'نظرة أعمق على الميزانية العمومية') }],
    },
    {
      label: L('Performance', 'الأداء'),
      items: [{ id: 'performance', title: L('The income statement and the cash flow statement', 'قائمة الدخل وقائمة التدفقات النقدية') }],
    },
    {
      label: L('Financial ratios', 'النسب المالية'),
      items: [{ id: 'ratios', title: L('Liquidity, solvency, profitability and valuation ratios', 'نسب السيولة والملاءة والربحية والتقييم') }],
    },
    {
      label: L('Forecasting', 'التنبؤ'),
      items: [{ id: 'forecasting', title: L('Forecasting statements and external financing needs', 'التنبؤ بالقوائم والاحتياجات التمويلية الخارجية') }],
    },
  ],
  loaders: {},
}
