import type { Course } from '../../courses'
import { L } from '../../helpers'

export const investing: Course = {
  id: 'investing',
  category: 'business',
  audiences: ['professionals'],
  // Longer lessons read as one page (`format: 'reading'`), like the other courses: each unit's chapters keep the
  // Noor and Karim story, its activities and quick checks inline.
  format: 'reading',
  title: L('Investing Fundamentals', 'أساسيات الاستثمار'),
  description: L(
    'How investing works: compounding, risk and return, the main asset classes, diversification, costs and the mistakes that hurt investors most.',
    'كيف يعمل الاستثمار: الفائدة المركبة، والمخاطرة والعائد، وفئات الأصول الرئيسية، والتنويع، والتكاليف، والأخطاء الأكثر ضررًا بالمستثمرين.',
  ),
  audience: L(
    'Beginners who want to understand how investing works before putting money in — no prior knowledge needed. The later units go deeper, into the tools finance professionals use.',
    'للمبتدئين الذين يريدون فهم كيف يعمل الاستثمار قبل وضع أموالهم — دون معرفة مسبقة. وتتعمق الوحدات اللاحقة في الأدوات التي يستخدمها المختصون في المال.',
  ),
  notice: L(
    'Educational content only — not financial advice. It does not consider your personal situation, and every investment can lose money. For decisions about your own money, talk to a licensed financial adviser.',
    'محتوى تعليمي فقط — وليس نصيحة مالية. لا يأخذ وضعك الشخصي في الاعتبار، وكل استثمار معرّض لخسارة المال. لقرارات تخص أموالك، استشر مستشارًا ماليًا مرخّصًا.',
  ),
  groups: [
    {
      label: L('Foundations', 'الأساسيات'),
      items: [
        { id: 'basics', title: L('How investing works', 'كيف يعمل الاستثمار') },
        { id: 'asset-classes', title: L('Asset classes', 'فئات الأصول') },
        { id: 'diversification', title: L('Diversification, costs & behaviour', 'التنويع والتكاليف والسلوك') },
      ],
    },
    {
      label: L('Going deeper', 'التعمق أكثر'),
      items: [
        { id: 'valuation', title: L('Reading a company: valuation basics', 'قراءة الشركة: أساسيات التقييم') },
        { id: 'retirement', title: L('Retirement & tax-advantaged accounts', 'التقاعد والحسابات ذات المزايا الضريبية') },
        { id: 'plan', title: L('Building your investment plan', 'بناء خطتك الاستثمارية') },
      ],
    },
    {
      label: L('Markets and assets', 'الأسواق والأصول'),
      items: [
        { id: 'time-value', title: L('The time value of money', 'القيمة الزمنية للنقود') },
        { id: 'fixed-income', title: L('Bonds up close', 'السندات عن قرب') },
        { id: 'stocks-derivatives', title: L('Stocks, derivatives and alternatives', 'الأسهم والمشتقات والبدائل') },
        { id: 'trading', title: L('How markets and trading work', 'كيف تعمل الأسواق والتداول') },
      ],
    },
    {
      label: L('Portfolio science', 'علم المحافظ'),
      items: [
        { id: 'risk-return', title: L('Measuring risk and return', 'قياس المخاطرة والعائد') },
        { id: 'portfolios', title: L('Building efficient portfolios', 'بناء محافظ كفؤة') },
        { id: 'capm', title: L('CAPM and factor models', 'نموذج تسعير الأصول الرأسمالية ونماذج العوامل') },
      ],
    },
    {
      label: L('Judging and valuing', 'الحكم والتقييم'),
      items: [
        { id: 'performance', title: L('Judging a fund’s performance', 'الحكم على أداء الصندوق') },
        { id: 'company-value', title: L('Valuing a whole company', 'تقييم شركة كاملة') },
      ],
    },
  ],
  // Add a loader here (and a nav item above) when a module is written; items without one show "Soon".
  loaders: {
    basics: () => import('./basics').then((m) => m.basics),
    'asset-classes': () => import('./asset-classes').then((m) => m.assetClasses),
    diversification: () => import('./diversification').then((m) => m.diversification),
    valuation: () => import('./valuation').then((m) => m.valuation),
    retirement: () => import('./retirement').then((m) => m.retirement),
    plan: () => import('./plan').then((m) => m.plan),
    'time-value': () => import('./time-value').then((m) => m.timeValue),
    'fixed-income': () => import('./fixed-income').then((m) => m.fixedIncome),
    'stocks-derivatives': () => import('./stocks-derivatives').then((m) => m.stocksDerivatives),
    trading: () => import('./trading').then((m) => m.trading),
    'risk-return': () => import('./risk-return').then((m) => m.riskReturn),
    portfolios: () => import('./portfolios').then((m) => m.portfolios),
    capm: () => import('./capm').then((m) => m.capm),
    performance: () => import('./performance').then((m) => m.performance),
    'company-value': () => import('./company-value').then((m) => m.companyValue),
  },
}
