import type { Course } from '../../courses'
import { L } from '../../helpers'

// Outline only (listed in src/content/outlines.ts, not in the app yet): follows the Coursera course “Machine Learning
// Algorithms with Python in Business Analytics” (University of Illinois), part of the Business Analytics
// specialization, one unit per week of it. Write its modules with the add-module skill.
export const machineLearningBusiness: Course = {
  id: 'machine-learning-business',
  category: 'careers',
  audiences: ['job-seekers', 'professionals'],
  format: 'reading',
  title: L(
    'Machine Learning Algorithms with Python in Business Analytics',
    'خوارزميات تعلّم الآلة بلغة Python في تحليلات الأعمال',
  ),
  description: L(
    'Predict and group with machine learning: the workflow, regression, classification and clustering, in Python.',
    'تنبأ وصنّف بتعلّم الآلة: سير العمل، والانحدار، والتصنيف، والتجميع، بلغة Python.',
  ),
  audience: L(
    'Analysts who know some Python and want to build their first models.',
    'للمحللين الذين يعرفون شيئًا من Python ويريدون بناء نماذجهم الأولى.',
  ),
  notice: L(
    'Educational only. Follows the outline of “Machine Learning Algorithms with Python in Business Analytics” (University of Illinois, on Coursera), written anew; not affiliated.',
    'لأغراض تعليمية فقط. يتبع مخطط مقرر «خوارزميات تعلّم الآلة بلغة Python في تحليلات الأعمال» (جامعة إلينوي، على منصة كورسيرا)، بصياغة جديدة، ودون أي ارتباط بهم.',
  ),
  groups: [
    {
      label: L('Machine learning', 'تعلّم الآلة'),
      items: [{ id: 'intro', title: L('The workflow, choosing an algorithm and preparing data', 'سير العمل واختيار الخوارزمية وتجهيز البيانات') }],
    },
    {
      label: L('Regression', 'الانحدار'),
      items: [{ id: 'regression', title: L('Linear and decision-tree regression', 'الانحدار الخطي وانحدار شجرة القرار') }],
    },
    {
      label: L('Classification', 'التصنيف'),
      items: [{ id: 'classification', title: L('Logistic regression, trees, nearest neighbours and the confusion matrix', 'الانحدار اللوجستي والأشجار وأقرب الجيران ومصفوفة الالتباس') }],
    },
    {
      label: L('Clustering', 'التجميع'),
      items: [{ id: 'clustering', title: L('K-means and density-based clustering', 'تجميع المتوسطات والتجميع القائم على الكثافة') }],
    },
  ],
  loaders: {},
}
