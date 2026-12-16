import type { Course } from '../../courses'
import { L } from '../../helpers'

// Outline only (listed in src/content/outlines.ts, not in the app yet): follows the Coursera course “Applying Data
// Analytics in Marketing” (University of Illinois), part of the Business Analytics specialization, one unit per week of
// it. Write its modules with the add-module skill.
export const marketingAnalytics: Course = {
  id: 'marketing-analytics',
  category: 'business',
  audiences: ['professionals', 'job-seekers'],
  format: 'reading',
  title: L('Applying Data Analytics in Marketing', 'تطبيق تحليلات البيانات في التسويق'),
  description: L(
    'Answer marketing questions with data: experiments and causal analysis, prediction with AI, analysing what users, firms and AI write, and customer preferences and lifetime value.',
    'أجب عن أسئلة التسويق بالبيانات: التجارب والتحليل السببي، والتنبؤ بالذكاء الاصطناعي، وتحليل ما يكتبه المستخدمون والشركات والذكاء الاصطناعي، وتفضيلات العملاء وقيمتهم مدى الحياة.',
  ),
  audience: L(
    'Marketers and analysts who want to measure what works.',
    'للمسوّقين والمحللين الذين يريدون قياس ما ينجح.',
  ),
  notice: L(
    'Educational only. Follows the outline of “Applying Data Analytics in Marketing” (University of Illinois, on Coursera), written anew; not affiliated.',
    'لأغراض تعليمية فقط. يتبع مخطط مقرر «تطبيق تحليلات البيانات في التسويق» (جامعة إلينوي، على منصة كورسيرا)، بصياغة جديدة، ودون أي ارتباط بهم.',
  ),
  groups: [
    {
      label: L('Causal analysis', 'التحليل السببي'),
      items: [{ id: 'causal', title: L('Experiments, natural experiments and difference-in-differences', 'التجارب والتجارب الطبيعية وطريقة الفروق المزدوجة') }],
    },
    {
      label: L('AI and prediction', 'الذكاء الاصطناعي والتنبؤ'),
      items: [{ id: 'prediction', title: L('Machine learning in market research, and its ethics', 'تعلّم الآلة في أبحاث السوق وأخلاقياته') }],
    },
    {
      label: L('Content analysis', 'تحليل المحتوى'),
      items: [{ id: 'content', title: L('Text from users, firms and AI, and social networks', 'نصوص المستخدمين والشركات والذكاء الاصطناعي، والشبكات الاجتماعية') }],
    },
    {
      label: L('Customer value', 'قيمة العميل'),
      items: [{ id: 'customers', title: L('Segments, conjoint analysis, lifetime value and churn', 'الشرائح والتحليل المشترك والقيمة مدى الحياة وفقدان العملاء') }],
    },
  ],
  loaders: {},
}
