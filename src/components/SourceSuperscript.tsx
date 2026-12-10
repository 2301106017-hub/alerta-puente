import React from 'react';
import { AppRoute } from '../routes';

interface SourceSuperscriptProps {
  sources: number[];
  onNavigate: (route: AppRoute, hash?: string) => void;
}

export const SourceSuperscript: React.FC<SourceSuperscriptProps> = ({
  sources,
  onNavigate,
}) => {
  if (!sources || sources.length === 0) return null;

  return (
    <sup className="inline-flex items-center gap-0.5 ml-1 font-mono text-[11px] font-semibold">
      {sources.map((id, idx) => (
        <React.Fragment key={id}>
          <a
            href={`/fuentes#fuente-${id}`}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/fuentes', `fuente-${id}`);
            }}
            className="text-[#006B6B] hover:text-[#0D2B4E] underline decoration-dotted underline-offset-2 focus-visible:outline-2 focus-visible:outline-[#0D2B4E]"
            aria-label={`Ver fuente ${id} en el índice Oxford`}
          >
            {id}
          </a>
          {idx < sources.length - 1 && <span className="text-slate-400">,</span>}
        </React.Fragment>
      ))}
    </sup>
  );
};
