"use client";

import Link from "next/link";
import { mockJobs, type Job } from "@/lib/mock-data/jobs";
import type { Certificate } from "@/lib/mock-data/certificates";
import { computeJobSkillMatch } from "@/lib/skill-match";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import {
  IconArrowRight,
  IconBriefcase,
  IconBuilding,
  IconCheck,
  IconMapPin,
  IconShieldCheck,
  IconX,
} from "@/components/ui/Icons";

export default function JobApplicationsPage() {
  const [appliedJobs, setAppliedJobs] = useLocalStorage<string[]>("skillbridge_applied_jobs", []);
  const [customJobs] = useLocalStorage<Job[]>("skillbridge_custom_jobs", []);
  const [completedLessons] = useLocalStorage<string[]>("skillbridge_completed_lessons", []);
  const [earnedCerts] = useLocalStorage<Certificate[]>("skillbridge_earned_certificates", []);
  const [portfolioDraft] = useLocalStorage<{ skills?: string }>(
    "skillbridge_portfolio_draft",
    {}
  );

  const allJobs: Job[] = [
    ...customJobs,
    ...mockJobs.filter((j) => !customJobs.some((c) => c.id === j.id)),
  ];

  const appliedRoleDetails = allJobs.filter((job) => appliedJobs.includes(job.id));

  function withdrawApplication(jobId: string) {
    setAppliedJobs((prev) => prev.filter((id) => id !== jobId));
  }

  return (
    <div className="space-y-6">
      <header className="sb-page-glow flex flex-col gap-4 rounded-2xl border border-[#3B4D7A]/34 bg-[#141A30]/80 p-6 shadow-[inset_0_1px_0_rgba(241,244,249,0.08)] sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="sb-kicker">
            <IconBriefcase className="h-3.5 w-3.5" />
            <span>Hiring Pipeline</span>
          </div>
          <h1 className="sb-page-title mt-2.5 text-2xl sm:text-3xl">Job Applications</h1>
          <p className="mt-1 text-sm text-[#F1F4F9]/75">
            Track submitted engineering roles along with live skill match verification status.
          </p>
        </div>

        <Link href="/jobs" className="btn-amber-cta h-10 shrink-0 px-5 text-xs">
          Browse Open Roles
          <IconArrowRight className="h-3.5 w-3.5" />
        </Link>
      </header>

      {appliedRoleDetails.length === 0 ? (
        <section className="sb-workbench p-12 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-[#3B4D7A]/42 bg-[#0E1325] text-[#0EA5E9] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
            <IconBriefcase className="h-5 w-5" />
          </div>
          <h2 className="sb-card-title mt-4 text-lg">No submitted applications yet</h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-[#F1F4F9]/72">
            Inspect active positions on the Job Marketplace and apply with one click to attach
            your SkillBridge verification ID.
          </p>
          <Link href="/jobs" className="btn-cyan-outline mt-6 h-9 px-5 text-xs">
            Explore Verified Positions
            <IconArrowRight className="h-3.5 w-3.5" />
          </Link>
        </section>
      ) : (
        <div className="sb-workbench divide-y divide-[#3B4D7A]/26">
          {appliedRoleDetails.map((job) => {
            const match = computeJobSkillMatch(
              job,
              completedLessons,
              earnedCerts,
              portfolioDraft?.skills
            );
            const hasCertBoost = earnedCerts.length > 0;

            return (
              <article
                key={job.id}
                className="flex flex-col justify-between gap-4 p-6 transition-colors hover:bg-[#161D33] sm:flex-row sm:items-center"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="inline-flex items-center gap-1 rounded bg-[#0EA5E9] px-2 py-0.5 text-xs font-semibold text-[#151B30]">
                      <IconCheck className="h-3 w-3" />
                      {hasCertBoost ? "Priority Verified Queue" : "Submitted"}
                    </span>
                    <span className="rounded border border-[#3B4D7A]/32 bg-[#161D33] px-2.5 py-0.5 font-mono text-xs font-bold tabular-nums text-[#F59E0B]">
                      Match: {match.score}%
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs text-[#F1F4F9]/75">
                      <IconBuilding className="h-3.5 w-3.5 text-[#0EA5E9]" />
                      {job.company}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs text-[#F1F4F9]/60">
                      <IconMapPin className="h-3.5 w-3.5" />
                      {job.location}
                    </span>
                  </div>

                  <h2 className="mt-2 text-lg font-semibold text-white">{job.title}</h2>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {job.requiredSkills.map((s) => (
                      <span
                        key={s}
                        className="rounded border border-[#3B4D7A]/28 bg-[#161D33] px-2 py-0.5 text-[11px] text-[#F1F4F9]/80"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                  {hasCertBoost && (
                    <div className="mt-2.5 inline-flex items-center gap-1.5 text-xs text-[#0EA5E9]">
                      <IconShieldCheck className="h-3.5 w-3.5" />
                      Verified certificate hash attached automatically
                    </div>
                  )}
                </div>

                <div className="flex shrink-0 items-center gap-2.5">
                  <Link href={`/jobs/${job.id}`} className="btn-cyan-outline h-8 px-3.5 text-xs">
                    Inspect Role
                  </Link>
                  <button
                    type="button"
                    onClick={() => withdrawApplication(job.id)}
                    className="btn-cyan-outline h-8 px-3 text-xs text-[#F1F4F9]/70 hover:border-[#F59E0B]/70 hover:text-[#F59E0B]"
                  >
                    <IconX className="h-3.5 w-3.5" />
                    Withdraw
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
