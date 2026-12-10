import React, { useEffect, useMemo, useState } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { Check, Copy, Download, RotateCcw } from 'lucide-react';
import { AppRoute } from '../routes';
import {
  COMPLAINT_STAGES,
  CRITICAL_FUNCTIONS,
  PRE_OPERATION_CONDITIONS,
  SIMULATED_COLLECTIVE_COMPLAINT_RESPONSE,
  formatMXN,
} from '../data/alertaPuente';
import {
  DEFAULT_STRESS_STATE,
  STRESS_MITIGATIONS,
  STRESS_MODULES,
  STRESS_SCENARIOS,
} from '../stress/registry';
import {
  runStressSimulation,
  searchParamsToState,
  stateToSearchParams,
} from '../stress/engine';
import { ModuleId, StressVariablesState } from '../stress/types';
import { SliderControl } from '../stress/components/SliderControl';
import { ToggleControl } from '../stress/components/ToggleControl';
import { SelectControl } from '../stress/components/SelectControl';
import { ResponseTimeline } from '../stress/components/ResponseTimeline';
import { StatusBadge } from '../components/StatusBadge';
import { ResilienceGauge } from '../components/ResilienceGauge';
import { SourceSuperscript } from '../components/SourceSuperscript';

interface StressLabPageProps {
  onNavigate: (route: AppRoute, hashOrQuery?: string) => void;
}

export const StressLabPage: React.FC<StressLabPageProps> = ({ onNavigate }) => {
  const initialParsed = useMemo(
    () => searchParamsToState(typeof window !== 'undefined' ? window.location.search : ''),
    []
  );

  const [scenarioId, setScenarioId] = useState<string>(initialParsed.scenarioId);
  const [moduleFilter, setModuleFilter] = useState<string>(initialParsed.moduleFilter);
  const [vars, setVars] = useState<StressVariablesState>(initialParsed.state);
  const [activityYearFilter, setActivityYearFilter] = useState<'all' | 2026 | 2027 | 2028>('all');
  const [copiedLink, setCopiedLink] = useState(false);

  // Sincronizar URL sin recargar página
  useEffect(() => {
    const query = stateToSearchParams(vars, scenarioId, moduleFilter);
    const nextUrl = `/laboratorio${query}`;
    window.history.replaceState({}, '', nextUrl);
  }, [vars, scenarioId, moduleFilter]);

  const result = useMemo(() => runStressSimulation(vars, scenarioId), [vars, scenarioId]);

  const activeScenarioObj =
    STRESS_SCENARIOS.find((s) => s.id === scenarioId) || STRESS_SCENARIOS[7];

  const handleSelectScenario = (id: string) => {
    const sc = STRESS_SCENARIOS.find((s) => s.id === id);
    if (!sc) return;
    setScenarioId(sc.id);
    setVars({
      ...DEFAULT_STRESS_STATE,
      ...sc.initialState,
    });
  };

  const handleReset = () => {
    setScenarioId('simulador-libre');
    setModuleFilter('all');
    setVars({ ...DEFAULT_STRESS_STATE });
  };

  const updateVar = <K extends keyof StressVariablesState>(
    key: K,
    value: StressVariablesState[K]
  ) => {
    setVars((prev) => ({ ...prev, [key]: value }));
  };

  const handleSingleVacancySelect = (roleId: string) => {
    setVars((prev) => ({
      ...prev,
      vacantDireccion: roleId === 'direccion',
      vacantCoordinacion: roleId === 'coordinacion',
      vacantEnlace: roleId === 'enlace',
      vacantMeal: roleId === 'meal',
      vacantDatos: roleId === 'datos',
      vacantQuejas: roleId === 'quejas',
    }));
  };

  const currentSingleVacancyId = vars.vacantDireccion
    ? 'direccion'
    : vars.vacantCoordinacion
    ? 'coordinacion'
    : vars.vacantEnlace
    ? 'enlace'
    : vars.vacantMeal
    ? 'meal'
    : vars.vacantDatos
    ? 'datos'
    : vars.vacantQuejas
    ? 'quejas'
    : 'coordinacion';

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      // Fallback silencioso si clipboard no está permitido
    }
  };

  const handleExport = (format: 'json' | 'txt') => {
    const timestamp = new Date().toISOString().slice(0, 10);
    let content = '';
    let mime = 'application/json';
    let ext = 'json';

    if (format === 'json') {
      content = JSON.stringify(
        {
          proyecto: 'ALERTA PUENTE',
          estado: 'Supuesto de estrés (fase de diseño)',
          escenario: result.scenarioTitle,
          variables: vars,
          resultado: result,
        },
        null,
        2
      );
    } else {
      mime = 'text/plain;charset=utf-8';
      ext = 'txt';
      content = [
        `ALERTA PUENTE — LABORATORIO DE ESTRÉS (${timestamp})`,
        `Escenario: ${result.scenarioTitle} [Supuesto de estrés]`,
        `Presupuesto planeado: ${formatMXN(result.plannedTotal)}`,
        `Presupuesto restante estimado: ${formatMXN(result.remainingTotal)} (-${result.effectiveCutPercent}%)`,
        `Resiliencia base oficial: ${result.baseResilience}/100`,
        `Resiliencia simulada (supuesto): ${result.simulatedResilience}/100`,
        '',
        'QUÉ SE PROTEGE:',
        ...result.protectedItems.map((i) => `- ${i}`),
        '',
        'QUÉ SE REDUCE O SUSPENDE:',
        ...result.reducedOrSuspendedItems.map((i) => `- ${i}`),
        '',
        'QUIÉN APRUEBA:',
        ...result.approvingAuthorities.map((i) => `- ${i}`),
        '',
        `PLAZO DE REVISIÓN: ${result.reviewCadence}`,
        '',
        'ALERTAS MEAL ACTIVADAS:',
        ...(result.activatedMealAlerts.length > 0
          ? result.activatedMealAlerts.map((a) => `- ${a}`)
          : ['- Ninguna']),
      ].join('\n');
    }

    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `alerta-puente-${scenarioId}-${timestamp}.${ext}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const visibleModules =
    moduleFilter === 'all'
      ? STRESS_MODULES
      : STRESS_MODULES.filter((m) => m.id === (moduleFilter as ModuleId));

  const resilienceCompareData = result.dimensionDeltas.map((d) => ({
    name: d.label,
    Base: d.baseScore,
    Simulada: d.simulatedScore,
  }));

  const visibleActivityImpacts =
    activityYearFilter === 'all'
      ? result.activityImpacts
      : result.activityImpacts.filter((a) => a.year === activityYearFilter);

  return (
    <div className="space-y-6">
      {/* Encabezado del laboratorio */}
      <header className="border-b border-slate-200 pb-4 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs font-semibold text-[#94231B] mb-1">
            MOTOR DE SIMULACIÓN DECLARATIVO · 4 MÓDULOS
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A]">
            Laboratorio de estrés institucional
            <SourceSuperscript sources={[1, 2, 3]} onNavigate={onNavigate} />
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Todos los resultados son supuestos hipotéticos calculados sobre los montos reales del POA y las reglas de gobernanza del informe.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleCopyLink}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold border border-slate-300 bg-white hover:border-[#0D2B4E] text-slate-800 rounded-[4px] cursor-pointer"
          >
            {copiedLink ? <Check className="w-3.5 h-3.5 text-[#006B6B]" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copiedLink ? 'Enlace copiado' : 'Copiar enlace del escenario'}</span>
          </button>
          <button
            type="button"
            onClick={() => handleExport('txt')}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold border border-slate-300 bg-white hover:border-[#0D2B4E] text-slate-800 rounded-[4px] cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Exportar TXT</span>
          </button>
          <button
            type="button"
            onClick={() => handleExport('json')}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold border border-slate-300 bg-white hover:border-[#0D2B4E] text-slate-800 rounded-[4px] cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Exportar JSON</span>
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold bg-slate-900 hover:bg-slate-700 text-white rounded-[4px] cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Restablecer</span>
          </button>
        </div>
      </header>

      {/* Selector de 8 escenarios precargados */}
      <section aria-labelledby="escenarios-precargados" className="bg-white border border-slate-200 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <h2 id="escenarios-precargados" className="text-sm font-bold text-[#0F172A]">
            8 escenarios precargados (un clic)
          </h2>
          <StatusBadge status="Supuesto de estrés" compact />
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2">
          {STRESS_SCENARIOS.map((sc) => {
            const active = scenarioId === sc.id;
            return (
              <button
                key={sc.id}
                type="button"
                onClick={() => handleSelectScenario(sc.id)}
                className={`px-2.5 py-2 text-xs font-semibold border rounded-[4px] text-left transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#B8332A] text-white border-[#94231B]'
                    : 'bg-slate-50 text-slate-800 border-slate-200 hover:border-[#0D2B4E]'
                }`}
              >
                {sc.shortLabel}
              </button>
            );
          })}
        </div>
        <p className="mt-3 text-xs text-slate-700">{activeScenarioObj.description}</p>

        {activeScenarioObj.featuredVacancySelector && (
          <div className="mt-3 pt-3 border-t border-slate-200 flex flex-wrap items-center gap-2">
            <label htmlFor="single-vacancy-select" className="text-xs font-semibold text-[#0D2B4E]">
              Función crítica vacante a probar:
            </label>
            <select
              id="single-vacancy-select"
              value={currentSingleVacancyId}
              onChange={(e) => handleSingleVacancySelect(e.target.value)}
              className="px-3 py-1.5 text-xs border border-slate-300 bg-white rounded-[3px]"
            >
              {CRITICAL_FUNCTIONS.map((f) => (
                <option key={f.id} value={f.id}>
                  {f.name}
                </option>
              ))}
            </select>
          </div>
        )}
      </section>

      {/* Layout principal: Controles (izquierda) + Resultados recalculados en vivo (derecha) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Columna de controles por módulo + mitigaciones */}
        <aside className="lg:col-span-4 space-y-4">
          <div className="bg-white border border-slate-200 p-4">
            <h2 className="text-sm font-bold text-[#0F172A] mb-2">
              Filtrar controles por módulo
            </h2>
            <div className="flex flex-wrap gap-1">
              {[
                { id: 'all', label: 'Todos' },
                { id: 'm1', label: '1 · Operación' },
                { id: 'm2', label: '2 · Estrategia' },
                { id: 'm3', label: '3 · POA' },
                { id: 'm4', label: '4 · Gobernanza' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setModuleFilter(tab.id)}
                  className={`px-2.5 py-1 text-xs font-medium rounded-[3px] border cursor-pointer ${
                    moduleFilter === tab.id
                      ? 'bg-[#0D2B4E] text-white border-[#0D2B4E]'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-[#0D2B4E]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {visibleModules.map((mod) => (
            <div key={mod.id} className="bg-white border border-slate-200 p-4">
              <div className="mb-2 pb-2 border-b border-slate-200">
                <div className="font-mono text-[11px] font-semibold text-[#006B6B]">
                  {mod.code}
                </div>
                <h3 className="font-display text-sm font-bold text-[#0F172A]">{mod.title}</h3>
              </div>
              <div>
                {mod.variables.map((v) => {
                  const val = vars[v.key];
                  if (v.type === 'slider') {
                    return (
                      <SliderControl
                        key={String(v.key)}
                        variable={v}
                        value={Number(val)}
                        onChange={(num) =>
                          updateVar(v.key, num as StressVariablesState[typeof v.key])
                        }
                      />
                    );
                  }
                  if (v.type === 'select') {
                    return (
                      <SelectControl
                        key={String(v.key)}
                        variable={v}
                        value={String(val)}
                        onChange={(str) =>
                          updateVar(v.key, str as StressVariablesState[typeof v.key])
                        }
                      />
                    );
                  }
                  return (
                    <ToggleControl
                      key={String(v.key)}
                      variable={v}
                      checked={Boolean(val)}
                      onChange={(chk) =>
                        updateVar(v.key, chk as StressVariablesState[typeof v.key])
                      }
                    />
                  );
                })}
              </div>
            </div>
          ))}

          {/* Mitigaciones (condiciones de cierre / riesgos residuales) */}
          <div className="bg-white border border-slate-200 border-t-2 border-t-[#006B6B] p-4">
            <div className="flex items-center justify-between gap-2 mb-2">
              <h3 className="font-display text-sm font-bold text-[#0F172A]">
                Mitigaciones (condiciones de cierre)
              </h3>
              <StatusBadge status="Propuesta" compact />
            </div>
            <p className="text-xs text-slate-600 mb-3">
              Activar una condición de cierre probada devuelve puntos en las dimensiones vinculadas del simulador.
            </p>
            <div className="divide-y divide-slate-200">
              {STRESS_MITIGATIONS.map((mit) => {
                const checked = Boolean(vars[mit.key]);
                return (
                  <div key={String(mit.key)} className="py-2.5 flex items-start justify-between gap-3">
                    <div>
                      <label
                        htmlFor={`mit-${String(mit.key)}`}
                        className="text-xs font-semibold text-slate-900 block cursor-pointer"
                      >
                        {mit.label}
                      </label>
                      <div className="text-[11px] text-slate-500">{mit.closureReference}</div>
                      <div className="text-[11px] font-mono text-[#006B6B]">
                        {mit.restoredPointsNote}
                      </div>
                    </div>
                    <input
                      id={`mit-${String(mit.key)}`}
                      type="checkbox"
                      checked={checked}
                      onChange={(e) =>
                        updateVar(
                          mit.key,
                          e.target.checked as StressVariablesState[typeof mit.key]
                        )
                      }
                      className="mt-1 h-4 w-4 accent-[#006B6B] cursor-pointer"
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </aside>

        {/* Columna de resultados recalculados */}
        <div className="lg:col-span-8 space-y-6">
          {/* Resumen superior: Presupuesto + Resiliencia simulada */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white border border-slate-200 border-t-2 border-t-[#B8332A] p-5">
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-xs font-bold text-[#0F172A]">
                  Impacto financiero en POA 2026–2028
                </span>
                <StatusBadge status="Supuesto de estrés" compact />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <div className="text-[11px] text-slate-500">Restante simulado</div>
                  <div className="font-mono text-xl font-bold text-[#0D2B4E] tabular-nums">
                    {formatMXN(result.remainingTotal)}
                  </div>
                </div>
                <div>
                  <div className="text-[11px] text-slate-500">Monto perdido</div>
                  <div className="font-mono text-xl font-bold text-[#B8332A] tabular-nums">
                    −{formatMXN(result.lostTotal)}
                  </div>
                </div>
              </div>
              <div className="mt-3 pt-3 border-t border-slate-200 text-xs text-slate-600 flex justify-between">
                <span>Base planeada: {formatMXN(result.plannedTotal)}</span>
                <span className="font-mono font-semibold text-[#94231B]">
                  Recorte efectivo: {result.effectiveCutPercent}%
                </span>
              </div>
              <p className="mt-2 text-[11px] text-[#6E4700] bg-[#FDF6E4] border border-[#E8C87A] p-2">
                {result.financialPreconditionNote}
              </p>
            </div>

            <div className="bg-white border border-slate-200 border-t-2 border-t-[#B8332A] p-5 flex flex-col justify-between">
              <ResilienceGauge
                score={result.simulatedResilience}
                label={`Resiliencia simulada (oficial base: ${result.baseResilience}/100)`}
                status="Supuesto de estrés"
                note={result.resilienceDisclaimer}
                size="sm"
              />
            </div>
          </div>

          {/* Gráfico comparativo de dimensiones: Base oficial vs Simulada */}
          <div className="bg-white border border-slate-200 p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <h3 className="font-display text-base font-bold text-[#0F172A]">
                Comparación por dimensión: Base oficial (29/100) vs. Supuesto de estrés ({result.simulatedResilience}/100)
              </h3>
              <StatusBadge status="Supuesto de estrés" compact />
            </div>
            <div
              className="h-56 w-full"
              role="img"
              aria-label="Comparación entre los puntajes base oficiales de resiliencia y los puntajes simulados bajo el escenario activo"
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={resilienceCompareData}
                  margin={{ top: 10, right: 16, left: 0, bottom: 8 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                  <XAxis
                    dataKey="name"
                    tick={{ fontSize: 10, fill: '#334155' }}
                    interval={0}
                  />
                  <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: '#475569' }} />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="Base" name="Base oficial (29/100)" fill="#0D2B4E" maxBarSize={32} />
                  <Bar
                    dataKey="Simulada"
                    name="Simulada (Supuesto de estrés)"
                    fill="#B8332A"
                    maxBarSize={32}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="mt-3 pt-3 border-t border-slate-200 space-y-1">
              <div className="text-xs font-semibold text-[#0F172A]">
                Explicación del recálculo por dimensión:
              </div>
              {result.explanationNotes.map((note, idx) => (
                <p key={idx} className="text-xs text-slate-700 leading-snug">
                  • {note}
                </p>
              ))}
            </div>
          </div>

          {/* Línea de tiempo de respuesta */}
          <ResponseTimeline steps={result.timeline} />

          {/* Decisiones institucionales obligatorias */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white border border-slate-200 border-t-2 border-t-[#006B6B] p-4">
              <h3 className="text-sm font-bold text-[#006B6B] mb-2">Qué se protege</h3>
              <ul className="space-y-1.5 text-xs text-slate-800">
                {result.protectedItems.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </div>

            <div className="bg-white border border-slate-200 border-t-2 border-t-[#B8332A] p-4">
              <h3 className="text-sm font-bold text-[#94231B] mb-2">
                Qué se reduce o suspende
              </h3>
              <ul className="space-y-1.5 text-xs text-slate-800">
                {result.reducedOrSuspendedItems.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </div>

            <div className="bg-white border border-slate-200 border-t-2 border-t-[#D99B26] p-4">
              <h3 className="text-sm font-bold text-[#8A5A00] mb-2">Qué se aplaza</h3>
              <ul className="space-y-1.5 text-xs text-slate-800">
                {result.deferredItems.length > 0 ? (
                  result.deferredItems.map((item) => <li key={item}>• {item}</li>)
                ) : (
                  <li>• Sin aplazamientos adicionales activos.</li>
                )}
              </ul>
            </div>

            <div className="bg-white border border-slate-200 border-t-2 border-t-[#0D2B4E] p-4">
              <h3 className="text-sm font-bold text-[#0D2B4E] mb-2">
                Quién aprueba y plazo de revisión
              </h3>
              <ul className="space-y-1.5 text-xs text-slate-800 mb-2">
                {result.approvingAuthorities.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
              <p className="text-xs font-mono text-[#0D2B4E] pt-2 border-t border-slate-100">
                Revisión: {result.reviewCadence}
              </p>
            </div>
          </div>

          {/* Vacantes activas (si las hay) */}
          {result.vacancyImpacts.length > 0 && (
            <div className="bg-white border border-slate-200 p-4 space-y-3">
              <h3 className="text-sm font-bold text-[#0F172A]">
                Vacantes críticas activadas y alternativa temporal
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {result.vacancyImpacts.map((v) => (
                  <div key={v.role} className="border border-slate-200 bg-slate-50 p-3 text-xs">
                    <div className="font-bold text-[#94231B]">{v.role}</div>
                    <div className="text-slate-700 mt-1">
                      <strong>Riesgo:</strong> {v.risk}
                    </div>
                    <div className="text-slate-800 mt-1">
                      <strong>Alternativa temporal:</strong> {v.alternative}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Procedimiento de queja cuando aplica */}
          {result.showComplaintProcedure && (
            <div className="bg-white border border-slate-200 p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-bold text-[#0F172A]">
                  Ruta obligatoria de quejas (6 etapas · plazos propuestos)
                </h3>
                <StatusBadge status="Propuesta" compact />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                {COMPLAINT_STAGES.map((st) => (
                  <div key={st.stage} className="border border-slate-200 p-2.5 text-xs">
                    <div className="font-mono font-bold text-[#006B6B]">{st.stage}</div>
                    <p className="text-slate-700 mt-0.5">{st.detail}</p>
                  </div>
                ))}
              </div>
              {result.showCollectiveResponse && (
                <div className="bg-[#FCECEB] border border-[#E5ACA8] p-3 text-xs text-[#5C1510] leading-relaxed">
                  <strong>Respuesta institucional simulada: </strong>“
                  {SIMULATED_COLLECTIVE_COMPLAINT_RESPONSE}”
                </div>
              )}
            </div>
          )}

          {/* Alertas MEAL, Riesgos residuales agravados y Condiciones bloqueadas */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white border border-slate-200 p-4">
              <h3 className="text-xs font-bold text-[#0F172A] mb-2">
                Alertas MEAL activadas ({result.activatedMealAlerts.length}/14)
              </h3>
              {result.activatedMealAlerts.length === 0 ? (
                <p className="text-xs text-slate-500">Sin alertas MEAL activadas en este estado.</p>
              ) : (
                <ul className="space-y-1 text-xs text-[#94231B] font-medium">
                  {result.activatedMealAlerts.map((a) => (
                    <li key={a}>▲ {a}</li>
                  ))}
                </ul>
              )}
            </div>

            <div className="bg-white border border-slate-200 p-4">
              <h3 className="text-xs font-bold text-[#0F172A] mb-2">
                Riesgos residuales agravados ({result.aggravatedResidualRisks.length}/5)
              </h3>
              {result.aggravatedResidualRisks.length === 0 ? (
                <p className="text-xs text-slate-500">
                  Ningún riesgo residual agravado adicional (siguen pendientes antes de operar).
                </p>
              ) : (
                <ul className="space-y-1.5 text-xs text-slate-800">
                  {result.aggravatedResidualRisks.map((r) => (
                    <li key={r.rank}>
                      <span className="font-mono font-bold text-[#B8332A]">#{r.rank}</span> {r.title}{' '}
                      <span className="text-slate-500">({r.severity})</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="bg-white border border-slate-200 p-4">
              <h3 className="text-xs font-bold text-[#0F172A] mb-2">
                Condiciones de cierre bloqueadas ({result.blockedConditionIds.length}/9)
              </h3>
              <ul className="space-y-1 text-xs text-slate-700">
                {PRE_OPERATION_CONDITIONS.filter((c) =>
                  result.blockedConditionIds.includes(c.id)
                ).map((c) => (
                  <li key={c.id}>
                    <span className="font-mono font-semibold text-[#0D2B4E]">#{c.id}</span> {c.text}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Tabla de actividades del POA afectadas según prioridad del Módulo 1 */}
          <div className="bg-white border border-slate-200 overflow-hidden">
            <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-sm font-bold text-[#0F172A]">
                  Asignación simulada de presupuesto POA por prioridad del Módulo 1
                </h3>
                <p className="text-xs text-slate-600">
                  Primero se protege Prioridad 1 (Inmediata) y se recorta desde Prioridad 4 (Condicionada).
                </p>
              </div>
              <div className="flex gap-1">
                {(['all', 2026, 2027, 2028] as const).map((yr) => (
                  <button
                    key={String(yr)}
                    type="button"
                    onClick={() => setActivityYearFilter(yr)}
                    className={`px-2.5 py-1 text-xs font-mono rounded-[3px] border cursor-pointer ${
                      activityYearFilter === yr
                        ? 'bg-[#0D2B4E] text-white border-[#0D2B4E]'
                        : 'bg-white text-slate-700 border-slate-200'
                    }`}
                  >
                    {yr === 'all' ? 'Todos' : yr}
                  </button>
                ))}
              </div>
            </div>
            <div className="overflow-x-auto max-h-96 overflow-y-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead className="sticky top-0 bg-[#0D2B4E] text-white">
                  <tr>
                    <th className="py-2.5 px-3 font-semibold">Año · ID</th>
                    <th className="py-2.5 px-3 font-semibold">Actividad</th>
                    <th className="py-2.5 px-3 font-semibold">Prioridad</th>
                    <th className="py-2.5 px-3 font-semibold text-right">Planeado</th>
                    <th className="py-2.5 px-3 font-semibold text-right">Restante</th>
                    <th className="py-2.5 px-3 font-semibold">Estado simulado</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {visibleActivityImpacts.map((row) => (
                    <tr key={row.id} className="hover:bg-slate-50">
                      <td className="py-2 px-3 font-mono font-semibold text-[#0D2B4E] whitespace-nowrap">
                        {row.year} · {row.id}
                      </td>
                      <td className="py-2 px-3 text-slate-900 font-medium">{row.name}</td>
                      <td className="py-2 px-3 font-mono text-slate-600 whitespace-nowrap">
                        P{row.priority}
                      </td>
                      <td className="py-2 px-3 font-mono text-right tabular-nums whitespace-nowrap">
                        {formatMXN(row.plannedAmount)}
                      </td>
                      <td className="py-2 px-3 font-mono text-right tabular-nums whitespace-nowrap font-semibold">
                        {formatMXN(row.remainingAmount)}
                      </td>
                      <td className="py-2 px-3 whitespace-nowrap">
                        <span
                          className={`font-semibold ${
                            row.allocationStatus === 'Cubierta'
                              ? 'text-[#006B6B]'
                              : row.allocationStatus === 'Recorte parcial'
                              ? 'text-[#8A5A00]'
                              : 'text-[#94231B]'
                          }`}
                        >
                          {row.allocationStatus}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
