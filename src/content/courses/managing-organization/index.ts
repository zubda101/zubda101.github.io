import type { Course } from '../../courses'
import { L } from '../../helpers'

// Outline only (listed in src/content/outlines.ts, not in the app yet): follows the Coursera course “Managing the
// Organization” (University of Illinois), part of the Strategic Leadership and Management and Business Value and
// Project Management specializations, one unit per week of it. Write its modules with the add-module skill.
// Overlaps with the older Fundamentals of Management outline (management).
export const managingOrganization: Course = {
  id: 'managing-organization',
  category: 'management',
  audiences: ['professionals'],
  format: 'reading',
  title: L('Managing the Organization', 'إدارة المنظمة'),
  description: L(
    'Run an organisation from the inside: power and change, organisational culture, decisions, biases and ethics, and leadership theories that work.',
    'أدِر المنظمة من الداخل: السلطة والتغيير، والثقافة التنظيمية، والقرارات والتحيزات والأخلاق، ونظريات القيادة العملية.',
  ),
  audience: L(
    'Managers who lead change, shape culture or make hard calls.',
    'للمديرين الذين يقودون التغيير أو يشكّلون الثقافة أو يتخذون القرارات الصعبة.',
  ),
  notice: L(
    'Educational only. Follows the outline of “Managing the Organization” (University of Illinois, on Coursera), written anew; not affiliated.',
    'لأغراض تعليمية فقط. يتبع مخطط مقرر «إدارة المنظمة» (جامعة إلينوي، على منصة كورسيرا)، بصياغة جديدة، ودون أي ارتباط بهم.',
  ),
  groups: [
    {
      label: L('Power and change', 'السلطة والتغيير'),
      items: [{ id: 'power', title: L('Sources of power and models of change', 'مصادر السلطة ونماذج التغيير') }],
    },
    {
      label: L('Culture', 'الثقافة'),
      items: [{ id: 'culture', title: L('What culture is, where it comes from and why it matters', 'ما الثقافة ومن أين تأتي ولماذا تهم') }],
    },
    {
      label: L('Decisions and ethics', 'القرارات والأخلاق'),
      items: [{ id: 'decisions', title: L('Decision biases and ethical traps', 'تحيزات القرار والفخاخ الأخلاقية') }],
    },
    {
      label: L('Leadership', 'القيادة'),
      items: [{ id: 'leadership', title: L('Path-goal, transactional and transformational leadership', 'قيادة المسار والهدف، والقيادة التبادلية والتحويلية') }],
    },
  ],
  loaders: {},
}
