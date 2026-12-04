import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AnatomicalModelType,
  AppMode,
  AtlasViewMode,
  QuizScope,
  TelemetrySnapshot,
} from './types/atlas';
import { MODULES, MODULES_BY_ID } from './data/curriculum';
import { STRUCTURES_BY_ID } from './data/structures';
import { QUIZ_QUESTIONS } from './data/quiz';
import { heartSoundEngine } from './audio/heartSound';
import { TopBar } from './components/TopBar';
import { SyllabusSidebar } from './components/SyllabusSidebar';
import { AnatomicalAtlasCanvas } from './components/AnatomicalAtlasCanvas';
import { StudyPanel } from './components/StudyPanel';
import { QuizPanel } from './components/QuizPanel';

function modelForModule(moduleId: number): AnatomicalModelType {
  return (moduleId >= 1 && moduleId <= 8) || moduleId === 16 || moduleId === 17
    ? 'corazon'
    : 'respiratorio';
}

function defaultViewForModule(moduleId: number): AtlasViewMode {
  const mod = MODULES_BY_ID[moduleId];
  if (!mod) return 'corte';
  if (mod.config3D.pathology !== 'normal') return 'patologia';
  if (mod.config3D.showConduction || moduleId === 2) return 'flujo';
  if (mod.config3D.xrayCutaway || moduleId === 9 || moduleId === 10) return 'corte';
  return 'general';
}

function cyclePhaseLabel(phase: number): string {
  if (phase < 0.08) return 'Contracción isovolumétrica (S1)';
  if (phase < 0.38) return 'Eyección ventricular';
  if (phase < 0.46) return 'Relajación isovolumétrica (S2)';
  if (phase < 0.85) return 'Llenado ventricular';
  return 'Patada auricular';
}

export default function App() {
  const initialModule = MODULES[0];

  // Navigation & UI state
  const [mode, setMode] = useState<AppMode>('estudio');
  const [activeModuleId, setActiveModuleId] = useState<number>(initialModule.id);
  const [visitedModuleIds, setVisitedModuleIds] = useState<number[]>([initialModule.id]);
  const [leftCollapsed, setLeftCollapsed] = useState(false);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [rightCollapsed, setRightCollapsed] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);

  // Separate Model & View Layer state (Heart 1-8 vs Lungs/Airways 9-15)
  const [activeModel, setActiveModel] = useState<AnatomicalModelType>(() =>
    modelForModule(initialModule.id)
  );
  const [viewMode, setViewMode] = useState<AtlasViewMode>(() =>
    defaultViewForModule(initialModule.id)
  );

  // Physiological Animation state
  const [playing, setPlaying] = useState<boolean>(true);
  const [heartbeatBpm, setHeartbeatBpm] = useState<number>(initialModule.config3D.heartbeatBpm);
  const [breathingRpm, setBreathingRpm] = useState<number>(initialModule.config3D.breathingRpm);
  const [showBloodFlow, setShowBloodFlow] = useState<boolean>(initialModule.config3D.showBloodFlow);
  const [showAirFlow, setShowAirFlow] = useState<boolean>(initialModule.config3D.showAirFlow);
  const [showConduction, setShowConduction] = useState<boolean>(initialModule.config3D.showConduction);
  const [selectedStructureId, setSelectedStructureId] = useState<string | null>(null);
  const [hoveredStructureId, setHoveredStructureId] = useState<string | null>(null);
  const [telemetry, setTelemetry] = useState<TelemetrySnapshot>({
    cyclePhase: 0,
    breathPhase: 0,
    activeCycleLabel: 'Llenado ventricular',
    heartSoundEvent: null,
  });

  // Quiz state
  const [quizScope, setQuizScope] = useState<QuizScope>('modulo');
  const [quizIndex, setQuizIndex] = useState<number>(0);
  const [quizScore, setQuizScore] = useState<number>(0);
  const [quizAnsweredCount, setQuizAnsweredCount] = useState<number>(0);
  const [quizLastCorrect, setQuizLastCorrect] = useState<boolean | null>(null);
  const [quizLastClickedId, setQuizLastClickedId] = useState<string | null>(null);
  const [quizShowHint, setQuizShowHint] = useState<boolean>(false);
  const [quizFinished, setQuizFinished] = useState<boolean>(false);
  const [quizHighlightId, setQuizHighlightId] = useState<string | null>(null);
  const [quizHighlightType, setQuizHighlightType] = useState<'correct' | 'wrong' | null>(null);

  const activeModule = MODULES_BY_ID[activeModuleId] ?? MODULES[0];

  const quizQuestions = useMemo(() => {
    if (quizScope === 'global') return QUIZ_QUESTIONS;
    return QUIZ_QUESTIONS.filter((q) => q.moduleId === activeModuleId);
  }, [quizScope, activeModuleId]);

  const currentQuizQuestion = quizQuestions[quizIndex];

  // Lightweight physiological clock driving Heart S1/S2 + Blood Flow + Conduction + Breathing
  const cycleRef = useRef(0);
  const breathRef = useRef(0);
  const prevCycleRef = useRef(0);
  const playingRef = useRef(playing);
  const bpmRef = useRef(heartbeatBpm);
  const rpmRef = useRef(breathingRpm);

  playingRef.current = playing;
  bpmRef.current = heartbeatBpm;
  rpmRef.current = breathingRpm;

  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();
    let lastEmit = 0;

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (playingRef.current) {
        prevCycleRef.current = cycleRef.current;
        cycleRef.current = (cycleRef.current + (bpmRef.current / 60) * dt) % 1;
        breathRef.current = (breathRef.current + (rpmRef.current / 60) * dt) % 1;

        // S1 at phase ~0.02, S2 at phase ~0.39
        if (prevCycleRef.current > cycleRef.current || (prevCycleRef.current < 0.02 && cycleRef.current >= 0.02)) {
          heartSoundEngine.triggerSound('S1');
        }
        if (prevCycleRef.current < 0.39 && cycleRef.current >= 0.39) {
          heartSoundEngine.triggerSound('S2');
        }
      }

      if (now - lastEmit > 32) {
        lastEmit = now;
        setTelemetry({
          cyclePhase: cycleRef.current,
          breathPhase: breathRef.current,
          activeCycleLabel: cyclePhaseLabel(cycleRef.current),
          heartSoundEvent: null,
        });
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      heartSoundEngine.dispose();
    };
  }, []);

  const applyModulePreset = useCallback((moduleId: number, keepStructure = false) => {
    const mod = MODULES_BY_ID[moduleId];
    if (!mod) return;

    setActiveModuleId(moduleId);
    setVisitedModuleIds((prev) => (prev.includes(moduleId) ? prev : [...prev, moduleId]));
    setActiveModel(modelForModule(moduleId));
    setViewMode(defaultViewForModule(moduleId));
    setHeartbeatBpm(mod.config3D.heartbeatBpm);
    setBreathingRpm(mod.config3D.breathingRpm);
    setShowBloodFlow(mod.config3D.showBloodFlow);
    setShowAirFlow(mod.config3D.showAirFlow);
    setShowConduction(mod.config3D.showConduction);
    if (!keepStructure) {
      setSelectedStructureId(null);
    }
  }, []);

  const resetQuizState = useCallback(() => {
    setQuizIndex(0);
    setQuizScore(0);
    setQuizAnsweredCount(0);
    setQuizLastCorrect(null);
    setQuizLastClickedId(null);
    setQuizShowHint(false);
    setQuizFinished(false);
    setQuizHighlightId(null);
    setQuizHighlightType(null);
  }, []);

  // Sync anatomical model & view layer automatically to the current Quiz question
  useEffect(() => {
    if (mode !== 'quiz' || !currentQuizQuestion) return;

    const reqModel = modelForModule(currentQuizQuestion.moduleId);
    setActiveModel(reqModel);

    if (currentQuizQuestion.preferredViewMode) {
      setViewMode(currentQuizQuestion.preferredViewMode);
    } else if (
      currentQuizQuestion.moduleId === 4 ||
      currentQuizQuestion.moduleId === 7 ||
      currentQuizQuestion.moduleId === 16 ||
      currentQuizQuestion.moduleId === 17
    ) {
      setViewMode('flujo');
      setShowConduction(true);
    } else if (reqModel === 'corazon') {
      setViewMode(currentQuizQuestion.moduleId === 8 ? 'general' : 'corte');
    } else {
      setViewMode('corte');
    }
  }, [mode, currentQuizQuestion]);

  const handleStructureClick = (structureId: string) => {
    if (mode === 'quiz') {
      if (
        !currentQuizQuestion ||
        currentQuizQuestion.type !== 'clic_3d' ||
        quizLastCorrect !== null ||
        quizFinished
      ) {
        return;
      }

      const accepted = currentQuizQuestion.acceptedStructureIds ?? (
        currentQuizQuestion.targetStructureId ? [currentQuizQuestion.targetStructureId] : []
      );
      const isCorrect = accepted.includes(structureId);
      setQuizLastClickedId(structureId);
      setQuizLastCorrect(isCorrect);
      setQuizAnsweredCount((c) => c + 1);
      if (isCorrect) {
        setQuizScore((s) => s + 1);
      }

      if (currentQuizQuestion.targetStructureId) {
        setQuizHighlightId(currentQuizQuestion.targetStructureId);
        setQuizHighlightType(isCorrect ? 'correct' : 'wrong');
      }
      return;
    }

    // Study Mode: open structure card on the right & highlight on canvas
    const node = STRUCTURES_BY_ID[structureId];
    if (!node) return;
    if (node.model !== activeModel) {
      setActiveModel(node.model);
    }
    setSelectedStructureId(structureId);
    setRightCollapsed(false);
  };

  const handleSelectModule = (moduleId: number) => {
    applyModulePreset(moduleId);
    setRightCollapsed(false);
    setMobileDrawerOpen(false);
    if (mode === 'quiz') {
      resetQuizState();
    }
  };

  const handleManualModelSwitch = (nextModel: AnatomicalModelType) => {
    setActiveModel(nextModel);
    setSelectedStructureId(null);
    setHoveredStructureId(null);
    if (nextModel === 'corazon' && modelForModule(activeModuleId) !== 'corazon') {
      setViewMode('corte');
    } else if (nextModel === 'respiratorio' && modelForModule(activeModuleId) !== 'respiratorio') {
      setViewMode('corte');
    }
  };

  const handleSelectStructureFromSearch = (structureId: string) => {
    const node = STRUCTURES_BY_ID[structureId];
    if (!node) return;
    setMode('estudio');
    setActiveModel(node.model);
    if (node.svgAnchor.view) {
      setViewMode(node.svgAnchor.view);
    } else {
      setViewMode('corte');
    }
    setSelectedStructureId(structureId);
    setRightCollapsed(false);
  };

  const handleToggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    heartSoundEngine.setEnabled(next);
  };

  const handleSelectMultipleChoice = (optIndex: number) => {
    if (!currentQuizQuestion || quizLastCorrect !== null) return;
    const isCorrect = optIndex === currentQuizQuestion.correctOptionIndex;
    setQuizLastCorrect(isCorrect);
    setQuizAnsweredCount((c) => c + 1);
    if (isCorrect) setQuizScore((s) => s + 1);
  };

  const handleNextQuestion = () => {
    if (quizIndex + 1 >= quizQuestions.length) {
      setQuizFinished(true);
      setQuizHighlightId(null);
      setQuizHighlightType(null);
      return;
    }
    setQuizIndex((i) => i + 1);
    setQuizLastCorrect(null);
    setQuizLastClickedId(null);
    setQuizShowHint(false);
    setQuizHighlightId(null);
    setQuizHighlightType(null);
  };

  // Only show pathology visual when activeModel matches the active module's organ system
  const effectivePathology =
    mode === 'quiz' || modelForModule(activeModuleId) !== activeModel
      ? 'normal'
      : activeModule.config3D.pathology;

  return (
    <div className="min-h-screen lg:h-screen w-full flex flex-col bg-[#0b1118] text-slate-100 overflow-x-hidden lg:overflow-hidden">
      <TopBar
        mode={mode}
        onChangeMode={(nextMode) => {
          setMode(nextMode);
          setRightCollapsed(false);
          if (nextMode === 'quiz') {
            resetQuizState();
          } else {
            applyModulePreset(activeModuleId);
          }
        }}
        activeModel={activeModel}
        onChangeModel={handleManualModelSwitch}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
        leftCollapsed={leftCollapsed}
        onToggleLeft={() => setLeftCollapsed((v) => !v)}
        mobileDrawerOpen={mobileDrawerOpen}
        onOpenMobileDrawer={() => setMobileDrawerOpen(true)}
        rightCollapsed={rightCollapsed}
        onToggleRight={() => setRightCollapsed((v) => !v)}
        activeModuleLabel={`${activeModule.numberLabel}. ${activeModule.shortTitle}`}
        onSelectModuleFromSearch={(mid) => {
          setMode('estudio');
          applyModulePreset(mid);
          setMobileDrawerOpen(false);
        }}
        onSelectStructureFromSearch={handleSelectStructureFromSearch}
      />

      <main className="flex-1 flex flex-col lg:flex-row min-h-0 lg:overflow-hidden relative">
        <SyllabusSidebar
          activeModuleId={activeModuleId}
          visitedModuleIds={visitedModuleIds}
          onSelectModule={handleSelectModule}
          mobileOpen={mobileDrawerOpen}
          onCloseMobile={() => setMobileDrawerOpen(false)}
          desktopVisible={!leftCollapsed}
        />

        <AnatomicalAtlasCanvas
          activeModel={activeModel}
          viewMode={viewMode}
          onChangeViewMode={setViewMode}
          mode={mode}
          pathology={effectivePathology}
          telemetry={telemetry}
          playing={playing}
          onTogglePlaying={() => setPlaying((p) => !p)}
          showBloodFlow={showBloodFlow}
          onToggleBloodFlow={() => setShowBloodFlow((v) => !v)}
          showAirFlow={showAirFlow}
          onToggleAirFlow={() => setShowAirFlow((v) => !v)}
          showConduction={showConduction}
          onToggleConduction={() => setShowConduction((v) => !v)}
          selectedStructureId={selectedStructureId}
          hoveredStructureId={hoveredStructureId}
          quizHighlightId={quizHighlightId}
          quizHighlightType={quizHighlightType}
          onSelectStructure={handleStructureClick}
          onHoverStructure={setHoveredStructureId}
        />

        <div
          className={`w-full lg:w-auto shrink-0 lg:h-full lg:flex ${
            rightCollapsed ? 'lg:hidden' : 'block'
          }`}
        >
          {mode === 'estudio' ? (
            <StudyPanel
              moduleData={activeModule}
              selectedStructureId={selectedStructureId}
              onSelectStructure={handleStructureClick}
              telemetry={telemetry}
              bpm={heartbeatBpm}
              onChangeBpm={setHeartbeatBpm}
            />
          ) : (
            <QuizPanel
              scope={quizScope}
              onChangeScope={(sc) => {
                setQuizScope(sc);
                resetQuizState();
              }}
              activeModuleId={activeModuleId}
              questions={quizQuestions}
              currentIndex={quizIndex}
              score={quizScore}
              answeredCount={quizAnsweredCount}
              lastAnswerCorrect={quizLastCorrect}
              lastClickedStructureId={quizLastClickedId}
              showHint={quizShowHint}
              onToggleHint={() => setQuizShowHint((v) => !v)}
              onSelectMultipleChoice={handleSelectMultipleChoice}
              onNextQuestion={handleNextQuestion}
              onRestartQuiz={resetQuizState}
              finished={quizFinished}
            />
          )}
        </div>
      </main>
    </div>
  );
}
