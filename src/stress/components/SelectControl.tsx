import React from 'react';
import { StressVariable } from '../types';

interface SelectControlProps {
  variable: StressVariable;
  value: string;
  onChange: (value: string) => void;
}

export const SelectControl: React.FC<SelectControlProps> = ({
  variable,
  value,
  onChange,
}) => {
  return (
    <div className="py-3 border-b border-slate-200 last:border-b-0">
      <label
        htmlFor={`ctrl-${String(variable.key)}`}
        className="text-sm font-medium text-slate-900 block mb-1.5"
      >
        {variable.label}
      </label>
      <select
        id={`ctrl-${String(variable.key)}`}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-sm text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#0D2B4E]"
      >
        {(variable.options || []).map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      <p className="text-xs text-slate-600 mt-1.5 leading-snug">{variable.description}</p>
    </div>
  );
};
