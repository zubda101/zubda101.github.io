import type { Course } from '../../courses'
import { L } from '../../helpers'

// Outline only (listed in src/content/outlines.ts, not in the app yet): follows the Coursera course “Corporate Finance
// II: Financing Investments and Managing Risk” (University of Illinois), part of the Financial Management
// specialization, one unit per week of it. Write its modules with the add-module skill.
export const corporateFinanceFinancing: Course = {
  id: 'corporate-finance-financing',
  category: 'business',
  audiences: ['professionals', 'entrepreneurs'],
  format: 'reading',
  title: L(
    'Corporate Finance II: Financing Investments and Managing Risk',
    'تمويل الشركات (2): تمويل الاستثمارات وإدارة المخاطر',
  ),
  description: L(
    'How firms pay for what they build and protect it: debt or equity, bonds and payout policy, hedging risk, and where finance meets governance and society.',
    'كيف تموّل الشركات ما تبنيه وتحميه: الدين أو حقوق الملكية، والسندات وسياسة التوزيع، والتحوط من المخاطر، والتقاء التمويل بالحوكمة والمجتمع.',
  ),
  audience: L(
    'Managers, founders and analysts who raise money or manage a firm’s risks.',
    'للمديرين وروّاد الأعمال والمحللين الذين يجمعون التمويل أو يديرون مخاطر الشركة.',
  ),
  notice: L(
    'Educational only, not financial advice. Follows the outline of “Corporate Finance II: Financing Investments and Managing Risk” (University of Illinois, on Coursera), written anew; not affiliated.',
    'لأغراض تعليمية فقط، وليس نصيحة مالية. يتبع مخطط مقرر «تمويل الشركات (2): تمويل الاستثمارات وإدارة المخاطر» (جامعة إلينوي، على منصة كورسيرا)، بصياغة جديدة، ودون أي ارتباط بهم.',
  ),
  groups: [
    {
      label: L('Capital structure', 'هيكل رأس المال'),
      items: [{ id: 'capital-structure', title: L('Debt or equity: the capital structure decision', 'الدين أو حقوق الملكية: قرار هيكل رأس المال') }],
    },
    {
      label: L('Debt and payouts', 'الديون والتوزيعات'),
      items: [{ id: 'debt-payout', title: L('Bonds, credit ratings, dividends and buybacks', 'السندات والتصنيف الائتماني وتوزيعات الأرباح وإعادة شراء الأسهم') }],
    },
    {
      label: L('Risk management', 'إدارة المخاطر'),
      items: [{ id: 'risk', title: L('Hedging with forwards and futures, or holding cash instead', 'التحوط بالعقود الآجلة والمستقبلية، أو الاحتفاظ بالنقد بديلًا') }],
    },
    {
      label: L('Finance and society', 'التمويل والمجتمع'),
      items: [{ id: 'governance', title: L('Governance, distorted investment and corruption', 'الحوكمة وتشوّه قرارات الاستثمار والفساد') }],
    },
  ],
  loaders: {},
}
