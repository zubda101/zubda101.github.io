import type { Course } from '../../courses'
import { L } from '../../helpers'

// Outline only (listed in src/content/outlines.ts, not in the app yet): follows the Coursera course “Managerial
// Accounting: Cost Behaviors, Systems, and Analysis” (University of Illinois), part of the Value Chain Management
// specialization, one unit per week of it. Write its modules with the add-module skill.
// Overlaps with the older Accounting and Cost Analysis outline (cost-accounting).
export const managerialAccounting: Course = {
  id: 'managerial-accounting',
  category: 'business',
  audiences: ['professionals', 'entrepreneurs'],
  format: 'reading',
  title: L(
    'Managerial Accounting: Cost Behaviors, Systems, and Analysis',
    'المحاسبة الإدارية: سلوك التكاليف وأنظمتها وتحليلها',
  ),
  description: L(
    'Know what things cost inside a business: the cost framework, costing systems and overhead, activity-based costing, and cost-volume-profit analysis.',
    'اعرف تكلفة الأشياء داخل المنشأة: إطار التكاليف، وأنظمة التكاليف والتكاليف غير المباشرة، والتكاليف على أساس الأنشطة، وتحليل التكلفة والحجم والربح.',
  ),
  audience: L(
    'Managers and founders who price products or need to know what each one really costs.',
    'للمديرين وروّاد الأعمال الذين يسعّرون المنتجات أو يحتاجون إلى معرفة تكلفتها الحقيقية.',
  ),
  notice: L(
    'Educational only. Follows the outline of “Managerial Accounting: Cost Behaviors, Systems, and Analysis” (University of Illinois, on Coursera), written anew; not affiliated.',
    'لأغراض تعليمية فقط. يتبع مخطط مقرر «المحاسبة الإدارية: سلوك التكاليف وأنظمتها وتحليلها» (جامعة إلينوي، على منصة كورسيرا)، بصياغة جديدة، ودون أي ارتباط بهم.',
  ),
  groups: [
    {
      label: L('Managerial accounting', 'المحاسبة الإدارية'),
      items: [{ id: 'intro', title: L('How it differs from financial accounting, and the cost framework', 'كيف تختلف عن المحاسبة المالية، وإطار التكاليف') }],
    },
    {
      label: L('Costing systems', 'أنظمة التكاليف'),
      items: [{ id: 'costing', title: L('How costing systems are built and how overhead is spread', 'كيف تُبنى أنظمة التكاليف وكيف توزَّع التكاليف غير المباشرة') }],
    },
    {
      label: L('Activity-based costing', 'التكاليف على أساس الأنشطة'),
      items: [{ id: 'abc', title: L('How it works, its pros and cons, and a worked example', 'آلية عملها ومزاياها وعيوبها ومثال محلول') }],
    },
    {
      label: L('Cost-volume-profit', 'التكلفة والحجم والربح'),
      items: [{ id: 'cvp', title: L('Break-even and what-if analysis', 'نقطة التعادل وتحليل «ماذا لو»') }],
    },
  ],
  loaders: {},
}
