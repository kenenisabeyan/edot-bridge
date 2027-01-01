"use client";

import { useState } from "react";
import type { Certificate } from "@/lib/mock-data/certificates";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import {
  IconAward,
  IconCheck,
  IconFileText,
  IconPlus,
  IconPrinter,
  IconX,
} from "@/components/ui/Icons";

interface ExperienceEntry {
  role: string;
  company: string;
  period: string;
  bullets: string;
}

interface ResumeState {
  fullName: string;
  headline: string;
  email: string;
  phone: string;
  location: string;
  summary: string;
  skills: string;
  experience: ExperienceEntry[];
  education: string;
  verificationNotes: string[];
}

const DEFAULT_RESUME: ResumeState = {
  fullName: "Abebe Bikila",
  headline: "Full-Stack React & TypeScript Software Engineer",
  email: "abebe.bikila@skillbridge.dev",
  phone: "+251 911 000 000",
  location: "Addis Ababa, Ethiopia",
  summary:
    "Product-focused software engineer specializing in React 19, Next.js App Router, TypeScript, and resilient REST APIs. Passionate about multilingual accessibility and testable web systems.",
  skills: "TypeScript, React, Next.js 16, Tailwind CSS, Node.js, PostgreSQL, Prisma ORM",
  experience: [
    {
      role: "Frontend Developer",
      company: "TechCorp Ethiopia",
      period: "2024 – Present",
      bullets:
        "Architected responsive React interfaces, optimized Tailwind token consistency, and built multilingual technical localization pipelines.",
    },
    {
      role: "Junior Web Contributor",
      company: "Innovate Hub",
      period: "2023 – 2024",
      bullets:
        "Implemented accessible forms, REST endpoints, and interactive student learning dashboards.",
    },
  ],
  education: "B.Sc. in Software Engineering · Addis Ababa Science & Technology",
  verificationNotes: ["React Fundamentals Certified (85% · ID: ver_abc123)"],
};

export default function ResumeBuilderPage() {
  const [resume, setResume] = useLocalStorage<ResumeState>(
    "skillbridge_resume_state",
    DEFAULT_RESUME
  );
  const [earnedCerts] = useLocalStorage<Certificate[]>("skillbridge_earned_certificates", []);
  const [syncedNotice, setSyncedNotice] = useState<string | null>(null);

  function updateField<K extends keyof ResumeState>(key: K, value: ResumeState[K]) {
    setResume((prev) => ({ ...prev, [key]: value }));
  }

  function updateExperience(index: number, field: keyof ExperienceEntry, value: string) {
    setResume((prev) => ({
      ...prev,
      experience: prev.experience.map((item, i) =>
        i === index ? { ...item, [field]: value } : item
      ),
    }));
  }

  function addExperience() {
    setResume((prev) => ({
      ...prev,
      experience: [
        ...prev.experience,
        {
          role: "Software Developer",
          company: "New Organization",
          period: "2026 – Present",
          bullets: "Key technical deliverables and verifiable engineering impact.",
        },
      ],
    }));
  }

  function removeExperience(index: number) {
    setResume((prev) => ({
      ...prev,
      experience: prev.experience.filter((_, i) => i !== index),
    }));
  }

  function syncCredentials() {
    if (earnedCerts.length === 0) {
      setSyncedNotice("Included reference certificate ver_abc123. Pass any exam to sync yours.");
      return;
    }
    const notes = earnedCerts.map(
      (c) => `${c.skillName} Certified (${c.score}% · ID: ${c.verificationId})`
    );
    updateField("verificationNotes", notes);
    setSyncedNotice(`Synced ${notes.length} earned SkillBridge credentials into your resume.`);
    setTimeout(() => setSyncedNotice(null), 2500);
  }

  const parsedSkills = resume.skills
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  const readinessChecks = [
    Boolean(resume.fullName.trim() && resume.headline.trim()),
    Boolean(resume.email.trim() && resume.phone.trim() && resume.location.trim()),
    resume.summary.trim().length >= 80,
    parsedSkills.length >= 5,
    resume.experience.some((e) => e.bullets.trim().length >= 40),
    resume.verificationNotes.length > 0,
  ];
  const readinessScore = Math.round(
    (readinessChecks.filter(Boolean).length / readinessChecks.length) * 100
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <style jsx global>{`
        @media print {
          header,
          footer,
          .no-print {
            display: none !important;
          }
          body {
            background: #ffffff !important;
            color: #151b30 !important;
          }
          .resume-sheet {
            background: #ffffff !important;
            box-shadow: none !important;
            border: none !important;
            padding: 0 !important;
            margin: 0 !important;
            width: 100% !important;
          }
        }
      `}</style>

      {/* Top Action Bar (Hidden in Print) */}
      <header className="no-print sb-page-glow mb-8 flex flex-col gap-4 rounded-2xl border border-[#3B4D7A]/34 bg-[#141A30]/80 p-6 shadow-[inset_0_1px_0_rgba(241,244,249,0.08)] sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="sb-kicker">
            <IconFileText className="h-3.5 w-3.5" />
            <span>ATS Export Studio</span>
          </div>
          <h1 className="sb-page-title mt-2.5 text-2xl sm:text-3xl">
            Verified Engineering Resume Builder
          </h1>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={syncCredentials}
            className="btn-cyan-outline h-10 px-4 text-xs"
          >
            <IconAward className="h-4 w-4 text-[#F59E0B]" />
            Sync Skill Badges
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="btn-amber-cta h-10 px-5"
          >
            <IconPrinter className="h-4 w-4" />
            Print / Save PDF
          </button>
        </div>
      </header>

      {syncedNotice && (
        <div className="no-print mb-6 flex items-center gap-2 rounded-xl border border-[#0EA5E9]/45 bg-[#0EA5E9]/10 px-4 py-3 text-xs font-semibold text-[#0EA5E9]">
          <IconCheck className="h-4 w-4" />
          {syncedNotice}
        </div>
      )}

      {/* Responsive Split Workspace: Form (5 cols) + Printable Sheet (7 cols) */}
      <div className="grid grid-cols-1 gap-8 xl:grid-cols-12">
        {/* Editor Form */}
        <section className="no-print sb-panel space-y-5 p-6 xl:col-span-5">
          {/* 6-Factor ATS Readiness Meter */}
          <div className="sb-well p-4">
            <div className="mb-2 flex items-center justify-between text-xs">
              <span className="font-semibold uppercase tracking-wider text-[#0EA5E9]">
                ATS Completeness
              </span>
              <span className="font-mono font-bold tabular-nums text-[#F59E0B]">
                {readinessScore}% ({readinessChecks.filter(Boolean).length}/
                {readinessChecks.length})
              </span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full border border-[#3B4D7A]/30 bg-[#141A30]">
              <div
                className="h-full rounded-full transition-all"
                style={{
                  width: `${readinessScore}%`,
                  backgroundColor: readinessScore >= 80 ? "#0EA5E9" : "#F59E0B",
                }}
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-[#F1F4F9]/75">
              Full Name
            </label>
            <input
              type="text"
              value={resume.fullName}
              onChange={(e) => updateField("fullName", e.target.value)}
              className="sb-input h-9 px-3.5 text-xs"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-[#F1F4F9]/75">
              Target Headline
            </label>
            <input
              type="text"
              value={resume.headline}
              onChange={(e) => updateField("headline", e.target.value)}
              className="sb-input h-9 px-3.5 text-xs"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold text-[#F1F4F9]/75">Email</label>
              <input
                type="email"
                value={resume.email}
                onChange={(e) => updateField("email", e.target.value)}
                className="sb-input h-9 px-3.5 text-xs"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-[#F1F4F9]/75">Phone</label>
              <input
                type="text"
                value={resume.phone}
                onChange={(e) => updateField("phone", e.target.value)}
                className="sb-input h-9 px-3.5 text-xs"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-[#F1F4F9]/75">Location</label>
            <input
              type="text"
              value={resume.location}
              onChange={(e) => updateField("location", e.target.value)}
              className="sb-input h-9 px-3.5 text-xs"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-[#F1F4F9]/75">
              Professional Summary
            </label>
            <textarea
              rows={3}
              value={resume.summary}
              onChange={(e) => updateField("summary", e.target.value)}
              className="sb-input p-3 text-xs leading-relaxed"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-[#F1F4F9]/75">
              Technical Skills (Comma Separated)
            </label>
            <input
              type="text"
              value={resume.skills}
              onChange={(e) => updateField("skills", e.target.value)}
              className="sb-input h-9 px-3.5 text-xs"
            />
          </div>

          {/* Experience Entries */}
          <div className="space-y-3 border-t border-[#3B4D7A]/22 pt-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#0EA5E9]">
                Work Experience
              </span>
              <button
                type="button"
                onClick={addExperience}
                className="btn-cyan-outline h-7 px-2.5 text-xs"
              >
                <IconPlus className="h-3.5 w-3.5" />
                Add Role
              </button>
            </div>

            {resume.experience.map((exp, idx) => (
              <div key={idx} className="sb-well space-y-2.5 p-3.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#F1F4F9]/60">
                    Role #{idx + 1}
                  </span>
                  {resume.experience.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeExperience(idx)}
                      aria-label="Remove role"
                      className="text-[#F1F4F9]/55 hover:text-[#F59E0B]"
                    >
                      <IconX className="h-4 w-4" />
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <input
                    type="text"
                    value={exp.role}
                    onChange={(e) => updateExperience(idx, "role", e.target.value)}
                    placeholder="Role Title"
                    className="sb-input h-8 px-3 text-xs"
                  />
                  <input
                    type="text"
                    value={exp.company}
                    onChange={(e) => updateExperience(idx, "company", e.target.value)}
                    placeholder="Company"
                    className="sb-input h-8 px-3 text-xs"
                  />
                </div>
                <input
                  type="text"
                  value={exp.period}
                  onChange={(e) => updateExperience(idx, "period", e.target.value)}
                  placeholder="Period"
                  className="sb-input h-8 px-3 text-xs"
                />
                <textarea
                  rows={2}
                  value={exp.bullets}
                  onChange={(e) => updateExperience(idx, "bullets", e.target.value)}
                  className="sb-input p-2.5 text-xs"
                />
              </div>
            ))}
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-[#F1F4F9]/75">
              Education
            </label>
            <input
              type="text"
              value={resume.education}
              onChange={(e) => updateField("education", e.target.value)}
              className="sb-input h-9 px-3.5 text-xs"
            />
          </div>
        </section>

        {/* Live Printable A4 Sheet (Brand Soft Mist #F1F4F9 on screen, crisp White on Print) */}
        <section className="xl:col-span-7">
          <div className="resume-sheet rounded-2xl border border-[#3B4D7A]/40 bg-[#F1F4F9] p-8 text-[#151B30] shadow-2xl sm:p-11">
            <header className="border-b-2 border-[#151B30] pb-5">
              <h2 className="text-3xl font-bold tracking-tight text-[#151B30]">
                {resume.fullName}
              </h2>
              <p className="mt-1 text-base font-semibold text-[#0284C7]">{resume.headline}</p>
              <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-xs font-medium text-[#3B4D7A]">
                <span>{resume.email}</span>
                <span>{resume.phone}</span>
                <span>{resume.location}</span>
              </div>
            </header>

            <div className="mt-6 space-y-6">
              <section>
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#3B4D7A]">
                  Engineering Summary
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#1E293B]">{resume.summary}</p>
              </section>

              <section>
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#3B4D7A]">
                  Core Competencies
                </h3>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {parsedSkills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded border border-slate-300 bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-[#151B30]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </section>

              <section>
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#3B4D7A]">
                  Experience
                </h3>
                <div className="mt-2.5 space-y-4">
                  {resume.experience.map((exp, idx) => (
                    <div key={idx}>
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <div className="text-sm font-bold text-[#151B30]">
                          {exp.role} · <span className="font-semibold text-[#3B4D7A]">{exp.company}</span>
                        </div>
                        <span className="text-xs font-medium text-slate-600">{exp.period}</span>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-slate-700">{exp.bullets}</p>
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#3B4D7A]">
                  Verified SkillBridge Credentials
                </h3>
                <ul className="mt-2 space-y-1 text-xs font-medium text-[#151B30]">
                  {resume.verificationNotes.map((note, idx) => (
                    <li key={idx}>• {note}</li>
                  ))}
                </ul>
              </section>

              <section>
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#3B4D7A]">
                  Education
                </h3>
                <p className="mt-1 text-xs font-medium text-slate-800">{resume.education}</p>
              </section>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
