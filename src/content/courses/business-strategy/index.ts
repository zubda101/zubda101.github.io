import type { Course } from '../../courses'
import { L } from '../../helpers'

// Outline only (listed in src/content/outlines.ts, not in the app yet): follows the Coursera course “Business Strategy”
// (University of Illinois), part of the Strategic Leadership and Management specialization, one unit per week of it.
// Write its modules with the add-module skill.
export const businessStrategy: Course = {
  id: 'business-strategy',
  category: 'business',
  audiences: ['professionals', 'entrepreneurs', 'job-seekers'],
  format: 'reading',
  title: L('Business Strategy', 'استراتيجية الأعمال'),
  description: L(
    'How a business wins: mission and business model, the industry around it, the resources inside it, and choosing and renewing a position.',
    'كيف ينتصر العمل: الرسالة ونموذج العمل، والصناعة من حوله، والموارد داخله، واختيار الموقع التنافسي وتجديده.',
  ),
  audience: L(
    'Managers, founders and job seekers who want to think and talk about strategy.',
    'للمديرين وروّاد الأعمال والباحثين عن عمل الذين يريدون التفكير في الاستراتيجية والحديث عنها.',
  ),
  notice: L(
    'Educational only. Follows the outline of “Business Strategy” (University of Illinois, on Coursera), written anew; not affiliated.',
    'لأغراض تعليمية فقط. يتبع مخطط مقرر «استراتيجية الأعمال» (جامعة إلينوي، على منصة كورسيرا)، بصياغة جديدة، ودون أي ارتباط بهم.',
  ),
  groups: [
    {
      label: L('Leading strategically', 'القيادة الاستراتيجية'),
      items: [{ id: 'leading', title: L('Mission, vision, the business model and SWOT', 'الرسالة والرؤية ونموذج العمل وتحليل SWOT') }],
    },
    {
      label: L('External analysis', 'التحليل الخارجي'),
      items: [{ id: 'external', title: L('PESTEL, the five forces and industry change', 'تحليل PESTEL والقوى الخمس وتغير الصناعة') }],
    },
    {
      label: L('Internal analysis', 'التحليل الداخلي'),
      items: [{ id: 'internal', title: L('Resources, capabilities and competitive advantage', 'الموارد والقدرات والميزة التنافسية') }],
    },
    {
      label: L('Positioning and renewal', 'الموقع والتجديد'),
      items: [{ id: 'positioning', title: L('Generic strategies and strategic renewal', 'الاستراتيجيات العامة والتجديد الاستراتيجي') }],
    },
  ],
  loaders: {},
}
