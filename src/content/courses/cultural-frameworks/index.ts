import type { Course } from '../../courses'
import { L } from '../../helpers'

// Outline only (listed in src/content/outlines.ts, not in the app yet): follows the Coursera course “Global Marketing:
// Cultural Frameworks” (University of Illinois), part of the Global Challenges in Business specialization, one unit per
// week of it. Write its modules with the add-module skill.
export const culturalFrameworks: Course = {
  id: 'cultural-frameworks',
  category: 'business',
  audiences: ['professionals'],
  format: 'reading',
  title: L('Global Marketing: Cultural Frameworks', 'التسويق العالمي: الأطر الثقافية'),
  description: L(
    'Understand culture before you market across it: globalisation and culture, Hofstede’s dimensions, individualism and collectivism, and culture as a changing way of thinking.',
    'افهم الثقافة قبل أن تسوّق عبرها: العولمة والثقافة، وأبعاد هوفستيد، والفردية والجماعية، والثقافة بوصفها طريقة تفكير متغيرة.',
  ),
  audience: L(
    'Marketers and managers who work with customers or colleagues from other cultures.',
    'للمسوّقين والمديرين الذين يعملون مع عملاء أو زملاء من ثقافات أخرى.',
  ),
  notice: L(
    'Educational only. Follows the outline of “Global Marketing: Cultural Frameworks” (University of Illinois, on Coursera), written anew; not affiliated.',
    'لأغراض تعليمية فقط. يتبع مخطط مقرر «التسويق العالمي: الأطر الثقافية» (جامعة إلينوي، على منصة كورسيرا)، بصياغة جديدة، ودون أي ارتباط بهم.',
  ),
  groups: [
    {
      label: L('Globalisation and culture', 'العولمة والثقافة'),
      items: [{ id: 'culture', title: L('What culture is and the forces of globalisation', 'ما الثقافة وما قوى العولمة') }],
    },
    {
      label: L('Hofstede’s framework', 'إطار هوفستيد'),
      items: [{ id: 'hofstede', title: L('Hofstede’s cultural dimensions', 'أبعاد هوفستيد الثقافية') }],
    },
    {
      label: L('Individualism and collectivism', 'الفردية والجماعية'),
      items: [{ id: 'triandis', title: L('Vertical and horizontal cultures, tight and loose', 'الثقافات الرأسية والأفقية، والصارمة والمتساهلة') }],
    },
    {
      label: L('Culture in motion', 'الثقافة المتحركة'),
      items: [{ id: 'dynamic', title: L('Culture as a knowledge network, biculturalism and culture shock', 'الثقافة شبكةَ معرفة، وثنائية الثقافة، والصدمة الثقافية') }],
    },
  ],
  loaders: {},
}
