import React from 'react';
import { Trash2 } from 'lucide-react';
import { formatMXN } from '../../data/alertaPuente';
import {
  ACTIVITY_OPTIONS,
  DEMAND_ACTIVITY_IDS,
  FUNDER_OPTIONS,
  MONTH_OPTIONS,
  createEmptyShock,
} from '../registry';
import { ShockConfig, ShockImpact, ShockKind, ShockOperation } from '../types';
import { FieldSelect, NumberField, ToggleField } from './ConsoleControls';

interface ShockCardProps {
  shock: ShockConfig;
  index: number;
  impact?: ShockImpact;
  onChange: (shock: ShockConfig) => void;
  onRemove: () => void;
}

const KIND_OPTIONS = [
  { value: 'income', label: 'Ingreso' },
  { value: 'expense', label: 'Gasto' },
  { value: 'time', label: 'Tiempo' },
  { value: 'demand', label: 'Demanda de atención' },
];

function operationOptions(kind: ShockKind) {
  if (kind === 'income') {
    return [{ value: 'income-reduction', label: 'Reducir o eliminar ingreso' }];
  }
  if (kind === 'expense') {
    return [
      { value: 'expense-increase', label: 'Aumentar gasto de una actividad' },
      { value: 'extraordinary-expense', label: 'Gasto extraordinario único' },
    ];
  }
  if (kind === 'time') {
    return [{ value: 'income-delay', label: 'Retrasar recepción de ingreso' }];
  }
  return [{ value: 'demand-increase', label: 'Aumentar demanda de atención directa' }];
}

export const ShockCard: React.FC<ShockCardProps> = ({
  shock,
  index,
  impact,
  onChange,
  onRemove,
}) => {
  const prefix = `shock-${shock.id}`;
  const selectedFunder = FUNDER_OPTIONS.find((option) => option.value === shock.targetId);
  const selectedActivity = ACTIVITY_OPTIONS.find((option) => option.value === shock.targetId);

  const changeKind = (kind: ShockKind) => {
    onChange({ ...createEmptyShock(shock.id, kind), startMonth: shock.startMonth });
  };

  const changeOperation = (operation: ShockOperation) => {
    onChange({
      ...shock,
      operation,
      value: 0,
      unit: operation === 'extraordinary-expense' ? 'amount' : shock.unit,
      durationMonths: operation === 'extraordinary-expense' ? 1 : shock.durationMonths,
      permanent: operation === 'extraordinary-expense' ? false : shock.permanent,
    });
  };

  const valueMax =
    shock.kind === 'time'
      ? 36
      : shock.kind === 'demand'
        ? 500
        : shock.unit === 'percent'
          ? shock.kind === 'income'
            ? 100
            : 500
          : shock.kind === 'income'
            ? (selectedFunder?.amount ?? 0)
            : 10000000;

  return (
    <article className="ap-card overflow-hidden">
      <div className="flex items-start justify-between gap-3 border-b border-slate-200 bg-gradient-to-r from-[#0D2B4E] to-[#006B6B] px-4 py-3 text-white">
        <div>
          <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#E8C87A]">
            Choque {index + 1}
          </p>
          <h3 className="font-display text-base font-bold">
            {impact?.description ?? 'Choque en cero, sin efecto'}
          </h3>
        </div>
        <button
          type="button"
          onClick={onRemove}
          aria-label={`Quitar choque ${index + 1}`}
          className="inline-flex min-h-10 shrink-0 items-center gap-1 rounded-full bg-white/10 px-3 py-2 text-xs font-bold text-white transition hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <Trash2 aria-hidden="true" className="h-4 w-4" />
          Quitar
        </button>
      </div>

      <div className="grid gap-4 p-4 sm:grid-cols-2">
        <FieldSelect
          id={`${prefix}-kind`}
          label="a) Qué se mueve"
          value={shock.kind}
          options={KIND_OPTIONS}
          onChange={(value) => changeKind(value as ShockKind)}
        />
        <FieldSelect
          id={`${prefix}-operation`}
          label="Operación"
          value={shock.operation}
          options={operationOptions(shock.kind)}
          onChange={(value) => changeOperation(value as ShockOperation)}
        />

        {shock.kind === 'income' || shock.kind === 'time' ? (
          <div className="sm:col-span-2">
            <FieldSelect
              id={`${prefix}-target`}
              label="b) A qué financiador pega"
              value={shock.targetId}
              options={FUNDER_OPTIONS}
              onChange={(targetId) => onChange({ ...shock, targetId, value: 0 })}
              help="Montos confirmados del tablero; recibido hoy: $0 MXN en los tres casos."
            />
          </div>
        ) : null}

        {shock.kind === 'expense' ? (
          <div className="sm:col-span-2">
            <FieldSelect
              id={`${prefix}-target`}
              label="b) Actividad del POA"
              value={shock.targetId}
              options={ACTIVITY_OPTIONS}
              onChange={(targetId) => onChange({ ...shock, targetId })}
              help="El tablero no trae rubros de gasto; por eso el choque pega a una actividad real del POA y a su sobre anual."
            />
          </div>
        ) : null}

        {shock.kind === 'demand' ? (
          <div className="rounded-xl border border-[#E8C87A] bg-[#FDF6E4] p-3 text-sm leading-relaxed text-slate-700 sm:col-span-2">
            <span className="font-bold text-[#0D2B4E]">b) A qué pega:</span> actividades de
            atención directa {DEMAND_ACTIVITY_IDS.join(', ')}. No hay conteo de casos en los
            datos: el porcentaje eleva el costo mensual base de esas actividades, sin inventar
            beneficiarios.
          </div>
        ) : null}

        <div className="grid grid-cols-[minmax(0,1fr)_7rem] gap-2">
          <NumberField
            id={`${prefix}-value`}
            label="c) Cuánto se mueve"
            value={shock.value}
            min={0}
            max={valueMax}
            step={shock.unit === 'amount' ? 1000 : 1}
            suffix={
              shock.kind === 'time' ? 'meses' : shock.unit === 'percent' ? '%' : 'MXN'
            }
            onChange={(value) => onChange({ ...shock, value })}
            help={
              shock.kind === 'income' && shock.unit === 'percent' && selectedFunder
                ? `Equivale a ${formatMXN((selectedFunder.amount * shock.value) / 100)} retenido.`
                : shock.kind === 'expense' && shock.unit === 'percent' && selectedActivity
                  ? 'Porcentaje sobre el gasto mensual base de la actividad en cada mes de la ventana.'
                  : shock.kind === 'expense' && shock.operation === 'expense-increase'
                    ? 'Monto total extra, distribuido uniforme en la ventana.'
                    : undefined
            }
          />
          {shock.kind === 'income' ||
          (shock.kind === 'expense' && shock.operation === 'expense-increase') ? (
            <FieldSelect
              id={`${prefix}-unit`}
              label="Unidad"
              value={shock.unit}
              options={[
                { value: 'percent', label: 'Porcentaje' },
                { value: 'amount', label: 'Pesos' },
              ]}
              onChange={(unit) =>
                onChange({ ...shock, unit: unit as ShockConfig['unit'], value: 0 })
              }
            />
          ) : (
            <div>
              <span className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-600">
                Unidad
              </span>
              <p className="flex min-h-11 items-center rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm font-semibold text-slate-700">
                {shock.kind === 'time'
                  ? 'Meses'
                  : shock.kind === 'demand'
                    ? 'Porcentaje'
                    : 'Pesos'}
              </p>
            </div>
          )}
        </div>

        <FieldSelect
          id={`${prefix}-start`}
          label="d) Desde qué mes"
          value={String(shock.startMonth)}
          options={MONTH_OPTIONS.map((option) => ({
            value: String(option.value),
            label: option.label,
          }))}
          onChange={(value) => onChange({ ...shock, startMonth: Number(value) })}
          help={
            shock.kind === 'time'
              ? 'Si eliges un mes anterior a la recepción programada, el retraso cuenta desde esa recepción.'
              : undefined
          }
        />

        {shock.operation === 'extraordinary-expense' ? (
          <div>
            <span className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-600">
              e) Duración
            </span>
            <p className="flex min-h-11 items-center rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm font-semibold text-slate-700">
              1 mes, gasto único
            </p>
          </div>
        ) : shock.kind === 'time' ? (
          <div>
            <span className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-600">
              e) Duración
            </span>
            <p className="flex min-h-11 items-center rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm font-semibold text-slate-700">
              {shock.value} mes(es) de retraso
            </p>
          </div>
        ) : (
          <>
            <NumberField
              id={`${prefix}-duration`}
              label="e) Duración en meses"
              value={shock.durationMonths}
              min={1}
              max={36}
              suffix="meses"
              onChange={(durationMonths) => onChange({ ...shock, durationMonths })}
            />
            <ToggleField
              id={`${prefix}-permanent`}
              label="Duración permanente"
              checked={shock.permanent}
              onChange={(permanent) => onChange({ ...shock, permanent })}
              help={
                shock.permanent
                  ? 'Dura desde el mes elegido hasta Dic 2028.'
                  : 'Si es temporal, una retención de ingreso se libera el mes siguiente al fin de la ventana.'
              }
            />
          </>
        )}
      </div>

      <div className="border-t border-slate-200 bg-slate-50 px-4 py-3 text-sm leading-relaxed text-slate-700">
        <span className="font-bold text-[#0D2B4E]">Efecto calculado:</span>{' '}
        {impact?.magnitudeLabel ?? 'Sin efecto'}
        {impact?.note ? <span className="mt-1 block text-[#94231B]">{impact.note}</span> : null}
      </div>
    </article>
  );
};
