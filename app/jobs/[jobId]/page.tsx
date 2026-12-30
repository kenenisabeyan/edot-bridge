import Link from "next/link";
import { notFound } from "next/navigation";
import { mockJobs } from "@/lib/mock-data/jobs";
import { OneClickApplyButton } from "@/components/jobs/OneClickApplyButton";
import {
  IconArrowLeft,
  IconArrowRight,
  IconAward,
  IconBuilding,
  IconCheck,
  IconClock,
  IconMapPin,
  IconShieldCheck,
} from "@/components/ui/Icons";

export default async function JobDetailPage({
  params,
}: {
  params: Promise<{ jobId: string }>;
}) {
  const { jobId } = await params;
  const job = mockJobs.find((j) => j.id === jobId);

  if (!job) {
    notFound();
  }

  const monogram = job.company
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() || "")
    .join("");

  const hasSalary =
    typeof job.salaryMin === "number" && typeof job.salaryMax === "number";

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

          <section className="luxury-box p-7 sm:p-9">
            <h2 className="border-b border-[#3B4D7A]/60 pb-3.5 text-lg font-semibold text-white">
              Role Mandate & Technical Scope
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#F1F4F9]/85">
              {job.description}
            </p>

            <h3 className="mt-8 text-sm font-semibold uppercase tracking-wider text-[#0EA5E9]">
              Required Technical Stack
            </h3>
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {job.requiredSkills.map((skill) => (
                <div
                  key={skill}
                  className="nested-box flex items-center gap-2.5 p-3.5 text-sm font-medium text-white"
                >
                  <IconCheck className="h-4 w-4 shrink-0 text-[#0EA5E9]" />
                  {skill}
                </div>
              ))}
            </div>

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
                Include your earned certificate ledger and interactive portfolio directly with your
                submission.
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
                Haven&apos;t taken an assessment yet? Earn a timestamped verification ID first.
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
