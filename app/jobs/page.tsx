"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { mockJobs, type Job } from "@/lib/mock-data/jobs";
import type { Certificate } from "@/lib/mock-data/certificates";
import { computeJobSkillMatch } from "@/lib/skill-match";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { JobCard } from "@/components/jobs/JobCard";
import {
  IconArrowRight,
  IconBriefcase,
  IconBuilding,
  IconSearch,
  IconShieldCheck,
  IconX,
} from "@/components/ui/Icons";

const ROLE_FILTERS = [
  { id: "all", label: "All Openings" },
  { id: "remote", label: "Remote Only" },
  { id: "full-time", label: "Full-Time" },
  { id: "contract", label: "Contract" },
  { id: "part-time", label: "Part-Time" },
];

export default function JobsPage() {
  const [apiJobs, setApiJobs] = useState<Job[]>(mockJobs);
  const [customJobs] = useLocalStorage<Job[]>("skillbridge_custom_jobs", []);
  const [completedLessons] = useLocalStorage<string[]>("skillbridge_completed_lessons", []);
  const [earnedCerts] = useLocalStorage<Certificate[]>("skillbridge_earned_certificates", []);
  const [portfolioDraft] = useLocalStorage<{ skills?: string }>(
    "skillbridge_portfolio_draft",
    {}
  );

  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedType, setSelectedType] = useState("all");
  const [sortByMatch, setSortByMatch] = useState(true);

  useEffect(() => {
    let active = true;
    fetch("/api/jobs")
      .then((res) => {
        if (!res.ok) throw new Error("Jobs fetch failed");
        return res.json();
      })
      .then((data) => {
        if (active && Array.isArray(data) && data.length > 0) {
          setApiJobs(data);
        }
      })
      .catch(() => {
        // Fallback smoothly to mockJobs
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  // Merge employer-posted local openings cleanly with API/mock jobs
  const combinedJobs: Job[] = [
    ...customJobs,
    ...apiJobs.filter((j) => !customJobs.some((c) => c.id === j.id)),
  ];

  const filteredJobs = combinedJobs
    .filter((job) => {
      const matchesType = selectedType === "all" || job.type === selectedType;
      const query = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !query ||
        job.title.toLowerCase().includes(query) ||
        job.company.toLowerCase().includes(query) ||
        job.location.toLowerCase().includes(query) ||
        job.requiredSkills.some((skill) => skill.toLowerCase().includes(query));
      return matchesType && matchesQuery;
    })
    .sort((a, b) => {
      if (!sortByMatch) return 0;
      const scoreA = computeJobSkillMatch(
        a,
        completedLessons,
        earnedCerts,
        portfolioDraft?.skills
      ).score;
      const scoreB = computeJobSkillMatch(
        b,
        completedLessons,
        earnedCerts,
        portfolioDraft?.skills
      ).score;
      return scoreB - scoreA;
    });

  const remoteCount = combinedJobs.filter((j) => j.type === "remote").length;

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header Architecture */}
      <section className="luxury-box p-8 sm:p-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <div className="mb-3 inline-flex items-center gap-2 rounded-md border border-[#3B4D7A] bg-[#151B30] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#0EA5E9]">
              <IconBriefcase className="h-3.5 w-3.5" />
              Verified Talent Marketplace
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              High-Signal Engineering Openings
            </h1>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#F1F4F9]/80">
              Ranked dynamically against your completed SkillBridge coding labs, earned
              certificates, and verified portfolio stack.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
            <Link
              href="/job-applications"
              className="btn-amber-cta inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold"
            >
              My Applications
              <IconArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Hairline Marketplace Metrics */}
        <div className="mt-8 grid grid-cols-1 divide-y divide-[#3B4D7A]/60 rounded-xl border border-[#3B4D7A]/70 bg-[#151B30]/90 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          <div className="flex items-center gap-3 px-5 py-4">
            <IconBriefcase className="h-5 w-5 shrink-0 text-[#0EA5E9]" />
            <div>
              <div className="text-lg font-bold tabular-nums text-white">
                {combinedJobs.length} Active Roles
              </div>
              <div className="text-xs text-[#F1F4F9]/70">Screened Local &amp; Remote Teams</div>
            </div>
          </div>
          <div className="flex items-center gap-3 px-5 py-4">
            <IconBuilding className="h-5 w-5 shrink-0 text-[#0EA5E9]" />
            <div>
              <div className="text-lg font-bold tabular-nums text-white">
                {remoteCount} Remote Ready
              </div>
              <div className="text-xs text-[#F1F4F9]/70">Addis Ababa &amp; Distributed Hubs</div>
            </div>
          </div>
          <div className="flex items-center gap-3 px-5 py-4">
            <IconShieldCheck className="h-5 w-5 shrink-0 text-[#F59E0B]" />
            <div>
              <div className="text-lg font-bold text-white">Live Match Scoring</div>
              <div className="text-xs text-[#F1F4F9]/70">Synced With Courses &amp; Assessments</div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter, Sort & Search Bar */}
      <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          {ROLE_FILTERS.map((filter) => {
            const active = selectedType === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                onClick={() => setSelectedType(filter.id)}
                className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "bg-[#0EA5E9] font-semibold text-[#151B30]"
                    : "border border-[#3B4D7A] bg-[#192038] text-[#F1F4F9]/85 hover:border-[#0EA5E9]/70 hover:text-white"
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <button
            type="button"
            onClick={() => setSortByMatch((prev) => !prev)}
            className={`rounded-xl border px-3.5 py-2.5 text-xs font-semibold transition-colors ${
              sortByMatch
                ? "border-[#0EA5E9] bg-[#0EA5E9]/15 text-[#0EA5E9]"
                : "border-[#3B4D7A] bg-[#192038] text-[#F1F4F9]/75"
            }`}
          >
            {sortByMatch ? "Sorted: Best Skill Match" : "Sorted: Default Order"}
          </button>

          <div className="relative w-full sm:w-72">
            <IconSearch className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#F1F4F9]/60" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search role, company, or skill..."
              className="w-full rounded-xl border border-[#3B4D7A] bg-[#192038] py-2.5 pr-9 pl-10 text-sm text-white placeholder:text-[#F1F4F9]/50 focus:border-[#0EA5E9] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-1 text-[#F1F4F9]/60 hover:text-white"
              >
                <IconX className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Role Cards Grid */}
      {loading && combinedJobs.length === 0 ? (
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="luxury-box h-72 animate-pulse bg-[#192038]" />
          ))}
        </div>
      ) : filteredJobs.length === 0 ? (
        <div className="luxury-box mt-8 p-12 text-center">
          <h2 className="text-lg font-semibold text-white">No open roles match your query</h2>
          <p className="mt-2 text-sm text-[#F1F4F9]/75">
            Reset filters or search by core stacks like React, Python, SQL, or Node.js.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery("");
              setSelectedType("all");
            }}
            className="btn-cyan-outline mt-5 rounded-lg px-4 py-2 text-sm font-medium"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredJobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      )}
    </div>
  );
}
