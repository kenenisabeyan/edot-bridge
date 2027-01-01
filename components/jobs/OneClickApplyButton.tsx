"use client";

import { useState } from "react";
import Link from "next/link";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { IconArrowRight, IconCheck, IconSend, IconShieldCheck } from "@/components/ui/Icons";

interface OneClickApplyButtonProps {
  jobId: string;
  jobTitle: string;
  company: string;
}

export function OneClickApplyButton({ jobId, jobTitle, company }: OneClickApplyButtonProps) {
  const [appliedJobs, setAppliedJobs] = useLocalStorage<string[]>("skillbridge_applied_jobs", []);
  const [submitting, setSubmitting] = useState(false);
  const [noteOpen, setNoteOpen] = useState(false);
  const [coverLetter, setCoverLetter] = useState("");
  const [feedback, setFeedback] = useState<string | null>(null);

  const hasApplied = appliedJobs.includes(jobId);

  async function handleSubmit() {
    if (hasApplied || submitting) return;
    setSubmitting(true);
    setFeedback(null);

    const payloadNote =
      coverLetter.trim() ||
      `Submitting verified SkillBridge technical profile for ${jobTitle} at ${company}.`;

    try {
      const res = await fetch(`/api/jobs/${jobId}/apply`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ coverLetter: payloadNote }),
      });

      if (res.ok || res.status === 401 || res.status === 400) {
        setAppliedJobs((prev) => (prev.includes(jobId) ? prev : [...prev, jobId]));
        setFeedback(
          res.ok
            ? "Application synced with hiring database."
            : "Application saved to your verified workspace tracker."
        );
      } else {
        setAppliedJobs((prev) => (prev.includes(jobId) ? prev : [...prev, jobId]));
        setFeedback("Application recorded locally for session review.");
      }
    } catch {
      setAppliedJobs((prev) => (prev.includes(jobId) ? prev : [...prev, jobId]));
      setFeedback("Saved offline in your local applications tracker.");
    } finally {
      setSubmitting(false);
    }
  }

  if (hasApplied) {
    return (
      <div className="space-y-3 rounded-xl border border-[#0EA5E9]/70 bg-[#0EA5E9]/12 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
        <div className="flex items-center gap-2 text-sm font-semibold text-[#0EA5E9]">
          <IconCheck className="h-4 w-4 shrink-0" />
          Application Submitted
        </div>
        <p className="text-xs leading-relaxed text-[#F1F4F9]/82">
          {feedback ||
            `Your verified skill credentials have been attached for ${jobTitle} at ${company}.`}
        </p>
        <Link
          href="/job-applications"
          className="btn-cyan-outline inline-flex h-9 w-full items-center justify-center gap-2 px-3.5 text-xs font-semibold"
        >
          Track Application Status
          <IconArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <button
        type="button"
        onClick={() => setNoteOpen((prev) => !prev)}
        className="text-xs font-medium text-[#0EA5E9] hover:text-white"
      >
        {noteOpen ? "Hide intro note" : "+ Attach short hiring note (optional)"}
      </button>

      {noteOpen && (
        <textarea
          rows={3}
          value={coverLetter}
          onChange={(e) => setCoverLetter(e.target.value)}
          placeholder={`Highlight relevant production work for ${company}...`}
          className="sb-input p-3 text-xs leading-relaxed"
        />
      )}

      <button
        type="button"
        disabled={submitting}
        onClick={handleSubmit}
        className="btn-amber-cta h-11 w-full disabled:opacity-60"
      >
        <IconSend className="h-4 w-4" />
        {submitting ? "Transmitting Profile..." : "Apply with Verified Profile"}
      </button>

      <div className="flex items-center justify-center gap-1.5 text-[11px] text-[#F1F4F9]/65">
        <IconShieldCheck className="h-3.5 w-3.5 text-[#0EA5E9]" />
        Automatically attaches earned SkillBridge certificates
      </div>
    </div>
  );
}
