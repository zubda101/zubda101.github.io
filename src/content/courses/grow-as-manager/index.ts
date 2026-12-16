import type { Course } from '../../courses'
import { L } from '../../helpers'

// Outline only (listed in src/content/outlines.ts, not in the app yet): follows the Coursera course “Grow as a Manager”
// (Google), part of the Google People Management Essentials specialization, one unit per week of it. Write its modules
// with the add-module skill.
export const growAsManager: Course = {
  id: 'grow-as-manager',
  category: 'management',
  audiences: ['professionals'],
  format: 'reading',
  title: L('Grow as a Manager', 'النمو مديرًا'),
  description: L(
    'Keep growing in the role: self-awareness and feedback, managing your time, learning and network, and putting your management skills to work.',
    'واصل النمو في دورك: الوعي الذاتي والتغذية الراجعة، وإدارة وقتك وتعلّمك وشبكة علاقاتك، ووضع مهاراتك الإدارية موضع التطبيق.',
  ),
  audience: L(
    'People managers who want to keep improving after their first year.',
    'لمديري الأفراد الذين يريدون مواصلة التحسن بعد عامهم الأول.',
  ),
  notice: L(
    'Educational only. Follows the outline of “Grow as a Manager” (Google, on Coursera), written anew; not affiliated.',
    'لأغراض تعليمية فقط. يتبع مخطط مقرر «النمو مديرًا» (جوجل، على منصة كورسيرا)، بصياغة جديدة، ودون أي ارتباط بهم.',
  ),
  groups: [
    {
      label: L('Self-awareness', 'الوعي الذاتي'),
      items: [{ id: 'self-aware', title: L('Reflecting on yourself and asking for feedback', 'التأمل في الذات وطلب التغذية الراجعة') }],
    },
    {
      label: L('Investing in yourself', 'الاستثمار في نفسك'),
      items: [{ id: 'invest', title: L('Time, learning, your network and AI as a helper', 'الوقت والتعلم وشبكة العلاقات والذكاء الاصطناعي مساعدًا') }],
    },
    {
      label: L('Putting it to work', 'التطبيق'),
      items: [{ id: 'practice', title: L('Bringing your new skills to your team', 'نقل مهاراتك الجديدة إلى فريقك') }],
    },
  ],
  loaders: {},
}
