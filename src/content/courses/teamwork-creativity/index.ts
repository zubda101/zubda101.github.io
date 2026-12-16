import type { Course } from '../../courses'
import { L } from '../../helpers'

// Outline only (listed in src/content/outlines.ts, not in the app yet): follows the Coursera course “Teamwork and
// Creativity” (University of Illinois), part of the Professional Success Skills specialization, one unit per week of
// it. Write its modules with the add-module skill.
// Overlaps with the two Creativity Toolkit outlines (creativity-perspectives, creative-collaboration).
export const teamworkCreativity: Course = {
  id: 'teamwork-creativity',
  category: 'careers',
  audiences: ['job-seekers', 'professionals'],
  format: 'reading',
  title: L('Teamwork and Creativity', 'العمل الجماعي والإبداع'),
  description: L(
    'Be creative alone and together: what sparks ideas, thinking tools, pitching and judging ideas, and why teams fall short of their creative promise.',
    'كن مبدعًا وحدك ومع غيرك: ما الذي يشعل الأفكار، وأدوات التفكير، وعرض الأفكار والحكم عليها، ولماذا تقصّر الفرق عن وعدها الإبداعي.',
  ),
  audience: L(
    'Job seekers and professionals who work in teams and need fresh ideas.',
    'للباحثين عن عمل والمهنيين الذين يعملون في فرق ويحتاجون إلى أفكار جديدة.',
  ),
  notice: L(
    'Educational only. Follows the outline of “Teamwork and Creativity” (University of Illinois, on Coursera), written anew; not affiliated.',
    'لأغراض تعليمية فقط. يتبع مخطط مقرر «العمل الجماعي والإبداع» (جامعة إلينوي، على منصة كورسيرا)، بصياغة جديدة، ودون أي ارتباط بهم.',
  ),
  groups: [
    {
      label: L('Being creative', 'أن تكون مبدعًا'),
      items: [{ id: 'creative', title: L('Why creativity matters and what prompts it', 'لماذا يهم الإبداع وما الذي يحفّزه') }],
    },
    {
      label: L('Thinking tools', 'أدوات التفكير'),
      items: [{ id: 'tools', title: L('Analogy, re-categorising, combining and associating', 'التشبيه وإعادة التصنيف والدمج والربط') }],
    },
    {
      label: L('Pitching ideas', 'عرض الأفكار'),
      items: [{ id: 'pitching', title: L('Influence and stories that get ideas accepted', 'التأثير والقصص التي تجعل الأفكار مقبولة') }],
    },
    {
      label: L('Evaluating ideas', 'تقييم الأفكار'),
      items: [{ id: 'evaluating', title: L('Biases in judging ideas, and how to reduce them', 'التحيزات في الحكم على الأفكار وكيف تقلّلها') }],
    },
    {
      label: L('Team creativity', 'إبداع الفريق'),
      items: [{ id: 'teams', title: L('Why teams spark ideas yet often fall short', 'لماذا تشعل الفرق الأفكار لكنها تقصّر غالبًا') }],
    },
  ],
  loaders: {},
}
