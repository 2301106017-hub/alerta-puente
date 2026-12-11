import {
  ANNUAL_FUNDING,
  CRITICAL_FUNCTIONS,
  FINANCIAL_STRESS_PRECONDITION,
  POA_ACTIVITIES,
  RESILIENCE_DIMENSIONS,
  RESILIENCE_NOTE,
  RESIDUAL_RISKS,
} from '../data/alertaPuente';
import { DEFAULT_STRESS_STATE, STRESS_SCENARIOS } from './registry';
import {
  ActivityImpactRow,
  DimensionDelta,
  StressResult,
  StressTimelineStep,
  StressVariablesState,
} from './types';

function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

function finiteClamp(val: number, min: number, max: number): number {
  return Number.isFinite(val) ? clamp(val, min, max) : min;
}

const VALID_SCOPES: StressVariablesState['affectedScope'][] = [
  'all',
  '2026',
  '2027',
  '2028',
];

/**
 * Normaliza cualquier entrada (controles o parámetros de URL compartidos)
 * a rangos seguros: sin NaN/Infinity, sin recortes negativos ni >100% y
 * sin montos restantes negativos. No altera el modelo dentro de rango.
 */
function sanitizeStressState(state: StressVariablesState): StressVariablesState {
  return {
    ...state,
    cutPercent: finiteClamp(state.cutPercent, 0, 100),
    affectedScope: VALID_SCOPES.includes(state.affectedScope)
      ? state.affectedScope
      : 'all',
    disbursementDelayMonths: finiteClamp(state.disbursementDelayMonths, 0, 12),
    demandOverCapacityPct: finiteClamp(state.demandOverCapacityPct, 0, 100),
  };
}

export function runStressSimulation(
  inputState: StressVariablesState,
  scenarioId = 'simulador-libre'
): StressResult {
  const state = sanitizeStressState(inputState);
  const scenario = STRESS_SCENARIOS.find((s) => s.id === scenarioId) ?? STRESS_SCENARIOS[7];

  // 1. Calcular impacto financiero sobre actividades reales del POA
  const yearCuts: Record<2026 | 2027 | 2028, number> = {
    2026: state.lostFau2026
      ? 100
      : state.affectedScope === 'all' || state.affectedScope === '2026'
      ? state.cutPercent
      : 0,
    2027: state.lostFord2027
      ? 100
      : state.affectedScope === 'all' || state.affectedScope === '2027'
      ? state.cutPercent
      : 0,
    2028: state.lostUnvfvt2028
      ? 100
      : state.affectedScope === 'all' || state.affectedScope === '2028'
      ? state.cutPercent
      : 0,
  };

  const activityImpacts: ActivityImpactRow[] = [];
  let plannedTotal = 0;
  let remainingTotal = 0;

  ([2026, 2027, 2028] as const).forEach((yr) => {
    const yearInfo = ANNUAL_FUNDING.find((f) => f.year === yr)!;
    const yearPlanned = yearInfo.amount;
    const cutPct = yearCuts[yr];
    let availableBudget = clamp(
      Math.round(yearPlanned * (1 - finiteClamp(cutPct, 0, 100) / 100)),
      0,
      yearPlanned
    );

    plannedTotal += yearPlanned;
    remainingTotal += availableBudget;

    // Ordenar por prioridad del Módulo 1 (1 = Inmediata protegida primero, 4 = Condicionada al final)
    const yearActivities = POA_ACTIVITIES.filter((a) => a.year === yr).sort((a, b) => {
      if (a.priority !== b.priority) return a.priority - b.priority;
      return b.amount - a.amount;
    });

    for (const act of yearActivities) {
      const allocated = Math.min(act.amount, Math.max(0, availableBudget));
      availableBudget -= allocated;
      const shortfall = act.amount - allocated;

      let allocationStatus: ActivityImpactRow['allocationStatus'] = 'Cubierta';
      if (allocated === 0) {
        allocationStatus = 'Suspendida / sin fondos';
      } else if (shortfall > 0) {
        allocationStatus = 'Recorte parcial';
      }

      activityImpacts.push({
        id: act.id,
        year: act.year,
        name: act.name,
        priority: act.priority,
        plannedAmount: act.amount,
        remainingAmount: allocated,
        shortfallAmount: shortfall,
        allocationStatus,
      });
    }
  });

  // Reordenar para mostrar por año e ID natural en tablas
  activityImpacts.sort((a, b) => {
    if (a.year !== b.year) return a.year - b.year;
    return a.id.localeCompare(b.id);
  });

  const lostTotal = plannedTotal - remainingTotal;
  const effectiveCutPercent =
    plannedTotal > 0
      ? clamp(Math.round((lostTotal / plannedTotal) * 1000) / 10, 0, 100)
      : 0;

  // 2. Vacantes críticas activas
  const vacancyMap: { active: boolean; roleId: string }[] = [
    { active: state.vacantDireccion || state.directorResignation, roleId: 'direccion' },
    { active: state.vacantCoordinacion, roleId: 'coordinacion' },
    { active: state.vacantEnlace, roleId: 'enlace' },
    { active: state.vacantMeal, roleId: 'meal' },
    { active: state.vacantDatos, roleId: 'datos' },
    { active: state.vacantQuejas, roleId: 'quejas' },
  ];

  const vacancyImpacts = vacancyMap
    .filter((v) => v.active)
    .map((v) => {
      const fn = CRITICAL_FUNCTIONS.find((f) => f.id === v.roleId)!;
      return {
        role: fn.name,
        risk: fn.vacancyRisk,
        alternative: fn.temporaryAlternative,
      };
    });

  // 3. Qué se protege, qué se reduce/suspende, qué se aplaza, quién aprueba y plazo de revisión
  const protectedSet = new Set<string>();
  const reducedSet = new Set<string>();
  const deferredSet = new Set<string>();
  const approversSet = new Set<string>();
  const mealAlertsSet = new Set<string>();
  const blockedCondSet = new Set<number>([1, 2, 3, 4, 5, 6, 7, 8, 9]);

  // Desbloqueo parcial solo si se activan mitigaciones explícitas
  if (state.mitInterimFacultiesValidated) {
    blockedCondSet.delete(1);
    blockedCondSet.delete(4);
  }
  if (state.mitSubstitutesDesignated) blockedCondSet.delete(2);
  if (state.mitMinimumResourcesConfirmed) blockedCondSet.delete(3);
  if (state.mitExternalComplaintsApproved) blockedCondSet.delete(5);
  if (state.mitBaselineAndPilotApproved) {
    blockedCondSet.delete(6);
    blockedCondSet.delete(8);
  }
  if (state.mitDataProtocolTested) blockedCondSet.delete(7);
  if (state.mitMinimumResourcesConfirmed && state.mitBaselineAndPilotApproved) {
    blockedCondSet.delete(9);
  }

  // Si hay choques activos en ciertas áreas, vuelven a bloquearse aunque hubiera mitigación previa
  if (state.dataBreachIncident) {
    blockedCondSet.add(4);
    blockedCondSet.add(7);
  }
  if (state.complaintAgainstDirector || state.collectiveComplaint) {
    if (!state.mitExternalComplaintsApproved) blockedCondSet.add(5);
  }
  if (lostTotal > 0) {
    blockedCondSet.add(3);
  }

  let reviewCadence = 'Revisión mensual ordinaria y tras cada incidente (sin línea base operativa).';

  const maxYearCut = Math.max(yearCuts[2026], yearCuts[2027], yearCuts[2028]);

  if (maxYearCut >= 50 || state.temporaryAdmissionPause) {
    protectedSet.add('Custodia segura de expedientes y datos personales');
    protectedSet.add('Comunicación mínima con familias de casos activos (nunca en silencio)');
    protectedSet.add('Atención a incidentes graves y derivación responsable');
    reducedSet.add('Suspender expansión, nuevos servicios y actividades no esenciales');
    reducedSet.add('Evaluar pausa ordenada de nuevas admisiones sin capacidad segura');
    deferredSet.add('Interoperabilidad de sistemas y armonización jurídica (Prioridad 4)');
    deferredSet.add('Materiales informativos e incidencia no prioritaria (Prioridad 3)');
    approversSet.add('Consejo: aprueba continuidad parcial, pausa ordenada o transferencia');
    reviewCadence = 'Revisión inicial en 24 h; decisión formal a 30–90 días.';
    mealAlertsSet.add('Recorte de recursos');
    mealAlertsSet.add('Dependencia financiera');
  } else if (maxYearCut >= 35) {
    protectedSet.add('Funciones esenciales (comunicación mínima, custodia, incidentes graves)');
    protectedSet.add('Recepción de casos únicamente dentro de capacidad segura verificada');
    reducedSet.add('Expansión, automatización no esencial, actividades públicas y nuevos servicios');
    deferredSet.add('Desarrollo de servicios adicionales sin personal especializado');
    approversSet.add('Consejo, con plan de contingencia y límites de admisión');
    reviewCadence = 'Revisión inicial en 24–72 h; revisión mensual del POA ajustado.';
    mealAlertsSet.add('Recorte de recursos');
    mealAlertsSet.add('Dependencia financiera');
  } else if (maxYearCut > 0 || state.disbursementDelayMonths > 0) {
    protectedSet.add('Comunicación con casos activos y seguimiento prioritario');
    protectedSet.add('Custodia de datos e incidentes graves');
    reducedSet.add('Difusión, viajes no esenciales y contactos secundarios');
    deferredSet.add('Actividades complementarias de Prioridad 3 y 4 hasta confirmar liquidez');
    approversSet.add('Consejo, a propuesta de Dirección (modificaciones menores: Dirección con reporte)');
    reviewCadence = 'Revisión mensual con verificación jurídica y de salvaguardas.';
    if (maxYearCut > 0) mealAlertsSet.add('Recorte de recursos');
    if (state.disbursementDelayMonths > 0) {
      mealAlertsSet.add('Retrasos');
      mealAlertsSet.add('Dependencia financiera');
    }
  }

  if (state.directorResignation || state.vacantDireccion) {
    protectedSet.add('Convocatoria de sesión extraordinaria del Consejo y traspaso seguro de accesos');
    reducedSet.add('Compromisos nuevos o firma de convenios hasta validar facultades de interinato');
    approversSet.add('Consejo no implicado designa Dirección interina según estatutos');
    mealAlertsSet.add('Estabilidad directiva');
    mealAlertsSet.add('Vacante crítica');
    reviewCadence = '24 h activar continuidad · 72 h designar interina con límites.';
  }

  if (
    state.vacantCoordinacion ||
    state.vacantEnlace ||
    state.vacantMeal ||
    state.vacantDatos ||
    state.vacantQuejas
  ) {
    mealAlertsSet.add('Vacante crítica');
    protectedSet.add('Seguimiento mínimo de casos activos sin transferir a personal no competente');
    reducedSet.add('Límite de admisión proporcional a la capacidad real cubierta');
    approversSet.add('Dirección o Consejo según alcance de la vacante');
  }

  if (state.undeclaredConflict) {
    protectedSet.add('Recusación obligatoria de la persona implicada e integridad de registros');
    reducedSet.add('Participación de la persona señalada en cualquier decisión o investigación');
    approversSet.add('Consejo no implicado habilita; revisión externa si implica a Dirección o Consejo');
    mealAlertsSet.add('Conflictos de interés');
  }

  if (state.complaintAgainstDirector || state.collectiveComplaint) {
    protectedSet.add('Acceso irrestricto de familias al acompañamiento sin represalias');
    protectedSet.add('Canal independiente de quejas y evaluación inmediata de seguridad');
    reducedSet.add('Intervención de personas señaladas en recepción, clasificación o resolución');
    deferredSet.add('Cierre de expediente hasta contar con evidencia verificable de medidas correctivas');
    approversSet.add('Consejo no implicado autoriza; ejecuta instancia externa independiente');
    mealAlertsSet.add('Quejas');
  }

  if (state.dataBreachIncident) {
    protectedSet.add('Custodia de expedientes, preservación de registros y protección de personas');
    reducedSet.add('Suspensión inmediata de transferencias inseguras y restricción de accesos');
    deferredSet.add('Reanudación operativa (solo con evidencia de causa corregida)');
    approversSet.add('Dirección (custodia) y Consejo si hay riesgo institucional para reanudar');
    mealAlertsSet.add('Protección de datos');
    mealAlertsSet.add('Cumplimiento de protocolos');
    reviewCadence = 'Continuo e inmediato (24 h); reanudación condicionada a evidencia.';
  }

  if (state.demandOverCapacityPct > 0) {
    protectedSet.add('Casos activos ya admitidos y comunicación clara sobre límites de capacidad');
    reducedSet.add('Nuevas admisiones por encima del umbral seguro (criterio: no recibir sin capacidad)');
    approversSet.add('Coordinación de casos y Dirección conforme a criterios transparentes');
    mealAlertsSet.add('Sobrecarga');
  }

  if (state.referralWithoutAck || state.keyActorUnresponsive || state.actorTrustLoss || state.contactChannelDown) {
    protectedSet.add('Canales alternos de escalamiento y comunicación honesta de ausencia de avances');
    reducedSet.add('Derivaciones hacia actores sin canal validado ni protocolo vigente');
    if (state.referralWithoutAck) mealAlertsSet.add('Acuse de derivaciones');
    if (state.keyActorUnresponsive) mealAlertsSet.add('Protocolos vigentes');
    if (state.contactChannelDown) mealAlertsSet.add('Continuidad de comunicación');
    if (state.actorTrustLoss) mealAlertsSet.add('Continuidad percibida');
  }

  if (protectedSet.size === 0) {
    protectedSet.add('Sin choques activos: estado base del tablero 2026–2028.');
    reducedSet.add('Ninguna reducción simulada activa.');
    deferredSet.add('Inicio de casos reales pendiente de cumplir las 9 condiciones antes de operar.');
    approversSet.add('Consejo / Patronato (aprobación inicial pendiente)');
  }

  // 4. Riesgos residuales agravados
  const aggravatedResidualRisks = RESIDUAL_RISKS.filter((r) => {
    if (r.rank === 1 && (state.complaintAgainstDirector || state.collectiveComplaint || state.vacantQuejas) && !state.mitExternalComplaintsApproved) return true;
    if (r.rank === 2 && (state.dataBreachIncident || state.vacantDatos) && !state.mitDataProtocolTested) return true;
    if (r.rank === 3 && (lostTotal > 0 || state.disbursementDelayMonths > 2 || state.demandOverCapacityPct >= 30) && !state.mitMinimumResourcesConfirmed) return true;
    if (r.rank === 4 && (state.directorResignation || state.vacantDireccion || state.undeclaredConflict) && !state.mitInterimFacultiesValidated) return true;
    if (r.rank === 5 && (state.vacantMeal || state.referralWithoutAck || state.demandOverCapacityPct > 0) && !state.mitBaselineAndPilotApproved) return true;
    return false;
  }).map((r) => ({ rank: r.rank, title: r.title, severity: r.severity }));

  // 5. Cálculo transparente de Resiliencia simulada (parte de 29/100 base: 31, 34, 28, 26, 26)
  const deltasByDim: Record<string, { delta: number; reasons: string[] }> = {
    flexibilidad: { delta: 0, reasons: [] },
    poa: { delta: 0, reasons: [] },
    meal: { delta: 0, reasons: [] },
    gobernanza: { delta: 0, reasons: [] },
    crisis: { delta: 0, reasons: [] },
  };

  const applyDelta = (dim: string, pts: number, reason: string) => {
    deltasByDim[dim].delta += pts;
    deltasByDim[dim].reasons.push(`${pts > 0 ? `+${pts}` : pts} pts: ${reason}`);
  };

  // Choques financieros -> Flexibilidad y POA
  if (effectiveCutPercent >= 50) {
    applyDelta('flexibilidad', -14, `Recorte efectivo de ${effectiveCutPercent}% compromete liquidez`);
    applyDelta('poa', -12, 'Actividades clave del POA quedan sin cobertura');
  } else if (effectiveCutPercent >= 30) {
    applyDelta('flexibilidad', -9, `Recorte efectivo de ${effectiveCutPercent}% presiona funciones esenciales`);
    applyDelta('poa', -8, 'Ajuste severo en cronograma y metas del POA');
  } else if (effectiveCutPercent > 0) {
    applyDelta('flexibilidad', -4, `Recorte efectivo de ${effectiveCutPercent}% reduce margen operativo`);
    applyDelta('poa', -4, 'Requiere reasignación en POA');
  }

  if (state.disbursementDelayMonths >= 4) {
    applyDelta('flexibilidad', -5, `Retraso de desembolso de ${state.disbursementDelayMonths} meses`);
    applyDelta('poa', -4, 'Desfase en periodos relativos M1–M12');
  } else if (state.disbursementDelayMonths > 0) {
    applyDelta('flexibilidad', -2, `Retraso de desembolso de ${state.disbursementDelayMonths} mes(es)`);
  }

  // Choques de personas y gobernanza -> Gobernanza, MEAL, POA, Crisis
  if (state.directorResignation || state.vacantDireccion) {
    applyDelta('gobernanza', -9, 'Vacante o renuncia en Dirección ejecutiva');
    applyDelta('crisis', -4, 'Activa sucesión de emergencia');
  }
  if (state.undeclaredConflict) {
    applyDelta('gobernanza', -6, 'Conflicto de interés no declarado');
  }
  if (state.complaintAgainstDirector) {
    applyDelta('gobernanza', -5, 'Queja contra Dirección requiere instancia externa');
    applyDelta('crisis', -4, 'Carga de investigación imparcial');
  }
  if (state.collectiveComplaint) {
    applyDelta('crisis', -6, 'Queja colectiva de familias exige respuesta y revisión');
    applyDelta('meal', -3, 'Cuestionamiento a tiempos y continuidad percibida');
  }
  if (state.vacantCoordinacion) {
    applyDelta('crisis', -5, 'Vacante en Coordinación de casos');
  }
  if (state.vacantEnlace) {
    applyDelta('poa', -4, 'Vacante en Enlace de protocolos');
  }
  if (state.vacantMeal) {
    applyDelta('meal', -7, 'Vacante en función MEAL');
  }
  if (state.vacantDatos) {
    applyDelta('crisis', -6, 'Vacante en Protección de datos');
  }
  if (state.vacantQuejas) {
    applyDelta('gobernanza', -5, 'Sin responsable independiente de quejas');
  }

  // Operación y datos
  if (state.dataBreachIncident) {
    applyDelta('crisis', -10, 'Incidente grave de filtración o acceso indebido a datos');
    applyDelta('meal', -4, 'Falla crítica de control de protección de datos');
  }
  if (state.demandOverCapacityPct >= 50) {
    applyDelta('poa', -6, `Sobredemanda relativa de ${state.demandOverCapacityPct}%`);
    applyDelta('crisis', -4, 'Presión sobre capacidad segura de admisión');
  } else if (state.demandOverCapacityPct > 0) {
    applyDelta('poa', -3, `Sobredemanda relativa de ${state.demandOverCapacityPct}%`);
  }
  if (state.referralWithoutAck) {
    applyDelta('meal', -4, 'Derivaciones sin acuse de recibo');
  }
  if (state.keyActorUnresponsive || state.actorTrustLoss) {
    applyDelta('poa', -4, 'Falla de respuesta o pérdida de confianza de actores');
  }
  if (state.contactChannelDown) {
    applyDelta('crisis', -4, 'Canal de comunicación con familias interrumpido');
  }
  if (state.temporaryAdmissionPause) {
    applyDelta('poa', -3, 'Pausa temporal de admisiones para proteger casos activos');
  }

  // Mitigaciones (devuelven puntos en las dimensiones vinculadas)
  if (state.mitExternalComplaintsApproved) {
    applyDelta('gobernanza', 4, 'Mitigación: instancia externa de quejas aprobada y financiada');
    applyDelta('crisis', 4, 'Mitigación: canal independiente probado ante quejas');
  }
  if (state.mitDataProtocolTested) {
    applyDelta('crisis', 4, 'Mitigación: protocolo de protección de datos probado');
    applyDelta('meal', 3, 'Mitigación: controles verificables de seguridad');
  }
  if (state.mitMinimumResourcesConfirmed) {
    applyDelta('flexibilidad', 5, 'Mitigación: recursos mínimos confirmados para funciones esenciales');
    applyDelta('poa', 4, 'Mitigación: cobertura mínima asegurada');
  }
  if (state.mitInterimFacultiesValidated) {
    applyDelta('gobernanza', 4, 'Mitigación: facultades de interinidad validadas en estatutos');
  }
  if (state.mitBaselineAndPilotApproved) {
    applyDelta('meal', 4, 'Mitigación: piloto controlado y línea base MEAL aprobados');
    applyDelta('poa', 3, 'Mitigación: umbrales calibrados con datos de piloto');
  }
  if (state.mitSubstitutesDesignated) {
    applyDelta('gobernanza', 3, 'Mitigación: suplentes designados con límites de acceso');
    applyDelta('crisis', 3, 'Mitigación: continuidad ante vacantes críticas');
  }

  const dimensionDeltas: DimensionDelta[] = RESILIENCE_DIMENSIONS.map((dim) => {
    const info = deltasByDim[dim.id];
    const simulated = clamp(dim.score + info.delta, 0, 100);
    return {
      id: dim.id,
      label: dim.label,
      baseScore: dim.score,
      simulatedScore: simulated,
      delta: simulated - dim.score,
      reasons: info.reasons,
    };
  });

  const simulatedResilience =
    dimensionDeltas.length > 0
      ? clamp(
          Math.round(
            dimensionDeltas.reduce((sum, d) => sum + d.simulatedScore, 0) /
              dimensionDeltas.length
          ),
          0,
          100
        )
      : 0;

  const explanationNotes: string[] = [];
  dimensionDeltas.forEach((d) => {
    if (d.reasons.length > 0) {
      explanationNotes.push(`${d.label} (${d.baseScore} → ${d.simulatedScore}): ${d.reasons.join(' · ')}`);
    }
  });
  if (explanationNotes.length === 0) {
    explanationNotes.push(
      'Sin choques ni mitigaciones activas: se mantiene el puntaje base oficial de 29/100.'
    );
  }

  // Línea de tiempo
  let timeline: StressTimelineStep[] = scenario.timeline ? [...scenario.timeline] : [];
  if (timeline.length === 0) {
    const autoTimeline: StressTimelineStep[] = [];
    if (state.dataBreachIncident || maxYearCut >= 40 || state.directorResignation) {
      autoTimeline.push({
        horizon: '24 h',
        action: 'Activar plan de continuidad, restringir accesos si aplica y proteger expedientes.',
      });
    }
    if (state.directorResignation || state.complaintAgainstDirector || state.collectiveComplaint) {
      autoTimeline.push({
        horizon: '72 h',
        action: 'Designar interinato con límites y activar revisión independiente sin personas señaladas.',
      });
    }
    if (lostTotal > 0 || state.demandOverCapacityPct > 0) {
      autoTimeline.push({
        horizon: '30 días',
        action: 'Revisar POA según prioridades 1–4 y fijar límites transparentes de admisión.',
      });
    }
    if (maxYearCut >= 50 || (state.directorResignation && state.collectiveComplaint)) {
      autoTimeline.push({
        horizon: '90 días',
        action: 'Consejo decide operación limitada, pausa ordenada o transferencia responsable.',
      });
    }
    timeline = autoTimeline;
  }

  const isBaselineUnstressed =
    JSON.stringify(state) === JSON.stringify(DEFAULT_STRESS_STATE);

  return {
    statusLabel: 'Supuesto de estrés',
    scenarioTitle: scenario.title,
    isBaselineUnstressed,
    plannedTotal,
    remainingTotal,
    lostTotal,
    effectiveCutPercent,
    activityImpacts,
    financialPreconditionNote: FINANCIAL_STRESS_PRECONDITION,
    protectedItems: Array.from(protectedSet),
    reducedOrSuspendedItems: Array.from(reducedSet),
    deferredItems: Array.from(deferredSet),
    approvingAuthorities: Array.from(approversSet),
    reviewCadence,
    activatedMealAlerts: Array.from(mealAlertsSet),
    aggravatedResidualRisks,
    blockedConditionIds: Array.from(blockedCondSet).sort((a, b) => a - b),
    vacancyImpacts,
    baseResilience: 29,
    simulatedResilience,
    resilienceDisclaimer: `${RESILIENCE_NOTE} Puntaje simulado bajo supuesto de estrés; nunca equivale al puntaje oficial ni a desempeño operativo.`,
    dimensionDeltas,
    explanationNotes,
    timeline,
    showComplaintProcedure: state.complaintAgainstDirector || state.collectiveComplaint,
    showCollectiveResponse: state.collectiveComplaint,
  };
}

export function stateToSearchParams(
  state: StressVariablesState,
  scenarioId: string,
  moduleFilter: string
): string {
  const params = new URLSearchParams();
  if (scenarioId && scenarioId !== 'recorte-20') params.set('escenario', scenarioId);
  if (moduleFilter && moduleFilter !== 'all') params.set('modulo', moduleFilter);

  (Object.keys(DEFAULT_STRESS_STATE) as (keyof StressVariablesState)[]).forEach((key) => {
    const val = state[key];
    const def = DEFAULT_STRESS_STATE[key];
    if (val !== def) {
      params.set(key, String(val));
    }
  });
  const str = params.toString();
  return str ? `?${str}` : '';
}

export function searchParamsToState(search: string): {
  state: StressVariablesState;
  scenarioId: string;
  moduleFilter: string;
} {
  const params = new URLSearchParams(search);
  const scenarioId = params.get('escenario') || 'choque-cuadruple';
  const moduleFilter = params.get('modulo') || 'all';

  const preset = STRESS_SCENARIOS.find((s) => s.id === scenarioId);
  const baseState: StressVariablesState = {
    ...DEFAULT_STRESS_STATE,
    ...(preset?.initialState || {}),
  };

  let hasExplicitVar = false;
  (Object.keys(DEFAULT_STRESS_STATE) as (keyof StressVariablesState)[]).forEach((key) => {
    if (!params.has(key)) return;
    hasExplicitVar = true;
    const raw = params.get(key)!;
    const def = DEFAULT_STRESS_STATE[key];
    if (typeof def === 'boolean') {
      (baseState as unknown as Record<string, unknown>)[key] = raw === 'true';
    } else if (typeof def === 'number') {
      const parsed = Number(raw);
      if (Number.isFinite(parsed)) {
        (baseState as unknown as Record<string, unknown>)[key] = parsed;
      }
    } else {
      (baseState as unknown as Record<string, unknown>)[key] = raw;
    }
  });

  // Si no hay escenario en URL pero sí modulo, abrir simulador libre o recorte-20 filtrado
  const resolvedScenario = params.has('escenario')
    ? scenarioId
    : hasExplicitVar
    ? 'simulador-libre'
    : 'choque-cuadruple';

  return {
    state: sanitizeStressState(baseState),
    scenarioId: resolvedScenario,
    moduleFilter: ['all', 'm1', 'm2', 'm3', 'm4'].includes(moduleFilter)
      ? moduleFilter
      : 'all',
  };
}
