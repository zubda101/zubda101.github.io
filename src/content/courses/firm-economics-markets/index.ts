import type { Course } from '../../courses'
import { L } from '../../helpers'

// Outline only (listed in src/content/outlines.ts, not in the app yet): follows the Coursera course “Firm Level
// Economics: Markets and Allocations” (University of Illinois), part of the Managerial Economics and Business Analysis
// specialization, one unit per week of it. Write its modules with the add-module skill.
// Overlaps with the older Game Theory outline (game-theory), for oligopoly.
export const firmEconomicsMarkets: Course = {
  id: 'firm-economics-markets',
  category: 'business',
  audiences: ['professionals', 'entrepreneurs', 'job-seekers'],
  format: 'reading',
  title: L('Firm Level Economics: Markets and Allocations', 'اقتصاد المنشأة: الأسواق وتوزيع الموارد'),
  description: L(
    'How market structure shapes prices and profits: perfect competition, monopoly and its cost to society, oligopoly and game theory, and when markets fail.',
    'كيف يحدد هيكل السوق الأسعار والأرباح: المنافسة الكاملة، والاحتكار وتكلفته على المجتمع، واحتكار القلة ونظرية الألعاب، ومتى تفشل الأسواق.',
  ),
  audience: L(
    'The sequel to Firm Level Economics: Consumer and Producer Behavior, for managers and founders who set prices against rivals.',
    'تكملة لمقرر اقتصاد المنشأة: سلوك المستهلك والمنتج، للمديرين وروّاد الأعمال الذين يسعّرون في مواجهة المنافسين.',
  ),
  notice: L(
    'Educational only. Follows the outline of “Firm Level Economics: Markets and Allocations” (University of Illinois, on Coursera), written anew; not affiliated.',
    'لأغراض تعليمية فقط. يتبع مخطط مقرر «اقتصاد المنشأة: الأسواق وتوزيع الموارد» (جامعة إلينوي، على منصة كورسيرا)، بصياغة جديدة، ودون أي ارتباط بهم.',
  ),
  groups: [
    {
      label: L('Perfect competition', 'المنافسة الكاملة'),
      items: [{ id: 'competition', title: L('Short- and long-run equilibrium, and shocks', 'التوازن في الأجلين القصير والطويل، والصدمات') }],
    },
    {
      label: L('Monopoly', 'الاحتكار'),
      items: [{ id: 'monopoly', title: L('Surplus, monopoly pricing and its cost to society', 'الفائض وتسعير المحتكر وتكلفته على المجتمع') }],
    },
    {
      label: L('Oligopoly', 'احتكار القلة'),
      items: [{ id: 'oligopoly', title: L('Collusion, the prisoner’s dilemma and Nash equilibrium', 'التواطؤ ومعضلة السجين وتوازن ناش') }],
    },
    {
      label: L('Market failures', 'إخفاقات السوق'),
      items: [{ id: 'failures', title: L('Hidden information, adverse selection and externalities', 'المعلومات المخفية والاختيار العكسي والآثار الخارجية') }],
    },
  ],
  loaders: {},
}
