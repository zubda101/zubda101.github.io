import type { Course } from '../../courses'
import { L } from '../../helpers'

// Outline only (listed in src/content/outlines.ts, not in the app yet): follows the Coursera course “Entrepreneurship
// I: Laying the Foundation” (University of Illinois), part of the Innovation: From Creativity to Entrepreneurship
// specialization, one unit per week of it. Write its modules with the add-module skill.
// Overlaps with the older Entrepreneurship course (entrepreneurship), which has one module written.
export const entrepreneurshipFoundations: Course = {
  id: 'entrepreneurship-foundations',
  category: 'business',
  audiences: ['entrepreneurs'],
  format: 'reading',
  title: L('Entrepreneurship I: Laying the Foundation', 'ريادة الأعمال (1): وضع الأساس'),
  description: L(
    'From an idea to the shape of a venture: where ideas come from, customer discovery, founding teams and equity, and business models and value capture.',
    'من الفكرة إلى شكل المشروع: من أين تأتي الأفكار، واكتشاف العملاء، والفرق المؤسِّسة والحصص، ونماذج الأعمال واقتناص القيمة.',
  ),
  audience: L(
    'Anyone with an idea who wants to start a venture on solid ground.',
    'لكل من لديه فكرة ويريد بدء مشروعه على أساس متين.',
  ),
  notice: L(
    'Educational only. Follows the outline of “Entrepreneurship I: Laying the Foundation” (University of Illinois, on Coursera), written anew; not affiliated.',
    'لأغراض تعليمية فقط. يتبع مخطط مقرر «ريادة الأعمال (1): وضع الأساس» (جامعة إلينوي، على منصة كورسيرا)، بصياغة جديدة، ودون أي ارتباط بهم.',
  ),
  groups: [
    {
      label: L('Foundations', 'الأساسيات'),
      items: [{ id: 'foundations', title: L('Entrepreneurship as a process, and where ideas come from', 'ريادة الأعمال بوصفها عملية، ومن أين تأتي الأفكار') }],
    },
    {
      label: L('Customer discovery', 'اكتشاف العملاء'),
      items: [{ id: 'discovery', title: L('Customer problems, jobs to be done and market size', 'مشكلات العملاء والمهام التي يريدون إنجازها وحجم السوق') }],
    },
    {
      label: L('Founding teams', 'الفرق المؤسِّسة'),
      items: [{ id: 'teams', title: L('Co-founders, roles, equity and legal structure', 'الشركاء المؤسسون والأدوار والحصص والشكل القانوني') }],
    },
    {
      label: L('Business models', 'نماذج الأعمال'),
      items: [{ id: 'models', title: L('Value propositions, revenue and channels', 'عروض القيمة والإيرادات والقنوات') }],
    },
  ],
  loaders: {},
}
