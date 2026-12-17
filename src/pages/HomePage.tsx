import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
  Cell,
} from 'recharts';
import { ArrowRight } from 'lucide-react';
import { AppRoute } from '../routes';
import {
  ANNUAL_FUNDING,
  COVER_METRICS,
  FUNDING_NOTICES,
  ODS_CONTEXT,
  PROJECT_META,
  RESILIENCE_DIMENSIONS,
  RESILIENCE_NOTE,
  SECONDARY_COVER_FACTS,
  STATUS_DEFINITIONS,
  StatusTag,
  formatMXN,
} from '../data/alertaPuente';
import { StatusBadge } from '../components/StatusBadge';
import { SourceSuperscript } from '../components/SourceSuperscript';
import { ResilienceGauge } from '../components/ResilienceGauge';
import { SectionFooter } from '../components/SectionFooter';

interface HomePageProps {
  onNavigate: (route: AppRoute, hashOrQuery?: string) => void;
}

const MODULE_SHORTCUTS: {
  route: AppRoute;
  kicker: string;
  title: string;
  metric: string;
  status: StatusTag;
  summary: string;
}[] = [
  {
    route: '/arbol',
    kicker: 'Parte 1',
    title: 'Árbol de soluciones',
    metric: '4 prioridades · 5 criterios',
    status: 'Base documental',
    summary: 'Condiciones externas, medios, objetivo central, fines y límites del mecanismo.',
  },
  {
    route: '/estrategica',
    kicker: 'Parte 2',
    title: 'Planeación estratégica',
    metric: '3 OE · 6 funciones críticas',
    status: 'Propuesta',
    summary: 'Identidad, valores, proceso de 6 pasos, línea base pendiente e iniciativas.',
  },
  {
    route: '/poa',
    kicker: 'Parte 3',
    title: 'POA 2026–2028 y MEAL',
    metric: '$7,277,400 MXN · 14 alertas',
    status: 'Base documental',
    summary: 'Actividades por año, cronograma M1–M12, $0 recibido y sistema MEAL.',
  },
  {
    route: '/gobernanza',
    kicker: 'Parte 4',
    title: 'Gobernanza y continuidad',
    metric: 'RACI · 8 riesgos · 9 condiciones',
    status: 'Pendiente de validación',
    summary: 'Organigrama, límites, quejas independientes, riesgos residuales y sucesión.',
  },
  {
    route: '/laboratorio',
    kicker: 'Simulación',
    title: 'Laboratorio de estrés',
    metric: '8 escenarios · motor interactivo',
    status: 'Supuesto de estrés',
    summary: 'Prueba recortes 20/40/60%, choque cuádruple, vacantes, incidentes y mitigaciones.',
  },
];

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const fundingChartData = ANNUAL_FUNDING.map((item) => ({
    name: `${item.year} · ${item.funderShort}`,
    year: String(item.year),
    poa: item.poaId,
    amount: item.amount,
    fill:
      item.year === 2026 ? '#0D2B4E' : item.year === 2027 ? '#006B6B' : '#D99B26',
  }));

  const resilienceChartData = RESILIENCE_DIMENSIONS.map((d) => ({
    name: d.label,
    score: d.score,
    fill: d.score >= 30 ? '#006B6B' : d.score === 28 ? '#D99B26' : '#B8332A',
  }));

  return (
    <div className="space-y-8">
      {/* Encabezado editorial estilo informe Heritage / ODS 2025 */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#081F3A] via-[#0D2B4E] to-[#006B6B] text-white p-5 sm:p-8 border border-[#0A3558] shadow-xl shadow-[#0D2B4E]/20">
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-28 h-72 w-72 rounded-full bg-[#D99B26]/20 blur-3xl" />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-32 right-40 h-64 w-64 rounded-full bg-[#2DD4BF]/15 blur-3xl" />
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#D99B26] via-[#E8C87A] to-[#2DD4BF]" />
        <div className="relative max-w-4xl">
          <p className="font-mono text-xs tracking-wider text-[#E8C87A] mb-2">
            ALERTA PUENTE · SEGUNDO INFORME · 2026
          </p>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight">
            {PROJECT_META.reportTitle}
          </h1>
          <p className="mt-2 text-base sm:text-lg text-slate-200 font-medium">
            {PROJECT_META.reportSubtitle}
          </p>
          <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed max-w-3xl">
            {PROJECT_META.tagline}
            <SourceSuperscript sources={[1]} onNavigate={onNavigate} />
          </p>
        </div>

      </section>

      {/* Qué es y lo principal */}
      <section aria-label="Qué es ALERTA PUENTE y lo principal" className="rounded-2xl bg-white/95 border border-slate-200/90 p-5 sm:p-6 space-y-5 shadow-sm shadow-slate-900/5">
        <div className="max-w-3xl">
          <h2 className="font-display text-lg font-bold text-[#0F172A]">Qué es ALERTA PUENTE</h2>
          <p className="mt-2 text-sm sm:text-base text-slate-700 leading-relaxed">
            Un <strong>mecanismo de articulación transfronteriza</strong>: la capa de coordinación entre las familias de personas migrantes desaparecidas y las instituciones que ya existen. Recibe a la familia, deriva su caso con consentimiento informado al actor que corresponda y le da seguimiento continuo, para que la familia deje de ser la única que coordina su caso entre países e instituciones.
            <SourceSuperscript sources={[1, 2]} onNavigate={onNavigate} />
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="rounded-xl border border-slate-200 border-t-4 border-t-[#0D2B4E] bg-gradient-to-b from-[#EEF4FA] to-white p-4 shadow-sm">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#0D2B4E]">Para quién</h3>
            <p className="mt-1.5 text-sm text-slate-700 leading-relaxed">Familias de personas migrantes desaparecidas, sobre todo sin recursos, contactos ni posibilidad de viajar.</p>
          </div>
          <div className="rounded-xl border border-slate-200 border-t-4 border-t-[#006B6B] bg-gradient-to-b from-[#E6F4F1] to-white p-4 shadow-sm">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#006B6B]">Dónde</h3>
            <p className="mt-1.5 text-sm text-slate-700 leading-relaxed">El corredor México, Guatemala, Honduras, El Salvador, Panamá/Darién, Costa Rica, Belice y Estados Unidos.</p>
          </div>
          <div className="rounded-xl border border-slate-200 border-t-4 border-t-[#D99B26] bg-gradient-to-b from-[#FDF6E4] to-white p-4 shadow-sm">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#8A5A00]">Cómo trabaja</h3>
            <p className="mt-1.5 text-sm text-slate-700 leading-relaxed">Recepción, verificación, derivación con consentimiento y seguimiento con comunicación continua a la familia.</p>
          </div>
          <div className="rounded-xl border border-slate-200 border-t-4 border-t-[#B8332A] bg-gradient-to-b from-[#FCECEB] to-white p-4 shadow-sm">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#94231B]">Qué no es</h3>
            <p className="mt-1.5 text-sm text-slate-700 leading-relaxed">No investiga delitos, no hace identificación forense ni sustituye a la OIM, el CICR, las comisiones de búsqueda ni las autoridades.</p>
          </div>
        </div>
      </section>

      <section aria-label="Confirmado frente a recibido" className="rounded-2xl bg-white/95 border border-slate-200/90 p-5 sm:p-6 space-y-5 shadow-sm shadow-slate-900/5">
        <div className="space-y-3">
          <h2 className="font-display text-base font-bold text-[#0F172A]">Confirmado vs. Recibido</h2>
          <div><div className="flex justify-between gap-3 text-sm"><span className="font-semibold text-slate-700">Confirmado</span><span className="font-bold text-[#0D2B4E] whitespace-nowrap">$7,277,400 MXN</span></div><div className="mt-1 h-5 rounded-full bg-slate-100 overflow-hidden"><div className="h-5 rounded-full bg-gradient-to-r from-[#0D2B4E] via-[#0F4C75] to-[#006B6B]" style={{ width: '100%' }} /></div></div>
          <div><div className="flex justify-between text-sm"><span className="font-semibold text-slate-700">Recibido</span><span className="font-bold text-red-600">$0 MXN</span></div><div className="mt-1 h-5 rounded-full bg-slate-50 border border-dashed border-slate-300" /></div>
          <div><div className="flex justify-between gap-3 text-sm"><span className="font-semibold text-slate-700">2028: confirmado + por conseguir</span><span className="font-bold text-[#0D2B4E] whitespace-nowrap">$2,394,000 + $473,400</span></div><div className="mt-1 h-5 rounded-full bg-slate-100 flex overflow-hidden"><div className="h-5 bg-gradient-to-r from-[#0D2B4E] to-[#006B6B]" style={{ width: '83.5%' }} /><div className="h-5 bg-gradient-to-r from-[#D99B26] to-[#E8C87A]" style={{ width: '16.5%' }} /></div><p className="text-xs text-slate-500 mt-1">El segmento ámbar son los $473,400 MXN por conseguir para llegar a $2,867,400 MXN en 2028.</p></div>
        </div>
        <div className="grid sm:grid-cols-3 gap-3 text-center">
          <div className="rounded-xl border border-slate-200 border-t-4 border-t-[#0D2B4E] bg-gradient-to-b from-[#EEF4FA] to-white p-3 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-md"><p className="text-xs font-bold text-slate-500">2026</p><p className="font-bold text-[#0D2B4E]">FAU-AL</p></div>
          <div className="rounded-xl border border-slate-200 border-t-4 border-t-[#006B6B] bg-gradient-to-b from-[#E6F4F1] to-white p-3 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-md"><p className="text-xs font-bold text-slate-500">2027</p><p className="font-bold text-[#0D2B4E]">Ford Foundation</p></div>
          <div className="rounded-xl border border-slate-200 border-t-4 border-t-[#D99B26] bg-gradient-to-b from-[#FDF6E4] to-white p-3 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-md"><p className="text-xs font-bold text-slate-500">2028</p><p className="font-bold text-[#0D2B4E]">UNVFVT</p></div>
        </div>
        <p className="text-center font-display font-bold text-[#0F172A]">3 años, 3 donantes, un donante por año, sin respaldo.</p>
        <div className="flex flex-wrap items-center justify-center gap-2 text-sm font-semibold">
          {['Falla estructural del puente', 'Sin autoridad formal', 'Sin canal independiente de quejas', 'Capacidad segura no demostrada', 'Sin línea base MEAL'].map((eslabon, i, arr) => (<span key={eslabon} className="flex items-center gap-2"><span className="rounded-full border border-red-300 bg-gradient-to-b from-white to-red-50 text-red-800 px-3.5 py-1.5 shadow-sm shadow-red-900/5">{eslabon} <span aria-hidden="true">✕</span></span>{i < arr.length - 1 && <span className="text-red-600 font-bold" aria-hidden="true">⌒</span>}</span>))}
        </div>
      </section>
      {/* 4 tarjetas grandes principales */}
      <section aria-labelledby="kpis-principales">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <h2 id="kpis-principales" className="font-display text-lg font-bold text-[#0F172A]">
            Panorama financiero y preparación demostrada
          </h2>
          <span className="text-xs text-slate-600">
            Cifras en MXN · Estado documental explícito
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {COVER_METRICS.map((metric) => {
            const def = STATUS_DEFINITIONS[metric.status];
            return (
              <div
                key={metric.id}
                className={`rounded-2xl bg-white/95 border border-slate-200/90 p-5 flex flex-col justify-between shadow-sm shadow-slate-900/5 transition duration-300 hover:-translate-y-0.5 hover:shadow-md ${def.topRuleClass}`}
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <span className="text-xs font-semibold text-slate-700">
                      {metric.label}
                    </span>
                    <StatusBadge status={metric.status} compact />
                  </div>
                  {metric.id === 'resilience' ? (
                    <ResilienceGauge
                      score={metric.numericValue ?? 29}
                      label="Índice base"
                      status={metric.status}
                      note={metric.note}
                      size="sm"
                    />
                  ) : (
                    <>
                      <div className="font-mono text-2xl sm:text-3xl font-bold text-[#0F172A] tabular-nums tracking-tight">
                        {metric.value}
                        <SourceSuperscript sources={metric.sources} onNavigate={onNavigate} />
                      </div>
                      <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                        {metric.note}
                      </p>
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Banda secundaria de datos clave */}
        <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
          {SECONDARY_COVER_FACTS.map((fact) => (
            <div
              key={fact.id}
              className="rounded-xl bg-white/95 border border-slate-200/90 px-4 py-3 flex items-center justify-between gap-3 shadow-sm shadow-slate-900/5 transition duration-300 hover:shadow-md"
            >
              <div className="min-w-0">
                <div className="text-xs text-slate-600">
                  {fact.label}
                  <SourceSuperscript sources={fact.sources} onNavigate={onNavigate} />
                </div>
                <div className="font-mono text-base font-bold text-[#0F172A] tabular-nums">
                  {fact.value}
                </div>
                <div className="text-[11px] text-slate-500 mt-0.5">{fact.note}</div>
              </div>
              <StatusBadge status={fact.status} compact />
            </div>
          ))}
        </div>
      </section>

      {/* Gráficos principales: Financiamiento trienal y Resiliencia por dimensión */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Gráfico 1: Financiamiento por año y financiador */}
        <div className="rounded-2xl bg-white/95 border border-slate-200/90 p-5 border-t-4 border-t-[#0D2B4E] shadow-sm shadow-slate-900/5">
          <div className="flex flex-wrap items-start justify-between gap-2 mb-1">
            <div>
              <h3 className="font-display text-base font-bold text-[#0F172A]">
                Financiamiento confirmado en papel por año (MXN)
                <SourceSuperscript sources={[3, 4, 5]} onNavigate={onNavigate} />
              </h3>
              <p className="text-xs text-slate-600">
                Un financiador por año · Línea punteada: nivel 2026 ($2,867,400 MXN)
              </p>
            </div>
            <StatusBadge status="Base documental" compact />
          </div>

          <div
            className="h-64 w-full mt-4"
            role="img"
            aria-label="Gráfico de barras de financiamiento confirmado en papel: 2026 FAU-AL $2,867,400 MXN, 2027 Ford Foundation $2,016,000 MXN, 2028 UNVFVT $2,394,000 MXN"
          >
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={fundingChartData}
                margin={{ top: 16, right: 20, left: 10, bottom: 8 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                <XAxis
                  dataKey="name"
                  tick={{ fontSize: 12, fill: '#334155' }}
                  axisLine={{ stroke: '#CBD5E1' }}
                  tickLine={false}
                />
                <YAxis
                  tickFormatter={(v) => `$${(v / 1000000).toFixed(1)}M`}
                  tick={{ fontSize: 11, fill: '#475569' }}
                  axisLine={false}
                  tickLine={false}
                  domain={[0, 3200000]}
                />
                <Tooltip
                  formatter={(value) => [formatMXN(Number(value ?? 0)), 'Confirmado en papel']}
                  contentStyle={{
                    borderRadius: '4px',
                    borderColor: '#CBD5E1',
                    fontSize: '12px',
                  }}
                />
                <ReferenceLine
                  y={2867400}
                  stroke="#B8332A"
                  strokeDasharray="4 4"
                  label={{
                    value: 'Meta paridad 2026: $2,867,400',
                    position: 'top',
                    fill: '#94231B',
                    fontSize: 11,
                  }}
                />
                <Bar dataKey="amount" radius={[2, 2, 0, 0]} maxBarSize={58}>
                  {fundingChartData.map((entry) => (
                    <Cell key={entry.year} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-3 pt-3 border-t border-slate-200 space-y-1 text-xs text-slate-700">
            {FUNDING_NOTICES.map((notice, i) => (
              <p key={i} className="font-medium">
                {notice}
              </p>
            ))}
          </div>
        </div>

        {/* Gráfico 2: Resiliencia por dimensión */}
        <div className="rounded-2xl bg-white/95 border border-slate-200/90 p-5 border-t-4 border-t-[#B8332A] shadow-sm shadow-slate-900/5">
          <div className="flex flex-wrap items-start justify-between gap-2 mb-1">
            <div>
              <h3 className="font-display text-base font-bold text-[#0F172A]">
                Resiliencia demostrada por dimensión (base / 100)
                <SourceSuperscript sources={[1]} onNavigate={onNavigate} />
              </h3>
              <p className="text-xs text-slate-600">
                Promedio global: 29/100 · Escala 0 a 100
              </p>
            </div>
            <StatusBadge status="Base documental" compact />
          </div>

          <div
            className="h-64 w-full mt-4"
            role="img"
            aria-label="Barras horizontales de resiliencia demostrada: Flexibilidad estratégica 31, POA y adaptación 34, MEAL y alertas 28, Gobernanza y sucesión 26, Crisis, quejas y continuidad 26"
          >
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={resilienceChartData}
                layout="vertical"
                margin={{ top: 8, right: 28, left: 10, bottom: 8 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" horizontal={false} />
                <XAxis
                  type="number"
                  domain={[0, 100]}
                  tick={{ fontSize: 11, fill: '#475569' }}
                  axisLine={{ stroke: '#CBD5E1' }}
                />
                <YAxis
                  type="category"
                  dataKey="name"
                  width={175}
                  tick={{ fontSize: 11, fill: '#1E293B' }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  formatter={(value) => [`${Number(value ?? 0)} / 100`, 'Preparación demostrada']}
                  contentStyle={{
                    borderRadius: '4px',
                    borderColor: '#CBD5E1',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="score" radius={[0, 2, 2, 0]} barSize={20}>
                  {resilienceChartData.map((entry) => (
                    <Cell key={entry.name} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-3 pt-3 border-t border-slate-200 text-xs text-slate-700">
            <p>{RESILIENCE_NOTE}</p>
          </div>
        </div>
      </section>

      {/* Dictamen preliminar + Cómo leer este informe */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 rounded-2xl bg-white/95 border border-slate-200/90 border-t-4 border-t-[#006B6B] p-5 flex flex-col justify-between shadow-sm shadow-slate-900/5">
          <div>
            <div className="flex items-center justify-between gap-2 mb-3">
              <h2 className="font-display text-base font-bold text-[#0F172A]">
                Dictamen preliminar
                <SourceSuperscript sources={[1]} onNavigate={onNavigate} />
              </h2>
              <StatusBadge status="Base documental" compact />
            </div>
            <p className="text-sm text-slate-800 leading-relaxed">
              {PROJECT_META.preliminaryVerdict}
            </p>
          </div>

          <div className="mt-5 pt-4 border-t border-slate-200">
            <h3 className="text-xs font-semibold text-slate-700 mb-2">
              {ODS_CONTEXT.title}
              <SourceSuperscript sources={ODS_CONTEXT.sources} onNavigate={onNavigate} />
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed mb-3">
              {ODS_CONTEXT.description}
            </p>
            <div className="space-y-2">
              {ODS_CONTEXT.bars.map((bar) => (
                <div key={bar.label}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-700">{bar.label}</span>
                    <span className="font-mono font-semibold tabular-nums">{bar.value}%</span>
                  </div>
                  <div className="h-2 bg-slate-100 w-full">
                    <div
                      className="h-2"
                      style={{ width: `${bar.value}%`, backgroundColor: bar.color }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-3 text-xs font-medium text-[#8A5A00] bg-[#FDF6E4] border border-[#E8C87A] p-2.5">
              {ODS_CONTEXT.rule}
            </p>
          </div>
        </div>

        <div className="lg:col-span-7 rounded-2xl bg-white/95 border border-slate-200/90 p-5 shadow-sm shadow-slate-900/5">
          <h2 className="font-display text-base font-bold text-[#0F172A] mb-1">
            Cómo leer este informe: 4 etiquetas obligatorias
            <SourceSuperscript sources={[1, 2]} onNavigate={onNavigate} />
          </h2>
          <p className="text-xs text-slate-600 mb-4">
            Cada dato, tabla y gráfico distingue documentalmente si es evidencia previa, propuesta, pendiente de validación o supuesto hipotético.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {(Object.keys(STATUS_DEFINITIONS) as StatusTag[]).map((key) => {
              const def = STATUS_DEFINITIONS[key];
              return (
                <div
                  key={def.id}
                  className={`rounded-xl border border-slate-200 bg-gradient-to-b from-white to-slate-50 p-4 shadow-sm ${def.topRuleClass}`}
                >
                  <div className="mb-2">
                    <StatusBadge status={def.id} />
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed">{def.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Accesos directos a los 4 módulos y Laboratorio */}
      <section aria-labelledby="accesos-modulos">
        <div className="flex items-center justify-between gap-2 mb-3">
          <h2 id="accesos-modulos" className="font-display text-lg font-bold text-[#0F172A]">
            Explorar los 4 módulos y el Laboratorio de estrés
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {MODULE_SHORTCUTS.map((item) => (
            <button
              key={item.route}
              type="button"
              onClick={() => onNavigate(item.route)}
              className="group text-left rounded-2xl bg-white/95 border border-slate-200/90 hover:border-[#006B6B]/60 p-4 flex flex-col justify-between shadow-sm shadow-slate-900/5 transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-[#0D2B4E]/10 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006B6B]"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="font-mono text-[11px] font-semibold text-slate-500">
                    {item.kicker}
                  </span>
                  <StatusBadge status={item.status} compact />
                </div>
                <h3 className="font-display text-sm font-bold text-[#0F172A] mb-1">
                  {item.title}
                </h3>
                <p className="font-mono text-xs text-[#006B6B] font-medium mb-2 tabular-nums">
                  {item.metric}
                </p>
                <p className="text-xs text-slate-600 leading-snug">{item.summary}</p>
              </div>
              <div className="mt-4 pt-2 border-t border-slate-100 inline-flex items-center gap-1 text-xs font-semibold text-[#0D2B4E]">
                <span>Abrir vista</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </div>
            </button>
          ))}
        </div>
      </section>

      <SectionFooter
        sources={[1, 2, 3, 11]}
        sourceLabel="ALERTA PUENTE, Segundo Avance (2026); Sistema de Procuración de Fondos (2026); ONU, ODS 2025"
        onNavigate={onNavigate}
      />
    </div>
  );
};
