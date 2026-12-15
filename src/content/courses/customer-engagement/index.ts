import type { Course } from '../../courses'
import { L } from '../../helpers'

// Outline only (listed in src/content/outlines.ts, not in the app yet): follows the Coursera course “Digital Marketing:
// Customer Engagement Strategy” (University of Illinois), part of the Digital Marketing specialization, one unit per
// week of it. Write its modules with the add-module skill.
// Overlaps with the older Marketing Fundamentals outline (marketing), for channels and SEO.
export const customerEngagement: Course = {
  id: 'customer-engagement',
  category: 'business',
  audiences: ['entrepreneurs', 'professionals'],
  format: 'reading',
  title: L('Digital Marketing: Customer Engagement Strategy', 'التسويق الرقمي: استراتيجية تفاعل العملاء'),
  description: L(
    'Win attention across channels: search and shopping across channels, content for people, search engines and AI answers, social and influencer marketing, and AI-assisted customer service.',
    'اكسب الانتباه عبر القنوات: البحث والتسوق عبر القنوات المتعددة، ومحتوى للناس ولمحركات البحث ولإجابات الذكاء الاصطناعي، والتسويق عبر وسائل التواصل والمؤثرين، وخدمة العملاء بمساعدة الذكاء الاصطناعي.',
  ),
  audience: L(
    'Marketers and business owners who run a website, social accounts or customer service.',
    'للمسوّقين وأصحاب المشاريع الذين يديرون موقعًا أو حسابات تواصل أو خدمة عملاء.',
  ),
  notice: L(
    'Educational only. Follows the outline of “Digital Marketing: Customer Engagement Strategy” (University of Illinois, on Coursera), written anew; not affiliated.',
    'لأغراض تعليمية فقط. يتبع مخطط مقرر «التسويق الرقمي: استراتيجية تفاعل العملاء» (جامعة إلينوي، على منصة كورسيرا)، بصياغة جديدة، ودون أي ارتباط بهم.',
  ),
  groups: [
    {
      label: L('An omnichannel world', 'عالم متعدد القنوات'),
      items: [{ id: 'omnichannel', title: L('Search, shopping across channels and trust', 'البحث والتسوق عبر القنوات والثقة') }],
    },
    {
      label: L('Digital presence', 'الحضور الرقمي'),
      items: [{ id: 'presence', title: L('Content for people, search engines and AI answers', 'محتوى للناس ولمحركات البحث ولإجابات الذكاء الاصطناعي') }],
    },
    {
      label: L('Social and influencers', 'التواصل والمؤثرون'),
      items: [{ id: 'social', title: L('Paid, organic and influencer marketing together', 'الجمع بين التسويق المدفوع والعضوي والمؤثرين') }],
    },
    {
      label: L('Digital service', 'الخدمة الرقمية'),
      items: [{ id: 'service', title: L('AI in customer service, with people in the loop', 'الذكاء الاصطناعي في خدمة العملاء، مع بقاء الإنسان طرفًا فيها') }],
    },
  ],
  loaders: {},
}
