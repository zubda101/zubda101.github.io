import type { Course } from '../../courses'
import { L } from '../../helpers'

// Outline only (listed in src/content/outlines.ts, not in the app yet): follows the Coursera course “Project Initiation
// and Planning” (University of Illinois), part of the Business Value and Project Management specialization, one unit
// per week of it. Write its modules with the add-module skill.
export const projectPlanning: Course = {
  id: 'project-planning',
  category: 'management',
  audiences: ['professionals', 'job-seekers'],
  format: 'reading',
  title: L('Project Initiation and Planning', 'بدء المشروعات والتخطيط لها'),
  description: L(
    'Start a project on solid ground: the life cycle, stakeholders, scope and the work breakdown, estimates and risks, schedules with Gantt charts and the critical path, and agile planning with Scrum and Kanban.',
    'ابدأ المشروع على أرض صلبة: دورة الحياة، وأصحاب المصلحة، والنطاق وهيكل تجزئة العمل، والتقديرات والمخاطر، والجداول بمخططات جانت والمسار الحرج، والتخطيط المرن بسكرم وكانبان.',
  ),
  audience: L(
    'New project managers, team leads and anyone handed a project for the first time.',
    'لمديري المشروعات الجدد وقادة الفرق ولكل من يتسلم مشروعًا لأول مرة.',
  ),
  notice: L(
    'Educational only. Follows the outline of “Project Initiation and Planning” (University of Illinois, on Coursera), written anew; not affiliated.',
    'لأغراض تعليمية فقط. يتبع مخطط مقرر «بدء المشروعات والتخطيط لها» (جامعة إلينوي، على منصة كورسيرا)، بصياغة جديدة، ودون أي ارتباط بهم.',
  ),
  groups: [
    {
      label: L('The basics', 'الأساسيات'),
      items: [{ id: 'basics', title: L('The project life cycle, stakeholders, scope and the work breakdown', 'دورة حياة المشروع وأصحاب المصلحة والنطاق وهيكل تجزئة العمل') }],
    },
    {
      label: L('Getting going', 'الانطلاق'),
      items: [{ id: 'getting-going', title: L('Kick-off, communication, responsibilities, risks and estimates', 'الاجتماع الافتتاحي والتواصل والمسؤوليات والمخاطر والتقديرات') }],
    },
    {
      label: L('A plan for action', 'خطة للعمل'),
      items: [{ id: 'schedule', title: L('Gantt charts, the critical path and PERT', 'مخططات جانت والمسار الحرج وأسلوب PERT') }],
    },
    {
      label: L('Agile planning', 'التخطيط المرن'),
      items: [{ id: 'agile', title: L('Kanban, Scrum and sprint planning', 'كانبان وسكرم وتخطيط السبرنت') }],
    },
  ],
  loaders: {},
}
