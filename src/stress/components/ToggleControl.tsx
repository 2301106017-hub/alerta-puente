import React from 'react';
import { StressVariable } from '../types';

interface ToggleControlProps {
  variable: StressVariable;
  checked: boolean;
  onChange: (checked: boolean) => void;
}

export const ToggleControl: React.FC<ToggleControlProps> = ({
  variable,
  checked,
  onChange,
}) => {
  return (
    <div className="py-3 border-b border-slate-200 last:border-b-0 flex items-start justify-between gap-4">
      <div className="min-w-0">
        <label
          htmlFor={`ctrl-${String(variable.key)}`}
          className="text-sm font-medium text-slate-900 block cursor-pointer"
        >
          {variable.label}
        </label>
        <p className="text-xs text-slate-600 mt-0.5 leading-snug">{variable.description}</p>
      </div>
      <button
        id={`ctrl-${String(variable.key)}`}
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-sm border transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D2B4E] ${
          checked
            ? 'bg-[#B8332A] border-[#94231B]'
            : 'bg-slate-200 border-slate-300'
        }`}
      >
        <span className="sr-only">{variable.label}</span>
        <span
          aria-hidden="true"
          className={`pointer-events-none inline-block h-5 w-5 transform rounded-sm bg-white shadow-xs transition duration-150 ${
            checked ? 'translate-x-5' : 'translate-x-0'
          }`}
        />
      </button>
    </div>
  );
};
