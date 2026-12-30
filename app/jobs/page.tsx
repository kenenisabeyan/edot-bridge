"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { mockJobs, type Job } from "@/lib/mock-data/jobs";
import type { Certificate } from "@/lib/mock-data/certificates";
import { computeJobSkillMatch } from "@/lib/skill-match";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { JobCard } from "@/components/jobs/JobCard";
import { PageHeader } from "@/components/ui/PageHeader";
import { IconArrowRight, IconBriefcase, IconSearch, IconX } from "@/components/ui/Icons";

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
      <PageHeader
        kicker="Verified Talent Marketplace"
        kickerIcon={<IconBriefcase className="h-3.5 w-3.5" />}
        title="High-Signal Engineering Openings"
        subtitle="Dynamically ranked against your completed coding labs, passed exams, and verified portfolio stack."
        actions={
          <Link href="/job-applications" className="btn-amber-cta h-10 px-5">
            <span>My Applications</span>
            <IconArrowRight className="h-4 w-4" />
          </Link>
        }
        metrics={[
          {
            label: "Active Positions",
            value: `${combinedJobs.length} Roles Open`,
            sublabel: "Addis Ababa & Global Teams",
            accent: "cyan",
          },
          {
            label: "Remote Flexibility",
            value: `${remoteCount} Remote Tracks`,
            sublabel: "Distributed Engineering Ready",
          },
          {
            label: "Ranking Engine",
            value: "Live Skill Match %",
            sublabel: "Synced With Earned Certificates",
            accent: "amber",
          },
        ]}
      />

      {/* Filter, Sort & Search Toolbar */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="sb-segment-bar">
          {ROLE_FILTERS.map((filter) => {
            const active = selectedType === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                onClick={() => setSelectedType(filter.id)}
                className={`sb-segment-item ${
                  active ? "sb-segment-item-active" : "sb-segment-item-idle"
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
          <button
            type="button"
            onClick={() => setSortByMatch((prev) => !prev)}
            className={`btn-cyan-outline h-10 px-3.5 text-xs ${
              sortByMatch ? "border-[#0EA5E9]/70 text-[#0EA5E9]" : ""
            }`}
          >
            {sortByMatch ? "Sorted: Best Skill Match" : "Sorted: Default Order"}
          </button>

          <div className="relative w-full sm:w-72">
            <IconSearch className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#F1F4F9]/55" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search role, company, or skill..."
              className="sb-input h-10 pr-9 pl-10 text-xs"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-1 text-[#F1F4F9]/55 hover:text-white"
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
            <div key={i} className="sb-panel h-72 animate-pulse" />
          ))}
        </div>
      ) : filteredJobs.length === 0 ? (
        <div className="sb-panel mt-8 p-12 text-center">
          <h2 className="sb-card-title text-lg">No open roles match your query</h2>
          <p className="mt-2 text-sm text-[#F1F4F9]/70">
            Reset filters or search by core stacks like React, Python, SQL, or Node.js.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery("");
              setSelectedType("all");
            }}
            className="btn-cyan-outline mt-5 h-9 px-4 text-xs"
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
