import type { Course } from '../../courses'
import { L } from '../../helpers'

// Outline only (listed in src/content/outlines.ts, not in the app yet): follows the Coursera course “Ethics, Culture,
// and Global Perspectives” (University of Illinois), part of the Professional Success Skills specialization, one unit
// per week of it. Write its modules with the add-module skill.
export const ethicsCulture: Course = {
  id: 'ethics-culture',
  category: 'careers',
  audiences: ['job-seekers', 'professionals'],
  format: 'reading',
  title: L('Ethics, Culture, and Global Perspectives', 'الأخلاق والثقافة والمنظورات العالمية'),
  description: L(
    'See the ethical and cultural side of business decisions: moral reasoning, stakeholder theory, globalisation and brands, cultural mindsets and culture mixing.',
    'تعرّف على الجانب الأخلاقي والثقافي لقرارات الأعمال: التفكير الأخلاقي، ونظرية أصحاب المصلحة، والعولمة والعلامات، والعقليات الثقافية ومزج الثقافات.',
  ),
  audience: L(
    'Job seekers and professionals who want to handle ethical and cultural questions at work.',
    'للباحثين عن عمل والمهنيين الذين يريدون التعامل مع المسائل الأخلاقية والثقافية في العمل.',
  ),
  notice: L(
    'Educational only. Follows the outline of “Ethics, Culture, and Global Perspectives” (University of Illinois, on Coursera), written anew; not affiliated.',
    'لأغراض تعليمية فقط. يتبع مخطط مقرر «الأخلاق والثقافة والمنظورات العالمية» (جامعة إلينوي، على منصة كورسيرا)، بصياغة جديدة، ودون أي ارتباط بهم.',
  ),
  groups: [
    {
      label: L('Ethics in business', 'الأخلاق في الأعمال'),
      items: [{ id: 'ethics', title: L('Moral reasoning and ethical theories', 'التفكير الأخلاقي والنظريات الأخلاقية') }],
    },
    {
      label: L('Stakeholders', 'أصحاب المصلحة'),
      items: [{ id: 'stakeholders', title: L('Stakeholder theory against shareholder theory', 'نظرية أصحاب المصلحة في مقابل نظرية المساهمين') }],
    },
    {
      label: L('Globalisation and brands', 'العولمة والعلامات'),
      items: [{ id: 'globalization', title: L('Globalisation, culture and brands as cultural symbols', 'العولمة والثقافة والعلامات رموزًا ثقافية') }],
    },
    {
      label: L('Cultural mindsets', 'العقليات الثقافية'),
      items: [{ id: 'mindsets', title: L('Culture as knowledge, and living with two cultures', 'الثقافة معرفةً، والعيش بثقافتين') }],
    },
    {
      label: L('Culture mixing', 'مزج الثقافات'),
      items: [{ id: 'mixing', title: L('How people react when cultures mix', 'كيف يتفاعل الناس حين تمتزج الثقافات') }],
    },
  ],
  loaders: {},
}
