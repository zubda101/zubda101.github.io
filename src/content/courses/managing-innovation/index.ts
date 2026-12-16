import type { Course } from '../../courses'
import { L } from '../../helpers'

// Outline only (listed in src/content/outlines.ts, not in the app yet): follows the Coursera course “Strategic
// Innovation: Managing Innovation Initiatives” (University of Illinois), part of the Innovation: From Creativity to
// Entrepreneurship specialization, one unit per week of it. Write its modules with the add-module skill.
export const managingInnovation: Course = {
  id: 'managing-innovation',
  category: 'management',
  audiences: ['professionals'],
  format: 'reading',
  title: L('Strategic Innovation: Managing Innovation Initiatives', 'الابتكار الاستراتيجي: إدارة مبادرات الابتكار'),
  description: L(
    'Run innovation inside a company: balancing today and tomorrow, teams built for new products, experiments under uncertainty, and partnering and corporate venturing.',
    'أدِر الابتكار داخل الشركة: الموازنة بين اليوم والغد، وفرق مصممة للمنتجات الجديدة، والتجريب في ظل عدم اليقين، والشراكات وريادة الأعمال داخل الشركات.',
  ),
  audience: L(
    'Managers who lead new products or innovation programmes inside an organisation.',
    'للمديرين الذين يقودون منتجات جديدة أو برامج ابتكار داخل منظماتهم.',
  ),
  notice: L(
    'Educational only. Follows the outline of “Strategic Innovation: Managing Innovation Initiatives” (University of Illinois, on Coursera), written anew; not affiliated.',
    'لأغراض تعليمية فقط. يتبع مخطط مقرر «الابتكار الاستراتيجي: إدارة مبادرات الابتكار» (جامعة إلينوي، على منصة كورسيرا)، بصياغة جديدة، ودون أي ارتباط بهم.',
  ),
  groups: [
    {
      label: L('Managing innovation', 'إدارة الابتكار'),
      items: [{ id: 'ambidexterity', title: L('Running today’s business while building tomorrow’s', 'إدارة عمل اليوم مع بناء عمل الغد') }],
    },
    {
      label: L('Teams and choices', 'الفرق والخيارات'),
      items: [{ id: 'teams', title: L('Product development teams and innovation streams', 'فرق تطوير المنتجات وتيارات الابتكار') }],
    },
    {
      label: L('Under uncertainty', 'في ظل عدم اليقين'),
      items: [{ id: 'uncertainty', title: L('Experiments, learning and agile control', 'التجريب والتعلم والضبط المرن') }],
    },
    {
      label: L('Across boundaries', 'عبر الحدود'),
      items: [{ id: 'boundaries', title: L('Alliances, joint ventures and corporate entrepreneurship', 'التحالفات والمشروعات المشتركة وريادة الأعمال داخل الشركات') }],
    },
  ],
  loaders: {},
}
