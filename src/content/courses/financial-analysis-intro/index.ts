import type { Course } from '../../courses'
import { L } from '../../helpers'

// Outline only (listed in src/content/outlines.ts, not in the app yet): follows the Coursera course “Introduction to
// Financial Analysis - The ‘Why?’” (University of Illinois), part of the Financial Analysis - Skills for Success
// specialization, one unit per week of it. Write its modules with the add-module skill.
export const financialAnalysisIntro: Course = {
  id: 'financial-analysis-intro',
  category: 'careers',
  audiences: ['job-seekers', 'professionals'],
  format: 'reading',
  title: L('Introduction to Financial Analysis: The Why', 'مدخل إلى التحليل المالي: لماذا؟'),
  description: L(
    'Why financial analysis matters: the goals of a business and its managers, how accounting records what happens, and the finance basics of time value, bonds, stocks and risk.',
    'لماذا يهم التحليل المالي: أهداف المنشأة ومديريها، وكيف تسجّل المحاسبة ما يحدث، وأساسيات المالية من القيمة الزمنية للنقود إلى السندات والأسهم والمخاطرة.',
  ),
  audience: L(
    'Job seekers heading into analyst roles, and anyone new to finance.',
    'للباحثين عن عمل في وظائف التحليل، ولكل من هو جديد على المالية.',
  ),
  notice: L(
    'Educational only, not financial advice. Follows the outline of “Introduction to Financial Analysis - The ‘Why?’” (University of Illinois, on Coursera), written anew; not affiliated.',
    'لأغراض تعليمية فقط، وليس نصيحة مالية. يتبع مخطط مقرر «مدخل إلى التحليل المالي: لماذا؟» (جامعة إلينوي، على منصة كورسيرا)، بصياغة جديدة، ودون أي ارتباط بهم.',
  ),
  groups: [
    {
      label: L('What financial analysis is', 'ما التحليل المالي'),
      items: [{ id: 'what', title: L('Goals of a business, agency problems and forms of business', 'أهداف المنشأة ومشكلة الوكالة وأشكال المنشآت') }],
    },
    {
      label: L('A financial perspective', 'منظور مالي'),
      items: [{ id: 'perspective', title: L('Financial statements, transactions and journal entries', 'القوائم المالية والمعاملات وقيود اليومية') }],
    },
    {
      label: L('Finance fundamentals', 'أساسيات المالية'),
      items: [{ id: 'fundamentals', title: L('Time value of money, NPV, bonds, stocks and risk', 'القيمة الزمنية للنقود وصافي القيمة الحالية والسندات والأسهم والمخاطرة') }],
    },
  ],
  loaders: {},
}
