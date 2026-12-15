import type { Course } from '../../courses'
import { L } from '../../helpers'

// Outline only (listed in src/content/outlines.ts, not in the app yet): follows the Coursera course “Digital Marketing
// Implementation: Executing Strategies in a Connected, Data-Driven World” (University of Illinois), part of the Digital
// Marketing specialization, one unit per week of it. Write its modules with the add-module skill.
export const digitalImplementation: Course = {
  id: 'digital-implementation',
  category: 'business',
  audiences: ['professionals', 'entrepreneurs'],
  format: 'reading',
  title: L('Digital Marketing Implementation', 'تنفيذ التسويق الرقمي'),
  description: L(
    'Turn a strategy into a campaign: a digital audit, journeys and personas, channels and search, direct messaging and CRM, and storytelling, measured against SMART goals.',
    'حوّل الاستراتيجية إلى حملة: التدقيق الرقمي، ورحلة العميل والشخصيات، والقنوات والبحث، والرسائل المباشرة وإدارة علاقات العملاء، والسرد القصصي، مع قياسها بأهداف ذكية.',
  ),
  audience: L(
    'Marketers and owners who have to run the campaign, not just plan it.',
    'للمسوّقين وأصحاب المشاريع الذين عليهم تنفيذ الحملة لا التخطيط لها فقط.',
  ),
  notice: L(
    'Educational only. Follows the outline of “Digital Marketing Implementation: Executing Strategies in a Connected, Data-Driven World” (University of Illinois, on Coursera), written anew; not affiliated.',
    'لأغراض تعليمية فقط. يتبع مخطط مقرر «تنفيذ التسويق الرقمي: تطبيق الاستراتيجيات في عالم متصل تقوده البيانات» (جامعة إلينوي، على منصة كورسيرا)، بصياغة جديدة، ودون أي ارتباط بهم.',
  ),
  groups: [
    {
      label: L('Insight to impact', 'من الفهم إلى الأثر'),
      items: [{ id: 'insight', title: L('A digital audit, the customer journey and personas', 'التدقيق الرقمي ورحلة العميل والشخصيات') }],
    },
    {
      label: L('Connecting with intent', 'الوصول إلى من يبحث'),
      items: [{ id: 'intent', title: L('Channels, search marketing and social media', 'القنوات والتسويق عبر محركات البحث ووسائل التواصل') }],
    },
    {
      label: L('Designing experience', 'تصميم التجربة'),
      items: [{ id: 'experience', title: L('Direct messaging, CRM, tracking and privacy', 'الرسائل المباشرة وإدارة علاقات العملاء والتتبع والخصوصية') }],
    },
    {
      label: L('Digital storytelling', 'السرد الرقمي'),
      items: [{ id: 'storytelling', title: L('Evaluating a campaign, brand stories and reputation', 'تقييم الحملة وقصص العلامة والسمعة') }],
    },
  ],
  loaders: {},
}
