export type ShockKind = 'income' | 'expense' | 'time' | 'demand';

export type ShockOperation =
  | 'income-reduction'
  | 'expense-increase'
  | 'extraordinary-expense'
  | 'income-delay'
  | 'demand-increase';

export type ShockUnit = 'percent' | 'amount' | 'months';

export interface ShockConfig {
  id: string;
  kind: ShockKind;
  operation: ShockOperation;
  /** Año del financiador como texto, id de actividad o "demand-direct". */
  targetId: string;
  value: number;
  unit: ShockUnit;
  /** Mes 0 = Ene 2026; mes 35 = Dic 2028. */
  startMonth: number;
  durationMonths: number;
  permanent: boolean;
}

export type LeverKind = 'activity-reduction' | 'ford-extension' | 'individual-donors';

export interface LeverConfig {
  id: string;
  kind: LeverKind;
  enabled: boolean;
  /** Solo para activity-reduction. */
  targetId: string;
  /** Solo para activity-reduction: 0–100. */
  percent: number;
  /** Mes en que empieza la reducción o la gestión de procuración. */
  startMonth: number;
}

export type TrafficLight = 'green' | 'yellow' | 'red';

export interface MonthFlow {
  monthIndex: number;
  label: string;
  shortLabel: string;
  baseIncome: number;
  baseExpense: number;
  baseBalance: number;
  baseDeficit: number;
  income: number;
  expense: number;
  balance: number;
  deficit: number;
  unrestrictedBalance: number;
  envelopeBalances: Record<number, number>;
  envelopeDeficits: Record<number, number>;
}

export interface FlowSummary {
  totalIncome: number;
  totalExpense: number;
  closingBalance: number;
  criticalMonthIndex: number | null;
  criticalMonthLabel: string;
  peakGap: number;
  peakMonthIndex: number | null;
  peakMonthLabel: string;
  closingGap: number;
  trafficLight: TrafficLight;
}

export interface EnvelopeSummary {
  year: number;
  funder: string;
  funderShort: string;
  confirmed: number;
  receivedToday: number;
  baseIncome: number;
  scenarioIncome: number;
  baseExpense: number;
  scenarioExpense: number;
  closingBalance: number;
  peakDeficit: number;
  criticalMonthIndex: number | null;
  criticalMonthLabel: string;
}

export interface CutRecommendation {
  activityId: string;
  activityName: string;
  year: number;
  priority: number;
  originalAmount: number;
  remainingAmount: number;
  cutAmount: number;
  cutPercentOfActivity: number;
  accumulated: number;
  status: 'sin financiamiento' | 'reducida';
}

export interface ShockImpact {
  id: string;
  active: boolean;
  description: string;
  /** Monto retenido, gasto extra o meses de retraso según la operación. */
  magnitude: number;
  magnitudeLabel: string;
  note?: string;
}

export interface LeverImpact {
  id: string;
  kind: LeverKind;
  active: boolean;
  title: string;
  amount: number;
  firstMonthIndex: number | null;
  firstMonthLabel: string;
  cost: string;
  note?: string;
}

export interface StressSimulationResult {
  months: MonthFlow[];
  baseline: FlowSummary;
  scenario: FlowSummary;
  envelopes: EnvelopeSummary[];
  affectedEnvelopeYears: number[];
  cuts: CutRecommendation[];
  cutTarget: number;
  uncoveredGap: number;
  timingOnly: boolean;
  shockImpacts: ShockImpact[];
  leverImpacts: LeverImpact[];
  notes: string[];
}
