import type { Course } from '../../courses'
import { L } from '../../helpers'

// Outline only (listed in src/content/outlines.ts, not in the app yet): follows the Coursera course “Global Impact:
// Cross-Cultural Management” (University of Illinois), part of the Global Challenges in Business specialization, one
// unit per week of it. Write its modules with the add-module skill.
export const crossCulturalManagement: Course = {
  id: 'cross-cultural-management',
  category: 'management',
  audiences: ['professionals'],
  format: 'reading',
  title: L('Global Impact: Cross-Cultural Management', 'الأثر العالمي: الإدارة عبر الثقافات'),
  description: L(
    'Work well across cultures: communication styles, diverse and virtual teams, negotiating across cultures, and leading people with different expectations.',
    'اعمل بكفاءة عبر الثقافات: أساليب التواصل، والفرق المتنوعة والافتراضية، والتفاوض عبر الثقافات، وقيادة أشخاص بتوقعات مختلفة.',
  ),
  audience: L(
    'Managers and professionals in international or mixed teams.',
    'للمديرين والمهنيين في الفرق الدولية أو المتنوعة.',
  ),
  notice: L(
    'Educational only. Follows the outline of “Global Impact: Cross-Cultural Management” (University of Illinois, on Coursera), written anew; not affiliated.',
    'لأغراض تعليمية فقط. يتبع مخطط مقرر «الأثر العالمي: الإدارة عبر الثقافات» (جامعة إلينوي، على منصة كورسيرا)، بصياغة جديدة، ودون أي ارتباط بهم.',
  ),
  groups: [
    {
      label: L('Communication', 'التواصل'),
      items: [{ id: 'communication', title: L('Direct and indirect styles, and misunderstandings', 'الأساليب المباشرة وغير المباشرة، وسوء الفهم') }],
    },
    {
      label: L('Team diversity', 'تنوع الفريق'),
      items: [{ id: 'diversity', title: L('The costs and benefits of diversity, and virtual teams', 'تكاليف التنوع ومنافعه، والفرق الافتراضية') }],
    },
    {
      label: L('Negotiation', 'التفاوض'),
      items: [{ id: 'negotiation', title: L('Negotiation styles and building trust across cultures', 'أساليب التفاوض وبناء الثقة عبر الثقافات') }],
    },
    {
      label: L('Leadership', 'القيادة'),
      items: [{ id: 'leadership', title: L('Hierarchy, decisions and feedback across cultures', 'التسلسل الهرمي والقرارات والتغذية الراجعة عبر الثقافات') }],
    },
  ],
  loaders: {},
}
