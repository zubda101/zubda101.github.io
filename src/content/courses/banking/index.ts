import type { Course } from '../../courses'
import { L } from '../../helpers'

// Outline only (listed in src/content/outlines.ts, not in the app yet): follows the Coursera course “Banking and
// Financial Institutions” (University of Illinois), part of the Managerial Economics and Business Analysis
// specialization, one unit per week of it. Write its modules with the add-module skill.
export const banking: Course = {
  id: 'banking',
  category: 'business',
  audiences: ['professionals', 'job-seekers'],
  format: 'reading',
  title: L('Banking and Financial Institutions', 'المصارف والمؤسسات المالية'),
  description: L(
    'How money and banks work: payments and financial institutions, the bank business model, the risks banks carry, and why and how they are regulated.',
    'كيف تعمل النقود والمصارف: المدفوعات والمؤسسات المالية، ونموذج عمل المصرف، والمخاطر التي يتحملها، ولماذا يُنظَّم وكيف.',
  ),
  audience: L(
    'Professionals in or around finance, and anyone who wants to understand the bank behind their account.',
    'للعاملين في المالية أو حولها، ولكل من يريد فهم المصرف الذي يقف وراء حسابه.',
  ),
  notice: L(
    'Educational only, not financial advice. Follows the outline of “Banking and Financial Institutions” (University of Illinois, on Coursera), written anew; not affiliated.',
    'لأغراض تعليمية فقط، وليس نصيحة مالية. يتبع مخطط مقرر «المصارف والمؤسسات المالية» (جامعة إلينوي، على منصة كورسيرا)، بصياغة جديدة، ودون أي ارتباط بهم.',
  ),
  groups: [
    {
      label: L('Money and finance', 'النقود والتمويل'),
      items: [{ id: 'money', title: L('What money does, payments and financial markets', 'وظائف النقود والمدفوعات والأسواق المالية') }],
    },
    {
      label: L('Modern banking', 'العمل المصرفي الحديث'),
      items: [{ id: 'banking', title: L('The bank business model and its statements', 'نموذج عمل المصرف وقوائمه المالية') }],
    },
    {
      label: L('Risk and return', 'المخاطرة والعائد'),
      items: [{ id: 'risk', title: L('Bank capital, and credit, interest rate and liquidity risk', 'رأس مال المصرف، ومخاطر الائتمان وأسعار الفائدة والسيولة') }],
    },
    {
      label: L('Regulation', 'التنظيم'),
      items: [{ id: 'regulation', title: L('The safety net, stress tests, too big to fail and shadow banking', 'شبكة الأمان واختبارات الضغط والمصارف الأكبر من أن تفشل والصيرفة الموازية') }],
    },
  ],
  loaders: {},
}
