import React from 'react';
import { Heart, Wind, Activity, CheckCircle2 } from 'lucide-react';
import { MODULES } from '../data/curriculum';
import { ModuleCategory, ModuleData } from '../types/atlas';

interface SyllabusSidebarProps {
  activeModuleId: number;
  visitedModuleIds: number[];
  onSelectModule: (moduleId: number) => void;
}

const CATEGORIES: {
  key: ModuleCategory;
  title: string;
  icon: React.ReactNode;
}[] = [
  {
    key: 'cardio',
    title: 'Corazón y Fisiología Cardíaca',
    icon: <Heart className="w-3.5 h-3.5 text-rose-400 shrink-0" />,
  },
  {
    key: 'respiratorio',
    title: 'Pulmones y Fisiología Respiratoria',
    icon: <Wind className="w-3.5 h-3.5 text-teal-400 shrink-0" />,
  },
  {
    key: 'patologia',
    title: 'Patologías Cardiopulmonares',
    icon: <Activity className="w-3.5 h-3.5 text-amber-400 shrink-0" />,
  },
];

export const SyllabusSidebar: React.FC<SyllabusSidebarProps> = ({
  activeModuleId,
  visitedModuleIds,
  onSelectModule,
}) => {
  const grouped: Record<ModuleCategory, ModuleData[]> = {
    cardio: MODULES.filter((m) => m.category === 'cardio'),
    respiratorio: MODULES.filter((m) => m.category === 'respiratorio'),
    patologia: MODULES.filter((m) => m.category === 'patologia'),
  };

  return (
    <aside className="w-64 lg:w-72 shrink-0 border-r border-[#1f2c3d] bg-[#0f1722] flex flex-col h-full overflow-hidden">
      <div className="px-4 py-3 border-b border-[#1f2c3d] flex items-center justify-between">
        <h2 className="text-xs font-semibold text-slate-200 tracking-wide">
          Temario Académico ({MODULES.length})
        </h2>
        <span className="font-mono text-[11px] tabular-nums text-slate-400">
          {visitedModuleIds.length}/{MODULES.length} vistos
        </span>
      </div>

      <nav className="flex-1 overflow-y-auto atlas-scroll p-3 space-y-5">
        {CATEGORIES.map((cat) => (
          <div key={cat.key}>
            <div className="flex items-center justify-between gap-2 px-2 pb-2 text-xs font-semibold text-slate-300">
              <div className="flex items-center gap-2 min-w-0">
                {cat.icon}
                <span className="truncate">{cat.title}</span>
              </div>
              <span className="font-mono text-[10px] tabular-nums text-slate-500 shrink-0">
                {grouped[cat.key].length}
              </span>
            </div>

            <div className="space-y-1">
              {grouped[cat.key].map((mod) => {
                const isActive = mod.id === activeModuleId;
                const isVisited = visitedModuleIds.includes(mod.id);

                return (
                  <button
                    key={mod.id}
                    data-module-id={mod.id}
                    type="button"
                    onClick={() => onSelectModule(mod.id)}
                    className={`w-full text-left px-2.5 py-2 rounded-md transition-colors flex items-start gap-2.5 cursor-pointer ${
                      isActive
                        ? 'bg-[#1a293c] text-white border border-sky-500/45'
                        : 'text-slate-300 hover:bg-[#152030] border border-transparent'
                    }`}
                  >
                    <span
                      className={`font-mono text-[11px] tabular-nums mt-0.5 shrink-0 ${
                        isActive ? 'text-sky-400 font-semibold' : 'text-slate-500'
                      }`}
                    >
                      {mod.numberLabel}.
                    </span>

                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-medium leading-snug truncate">
                        {mod.title}
                      </div>
                      <div className="text-[11px] text-slate-400 truncate mt-0.5">
                        {mod.subtitle}
                      </div>
                    </div>

                    {isVisited && (
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400/80 shrink-0 mt-0.5" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </nav>
    </aside>
  );
};
