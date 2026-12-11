import React from 'react';
import { StressVariable } from '../types';

interface SliderControlProps {
  variable: StressVariable;
  value: number;
  onChange: (value: number) => void;
}

export const SliderControl: React.FC<SliderControlProps> = ({
  variable,
  value,
  onChange,
}) => {
  const min = variable.min ?? 0;
  const max = variable.max ?? 100;
  const step = variable.step ?? 5;
  const safeValue = Number.isFinite(value)
    ? Math.max(min, Math.min(max, value))
    : min;

  return (
    <div className="py-3 border-b border-slate-200 last:border-b-0">
      <div className="flex items-baseline justify-between gap-3 mb-1.5">
        <label
          htmlFor={`ctrl-${String(variable.key)}`}
          className="text-sm font-medium text-slate-900"
        >
          {variable.label}
        </label>
        <span className="font-mono text-sm font-semibold text-[#0D2B4E] tabular-nums shrink-0">
          {safeValue}
          {variable.unit || ''}
        </span>
      </div>
      <input
        id={`ctrl-${String(variable.key)}`}
        type="range"
        min={min}
        max={max}
        step={step}
        value={safeValue}
        onChange={(e) => {
          const next = Number(e.target.value);
          onChange(Number.isFinite(next) ? Math.max(min, Math.min(max, next)) : min);
        }}
        className="w-full h-2 bg-gradient-to-r from-[#006B6B]/25 to-[#B8332A]/30 rounded-full appearance-none cursor-pointer accent-[#0D2B4E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006B6B]"
      />
      <p className="text-xs text-slate-600 mt-1.5 leading-snug">{variable.description}</p>
    </div>
  );
};
