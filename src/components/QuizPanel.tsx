import React from 'react';
import {
  CheckCircle2,
  XCircle,
  HelpCircle,
  ArrowRight,
  RotateCcw,
  Target,
  Award,
} from 'lucide-react';
import { QuizQuestion, QuizScope } from '../types/atlas';
import { MODULES_BY_ID } from '../data/curriculum';
import { QUIZ_QUESTIONS } from '../data/quiz';
import { STRUCTURES_BY_ID } from '../data/structures';

interface QuizPanelProps {
  scope: QuizScope;
  onChangeScope: (scope: QuizScope) => void;
  activeModuleId: number;
  questions: QuizQuestion[];
  currentIndex: number;
  score: number;
  answeredCount: number;
  lastAnswerCorrect: boolean | null;
  lastClickedStructureId: string | null;
  showHint: boolean;
  onToggleHint: () => void;
  onSelectMultipleChoice: (optionIndex: number) => void;
  onNextQuestion: () => void;
  onRestartQuiz: () => void;
  finished: boolean;
}

export const QuizPanel: React.FC<QuizPanelProps> = ({
  scope,
  onChangeScope,
  activeModuleId,
  questions,
  currentIndex,
  score,
  answeredCount,
  lastAnswerCorrect,
  lastClickedStructureId,
  showHint,
  onToggleHint,
  onSelectMultipleChoice,
  onNextQuestion,
  onRestartQuiz,
  finished,
}) => {
  const currentQ = questions[currentIndex];
  const modTitle = MODULES_BY_ID[activeModuleId]?.shortTitle ?? 'Módulo';

  return (
    <aside className="w-full lg:w-[420px] xl:w-[450px] shrink-0 lg:border-l border-[#1f2c3d] bg-[#0f1722] flex flex-col lg:h-full lg:overflow-hidden">
      {/* Header & Scope Switcher */}
      <div className="px-3.5 sm:px-4 py-3 border-b border-[#1f2c3d] space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-display text-base font-semibold text-slate-50">
            Autoevaluación / Quiz 3D
          </h2>
          <span className="font-mono text-xs tabular-nums text-amber-300">
            Puntos: {score}/{questions.length}
          </span>
        </div>

        <div className="grid grid-cols-2 rounded-md bg-[#141f2d] p-0.5 border border-[#243244]">
          <button
            type="button"
            onClick={() => onChangeScope('modulo')}
            className={`min-h-[40px] lg:min-h-0 py-1.5 px-2 rounded text-xs font-medium transition-colors truncate cursor-pointer ${
              scope === 'modulo'
                ? 'bg-sky-600 text-white'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            Práctica: {modTitle}
          </button>
          <button
            type="button"
            onClick={() => onChangeScope('global')}
            className={`min-h-[40px] lg:min-h-0 py-1.5 px-2 rounded text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
              scope === 'global'
                ? 'bg-amber-600 text-white'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            Examen Global ({QUIZ_QUESTIONS.length})
          </button>
        </div>
      </div>

      {/* Body */}
      <div className="flex-1 lg:overflow-y-auto atlas-scroll p-3.5 sm:p-4 space-y-4">
        {questions.length === 0 ? (
          <div className="rounded-lg border border-[#243244] bg-[#131d2b] p-4 text-xs text-slate-300 space-y-3 leading-relaxed">
            <p>
              Este módulo patológico aún está en fase base de contenido para evaluación específica.
            </p>
            <button
              type="button"
              onClick={() => onChangeScope('global')}
              className="px-3 py-2 rounded-md bg-amber-600 hover:bg-amber-500 text-white font-medium cursor-pointer"
            >
              Cambiar a Examen Global 3D
            </button>
          </div>
        ) : finished ? (
          <div className="rounded-lg border border-[#243244] bg-[#131d2b] p-5 text-center space-y-4">
            <Award className="w-10 h-10 text-amber-400 mx-auto" />
            <div>
              <h3 className="font-display text-lg font-semibold text-white">
                Evaluación Completada
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                {scope === 'global' ? 'Examen Global Cardiopulmonar' : `Práctica del módulo: ${modTitle}`}
              </p>
            </div>

            <div className="font-mono text-3xl font-bold tabular-nums text-emerald-400">
              {score} / {questions.length}
            </div>
            <p className="text-xs text-slate-300">
              Porcentaje de acierto: {Math.round((score / questions.length) * 100)} %
            </p>

            <button
              type="button"
              onClick={onRestartQuiz}
              className="w-full py-2.5 px-4 rounded-md bg-sky-600 hover:bg-sky-500 text-white text-xs font-medium flex items-center justify-center gap-2 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reiniciar Autoevaluación
            </button>
          </div>
        ) : (
          <>
            {/* Progress Bar */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span className="font-mono tabular-nums">
                  Pregunta {currentIndex + 1} de {questions.length}
                </span>
                <span>
                  {currentQ.type === 'clic_3d'
                    ? 'Identificación directa en 3D'
                    : 'Pregunta de fisiología / clínica'}
                </span>
              </div>
              <div className="h-1.5 w-full rounded bg-[#182332] overflow-hidden">
                <div
                  className="h-full bg-amber-500 transition-all duration-200"
                  style={{ width: `${((currentIndex + (lastAnswerCorrect !== null ? 1 : 0)) / questions.length) * 100}%` }}
                />
              </div>
            </div>

            {/* Question Card */}
            <div className="rounded-lg border border-[#243244] bg-[#131d2b] p-4 space-y-3">
              <div className="text-[11px] text-sky-400 font-medium">
                Tema {MODULES_BY_ID[currentQ.moduleId]?.numberLabel} ·{' '}
                {MODULES_BY_ID[currentQ.moduleId]?.shortTitle}
              </div>

              <h3 className="text-sm font-semibold text-slate-50 leading-relaxed">
                {currentQ.prompt}
              </h3>

              {currentQ.type === 'clic_3d' ? (
                <div className="rounded-md border border-sky-500/35 bg-[#0e1b29] p-3 text-xs text-sky-200 flex items-start gap-2.5">
                  <Target className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-medium">Interacción directa requerida</div>
                    <p className="text-slate-300 mt-0.5">
                      Explora o haz zoom en el modelo anatómico central y haz clic sobre la estructura correcta.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="space-y-2 pt-1">
                  {currentQ.options?.map((opt, idx) => {
                    const isAnswered = lastAnswerCorrect !== null;
                    const isCorrectOpt = idx === currentQ.correctOptionIndex;
                    return (
                      <button
                        key={idx}
                        type="button"
                        disabled={isAnswered}
                        onClick={() => onSelectMultipleChoice(idx)}
                        className={`w-full min-h-[48px] text-left px-3.5 py-2.5 rounded-md border text-xs leading-relaxed transition-colors cursor-pointer ${
                          isAnswered
                            ? isCorrectOpt
                              ? 'border-emerald-500/70 bg-emerald-500/15 text-emerald-100'
                              : 'border-[#1f2c3d] bg-[#0f1722] text-slate-400'
                            : 'border-[#243244] bg-[#0f1722] text-slate-200 hover:border-sky-400 hover:bg-[#162233] active:bg-[#19283c]'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Hint toggle */}
              {lastAnswerCorrect === null && (
                <button
                  type="button"
                  onClick={onToggleHint}
                  className="min-h-[40px] py-1.5 text-xs text-amber-300/90 hover:text-amber-200 flex items-center gap-1.5 cursor-pointer"
                >
                  <HelpCircle className="w-3.5 h-3.5" />
                  {showHint ? 'Ocultar pista' : 'Mostrar pista anatómica'}
                </button>
              )}

              {showHint && lastAnswerCorrect === null && (
                <div className="rounded bg-[#1a1810] border border-amber-500/30 px-3 py-2 text-xs text-amber-100">
                  {currentQ.hint}
                </div>
              )}
            </div>

            {/* Feedback Banner */}
            {lastAnswerCorrect !== null && (
              <div
                className={`rounded-lg border p-3.5 space-y-2.5 ${
                  lastAnswerCorrect
                    ? 'border-emerald-500/50 bg-emerald-950/30'
                    : 'border-rose-500/50 bg-rose-950/30'
                }`}
              >
                <div className="flex items-center gap-2 text-sm font-semibold">
                  {lastAnswerCorrect ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span className="text-emerald-300">Correcto</span>
                    </>
                  ) : (
                    <>
                      <XCircle className="w-4 h-4 text-rose-400 shrink-0" />
                      <span className="text-rose-300">Incorrecto</span>
                    </>
                  )}
                </div>

                {!lastAnswerCorrect && currentQ.type === 'clic_3d' && lastClickedStructureId && (
                  <p className="text-xs text-rose-200">
                    Seleccionaste:{' '}
                    <span className="font-semibold">
                      {STRUCTURES_BY_ID[lastClickedStructureId]?.name ?? lastClickedStructureId}
                    </span>
                    . La estructura correcta quedó resaltada en el modelo.
                  </p>
                )}

                <p className="text-xs text-slate-200 leading-relaxed">{currentQ.explanation}</p>

                <button
                  type="button"
                  onClick={onNextQuestion}
                  className="w-full min-h-[44px] py-2.5 px-3 rounded-md bg-sky-600 hover:bg-sky-500 text-white text-xs font-medium flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  {currentIndex + 1 >= questions.length
                    ? 'Ver puntuación final'
                    : 'Siguiente pregunta'}
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </>
        )}

        <div className="pt-2 text-[11px] text-slate-500 flex items-center justify-between border-t border-[#1a2535]">
          <span>Respondidas: {answeredCount}</span>
          <span>Clic 3D + Fisiología</span>
        </div>
      </div>
    </aside>
  );
};
