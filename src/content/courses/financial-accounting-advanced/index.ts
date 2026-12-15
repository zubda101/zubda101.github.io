import type { Course } from '../../courses'
import { L } from '../../helpers'

// Outline only (listed in src/content/outlines.ts, not in the app yet): follows the Coursera course “Financial
// Accounting: Advanced Topics” (University of Illinois), part of the Financial Management and Business Value and
// Project Management specializations, one unit per week of it. Write its modules with the add-module skill.
export const financialAccountingAdvanced: Course = {
  id: 'financial-accounting-advanced',
  category: 'business',
  audiences: ['professionals', 'job-seekers', 'entrepreneurs'],
  format: 'reading',
  title: L('Financial Accounting: Advanced Topics', 'المحاسبة المالية: موضوعات متقدمة'),
  description: L(
    'Go past the basics of the statements: long-term assets, liabilities and bonds, shareholders’ equity, and the cash flow statement.',
    'تجاوز أساسيات القوائم المالية: الأصول طويلة الأجل، والالتزامات والسندات، وحقوق المساهمين، وقائمة التدفقات النقدية.',
  ),
  audience: L(
    'The next step after Accounting Essentials, for analysts and founders who want to read a full annual report.',
    'الخطوة التالية بعد أساسيات المحاسبة، للمحللين وروّاد الأعمال الذين يريدون قراءة تقرير سنوي كامل.',
  ),
  notice: L(
    'Educational only. Follows the outline of “Financial Accounting: Advanced Topics” (University of Illinois, on Coursera), written anew; not affiliated.',
    'لأغراض تعليمية فقط. يتبع مخطط مقرر «المحاسبة المالية: موضوعات متقدمة» (جامعة إلينوي، على منصة كورسيرا)، بصياغة جديدة، ودون أي ارتباط بهم.',
  ),
  groups: [
    {
      label: L('Long-term assets', 'الأصول طويلة الأجل'),
      items: [{ id: 'long-term-assets', title: L('Buying, using up and selling long-term assets', 'شراء الأصول طويلة الأجل واستهلاكها وبيعها') }],
    },
    {
      label: L('Liabilities', 'الالتزامات'),
      items: [{ id: 'liabilities', title: L('What a company owes: short-term debts and bonds', 'ما تدين به الشركة: الديون قصيرة الأجل والسندات') }],
    },
    {
      label: L('Shareholders’ equity', 'حقوق المساهمين'),
      items: [{ id: 'equity', title: L('Issuing shares, paying dividends and earnings per share', 'إصدار الأسهم وتوزيع الأرباح وربحية السهم') }],
    },
    {
      label: L('Cash flows', 'التدفقات النقدية'),
      items: [{ id: 'cash-flows', title: L('Preparing and reading the cash flow statement', 'إعداد قائمة التدفقات النقدية وقراءتها') }],
    },
  ],
  loaders: {},
}
