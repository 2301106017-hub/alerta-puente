import React, { useMemo, useRef, useState } from 'react';
import { Plus, RotateCcw } from 'lucide-react';
import { AppRoute } from '../routes';
import { formatMXN } from '../data/alertaPuente';
import { simulateStress } from '../stress/engine';
import {
  PROCUREMENT_PLAN,
  createEmptyShock,
  createInitialShocks,
  createLever,
} from '../stress/registry';
import { LeverConfig, LeverKind, ShockConfig, ShockKind } from '../stress/types';
import { LeverCard } from '../stress/components/LeverCard';
import { ResultsPanel, TrafficBadge } from '../stress/components/ResultsPanel';
import { ShockCard } from '../stress/components/ShockCard';
import { SourceSuperscript } from '../components/SourceSuperscript';
import { StatusBadge } from '../components/StatusBadge';

interface StressLabPageProps {
  onNavigate: (route: AppRoute, hashOrQuery?: string) => void;
}

const ADD_SHOCK_BUTTONS: Array<{ kind: ShockKind; label: string }> = [
  { kind: 'income', label: '+ Choque de ingreso' },
  { kind: 'expense', label: '+ Choque de gasto' },
  { kind: 'time', label: '+ Choque de tiempo' },
  { kind: 'demand', label: '+ Choque de demanda' },
];

export const StressLabPage: React.FC<StressLabPageProps> = ({ onNavigate }) => {
  const [shocks, setShocks] = useState<ShockConfig[]>(() => createInitialShocks());
  const [levers, setLevers] = useState<LeverConfig[]>([]);
  const nextId = useRef(3);

  const result = useMemo(() => simulateStress(shocks, levers), [shocks, levers]);
  const activeShockImpacts = result.shockImpacts.filter((impact) => impact.active);
  const activeLeverImpacts = result.leverImpacts.filter((impact) => impact.active);
  const hasFordLever = levers.some((lever) => lever.kind === 'ford-extension');
  const hasIndividualLever = levers.some((lever) => lever.kind === 'individual-donors');

  const makeId = (prefix: string) => {
    const id = `${prefix}-${nextId.current}`;
    nextId.current += 1;
    return id;
  };

  const reset = () => {
    nextId.current = 3;
    setShocks(createInitialShocks());
    setLevers([]);
  };

  const updateShock = (updated: ShockConfig) => {
    setShocks((current) =>
      current.map((shock) => (shock.id === updated.id ? updated : shock)),
    );
  };

  const updateLever = (updated: LeverConfig) => {
    setLevers((current) =>
      current.map((lever) => (lever.id === updated.id ? updated : lever)),
    );
  };

  const addLever = (kind: LeverKind) => {
    if (kind !== 'activity-reduction' && levers.some((lever) => lever.kind === kind)) return;
    setLevers((current) => [...current, createLever(makeId('lever'), kind)]);
  };

  return (
    <div className="space-y-5">
      <header className="overflow-hidden rounded-3xl bg-gradient-to-br from-[#0D2B4E] via-[#0B3B57] to-[#006B6B] p-5 text-white shadow-lg sm:p-7">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-3xl">
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#E8C87A]">
              Consola configurable · Ene 2026–Dic 2028
            </p>
            <h1 className="mt-1 font-display text-2xl font-bold tracking-tight sm:text-3xl">
              Laboratorio de estrés
              <SourceSuperscript sources={[1, 3]} onNavigate={onNavigate} />
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-100 sm:text-base">
              Crea tus propios choques combinables sobre financiadores y actividades reales del
              tablero, activa palancas con costo visible y mira el flujo mes a mes antes y después.
              Nada viene precargado: todos los controles parten de cero.
            </p>
            <div className="mt-3">
              <StatusBadge status="Supuesto de estrés" />
            </div>
          </div>
          <button
            type="button"
            onClick={reset}
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold text-[#0D2B4E] shadow transition hover:bg-[#E8C87A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <RotateCcw aria-hidden="true" className="h-4 w-4" />
            Regresar a la situación original
          </button>
        </div>
      </header>

      <section aria-labelledby="model-assumptions" className="ap-card border-[#E8C87A] bg-[#FDF6E4] p-4 sm:p-5">
        <h2 id="model-assumptions" className="font-display text-lg font-bold text-[#0D2B4E]">
          Supuestos del modelo
        </h2>
        <ul className="mt-3 grid gap-2 text-sm leading-relaxed text-slate-800 lg:grid-cols-2">
          <li>
            <strong>Horizonte:</strong> 36 meses, de Ene 2026 (mes 1) a Dic 2028 (mes 36).
          </li>
          <li>
            <strong>Ingreso base:</strong> cada financiador aporta su monto confirmado como recepción
            al inicio de su año (Ene 2026, Ene 2027 y Ene 2028). No hay calendario de desembolsos en
            los documentos y el recibido registrado hoy es $0; la consola modela la recepción así
            para poder estresar montos y tiempos.
          </li>
          <li>
            <strong>Gasto base:</strong> cada actividad se distribuye uniforme en los meses de su
            periodo cuando el POA lo trae; si no trae periodo, se distribuye uniforme en los 12
            meses de su año.
          </li>
          <li>
            <strong>Sobres restringidos:</strong> cada financiamiento solo cubre su año/POA. El
            excedente de un sobre no tapa el déficit de otro. El dinero de palancas de procuración
            es no restringido y sí puede cubrir déficits cuando ya llegó.
          </li>
          <li>
            <strong>Confirmado no es caja:</strong> un choque sobre dinero confirmado pero no
            recibido se trata como recepción futura modelada, no como dinero que ya estaba en caja.
          </li>
          <li>
            <strong>Retención temporal:</strong> si reduces un ingreso por unos meses, el monto se
            retiene durante esa ventana y se libera el mes siguiente al fin de la ventana. Si es
            permanente, no llega dentro del horizonte.
          </li>
          <li>
            <strong>Demanda:</strong> no hay conteo de casos o beneficiarios en los datos; el
            porcentaje eleva el costo mensual base de ACT-05, ACT-11 y ACT-16 durante la ventana.
          </li>
          <li>
            <strong>Sin choque cambiario:</strong> los montos del tablero están en MXN y no hay
            ingreso o gasto en otra moneda en los datos, por eso no se ofrece tipo de cambio.
          </li>
        </ul>
      </section>

      <div className="sticky top-[5.75rem] z-30 rounded-2xl border border-slate-200 bg-white/95 p-3 shadow-md backdrop-blur">
        <div className="flex flex-wrap items-center gap-2">
          <TrafficBadge value={result.scenario.trafficLight} compact />
          <span className="rounded-full bg-[#0D2B4E] px-2.5 py-1 text-xs font-bold text-white">
            Mes crítico: {result.scenario.criticalMonthLabel}
          </span>
          <span className="rounded-full bg-[#FCECEB] px-2.5 py-1 text-xs font-bold text-[#94231B]">
            Brecha pico: {formatMXN(result.scenario.peakGap)}
          </span>
          <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-700">
            Brecha al cierre: {formatMXN(result.scenario.closingGap)}
          </span>
          <button
            type="button"
            onClick={reset}
            className="ml-auto inline-flex min-h-9 items-center gap-1 rounded-full border border-[#0D2B4E] px-3 py-1.5 text-xs font-bold text-[#0D2B4E] transition hover:bg-[#0D2B4E] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006B6B]"
          >
            <RotateCcw aria-hidden="true" className="h-3.5 w-3.5" />
            Reset
          </button>
        </div>
        <div className="mt-2 flex gap-2 overflow-x-auto pb-1" aria-label="Parámetros activos">
          {activeShockImpacts.length === 0 && activeLeverImpacts.length === 0 ? (
            <span className="whitespace-nowrap rounded-full bg-[#E6F4F4] px-2.5 py-1 text-xs font-semibold text-[#005558]">
              Sin choques ni palancas activos: situación original
            </span>
          ) : null}
          {activeShockImpacts.map((impact) => (
            <span
              key={impact.id}
              className="whitespace-nowrap rounded-full bg-[#FCECEB] px-2.5 py-1 text-xs font-semibold text-[#94231B]"
            >
              {impact.description}
            </span>
          ))}
          {activeLeverImpacts.map((impact) => (
            <span
              key={impact.id}
              className="whitespace-nowrap rounded-full bg-[#E6F4F4] px-2.5 py-1 text-xs font-semibold text-[#005558]"
            >
              {impact.title}: {formatMXN(impact.amount)} desde {impact.firstMonthLabel}
            </span>
          ))}
        </div>
      </div>

      <div className="grid items-start gap-5 xl:grid-cols-[minmax(380px,0.92fr)_minmax(0,1.08fr)]">
        <div className="space-y-5">
          <section aria-labelledby="shock-builder" className="space-y-4">
            <div>
              <h2 id="shock-builder" className="font-display text-xl font-bold text-[#0F172A]">
                1. Motor de choques
              </h2>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">
                Empiezas con dos choques en cero. Puedes combinarlos, agregar más y quitar los que
                no necesites. Ningún escenario viene resuelto.
              </p>
            </div>

            {shocks.map((shock, index) => (
              <ShockCard
                key={shock.id}
                shock={shock}
                index={index}
                impact={result.shockImpacts.find((impact) => impact.id === shock.id)}
                onChange={updateShock}
                onRemove={() =>
                  setShocks((current) => current.filter((item) => item.id !== shock.id))
                }
              />
            ))}

            {shocks.length === 0 ? (
              <p className="ap-card p-4 text-sm text-slate-700">
                No hay tarjetas de choque. Agrega una para empezar a estresar el tablero.
              </p>
            ) : null}

            <div className="flex flex-wrap gap-2">
              {ADD_SHOCK_BUTTONS.map((button) => (
                <button
                  key={button.kind}
                  type="button"
                  onClick={() =>
                    setShocks((current) => [
                      ...current,
                      createEmptyShock(makeId('shock'), button.kind),
                    ])
                  }
                  className="inline-flex min-h-11 items-center gap-1 rounded-full bg-[#0D2B4E] px-4 py-2 text-sm font-bold text-white shadow-sm transition hover:bg-[#006B6B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006B6B]"
                >
                  <Plus aria-hidden="true" className="h-4 w-4" />
                  {button.label.replace('+ ', '')}
                </button>
              ))}
            </div>
          </section>

          <section aria-labelledby="lever-builder" className="space-y-4">
            <div>
              <h2 id="lever-builder" className="font-display text-xl font-bold text-[#0F172A]">
                2. Palancas de respuesta
              </h2>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">
                Las palancas parten apagadas o en cero. Ninguna inventa dinero: cada una muestra
                cuánto libera o consigue, desde qué mes y qué se pierde o se deja de cubrir.
              </p>
            </div>

            {levers.map((lever, index) => (
              <LeverCard
                key={lever.id}
                lever={lever}
                index={index}
                impact={result.leverImpacts.find((impact) => impact.id === lever.id)}
                onChange={updateLever}
                onRemove={() =>
                  setLevers((current) => current.filter((item) => item.id !== lever.id))
                }
              />
            ))}

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => addLever('activity-reduction')}
                className="inline-flex min-h-11 items-center gap-1 rounded-full bg-[#006B6B] px-4 py-2 text-sm font-bold text-white shadow-sm transition hover:bg-[#0D2B4E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006B6B]"
              >
                <Plus aria-hidden="true" className="h-4 w-4" />
                Reducir o pausar actividad
              </button>
              <button
                type="button"
                disabled={hasFordLever}
                onClick={() => addLever('ford-extension')}
                className="inline-flex min-h-11 items-center gap-1 rounded-full bg-[#006B6B] px-4 py-2 text-sm font-bold text-white shadow-sm transition hover:bg-[#0D2B4E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006B6B] disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-600"
              >
                <Plus aria-hidden="true" className="h-4 w-4" />
                Extensión Ford {formatMXN(PROCUREMENT_PLAN.fordExtension)}
              </button>
              <button
                type="button"
                disabled={hasIndividualLever}
                onClick={() => addLever('individual-donors')}
                className="inline-flex min-h-11 items-center gap-1 rounded-full bg-[#006B6B] px-4 py-2 text-sm font-bold text-white shadow-sm transition hover:bg-[#0D2B4E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006B6B] disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-600"
              >
                <Plus aria-hidden="true" className="h-4 w-4" />
                Donantes individuales {formatMXN(PROCUREMENT_PLAN.individualDonors)}
              </button>
            </div>

            <div className="ap-card space-y-3 p-4 text-sm leading-relaxed text-slate-700">
              <p>
                <strong className="text-[#0D2B4E]">Reserva:</strong> no hay reserva registrada en
                los datos del tablero; por eso no se ofrece usar una reserva.
              </p>
              <p>
                <strong className="text-[#0D2B4E]">Puente Mensual y campañas:</strong> están
                previstos en el plan, pero sin montos mensuales definidos; por eso no se cuantifican
                como palanca.
              </p>
              <p>
                <strong className="text-[#0D2B4E]">Brecha 2028 del plan:</strong> las palancas de
                procuración usan las cifras previstas para cubrir {formatMXN(PROCUREMENT_PLAN.gap2028)}:
                extensión Ford {formatMXN(PROCUREMENT_PLAN.fordExtension)} y donantes individuales{' '}
                {formatMXN(PROCUREMENT_PLAN.individualDonors)} ({formatMXN(PROCUREMENT_PLAN.individualDonors2027)} en
                2027). Todo con etiqueta «previsto en el plan · supuesto a validar».
              </p>
            </div>
          </section>
        </div>

        <ResultsPanel result={result} />
      </div>
    </div>
  );
};
