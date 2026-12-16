import type { Course } from '../../courses'
import { L } from '../../helpers'

// Outline only (listed in src/content/outlines.ts, not in the app yet): follows the Coursera course “Developing a
// Winning Marketing Strategy” (University of Illinois), part of the Value Chain Management specialization, one unit per
// week of it. Write its modules with the add-module skill.
// Overlaps with the older Marketing Fundamentals course (marketing), which has one module written.
export const marketingStrategy: Course = {
  id: 'marketing-strategy',
  category: 'business',
  audiences: ['entrepreneurs', 'professionals', 'job-seekers'],
  format: 'reading',
  title: L('Developing a Winning Marketing Strategy', 'بناء استراتيجية تسويقية ناجحة'),
  description: L(
    'Choose who to serve and how to win them: the marketing process, segmentation, targeting and positioning, branding, consumer behaviour and the marketing plan.',
    'اختر من تخدم وكيف تكسبه: العملية التسويقية، والتجزئة والاستهداف والتموضع، وبناء العلامة، وسلوك المستهلك، والخطة التسويقية.',
  ),
  audience: L(
    'Founders, marketers and career-switchers who want the core of marketing strategy.',
    'لروّاد الأعمال والمسوّقين ومن يغيّرون مسارهم المهني ويريدون جوهر الاستراتيجية التسويقية.',
  ),
  notice: L(
    'Educational only. Follows the outline of “Developing a Winning Marketing Strategy” (University of Illinois, on Coursera), written anew; not affiliated.',
    'لأغراض تعليمية فقط. يتبع مخطط مقرر «بناء استراتيجية تسويقية ناجحة» (جامعة إلينوي، على منصة كورسيرا)، بصياغة جديدة، ودون أي ارتباط بهم.',
  ),
  groups: [
    {
      label: L('The marketing process', 'العملية التسويقية'),
      items: [{ id: 'process', title: L('Customer needs, value and market research', 'احتياجات العملاء والقيمة وأبحاث السوق') }],
    },
    {
      label: L('Segmentation and positioning', 'التجزئة والتموضع'),
      items: [{ id: 'stp', title: L('Segmentation, targeting and positioning', 'التجزئة والاستهداف والتموضع') }],
    },
    {
      label: L('Branding', 'العلامة التجارية'),
      items: [{ id: 'branding', title: L('Building brand equity and extending a brand', 'بناء قيمة العلامة وتوسيعها') }],
    },
    {
      label: L('Consumers and the plan', 'المستهلك والخطة'),
      items: [{ id: 'plan', title: L('Consumer behaviour, new products and the marketing plan', 'سلوك المستهلك والمنتجات الجديدة والخطة التسويقية') }],
    },
  ],
  loaders: {},
}
