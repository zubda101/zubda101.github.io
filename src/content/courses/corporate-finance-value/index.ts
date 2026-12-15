import type { Course } from '../../courses'
import { L } from '../../helpers'

// Outline only (listed in src/content/outlines.ts, not in the app yet): follows the Coursera course “Corporate Finance
// I: Measuring and Promoting Value Creation” (University of Illinois), part of the Financial Management specialization,
// one unit per week of it. Write its modules with the add-module skill.
// Overlaps with the older Financial Management & Feasibility Study outline (financial-management).
export const corporateFinanceValue: Course = {
  id: 'corporate-finance-value',
  category: 'business',
  audiences: ['professionals', 'entrepreneurs'],
  format: 'reading',
  title: L('Corporate Finance I: Measuring and Promoting Value Creation', 'تمويل الشركات (1): قياس خلق القيمة وتعزيزه'),
  description: L(
    'How a firm creates value for its owners: the goal and language of corporate finance, financial planning, investment decisions with NPV and IRR, and mergers, risk and performance.',
    'كيف تخلق الشركة قيمة لملّاكها: هدف تمويل الشركات ولغته، والتخطيط المالي، وقرارات الاستثمار بصافي القيمة الحالية ومعدل العائد الداخلي، والاندماج والمخاطرة وتقييم الأداء.',
  ),
  audience: L(
    'Managers and founders who weigh projects, plan budgets or report to investors.',
    'للمديرين وروّاد الأعمال الذين يوازنون بين المشروعات أو يخططون الموازنات أو يرفعون التقارير إلى المستثمرين.',
  ),
  notice: L(
    'Educational only, not financial advice. Follows the outline of “Corporate Finance I: Measuring and Promoting Value Creation” (University of Illinois, on Coursera), written anew; not affiliated.',
    'لأغراض تعليمية فقط، وليس نصيحة مالية. يتبع مخطط مقرر «تمويل الشركات (1): قياس خلق القيمة وتعزيزه» (جامعة إلينوي، على منصة كورسيرا)، بصياغة جديدة، ودون أي ارتباط بهم.',
  ),
  groups: [
    {
      label: L('The goal of the firm', 'هدف الشركة'),
      items: [{ id: 'objective', title: L('Shareholder value, agency problems and financial ratios', 'قيمة المساهمين ومشكلة الوكالة والنسب المالية') }],
    },
    {
      label: L('Financial planning', 'التخطيط المالي'),
      items: [{ id: 'planning', title: L('Forecasting statements, working capital and short-term financing', 'التنبؤ بالقوائم ورأس المال العامل والتمويل قصير الأجل') }],
    },
    {
      label: L('Investment decisions', 'قرارات الاستثمار'),
      items: [{ id: 'investment', title: L('NPV, IRR, free cash flow and real options', 'صافي القيمة الحالية ومعدل العائد الداخلي والتدفق النقدي الحر والخيارات الحقيقية') }],
    },
    {
      label: L('Mergers, risk and performance', 'الاندماج والمخاطرة والأداء'),
      items: [{ id: 'mergers', title: L('Valuing acquisitions, the cost of capital and economic value added', 'تقييم الاستحواذات وتكلفة رأس المال والقيمة الاقتصادية المضافة') }],
    },
  ],
  loaders: {},
}
