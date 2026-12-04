import React, { useMemo, useState } from 'react';

// ============================================================================
// TEMA 4: CONDUCCIÓN CARDÍACA (EXCLUSIVAMENTE ANATOMÍA Y SECUENCIA ELÉCTRICA)
// ============================================================================

interface ConductionSequenceProps {
  cyclePhase: number;
  bpm: number;
  onFocusStructure: (structureId: string) => void;
}

interface ConductionStep {
  id: string;
  order: string;
  name: string;
  rate: string;
  velocity: string;
  delay: string;
  structureId: string;
  phaseStart: number;
  phaseEnd: number;
  detail: string;
}

const CONDUCTION_STEPS: ConductionStep[] = [
  {
    id: 'sa',
    order: '1',
    name: 'Nodo Sinoauricular (SA)',
    rate: '60–100 lpm',
    velocity: 'Marcapasos primario',
    delay: '0.00 s',
    structureId: 'nodo_sa',
    phaseStart: 0.0,
    phaseEnd: 0.12,
    detail:
      'Ubicado en la unión de la VCS con la aurícula derecha (surco terminal). Posee la frecuencia de descarga más rápida y domina sobre los marcapasos subsidiarios.',
  },
  {
    id: 'internodales',
    order: '2',
    name: 'Vías Internodales y Haz de Bachmann',
    rate: 'Conducción auricular',
    velocity: '~1.0 m/s',
    delay: '0.03–0.05 s',
    structureId: 'vias_internodales',
    phaseStart: 0.12,
    phaseEnd: 0.24,
    detail:
      'Tres tractos internodales (anterior, medio de Wenckebach y posterior de Thorel) llevan el estímulo por la AD hacia el nodo AV; el haz de Bachmann cruza hacia la AI para sincronizar ambas aurículas.',
  },
  {
    id: 'av',
    order: '3',
    name: 'Nodo Auriculoventricular (AV)',
    rate: '40–60 lpm',
    velocity: '0.05 m/s (lenta)',
    delay: 'Retraso ~0.10 s',
    structureId: 'nodo_av',
    phaseStart: 0.24,
    phaseEnd: 0.36,
    detail:
      'Situado en la base del tabique interauricular (triángulo de Koch). Retrasa la conducción ~0.10 s para permitir que las aurículas vacíen su sangre en los ventrículos y actúa como filtro protector.',
  },
  {
    id: 'his',
    order: '4',
    name: 'Haz de His y Ramas Derecha / Izquierda',
    rate: '25–40 lpm',
    velocity: '1.5–2.0 m/s',
    delay: '0.16 s',
    structureId: 'haz_his_purkinje',
    phaseStart: 0.36,
    phaseEnd: 0.48,
    detail:
      'Única conexión eléctrica que atraviesa el esqueleto fibroso del corazón. Se divide en rama derecha (hacia la banda moderadora) e izquierda (fascículos anterior y posterior) a ambos lados del tabique IV.',
  },
  {
    id: 'purkinje',
    order: '5',
    name: 'Red Subendocárdica de Purkinje',
    rate: '20–40 lpm',
    velocity: '2.0–4.0 m/s (máxima)',
    delay: '0.19–0.22 s',
    structureId: 'fibras_purkinje',
    phaseStart: 0.48,
    phaseEnd: 0.65,
    detail:
      'Fibras gruesas de conducción ultrarrápida distribuidas desde el ápex hacia la base ventricular, garantizando una eyección ascendente coordinada hacia los tractos de salida.',
  },
];

export const ConductionSequenceWidget: React.FC<ConductionSequenceProps> = ({
  cyclePhase,
  bpm,
  onFocusStructure,
}) => {
  const [selectedStepId, setSelectedStepId] = useState<string>('sa');
  const selectedStep =
    CONDUCTION_STEPS.find((s) => s.id === selectedStepId) ?? CONDUCTION_STEPS[0];

  return (
    <div className="space-y-3.5">
      <div className="rounded-lg border border-[#243244] bg-[#0d1520] p-3 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h4 className="text-xs font-semibold text-slate-100">
              Secuencia Anatómica de Conducción ({bpm} lpm)
            </h4>
            <p className="text-[11px] text-slate-400">
              Selecciona cada estación para ubicarla sobre el modelo cardíaco
            </p>
          </div>
          <span className="font-mono text-xs tabular-nums text-amber-300">
            Jerarquía eléctrica
          </span>
        </div>

        <div className="space-y-1.5">
          {CONDUCTION_STEPS.map((step) => {
            const isSelected = step.id === selectedStepId;
            const isLiveWave =
              cyclePhase >= step.phaseStart && cyclePhase < step.phaseEnd;

            return (
              <button
                key={step.id}
                type="button"
                onClick={() => {
                  setSelectedStepId(step.id);
                  onFocusStructure(step.structureId);
                }}
                className={`w-full text-left rounded-md border px-2.5 py-2 transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-amber-500/15 border-amber-500/60 text-white'
                    : isLiveWave
                    ? 'bg-[#152436] border-sky-500/45 text-slate-100'
                    : 'bg-[#111a27] border-[#1f2c3d] text-slate-300 hover:border-slate-500'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <span
                      className={`w-5 h-5 rounded flex items-center justify-center font-mono text-[11px] font-semibold shrink-0 ${
                        isSelected || isLiveWave
                          ? 'bg-amber-500/25 text-amber-300 border border-amber-500/40'
                          : 'bg-[#1a2636] text-slate-400'
                      }`}
                    >
                      {step.order}
                    </span>
                    <span className="text-xs font-medium truncate">{step.name}</span>
                  </div>
                  <span className="font-mono text-[11px] tabular-nums text-sky-300 shrink-0">
                    {step.rate}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Step Detail */}
        <div className="rounded-md border border-[#1f2c3d] bg-[#0a1019] p-3 space-y-2 text-xs">
          <div className="flex items-center justify-between gap-2">
            <span className="font-semibold text-amber-300">{selectedStep.name}</span>
            <span className="font-mono text-[11px] tabular-nums text-teal-300">
              {selectedStep.velocity}
            </span>
          </div>
          <p className="text-slate-300 leading-relaxed">{selectedStep.detail}</p>
          <div className="grid grid-cols-2 gap-2 pt-1 text-[11px] font-mono tabular-nums">
            <div className="rounded bg-[#111a26] border border-[#1d2a3a] px-2 py-1">
              <span className="text-slate-400">Automatismo: </span>
              <span className="text-slate-100">{selectedStep.rate}</span>
            </div>
            <div className="rounded bg-[#111a26] border border-[#1d2a3a] px-2 py-1">
              <span className="text-slate-400">Tiempo: </span>
              <span className="text-slate-100">{selectedStep.delay}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// TEMA 16: POTENCIAL DE ACCIÓN CARDÍACO (RESPUESTA RÁPIDA VS LENTA + REFRACTARIOS)
// ============================================================================

type ApResponseType = 'rapida' | 'lenta';

interface ApPhaseInfo {
  phase: string;
  title: string;
  voltageRange: string;
  duration: string;
  channelsOpen: string;
  channelsClosed: string;
  explanation: string;
  xPos: number;
  yPos: number;
  color: string;
}

const FAST_PHASES: Record<string, ApPhaseInfo> = {
  '0': {
    phase: 'Fase 0',
    title: 'Despolarización rápida ascendente',
    voltageRange: '-90 mV → +20 mV',
    duration: '1–2 ms',
    channelsOpen: 'Canales rápidos de Na⁺ activados por voltaje (corriente INa masiva hacia el interior).',
    channelsClosed: 'Se cierran canales rectificadores de K⁺ (IK1) al despolarizarse la membrana.',
    explanation:
      'Cuando un estímulo alcanza el potencial umbral (~ -70 mV), la entrada explosiva de Na⁺ invierte la polaridad celular en milisegundos.',
    xPos: 86,
    yPos: 74,
    color: '#fb7185',
  },
  '1': {
    phase: 'Fase 1',
    title: 'Repolarización temprana (muesca)',
    voltageRange: '+20 mV → +5 mV',
    duration: '5–10 ms',
    channelsOpen: 'Canales transitorios de K⁺ (corriente Ito de salida).',
    channelsClosed: 'Inactivación rápida de las compuertas h de los canales de Na⁺ (INa cesa).',
    explanation:
      'La salida breve de K⁺ junto con la inactivación de INa genera la pequeña muesca descendente ("notch") antes de la meseta.',
    xPos: 102,
    yPos: 32,
    color: '#cbd5e1',
  },
  '2': {
    phase: 'Fase 2',
    title: 'Meseta (Plateau)',
    voltageRange: '+5 mV → -10 mV',
    duration: '150–200 ms',
    channelsOpen: 'Canales lentos de Ca²⁺ tipo L (ICa-L entrada) equilibrados con canales de K⁺ rectificadores retardados (IKr, IKs salida).',
    channelsClosed: 'Canales rápidos de Na⁺ permanecen inactivos; IK1 cerrado.',
    explanation:
      'La entrada de Ca²⁺ desencadena la liberación de calcio del retículo sarcoplásmico para la contracción y prolonga el potencial ~250 ms, impidiendo la tetania miocárdica.',
    xPos: 162,
    yPos: 45,
    color: '#34d399',
  },
  '3': {
    phase: 'Fase 3',
    title: 'Repolarización rápida final',
    voltageRange: '-10 mV → -90 mV',
    duration: '50–80 ms',
    channelsOpen: 'Salida masiva de K⁺ (IKr, IKs y reactivación de IK1).',
    channelsClosed: 'Cierre progresivo e inactivación de canales de Ca²⁺ tipo L (ICa-L).',
    explanation:
      'Al cerrarse la entrada de calcio y predominar la salida de potasio, la membrana retorna al potencial de reposo negativo.',
    xPos: 248,
    yPos: 86,
    color: '#a78bfa',
  },
  '4': {
    phase: 'Fase 4',
    title: 'Potencial de reposo estable',
    voltageRange: '-90 mV constante',
    duration: 'Diástole eléctrica',
    channelsOpen: 'Canales de K⁺ rectificadores de entrada (IK1) mantienen la permeabilidad alta al K⁺.',
    channelsClosed: 'Canales rápidos de Na⁺ (en reposo, listos para abrir) y Ca²⁺ tipo L cerrados. Bomba Na⁺/K⁺ ATPasa y NCX restauran gradientes.',
    explanation:
      'Sin automatismo espontáneo en miocitos contráctiles normales; esperan la llegada del impulso conducido por la red de Purkinje.',
    xPos: 306,
    yPos: 120,
    color: '#38bdf8',
  },
};

const SLOW_PHASES: Record<string, ApPhaseInfo> = {
  '4': {
    phase: 'Fase 4',
    title: 'Despolarización diastólica espontánea (Prepotencial)',
    voltageRange: '-60 mV → -40 mV (umbral)',
    duration: 'Determina la FC',
    channelsOpen: 'Corriente marcapasos "Funny" (If, entrada lenta de Na⁺ activada por hiperpolarización), seguida de canales Ca²⁺ tipo T (ICa-T).',
    channelsClosed: 'Cierre progresivo de los canales de K⁺ (IK) de la repolarización previa.',
    explanation:
      'La pendiente de esta fase define la frecuencia cardíaca: el simpático (β1, ↑AMPc) acelera If y sube la FC; el vago (M2, ↑K⁺ / ↓AMPc) la aplana y frena el ritmo.',
    xPos: 76,
    yPos: 100,
    color: '#fbbf24',
  },
  '0': {
    phase: 'Fase 0',
    title: 'Despolarización lenta (Ca²⁺-dependiente)',
    voltageRange: '-40 mV → +10 mV',
    duration: '40–60 ms',
    channelsOpen: 'Canales lentos de Ca²⁺ tipo L (ICa-L).',
    channelsClosed: 'No hay canales rápidos de Na⁺ funcionales (inactivados por el potencial menos negativo).',
    explanation:
      'Al alcanzar -40 mV se abren los canales Ca²⁺ tipo L generando un ascenso lento (clave para el retraso fisiológico en el nodo AV y sensibilidad a bloqueadores de calcio como verapamilo/diltiazem).',
    xPos: 120,
    yPos: 54,
    color: '#fb7185',
  },
  '3': {
    phase: 'Fase 3',
    title: 'Repolarización',
    voltageRange: '+10 mV → -60 mV',
    duration: '100–120 ms',
    channelsOpen: 'Canales de salida de K⁺ (IK).',
    channelsClosed: 'Inactivación de los canales de Ca²⁺ tipo L.',
    explanation:
      'Nota didáctica: las células marcapasos carecen de Fase 1 y Fase 2 (meseta); al alcanzar -60 mV vuelve a activarse If iniciando un nuevo latido.',
    xPos: 162,
    yPos: 70,
    color: '#a78bfa',
  },
};

export const ActionPotentialWidget: React.FC = () => {
  const [apType, setApType] = useState<ApResponseType>('rapida');
  const [selectedPhase, setSelectedPhase] = useState<string>('2');
  const [showRefractory, setShowRefractory] = useState<boolean>(true);

  const phasesMap = apType === 'rapida' ? FAST_PHASES : SLOW_PHASES;
  const activePhaseKey = phasesMap[selectedPhase]
    ? selectedPhase
    : apType === 'rapida'
    ? '2'
    : '4';
  const activePhase = phasesMap[activePhaseKey];

  const handleSwitchType = (next: ApResponseType) => {
    setApType(next);
    setSelectedPhase(next === 'rapida' ? '2' : '4');
  };

  return (
    <div className="space-y-3.5">
      <div className="rounded-lg border border-[#243244] bg-[#0d1520] p-3 space-y-3">
        {/* Header + Toggle Respuesta Rápida vs Lenta */}
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h4 className="text-xs font-semibold text-slate-100">
                Curva Voltaje (mV) vs Tiempo (ms)
              </h4>
              <p className="text-[11px] text-slate-400">
                Haz clic en cualquier fase sobre la curva o en los botones
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowRefractory((v) => !v)}
              className={`px-2 py-1 rounded text-[11px] font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                showRefractory
                  ? 'border-rose-500/50 bg-rose-500/15 text-rose-200'
                  : 'border-[#243244] bg-[#141f2d] text-slate-400'
              }`}
            >
              {showRefractory ? 'Ocultar Refractarios' : 'Ver Refractarios'}
            </button>
          </div>

          <div className="grid grid-cols-2 rounded bg-[#16202e] p-0.5 border border-[#243244]">
            <button
              type="button"
              onClick={() => handleSwitchType('rapida')}
              className={`min-h-[40px] py-1.5 px-2 text-[11px] sm:text-xs rounded transition-colors truncate cursor-pointer ${
                apType === 'rapida'
                  ? 'bg-sky-600/80 text-white font-medium'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Respuesta Rápida
            </button>
            <button
              type="button"
              onClick={() => handleSwitchType('lenta')}
              className={`min-h-[40px] py-1.5 px-2 text-[11px] sm:text-xs rounded transition-colors truncate cursor-pointer ${
                apType === 'lenta'
                  ? 'bg-amber-600/80 text-white font-medium'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Marcapasos (Lenta)
            </button>
          </div>
        </div>

        {/* Interactive SVG Graph (mV vs ms) */}
        {apType === 'rapida' ? (
          <svg
            viewBox="0 0 360 175"
            className="w-full h-48 sm:h-44 rounded bg-[#080d14] border border-[#1c2838]"
          >
            {/* Axes */}
            <line x1="40" y1="16" x2="40" y2="140" stroke="#475569" strokeWidth="1" />
            <line x1="40" y1="140" x2="348" y2="140" stroke="#475569" strokeWidth="1" />

            {/* Voltage Reference Lines */}
            <line x1="40" y1="28" x2="346" y2="28" stroke="rgba(148,163,184,0.14)" strokeDasharray="3 3" />
            <line x1="40" y1="50" x2="346" y2="50" stroke="rgba(148,163,184,0.22)" strokeDasharray="4 2" />
            <line x1="40" y1="126" x2="346" y2="126" stroke="rgba(148,163,184,0.14)" strokeDasharray="3 3" />

            <text x="6" y="31" fill="#94a3b8" fontSize="9" fontFamily="monospace">+20 mV</text>
            <text x="16" y="53" fill="#94a3b8" fontSize="9" fontFamily="monospace">0 mV</text>
            <text x="6" y="129" fill="#94a3b8" fontSize="9" fontFamily="monospace">-90 mV</text>

            {/* Time ticks (ms) */}
            <text x="80" y="153" fill="#64748b" fontSize="8.5" fontFamily="monospace">0</text>
            <text x="152" y="153" fill="#64748b" fontSize="8.5" fontFamily="monospace">100</text>
            <text x="224" y="153" fill="#64748b" fontSize="8.5" fontFamily="monospace">200</text>
            <text x="296" y="153" fill="#64748b" fontSize="8.5" fontFamily="monospace">300 ms</text>

            {/* Refractory Periods Overlay */}
            {showRefractory && (
              <>
                <rect
                  x="84"
                  y="16"
                  width="150"
                  height="124"
                  fill="rgba(244, 63, 94, 0.11)"
                />
                <rect
                  x="234"
                  y="16"
                  width="42"
                  height="124"
                  fill="rgba(245, 158, 11, 0.11)"
                />
                <line x1="84" y1="162" x2="234" y2="162" stroke="#fb7185" strokeWidth="2" />
                <text x="115" y="171" fill="#fda4af" fontSize="8.5" fontWeight="600">
                  PRA (Absoluto ~200 ms)
                </text>
                <line x1="234" y1="162" x2="276" y2="162" stroke="#fbbf24" strokeWidth="2" />
                <text x="236" y="171" fill="#fcd34d" fontSize="8.5" fontWeight="600">
                  PRR
                </text>
              </>
            )}

            {/* Fast Response Curve: 4 -> 0 -> 1 -> 2 -> 3 -> 4 */}
            <path
              d="M 42 126 L 84 126 L 90 26 L 103 44 C 142 45, 195 48, 224 55 C 242 66, 258 106, 276 126 L 344 126"
              fill="none"
              stroke="#38bdf8"
              strokeWidth="2.6"
              strokeLinecap="round"
            />

            {/* Clickable Phase Nodes */}
            {Object.entries(FAST_PHASES).map(([key, info]) => {
              const isSelected = key === activePhaseKey;
              return (
                <g
                  key={key}
                  className="cursor-pointer"
                  onClick={() => setSelectedPhase(key)}
                >
                  <circle
                    cx={info.xPos}
                    cy={info.yPos}
                    r={isSelected ? 10 : 8}
                    fill={isSelected ? info.color : '#111a26'}
                    fillOpacity={isSelected ? 0.3 : 0.9}
                    stroke={info.color}
                    strokeWidth={isSelected ? 2 : 1.3}
                  />
                  <text
                    x={info.xPos}
                    y={info.yPos + 3.2}
                    textAnchor="middle"
                    fill="#f8fafc"
                    fontSize="9"
                    fontWeight="700"
                    fontFamily="monospace"
                  >
                    {key}
                  </text>
                </g>
              );
            })}
          </svg>
        ) : (
          <svg
            viewBox="0 0 360 175"
            className="w-full h-48 sm:h-44 rounded bg-[#080d14] border border-[#1c2838]"
          >
            {/* Axes */}
            <line x1="40" y1="16" x2="40" y2="140" stroke="#475569" strokeWidth="1" />
            <line x1="40" y1="140" x2="348" y2="140" stroke="#475569" strokeWidth="1" />

            {/* Voltage Reference Lines */}
            <line x1="40" y1="36" x2="346" y2="36" stroke="rgba(148,163,184,0.14)" strokeDasharray="3 3" />
            <line x1="40" y1="84" x2="346" y2="84" stroke="rgba(251,191,36,0.28)" strokeDasharray="4 2" />
            <line x1="40" y1="120" x2="346" y2="120" stroke="rgba(148,163,184,0.14)" strokeDasharray="3 3" />

            <text x="6" y="39" fill="#94a3b8" fontSize="9" fontFamily="monospace">+10 mV</text>
            <text x="6" y="87" fill="#fbbf24" fontSize="9" fontFamily="monospace">-40 mV</text>
            <text x="6" y="123" fill="#94a3b8" fontSize="9" fontFamily="monospace">-60 mV</text>

            <text x="135" y="156" fill="#64748b" fontSize="8.5" fontFamily="monospace">
              Tiempo (ms) · Automatismo rítmico
            </text>

            {showRefractory && (
              <>
                <rect x="104" y="16" width="84" height="124" fill="rgba(244, 63, 94, 0.1)" />
                <text x="110" y="170" fill="#fda4af" fontSize="8.5" fontWeight="600">
                  Refractariedad nodal posrepolarización
                </text>
              </>
            )}

            {/* Slow Response Cycles: 4 -> 0 -> 3 -> 4 -> 0 -> 3 */}
            <path
              d="M 42 120 Q 76 100 104 84 C 118 52, 128 36, 138 36 C 152 36, 172 95, 190 120 Q 224 100 252 84 C 266 52, 276 36, 286 36 C 300 36, 320 95, 338 120"
              fill="none"
              stroke="#f59e0b"
              strokeWidth="2.6"
              strokeLinecap="round"
            />

            {Object.entries(SLOW_PHASES).map(([key, info]) => {
              const isSelected = key === activePhaseKey;
              return (
                <g
                  key={key}
                  className="cursor-pointer"
                  onClick={() => setSelectedPhase(key)}
                >
                  <circle
                    cx={info.xPos}
                    cy={info.yPos}
                    r={isSelected ? 10 : 8}
                    fill={isSelected ? info.color : '#111a26'}
                    fillOpacity={isSelected ? 0.3 : 0.9}
                    stroke={info.color}
                    strokeWidth={isSelected ? 2 : 1.3}
                  />
                  <text
                    x={info.xPos}
                    y={info.yPos + 3.2}
                    textAnchor="middle"
                    fill="#f8fafc"
                    fontSize="9"
                    fontWeight="700"
                    fontFamily="monospace"
                  >
                    {key}
                  </text>
                </g>
              );
            })}
          </svg>
        )}

        {/* Phase Selector Buttons */}
        <div className="flex flex-wrap gap-1.5">
          {Object.entries(phasesMap).map(([key, info]) => (
            <button
              key={key}
              type="button"
              onClick={() => setSelectedPhase(key)}
              className={`min-h-[38px] px-3 py-1.5 rounded text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activePhaseKey === key
                  ? 'bg-sky-500/20 border-sky-400 text-sky-100'
                  : 'bg-[#141f2d] border-[#243244] text-slate-300 hover:border-slate-500'
              }`}
            >
              {info.phase}
            </button>
          ))}
        </div>

        {/* Selected Phase Ion Channel Breakdown */}
        <div className="rounded-md border border-[#1f2c3d] bg-[#0a1019] p-3 space-y-2 text-xs">
          <div className="flex items-center justify-between gap-2">
            <span className="font-semibold text-sky-300">
              {activePhase.phase}: {activePhase.title}
            </span>
            <span className="font-mono text-[11px] tabular-nums text-emerald-300 shrink-0">
              {activePhase.voltageRange}
            </span>
          </div>

          <p className="text-slate-300 leading-relaxed">{activePhase.explanation}</p>

          <div className="space-y-1.5 pt-1 text-[11.5px] leading-relaxed">
            <div className="rounded bg-[#101a26] border border-emerald-500/25 px-2.5 py-1.5">
              <span className="font-semibold text-emerald-300">Canales abiertos: </span>
              <span className="text-slate-200">{activePhase.channelsOpen}</span>
            </div>
            <div className="rounded bg-[#101a26] border border-rose-500/25 px-2.5 py-1.5">
              <span className="font-semibold text-rose-300">Canales cerrados / inactivos: </span>
              <span className="text-slate-200">{activePhase.channelsClosed}</span>
            </div>
          </div>
        </div>

        {/* Refractory Periods & Tetany Prevention Callout */}
        <div className="rounded-md border border-rose-500/30 bg-[#181219] p-2.5 text-[11.5px] leading-relaxed space-y-1">
          <div className="font-semibold text-rose-300">
            Períodos Refractarios y Prevención de Tetania
          </div>
          <p className="text-slate-300">
            <span className="font-semibold text-rose-200">PRA (Absoluto):</span> ningún estímulo dispara otro potencial porque los canales de Na⁺ siguen inactivos hasta ~ -50 mV.{' '}
            <span className="font-semibold text-amber-200">PRR (Relativo):</span> solo un estímulo supraumbral logra excitar algunos canales recuperados. Como el PRA dura casi tanto como la sístole mecánica gracias a la Fase 2, el corazón <span className="font-semibold text-slate-100">no puede tetanizarse</span> y siempre dispone de diástole para llenarse.
          </p>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// TEMA 17: ELECTROCARDIOGRAMA (ECG) — CALIBRACIÓN, DERIVACIONES, ONDAS Y 4 PASOS
// ============================================================================

interface EcgReaderProps {
  cyclePhase: number;
  bpm: number;
  onFocusStructure: (structureId: string) => void;
}

type EcgWaveKey = 'P' | 'PR' | 'QRS' | 'J' | 'ST' | 'T' | 'QT';

const ECG_WAVE_DETAILS: Record<
  EcgWaveKey,
  {
    label: string;
    range: string;
    structureId: string;
    start: number;
    end: number;
    markerX?: number;
    meaning: string;
  }
> = {
  P: {
    label: 'Onda P',
    range: '80–100 ms · < 2.5 mm',
    structureId: 'nodo_sa',
    start: 0.14,
    end: 0.24,
    meaning:
      'Despolarización auricular (derecha primero, izquierda después). Normalmente positiva en DI, DII y aVF; negativa en aVR.',
  },
  PR: {
    label: 'Intervalo PR',
    range: '0.12–0.20 s (3–5 mm)',
    structureId: 'nodo_av',
    start: 0.14,
    end: 0.32,
    meaning:
      'Desde el inicio de la onda P hasta el inicio del QRS. Mide la conducción auricular más el retraso fisiológico en el nodo AV.',
  },
  QRS: {
    label: 'Complejo QRS',
    range: '< 0.12 s (60–100 ms)',
    structureId: 'haz_his_purkinje',
    start: 0.32,
    end: 0.43,
    meaning:
      'Despolarización ventricular rápida vía haz de His y Purkinje (oculta la repolarización auricular). Un QRS ≥ 0.12 s indica bloqueo de rama o ritmo ventricular.',
  },
  J: {
    label: 'Punto J',
    range: 'Unión QRS – ST',
    structureId: 'ventriculo_izquierdo',
    start: 0.415,
    end: 0.445,
    markerX: 0.43,
    meaning:
      'Punto exacto donde termina la onda S del QRS y comienza el segmento ST. Sirve de referencia respecto a la línea isoeléctrica para diagnosticar elevación o descenso del ST.',
  },
  ST: {
    label: 'Segmento ST',
    range: 'Isoeléctrico (Fase 2)',
    structureId: 'ventriculo_izquierdo',
    start: 0.43,
    end: 0.56,
    meaning:
      'Corresponde a la meseta ventricular (todos los miocitos despolarizados al mismo voltaje). Su supradesnivel > 1–2 mm sugiere lesión transmural aguda (IAMCEST).',
  },
  T: {
    label: 'Onda T',
    range: '120–160 ms · Asimétrica',
    structureId: 'fibras_purkinje',
    start: 0.56,
    end: 0.74,
    meaning:
      'Repolarización ventricular (de epicardio a endocardio). Su inversión simétrica o picudez orienta a isquemia subepicárdica o hiperpotasemia.',
  },
  QT: {
    label: 'Intervalo QT',
    range: 'QTc 350–440 ms',
    structureId: 'fibras_purkinje',
    start: 0.32,
    end: 0.74,
    meaning:
      'Duración eléctrica total de la sístole ventricular (QRS + ST + T). Se corrige por frecuencia con la fórmula de Bazett (QTc = QT / √RR).',
  },
};

interface EcgLeadGroup {
  id: string;
  leads: string[];
  plane: 'Plano Frontal (Miembros)' | 'Plano Horizontal (Precordiales)';
  wall: string;
  artery: string;
  explanation: string;
}

const ECG_LEAD_GROUPS: EcgLeadGroup[] = [
  {
    id: 'inferior',
    leads: ['DII', 'DIII', 'aVF'],
    plane: 'Plano Frontal (Miembros)',
    wall: 'Cara Inferior (diafragmática) del VI',
    artery: 'Coronaria derecha (85 %) o circunfleja',
    explanation:
      'Miran el corazón desde abajo (+60° a +120°). DII sigue el eje anatómico normal y muestra la onda P más nítida para analizar el ritmo.',
  },
  {
    id: 'lateral_alto',
    leads: ['DI', 'aVL'],
    plane: 'Plano Frontal (Miembros)',
    wall: 'Cara Lateral Alta del VI',
    artery: 'Arteria circunfleja / diagonal',
    explanation:
      'Observan la pared lateral superior desde el hombro izquierdo (0° y -30°). DI junto con aVF define rápidamente el eje eléctrico.',
  },
  {
    id: 'avr',
    leads: ['aVR'],
    plane: 'Plano Frontal (Miembros)',
    wall: 'Cavidad ventricular derecha y base (-150°)',
    artery: 'Tronco coronario izquierdo (elevación en suboclusión)',
    explanation:
      'Apunta al hombro derecho: todas las ondas normales (P, QRS, T) se ven invertidas (negativas). Útil para detectar malposición de electrodos.',
  },
  {
    id: 'septal',
    leads: ['V1', 'V2'],
    plane: 'Plano Horizontal (Precordiales)',
    wall: 'Septo interventricular y VD (4.º EIC)',
    artery: 'Ramas septales de la descendente anterior',
    explanation:
      'Colocadas en 4.º espacio intercostal derecho e izquierdo. Normalmente muestran onda r pequeña y S profunda (rS) que progresa hacia V5–V6.',
  },
  {
    id: 'anterior',
    leads: ['V3', 'V4'],
    plane: 'Plano Horizontal (Precordiales)',
    wall: 'Cara Anterior y ápex del VI',
    artery: 'Arteria descendente anterior (DA)',
    explanation:
      'Zona de transición isoeléctrica (R ≈ S). Cambios del ST en V1–V4 traducen infarto anteroseptal extenso.',
  },
  {
    id: 'lateral_bajo',
    leads: ['V5', 'V6'],
    plane: 'Plano Horizontal (Precordiales)',
    wall: 'Cara Lateral Baja del VI',
    artery: 'Circunfleja o rama marginal obtusa',
    explanation:
      'Ubicadas en 5.º espacio intercostal líneas axilar anterior y media. Registran ondas R altas por el vector dominante del ventrículo izquierdo.',
  },
];

export const EcgReaderWidget: React.FC<EcgReaderProps> = ({
  cyclePhase,
  bpm,
  onFocusStructure,
}) => {
  const [selectedWave, setSelectedWave] = useState<EcgWaveKey>('P');
  const [selectedLeadGroupId, setSelectedLeadGroupId] = useState<string>('inferior');
  const [rrBigBoxes, setRrBigBoxes] = useState<number>(4);
  const [diPositive, setDiPositive] = useState<boolean>(true);
  const [avfPositive, setAvfPositive] = useState<boolean>(true);

  const wave = ECG_WAVE_DETAILS[selectedWave];
  const leadGroup =
    ECG_LEAD_GROUPS.find((g) => g.id === selectedLeadGroupId) ?? ECG_LEAD_GROUPS[0];

  const ecgPath = useMemo(() => {
    const pts: string[] = [];
    const w = 360;
    const baseY = 76;
    for (let i = 0; i <= 200; i++) {
      const t = i / 200;
      if (t < 0.09) {
        // Standard 1 mV x 0.20 s calibration square pulse on left!
        const y = t >= 0.025 && t <= 0.07 ? baseY - 36 : baseY;
        pts.push(`${i === 0 ? 'M' : 'L'}${(t * w).toFixed(1)},${y.toFixed(1)}`);
        continue;
      }
      let v = 0;
      v += 11 * Math.exp(-Math.pow((t - 0.19) / 0.022, 2)); // P
      v -= 7 * Math.exp(-Math.pow((t - 0.335) / 0.007, 2)); // Q
      v += 52 * Math.exp(-Math.pow((t - 0.37) / 0.011, 2)); // R
      v -= 13 * Math.exp(-Math.pow((t - 0.408) / 0.01, 2)); // S -> returns at ~0.43 (Punto J)
      v += 18 * Math.exp(-Math.pow((t - 0.64) / 0.045, 2)); // T

      const x = (t * w).toFixed(1);
      const y = (baseY - v).toFixed(1);
      pts.push(`${i === 0 ? 'M' : 'L'}${x},${y}`);
    }
    return pts.join(' ');
  }, []);

  const cursorX = 36 + cyclePhase * 324;
  const calculatedHr = Math.round(300 / rrBigBoxes);

  const axisResult = useMemo(() => {
    if (diPositive && avfPositive) {
      return {
        label: 'Eje Normal (-30° a +90°)',
        tone: 'text-emerald-300',
        note: 'Vector eléctrico dirigido hacia abajo y a la izquierda (predominio fisiológico del VI).',
      };
    }
    if (diPositive && !avfPositive) {
      return {
        label: 'Desviación a la Izquierda (< -30°)',
        tone: 'text-amber-300',
        note: 'Compatible con hipertrofia del VI o hemibloqueo anterior izquierdo (si DII es negativo).',
      };
    }
    if (!diPositive && avfPositive) {
      return {
        label: 'Desviación a la Derecha (> +90°)',
        tone: 'text-amber-300',
        note: 'Sugiere sobrecarga/hipertrofia del VD, EPOC o hemibloqueo posterior izquierdo.',
      };
    }
    return {
      label: 'Eje Indeterminado / Extremo (-90° a ±180°)',
      tone: 'text-rose-300',
      note: 'Descartar inversión de electrodos de brazos o taquicardia ventricular.',
    };
  }, [diPositive, avfPositive]);

  return (
    <div className="space-y-4">
      {/* 1. Calibrated Interactive ECG Trace */}
      <div className="rounded-lg border border-[#243244] bg-[#0d1520] p-3 space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h4 className="text-xs font-semibold text-slate-100">
              Trazado Calibrado ({bpm} lpm · 25 mm/s · 10 mm/mV)
            </h4>
            <p className="text-[11px] text-slate-400">
              Pulsa onda, intervalo o Punto J para iluminarlo
            </p>
          </div>
          <span className="font-mono text-[11px] tabular-nums text-amber-300 shrink-0">
            1 mm = 0.04 s
          </span>
        </div>

        <svg
          viewBox="0 0 360 112"
          className="w-full h-36 sm:h-32 rounded bg-[#0c0a0d] border border-[#2a1f28]"
        >
          {/* Millimeter fine grid (10px = 1 big box = 0.20s / 0.5mV) */}
          {Array.from({ length: 36 }).map((_, i) => (
            <line
              key={`gx-${i}`}
              x1={i * 10}
              y1={0}
              x2={i * 10}
              y2={112}
              stroke={i % 2 === 0 ? 'rgba(244,63,94,0.18)' : 'rgba(244,63,94,0.07)'}
              strokeWidth="1"
            />
          ))}
          {Array.from({ length: 11 }).map((_, i) => (
            <line
              key={`gy-${i}`}
              x1={0}
              y1={i * 10}
              x2={360}
              y2={i * 10}
              stroke={i % 2 === 0 ? 'rgba(244,63,94,0.18)' : 'rgba(244,63,94,0.07)'}
              strokeWidth="1"
            />
          ))}

          {/* Selected band */}
          <rect
            x={wave.start * 360}
            y={4}
            width={(wave.end - wave.start) * 360}
            height={104}
            fill="rgba(245, 158, 11, 0.16)"
            stroke="rgba(245, 158, 11, 0.55)"
            strokeDasharray="3 2"
          />

          {/* Calibration pulse annotation */}
          <text x="6" y="34" fill="#fca5a5" fontSize="8" fontFamily="monospace">
            1 mV
          </text>

          {/* Trace */}
          <path
            d={ecgPath}
            fill="none"
            stroke="#34d399"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Punto J dot if selected */}
          {selectedWave === 'J' && (
            <circle cx={0.43 * 360} cy={76} r="4.5" fill="#fb7185" stroke="#fff" strokeWidth="1.2" />
          )}

          {/* Live synchronized playhead */}
          <line x1={cursorX} y1={0} x2={cursorX} y2={112} stroke="#f59e0b" strokeWidth="1.2" />
        </svg>

        {/* Calibration Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[11px] font-mono tabular-nums">
          <div className="rounded bg-[#121c29] border border-[#1f2c3d] px-2.5 py-1.5 text-slate-300">
            <span className="text-rose-300">Tiempo (25 mm/s):</span> 1 mm = 0.04 s · 5 mm = 0.20 s
          </div>
          <div className="rounded bg-[#121c29] border border-[#1f2c3d] px-2.5 py-1.5 text-slate-300">
            <span className="text-sky-300">Voltaje (10 mm/mV):</span> 1 mm = 0.1 mV · 10 mm = 1 mV
          </div>
        </div>

        {/* Clickable Waves / Segments / Intervals / Punto J */}
        <div className="flex flex-wrap gap-1.5">
          {(Object.keys(ECG_WAVE_DETAILS) as EcgWaveKey[]).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => {
                setSelectedWave(k);
                onFocusStructure(ECG_WAVE_DETAILS[k].structureId);
              }}
              className={`min-h-[38px] px-2.5 py-1.5 rounded text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedWave === k
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/50'
                  : 'bg-[#16202e] text-slate-300 border border-[#243244] hover:border-slate-500'
              }`}
            >
              {ECG_WAVE_DETAILS[k].label}
            </button>
          ))}
        </div>

        <div className="rounded-md bg-[#0a1019] border border-[#1f2c3d] p-2.5 text-xs space-y-1">
          <div className="flex items-center justify-between gap-2 text-amber-300 font-medium">
            <span>{wave.label}</span>
            <span className="font-mono tabular-nums">{wave.range}</span>
          </div>
          <p className="text-slate-300 leading-relaxed">{wave.meaning}</p>
        </div>
      </div>

      {/* 2. Derivaciones Cardíacas (Frontal vs Precordial) */}
      <div className="rounded-lg border border-[#243244] bg-[#0d1520] p-3 space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <h4 className="text-xs font-semibold text-slate-100">
            12 Derivaciones y Caras del Corazón
          </h4>
          <span className="text-[11px] text-teal-300 font-mono">{leadGroup.plane.split(' ')[1]}</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
          {ECG_LEAD_GROUPS.map((g) => (
            <button
              key={g.id}
              type="button"
              onClick={() => setSelectedLeadGroupId(g.id)}
              className={`min-h-[40px] px-2 py-1.5 rounded text-[11px] font-mono font-medium border transition-colors whitespace-nowrap cursor-pointer ${
                selectedLeadGroupId === g.id
                  ? 'bg-teal-500/20 border-teal-400 text-teal-200'
                  : 'bg-[#141f2d] border-[#243244] text-slate-300 hover:border-slate-500'
              }`}
            >
              {g.leads.join(' · ')}
            </button>
          ))}
        </div>

        <div className="rounded-md bg-[#0a1019] border border-[#1f2c3d] p-2.5 text-xs space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <span className="font-semibold text-teal-300">{leadGroup.wall}</span>
            <span className="text-[11px] text-slate-400">{leadGroup.plane}</span>
          </div>
          <p className="text-slate-300 leading-relaxed">{leadGroup.explanation}</p>
          <div className="text-[11px] text-rose-300">
            Irrigación típica: <span className="text-slate-200">{leadGroup.artery}</span>
          </div>
        </div>
      </div>

      {/* 3. Guía práctica en 4 pasos (Calculadora FC + Regla Eje) */}
      <div className="rounded-lg border border-[#243244] bg-[#0d1520] p-3 space-y-3">
        <h4 className="text-xs font-semibold text-slate-100">
          Guía Práctica de Lectura en 4 Pasos
        </h4>

        {/* Paso 1: Frecuencia (300 / cuadros grandes) */}
        <div className="rounded-md bg-[#0a1019] border border-[#1f2c3d] p-2.5 space-y-2 text-xs">
          <div className="flex items-center justify-between gap-2">
            <span className="font-semibold text-sky-300">
              Paso 1 · Frecuencia (300 / cuadros R–R)
            </span>
            <span className="font-mono text-sm font-bold tabular-nums text-emerald-400 shrink-0">
              {calculatedHr} lpm
            </span>
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5">
            {[1, 2, 3, 4, 5, 6].map((boxes) => (
              <button
                key={boxes}
                type="button"
                onClick={() => setRrBigBoxes(boxes)}
                className={`min-h-[38px] py-1.5 rounded text-[11px] font-mono tabular-nums border cursor-pointer ${
                  rrBigBoxes === boxes
                    ? 'bg-sky-500/25 border-sky-400 text-white font-semibold'
                    : 'bg-[#141f2d] border-[#243244] text-slate-300'
                }`}
              >
                {boxes} ({Math.round(300 / boxes)})
              </button>
            ))}
          </div>
          <p className="text-[11px] text-slate-400">
            Si el ritmo es irregular: cuenta complejos QRS en 6 segundos (30 cuadros grandes) y multiplica por 10.
          </p>
        </div>

        {/* Paso 2: Ritmo */}
        <div className="rounded-md bg-[#0a1019] border border-[#1f2c3d] p-2.5 text-xs space-y-1">
          <div className="font-semibold text-sky-300">Paso 2 · Ritmo Sinusal y Regularidad</div>
          <p className="text-[11.5px] text-slate-300 leading-relaxed">
            Verifica intervalos R–R equidistantes, onda P positiva en DI, DII y aVF (negativa en aVR) precediendo a cada QRS con intervalo PR constante (0.12–0.20 s).
          </p>
        </div>

        {/* Paso 3: Eje eléctrico rápido (DI y aVF) */}
        <div className="rounded-md bg-[#0a1019] border border-[#1f2c3d] p-2.5 space-y-2 text-xs">
          <div className="font-semibold text-sky-300">Paso 3 · Eje Eléctrico (DI y aVF)</div>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setDiPositive((v) => !v)}
              className={`min-h-[40px] py-1.5 px-2 rounded border font-mono text-xs cursor-pointer ${
                diPositive
                  ? 'bg-emerald-500/15 border-emerald-500/50 text-emerald-200'
                  : 'bg-rose-500/15 border-rose-500/50 text-rose-200'
              }`}
            >
              DI: {diPositive ? 'Positivo (+)' : 'Negativo (-)'}
            </button>
            <button
              type="button"
              onClick={() => setAvfPositive((v) => !v)}
              className={`min-h-[40px] py-1.5 px-2 rounded border font-mono text-xs cursor-pointer ${
                avfPositive
                  ? 'bg-emerald-500/15 border-emerald-500/50 text-emerald-200'
                  : 'bg-rose-500/15 border-rose-500/50 text-rose-200'
              }`}
            >
              aVF: {avfPositive ? 'Positivo (+)' : 'Negativo (-)'}
            </button>
          </div>
          <div className={`font-semibold text-xs ${axisResult.tone}`}>{axisResult.label}</div>
          <p className="text-[11px] text-slate-300">{axisResult.note}</p>
        </div>

        {/* Paso 4: Intervalos y ST */}
        <div className="rounded-md bg-[#0a1019] border border-[#1f2c3d] p-2.5 text-xs space-y-1">
          <div className="font-semibold text-sky-300">Paso 4 · Intervalos, QRS y Segmento ST</div>
          <p className="text-[11.5px] text-slate-300 leading-relaxed">
            Comprueba PR (0.12–0.20 s), QRS estrecho (&lt; 0.12 s), Punto J y Segmento ST al nivel de la línea isoeléctrica, onda T concordante y QTc &lt; 440–460 ms.
          </p>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// TEMA 3: CICLO CARDÍACO (INTACTO)
// ============================================================================

interface CardiacCycleProps {
  cyclePhase: number;
  activeCycleLabel: string;
  bpm: number;
  onChangeBpm: (bpm: number) => void;
}

export const CardiacCycleWidget: React.FC<CardiacCycleProps> = ({
  cyclePhase,
  activeCycleLabel,
  bpm,
  onChangeBpm,
}) => {
  const [preloadVtd, setPreloadVtd] = useState(120); // mL
  const [contractility, setContractility] = useState(100); // %
  const [afterloadPam, setAfterloadPam] = useState(93); // mmHg

  const strokeVolume = Math.round(
    Math.max(
      25,
      Math.min(
        115,
        (preloadVtd - 50) * (contractility / 100) * (93 / Math.max(60, afterloadPam))
      )
    )
  );
  const vts = Math.max(25, preloadVtd - strokeVolume);
  const ejectionFraction = Math.round((strokeVolume / preloadVtd) * 100);
  const cardiacOutput = ((bpm * strokeVolume) / 1000).toFixed(1);

  return (
    <div className="space-y-3.5">
      {/* Live Phase Banner */}
      <div className="rounded-lg border border-[#243244] bg-[#0d1520] p-3">
        <div className="flex items-center justify-between text-xs text-slate-400 mb-1.5">
          <span>Fase activa en el visor 3D</span>
          <span className="font-mono tabular-nums text-sky-300">
            {Math.round(cyclePhase * 100)} % del ciclo
          </span>
        </div>
        <div className="text-sm font-semibold text-slate-100">{activeCycleLabel}</div>
        <div className="mt-2.5 h-2 w-full rounded-full bg-[#16202e] overflow-hidden flex">
          <div
            className="h-full bg-sky-500 transition-all duration-75"
            style={{ width: `${cyclePhase * 100}%` }}
          />
        </div>
        <div className="mt-1.5 flex justify-between text-[10px] text-slate-400 font-mono">
          <span>Diástole (Llenado)</span>
          <span className="text-amber-400">S1 (0.24)</span>
          <span className="text-rose-400">Eyección</span>
          <span className="text-amber-400">S2 (0.58)</span>
        </div>
      </div>

      {/* Hemodynamic Simulator (Frank-Starling & Laplace) */}
      <div className="rounded-lg border border-[#243244] bg-[#0d1520] p-3 space-y-3">
        <h4 className="text-xs font-semibold text-slate-100">
          Simulador de Gasto Cardíaco (GC = FC × VS)
        </h4>

        <div className="grid grid-cols-2 gap-2">
          <div className="rounded bg-[#121c2a] p-2 border border-[#1f2d40]">
            <div className="text-[11px] text-slate-400">Gasto Cardíaco</div>
            <div className="text-lg font-semibold font-mono tabular-nums text-emerald-400">
              {cardiacOutput} L/min
            </div>
          </div>
          <div className="rounded bg-[#121c2a] p-2 border border-[#1f2d40]">
            <div className="text-[11px] text-slate-400">Fracción Eyección</div>
            <div className="text-lg font-semibold font-mono tabular-nums text-sky-300">
              {ejectionFraction} %
            </div>
          </div>
          <div className="rounded bg-[#121c2a] p-2 border border-[#1f2d40]">
            <div className="text-[11px] text-slate-400">Vol. Sistólico (VS)</div>
            <div className="text-sm font-semibold font-mono tabular-nums text-slate-100">
              {strokeVolume} mL
            </div>
          </div>
          <div className="rounded bg-[#121c2a] p-2 border border-[#1f2d40]">
            <div className="text-[11px] text-slate-400">VTD / VTS</div>
            <div className="text-sm font-semibold font-mono tabular-nums text-slate-100">
              {preloadVtd} / {vts} mL
            </div>
          </div>
        </div>

        <div className="space-y-2.5 text-xs">
          <label className="block">
            <div className="flex justify-between text-slate-300 mb-1">
              <span>Frecuencia Cardíaca (FC)</span>
              <span className="font-mono tabular-nums text-sky-300">{bpm} lpm</span>
            </div>
            <input
              type="range"
              min={45}
              max={150}
              value={bpm}
              onChange={(e) => onChangeBpm(Number(e.target.value))}
              className="atlas-slider w-full"
            />
          </label>

          <label className="block">
            <div className="flex justify-between text-slate-300 mb-1">
              <span>Precarga / Frank-Starling (VTD)</span>
              <span className="font-mono tabular-nums text-sky-300">{preloadVtd} mL</span>
            </div>
            <input
              type="range"
              min={85}
              max={165}
              value={preloadVtd}
              onChange={(e) => setPreloadVtd(Number(e.target.value))}
              className="atlas-slider w-full"
            />
          </label>

          <label className="block">
            <div className="flex justify-between text-slate-300 mb-1">
              <span>Contractilidad (Inotropismo)</span>
              <span className="font-mono tabular-nums text-sky-300">{contractility} %</span>
            </div>
            <input
              type="range"
              min={50}
              max={145}
              value={contractility}
              onChange={(e) => setContractility(Number(e.target.value))}
              className="atlas-slider w-full"
            />
          </label>

          <label className="block">
            <div className="flex justify-between text-slate-300 mb-1">
              <span>Poscarga (PAM Aórtica)</span>
              <span className="font-mono tabular-nums text-sky-300">{afterloadPam} mmHg</span>
            </div>
            <input
              type="range"
              min={65}
              max={150}
              value={afterloadPam}
              onChange={(e) => setAfterloadPam(Number(e.target.value))}
              className="atlas-slider w-full"
            />
          </label>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// TEMA 10: MECÁNICA RESPIRATORIA Y CURVA HB-O2 (INTACTO)
// ============================================================================

export const RespiratoryMechanicsWidget: React.FC = () => {
  const [ph, setPh] = useState(7.4);
  const [pco2, setPco2] = useState(40);
  const [temp, setTemp] = useState(37);
  const [selectedVol, setSelectedVol] = useState<'VT' | 'VRI' | 'VRE' | 'VR'>('VT');

  // Dynamic Bohr shift calculation of P50 (normal 26.8 mmHg at pH 7.40, PCO2 40, T 37°C)
  const p50 = useMemo(() => {
    const phFactor = Math.pow(10, -0.48 * (ph - 7.4));
    const co2Factor = Math.pow(pco2 / 40, 0.08);
    const tempFactor = Math.pow(10, 0.024 * (temp - 37));
    return Number((26.8 * phFactor * co2Factor * tempFactor).toFixed(1));
  }, [ph, pco2, temp]);

  const satAt40 = useMemo(() => {
    const n = 2.7;
    const po2 = 40;
    const s = (Math.pow(po2, n) / (Math.pow(po2, n) + Math.pow(p50, n))) * 100;
    return Math.round(s);
  }, [p50]);

  const curvePath = useMemo(() => {
    const n = 2.7;
    const pts: string[] = [];
    for (let po2 = 0; po2 <= 105; po2 += 3) {
      const sat = po2 === 0 ? 0 : (Math.pow(po2, n) / (Math.pow(po2, n) + Math.pow(p50, n))) * 100;
      const x = 32 + (po2 / 105) * 310;
      const y = 108 - (sat / 100) * 90;
      pts.push(`${po2 === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`);
    }
    return pts.join(' ');
  }, [p50]);

  const volDetails: Record<'VT' | 'VRI' | 'VRE' | 'VR', { title: string; ml: string; desc: string }> = {
    VT: {
      title: 'Volumen Corriente (VT)',
      ml: '500 mL',
      desc: 'Aire movilizado en cada respiración tranquila. ~350 mL alcanzan los alvéolos y ~150 mL quedan en espacio muerto anatómico.',
    },
    VRI: {
      title: 'Volumen de Reserva Inspiratoria (VRI)',
      ml: '3,000 mL',
      desc: 'Volumen adicional que puede inspirarse forzadamente por encima del volumen corriente normal.',
    },
    VRE: {
      title: 'Volumen de Reserva Espiratoria (VRE)',
      ml: '1,100 mL',
      desc: 'Volumen adicional expulsable mediante espiración forzada (músculos abdominales e intercostales internos).',
    },
    VR: {
      title: 'Volumen Residual (VR)',
      ml: '1,200 mL',
      desc: 'Permanece en los pulmones tras espiración máxima; evita el colapso alveolar y mantiene constante la hematosis entre respiraciones.',
    },
  };

  return (
    <div className="space-y-4">
      {/* Bohr Curve Simulator */}
      <div className="rounded-lg border border-[#243244] bg-[#0d1520] p-3">
        <div className="flex items-center justify-between gap-2 mb-2">
          <div>
            <h4 className="text-xs font-semibold text-slate-100">
              Curva de Disociación Hb–O₂ (Efecto Bohr)
            </h4>
            <p className="text-[11px] text-slate-400">
              Ajusta pH, PaCO₂ y temperatura para ver el desplazamiento
            </p>
          </div>
          <span className="font-mono text-xs tabular-nums text-rose-300">P50: {p50} mmHg</span>
        </div>

        <svg viewBox="0 0 360 128" className="w-full h-32 rounded bg-[#080d14] border border-[#1c2838]">
          {/* Axes */}
          <line x1="32" y1="18" x2="32" y2="108" stroke="#475569" strokeWidth="1" />
          <line x1="32" y1="108" x2="345" y2="108" stroke="#475569" strokeWidth="1" />
          {/* 50% and 100% guides */}
          <line x1="32" y1="63" x2="345" y2="63" stroke="rgba(148,163,184,0.16)" strokeDasharray="3 3" />
          <text x="6" y="22" fill="#94a3b8" fontSize="9" fontFamily="monospace">100%</text>
          <text x="10" y="66" fill="#94a3b8" fontSize="9" fontFamily="monospace">50%</text>
          <text x="160" y="122" fill="#94a3b8" fontSize="9" fontFamily="monospace">PO₂ (mmHg)</text>

          {/* Reference normal curve (dashed) */}
          <path
            d="M32,108 L41,107 L50,104 L59,98 L68,90 L77,81 L86,71 L95,62 L104,54 L113,47 L122,41 L140,33 L167,25 L212,21 L275,19 L342,18.5"
            fill="none"
            stroke="rgba(148,163,184,0.35)"
            strokeWidth="1.5"
            strokeDasharray="4 3"
          />

          {/* Live Bohr-shifted curve */}
          <path d={curvePath} fill="none" stroke="#fb7185" strokeWidth="2.5" />

          {/* Tissue venous PO2 = 40 mmHg marker */}
          <line
            x1={32 + (40 / 105) * 310}
            y1={18}
            x2={32 + (40 / 105) * 310}
            y2={108}
            stroke="rgba(56,189,248,0.45)"
            strokeDasharray="2 2"
          />
          <circle
            cx={32 + (40 / 105) * 310}
            cy={108 - (satAt40 / 100) * 90}
            r="3.8"
            fill="#38bdf8"
          />
          <text
            x={32 + (40 / 105) * 310 + 6}
            y={108 - (satAt40 / 100) * 90 + 4}
            fill="#7dd3fc"
            fontSize="9.5"
            fontFamily="monospace"
          >
            PO₂ 40 → Sat {satAt40}%
          </text>
        </svg>

        <div className="space-y-2 mt-2.5 text-xs">
          <label className="block">
            <div className="flex justify-between text-slate-300 mb-0.5">
              <span>pH sanguíneo</span>
              <span className="font-mono tabular-nums text-sky-300">{ph.toFixed(2)}</span>
            </div>
            <input
              type="range"
              min={7.1}
              max={7.6}
              step={0.02}
              value={ph}
              onChange={(e) => setPh(Number(e.target.value))}
              className="atlas-slider w-full"
            />
          </label>
          <label className="block">
            <div className="flex justify-between text-slate-300 mb-0.5">
              <span>PaCO₂</span>
              <span className="font-mono tabular-nums text-sky-300">{pco2} mmHg</span>
            </div>
            <input
              type="range"
              min={25}
              max={70}
              value={pco2}
              onChange={(e) => setPco2(Number(e.target.value))}
              className="atlas-slider w-full"
            />
          </label>
          <label className="block">
            <div className="flex justify-between text-slate-300 mb-0.5">
              <span>Temperatura</span>
              <span className="font-mono tabular-nums text-sky-300">{temp} °C</span>
            </div>
            <input
              type="range"
              min={35}
              max={40}
              step={0.5}
              value={temp}
              onChange={(e) => setTemp(Number(e.target.value))}
              className="atlas-slider w-full"
            />
          </label>
        </div>
      </div>

      {/* Interactive Spirometry Volumes & Capacities */}
      <div className="rounded-lg border border-[#243244] bg-[#0d1520] p-3">
        <h4 className="text-xs font-semibold text-slate-100 mb-2">
          Volúmenes y Capacidades (CPT = 5,800 mL)
        </h4>
        <div className="flex h-8 w-full rounded overflow-hidden border border-[#243244] text-[11px] font-mono">
          <button
            type="button"
            onClick={() => setSelectedVol('VRI')}
            style={{ width: '51.7%' }}
            className={`cursor-pointer transition-opacity ${
              selectedVol === 'VRI' ? 'bg-teal-500/40 text-teal-100 font-semibold' : 'bg-teal-500/20 text-teal-300'
            }`}
          >
            VRI 3000
          </button>
          <button
            type="button"
            onClick={() => setSelectedVol('VT')}
            style={{ width: '9%' }}
            className={`cursor-pointer border-l border-[#0d1520] ${
              selectedVol === 'VT' ? 'bg-sky-500/50 text-white font-semibold' : 'bg-sky-500/25 text-sky-200'
            }`}
          >
            VT
          </button>
          <button
            type="button"
            onClick={() => setSelectedVol('VRE')}
            style={{ width: '19%' }}
            className={`cursor-pointer border-l border-[#0d1520] ${
              selectedVol === 'VRE' ? 'bg-amber-500/45 text-amber-100 font-semibold' : 'bg-amber-500/20 text-amber-300'
            }`}
          >
            VRE 1100
          </button>
          <button
            type="button"
            onClick={() => setSelectedVol('VR')}
            style={{ width: '20.3%' }}
            className={`cursor-pointer border-l border-[#0d1520] ${
              selectedVol === 'VR' ? 'bg-rose-500/45 text-rose-100 font-semibold' : 'bg-rose-500/20 text-rose-300'
            }`}
          >
            VR 1200
          </button>
        </div>

        <div className="mt-2.5 text-xs space-y-1">
          <div className="flex justify-between font-medium text-teal-300">
            <span>{volDetails[selectedVol].title}</span>
            <span className="font-mono tabular-nums">{volDetails[selectedVol].ml}</span>
          </div>
          <p className="text-slate-300 leading-relaxed">{volDetails[selectedVol].desc}</p>
          <div className="pt-1.5 text-[11px] text-slate-400 font-mono">
            CV = VRI + VT + VRE (4,600 mL) · CRF = VRE + VR (2,300 mL)
          </div>
        </div>
      </div>
    </div>
  );
};
