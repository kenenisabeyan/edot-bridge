"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Assessment } from "@/lib/mock-data/assessments";
import type { QuizReviewItem } from "@/types";
import { IconArrowRight, IconCheck, IconClock, IconTerminal } from "@/components/ui/Icons";

interface QuizProps {
  assessment: Assessment;
  onComplete: (score: number, passed: boolean, review: QuizReviewItem[]) => void;
}

const OPTION_KEYS = ["A", "B", "C", "D", "E"];

function formatSeconds(totalSeconds: number) {
  const safe = Math.max(0, totalSeconds);
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export function Quiz({ assessment, onComplete }: QuizProps) {
  const totalBudgetSeconds = Math.max(60, (assessment.durationMinutes || 15) * 60);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [remainingSeconds, setRemainingSeconds] = useState(totalBudgetSeconds);
  const submittedRef = useRef(false);
  const answersRef = useRef(answers);

  useEffect(() => {
    answersRef.current = answers;
  }, [answers]);

  const gradeAndFinish = useCallback(
    (finalAnswers: Record<string, string>) => {
      if (submittedRef.current) return;
      submittedRef.current = true;

      let earnedPoints = 0;
      let totalPoints = 0;
      const review: QuizReviewItem[] = [];

      for (const q of assessment.questions) {
        totalPoints += q.points;
        const chosen = finalAnswers[q.id] || "No response";
        const correctOption = q.options.find((opt) => opt.isCorrect);
        const correctText = correctOption ? correctOption.text : "";
        const isCorrect = Boolean(correctOption && chosen === correctOption.text);
        if (isCorrect) {
          earnedPoints += q.points;
        }
        review.push({
          question: q.text,
          chosen,
          correct: correctText,
          isCorrect,
        });
      }

      const score = totalPoints > 0 ? Math.round((earnedPoints / totalPoints) * 100) : 0;
      const passed = score >= assessment.passingScore;
      onComplete(score, passed, review);
    },
    [assessment.passingScore, assessment.questions, onComplete]
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setRemainingSeconds((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setTimeout(() => gradeAndFinish(answersRef.current), 0);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [gradeAndFinish]);

  const currentQuestion = assessment.questions[currentIndex];
  const selectedAnswer = currentQuestion ? answers[currentQuestion.id] || "" : "";
  const isLast = currentIndex === assessment.questions.length - 1;
  const progressPct = Math.round(((currentIndex + 1) / assessment.questions.length) * 100);
  const lowTime = remainingSeconds <= 120;

  const selectOption = useCallback((questionId: string, optionText: string) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: optionText,
    }));
  }, []);

  const handleNextOrSubmit = useCallback(() => {
    if (!currentQuestion || !answersRef.current[currentQuestion.id]) return;

    if (!isLast) {
      setCurrentIndex((prev) => prev + 1);
      return;
    }

    gradeAndFinish(answersRef.current);
  }, [currentQuestion, gradeAndFinish, isLast]);

  useEffect(() => {
    if (!currentQuestion) return;

    function onKeyDown(e: KeyboardEvent) {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (target && ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName)) return;

      const keyUpper = e.key.toUpperCase();
      const numIdx = Number(e.key) - 1;
      const alphaIdx = OPTION_KEYS.indexOf(keyUpper);
      const optionIdx = numIdx >= 0 && numIdx < currentQuestion.options.length
        ? numIdx
        : alphaIdx >= 0 && alphaIdx < currentQuestion.options.length
          ? alphaIdx
          : -1;

      if (optionIdx >= 0) {
        e.preventDefault();
        selectOption(currentQuestion.id, currentQuestion.options[optionIdx].text);
        return;
      }

      if ((e.key === "Enter" || e.key === "ArrowRight") && answersRef.current[currentQuestion.id]) {
        e.preventDefault();
        handleNextOrSubmit();
      } else if (e.key === "ArrowLeft" && currentIndex > 0) {
        e.preventDefault();
        setCurrentIndex((prev) => Math.max(0, prev - 1));
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [currentIndex, currentQuestion, handleNextOrSubmit, selectOption]);

  if (!currentQuestion) return null;

  return (
    <div className="sb-workbench p-6 sm:p-8">
      {/* Evaluation Status Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#3B4D7A]/26 pb-5">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1.5 rounded border border-[#3B4D7A]/38 bg-[#0E1325] px-3 py-1 font-mono text-xs font-bold tabular-nums text-[#0EA5E9]">
            <IconTerminal className="h-3.5 w-3.5" />
            Question {String(currentIndex + 1).padStart(2, "0")}/
            {String(assessment.questions.length).padStart(2, "0")}
          </span>
          <span className="text-xs font-medium text-[#F1F4F9]/62">
            {currentQuestion.points} pts · {currentQuestion.type}
          </span>
        </div>

        <div
          className={`inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 font-mono text-xs font-semibold tabular-nums ${
            lowTime
              ? "border-[#F59E0B]/60 bg-[#F59E0B]/12 text-[#F59E0B]"
              : "border-[#3B4D7A]/38 bg-[#0E1325] text-white"
          }`}
        >
          <IconClock className={`h-3.5 w-3.5 ${lowTime ? "text-[#F59E0B]" : "text-[#0EA5E9]"}`} />
          <span>{formatSeconds(remainingSeconds)}</span>
        </div>
      </div>

      {/* Deterministic Step Bar */}
      <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-[#12182B]">
        <div
          className="h-full rounded-full bg-[#0EA5E9] transition-all duration-300"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      {/* Prompt */}
      <h2 className="mt-7 text-xl font-semibold leading-snug text-white sm:text-2xl">
        {currentQuestion.text}
      </h2>

      {currentQuestion.codeSnippet && (
        <pre className="mt-4 overflow-x-auto rounded-xl border border-[#3B4D7A]/32 bg-[#0F1426] p-4 font-mono text-xs leading-relaxed text-[#0EA5E9]">
          <code>{currentQuestion.codeSnippet}</code>
        </pre>
      )}

      {/* Option Selector */}
      <div className="mt-6 space-y-2.5">
        {currentQuestion.options.map((opt, idx) => {
          const isSelected = selectedAnswer === opt.text;
          return (
            <button
              key={opt.text}
              type="button"
              onClick={() => selectOption(currentQuestion.id, opt.text)}
              className={`group flex w-full cursor-pointer items-center justify-between gap-4 rounded-xl border p-4 text-left shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] transition-all ${
                isSelected
                  ? "border-[#0EA5E9]/85 bg-[#0EA5E9]/14 text-white shadow-[0_0_0_1px_rgba(14,165,233,0.22)]"
                  : "border-[#3B4D7A]/36 bg-[#0E1325]/90 text-[#F1F4F9]/88 hover:border-[#0EA5E9]/65 hover:bg-[#161E37] hover:text-white"
              }`}
            >
              <div className="flex items-center gap-3.5">
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-md font-mono text-xs font-bold ${
                    isSelected
                      ? "bg-[#0EA5E9] text-[#151B30]"
                      : "border border-[#3B4D7A]/42 bg-[#161D33] text-[#F1F4F9]/80 group-hover:border-[#0EA5E9]/60"
                  }`}
                >
                  {OPTION_KEYS[idx] || idx + 1}
                </span>
                <span className="text-sm font-medium sm:text-base">{opt.text}</span>
              </div>

              {isSelected && <IconCheck className="h-4 w-4 shrink-0 text-[#0EA5E9]" />}
            </button>
          );
        })}
      </div>

      {/* Pagination Footer */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[#3B4D7A]/26 pt-5">
        <button
          type="button"
          disabled={currentIndex === 0}
          onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
          className="btn-cyan-outline h-9 px-4 text-xs disabled:cursor-not-allowed disabled:opacity-40"
        >
          Previous
        </button>

        <span className="hidden font-mono text-[11px] text-[#F1F4F9]/50 sm:inline">
          1–{currentQuestion.options.length} choose · Enter next
        </span>

        <button
          type="button"
          disabled={!selectedAnswer}
          onClick={handleNextOrSubmit}
          className={`${isLast ? "btn-amber-cta" : "btn-cyan-solid"} h-10 px-5 text-xs disabled:cursor-not-allowed disabled:opacity-40`}
        >
          {isLast ? "Complete & Grade Evaluation" : "Next Question"}
          <IconArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
