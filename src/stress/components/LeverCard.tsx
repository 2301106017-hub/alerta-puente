import React from 'react';
import { Trash2 } from 'lucide-react';
import { formatMXN } from '../../data/alertaPuente';
import { ACTIVITY_OPTIONS, MONTH_OPTIONS, PROCUREMENT_PLAN } from '../registry';
import { LeverConfig, LeverImpact } from '../types';
import { FieldSelect, NumberField, ToggleField } from './ConsoleControls';

interface LeverCardProps {
  lever: LeverConfig;
  index: number;
  impact?: LeverImpact;
  onChange: (lever: LeverConfig) => void;
  onRemove: () => void;
}

export const LeverCard: React.FC<LeverCardProps> = ({
  lever,
  index,
  impact,
  onChange,
  onRemove,
}) => {
  const prefix = `lever-${lever.id}`;
  const title =
    impact?.title ??
    (lever.kind === 'activity-reduction'
      ? 'Reducir o pausar actividad'
      : lever.kind === 'ford-extension'
        ? 'Acelerar extensión Ford'
        : 'Acelerar donantes individuales');

  return (
    <article className="ap-card overflow-hidden">
      <div className="flex items-start justify-between gap-3 border-b border-slate-200 bg-gradient-to-r from-[#006B6B] to-[#0D2B4E] px-4 py-3 text-white">
        <div>
          <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#E8C87A]">
            Palanca {index + 1}
          </p>
          <h3 className="font-display text-base font-bold">{title}</h3>
        </div>
        <button
          type="button"
          onClick={onRemove}
          aria-label={`Quitar palanca ${index + 1}`}
          className="inline-flex min-h-10 shrink-0 items-center gap-1 rounded-full bg-white/10 px-3 py-2 text-xs font-bold text-white transition hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <Trash2 aria-hidden="true" className="h-4 w-4" />
          Quitar
        </button>
      </div>

      <div className="grid gap-4 p-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <ToggleField
            id={`${prefix}-enabled`}
            label="Activar palanca"
            checked={lever.enabled}
            onLabel="Activa"
            offLabel="Apagada"
            onChange={(enabled) => onChange({ ...lever, enabled })}
            help="Parte apagada; el resultado solo cambia cuando la activas."
          />
        </div>
        {lever.kind === 'activity-reduction' ? (
          <>
            <div className="sm:col-span-2">
              <FieldSelect
                id={`${prefix}-activity`}
                label="Actividad a reducir o pausar"
                value={lever.targetId}
                options={ACTIVITY_OPTIONS}
                onChange={(targetId) => onChange({ ...lever, targetId })}
              />
            </div>
            <NumberField
              id={`${prefix}-percent`}
              label="Reducción"
              value={lever.percent}
              min={0}
              max={100}
              suffix="%"
              onChange={(percent) => onChange({ ...lever, percent })}
              help="100% equivale a pausar el gasto base restante de la actividad."
            />
          </>
        ) : (
          <div className="rounded-xl border border-[#E8C87A] bg-[#FDF6E4] p-3 text-sm leading-relaxed text-slate-700 sm:col-span-2">
            <span className="font-bold text-[#0D2B4E]">
              Previsto en el plan · supuesto a validar:
            </span>{' '}
            {lever.kind === 'ford-extension'
              ? `${formatMXN(PROCUREMENT_PLAN.fordExtension)} de extensión Ford, ingreso no restringido único tras ${PROCUREMENT_PLAN.fordProcurementMonths} meses de procuración supuestos.`
              : `${formatMXN(PROCUREMENT_PLAN.individualDonors)} de donantes individuales, ingreso no restringido en ${PROCUREMENT_PLAN.individualInstallments} mensualidades tras ${PROCUREMENT_PLAN.individualProcurementMonths} meses de procuración supuestos.`}
          </div>
        )}

        <FieldSelect
          id={`${prefix}-start`}
          label={
            lever.kind === 'activity-reduction'
              ? 'Desde qué mes libera'
              : 'Mes de arranque de la gestión'
          }
          value={String(lever.startMonth)}
          options={MONTH_OPTIONS.map((option) => ({
            value: String(option.value),
            label: option.label,
          }))}
          onChange={(value) => onChange({ ...lever, startMonth: Number(value) })}
        />
      </div>

      <div className="space-y-2 border-t border-slate-200 bg-slate-50 px-4 py-3 text-sm leading-relaxed text-slate-700">
        <p>
          <span className="font-bold text-[#005558]">
            {lever.kind === 'activity-reduction' ? 'Libera' : 'Consigue'}:
          </span>{' '}
          {formatMXN(impact?.amount ?? 0)} desde {impact?.firstMonthLabel ?? 'sin liberación'}.
        </p>
        <p>
          <span className="font-bold text-[#94231B]">Costo:</span> {impact?.cost}
        </p>
        {impact?.note ? <p className="text-[#94231B]">{impact.note}</p> : null}
      </div>
    </article>
  );
};
