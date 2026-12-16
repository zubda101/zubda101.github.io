import type { Course } from '../../courses'
import { L } from '../../helpers'

// Outline only (listed in src/content/outlines.ts, not in the app yet): follows the Coursera course “Designing the
// Organization” (University of Illinois), part of the Strategic Leadership and Management and Business Value and
// Project Management specializations, one unit per week of it. Write its modules with the add-module skill.
// Overlaps with the older Fundamentals of Management outline (management).
export const designingOrganization: Course = {
  id: 'designing-organization',
  category: 'management',
  audiences: ['professionals', 'entrepreneurs'],
  format: 'reading',
  title: L('Designing the Organization', 'تصميم المنظمة'),
  description: L(
    'Shape an organisation to fit its purpose: mission and governance, functional, divisional and matrix structures, growth through the life cycle, and designing for an uncertain environment.',
    'شكّل المنظمة بما يناسب غايتها: الرسالة والحوكمة، والهياكل الوظيفية والقطاعية والمصفوفية، والنمو عبر دورة الحياة، والتصميم لبيئة غير مستقرة.',
  ),
  audience: L(
    'Managers and founders who organise teams, departments or a growing company.',
    'للمديرين وروّاد الأعمال الذين ينظّمون الفرق أو الإدارات أو شركة تنمو.',
  ),
  notice: L(
    'Educational only. Follows the outline of “Designing the Organization” (University of Illinois, on Coursera), written anew; not affiliated.',
    'لأغراض تعليمية فقط. يتبع مخطط مقرر «تصميم المنظمة» (جامعة إلينوي، على منصة كورسيرا)، بصياغة جديدة، ودون أي ارتباط بهم.',
  ),
  groups: [
    {
      label: L('Purpose and governance', 'الغاية والحوكمة'),
      items: [{ id: 'purpose', title: L('Business purpose, mission statements and governance', 'غاية العمل وبيان الرسالة والحوكمة') }],
    },
    {
      label: L('Structure', 'الهيكل'),
      items: [{ id: 'structure', title: L('Functional, divisional and matrix structures', 'الهياكل الوظيفية والقطاعية والمصفوفية') }],
    },
    {
      label: L('Growth and life cycles', 'النمو ودورة الحياة'),
      items: [{ id: 'growth', title: L('Growing pains, and mechanistic and organic designs', 'آلام النمو، والتصميم الآلي والعضوي') }],
    },
    {
      label: L('The environment', 'البيئة'),
      items: [{ id: 'environment', title: L('Uncertainty, resource dependence and disruption', 'عدم اليقين والاعتماد على الموارد والتغيير الجذري') }],
    },
  ],
  loaders: {},
}
