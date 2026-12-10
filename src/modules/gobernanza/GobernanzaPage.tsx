import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { AppRoute } from '../../routes';
import {
  AUTHORITY_MATRIX,
  COMPLAINT_DEADLINES,
  COMPLAINT_STAGES,
  CONFLICT_PHASES,
  CONFLICT_RULE,
  CONTINGENCY_RACI,
  CONTINUITY_LEVELS,
  ORG_STRUCTURE,
  QUADRUPLE_SHOCK_TIMELINE,
  RECUSAL_RULE,
  RESIDUAL_RISKS,
  RISK_MATRIX,
  SIMULATED_COLLECTIVE_COMPLAINT_RESPONSE,
  SUCCESSION_STEPS,
} from '../../data/alertaPuente';
import { StatusBadge } from '../../components/StatusBadge';
import { SourceSuperscript } from '../../components/SourceSuperscript';
import { SectionFooter } from '../../components/SectionFooter';

interface GobernanzaPageProps {
  onNavigate: (route: AppRoute, hashOrQuery?: string) => void;
}

export const GobernanzaPage: React.FC<GobernanzaPageProps> = ({ onNavigate }) => {
  const [showCollectiveResponse, setShowCollectiveResponse] = useState(false);

  const probOrder: ('Alta (diseño)' | 'Media' | 'No estimable')[] = [
    'Alta (diseño)',
    'Media',
    'No estimable',
  ];
  const impactOrder: ('Muy alto' | 'Alto')[] = ['Muy alto', 'Alto'];

  return (
    <div className="space-y-8">
      <header className="border-b border-slate-200 pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs font-semibold text-[#006B6B] mb-1">
            MÓDULO 4 · GOBERNANZA, ÉTICA, RIESGOS Y CONTINUIDAD
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A]">
            Estructura, separación de funciones, riesgos y continuidad
            <SourceSuperscript sources={[1, 6, 7, 8, 9, 10]} onNavigate={onNavigate} />
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Ninguna matriz concede facultades legales por sí sola: firma, representación, contratación y pagos se verifican contra estatutos.
          </p>
        </div>
        <StatusBadge status="Pendiente de validación" />
      </header>

      {/* 4.1 Estructura institucional + 4.2 Límites */}
      <section className="space-y-4">
        <h2 className="font-display text-xl font-bold text-[#0F172A]">
          4.1 Estructura institucional y 4.2 Límites que no se cruzan
          <SourceSuperscript sources={[1]} onNavigate={onNavigate} />
        </h2>

        {/* Organigrama por niveles */}
        <div className="space-y-3">
          {ORG_STRUCTURE.filter((o) => o.tier === 1).map((org) => (
            <div
              key={org.id}
              className="bg-[#0D2B4E] text-white p-5 border border-[#091E38]"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                <h3 className="font-display text-base font-bold">{org.title}</h3>
                <StatusBadge status={org.status} compact />
              </div>
              <p className="text-sm text-slate-200">{org.role}</p>
              <p className="text-xs text-[#E8C87A] mt-2 pt-2 border-t border-[#1D4473]">
                Límite y control: {org.limit}
              </p>
            </div>
          ))}

          {ORG_STRUCTURE.filter((o) => o.tier === 2).map((org) => (
            <div
              key={org.id}
              className="bg-[#006B6B] text-white p-5 border border-[#005558]"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                <h3 className="font-display text-base font-bold">{org.title}</h3>
                <StatusBadge status={org.status} compact />
              </div>
              <p className="text-sm text-slate-100">{org.role}</p>
              <p className="text-xs text-[#E6F4F4] mt-2 pt-2 border-t border-[#198282]">
                Límite y control: {org.limit}
              </p>
            </div>
          ))}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {ORG_STRUCTURE.filter((o) => o.tier === 3).map((org) => (
              <div
                key={org.id}
                className={`bg-white border border-slate-200 p-5 ${
                  org.id === 'quejas-ext'
                    ? 'border-t-2 border-t-[#B8332A]'
                    : 'border-t-2 border-t-[#006B6B]'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                  <h3 className="font-display text-base font-bold text-[#0F172A]">
                    {org.title}
                  </h3>
                  <StatusBadge status={org.status} compact />
                </div>
                <p className="text-sm text-slate-700">{org.role}</p>
                <p className="text-xs text-slate-600 mt-2 pt-2 border-t border-slate-200">
                  Límite y control: {org.limit}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4.3 Separación de funciones (RACI de contingencia) */}
      <section className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-xl font-bold text-[#0F172A]">
              4.3 Separación de funciones: RACI de contingencia
              <SourceSuperscript sources={[1, 6, 7]} onNavigate={onNavigate} />
            </h2>
            <p className="text-xs text-slate-600">
              R ejecuta · A autoridad final (una sola por fila) · C consultado · I informado.
            </p>
          </div>
          <StatusBadge status="Propuesta" compact />
        </div>

        <div className="bg-white border border-slate-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-[#0D2B4E] text-white text-xs">
                  <th className="py-2.5 px-4 font-semibold">Acción</th>
                  <th className="py-2.5 px-3 font-semibold">Consejo no implicado</th>
                  <th className="py-2.5 px-3 font-semibold">Dirección / interina</th>
                  <th className="py-2.5 px-3 font-semibold">Datos</th>
                  <th className="py-2.5 px-3 font-semibold">Quejas ext.</th>
                  <th className="py-2.5 px-3 font-semibold">Coord. casos</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-xs">
                {CONTINGENCY_RACI.map((row) => (
                  <tr key={row.action} className="hover:bg-slate-50">
                    <td className="py-2.5 px-4 font-semibold text-slate-900">{row.action}</td>
                    <td className="py-2.5 px-3 font-mono font-semibold text-[#0D2B4E]">
                      {row.consejo}
                    </td>
                    <td className="py-2.5 px-3 font-mono text-slate-700">{row.direccion}</td>
                    <td className="py-2.5 px-3 font-mono text-slate-700">{row.datos}</td>
                    <td className="py-2.5 px-3 font-mono text-slate-700">{row.quejasExt}</td>
                    <td className="py-2.5 px-3 font-mono text-slate-700">{row.coordCasos}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="p-3 bg-[#FDF6E4] border-t border-[#E8C87A] text-xs text-[#6E4700]">
            {RECUSAL_RULE}
          </div>
        </div>
      </section>

      {/* 4.4 Matriz de autoridad (7 decisiones) */}
      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#0F172A]">
          4.4 Toma de decisiones: Matriz de autoridad (7 decisiones)
          <SourceSuperscript sources={[1]} onNavigate={onNavigate} />
        </h2>
        <div className="bg-white border border-slate-200 overflow-hidden">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#0D2B4E] text-white text-xs">
                <th className="py-2.5 px-4 font-semibold">Decisión</th>
                <th className="py-2.5 px-4 font-semibold">Aprueba</th>
                <th className="py-2.5 px-4 font-semibold">Estado</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-xs">
              {AUTHORITY_MATRIX.map((row) => (
                <tr key={row.decision} className="hover:bg-slate-50">
                  <td className="py-2.5 px-4 font-semibold text-slate-900">{row.decision}</td>
                  <td className="py-2.5 px-4 text-slate-700">{row.approver}</td>
                  <td className="py-2.5 px-4">
                    <StatusBadge status={row.status} compact />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 4.5 Transparencia y ética */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-xl font-bold text-[#0F172A]">
            4.5 Transparencia y ética: conflictos de interés y quejas
            <SourceSuperscript sources={[1, 8, 10]} onNavigate={onNavigate} />
          </h2>
          <StatusBadge status="Propuesta" compact />
        </div>

        {/* Conflictos de interés */}
        <div className="bg-white border border-slate-200 p-5 space-y-3">
          <h3 className="font-display text-base font-bold text-[#0F172A]">
            Conflictos de interés: 6 fases
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
            {CONFLICT_PHASES.map((phase) => (
              <div
                key={phase}
                className="bg-[#0D2B4E] text-white px-3 py-2.5 text-xs font-semibold text-center"
              >
                {phase}
              </div>
            ))}
          </div>
          <p className="text-xs text-slate-700">{CONFLICT_RULE}</p>
        </div>

        {/* Quejas: plazos propuestos y 6 etapas */}
        <div className="bg-white border border-slate-200 p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-display text-base font-bold text-[#0F172A]">
              Quejas: 6 etapas y plazos propuestos (no compromisos actuales)
            </h3>
            <StatusBadge status="Propuesta" compact />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {COMPLAINT_DEADLINES.map((d) => (
              <div
                key={d.metric}
                className="border border-slate-200 border-t-2 border-t-[#D99B26] p-4 bg-slate-50"
              >
                <div className="font-mono text-xl font-bold text-[#0D2B4E]">{d.metric}</div>
                <div className="text-xs text-slate-700 mt-1">{d.label}</div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {COMPLAINT_STAGES.map((st) => (
              <div key={st.stage} className="border border-slate-200 p-3">
                <div className="font-mono text-xs font-bold text-[#006B6B]">{st.stage}</div>
                <p className="text-xs text-slate-700 mt-1">{st.detail}</p>
              </div>
            ))}
          </div>

          {/* Desplegable de respuesta simulada */}
          <div className="border border-[#E5ACA8] bg-[#FCECEB]">
            <button
              type="button"
              onClick={() => setShowCollectiveResponse((prev) => !prev)}
              aria-expanded={showCollectiveResponse}
              className="w-full px-4 py-3 flex items-center justify-between gap-3 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#0D2B4E]"
            >
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-sm font-bold text-[#7A1B14]">
                  Respuesta institucional simulada ante queja colectiva
                </span>
                <StatusBadge status="Supuesto de estrés" compact />
              </div>
              {showCollectiveResponse ? (
                <ChevronUp className="w-4 h-4 text-[#7A1B14] shrink-0" />
              ) : (
                <ChevronDown className="w-4 h-4 text-[#7A1B14] shrink-0" />
              )}
            </button>
            {showCollectiveResponse && (
              <div className="px-4 pb-4 pt-1 text-sm text-[#5C1510] leading-relaxed border-t border-[#E5ACA8]">
                “{SIMULATED_COLLECTIVE_COMPLAINT_RESPONSE}”
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 4.6 Gestión de riesgos: Mapa de calor + Tabla + 5 residuales */}
      <section className="space-y-5">
        <div>
          <h2 className="font-display text-xl font-bold text-[#0F172A]">
            4.6 Gestión de riesgos y 5 riesgos residuales priorizados
            <SourceSuperscript sources={[1, 9]} onNavigate={onNavigate} />
          </h2>
          <p className="text-xs text-slate-600">
            Probabilidad cualitativa: no hay datos históricos suficientes. «No estimable» tiene columna propia y nunca se clasifica como «Baja».
          </p>
        </div>

        {/* Mapa de calor Probabilidad x Impacto */}
        <div className="bg-white border border-slate-200 p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <h3 className="font-display text-base font-bold text-[#0F172A]">
              Mapa de calor cualitativo: Impacto × Probabilidad
            </h3>
            <StatusBadge status="Base documental" compact />
          </div>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-xs">
              <thead>
                <tr>
                  <th className="p-2.5 text-left border border-slate-200 bg-slate-100 text-slate-700">
                    Impacto \ Probabilidad
                  </th>
                  {probOrder.map((p) => (
                    <th
                      key={p}
                      className="p-2.5 text-left border border-slate-200 bg-[#0D2B4E] text-white font-semibold"
                    >
                      {p}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {impactOrder.map((imp) => (
                  <tr key={imp}>
                    <td className="p-3 font-semibold border border-slate-200 bg-slate-50 text-[#0F172A] whitespace-nowrap">
                      {imp}
                    </td>
                    {probOrder.map((prob) => {
                      const matches = RISK_MATRIX.filter(
                        (r) => r.impact === imp && r.probability === prob
                      );
                      const cellBg =
                        imp === 'Muy alto'
                          ? 'bg-[#FCECEB]'
                          : prob === 'Alta (diseño)'
                          ? 'bg-[#FCECEB]'
                          : prob === 'Media'
                          ? 'bg-[#FDF6E4]'
                          : 'bg-[#EBF0F7]';

                      return (
                        <td
                          key={prob}
                          className={`p-3 border border-slate-200 align-top ${cellBg}`}
                        >
                          {matches.length === 0 ? (
                            <span className="text-slate-400">—</span>
                          ) : (
                            <ul className="space-y-1.5">
                              {matches.map((m) => (
                                <li key={m.id} className="font-medium text-slate-900">
                                  {m.risk}
                                </li>
                              ))}
                            </ul>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Tabla completa de 8 riesgos */}
        <div className="bg-white border border-slate-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-[#0D2B4E] text-white text-xs">
                  <th className="py-2.5 px-4 font-semibold">Riesgo</th>
                  <th className="py-2.5 px-4 font-semibold">Probabilidad</th>
                  <th className="py-2.5 px-4 font-semibold">Impacto</th>
                  <th className="py-2.5 px-4 font-semibold">Control / respuesta</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-xs">
                {RISK_MATRIX.map((r) => (
                  <tr key={r.id} className="hover:bg-slate-50">
                    <td className="py-2.5 px-4 font-semibold text-slate-900">{r.risk}</td>
                    <td className="py-2.5 px-4 font-mono text-slate-700 whitespace-nowrap">
                      {r.probability}
                    </td>
                    <td className="py-2.5 px-4 font-semibold text-[#94231B] whitespace-nowrap">
                      {r.impact}
                    </td>
                    <td className="py-2.5 px-4 text-slate-700">{r.control}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* 5 riesgos residuales priorizados */}
        <div className="bg-white border border-slate-200 p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-display text-base font-bold text-[#0F172A]">
              5 riesgos residuales priorizados (con condición de cierre)
            </h3>
            <StatusBadge status="Pendiente de validación" compact />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-3">
            {RESIDUAL_RISKS.map((res) => (
              <div
                key={res.id}
                className="border border-slate-200 border-t-2 border-t-[#B8332A] p-3.5 bg-slate-50"
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="font-mono text-xs font-bold text-[#B8332A]">
                    #{res.rank} · {res.severity}
                  </span>
                </div>
                <div className="text-sm font-bold text-[#0F172A] mb-2">{res.title}</div>
                <p className="text-xs text-slate-700">
                  <span className="font-semibold">Cierre: </span>
                  {res.closureCondition}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4.7 Continuidad */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-xl font-bold text-[#0F172A]">
            4.7 Plan de continuidad y sucesión temporal
            <SourceSuperscript sources={[1]} onNavigate={onNavigate} />
          </h2>
          <StatusBadge status="Propuesta" compact />
        </div>

        <div className="bg-white border border-slate-200 p-5 space-y-3">
          <h3 className="font-display text-base font-bold text-[#0F172A]">
            Sucesión temporal: 7 pasos
          </h3>
          <div className="flex gap-2 overflow-x-auto pb-2">
            {SUCCESSION_STEPS.map((st, i) => (
              <div
                key={st}
                className="bg-slate-50 border border-slate-200 p-3 text-xs font-medium text-slate-800 min-w-[180px] shrink-0 rounded-lg"
              >
                <span className="font-bold text-[#B8332A]">{i + 1}. </span>{st}
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {CONTINUITY_LEVELS.map((lvl) => (
            <div
              key={lvl.level}
              className="bg-white border border-slate-200 p-4"
              style={{ borderTopWidth: '2px', borderTopColor: lvl.accent }}
            >
              <h3 className="font-display text-sm font-bold text-[#0F172A] mb-1">
                {lvl.level}
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">{lvl.detail}</p>
            </div>
          ))}
        </div>

        {/* Resumen del supuesto de estrés cuádruple */}
        <div className="bg-[#FCECEB] border border-[#E5ACA8] p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="font-display text-sm font-bold text-[#7A1B14]">
                Prueba de estrés: 4 choques simultáneos
              </span>
              <StatusBadge status="Supuesto de estrés" compact />
            </div>
            <p className="text-xs text-[#5C1510]">
              Recorte del 40% tras 18 meses + renuncia de Dirección por conflicto no declarado + sin personal especializado + queja colectiva.
            </p>
            <div className="flex flex-wrap gap-3 text-xs font-mono text-[#7A1B14]">
              {QUADRUPLE_SHOCK_TIMELINE.map((q) => (
                <span key={q.horizon}>
                  <strong>{q.horizon}:</strong> {q.action}
                </span>
              ))}
            </div>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/laboratorio', '?escenario=choque-cuadruple')}
            className="px-4 py-2.5 text-xs font-semibold text-white bg-[#B8332A] hover:bg-[#94231B] rounded-[4px] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Ejecutar choque cuádruple
          </button>
        </div>
      </section>

      <SectionFooter
        sources={[1, 6, 7, 8, 9, 10]}
        sourceLabel="ALERTA PUENTE, Segundo Avance, 4.1–4.7 (2026)"
        moduleId="m4"
        onNavigate={onNavigate}
      />
    </div>
  );
};
