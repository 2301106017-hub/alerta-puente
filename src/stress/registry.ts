import { ANNUAL_FUNDING, POA_ACTIVITIES, formatMXN } from '../data/alertaPuente';
import { LeverConfig, LeverKind, ShockConfig, ShockKind } from './types';

export const HORIZON_MONTHS = 36;
export const HORIZON_START_YEAR = 2026;

const MONTH_NAMES = [
  'Ene',
  'Feb',
  'Mar',
  'Abr',
  'May',
  'Jun',
  'Jul',
  'Ago',
  'Sep',
  'Oct',
  'Nov',
  'Dic',
];

export function monthLabel(monthIndex: number): string {
  if (!Number.isFinite(monthIndex) || monthIndex < 0) return 'Sin mes crítico';
  if (monthIndex >= HORIZON_MONTHS) return 'Fuera del horizonte (después de Dic 2028)';
  const year = HORIZON_START_YEAR + Math.floor(monthIndex / 12);
  return `${MONTH_NAMES[monthIndex % 12]} ${year}`;
}

export function monthShortLabel(monthIndex: number): string {
  if (monthIndex < 0 || monthIndex >= HORIZON_MONTHS) return '—';
  const year = HORIZON_START_YEAR + Math.floor(monthIndex / 12);
  return `${MONTH_NAMES[monthIndex % 12]} ${String(year).slice(2)}`;
}

export const MONTH_OPTIONS = Array.from({ length: HORIZON_MONTHS }, (_, monthIndex) => ({
  value: monthIndex,
  label: `${monthLabel(monthIndex)} · mes ${monthIndex + 1}`,
}));

export const FUNDER_OPTIONS = ANNUAL_FUNDING.map((funding) => ({
  value: String(funding.year),
  year: funding.year,
  label: `${funding.funderShort} · ${funding.year} · ${formatMXN(funding.amount)} confirmado`,
  amount: funding.amount,
  received: funding.received,
  receiptMonth: (funding.year - HORIZON_START_YEAR) * 12,
}));

export const ACTIVITY_OPTIONS = POA_ACTIVITIES.map((activity) => ({
  value: activity.id,
  label: `${activity.id} · ${activity.name} · ${activity.year} · ${formatMXN(activity.amount)}`,
  year: activity.year,
  amount: activity.amount,
  priority: activity.priority,
}));

/** Actividades de atención directa usadas por el choque de demanda. */
export const DEMAND_ACTIVITY_IDS = ['ACT-05', 'ACT-11', 'ACT-16'] as const;

/**
 * Cifras del plan de procuración ya mostradas en la vista de Fondos.
 * Se usan solo como palancas previstas en el plan, con la etiqueta
 * «previsto en el plan · supuesto a validar».
 */
export const PROCUREMENT_PLAN = {
  gap2028: 473400,
  fordExtension: 355050,
  individualDonors: 118350,
  individualDonors2027: 47340,
  fordProcurementMonths: 6,
  individualProcurementMonths: 3,
  individualInstallments: 12,
} as const;

export function createEmptyShock(id: string, kind: ShockKind = 'income'): ShockConfig {
  if (kind === 'expense') {
    return {
      id,
      kind,
      operation: 'expense-increase',
      targetId: POA_ACTIVITIES[0].id,
      value: 0,
      unit: 'percent',
      startMonth: 0,
      durationMonths: 1,
      permanent: false,
    };
  }
  if (kind === 'time') {
    return {
      id,
      kind,
      operation: 'income-delay',
      targetId: String(ANNUAL_FUNDING[0].year),
      value: 0,
      unit: 'months',
      startMonth: 0,
      durationMonths: 1,
      permanent: false,
    };
  }
  if (kind === 'demand') {
    return {
      id,
      kind,
      operation: 'demand-increase',
      targetId: 'demand-direct',
      value: 0,
      unit: 'percent',
      startMonth: 0,
      durationMonths: 1,
      permanent: false,
    };
  }
  return {
    id,
    kind: 'income',
    operation: 'income-reduction',
    targetId: String(ANNUAL_FUNDING[0].year),
    value: 0,
    unit: 'percent',
    startMonth: 0,
    durationMonths: 1,
    permanent: false,
  };
}

export function createInitialShocks(): ShockConfig[] {
  return [createEmptyShock('shock-1', 'income'), createEmptyShock('shock-2', 'expense')];
}

export function createLever(id: string, kind: LeverKind): LeverConfig {
  return {
    id,
    kind,
    enabled: false,
    targetId: POA_ACTIVITIES[0].id,
    percent: 0,
    startMonth: 0,
  };
}
