import type { Course } from '../../courses'
import { L } from '../../helpers'

// Outline only (listed in src/content/outlines.ts, not in the app yet): follows the Coursera course “Digital Marketing:
// Platforms, Data, and Technologies” (University of Illinois), part of the Digital Marketing specialization, one unit
// per week of it. Write its modules with the add-module skill.
export const marketingPlatformsData: Course = {
  id: 'marketing-platforms-data',
  category: 'business',
  audiences: ['professionals', 'job-seekers'],
  format: 'reading',
  title: L('Digital Marketing: Platforms, Data, and Technologies', 'التسويق الرقمي: المنصات والبيانات والتقنيات'),
  description: L(
    'The technology behind digital marketing: recommendation systems, AI that reads images and video, blockchain in advertising, and the limits of measurement.',
    'التقنية وراء التسويق الرقمي: أنظمة التوصية، والذكاء الاصطناعي الذي يقرأ الصور والفيديو، وسلسلة الكتل في الإعلان، وحدود القياس.',
  ),
  audience: L(
    'Marketers and analysts who work with data, platforms and new tools.',
    'للمسوّقين والمحللين الذين يعملون بالبيانات والمنصات والأدوات الجديدة.',
  ),
  notice: L(
    'Educational only. Follows the outline of “Digital Marketing: Platforms, Data, and Technologies” (University of Illinois, on Coursera), written anew; not affiliated.',
    'لأغراض تعليمية فقط. يتبع مخطط مقرر «التسويق الرقمي: المنصات والبيانات والتقنيات» (جامعة إلينوي، على منصة كورسيرا)، بصياغة جديدة، ودون أي ارتباط بهم.',
  ),
  groups: [
    {
      label: L('Recommendation systems', 'أنظمة التوصية'),
      items: [{ id: 'recommendations', title: L('How recommenders shape choices, trust and fairness', 'كيف تشكّل التوصيات الاختيارات والثقة والإنصاف') }],
    },
    {
      label: L('Visual listening', 'الاستماع البصري'),
      items: [{ id: 'visual', title: L('Reading trends from images and video with AI', 'قراءة الاتجاهات من الصور والفيديو بالذكاء الاصطناعي') }],
    },
    {
      label: L('Blockchain', 'سلسلة الكتل'),
      items: [{ id: 'blockchain', title: L('Transparency, smart contracts and advertising', 'الشفافية والعقود الذكية والإعلان') }],
    },
    {
      label: L('Measurement', 'القياس'),
      items: [{ id: 'measurement', title: L('Data gaps, poisoned data and too much data', 'فجوات البيانات والبيانات المسمومة وفيض البيانات') }],
    },
  ],
  loaders: {},
}
