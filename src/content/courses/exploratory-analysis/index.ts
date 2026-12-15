import type { Course } from '../../courses'
import { L } from '../../helpers'

// Outline only (listed in src/content/outlines.ts, not in the app yet): follows the Coursera course “Tools for
// Exploratory Data Analysis in Business” (University of Illinois), part of the Business Analytics specialization, one
// unit per week of it. Write its modules with the add-module skill.
export const exploratoryAnalysis: Course = {
  id: 'exploratory-analysis',
  category: 'careers',
  audiences: ['job-seekers', 'professionals'],
  format: 'reading',
  title: L('Tools for Exploratory Data Analysis in Business', 'أدوات تحليل البيانات الاستكشافي في الأعمال'),
  description: L(
    'Get data in and look at it: the analytics mindset, then extracting, transforming and exploring data with Python, SQL and web APIs.',
    'أدخِل البيانات وانظر فيها: العقلية التحليلية، ثم استخراج البيانات وتحويلها واستكشافها باستخدام Python وSQL وواجهات الويب البرمجية.',
  ),
  audience: L(
    'Aspiring analysts who want the everyday tools of the job.',
    'للمحللين الطامحين الذين يريدون أدوات العمل اليومية.',
  ),
  notice: L(
    'Educational only. Follows the outline of “Tools for Exploratory Data Analysis in Business” (University of Illinois, on Coursera), written anew; not affiliated.',
    'لأغراض تعليمية فقط. يتبع مخطط مقرر «أدوات تحليل البيانات الاستكشافي في الأعمال» (جامعة إلينوي، على منصة كورسيرا)، بصياغة جديدة، ودون أي ارتباط بهم.',
  ),
  groups: [
    {
      label: L('The analytics mindset', 'العقلية التحليلية'),
      items: [{ id: 'mindset', title: L('Key terms and a framework for analysis', 'المصطلحات الأساسية وإطار للتحليل') }],
    },
    {
      label: L('Python', 'التحليل بلغة Python'),
      items: [{ id: 'python', title: L('Extract, transform, load and explore with Python', 'الاستخراج والتحويل والتحميل والاستكشاف بلغة Python') }],
    },
    {
      label: L('SQL', 'التحليل بلغة SQL'),
      items: [{ id: 'sql', title: L('Databases and SQL queries, also from Python', 'قواعد البيانات واستعلامات SQL، ومنها عبر Python') }],
    },
    {
      label: L('APIs', 'واجهات البرمجة'),
      items: [{ id: 'apis', title: L('Pulling data from web APIs', 'جلب البيانات من واجهات الويب البرمجية') }],
    },
  ],
  loaders: {},
}
