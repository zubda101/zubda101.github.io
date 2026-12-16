import type { Course } from '../../courses'
import { L } from '../../helpers'

// Outline only (listed in src/content/outlines.ts, not in the app yet): follows the Coursera course “Managerial
// Accounting: Tools for Facilitating and Guiding Business Decisions” (University of Illinois), part of the Value Chain
// Management specialization, one unit per week of it. Write its modules with the add-module skill.
// Overlaps with the older Accounting and Cost Analysis outline (cost-accounting).
export const managerialAccountingDecisions: Course = {
  id: 'managerial-accounting-decisions',
  category: 'business',
  audiences: ['professionals', 'entrepreneurs'],
  format: 'reading',
  title: L(
    'Managerial Accounting: Tools for Facilitating and Guiding Business Decisions',
    'المحاسبة الإدارية: أدوات لتيسير قرارات الأعمال وتوجيهها',
  ),
  description: L(
    'Use accounting to decide and to steer: relevant costs for make-or-buy choices, standard costs and variances, performance measures, and budgets including capital budgeting.',
    'استخدم المحاسبة لتقرر وتوجّه: التكاليف الملائمة لقرارات التصنيع أو الشراء، والتكاليف المعيارية والانحرافات، ومقاييس الأداء، والموازنات ومنها الموازنة الرأسمالية.',
  ),
  audience: L(
    'Managers who make product, pricing or investment decisions and set budgets.',
    'للمديرين الذين يتخذون قرارات المنتجات والتسعير والاستثمار ويعدّون الموازنات.',
  ),
  notice: L(
    'Educational only. Follows the outline of “Managerial Accounting: Tools for Facilitating and Guiding Business Decisions” (University of Illinois, on Coursera), written anew; not affiliated.',
    'لأغراض تعليمية فقط. يتبع مخطط مقرر «المحاسبة الإدارية: أدوات لتيسير قرارات الأعمال وتوجيهها» (جامعة إلينوي، على منصة كورسيرا)، بصياغة جديدة، ودون أي ارتباط بهم.',
  ),
  groups: [
    {
      label: L('Relevant information', 'المعلومات الملائمة'),
      items: [{ id: 'relevant', title: L('Sunk and opportunity costs, and make-or-buy decisions', 'التكاليف الغارقة وتكلفة الفرصة البديلة وقرارات التصنيع أو الشراء') }],
    },
    {
      label: L('Standards and variances', 'المعايير والانحرافات'),
      items: [{ id: 'variances', title: L('Comparing actual with expected performance', 'مقارنة الأداء الفعلي بالمتوقع') }],
    },
    {
      label: L('Performance measurement', 'قياس الأداء'),
      items: [{ id: 'performance', title: L('Decentralisation, and financial and non-financial measures', 'اللامركزية، والمقاييس المالية وغير المالية') }],
    },
    {
      label: L('Budgeting', 'الموازنات'),
      items: [{ id: 'budgeting', title: L('The master budget, the cash budget and capital budgeting', 'الموازنة الشاملة والموازنة النقدية والموازنة الرأسمالية') }],
    },
  ],
  loaders: {},
}
