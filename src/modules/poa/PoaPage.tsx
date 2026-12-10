import React, { useState } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
  Legend,
} from 'recharts';
import { AppRoute } from '../../routes';
import {
  ANNUAL_FUNDING,
  FUNDING_NOTICES,
  MEAL_ALERT_RULE,
  MEAL_ALERT_STEPS,
  MEAL_INDICATORS,
  MEAL_REVIEW_CADENCE,
  MEAL_THRESHOLD_NOTE,
  POA_ACTIVITIES,
  POA_YEAR_1_NOTE,
  POA_YEAR_1_SCHEDULE,
  POA_YEAR_2_OBJECTIVES,
  POA_YEAR_3_OBJECTIVES,
  formatMXN,
} from '../../data/alertaPuente';
import { StatusBadge } from '../../components/StatusBadge';
import { SourceSuperscript } from '../../components/SourceSuperscript';
import { SectionFooter } from '../../components/SectionFooter';

interface PoaPageProps {
  onNavigate: (route: AppRoute, hashOrQuery?: string) => void;
}

export const PoaPage: React.FC<PoaPageProps> = ({ onNavigate }) => {
  const [selectedYear, setSelectedYear] = useState<2026 | 2027 | 2028>(2026);
  const [mealCategoryFilter, setMealCategoryFilter] = useState<string>('Todas');

  const yearFunding = ANNUAL_FUNDING.find((f) => f.year === selectedYear)!;
  const yearActivities = POA_ACTIVITIES.filter((a) => a.year === selectedYear);

  const activityChartData = yearActivities.map((a) => ({
    id: a.id,
    name: `${a.id} · ${a.name}`,
    amount: a.amount,
    isLargest: Boolean(a.isLargestInYear),
  }));

  const triennialChartData = ANNUAL_FUNDING.map((f) => ({
    name: `${f.year} (${f.funderShort})`,
    confirmado: f.amount,
    hueco2028: f.year === 2028 ? 473400 : 0,
  }));

  const mealCategories = ['Todas', ...Array.from(new Set(MEAL_INDICATORS.map((m) => m.category)))];
  const filteredIndicators =
    mealCategoryFilter === 'Todas'
      ? MEAL_INDICATORS
      : MEAL_INDICATORS.filter((m) => m.category === mealCategoryFilter);

  return (
    <div className="space-y-8">
      <header className="border-b border-slate-200 pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs font-semibold text-[#006B6B] mb-1">
            MÓDULO 3 · PLANEACIÓN OPERATIVA ANUAL Y MEAL
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A]">
            POA 2026–2028, comparador trienal y sistema MEAL
            <SourceSuperscript sources={[1, 3, 4, 5]} onNavigate={onNavigate} />
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Total trienal confirmado en papel: $7,277,400 MXN · Recibido a la fecha: $0 MXN · Avance ejecutado: 0%.
          </p>
        </div>
        <StatusBadge status="Base documental" />
      </header>

      {/* Selector de año POA */}
      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white border border-slate-200 p-4">
          <div>
            <h2 className="font-display text-base font-bold text-[#0F172A]">
              Selector de POA anual
            </h2>
            <p className="text-xs text-slate-600">
              Cambia actividades, montos, financiador y objetivos sin recargar la página.
            </p>
          </div>
          <div className="flex items-center gap-1 p-1 bg-slate-100 border border-slate-200 rounded-[4px] self-start">
            {([2026, 2027, 2028] as const).map((yr) => (
              <button
                key={yr}
                type="button"
                onClick={() => setSelectedYear(yr)}
                className={`px-3.5 py-1.5 text-xs sm:text-sm font-mono font-semibold rounded-[3px] transition-colors cursor-pointer whitespace-nowrap ${
                  selectedYear === yr
                    ? 'bg-[#0D2B4E] text-white'
                    : 'text-slate-700 hover:text-[#0D2B4E]'
                }`}
              >
                {yr} · POA {yr === 2026 ? 1 : yr === 2027 ? 2 : 3}
              </button>
            ))}
          </div>
        </div>

        {/* Resumen del año seleccionado */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-4 bg-[#0D2B4E] text-white p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="font-mono text-xs text-[#E8C87A]">
                  {yearFunding.poaId} · {yearFunding.year} · {yearFunding.phaseName}
                </span>
                <StatusBadge status={yearFunding.status} compact />
              </div>
              <div className="font-mono text-3xl font-bold tabular-nums mt-2">
                {formatMXN(yearFunding.amount)}
              </div>
              <p className="text-sm text-slate-200 mt-1">
                Financiador: {yearFunding.funder}
                <SourceSuperscript sources={yearFunding.sources} onNavigate={onNavigate} />
              </p>

              {/* Barra documental marcada estrictamente como planeado */}
              <div className="mt-5 pt-4 border-t border-[#1D4473]">
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="text-slate-300">Estado documental (planeado)</span>
                  <span className="font-mono text-[#E8C87A]">$0 MXN recibido</span>
                </div>
                <div className="h-2.5 bg-[#163A66] w-full overflow-hidden">
                  <div className="h-2.5 bg-[#006B6B] w-0" />
                </div>
                <p className="text-[11px] text-slate-300 mt-1.5">
                  100% planeado en hoja de procuración · 0% ejecutado · Sin número de convenio ni fecha de firma registrados.
                </p>
              </div>
            </div>

            {selectedYear === 2028 && (
              <div className="mt-4 bg-[#FCECEB] text-[#7A1B14] p-3 text-xs font-medium">
                Meta de paridad con 2026: $2,867,400 MXN. Faltan $473,400 MXN (supuesto a validar). La actividad mayor es ACT-16 ($620,000 MXN).
              </div>
            )}
          </div>

          {/* Gráfico de barras por actividad del año seleccionado */}
          <div className="lg:col-span-8 bg-white border border-slate-200 p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <h3 className="font-display text-base font-bold text-[#0F172A]">
                Distribución presupuestal por actividad · {selectedYear} (MXN)
              </h3>
              <span className="text-xs text-slate-500">
                La barra roja indica la actividad de mayor monto del año
              </span>
            </div>
            <div
              className="h-64 w-full"
              role="img"
              aria-label={`Montos planeados por actividad para el año ${selectedYear}`}
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={activityChartData}
                  margin={{ top: 10, right: 16, left: 10, bottom: 8 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                  <XAxis
                    dataKey="id"
                    tick={{ fontSize: 11, fill: '#334155' }}
                    axisLine={{ stroke: '#CBD5E1' }}
                    tickLine={false}
                  />
                  <YAxis
                    tickFormatter={(v) => `$${Math.round(v / 1000)}k`}
                    tick={{ fontSize: 11, fill: '#475569' }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    formatter={(value) => [formatMXN(Number(value ?? 0)), 'Monto planeado']}
                    labelFormatter={(label, payload) =>
                      payload?.[0]?.payload?.name || String(label)
                    }
                  />
                  <Bar dataKey="amount" radius={[2, 2, 0, 0]} maxBarSize={48}>
                    {activityChartData.map((entry) => (
                      <Cell
                        key={entry.id}
                        fill={entry.isLargest ? '#B8332A' : '#0D2B4E'}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Tabla de actividades del año */}
        <div className="bg-white border border-slate-200 overflow-hidden">
          <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
            <h3 className="text-sm font-bold text-[#0F172A]">
              Actividades del {yearFunding.poaId} ({selectedYear})
            </h3>
            <StatusBadge status="Base documental" compact />
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-[#0D2B4E] text-white text-xs">
                  <th className="py-2.5 px-4 font-semibold">ID</th>
                  <th className="py-2.5 px-4 font-semibold">Actividad</th>
                  <th className="py-2.5 px-4 font-semibold">Responsable</th>
                  <th className="py-2.5 px-4 font-semibold">Periodo</th>
                  <th className="py-2.5 px-4 font-semibold text-right">Monto planeado</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {yearActivities.map((act) => (
                  <tr
                    key={act.id}
                    className={act.isLargestInYear ? 'bg-[#FCECEB]/50' : 'hover:bg-slate-50'}
                  >
                    <td className="py-2.5 px-4 font-mono text-xs font-bold text-[#0D2B4E] whitespace-nowrap">
                      {act.id}
                    </td>
                    <td className="py-2.5 px-4 font-medium text-slate-900">
                      {act.name}
                      {act.isLargestInYear && (
                        <span className="ml-2 text-[11px] font-mono text-[#94231B] font-semibold">
                          (mayor monto del año)
                        </span>
                      )}
                    </td>
                    <td className="py-2.5 px-4 text-xs text-slate-700">
                      {act.responsible || 'Pendiente de validación en POA detallado'}
                    </td>
                    <td className="py-2.5 px-4 font-mono text-xs text-slate-700 whitespace-nowrap">
                      {act.period || 'Relativo (pendiente)'}
                    </td>
                    <td className="py-2.5 px-4 font-mono text-sm font-semibold text-right tabular-nums whitespace-nowrap">
                      {formatMXN(act.amount)}
                    </td>
                  </tr>
                ))}
                <tr className="bg-slate-100 font-bold">
                  <td className="py-3 px-4 font-mono text-xs" colSpan={4}>
                    Total {yearFunding.poaId} — {yearFunding.funderShort} {selectedYear}
                  </td>
                  <td className="py-3 px-4 font-mono text-sm text-right tabular-nums">
                    {formatMXN(yearFunding.amount)}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Detalles específicos del año seleccionado: Cronograma Año 1 o Tablas de Objetivos Año 2 y 3 */}
        {selectedYear === 2026 && (
          <div className="bg-white border border-slate-200 overflow-hidden">
            <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-bold text-[#0F172A]">
                Cronograma Año 1 por trimestres relativos
                <SourceSuperscript sources={[1]} onNavigate={onNavigate} />
              </h3>
              <StatusBadge status="Propuesta" compact />
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-[#0D2B4E] text-white text-xs">
                    <th className="py-2.5 px-4 font-semibold">Actividad</th>
                    <th className="py-2.5 px-4 font-semibold">M1–M3</th>
                    <th className="py-2.5 px-4 font-semibold">M4–M6</th>
                    <th className="py-2.5 px-4 font-semibold">M7–M9</th>
                    <th className="py-2.5 px-4 font-semibold">M10–M12</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-xs">
                  {POA_YEAR_1_SCHEDULE.map((row) => (
                    <tr key={row.activity} className="hover:bg-slate-50">
                      <td className="py-2.5 px-4 font-semibold text-slate-900">
                        {row.activity}
                      </td>
                      <td className="py-2.5 px-4 text-slate-700">{row.m1_3}</td>
                      <td className="py-2.5 px-4 text-slate-700">{row.m4_6}</td>
                      <td className="py-2.5 px-4 text-slate-700">{row.m7_9}</td>
                      <td className="py-2.5 px-4 text-slate-700">{row.m10_12}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="p-3 bg-[#FDF6E4] border-t border-[#E8C87A] text-xs text-[#6E4700]">
              {POA_YEAR_1_NOTE}
            </div>
          </div>
        )}

        {selectedYear === 2027 && (
          <div className="bg-white border border-slate-200 overflow-hidden">
            <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
              <h3 className="text-sm font-bold text-[#0F172A]">
                3.2 Objetivos y criterios de decisión — Año 2 (Consolidación)
              </h3>
              <StatusBadge status="Base documental" compact />
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-[#0D2B4E] text-white text-xs">
                    <th className="py-2.5 px-4 font-semibold">Objetivo</th>
                    <th className="py-2.5 px-4 font-semibold">Producto</th>
                    <th className="py-2.5 px-4 font-semibold">Criterio de decisión</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-xs">
                  {POA_YEAR_2_OBJECTIVES.map((row) => (
                    <tr key={row.objective} className="hover:bg-slate-50">
                      <td className="py-2.5 px-4 font-semibold text-slate-900">
                        {row.objective}
                      </td>
                      <td className="py-2.5 px-4 text-slate-700">{row.product}</td>
                      <td className="py-2.5 px-4 text-slate-700">{row.decisionCriterion}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {selectedYear === 2028 && (
          <div className="bg-white border border-slate-200 overflow-hidden">
            <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
              <h3 className="text-sm font-bold text-[#0F172A]">
                3.3 Objetivos y criterios de salida — Año 3 (Sostenibilidad)
              </h3>
              <StatusBadge status="Base documental" compact />
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-[#0D2B4E] text-white text-xs">
                    <th className="py-2.5 px-4 font-semibold">Objetivo</th>
                    <th className="py-2.5 px-4 font-semibold">Producto</th>
                    <th className="py-2.5 px-4 font-semibold">Criterio de salida</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-xs">
                  {POA_YEAR_3_OBJECTIVES.map((row) => (
                    <tr key={row.objective} className="hover:bg-slate-50">
                      <td className="py-2.5 px-4 font-semibold text-slate-900">
                        {row.objective}
                      </td>
                      <td className="py-2.5 px-4 text-slate-700">{row.product}</td>
                      <td className="py-2.5 px-4 text-slate-700">{row.exitCriterion}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </section>

      {/* Comparador trienal */}
      <section className="bg-white border border-slate-200 p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-xl font-bold text-[#0F172A]">
              Comparador trienal 2026–2028
              <SourceSuperscript sources={[1, 3, 4, 5]} onNavigate={onNavigate} />
            </h2>
            <p className="text-xs text-slate-600">
              Confirmado en papel: $7,277,400 MXN · Recibido: $0 MXN · Hueco 2028 para igualar 2026: $473,400 MXN (tramo faltante, no disponible).
            </p>
          </div>
          <StatusBadge status="Pendiente de validación" compact />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div
            className="lg:col-span-7 h-64 w-full"
            role="img"
            aria-label="Comparador trienal de montos confirmados en papel y hueco de $473,400 MXN en 2028"
          >
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={triennialChartData}
                margin={{ top: 12, right: 16, left: 10, bottom: 8 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#334155' }} />
                <YAxis
                  tickFormatter={(v) => `$${(v / 1000000).toFixed(1)}M`}
                  tick={{ fontSize: 11, fill: '#475569' }}
                  domain={[0, 3100000]}
                />
                <Tooltip
                  formatter={(value, name) => [
                    formatMXN(Number(value ?? 0)),
                    name === 'confirmado'
                      ? 'Confirmado en papel ($0 recibido)'
                      : 'Hueco faltante vs. 2026',
                  ]}
                />
                <Legend
                  formatter={(value) =>
                    value === 'confirmado'
                      ? 'Confirmado en papel ($0 recibido)'
                      : 'Hueco 2028 ($473,400 MXN por validar)'
                  }
                />
                <Bar dataKey="confirmado" stackId="a" fill="#0D2B4E" maxBarSize={64} />
                <Bar dataKey="hueco2028" stackId="a" fill="#E5ACA8" maxBarSize={64} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="lg:col-span-5 space-y-3">
            {ANNUAL_FUNDING.map((f) => (
              <div
                key={f.year}
                className="border border-slate-200 p-3 flex items-center justify-between gap-2"
              >
                <div>
                  <div className="font-mono text-xs font-bold text-[#0D2B4E]">
                    {f.year} · {f.poaId} ({f.phaseName})
                  </div>
                  <div className="text-xs text-slate-600">{f.funder}</div>
                </div>
                <div className="text-right">
                  <div className="font-mono text-sm font-bold text-[#0F172A] tabular-nums">
                    {formatMXN(f.amount)}
                  </div>
                  <div className="font-mono text-[11px] text-[#94231B]">$0 recibido</div>
                </div>
              </div>
            ))}
            <div className="bg-slate-50 border border-slate-200 p-3 text-xs text-slate-700 space-y-1">
              {FUNDING_NOTICES.map((n, idx) => (
                <p key={idx} className="font-medium">
                  {n}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3.4 Seguimiento y MEAL */}
      <section className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-xl font-bold text-[#0F172A]">
              3.4 Seguimiento y sistema MEAL
              <SourceSuperscript sources={[1, 7, 10]} onNavigate={onNavigate} />
            </h2>
            <p className="text-xs text-slate-600">
              {MEAL_THRESHOLD_NOTE}
            </p>
          </div>
          <StatusBadge status="Propuesta" compact />
        </div>

        {/* Tabla de frecuencia de revisión */}
        <div className="bg-white border border-slate-200 overflow-hidden">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#0D2B4E] text-white text-xs">
                <th className="py-2.5 px-4 font-semibold">Qué se revisa</th>
                <th className="py-2.5 px-4 font-semibold">Frecuencia</th>
                <th className="py-2.5 px-4 font-semibold">Acción ante desviación</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-xs">
              {MEAL_REVIEW_CADENCE.map((r) => (
                <tr key={r.subject} className="hover:bg-slate-50">
                  <td className="py-2.5 px-4 font-semibold text-slate-900">{r.subject}</td>
                  <td className="py-2.5 px-4 font-medium text-[#006B6B]">{r.frequency}</td>
                  <td className="py-2.5 px-4 text-slate-700">{r.onDeviation}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* 14 indicadores con alerta */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-display text-base font-bold text-[#0F172A]">
              Sistema MEAL: 14 indicadores con alerta (estado inicial: Sin línea base)
            </h3>
            <div className="flex flex-wrap gap-1">
              {mealCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setMealCategoryFilter(cat)}
                  className={`px-2.5 py-1 text-xs rounded-[3px] border cursor-pointer transition-colors ${
                    mealCategoryFilter === cat
                      ? 'bg-[#0D2B4E] text-white border-[#0D2B4E]'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-[#0D2B4E]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <details><summary className="cursor-pointer font-semibold text-[#0D2B4E] bg-white border border-slate-200 p-3">Indicadores MEAL: {filteredIndicators.length} indicadores · Sin línea base operativa — ver detalle</summary><div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mt-3">
            {filteredIndicators.map((ind) => (
              <div
                key={ind.id}
                className="bg-white border border-slate-200 border-t-2 border-t-[#0D2B4E] p-3.5"
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="font-mono text-[11px] text-slate-500">{ind.category}</span>
                  <span className="font-mono text-[11px] font-semibold text-[#0D2B4E]">
                    ○ Sin línea base
                  </span>
                </div>
                <div className="text-sm font-semibold text-[#0F172A]">{ind.name}</div>
              </div>
          ))}
          </div></details>
        </div>

        {/* Activar una alerta: 6 pasos */}
        <div className="bg-white border border-slate-200 p-5">
          <h3 className="font-display text-base font-bold text-[#0F172A] mb-3">
            Activar una alerta: 6 pasos obligatorios
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
            {MEAL_ALERT_STEPS.map((st) => (
              <div
                key={st.step}
                className="bg-[#0D2B4E] text-white p-3 flex flex-col justify-between"
              >
                <span className="font-mono text-xs text-[#E8C87A] font-bold">
                  Paso {st.step}
                </span>
                <span className="text-xs font-medium mt-1.5 leading-snug">{st.label}</span>
              </div>
            ))}
          </div>
          <p className="mt-3 text-xs text-slate-700 font-medium">{MEAL_ALERT_RULE}</p>
        </div>
      </section>

      <SectionFooter
        sources={[1, 3, 4, 5, 7, 10]}
        sourceLabel="ALERTA PUENTE, Segundo Avance, 3.1–3.4 (2026); Sistema de Procuración de Fondos (2026)"
        moduleId="m3"
        onNavigate={onNavigate}
      />
    </div>
  );
};
