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
    description:
      "Design responsive user interfaces, master React component systems, and build high-performance client applications.",
  },
  fullstack: {
    role: "Full-Stack Engineer",
    avgSalary: "$55,000 – $95,000 / yr",
    duration: "12 weeks (12 hrs/week)",
    demand: "Critical • 1,200+ open roles",
    skills: ["Next.js App Router", "Node.js", "PostgreSQL / Prisma", "JWT Auth", "REST APIs"],
    firstCourse: "JavaScript Fundamentals",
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
    description:
      "Build intelligent automation pipelines, integrate language models cleanly, and transform raw datasets into product insights.",
  },
};

export function CareerRoadmapSimulator() {
  const [selectedRole, setSelectedRole] = useState<string>("frontend");
  const active = careerData[selectedRole];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#0EA5E9] mb-1">
            Role & Compensation Simulator
          </p>
          <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
            Estimate timeline, stack, and market compensation
          </h3>
        </div>

        <div className="nested-box inline-flex gap-1 p-1 self-start sm:self-auto">
          {[
            { id: "frontend", label: "Frontend" },
            { id: "fullstack", label: "Full-Stack" },
            { id: "ai", label: "AI & Data" },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedRole(item.id)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                selectedRole === item.id
                  ? "bg-[#0EA5E9] text-[#151B30] font-bold"
                  : "text-[#F1F4F9]/75 hover:text-white"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 nested-box p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#3B4D7A]/40 text-xs">
              <span className="font-bold uppercase tracking-wider text-[#0EA5E9]">
                Target Track
              </span>
              <span className="font-semibold text-[#F59E0B]">{active.demand}</span>
            </div>

            <h4 className="text-xl font-bold text-white mb-2">{active.role}</h4>
            <p className="text-sm text-[#F1F4F9]/80 leading-relaxed mb-5">{active.description}</p>

            <p className="text-[11px] font-bold uppercase tracking-wider text-[#F1F4F9]/60 mb-2.5">
              Core Stack Covered
            </p>
            <div className="flex flex-wrap gap-2 mb-6">
              {active.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-2.5 py-1 rounded-md bg-[#151B30] border border-[#3B4D7A]/55 text-xs font-medium text-[#F1F4F9]"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="p-3.5 rounded-lg bg-[#151B30] border border-[#3B4D7A]/55 flex items-center justify-between gap-4">
            <div>
              <p className="text-[10px] text-[#F1F4F9]/60 font-bold uppercase tracking-wider">
                Starting Course
              </p>
              <p className="text-sm font-bold text-white">{active.firstCourse}</p>
            </div>
            <Link
              href="/courses"
              className="px-3.5 py-1.5 rounded-lg bg-[#0EA5E9] text-[#151B30] text-xs font-bold hover:brightness-110 transition-all inline-flex items-center gap-1 shrink-0"
            >
              <span>Start</span>
              <IconArrowRight size={12} />
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col gap-4">
          <div className="nested-box p-5">
            <span className="block text-[11px] font-bold uppercase tracking-wider text-[#F1F4F9]/60 mb-1">
              Remote Market Range
            </span>
            <p className="text-2xl font-extrabold text-[#F59E0B] tabular-nums mb-1">
              {active.avgSalary}
            </p>
            <p className="text-xs text-[#F1F4F9]/65">Benchmark for certified candidates</p>
          </div>

          <div className="nested-box p-5">
            <span className="block text-[11px] font-bold uppercase tracking-wider text-[#F1F4F9]/60 mb-1">
              Estimated Timeline
            </span>
            <p className="text-xl font-bold text-white mb-1">{active.duration}</p>
            <p className="text-xs text-[#F1F4F9]/65">Includes labs, exams & portfolio prep</p>
          </div>

          <div className="p-4 rounded-xl bg-[#0EA5E9]/10 border border-[#0EA5E9]/30">
            <p className="text-xs font-bold text-[#0EA5E9] inline-flex items-center gap-1.5 mb-1">
              <IconShieldCheck size={14} /> Direct Placement Pathway
            </p>
            <p className="text-xs text-[#F1F4F9]/85 leading-relaxed">
              Passing this track&apos;s assessments unlocks verified skill ranking on partner hiring dashboards.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
