import React, { useEffect, useState } from 'react';
import { BookOpen, Activity, Box, Crosshair } from 'lucide-react';
import { ModuleData, TelemetrySnapshot } from '../types/atlas';
import { STRUCTURES_BY_ID } from '../data/structures';
import {
  CardiacCycleWidget,
  ConductionSequenceWidget,
  ActionPotentialWidget,
  EcgReaderWidget,
  RespiratoryMechanicsWidget,
} from './PhysiologyVisualizers';

interface StudyPanelProps {
  moduleData: ModuleData;
  selectedStructureId: string | null;
  onSelectStructure: (structureId: string) => void;
  telemetry: TelemetrySnapshot;
  bpm: number;
  onChangeBpm: (bpm: number) => void;
}

type StudyTab = 'conceptos' | 'fisiologia' | 'estructuras';

export const StudyPanel: React.FC<StudyPanelProps> = ({
  moduleData,
  selectedStructureId,
  onSelectStructure,
  telemetry,
  bpm,
  onChangeBpm,
}) => {
  const [tab, setTab] = useState<StudyTab>('conceptos');

  // Switch automatically to Estructuras tab when user clicks a 3D mesh directly
  useEffect(() => {
    if (selectedStructureId) {
      setTab('estructuras');
    }
  }, [selectedStructureId]);

  // Open interactive visualizers directly for electrophysiology chart modules (16 & 17), else Conceptos
  useEffect(() => {
    if (!selectedStructureId) {
      setTab(moduleData.id === 16 || moduleData.id === 17 ? 'fisiologia' : 'conceptos');
    }
  }, [moduleData.id, selectedStructureId]);

  const activeStructure = selectedStructureId
    ? STRUCTURES_BY_ID[selectedStructureId]
    : null;

  return (
    <aside className="w-full lg:w-[420px] xl:w-[450px] shrink-0 lg:border-l border-[#1f2c3d] bg-[#0f1722] flex flex-col lg:h-full lg:overflow-hidden">
      {/* Header */}
      <div className="px-4 py-3 border-b border-[#1f2c3d]">
        <div className="flex items-center justify-between gap-2 text-[11px] text-slate-400">
          <span>Tema {moduleData.numberLabel}</span>
          <span aria-hidden="true">·</span>
          <span className="truncate flex-1">
            {moduleData.isComplete ? 'Contenido académico completo' : 'Estructura base y estado 3D'}
          </span>
        </div>
        <h2 className="font-display text-base font-semibold text-slate-50 mt-0.5 leading-snug">
          {moduleData.title}
        </h2>
        <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">
          {moduleData.subtitle}
        </p>

        {/* Key Facts Strip */}
        <div className="grid grid-cols-2 gap-1.5 mt-3">
          {moduleData.keyFacts.map((fact) => (
            <div
              key={fact.label}
              className="rounded border border-[#1f2c3d] bg-[#131d2b] px-2.5 py-1.5"
            >
              <div className="text-[10px] text-slate-400 truncate">{fact.label}</div>
              <div className="text-xs font-medium text-slate-100 font-mono tabular-nums truncate">
                {fact.value}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Tabs */}
      <div className="px-3 sm:px-4 py-2 border-b border-[#1f2c3d] bg-[#0d141e] flex items-center gap-1">
        <button
          type="button"
          onClick={() => setTab('conceptos')}
          className={`flex-1 min-h-[42px] lg:min-h-0 py-1.5 px-2 rounded text-xs font-medium flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer ${
            tab === 'conceptos'
              ? 'bg-[#1a293c] text-sky-300 border border-sky-500/40'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <BookOpen className="w-3.5 h-3.5 shrink-0" />
          <span className="sm:hidden">
            {moduleData.category === 'patologia' ? 'Guía' : 'Teoría'}
          </span>
          <span className="hidden sm:inline">
            {moduleData.category === 'patologia' ? 'Guía de estudio' : 'Anatomía y Guía'}
          </span>
        </button>

        <button
          type="button"
          onClick={() => setTab('fisiologia')}
          className={`flex-1 min-h-[42px] lg:min-h-0 py-1.5 px-2 rounded text-xs font-medium flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer ${
            tab === 'fisiologia'
              ? 'bg-[#1a293c] text-sky-300 border border-sky-500/40'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Activity className="w-3.5 h-3.5 shrink-0" />
          <span className="sm:hidden">
            {moduleData.category === 'patologia' ? 'Tratamiento' : 'Gráficas'}
          </span>
          <span className="hidden sm:inline">
            {moduleData.category === 'patologia' ? 'Prevención y fármacos' : 'Fisiología y Datos'}
          </span>
        </button>

        <button
          type="button"
          onClick={() => setTab('estructuras')}
          className={`flex-1 min-h-[42px] lg:min-h-0 py-1.5 px-2 rounded text-xs font-medium flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer ${
            tab === 'estructuras'
              ? 'bg-[#1a293c] text-sky-300 border border-sky-500/40'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Box className="w-3.5 h-3.5 shrink-0" />
          Estructuras
        </button>
      </div>

      {/* Scrollable Body (Natural flow on mobile/tablet, inner scroll on desktop) */}
      <div className="flex-1 lg:overflow-y-auto atlas-scroll p-3.5 sm:p-4 space-y-5">
        {tab === 'conceptos' && (
          <>
            {moduleData.id === 4 && (
              <ConductionSequenceWidget
                cyclePhase={telemetry.cyclePhase}
                bpm={bpm}
                onFocusStructure={onSelectStructure}
              />
            )}
            {moduleData.overviewSections.map((sec) => (
              <section key={sec.id} className="space-y-2 pb-4 border-b border-[#1a2535] last:border-b-0">
                <h3 className="text-sm font-semibold text-slate-100">{sec.title}</h3>
                <p className="text-[13px] text-slate-300 leading-relaxed">{sec.content}</p>

                {sec.bullets && (
                  <ul className="space-y-2 pt-1">
                    {sec.bullets.map((b) => (
                      <li key={b.label} className="text-[13px] leading-relaxed text-slate-300">
                        <span className="font-semibold text-sky-300">{b.label}: </span>
                        {b.text}
                      </li>
                    ))}
                  </ul>
                )}

                {sec.metrics && (
                  <div className="grid grid-cols-1 gap-1.5 pt-1">
                    {sec.metrics.map((m) => (
                      <div
                        key={m.label}
                        className="flex items-center justify-between gap-2 rounded bg-[#131d2b] border border-[#1f2c3d] px-2.5 py-1.5 text-xs"
                      >
                        <div className="min-w-0">
                          <div className="font-medium text-slate-200 truncate">{m.label}</div>
                          {m.note && <div className="text-[11px] text-slate-400 truncate">{m.note}</div>}
                        </div>
                        <span className="font-mono tabular-nums text-teal-300 font-semibold shrink-0">
                          {m.value}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            ))}

            {moduleData.category === 'patologia' && moduleData.physiologySections.length > 0 && (
              <button
                type="button"
                onClick={() => setTab('fisiologia')}
                className="w-full py-2 px-3 rounded-md border border-teal-500/40 bg-[#12222c] hover:bg-[#162b38] text-teal-300 text-xs font-medium transition-colors cursor-pointer"
              >
                Continuar a Cómo prevenir y Medicamentos habituales →
              </button>
            )}
            {moduleData.category !== 'patologia' && moduleData.interactiveWidget && (
              <button
                type="button"
                onClick={() => setTab('fisiologia')}
                className="w-full py-2 px-3 rounded-md border border-sky-500/40 bg-[#122030] hover:bg-[#17293d] text-sky-300 text-xs font-medium transition-colors cursor-pointer"
              >
                Abrir simulador y gráfica interactiva →
              </button>
            )}
          </>
        )}

        {tab === 'fisiologia' && (
          <div className="space-y-5">
            {moduleData.interactiveWidget === 'conduction_sequence' && (
              <ConductionSequenceWidget
                cyclePhase={telemetry.cyclePhase}
                bpm={bpm}
                onFocusStructure={onSelectStructure}
              />
            )}

            {moduleData.interactiveWidget === 'action_potential' && (
              <ActionPotentialWidget />
            )}

            {moduleData.interactiveWidget === 'ecg_reader' && (
              <EcgReaderWidget
                cyclePhase={telemetry.cyclePhase}
                bpm={bpm}
                onFocusStructure={onSelectStructure}
              />
            )}

            {moduleData.interactiveWidget === 'cardiac_cycle' && (
              <CardiacCycleWidget
                cyclePhase={telemetry.cyclePhase}
                activeCycleLabel={telemetry.activeCycleLabel}
                bpm={bpm}
                onChangeBpm={onChangeBpm}
              />
            )}

            {moduleData.interactiveWidget === 'respiratory_mechanics' && (
              <RespiratoryMechanicsWidget />
            )}

            {moduleData.physiologySections.length > 0 ? (
              moduleData.physiologySections.map((sec) => (
                <section key={sec.id} className="space-y-2 pb-4 border-b border-[#1a2535] last:border-b-0">
                  <h3 className="text-sm font-semibold text-slate-100">{sec.title}</h3>
                  <p className="text-[13px] text-slate-300 leading-relaxed">{sec.content}</p>

                  {sec.bullets && (
                    <ul className="space-y-2 pt-1">
                      {sec.bullets.map((b) => (
                        <li key={b.label} className="text-[13px] leading-relaxed text-slate-300">
                          <span className="font-semibold text-teal-300">{b.label}: </span>
                          {b.text}
                        </li>
                      ))}
                    </ul>
                  )}

                  {sec.metrics && (
                    <div className="grid grid-cols-1 gap-1.5 pt-1">
                      {sec.metrics.map((m) => (
                        <div
                          key={m.label}
                          className="flex items-center justify-between gap-2 rounded bg-[#131d2b] border border-[#1f2c3d] px-2.5 py-1.5 text-xs"
                        >
                          <div className="min-w-0">
                            <div className="font-medium text-slate-200 truncate">{m.label}</div>
                            {m.note && <div className="text-[11px] text-slate-400 truncate">{m.note}</div>}
                          </div>
                          <span className="font-mono tabular-nums text-sky-300 font-semibold shrink-0">
                            {m.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </section>
              ))
            ) : (
              <div className="rounded-lg border border-[#243244] bg-[#131d2b] p-3 text-xs text-slate-300 leading-relaxed">
                Contenido disponible en la pestaña Guía de estudio.
              </div>
            )}
          </div>
        )}

        {tab === 'estructuras' && (
          <div className="space-y-4">
            {activeStructure ? (
              <div className="rounded-lg border border-sky-500/40 bg-[#121e2d] p-3.5 space-y-3">
                <div>
                  <div className="text-[11px] text-sky-400 font-medium">
                    Estructura seleccionada · {activeStructure.model === 'corazon' ? 'Modelo del Corazón' : 'Pulmones y Vías Aéreas'}
                  </div>
                  <h3 className="text-sm font-semibold text-white mt-0.5 leading-snug">
                    {activeStructure.name}
                  </h3>
                </div>

                <div className="space-y-1.5 text-xs">
                  <div>
                    <span className="font-semibold text-sky-300">Ubicación: </span>
                    <span className="text-slate-200 leading-relaxed">{activeStructure.location}</span>
                  </div>
                  <div>
                    <span className="font-semibold text-teal-300">Función: </span>
                    <span className="text-slate-200 leading-relaxed">{activeStructure.functionSummary}</span>
                  </div>
                </div>

                <div className="pt-2 border-t border-[#203044]">
                  <div className="text-[11px] font-semibold text-slate-300 mb-1.5">
                    Detalles anatómicos
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed mb-2">
                    {activeStructure.summary}
                  </p>
                  <ul className="space-y-1.5">
                    {activeStructure.details.map((d, idx) => (
                      <li key={idx} className="text-xs text-slate-300 leading-relaxed flex gap-2">
                        <span className="text-sky-400 shrink-0">•</span>
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-2 border-t border-[#223348] text-xs text-amber-200/95 leading-relaxed">
                  <span className="font-semibold text-amber-300">Correlación clínica: </span>
                  {activeStructure.clinicalPearl}
                </div>
              </div>
            ) : (
              <div className="rounded-lg border border-[#243244] bg-[#131d2b] p-3 text-xs text-slate-300 leading-relaxed">
                Haz clic directamente sobre cualquier estructura del modelo o elige una de la lista inferior para inspeccionar su ubicación, función y detalles anatómicos.
              </div>
            )}

            <div>
              <h4 className="text-xs font-semibold text-slate-300 mb-2">
                Estructuras clave de este módulo
              </h4>
              <div className="space-y-1.5">
                {moduleData.relatedStructureIds.map((sid) => {
                  const st = STRUCTURES_BY_ID[sid];
                  if (!st) return null;
                  const isSelected = sid === selectedStructureId;
                  return (
                    <button
                      key={sid}
                      type="button"
                      onClick={() => onSelectStructure(sid)}
                      className={`w-full min-h-[44px] text-left px-3 py-2 rounded-md border text-xs transition-colors flex items-center justify-between gap-2 cursor-pointer ${
                        isSelected
                          ? 'bg-sky-600/20 border-sky-500/60 text-white'
                          : 'bg-[#131d2b] border-[#1f2c3d] text-slate-200 hover:border-slate-500'
                      }`}
                    >
                      <span className="font-medium truncate">{st.name}</span>
                      <Crosshair className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
};
