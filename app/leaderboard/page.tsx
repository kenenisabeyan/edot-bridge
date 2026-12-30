"use client";

import { useState } from "react";
import Link from "next/link";
import {
  IconArrowRight,
  IconAward,
  IconCheck,
  IconFlame,
  IconShieldCheck,
  IconTrendingUp,
} from "@/components/ui/Icons";

interface RankedEngineer {
  rank: number;
  name: string;
  handle: string;
  track: "Frontend" | "Data & AI" | "Core JS";
  city: string;
  verifiedBadges: number;
  modulesCompleted: number;
  streakDays: number;
  points: number;
}

const LEADERBOARD_DATA: RankedEngineer[] = [
  {
    rank: 1,
    name: "Abebe Bikila",
    handle: "abebe-dev",
    track: "Frontend",
    city: "Addis Ababa",
    verifiedBadges: 4,
    modulesCompleted: 18,
    streakDays: 29,
    points: 2840,
  },
  {
    rank: 2,
    name: "Sara Tadesse",
    handle: "sara-data",
    track: "Data & AI",
    city: "Adama",
    verifiedBadges: 3,
    modulesCompleted: 15,
    streakDays: 21,
    points: 2490,
  },
  {
    rank: 3,
    name: "Dawit Bekele",
    handle: "dawit-js",
    track: "Core JS",
    city: "Hawassa",
    verifiedBadges: 3,
    modulesCompleted: 14,
    streakDays: 16,
    points: 2210,
  },
  {
    rank: 4,
    name: "Hanna Alemu",
    handle: "hanna-ui",
    track: "Frontend",
    city: "Bahir Dar",
    verifiedBadges: 2,
    modulesCompleted: 12,
    streakDays: 14,
    points: 1890,
  },
  {
    rank: 5,
    name: "Chala Gemechu",
    handle: "chala-py",
    track: "Data & AI",
    city: "Jimma",
    verifiedBadges: 2,
    modulesCompleted: 11,
    streakDays: 11,
    points: 1620,
  },
];

const TRACK_FILTERS = ["All Tracks", "Frontend", "Data & AI", "Core JS"] as const;

export default function LeaderboardPage() {
  const [selectedTrack, setSelectedTrack] = useState<(typeof TRACK_FILTERS)[number]>("All Tracks");

  const rows = LEADERBOARD_DATA.filter(
    (row) => selectedTrack === "All Tracks" || row.track === selectedTrack
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <section className="luxury-box p-8 sm:p-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <div className="mb-3 inline-flex items-center gap-2 rounded-md border border-[#3B4D7A] bg-[#151B30] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#0EA5E9]">
              <IconTrendingUp className="h-3.5 w-3.5" />
              Merit & Consistency Ledger
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Top Verified Contributors
            </h1>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#F1F4F9]/80">
              Rankings reflect completed engineering modules and passed skill assessments across the
              SkillBridge community.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
            <Link
              href="/assessments"
              className="btn-amber-cta inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold"
            >
              Climb Rankings
              <IconArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Filter Pills */}
      <div className="mt-8 flex flex-wrap gap-2">
        {TRACK_FILTERS.map((track) => {
          const active = selectedTrack === track;
          return (
            <button
              key={track}
              type="button"
              onClick={() => setSelectedTrack(track)}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                active
                  ? "bg-[#0EA5E9] font-semibold text-[#151B30]"
                  : "border border-[#3B4D7A] bg-[#192038] text-[#F1F4F9]/85 hover:border-[#0EA5E9]/70"
              }`}
            >
              {track}
            </button>
          );
        })}
      </div>

      {/* Rankings Ledger Table */}
      <section className="luxury-box mt-6 overflow-hidden p-0">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] border-collapse text-left">
            <thead>
              <tr className="border-b border-[#3B4D7A] bg-[#151B30] text-xs font-semibold uppercase tracking-wider text-[#F1F4F9]/65">
                <th className="px-6 py-4">Rank</th>
                <th className="px-6 py-4">Engineer</th>
                <th className="px-6 py-4">Focus Track</th>
                <th className="px-6 py-4">Credentials</th>
                <th className="px-6 py-4">Consistency</th>
                <th className="px-6 py-4 text-right">Total Points</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#3B4D7A]/60 text-sm">
              {rows.map((row) => (
                <tr
                  key={row.handle}
                  className="transition-colors hover:bg-[#151B30]/60"
                >
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex h-8 w-8 items-center justify-center rounded-lg font-mono text-xs font-bold tabular-nums ${
                        row.rank === 1
                          ? "bg-[#F59E0B] text-[#151B30]"
                          : row.rank === 2
                            ? "bg-[#0EA5E9] text-[#151B30]"
                            : "border border-[#3B4D7A] bg-[#151B30] text-white"
                      }`}
                    >
                      {String(row.rank).padStart(2, "0")}
                    </span>
                  </td>

                  <td className="px-6 py-4">
                    <div className="font-semibold text-white">{row.name}</div>
                    <div className="mt-0.5 text-xs text-[#F1F4F9]/60">
                      <Link
                        href={`/portfolio/${row.handle}`}
                        className="text-[#0EA5E9] hover:underline"
                      >
                        @{row.handle}
                      </Link>{" "}
                      · {row.city}
                    </div>
                  </td>

                  <td className="px-6 py-4">
                    <span className="rounded-md border border-[#3B4D7A] bg-[#151B30] px-2.5 py-1 text-xs font-medium text-[#F1F4F9]/90">
                      {row.track}
                    </span>
                  </td>

                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3 text-xs">
                      <span className="inline-flex items-center gap-1 font-semibold tabular-nums text-white">
                        <IconAward className="h-3.5 w-3.5 text-[#F59E0B]" />
                        {row.verifiedBadges}
                      </span>
                      <span className="inline-flex items-center gap-1 tabular-nums text-[#F1F4F9]/70">
                        <IconCheck className="h-3.5 w-3.5 text-[#0EA5E9]" />
                        {row.modulesCompleted} modules
                      </span>
                    </div>
                  </td>

                  <td className="px-6 py-4">
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium tabular-nums text-[#F1F4F9]/85">
                      <IconFlame className="h-3.5 w-3.5 text-[#F59E0B]" />
                      {row.streakDays}d streak
                    </span>
                  </td>

                  <td className="px-6 py-4 text-right font-mono font-bold tabular-nums text-[#0EA5E9]">
                    {row.points.toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#3B4D7A]/60 bg-[#151B30]/75 px-6 py-3.5 text-xs text-[#F1F4F9]/70">
          <span className="inline-flex items-center gap-2">
            <IconShieldCheck className="h-4 w-4 text-[#0EA5E9]" />
            Verified badges weigh 3x higher than passive lesson views.
          </span>
          <Link href="/dashboard" className="font-semibold text-[#0EA5E9] hover:text-white">
            Open Your Learner Progress →
          </Link>
        </div>
      </section>
    </div>
  );
}
