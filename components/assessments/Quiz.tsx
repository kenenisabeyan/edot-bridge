"use client";
import { useState, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Assessment } from "@/lib/mock-data/assessments";

interface QuizProps {
  assessment: Assessment;
  onComplete: (score: number, passed: boolean, review: { question: string; chosen: string; correct: string; isCorrect: boolean }[]) => void;
}

export function Quiz({ assessment, onComplete }: QuizProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<{ [key: string]: string }>({});
  const [submitted, setSubmitted] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(300); // 5 min timer

  const question = assessment.questions[currentQuestion];
  const isLast = currentQuestion === assessment.questions.length - 1;
  const progress = ((currentQuestion + 1) / assessment.questions.length) * 100;

  const handleSubmit = useCallback(() => {
    let totalPoints = 0;
    let earnedPoints = 0;
    const reviewData: { question: string; chosen: string; correct: string; isCorrect: boolean }[] = [];

    assessment.questions.forEach((q) => {
      totalPoints += q.points;
      const userAnswer = answers[q.id] || "No answer selected";
      const correctOption = q.options.find((opt) => opt.isCorrect);
      const isCorrect = correctOption ? userAnswer === correctOption.text : false;
      if (isCorrect) {
        earnedPoints += q.points;
      }
      reviewData.push({
        question: q.text,
        chosen: userAnswer,
        correct: correctOption?.text || "",
        isCorrect,
      });
    });

    const score = totalPoints > 0 ? Math.round((earnedPoints / totalPoints) * 100) : 0;
    const passed = score >= assessment.passingScore;
    setSubmitted(true);
    onComplete(score, passed, reviewData);
  }, [answers, assessment.passingScore, assessment.questions, onComplete]);

  useEffect(() => {
    if (submitted) return;
    const interval = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          handleSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [submitted, handleSubmit]);

  const handleAnswer = (value: string) => {
    setAnswers({ ...answers, [question.id]: value });
  };

  const handleNext = () => {
    if (isLast) {
      handleSubmit();
    } else {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  if (submitted) return null;

  const formatTimer = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remaining = secs % 60;
    return `${mins}:${remaining < 10 ? "0" : ""}${remaining}`;
  };

  return (
    <div
      className="luxury-box"
      style={{
        overflow: "hidden",
        position: "relative"
      }}
    >
      {/* Top Header with Progress and Timer */}
      <div
        style={{
          background: "linear-gradient(90deg, rgba(25, 32, 56, 0.9) 0%, rgba(21, 27, 48, 0.95) 100%)",
          padding: "18px 26px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderBottom: "1px solid rgba(59, 77, 122, 0.4)"
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ color: "#0EA5E9", fontWeight: 800, fontSize: 14, letterSpacing: "0.02em" }}>
            Question {currentQuestion + 1} of {assessment.questions.length}
          </span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ color: "#F1F4F9", fontSize: 13, opacity: 0.75 }}>Time Remaining:</span>
          <span
            style={{
              backgroundColor: secondsLeft < 60 ? "#F59E0B" : "rgba(14, 165, 233, 0.15)",
              color: secondsLeft < 60 ? "#151B30" : "#0EA5E9",
              border: `1px solid ${secondsLeft < 60 ? "#F59E0B" : "rgba(14, 165, 233, 0.4)"}`,
              borderRadius: 8,
              padding: "4px 12px",
              fontSize: 13,
              fontWeight: 800
            }}
          >
            ⏱ {formatTimer(secondsLeft)}
          </span>
        </div>
      </div>

      {/* Progress bar recessed slot */}
      <div style={{ height: 6, backgroundColor: "rgba(0, 0, 0, 0.4)" }}>
        <div
          style={{
            height: "100%",
            backgroundColor: "#0EA5E9",
            width: `${progress}%`,
            transition: "width 0.4s ease",
            boxShadow: "0 0 10px rgba(14, 165, 233, 0.8)"
          }}
        />
      </div>

      <div style={{ padding: "34px 30px" }}>
        {/* Question Text */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 18, marginBottom: 26 }}>
          <h2 style={{ color: "#FFFFFF", fontSize: 21, fontWeight: 800, margin: 0, lineHeight: 1.45, letterSpacing: "-0.01em" }}>
            {question.text}
          </h2>
          <span
            style={{
              backgroundColor: "rgba(245, 158, 11, 0.15)",
              border: "1px solid rgba(245, 158, 11, 0.35)",
              color: "#F59E0B",
              borderRadius: 999,
              padding: "4px 14px",
              fontSize: 12,
              fontWeight: 800,
              flexShrink: 0
            }}
          >
            {question.points} pts
          </span>
        </div>

        {/* Options List */}
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {question.options.map((opt, idx) => {
            const isSelected = answers[question.id] === opt.text;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => handleAnswer(opt.text)}
                style={{
                  width: "100%",
                  textAlign: "left",
                  padding: "16px 20px",
                  borderRadius: 14,
                  border: isSelected ? "2px solid #0EA5E9" : "1px solid rgba(59, 77, 122, 0.5)",
                  backgroundColor: isSelected ? "rgba(14, 165, 233, 0.14)" : "rgba(21, 27, 48, 0.7)",
                  boxShadow: isSelected ? "0 0 16px rgba(14, 165, 233, 0.25)" : "none",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: 16,
                  transition: "all 0.18s ease"
                }}
              >
                <span
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 13,
                    fontWeight: 800,
                    backgroundColor: isSelected ? "#0EA5E9" : "rgba(59, 77, 122, 0.35)",
                    color: isSelected ? "#151B30" : "#F1F4F9",
                    border: `1.5px solid ${isSelected ? "#0EA5E9" : "rgba(59, 77, 122, 0.6)"}`,
                    flexShrink: 0,
                    transition: "all 0.18s ease"
                  }}
                >
                  {String.fromCharCode(65 + idx)}
                </span>
                <span style={{ color: isSelected ? "#FFFFFF" : "#F1F4F9", fontSize: 15, fontWeight: isSelected ? 700 : 500, lineHeight: 1.5 }}>
                  {opt.text}
                </span>
              </button>
            );
          })}
        </div>

        {/* Navigation Action */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 34 }}>
          <button
            type="button"
            onClick={() => setCurrentQuestion(Math.max(0, currentQuestion - 1))}
            disabled={currentQuestion === 0}
            style={{
              backgroundColor: "transparent",
              color: currentQuestion === 0 ? "#3B4D7A" : "#0EA5E9",
              border: "none",
              fontWeight: 700,
              fontSize: 14,
              cursor: currentQuestion === 0 ? "not-allowed" : "pointer",
              opacity: currentQuestion === 0 ? 0.35 : 1,
              padding: "8px 12px",
              borderRadius: 8,
              transition: "all 0.2s"
            }}
          >
            ← Previous Question
          </button>

          <Button
            onClick={handleNext}
            disabled={!answers[question.id]}
            className="btn-amber-cta rounded-xl font-extrabold px-8 py-3.5 text-sm disabled:opacity-40"
            style={{ cursor: answers[question.id] ? "pointer" : "not-allowed" }}
          >
            {isLast ? "Complete & Submit Assessment 🚀" : "Next Question →"}
          </Button>
        </div>
      </div>
    </div>
  );
}
