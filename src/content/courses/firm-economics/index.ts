import type { Course } from '../../courses'
import { L } from '../../helpers'

// A reading course (`format: 'reading'`), like Economics for Decision Makers: longer lessons read as one page, with
// quick checks inline. The four units follow the outline and the examples of Larry DeBrock's lectures for Firm Level
// Economics: Consumer and Producer Behavior (Gies College of Business, University of Illinois, on Coursera), written
// anew in English and Arabic: scarcity and markets, government intervention, production and costs, and the firm's
// output and shutdown decisions. From Unit 3 on, an illustrative jar-filling line carries the numbers.
export const firmEconomics: Course = {
  id: 'firm-economics',
  category: 'business',
  audiences: ['professionals', 'entrepreneurs', 'job-seekers'],
  format: 'reading',
  title: L('Firm Level Economics: Consumer and Producer Behavior', 'اقتصاد المنشأة: سلوك المستهلك والمنتج'),
  description: L(
    'How markets decide what gets made and who gets it, what happens when governments step in, and how a firm chooses how much to produce. From scarcity to the shutdown decision.',
    'كيف تقرر الأسواق ما يُنتَج ومن يحصل عليه، وماذا يحدث حين تتدخل الحكومات، وكيف تختار المنشأة كم تنتج. من الندرة إلى قرار الإغلاق.',
  ),
  audience: L(
    'Managers, founders and students who want to read a demand curve and a cost curve, and use them to decide.',
    'للمديرين ورواد الأعمال والطلاب الذين يريدون قراءة منحنى الطلب ومنحنى التكلفة واستخدامهما في اتخاذ القرار.',
  ),
  notice: L(
    'Educational only. Follows the outline of Larry DeBrock’s Firm Level Economics lectures (University of Illinois, on Coursera), written anew; not affiliated. Numbers marked as illustrations are simplified for teaching.',
    'لأغراض تعليمية فقط. يتبع مخطط محاضرات لاري ديبروك في اقتصاد المنشأة (جامعة إلينوي، على منصة كورسيرا)، بصياغة جديدة، ودون أي ارتباط بهم. والأرقام الموسومة بأنها توضيحية مبسطة للتعليم.',
  ),
  groups: [
    {
      label: L('Scarcity and markets', 'الندرة والأسواق'),
      items: [{ id: 'markets', title: L('Who gets what, and who decides?', 'من يحصل على ماذا، ومن يقرر؟') }],
    },
    {
      label: L('Government in markets', 'الحكومة في الأسواق'),
      items: [{ id: 'intervention', title: L('What happens when the government steps in?', 'ماذا يحدث حين تتدخل الحكومة؟') }],
    },
    {
      label: L('Production and costs', 'الإنتاج والتكاليف'),
      items: [{ id: 'production', title: L('What does it cost to make one more?', 'كم يكلّف إنتاج وحدة إضافية؟') }],
    },
    {
      label: L('Firm behavior', 'سلوك المنشأة'),
      items: [{ id: 'firm-behavior', title: L('How much should a firm produce, and when should it stop?', 'كم يجب أن تنتج المنشأة، ومتى تتوقف؟') }],
    },
  ],
  loaders: {
    markets: () => import('./markets').then((m) => m.markets),
    intervention: () => import('./intervention').then((m) => m.intervention),
    production: () => import('./production').then((m) => m.production),
    'firm-behavior': () => import('./firm-behavior').then((m) => m.firmBehavior),
  },
}
