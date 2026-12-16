import type { Course } from '../../courses'
import { L } from '../../helpers'

// Outline only (listed in src/content/outlines.ts, not in the app yet): follows the Coursera course “Inferential and
// Predictive Statistics for Business” (University of Illinois), part of the Managerial Economics and Business Analysis
// specialization, one unit per week of it. Write its modules with the add-module skill.
export const businessStatistics: Course = {
  id: 'business-statistics',
  category: 'careers',
  audiences: ['job-seekers', 'professionals'],
  format: 'reading',
  title: L('Inferential and Predictive Statistics for Business', 'الإحصاء الاستدلالي والتنبؤي للأعمال'),
  description: L(
    'Test claims and predict with data: hypothesis tests, comparing two groups, and simple and multiple regression.',
    'اختبر الادعاءات وتنبأ بالبيانات: اختبارات الفرضيات، والمقارنة بين مجموعتين، والانحدار البسيط والمتعدد.',
  ),
  audience: L(
    'Analysts and managers who want to know whether a difference is real and what drives a result.',
    'للمحللين والمديرين الذين يريدون معرفة إن كان الفرق حقيقيًا وما الذي يحرّك النتيجة.',
  ),
  notice: L(
    'Educational only. Follows the outline of “Inferential and Predictive Statistics for Business” (University of Illinois, on Coursera), written anew; not affiliated.',
    'لأغراض تعليمية فقط. يتبع مخطط مقرر «الإحصاء الاستدلالي والتنبؤي للأعمال» (جامعة إلينوي، على منصة كورسيرا)، بصياغة جديدة، ودون أي ارتباط بهم.',
  ),
  groups: [
    {
      label: L('Hypothesis testing', 'اختبار الفرضيات'),
      items: [{ id: 'hypothesis', title: L('One- and two-tailed tests for means and proportions', 'الاختبارات أحادية الطرف وثنائية الطرف للمتوسطات والنسب') }],
    },
    {
      label: L('Two samples', 'عينتان'),
      items: [{ id: 'two-samples', title: L('Comparing two groups, including paired samples', 'المقارنة بين مجموعتين، ومنها العينات المزدوجة') }],
    },
    {
      label: L('Simple regression', 'الانحدار البسيط'),
      items: [{ id: 'regression', title: L('Least squares, significance and residuals', 'المربعات الصغرى والدلالة الإحصائية والبواقي') }],
    },
    {
      label: L('Multiple regression', 'الانحدار المتعدد'),
      items: [{ id: 'multiple', title: L('Several predictors and dummy variables', 'عدة متغيرات مفسِّرة والمتغيرات الوهمية') }],
    },
  ],
  loaders: {},
}
