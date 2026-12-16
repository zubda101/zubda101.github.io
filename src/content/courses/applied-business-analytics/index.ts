import type { Course } from '../../courses'
import { L } from '../../helpers'

// Outline only (listed in src/content/outlines.ts, not in the app yet): follows the Coursera course “Introduction to
// Applied Business Analytics” (University of Illinois), part of the Business Analytics specialization, one unit per
// week of it. Write its modules with the add-module skill.
// Overlaps with the older Data Analysis outline (data-analysis).
export const appliedBusinessAnalytics: Course = {
  id: 'applied-business-analytics',
  category: 'careers',
  audiences: ['job-seekers', 'professionals'],
  format: 'reading',
  title: L('Introduction to Applied Business Analytics', 'مدخل إلى تحليلات الأعمال التطبيقية'),
  description: L(
    'Start solving business problems with a data language: framing questions, then exploring, cleaning and combining data in Python.',
    'ابدأ حل مشكلات العمل بلغة بيانات: صياغة الأسئلة، ثم استكشاف البيانات وتنظيفها ودمجها بلغة Python.',
  ),
  audience: L(
    'Job seekers and professionals taking their first step into analytics; no coding background needed.',
    'للباحثين عن عمل والمهنيين في خطوتهم الأولى نحو التحليلات، دون خلفية برمجية.',
  ),
  notice: L(
    'Educational only. Follows the outline of “Introduction to Applied Business Analytics” (University of Illinois, on Coursera), written anew; not affiliated.',
    'لأغراض تعليمية فقط. يتبع مخطط مقرر «مدخل إلى تحليلات الأعمال التطبيقية» (جامعة إلينوي، على منصة كورسيرا)، بصياغة جديدة، ودون أي ارتباط بهم.',
  ),
  groups: [
    {
      label: L('Getting started', 'البداية'),
      items: [{ id: 'start', title: L('A framework for analytics, and setting up Python', 'إطار للتحليل وتجهيز Python') }],
    },
    {
      label: L('Framing questions', 'صياغة الأسئلة'),
      items: [{ id: 'questions', title: L('From a business question to a data question', 'من سؤال عمل إلى سؤال بيانات') }],
    },
    {
      label: L('Exploring data', 'استكشاف البيانات'),
      items: [{ id: 'explore', title: L('Tidy data, filters, summaries and charts', 'البيانات المرتبة والتصفية والملخصات والرسوم') }],
    },
    {
      label: L('Assembling data', 'تجميع البيانات'),
      items: [{ id: 'assemble', title: L('Cleaning, reshaping and combining data', 'تنظيف البيانات وإعادة تشكيلها ودمجها') }],
    },
  ],
  loaders: {},
}
