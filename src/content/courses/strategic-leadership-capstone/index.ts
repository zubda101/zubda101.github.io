import type { Course } from '../../courses'
import { L } from '../../helpers'

// Outline only (listed in src/content/outlines.ts, not in the app yet): follows the Coursera course “Strategic
// Leadership and Management Capstone” (University of Illinois), part of the Strategic Leadership and Management
// specialization, one unit per week of it. Write its modules with the add-module skill.
export const strategicLeadershipCapstone: Course = {
  id: 'strategic-leadership-capstone',
  category: 'management',
  audiences: ['professionals'],
  format: 'reading',
  title: L('Strategic Leadership and Management Capstone', 'مشروع القيادة والإدارة الاستراتيجية الختامي'),
  description: L(
    'Lead a business division through one case: build the leadership team, find opportunities, organise support functions, plan growth and develop leaders.',
    'قُد قطاع أعمال عبر حالة واحدة: ابنِ فريق القيادة، واكتشف الفرص، ونظّم وظائف الدعم، وخطط للنمو، وطوّر القادة.',
  ),
  audience: L(
    'Learners who finished the leadership and strategy courses and want to apply them to one case.',
    'لمن أنهى مقررات القيادة والاستراتيجية ويريد تطبيقها على حالة واحدة.',
  ),
  notice: L(
    'Educational only. Follows the outline of “Strategic Leadership and Management Capstone” (University of Illinois, on Coursera), written anew; not affiliated.',
    'لأغراض تعليمية فقط. يتبع مخطط مقرر «مشروع القيادة والإدارة الاستراتيجية الختامي» (جامعة إلينوي، على منصة كورسيرا)، بصياغة جديدة، ودون أي ارتباط بهم.',
  ),
  groups: [
    {
      label: L('The case', 'الحالة'),
      items: [{ id: 'case', title: L('Meeting the company and its challenge', 'التعرف على الشركة وتحديها') }],
    },
    {
      label: L('The leadership team', 'فريق القيادة'),
      items: [{ id: 'team', title: L('Building the leadership team and planning a strategy workshop', 'بناء فريق القيادة والتخطيط لورشة الاستراتيجية') }],
    },
    {
      label: L('Opportunities', 'الفرص'),
      items: [{ id: 'opportunities', title: L('Finding and ranking the division’s opportunities', 'اكتشاف فرص القطاع وترتيب أولوياتها') }],
    },
    {
      label: L('Support functions', 'وظائف الدعم'),
      items: [{ id: 'support', title: L('Organising the services that support the business', 'تنظيم الخدمات التي تدعم العمل') }],
    },
    {
      label: L('Planning for growth', 'التخطيط للنمو'),
      items: [{ id: 'growth', title: L('Goals, structure and measures for growth', 'الأهداف والهيكل ومقاييس النمو') }],
    },
    {
      label: L('Developing leaders', 'تطوير القادة'),
      items: [{ id: 'development', title: L('The division’s leadership needs, and your own', 'احتياجات القطاع القيادية واحتياجاتك أنت') }],
    },
  ],
  loaders: {},
}
