import React from 'react';
import {
  Bar,
  CartesianGrid,
  ComposedChart,
  Legend,
  Line,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { ANNUAL_FUNDING, CUT_CRITERIA, formatMXN } from '../../data/alertaPuente';
import { StressSimulationResult, TrafficLight } from '../types';

const TRAFFIC = {
  green: {
    label: 'Verde',
    description: 'Sin mes crítico.',
    classes: 'border-[#006B6B] bg-[#E6F4F4] text-[#005558]',
    dot: 'bg-[#006B6B]',
  },
  yellow: {
    label: 'Amarillo',
    description: 'Hay mes crítico, pero la brecha al cierre es $0: tensión de tiempo que se recupera.',
    classes: 'border-[#D99B26] bg-[#FDF6E4] text-[#7A4D00]',
    dot: 'bg-[#D99B26]',
  },
  red: {
    label: 'Rojo',
    description: 'La brecha al cierre es mayor que $0.',
    classes: 'border-[#B8332A] bg-[#FCECEB] text-[#94231B]',
    dot: 'bg-[#B8332A]',
  },
} satisfies Record<TrafficLight, { label: string; description: string; classes: string; dot: string }>;

export const TrafficBadge: React.FC<{ value: TrafficLight; compact?: boolean }> = ({
  value,
  compact = false,
}) => {
  const traffic = TRAFFIC[value];
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border font-bold ${traffic.classes} ${
        compact ? 'px-2.5 py-1 text-xs' : 'px-3 py-1.5 text-sm'
      }`}
      title={traffic.description}
    >
      <span aria-hidden="true" className={`h-2.5 w-2.5 rounded-full ${traffic.dot}`} />
      Semáforo {traffic.label}
    </span>
  );
};

function compactMoney(value: number): string {
  if (Math.abs(value) >= 1000000) return `$${(value / 1000000).toFixed(1)} M`;
  if (Math.abs(value) >= 1000) return `$${Math.round(value / 1000)} mil`;
  return `$${Math.round(value)}`;
}

const SummaryRow: React.FC<{ label: string; before: string; after: string; strong?: boolean }> = ({
  label,
  before,
  after,
  strong = false,
}) => (
  <div className="grid grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_minmax(0,1fr)] gap-2 border-b border-slate-200 py-2.5 last:border-b-0">
    <span className="text-sm font-semibold text-slate-700">{label}</span>
    <span className="text-right font-mono text-sm tabular-nums text-slate-600">{before}</span>
    <span
      className={`text-right font-mono text-sm tabular-nums ${
        strong ? 'font-bold text-[#0D2B4E]' : 'font-semibold text-slate-900'
      }`}
    >
      {after}
    </span>
  </div>
);

export const ResultsPanel: React.FC<{ result: StressSimulationResult }> = ({ result }) => {
  const confirmedTotal = ANNUAL_FUNDING.reduce((sum, funding) => sum + funding.amount, 0);
  const receivedTotal = ANNUAL_FUNDING.reduce((sum, funding) => sum + funding.received, 0);
  const chartData = result.months.map((month) => ({
    mes: month.shortLabel,
    etiqueta: month.label,
    'Ingreso escenario': month.income,
    'Gasto escenario': month.expense,
    'Saldo antes': month.baseBalance,
    'Saldo después': month.balance,
    'Déficit de sobres': month.deficit,
  }));

  return (
    <div className="space-y-5">
      <section aria-labelledby="stress-result-title" className="ap-card p-4 sm:p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#006B6B]">
              Resultado en vivo
            </p>
            <h2 id="stress-result-title" className="font-display text-xl font-bold text-[#0F172A]">
              Antes y después
            </h2>
          </div>
          <TrafficBadge value={result.scenario.trafficLight} />
        </div>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          {TRAFFIC[result.scenario.trafficLight].description} La brecha pico es el mayor déficit
          acumulado de los sobres en cualquier mes; la brecha al cierre es el déficit que queda en
          Dic 2028. Como la línea base parte en $0, toda brecha mostrada es nueva.
        </p>

        <div className="mt-4 grid grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_minmax(0,1fr)] gap-2 border-b-2 border-[#0D2B4E] pb-2 text-xs font-bold uppercase tracking-wide text-slate-500">
          <span>Indicador</span>
          <span className="text-right">Antes</span>
          <span className="text-right">Después</span>
        </div>
        <SummaryRow
          label="Ingreso en el horizonte"
          before={formatMXN(result.baseline.totalIncome)}
          after={formatMXN(result.scenario.totalIncome)}
        />
        <SummaryRow
          label="Gasto en el horizonte"
          before={formatMXN(result.baseline.totalExpense)}
          after={formatMXN(result.scenario.totalExpense)}
        />
        <SummaryRow
          label="Saldo final total"
          before={formatMXN(result.baseline.closingBalance)}
          after={formatMXN(result.scenario.closingBalance)}
        />
        <SummaryRow
          label="Mes crítico"
          before={result.baseline.criticalMonthLabel}
          after={result.scenario.criticalMonthLabel}
          strong
        />
        <SummaryRow
          label="Brecha pico"
          before={formatMXN(result.baseline.peakGap)}
          after={`${formatMXN(result.scenario.peakGap)}${result.scenario.peakMonthIndex === null ? '' : ` · ${result.scenario.peakMonthLabel}`}`}
          strong
        />
        <SummaryRow
          label="Brecha al cierre"
          before={formatMXN(result.baseline.closingGap)}
          after={formatMXN(result.scenario.closingGap)}
          strong
        />
        <SummaryRow
          label="Semáforo"
          before={TRAFFIC[result.baseline.trafficLight].label}
          after={TRAFFIC[result.scenario.trafficLight].label}
          strong
        />
      </section>

      <section aria-labelledby="financial-distinctions" className="ap-card p-4 sm:p-5">
        <h2 id="financial-distinctions" className="font-display text-lg font-bold text-[#0F172A]">
          Distinciones financieras
        </h2>
        <div className="mt-3 grid grid-cols-2 gap-3 lg:grid-cols-5">
          {[
            ['Solicitado', 'Sin dato en el tablero'],
            ['Aprobado', 'Sin dato en el tablero'],
            ['Confirmado', formatMXN(confirmedTotal)],
            ['Recibido hoy', formatMXN(receivedTotal)],
            ['Ejercido', 'Sin dato en el tablero'],
          ].map(([label, value]) => (
            <div key={label} className="rounded-2xl border border-slate-200 bg-slate-50 p-3">
              <p className="text-xs font-bold uppercase tracking-wide text-slate-500">{label}</p>
              <p className="mt-1 font-display text-base font-bold text-[#0D2B4E]">{value}</p>
            </div>
          ))}
        </div>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          Confirmado no significa recibido ni dinero en caja. Cada financiamiento confirmado forma
          un sobre restringido a su año/POA y su excedente no cubre el déficit de otro sobre. Solo
          el dinero de palancas de procuración se modela como no restringido y puede cubrir
          déficits de cualquier sobre cuando ya llegó.
        </p>
      </section>

      <section aria-labelledby="monthly-flow" className="ap-card p-4 sm:p-5">
        <h2 id="monthly-flow" className="font-display text-lg font-bold text-[#0F172A]">
          Flujo mes a mes · Ene 2026–Dic 2028
        </h2>
        <p className="mt-1 text-sm leading-relaxed text-slate-600">
          Barras: ingreso y gasto del escenario. Líneas: saldo total antes y después, y déficit de
          sobres después de aplicar dinero no restringido ya recibido. El saldo total puede verse
          positivo aunque un sobre restringido esté en déficit; por eso el mes crítico se calcula
          por sobre, no por el total.
        </p>
        <div className="mt-4 h-[340px] min-w-0" aria-label="Gráfica de flujo mensual antes y después">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={chartData} margin={{ top: 8, right: 8, bottom: 8, left: 4 }}>
              <CartesianGrid stroke="#E2E8F0" strokeDasharray="3 3" />
              <XAxis dataKey="mes" interval={2} tick={{ fontSize: 11 }} angle={-35} textAnchor="end" height={52} />
              <YAxis tickFormatter={compactMoney} tick={{ fontSize: 11 }} width={62} />
              <Tooltip
                labelFormatter={(_, payload) => payload?.[0]?.payload?.etiqueta ?? ''}
                formatter={(value) => formatMXN(Number(value ?? 0))}
              />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <ReferenceLine y={0} stroke="#64748B" />
              <Bar dataKey="Ingreso escenario" fill="#006B6B" fillOpacity={0.72} radius={[3, 3, 0, 0]} />
              <Bar dataKey="Gasto escenario" fill="#D99B26" fillOpacity={0.82} radius={[3, 3, 0, 0]} />
              <Line type="monotone" dataKey="Saldo antes" stroke="#94A3B8" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="Saldo después" stroke="#0D2B4E" strokeWidth={2.5} dot={false} />
              <Line type="monotone" dataKey="Déficit de sobres" stroke="#B8332A" strokeWidth={2.5} dot={false} />
            </ComposedChart>
          </ResponsiveContainer>
        </div>

        <details className="mt-4 rounded-2xl border border-slate-200 bg-slate-50 p-3">
          <summary className="cursor-pointer font-display text-sm font-bold text-[#0D2B4E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006B6B]">
            Ver tabla mensual completa (36 meses)
          </summary>
          <div className="mt-3 overflow-x-auto">
            <table className="min-w-[760px] w-full border-collapse text-right text-xs tabular-nums">
              <thead>
                <tr className="border-b border-slate-300 text-slate-600">
                  <th className="px-2 py-2 text-left font-bold">Mes</th>
                  <th className="px-2 py-2 font-bold">Ingreso antes</th>
                  <th className="px-2 py-2 font-bold">Gasto antes</th>
                  <th className="px-2 py-2 font-bold">Saldo antes</th>
                  <th className="px-2 py-2 font-bold">Ingreso después</th>
                  <th className="px-2 py-2 font-bold">Gasto después</th>
                  <th className="px-2 py-2 font-bold">Saldo después</th>
                  <th className="px-2 py-2 font-bold">Déficit sobres</th>
                </tr>
              </thead>
              <tbody>
                {result.months.map((month) => (
                  <tr
                    key={month.monthIndex}
                    className={`border-b border-slate-200 last:border-b-0 ${
                      month.deficit > 0 ? 'bg-[#FCECEB]/70' : ''
                    }`}
                  >
                    <th className="px-2 py-2 text-left font-semibold text-slate-800">{month.label}</th>
                    <td className="px-2 py-2">{formatMXN(month.baseIncome)}</td>
                    <td className="px-2 py-2">{formatMXN(month.baseExpense)}</td>
                    <td className="px-2 py-2">{formatMXN(month.baseBalance)}</td>
                    <td className="px-2 py-2">{formatMXN(month.income)}</td>
                    <td className="px-2 py-2">{formatMXN(month.expense)}</td>
                    <td className="px-2 py-2 font-semibold">{formatMXN(month.balance)}</td>
                    <td className={`px-2 py-2 font-semibold ${month.deficit > 0 ? 'text-[#94231B]' : ''}`}>
                      {formatMXN(month.deficit)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </details>
      </section>

      <section aria-labelledby="envelope-result" className="ap-card p-4 sm:p-5">
        <h2 id="envelope-result" className="font-display text-lg font-bold text-[#0F172A]">
          Sobres restringidos por año
        </h2>
        <div className="mt-3 grid gap-3 md:grid-cols-3">
          {result.envelopes.map((envelope) => (
            <article
              key={envelope.year}
              className={`rounded-2xl border p-4 ${
                envelope.peakDeficit > 0
                  ? 'border-[#E5ACA8] bg-[#FCECEB]/60'
                  : 'border-slate-200 bg-slate-50'
              }`}
            >
              <p className="font-mono text-xs font-bold uppercase tracking-wide text-[#006B6B]">
                Sobre {envelope.year}
              </p>
              <h3 className="font-display text-base font-bold text-[#0D2B4E]">
                {envelope.funderShort}
              </h3>
              <dl className="mt-3 space-y-1.5 text-sm text-slate-700">
                <div className="flex justify-between gap-2">
                  <dt>Confirmado</dt>
                  <dd className="font-mono font-semibold tabular-nums">{formatMXN(envelope.confirmed)}</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt>Recibido hoy</dt>
                  <dd className="font-mono font-semibold tabular-nums">{formatMXN(envelope.receivedToday)}</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt>Ingreso modelado</dt>
                  <dd className="font-mono font-semibold tabular-nums">{formatMXN(envelope.scenarioIncome)}</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt>Gasto escenario</dt>
                  <dd className="font-mono font-semibold tabular-nums">{formatMXN(envelope.scenarioExpense)}</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt>Saldo del sobre</dt>
                  <dd className="font-mono font-semibold tabular-nums">{formatMXN(envelope.closingBalance)}</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt>Déficit pico</dt>
                  <dd className="font-mono font-semibold tabular-nums">{formatMXN(envelope.peakDeficit)}</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt>Mes crítico</dt>
                  <dd className="font-semibold">{envelope.criticalMonthLabel}</dd>
                </div>
              </dl>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="cut-order" className="ap-card p-4 sm:p-5">
        <h2 id="cut-order" className="font-display text-lg font-bold text-[#0F172A]">
          Actividades sin financiamiento o reducidas
        </h2>
        {result.scenario.peakGap <= 0 ? (
          <p className="mt-2 rounded-2xl border border-[#99D1D3] bg-[#E6F4F4] p-4 text-sm leading-relaxed text-[#005558]">
            Sin brecha: ninguna actividad queda sin financiamiento en este escenario.
          </p>
        ) : result.timingOnly ? (
          <p className="mt-2 rounded-2xl border border-[#E8C87A] bg-[#FDF6E4] p-4 text-sm leading-relaxed text-slate-800">
            La brecha es solo de tiempo: cierra en $0, así que no se pierde una actividad por monto
            total. Se necesita un puente de liquidez por{' '}
            <strong>{formatMXN(result.scenario.peakGap)}</strong> en el punto más alto (
            {result.scenario.peakMonthLabel}), o mover gasto/recepción para que el sobre no quede
            negativo.
          </p>
        ) : (
          <>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Para cubrir la brecha pico de <strong>{formatMXN(result.cutTarget)}</strong>, el orden
              declarado es prioridad POA 4 → 1 (la prioridad 1 se protege al final), dentro de la
              misma prioridad primero la actividad de mayor monto restante, y solo actividades de
              los sobres afectados ({result.affectedEnvelopeYears.join(', ')}). Es coherente con
              los criterios de ajuste del tablero: proteger casos y expedientes; reducir primero
              difusión y expansión.
            </p>
            <ol className="mt-4 space-y-3">
              {result.cuts.map((cut, index) => (
                <li
                  key={cut.activityId}
                  className="rounded-2xl border border-slate-200 bg-slate-50 p-4"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <p className="font-mono text-xs font-bold text-[#94231B]">
                        {index + 1}. {cut.activityId} · {cut.year} · prioridad {cut.priority}
                      </p>
                      <h3 className="font-display text-base font-bold text-[#0D2B4E]">
                        {cut.activityName}
                      </h3>
                    </div>
                    <span
                      className={`rounded-full border px-2.5 py-1 text-xs font-bold ${
                        cut.status === 'sin financiamiento'
                          ? 'border-[#B8332A] bg-[#FCECEB] text-[#94231B]'
                          : 'border-[#D99B26] bg-[#FDF6E4] text-[#7A4D00]'
                      }`}
                    >
                      {cut.status}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700">
                    Recorte necesario: <strong>{formatMXN(cut.cutAmount)}</strong> (
                    {cut.cutPercentOfActivity.toFixed(1)}% de la actividad de{' '}
                    {formatMXN(cut.originalAmount)}). Acumulado liberado:{' '}
                    <strong>{formatMXN(cut.accumulated)}</strong>.
                  </p>
                </li>
              ))}
            </ol>
            {result.uncoveredGap > 0 ? (
              <p className="mt-3 rounded-2xl border border-[#B8332A] bg-[#FCECEB] p-4 text-sm font-semibold leading-relaxed text-[#94231B]">
                Aun recortando todas las actividades restantes de los sobres afectados quedan{' '}
                {formatMXN(result.uncoveredGap)} sin cubrir: el choque supera el presupuesto de
                esos sobres.
              </p>
            ) : null}
          </>
        )}

        <details className="mt-4 rounded-2xl border border-slate-200 bg-white p-3">
          <summary className="cursor-pointer font-display text-sm font-bold text-[#0D2B4E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006B6B]">
            Criterios de ajuste del tablero
          </summary>
          <ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate-700">
            {CUT_CRITERIA.map((criterion) => (
              <li key={criterion.id}>
                <strong>{criterion.title}:</strong> {criterion.description}
              </li>
            ))}
          </ul>
        </details>
      </section>

      {result.notes.length > 0 ? (
        <section aria-label="Notas del cálculo" className="ap-card border-[#E8C87A] bg-[#FDF6E4] p-4">
          <h2 className="font-display text-base font-bold text-[#7A4D00]">Notas del cálculo</h2>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-relaxed text-slate-800">
            {result.notes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  );
};
