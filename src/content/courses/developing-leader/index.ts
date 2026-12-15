import type { Course } from '../../courses'
import { L } from '../../helpers'

// Outline only (listed in src/content/outlines.ts, not in the app yet): follows the Coursera course “Leading Teams:
// Developing as a Leader” (University of Illinois), part of the Strategic Leadership and Management specialization, one
// unit per week of it. Write its modules with the add-module skill.
export const developingLeader: Course = {
  id: 'developing-leader',
  category: 'management',
  audiences: ['professionals', 'entrepreneurs'],
  format: 'reading',
  title: L('Leading Teams: Developing as a Leader', 'قيادة الفرق: النمو قائدًا'),
  description: L(
    'What leadership is and how to grow into it: leading yourself, emotional intelligence, trust, power and conflict, and the habits of leaders who keep growing.',
    'ما القيادة وكيف تنمو فيها: قيادة الذات، والذكاء العاطفي، والثقة، والسلطة والنزاع، وعادات القادة الذين يواصلون النمو.',
  ),
  audience: L(
    'New and aspiring leaders, team leads and founders building their first team.',
    'للقادة الجدد والطامحين وقادة الفرق وروّاد الأعمال الذين يبنون فريقهم الأول.',
  ),
  notice: L(
    'Educational only. Follows the outline of “Leading Teams: Developing as a Leader” (University of Illinois, on Coursera), written anew; not affiliated.',
    'لأغراض تعليمية فقط. يتبع مخطط مقرر «قيادة الفرق: النمو قائدًا» (جامعة إلينوي، على منصة كورسيرا)، بصياغة جديدة، ودون أي ارتباط بهم.',
  ),
  groups: [
    {
      label: L('Leadership defined', 'تعريف القيادة'),
      items: [{ id: 'defined', title: L('What leadership is, its history and its roles', 'ما القيادة، وتاريخها، وأدوارها') }],
    },
    {
      label: L('Leading yourself', 'قيادة الذات'),
      items: [{ id: 'self', title: L('Identity, self-awareness, decisions and well-being', 'الهوية والوعي الذاتي والقرارات والرفاه') }],
    },
    {
      label: L('Leading others', 'قيادة الآخرين'),
      items: [{ id: 'others', title: L('Emotional intelligence, trust, power and conflict', 'الذكاء العاطفي والثقة والسلطة والنزاع') }],
    },
    {
      label: L('Growing as a leader', 'النمو قائدًا'),
      items: [{ id: 'growing', title: L('Curiosity, courage and commitment', 'الفضول والشجاعة والالتزام') }],
    },
  ],
  loaders: {},
}
