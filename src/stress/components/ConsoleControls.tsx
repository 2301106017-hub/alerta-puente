import React from 'react';

const inputClass =
  'w-full min-h-11 rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#006B6B]';
const labelClass = 'mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-600';

export interface SelectOption {
  value: string;
  label: string;
}

interface FieldSelectProps {
  id: string;
  label: string;
  value: string;
  options: SelectOption[];
  onChange: (value: string) => void;
  help?: string;
}

export const FieldSelect: React.FC<FieldSelectProps> = ({
  id,
  label,
  value,
  options,
  onChange,
  help,
}) => (
  <div>
    <label htmlFor={id} className={labelClass}>
      {label}
    </label>
    <select
      id={id}
      value={value}
      onChange={(event) => onChange(event.target.value)}
      className={inputClass}
    >
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
    {help ? <p className="mt-1 text-xs leading-snug text-slate-500">{help}</p> : null}
  </div>
);

interface NumberFieldProps {
  id: string;
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  suffix?: string;
  onChange: (value: number) => void;
  help?: string;
}

export const NumberField: React.FC<NumberFieldProps> = ({
  id,
  label,
  value,
  min,
  max,
  step = 1,
  suffix,
  onChange,
  help,
}) => {
  const safeValue = Number.isFinite(value) ? Math.max(min, Math.min(max, value)) : min;
  const emit = (raw: string) => {
    const parsed = Number(raw);
    onChange(Number.isFinite(parsed) ? Math.max(min, Math.min(max, parsed)) : min);
  };
  return (
    <div>
      <label htmlFor={id} className={labelClass}>
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          type="number"
          inputMode="decimal"
          min={min}
          max={max}
          step={step}
          value={safeValue}
          onChange={(event) => emit(event.target.value)}
          className={`${inputClass} pr-14 font-mono tabular-nums`}
        />
        {suffix ? (
          <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-500">
            {suffix}
          </span>
        ) : null}
      </div>
      {help ? <p className="mt-1 text-xs leading-snug text-slate-500">{help}</p> : null}
    </div>
  );
};

interface ToggleFieldProps {
  id: string;
  label: string;
  checked: boolean;
  disabled?: boolean;
  onLabel?: string;
  offLabel?: string;
  onChange: (checked: boolean) => void;
  help?: string;
}

export const ToggleField: React.FC<ToggleFieldProps> = ({
  id,
  label,
  checked,
  disabled = false,
  onLabel = 'Permanente',
  offLabel = 'Temporal',
  onChange,
  help,
}) => (
  <div>
    <span className={labelClass}>{label}</span>
    <button
      id={id}
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className={`flex min-h-11 w-full items-center justify-between gap-3 rounded-xl border px-3 py-2 text-left text-sm font-semibold shadow-sm transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006B6B] disabled:cursor-not-allowed disabled:opacity-50 ${
        checked
          ? 'border-[#006B6B] bg-[#E6F4F4] text-[#005558]'
          : 'border-slate-300 bg-white text-slate-700'
      }`}
    >
      <span>{checked ? onLabel : offLabel}</span>
      <span
        aria-hidden="true"
        className={`relative h-6 w-11 shrink-0 rounded-full transition ${
          checked ? 'bg-[#006B6B]' : 'bg-slate-300'
        }`}
      >
        <span
          className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${
            checked ? 'left-[1.375rem]' : 'left-0.5'
          }`}
        />
      </span>
    </button>
    {help ? <p className="mt-1 text-xs leading-snug text-slate-500">{help}</p> : null}
  </div>
);
