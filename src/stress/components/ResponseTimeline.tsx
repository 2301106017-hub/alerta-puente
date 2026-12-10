import React from 'react';
import { StressTimelineStep } from '../types';

interface ResponseTimelineProps {
  steps: StressTimelineStep[];
}

export const ResponseTimeline: React.FC<ResponseTimelineProps> = ({ steps }) => {
  if (steps.length === 0) return null;

  return (
    <div className="border border-slate-200 bg-white p-4">
      <div className="flex items-center justify-between gap-2 mb-3">
        <h4 className="text-sm font-semibold text-slate-900">
          Línea de tiempo de respuesta institucional
        </h4>
        <span className="text-xs text-[#94231B] font-medium">Supuesto de estrés</span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {steps.map((step, idx) => (
          <div
            key={`${step.horizon}-${idx}`}
            className="border border-slate-200 bg-slate-50 p-3 border-t-2 border-t-[#B8332A]"
          >
            <div className="font-mono text-xs font-semibold text-[#B8332A] mb-1">
              {step.horizon}
            </div>
            <p className="text-xs text-slate-800 leading-relaxed">{step.action}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
