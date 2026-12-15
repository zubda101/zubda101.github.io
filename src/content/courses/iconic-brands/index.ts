import type { Course } from '../../courses'
import { L } from '../../helpers'

// Outline only (listed in src/content/outlines.ts, not in the app yet): follows the Coursera course “Global Marketing:
// Building Iconic Brands” (University of Illinois), part of the Global Challenges in Business specialization, one unit
// per week of it. Write its modules with the add-module skill.
export const iconicBrands: Course = {
  id: 'iconic-brands',
  category: 'business',
  audiences: ['professionals', 'entrepreneurs'],
  format: 'reading',
  title: L('Global Marketing: Building Iconic Brands', 'التسويق العالمي: بناء علامات أيقونية'),
  description: L(
    'Build a brand that travels: sizing a new market, auditing a brand’s equity, a culturally focused marketing plan, and when to standardise or adapt.',
    'ابنِ علامة تعبر الحدود: تقدير حجم السوق الجديدة، وتدقيق قيمة العلامة، وخطة تسويقية تراعي الثقافة، ومتى توحّد ومتى تكيّف.',
  ),
  audience: L(
    'Marketers and founders taking a brand into new markets.',
    'للمسوّقين وروّاد الأعمال الذين ينقلون علامتهم إلى أسواق جديدة.',
  ),
  notice: L(
    'Educational only. Follows the outline of “Global Marketing: Building Iconic Brands” (University of Illinois, on Coursera), written anew; not affiliated.',
    'لأغراض تعليمية فقط. يتبع مخطط مقرر «التسويق العالمي: بناء علامات أيقونية» (جامعة إلينوي، على منصة كورسيرا)، بصياغة جديدة، ودون أي ارتباط بهم.',
  ),
  groups: [
    {
      label: L('Global marketing basics', 'أساسيات التسويق العالمي'),
      items: [{ id: 'functions', title: L('Analysing the environment, sizing a market and consumer culture', 'تحليل البيئة وتقدير حجم السوق وثقافة المستهلك') }],
    },
    {
      label: L('The brand audit', 'تدقيق العلامة'),
      items: [{ id: 'audit', title: L('Brand knowledge, brand equity and cultural equity', 'المعرفة بالعلامة وقيمة العلامة والقيمة الثقافية') }],
    },
    {
      label: L('A cultural marketing plan', 'خطة تسويق ثقافية'),
      items: [{ id: 'plan', title: L('Cultural positioning, communication, channels and price', 'التموضع الثقافي والتواصل والقنوات والسعر') }],
    },
    {
      label: L('Integrating the plan', 'تكامل الخطة'),
      items: [{ id: 'integrating', title: L('Standardise or adapt, and a poor image of the home country', 'التوحيد أو التكييف، وصورة بلد المنشأ السلبية') }],
    },
  ],
  loaders: {},
}
