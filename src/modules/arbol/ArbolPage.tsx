import React, { useState } from 'react';
import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
  Cell,
} from 'recharts';
import { ArrowDown, ArrowUp } from 'lucide-react';
import { AppRoute } from '../../routes';
import {
  CUT_CRITERIA,
  PRIORITY_MATRIX,
  PROBLEM_TREE_NODES,
  ProblemNode,
  ProblemTreeLevel,
  SOLUTION_TREE_LIMIT,
  SOLUTION_TREE_NODES,
  SolutionNode,
  TreeLevel,
} from '../../data/alertaPuente';
import { StatusBadge } from '../../components/StatusBadge';
import { SourceSuperscript } from '../../components/SourceSuperscript';
import { SectionFooter } from '../../components/SectionFooter';

interface ArbolPageProps {
  onNavigate: (route: AppRoute, hashOrQuery?: string) => void;
}

const LEVELS_ORDER: TreeLevel[] = [
  'Fines',
  'Objetivo central',
  'Medios prioritarios',
  'Medios de cooperación',
  'Condiciones externas',
];

const PROBLEM_LEVELS_ORDER: ProblemTreeLevel[] = [
  'Efectos',
  'Problema central',
  'Causas',
];

export const ArbolPage: React.FC<ArbolPageProps> = ({ onNavigate }) => {
  const [selectedNode, setSelectedNode] = useState<SolutionNode>(
    SOLUTION_TREE_NODES.find((n) => n.id === 'obj-central') || SOLUTION_TREE_NODES[0]
  );
  const [selectedProblemNode, setSelectedProblemNode] = useState<ProblemNode>(
    PROBLEM_TREE_NODES.find((n) => n.id === 'pc-1') || PROBLEM_TREE_NODES[0]
  );

  const scatterData = PRIORITY_MATRIX.map((p) => ({
    x: p.effortControlScore,
    y: p.impactScore,
    name: `${p.tierLabel}: ${p.solution}`,
    priority: p.priority,
    color:
      p.priority === 1
        ? '#B8332A'
        : p.priority === 2
        ? '#D99B26'
        : p.priority === 3
        ? '#006B6B'
        : '#0D2B4E',
  }));

  return (
    <div className="space-y-8">
      {/* Encabezado de módulo */}
      <header className="border-b border-slate-200 pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs font-semibold text-[#006B6B] mb-1">
            MÓDULO 1 · ÁRBOL DE PROBLEMAS Y SOLUCIONES
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A]">
            1.1 Árbol de problemas y de soluciones y 1.2 Priorización
            <SourceSuperscript sources={[1, 2]} onNavigate={onNavigate} />
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Primero el diagnóstico y luego el volteo a soluciones. El árbol de problemas se lee de arriba hacia abajo: efectos → problema central → causas. El de soluciones, de abajo hacia arriba: condiciones → medios → objetivo → fines; expresa una situación deseada, no resultados alcanzados.
          </p>
        </div>
        <StatusBadge status="Base documental" />
      </header>

      {/* Límite obligatorio siempre visible */}
      <div className="bg-[#FDF6E4] border border-[#E8C87A] border-t-2 border-t-[#D99B26] p-4 text-sm text-[#6E4700]">
        <span className="font-semibold">Límite del mecanismo: </span>
        {SOLUTION_TREE_LIMIT}
        <SourceSuperscript sources={[1]} onNavigate={onNavigate} />
      </div>

      {/* Árbol de problemas: efectos → problema central → causas */}
      <section className="space-y-4">
        <div>
          <h2 className="font-display text-xl font-bold text-[#0F172A]">
            Árbol de problemas
            <SourceSuperscript sources={[2]} onNavigate={onNavigate} />
          </h2>
          <p className="text-xs text-slate-600">
            Las raíces son las causas, el tronco el problema central y la copa los efectos. Si solo se atacan los efectos, el problema vuelve.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8 space-y-3">
            {PROBLEM_LEVELS_ORDER.map((level, levelIdx) => {
              const nodes = PROBLEM_TREE_NODES.filter((n) => n.level === level);
              const isCentral = level === 'Problema central';
              const isEfectos = level === 'Efectos';

              return (
                <React.Fragment key={level}>
                  <div className="bg-white border border-slate-200 p-4">
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="font-mono text-xs font-semibold text-slate-600">
                        {level}
                        {isEfectos ? ' · la copa' : isCentral ? ' · el tronco' : ' · las raíces'}
                      </span>
                      <span className="text-[11px] text-slate-500">
                        Haz clic en un nodo para inspeccionar por qué importa
                      </span>
                    </div>

                    <div
                      className={`grid gap-3 ${
                        nodes.length === 1
                          ? 'grid-cols-1'
                          : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
                      }`}
                    >
                      {nodes.map((node) => {
                        const isSelected = selectedProblemNode.id === node.id;
                        return (
                          <button
                            key={node.id}
                            type="button"
                            onClick={() => setSelectedProblemNode(node)}
                            className={`text-left p-3 border transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#94231B] ${
                              isCentral
                                ? isSelected
                                  ? 'bg-[#94231B] text-white border-[#94231B] ring-2 ring-[#D99B26]'
                                  : 'bg-[#94231B] text-white border-[#94231B] hover:bg-[#7C1D16]'
                                : isEfectos
                                ? isSelected
                                  ? 'bg-[#B8332A] text-white border-[#B8332A] ring-2 ring-[#94231B]'
                                  : 'bg-[#FCECEB] text-[#0F172A] border-[#E5ACA8] hover:bg-[#F8D9D7]'
                                : isSelected
                                ? 'bg-[#FDF6E4] text-[#0F172A] border-[#D99B26] ring-1 ring-[#D99B26]'
                                : 'bg-slate-50 text-[#0F172A] border-slate-200 hover:border-[#D99B26]'
                            }`}
                          >
                            <div className="text-sm font-semibold leading-snug">
                              {node.title}
                            </div>
                            <div
                              className={`text-xs mt-1 leading-snug ${
                                isCentral || (isEfectos && isSelected)
                                  ? 'text-red-100'
                                  : 'text-slate-600'
                              }`}
                            >
                              {node.description}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {levelIdx < PROBLEM_LEVELS_ORDER.length - 1 && (
                    <div className="flex justify-center text-[#B8332A]" aria-hidden="true">
                      <ArrowDown className="w-5 h-5" />
                    </div>
                  )}
                </React.Fragment>
              );
            })}
          </div>

          {/* Panel lateral de detalle del nodo del problema */}
          <aside
            aria-label="Detalle del nodo del árbol de problemas seleccionado"
            className="lg:col-span-4 bg-white border border-slate-200 border-t-2 border-t-[#94231B] p-5 lg:sticky lg:top-24"
          >
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="font-mono text-xs font-semibold text-slate-500">
                {selectedProblemNode.level}
              </span>
              <StatusBadge status={selectedProblemNode.status} compact />
            </div>
            <h3 className="font-display text-lg font-bold text-[#0F172A]">
              {selectedProblemNode.title}
              <SourceSuperscript sources={selectedProblemNode.sources} onNavigate={onNavigate} />
            </h3>
            <p className="mt-2 text-sm text-slate-700 leading-relaxed">
              {selectedProblemNode.description}
            </p>

            <div className="mt-4 pt-4 border-t border-slate-200">
              <h4 className="text-xs font-semibold text-[#94231B] mb-1">
                ¿Por qué importa?
              </h4>
              <p className="text-sm text-slate-800 leading-relaxed bg-[#FCECEB] border border-[#E5ACA8] p-3">
                {selectedProblemNode.whyItMatters}
              </p>
            </div>
          </aside>
        </div>
      </section>

      {/* El volteo: del árbol de problemas al de soluciones */}
      <div className="bg-[#0D2B4E] text-white p-4 text-sm">
        <span className="font-semibold">El volteo: </span>
        cada causa se convierte en un medio y cada efecto en un fin. El diagnóstico mostró que el problema no era la falta de actores, era la falta de conexión entre ellos; de ahí nace el árbol de soluciones.
      </div>

      {/* Árbol de soluciones */}
      <div>
        <h2 className="font-display text-xl font-bold text-[#0F172A]">
          Árbol de soluciones
          <SourceSuperscript sources={[1]} onNavigate={onNavigate} />
        </h2>
        <p className="text-xs text-slate-600">
          El mismo árbol, volteado a positivo: las causas se vuelven medios y los efectos, fines.
        </p>
      </div>

      {/* Diagrama interactivo de árbol + panel lateral */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8 space-y-3">
          {LEVELS_ORDER.map((level, levelIdx) => {
            const nodes = SOLUTION_TREE_NODES.filter((n) => n.level === level);
            const isObjective = level === 'Objetivo central';
            const isFines = level === 'Fines';

            return (
              <React.Fragment key={level}>
                <div className="bg-white border border-slate-200 p-4">
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-mono text-xs font-semibold text-slate-600">
                      {level}
                    </span>
                    <span className="text-[11px] text-slate-500">
                      Haz clic en un nodo para inspeccionar fallas y estado
                    </span>
                  </div>

                  <div
                    className={`grid gap-3 ${
                      nodes.length === 1
                        ? 'grid-cols-1'
                        : nodes.length === 4
                        ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
                        : 'grid-cols-1 sm:grid-cols-3'
                    }`}
                  >
                    {nodes.map((node) => {
                      const isSelected = selectedNode.id === node.id;
                      return (
                        <button
                          key={node.id}
                          type="button"
                          onClick={() => setSelectedNode(node)}
                          className={`text-left p-3 border transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D2B4E] ${
                            isObjective
                              ? isSelected
                                ? 'bg-[#0D2B4E] text-white border-[#0D2B4E] ring-2 ring-[#D99B26]'
                                : 'bg-[#0D2B4E] text-white border-[#0D2B4E] hover:bg-[#143D6B]'
                              : isFines
                              ? isSelected
                                ? 'bg-[#006B6B] text-white border-[#006B6B] ring-2 ring-[#0D2B4E]'
                                : 'bg-[#E6F4F4] text-[#0F172A] border-[#99D1D3] hover:bg-[#D5ECEC]'
                              : isSelected
                              ? 'bg-[#EBF0F7] text-[#0F172A] border-[#0D2B4E] ring-1 ring-[#0D2B4E]'
                              : 'bg-slate-50 text-[#0F172A] border-slate-200 hover:border-[#0D2B4E]'
                          }`}
                        >
                          <div className="text-sm font-semibold leading-snug">
                            {node.title}
                          </div>
                          <div
                            className={`text-xs mt-1 leading-snug ${
                              isObjective || (isFines && isSelected)
                                ? 'text-slate-200'
                                : 'text-slate-600'
                            }`}
                          >
                            {node.description}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {levelIdx < LEVELS_ORDER.length - 1 && (
                  <div className="flex justify-center text-[#D99B26]" aria-hidden="true">
                    <ArrowUp className="w-5 h-5" />
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* Panel lateral de detalle del nodo */}
        <aside
          aria-label="Detalle del nodo seleccionado"
          className="lg:col-span-4 bg-white border border-slate-200 border-t-2 border-t-[#0D2B4E] p-5 lg:sticky lg:top-24"
        >
          <div className="flex items-center justify-between gap-2 mb-3">
            <span className="font-mono text-xs font-semibold text-slate-500">
              {selectedNode.level}
            </span>
            <StatusBadge status={selectedNode.status} compact />
          </div>
          <h2 className="font-display text-lg font-bold text-[#0F172A]">
            {selectedNode.title}
            <SourceSuperscript sources={selectedNode.sources} onNavigate={onNavigate} />
          </h2>
          <p className="mt-2 text-sm text-slate-700 leading-relaxed">
            {selectedNode.description}
          </p>

          <div className="mt-4 pt-4 border-t border-slate-200">
            <h3 className="text-xs font-semibold text-[#94231B] mb-1">
              ¿Qué ocurre si este nodo falla?
            </h3>
            <p className="text-sm text-slate-800 leading-relaxed bg-[#FCECEB] border border-[#E5ACA8] p-3">
              {selectedNode.ifFails}
            </p>
          </div>
        </aside>
      </section>

      {/* 1.2 Priorización: Cuadrante + Tabla */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-xl font-bold text-[#0F172A]">
              1.2 Matriz de priorización impacto / control directo
              <SourceSuperscript sources={[1]} onNavigate={onNavigate} />
            </h2>
            <p className="text-xs text-slate-600">
              Primero lo de alto impacto y control directo; lo condicionado a terceros nunca se promete como resultado propio.
            </p>
          </div>
          <StatusBadge status="Base documental" compact />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Gráfico de cuadrantes */}
          <div className="lg:col-span-5 bg-white border border-slate-200 p-4">
            <h3 className="text-sm font-semibold text-[#0F172A] mb-1">
              Cuadrante cualitativo: Impacto vs. Control directo
            </h3>
            <p className="text-xs text-slate-500 mb-3">
              Coordenadas ilustrativas basadas en los criterios de 1.2 (sin puntajes históricos).
            </p>
            <div
              className="h-64 w-full"
              role="img"
              aria-label="Cuadrante impacto versus control directo de las 4 prioridades del árbol de soluciones"
            >
              <ResponsiveContainer width="100%" height="100%">
                <ScatterChart margin={{ top: 12, right: 16, bottom: 20, left: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                  <XAxis
                    type="number"
                    dataKey="x"
                    name="Control directo"
                    domain={[0, 100]}
                    tick={{ fontSize: 11, fill: '#475569' }}
                    label={{
                      value: 'Control directo (%)',
                      position: 'bottom',
                      fontSize: 11,
                      fill: '#475569',
                    }}
                  />
                  <YAxis
                    type="number"
                    dataKey="y"
                    name="Impacto"
                    domain={[0, 100]}
                    tick={{ fontSize: 11, fill: '#475569' }}
                    label={{
                      value: 'Impacto',
                      angle: -90,
                      position: 'insideLeft',
                      fontSize: 11,
                      fill: '#475569',
                    }}
                  />
                  <ReferenceLine x={50} stroke="#CBD5E1" strokeDasharray="3 3" />
                  <ReferenceLine y={50} stroke="#CBD5E1" strokeDasharray="3 3" />
                  <Tooltip
                    cursor={{ strokeDasharray: '3 3' }}
                    formatter={(_val, _name, props) => [props?.payload?.name || '', 'Solución']}
                  />
                  <Scatter data={scatterData}>
                    {scatterData.map((entry) => (
                      <Cell key={entry.priority} fill={entry.color} />
                    ))}
                  </Scatter>
                </ScatterChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Tabla de prioridades */}
          <div className="lg:col-span-7 bg-white border border-slate-200 overflow-hidden">
            <div className="overflow-x-auto">
              <div className="grid gap-3 p-4 sm:grid-cols-2">
          {PRIORITY_MATRIX.map((row) => (
            <div key={row.priority} className="rounded-lg border border-slate-200 bg-slate-50 p-3 space-y-1">
              <p className="font-mono text-xs font-bold text-[#0D2B4E] whitespace-nowrap">{row.tierLabel}</p>
              <p className="font-medium text-slate-900 text-sm">{row.solution}</p>
              <p className="text-xs text-slate-700">{row.criterion}</p>
              <StatusBadge status={row.status} compact />
            </div>
          ))}
        </div>
            </div>
          </div>
        </div>
      </section>

      {/* Si hay que recortar: 5 criterios */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-xl font-bold text-[#0F172A]">
            Si hay que recortar: 5 criterios obligatorios
            <SourceSuperscript sources={[1]} onNavigate={onNavigate} />
          </h2>
          <StatusBadge status="Base documental" compact />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {CUT_CRITERIA.map((c) => (
            <div
              key={c.id}
              className="bg-white border border-slate-200 border-t-2 border-t-[#006B6B] p-4"
            >
              <h3 className="font-display text-sm font-bold text-[#0F172A] mb-1.5">
                {c.title}
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">{c.description}</p>
            </div>
          ))}
        </div>
      </section>

      <SectionFooter
        sources={[1, 2, 8, 9]}
        sourceLabel="ALERTA PUENTE, diagnóstico del Primer Avance y Segundo Avance, 1.1 y 1.2 (2026)"
        moduleId="m1"
        onNavigate={onNavigate}
      />
    </div>
  );
};
