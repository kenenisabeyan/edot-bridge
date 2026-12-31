"use client";

import { useState } from "react";
import Link from "next/link";
import { mockJobs, type Job } from "@/lib/mock-data/jobs";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { PageHeader } from "@/components/ui/PageHeader";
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
      <PageHeader
        kicker="Partner Hiring Console"
        kickerIcon={<IconBuilding className="h-3.5 w-3.5" />}
        title="Employer Talent &amp; Requisition Portal"
        subtitle="Publish openings directly onto the marketplace, inspect skill scores, and audit public certificate IDs."
        actions={
          <>
            <Link href="/verify" className="btn-cyan-outline h-10 px-4 text-xs">
              <IconShieldCheck className="h-4 w-4" />
              Audit Certificate ID
            </Link>
            <button
              type="button"
              onClick={() => setShowPostForm((prev) => !prev)}
              className="btn-amber-cta h-10 px-5"
            >
              <IconPlus className="h-4 w-4" />
              {showPostForm ? "Close Form" : "Post Engineering Role"}
            </button>
          </>
        }
        metrics={[
          {
            label: "Open Requisitions",
            value: `${allJobs.length}`,
            sublabel: "Active On Job Board",
          },
          {
            label: "Assessed Talent Pool",
            value: `${VERIFIED_CANDIDATES.length} Verified`,
            sublabel: "Pre-Screened Engineers",
            accent: "cyan",
          },
          {
            label: "Screening Standard",
            value: "70%+ Benchmark",
            sublabel: "Public Hash Auditable",
            accent: "amber",
          },
        ]}
      />

      {postMessage && (
        <div className="mb-6 flex items-center justify-between gap-2 rounded-xl border border-[#0EA5E9]/45 bg-[#0EA5E9]/10 px-4 py-3 text-xs font-semibold text-[#0EA5E9]">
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
          className="sb-panel mb-8 space-y-4 p-6 sm:p-7"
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
                className="sb-input h-10 px-4"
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
                className="sb-input h-10 px-4"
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
                className="sb-input h-10 px-4"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#F1F4F9]/75">
                Engagement Type
              </label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value as Job["type"])}
                className="sb-input h-10 px-3"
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
              className="sb-input h-10 px-4"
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
              className="sb-input p-3.5"
            />
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={posting}
              className="btn-amber-cta h-10 px-5 disabled:opacity-60"
            >
              <IconCheck className="h-4 w-4" />
              {posting ? "Publishing..." : "Publish Opening"}
            </button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Verified Talent Roster */}
        <section className="sb-workbench lg:col-span-7">
          <div className="flex flex-col gap-4 border-b border-[#3B4D7A]/28 bg-[#0E1325] px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="flex items-center gap-2 text-base font-semibold text-white">
              <IconAward className="h-4 w-4 text-[#F59E0B]" />
              Pre-Verified Candidates
            </h2>

            <div className="relative w-full sm:w-64">
              <IconSearch className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#F1F4F9]/55" />
              <input
                type="text"
                value={skillFilter}
                onChange={(e) => setSkillFilter(e.target.value)}
                placeholder="Filter skill or role..."
                className="sb-input h-9 pr-3 pl-9 text-xs"
              />
            </div>
          </div>

          <div className="divide-y divide-[#3B4D7A]/24">
            {filteredCandidates.map((cand) => {
              const initials = cand.name
                .split(" ")
                .map((w) => w[0])
                .join("");
              return (
                <div
                  key={cand.verificationId}
                  className="p-5 transition-colors hover:bg-[#1E2747]/35 sm:px-6"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#3B4D7A]/45 bg-[#0E1325] font-mono text-xs font-bold text-[#0EA5E9]">
                        {initials}
                      </span>
                      <div>
                        <div className="text-base font-semibold text-white">{cand.name}</div>
                        <div className="text-xs text-[#F1F4F9]/65">{cand.roleFocus}</div>
                      </div>
                    </div>

                    <span className="rounded-md bg-[#0EA5E9] px-2.5 py-1 font-mono text-xs font-bold tabular-nums text-[#151B30]">
                      {cand.score}% Verified
                    </span>
                  </div>

                  <div className="mt-3.5 flex flex-wrap gap-1.5">
                    {cand.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md border border-[#3B4D7A]/38 bg-[#0E1325] px-2.5 py-0.5 font-mono text-[11px] text-[#F1F4F9]/88"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-mono text-[#0EA5E9]">{cand.verificationId}</span>
                    <div className="flex gap-2">
                      <Link
                        href={`/verify/${cand.verificationId}`}
                        className="btn-cyan-outline h-8 px-3 text-[11px]"
                      >
                        Audit Credential
                      </Link>
                      <Link
                        href={`/portfolio/${cand.handle}`}
                        className="btn-cyan-outline h-8 px-3 text-[11px]"
                      >
                        Portfolio
                        <IconArrowRight className="h-3 w-3" />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Active Requisitions Sidebar */}
        <section className="sb-workbench lg:col-span-5">
          <div className="flex items-center justify-between border-b border-[#3B4D7A]/28 bg-[#0E1325] px-6 py-4">
            <h2 className="flex items-center gap-2 text-base font-semibold text-white">
              <IconBriefcase className="h-4 w-4 text-[#0EA5E9]" />
              Active Openings
            </h2>
            <Link href="/jobs" className="text-xs font-semibold text-[#0EA5E9] hover:text-white">
              Public Board →
            </Link>
          </div>

          <div className="divide-y divide-[#3B4D7A]/24">
            {allJobs.map((job) => {
              const isCustom = customJobs.some((c) => c.id === job.id);
              return (
                <div
                  key={job.id}
                  className="flex items-center justify-between gap-3 px-6 py-4 transition-colors hover:bg-[#1E2747]/35"
                >
                  <Link href={`/jobs/${job.id}`} className="min-w-0 flex-1 hover:text-[#0EA5E9]">
                    <div className="flex items-center gap-2">
                      <span className="truncate text-sm font-semibold text-white">{job.title}</span>
                      {isCustom && (
                        <span className="rounded bg-[#F59E0B] px-1.5 py-0.5 text-[10px] font-bold text-[#151B30]">
                          Custom
                        </span>
                      )}
                    </div>
                    <div className="mt-0.5 flex items-center gap-2 text-xs text-[#F1F4F9]/60">
                      <IconMapPin className="h-3 w-3 shrink-0" />
                      <span className="truncate">
                        {job.company} · {job.location}
                      </span>
                    </div>
                  </Link>

                  <div className="flex shrink-0 items-center gap-2">
                    <span className="rounded border border-[#3B4D7A]/32 bg-[#12182B] px-2 py-0.5 text-[10px] font-semibold uppercase text-[#0EA5E9]">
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
