import type { Course } from '../../courses'
import { L } from '../../helpers'

// Outline only (listed in src/content/outlines.ts, not in the app yet): follows the Coursera course “Operations
// Management: Organization and Analysis” (University of Illinois), part of the Value Chain Management specialization,
// one unit per week of it. Write its modules with the add-module skill.
// Overlaps with the older Operations and Supply Chain Management outline (operations).
export const operationsAnalysis: Course = {
  id: 'operations-analysis',
  category: 'business',
  audiences: ['professionals', 'job-seekers'],
  format: 'reading',
  title: L('Operations Management: Organization and Analysis', 'إدارة العمليات: التنظيم والتحليل'),
  description: L(
    'How work flows through a business: operations strategy, process types and metrics, and managing inventory when demand is known and when it is not.',
    'كيف يتدفق العمل داخل المنشأة: استراتيجية العمليات، وأنواع العمليات ومقاييسها، وإدارة المخزون حين يكون الطلب معروفًا وحين لا يكون.',
  ),
  audience: L(
    'Professionals in operations, logistics or procurement, and job seekers heading into those roles.',
    'للعاملين في العمليات والخدمات اللوجستية والمشتريات، وللباحثين عن عمل في هذه المجالات.',
  ),
  notice: L(
    'Educational only. Follows the outline of “Operations Management: Organization and Analysis” (University of Illinois, on Coursera), written anew; not affiliated.',
    'لأغراض تعليمية فقط. يتبع مخطط مقرر «إدارة العمليات: التنظيم والتحليل» (جامعة إلينوي، على منصة كورسيرا)، بصياغة جديدة، ودون أي ارتباط بهم.',
  ),
  groups: [
    {
      label: L('Operations strategy', 'استراتيجية العمليات'),
      items: [{ id: 'strategy', title: L('What operations management is, and fitting it to the strategy', 'ما إدارة العمليات، وكيف تتوافق مع الاستراتيجية') }],
    },
    {
      label: L('Process analysis', 'تحليل العمليات'),
      items: [{ id: 'processes', title: L('Process types, Little’s Law and capacity use', 'أنواع العمليات وقانون ليتل واستغلال الطاقة') }],
    },
    {
      label: L('Inventory basics', 'أساسيات المخزون'),
      items: [{ id: 'inventory', title: L('Inventory costs, order quantity and reorder point', 'تكاليف المخزون وكمية الطلب ونقطة إعادة الطلب') }],
    },
    {
      label: L('Inventory under uncertainty', 'المخزون في ظل عدم اليقين'),
      items: [{ id: 'uncertainty', title: L('The newsvendor model and review policies', 'نموذج بائع الصحف وسياسات المراجعة') }],
    },
  ],
  loaders: {},
}
