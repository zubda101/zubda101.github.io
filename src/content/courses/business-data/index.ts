import type { Course } from '../../courses'
import { L } from '../../helpers'

// Outline only (listed in src/content/outlines.ts, not in the app yet): follows the Coursera course “Exploring and
// Producing Data for Business Decision Making” (University of Illinois), part of the Managerial Economics and Business
// Analysis specialization, one unit per week of it. Write its modules with the add-module skill.
// Overlaps with the older Data Analysis outline (data-analysis).
export const businessData: Course = {
  id: 'business-data',
  category: 'careers',
  audiences: ['job-seekers', 'professionals'],
  format: 'reading',
  title: L(
    'Exploring and Producing Data for Business Decision Making',
    'استكشاف البيانات وإنتاجها لاتخاذ قرارات الأعمال',
  ),
  description: L(
    'The first half of business statistics: summarising data in tables and charts, descriptive statistics and the normal distribution, sampling, and confidence intervals.',
    'النصف الأول من إحصاء الأعمال: تلخيص البيانات في جداول ورسوم، والإحصاء الوصفي والتوزيع الطبيعي، والمعاينة، وفترات الثقة.',
  ),
  audience: L(
    'Managers and job seekers who need to read and produce numbers at work, with Excel.',
    'للمديرين والباحثين عن عمل الذين يحتاجون إلى قراءة الأرقام وإنتاجها في العمل باستخدام Excel.',
  ),
  notice: L(
    'Educational only. Follows the outline of “Exploring and Producing Data for Business Decision Making” (University of Illinois, on Coursera), written anew; not affiliated.',
    'لأغراض تعليمية فقط. يتبع مخطط مقرر «استكشاف البيانات وإنتاجها لاتخاذ قرارات الأعمال» (جامعة إلينوي، على منصة كورسيرا)، بصياغة جديدة، ودون أي ارتباط بهم.',
  ),
  groups: [
    {
      label: L('Summarising data', 'تلخيص البيانات'),
      items: [{ id: 'summarizing', title: L('Frequency tables, histograms and scatter plots', 'جداول التكرار والمدرجات التكرارية ومخططات الانتشار') }],
    },
    {
      label: L('Descriptive statistics', 'الإحصاء الوصفي'),
      items: [{ id: 'descriptive', title: L('Centre, spread, z-scores and the normal distribution', 'المتوسطات والتشتت والدرجات المعيارية والتوزيع الطبيعي') }],
    },
    {
      label: L('Sampling', 'المعاينة'),
      items: [{ id: 'sampling', title: L('Sampling methods and the central limit theorem', 'طرق المعاينة ونظرية النهاية المركزية') }],
    },
    {
      label: L('Inference', 'الاستدلال'),
      items: [{ id: 'inference', title: L('Confidence intervals and choosing a sample size', 'فترات الثقة واختيار حجم العينة') }],
    },
  ],
  loaders: {},
}
