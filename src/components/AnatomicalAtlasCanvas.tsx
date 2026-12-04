import React, { useMemo, useRef, useState } from 'react';
import {
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Play,
  Pause,
  Layers,
  Eye,
  Activity,
  AlertTriangle,
  ListTree,
  X,
  HeartPulse,
  Droplets,
  Wind,
  Zap,
} from 'lucide-react';
import {
  AnatomicalModelType,
  AppMode,
  AtlasViewMode,
  PathologyVisualId,
  TelemetrySnapshot,
} from '../types/atlas';
import { STRUCTURES, STRUCTURES_BY_ID } from '../data/structures';
import { HeartAtlasSvg } from './HeartAtlasSvg';
import { RespiratoryAtlasSvg } from './RespiratoryAtlasSvg';

interface AnatomicalAtlasCanvasProps {
  activeModel: AnatomicalModelType;
  viewMode: AtlasViewMode;
  onChangeViewMode: (mode: AtlasViewMode) => void;
  mode: AppMode;
  pathology: PathologyVisualId;
  telemetry: TelemetrySnapshot;
  playing: boolean;
  onTogglePlaying: () => void;
  showBloodFlow: boolean;
  onToggleBloodFlow: () => void;
  showAirFlow: boolean;
  onToggleAirFlow: () => void;
  showConduction: boolean;
  onToggleConduction: () => void;
  selectedStructureId: string | null;
  hoveredStructureId: string | null;
  quizHighlightId: string | null;
  quizHighlightType: 'correct' | 'wrong' | null;
  onSelectStructure: (id: string) => void;
  onHoverStructure: (id: string | null) => void;
}

const PATHOLOGY_LABELS: Partial<Record<PathologyVisualId, string>> = {
  hta: 'Patología activa: Hipertrofia ventricular izquierda (HTA)',
  insuficiencia_cardiaca: 'Patología activa: Dilatación biventricular (Insuficiencia cardíaca)',
  arritmia: 'Patología activa: Focos ectópicos y conducción irregular (Arritmia)',
  isquemia_iam: 'Patología activa: Placa en ADA e isquemia miocárdica anterior',
  asma: 'Patología activa: Broncoconstricción e inflamación bronquiolar (Asma)',
  epoc_bronquitis: 'Patología activa: Engrosamiento mucoso bronquial (EPOC Bronquitis)',
  epoc_enfisema: 'Patología activa: Destrucción de tabiques alveolares y bullas (Enfisema)',
  neumonia: 'Patología activa: Consolidación lobar inferior derecha y exudado alveolar',
  tuberculosis: 'Patología activa: Lesión cavitaria apical derecha (Tuberculosis)',
};

const HEART_GROUPS: { key: string; title: string }[] = [
  { key: 'capas', title: 'Capas de la Pared' },
  { key: 'tabiques', title: 'Tabiques Cardíacos' },
  { key: 'corazon', title: 'Cavidades y Relieves' },
  { key: 'valvulas', title: 'Válvulas Cardíacas' },
  { key: 'vasos', title: 'Grandes Vasos y Coronarias' },
  { key: 'conduccion', title: 'Sistema de Conducción' },
];

const RESP_GROUPS: { key: string; title: string }[] = [
  { key: 'via_superior', title: 'Vías Aéreas Superiores' },
  { key: 'via_inferior', title: 'Vías Aéreas Inferiores' },
  { key: 'pulmon', title: 'Pulmones, Pleuras y Diafragma' },
  { key: 'alveolo', title: 'Zona Respiratoria y Alvéolo' },
];

export const AnatomicalAtlasCanvas: React.FC<AnatomicalAtlasCanvasProps> = ({
  activeModel,
  viewMode,
  onChangeViewMode,
  mode,
  pathology,
  telemetry,
  playing,
  onTogglePlaying,
  showBloodFlow,
  onToggleBloodFlow,
  showAirFlow,
  onToggleAirFlow,
  showConduction,
  onToggleConduction,
  selectedStructureId,
  hoveredStructureId,
  quizHighlightId,
  quizHighlightType,
  onSelectStructure,
  onHoverStructure,
}) => {
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [indexOpen, setIndexOpen] = useState(false);
  const dragStartRef = useRef<{ x: number; y: number; panX: number; panY: number } | null>(null);
  const movedRef = useRef(false);

  const selectedNode = selectedStructureId ? STRUCTURES_BY_ID[selectedStructureId] : null;
  const hoveredNode = hoveredStructureId ? STRUCTURES_BY_ID[hoveredStructureId] : null;
  const displayNode =
    mode === 'estudio' ? hoveredNode ?? selectedNode : null;

  const groupedStructures = useMemo(() => {
    const groups = activeModel === 'corazon' ? HEART_GROUPS : RESP_GROUPS;
    const items = STRUCTURES.filter(
      (s) => s.model === activeModel && s.id !== 'cavidad_nasal_faringe' && s.id !== 'pleura' && s.id !== 'arterias_coronarias'
    );
    return groups.map((g) => ({
      ...g,
      items: items.filter((it) => it.category === g.key),
    }));
  }, [activeModel]);

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    const delta = e.deltaY < 0 ? 0.14 : -0.14;
    setZoom((z) => Math.max(0.75, Math.min(2.6, Number((z + delta).toFixed(2)))));
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    if (e.button !== 0) return;
    // Allow natural vertical page scrolling on touch devices at default 1x zoom
    if (e.pointerType === 'touch' && zoom <= 1.02) {
      movedRef.current = false;
      return;
    }
    setIsDragging(true);
    movedRef.current = false;
    dragStartRef.current = { x: e.clientX, y: e.clientY, panX: pan.x, panY: pan.y };
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging || !dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    if (Math.abs(dx) > 4 || Math.abs(dy) > 4) {
      movedRef.current = true;
    }
    setPan({ x: dragStartRef.current.panX + dx, y: dragStartRef.current.panY + dy });
  };

  const handlePointerUp = () => {
    setIsDragging(false);
    dragStartRef.current = null;
  };

  const handleResetView = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  const handleFocusAlveolus = () => {
    onChangeViewMode('corte');
    setZoom(1.85);
    setPan({ x: -160, y: 120 });
  };

  const handleDirectoryPick = (id: string) => {
    const st = STRUCTURES_BY_ID[id];
    if (st?.svgAnchor.view && st.svgAnchor.view !== viewMode) {
      onChangeViewMode(st.svgAnchor.view);
    }
    onSelectStructure(id);
    if (st?.category === 'alveolo') {
      setZoom(1.85);
      setPan({ x: -160, y: 120 });
    }
    setIndexOpen(false);
  };

  const pathologyLabel =
    viewMode === 'patologia' || pathology !== 'normal'
      ? PATHOLOGY_LABELS[pathology] ?? null
      : null;

  return (
    <section className="w-full lg:flex-1 flex flex-col lg:relative lg:min-w-0 lg:h-full bg-[#0b1118] border-b border-[#1f2c3d] lg:border-b-0 overflow-hidden select-none shrink-0">
      {/* Interactive Zoom/Pan SVG Stage */}
      <div
        className={`relative w-full h-[370px] sm:h-[420px] md:h-[460px] lg:h-full lg:flex-1 overflow-hidden ${
          zoom > 1.02 ? 'touch-none' : 'touch-pan-y'
        }`}
        onWheel={handleWheel}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
      >
        <div
          className={`w-full h-full flex items-center justify-center ${
            isDragging ? 'cursor-grabbing' : 'cursor-grab'
          }`}
          style={{
            transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`,
            transition: isDragging ? 'none' : 'transform 160ms cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          {activeModel === 'corazon' ? (
            <HeartAtlasSvg
              viewMode={viewMode}
              pathology={pathology}
              cyclePhase={telemetry.cyclePhase}
              selectedId={mode === 'estudio' ? selectedStructureId : null}
              hoveredId={hoveredStructureId}
              quizHighlightId={mode === 'quiz' ? quizHighlightId : null}
              quizHighlightType={mode === 'quiz' ? quizHighlightType : null}
              showBloodFlow={showBloodFlow}
              showConduction={showConduction}
              onSelectStructure={(id) => {
                if (!movedRef.current) onSelectStructure(id);
              }}
              onHoverStructure={onHoverStructure}
            />
          ) : (
            <RespiratoryAtlasSvg
              viewMode={viewMode}
              pathology={pathology}
              breathPhase={telemetry.breathPhase}
              selectedId={mode === 'estudio' ? selectedStructureId : null}
              hoveredId={hoveredStructureId}
              quizHighlightId={mode === 'quiz' ? quizHighlightId : null}
              quizHighlightType={mode === 'quiz' ? quizHighlightType : null}
              showAirFlow={showAirFlow}
              onSelectStructure={(id) => {
                if (!movedRef.current) onSelectStructure(id);
              }}
              onHoverStructure={onHoverStructure}
            />
          )}
        </div>

        {/* Top-Left Clean Readout + Active/Hover Callout */}
        <div className="pointer-events-none absolute top-2.5 left-2.5 sm:top-3 sm:left-3 flex flex-col gap-1.5 z-10 max-w-[48%] sm:max-w-[340px]">
          <div className="pointer-events-auto inline-flex items-center gap-1.5 sm:gap-2 rounded-md border border-[#243244] bg-[#0f1722]/95 px-2 sm:px-2.5 py-1.5 text-[11px] sm:text-xs text-slate-200 w-fit max-w-full">
            <HeartPulse className="w-3.5 h-3.5 text-rose-400 shrink-0" />
            <span className="font-medium truncate">
              <span className="sm:hidden">
                {activeModel === 'corazon' ? 'Corazón 3D' : 'Pulmones 3D'}
              </span>
              <span className="hidden sm:inline">
                {activeModel === 'corazon'
                  ? `Modelo del Corazón · ${telemetry.activeCycleLabel}`
                  : 'Modelo de Pulmones y Vías Aéreas'}
              </span>
            </span>
          </div>

          {pathologyLabel && (
            <div className="inline-flex items-center rounded-md border border-amber-500/40 bg-[#1a160c]/95 px-2 sm:px-2.5 py-1 text-[10px] sm:text-[11px] text-amber-200 w-fit max-w-full">
              <span className="truncate sm:whitespace-normal">{pathologyLabel}</span>
            </div>
          )}

          {displayNode && displayNode.model === activeModel && (
            <div className="hidden sm:block rounded-md border border-sky-500/50 bg-[#0d1928]/95 px-3 py-2 text-xs shadow-xl space-y-0.5">
              <div className="font-semibold text-sky-300 leading-snug">
                {displayNode.name}
              </div>
              <div className="text-[11px] text-slate-300 line-clamp-2 leading-relaxed">
                {displayNode.functionSummary}
              </div>
            </div>
          )}
        </div>

        {/* Top-Right Compact Controls: Anatomical Index + Zoom */}
        <div
          className="absolute top-2.5 right-2.5 sm:top-3 sm:right-3 flex items-center gap-1 sm:gap-1.5 z-20"
          onPointerDown={(e) => e.stopPropagation()}
        >
          {mode === 'estudio' && (
            <button
              type="button"
              onClick={() => setIndexOpen((v) => !v)}
              className={`min-h-[38px] md:min-h-0 px-2 sm:px-2.5 py-1.5 rounded-md border text-[11px] sm:text-xs font-medium flex items-center gap-1 sm:gap-1.5 transition-colors whitespace-nowrap cursor-pointer ${
                indexOpen
                  ? 'border-sky-500/60 bg-sky-600 text-white'
                  : 'border-[#243244] bg-[#0f1722]/95 text-slate-200 hover:border-slate-500'
              }`}
            >
              <ListTree className="w-3.5 h-3.5 shrink-0" />
              <span className="sm:hidden">Índice</span>
              <span className="hidden sm:inline">Índice anatómico</span>
            </button>
          )}

          {activeModel === 'respiratorio' && (
            <button
              type="button"
              onClick={handleFocusAlveolus}
              className="min-h-[38px] md:min-h-0 px-2 sm:px-2.5 py-1.5 rounded-md border border-[#243244] bg-[#0f1722]/95 hover:border-teal-400 text-[11px] sm:text-xs font-medium text-teal-300 whitespace-nowrap cursor-pointer"
            >
              <span className="sm:hidden">Alvéolo</span>
              <span className="hidden sm:inline">Ampliar Alvéolo</span>
            </button>
          )}

          <div className="flex items-center rounded-md border border-[#243244] bg-[#0f1722]/95 p-0.5">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(0.75, Number((z - 0.2).toFixed(2))))}
              title="Alejar"
              aria-label="Alejar zoom"
              className="min-h-[34px] min-w-[34px] md:min-h-0 md:min-w-0 p-1.5 rounded text-slate-300 hover:text-white hover:bg-[#1a2636] flex items-center justify-center cursor-pointer"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <span className="hidden sm:inline px-1.5 font-mono text-[11px] tabular-nums text-slate-300">
              {Math.round(zoom * 100)}%
            </span>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(2.6, Number((z + 0.2).toFixed(2))))}
              title="Acercar"
              aria-label="Acercar zoom"
              className="min-h-[34px] min-w-[34px] md:min-h-0 md:min-w-0 p-1.5 rounded text-slate-300 hover:text-white hover:bg-[#1a2636] flex items-center justify-center cursor-pointer"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={handleResetView}
              title="Restablecer encuadre"
              aria-label="Restablecer encuadre"
              className="min-h-[34px] min-w-[34px] md:min-h-0 md:min-w-0 p-1.5 rounded text-slate-300 hover:text-white hover:bg-[#1a2636] flex items-center justify-center cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Slide-Down Anatomical Directory Drawer */}
        {indexOpen && mode === 'estudio' && (
          <div
            className="absolute top-14 left-2.5 right-2.5 sm:left-auto sm:right-3 sm:w-[340px] max-h-[75%] rounded-lg border border-[#29394e] bg-[#0f1722]/98 shadow-2xl z-30 flex flex-col overflow-hidden"
            onPointerDown={(e) => e.stopPropagation()}
          >
            <div className="px-3 py-2.5 border-b border-[#1f2c3d] flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-100">
                {activeModel === 'corazon'
                  ? 'Estructuras del Corazón'
                  : 'Estructuras de Pulmones y Vías Aéreas'}
              </span>
              <button
                type="button"
                onClick={() => setIndexOpen(false)}
                aria-label="Cerrar índice anatómico"
                className="min-h-[36px] min-w-[36px] flex items-center justify-center text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="overflow-y-auto atlas-scroll p-3 space-y-3">
              {groupedStructures.map((grp) => (
                <div key={grp.key}>
                  <div className="text-[11px] font-semibold text-sky-400 mb-1.5">
                    {grp.title}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {grp.items.map((st) => {
                      const isSel = st.id === selectedStructureId;
                      return (
                        <button
                          key={st.id}
                          type="button"
                          onClick={() => handleDirectoryPick(st.id)}
                          className={`min-h-[34px] px-2.5 py-1 rounded text-xs border transition-colors cursor-pointer ${
                            isSel
                              ? 'bg-sky-600 text-white border-sky-400'
                              : 'bg-[#141f2d] text-slate-200 border-[#243244] hover:border-sky-400'
                          }`}
                        >
                          {st.shortLabel}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Bottom Atlas View Layer Dock: In-flow bar below SVG on mobile (< md), floating centered dock on >= md */}
      <div
        className="w-full md:w-auto md:absolute md:bottom-3 md:left-1/2 md:-translate-x-1/2 z-20 border-t border-[#1f2c3d] md:border-t-0 bg-[#0d141e] md:bg-transparent px-2.5 py-2 md:p-0 flex flex-col md:flex-row md:flex-wrap items-stretch md:items-center justify-center gap-1.5 md:gap-2 md:max-w-[96%]"
        onPointerDown={(e) => e.stopPropagation()}
      >
        {/* 4 Multi-layer Atlas Views */}
        <div className="flex items-center overflow-x-auto rounded-lg border border-[#243244] bg-[#0f1722]/96 p-1 gap-1 shadow-xl">
          <button
            type="button"
            onClick={() => onChangeViewMode('general')}
            className={`min-h-[38px] md:min-h-0 flex-1 md:flex-none px-2.5 py-1.5 rounded text-xs font-medium flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer ${
              viewMode === 'general'
                ? 'bg-sky-600 text-white'
                : 'text-slate-300 hover:text-white hover:bg-[#192536]'
            }`}
          >
            <Eye className="w-3.5 h-3.5 shrink-0" />
            <span>General</span>
          </button>

          <button
            type="button"
            onClick={() => onChangeViewMode('corte')}
            className={`min-h-[38px] md:min-h-0 flex-1 md:flex-none px-2.5 py-1.5 rounded text-xs font-medium flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer ${
              viewMode === 'corte'
                ? 'bg-sky-600 text-white'
                : 'text-slate-300 hover:text-white hover:bg-[#192536]'
            }`}
          >
            <Layers className="w-3.5 h-3.5 shrink-0" />
            <span>Corte Interno</span>
          </button>

          <button
            type="button"
            onClick={() => onChangeViewMode('flujo')}
            className={`min-h-[38px] md:min-h-0 flex-1 md:flex-none px-2.5 py-1.5 rounded text-xs font-medium flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer ${
              viewMode === 'flujo'
                ? 'bg-sky-600 text-white'
                : 'text-slate-300 hover:text-white hover:bg-[#192536]'
            }`}
          >
            <Activity className="w-3.5 h-3.5 shrink-0" />
            <span>{activeModel === 'corazon' ? 'Conducción / Flujo' : 'Ventilación'}</span>
          </button>

          {pathology !== 'normal' && (
            <button
              type="button"
              onClick={() => onChangeViewMode('patologia')}
              className={`min-h-[38px] md:min-h-0 flex-1 md:flex-none px-2.5 py-1.5 rounded text-xs font-medium flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer ${
                viewMode === 'patologia'
                  ? 'bg-amber-600 text-white'
                  : 'text-amber-300 hover:bg-[#231d11]'
              }`}
            >
              <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
              <span>Patología</span>
            </button>
          )}
        </div>

        {/* Compact Animation / Flow Toggles */}
        <div className="flex items-center rounded-lg border border-[#243244] bg-[#0f1722]/96 p-1 gap-1 shadow-xl">
          <button
            type="button"
            onClick={onTogglePlaying}
            className={`min-h-[38px] md:min-h-0 flex-1 md:flex-none px-2.5 py-1.5 rounded text-xs flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer ${
              playing ? 'bg-sky-500/20 text-sky-200' : 'text-slate-400 hover:text-white'
            }`}
          >
            {playing ? <Pause className="w-3.5 h-3.5 shrink-0" /> : <Play className="w-3.5 h-3.5 shrink-0" />}
            {playing ? 'Pausar' : 'Reanudar'}
          </button>

          {activeModel === 'corazon' ? (
            <>
              <button
                type="button"
                onClick={onToggleBloodFlow}
                className={`min-h-[38px] md:min-h-0 flex-1 md:flex-none px-2.5 py-1.5 rounded text-xs flex items-center justify-center gap-1 whitespace-nowrap cursor-pointer ${
                  showBloodFlow ? 'bg-rose-500/20 text-rose-200' : 'text-slate-400 hover:text-white'
                }`}
              >
                <Droplets className="w-3.5 h-3.5 shrink-0" />
                Sangre
              </button>
              <button
                type="button"
                onClick={onToggleConduction}
                className={`min-h-[38px] md:min-h-0 flex-1 md:flex-none px-2.5 py-1.5 rounded text-xs flex items-center justify-center gap-1 whitespace-nowrap cursor-pointer ${
                  showConduction ? 'bg-amber-500/20 text-amber-200' : 'text-slate-400 hover:text-white'
                }`}
              >
                <Zap className="w-3.5 h-3.5 shrink-0" />
                Conducción
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={onToggleAirFlow}
              className={`min-h-[38px] md:min-h-0 flex-1 md:flex-none px-2.5 py-1.5 rounded text-xs flex items-center justify-center gap-1 whitespace-nowrap cursor-pointer ${
                showAirFlow ? 'bg-teal-500/20 text-teal-200' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Wind className="w-3.5 h-3.5 shrink-0" />
              Flujo aéreo
            </button>
          )}
        </div>
      </div>
    </section>
  );
};
