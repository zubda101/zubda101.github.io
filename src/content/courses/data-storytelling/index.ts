import type { Course } from '../../courses'
import { L } from '../../helpers'

// Outline only (listed in src/content/outlines.ts, not in the app yet): follows the Coursera course “Introduction to
// Business Analytics: Communicating with Data” (University of Illinois), part of the Business Analytics specialization,
// one unit per week of it. Write its modules with the add-module skill.
export const dataStorytelling: Course = {
  id: 'data-storytelling',
  category: 'careers',
  audiences: ['job-seekers', 'professionals'],
  format: 'reading',
  title: L(
    'Introduction to Business Analytics: Communicating with Data',
    'مدخل إلى تحليلات الأعمال: التواصل بالبيانات',
  ),
  description: L(
    'Turn analysis into a story people act on: storytelling frameworks, charts that suit how we see, text and map data, and working with AI responsibly.',
    'حوّل التحليل إلى قصة يتصرف الناس بناءً عليها: أطر السرد، ورسوم تناسب طريقة إبصارنا، وبيانات النصوص والخرائط، والعمل مع الذكاء الاصطناعي بمسؤولية.',
  ),
  audience: L(
    'Analysts and managers who present numbers to the people who decide.',
    'للمحللين والمديرين الذين يعرضون الأرقام على أصحاب القرار.',
  ),
  notice: L(
    'Educational only. Follows the outline of “Introduction to Business Analytics: Communicating with Data” (University of Illinois, on Coursera), written anew; not affiliated.',
    'لأغراض تعليمية فقط. يتبع مخطط مقرر «مدخل إلى تحليلات الأعمال: التواصل بالبيانات» (جامعة إلينوي، على منصة كورسيرا)، بصياغة جديدة، ودون أي ارتباط بهم.',
  ),
  groups: [
    {
      label: L('Structuring insights', 'بناء الرؤى'),
      items: [{ id: 'story', title: L('Storytelling frameworks for data', 'أطر السرد القصصي للبيانات') }],
    },
    {
      label: L('Exploring and visualising', 'الاستكشاف والتصوير البصري'),
      items: [{ id: 'visualize', title: L('How we see, choosing a chart and improving it', 'كيف نُبصر، واختيار الرسم وتحسينه') }],
    },
    {
      label: L('Complex data', 'البيانات المعقدة'),
      items: [{ id: 'complex', title: L('Visualising text and location data', 'تصوير بيانات النصوص والمواقع') }],
    },
    {
      label: L('Working with AI', 'العمل مع الذكاء الاصطناعي'),
      items: [{ id: 'ai', title: L('Drafting visuals with AI, with a person in charge', 'إعداد مسودات الرسوم بالذكاء الاصطناعي، والقرار للإنسان') }],
    },
  ],
  loaders: {},
}
