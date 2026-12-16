import type { Course } from '../../courses'
import { L } from '../../helpers'

// Outline only (listed in src/content/outlines.ts, not in the app yet): follows the Coursera course “Central Banks and
// Monetary Policy” (University of Illinois), part of the Managerial Economics and Business Analysis specialization, one
// unit per week of it. Write its modules with the add-module skill.
export const centralBanks: Course = {
  id: 'central-banks',
  category: 'business',
  audiences: ['professionals', 'job-seekers'],
  format: 'reading',
  title: L('Central Banks and Monetary Policy', 'البنوك المركزية والسياسة النقدية'),
  description: L(
    'How central banks steer an economy: interest rates and money markets, the tools of monetary policy, its effect on growth, jobs and inflation, and financial crises.',
    'كيف توجّه البنوك المركزية الاقتصاد: أسعار الفائدة وأسواق النقد، وأدوات السياسة النقدية، وأثرها في النمو والتوظيف والتضخم، والأزمات المالية.',
  ),
  audience: L(
    'Professionals and managers who want to read central bank news and know what it means for business.',
    'للمهنيين والمديرين الذين يريدون قراءة أخبار البنوك المركزية ومعرفة ما تعنيه للأعمال.',
  ),
  notice: L(
    'Educational only. Follows the outline of “Central Banks and Monetary Policy” (University of Illinois, on Coursera), written anew; not affiliated.',
    'لأغراض تعليمية فقط. يتبع مخطط مقرر «البنوك المركزية والسياسة النقدية» (جامعة إلينوي، على منصة كورسيرا)، بصياغة جديدة، ودون أي ارتباط بهم.',
  ),
  groups: [
    {
      label: L('Interest rates', 'أسعار الفائدة'),
      items: [{ id: 'rates', title: L('Money markets, the yield curve and securitisation', 'أسواق النقد ومنحنى العائد والتوريق') }],
    },
    {
      label: L('Monetary policy', 'السياسة النقدية'),
      items: [{ id: 'policy', title: L('How a central bank sets rates: its structure and tools', 'كيف يحدد البنك المركزي أسعار الفائدة: هيكله وأدواته') }],
    },
    {
      label: L('Effects on the economy', 'الآثار في الاقتصاد'),
      items: [{ id: 'impact', title: L('Growth, unemployment, inflation and policy rules', 'النمو والبطالة والتضخم وقواعد السياسة النقدية') }],
    },
    {
      label: L('Financial crises', 'الأزمات المالية'),
      items: [{ id: 'crises', title: L('Bank runs, the Great Depression, 2008 and the lender of last resort', 'الذعر المصرفي والكساد الكبير وأزمة 2008 والمقرض الأخير') }],
    },
  ],
  loaders: {},
}
