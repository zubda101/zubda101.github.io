import type { Course } from '../../courses'
import { L } from '../../helpers'

// Outline only (listed in src/content/outlines.ts, not in the app yet): follows the Coursera course “Digital Marketing
// Strategy: Navigating Emerging Media and AI” (University of Illinois), part of the Digital Marketing specialization,
// one unit per week of it. Write its modules with the add-module skill.
export const digitalStrategyAi: Course = {
  id: 'digital-strategy-ai',
  category: 'business',
  audiences: ['professionals', 'entrepreneurs'],
  format: 'reading',
  title: L(
    'Digital Marketing Strategy: Navigating Emerging Media and AI',
    'استراتيجية التسويق الرقمي: الإعلام الناشئ والذكاء الاصطناعي',
  ),
  description: L(
    'Plan for where attention goes next: measuring reach and engagement, the customer’s path across touchpoints, growth from data, and AI, extended reality and the ethics of what comes next.',
    'خطّط لوجهة الانتباه القادمة: قياس الوصول والتفاعل، ومسار العميل عبر نقاط التواصل، والنمو بالبيانات، والذكاء الاصطناعي والواقع الممتد وأخلاقيات ما هو قادم.',
  ),
  audience: L(
    'Marketers and managers who set a digital strategy and choose where to spend.',
    'للمسوّقين والمديرين الذين يضعون الاستراتيجية الرقمية ويقررون أين يُنفَق المال.',
  ),
  notice: L(
    'Educational only. Follows the outline of “Digital Marketing Strategy: Navigating Emerging Media and AI” (University of Illinois, on Coursera), written anew; not affiliated.',
    'لأغراض تعليمية فقط. يتبع مخطط مقرر «استراتيجية التسويق الرقمي: الإعلام الناشئ والذكاء الاصطناعي» (جامعة إلينوي، على منصة كورسيرا)، بصياغة جديدة، ودون أي ارتباط بهم.',
  ),
  groups: [
    {
      label: L('Attention', 'الانتباه'),
      items: [{ id: 'attention', title: L('Attention as currency: measuring reach and engagement', 'الانتباه عملةً: قياس الوصول والتفاعل') }],
    },
    {
      label: L('Paths of engagement', 'مسارات التفاعل'),
      items: [{ id: 'engagement', title: L('Channels, touchpoints, the funnel and personalisation', 'القنوات ونقاط التواصل ومسار التحويل والتخصيص') }],
    },
    {
      label: L('Growth from data', 'النمو بالبيانات'),
      items: [{ id: 'data', title: L('Consumer data, attribution and programmatic buying', 'بيانات المستهلكين وإسناد النتائج والشراء الآلي للإعلانات') }],
    },
    {
      label: L('The next era', 'الحقبة القادمة'),
      items: [{ id: 'next-era', title: L('AI, extended reality, phygital marketing and ethics', 'الذكاء الاصطناعي والواقع الممتد والتسويق الذي يمزج المادي بالرقمي والأخلاقيات') }],
    },
  ],
  loaders: {},
}
