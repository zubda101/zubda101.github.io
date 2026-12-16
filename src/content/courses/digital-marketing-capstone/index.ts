import type { Course } from '../../courses'
import { L } from '../../helpers'

// Outline only (listed in src/content/outlines.ts, not in the app yet): follows the Coursera course “Digital Marketing
// Capstone” (University of Illinois), part of the Digital Marketing specialization, one unit per week of it. Write its
// modules with the add-module skill.
export const digitalMarketingCapstone: Course = {
  id: 'digital-marketing-capstone',
  category: 'business',
  audiences: ['job-seekers', 'professionals'],
  format: 'reading',
  title: L('Digital Marketing Capstone', 'مشروع التسويق الرقمي الختامي'),
  description: L(
    'Put it all together in a plan for a real brand: analyse the brand, map the customer’s decision journey, gather data, choose channels and content, and plan how to test it.',
    'اجمع كل شيء في خطة لعلامة حقيقية: حلّل العلامة، وارسم رحلة قرار العميل، واجمع البيانات، واختر القنوات والمحتوى، وخطط لاختبارها.',
  ),
  audience: L(
    'Learners who finished the digital marketing courses and want a project for their portfolio.',
    'لمن أنهى مقررات التسويق الرقمي ويريد مشروعًا لملف أعماله.',
  ),
  notice: L(
    'Educational only. Follows the outline of “Digital Marketing Capstone” (University of Illinois, on Coursera), written anew; not affiliated.',
    'لأغراض تعليمية فقط. يتبع مخطط مقرر «مشروع التسويق الرقمي الختامي» (جامعة إلينوي، على منصة كورسيرا)، بصياغة جديدة، ودون أي ارتباط بهم.',
  ),
  groups: [
    {
      label: L('Brand analysis', 'تحليل العلامة'),
      items: [{ id: 'brand', title: L('The client, the problem and the brand', 'العميل والمشكلة والعلامة') }],
    },
    {
      label: L('The decision journey', 'رحلة القرار'),
      items: [{ id: 'journey', title: L('Mapping how customers decide', 'رسم طريقة اتخاذ العملاء لقرارهم') }],
    },
    {
      label: L('Data', 'البيانات'),
      items: [{ id: 'data', title: L('Planning what data to collect, and analysing it', 'التخطيط للبيانات المطلوبة وتحليلها') }],
    },
    {
      label: L('Channels and content', 'القنوات والمحتوى'),
      items: [{ id: 'channels', title: L('The channel and content strategy', 'استراتيجية القنوات والمحتوى') }],
    },
    {
      label: L('Test and control', 'الاختبار والضبط'),
      items: [{ id: 'testing', title: L('Planning how to test the recommendations', 'التخطيط لاختبار التوصيات') }],
    },
    {
      label: L('The final plan', 'الخطة النهائية'),
      items: [{ id: 'plan', title: L('Writing the digital marketing plan', 'كتابة خطة التسويق الرقمي') }],
    },
  ],
  loaders: {},
}
