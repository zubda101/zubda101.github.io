import type { Course } from '../../courses'
import { L } from '../../helpers'

// Outline only (listed in src/content/outlines.ts, not in the app yet): follows the Coursera course “Creativity Toolkit
// I: Changing Perspectives” (University of Illinois), part of the Innovation: From Creativity to Entrepreneurship
// specialization, one unit per week of it. Write its modules with the add-module skill.
// Overlaps with Teamwork and Creativity (teamwork-creativity), which shares several of these topics.
export const creativityPerspectives: Course = {
  id: 'creativity-perspectives',
  category: 'careers',
  audiences: ['professionals', 'entrepreneurs', 'job-seekers'],
  format: 'reading',
  title: L('Creativity Toolkit I: Changing Perspectives', 'أدوات الإبداع (1): تغيير زاوية النظر'),
  description: L(
    'Learn to think differently on purpose: why creativity matters, taking apart how you see a problem, thinking tools such as analogy and combination, and places and cultures that support new ideas.',
    'تعلّم أن تفكر بطريقة مختلفة عن قصد: لماذا يهم الإبداع، وتفكيك نظرتك إلى المشكلة، وأدوات التفكير كالتشبيه والدمج، والأماكن والثقافات التي تدعم الأفكار الجديدة.',
  ),
  audience: L(
    'Anyone whose work needs new ideas, from marketers to engineers and founders.',
    'لكل من يحتاج عمله إلى أفكار جديدة، من المسوّقين إلى المهندسين وروّاد الأعمال.',
  ),
  notice: L(
    'Educational only. Follows the outline of “Creativity Toolkit I: Changing Perspectives” (University of Illinois, on Coursera), written anew; not affiliated.',
    'لأغراض تعليمية فقط. يتبع مخطط مقرر «أدوات الإبداع (1): تغيير زاوية النظر» (جامعة إلينوي، على منصة كورسيرا)، بصياغة جديدة، ودون أي ارتباط بهم.',
  ),
  groups: [
    {
      label: L('Being creative', 'أن تكون مبدعًا'),
      items: [{ id: 'being-creative', title: L('Why creativity matters and what sets it off', 'لماذا يهم الإبداع وما الذي يطلقه') }],
    },
    {
      label: L('Raw materials and end products', 'المواد الخام والنتائج'),
      items: [{ id: 'materials', title: L('Taking apart how you currently see a problem', 'تفكيك نظرتك الحالية إلى المشكلة') }],
    },
    {
      label: L('The creative journey', 'الرحلة الإبداعية'),
      items: [{ id: 'journey', title: L('Thinking tools, and keeping going after rejection', 'أدوات التفكير، والاستمرار بعد الرفض') }],
    },
    {
      label: L('Supporting creativity', 'دعم الإبداع'),
      items: [{ id: 'support', title: L('Culture, feedback, rewards and spaces', 'الثقافة والتغذية الراجعة والمكافآت والأماكن') }],
    },
  ],
  loaders: {},
}
