import React, { useEffect, useState } from 'react';
import { AppRoute } from '../routes';
import {
  OXFORD_SOURCES,
  PRE_OPERATION_CONDITIONS,
  PROJECT_META,
} from '../data/alertaPuente';
import { StatusBadge } from '../components/StatusBadge';
import { SectionFooter } from '../components/SectionFooter';

interface SourcesPageProps {
  onNavigate: (route: AppRoute, hashOrQuery?: string) => void;
  highlightedSourceId?: number | null;
}

export const SourcesPage: React.FC<SourcesPageProps> = ({
  onNavigate,
  highlightedSourceId,
}) => {
  const [activeHashId, setActiveHashId] = useState<number | null>(
    highlightedSourceId ?? null
  );

  useEffect(() => {
    if (highlightedSourceId) {
      setActiveHashId(highlightedSourceId);
      const el = document.getElementById(`fuente-${highlightedSourceId}`);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [highlightedSourceId]);

  return (
    <div className="space-y-8">
      <header className="border-b border-slate-200 pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs font-semibold text-[#006B6B] mb-1">
            CIERRE Y REFERENCIAS DOCUMENTALES
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A]">
            9 condiciones antes de operar e Índice de fuentes (Oxford)
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            La documentación reduce ambigüedades; no sustituye la implementación.
          </p>
        </div>
        <StatusBadge status="Pendiente de validación" />
      </header>

      {/* 9 condiciones antes de operar */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-xl font-bold text-[#0F172A]">
            Lista de verificación: 9 condiciones antes de operar
          </h2>
          <span className="font-mono text-xs font-semibold text-[#0D2B4E]">
            0 / 9 cumplidas · 9 Pendientes
          </span>
        </div>

        <div className="bg-white border border-slate-200 divide-y divide-slate-200">
          {PRE_OPERATION_CONDITIONS.map((cond) => (
            <div
              key={cond.id}
              className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div className="flex items-start gap-3">
                <span className="font-mono text-sm font-bold text-[#0D2B4E] shrink-0">
                  {cond.id}.
                </span>
                <span className="text-sm text-slate-800">{cond.text}</span>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className="font-mono text-xs font-semibold text-[#94231B]">
                  Estado: {cond.state}
                </span>
                <StatusBadge status={cond.status} compact />
              </div>
            </div>
          ))}
        </div>

        {/* Dictamen final */}
        <div className="bg-[#E6F4F4] border border-[#99D1D3] border-t-2 border-t-[#006B6B] p-5">
          <div className="text-xs font-mono font-bold text-[#005558] mb-1">
            Dictamen final
          </div>
          <p className="text-sm sm:text-base font-medium text-[#0F172A] leading-relaxed">
            {PROJECT_META.finalVerdict}
          </p>
        </div>
      </section>

      {/* Índice de fuentes en formato Oxford */}
      <section className="space-y-4">
        <h2 className="font-display text-xl font-bold text-[#0F172A]">
          Índice de fuentes — formato Oxford
        </h2>
        <ol className="bg-white border border-slate-200 divide-y divide-slate-200">
          {OXFORD_SOURCES.map((src) => {
            const isHighlighted = activeHashId === src.id;
            return (
              <li
                key={src.id}
                id={`fuente-${src.id}`}
                className={`p-4 flex items-start gap-3 text-sm transition-colors ${
                  isHighlighted ? 'bg-[#FDF6E4]' : ''
                }`}
              >
                <span className="font-mono text-xs font-bold text-[#0D2B4E] mt-0.5 shrink-0">
                  [{src.id}]
                </span>
                <span className="text-slate-800 leading-relaxed">{src.citation}</span>
              </li>
            );
          })}
        </ol>

        <div className="bg-slate-100 border border-slate-200 p-4 text-xs text-slate-700 font-medium">
          Nota: {PROJECT_META.footnote}
        </div>
      </section>

      <SectionFooter
        sources={[1, 2, 3, 10, 11, 12]}
        sourceLabel="Índice de fuentes Oxford (1–12)"
        onNavigate={onNavigate}
      />
    </div>
  );
};
