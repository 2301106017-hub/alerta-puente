import React from 'react';
import { StatusTag } from '../data/alertaPuente';
import { StatusBadge } from './StatusBadge';

interface ResilienceGaugeProps {
  score: number;
  label: string;
  status: StatusTag;
  note: string;
  size?: 'sm' | 'md';
}

export const ResilienceGauge: React.FC<ResilienceGaugeProps> = ({
  score,
  label,
  status,
  note,
  size = 'md',
}) => {
  const clamped = Number.isFinite(score) ? Math.max(0, Math.min(100, score)) : 0;
  const radius = size === 'sm' ? 46 : 60;
  const stroke = size === 'sm' ? 9 : 11;
  const cx = radius + stroke;
  const cy = radius + stroke;
  const circumference = Math.PI * radius;
  const filled = (clamped / 100) * circumference;

  const arcColor =
    status === 'Supuesto de estrés'
      ? '#B8332A'
      : clamped >= 50
      ? '#006B6B'
      : '#B8332A';

  return (
    <div className="flex flex-col items-start">
      <div className="flex items-center justify-between w-full gap-2 mb-2">
        <span className="text-xs font-medium text-slate-600">{label}</span>
        <StatusBadge status={status} compact />
      </div>
      <div className="flex items-center gap-4">
        <svg
          width={(radius + stroke) * 2}
          height={radius + stroke + 8}
          viewBox={`0 0 ${(radius + stroke) * 2} ${radius + stroke + 8}`}
          role="img"
          aria-label={`Medidor de ${label}: ${clamped} de 100`}
          className="shrink-0"
        >
          <path
            d={`M ${stroke} ${cy} A ${radius} ${radius} 0 0 1 ${cx + radius} ${cy}`}
            fill="none"
            stroke="#E2E8F0"
            strokeWidth={stroke}
            strokeLinecap="round"
          />
          <path
            d={`M ${stroke} ${cy} A ${radius} ${radius} 0 0 1 ${cx + radius} ${cy}`}
            fill="none"
            stroke={arcColor}
            strokeWidth={stroke}
            strokeDasharray={`${filled} ${circumference}`}
            strokeLinecap="round"
          />
          <text
            x={cx}
            y={cy - 4}
            textAnchor="middle"
            className="font-mono font-semibold fill-[#0F172A]"
            style={{ fontSize: size === 'sm' ? '18px' : '22px' }}
          >
            {clamped}/100
          </text>
        </svg>
        <p className="text-xs text-slate-600 leading-snug max-w-[26ch]">{note}</p>
      </div>
    </div>
  );
};
