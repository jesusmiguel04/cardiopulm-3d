import React, { useMemo, useState } from 'react';
import {
  Search,
  Volume2,
  VolumeX,
  PanelLeftClose,
  PanelLeftOpen,
  PanelRightClose,
  PanelRightOpen,
  Heart,
  Wind,
} from 'lucide-react';
import { AnatomicalModelType, AppMode } from '../types/atlas';
import { MODULES } from '../data/curriculum';
import { STRUCTURES } from '../data/structures';

interface TopBarProps {
  mode: AppMode;
  onChangeMode: (mode: AppMode) => void;
  activeModel: AnatomicalModelType;
  onChangeModel: (model: AnatomicalModelType) => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  leftCollapsed: boolean;
  onToggleLeft: () => void;
  rightCollapsed: boolean;
  onToggleRight: () => void;
  onSelectModuleFromSearch: (moduleId: number) => void;
  onSelectStructureFromSearch: (structureId: string) => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  mode,
  onChangeMode,
  activeModel,
  onChangeModel,
  soundEnabled,
  onToggleSound,
  leftCollapsed,
  onToggleLeft,
  rightCollapsed,
  onToggleRight,
  onSelectModuleFromSearch,
  onSelectStructureFromSearch,
}) => {
  const [query, setQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return { modules: [], structures: [] };

    const modules = MODULES.filter(
      (m) =>
        m.numberLabel.toLowerCase().includes(q) ||
        m.title.toLowerCase().includes(q) ||
        m.subtitle.toLowerCase().includes(q)
    ).slice(0, 6);

    const structures = STRUCTURES.filter(
      (s) =>
        s.id !== 'cavidad_nasal_faringe' &&
        s.id !== 'pleura' &&
        s.id !== 'arterias_coronarias' &&
        (s.name.toLowerCase().includes(q) ||
          s.shortLabel.toLowerCase().includes(q) ||
          s.summary.toLowerCase().includes(q) ||
          s.details.some((d) => d.toLowerCase().includes(q)))
    ).slice(0, 7);

    return { modules, structures };
  }, [query]);

  const hasResults =
    searchResults.modules.length > 0 || searchResults.structures.length > 0;

  return (
    <header className="h-14 shrink-0 border-b border-[#1f2c3d] bg-[#0f1722] px-3 md:px-4 flex items-center justify-between gap-3 z-30">
      {/* Left: Panel toggle + Brand */}
      <div className="flex items-center gap-2.5 shrink-0">
        <button
          type="button"
          onClick={onToggleLeft}
          title={leftCollapsed ? 'Mostrar temario' : 'Ocultar temario'}
          className="p-2 rounded-md border border-[#243244] bg-[#141f2d] text-slate-300 hover:text-white hover:border-slate-500 transition-colors cursor-pointer"
        >
          {leftCollapsed ? <PanelLeftOpen className="w-4 h-4" /> : <PanelLeftClose className="w-4 h-4" />}
        </button>

        <span className="font-display text-base md:text-lg font-semibold tracking-tight text-slate-50 whitespace-nowrap shrink-0">
          CardioPulm 3D
        </span>
      </div>

      {/* Center: Quick Search + Separate Model Selector */}
      <div className="flex items-center gap-2.5 flex-1 max-w-2xl min-w-0">
        <div className="relative flex-1 min-w-[150px]">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={query}
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setTimeout(() => setSearchFocused(false), 160)}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar estructura o tema (ej. mitral, fosa oval, língula, cornetes)..."
            className="w-full h-9 pl-8 pr-3 rounded-md bg-[#141f2d] border border-[#243244] text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-sky-500"
          />

          {searchFocused && query.trim().length > 0 && (
            <div className="absolute left-0 right-0 top-10 rounded-lg border border-[#29394e] bg-[#111a26] shadow-2xl max-h-80 overflow-y-auto atlas-scroll z-50 p-1.5">
              {!hasResults ? (
                <div className="px-3 py-2 text-xs text-slate-400">
                  Sin coincidencias para "{query}"
                </div>
              ) : (
                <>
                  {searchResults.modules.length > 0 && (
                    <div className="mb-1">
                      <div className="px-2.5 py-1 text-[11px] font-medium text-slate-400">
                        Módulos del temario
                      </div>
                      {searchResults.modules.map((m) => (
                        <button
                          key={m.id}
                          type="button"
                          onMouseDown={() => {
                            onSelectModuleFromSearch(m.id);
                            setQuery('');
                          }}
                          className="w-full text-left px-2.5 py-1.5 rounded text-xs hover:bg-[#1b293b] text-slate-100 flex items-center justify-between gap-2 cursor-pointer"
                        >
                          <span className="truncate">
                            {m.numberLabel}. {m.title}
                          </span>
                          <span className="text-[11px] text-sky-400 shrink-0">Módulo</span>
                        </button>
                      ))}
                    </div>
                  )}

                  {searchResults.structures.length > 0 && (
                    <div>
                      <div className="px-2.5 py-1 text-[11px] font-medium text-slate-400">
                        Estructuras anatómicas
                      </div>
                      {searchResults.structures.map((s) => (
                        <button
                          key={s.id}
                          type="button"
                          onMouseDown={() => {
                            onSelectStructureFromSearch(s.id);
                            setQuery('');
                          }}
                          className="w-full text-left px-2.5 py-1.5 rounded text-xs hover:bg-[#1b293b] text-slate-100 flex items-center justify-between gap-2 cursor-pointer"
                        >
                          <span className="truncate">{s.name}</span>
                          <span className="text-[11px] text-teal-400 shrink-0">
                            {s.model === 'corazon' ? 'Corazón' : 'Respiratorio'}
                          </span>
                        </button>
                      ))}
                    </div>
                  )}
                </>
              )}
            </div>
          )}
        </div>

        {/* Manual Switch Between Separate Anatomical Models */}
        <div
          className="hidden md:flex items-center rounded-md bg-[#141f2d] p-0.5 border border-[#243244] shrink-0"
          role="group"
          aria-label="Selector de modelo anatómico"
        >
          <button
            type="button"
            onClick={() => onChangeModel('corazon')}
            className={`px-2.5 py-1.5 rounded text-xs font-medium flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeModel === 'corazon'
                ? 'bg-rose-600/90 text-white'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <Heart className="w-3.5 h-3.5" />
            Corazón
          </button>
          <button
            type="button"
            onClick={() => onChangeModel('respiratorio')}
            className={`px-2.5 py-1.5 rounded text-xs font-medium flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeModel === 'respiratorio'
                ? 'bg-teal-600/90 text-white'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <Wind className="w-3.5 h-3.5" />
            Pulmones y Vías
          </button>
        </div>
      </div>

      {/* Right: Study/Quiz Mode Switcher + S1/S2 Sound + Right Panel Toggle */}
      <div className="flex items-center gap-1.5 shrink-0">
        <div className="flex items-center rounded-md bg-[#141f2d] p-0.5 border border-[#243244] shrink-0">
          <button
            type="button"
            onClick={() => onChangeMode('estudio')}
            className={`px-3 py-1.5 rounded text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              mode === 'estudio'
                ? 'bg-sky-600 text-white'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            Estudio Guiado
          </button>
          <button
            type="button"
            onClick={() => onChangeMode('quiz')}
            className={`px-3 py-1.5 rounded text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              mode === 'quiz'
                ? 'bg-amber-600 text-white'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            Quiz Anatómico
          </button>
        </div>

        <button
          type="button"
          onClick={onToggleSound}
          title={soundEnabled ? 'Silenciar ruidos S1/S2' : 'Activar auscultación S1/S2'}
          className={`px-2.5 py-2 rounded-md border text-xs flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            soundEnabled
              ? 'border-emerald-500/50 bg-emerald-500/15 text-emerald-300'
              : 'border-[#243244] bg-[#141f2d] text-slate-300 hover:text-white'
          }`}
        >
          {soundEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
          <span className="hidden xl:inline">S1/S2</span>
        </button>

        <button
          type="button"
          onClick={onToggleRight}
          title={rightCollapsed ? 'Mostrar ficha de estudio' : 'Ocultar ficha de estudio'}
          className="p-2 rounded-md border border-[#243244] bg-[#141f2d] text-slate-300 hover:text-white hover:border-slate-500 transition-colors cursor-pointer"
        >
          {rightCollapsed ? <PanelRightOpen className="w-4 h-4" /> : <PanelRightClose className="w-4 h-4" />}
        </button>
      </div>
    </header>
  );
};
