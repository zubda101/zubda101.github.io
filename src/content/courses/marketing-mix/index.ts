import type { Course } from '../../courses'
import { L } from '../../helpers'

// Outline only (listed in src/content/outlines.ts, not in the app yet): follows the Coursera course “Developing a
// Marketing Mix for Growth” (University of Illinois), part of the Value Chain Management specialization, one unit per
// week of it. Write its modules with the add-module skill.
// Overlaps with the older Marketing Fundamentals course (marketing), which has one module written.
export const marketingMix: Course = {
  id: 'marketing-mix',
  category: 'business',
  audiences: ['entrepreneurs', 'professionals'],
  format: 'reading',
  title: L('Developing a Marketing Mix for Growth', 'بناء مزيج تسويقي للنمو'),
  description: L(
    'Turn a strategy into the four Ps: creating value with the product, delivering it through channels, capturing it with price, and communicating it.',
    'حوّل الاستراتيجية إلى العناصر الأربعة: خلق القيمة بالمنتج، وإيصالها عبر القنوات، واقتناصها بالسعر، والتعريف بها.',
  ),
  audience: L(
    'Founders and marketers who set products, prices, channels and campaigns.',
    'لروّاد الأعمال والمسوّقين الذين يحددون المنتجات والأسعار والقنوات والحملات.',
  ),
  notice: L(
    'Educational only. Follows the outline of “Developing a Marketing Mix for Growth” (University of Illinois, on Coursera), written anew; not affiliated.',
    'لأغراض تعليمية فقط. يتبع مخطط مقرر «بناء مزيج تسويقي للنمو» (جامعة إلينوي، على منصة كورسيرا)، بصياغة جديدة، ودون أي ارتباط بهم.',
  ),
  groups: [
    {
      label: L('Product', 'المنتج'),
      items: [{ id: 'product', title: L('Product levels, services and the product life cycle', 'مستويات المنتج والخدمات ودورة حياة المنتج') }],
    },
    {
      label: L('Place', 'التوزيع'),
      items: [{ id: 'place', title: L('Designing and managing distribution channels', 'تصميم قنوات التوزيع وإدارتها') }],
    },
    {
      label: L('Price', 'السعر'),
      items: [{ id: 'price', title: L('The pricing process, price psychology and elasticity', 'عملية التسعير وسيكولوجية السعر والمرونة') }],
    },
    {
      label: L('Promotion', 'الترويج'),
      items: [{ id: 'promotion', title: L('Integrated communications and judging advertising', 'الاتصالات المتكاملة وتقييم الإعلان') }],
    },
  ],
  loaders: {},
}
