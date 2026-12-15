import type { Course } from '../../courses'
import { L } from '../../helpers'

// Outline only (listed in src/content/outlines.ts, not in the app yet): follows the Coursera course “Create a
// High-Performing Team” (Google), part of the Google People Management Essentials specialization, one unit per week of
// it. Write its modules with the add-module skill.
export const highPerformingTeam: Course = {
  id: 'high-performing-team',
  category: 'management',
  audiences: ['professionals'],
  format: 'reading',
  title: L('Create a High-Performing Team', 'بناء فريق عالي الأداء'),
  description: L(
    'Step into people management: the manager’s mindset and common traps, what makes teams effective, open communication, and managing up and across.',
    'ادخل عالم إدارة الأفراد: عقلية المدير وفخاخه الشائعة، وما الذي يجعل الفرق فعّالة، والتواصل المفتوح، والإدارة نحو الأعلى وعبر الأقسام.',
  ),
  audience: L('New people managers and those about to become one.', 'للمديرين الجدد ومن يستعدون لإدارة الأفراد.'),
  notice: L(
    'Educational only. Follows the outline of “Create a High-Performing Team” (Google, on Coursera), written anew; not affiliated.',
    'لأغراض تعليمية فقط. يتبع مخطط مقرر «بناء فريق عالي الأداء» (جوجل، على منصة كورسيرا)، بصياغة جديدة، ودون أي ارتباط بهم.',
  ),
  groups: [
    {
      label: L('People management', 'إدارة الأفراد'),
      items: [{ id: 'start', title: L('What a people manager does', 'ماذا يفعل مدير الأفراد') }],
    },
    {
      label: L('An effective manager', 'المدير الفعّال'),
      items: [{ id: 'manager', title: L('The manager’s mindset and common traps', 'عقلية المدير والفخاخ الشائعة') }],
    },
    {
      label: L('An effective team', 'الفريق الفعّال'),
      items: [{ id: 'team', title: L('What research says makes teams work, and open communication', 'ما تقوله الأبحاث عن نجاح الفرق، والتواصل المفتوح') }],
    },
    {
      label: L('Beyond the team', 'ما بعد الفريق'),
      items: [{ id: 'beyond', title: L('Managing up and across the organisation', 'الإدارة نحو الأعلى وعبر أقسام المنظمة') }],
    },
  ],
  loaders: {},
}
