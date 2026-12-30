"use client";
import { useState, use } from "react";
import { notFound } from "next/navigation";
import { mockAssessments } from "@/lib/mock-data/assessments";
import type { Certificate } from "@/lib/mock-data/certificates";
import { Quiz } from "@/components/assessments/Quiz";
import { Button } from "@/components/ui/button";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import Link from "next/link";
import type { QuizReviewItem } from "@/types";

export default function AssessmentPage({ params }: { params: Promise<{ assessmentId: string }> }) {
  const { assessmentId } = use(params);
  const [earnedCerts, setEarnedCerts] = useLocalStorage<Certificate[]>(
    "skillbridge_earned_certificates",
    []
  );
  const [result, setResult] = useState<{
    score: number;
    passed: boolean;
    review: QuizReviewItem[];
    certCode: string;
  } | null>(null);
  const [showReview, setShowReview] = useState(false);

  const assessment = mockAssessments.find((a) => a.id === assessmentId);
  if (!assessment) return notFound();

  if (result) {
    return (
      <div style={{ backgroundColor: "#151B30", minHeight: "100vh", padding: "56px 24px 80px", color: "#F1F4F9" }}>
        <div style={{ maxWidth: 720, margin: "0 auto" }}>
          <div
            className="luxury-box"
            style={{
              padding: "48px 40px",
              textAlign: "center",
              position: "relative",
            }}
          >
            <div style={{ fontSize: 60, marginBottom: 16 }}>{result.passed ? "🏆" : "📚"}</div>

            <h1 style={{ color: "#FFFFFF", fontSize: 32, fontWeight: 900, margin: "0 0 8px", letterSpacing: "-0.02em" }}>
              {result.passed ? "Assessment Passed!" : "Assessment Completed"}
            </h1>

            <p style={{ color: "#F1F4F9", fontSize: 16, margin: "0 0 32px", opacity: 0.85 }}>
              {result.passed
                ? `Congratulations! You scored above the ${assessment.passingScore}% passing threshold.`
                : `You scored ${result.score}%. The passing threshold is ${assessment.passingScore}%.`}
            </p>

            {/* Score Ring */}
            <div style={{ display: "flex", justifyContent: "center", marginBottom: 36 }}>
              <div
                style={{
                  width: 150,
                  height: 150,
                  borderRadius: "50%",
                  border: `6px solid ${result.passed ? "#F59E0B" : "#3B4D7A"}`,
                  backgroundColor: "rgba(21, 27, 48, 0.8)",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: result.passed ? "0 0 24px rgba(245, 158, 11, 0.35)" : "0 4px 16px rgba(0,0,0,0.4)",
                }}
              >
                <span style={{ color: result.passed ? "#F59E0B" : "#FFFFFF", fontSize: 40, fontWeight: 900 }}>
                  {result.score}%
                </span>
                <span style={{ color: "#0EA5E9", fontSize: 12, fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.05em" }}>
                  Final Score
                </span>
              </div>
            </div>

            {/* Certificate Credential Badge */}
            {result.passed && (
              <div
                className="nested-box"
                style={{
                  padding: "24px 28px",
                  marginBottom: 36,
                  textAlign: "left",
                  border: "1px solid rgba(245, 158, 11, 0.35)",
                  background: "linear-gradient(135deg, rgba(245, 158, 11, 0.08) 0%, rgba(21, 27, 48, 0.9) 100%)",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                  <span style={{ color: "#F59E0B", fontWeight: 800, fontSize: 13, textTransform: "uppercase", letterSpacing: "0.06em" }}>
                    ✓ Verified Digital Credential
                  </span>
                  <span
                    style={{
                      backgroundColor: "rgba(14, 165, 233, 0.15)",
                      color: "#0EA5E9",
                      border: "1px solid rgba(14, 165, 233, 0.3)",
                      borderRadius: 6,
                      padding: "2px 8px",
                      fontWeight: 800,
                      fontSize: 12,
                    }}
                  >
                    ID: {result.certCode}
                  </span>
                </div>
                <p style={{ color: "#FFFFFF", fontWeight: 800, fontSize: 18, margin: "0 0 6px" }}>
                  {assessment.title}
                </p>
                <p style={{ color: "#F1F4F9", fontSize: 13.5, margin: 0, opacity: 0.8 }}>
                  Issued by SkillBridge Certification Authority • Automatically reflected on verified employer profile
                </p>
              </div>
            )}

            {/* Action Buttons */}
            <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap", marginBottom: 28 }}>
              {result.passed ? (
                <>
                  <Button asChild className="btn-amber-cta rounded-xl font-extrabold px-8 py-3.5">
                    <Link href="/my-certificates">View in My Certificates 🎓</Link>
                  </Button>
                  <Button asChild className="btn-cyan-outline rounded-xl font-bold px-6 py-3.5 border-none">
                    <Link href={`/verify/${result.certCode}`}>🛡️ Verify Public Seal</Link>
                  </Button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => setResult(null)}
                  className="btn-amber-cta"
                  style={{
                    borderRadius: 12,
                    padding: "14px 28px",
                    fontWeight: 800,
                    fontSize: 14,
                    cursor: "pointer",
                  }}
                >
                  🔄 Retake Assessment
                </button>
              )}

              <button
                type="button"
                onClick={() => setShowReview(!showReview)}
                className="nested-box"
                style={{
                  color: "#F1F4F9",
                  borderRadius: 12,
                  padding: "14px 24px",
                  fontWeight: 700,
                  fontSize: 14,
                  cursor: "pointer",
                  border: "1px solid rgba(59, 77, 122, 0.5)",
                }}
              >
                {showReview ? "Hide Answer Breakdown" : "Review Answers 🔍"}
              </button>
            </div>

            {showReview && (
              <div style={{ marginTop: 32, textAlign: "left", display: "flex", flexDirection: "column", gap: 16 }}>
                <h3 style={{ color: "#FFFFFF", fontSize: 18, fontWeight: 800, margin: "0 0 10px" }}>
                  Question-by-Question Breakdown
                </h3>
                {result.review.map((item, idx) => (
                  <div
                    key={idx}
                    className="nested-box"
                    style={{
                      borderRadius: 14,
                      border: `1.5px solid ${item.isCorrect ? "rgba(14, 165, 233, 0.5)" : "rgba(245, 158, 11, 0.4)"}`,
                      padding: "18px 20px",
                    }}
                  >
                    <p style={{ color: "#FFFFFF", fontWeight: 700, fontSize: 14.5, margin: "0 0 10px", lineHeight: 1.4 }}>
                      {idx + 1}. {item.question}
                    </p>
                    <div style={{ display: "flex", flexDirection: "column", gap: 6, fontSize: 13.5 }}>
                      <p style={{ margin: 0, color: item.isCorrect ? "#0EA5E9" : "#F1F4F9" }}>
                        <strong>Your answer:</strong> {item.chosen} {item.isCorrect ? "✅" : "❌"}
                      </p>
                      {!item.isCorrect && (
                        <p style={{ margin: 0, color: "#F59E0B", fontWeight: 700 }}>
                          <strong>Correct answer:</strong> {item.correct}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ backgroundColor: "#151B30", minHeight: "100vh", padding: "0 0 80px", color: "#F1F4F9" }}>
      <div
        style={{
          background: "linear-gradient(180deg, rgba(25, 32, 56, 0.95) 0%, rgba(21, 27, 48, 0.98) 100%)",
          borderBottom: "1px solid rgba(59, 77, 122, 0.4)",
          padding: "48px 24px 36px",
          position: "relative",
        }}
      >
        <div style={{ maxWidth: 840, margin: "0 auto" }}>
          <Link
            href="/assessments"
            style={{
              color: "#0EA5E9",
              textDecoration: "none",
              fontSize: 14,
              fontWeight: 700,
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              marginBottom: 18,
              padding: "6px 14px",
              borderRadius: 999,
              backgroundColor: "rgba(14, 165, 233, 0.1)",
              border: "1px solid rgba(14, 165, 233, 0.25)",
            }}
          >
            ← Back to Assessments
          </Link>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12, flexWrap: "wrap" }}>
            <span
              style={{
                backgroundColor: "#F59E0B",
                color: "#151B30",
                borderRadius: 999,
                padding: "4px 14px",
                fontSize: 12,
                fontWeight: 800,
              }}
            >
              Passing Score: {assessment.passingScore}%
            </span>
            <span style={{ color: "#F1F4F9", fontSize: 13, opacity: 0.75 }}>
              {assessment.questions.length} Questions • Verified Credential
            </span>
          </div>
          <h1 style={{ color: "#FFFFFF", fontSize: 32, fontWeight: 900, margin: "0 0 10px", letterSpacing: "-0.02em" }}>
            {assessment.title}
          </h1>
          <p style={{ color: "#F1F4F9", fontSize: 15, margin: 0, opacity: 0.85, lineHeight: 1.6 }}>
            {assessment.description}
          </p>
        </div>
      </div>

      <div style={{ maxWidth: 840, margin: "0 auto", padding: "40px 24px 0" }}>
        <Quiz
          assessment={assessment}
          onComplete={(score, passed, review) => {
            const certCode = `SB-${assessment.id.toUpperCase()}-${Date.now().toString(36).slice(-6).toUpperCase()}`;
            if (passed) {
              const newCert: Certificate = {
                id: `earned-${Date.now()}`,
                userId: "user1",
                assessmentId: assessment.id,
                skillName: assessment.title,
                score,
                issuedAt: new Date().toISOString().slice(0, 10),
                verificationId: certCode,
              };
              const alreadySaved = earnedCerts.some((c) => c.verificationId === certCode);
              if (!alreadySaved) {
                setEarnedCerts((prev) => [newCert, ...prev]);
              }
            }
            setResult({ score, passed, review, certCode });
          }}
        />
      </div>
    </div>
  );
}
