"use client";

import Link from "next/link";
import { mockCourses } from "@/lib/mock-data/courses";
import { mockJobs } from "@/lib/mock-data/jobs";
import { mockCertificates, type Certificate } from "@/lib/mock-data/certificates";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import {
  IconArrowRight,
  IconAward,
  IconBookOpen,
  IconBriefcase,
  IconCheck,
  IconShieldCheck,
  IconTrendingUp,
} from "@/components/ui/Icons";

export default function DashboardOverviewPage() {
  const [completedLessons] = useLocalStorage<string[]>("skillbridge_completed_lessons", []);
  const [earnedCerts] = useLocalStorage<Certificate[]>("skillbridge_earned_certificates", []);
  const [appliedJobs] = useLocalStorage<string[]>("skillbridge_applied_jobs", []);

  const totalLessons = mockCourses.reduce((sum, c) => sum + c.lessons.length, 0);
  const completedCount = completedLessons.length;
  const overallProgress =
    totalLessons > 0 ? Math.min(100, Math.round((completedCount / totalLessons) * 100)) : 0;

  const totalCerts = earnedCerts.length > 0 ? earnedCerts.length : mockCertificates.length;
  const activeCertList = earnedCerts.length > 0 ? earnedCerts : mockCertificates;

  return (
    <div className="space-y-6">
      {/* Flush Workspace Overview Header + Hairline KPI Strip */}
      <section className="border-b border-[#3B4D7A]/24 pb-6">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="sb-kicker">
              <IconTrendingUp className="h-3.5 w-3.5" />
              <span>Workspace Telemetry</span>
            </div>
            <h1 className="sb-page-title mt-2 text-2xl sm:text-3xl">
              Candidate Command Center
            </h1>
            <p className="mt-1.5 text-sm text-[#F1F4F9]/70">
              Monitor coding lab progress, verification hashes, and skill-matched applications.
            </p>
          </div>

          <Link href="/courses/1/learn/l1" className="btn-amber-cta h-10 shrink-0 px-5">
            Resume Learning
            <IconArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* 4-Metric Hairline Strip */}
        <div className="mt-6 grid grid-cols-2 divide-y divide-[#3B4D7A]/28 overflow-hidden rounded-xl border border-[#3B4D7A]/36 bg-[#0E1325]/92 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] sm:grid-cols-4 sm:divide-x sm:divide-y-0">
          <div className="relative p-4 pl-5">
            <span className="absolute top-4 bottom-4 left-0 w-0.5 bg-[#3B4D7A]" />
            <div className="text-[11px] font-semibold uppercase tracking-[0.11em] text-[#F1F4F9]/55">
              Curriculum
            </div>
            <div className="mt-1 font-mono text-2xl font-bold tabular-nums text-white">
              {overallProgress}%
            </div>
          </div>
          <div className="relative p-4 pl-5">
            <span className="absolute top-4 bottom-4 left-0 w-0.5 bg-[#0EA5E9]" />
            <div className="text-[11px] font-semibold uppercase tracking-[0.11em] text-[#F1F4F9]/55">
              Labs Passed
            </div>
            <div className="mt-1 font-mono text-2xl font-bold tabular-nums text-[#0EA5E9]">
              {completedCount}/{totalLessons}
            </div>
          </div>
          <div className="relative p-4 pl-5">
            <span className="absolute top-4 bottom-4 left-0 w-0.5 bg-[#F59E0B]" />
            <div className="text-[11px] font-semibold uppercase tracking-[0.11em] text-[#F1F4F9]/55">
              Credentials
            </div>
            <div className="mt-1 font-mono text-2xl font-bold tabular-nums text-[#F59E0B]">
              {totalCerts}
            </div>
          </div>
          <div className="relative p-4 pl-5">
            <span className="absolute top-4 bottom-4 left-0 w-0.5 bg-[#3B4D7A]" />
            <div className="text-[11px] font-semibold uppercase tracking-[0.11em] text-[#F1F4F9]/55">
              Applications
            </div>
            <div className="mt-1 font-mono text-2xl font-bold tabular-nums text-white">
              {appliedJobs.length}
            </div>
          </div>
        </div>
      </section>

      {/* Dual Operational Panels */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Track Progress List */}
        <section className="sb-workbench lg:col-span-7">
          <div className="flex items-center justify-between border-b border-[#3B4D7A]/24 bg-[#12182B] px-6 py-4">
            <h2 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-white">
              <IconBookOpen className="h-4 w-4 text-[#0EA5E9]" />
              Active Curriculum Tracks
            </h2>
            <Link href="/my-courses" className="text-xs font-semibold text-[#0EA5E9] hover:text-white">
              View All →
            </Link>
          </div>

          <div className="divide-y divide-[#3B4D7A]/22">
            {mockCourses.map((course) => {
              const doneCount = course.lessons.filter((l) =>
                completedLessons.includes(`${course.id}:${l.id}`)
              ).length;
              const pct = Math.round((doneCount / course.lessons.length) * 100);
              const nextLesson =
                course.lessons.find(
                  (l) => !completedLessons.includes(`${course.id}:${l.id}`)
                ) || course.lessons[0];

              return (
                <div key={course.id} className="p-5">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <div className="text-sm font-semibold text-white">{course.title}</div>
                      <div className="mt-0.5 text-xs tabular-nums text-[#F1F4F9]/60">
                        {doneCount} of {course.lessons.length} labs complete
                      </div>
                    </div>
                    <Link
                      href={`/courses/${course.id}/learn/${nextLesson.id}`}
                      className="btn-cyan-outline h-8 shrink-0 px-3 text-xs"
                    >
                      {pct === 100 ? "Review" : "Open"}
                    </Link>
                  </div>
                  <div className="mt-3 flex items-center gap-3">
                    <div className="h-2 flex-1 overflow-hidden rounded-full border border-[#3B4D7A]/32 bg-[#0E1325]">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#0EA5E9] to-[#38BDF8] transition-all"
                        style={{ width: `${Math.max(pct, doneCount > 0 ? 6 : 0)}%` }}
                      />
                    </div>
                    <span className="font-mono text-[11px] font-semibold tabular-nums text-[#F1F4F9]/65">
                      {pct}%
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Verified Ledger & Priority Jobs */}
        <div className="space-y-6 lg:col-span-5">
          <section className="sb-workbench">
            <div className="flex items-center justify-between border-b border-[#3B4D7A]/24 bg-[#12182B] px-6 py-4">
              <h2 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-white">
                <IconAward className="h-4 w-4 text-[#F59E0B]" />
                Verification IDs
              </h2>
              <Link
                href="/my-certificates"
                className="text-xs font-semibold text-[#0EA5E9] hover:text-white"
              >
                All Badges →
              </Link>
            </div>

            <div className="divide-y divide-[#3B4D7A]/22">
              {activeCertList.slice(0, 2).map((cert) => (
                <div key={cert.verificationId} className="flex items-center justify-between p-4 px-6">
                  <div>
                    <div className="text-sm font-semibold text-white">{cert.skillName}</div>
                    <div className="mt-0.5 font-mono text-xs text-[#0EA5E9]">
                      {cert.verificationId}
                    </div>
                  </div>
                  <Link
                    href={`/verify/${cert.verificationId}`}
                    className="btn-cyan-outline h-8 px-3 text-xs"
                  >
                    <IconShieldCheck className="h-3.5 w-3.5 text-[#0EA5E9]" />
                    Verify
                  </Link>
                </div>
              ))}
            </div>
          </section>

          <section className="sb-workbench">
            <div className="flex items-center justify-between border-b border-[#3B4D7A]/24 bg-[#12182B] px-6 py-4">
              <h2 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-white">
                <IconBriefcase className="h-4 w-4 text-[#0EA5E9]" />
                Recommended Openings
              </h2>
              <Link href="/jobs" className="text-xs font-semibold text-[#0EA5E9] hover:text-white">
                Browse All →
              </Link>
            </div>

            <div className="divide-y divide-[#3B4D7A]/22">
              {mockJobs.slice(0, 2).map((job) => {
                const applied = appliedJobs.includes(job.id);
                return (
                  <Link
                    key={job.id}
                    href={`/jobs/${job.id}`}
                    className="flex items-center justify-between px-6 py-4 transition-colors hover:bg-[#192038]/60"
                  >
                    <div>
                      <div className="text-sm font-semibold text-white">{job.title}</div>
                      <div className="text-xs text-[#F1F4F9]/60">
                        {job.company} · {job.location}
                      </div>
                    </div>
                    {applied ? (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#0EA5E9]">
                        <IconCheck className="h-3.5 w-3.5" />
                        Applied
                      </span>
                    ) : (
                      <IconArrowRight className="h-4 w-4 text-[#F1F4F9]/55" />
                    )}
                  </Link>
                );
              })}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
