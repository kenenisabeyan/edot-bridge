"use client";

import Link from "next/link";
import type { Job } from "@/lib/mock-data/jobs";
import type { Certificate } from "@/lib/mock-data/certificates";
import { computeJobSkillMatch } from "@/lib/skill-match";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import {
  IconArrowRight,
  IconBuilding,
  IconCheck,
  IconClock,
  IconMapPin,
  IconShieldCheck,
} from "@/components/ui/Icons";

function formatType(type: Job["type"]) {
  switch (type) {
    case "full-time":
      return "Full-Time";
    case "part-time":
      return "Part-Time";
    case "contract":
      return "Contract";
    case "remote":
      return "Remote";
    default:
      return type;
  }
}

function getMonogram(company: string) {
  return company
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase() || "")
    .join("");
}

export function JobCard({ job }: { job: Job }) {
  const [completedLessons] = useLocalStorage<string[]>("skillbridge_completed_lessons", []);
  const [earnedCerts] = useLocalStorage<Certificate[]>("skillbridge_earned_certificates", []);
  const [portfolioDraft] = useLocalStorage<{ bio?: string; skills?: string }>(
    "skillbridge_portfolio_draft",
    {}
  );
  const [appliedJobs] = useLocalStorage<string[]>("skillbridge_applied_jobs", []);

  const match = computeJobSkillMatch(
    job,
    completedLessons,
    earnedCerts,
    portfolioDraft?.skills
  );
  const hasApplied = appliedJobs.includes(job.id);
  const hasSalary =
    typeof job.salaryMin === "number" && typeof job.salaryMax === "number";

  return (
    <article className="sb-card group flex h-full flex-col p-6">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3.5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px] border border-[#3B4D7A]/48 bg-gradient-to-br from-[#212B4F] to-[#11172B] font-mono text-xs font-bold tracking-wider text-[#0EA5E9] shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]">
            {getMonogram(job.company)}
          </div>
          <div>
            <div className="flex items-center gap-1.5 text-xs font-medium text-[#F1F4F9]/68">
              <IconBuilding className="h-3.5 w-3.5 text-[#0EA5E9]" />
              <span>{job.company}</span>
            </div>
            <h3 className="sb-card-title mt-0.5 transition-colors group-hover:text-[#0EA5E9]">
              {job.title}
            </h3>
          </div>
        </div>

        <span
          className={`shrink-0 rounded-md px-2.5 py-1 text-[11px] font-semibold ${
            job.type === "remote"
              ? "bg-[#0EA5E9] text-[#151B30]"
              : "border border-[#3B4D7A]/42 bg-[#0E1325] text-[#F1F4F9]/90"
          }`}
        >
          {formatType(job.type)}
        </span>
      </div>

      {/* Inline Skill Match Meter (Crisp Slot Bars When Cold-Start) */}
      <div className="mt-4 rounded-lg border border-[#3B4D7A]/28 bg-[#0E1325]/80 px-3.5 py-2.5">
        <div className="mb-2 flex items-center justify-between text-xs">
          <span className="font-medium text-[#F1F4F9]/72">
            {match.hasCandidateData ? "Live Skill Match" : "Verified Stack Gate"}
          </span>
          {match.hasCandidateData ? (
            <span
              className={`font-mono font-bold tabular-nums ${
                match.score >= 67 ? "text-[#0EA5E9]" : "text-[#F59E0B]"
              }`}
            >
              {match.score}%
            </span>
          ) : (
            <span className="font-mono text-[11px] font-semibold text-[#0EA5E9]">
              {job.requiredSkills.length} Core · ≥70% Pass
            </span>
          )}
        </div>
        {match.hasCandidateData ? (
          <div className="h-1.5 overflow-hidden rounded-full bg-[#192038]">
            <div
              className="h-full rounded-full transition-all"
              style={{
                width: `${Math.max(8, match.score)}%`,
                backgroundColor: match.score >= 67 ? "#0EA5E9" : "#F59E0B",
              }}
            />
          </div>
        ) : (
          <div className="grid grid-cols-3 gap-1.5" aria-hidden="true">
            {job.requiredSkills.slice(0, 3).map((s) => (
              <div
                key={s}
                className="h-1 rounded-full bg-[#3B4D7A]/38 transition-colors group-hover:bg-[#0EA5E9]/45"
              />
            ))}
          </div>
        )}
      </div>

      <p className="mt-4 flex-1 text-sm leading-relaxed text-[#F1F4F9]/75">
        {job.description}
      </p>

      {/* Stack Tags */}
      <div className="mt-4 flex flex-wrap gap-1.5">
        {job.requiredSkills.slice(0, 4).map((skill) => {
          const matched = match.matchedSkills.includes(skill);
          return (
            <span
              key={skill}
              className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-0.5 text-[11px] font-medium ${
                matched
                  ? "border-[#0EA5E9]/45 bg-[#0EA5E9]/10 text-[#0EA5E9]"
                  : "border-[#3B4D7A]/32 bg-[#12182B] text-[#F1F4F9]/80"
              }`}
            >
              {matched && <IconCheck className="h-3 w-3" />}
              {skill}
            </span>
          );
        })}
      </div>

      {/* Compensation & Location Spec Seam */}
      <div className="mt-5 grid grid-cols-2 divide-x divide-[#3B4D7A]/22 border-t border-[#3B4D7A]/22 pt-3.5 text-xs">
        <div className="flex items-center gap-1.5 pr-2 text-[#F1F4F9]/75">
          <IconMapPin className="h-3.5 w-3.5 shrink-0 text-[#0EA5E9]" />
          <span className="truncate">{job.location}</span>
        </div>
        <div className="flex items-center justify-end gap-1.5 pl-2 font-semibold tabular-nums text-white">
          <IconClock className="h-3.5 w-3.5 shrink-0 text-[#F59E0B]" />
          <span className="truncate">
            {hasSalary
              ? `${job.salaryMin?.toLocaleString()}-${job.salaryMax?.toLocaleString()} ETB`
              : "Competitive"}
          </span>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-[#3B4D7A]/22 pt-4">
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#F1F4F9]/65">
          {hasApplied ? (
            <span className="inline-flex items-center gap-1 font-semibold text-[#0EA5E9]">
              <IconCheck className="h-3.5 w-3.5" />
              Applied
            </span>
          ) : (
            <>
              <IconShieldCheck className="h-3.5 w-3.5 text-[#0EA5E9]" />
              Verified Priority
            </>
          )}
        </span>

        <Link href={`/jobs/${job.id}`} className="btn-cyan-outline h-8 px-3.5 text-xs">
          Inspect Role
          <IconArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>
    </article>
  );
}
