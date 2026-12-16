import type { Course } from '../../courses'
import { L } from '../../helpers'

// Outline only (listed in src/content/outlines.ts, not in the app yet): follows the Coursera course “Global Impact:
// Multiculturalism” (University of Illinois), part of the Global Challenges in Business specialization, one unit per
// week of it. Write its modules with the add-module skill.
export const multiculturalism: Course = {
  id: 'multiculturalism',
  category: 'business',
  audiences: ['professionals'],
  format: 'reading',
  title: L('Global Impact: Multiculturalism', 'الأثر العالمي: التعددية الثقافية'),
  description: L(
    'Serve and lead people of many cultures: biculturalism, multicultural markets, marketing and branding to them, and multicultural teams at work.',
    'اخدم أشخاصًا من ثقافات متعددة وقُدهم: ثنائية الثقافة، والأسواق متعددة الثقافات، والتسويق لها وبناء العلامة فيها، والفرق متعددة الثقافات في العمل.',
  ),
  audience: L(
    'Marketers and managers whose customers or teams mix several cultures.',
    'للمسوّقين والمديرين الذين يمزج عملاؤهم أو فرقهم عدة ثقافات.',
  ),
  notice: L(
    'Educational only. Follows the outline of “Global Impact: Multiculturalism” (University of Illinois, on Coursera), written anew; not affiliated.',
    'لأغراض تعليمية فقط. يتبع مخطط مقرر «الأثر العالمي: التعددية الثقافية» (جامعة إلينوي، على منصة كورسيرا)، بصياغة جديدة، ودون أي ارتباط بهم.',
  ),
  groups: [
    {
      label: L('Biculturalism', 'ثنائية الثقافة'),
      items: [{ id: 'biculturalism', title: L('Living between cultures, and reactions to culture mixing', 'العيش بين ثقافتين، وردود الفعل على مزج الثقافات') }],
    },
    {
      label: L('Multicultural markets', 'الأسواق متعددة الثقافات'),
      items: [{ id: 'markets', title: L('Cultural segments in developed markets', 'الشرائح الثقافية في الأسواق المتقدمة') }],
    },
    {
      label: L('Multicultural marketing', 'التسويق متعدد الثقافات'),
      items: [{ id: 'marketing', title: L('Bilingual advertising and brands for several cultures', 'الإعلان ثنائي اللغة والعلامات الموجّهة لعدة ثقافات') }],
    },
    {
      label: L('The multicultural workplace', 'بيئة العمل متعددة الثقافات'),
      items: [{ id: 'workplace', title: L('Leading multicultural teams through communication and conflict', 'قيادة الفرق متعددة الثقافات في التواصل والنزاع') }],
    },
  ],
  loaders: {},
}
