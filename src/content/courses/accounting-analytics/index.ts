import type { Course } from '../../courses'
import { L } from '../../helpers'

// Outline only (listed in src/content/outlines.ts, not in the app yet): follows the Coursera course “Applying Data
// Analytics in Accounting” (University of Illinois), part of the Business Analytics specialization, one unit per week
// of it. Write its modules with the add-module skill.
export const accountingAnalytics: Course = {
  id: 'accounting-analytics',
  category: 'business',
  audiences: ['professionals', 'job-seekers'],
  format: 'reading',
  title: L('Applying Data Analytics in Accounting', 'تطبيق تحليلات البيانات في المحاسبة'),
  description: L(
    'Where analytics meets accounting: process mining and text analysis, visual checks for controls and audits, automating routine work, and data governance.',
    'حيث تلتقي التحليلات بالمحاسبة: تنقيب العمليات وتحليل النصوص، والفحص البصري للرقابة والتدقيق، وأتمتة الأعمال الروتينية، وحوكمة البيانات.',
  ),
  audience: L(
    'Accountants, auditors and analysts who want to work faster and catch more with data.',
    'للمحاسبين والمدققين والمحللين الذين يريدون العمل أسرع واكتشاف المزيد بالبيانات.',
  ),
  notice: L(
    'Educational only. Follows the outline of “Applying Data Analytics in Accounting” (University of Illinois, on Coursera), written anew; not affiliated.',
    'لأغراض تعليمية فقط. يتبع مخطط مقرر «تطبيق تحليلات البيانات في المحاسبة» (جامعة إلينوي، على منصة كورسيرا)، بصياغة جديدة، ودون أي ارتباط بهم.',
  ),
  groups: [
    {
      label: L('Analytics in accounting', 'التحليلات في المحاسبة'),
      items: [{ id: 'survey', title: L('Process mining, text analysis, the cloud and cybersecurity', 'تنقيب العمليات وتحليل النصوص والحوسبة السحابية والأمن السيبراني') }],
    },
    {
      label: L('Controls and auditing', 'الرقابة والتدقيق'),
      items: [{ id: 'controls', title: L('Visualising controls and testing them in Python', 'تصوير الضوابط واختبارها بلغة Python') }],
    },
    {
      label: L('Automation', 'الأتمتة'),
      items: [{ id: 'automation', title: L('Automating invoices, downloads, dashboards and schedules', 'أتمتة الفواتير والتنزيلات ولوحات المتابعة والجدولة') }],
    },
    {
      label: L('Data governance', 'حوكمة البيانات'),
      items: [{ id: 'governance', title: L('Governance frameworks, data integrity and version control', 'أطر الحوكمة وسلامة البيانات وإدارة الإصدارات') }],
    },
  ],
  loaders: {},
}
