import type { Course } from '../../courses'
import { L } from '../../helpers'

// Outline only (listed in src/content/outlines.ts, not in the app yet): follows the Coursera course “Support Individual
// Growth and Development” (Google), part of the Google People Management Essentials specialization, one unit per week
// of it. Write its modules with the add-module skill.
export const individualGrowth: Course = {
  id: 'individual-growth',
  category: 'management',
  audiences: ['professionals'],
  format: 'reading',
  title: L('Support Individual Growth and Development', 'دعم نمو الأفراد وتطورهم'),
  description: L(
    'Help each person grow: coaching, feedback with the situation-behaviour-impact model, fair performance reviews and difficult conversations.',
    'ساعد كل فرد على النمو: التوجيه، والتغذية الراجعة بنموذج الموقف والسلوك والأثر، ومراجعات الأداء العادلة، والمحادثات الصعبة.',
  ),
  audience: L(
    'People managers who coach, give feedback and run performance reviews.',
    'لمديري الأفراد الذين يوجّهون ويقدّمون التغذية الراجعة ويجرون مراجعات الأداء.',
  ),
  notice: L(
    'Educational only. Follows the outline of “Support Individual Growth and Development” (Google, on Coursera), written anew; not affiliated.',
    'لأغراض تعليمية فقط. يتبع مخطط مقرر «دعم نمو الأفراد وتطورهم» (جوجل، على منصة كورسيرا)، بصياغة جديدة، ودون أي ارتباط بهم.',
  ),
  groups: [
    {
      label: L('Coaching', 'التوجيه'),
      items: [{ id: 'coaching', title: L('Coaching techniques that develop people', 'أساليب توجيه تطوّر الأفراد') }],
    },
    {
      label: L('Feedback', 'التغذية الراجعة'),
      items: [{ id: 'feedback', title: L('The situation-behaviour-impact model', 'نموذج الموقف والسلوك والأثر') }],
    },
    {
      label: L('Performance', 'الأداء'),
      items: [{ id: 'performance', title: L('Reviews, difficult conversations and feedback for the manager', 'المراجعات والمحادثات الصعبة والتغذية الراجعة للمدير') }],
    },
  ],
  loaders: {},
}
