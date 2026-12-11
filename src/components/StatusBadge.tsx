import React from 'react';
import { STATUS_DEFINITIONS, StatusTag } from '../data/alertaPuente';

interface StatusBadgeProps {
  status: StatusTag;
  compact?: boolean;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, compact = false }) => {
  const def = STATUS_DEFINITIONS[status];
  return (
    <span
      className={`inline-flex items-center gap-1.5 border rounded-full font-medium whitespace-nowrap shrink-0 shadow-[inset_0_1px_0_rgba(255,255,255,0.65)] ${
        compact ? 'px-2 py-0.5 text-[11px]' : 'px-2.5 py-1 text-xs'
      } ${def.badgeClass}`}
      title={def.description}
    >
      <span aria-hidden="true" className="text-[10px] leading-none">
        {def.symbol}
      </span>
      <span>{def.label}</span>
    </span>
  );
};
