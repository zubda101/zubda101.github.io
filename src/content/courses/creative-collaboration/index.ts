import type { Course } from '../../courses'
import { L } from '../../helpers'

// Outline only (listed in src/content/outlines.ts, not in the app yet): follows the Coursera course “Creativity Toolkit
// II: Creative Collaboration” (University of Illinois), part of the Innovation: From Creativity to Entrepreneurship
// specialization, one unit per week of it. Write its modules with the add-module skill.
// Overlaps with Teamwork and Creativity (teamwork-creativity), which shares several of these topics.
export const creativeCollaboration: Course = {
  id: 'creative-collaboration',
  category: 'careers',
  audiences: ['professionals', 'entrepreneurs'],
  format: 'reading',
  title: L('Creativity Toolkit II: Creative Collaboration', 'أدوات الإبداع (2): التعاون الإبداعي'),
  description: L(
    'Get ideas heard and make teams more creative: pitching with stories, judging ideas without bias, and the barriers that hold team creativity back.',
    'اجعل أفكارك مسموعة وفرقك أكثر إبداعًا: العرض بالقصص، والحكم على الأفكار دون تحيز، والعوائق التي تكبح إبداع الفرق.',
  ),
  audience: L(
    'Professionals who pitch ideas or lead brainstorming and creative teams.',
    'للمهنيين الذين يعرضون الأفكار أو يقودون جلسات العصف الذهني والفرق الإبداعية.',
  ),
  notice: L(
    'Educational only. Follows the outline of “Creativity Toolkit II: Creative Collaboration” (University of Illinois, on Coursera), written anew; not affiliated.',
    'لأغراض تعليمية فقط. يتبع مخطط مقرر «أدوات الإبداع (2): التعاون الإبداعي» (جامعة إلينوي، على منصة كورسيرا)، بصياغة جديدة، ودون أي ارتباط بهم.',
  ),
  groups: [
    {
      label: L('Pitching ideas', 'عرض الأفكار'),
      items: [{ id: 'pitching', title: L('Influence and storytelling when you pitch', 'التأثير والسرد القصصي عند العرض') }],
    },
    {
      label: L('Evaluating ideas', 'تقييم الأفكار'),
      items: [{ id: 'evaluating', title: L('The biases that kill good ideas', 'التحيزات التي تقتل الأفكار الجيدة') }],
    },
    {
      label: L('Team creativity', 'إبداع الفريق'),
      items: [{ id: 'team', title: L('Why teams promise more creativity than they deliver', 'لماذا تعد الفرق بإبداع أكثر مما تقدّم') }],
    },
    {
      label: L('Breaking the barriers', 'كسر العوائق'),
      items: [{ id: 'barriers', title: L('Norms that welcome dissent and healthy competition', 'أعراف ترحب بالاختلاف والمنافسة الصحية') }],
    },
  ],
  loaders: {},
}
