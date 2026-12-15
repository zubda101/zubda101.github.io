import type { Course } from './courses'
import { financialAccountingAdvanced } from './courses/financial-accounting-advanced'
import { investmentsPerformance } from './courses/investments-performance'
import { investmentsApplications } from './courses/investments-applications'
import { corporateFinanceValue } from './courses/corporate-finance-value'
import { corporateFinanceFinancing } from './courses/corporate-finance-financing'
import { financialAnalysisIntro } from './courses/financial-analysis-intro'
import { financialAnalysisOrganizations } from './courses/financial-analysis-organizations'
import { financialAnalysisDecisions } from './courses/financial-analysis-decisions'
import { firmEconomicsMarkets } from './courses/firm-economics-markets'
import { businessData } from './courses/business-data'
import { businessStatistics } from './courses/business-statistics'
import { banking } from './courses/banking'
import { centralBanks } from './courses/central-banks'
import { marketingDigitalWorld } from './courses/marketing-digital-world'
import { customerEngagement } from './courses/customer-engagement'
import { marketingPlatformsData } from './courses/marketing-platforms-data'
import { digitalStrategyAi } from './courses/digital-strategy-ai'
import { digitalImplementation } from './courses/digital-implementation'
import { digitalMarketingCapstone } from './courses/digital-marketing-capstone'
import { developingLeader } from './courses/developing-leader'
import { teamCultures } from './courses/team-cultures'
import { designingOrganization } from './courses/designing-organization'
import { managingOrganization } from './courses/managing-organization'
import { businessStrategy } from './courses/business-strategy'
import { corporateStrategy } from './courses/corporate-strategy'
import { strategicLeadershipCapstone } from './courses/strategic-leadership-capstone'
import { appliedBusinessAnalytics } from './courses/applied-business-analytics'
import { dataStorytelling } from './courses/data-storytelling'
import { exploratoryAnalysis } from './courses/exploratory-analysis'
import { machineLearningBusiness } from './courses/machine-learning-business'
import { marketingAnalytics } from './courses/marketing-analytics'
import { accountingAnalytics } from './courses/accounting-analytics'
import { projectPlanning } from './courses/project-planning'
import { projectExecution } from './courses/project-execution'
import { innovativeOrganizations } from './courses/innovative-organizations'
import { managingInnovation } from './courses/managing-innovation'
import { creativityPerspectives } from './courses/creativity-perspectives'
import { creativeCollaboration } from './courses/creative-collaboration'
import { entrepreneurshipFoundations } from './courses/entrepreneurship-foundations'
import { entrepreneurshipLaunch } from './courses/entrepreneurship-launch'
import { globalEconomy } from './courses/global-economy'
import { globalBusiness } from './courses/global-business'
import { culturalFrameworks } from './courses/cultural-frameworks'
import { iconicBrands } from './courses/iconic-brands'
import { crossCulturalManagement } from './courses/cross-cultural-management'
import { multiculturalism } from './courses/multiculturalism'
import { managerialAccounting } from './courses/managerial-accounting'
import { managerialAccountingDecisions } from './courses/managerial-accounting-decisions'
import { operationsAnalysis } from './courses/operations-analysis'
import { qualitySupplyChain } from './courses/quality-supply-chain'
import { marketingStrategy } from './courses/marketing-strategy'
import { marketingMix } from './courses/marketing-mix'
import { ethicsCulture } from './courses/ethics-culture'
import { teamworkCreativity } from './courses/teamwork-creativity'
import { organizationalConcepts } from './courses/organizational-concepts'
import { leadershipEssentials } from './courses/leadership-essentials'
import { highPerformingTeam } from './courses/high-performing-team'
import { teamGoals } from './courses/team-goals'
import { individualGrowth } from './courses/individual-growth'
import { growAsManager } from './courses/grow-as-manager'

// Planned courses that follow the Coursera specializations the owner is taking: one course per Coursera course, each
// week of it a unit with one chapter, and no modules yet. They are kept out of the app and its first-load bundle: only
// the tests and the type-check read this list. When a course gets its first module, move it into `courses` in
// courses.ts (and offer it, or list it as a draft). Three Coursera courses of these specializations are written
// already: Financial Accounting: Foundations (accounting), Firm Level Economics: Consumer and Producer Behavior
// (firm-economics) and The Digital Marketing Revolution (digital-marketing). A course that two specializations share
// is listed under the first.
export const outlineCourses: Course[] = [
  // Financial Management (University of Illinois)
  financialAccountingAdvanced,
  investmentsPerformance,
  investmentsApplications,
  corporateFinanceValue,
  corporateFinanceFinancing,
  // Financial Analysis - Skills for Success (University of Illinois)
  financialAnalysisIntro,
  financialAnalysisOrganizations,
  financialAnalysisDecisions,
  // Managerial Economics and Business Analysis (University of Illinois)
  firmEconomicsMarkets,
  businessData,
  businessStatistics,
  banking,
  centralBanks,
  // Digital Marketing (University of Illinois)
  marketingDigitalWorld,
  customerEngagement,
  marketingPlatformsData,
  digitalStrategyAi,
  digitalImplementation,
  digitalMarketingCapstone,
  // Strategic Leadership and Management (University of Illinois)
  developingLeader,
  teamCultures,
  designingOrganization,
  managingOrganization,
  businessStrategy,
  corporateStrategy,
  strategicLeadershipCapstone,
  // Business Analytics (University of Illinois)
  appliedBusinessAnalytics,
  dataStorytelling,
  exploratoryAnalysis,
  machineLearningBusiness,
  marketingAnalytics,
  accountingAnalytics,
  // Business Value and Project Management (University of Illinois; also Financial Accounting: Foundations, which is
  // Accounting Essentials, and Financial Accounting: Advanced Topics, Designing the Organization and Managing the
  // Organization, listed above)
  projectPlanning,
  projectExecution,
  // Innovation: From Creativity to Entrepreneurship (University of Illinois)
  innovativeOrganizations,
  managingInnovation,
  creativityPerspectives,
  creativeCollaboration,
  entrepreneurshipFoundations,
  entrepreneurshipLaunch,
  // Global Challenges in Business (University of Illinois)
  globalEconomy,
  globalBusiness,
  culturalFrameworks,
  iconicBrands,
  crossCulturalManagement,
  multiculturalism,
  // Value Chain Management (University of Illinois)
  managerialAccounting,
  managerialAccountingDecisions,
  operationsAnalysis,
  qualitySupplyChain,
  marketingStrategy,
  marketingMix,
  // Professional Success Skills (University of Illinois)
  ethicsCulture,
  teamworkCreativity,
  organizationalConcepts,
  leadershipEssentials,
  // Google People Management Essentials (Google)
  highPerformingTeam,
  teamGoals,
  individualGrowth,
  growAsManager,
]
