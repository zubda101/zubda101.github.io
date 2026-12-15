import type { Course } from '../../courses'
import { L } from '../../helpers'

// Outline only (listed in src/content/outlines.ts, not in the app yet): follows the Coursera course “Strategic
// Innovation: Building and Sustaining Innovative Organizations” (University of Illinois), part of the Innovation: From
// Creativity to Entrepreneurship specialization, one unit per week of it. Write its modules with the add-module skill.
export const innovativeOrganizations: Course = {
  id: 'innovative-organizations',
  category: 'business',
  audiences: ['professionals', 'entrepreneurs'],
  format: 'reading',
  title: L(
    'Strategic Innovation: Building and Sustaining Innovative Organizations',
    'الابتكار الاستراتيجي: بناء منظمات مبتكرة واستدامتها',
  ),
  description: L(
    'How innovation unfolds and how firms keep up: innovation life cycles, disruption, open innovation and intellectual property, and platforms with network effects.',
    'كيف يتطور الابتكار وكيف تواكبه الشركات: دورات حياة الابتكار، والابتكار المُزعزِع، والابتكار المفتوح والملكية الفكرية، والمنصات وآثار الشبكة.',
  ),
  audience: L(
    'Managers and founders who must decide how to compete when technology shifts.',
    'للمديرين وروّاد الأعمال الذين يقررون كيف ينافسون حين تتبدل التقنية.',
  ),
  notice: L(
    'Educational only. Follows the outline of “Strategic Innovation: Building and Sustaining Innovative Organizations” (University of Illinois, on Coursera), written anew; not affiliated.',
    'لأغراض تعليمية فقط. يتبع مخطط مقرر «الابتكار الاستراتيجي: بناء منظمات مبتكرة واستدامتها» (جامعة إلينوي، على منصة كورسيرا)، بصياغة جديدة، ودون أي ارتباط بهم.',
  ),
  groups: [
    {
      label: L('Innovation life cycles', 'دورات حياة الابتكار'),
      items: [{ id: 'life-cycles', title: L('Where innovations come from, S-curves and choosing a strategy', 'من أين يأتي الابتكار، ومنحنيات النمو، واختيار الاستراتيجية') }],
    },
    {
      label: L('Disruptive innovation', 'الابتكار المُزعزِع'),
      items: [{ id: 'disruption', title: L('Sustaining and disruptive innovation, for incumbents and entrants', 'الابتكار المستدام والمُزعزِع، للشركات القائمة والداخلة') }],
    },
    {
      label: L('Open innovation', 'الابتكار المفتوح'),
      items: [{ id: 'open', title: L('Make, buy or sell, and intellectual property', 'التصنيع أو الشراء أو البيع، والملكية الفكرية') }],
    },
    {
      label: L('Platforms', 'المنصات'),
      items: [{ id: 'platforms', title: L('Multi-sided platforms and network effects', 'المنصات متعددة الأطراف وآثار الشبكة') }],
    },
  ],
  loaders: {},
}
