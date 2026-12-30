"use client";

import { use, useState } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { mockAssessments } from "@/lib/mock-data/assessments";
import type { Certificate } from "@/lib/mock-data/certificates";
import { Quiz } from "@/components/assessments/Quiz";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import type { QuizReviewItem } from "@/types";
import {
  IconArrowLeft,
  IconArrowRight,
  IconAward,
  IconCheck,
  IconShieldCheck,
  IconX,
} from "@/components/ui/Icons";

function ScoreGaugeRing({ score, passed }: { score: number; passed: boolean }) {
  const radius = 44;
  const circumference = 2 * Math.PI * radius;
  const strokeOffset = circumference - (Math.min(100, Math.max(0, score)) / 100) * circumference;
  const strokeColor = passed ? "#0EA5E9" : "#F59E0B";

  return (
    <div className="relative flex h-28 w-28 shrink-0 items-center justify-center">
      <svg className="h-28 w-28 -rotate-90" viewBox="0 0 100 100" aria-hidden="true">
        <circle
          cx="50"
          cy="50"
          r={radius}
          fill="none"
          stroke="#151B30"
          strokeWidth="8"
        />
        <circle
          cx="50"
          cy="50"
          r={radius}
          fill="none"
          stroke={strokeColor}
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={strokeOffset}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-2xl font-bold tabular-nums text-white">{score}%</span>
        <span className="text-[10px] font-semibold uppercase tracking-wider text-[#F1F4F9]/65">
          {passed ? "Passed" : "Review"}
        </span>
      </div>
    </div>
  );
}

export default function AssessmentDetailPage({
  params,
}: {
  params: Promise<{ assessmentId: string }>;
}) {
  const { assessmentId } = use(params);
  const assessment = mockAssessments.find((a) => a.id === assessmentId);

  const [certificates, setCertificates] = useLocalStorage<Certificate[]>(
    "skillbridge_earned_certificates",
    []
  );
  const [result, setResult] = useState<{
    score: number;
    passed: boolean;
    review: QuizReviewItem[];
    verificationId: string | null;
  } | null>(null);
  const [quizKey, setQuizKey] = useState(0);

  if (!assessment) {
    notFound();
  }

  function handleQuizComplete(score: number, passed: boolean, review: QuizReviewItem[]) {
    let verificationId: string | null = null;
    if (passed && assessment) {
      verificationId = `SB-${assessment.id.slice(0, 6).toUpperCase()}-${Date.now().toString(36).toUpperCase()}`;
      const issuedDate = new Date().toISOString().split("T")[0];
      const skillName = assessment.title.replace(/\s*Assessment$/i, "").trim();

      const newCert: Certificate = {
        id: `cert_${Date.now()}`,
        userId: "local-candidate",
        assessmentId: assessment.id,
        skillName,
        score,
        issuedAt: issuedDate,
        verificationId,
      };

      setCertificates((prev) => [
        newCert,
        ...prev.filter((c) => c.assessmentId !== assessment.id),
      ]);
    }

    setResult({ score, passed, review, verificationId });
  }

  function handleRetake() {
    setResult(null);
    setQuizKey((k) => k + 1);
  }

  const existingCert = certificates.find((c) => c.assessmentId === assessment.id);

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        href="/assessments"
        className="inline-flex items-center gap-2 text-sm font-medium text-[#0EA5E9] transition-colors hover:text-white"
      >
        <IconArrowLeft className="h-4 w-4" />
        Back to Assessments
      </Link>

      <header className="mt-5 mb-8">
        <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0EA5E9]">
          <IconShieldCheck className="h-4 w-4" />
          Timed Technical Verification · Pass Threshold {assessment.passingScore}%
        </div>
        <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
          {assessment.title}
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-[#F1F4F9]/80">
          {assessment.description}
        </p>
      </header>

      {!result ? (
        <Quiz key={quizKey} assessment={assessment} onComplete={handleQuizComplete} />
      ) : (
        <div className="space-y-6">
          {/* Score & Credential Summary */}
          <section className="luxury-box p-7 sm:p-9">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-6">
                <ScoreGaugeRing score={result.score} passed={result.passed} />
                <div>
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-semibold ${
                      result.passed
                        ? "bg-[#0EA5E9] text-[#151B30]"
                        : "bg-[#F59E0B] text-[#151B30]"
                    }`}
                  >
                    {result.passed ? "Credential Unlocked" : "Threshold Not Met"}
                  </span>
                  <h2 className="mt-2 text-xl font-bold text-white sm:text-2xl">
                    {result.passed
                      ? "Verified Proficiency Confirmed"
                      : `Requires ${assessment.passingScore}% to Mint Certificate`}
                  </h2>
                  <p className="mt-1 text-sm text-[#F1F4F9]/75">
                    {result.passed
                      ? "Your result is recorded in your SkillBridge credential ledger."
                      : "Review missed concepts below and retake cleanly whenever ready."}
                  </p>
                </div>
              </div>
            </div>

            {result.verificationId && (
              <div className="mt-6 flex flex-col gap-4 rounded-xl border border-[#3B4D7A] bg-[#151B30] p-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                  <IconAward className="h-5 w-5 shrink-0 text-[#F59E0B]" />
                  <div>
                    <div className="text-xs text-[#F1F4F9]/65">Public Verification ID</div>
                    <div className="font-mono text-sm font-bold text-white">
                      {result.verificationId}
                    </div>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  <Link
                    href={`/verify/${result.verificationId}`}
                    className="btn-cyan-outline rounded-lg px-3.5 py-2 text-xs font-semibold"
                  >
                    Inspect Public Record
                  </Link>
                  <Link
                    href="/my-certificates"
                    className="btn-amber-cta inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold"
                  >
                    View My Certificates
                    <IconArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            )}

            {!result.passed && (
              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={handleRetake}
                  className="btn-amber-cta inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold"
                >
                  Retake Assessment
                  <IconArrowRight className="h-4 w-4" />
                </button>
                <Link
                  href="/courses"
                  className="btn-cyan-outline inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold"
                >
                  Study Curriculum First
                </Link>
              </div>
            )}
          </section>

          {/* Diagnostic Question Review */}
          <section className="luxury-box p-7 sm:p-9">
            <h3 className="border-b border-[#3B4D7A]/60 pb-3.5 text-base font-semibold text-white">
              Question-by-Question Breakdown
            </h3>
            <div className="mt-4 space-y-3">
              {result.review.map((item, idx) => (
                <div
                  key={item.question}
                  className="nested-box flex flex-col gap-2 p-4 sm:flex-row sm:items-start sm:justify-between"
                >
                  <div className="space-y-1">
                    <div className="text-xs font-semibold tabular-nums text-[#F1F4F9]/60">
                      Item {String(idx + 1).padStart(2, "0")}
                    </div>
                    <div className="text-sm font-medium text-white">{item.question}</div>
                    <div className="text-xs text-[#F1F4F9]/75">
                      Selected:{" "}
                      <span className={item.isCorrect ? "text-[#0EA5E9]" : "text-[#F59E0B]"}>
                        {item.chosen}
                      </span>
                      {!item.isCorrect && (
                        <>
                          {" "}
                          · Expected: <span className="text-[#0EA5E9]">{item.correct}</span>
                        </>
                      )}
                    </div>
                  </div>
                  <span
                    className={`inline-flex shrink-0 items-center gap-1 rounded-md px-2.5 py-1 text-xs font-semibold ${
                      item.isCorrect
                        ? "border border-[#0EA5E9]/40 bg-[#0EA5E9]/10 text-[#0EA5E9]"
                        : "border border-[#F59E0B]/40 bg-[#F59E0B]/10 text-[#F59E0B]"
                    }`}
                  >
                    {item.isCorrect ? (
                      <>
                        <IconCheck className="h-3.5 w-3.5" />
                        Correct
                      </>
                    ) : (
                      <>
                        <IconX className="h-3.5 w-3.5" />
                        Missed
                      </>
                    )}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {!result && existingCert && (
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#3B4D7A] bg-[#192038] px-5 py-3.5 text-xs text-[#F1F4F9]/80">
          <span>
            Prior passing score on record:{" "}
            <strong className="text-white">{existingCert.score}%</strong> (
            <span className="font-mono text-[#0EA5E9]">{existingCert.verificationId}</span>)
          </span>
          <Link href="/my-certificates" className="font-semibold text-[#0EA5E9] hover:text-white">
            View Certificate
          </Link>
        </div>
      )}
    </div>
  );
}
