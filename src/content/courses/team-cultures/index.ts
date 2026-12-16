import type { Course } from '../../courses'
import { L } from '../../helpers'

// Outline only (listed in src/content/outlines.ts, not in the app yet): follows the Coursera course “Leading Teams:
// Building Effective Team Cultures” (University of Illinois), part of the Strategic Leadership and Management
// specialization, one unit per week of it. Write its modules with the add-module skill.
export const teamCultures: Course = {
  id: 'team-cultures',
  category: 'management',
  audiences: ['professionals', 'entrepreneurs'],
  format: 'reading',
  title: L('Leading Teams: Building Effective Team Cultures', 'قيادة الفرق: بناء ثقافات فرق فعّالة'),
  description: L(
    'Build a team where people speak up and do their best work: psychological safety, inclusion, motivation and purpose, burnout, and a culture of learning and change.',
    'ابنِ فريقًا يتكلم فيه الناس بحرية ويقدّمون أفضل ما لديهم: الأمان النفسي، والشمول، والدافعية والمعنى، والاحتراق الوظيفي، وثقافة التعلم والتغيير.',
  ),
  audience: L(
    'Team leads and managers who want a team that works well together.',
    'لقادة الفرق والمديرين الذين يريدون فريقًا يعمل معًا بانسجام.',
  ),
  notice: L(
    'Educational only. Follows the outline of “Leading Teams: Building Effective Team Cultures” (University of Illinois, on Coursera), written anew; not affiliated.',
    'لأغراض تعليمية فقط. يتبع مخطط مقرر «قيادة الفرق: بناء ثقافات فرق فعّالة» (جامعة إلينوي، على منصة كورسيرا)، بصياغة جديدة، ودون أي ارتباط بهم.',
  ),
  groups: [
    {
      label: L('Team culture', 'ثقافة الفريق'),
      items: [{ id: 'culture', title: L('What team culture is and what makes teamwork work', 'ما ثقافة الفريق وما الذي يُنجح العمل الجماعي') }],
    },
    {
      label: L('Cultures of safety', 'ثقافة الأمان'),
      items: [{ id: 'safety', title: L('Psychological safety, inclusion and ethics', 'الأمان النفسي والشمول والأخلاق') }],
    },
    {
      label: L('Cultures of engagement', 'ثقافة الانخراط'),
      items: [{ id: 'engagement', title: L('Motivation, purpose and burnout', 'الدافعية والمعنى والاحتراق الوظيفي') }],
    },
    {
      label: L('Cultures of growth', 'ثقافة النمو'),
      items: [{ id: 'growth', title: L('Problem-solving, creativity and change', 'حل المشكلات والإبداع والتغيير') }],
    },
  ],
  loaders: {},
}
