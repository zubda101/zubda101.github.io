import type { Course } from '../../courses'
import { L } from '../../helpers'

// Outline only (listed in src/content/outlines.ts, not in the app yet): follows the Coursera course “Organizational
// Concepts and Language” (University of Illinois), part of the Professional Success Skills specialization, one unit per
// week of it. Write its modules with the add-module skill.
export const organizationalConcepts: Course = {
  id: 'organizational-concepts',
  category: 'careers',
  audiences: ['job-seekers', 'professionals'],
  format: 'reading',
  title: L('Organizational Concepts and Language', 'مفاهيم المنظمات ولغتها'),
  description: L(
    'Speak the language of business: strategy, marketing and innovation, accounting and performance measures, analytics, and communicating with data.',
    'تحدّث لغة الأعمال: الاستراتيجية، والتسويق والابتكار، والمحاسبة ومقاييس الأداء، والتحليلات، والتواصل بالبيانات.',
  ),
  audience: L(
    'Job seekers and new employees who want the vocabulary of every department.',
    'للباحثين عن عمل والموظفين الجدد الذين يريدون مفردات كل إدارة.',
  ),
  notice: L(
    'Educational only. Follows the outline of “Organizational Concepts and Language” (University of Illinois, on Coursera), written anew; not affiliated.',
    'لأغراض تعليمية فقط. يتبع مخطط مقرر «مفاهيم المنظمات ولغتها» (جامعة إلينوي، على منصة كورسيرا)، بصياغة جديدة، ودون أي ارتباط بهم.',
  ),
  groups: [
    {
      label: L('Strategy I', 'الاستراتيجية (1)'),
      items: [{ id: 'strategy-one', title: L('Mission, vision, the business model and SWOT', 'الرسالة والرؤية ونموذج العمل وتحليل SWOT') }],
    },
    {
      label: L('Strategy II', 'الاستراتيجية (2)'),
      items: [{ id: 'strategy-two', title: L('Generic strategies, positioning and renewal', 'الاستراتيجيات العامة والتموضع والتجديد') }],
    },
    {
      label: L('Marketing and innovation', 'التسويق والابتكار'),
      items: [{ id: 'marketing', title: L('Marketing basics, the product life cycle and managing innovation', 'أساسيات التسويق ودورة حياة المنتج وإدارة الابتكار') }],
    },
    {
      label: L('Accounting and performance', 'المحاسبة والأداء'),
      items: [{ id: 'accounting', title: L('Financial statements and non-financial measures', 'القوائم المالية والمقاييس غير المالية') }],
    },
    {
      label: L('Business analytics', 'تحليلات الأعمال'),
      items: [{ id: 'analytics', title: L('The analytics mindset and the modelling pipeline', 'العقلية التحليلية ومراحل النمذجة') }],
    },
    {
      label: L('Communicating with data', 'التواصل بالبيانات'),
      items: [{ id: 'data', title: L('Charts, and planning a data story', 'الرسوم البيانية، والتخطيط لقصة البيانات') }],
    },
  ],
  loaders: {},
}
