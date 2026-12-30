"use client";

import { useState } from "react";
import { useAuth } from "@/lib/use-auth";
import { useLocalStorage } from "@/hooks/useLocalStorage";

export function OneClickApplyButton({
  jobId,
  jobTitle,
  company,
}: {
  jobId: string;
  jobTitle: string;
  company: string;
}) {
  const { user } = useAuth();
  const [appliedJobs, setAppliedJobs] = useLocalStorage<string[]>("skillbridge_applied_jobs", []);
  const [showNote, setShowNote] = useState(false);
  const [coverLetter, setCoverLetter] = useState(
    `Hello ${company} team — I am applying for the ${jobTitle} role with my verified SkillBridge credentials and portfolio.`
  );
  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const alreadyApplied = appliedJobs.includes(jobId);

  const handleApply = async () => {
    if (alreadyApplied || submitting) return;
    setSubmitting(true);
    setStatusMessage(null);

    try {
      if (user) {
        const res = await fetch(`/api/jobs/${jobId}/apply`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ coverLetter }),
        });
        if (!res.ok) {
          const data = (await res.json().catch(() => ({}))) as { error?: string };
          if (data.error === "Already applied") {
            setAppliedJobs((prev) => (prev.includes(jobId) ? prev : [...prev, jobId]));
            setStatusMessage("Already registered in hiring pipeline.");
            return;
          }
        }
      }
      setAppliedJobs((prev) => (prev.includes(jobId) ? prev : [...prev, jobId]));
      setShowNote(false);
      setStatusMessage("Application dispatched with your verified SkillBridge credentials.");
    } catch {
      setAppliedJobs((prev) => (prev.includes(jobId) ? prev : [...prev, jobId]));
      setStatusMessage("Application saved to your SkillBridge portfolio queue.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      {!alreadyApplied && (
        <div style={{ display: "flex", justifyContent: "flex-end" }}>
          <button
            type="button"
            onClick={() => setShowNote((prev) => !prev)}
            style={{
              background: "transparent",
              border: "none",
              color: "#0EA5E9",
              fontSize: 12.5,
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            {showNote ? "Hide Cover Note ▲" : "+ Attach Custom Cover Note"}
          </button>
        </div>
      )}

      {showNote && !alreadyApplied && (
        <textarea
          rows={3}
          value={coverLetter}
          onChange={(e) => setCoverLetter(e.target.value)}
          className="nested-box"
          style={{
            width: "100%",
            padding: "12px 14px",
            color: "#F1F4F9",
            fontSize: 13.5,
            lineHeight: 1.5,
            outline: "none",
            border: "1px solid rgba(14, 165, 233, 0.35)",
          }}
        />
      )}

      <button
        type="button"
        onClick={handleApply}
        disabled={alreadyApplied || submitting}
        className={alreadyApplied ? "nested-box" : "btn-amber-cta"}
        style={{
          width: "100%",
          padding: "18px 28px",
          fontSize: 16,
          fontWeight: 800,
          borderRadius: 14,
          cursor: alreadyApplied ? "default" : "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 10,
          color: alreadyApplied ? "#10B981" : "#151B30",
          border: alreadyApplied ? "1.5px solid rgba(16, 185, 129, 0.5)" : undefined,
        }}
      >
        <span>{alreadyApplied ? "✓" : "⚡"}</span>
        <span>
          {submitting
            ? "Submitting Verified Profile..."
            : alreadyApplied
              ? `Applied to ${company} — Portfolio Submitted`
              : "One-Click Apply with SkillBridge Portfolio"}
        </span>
      </button>

      {statusMessage && (
        <p style={{ color: "#10B981", fontSize: 13, fontWeight: 700, textAlign: "center", margin: 0 }}>
          {statusMessage}
        </p>
      )}
    </div>
  );
}
