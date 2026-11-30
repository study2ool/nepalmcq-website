import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  CheckCircle2,
  XCircle,
  X,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  Award,
  Sparkles,
  BookOpen,
} from "lucide-react";
import { ChemistryTopic } from "../../data/chemistry/topics";
import {
  ChemistryMCQ,
  ChemistryQuizSectionScope,
  generateChemistryQuickQuiz,
} from "../../utils/chemistryQuizGenerator";
import {
  markAtlasQuizCompleted,
  recordAtlasQuizAnswer,
} from "../../utils/atlasProgress";

interface ChemistryQuickQuizModalProps {
  isOpen: boolean;
  onClose: () => void;
  topics: ChemistryTopic[];
  scopeTitle: string;
  preferredSection?: ChemistryQuizSectionScope;
}

const OPTION_LETTERS = ["A", "B", "C", "D"];

export const ChemistryQuickQuizModal: React.FC<
  ChemistryQuickQuizModalProps
> = ({ isOpen, onClose, topics, scopeTitle, preferredSection = "all" }) => {
  const [questions, setQuestions] = useState<ChemistryMCQ[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [showSummary, setShowSummary] = useState(false);
  const recordedIndicesRef = useRef<Set<number>>(new Set());
  const completionRecordedRef = useRef(false);

  const buildNewQuiz = () => {
    const generated = generateChemistryQuickQuiz(topics, preferredSection, 20);
    setQuestions(generated);
    setCurrentIndex(0);
    setAnswers({});
    setShowSummary(false);
    recordedIndicesRef.current = new Set();
    completionRecordedRef.current = false;
  };

  useEffect(() => {
    if (!isOpen) return;
    buildNewQuiz();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, scopeTitle, preferredSection, topics.map((t) => t.id).join(",")]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        onClose();
      }
    };

    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey, true);

    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      window.removeEventListener("keydown", handleKey, true);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const total = questions.length;
  const currentQuestion = questions[currentIndex];
  const selectedOption = answers[currentIndex];
  const hasAnsweredCurrent = selectedOption !== undefined;

  const answeredCount = Object.keys(answers).length;
  const correctCount = questions.reduce(
    (sum, q, idx) => (answers[idx] === q.correctIndex ? sum + 1 : sum),
    0,
  );
  const accuracyPct = total > 0 ? Math.round((correctCount / total) * 100) : 0;

  const handleSelectOption = (optionIdx: number) => {
    if (hasAnsweredCurrent || !currentQuestion) return;
    setAnswers((prev) => ({ ...prev, [currentIndex]: optionIdx }));
    if (!recordedIndicesRef.current.has(currentIndex)) {
      recordedIndicesRef.current.add(currentIndex);
      recordAtlasQuizAnswer(
        "chemistry",
        currentQuestion.topicId,
        optionIdx === currentQuestion.correctIndex,
      );
    }
  };

  const handleViewResults = () => {
    if (!completionRecordedRef.current) {
      completionRecordedRef.current = true;
      const answeredTopicIds = Object.keys(answers)
        .map((idxStr) => questions[Number(idxStr)]?.topicId)
        .filter((id): id is string => Boolean(id));
      markAtlasQuizCompleted("chemistry", answeredTopicIds);
    }
    setShowSummary(true);
  };

  const modalContent = (
    <div
      className="fixed inset-0 z-[10000] flex items-center justify-center p-3 sm:p-5 bg-slate-950/75 backdrop-blur-sm overscroll-none"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="chemistry-quick-quiz-title"
    >
      <div
        className="relative w-full max-w-3xl max-h-[92vh] flex flex-col bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50/90 dark:bg-slate-900/90 flex items-start justify-between gap-4">
          <div className="space-y-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider bg-indigo-50 text-indigo-700 border border-indigo-200 dark:bg-indigo-950/60 dark:text-indigo-300 dark:border-indigo-800">
                <Sparkles className="w-3 h-3" />
                <span>Quick Quiz · {total} MCQs</span>
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                Score:{" "}
                <strong className="text-slate-900 dark:text-white">
                  {correctCount}/{answeredCount || 0}
                </strong>
              </span>
            </div>
            <h2
              id="chemistry-quick-quiz-title"
              className="text-base sm:text-lg font-bold text-slate-900 dark:text-white truncate"
            >
              {scopeTitle}
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={buildNewQuiz}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
              title="Generate a fresh 20-question set"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">New Set</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-lg text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-200/70 dark:hover:bg-slate-800 transition-colors"
              aria-label="Close quick quiz"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Question Step Strip */}
        {!showSummary && total > 0 && (
          <div className="px-5 py-2.5 border-b border-slate-100 dark:border-slate-800/80 bg-white dark:bg-slate-900 flex items-center justify-between gap-3 overflow-x-auto">
            <div className="flex items-center gap-1.5">
              {questions.map((q, idx) => {
                const ans = answers[idx];
                const isActive = idx === currentIndex;
                let pillClass =
                  "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700";
                if (ans !== undefined) {
                  pillClass =
                    ans === q.correctIndex
                      ? "bg-emerald-50 text-emerald-700 border-emerald-300 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-700"
                      : "bg-rose-50 text-rose-700 border-rose-300 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-700";
                }
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => setCurrentIndex(idx)}
                    className={`w-7 h-7 rounded-lg text-xs font-bold border transition-all shrink-0 ${pillClass} ${
                      isActive
                        ? "ring-2 ring-indigo-500 ring-offset-1 dark:ring-offset-slate-900"
                        : ""
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400 whitespace-nowrap">
              {answeredCount}/{total} answered
            </span>
          </div>
        )}

        {/* Body */}
        <div className="overflow-y-auto overscroll-contain p-5 sm:p-6 space-y-5 flex-1">
          {total === 0 ? (
            <div className="py-10 text-center text-sm text-slate-500 dark:text-slate-400">
              Not enough displayed Chemistry notes to generate quiz questions.
              Try selecting a chapter or clearing filters.
            </div>
          ) : showSummary ? (
            <div className="space-y-6">
              {/* Summary Banner */}
              <div className="rounded-2xl border border-indigo-200 dark:border-indigo-900/60 bg-indigo-50/70 dark:bg-indigo-950/30 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-xl bg-indigo-600 text-white flex items-center justify-center shrink-0">
                    <Award className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                      {correctCount} / {total} Correct ({accuracyPct}%)
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                      {accuracyPct >= 80
                        ? "Strong command of the displayed Chemistry reactions and concepts!"
                        : accuracyPct >= 50
                          ? "Solid start—review the missed mechanisms and try a fresh set."
                          : "Good practice—study the explanations below and retake a new set."}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={buildNewQuiz}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-indigo-600 hover:bg-indigo-700 text-white transition-colors"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>New 20 MCQs</span>
                  </button>
                  <button
                    type="button"
                    onClick={onClose}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>Back to Notes</span>
                  </button>
                </div>
              </div>

              {/* Question-by-question Review */}
              <div className="space-y-3">
                {questions.map((q, idx) => {
                  const chosen = answers[idx];
                  const isRight = chosen === q.correctIndex;
                  return (
                    <div
                      key={q.id}
                      className={`rounded-xl border p-4 space-y-2 ${
                        isRight
                          ? "border-emerald-200 dark:border-emerald-900/50 bg-emerald-50/40 dark:bg-emerald-950/15"
                          : "border-rose-200 dark:border-rose-900/50 bg-rose-50/40 dark:bg-rose-950/15"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                          Q{idx + 1} · {q.topicName} · {q.sectionLabel}
                        </span>
                        {isRight ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        ) : (
                          <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
                        )}
                      </div>
                      <p className="text-sm font-semibold text-slate-900 dark:text-white">
                        {q.question}
                      </p>
                      {!isRight && chosen !== undefined && (
                        <p className="text-xs text-rose-700 dark:text-rose-300">
                          Your answer: {q.options[chosen]}
                        </p>
                      )}
                      <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                        Correct answer: {q.options[q.correctIndex]}
                      </p>
                      <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                        {q.explanation}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            currentQuestion && (
              <div className="space-y-5">
                {/* Question Meta & Prompt */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs font-semibold text-indigo-600 dark:text-indigo-400 flex-wrap">
                    <span>
                      Question {currentIndex + 1} of {total}
                    </span>
                    <span>·</span>
                    <span>{currentQuestion.topicName}</span>
                    <span>·</span>
                    <span className="text-slate-500 dark:text-slate-400">
                      {currentQuestion.sectionLabel}
                    </span>
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-snug">
                    {currentQuestion.question}
                  </h3>
                </div>

                {/* Options */}
                <div className="space-y-2.5">
                  {currentQuestion.options.map((opt, optIdx) => {
                    const isSelected = selectedOption === optIdx;
                    const isCorrect = optIdx === currentQuestion.correctIndex;

                    let cardStyle =
                      "border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950/50 hover:border-indigo-400 dark:hover:border-indigo-600 text-slate-800 dark:text-slate-200";
                    let badgeStyle =
                      "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300";

                    if (hasAnsweredCurrent) {
                      if (isCorrect) {
                        cardStyle =
                          "border-emerald-500 bg-emerald-50/80 dark:bg-emerald-950/40 text-emerald-950 dark:text-emerald-100";
                        badgeStyle = "bg-emerald-600 text-white";
                      } else if (isSelected) {
                        cardStyle =
                          "border-rose-500 bg-rose-50/80 dark:bg-rose-950/40 text-rose-950 dark:text-rose-100";
                        badgeStyle = "bg-rose-600 text-white";
                      } else {
                        cardStyle =
                          "border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/20 text-slate-400 dark:text-slate-500";
                      }
                    }

                    return (
                      <button
                        key={optIdx}
                        type="button"
                        disabled={hasAnsweredCurrent}
                        onClick={() => handleSelectOption(optIdx)}
                        className={`w-full text-left rounded-xl border p-3.5 flex items-start gap-3 transition-all ${cardStyle}`}
                      >
                        <span
                          className={`w-6 h-6 rounded-md text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 ${badgeStyle}`}
                        >
                          {OPTION_LETTERS[optIdx]}
                        </span>
                        <span className="text-sm leading-relaxed flex-1">
                          {opt}
                        </span>
                        {hasAnsweredCurrent && isCorrect && (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
                        )}
                        {hasAnsweredCurrent && isSelected && !isCorrect && (
                          <XCircle className="w-4 h-4 text-rose-600 shrink-0 mt-1" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Instant Explanation */}
                {hasAnsweredCurrent && (
                  <div
                    className={`rounded-xl border p-4 space-y-1 ${
                      selectedOption === currentQuestion.correctIndex
                        ? "border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/60 dark:bg-emerald-950/25"
                        : "border-amber-200 dark:border-amber-900/60 bg-amber-50/60 dark:bg-amber-950/25"
                    }`}
                  >
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">
                      {selectedOption === currentQuestion.correctIndex
                        ? "Correct!"
                        : "Review Note"}
                    </p>
                    <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                      {currentQuestion.explanation}
                    </p>
                  </div>
                )}
              </div>
            )
          )}
        </div>

        {/* Footer */}
        {!showSummary && total > 0 && (
          <div className="px-5 py-3 border-t border-slate-200 dark:border-slate-800 bg-slate-50/90 dark:bg-slate-900/90 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
              disabled={currentIndex === 0}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 disabled:opacity-40 transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Previous</span>
            </button>

            <div className="flex items-center gap-2">
              {answeredCount === total || currentIndex === total - 1 ? (
                <button
                  type="button"
                  onClick={handleViewResults}
                  className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-xs font-semibold bg-emerald-600 hover:bg-emerald-700 text-white transition-colors"
                >
                  <Award className="w-3.5 h-3.5" />
                  <span>View Results</span>
                </button>
              ) : null}

              {currentIndex < total - 1 && (
                <button
                  type="button"
                  onClick={() =>
                    setCurrentIndex((i) => Math.min(total - 1, i + 1))
                  }
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-indigo-600 hover:bg-indigo-700 text-white transition-colors"
                >
                  <span>Next</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );

  return typeof document !== "undefined"
    ? createPortal(modalContent, document.body)
    : modalContent;
};
