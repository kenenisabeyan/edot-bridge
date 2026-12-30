import Link from "next/link";
import type { Job } from "@/lib/mock-data/jobs";
import {
  IconArrowRight,
  IconBuilding,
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
  const hasSalary =
    typeof job.salaryMin === "number" && typeof job.salaryMax === "number";

  return (
    <article className="luxury-box group flex h-full flex-col p-6">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3.5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#3B4D7A] bg-[#151B30] text-sm font-bold tracking-wider text-[#0EA5E9]">
            {getMonogram(job.company)}
          </div>
          <div>
            <div className="flex items-center gap-1.5 text-xs font-medium text-[#F1F4F9]/75">
              <IconBuilding className="h-3.5 w-3.5 text-[#0EA5E9]" />
              <span>{job.company}</span>
            </div>
            <h3 className="mt-0.5 text-lg font-semibold leading-snug text-white transition-colors group-hover:text-[#0EA5E9]">
              {job.title}
            </h3>
          </div>
        </div>

        <span
          className={`shrink-0 rounded-md px-2.5 py-1 text-xs font-semibold ${
            job.type === "remote"
              ? "bg-[#0EA5E9] text-[#151B30]"
              : "border border-[#3B4D7A] bg-[#151B30] text-[#F1F4F9]/85"
          }`}
        >
          {formatType(job.type)}
        </span>
      </div>

      <p className="mt-4 flex-1 text-sm leading-relaxed text-[#F1F4F9]/80">
        {job.description}
      </p>

      {/* Verified Skill Tags */}
      <div className="mt-4 flex flex-wrap gap-1.5">
        {job.requiredSkills.slice(0, 4).map((skill) => (
          <span
            key={skill}
            className="rounded-md border border-[#3B4D7A]/80 bg-[#151B30] px-2.5 py-1 text-xs font-medium text-[#F1F4F9]/90"
          >
            {skill}
          </span>
        ))}
      </div>

      {/* Compensation & Location Spec Row */}
      <div className="mt-5 grid grid-cols-2 gap-3 rounded-xl border border-[#3B4D7A]/60 bg-[#151B30] p-3 text-xs">
        <div className="flex items-center gap-2 text-[#F1F4F9]/80">
          <IconMapPin className="h-3.5 w-3.5 shrink-0 text-[#0EA5E9]" />
          <span className="truncate">{job.location}</span>
        </div>
        <div className="flex items-center justify-end gap-1.5 font-semibold tabular-nums text-white">
          <IconClock className="h-3.5 w-3.5 shrink-0 text-[#F59E0B]" />
          <span>
            {hasSalary
              ? `${job.salaryMin?.toLocaleString()}-${job.salaryMax?.toLocaleString()} ETB`
              : "Competitive"}
          </span>
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-[#3B4D7A]/60 pt-4">
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#F1F4F9]/70">
          <IconShieldCheck className="h-3.5 w-3.5 text-[#0EA5E9]" />
          Verified Candidates Preferred
        </span>

        <Link
          href={`/jobs/${job.id}`}
          className="btn-cyan-outline inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold"
        >
          Inspect Role
          <IconArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>
    </article>
  );
}
