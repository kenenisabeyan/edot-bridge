"use client";

import { useState } from "react";
import Link from "next/link";
import { IconArrowRight, IconShieldCheck } from "@/components/ui/Icons";

interface CareerPathData {
  role: string;
  avgSalary: string;
  duration: string;
  demand: string;
  skills: string[];
  firstCourse: string;
  courseHref: string;
  description: string;
}

const careerData: Record<string, CareerPathData> = {
  frontend: {
    role: "Frontend Developer",
    avgSalary: "$40,000 – $75,000 / yr",
    duration: "8 weeks (10 hrs/week)",
    demand: "High • 850+ remote roles",
    skills: ["HTML5 / CSS3", "TypeScript", "React 19", "Next.js", "Tailwind CSS"],
    firstCourse: "Frontend Development with React",
    courseHref: "/courses/1",
    description:
      "Design responsive user interfaces, master React component systems, and build high-performance client applications.",
  },
  fullstack: {
    role: "Full-Stack Engineer",
    avgSalary: "$55,000 – $95,000 / yr",
    duration: "12 weeks (12 hrs/week)",
    demand: "Critical • 1,200+ open roles",
    skills: ["Next.js App Router", "Node.js", "PostgreSQL / Prisma", "JWT Auth", "REST APIs"],
    firstCourse: "JavaScript Fundamentals & Async Runtime",
    courseHref: "/courses/3",
    description:
      "Architect end-to-end applications from relational PostgreSQL schemas to responsive frontend workflows.",
  },
  ai: {
    role: "AI & Data Engineer",
    avgSalary: "$60,000 – $110,000 / yr",
    duration: "10 weeks (10 hrs/week)",
    demand: "Fastest Growth • +500% YoY",
    skills: ["Python", "Pandas & NumPy", "OpenAI SDK", "SQL Analytics", "Prompt Architecture"],
    firstCourse: "Python for Data Science",
    courseHref: "/courses/2",
    description:
      "Build intelligent automation pipelines, clean noisy tabular data, and ship analytics dashboards.",
  },
};

export function CareerRoadmapSimulator() {
  const [selectedRole, setSelectedRole] = useState<string>("frontend");
  const active = careerData[selectedRole];

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0EA5E9]">
            Role &amp; Compensation Simulator
          </p>
          <h3 className="text-lg font-bold tracking-tight text-white sm:text-xl">
            Estimate timeline, stack, and market compensation
          </h3>
        </div>

        <div className="sb-segment-bar self-start sm:self-auto">
          {[
            { id: "frontend", label: "Frontend" },
            { id: "fullstack", label: "Full-Stack" },
            { id: "ai", label: "AI & Data" },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedRole(item.id)}
              className={`sb-segment-item ${
                selectedRole === item.id ? "sb-segment-item-active" : "sb-segment-item-idle"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Unified Split Dossier With Vertical Seam */}
      <div className="grid grid-cols-1 divide-y divide-[#3B4D7A]/32 overflow-hidden rounded-xl border border-[#3B4D7A]/38 bg-[#0E1325] lg:grid-cols-12 lg:divide-x lg:divide-y-0">
        <div className="flex min-w-0 flex-col justify-between p-6 lg:col-span-7">
          <div>
            <div className="mb-4 flex items-center justify-between border-b border-[#3B4D7A]/26 pb-3 text-xs">
              <span className="font-mono font-semibold uppercase tracking-wider text-[#0EA5E9]">
                Target Track
              </span>
              <span className="rounded border border-[#F59E0B]/35 bg-[#F59E0B]/10 px-2 py-0.5 font-mono text-[11px] font-semibold text-[#F59E0B]">
                {active.demand}
              </span>
            </div>

            <h4 className="mb-2 text-xl font-bold text-white">{active.role}</h4>
            <p className="mb-5 text-sm leading-relaxed text-[#F1F4F9]/82">{active.description}</p>

            <p className="mb-2.5 text-[11px] font-semibold uppercase tracking-wider text-[#F1F4F9]/55">
              Core Stack Covered
            </p>
            <div className="mb-6 flex flex-wrap gap-1.5">
              {active.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-md border border-[#3B4D7A]/38 bg-[#151D36] px-2.5 py-1 font-mono text-xs font-medium text-[#F1F4F9]/90"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between gap-4 border-t border-[#3B4D7A]/26 pt-4">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-wider text-[#F1F4F9]/55">
                Recommended Starting Track
              </p>
              <p className="text-sm font-semibold text-white">{active.firstCourse}</p>
            </div>
            <Link href={active.courseHref} className="btn-cyan-solid h-9 shrink-0 px-3.5 text-xs">
              <span>Inspect Track</span>
              <IconArrowRight size={12} />
            </Link>
          </div>
        </div>

        <div className="flex min-w-0 flex-col justify-between divide-y divide-[#3B4D7A]/28 lg:col-span-5">
          <div className="relative p-6 pl-7">
            <span className="absolute top-6 bottom-6 left-0 w-0.5 bg-[#F59E0B]" />
            <span className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-[#F1F4F9]/55">
              Remote Market Range
            </span>
            <p className="mb-1 font-mono text-2xl font-bold tabular-nums text-[#F59E0B]">
              {active.avgSalary}
            </p>
            <p className="text-xs text-[#F1F4F9]/62">Benchmark for certified candidates</p>
          </div>

          <div className="relative p-6 pl-7">
            <span className="absolute top-6 bottom-6 left-0 w-0.5 bg-[#0EA5E9]" />
            <span className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-[#F1F4F9]/55">
              Estimated Timeline
            </span>
            <p className="mb-1 font-mono text-xl font-bold text-white">{active.duration}</p>
            <p className="text-xs text-[#F1F4F9]/62">Includes browser labs, exams &amp; portfolio prep</p>
          </div>

          <div className="bg-[#0EA5E9]/8 p-6">
            <p className="mb-1 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0EA5E9]">
              <IconShieldCheck size={14} /> Direct Placement Pathway
            </p>
            <p className="text-xs leading-relaxed text-[#F1F4F9]/80">
              Passing this track&apos;s assessments automatically raises your match percentage on live job openings.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
