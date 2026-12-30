import Link from "next/link";
import { mockAssessments } from "@/lib/mock-data/assessments";
import {
  IconArrowRight,
  IconAward,
  IconCheck,
  IconClock,
  IconShieldCheck,
  IconTerminal,
} from "@/components/ui/Icons";

export default function AssessmentsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header Architecture */}
      <section className="luxury-box p-8 sm:p-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <div className="mb-3 inline-flex items-center gap-2 rounded-md border border-[#3B4D7A] bg-[#151B30] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#0EA5E9]">
              <IconShieldCheck className="h-3.5 w-3.5" />
              Technical Evaluation Engine
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Skill Assessments & Credential Issuance
            </h1>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#F1F4F9]/80">
              Complete standardized evaluations to prove real implementation fluency. Passing scores
              immediately mint a public verification ID auditable by employers.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
            <Link
              href="/verify"
              className="btn-cyan-outline inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold"
            >
              Inspect Public Registry
              <IconArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Hairline Standards Strip */}
        <div className="mt-8 grid grid-cols-1 divide-y divide-[#3B4D7A]/60 rounded-xl border border-[#3B4D7A]/70 bg-[#151B30]/90 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          <div className="flex items-center gap-3 px-5 py-4">
            <IconTerminal className="h-5 w-5 shrink-0 text-[#0EA5E9]" />
            <div>
              <div className="text-lg font-bold tabular-nums text-white">70% Passing Standard</div>
              <div className="text-xs text-[#F1F4F9]/70">Zero-Guessing Deterministic Scoring</div>
            </div>
          </div>
          <div className="flex items-center gap-3 px-5 py-4">
            <IconAward className="h-5 w-5 shrink-0 text-[#F59E0B]" />
            <div>
              <div className="text-lg font-bold text-white">Instant SVG Certificate</div>
              <div className="text-xs text-[#F1F4F9]/70">Unique Cryptographic-Style Hash ID</div>
            </div>
          </div>
          <div className="flex items-center gap-3 px-5 py-4">
            <IconClock className="h-5 w-5 shrink-0 text-[#0EA5E9]" />
            <div>
              <div className="text-lg font-bold text-white">Timed Session Tracking</div>
              <div className="text-xs text-[#F1F4F9]/70">Full Question-by-Question Review</div>
            </div>
          </div>
        </div>
      </section>

      {/* Assessment Modules Grid */}
      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {mockAssessments.map((assess) => {
          const totalPoints = assess.questions.reduce((sum, q) => sum + q.points, 0);
          return (
            <article key={assess.id} className="luxury-box flex h-full flex-col p-6 sm:p-7">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-md border border-[#3B4D7A] bg-[#151B30] px-2.5 py-1 text-xs font-semibold text-[#0EA5E9]">
                  <IconTerminal className="h-3.5 w-3.5" />
                  Skill Exam
                </span>
                <span className="text-xs font-semibold tabular-nums text-[#F59E0B]">
                  Pass: {assess.passingScore}%
                </span>
              </div>

              <h2 className="mt-4 text-xl font-semibold text-white">{assess.title}</h2>
              <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#F1F4F9]/80">
                {assess.description}
              </p>

              <div className="mt-5 grid grid-cols-2 gap-3 rounded-xl border border-[#3B4D7A]/60 bg-[#151B30] p-3.5 text-xs">
                <div>
                  <div className="text-[#F1F4F9]/60">Questions</div>
                  <div className="mt-0.5 font-semibold tabular-nums text-white">
                    {assess.questions.length} Items
                  </div>
                </div>
                <div>
                  <div className="text-[#F1F4F9]/60">Weight</div>
                  <div className="mt-0.5 font-semibold tabular-nums text-white">
                    {totalPoints} Points
                  </div>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[#3B4D7A]/60 pt-4">
                <span className="inline-flex items-center gap-1.5 text-xs text-[#F1F4F9]/75">
                  <IconCheck className="h-3.5 w-3.5 text-[#0EA5E9]" />
                  Instant Verification
                </span>
                <Link
                  href={`/assessments/${assess.id}`}
                  className="btn-amber-cta inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold"
                >
                  Begin Evaluation
                  <IconArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>
          );
        })}

        {/* Upcoming Evaluation Tracks Preview Card */}
        <article className="luxury-box flex h-full flex-col justify-between border-dashed p-6 sm:p-7">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-md border border-[#3B4D7A] bg-[#151B30] px-2.5 py-1 text-xs font-medium text-[#F1F4F9]/70">
              Curriculum Sync
            </span>
            <h2 className="mt-4 text-xl font-semibold text-white">
              Python Data Engineering &amp; Node.js APIs
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#F1F4F9]/70">
              Practice core concepts in the curriculum tracks before sitting upcoming domain
              certifications.
            </p>
          </div>
          <Link
            href="/courses"
            className="btn-cyan-outline mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-xs font-semibold"
          >
            Review Course Syllabus
            <IconArrowRight className="h-3.5 w-3.5" />
          </Link>
        </article>
      </div>
    </div>
  );
}
