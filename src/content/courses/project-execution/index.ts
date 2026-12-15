import type { Course } from '../../courses'
import { L } from '../../helpers'

// Outline only (listed in src/content/outlines.ts, not in the app yet): follows the Coursera course “Project Execution
// and Control” (University of Illinois), part of the Business Value and Project Management specialization, one unit per
// week of it. Write its modules with the add-module skill.
export const projectExecution: Course = {
  id: 'project-execution',
  category: 'management',
  audiences: ['professionals', 'job-seekers'],
  format: 'reading',
  title: L('Project Execution and Control', 'تنفيذ المشروعات ومراقبتها'),
  description: L(
    'Keep a project on track to the end: realistic schedules and resources, earned value, change and closure, and running Scrum sprints.',
    'حافظ على مسار المشروع حتى نهايته: جداول وموارد واقعية، والقيمة المكتسبة، والتغيير والإغلاق، وإدارة سبرنتات سكرم.',
  ),
  audience: L(
    'Project managers and team leads who deliver work on time and on budget.',
    'لمديري المشروعات وقادة الفرق الذين يسلّمون العمل في وقته وضمن ميزانيته.',
  ),
  notice: L(
    'Educational only. Follows the outline of “Project Execution and Control” (University of Illinois, on Coursera), written anew; not affiliated.',
    'لأغراض تعليمية فقط. يتبع مخطط مقرر «تنفيذ المشروعات ومراقبتها» (جامعة إلينوي، على منصة كورسيرا)، بصياغة جديدة، ودون أي ارتباط بهم.',
  ),
  groups: [
    {
      label: L('A realistic plan', 'خطة واقعية'),
      items: [{ id: 'realistic', title: L('Resource levelling, crashing, fast tracking and baselines', 'تسوية الموارد وضغط الجدول والتنفيذ المتوازي وخطوط الأساس') }],
    },
    {
      label: L('Tracking progress', 'متابعة التقدم'),
      items: [{ id: 'tracking', title: L('Earned value management and forecasting', 'إدارة القيمة المكتسبة والتنبؤ') }],
    },
    {
      label: L('Finishing well', 'الختام الجيد'),
      items: [{ id: 'closing', title: L('Status reports, change control and closing the project', 'تقارير الحالة وضبط التغيير وإغلاق المشروع') }],
    },
    {
      label: L('Scrum in action', 'سكرم عمليًا'),
      items: [{ id: 'scrum', title: L('Stand-ups, burndown charts, reviews and retrospectives', 'الاجتماعات اليومية ومخططات الإنجاز ومراجعة السبرنت واجتماع الاستعادة') }],
    },
  ],
  loaders: {},
}
