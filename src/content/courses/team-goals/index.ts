import type { Course } from '../../courses'
import { L } from '../../helpers'

// Outline only (listed in src/content/outlines.ts, not in the app yet): follows the Coursera course “Set and Achieve
// Team Goals” (Google), part of the Google People Management Essentials specialization, one unit per week of it. Write
// its modules with the add-module skill.
export const teamGoals: Course = {
  id: 'team-goals',
  category: 'management',
  audiences: ['professionals'],
  format: 'reading',
  title: L('Set and Achieve Team Goals', 'وضع أهداف الفريق وتحقيقها'),
  description: L(
    'Turn goals into results: organisation, team and individual goals, SMART goals, sharing out work by strengths, and clearing the way with good check-ins.',
    'حوّل الأهداف إلى نتائج: أهداف المنظمة والفريق والفرد، والأهداف الذكية، وتوزيع العمل حسب نقاط القوة، وتمهيد الطريق بمتابعات جيدة.',
  ),
  audience: L(
    'People managers and team leads who set goals and share out work.',
    'لمديري الأفراد وقادة الفرق الذين يضعون الأهداف ويوزّعون العمل.',
  ),
  notice: L(
    'Educational only. Follows the outline of “Set and Achieve Team Goals” (Google, on Coursera), written anew; not affiliated.',
    'لأغراض تعليمية فقط. يتبع مخطط مقرر «وضع أهداف الفريق وتحقيقها» (جوجل، على منصة كورسيرا)، بصياغة جديدة، ودون أي ارتباط بهم.',
  ),
  groups: [
    {
      label: L('Team goals', 'أهداف الفريق'),
      items: [{ id: 'goals', title: L('From the organisation’s goals to SMART team goals', 'من أهداف المنظمة إلى أهداف ذكية للفريق') }],
    },
    {
      label: L('Sharing out work', 'توزيع العمل'),
      items: [{ id: 'allocate', title: L('Matching work to strengths and growth', 'مواءمة العمل مع نقاط القوة وفرص النمو') }],
    },
    {
      label: L('Supporting the team', 'دعم الفريق'),
      items: [{ id: 'support', title: L('Removing roadblocks, resources and check-ins', 'إزالة العوائق وتوفير الموارد واجتماعات المتابعة') }],
    },
  ],
  loaders: {},
}
