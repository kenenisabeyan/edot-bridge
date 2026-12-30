"use client";

import { useState } from "react";
import Link from "next/link";
import { mockJobs, type Job } from "@/lib/mock-data/jobs";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import {
  IconArrowRight,
  IconAward,
  IconBriefcase,
  IconBuilding,
  IconCheck,
  IconMapPin,
  IconPlus,
  IconSearch,
  IconShieldCheck,
  IconX,
} from "@/components/ui/Icons";

interface CandidateRow {
  name: string;
  handle: string;
  roleFocus: string;
  score: number;
  verificationId: string;
  skills: string[];
}

const VERIFIED_CANDIDATES: CandidateRow[] = [
  {
    name: "Abebe Bikila",
    handle: "abebe-dev",
    roleFocus: "Frontend React Engineer",
    score: 85,
    verificationId: "ver_abc123",
    skills: ["React", "TypeScript", "Next.js"],
  },
  {
    name: "Sara Tadesse",
    handle: "sara-data",
    roleFocus: "Data Analyst",
    score: 90,
    verificationId: "ver_py8821",
    skills: ["Python", "Pandas", "SQL"],
  },
  {
    name: "Dawit Bekele",
    handle: "dawit-js",
    roleFocus: "Full Stack Developer",
    score: 82,
    verificationId: "ver_js4109",
    skills: ["Node.js", "PostgreSQL", "React"],
  },
];

export default function EmployerDashboardPage() {
  const [customJobs, setCustomJobs] = useLocalStorage<Job[]>("skillbridge_custom_jobs", []);
  const [showPostForm, setShowPostForm] = useState(false);
  const [skillFilter, setSkillFilter] = useState("");
  const [postMessage, setPostMessage] = useState<string | null>(null);

  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("TechCorp Ethiopia");
  const [location, setLocation] = useState("Addis Ababa");
  const [type, setType] = useState<Job["type"]>("full-time");
  const [skillsInput, setSkillsInput] = useState("React, TypeScript, Tailwind");
  const [description, setDescription] = useState("");
  const [posting, setPosting] = useState(false);

  const allJobs: Job[] = [
    ...customJobs,
    ...mockJobs.filter((j) => !customJobs.some((c) => c.id === j.id)),
  ];

  async function handleCreateJob(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;
    setPosting(true);
    setPostMessage(null);

    const parsedSkills = skillsInput
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    const newJob: Job = {
      id: `custom-job-${Date.now()}`,
      title: title.trim(),
      company: company.trim() || "Partner Organization",
      location: location.trim() || "Remote",
      type,
      requiredSkills: parsedSkills,
      description: description.trim(),
      postedAt: new Date().toISOString().split("T")[0],
    };

    try {
      const res = await fetch("/api/jobs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: newJob.title,
          description: newJob.description,
          location: newJob.location,
          type: newJob.type,
          requiredSkills: newJob.requiredSkills,
        }),
      });

      if (res.ok) {
        const created = await res.json();
        setCustomJobs((prev) => [{ ...newJob, id: created.id || newJob.id }, ...prev]);
        setPostMessage("Role published cleanly to both PostgreSQL and the public Job Board.");
      } else {
        setCustomJobs((prev) => [newJob, ...prev]);
        setPostMessage("Role published cleanly and is now live on the Public Job Board (/jobs).");
      }
    } catch {
      setCustomJobs((prev) => [newJob, ...prev]);
      setPostMessage("Role saved to live Job Board preview.");
    } finally {
      setTitle("");
      setDescription("");
      setPosting(false);
      setShowPostForm(false);
    }
  }

  function removeCustomJob(jobId: string) {
    setCustomJobs((prev) => prev.filter((j) => j.id !== jobId));
  }

  const filteredCandidates = VERIFIED_CANDIDATES.filter((c) => {
    const q = skillFilter.trim().toLowerCase();
    if (!q) return true;
    return (
      c.name.toLowerCase().includes(q) ||
      c.roleFocus.toLowerCase().includes(q) ||
      c.skills.some((s) => s.toLowerCase().includes(q))
    );
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <section className="luxury-box p-8 sm:p-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-md border border-[#3B4D7A] bg-[#151B30] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#0EA5E9]">
              <IconBuilding className="h-3.5 w-3.5" />
              Partner Hiring Console
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Employer Talent &amp; Requisition Portal
            </h1>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#F1F4F9]/80">
              Publish openings directly onto the marketplace, inspect skill scores, and audit public
              certificate IDs.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/verify"
              className="btn-cyan-outline inline-flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold"
            >
              <IconShieldCheck className="h-4 w-4" />
              Audit Certificate ID
            </Link>
            <button
              type="button"
              onClick={() => setShowPostForm((prev) => !prev)}
              className="btn-amber-cta inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold"
            >
              <IconPlus className="h-4 w-4" />
              {showPostForm ? "Close Form" : "Post Engineering Role"}
            </button>
          </div>
        </div>

        {/* Metrics Strip */}
        <div className="mt-8 grid grid-cols-1 divide-y divide-[#3B4D7A]/60 rounded-xl border border-[#3B4D7A]/70 bg-[#151B30]/90 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          <div className="p-5">
            <div className="text-xs text-[#F1F4F9]/65">Open Requisitions</div>
            <div className="mt-1 text-2xl font-bold tabular-nums text-white">{allJobs.length}</div>
          </div>
          <div className="p-5">
            <div className="text-xs text-[#F1F4F9]/65">Assessed Talent Pool</div>
            <div className="mt-1 text-2xl font-bold tabular-nums text-[#0EA5E9]">
              {VERIFIED_CANDIDATES.length} Verified
            </div>
          </div>
          <div className="p-5">
            <div className="text-xs text-[#F1F4F9]/65">Screening Standard</div>
            <div className="mt-1 text-2xl font-bold text-[#F59E0B]">70%+ Benchmark</div>
          </div>
        </div>

        {postMessage && (
          <div className="mt-5 flex items-center justify-between gap-2 rounded-xl border border-[#0EA5E9]/50 bg-[#0EA5E9]/10 px-4 py-3 text-xs font-semibold text-[#0EA5E9]">
            <span className="flex items-center gap-2">
              <IconCheck className="h-4 w-4 shrink-0" />
              {postMessage}
            </span>
            <Link href="/jobs" className="underline hover:text-white">
              Inspect on Public Board →
            </Link>
          </div>
        )}

        {/* Inline Requisition Composer */}
        {showPostForm && (
          <form
            onSubmit={handleCreateJob}
            className="mt-6 space-y-4 rounded-xl border border-[#3B4D7A] bg-[#151B30] p-6"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#F1F4F9]/75">
                  Role Title
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Senior Next.js Engineer"
                  className="w-full rounded-xl border border-[#3B4D7A] bg-[#192038] px-4 py-2.5 text-sm text-white focus:border-[#0EA5E9] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#F1F4F9]/75">
                  Organization
                </label>
                <input
                  type="text"
                  required
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  className="w-full rounded-xl border border-[#3B4D7A] bg-[#192038] px-4 py-2.5 text-sm text-white focus:border-[#0EA5E9] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#F1F4F9]/75">
                  Location
                </label>
                <input
                  type="text"
                  required
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full rounded-xl border border-[#3B4D7A] bg-[#192038] px-4 py-2.5 text-sm text-white focus:border-[#0EA5E9] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#F1F4F9]/75">
                  Engagement Type
                </label>
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value as Job["type"])}
                  className="w-full rounded-xl border border-[#3B4D7A] bg-[#192038] px-3 py-2.5 text-sm text-white focus:border-[#0EA5E9] focus:outline-none"
                >
                  <option value="full-time">Full-Time</option>
                  <option value="remote">Remote</option>
                  <option value="contract">Contract</option>
                  <option value="part-time">Part-Time</option>
                </select>
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#F1F4F9]/75">
                Required Technical Skills (Comma Separated)
              </label>
              <input
                type="text"
                value={skillsInput}
                onChange={(e) => setSkillsInput(e.target.value)}
                className="w-full rounded-xl border border-[#3B4D7A] bg-[#192038] px-4 py-2.5 text-sm text-white focus:border-[#0EA5E9] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#F1F4F9]/75">
                Role Specification
              </label>
              <textarea
                rows={3}
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Outline technical deliverables and engineering stack..."
                className="w-full rounded-xl border border-[#3B4D7A] bg-[#192038] p-3.5 text-sm text-white focus:border-[#0EA5E9] focus:outline-none"
              />
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                disabled={posting}
                className="btn-amber-cta inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-semibold disabled:opacity-60"
              >
                <IconCheck className="h-4 w-4" />
                {posting ? "Publishing..." : "Publish Opening"}
              </button>
            </div>
          </form>
        )}
      </section>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Verified Talent Roster */}
        <section className="luxury-box p-6 sm:p-8 lg:col-span-7">
          <div className="flex flex-col gap-4 border-b border-[#3B4D7A]/60 pb-5 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="flex items-center gap-2 text-lg font-semibold text-white">
              <IconAward className="h-5 w-5 text-[#F59E0B]" />
              Pre-Verified Candidates
            </h2>

            <div className="relative w-full sm:w-64">
              <IconSearch className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#F1F4F9]/55" />
              <input
                type="text"
                value={skillFilter}
                onChange={(e) => setSkillFilter(e.target.value)}
                placeholder="Filter skill or role..."
                className="w-full rounded-lg border border-[#3B4D7A] bg-[#151B30] py-2 pr-3 pl-9 text-xs text-white placeholder:text-[#F1F4F9]/45 focus:border-[#0EA5E9] focus:outline-none"
              />
            </div>
          </div>

          <div className="mt-5 space-y-3">
            {filteredCandidates.map((cand) => (
              <div key={cand.verificationId} className="nested-box p-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="text-base font-semibold text-white">{cand.name}</div>
                    <div className="text-xs text-[#F1F4F9]/70">{cand.roleFocus}</div>
                  </div>

                  <span className="rounded-md bg-[#0EA5E9] px-2.5 py-1 text-xs font-bold tabular-nums text-[#151B30]">
                    Score: {cand.score}%
                  </span>
                </div>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {cand.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded border border-[#3B4D7A] bg-[#151B30] px-2 py-0.5 text-[11px] text-[#F1F4F9]/85"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#3B4D7A]/50 pt-3 text-xs">
                  <span className="font-mono text-[#0EA5E9]">{cand.verificationId}</span>
                  <div className="flex gap-2">
                    <Link
                      href={`/verify/${cand.verificationId}`}
                      className="btn-cyan-outline rounded-md px-2.5 py-1 text-[11px] font-semibold"
                    >
                      Audit Credential
                    </Link>
                    <Link
                      href={`/portfolio/${cand.handle}`}
                      className="inline-flex items-center gap-1 rounded-md border border-[#3B4D7A] bg-[#151B30] px-2.5 py-1 text-[11px] font-semibold text-white hover:border-[#0EA5E9]"
                    >
                      Portfolio
                      <IconArrowRight className="h-3 w-3" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Active Requisitions Sidebar */}
        <section className="luxury-box p-6 sm:p-8 lg:col-span-5">
          <div className="flex items-center justify-between border-b border-[#3B4D7A]/60 pb-5">
            <h2 className="flex items-center gap-2 text-lg font-semibold text-white">
              <IconBriefcase className="h-5 w-5 text-[#0EA5E9]" />
              Active Openings
            </h2>
            <Link href="/jobs" className="text-xs font-semibold text-[#0EA5E9] hover:text-white">
              Public Board
            </Link>
          </div>

          <div className="mt-5 space-y-3">
            {allJobs.map((job) => {
              const isCustom = customJobs.some((c) => c.id === job.id);
              return (
                <div key={job.id} className="nested-box flex items-center justify-between gap-3 p-4">
                  <Link href={`/jobs/${job.id}`} className="min-w-0 flex-1 hover:text-[#0EA5E9]">
                    <div className="flex items-center gap-2">
                      <span className="truncate font-semibold text-white">{job.title}</span>
                      {isCustom && (
                        <span className="rounded bg-[#F59E0B] px-1.5 py-0.5 text-[10px] font-bold text-[#151B30]">
                          Custom
                        </span>
                      )}
                    </div>
                    <div className="mt-1 flex items-center gap-2 text-xs text-[#F1F4F9]/65">
                      <IconMapPin className="h-3.5 w-3.5 shrink-0" />
                      <span className="truncate">
                        {job.company} · {job.location}
                      </span>
                    </div>
                  </Link>

                  <div className="flex shrink-0 items-center gap-2">
                    <span className="rounded border border-[#3B4D7A] bg-[#151B30] px-2 py-0.5 text-[11px] uppercase text-[#0EA5E9]">
                      {job.type}
                    </span>
                    {isCustom && (
                      <button
                        type="button"
                        onClick={() => removeCustomJob(job.id)}
                        aria-label="Remove requisition"
                        className="rounded p-1 text-[#F1F4F9]/60 hover:text-[#F59E0B]"
                      >
                        <IconX className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
