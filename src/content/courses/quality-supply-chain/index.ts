import type { Course } from '../../courses'
import { L } from '../../helpers'

// Outline only (listed in src/content/outlines.ts, not in the app yet): follows the Coursera course “Operations
// Management: Quality and Supply Chain” (University of Illinois), part of the Value Chain Management specialization,
// one unit per week of it. Write its modules with the add-module skill.
// Overlaps with the older Operations and Supply Chain Management outline (operations).
export const qualitySupplyChain: Course = {
  id: 'quality-supply-chain',
  category: 'business',
  audiences: ['professionals', 'job-seekers'],
  format: 'reading',
  title: L('Operations Management: Quality and Supply Chain', 'إدارة العمليات: الجودة وسلسلة الإمداد'),
  description: L(
    'Make processes reliable and supply chains resilient: lean and Six Sigma, control charts and capability, supply chain strategy and the bullwhip effect, and resilience.',
    'اجعل العمليات موثوقة وسلاسل الإمداد مرنة: الإنتاج الرشيق وستة سيجما، وخرائط الضبط وقدرة العملية، واستراتيجية سلسلة الإمداد وأثر السوط، والصمود أمام الصدمات.',
  ),
  audience: L(
    'Professionals in operations, quality or supply chain roles.',
    'للعاملين في وظائف العمليات والجودة وسلاسل الإمداد.',
  ),
  notice: L(
    'Educational only. Follows the outline of “Operations Management: Quality and Supply Chain” (University of Illinois, on Coursera), written anew; not affiliated.',
    'لأغراض تعليمية فقط. يتبع مخطط مقرر «إدارة العمليات: الجودة وسلسلة الإمداد» (جامعة إلينوي، على منصة كورسيرا)، بصياغة جديدة، ودون أي ارتباط بهم.',
  ),
  groups: [
    {
      label: L('Quality and improvement', 'الجودة والتحسين'),
      items: [{ id: 'learning', title: L('Service quality, lean and Six Sigma', 'جودة الخدمة والإنتاج الرشيق وستة سيجما') }],
    },
    {
      label: L('Process control', 'ضبط العمليات'),
      items: [{ id: 'control', title: L('Control charts, capability and root causes', 'خرائط الضبط وقدرة العملية والأسباب الجذرية') }],
    },
    {
      label: L('Supply chains', 'سلاسل الإمداد'),
      items: [{ id: 'supply-chain', title: L('Strategy, contracts and the bullwhip effect', 'الاستراتيجية والعقود وأثر السوط') }],
    },
    {
      label: L('Resilience', 'الصمود'),
      items: [{ id: 'resilience', title: L('Distribution, reverse and green supply chains, and technology', 'التوزيع وسلاسل الإمداد العكسية والخضراء والتقنية') }],
    },
  ],
  loaders: {},
}
