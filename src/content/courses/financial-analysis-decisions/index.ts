import type { Course } from '../../courses'
import { L } from '../../helpers'

// Outline only (listed in src/content/outlines.ts, not in the app yet): follows the Coursera course “Financial Analysis
// of Scenarios and Decisions” (University of Illinois), part of the Financial Analysis - Skills for Success
// specialization, one unit per week of it. Write its modules with the add-module skill.
// Overlaps with the two Managerial Accounting outlines and the older Accounting and Cost Analysis outline
// (cost-accounting).
export const financialAnalysisDecisions: Course = {
  id: 'financial-analysis-decisions',
  category: 'careers',
  audiences: ['job-seekers', 'professionals'],
  format: 'reading',
  title: L('Financial Analysis of Scenarios and Decisions', 'التحليل المالي للسيناريوهات والقرارات'),
  description: L(
    'Use the numbers inside a company to decide: cost behaviour and break-even, budgets, variances, and measuring how a unit performs.',
    'استخدم الأرقام داخل الشركة لتقرر: سلوك التكاليف ونقطة التعادل، والموازنات، والانحرافات، وقياس أداء الوحدات.',
  ),
  audience: L(
    'Analysts and managers who plan budgets or explain why results differ from the plan.',
    'للمحللين والمديرين الذين يعدّون الموازنات أو يفسّرون اختلاف النتائج عن الخطة.',
  ),
  notice: L(
    'Educational only. Follows the outline of “Financial Analysis of Scenarios and Decisions” (University of Illinois, on Coursera), written anew; not affiliated.',
    'لأغراض تعليمية فقط. يتبع مخطط مقرر «التحليل المالي للسيناريوهات والقرارات» (جامعة إلينوي، على منصة كورسيرا)، بصياغة جديدة، ودون أي ارتباط بهم.',
  ),
  groups: [
    {
      label: L('The inside view', 'النظرة الداخلية'),
      items: [{ id: 'internal', title: L('Cost concepts, cost-volume-profit and relevant costs', 'مفاهيم التكاليف وتحليل التكلفة والحجم والربح والتكاليف الملائمة') }],
    },
    {
      label: L('Planning and budgeting', 'التخطيط والموازنات'),
      items: [{ id: 'budgeting', title: L('The master budget and the cash budget', 'الموازنة الشاملة والموازنة النقدية') }],
    },
    {
      label: L('Variance analysis', 'تحليل الانحرافات'),
      items: [{ id: 'variances', title: L('Standard costs and material, labour and overhead variances', 'التكاليف المعيارية وانحرافات المواد والعمل والتكاليف غير المباشرة') }],
    },
    {
      label: L('Performance measurement', 'قياس الأداء'),
      items: [{ id: 'performance', title: L('Return on investment, residual income and non-financial measures', 'العائد على الاستثمار والدخل المتبقي والمقاييس غير المالية') }],
    },
  ],
  loaders: {},
}
