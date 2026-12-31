"use client";

import Link from "next/link";
import { mockJobs, type Job } from "@/lib/mock-data/jobs";
import type { Certificate } from "@/lib/mock-data/certificates";
import { computeJobSkillMatch } from "@/lib/skill-match";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { OneClickApplyButton } from "@/components/jobs/OneClickApplyButton";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import {
  IconArrowRight,
  IconAward,
  IconBookOpen,
  IconBuilding,
  IconCheck,
  IconClock,
  IconMapPin,
  IconShieldCheck,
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
        <div className="sb-panel p-10">
          <h1 className="sb-page-title text-2xl">Opening No Longer Active</h1>
          <p className="mt-2 text-sm text-[#F1F4F9]/70">
            This position may have closed or was removed from your employer workspace.
          </p>
          <Link href="/jobs" className="btn-amber-cta mt-6 h-10 px-5 text-xs">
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
      <Breadcrumbs
        items={[
          { label: "Jobs", href: "/jobs" },
          { label: `${job.title} · ${job.company}` },
        ]}
      />

      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Main Role Specification */}
        <div className="space-y-6 lg:col-span-8">
          <section className="sb-page-glow rounded-2xl border border-[#3B4D7A]/34 bg-[#141A30]/80 p-6 shadow-[inset_0_1px_0_rgba(241,244,249,0.08)] sm:p-7">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-xl border border-[#3B4D7A]/48 bg-gradient-to-br from-[#212B4F] to-[#11172B] font-mono text-base font-bold tracking-wider text-[#0EA5E9] shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]">
                  {monogram}
                </div>
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#0EA5E9]">
                    <IconBuilding className="h-3.5 w-3.5" />
                    <span>{job.company}</span>
                  </div>
                  <h1 className="sb-page-title mt-1 text-2xl sm:text-3xl">{job.title}</h1>
                </div>
              </div>

              <span className="rounded-md border border-[#3B4D7A]/42 bg-[#0E1325] px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-[#F1F4F9]/90">
                {job.type}
              </span>
            </div>

            <div className="mt-6 grid grid-cols-2 divide-y divide-[#3B4D7A]/28 overflow-hidden rounded-xl border border-[#3B4D7A]/36 bg-[#0E1325]/92 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              <div className="px-4 py-3.5">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-[#F1F4F9]/55">
                  Location
                </div>
                <div className="mt-1 flex items-center gap-1.5 text-sm font-semibold text-white">
                  <IconMapPin className="h-3.5 w-3.5 text-[#0EA5E9]" />
                  {job.location}
                </div>
              </div>
              <div className="px-4 py-3.5">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-[#F1F4F9]/55">
                  Compensation Band
                </div>
                <div className="mt-1 font-mono text-sm font-semibold tabular-nums text-[#F59E0B]">
                  {hasSalary
                    ? `${job.salaryMin?.toLocaleString()} - ${job.salaryMax?.toLocaleString()} ETB`
                    : "Competitive Package"}
                </div>
              </div>
              <div className="px-4 py-3.5">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-[#F1F4F9]/55">
                  Posted Date
                </div>
                <div className="mt-1 flex items-center gap-1.5 font-mono text-sm font-semibold tabular-nums text-white">
                  <IconClock className="h-3.5 w-3.5 text-[#0EA5E9]" />
                  {job.postedAt}
                </div>
              </div>
            </div>
          </section>

          {/* Live Personalized Skill Match Diagnostics */}
          <section className="sb-workbench">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#3B4D7A]/28 bg-[#0E1325] px-6 py-4">
              <div>
                <h2 className="text-base font-semibold text-white">
                  Personal Skill Readiness Analysis
                </h2>
                <p className="mt-0.5 text-xs text-[#F1F4F9]/65">
                  Evaluated from your completed coding labs, earned assessments, and portfolio tags.
                </p>
              </div>

              <span
                className={`rounded-md px-2.5 py-1 font-mono text-xs font-bold tabular-nums ${
                  match.score >= 67
                    ? "bg-[#0EA5E9] text-[#151B30]"
                    : "bg-[#F59E0B] text-[#151B30]"
                }`}
              >
                {match.score}% Skill Match
              </span>
            </div>

            <div className="p-6">
              <div className="flex flex-wrap gap-2.5">
                {job.requiredSkills.map((skill) => {
                  const matched = match.matchedSkills.includes(skill);
                  return (
                    <div
                      key={skill}
                      className={`inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-semibold ${
                        matched
                          ? "border-[#0EA5E9]/55 bg-[#0EA5E9]/12 text-white"
                          : "border-[#3B4D7A]/38 bg-[#0E1325] text-[#F1F4F9]/85"
                      }`}
                    >
                      {matched ? (
                        <IconCheck className="h-3.5 w-3.5 shrink-0 text-[#0EA5E9]" />
                      ) : (
                        <span className="h-1.5 w-1.5 rounded-full bg-[#F59E0B]" />
                      )}
                      <span className="font-mono">{skill}</span>
                    </div>
                  );
                })}
              </div>

              {match.missingSkills.length > 0 && (
                <div className="mt-5 flex flex-col gap-3 border-t border-[#3B4D7A]/22 pt-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="text-xs text-[#F1F4F9]/75">
                    Missing{" "}
                    <strong className="text-[#F59E0B]">{match.missingSkills.join(", ")}</strong>.
                    Complete a targeted lab or exam to raise your match score before applying.
                  </div>
                  <div className="flex shrink-0 flex-wrap gap-2">
                    {match.recommendedCourseId && (
                      <Link
                        href={`/courses/${match.recommendedCourseId}`}
                        className="btn-cyan-outline h-8 px-3 text-xs"
                      >
                        <IconBookOpen className="h-3.5 w-3.5" />
                        Study Skill
                      </Link>
                    )}
                    {match.recommendedAssessmentId && (
                      <Link
                        href={`/assessments/${match.recommendedAssessmentId}`}
                        className="btn-cyan-outline h-8 px-3 text-xs"
                      >
                        <IconAward className="h-3.5 w-3.5 text-[#F59E0B]" />
                        Verify Skill
                      </Link>
                    )}
                  </div>
                </div>
              )}
            </div>
          </section>

          <section className="sb-panel p-6 sm:p-7">
            <h2 className="border-b border-[#3B4D7A]/22 pb-3.5 text-base font-semibold text-white">
              Role Mandate &amp; Technical Deliverables
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#F1F4F9]/85 sm:text-base">
              {job.description}
            </p>

            {job.responsibilities && job.responsibilities.length > 0 && (
              <ul className="mt-6 space-y-2.5 border-t border-[#3B4D7A]/22 pt-5">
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

            <div className="mt-6 border-l-2 border-[#0EA5E9] pl-4">
              <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-[#0EA5E9]">
                <IconShieldCheck className="h-3.5 w-3.5" />
                Verified Applicant Screening Protocol
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[#F1F4F9]/70 sm:text-sm">
                Applications holding active SkillBridge verification IDs in overlapping modules
                skip initial keyword sorting and route straight to technical review.
              </p>
            </div>
          </section>
        </div>

        {/* Sticky Application Action Dossier */}
        <aside className="lg:col-span-4">
          <div className="sb-panel sticky top-24 space-y-6 p-6">
            <div>
              <h2 className="sb-card-title text-lg">Submit Application</h2>
              <p className="mt-1.5 text-xs leading-relaxed text-[#F1F4F9]/70">
                Attach your earned certificate ledger, portfolio skills, and match profile directly.
              </p>
            </div>

            <OneClickApplyButton
              jobId={job.id}
              jobTitle={job.title}
              company={job.company}
            />

            <div className="border-t border-[#3B4D7A]/22 pt-5">
              <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-[#F1F4F9]/75">
                <IconAward className="h-3.5 w-3.5 text-[#F59E0B]" />
                Boost Screening Signal
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[#F1F4F9]/65">
                Earn a timestamped verification ID across React, Python, JavaScript, or Full-Stack
                tracks.
              </p>
              <Link href="/assessments" className="btn-cyan-outline mt-3.5 h-9 w-full text-xs">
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
