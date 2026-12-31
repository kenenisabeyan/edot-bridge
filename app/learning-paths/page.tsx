import Link from "next/link";
import { PageHeader } from "@/components/ui/PageHeader";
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
      {
        step: "01",
        title: "Semantic Layout & TypeScript Foundations",
        detail: "Strict interfaces, responsive Tailwind grids, clean accessible controls.",
      },
      {
        step: "02",
        title: "React Component Architecture & Hooks",
        detail: "Deterministic state flow, custom hooks, clean effect boundaries.",
      },
      {
        step: "03",
        title: "Skill Verification & Live Portfolio",
        detail: "Pass React Assessment, mint verification ID, attach to Job applications.",
      },
    ],
  },
  {
    id: "data",
    badge: "TRACK 02",
    title: "Python & Data Analytics Specialist",
    duration: "8–10 Weeks",
    outcome: "Prepared for Python, Pandas & SQL Analyst interviews",
    courseHref: "/courses/2",
    assessmentHref: "/assessments/assess-2",
    milestones: [
      {
        step: "01",
        title: "Python Structures & Functional Pipelines",
        detail: "Dictionaries, comprehensions, type hints, clean module packaging.",
      },
      {
        step: "02",
        title: "Tabular Transformation with Pandas",
        detail: "Data cleaning, grouping aggregations, anomaly validation.",
      },
      {
        step: "03",
        title: "SQL Reporting & Portfolio Case Studies",
        detail: "Publish structured notebooks and apply to Data Analyst roles.",
      },
    ],
  },
  {
    id: "core-js",
    badge: "TRACK 03",
    title: "Core JavaScript & Async Systems",
    duration: "6–8 Weeks",
    outcome: "Deep runtime mastery across APIs & event loops",
    courseHref: "/courses/3",
    assessmentHref: "/assessments/assess-3",
    milestones: [
      {
        step: "01",
        title: "Lexical Scope, Closures & Prototypes",
        detail: "Predict exact call-stack and memory binding under strict mode.",
      },
      {
        step: "02",
        title: "Promises, Async/Await & Concurrency",
        detail: "Resilient network error handling, retries, and clean fetch patterns.",
      },
      {
        step: "03",
        title: "Full-Stack API Integration",
        detail: "Connect frontend workspaces safely to Route Handlers and Postgres.",
      },
    ],
  },
];

export default function LearningPathsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <PageHeader
        kicker="Structured Progression Matrices"
        kickerIcon={<IconLayers className="h-3.5 w-3.5" />}
        title="Career Learning Roadmaps"
        subtitle="Milestone-driven engineering tracks linking browser coding labs directly to skill evaluations and partner hiring openings."
        actions={
          <Link href="/career-coach" className="btn-amber-cta h-10 px-5">
            <span>Generate Custom Roadmap</span>
            <IconArrowRight className="h-4 w-4" />
          </Link>
        }
      />

      <div className="space-y-6">
        {ROADMAPS.map((track) => (
          <article key={track.id} className="sb-workbench">
            <div className="flex flex-col justify-between gap-4 border-b border-[#3B4D7A]/28 bg-[#0E1325] px-6 py-5 sm:px-8 md:flex-row md:items-center">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="rounded bg-[#0EA5E9] px-2 py-0.5 font-mono text-[11px] font-bold text-[#151B30]">
                    {track.badge}
                  </span>
                  <span className="font-mono text-xs font-medium text-[#F1F4F9]/65">{track.duration}</span>
                </div>
                <h2 className="mt-2 text-xl font-bold tracking-tight text-white sm:text-2xl">
                  {track.title}
                </h2>
                <p className="mt-1 flex items-center gap-1.5 text-xs font-medium text-[#0EA5E9]">
                  <IconShieldCheck className="h-3.5 w-3.5" />
                  {track.outcome}
                </p>
              </div>

              <div className="flex flex-wrap gap-2.5">
                <Link href={track.courseHref} className="btn-cyan-outline h-9 px-4 text-xs">
                  <IconBookOpen className="h-3.5 w-3.5 text-[#0EA5E9]" />
                  Start Course Track
                </Link>
                <Link href={track.assessmentHref} className="btn-cyan-outline h-9 px-4 text-xs">
                  <IconAward className="h-3.5 w-3.5 text-[#F59E0B]" />
                  Target Exam
                </Link>
              </div>
            </div>

            {/* Flush Seam-Divided Phase Columns */}
            <div className="grid grid-cols-1 divide-y divide-[#3B4D7A]/28 md:grid-cols-3 md:divide-x md:divide-y-0">
              {track.milestones.map((m) => (
                <div key={m.step} className="group p-6 transition-colors hover:bg-[#1E2747]/35 sm:p-7">
                  <div className="flex items-center justify-between">
                    <span className="rounded border border-[#F59E0B]/35 bg-[#F59E0B]/10 px-2 py-0.5 font-mono text-[11px] font-bold text-[#F59E0B]">
                      PHASE {m.step}
                    </span>
                    {track.id === "data" ? (
                      <IconCpu className="h-4 w-4 text-[#0EA5E9]" />
                    ) : (
                      <IconCode className="h-4 w-4 text-[#0EA5E9]" />
                    )}
                  </div>
                  <h3 className="sb-card-title mt-3 transition-colors group-hover:text-[#0EA5E9]">
                    {m.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#F1F4F9]/78">{m.detail}</p>
                </div>
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
