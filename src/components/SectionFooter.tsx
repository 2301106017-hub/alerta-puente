import React from 'react';
import { FlaskConical } from 'lucide-react';
import { AppRoute } from '../routes';
import { SourceSuperscript } from './SourceSuperscript';

interface SectionFooterProps {
  sources: number[];
  sourceLabel: string;
  moduleId?: 'm1' | 'm2' | 'm3' | 'm4';
  onNavigate: (route: AppRoute, hashOrQuery?: string) => void;
}

export const SectionFooter: React.FC<SectionFooterProps> = ({
  sources,
  sourceLabel,
  moduleId,
  onNavigate,
}) => {
  const labTarget = moduleId ? `/laboratorio?modulo=${moduleId}` : '/laboratorio';

  return (
    <div className="mt-10 rounded-2xl border border-slate-200/90 bg-white/80 px-4 py-4 shadow-sm shadow-slate-900/5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div className="text-xs text-slate-600">
        <span>Fuente documental: {sourceLabel}</span>
        <SourceSuperscript sources={sources} onNavigate={onNavigate} />
      </div>
      <button
        type="button"
        onClick={() => {
          window.history.pushState({}, '', labTarget);
          onNavigate('/laboratorio', moduleId ? `?modulo=${moduleId}` : undefined);
        }}
        className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-[#0D2B4E] to-[#006B6B] hover:brightness-110 rounded-full shadow-md shadow-[#0D2B4E]/20 transition duration-300 hover:-translate-y-0.5 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006B6B]"
      >
        <FlaskConical className="w-4 h-4" aria-hidden="true" />
        <span>Probar esta parte en el Laboratorio de estrés</span>
      </button>
    </div>
  );
};
