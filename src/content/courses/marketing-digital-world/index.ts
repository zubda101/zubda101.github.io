import type { Course } from '../../courses'
import { L } from '../../helpers'

// Outline only (listed in src/content/outlines.ts, not in the app yet): follows the Coursera course “Marketing in a
// Digital World” (University of Illinois), part of the Digital Marketing specialization, one unit per week of it. Write
// its modules with the add-module skill.
export const marketingDigitalWorld: Course = {
  id: 'marketing-digital-world',
  category: 'business',
  audiences: ['entrepreneurs', 'professionals'],
  format: 'reading',
  title: L('Marketing in a Digital World', 'التسويق في عالم رقمي'),
  description: L(
    'How digital tools change the four Ps: customers who help make the product, promotion made by users, new kinds of retail and making at home, and new ways to set prices.',
    'كيف تغيّر الأدوات الرقمية عناصر المزيج التسويقي الأربعة: عملاء يشاركون في صنع المنتج، وترويج يصنعه المستخدمون، وأشكال جديدة للبيع والتصنيع المنزلي، وطرق جديدة للتسعير.',
  ),
  audience: L(
    'The sequel to Digital Marketing, for business owners and marketers.',
    'تكملة لمقرر التسويق الرقمي، لأصحاب المشاريع والمسوّقين.',
  ),
  notice: L(
    'Educational only. Follows the outline of “Marketing in a Digital World” (University of Illinois, on Coursera), written anew; not affiliated.',
    'لأغراض تعليمية فقط. يتبع مخطط مقرر «التسويق في عالم رقمي» (جامعة إلينوي، على منصة كورسيرا)، بصياغة جديدة، ودون أي ارتباط بهم.',
  ),
  groups: [
    {
      label: L('Product', 'المنتج'),
      items: [{ id: 'product', title: L('Customer co-creation and the sharing economy', 'مشاركة العملاء في صنع المنتج واقتصاد المشاركة') }],
    },
    {
      label: L('Promotion', 'الترويج'),
      items: [{ id: 'promotion', title: L('User-made content and brand parodies', 'المحتوى الذي يصنعه المستخدمون والسخرية من العلامات') }],
    },
    {
      label: L('Place', 'التوزيع'),
      items: [{ id: 'place', title: L('New retail and desktop manufacturing', 'أشكال البيع الجديدة والتصنيع المكتبي') }],
    },
    {
      label: L('Price', 'السعر'),
      items: [{ id: 'price', title: L('Pay what you want, and free with paid upgrades', 'ادفع ما تريد، والاستخدام المجاني مع ترقيات مدفوعة') }],
    },
  ],
  loaders: {},
}
