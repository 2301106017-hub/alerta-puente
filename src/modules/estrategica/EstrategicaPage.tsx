import React, { useState } from 'react';
import { AppRoute } from '../../routes';
import {
  BASELINE_FLOW,
  CORE_PROCESS_STEPS,
  CRITICAL_FUNCTIONS,
  FINANCIAL_STRESS_MATRIX,
  FINANCIAL_STRESS_PRECONDITION,
  IDENTITY_DATA,
  STRATEGIC_INITIATIVES,
  STRATEGIC_OBJECTIVES,
} from '../../data/alertaPuente';
import { StatusBadge } from '../../components/StatusBadge';
import { SourceSuperscript } from '../../components/SourceSuperscript';
import { SectionFooter } from '../../components/SectionFooter';

interface EstrategicaPageProps {
  onNavigate: (route: AppRoute, hashOrQuery?: string) => void;
}

export const EstrategicaPage: React.FC<EstrategicaPageProps> = ({ onNavigate }) => {
  const [selectedVacancyId, setSelectedVacancyId] = useState<string>(
    CRITICAL_FUNCTIONS[0].id
  );
  const selectedFunction =
    CRITICAL_FUNCTIONS.find((f) => f.id === selectedVacancyId) || CRITICAL_FUNCTIONS[0];

  return (
    <div className="space-y-8">
      <header className="border-b border-slate-200 pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs font-semibold text-[#006B6B] mb-1">
            MÓDULO 2 · PLANEACIÓN ESTRATÉGICA
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A]">
            Identidad, estrategia externa, interna e iniciativas
            <SourceSuperscript sources={[1]} onNavigate={onNavigate} />
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Horizonte de 3 años. Sin línea base operativa no existen metas numéricas: cualquier cifra hoy sería inventada.
          </p>
        </div>
        <StatusBadge status="Base documental" />
      </header>

      {/* 2.1 Identidad Institucional */}
      <section className="space-y-4">
        <h2 className="font-display text-xl font-bold text-[#0F172A]">
          2.1 Identidad institucional
          <SourceSuperscript sources={[1]} onNavigate={onNavigate} />
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="bg-[#0D2B4E] text-white p-5">
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="font-mono text-xs font-semibold text-[#E8C87A]">Misión</span>
              <StatusBadge status="Base documental" compact />
            </div>
            <p className="text-sm sm:text-base leading-relaxed text-slate-100">
              {IDENTITY_DATA.mission}
            </p>
          </div>

          <div className="bg-[#006B6B] text-white p-5">
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="font-mono text-xs font-semibold text-[#E6F4F4]">
                Visión a 3 años
              </span>
              <StatusBadge status="Propuesta" compact />
            </div>
            <p className="text-sm sm:text-base leading-relaxed text-slate-100">
              {IDENTITY_DATA.vision3Years}
            </p>
          </div>
        </div>

        {/* 7 Valores como tarjetas arquitectónicas */}
        <div>
          <h3 className="text-sm font-semibold text-[#0F172A] mb-2">7 valores rectores</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {IDENTITY_DATA.values.map((val, i) => (
              <div
                key={val.name}
                className="bg-white border border-slate-200 border-t-2 border-t-[#006B6B] p-3.5"
              >
                <div className="font-mono text-[11px] text-slate-500 mb-0.5">0{i + 1}</div>
                <div className="font-display text-sm font-bold text-[#0F172A]">
                  {val.name}
                </div>
                <p className="text-xs text-slate-600 mt-1 leading-snug">{val.detail}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Propuesta de valor */}
        <div className="bg-white border border-slate-200 overflow-hidden">
          <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
            <h3 className="text-sm font-bold text-[#0F172A]">Propuesta de valor</h3>
            <StatusBadge status="Base documental" compact />
          </div>
          <div className="divide-y divide-slate-200">
            {IDENTITY_DATA.valueProposition.map((row) => (
              <div
                key={row.element}
                className="grid grid-cols-1 md:grid-cols-12 gap-2 px-4 py-3 text-sm"
              >
                <div className="md:col-span-3 font-semibold text-[#0D2B4E]">
                  {row.element}
                </div>
                <div className="md:col-span-9 text-slate-700">{row.definition}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2.2 Estrategia externa: 3 OE */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-xl font-bold text-[#0F172A]">
              2.2 Estrategia externa: 3 Objetivos Estratégicos (OE)
              <SourceSuperscript sources={[1]} onNavigate={onNavigate} />
            </h2>
            <p className="text-xs text-slate-600">
              Las metas numéricas se fijan tras la línea base del primer trimestre operativo.
            </p>
          </div>
          <StatusBadge status="Propuesta" compact />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {STRATEGIC_OBJECTIVES.map((oe) => (
            <div
              key={oe.id}
              className="bg-white border border-slate-200 border-t-2 border-t-[#0D2B4E] p-5 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="font-mono text-lg font-bold text-[#0D2B4E]">{oe.id}</span>
                  <StatusBadge status={oe.status} compact />
                </div>
                <h3 className="font-display text-base font-bold text-[#0F172A] mb-1">
                  {oe.title}
                </h3>
                <p className="text-sm text-slate-700 mb-3">{oe.description}</p>
              </div>
              <div className="pt-3 border-t border-slate-100 space-y-1 text-xs">
                <div>
                  <span className="font-semibold text-slate-800">Indicador: </span>
                  <span className="text-slate-600">{oe.indicator}</span>
                </div>
                <div>
                  <span className="font-semibold text-[#006B6B]">Arranque Año 1: </span>
                  <span className="text-slate-700">{oe.year1Start}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 2.3 Estrategia interna: 6 funciones críticas + Proceso central 6 pasos */}
      <section className="space-y-6">
        <div>
          <h2 className="font-display text-xl font-bold text-[#0F172A]">
            2.3 Estrategia interna: 6 funciones críticas y proceso central
            <SourceSuperscript sources={[1, 9]} onNavigate={onNavigate} />
          </h2>
          <p className="text-xs text-slate-600">
            Selecciona una función crítica para simular qué pasa si queda vacante.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 bg-white border border-slate-200 overflow-hidden">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-[#0D2B4E] text-white text-xs">
                  <th className="py-2.5 px-4 font-semibold">Función crítica</th>
                  <th className="py-2.5 px-4 font-semibold">Riesgo si queda vacante</th>
                  <th className="py-2.5 px-4 font-semibold">Alternativa temporal</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {CRITICAL_FUNCTIONS.map((fn) => {
                  const active = fn.id === selectedVacancyId;
                  return (
                    <tr
                      key={fn.id}
                      onClick={() => setSelectedVacancyId(fn.id)}
                      className={`cursor-pointer transition-colors ${
                        active ? 'bg-[#EBF0F7]' : 'hover:bg-slate-50'
                      }`}
                    >
                      <td className="py-2.5 px-4 font-semibold text-[#0D2B4E]">{fn.name}</td>
                      <td className="py-2.5 px-4 text-xs text-slate-700">{fn.vacancyRisk}</td>
                      <td className="py-2.5 px-4 text-xs text-slate-700">
                        {fn.temporaryAlternative}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="lg:col-span-5 bg-white border border-slate-200 border-t-2 border-t-[#B8332A] p-5">
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="font-mono text-xs font-semibold text-[#94231B]">
                Simulación rápida de vacante
              </span>
              <StatusBadge status={selectedFunction.status} compact />
            </div>
            <h3 className="font-display text-lg font-bold text-[#0F172A]">
              {selectedFunction.name}
            </h3>
            <div className="mt-3 space-y-3 text-sm">
              <div>
                <div className="text-xs font-semibold text-slate-600">Riesgo directo:</div>
                <p className="text-slate-900 font-medium">{selectedFunction.vacancyRisk}</p>
              </div>
              <div>
                <div className="text-xs font-semibold text-[#006B6B]">
                  Alternativa temporal permitida:
                </div>
                <p className="text-slate-800">{selectedFunction.temporaryAlternative}</p>
              </div>
              <div className="text-xs text-slate-500 pt-2 border-t border-slate-200">
                Dimensión afectada en resiliencia: {selectedFunction.affectedDimension}
              </div>
            </div>
          </div>
        </div>

        {/* Proceso central de 6 pasos */}
        <div className="bg-white border border-slate-200 p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <h3 className="font-display text-base font-bold text-[#0F172A]">
              Proceso central: 6 pasos, cada uno con registro verificable
            </h3>
            <StatusBadge status="Propuesta" compact />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
            {CORE_PROCESS_STEPS.map((st) => (
              <div
                key={st.step}
                className="border border-slate-200 bg-slate-50 p-3 flex flex-col justify-between"
              >
                <div>
                  <div className="font-mono text-xs font-bold text-[#006B6B] mb-1">
                    Paso {st.step}
                  </div>
                  <div className="font-display text-sm font-bold text-[#0F172A]">
                    {st.title}
                  </div>
                </div>
                <p className="text-xs text-slate-600 mt-2 pt-2 border-t border-slate-200 leading-snug">
                  {st.control}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2.4 Matriz estratégica y línea base */}
      <section className="space-y-4">
        <h2 className="font-display text-xl font-bold text-[#0F172A]">
          2.4 Matriz estratégica y primer trimestre operativo
          <SourceSuperscript sources={[1]} onNavigate={onNavigate} />
        </h2>

        <div className="bg-[#FCECEB] border border-[#E5ACA8] border-t-2 border-t-[#B8332A] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="text-sm font-medium text-[#7A1B14]">{BASELINE_FLOW.notice}</p>
          <StatusBadge status={BASELINE_FLOW.status} compact />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {BASELINE_FLOW.steps.map((s) => (
            <div
              key={s.title}
              className="bg-[#0D2B4E] text-white p-4 border border-[#091E38]"
            >
              <div className="font-display text-sm font-bold text-[#E8C87A]">{s.title}</div>
              <p className="text-xs text-slate-200 mt-1">{s.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 2.5 Iniciativas estratégicas */}
      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#0F172A]">
          2.5 Iniciativas estratégicas (5 líneas)
          <SourceSuperscript sources={[1]} onNavigate={onNavigate} />
        </h2>

        <div className="bg-white border border-slate-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-[#0D2B4E] text-white text-xs">
                  <th className="py-3 px-4 font-semibold">Iniciativa</th>
                  <th className="py-3 px-4 font-semibold">Producto verificable</th>
                  <th className="py-3 px-4 font-semibold">Dependencia / riesgo</th>
                  <th className="py-3 px-4 font-semibold">Estado</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {STRATEGIC_INITIATIVES.map((row) => (
                  <tr key={row.initiative} className="hover:bg-slate-50">
                    <td className="py-3 px-4 font-semibold text-[#0F172A]">{row.initiative}</td>
                    <td className="py-3 px-4 text-slate-700">{row.deliverable}</td>
                    <td className="py-3 px-4 text-xs text-slate-700">{row.dependencyRisk}</td>
                    <td className="py-3 px-4">
                      <StatusBadge status={row.status} compact />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Matriz financiera de estrés (resumen) */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-xl font-bold text-[#0F172A]">
              Matriz financiera de estrés (−20% / −40% / −60%)
              <SourceSuperscript sources={[1]} onNavigate={onNavigate} />
            </h2>
            <p className="text-xs text-slate-600">
              Escenarios hipotéticos de recorte: no son estimaciones de costos ni evidencia de financiamiento.
            </p>
          </div>
          <StatusBadge status="Supuesto de estrés" compact />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {FINANCIAL_STRESS_MATRIX.map((sc) => (
            <div
              key={sc.cutPercent}
              className="bg-white border border-slate-200 border-t-2 border-t-[#B8332A] p-5 flex flex-col justify-between"
            >
              <div>
                <div className="font-mono text-2xl font-bold text-[#0D2B4E] mb-3">
                  −{sc.cutPercent}%
                </div>
                <div className="space-y-2 text-xs text-slate-700">
                  <div>
                    <span className="font-semibold text-[#006B6B] block">Proteger:</span>
                    <span>{sc.protect}</span>
                  </div>
                  <div>
                    <span className="font-semibold text-[#94231B] block">Reducir:</span>
                    <span>{sc.reduce}</span>
                  </div>
                  <div>
                    <span className="font-semibold text-slate-900 block">Autoridad:</span>
                    <span>{sc.approver}</span>
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() =>
                  onNavigate('/laboratorio', `?escenario=recorte-${sc.cutPercent}`)
                }
                className="mt-4 w-full py-2 px-3 text-xs font-semibold text-[#0D2B4E] border border-[#0D2B4E] hover:bg-[#0D2B4E] hover:text-white transition-colors rounded-[4px] cursor-pointer"
              >
                Simular −{sc.cutPercent}% en Laboratorio
              </button>
            </div>
          ))}
        </div>

        <div className="bg-[#FDF6E4] border border-[#E8C87A] p-3 text-xs text-[#6E4700]">
          {FINANCIAL_STRESS_PRECONDITION}
        </div>
      </section>

      <SectionFooter
        sources={[1, 9]}
        sourceLabel="ALERTA PUENTE, Segundo Avance, 2.1–2.5 (2026); CICR (2020)"
        moduleId="m2"
        onNavigate={onNavigate}
      />
    </div>
  );
};
