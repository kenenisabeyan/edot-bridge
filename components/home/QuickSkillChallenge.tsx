"use client";

import { useState } from "react";
import Link from "next/link";
import { IconArrowRight, IconCheck, IconFlame } from "@/components/ui/Icons";

interface Question {
  id: number;
  topic: "React" | "Python" | "JavaScript";
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

const challengeQuestions: Question[] = [
  {
    id: 1,
    topic: "React",
    question: "What happens when you pass an empty dependency array [] to useEffect in React?",
    options: [
      "The effect runs on every single re-render",
      "The effect runs only once when the component mounts",
      "The effect never runs",
      "The component throws a runtime compilation error",
    ],
    correctAnswer: 1,
    explanation:
      "An empty array [] tells React your effect depends on no reactive values, so it executes once on initial mount.",
  },
  {
    id: 2,
    topic: "JavaScript",
    question: "What is the output of typeof null in JavaScript?",
    options: ["'null'", "'undefined'", "'object'", "'boolean'"],
    correctAnswer: 2,
    explanation:
      "In JavaScript, typeof null === 'object' due to a historical behavior preserved for backwards compatibility.",
  },
  {
    id: 3,
    topic: "Python",
    question: "Which structure creates an immutable ordered sequence in Python?",
    options: ["List [1, 2, 3]", "Tuple (1, 2, 3)", "Dictionary {'a': 1}", "Set {1, 2, 3}"],
    correctAnswer: 1,
    explanation:
      "Tuples are immutable sequences in Python; once instantiated, their elements cannot be modified or resized.",
  },
];

export function QuickSkillChallenge() {
  const [selectedTopic, setSelectedTopic] = useState<"React" | "JavaScript" | "Python">("React");
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(1);

  const currentQ =
    challengeQuestions.find((q) => q.topic === selectedTopic) || challengeQuestions[0];

  const handleSelect = (idx: number) => {
    if (isAnswered) return;
    setSelectedOption(idx);
    setIsAnswered(true);
    if (idx === currentQ.correctAnswer) {
      setScore((prev) => prev + 50);
      setStreak((prev) => prev + 1);
    } else {
      setStreak(1);
    }
  };

  const resetChallenge = (topic: "React" | "JavaScript" | "Python") => {
    setSelectedTopic(topic);
    setSelectedOption(null);
    setIsAnswered(false);
  };

  const isCorrect = selectedOption === currentQ.correctAnswer;

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#F59E0B]">
            Interactive Assessment Sample
          </p>
          <h3 className="text-lg font-bold tracking-tight text-white sm:text-xl">
            Test your readiness in 60 seconds
          </h3>
        </div>

        <div className="flex items-center divide-x divide-[#3B4D7A]/32 rounded-[10px] border border-[#3B4D7A]/36 bg-[#0E1325]">
          <div className="px-4 py-2 text-center">
            <span className="block text-[10px] font-semibold uppercase tracking-wider text-[#F1F4F9]/55">
              Score
            </span>
            <span className="font-mono text-sm font-bold tabular-nums text-[#F59E0B]">
              +{score} XP
            </span>
          </div>
          <div className="px-4 py-2 text-center">
            <span className="block text-[10px] font-semibold uppercase tracking-wider text-[#F1F4F9]/55">
              Streak
            </span>
            <span className="inline-flex items-center gap-1 font-mono text-sm font-bold tabular-nums text-[#0EA5E9]">
              <IconFlame size={13} />
              {streak}x
            </span>
          </div>
        </div>
      </div>

      <div className="sb-segment-bar">
        {(["React", "JavaScript", "Python"] as const).map((topic) => (
          <button
            key={topic}
            type="button"
            onClick={() => resetChallenge(topic)}
            className={`sb-segment-item ${
              selectedTopic === topic ? "sb-segment-item-active" : "sb-segment-item-idle"
            }`}
          >
            {topic}
          </button>
        ))}
      </div>

      <div className="space-y-5 rounded-xl border border-[#3B4D7A]/36 bg-[#0E1325] p-6">
        <p className="text-base font-semibold leading-snug text-white">{currentQ.question}</p>

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {currentQ.options.map((option, idx) => {
            let btnStyle =
              "bg-[#161E37] border-[#3B4D7A]/38 text-[#F1F4F9]/90 hover:border-[#0EA5E9]/70 hover:bg-[#1B2544] hover:text-white";
            if (isAnswered) {
              if (idx === currentQ.correctAnswer) {
                btnStyle = "bg-[#0EA5E9]/14 border-[#0EA5E9]/75 text-white font-semibold";
              } else if (idx === selectedOption) {
                btnStyle = "bg-[#F59E0B]/14 border-[#F59E0B]/75 text-[#F59E0B]";
              } else {
                btnStyle = "bg-[#12182B]/60 border-[#3B4D7A]/22 text-[#F1F4F9]/42";
              }
            }

            return (
              <button
                key={idx}
                type="button"
                disabled={isAnswered}
                onClick={() => handleSelect(idx)}
                className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3.5 text-left text-xs font-medium shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] transition-all sm:text-sm ${btnStyle}`}
              >
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border border-[#3B4D7A]/45 bg-[#0E1325] font-mono text-[10px] font-bold">
                  {String.fromCharCode(65 + idx)}
                </span>
                <span>{option}</span>
              </button>
            );
          })}
        </div>

        {isAnswered && (
          <div className="flex flex-col justify-between gap-3 rounded-lg border border-[#0EA5E9]/32 bg-[#0EA5E9]/6 p-4 text-xs sm:flex-row sm:items-center sm:text-sm">
            <div>
              <p
                className={`mb-1 inline-flex items-center gap-1.5 font-bold ${
                  isCorrect ? "text-[#0EA5E9]" : "text-[#F59E0B]"
                }`}
              >
                {isCorrect && <IconCheck size={14} />}
                {isCorrect ? "Correct — +50 XP earned" : "Incorrect — review concept below"}
              </p>
              <p className="leading-relaxed text-[#F1F4F9]/82">{currentQ.explanation}</p>
            </div>

            <button
              type="button"
              onClick={() => resetChallenge(selectedTopic)}
              className="btn-cyan-outline h-8 shrink-0 px-3 text-xs"
            >
              Retry Item
            </button>
          </div>
        )}
      </div>

      <div className="flex flex-col items-center justify-between gap-4 border-t border-[#3B4D7A]/22 pt-4 sm:flex-row">
        <span className="text-xs text-[#F1F4F9]/60">
          Pass timed assessments at 70%+ to mint public verification IDs.
        </span>
        <Link href="/assessments" className="btn-amber-cta h-10 px-5">
          <span>Take Full Assessment</span>
          <IconArrowRight size={13} />
        </Link>
      </div>
    </div>
  );
}
