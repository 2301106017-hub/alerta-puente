import { StatusTag } from '../data/alertaPuente';

export type ModuleId = 'm1' | 'm2' | 'm3' | 'm4';

export type VariableControlType = 'slider' | 'toggle' | 'select';

export interface StressVariableOption {
  value: string;
  label: string;
}

export interface StressVariable {
  key: keyof StressVariablesState;
  label: string;
  description: string;
  type: VariableControlType;
  moduleId: ModuleId;
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
  options?: StressVariableOption[];
}

export interface StressModule {
  id: ModuleId;
  code: string;
  title: string;
  subtitle: string;
  variables: StressVariable[];
}

export interface StressVariablesState {
  // Finanzas (M2, M3)
  cutPercent: number; // 0 - 80
  affectedScope: 'all' | '2026' | '2027' | '2028';
  disbursementDelayMonths: number; // 0 - 12
  lostFau2026: boolean;
  lostFord2027: boolean;
  lostUnvfvt2028: boolean;

  // Personas y gobernanza (M2, M4)
  vacantDireccion: boolean;
  vacantCoordinacion: boolean;
  vacantEnlace: boolean;
  vacantMeal: boolean;
  vacantDatos: boolean;
  vacantQuejas: boolean;
  directorResignation: boolean;
  undeclaredConflict: boolean;
  complaintAgainstDirector: boolean;
  collectiveComplaint: boolean;

  // Operación (M1, M3)
  demandOverCapacityPct: number; // 0 - 100 relative %
  referralWithoutAck: boolean;
  keyActorUnresponsive: boolean;
  contactChannelDown: boolean;

  // Datos y confianza (M1, M2, M4)
  dataBreachIncident: boolean;
  actorTrustLoss: boolean;
  temporaryAdmissionPause: boolean;

  // Mitigaciones (condiciones de cierre / riesgos residuales)
  mitExternalComplaintsApproved: boolean;
  mitDataProtocolTested: boolean;
  mitMinimumResourcesConfirmed: boolean;
  mitInterimFacultiesValidated: boolean;
  mitBaselineAndPilotApproved: boolean;
  mitSubstitutesDesignated: boolean;
}

export interface StressTimelineStep {
  horizon: string;
  action: string;
}

export interface StressScenario {
  id: string;
  title: string;
  shortLabel: string;
  description: string;
  moduleIds: ModuleId[];
  initialState: Partial<StressVariablesState>;
  timeline?: StressTimelineStep[];
  featuredVacancySelector?: boolean;
}

export interface StressMitigationOption {
  key: keyof StressVariablesState;
  label: string;
  closureReference: string;
  restoredPointsNote: string;
}

export interface ActivityImpactRow {
  id: string;
  year: 2026 | 2027 | 2028;
  name: string;
  priority: 1 | 2 | 3 | 4;
  plannedAmount: number;
  remainingAmount: number;
  shortfallAmount: number;
  allocationStatus: 'Cubierta' | 'Recorte parcial' | 'Suspendida / sin fondos';
}

export interface DimensionDelta {
  id: string;
  label: string;
  baseScore: number;
  simulatedScore: number;
  delta: number;
  reasons: string[];
}

export interface StressResult {
  statusLabel: StatusTag;
  scenarioTitle: string;
  isBaselineUnstressed: boolean;

  // Finanzas
  plannedTotal: number;
  remainingTotal: number;
  lostTotal: number;
  effectiveCutPercent: number;
  activityImpacts: ActivityImpactRow[];
  financialPreconditionNote: string;

  // Decisiones y efectos institucionales
  protectedItems: string[];
  reducedOrSuspendedItems: string[];
  deferredItems: string[];
  approvingAuthorities: string[];
  reviewCadence: string;

  // Alertas, riesgos y condiciones
  activatedMealAlerts: string[];
  aggravatedResidualRisks: { rank: number; title: string; severity: string }[];
  blockedConditionIds: number[];
  vacancyImpacts: { role: string; risk: string; alternative: string }[];

  // Resiliencia simulada
  baseResilience: number;
  simulatedResilience: number;
  resilienceDisclaimer: string;
  dimensionDeltas: DimensionDelta[];
  explanationNotes: string[];

  // Línea de tiempo y notas especiales
  timeline: StressTimelineStep[];
  showComplaintProcedure: boolean;
  showCollectiveResponse: boolean;
}
