import type { Course } from '../../courses'
import { L } from '../../helpers'

// Outline only (listed in src/content/outlines.ts, not in the app yet): follows the Coursera course “Global Strategy
// II: Doing Business in the Global Economy” (University of Illinois), part of the Global Challenges in Business
// specialization, one unit per week of it. Write its modules with the add-module skill.
export const globalBusiness: Course = {
  id: 'global-business',
  category: 'business',
  audiences: ['professionals', 'entrepreneurs'],
  format: 'reading',
  title: L(
    'Global Strategy II: Doing Business in the Global Economy',
    'الاستراتيجية العالمية (2): ممارسة الأعمال في الاقتصاد العالمي',
  ),
  description: L(
    'How firms go abroad: choosing a global strategy, when to enter and how big, entry modes from exporting to subsidiaries, and managing political risk.',
    'كيف تتوسع الشركات خارج حدودها: اختيار الاستراتيجية العالمية، ومتى تدخل وبأي حجم، وطرق الدخول من التصدير إلى الشركات التابعة، وإدارة المخاطر السياسية.',
  ),
  audience: L(
    'Managers and founders taking a business into new countries.',
    'للمديرين وروّاد الأعمال الذين ينقلون أعمالهم إلى دول جديدة.',
  ),
  notice: L(
    'Educational only. Follows the outline of “Global Strategy II: Doing Business in the Global Economy” (University of Illinois, on Coursera), written anew; not affiliated.',
    'لأغراض تعليمية فقط. يتبع مخطط مقرر «الاستراتيجية العالمية (2): ممارسة الأعمال في الاقتصاد العالمي» (جامعة إلينوي، على منصة كورسيرا)، بصياغة جديدة، ودون أي ارتباط بهم.',
  ),
  groups: [
    {
      label: L('Global strategies', 'الاستراتيجيات العالمية'),
      items: [{ id: 'strategies', title: L('Local fit or lower costs: four global strategies', 'التكيف المحلي أم خفض التكاليف: أربع استراتيجيات عالمية') }],
    },
    {
      label: L('Entering markets', 'دخول الأسواق'),
      items: [{ id: 'entering', title: L('When to enter, and how big', 'متى تدخل، وبأي حجم') }],
    },
    {
      label: L('Entry modes', 'طرق الدخول'),
      items: [{ id: 'modes', title: L('Exporting, licensing, franchising, joint ventures and subsidiaries', 'التصدير والترخيص والامتياز التجاري والمشروعات المشتركة والشركات التابعة') }],
    },
    {
      label: L('Political risk', 'المخاطر السياسية'),
      items: [{ id: 'politics', title: L('Strategy in a complex political world', 'الاستراتيجية في عالم سياسي معقد') }],
    },
  ],
  loaders: {},
}
