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
      <header className="luxury-box flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
        <div>
          <div className="inline-flex items-center gap-2 rounded-md border border-[#3B4D7A] bg-[#151B30] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#0EA5E9]">
            <IconBriefcase className="h-3.5 w-3.5" />
            Hiring Pipeline
          </div>
          <h1 className="mt-2.5 text-2xl font-bold text-white sm:text-3xl">Job Applications</h1>
          <p className="mt-1 text-sm text-[#F1F4F9]/75">
            Track submitted engineering roles along with live skill match verification status.
          </p>
        </div>

        <Link
          href="/jobs"
          className="btn-amber-cta inline-flex shrink-0 items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-semibold"
        >
          Browse Open Roles
          <IconArrowRight className="h-3.5 w-3.5" />
        </Link>
      </header>

      {appliedRoleDetails.length === 0 ? (
        <section className="luxury-box p-12 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-[#3B4D7A] bg-[#151B30] text-[#0EA5E9]">
            <IconBriefcase className="h-5 w-5" />
          </div>
          <h2 className="mt-4 text-lg font-semibold text-white">No submitted applications yet</h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-[#F1F4F9]/75">
            Inspect active positions on the Job Marketplace and apply with one click to attach
            your SkillBridge verification ID.
          </p>
          <Link
            href="/jobs"
            className="btn-cyan-outline mt-6 inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-semibold"
          >
            Explore Verified Positions
            <IconArrowRight className="h-3.5 w-3.5" />
          </Link>
        </section>
      ) : (
        <div className="space-y-4">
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
                className="luxury-box flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-center"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="inline-flex items-center gap-1 rounded-md bg-[#0EA5E9] px-2.5 py-0.5 text-xs font-semibold text-[#151B30]">
                      <IconCheck className="h-3.5 w-3.5" />
                      {hasCertBoost ? "Priority Verified Queue" : "Submitted"}
                    </span>
                    <span className="rounded-md border border-[#3B4D7A] bg-[#151B30] px-2.5 py-0.5 font-mono text-xs font-bold tabular-nums text-[#F59E0B]">
                      Match: {match.score}%
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs text-[#F1F4F9]/75">
                      <IconBuilding className="h-3.5 w-3.5 text-[#0EA5E9]" />
                      {job.company}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs text-[#F1F4F9]/65">
                      <IconMapPin className="h-3.5 w-3.5" />
                      {job.location}
                    </span>
                  </div>

                  <h2 className="mt-2 text-lg font-semibold text-white">{job.title}</h2>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {job.requiredSkills.map((s) => (
                      <span
                        key={s}
                        className="rounded border border-[#3B4D7A] bg-[#151B30] px-2 py-0.5 text-[11px] text-[#F1F4F9]/80"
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
                  <Link
                    href={`/jobs/${job.id}`}
                    className="btn-cyan-outline rounded-lg px-3.5 py-2 text-xs font-semibold"
                  >
                    Inspect Role
                  </Link>
                  <button
                    type="button"
                    onClick={() => withdrawApplication(job.id)}
                    className="inline-flex items-center gap-1 rounded-lg border border-[#3B4D7A] bg-[#151B30] px-3 py-2 text-xs font-medium text-[#F1F4F9]/75 transition-colors hover:border-[#F59E0B] hover:text-[#F59E0B]"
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
