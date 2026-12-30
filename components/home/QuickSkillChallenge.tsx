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

  const currentQ = challengeQuestions.find((q) => q.topic === selectedTopic) || challengeQuestions[0];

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
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#F59E0B] mb-1">
            Interactive Assessment Sample
          </p>
          <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
            Test your readiness in 60 seconds
          </h3>
        </div>

        <div className="flex items-center gap-2.5">
          <div className="nested-box px-3.5 py-2 text-center">
            <span className="block text-[10px] font-bold uppercase text-[#F1F4F9]/60">Score</span>
            <span className="text-sm font-extrabold text-[#F59E0B] tabular-nums">+{score} XP</span>
          </div>
          <div className="nested-box px-3.5 py-2 text-center">
            <span className="block text-[10px] font-bold uppercase text-[#F1F4F9]/60">Streak</span>
            <span className="text-sm font-extrabold text-[#0EA5E9] inline-flex items-center gap-1 tabular-nums">
              <IconFlame size={13} />
              {streak}x
            </span>
          </div>
        </div>
      </div>

      <div className="nested-box p-1 inline-flex gap-1">
        {(["React", "JavaScript", "Python"] as const).map((topic) => (
          <button
            key={topic}
            type="button"
            onClick={() => resetChallenge(topic)}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              selectedTopic === topic
                ? "bg-[#0EA5E9] text-[#151B30] font-bold"
                : "text-[#F1F4F9]/75 hover:text-white"
            }`}
          >
            {topic}
          </button>
        ))}
      </div>

      <div className="nested-box p-6 space-y-5">
        <p className="text-base font-semibold text-white leading-snug">{currentQ.question}</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {currentQ.options.map((option, idx) => {
            let btnStyle =
              "bg-[#151B30] border-[#3B4D7A]/55 text-[#F1F4F9] hover:border-[#0EA5E9] hover:bg-[#192038]";
            if (isAnswered) {
              if (idx === currentQ.correctAnswer) {
                btnStyle = "bg-[#0EA5E9]/15 border-[#0EA5E9] text-white font-semibold";
              } else if (idx === selectedOption) {
                btnStyle = "bg-[#F59E0B]/15 border-[#F59E0B] text-[#F59E0B]";
              } else {
                btnStyle = "bg-[#151B30]/50 border-[#3B4D7A]/30 text-[#F1F4F9]/40";
              }
            }

            return (
              <button
                key={idx}
                type="button"
                disabled={isAnswered}
                onClick={() => handleSelect(idx)}
                className={`p-3.5 rounded-xl border text-left text-xs sm:text-sm font-medium transition-all flex items-start gap-3 cursor-pointer ${btnStyle}`}
              >
                <span className="w-5 h-5 rounded-md bg-[#192038] border border-[#3B4D7A]/60 flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5 font-mono">
                  {String.fromCharCode(65 + idx)}
                </span>
                <span>{option}</span>
              </button>
            );
          })}
        </div>

        {isAnswered && (
          <div className="p-4 rounded-xl bg-[#151B30] border border-[#3B4D7A]/60 text-xs sm:text-sm">
            <p
              className={`font-bold mb-1 inline-flex items-center gap-1.5 ${
                isCorrect ? "text-[#0EA5E9]" : "text-[#F59E0B]"
              }`}
            >
              {isCorrect && <IconCheck size={14} />}
              {isCorrect ? "Correct — +50 XP earned" : "Incorrect — review concept below"}
            </p>
            <p className="text-[#F1F4F9]/85 leading-relaxed">{currentQ.explanation}</p>
          </div>
        )}
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-1">
        <span className="text-xs text-[#F1F4F9]/65">
          Pass timed proctored exams at 70%+ to earn public verification IDs.
        </span>
        <Link
          href="/assessments"
          className="btn-amber-cta px-5 py-2.5 rounded-lg text-xs font-bold inline-flex items-center gap-1.5"
        >
          <span>Take Full Assessment</span>
          <IconArrowRight size={13} />
        </Link>
      </div>
    </div>
  );
}
