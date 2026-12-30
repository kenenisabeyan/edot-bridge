"use client";

import Link from "next/link";
import { mockJobs, type Job } from "@/lib/mock-data/jobs";
import type { Certificate } from "@/lib/mock-data/certificates";
import { computeJobSkillMatch } from "@/lib/skill-match";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { OneClickApplyButton } from "@/components/jobs/OneClickApplyButton";
import {
  IconArrowLeft,
  IconArrowRight,
  IconAward,
  IconBookOpen,
  IconBuilding,
  IconCheck,
  IconClock,
  IconMapPin,
  IconShieldCheck,
  IconX,
} from "@/components/ui/Icons";

export function JobDetailView({
  jobId,
  initialJob,
}: {
  jobId: string;
  initialJob: Job | null;
}) {
  const [customJobs] = useLocalStorage<Job[]>("skillbridge_custom_jobs", []);
  const [completedLessons] = useLocalStorage<string[]>("skillbridge_completed_lessons", []);
  const [earnedCerts] = useLocalStorage<Certificate[]>("skillbridge_earned_certificates", []);
  const [portfolioDraft] = useLocalStorage<{ skills?: string }>(
    "skillbridge_portfolio_draft",
    {}
  );

  const job =
    customJobs.find((j) => j.id === jobId) ||
    initialJob ||
    mockJobs.find((j) => j.id === jobId) ||
    null;

  if (!job) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <div className="luxury-box p-10">
          <h1 className="text-2xl font-bold text-white">Opening No Longer Active</h1>
          <p className="mt-2 text-sm text-[#F1F4F9]/75">
            This position may have closed or was removed from your employer workspace.
          </p>
          <Link
            href="/jobs"
            className="btn-amber-cta mt-6 inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-semibold"
          >
            Browse Open Positions
            <IconArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    );
  }

  const monogram = job.company
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() || "")
    .join("");

  const hasSalary =
    typeof job.salaryMin === "number" && typeof job.salaryMax === "number";

  const match = computeJobSkillMatch(
    job,
    completedLessons,
    earnedCerts,
    portfolioDraft?.skills
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        href="/jobs"
        className="inline-flex items-center gap-2 text-sm font-medium text-[#0EA5E9] transition-colors hover:text-white"
      >
        <IconArrowLeft className="h-4 w-4" />
        Back to Open Roles
      </Link>

      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Main Role Specification */}
        <div className="space-y-6 lg:col-span-8">
          <section className="luxury-box p-7 sm:p-9">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#3B4D7A] bg-[#151B30] text-lg font-bold tracking-wider text-[#0EA5E9]">
                  {monogram}
                </div>
                <div>
                  <div className="flex items-center gap-2 text-sm font-medium text-[#0EA5E9]">
                    <IconBuilding className="h-4 w-4" />
                    <span>{job.company}</span>
                  </div>
                  <h1 className="mt-1 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                    {job.title}
                  </h1>
                </div>
              </div>

              <span className="rounded-lg border border-[#3B4D7A] bg-[#151B30] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#F1F4F9]">
                {job.type}
              </span>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4 border-t border-[#3B4D7A]/60 pt-5 sm:grid-cols-3">
              <div>
                <div className="text-xs text-[#F1F4F9]/65">Location</div>
                <div className="mt-1 flex items-center gap-1.5 text-sm font-semibold text-white">
                  <IconMapPin className="h-4 w-4 text-[#0EA5E9]" />
                  {job.location}
                </div>
              </div>
              <div>
                <div className="text-xs text-[#F1F4F9]/65">Compensation Band</div>
                <div className="mt-1 text-sm font-semibold tabular-nums text-white">
                  {hasSalary
                    ? `${job.salaryMin?.toLocaleString()} - ${job.salaryMax?.toLocaleString()} ETB`
                    : "Competitive Package"}
                </div>
              </div>
              <div>
                <div className="text-xs text-[#F1F4F9]/65">Posted Date</div>
                <div className="mt-1 flex items-center gap-1.5 text-sm font-semibold tabular-nums text-white">
                  <IconClock className="h-4 w-4 text-[#F59E0B]" />
                  {job.postedAt}
                </div>
              </div>
            </div>
          </section>

          {/* Live Personalized Skill Match Diagnostics */}
          <section className="luxury-box p-7 sm:p-9">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#3B4D7A]/60 pb-4">
              <div>
                <h2 className="text-lg font-semibold text-white">
                  Personal Skill Readiness Analysis
                </h2>
                <p className="mt-0.5 text-xs text-[#F1F4F9]/70">
                  Evaluated from your completed coding labs, earned assessments, and portfolio tags.
                </p>
              </div>

              <span
                className={`rounded-lg px-3 py-1.5 font-mono text-sm font-bold tabular-nums ${
                  match.score >= 67
                    ? "bg-[#0EA5E9] text-[#151B30]"
                    : "bg-[#F59E0B] text-[#151B30]"
                }`}
              >
                {match.score}% Skill Match
              </span>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {job.requiredSkills.map((skill) => {
                const matched = match.matchedSkills.includes(skill);
                return (
                  <div
                    key={skill}
                    className={`nested-box flex items-center justify-between gap-2 p-3.5 text-sm font-medium ${
                      matched ? "border-[#0EA5E9]/50 text-white" : "text-[#F1F4F9]/75"
                    }`}
                  >
                    <span>{skill}</span>
                    {matched ? (
                      <IconCheck className="h-4 w-4 shrink-0 text-[#0EA5E9]" />
                    ) : (
                      <IconX className="h-4 w-4 shrink-0 text-[#F59E0B]" />
                    )}
                  </div>
                );
              })}
            </div>

            {match.missingSkills.length > 0 && (
              <div className="mt-5 flex flex-col gap-3 rounded-xl border border-[#3B4D7A] bg-[#151B30] p-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="text-xs text-[#F1F4F9]/80">
                  Missing{" "}
                  <strong className="text-[#F59E0B]">{match.missingSkills.join(", ")}</strong>.
                  Complete a targeted lab or exam to raise your match score before applying.
                </div>
                <div className="flex shrink-0 flex-wrap gap-2">
                  {match.recommendedCourseId && (
                    <Link
                      href={`/courses/${match.recommendedCourseId}`}
                      className="btn-cyan-outline inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold"
                    >
                      <IconBookOpen className="h-3.5 w-3.5" />
                      Study Skill
                    </Link>
                  )}
                  {match.recommendedAssessmentId && (
                    <Link
                      href={`/assessments/${match.recommendedAssessmentId}`}
                      className="btn-cyan-outline inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold"
                    >
                      <IconAward className="h-3.5 w-3.5 text-[#F59E0B]" />
                      Verify Skill
                    </Link>
                  )}
                </div>
              </div>
            )}
          </section>

          <section className="luxury-box p-7 sm:p-9">
            <h2 className="border-b border-[#3B4D7A]/60 pb-3.5 text-lg font-semibold text-white">
              Role Mandate &amp; Technical Deliverables
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#F1F4F9]/85">
              {job.description}
            </p>

            {job.responsibilities && job.responsibilities.length > 0 && (
              <ul className="mt-6 space-y-2.5 border-t border-[#3B4D7A]/60 pt-5">
                {job.responsibilities.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-[#F1F4F9]/80"
                  >
                    <IconCheck className="mt-1 h-4 w-4 shrink-0 text-[#0EA5E9]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-8 rounded-xl border border-[#3B4D7A] bg-[#151B30] p-5">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0EA5E9]">
                <IconShieldCheck className="h-4 w-4" />
                Verified Applicant Screening Protocol
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[#F1F4F9]/75">
                Applications holding active SkillBridge verification IDs in overlapping modules
                skip initial automated keyword sorting and route straight to technical review.
              </p>
            </div>
          </section>
        </div>

        {/* Sticky Application Action Dossier */}
        <aside className="lg:col-span-4">
          <div className="luxury-box sticky top-24 space-y-6 p-6 sm:p-7">
            <div>
              <h2 className="text-lg font-semibold text-white">Submit Application</h2>
              <p className="mt-1.5 text-xs leading-relaxed text-[#F1F4F9]/70">
                Attach your earned certificate ledger, portfolio skills, and match profile directly.
              </p>
            </div>

            <OneClickApplyButton
              jobId={job.id}
              jobTitle={job.title}
              company={job.company}
            />

            <div className="border-t border-[#3B4D7A]/60 pt-5">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#F1F4F9]/80">
                <IconAward className="h-4 w-4 text-[#F59E0B]" />
                Boost Screening Signal
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[#F1F4F9]/70">
                Earn a timestamped verification ID across React, Python, JavaScript, or Full-Stack
                tracks.
              </p>
              <Link
                href="/assessments"
                className="btn-cyan-outline mt-3 inline-flex w-full items-center justify-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold"
              >
                Earn Verified Skill ID
                <IconArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
