import type { Course } from '../../courses'
import { L } from '../../helpers'

// Outline only (listed in src/content/outlines.ts, not in the app yet): follows the Coursera course “Entrepreneurship
// II: Preparing for Launch” (University of Illinois), part of the Innovation: From Creativity to Entrepreneurship
// specialization, one unit per week of it. Write its modules with the add-module skill.
// Overlaps with the older Entrepreneurship course (entrepreneurship), which has one module written.
export const entrepreneurshipLaunch: Course = {
  id: 'entrepreneurship-launch',
  category: 'business',
  audiences: ['entrepreneurs'],
  format: 'reading',
  title: L('Entrepreneurship II: Preparing for Launch', 'ريادة الأعمال (2): الاستعداد للإطلاق'),
  description: L(
    'Get a venture ready to launch and grow: validating demand, unit economics and cash flow, raising capital and term sheets, and managing growth.',
    'جهّز مشروعك للإطلاق والنمو: التحقق من الطلب، واقتصاديات الوحدة والتدفق النقدي، وجمع رأس المال ووثائق الشروط، وإدارة النمو.',
  ),
  audience: L(
    'Founders who have tested their idea and are getting ready to launch and raise money.',
    'لروّاد الأعمال الذين اختبروا فكرتهم ويستعدون للإطلاق وجمع التمويل.',
  ),
  notice: L(
    'Educational only. Follows the outline of “Entrepreneurship II: Preparing for Launch” (University of Illinois, on Coursera), written anew; not affiliated.',
    'لأغراض تعليمية فقط. يتبع مخطط مقرر «ريادة الأعمال (2): الاستعداد للإطلاق» (جامعة إلينوي، على منصة كورسيرا)، بصياغة جديدة، ودون أي ارتباط بهم.',
  ),
  groups: [
    {
      label: L('Validation', 'التحقق'),
      items: [{ id: 'validation', title: L('Testing demand, delivery and the route to market', 'اختبار الطلب والتسليم والطريق إلى السوق') }],
    },
    {
      label: L('Economics', 'الاقتصاديات'),
      items: [{ id: 'economics', title: L('Unit economics, costs, cash flow and pricing', 'اقتصاديات الوحدة والتكاليف والتدفق النقدي والتسعير') }],
    },
    {
      label: L('Raising capital', 'جمع رأس المال'),
      items: [{ id: 'capital', title: L('Equity, term sheets, valuation and other funding', 'حقوق الملكية ووثائق الشروط والتقييم ومصادر التمويل الأخرى') }],
    },
    {
      label: L('Managing growth', 'إدارة النمو'),
      items: [{ id: 'growth', title: L('Growth paths, culture, the founder’s role and exits', 'مسارات النمو والثقافة ودور المؤسس والتخارج') }],
    },
  ],
  loaders: {},
}
