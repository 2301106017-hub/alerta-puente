export type StatusTag =
  | 'Base documental'
  | 'Propuesta'
  | 'Pendiente de validación'
  | 'Supuesto de estrés';

export interface StatusDefinition {
  id: StatusTag;
  label: string;
  description: string;
  symbol: string;
  badgeClass: string;
  topRuleClass: string;
  dotColor: string;
}

export const STATUS_DEFINITIONS: Record<StatusTag, StatusDefinition> = {
  'Base documental': {
    id: 'Base documental',
    label: 'Base documental',
    description: 'Contenido ya descrito en el Segundo Avance y referido al primer entregable.',
    symbol: '■',
    badgeClass: 'bg-[#E6F4F4] text-[#005558] border-[#99D1D3]',
    topRuleClass: 'border-t-2 border-t-[#006B6B]',
    dotColor: '#006B6B',
  },
  Propuesta: {
    id: 'Propuesta',
    label: 'Propuesta',
    description: 'Medida de diseño que requiere aprobación, responsables, recursos y prueba antes de operar.',
    symbol: '◆',
    badgeClass: 'bg-[#FDF6E4] text-[#8A5A00] border-[#E8C87A]',
    topRuleClass: 'border-t-2 border-t-[#D99B26]',
    dotColor: '#D99B26',
  },
  'Pendiente de validación': {
    id: 'Pendiente de validación',
    label: 'Pendiente de validación',
    description: 'Dato, facultad jurídica, umbral o capacidad que aún debe comprobarse.',
    symbol: '○',
    badgeClass: 'bg-[#EBF0F7] text-[#0D2B4E] border-[#A8BDD6]',
    topRuleClass: 'border-t-2 border-t-[#0D2B4E]',
    dotColor: '#0D2B4E',
  },
  'Supuesto de estrés': {
    id: 'Supuesto de estrés',
    label: 'Supuesto de estrés',
    description: 'Condición hipotética usada solo para probar la respuesta institucional.',
    symbol: '▲',
    badgeClass: 'bg-[#FCECEB] text-[#94231B] border-[#E5ACA8]',
    topRuleClass: 'border-t-2 border-t-[#B8332A]',
    dotColor: '#B8332A',
  },
};

export interface SourceItem {
  id: number;
  citation: string;
}

export const OXFORD_SOURCES: SourceItem[] = [
  {
    id: 1,
    citation:
      'ALERTA PUENTE, Planeación estratégica, operativa y gobernanza revisadas (Segundo Avance, documento de proyecto no publicado, 25 de octubre de 2026).',
  },
  {
    id: 2,
    citation:
      'ALERTA PUENTE, Informe técnico del primer entregable: diagnóstico, Teoría del Cambio y prueba de estrés institucional (documento de proyecto no publicado, 2026).',
  },
  {
    id: 3,
    citation:
      'ALERTA PUENTE, Sistema de Procuración de Fondos (hoja de cálculo, 2026): POA 1, POA 2 y POA 3; financiadores FIN-01 a FIN-03.',
  },
  {
    id: 4,
    citation:
      'Fundación para la Justicia y el Estado Democrático de Derecho, A.C., Formato de propuesta técnica: ALERTA PUENTE (2026).',
  },
  {
    id: 5,
    citation:
      'Anexo 6 Op 2: Presupuesto organizacional (2026), sección I, proyectos vigentes asegurados.',
  },
  {
    id: 6,
    citation:
      'Chevalier, J. M., & Buckles, D. J., Participatory Action Research: Theory and Methods for Engaged Inquiry, 2.ª ed. (Routledge, 2019).',
  },
  {
    id: 7,
    citation:
      'Project Management Institute, A Guide to the Project Management Body of Knowledge (PMBOK Guide), 7.ª ed. (PMI, 2021).',
  },
  {
    id: 8,
    citation:
      'Committee on Enforced Disappearances, General Comment No. 1 (2023) on Enforced Disappearance in the Context of Migration, CED/C/GC/1 (Naciones Unidas, 2023).',
  },
  {
    id: 9,
    citation:
      'International Committee of the Red Cross & Brussels Privacy Hub, Handbook on Data Protection in Humanitarian Action, 2.ª ed. (ICRC, 2020).',
  },
  {
    id: 10,
    citation:
      'CHS Alliance, Groupe URD & Sphere, Core Humanitarian Standard on Quality and Accountability (2024).',
  },
  {
    id: 11,
    citation: 'Naciones Unidas, The Sustainable Development Goals Report 2025 (Naciones Unidas, 2025).',
  },
  {
    id: 12,
    citation: 'Naciones Unidas, Pacto Mundial para la Migración Segura, Ordenada y Regular (2018).',
  },
];

export const PROJECT_META = {
  name: 'ALERTA PUENTE',
  reportTitle: 'Del problema a la solución',
  reportSubtitle:
    'Árbol de problemas y soluciones, planeación estratégica, planeación operativa anual y gobernanza',
  tagline:
    'Mecanismo de articulación transfronteriza para la búsqueda, identificación y acompañamiento de familias de personas migrantes desaparecidas.',
  preliminaryVerdict:
    'Diseño estratégicamente coherente; preparación real para operar, pendiente de aprobación formal, recursos mínimos, nombramiento de titulares y suplentes, validación jurídica, protocolos probados y canales de queja independientes.',
  finalVerdict:
    'Coherencia estratégica favorable con reservas; planeación operativa parcial en documento; contingencias diseñadas, pendientes de validación; preparación real no demostrada. La documentación reduce ambigüedades; no sustituye la implementación.',
  authors:
    'Charlie Valentin López Diego · Universidad José Vasconcelos de Oaxaca · Organizaciones No Gubernamentales · Hiram Yauri Rodríguez Hernández',
  footnote:
    'Plazos de quejas, umbrales MEAL y escenarios 20/40/60% son propuestas de diseño o supuestos de estrés, no compromisos ni resultados.',
  sources: [1, 3, 11],
};

export interface CoverMetric {
  id: string;
  label: string;
  value: string;
  numericValue?: number;
  note: string;
  status: StatusTag;
  sources: number[];
}

export const COVER_METRICS: CoverMetric[] = [
  {
    id: 'confirmed',
    label: 'Confirmado 2026–2028',
    value: '$7,277,400 MXN',
    numericValue: 7277400,
    note: 'Total trienal confirmado en papel (POA 1 + POA 2 + POA 3). Brecha: $0 MXN.',
    status: 'Base documental',
    sources: [3],
  },
  {
    id: 'received',
    label: 'Recibido a la fecha',
    value: '$0 MXN',
    numericValue: 0,
    note: 'Confirmado en papel, $0 recibido: la liquidez aún no está probada.',
    status: 'Base documental',
    sources: [3],
  },
  {
    id: 'resilience',
    label: 'Resiliencia demostrada',
    value: '29 / 100',
    numericValue: 29,
    note: 'Mide preparación demostrada, no calidad del diseño.',
    status: 'Base documental',
    sources: [1],
  },
  {
    id: 'gap2028',
    label: 'Hueco 2028 vs. 2026',
    value: '$473,400 MXN',
    numericValue: 473400,
    note: 'Diferencia para que 2028 ($2,394,000) iguale a 2026 ($2,867,400). Supuesto a validar.',
    status: 'Pendiente de validación',
    sources: [1, 3],
  },
];

export const SECONDARY_COVER_FACTS: CoverMetric[] = [
  {
    id: 'brecha',
    label: 'Brecha de financiamiento',
    value: '$0 MXN',
    numericValue: 0,
    note: 'Respecto al presupuesto total trienal registrado en la hoja de procuración.',
    status: 'Base documental',
    sources: [3],
  },
  {
    id: 'financiadores',
    label: 'Financiadores confirmados en papel',
    value: '3 (uno por año)',
    numericValue: 3,
    note: 'Sin número de convenio ni fecha de firma registrados.',
    status: 'Pendiente de validación',
    sources: [3, 4, 5],
  },
  {
    id: 'fases',
    label: 'Partes del informe',
    value: '4 módulos',
    numericValue: 4,
    note: 'Árbol de problemas y soluciones, Planeación estratégica, POA y Gobernanza.',
    status: 'Base documental',
    sources: [1],
  },
];

export interface ResilienceDimension {
  id: string;
  label: string;
  score: number;
  maxScore: number;
  status: StatusTag;
  sources: number[];
}

export const RESILIENCE_DIMENSIONS: ResilienceDimension[] = [
  {
    id: 'flexibilidad',
    label: 'Flexibilidad estratégica y finanzas',
    score: 31,
    maxScore: 100,
    status: 'Base documental',
    sources: [1],
  },
  {
    id: 'poa',
    label: 'POA y adaptación',
    score: 34,
    maxScore: 100,
    status: 'Base documental',
    sources: [1],
  },
  {
    id: 'meal',
    label: 'MEAL y alertas',
    score: 28,
    maxScore: 100,
    status: 'Base documental',
    sources: [1],
  },
  {
    id: 'gobernanza',
    label: 'Gobernanza y sucesión',
    score: 26,
    maxScore: 100,
    status: 'Base documental',
    sources: [1],
  },
  {
    id: 'crisis',
    label: 'Crisis, quejas y continuidad',
    score: 26,
    maxScore: 100,
    status: 'Base documental',
    sources: [1],
  },
];

export const RESILIENCE_NOTE =
  'Mide preparación demostrada, no calidad del diseño: sin puntos por ejecución, recursos o pruebas sin evidencia.';

export interface AnnualFunding {
  year: 2026 | 2027 | 2028;
  poaId: 'POA 1' | 'POA 2' | 'POA 3';
  phaseName: string;
  funder: string;
  funderShort: string;
  amount: number;
  received: number;
  target2026Parity: number;
  status: StatusTag;
  agreementStatus: StatusTag;
  sources: number[];
}

export const ANNUAL_FUNDING: AnnualFunding[] = [
  {
    year: 2026,
    poaId: 'POA 1',
    phaseName: 'Instalación',
    funder: 'Fondo de Acción Urgente (FAU-AL)',
    funderShort: 'FAU-AL',
    amount: 2867400,
    received: 0,
    target2026Parity: 2867400,
    status: 'Base documental',
    agreementStatus: 'Pendiente de validación',
    sources: [3, 4, 5],
  },
  {
    year: 2027,
    poaId: 'POA 2',
    phaseName: 'Consolidación',
    funder: 'Ford Foundation',
    funderShort: 'Ford Foundation',
    amount: 2016000,
    received: 0,
    target2026Parity: 2867400,
    status: 'Base documental',
    agreementStatus: 'Pendiente de validación',
    sources: [3, 4, 5],
  },
  {
    year: 2028,
    poaId: 'POA 3',
    phaseName: 'Sostenibilidad',
    funder: 'ONU — Fondo de Víctimas de Tortura (UNVFVT)',
    funderShort: 'UNVFVT (ONU)',
    amount: 2394000,
    received: 0,
    target2026Parity: 2867400,
    status: 'Base documental',
    agreementStatus: 'Pendiente de validación',
    sources: [3, 4, 5],
  },
];

export const FUNDING_NOTICES = [
  'Confirmado en papel, $0 recibido: la liquidez aún no está probada.',
  'Sin número de convenio ni fecha de firma registrados — pendiente de validación.',
];

export const ODS_CONTEXT = {
  title: 'Contexto que lo exige (no es resultado propio)',
  description:
    'ALERTA PUENTE contribuye a los ODS 10.7 (migración ordenada y segura) y 16 (paz, justicia e instituciones sólidas), en un contexto global de más de 120 millones de personas desplazadas.',
  rule: 'Un contacto no es un convenio. Ningún actor se presenta como aliado hasta que el protocolo esté acordado y vigente.',
  bars: [
    { label: 'Metas ODS en camino o progreso moderado', value: 35, color: '#006B6B' },
    { label: 'Metas ODS en retroceso', value: 18, color: '#B8332A' },
  ],
  status: 'Base documental' as StatusTag,
  sources: [1, 11, 12],
};

// --- MÓDULO 1: ÁRBOL DE SOLUCIONES ---
export type TreeLevel =
  | 'Fines'
  | 'Objetivo central'
  | 'Medios prioritarios'
  | 'Medios de cooperación'
  | 'Condiciones externas';

export interface SolutionNode {
  id: string;
  level: TreeLevel;
  title: string;
  description: string;
  ifFails: string;
  status: StatusTag;
  sources: number[];
}

export const SOLUTION_TREE_NODES: SolutionNode[] = [
  {
    id: 'fin-1',
    level: 'Fines',
    title: 'Mayor continuidad percibida',
    description:
      'Las familias perciben seguimiento continuo tras la derivación entre actores en distintos países.',
    ifFails:
      'Las familias vuelven a quedar aisladas tras entregar su información inicial.',
    status: 'Propuesta',
    sources: [1],
  },
  {
    id: 'fin-2',
    level: 'Fines',
    title: 'Menos repetición de trámites',
    description:
      'Reducción de solicitudes duplicadas y desgaste revictimizante ante múltiples ventanillas.',
    ifFails:
      'Se reproduce la revictimización institucional al exigir narrar el caso una y otra vez.',
    status: 'Propuesta',
    sources: [1],
  },
  {
    id: 'fin-3',
    level: 'Fines',
    title: 'Derivaciones más trazables',
    description:
      'Cada canalización cuenta con registro verificable, justificación y acuse de recibo.',
    ifFails:
      'Se pierde visibilidad sobre qué actor recibió el caso y cuál es la siguiente acción.',
    status: 'Propuesta',
    sources: [1],
  },
  {
    id: 'obj-central',
    level: 'Objetivo central',
    title: 'Mejorar la articulación transfronteriza y la continuidad del acompañamiento de las familias',
    description:
      'Situación deseada central del mecanismo. No promete localizar personas ni sustituir a instituciones especializadas.',
    ifFails:
      'El proyecto pierde su razón de ser operativa y no resuelve la fragmentación entre fronteras.',
    status: 'Base documental',
    sources: [1],
  },
  {
    id: 'mp-1',
    level: 'Medios prioritarios',
    title: 'Proceso claro',
    description: 'Recepción, verificación básica, derivación y seguimiento con controles documentados.',
    ifFails:
      'Derivaciones improvisadas, sin verificación de capacidad ni seguimiento posterior.',
    status: 'Propuesta',
    sources: [1],
  },
  {
    id: 'mp-2',
    level: 'Medios prioritarios',
    title: 'Comunicación regular',
    description:
      'Contacto continuo con las familias, informando avances y también la ausencia de novedades.',
    ifFails:
      'Ruptura de confianza y abandono percibido; viola el criterio «nunca en silencio».',
    status: 'Propuesta',
    sources: [1],
  },
  {
    id: 'mp-3',
    level: 'Medios prioritarios',
    title: 'Consentimiento y datos',
    description:
      'Consentimiento informado explícito y protección de datos sensibles bajo estándares humanitarios.',
    ifFails:
      'Exposición de familias y personas buscadoras a riesgos graves de seguridad o privacidad.',
    status: 'Propuesta',
    sources: [1, 9],
  },
  {
    id: 'mc-1',
    level: 'Medios de cooperación',
    title: 'Protocolos de derivación',
    description: 'Acuerdos formales de derivación y transferencia segura con actores pertinentes.',
    ifFails:
      'Las derivaciones quedan sujetas a contactos informales sin obligación de acuse.',
    status: 'Propuesta',
    sources: [1],
  },
  {
    id: 'mc-2',
    level: 'Medios de cooperación',
    title: 'Canales actualizados',
    description: 'Directorio fechado, con estado y canal de contacto validado antes de derivar.',
    ifFails:
      'Los expedientes se envían a buzones inactivos o enlaces que ya no operan.',
    status: 'Propuesta',
    sources: [1],
  },
  {
    id: 'mc-3',
    level: 'Medios de cooperación',
    title: 'Escalamiento',
    description: 'Mecanismos definidos para casos sin respuesta o bloqueos institucionales.',
    ifFails:
      'Los casos sin respuesta quedan estancados indefinidamente sin ruta alterna.',
    status: 'Propuesta',
    sources: [1],
  },
  {
    id: 'ce-1',
    level: 'Condiciones externas',
    title: 'Cooperación voluntaria de actores',
    description: 'Disposición real de instituciones y organizaciones para recibir derivaciones.',
    ifFails:
      'No hay contraparte receptora; el mecanismo debe limitar admisiones y orientar.',
    status: 'Pendiente de validación',
    sources: [1],
  },
  {
    id: 'ce-2',
    level: 'Condiciones externas',
    title: 'Disponibilidad de autoridades y servicios',
    description: 'Existencia y capacidad operativa de fiscalías, comisiones y servicios forenses o consulares.',
    ifFails:
      'Las derivaciones chocan con saturación externa fuera del control directo de ALERTA PUENTE.',
    status: 'Pendiente de validación',
    sources: [1],
  },
  {
    id: 'ce-3',
    level: 'Condiciones externas',
    title: 'Marcos legales compatibles',
    description: 'Compatibilidad jurídica transfronteriza en privacidad, consentimiento y representación.',
    ifFails:
      'Bloqueo legal para transferir datos personales entre jurisdicciones.',
    status: 'Pendiente de validación',
    sources: [1, 8],
  },
  {
    id: 'ce-4',
    level: 'Condiciones externas',
    title: 'Recursos suficientes',
    description: 'Liquidez efectiva (hoy $0 recibidos) para sostener equipo mínimo y salvaguardas.',
    ifFails:
      'No se pueden admitir casos reales ni sostener la operación básica.',
    status: 'Pendiente de validación',
    sources: [1, 3],
  },
];

export const SOLUTION_TREE_LIMIT =
  'No promete localizar personas ni sustituir a instituciones de búsqueda, identificación forense, autoridades u organizaciones especializadas.';

// Árbol de problemas: el diagnóstico que el árbol de soluciones voltea a positivo.
// Se lee de arriba hacia abajo: efectos (copa) → problema central (tronco) → causas (raíces).
export type ProblemTreeLevel = 'Efectos' | 'Problema central' | 'Causas';

export interface ProblemNode {
  id: string;
  level: ProblemTreeLevel;
  title: string;
  description: string;
  whyItMatters: string;
  status: StatusTag;
  sources: number[];
}

export const PROBLEM_TREE_NODES: ProblemNode[] = [
  {
    id: 'ef-1',
    level: 'Efectos',
    title: 'La familia articula sola su caso',
    description:
      'La familia se convierte en la única coordinadora de su búsqueda entre instituciones y países.',
    whyItMatters:
      'El avance del caso depende de los recursos, contactos y conocimiento institucional de la familia, no de un mecanismo.',
    status: 'Base documental',
    sources: [2],
  },
  {
    id: 'ef-2',
    level: 'Efectos',
    title: 'Repetición de trámites y revictimización',
    description:
      'Las familias repiten su historia y su documentación ante múltiples ventanillas de autoridades parecidas.',
    whyItMatters:
      'Cada repetición desgasta a la familia y la expone de nuevo al hecho; es revictimización institucional.',
    status: 'Base documental',
    sources: [2],
  },
  {
    id: 'ef-3',
    level: 'Efectos',
    title: 'Casos que se pierden sin trazabilidad',
    description:
      'Nadie puede decir qué actor recibió el caso ni cuál es la siguiente acción; el caso se pierde entre instituciones.',
    whyItMatters:
      'Sin registro verificable ni acuse de recibo, no hay seguimiento posible ni rendición de cuentas a la familia.',
    status: 'Base documental',
    sources: [2],
  },
  {
    id: 'ef-4',
    level: 'Efectos',
    title: 'Búsqueda tardía y esfuerzo duplicado',
    description:
      'La búsqueda empieza tarde y dos actores pueden buscar lo mismo sin saberlo, duplicando información y esfuerzo.',
    whyItMatters:
      'Las primeras horas son las más importantes en una desaparición; la fragmentación las consume en trámites.',
    status: 'Base documental',
    sources: [2],
  },
  {
    id: 'pc-1',
    level: 'Problema central',
    title: 'Fragmentación de la información, los procedimientos y los actores tras una desaparición',
    description:
      'El problema atacable no es la desaparición misma, sino lo que pasa después: la información y los trámites quedan repartidos entre instituciones y países.',
    whyItMatters:
      'Si solo se atacan los efectos, el problema vuelve. El árbol obliga a definir el problema que sí se puede transformar: la falta de articulación.',
    status: 'Base documental',
    sources: [2],
  },
  {
    id: 'ca-1',
    level: 'Causas',
    title: 'Registros dispersos y no interoperables',
    description:
      'Cada institución y país guarda su información por separado; los registros no se comunican entre sí.',
    whyItMatters:
      'La familia empieza de cero en cada puerta porque lo que sabe una institución no lo sabe la otra.',
    status: 'Base documental',
    sources: [2],
  },
  {
    id: 'ca-2',
    level: 'Causas',
    title: 'Mandatos y procedimientos distintos, sin protocolo común de derivación',
    description:
      'Cada actor trabaja con su propio procedimiento y marco legal; no hay una ruta acordada para pasar el caso de uno a otro.',
    whyItMatters:
      'Las derivaciones quedan sujetas a contactos informales, sin obligación de acuse ni de respuesta.',
    status: 'Base documental',
    sources: [2],
  },
  {
    id: 'ca-3',
    level: 'Causas',
    title: 'Familias sin recursos, contactos ni conocimiento institucional',
    description:
      'Las familias con menos recursos no pueden viajar, no conocen los trámites y no saben a qué puerta tocar en otro país.',
    whyItMatters:
      'Quienes menos tienen quedan en desventaja justo cuando más necesitan que el sistema funcione.',
    status: 'Base documental',
    sources: [2],
  },
  {
    id: 'ca-4',
    level: 'Causas',
    title: 'Actores existentes no articulados; nadie da seguimiento continuo',
    description:
      'OIM, CICR, comisiones de búsqueda, Comisión Forense, albergues y comités de familias existen, pero no están conectados entre sí.',
    whyItMatters:
      'El problema no es la falta de actores, es la falta de conexión entre ellos: nadie acompaña a la familia entre mandatos.',
    status: 'Base documental',
    sources: [2],
  },
];

export interface PrioritySolution {
  priority: 1 | 2 | 3 | 4;
  tierLabel: string;
  solution: string;
  criterion: string;
  impactScore: number; // 1-100 qualitative visual coordinate for quadrant
  effortControlScore: number; // 1-100 (higher = higher direct control / lower external dependency)
  status: StatusTag;
  sources: number[];
}

export const PRIORITY_MATRIX: PrioritySolution[] = [
  {
    priority: 1,
    tierLabel: '1 · Inmediata',
    solution: 'Mecanismo básico: articulación, trazabilidad y comunicación con la familia',
    criterion: 'Alto impacto, mayor control directo. Se protege incluso en contingencia.',
    impactScore: 90,
    effortControlScore: 88,
    status: 'Base documental',
    sources: [1],
  },
  {
    priority: 2,
    tierLabel: '2 · Progresiva',
    solution: 'Protocolos de derivación y protección de datos con actores clave',
    criterion: 'Alto impacto; depende de negociación externa.',
    impactScore: 85,
    effortControlScore: 52,
    status: 'Propuesta',
    sources: [1],
  },
  {
    priority: 3,
    tierLabel: '3 · Complementaria',
    solution: 'Materiales informativos y orientación sobre el ecosistema',
    criterion: 'Útil si no desplaza casos activos.',
    impactScore: 48,
    effortControlScore: 78,
    status: 'Propuesta',
    sources: [1],
  },
  {
    priority: 4,
    tierLabel: '4 · Condicionada',
    solution: 'Interoperabilidad de sistemas y armonización jurídica',
    criterion: 'Depende de terceros. No prometer como resultado propio.',
    impactScore: 62,
    effortControlScore: 18,
    status: 'Pendiente de validación',
    sources: [1],
  },
];

export interface CutCriterion {
  id: string;
  title: string;
  description: string;
  status: StatusTag;
  sources: number[];
}

export const CUT_CRITERIA: CutCriterion[] = [
  {
    id: 'proteger',
    title: '1. Proteger primero',
    description:
      'Comunicación con casos activos, custodia de expedientes, incidentes graves y seguimiento mínimo.',
    status: 'Base documental',
    sources: [1],
  },
  {
    id: 'reducir',
    title: '2. Reducir primero',
    description:
      'Difusión, expansión, desarrollos no esenciales y contactos no prioritarios.',
    status: 'Base documental',
    sources: [1],
  },
  {
    id: 'sin-capacidad',
    title: '3. No recibir sin capacidad',
    description:
      'Sin capacidad segura de registro, datos y comunicación, no se admiten nuevos casos.',
    status: 'Base documental',
    sources: [1],
  },
  {
    id: 'nunca-silencio',
    title: '4. Nunca en silencio',
    description:
      'No suspender contacto sin comunicar, documentar continuidad y evaluar derivación.',
    status: 'Base documental',
    sources: [1],
  },
  {
    id: 'trazabilidad-ajuste',
    title: '5. Registro obligatorio de cada ajuste',
    description:
      'Cada ajuste registra: evidencia, impacto, riesgos, responsable, autoridad que aprueba y fecha de revisión.',
    status: 'Base documental',
    sources: [1],
  },
];

// --- MÓDULO 2: PLANEACIÓN ESTRATÉGICA ---
export const IDENTITY_DATA = {
  mission:
    'Articular, de forma continua y centrada en la familia, la información y las derivaciones entre actores que buscan, identifican y acompañan a personas migrantes desaparecidas, para que ninguna familia enfrente sola la coordinación transfronteriza de su caso.',
  vision3Years:
    'Capa de articulación de referencia en el corredor centroamericano prioritario, con protocolos aceptados por actores clave y trazabilidad verificable.',
  values: [
    { name: 'Familia al centro', detail: 'La experiencia y seguridad de la familia guían cada decisión.' },
    { name: 'Complementariedad', detail: 'Articula sin duplicar ni sustituir a instituciones competentes.' },
    { name: 'Confidencialidad', detail: 'Acceso por rol y minimización de datos sensibles.' },
    { name: 'Consentimiento informado', detail: 'Ninguna derivación sin autorización explícita.' },
    { name: 'Transparencia sobre límites', detail: 'Comunicar con claridad qué hace y qué no hace el mecanismo.' },
    { name: 'Rigor y verificación', detail: 'Decisiones y cierres respaldados con evidencia verificable.' },
    { name: 'No revictimización', detail: 'Evitar repetición innecesaria de relatos y trámites.' },
  ],
  valueProposition: [
    {
      element: 'Para quién',
      definition:
        'Familias que enfrentan barreras económicas, geográficas, institucionales, jurídicas, informativas, tecnológicas o lingüísticas.',
    },
    {
      element: 'Qué ofrece',
      definition:
        'Recepción y revisión básica, identificación del actor, derivación con consentimiento, acuse, seguimiento y comunicación.',
    },
    {
      element: 'Qué NO ofrece',
      definition:
        'Investigación criminal, identificación forense, cotejo genético ni decisiones sobre casos.',
    },
    {
      element: 'Diferenciador',
      definition:
        'Continuidad y trazabilidad desde la perspectiva de la familia a través de fronteras. Validar con evidencia; no asumir exclusividad.',
    },
    {
      element: 'Cómo se mide',
      definition:
        'Continuidad percibida, acuse de recibo y menos solicitudes repetidas — no solo número de derivaciones.',
    },
  ],
  status: 'Base documental' as StatusTag,
  sources: [1],
};

export interface StrategicObjective {
  id: 'OE1' | 'OE2' | 'OE3';
  title: string;
  description: string;
  indicator: string;
  year1Start: string;
  status: StatusTag;
  sources: number[];
}

export const STRATEGIC_OBJECTIVES: StrategicObjective[] = [
  {
    id: 'OE1',
    title: 'Instalar el mecanismo',
    description: 'Articulación, derivación y seguimiento en el corredor prioritario.',
    indicator: '% de derivaciones con acuse de recibo (meta sujeta a línea base).',
    year1Start: 'Año 1: proceso documentado y primeros casos seguros.',
    status: 'Propuesta',
    sources: [1],
  },
  {
    id: 'OE2',
    title: 'Continuidad percibida',
    description: 'Que las familias reporten continuidad tras la derivación.',
    indicator: '% de familias que reportan continuidad en contacto posterior.',
    year1Start: 'Desde: el primer caso, con instrumento aplicado.',
    status: 'Propuesta',
    sources: [1],
  },
  {
    id: 'OE3',
    title: 'Formalizar protocolos',
    description: 'Protocolos de derivación y datos con actores clave.',
    indicator: 'N.º de actores con protocolo acordado y vigente.',
    year1Start: 'Año 1: acercamiento y acuerdos iniciales.',
    status: 'Propuesta',
    sources: [1],
  },
];

export interface CriticalFunction {
  id: string;
  name: string;
  vacancyRisk: string;
  temporaryAlternative: string;
  affectedDimension: string;
  status: StatusTag;
  sources: number[];
}

export const CRITICAL_FUNCTIONS: CriticalFunction[] = [
  {
    id: 'direccion',
    name: 'Dirección ejecutiva',
    vacancyRisk: 'Decisiones paralizadas, autoridad ambigua.',
    temporaryAlternative: 'Interina designada por el órgano de gobierno, dentro de estatutos.',
    affectedDimension: 'Gobernanza y sucesión',
    status: 'Base documental',
    sources: [1],
  },
  {
    id: 'coordinacion',
    name: 'Coordinación de casos',
    vacancyRisk: 'Pérdida de seguimiento y comunicación.',
    temporaryAlternative: 'Reducir admisión; transferir solo a personal competente.',
    affectedDimension: 'Crisis, quejas y continuidad',
    status: 'Base documental',
    sources: [1],
  },
  {
    id: 'enlace',
    name: 'Enlace de protocolos',
    vacancyRisk: 'Derivaciones sin canal claro.',
    temporaryAlternative: 'Priorizar actores esenciales; no presentar charlas como acuerdos.',
    affectedDimension: 'POA y adaptación',
    status: 'Base documental',
    sources: [1],
  },
  {
    id: 'meal',
    name: 'MEAL',
    vacancyRisk: 'Decisiones sin evidencia.',
    temporaryAlternative: 'Registro mínimo estandarizado y revisión designada.',
    affectedDimension: 'MEAL y alertas',
    status: 'Base documental',
    sources: [1],
  },
  {
    id: 'datos',
    name: 'Protección de datos',
    vacancyRisk: 'Exposición de datos sensibles.',
    temporaryAlternative:
      'Restringir accesos, detener transferencias inseguras, especialista externo.',
    affectedDimension: 'Crisis, quejas y continuidad',
    status: 'Base documental',
    sources: [1, 9],
  },
  {
    id: 'quejas',
    name: 'Quejas independiente',
    vacancyRisk: 'Quejas gestionadas por la persona señalada.',
    temporaryAlternative: 'Instancia externa preseleccionada y aprobada antes de operar.',
    affectedDimension: 'Gobernanza y sucesión',
    status: 'Base documental',
    sources: [1],
  },
];

export interface ProcessStep {
  step: number;
  title: string;
  control: string;
  status: StatusTag;
  sources: number[];
}

export const CORE_PROCESS_STEPS: ProcessStep[] = [
  {
    step: 1,
    title: 'Recepción',
    control: 'Consentimiento informado y canal seguro.',
    status: 'Propuesta',
    sources: [1, 9],
  },
  {
    step: 2,
    title: 'Verificación básica',
    control: 'Lista de verificación sin investigación forense.',
    status: 'Propuesta',
    sources: [1],
  },
  {
    step: 3,
    title: 'Identificar actor',
    control: 'Justificación documental de la derivación.',
    status: 'Propuesta',
    sources: [1],
  },
  {
    step: 4,
    title: 'Derivación',
    control: 'Solo datos necesarios y autorizados, con acuse de recibo.',
    status: 'Propuesta',
    sources: [1, 9],
  },
  {
    step: 5,
    title: 'Seguimiento',
    control: 'Bitácora con responsable asignado y siguiente acción.',
    status: 'Propuesta',
    sources: [1],
  },
  {
    step: 6,
    title: 'Comunicación',
    control: 'Informar también la ausencia de avances, sin prometer resultados externos.',
    status: 'Propuesta',
    sources: [1],
  },
];

export const BASELINE_FLOW = {
  notice:
    'No existe línea base operativa. La organización aún no ha gestionado casos. Sin línea base no hay metas numéricas: cualquier cifra hoy sería inventada.',
  steps: [
    { title: '1. Registrar', detail: 'Todos los casos elegibles' },
    { title: '2. Medir', detail: 'Derivaciones, acuses, contactos, quejas' },
    { title: '3. Definir', detail: 'Definiciones uniformes' },
    { title: '4. Proponer', detail: 'Metas cuantitativas con datos reales' },
  ],
  status: 'Pendiente de validación' as StatusTag,
  sources: [1],
};

export interface StrategicInitiative {
  initiative: string;
  deliverable: string;
  dependencyRisk: string;
  status: StatusTag;
  sources: number[];
}

export const STRATEGIC_INITIATIVES: StrategicInitiative[] = [
  {
    initiative: 'Piloto acotado del proceso',
    deliverable: 'Procedimiento aprobado, expedientes de prueba, revisión posterior',
    dependencyRisk: 'No iniciar casos reales sin salvaguardas',
    status: 'Propuesta',
    sources: [1],
  },
  {
    initiative: 'Mapear y contactar actores',
    deliverable: 'Directorio fechado, estado y canal validado',
    dependencyRisk: 'Contacto no equivale a convenio',
    status: 'Propuesta',
    sources: [1],
  },
  {
    initiative: 'Acordar protocolos',
    deliverable: 'Protocolos firmados o aceptados, alcance definido',
    dependencyRisk: 'Validación jurídica y aceptación del actor',
    status: 'Pendiente de validación',
    sources: [1],
  },
  {
    initiative: 'Instrumento de continuidad',
    deliverable: 'Instrumento accesible y consentimiento',
    dependencyRisk: 'No condicionar el servicio a responder',
    status: 'Propuesta',
    sources: [1],
  },
  {
    initiative: 'Aprobar gobernanza y continuidad',
    deliverable: 'Políticas, responsables, suplentes y canales aprobados',
    dependencyRisk: 'Estatutos, facultades y recursos pendientes',
    status: 'Pendiente de validación',
    sources: [1],
  },
];

export interface FinancialStressScenarioSummary {
  cutPercent: 20 | 40 | 60;
  protect: string;
  reduce: string;
  approver: string;
  status: StatusTag;
  sources: number[];
}

export const FINANCIAL_STRESS_MATRIX: FinancialStressScenarioSummary[] = [
  {
    cutPercent: 20,
    protect:
      'Comunicación con casos activos, custodia de datos, incidentes graves, seguimiento prioritario.',
    reduce: 'Difusión, viajes no esenciales, contactos secundarios.',
    approver: 'Aprueba: Consejo, a propuesta de Dirección. Revisión mensual.',
    status: 'Supuesto de estrés',
    sources: [1],
  },
  {
    cutPercent: 40,
    protect: 'Funciones esenciales; recepción solo dentro de capacidad segura.',
    reduce: 'Expansión, automatización no esencial, actividades públicas, nuevos servicios.',
    approver: 'Aprueba: Consejo, con plan de contingencia y límites de admisión.',
    status: 'Supuesto de estrés',
    sources: [1],
  },
  {
    cutPercent: 60,
    protect:
      'Custodia segura, comunicación mínima, incidentes graves, derivación responsable.',
    reduce: 'Suspender expansión y lo no esencial; evaluar pausa de admisiones.',
    approver: 'Aprueba: Consejo: continuidad parcial, pausa ordenada o transferencia.',
    status: 'Supuesto de estrés',
    sources: [1],
  },
];

export const FINANCIAL_STRESS_PRECONDITION =
  'Antes de operar: presupuesto por función, costos comprometidos y obligaciones que no pueden reducirse sin revisión jurídica y de salvaguardas.';

// --- MÓDULO 3: POA Y MEAL ---
export interface PoaActivity {
  id: string;
  year: 2026 | 2027 | 2028;
  name: string;
  responsible?: string;
  period?: string;
  amount: number;
  priority: 1 | 2 | 3 | 4;
  isLargestInYear?: boolean;
  status: StatusTag;
  sources: number[];
}

export const POA_ACTIVITIES: PoaActivity[] = [
  // Año 1 - 2026 (FAU-AL) - Total $2,867,400
  {
    id: 'ACT-01',
    year: 2026,
    name: 'Aprobar gobernanza, conflictos, quejas y continuidad',
    responsible: 'Consejo; Dirección prepara',
    period: 'M1–M3',
    amount: 200000,
    priority: 1,
    status: 'Base documental',
    sources: [1, 3],
  },
  {
    id: 'ACT-02',
    year: 2026,
    name: 'Mapear actores prioritarios',
    responsible: 'Enlace de protocolos',
    period: 'M1–M4',
    amount: 260000,
    priority: 2,
    status: 'Base documental',
    sources: [1, 3],
  },
  {
    id: 'ACT-03',
    year: 2026,
    name: 'Diseñar protocolo de derivación y datos',
    responsible: 'Enlace + Protección de datos',
    period: 'M2–M5',
    amount: 550000,
    priority: 2,
    status: 'Base documental',
    sources: [1, 3],
  },
  {
    id: 'ACT-04',
    year: 2026,
    name: 'Diseñar instrumento de continuidad',
    responsible: 'MEAL + Coordinación',
    period: 'M3–M5',
    amount: 180000,
    priority: 1,
    status: 'Base documental',
    sources: [1, 3],
  },
  {
    id: 'ACT-05',
    year: 2026,
    name: 'Piloto limitado',
    responsible: 'Coordinación de casos',
    period: 'M6–M8',
    amount: 730000,
    priority: 1,
    isLargestInYear: true,
    status: 'Base documental',
    sources: [1, 3],
  },
  {
    id: 'ACT-06',
    year: 2026,
    name: 'Ajustar proceso',
    responsible: 'Dirección + Coordinación + MEAL',
    period: 'M8–M10',
    amount: 180000,
    priority: 2,
    status: 'Base documental',
    sources: [1, 3],
  },
  {
    id: 'ACT-07',
    year: 2026,
    name: 'Línea base y revisión anual',
    responsible: 'MEAL; Dirección informa',
    period: 'M9–M12',
    amount: 192000,
    priority: 2,
    status: 'Base documental',
    sources: [1, 3],
  },
  {
    id: 'ADM-01',
    year: 2026,
    name: 'Administración',
    responsible: 'Dirección',
    period: 'M1–M12',
    amount: 575400,
    priority: 1,
    status: 'Base documental',
    sources: [1, 3],
  },

  // Año 2 - 2027 (Ford Foundation) - Total $2,016,000
  {
    id: 'ACT-08',
    year: 2027,
    name: 'Mejoras del piloto',
    amount: 380000,
    priority: 2,
    status: 'Base documental',
    sources: [1, 3],
  },
  {
    id: 'ACT-09',
    year: 2027,
    name: 'Ampliación de protocolos',
    amount: 340000,
    priority: 2,
    status: 'Base documental',
    sources: [1, 3],
  },
  {
    id: 'ACT-10',
    year: 2027,
    name: 'Fortalecer MEAL',
    amount: 280000,
    priority: 2,
    status: 'Base documental',
    sources: [1, 3],
  },
  {
    id: 'ACT-11',
    year: 2027,
    name: 'Operación de casos',
    amount: 420000,
    priority: 1,
    isLargestInYear: true,
    status: 'Base documental',
    sources: [1, 3],
  },
  {
    id: 'ACT-12',
    year: 2027,
    name: 'Incidencia',
    amount: 220000,
    priority: 3,
    status: 'Base documental',
    sources: [1, 3],
  },
  {
    id: 'ACT-13',
    year: 2027,
    name: 'Revisión anual',
    amount: 176000,
    priority: 3,
    status: 'Base documental',
    sources: [1, 3],
  },
  {
    id: 'ADM-02',
    year: 2027,
    name: 'Administración',
    amount: 200000,
    priority: 1,
    status: 'Base documental',
    sources: [1, 3],
  },

  // Año 3 - 2028 (UNVFVT ONU) - Total $2,394,000
  {
    id: 'ACT-14',
    year: 2028,
    name: 'Evaluar sostenibilidad',
    amount: 380000,
    priority: 2,
    status: 'Base documental',
    sources: [1, 3],
  },
  {
    id: 'ACT-15',
    year: 2028,
    name: 'Evaluar contra línea base',
    amount: 320000,
    priority: 2,
    status: 'Base documental',
    sources: [1, 3],
  },
  {
    id: 'ACT-16',
    year: 2028,
    name: 'Asistencia legal y psicosocial',
    amount: 620000,
    priority: 1,
    isLargestInYear: true,
    status: 'Base documental',
    sources: [1, 3],
  },
  {
    id: 'ACT-17',
    year: 2028,
    name: 'Consolidar protocolos',
    amount: 300000,
    priority: 2,
    status: 'Base documental',
    sources: [1, 3],
  },
  {
    id: 'ACT-18',
    year: 2028,
    name: 'Sistematizar aprendizaje',
    amount: 280000,
    priority: 3,
    status: 'Base documental',
    sources: [1, 3],
  },
  {
    id: 'ACT-19',
    year: 2028,
    name: 'Decidir siguiente periodo',
    amount: 244000,
    priority: 4,
    status: 'Base documental',
    sources: [1, 3],
  },
  {
    id: 'ADM-03',
    year: 2028,
    name: 'Administración',
    amount: 250000,
    priority: 1,
    status: 'Base documental',
    sources: [1, 3],
  },
];

export const POA_YEAR_1_SCHEDULE = [
  {
    activity: 'Gobernanza y políticas',
    m1_3: '●',
    m4_6: '●',
    m7_9: '—',
    m10_12: 'Revisión',
  },
  {
    activity: 'Mapeo de actores',
    m1_3: '●',
    m4_6: '●',
    m7_9: 'Actualización',
    m10_12: 'Actualización',
  },
  {
    activity: 'Protocolos y datos',
    m1_3: 'Diseño',
    m4_6: '●',
    m7_9: 'Prueba',
    m10_12: 'Revisión',
  },
  {
    activity: 'Instrumento MEAL',
    m1_3: 'Diseño',
    m4_6: 'Prueba',
    m7_9: 'Aplicación',
    m10_12: 'Análisis',
  },
  {
    activity: 'Piloto',
    m1_3: 'Preparación',
    m4_6: 'Inicio condicionado',
    m7_9: '●',
    m10_12: 'Cierre y ajustes',
  },
  {
    activity: 'Línea base',
    m1_3: 'Definiciones',
    m4_6: 'Captura',
    m7_9: 'Análisis',
    m10_12: 'Informe',
  },
];

export const POA_YEAR_1_NOTE =
  'Periodos relativos (M1–M12), no una fecha de inicio aprobada. Casos reales solo con controles de datos, responsables competentes, canal de quejas y plan de continuidad.';

export const POA_YEAR_2_OBJECTIVES = [
  {
    objective: 'Consolidar el proceso',
    product: 'Manual actualizado y registro de cambios',
    decisionCriterion: 'No ampliar volumen si persisten fallas de seguridad o seguimiento',
  },
  {
    objective: 'Ampliar protocolos selectivamente',
    product: 'Protocolos confirmados, directorio actualizado',
    decisionCriterion: 'Solo con capacidad y aceptación real',
  },
  {
    objective: 'Fortalecer MEAL',
    product: 'Informe de indicadores y decisiones justificadas',
    decisionCriterion: 'Documentar datos faltantes y límites',
  },
  {
    objective: 'Evaluar servicio adicional',
    product: 'Decisión documentada: no desarrollar, aplazar o diseñar',
    decisionCriterion: 'Sin personal especializado, no se desarrolla',
  },
];

export const POA_YEAR_3_OBJECTIVES = [
  {
    objective: 'Evaluar sostenibilidad',
    product: 'Plan de sostenibilidad con escenarios y riesgos',
    exitCriterion: 'No declarar sostenibilidad sin recursos comprobables',
  },
  {
    objective: 'Evaluar objetivos',
    product: 'Informe de resultados de 3 años contra línea base',
    exitCriterion: 'Separar productos, resultados e impacto; sin causalidad sin método',
  },
  {
    objective: 'Decidir siguiente periodo',
    product: 'Plan estratégico siguiente',
    exitCriterion: 'Aprobación del Consejo y consulta a familias y actores',
  },
];

export const MEAL_REVIEW_CADENCE = [
  {
    subject: 'Actividades y productos',
    frequency: 'Mensual',
    onDeviation: 'Registrar causa, impacto, responsable y nueva fecha',
  },
  {
    subject: 'Indicadores',
    frequency: 'Mensual / trimestral',
    onDeviation: 'Validar datos, analizar causas, medida correctiva',
  },
  {
    subject: 'Protección de datos',
    frequency: 'Continuo; revisión mensual',
    onDeviation: 'Protocolo de incidente y limitar accesos',
  },
  {
    subject: 'Quejas e integridad',
    frequency: 'Al recibirse; agregada trimestral',
    onDeviation: 'Proteger personas, preservar registros, sin autoinvestigación',
  },
  {
    subject: 'Finanzas y carga',
    frequency: 'Mensual',
    onDeviation: 'Escenarios de contingencia si peligra una función esencial',
  },
];

export const MEAL_INDICATORS: { id: string; name: string; category: string }[] = [
  { id: 'ind-1', name: 'Acuse de derivaciones', category: 'Operación' },
  { id: 'ind-2', name: 'Continuidad percibida', category: 'Familias' },
  { id: 'ind-3', name: 'Protocolos vigentes', category: 'Actores' },
  { id: 'ind-4', name: 'Continuidad de comunicación', category: 'Familias' },
  { id: 'ind-5', name: 'Protección de datos', category: 'Seguridad' },
  { id: 'ind-6', name: 'Dependencia financiera', category: 'Finanzas' },
  { id: 'ind-7', name: 'Recorte de recursos', category: 'Finanzas' },
  { id: 'ind-8', name: 'Sobrecarga', category: 'Capacidad' },
  { id: 'ind-9', name: 'Vacante crítica', category: 'Personas' },
  { id: 'ind-10', name: 'Retrasos', category: 'Operación' },
  { id: 'ind-11', name: 'Quejas', category: 'Ética' },
  { id: 'ind-12', name: 'Conflictos de interés', category: 'Ética' },
  { id: 'ind-13', name: 'Estabilidad directiva', category: 'Gobernanza' },
  { id: 'ind-14', name: 'Cumplimiento de protocolos', category: 'Calidad' },
];

export const MEAL_THRESHOLD_NOTE =
  'Los umbrales son propuestas iniciales para validación durante el piloto. No derivan de datos históricos.';

export const MEAL_ALERT_STEPS = [
  { step: 1, label: 'Detectar y registrar' },
  { step: 2, label: 'Notificar y excluir implicados' },
  { step: 3, label: 'Evaluar seguridad' },
  { step: 4, label: 'Acción correctiva con fecha' },
  { step: 5, label: 'Verificar con evidencia' },
  { step: 6, label: 'Analizar tendencias' },
];

export const MEAL_ALERT_RULE =
  'Una alerta se cierra solo con evidencia del control aplicado, no por emitir una instrucción. La matriz RACI operativa (8 filas) asigna una sola autoridad final por actividad.';

// --- MÓDULO 4: GOBERNANZA ---
export const ORG_STRUCTURE = [
  {
    id: 'consejo',
    tier: 1,
    title: 'Consejo / Patronato',
    role: 'Aprueba estrategia, POA, presupuesto, riesgos y continuidad. Supervisa a Dirección.',
    limit: 'No dirige casos individuales ni investiga una denuncia que lo implique. Facultades sujetas a estatutos.',
    status: 'Propuesta' as StatusTag,
    sources: [1],
  },
  {
    id: 'direccion',
    tier: 2,
    title: 'Dirección Ejecutiva',
    role: 'Ejecuta la estrategia, administra recursos aprobados, coordina al equipo y rinde cuentas.',
    limit: 'No aprueba sus propios gastos excepcionales, no investiga su propia conducta, sin acceso indiscriminado a datos.',
    status: 'Propuesta' as StatusTag,
    sources: [1],
  },
  {
    id: 'equipo',
    tier: 3,
    title: 'Equipo operativo',
    role: 'Gestiona casos, protocolos, indicadores y protección de datos dentro de sus competencias.',
    limit: 'Sin tareas forenses, jurídicas o clínicas sin acreditación: deriva a actores competentes.',
    status: 'Propuesta' as StatusTag,
    sources: [1],
  },
  {
    id: 'quejas-ext',
    tier: 3,
    title: 'Instancia independiente de quejas',
    role: 'Recibe, clasifica y tramita quejas sobre personal o Dirección. Libre de conflicto; externa si no hay independencia interna.',
    limit: 'Requiere aprobación y recursos previos; recomienda medidas.',
    status: 'Pendiente de validación' as StatusTag,
    sources: [1],
  },
];

export interface RaciRow {
  action: string;
  consejo: string;
  direccion: string;
  datos: string;
  quejasExt: string;
  coordCasos: string;
}

export const CONTINGENCY_RACI: RaciRow[] = [
  {
    action: 'Convocar sesión extraordinaria',
    consejo: 'A/R',
    direccion: 'R',
    datos: 'I',
    quejasExt: 'I',
    coordCasos: 'I',
  },
  {
    action: 'Activar continuidad sin Dirección',
    consejo: 'A',
    direccion: 'R',
    datos: 'C',
    quejasExt: 'I',
    coordCasos: 'R',
  },
  {
    action: 'Custodia y restricción de accesos',
    consejo: 'I',
    direccion: 'A',
    datos: 'R',
    quejasExt: 'C',
    coordCasos: 'C',
  },
  {
    action: 'Designar Dirección interina',
    consejo: 'A/R',
    direccion: 'I',
    datos: 'C',
    quejasExt: 'C',
    coordCasos: 'I',
  },
  {
    action: 'Investigar denuncia contra Dirección',
    consejo: 'A (habilita)',
    direccion: 'I',
    datos: 'C',
    quejasExt: 'R',
    coordCasos: 'I',
  },
  {
    action: 'Gastos urgentes',
    consejo: 'A según estatutos',
    direccion: 'R',
    datos: 'I',
    quejasExt: 'I',
    coordCasos: 'I',
  },
  {
    action: 'Reanudar tras incidente grave',
    consejo: 'A si hay riesgo institucional',
    direccion: 'R',
    datos: 'R',
    quejasExt: 'C',
    coordCasos: 'C',
  },
];

export const RECUSAL_RULE =
  'Regla de recusación: si la queja implica al Consejo, la persona implicada se recusa y se activa la revisión externa aprobada. La matriz no concede facultades legales: firma, representación, contratación y pagos se verifican contra estatutos.';

export const AUTHORITY_MATRIX = [
  {
    decision: 'POA y modificaciones menores',
    approver: 'Dirección, con reporte al Consejo',
    status: 'Propuesta' as StatusTag,
  },
  {
    decision: 'Recorte que afecte funciones esenciales',
    approver: 'Consejo',
    status: 'Propuesta' as StatusTag,
  },
  {
    decision: 'Gasto urgente',
    approver: 'Según límites aprobados (pendientes de definir)',
    status: 'Pendiente de validación' as StatusTag,
  },
  {
    decision: 'Activar continuidad',
    approver: 'Dirección, o Consejo si no está disponible',
    status: 'Propuesta' as StatusTag,
  },
  {
    decision: 'Nombrar Dirección interina',
    approver: 'Consejo, según estatutos',
    status: 'Pendiente de validación' as StatusTag,
  },
  {
    decision: 'Investigar denuncia contra Dirección',
    approver: 'Consejo no implicado autoriza; ejecuta instancia externa',
    status: 'Propuesta' as StatusTag,
  },
  {
    decision: 'Reanudar actividad suspendida',
    approver: 'Dirección y Consejo según gravedad',
    status: 'Propuesta' as StatusTag,
  },
];

export const CONFLICT_PHASES = [
  '1. Prevención',
  '2. Recepción',
  '3. Evaluación inicial',
  '4. Investigación',
  '5. Resolución',
  '6. Seguimiento',
];

export const CONFLICT_RULE =
  'Declaración al incorporarse, anual y extraordinaria. La persona señalada no decide su caso. Si implica a Dirección o Consejo: instancia externa. Cierre solo con evidencia, no por emitir una política.';

export const COMPLAINT_STAGES = [
  { stage: '1. Acceso', detail: 'Canal independiente y accesible; no se rechaza por ser anónima.' },
  { stage: '2. Recepción', detail: 'Confirmación de recepción en 3 días hábiles (propuesta de diseño).' },
  { stage: '3. Clasificación', detail: 'Triage / clasificación en 2 días hábiles (propuesta de diseño).' },
  { stage: '4. Riesgo inmediato', detail: 'Sin demora: la seguridad prevalece.' },
  { stage: '5. Investigación imparcial', detail: 'Plan de investigación en 10 días; personas señaladas excluidas.' },
  { stage: '6. Resolución razonada', detail: 'Resolución objetivo en 30 días hábiles con vía de revisión.' },
];

export const COMPLAINT_DEADLINES = [
  { metric: '3 días hábiles', label: 'Confirmación de recepción' },
  { metric: '2 días hábiles', label: 'Triage / clasificación' },
  { metric: '10 / 30 días hábiles', label: 'Plan de investigación en 10 días; resolución objetivo en 30' },
];

export const SIMULATED_COLLECTIVE_COMPLAINT_RESPONSE =
  'ALERTA PUENTE recibe con seriedad las preocupaciones expresadas por las familias. No presumimos que las alegaciones estén comprobadas ni las descartamos. Activaremos un canal independiente para registrar las quejas, evaluar riesgos inmediatos y proteger la confidencialidad; las personas señaladas no participarán en la investigación ni en la resolución. Revisaremos tiempos de respuesta, continuidad de comunicación y calidad de las derivaciones, y comunicaremos los pasos generales y las medidas correctivas compatibles con la privacidad. La presentación de una queja no afectará el acceso al acompañamiento. Si no podemos atender temporalmente nuevas solicitudes con seguridad, lo explicaremos y ofreceremos orientación o derivación responsable cuando sea posible.';

export interface RiskItem {
  id: string;
  risk: string;
  probability: 'Media' | 'Alta (diseño)' | 'No estimable';
  impact: 'Alto' | 'Muy alto';
  control: string;
  status: StatusTag;
  sources: number[];
}

export const RISK_MATRIX: RiskItem[] = [
  {
    id: 'r1',
    risk: 'Pérdida o reducción de financiamiento',
    probability: 'Media',
    impact: 'Alto',
    control: 'Escenarios 20/40/60%, presupuesto por función',
    status: 'Base documental',
    sources: [1],
  },
  {
    id: 'r2',
    risk: 'Vacante de función crítica',
    probability: 'Media',
    impact: 'Alto',
    control: 'Suplente, documentación, límite de admisión',
    status: 'Base documental',
    sources: [1],
  },
  {
    id: 'r3',
    risk: 'Filtración o acceso indebido a datos',
    probability: 'No estimable',
    impact: 'Muy alto',
    control: 'Minimización, acceso por rol, protocolo de incidente',
    status: 'Base documental',
    sources: [1, 9],
  },
  {
    id: 'r4',
    risk: 'Derivación sin recepción confirmada',
    probability: 'No estimable',
    impact: 'Alto',
    control: 'Acuse, seguimiento y escalamiento alterno',
    status: 'Base documental',
    sources: [1],
  },
  {
    id: 'r5',
    risk: 'Queja contra Dirección sin independencia',
    probability: 'Alta (diseño)',
    impact: 'Alto',
    control: 'Instancia externa aprobada y financiada antes de operar',
    status: 'Pendiente de validación',
    sources: [1],
  },
  {
    id: 'r6',
    risk: 'Conflicto de interés no declarado',
    probability: 'No estimable',
    impact: 'Alto',
    control: 'Declaraciones, recusación, revisión externa',
    status: 'Base documental',
    sources: [1],
  },
  {
    id: 'r7',
    risk: 'Demanda superior a capacidad',
    probability: 'No estimable',
    impact: 'Alto',
    control: 'Criterios de admisión y revisión de carga',
    status: 'Base documental',
    sources: [1],
  },
  {
    id: 'r8',
    risk: 'Pérdida de confianza de actores',
    probability: 'No estimable',
    impact: 'Alto',
    control: 'Protocolos claros, seguimiento, comunicación transparente',
    status: 'Base documental',
    sources: [1],
  },
];

export interface ResidualRisk {
  id: string;
  rank: number;
  title: string;
  severity: 'Muy alta' | 'Alta';
  closureCondition: string;
  linkedConditionIds: number[];
  status: StatusTag;
}

export const RESIDUAL_RISKS: ResidualRisk[] = [
  {
    id: 'res-1',
    rank: 1,
    title: 'Sin instancia independiente de quejas',
    severity: 'Muy alta',
    closureCondition: 'Canal contratado, probado y ruta de recusación documentada.',
    linkedConditionIds: [1, 5],
    status: 'Pendiente de validación',
  },
  {
    id: 'res-2',
    rank: 2,
    title: 'Protección de datos no probada',
    severity: 'Muy alta',
    closureCondition: 'Prueba documentada y protocolo validado.',
    linkedConditionIds: [3, 4, 7],
    status: 'Pendiente de validación',
  },
  {
    id: 'res-3',
    rank: 3,
    title: 'Recursos insuficientes para funciones esenciales',
    severity: 'Muy alta',
    closureCondition: 'Recursos mínimos confirmados y plan probado.',
    linkedConditionIds: [3, 9],
    status: 'Pendiente de validación',
  },
  {
    id: 'res-4',
    rank: 4,
    title: 'Facultades de interinidad no validadas',
    severity: 'Alta',
    closureCondition: 'Acta y documentos jurídicamente validados.',
    linkedConditionIds: [1, 2, 4],
    status: 'Pendiente de validación',
  },
  {
    id: 'res-5',
    rank: 5,
    title: 'Sin línea base ni datos de capacidad',
    severity: 'Alta',
    closureCondition: 'Piloto controlado y línea base aprobada.',
    linkedConditionIds: [6, 8, 9],
    status: 'Pendiente de validación',
  },
];

export const SUCCESSION_STEPS = [
  '1. Comunicar y documentar la vacante',
  '2. Consejo verifica y convoca sesión extraordinaria',
  '3. Designar interina con duración, facultades y límites',
  '4. Traspaso seguro y revocación de accesos',
  '5. Informar a personal, familias y actores',
  '6. Revisar operación y definir selección permanente',
  '7. Documentar lecciones y actualizar el plan',
];

export const CONTINUITY_LEVELS = [
  {
    level: 'Esenciales',
    detail: 'Comunicación mínima, custodia, incidentes graves, seguimiento prioritario. Revisión inicial en 24 h.',
    accent: '#006B6B',
  },
  {
    level: 'Reducibles',
    detail: 'Difusión, viajes no esenciales, expansión, tareas diferibles.',
    accent: '#D99B26',
  },
  {
    level: 'Suspendibles',
    detail: 'Nuevos servicios, expansión, nuevas admisiones sin capacidad segura.',
    accent: '#B8332A',
  },
  {
    level: 'Reanudación',
    detail: 'Solo con evidencia de que la causa de suspensión se corrigió.',
    accent: '#0D2B4E',
  },
];

export const QUADRUPLE_SHOCK_TIMELINE = [
  {
    horizon: '24 h',
    action: 'Activar continuidad y proteger expedientes.',
  },
  {
    horizon: '72 h',
    action: 'Designar Dirección interina, fijar límites y activar revisión independiente.',
  },
  {
    horizon: '30 días',
    action: 'POA revisado y blindaje de funciones esenciales.',
  },
  {
    horizon: '90 días',
    action: 'Decidir operación limitada o pausa ordenada.',
  },
];

// --- 9 CONDICIONES ANTES DE OPERAR ---
export interface PreOperationCondition {
  id: number;
  text: string;
  state: 'Pendiente';
  status: StatusTag;
}

export const PRE_OPERATION_CONDITIONS: PreOperationCondition[] = [
  {
    id: 1,
    text: 'Aprobación formal de gobernanza, autoridad, conflictos, quejas y continuidad.',
    state: 'Pendiente',
    status: 'Pendiente de validación',
  },
  {
    id: 2,
    text: 'Responsables y suplentes designados, con competencias y límites de acceso.',
    state: 'Pendiente',
    status: 'Pendiente de validación',
  },
  {
    id: 3,
    text: 'Recursos mínimos confirmados: datos, comunicación y seguimiento.',
    state: 'Pendiente',
    status: 'Pendiente de validación',
  },
  {
    id: 4,
    text: 'Validación jurídica: consentimiento, privacidad, transferencias, firma.',
    state: 'Pendiente',
    status: 'Pendiente de validación',
  },
  {
    id: 5,
    text: 'Canal independiente de quejas probado, con protección contra represalias.',
    state: 'Pendiente',
    status: 'Pendiente de validación',
  },
  {
    id: 6,
    text: 'Protocolos y directorio verificados; contactos no son acuerdos.',
    state: 'Pendiente',
    status: 'Pendiente de validación',
  },
  {
    id: 7,
    text: 'Simulacro: incidente de datos, renuncia, recorte y queja colectiva.',
    state: 'Pendiente',
    status: 'Pendiente de validación',
  },
  {
    id: 8,
    text: 'MEAL con definiciones, línea base y umbrales revisados con datos reales.',
    state: 'Pendiente',
    status: 'Pendiente de validación',
  },
  {
    id: 9,
    text: 'Criterios transparentes para limitar admisiones y derivar con responsabilidad.',
    state: 'Pendiente',
    status: 'Pendiente de validación',
  },
];

export function formatMXN(value: number): string {
  return `$${Math.round(value).toLocaleString('en-US')} MXN`;
}
