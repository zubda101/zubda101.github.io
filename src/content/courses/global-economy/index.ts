import type { Course } from '../../courses'
import { L } from '../../helpers'

// Outline only (listed in src/content/outlines.ts, not in the app yet): follows the Coursera course “Global Strategy I:
// How the Global Economy Works” (University of Illinois), part of the Global Challenges in Business specialization, one
// unit per week of it. Write its modules with the add-module skill.
export const globalEconomy: Course = {
  id: 'global-economy',
  category: 'business',
  audiences: ['professionals', 'job-seekers'],
  format: 'reading',
  title: L('Global Strategy I: How the Global Economy Works', 'الاستراتيجية العالمية (1): كيف يعمل الاقتصاد العالمي'),
  description: L(
    'The world firms compete in: how globalisation happened, why countries stay different, why and how we trade, and why multinationals exist.',
    'العالم الذي تتنافس فيه الشركات: كيف حدثت العولمة، ولماذا تبقى الدول مختلفة، ولماذا نتاجر وكيف، ولماذا توجد الشركات متعددة الجنسيات.',
  ),
  audience: L(
    'Managers and students who want to understand the global economy behind business news.',
    'للمديرين والطلاب الذين يريدون فهم الاقتصاد العالمي وراء أخبار الأعمال.',
  ),
  notice: L(
    'Educational only. Follows the outline of “Global Strategy I: How the Global Economy Works” (University of Illinois, on Coursera), written anew; not affiliated.',
    'لأغراض تعليمية فقط. يتبع مخطط مقرر «الاستراتيجية العالمية (1): كيف يعمل الاقتصاد العالمي» (جامعة إلينوي، على منصة كورسيرا)، بصياغة جديدة، ودون أي ارتباط بهم.',
  ),
  groups: [
    {
      label: L('How we got here', 'كيف وصلنا إلى هنا'),
      items: [{ id: 'history', title: L('A short history of globalisation and re-emerging economies', 'تاريخ موجز للعولمة وللاقتصادات العائدة إلى الصعود') }],
    },
    {
      label: L('The world did not converge', 'العالم لم يتقارب'),
      items: [{ id: 'distance', title: L('Cultural, administrative, geographic and economic distance', 'المسافة الثقافية والإدارية والجغرافية والاقتصادية') }],
    },
    {
      label: L('Why we trade', 'لماذا نتاجر'),
      items: [{ id: 'trade', title: L('Trade theories, trade institutions and regional blocs', 'نظريات التجارة ومؤسساتها والتكتلات الإقليمية') }],
    },
    {
      label: L('Multinationals', 'الشركات متعددة الجنسيات'),
      items: [{ id: 'multinationals', title: L('Why multinationals exist and what shapes them', 'لماذا توجد الشركات متعددة الجنسيات وما الذي يشكّلها') }],
    },
  ],
  loaders: {},
}
