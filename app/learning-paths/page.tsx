import Link from "next/link";
import {
  IconArrowRight,
  IconAward,
  IconBookOpen,
  IconCode,
  IconCpu,
  IconLayers,
  IconShieldCheck,
} from "@/components/ui/Icons";

const ROADMAPS = [
  {
    id: "frontend",
    badge: "TRACK 01",
    title: "Frontend React & Next.js Engineer",
    duration: "10–12 Weeks",
    outcome: "Ready for remote & local React / Next.js roles",
    courseHref: "/courses/1",
    assessmentHref: "/assessments/assess-1",
    milestones: [
      { step: "01", title: "Semantic Layout & TypeScript Foundations", detail: "Strict interfaces, responsive Tailwind grids, clean accessible controls." },
      { step: "02", title: "React Component Architecture & Hooks", detail: "Deterministic state flow, custom hooks, clean effect boundaries." },
      { step: "03", title: "Skill Verification & Live Portfolio", detail: "Pass React Assessment, mint verification ID, attach to Job applications." },
    ],
  },
  {
    id: "data",
    badge: "TRACK 02",
    title: "Python & Data Analytics Specialist",
    duration: "8–10 Weeks",
    outcome: "Prepared for Python, Pandas & SQL Analyst interviews",
    courseHref: "/courses/2",
    assessmentHref: "/assessments",
    milestones: [
      { step: "01", title: "Python Structures & Functional Pipelines", detail: "Dictionaries, comprehensions, type hints, clean module packaging." },
      { step: "02", title: "Tabular Transformation with Pandas", detail: "Data cleaning, grouping aggregations, anomaly validation." },
      { step: "03", title: "SQL Reporting & Portfolio Case Studies", detail: "Publish structured notebooks and apply to Data Analyst roles." },
    ],
  },
  {
    id: "core-js",
    badge: "TRACK 03",
    title: "Core JavaScript & Async Systems",
    duration: "6–8 Weeks",
    outcome: "Deep runtime mastery across APIs & event loops",
    courseHref: "/courses/3",
    assessmentHref: "/assessments",
    milestones: [
      { step: "01", title: "Lexical Scope, Closures & Prototypes", detail: "Predict exact call-stack and memory binding under strict mode." },
      { step: "02", title: "Promises, Async/Await & Concurrency", detail: "Resilient network error handling, retries, and clean fetch patterns." },
      { step: "03", title: "Full-Stack API Integration", detail: "Connect frontend workspaces safely to Route Handlers and Postgres." },
    ],
  },
];

export default function LearningPathsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <section className="luxury-box p-8 sm:p-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <div className="mb-3 inline-flex items-center gap-2 rounded-md border border-[#3B4D7A] bg-[#151B30] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#0EA5E9]">
              <IconLayers className="h-3.5 w-3.5" />
              Structured Progression Matrices
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Career Learning Roadmaps
            </h1>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#F1F4F9]/80">
              Follow opinionated, milestone-driven sequences connecting SkillBridge courses directly
              to timed skill verification and partner hiring tracks.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
            <Link
              href="/career-coach"
              className="btn-amber-cta inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold"
            >
              Generate Custom Roadmap
              <IconArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <div className="mt-8 space-y-6">
        {ROADMAPS.map((track) => (
          <article key={track.id} className="luxury-box p-6 sm:p-8">
            <div className="flex flex-col gap-4 border-b border-[#3B4D7A]/60 pb-6 md:flex-row md:items-center md:justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="rounded-md bg-[#0EA5E9] px-2.5 py-0.5 text-xs font-bold text-[#151B30]">
                    {track.badge}
                  </span>
                  <span className="text-xs font-medium text-[#F1F4F9]/70">{track.duration}</span>
                </div>
                <h2 className="mt-2.5 text-2xl font-bold text-white">{track.title}</h2>
                <p className="mt-1 flex items-center gap-1.5 text-sm text-[#0EA5E9]">
                  <IconShieldCheck className="h-4 w-4" />
                  {track.outcome}
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <Link
                  href={track.courseHref}
                  className="btn-cyan-outline inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold"
                >
                  <IconBookOpen className="h-4 w-4" />
                  Start Course Track
                </Link>
                <Link
                  href={track.assessmentHref}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#3B4D7A] bg-[#151B30] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:border-[#F59E0B]"
                >
                  <IconAward className="h-4 w-4 text-[#F59E0B]" />
                  Target Exam
                </Link>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
              {track.milestones.map((m) => (
                <div key={m.step} className="nested-box p-5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-[#F59E0B]">
                      PHASE {m.step}
                    </span>
                    {track.id === "data" ? (
                      <IconCpu className="h-4 w-4 text-[#0EA5E9]" />
                    ) : (
                      <IconCode className="h-4 w-4 text-[#0EA5E9]" />
                    )}
                  </div>
                  <h3 className="mt-2.5 text-base font-semibold text-white">{m.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#F1F4F9]/75">{m.detail}</p>
                </div>
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
