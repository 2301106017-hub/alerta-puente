import {
  StressMitigationOption,
  StressModule,
  StressScenario,
  StressVariablesState,
} from './types';
import { QUADRUPLE_SHOCK_TIMELINE } from '../data/alertaPuente';

export const DEFAULT_STRESS_STATE: StressVariablesState = {
  cutPercent: 0,
  affectedScope: 'all',
  disbursementDelayMonths: 0,
  lostFau2026: false,
  lostFord2027: false,
  lostUnvfvt2028: false,

  vacantDireccion: false,
  vacantCoordinacion: false,
  vacantEnlace: false,
  vacantMeal: false,
  vacantDatos: false,
  vacantQuejas: false,
  directorResignation: false,
  undeclaredConflict: false,
  complaintAgainstDirector: false,
  collectiveComplaint: false,

  demandOverCapacityPct: 0,
  referralWithoutAck: false,
  keyActorUnresponsive: false,
  contactChannelDown: false,

  dataBreachIncident: false,
  actorTrustLoss: false,
  temporaryAdmissionPause: false,

  mitExternalComplaintsApproved: false,
  mitDataProtocolTested: false,
  mitMinimumResourcesConfirmed: false,
  mitInterimFacultiesValidated: false,
  mitBaselineAndPilotApproved: false,
  mitSubstitutesDesignated: false,
};

export const STRESS_MODULES: StressModule[] = [
  {
    id: 'm1',
    code: 'Módulo 1',
    title: 'Árbol de soluciones y operación',
    subtitle: 'Capacidad de recepción, derivaciones, acuses y continuidad de canales',
    variables: [
      {
        key: 'demandOverCapacityPct',
        label: 'Sobredemanda relativa sobre capacidad (%)',
        description:
          'Exceso porcentual relativo de solicitudes respecto a la capacidad segura (sin cifras absolutas inventadas).',
        type: 'slider',
        moduleId: 'm1',
        min: 0,
        max: 100,
        step: 10,
        unit: '%',
      },
      {
        key: 'referralWithoutAck',
        label: 'Derivación sin acuse de recibo',
        description: 'Actores receptores no confirman recepción dentro del plazo esperado.',
        type: 'toggle',
        moduleId: 'm1',
      },
      {
        key: 'keyActorUnresponsive',
        label: 'Actor clave que no responde',
        description: 'Bloqueo de contraparte prioritaria que activa escalamiento alterno.',
        type: 'toggle',
        moduleId: 'm1',
      },
      {
        key: 'contactChannelDown',
        label: 'Canal de contacto caído',
        description: 'Interrupción temporal del canal seguro hacia familias o enlaces.',
        type: 'toggle',
        moduleId: 'm1',
      },
    ],
  },
  {
    id: 'm2',
    code: 'Módulo 2',
    title: 'Planeación estratégica y funciones críticas',
    subtitle: 'Vacantes en las 6 funciones críticas, confianza de actores y protección de datos',
    variables: [
      {
        key: 'vacantDireccion',
        label: 'Vacante: Dirección ejecutiva',
        description: 'Riesgo de parálisis de decisiones y autoridad ambigua.',
        type: 'toggle',
        moduleId: 'm2',
      },
      {
        key: 'vacantCoordinacion',
        label: 'Vacante: Coordinación de casos',
        description: 'Riesgo de pérdida de seguimiento y comunicación con familias.',
        type: 'toggle',
        moduleId: 'm2',
      },
      {
        key: 'vacantEnlace',
        label: 'Vacante: Enlace de protocolos',
        description: 'Riesgo de derivaciones sin canal claro.',
        type: 'toggle',
        moduleId: 'm2',
      },
      {
        key: 'vacantMeal',
        label: 'Vacante: MEAL',
        description: 'Riesgo de tomar decisiones sin evidencia ni línea base.',
        type: 'toggle',
        moduleId: 'm2',
      },
      {
        key: 'vacantDatos',
        label: 'Vacante: Protección de datos',
        description: 'Riesgo de exposición de información sensible.',
        type: 'toggle',
        moduleId: 'm2',
      },
      {
        key: 'vacantQuejas',
        label: 'Vacante: Quejas independiente',
        description: 'Riesgo de quejas gestionadas por la persona señalada.',
        type: 'toggle',
        moduleId: 'm2',
      },
      {
        key: 'actorTrustLoss',
        label: 'Pérdida de confianza de actores',
        description: 'Retiro o enfriamiento de cooperación voluntaria de contrapartes.',
        type: 'toggle',
        moduleId: 'm2',
      },
    ],
  },
  {
    id: 'm3',
    code: 'Módulo 3',
    title: 'Planeación operativa anual (POA) y finanzas',
    subtitle: 'Recortes presupuestales, retrasos de liquidez y pérdida de financiadores',
    variables: [
      {
        key: 'cutPercent',
        label: 'Recorte presupuestal (%)',
        description: 'Reducción porcentual aplicada sobre los montos planeados del POA.',
        type: 'slider',
        moduleId: 'm3',
        min: 0,
        max: 80,
        step: 5,
        unit: '%',
      },
      {
        key: 'affectedScope',
        label: 'Alcance del recorte por año',
        description: 'Selecciona si el ajuste afecta el trienio completo o un año específico.',
        type: 'select',
        moduleId: 'm3',
        options: [
          { value: 'all', label: 'Los tres años (2026–2028)' },
          { value: '2026', label: 'Solo 2026 · FAU-AL (POA 1)' },
          { value: '2027', label: 'Solo 2027 · Ford Foundation (POA 2)' },
          { value: '2028', label: 'Solo 2028 · UNVFVT (POA 3)' },
        ],
      },
      {
        key: 'disbursementDelayMonths',
        label: 'Retraso del desembolso (meses)',
        description: 'Demora en liquidez efectiva respecto al inicio relativo M1.',
        type: 'slider',
        moduleId: 'm3',
        min: 0,
        max: 12,
        step: 1,
        unit: ' m',
      },
      {
        key: 'lostFau2026',
        label: 'Pérdida total: FAU-AL (2026)',
        description: 'Pérdida completa del financiamiento del Año 1 ($2,867,400 MXN).',
        type: 'toggle',
        moduleId: 'm3',
      },
      {
        key: 'lostFord2027',
        label: 'Pérdida total: Ford Foundation (2027)',
        description: 'Pérdida completa del financiamiento del Año 2 ($2,016,000 MXN).',
        type: 'toggle',
        moduleId: 'm3',
      },
      {
        key: 'lostUnvfvt2028',
        label: 'Pérdida total: UNVFVT (2028)',
        description: 'Pérdida completa del financiamiento del Año 3 ($2,394,000 MXN).',
        type: 'toggle',
        moduleId: 'm3',
      },
    ],
  },
  {
    id: 'm4',
    code: 'Módulo 4',
    title: 'Gobernanza, ética, datos y continuidad',
    subtitle: 'Crisis directivas, conflictos de interés, quejas e incidentes de seguridad',
    variables: [
      {
        key: 'directorResignation',
        label: 'Renuncia de Dirección',
        description: 'Activa sucesión temporal en 7 pasos y revisión del Consejo.',
        type: 'toggle',
        moduleId: 'm4',
      },
      {
        key: 'undeclaredConflict',
        label: 'Conflicto de interés no declarado',
        description: 'Activa recusación obligatoria y revisión externa.',
        type: 'toggle',
        moduleId: 'm4',
      },
      {
        key: 'complaintAgainstDirector',
        label: 'Queja contra Dirección',
        description: 'Consejo no implicado habilita; instancia externa ejecuta.',
        type: 'toggle',
        moduleId: 'm4',
      },
      {
        key: 'collectiveComplaint',
        label: 'Queja colectiva de familias',
        description: 'Activa canal independiente, revisión de tiempos y respuesta institucional.',
        type: 'toggle',
        moduleId: 'm4',
      },
      {
        key: 'dataBreachIncident',
        label: 'Incidente de filtración o acceso indebido a datos',
        description: 'Restricción inmediata de accesos, freno a transferencias y peritaje externo.',
        type: 'toggle',
        moduleId: 'm4',
      },
      {
        key: 'temporaryAdmissionPause',
        label: 'Suspensión temporal de admisiones',
        description: 'Pausa ordenada de nuevos ingresos mientras se restablece capacidad segura.',
        type: 'toggle',
        moduleId: 'm4',
      },
    ],
  },
];

export const STRESS_MITIGATIONS: StressMitigationOption[] = [
  {
    key: 'mitExternalComplaintsApproved',
    label: 'Instancia externa de quejas aprobada y financiada',
    closureReference: 'Riesgo residual #1 · Condición antes de operar #5',
    restoredPointsNote: '+4 pts en Gobernanza y Crisis',
  },
  {
    key: 'mitDataProtocolTested',
    label: 'Protocolo de datos probado y validado jurídicamente',
    closureReference: 'Riesgo residual #2 · Condiciones #4 y #7',
    restoredPointsNote: '+4 pts en Crisis y MEAL',
  },
  {
    key: 'mitMinimumResourcesConfirmed',
    label: 'Recursos mínimos confirmados para funciones esenciales',
    closureReference: 'Riesgo residual #3 · Condición #3',
    restoredPointsNote: '+4 pts en Flexibilidad financiera y POA',
  },
  {
    key: 'mitInterimFacultiesValidated',
    label: 'Facultades de interinidad validadas en estatutos',
    closureReference: 'Riesgo residual #4 · Condiciones #1 y #4',
    restoredPointsNote: '+3 pts en Gobernanza y sucesión',
  },
  {
    key: 'mitBaselineAndPilotApproved',
    label: 'Piloto controlado y línea base MEAL aprobados',
    closureReference: 'Riesgo residual #5 · Condiciones #6 y #8',
    restoredPointsNote: '+3 pts en MEAL y POA',
  },
  {
    key: 'mitSubstitutesDesignated',
    label: 'Titulares y suplentes designados con límites de acceso',
    closureReference: 'Condición antes de operar #2',
    restoredPointsNote: '+3 pts en Gobernanza y Crisis',
  },
];

export const STRESS_SCENARIOS: StressScenario[] = [
  {
    id: 'recorte-20',
    title: 'Recorte −20%',
    shortLabel: 'Recorte −20%',
    description:
      'Reducción moderada: se protege comunicación con casos activos, custodia, incidentes graves y seguimiento; se reduce difusión, viajes y contactos secundarios.',
    moduleIds: ['m2', 'm3'],
    initialState: {
      cutPercent: 20,
      affectedScope: 'all',
    },
    timeline: [
      { horizon: 'Inmediato', action: 'Dirección propone ajuste y verificación jurídica de obligaciones.' },
      { horizon: 'Revisión mensual', action: 'Consejo aprueba recorte −20% y revisa carga mensualmente.' },
    ],
  },
  {
    id: 'recorte-40',
    title: 'Recorte −40%',
    shortLabel: 'Recorte −40%',
    description:
      'Reducción severa: se protegen funciones esenciales y recepción solo dentro de capacidad segura; se reduce expansión, automatización y nuevos servicios.',
    moduleIds: ['m2', 'm3'],
    initialState: {
      cutPercent: 40,
      affectedScope: 'all',
    },
    timeline: [
      { horizon: '24 h', action: 'Evaluar capacidad segura de recepción y proteger expedientes activos.' },
      { horizon: 'Mensual', action: 'Consejo aprueba plan de contingencia y límites de admisión.' },
    ],
  },
  {
    id: 'recorte-60',
    title: 'Recorte −60%',
    shortLabel: 'Recorte −60%',
    description:
      'Estrés financiero extremo: custodia segura, comunicación mínima, incidentes graves y derivación responsable; se suspende expansión y se evalúa pausa de admisiones.',
    moduleIds: ['m1', 'm2', 'm3'],
    initialState: {
      cutPercent: 60,
      affectedScope: 'all',
      temporaryAdmissionPause: true,
    },
    timeline: [
      { horizon: '24 h', action: 'Activar custodia segura y comunicación mínima; frenar nuevas admisiones.' },
      { horizon: '30 días', action: 'Consejo decide continuidad parcial, pausa ordenada o transferencia.' },
    ],
  },
  {
    id: 'choque-cuadruple',
    title: 'Choque simultáneo cuádruple (informe)',
    shortLabel: 'Choque cuádruple',
    description:
      'Escenario del informe (sección 4.7): recorte del 40% tras 18 meses + renuncia de Dirección por conflicto no declarado + sin personal especializado + queja colectiva.',
    moduleIds: ['m1', 'm2', 'm3', 'm4'],
    initialState: {
      cutPercent: 40,
      affectedScope: 'all',
      directorResignation: true,
      vacantDireccion: true,
      vacantDatos: true,
      vacantCoordinacion: true,
      undeclaredConflict: true,
      collectiveComplaint: true,
    },
    timeline: QUADRUPLE_SHOCK_TIMELINE,
  },
  {
    id: 'vacante-unica',
    title: 'Vacante crítica única',
    shortLabel: 'Vacante crítica',
    description:
      'Selecciona cualquiera de las 6 funciones críticas para evaluar su riesgo específico y la alternativa temporal permitida sin operar sin respaldo.',
    moduleIds: ['m2', 'm4'],
    featuredVacancySelector: true,
    initialState: {
      vacantCoordinacion: true,
    },
    timeline: [
      { horizon: 'Paso 1–2', action: 'Comunicar y documentar vacante; Consejo verifica y convoca sesión.' },
      { horizon: 'Paso 3–5', action: 'Designar suplencia/interinato temporal, traspaso seguro e informar.' },
    ],
  },
  {
    id: 'incidente-datos',
    title: 'Incidente de datos',
    shortLabel: 'Incidente datos',
    description:
      'Filtración o acceso indebido: restringe accesos, detiene transferencias inseguras, activa protocolo de incidente y especialista externo; reanudación solo con evidencia.',
    moduleIds: ['m1', 'm2', 'm4'],
    initialState: {
      dataBreachIncident: true,
      temporaryAdmissionPause: true,
    },
    timeline: [
      { horizon: 'Inmediato', action: 'Restringir accesos y detener transferencias inseguras.' },
      { horizon: '24–72 h', action: 'Activar protocolo de incidente, preservar registros y convocar especialista externo.' },
      { horizon: 'Reanudación', action: 'Dirección y Consejo aprueban solo con evidencia de causa corregida.' },
    ],
  },
  {
    id: 'queja-direccion',
    title: 'Queja contra Dirección',
    shortLabel: 'Queja Dirección',
    description:
      'La persona señalada queda excluida; autoriza Consejo no implicado y ejecuta instancia externa siguiendo las 6 etapas y plazos propuestos (3 / 2 / 10 / 30 días).',
    moduleIds: ['m4'],
    initialState: {
      complaintAgainstDirector: true,
      undeclaredConflict: false,
    },
    timeline: [
      { horizon: '3 días hábiles', action: 'Confirmación de recepción por instancia independiente (propuesta).' },
      { horizon: '2 días hábiles', action: 'Triage / clasificación y verificación de riesgo inmediato.' },
      { horizon: '10 días hábiles', action: 'Plan de investigación imparcial con exclusión de persona señalada.' },
      { horizon: '30 días hábiles', action: 'Resolución objetivo razonada con vía de revisión.' },
    ],
  },
  {
    id: 'simulador-libre',
    title: 'Simulador libre',
    shortLabel: 'Simulador libre',
    description:
      'Combina cualquier variable de los 4 módulos y activa mitigaciones para observar el impacto combinado en presupuesto POA, alertas MEAL y resiliencia simulada.',
    moduleIds: ['m1', 'm2', 'm3', 'm4'],
    initialState: {},
  },
];
