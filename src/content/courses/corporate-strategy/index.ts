import type { Course } from '../../courses'
import { L } from '../../helpers'

// Outline only (listed in src/content/outlines.ts, not in the app yet): follows the Coursera course “Corporate
// Strategy” (University of Illinois), part of the Strategic Leadership and Management specialization, one unit per week
// of it. Write its modules with the add-module skill.
export const corporateStrategy: Course = {
  id: 'corporate-strategy',
  category: 'business',
  audiences: ['professionals'],
  format: 'reading',
  title: L('Corporate Strategy', 'استراتيجية الشركة'),
  description: L(
    'Decide which businesses a company should be in: its scope, mergers, sales and alliances, going global, and serving stakeholders through governance.',
    'قرّر في أي أعمال يجب أن تكون الشركة: نطاقها، والاندماج والبيع والتحالفات، والتوسع العالمي، وخدمة أصحاب المصلحة عبر الحوكمة.',
  ),
  audience: L(
    'Managers and analysts who weigh growth, acquisitions or new markets.',
    'للمديرين والمحللين الذين يوازنون بين خيارات النمو والاستحواذ والأسواق الجديدة.',
  ),
  notice: L(
    'Educational only. Follows the outline of “Corporate Strategy” (University of Illinois, on Coursera), written anew; not affiliated.',
    'لأغراض تعليمية فقط. يتبع مخطط مقرر «استراتيجية الشركة» (جامعة إلينوي، على منصة كورسيرا)، بصياغة جديدة، ودون أي ارتباط بهم.',
  ),
  groups: [
    {
      label: L('Corporate scope', 'نطاق الشركة'),
      items: [{ id: 'scope', title: L('Vertical and horizontal scope, and diversification', 'النطاق الرأسي والأفقي، والتنويع') }],
    },
    {
      label: L('Corporate deals', 'صفقات الشركات'),
      items: [{ id: 'transactions', title: L('Mergers, divestitures and alliances', 'الاندماج وبيع الوحدات والتحالفات') }],
    },
    {
      label: L('Global strategy', 'الاستراتيجية العالمية'),
      items: [{ id: 'global', title: L('Entering foreign markets and multinational strategies', 'دخول الأسواق الأجنبية واستراتيجيات الشركات متعددة الجنسيات') }],
    },
    {
      label: L('Stakeholders and governance', 'أصحاب المصلحة والحوكمة'),
      items: [{ id: 'governance', title: L('Public companies, social responsibility and governance', 'الشركات المساهمة العامة والمسؤولية الاجتماعية والحوكمة') }],
    },
  ],
  loaders: {},
}
