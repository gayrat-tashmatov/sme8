import type { ModuleMeta } from '@/lib/types';

/** The six priority modules with 1 July 2026 deadline, plus 2 new propositions from international benchmarks. */
export const PRIORITY_MODULES: ModuleMeta[] = [
  {
    slug: 'comms',
    letter: 'а',
    titleKey: 'module.comms.title',
    descKey: 'module.comms.desc',
    iconName: 'MessagesSquare',
    priority: 'priority',
    phase: 'phase.wave1',
    href: '/modules/comms',
  },
  {
    slug: 'registry',
    letter: 'б',
    titleKey: 'module.registry.title',
    descKey: 'module.registry.desc',
    iconName: 'BookMarked',
    priority: 'priority',
    phase: 'phase.wave1',
    href: '/modules/registry',
  },
  {
    slug: 'ecommerce',
    letter: 'в',
    titleKey: 'module.ecommerce.title',
    descKey: 'module.ecommerce.desc',
    iconName: 'ShoppingBag',
    priority: 'priority',
    phase: 'phase.wave1',
    href: '/modules/ecommerce',
  },
  {
    slug: 'info',
    letter: 'г',
    titleKey: 'module.info.title',
    descKey: 'module.info.desc',
    iconName: 'LineChart',
    priority: 'priority',
    phase: 'phase.wave1',
    href: '/modules/info',
  },
  {
    slug: 'geo',
    letter: 'д',
    titleKey: 'module.geo.title',
    descKey: 'module.geo.desc',
    iconName: 'MapPin',
    priority: 'priority',
    phase: 'phase.wave1',
    href: '/modules/geo',
  },
  {
    slug: 'maturity',
    letter: 'е',
    titleKey: 'module.maturity.title',
    descKey: 'module.maturity.desc',
    iconName: 'Gauge',
    priority: 'priority',
    phase: 'phase.wave1',
    href: '/modules/maturity',
  },
];

/** Two new priority modules proposed from international benchmarks (мсп.рф, business.gov.au) — on-launch 01.07.2026 showcase. */
export const NEW_PRIORITY_MODULES: ModuleMeta[] = [
  {
    slug: 'nCheck',
    letter: null,
    titleKey: 'module.nCheck.title',
    descKey: 'module.nCheck.desc',
    iconName: 'ShieldCheck',
    priority: 'new-priority',
    phase: 'phase.wave1',
    href: '/modules/nCheck',
  },
  {
    slug: 'nPath',
    letter: null,
    titleKey: 'module.nPath.title',
    descKey: 'module.nPath.desc',
    iconName: 'Route',
    priority: 'new-priority',
    phase: 'phase.wave1',
    href: '/modules/nPath',
  },
];

/** Nine modules of the general queue (equally important, later timeline). */
export const QUEUE_MODULES: ModuleMeta[] = [
  {
    slug: 'qReg',
    letter: null,
    titleKey: 'module.qReg.title',
    descKey: 'module.qReg.desc',
    iconName: 'IdCard',
    priority: 'queue',
    phase: 'phase.2027Q1',
    href: '/queue/qReg',
  },
  {
    slug: 'qBiz',
    letter: null,
    titleKey: 'module.qBiz.title',
    descKey: 'module.qBiz.desc',
    iconName: 'FilePlus2',
    priority: 'queue',
    phase: 'phase.2027Q2',
    href: '/queue/qBiz',
  },
  {
    slug: 'qRep',
    letter: null,
    titleKey: 'module.qRep.title',
    descKey: 'module.qRep.desc',
    iconName: 'FileSpreadsheet',
    priority: 'queue',
    phase: 'phase.2027Q2',
    href: '/queue/qRep',
  },
  {
    slug: 'qWF',
    letter: null,
    titleKey: 'module.qWF.title',
    descKey: 'module.qWF.desc',
    iconName: 'GitBranch',
    priority: 'queue',
    phase: 'phase.2027Q3',
    href: '/queue/qWF',
  },
  {
    slug: 'qInf',
    letter: null,
    titleKey: 'module.qInf.title',
    descKey: 'module.qInf.desc',
    iconName: 'Zap',
    priority: 'queue',
    phase: 'phase.2027Q3',
    href: '/queue/qInf',
  },
  {
    slug: 'qNews',
    letter: null,
    titleKey: 'module.qNews.title',
    descKey: 'module.qNews.desc',
    iconName: 'Newspaper',
    priority: 'queue',
    phase: 'phase.2027Q4',
    href: '/queue/qNews',
  },
  {
    slug: 'qChamp',
    letter: null,
    titleKey: 'module.qChamp.title',
    descKey: 'module.qChamp.desc',
    iconName: 'Trophy',
    priority: 'queue',
    phase: 'phase.2028',
    href: '/queue/qChamp',
  },
];

/** Tenth queue module — business closure — kept in a separate list so the main queue grid stays 3×3. */
export const CLOSURE_MODULE: ModuleMeta = {
  slug: 'qClose',
  letter: null,
  titleKey: 'module.qClose.title',
  descKey: 'module.qClose.desc',
  iconName: 'LogOut',
  priority: 'queue',
  phase: 'phase.2028',
  href: '/queue/qClose',
};

/** Two new queue modules proposed from international benchmarks (мсп.рф/223-ФЗ, SBA Learning Center). */
export const NEW_QUEUE_MODULES: ModuleMeta[] = [
  {
    slug: 'nProcure',
    letter: null,
    titleKey: 'module.nProcure.title',
    descKey: 'module.nProcure.desc',
    iconName: 'Gavel',
    priority: 'new-queue',
    phase: 'phase.2027Q2',
    href: '/modules/nProcure',
  },
  {
    slug: 'nLearn',
    letter: null,
    titleKey: 'module.nLearn.title',
    descKey: 'module.nLearn.desc',
    iconName: 'GraduationCap',
    priority: 'new-queue',
    phase: 'phase.2027Q3',
    href: '/modules/nLearn',
  },
];

export const ALL_MODULES: ModuleMeta[] = [
  ...PRIORITY_MODULES,
  ...NEW_PRIORITY_MODULES,
  ...QUEUE_MODULES,
  CLOSURE_MODULE,
  ...NEW_QUEUE_MODULES,
];

export function getModuleBySlug(slug: string): ModuleMeta | undefined {
  return ALL_MODULES.find((m) => m.slug === slug);
}
