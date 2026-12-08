import type { Course } from '../../courses'
import { L } from '../../helpers'

// Longer stand-alone lessons read as one page, with quick checks inline (`format: 'reading'`), like Digital Marketing
// and Economics. The units follow an introductory financial accounting syllabus: the three statements, recording
// transactions, the core concepts and revenue recognition, then receivables and inventories. The text is written
// fresh. One running fictional business, Palm Grocery (بقالة النخلة), carries the numbers from unit to unit; real
// companies are described from their published reports, with figures rounded.
export const accounting: Course = {
  id: 'accounting',
  category: 'business',
  audiences: ['entrepreneurs', 'professionals', 'job-seekers'],
  format: 'reading',
  title: L('Accounting Essentials', 'أساسيات المحاسبة'),
  description: L(
    'Read the numbers behind any business: the three financial statements, how transactions become statements, the concepts and revenue rules behind them, and receivables and inventories in a real retailer.',
    'اقرأ الأرقام وراء أي عمل: القوائم المالية الثلاث، وكيف تتحول المعاملات إلى قوائم، والمفاهيم وقواعد الإيراد التي تحكمها، والذمم المدينة والمخزون في شركة تجزئة حقيقية.',
  ),
  audience: L(
    'Founders, employees and students who want to read and build financial statements with confidence, with no accounting background.',
    'لروّاد الأعمال والموظفين والطلاب الذين يريدون قراءة القوائم المالية وإعدادها بثقة، دون خلفية محاسبية.',
  ),
  notice: L(
    'Educational only. Palm Grocery is fictional and its figures are illustrations; real companies are described from their published annual reports, with figures rounded. Tax is left out of the examples to keep them simple.',
    'لأغراض تعليمية فقط. بقالة النخلة خيالية وأرقامها توضيحية، والشركات الحقيقية موصوفة من تقاريرها السنوية المنشورة بأرقام مقرّبة. أُغفلت الضرائب في الأمثلة تبسيطًا لها.',
  ),
  groups: [
    {
      label: L('The language of business', 'لغة الأعمال'),
      items: [{ id: 'statements', title: L('Introduction to financial accounting', 'مدخل إلى المحاسبة المالية') }],
    },
    {
      label: L('From transactions to statements', 'من المعاملات إلى القوائم'),
      items: [{ id: 'recording', title: L('Recording transactions and preparing statements', 'تسجيل المعاملات وإعداد القوائم المالية') }],
    },
    {
      label: L('The rules behind the numbers', 'القواعد وراء الأرقام'),
      items: [{ id: 'concepts', title: L('Accounting concepts and revenue recognition', 'المفاهيم المحاسبية والاعتراف بالإيراد') }],
    },
    {
      label: L('Short-term assets', 'الأصول قصيرة الأجل'),
      items: [{ id: 'short-term-assets', title: L('Receivables and inventories', 'الذمم المدينة والمخزون') }],
    },
  ],
  loaders: {
    statements: () => import('./statements').then((m) => m.statements),
    recording: () => import('./recording').then((m) => m.recording),
    concepts: () => import('./concepts').then((m) => m.concepts),
    'short-term-assets': () => import('./short-term-assets').then((m) => m.shortTermAssets),
  },
}
