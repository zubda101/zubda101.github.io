import type { Course } from '../../courses'
import { L } from '../../helpers'

// Outline only (listed in src/content/outlines.ts, not in the app yet): follows the Coursera course “Leadership”
// (University of Illinois), part of the Professional Success Skills specialization, one unit per week of it. Write its
// modules with the add-module skill.
// Overlaps with Managing the Organization, Project Initiation and Planning, and Leading Teams: Developing as a Leader.
export const leadershipEssentials: Course = {
  id: 'leadership-essentials',
  category: 'management',
  audiences: ['job-seekers', 'professionals'],
  format: 'reading',
  title: L('Leadership: Decisions, Projects and People', 'القيادة: القرارات والمشروعات والأفراد'),
  description: L(
    'Three sides of leading at work: making decisions without falling for biases, starting and planning a project, and the fundamentals of leading people.',
    'ثلاثة جوانب للقيادة في العمل: اتخاذ القرارات دون الوقوع في التحيزات، وبدء المشروع والتخطيط له، وأساسيات قيادة الأفراد.',
  ),
  audience: L(
    'Job seekers and new team leads stepping into their first leadership role.',
    'للباحثين عن عمل وقادة الفرق الجدد في أول دور قيادي لهم.',
  ),
  notice: L(
    'Educational only. Follows the outline of “Leadership” (University of Illinois, on Coursera), written anew; not affiliated.',
    'لأغراض تعليمية فقط. يتبع مخطط مقرر «القيادة» (جامعة إلينوي، على منصة كورسيرا)، بصياغة جديدة، ودون أي ارتباط بهم.',
  ),
  groups: [
    {
      label: L('Managing the organisation', 'إدارة المنظمة'),
      items: [{ id: 'decisions', title: L('Types of decisions, biases and ethical traps', 'أنواع القرارات والتحيزات والفخاخ الأخلاقية') }],
    },
    {
      label: L('Starting a project', 'بدء المشروع'),
      items: [{ id: 'projects', title: L('Initiation, scope, the work breakdown and the team', 'البدء والنطاق وهيكل تجزئة العمل والفريق') }],
    },
    {
      label: L('Leading people', 'قيادة الأفراد'),
      items: [{ id: 'people', title: L('Self-awareness, emotional intelligence, trust and motivation', 'الوعي الذاتي والذكاء العاطفي والثقة والدافعية') }],
    },
  ],
  loaders: {},
}
