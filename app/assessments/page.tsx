"use client";

import { useState } from "react";
import Link from "next/link";
import { mockAssessments } from "@/lib/mock-data/assessments";
import type { Certificate } from "@/lib/mock-data/certificates";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { PageHeader } from "@/components/ui/PageHeader";
import { IconArrowRight, IconCheck, IconShieldCheck, IconTerminal } from "@/components/ui/Icons";

const TRACKS = ["All Exams", "Frontend", "Data & AI", "JavaScript", "Full-Stack"] as const;

export default function AssessmentsPage() {
  const [selectedTrack, setSelectedTrack] = useState<(typeof TRACKS)[number]>("All Exams");
  const [earnedCerts] = useLocalStorage<Certificate[]>("skillbridge_earned_certificates", []);

  const filtered = mockAssessments.filter(
    (a) => selectedTrack === "All Exams" || a.track === selectedTrack
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <PageHeader
        kicker="Technical Evaluation Engine"
        kickerIcon={<IconShieldCheck className="h-3.5 w-3.5" />}
        title="Skill Assessments &amp; Credential Issuance"
        subtitle="Complete timed architecture and code evaluations across Frontend, Python Analytics, JavaScript Runtime, and Full-Stack systems to unlock job match verification IDs."
        actions={
          <Link href="/verify" className="btn-cyan-outline h-10 px-5">
            <span>Inspect Public Registry</span>
            <IconArrowRight className="h-4 w-4" />
          </Link>
        }
        metrics={[
          {
            label: "Active Evaluations",
            value: `${mockAssessments.length} Domain Exams`,
            sublabel: "70% Minimum Pass Standard",
            accent: "cyan",
          },
          {
            label: "Earned Locally",
            value: `${earnedCerts.length} Credentials`,
            sublabel: "Syncs to Jobs & Resume Builder",
            accent: "amber",
          },
          {
            label: "Audit Format",
            value: "Public Hash ID",
            sublabel: "Itemized Answer Review Included",
          },
        ]}
      />

      {/* Segmented Track Filter */}
      <div className="sb-segment-bar">
        {TRACKS.map((track) => {
          const active = selectedTrack === track;
          return (
            <button
              key={track}
              type="button"
              onClick={() => setSelectedTrack(track)}
              className={`sb-segment-item ${
                active ? "sb-segment-item-active" : "sb-segment-item-idle"
              }`}
            >
              {track}
            </button>
          );
        })}
      </div>

      {/* Assessment Modules Grid */}
      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
        {filtered.map((assess) => {
          const totalPoints = assess.questions.reduce((sum, q) => sum + q.points, 0);
          const earned = earnedCerts.find((c) => c.assessmentId === assess.id);

          return (
            <article key={assess.id} className="sb-card group flex h-full flex-col overflow-hidden p-0">
              <div
                className={`h-1 w-full ${
                  earned
                    ? "bg-gradient-to-r from-[#0EA5E9] to-[#38BDF8]"
                    : "bg-gradient-to-r from-[#3B4D7A]/60 via-[#0EA5E9]/40 to-transparent transition-all group-hover:from-[#0EA5E9]"
                }`}
              />
              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <div className="flex items-center justify-between gap-2 border-b border-[#3B4D7A]/26 pb-4">
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#0EA5E9]">
                    <IconTerminal className="h-3.5 w-3.5" />
                    {assess.track} · {assess.skillTag}
                  </span>

                  {earned ? (
                    <span className="inline-flex items-center gap-1 rounded-md bg-[#0EA5E9] px-2.5 py-0.5 text-xs font-bold tabular-nums text-[#151B30]">
                      <IconCheck className="h-3.5 w-3.5" />
                      Passed {earned.score}%
                    </span>
                  ) : (
                    <span className="rounded-md border border-[#F59E0B]/35 bg-[#F59E0B]/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold tabular-nums text-[#F59E0B]">
                      Pass ≥ {assess.passingScore}%
                    </span>
                  )}
                </div>

                <h2 className="sb-card-title mt-5 text-xl transition-colors group-hover:text-[#0EA5E9]">
                  {assess.title}
                </h2>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#F1F4F9]/78">
                  {assess.description}
                </p>

                {/* Recessed 3-Column Spec Well */}
                <div className="mt-5 grid grid-cols-3 divide-x divide-[#3B4D7A]/28 rounded-lg border border-[#3B4D7A]/32 bg-[#0E1325]/90 px-4 py-3 text-xs">
                  <div className="pr-3">
                    <div className="text-[11px] text-[#F1F4F9]/55">Questions</div>
                    <div className="mt-0.5 font-mono font-semibold tabular-nums text-white">
                      {assess.questions.length} Items
                    </div>
                  </div>
                  <div className="px-3">
                    <div className="text-[11px] text-[#F1F4F9]/55">Weight</div>
                    <div className="mt-0.5 font-mono font-semibold tabular-nums text-white">
                      {totalPoints} pts
                    </div>
                  </div>
                  <div className="pl-3">
                    <div className="text-[11px] text-[#F1F4F9]/55">Window</div>
                    <div className="mt-0.5 font-mono font-semibold tabular-nums text-white">
                      {assess.durationMinutes} min
                    </div>
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#3B4D7A]/22 pt-4">
                  <span className="inline-flex items-center gap-1.5 text-xs text-[#F1F4F9]/68">
                    <IconCheck className="h-3.5 w-3.5 text-[#0EA5E9]" />
                    <span className="font-mono">
                      {earned ? earned.verificationId : "Instant Registry ID"}
                    </span>
                  </span>
                  <Link href={`/assessments/${assess.id}`} className="btn-amber-cta h-9 px-4 text-xs">
                    {earned ? "Retake Evaluation" : "Begin Evaluation"}
                    <IconArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
