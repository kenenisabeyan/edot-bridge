"use client";

import { useState } from "react";
import Link from "next/link";
import { PageHeader } from "@/components/ui/PageHeader";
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
  const [selectedTrack, setSelectedTrack] =
    useState<(typeof TRACK_FILTERS)[number]>("All Tracks");

  const rows = LEADERBOARD_DATA.filter(
    (row) => selectedTrack === "All Tracks" || row.track === selectedTrack
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <PageHeader
        kicker="Merit & Consistency Ledger"
        kickerIcon={<IconTrendingUp className="h-3.5 w-3.5" />}
        title="Top Verified Contributors"
        subtitle="Rankings reflect completed coding labs and passed timed evaluations across the SkillBridge engineering community."
        actions={
          <Link href="/assessments" className="btn-amber-cta h-10 px-5">
            <span>Climb Rankings</span>
            <IconArrowRight className="h-4 w-4" />
          </Link>
        }
      />

      {/* Segmented Filter */}
      <div className="sb-segment-bar">
        {TRACK_FILTERS.map((track) => {
          const active = selectedTrack === track;
          return (
            <button
              key={track}
              type="button"
              onClick={() => setSelectedTrack(track)}
              className={`sb-segment-item ${
                active ? "sb-segment-item-active" : "sb-segment-item-idle"
              }`}
            >
              {track}
            </button>
          );
        })}
      </div>

      {/* Rankings Ledger Table */}
      <section className="sb-workbench mt-6">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] border-collapse text-left">
            <thead>
              <tr className="border-b border-[#3B4D7A]/26 bg-[#12182B] text-[11px] font-semibold uppercase tracking-[0.12em] text-[#F1F4F9]/55">
                <th className="px-6 py-4">Rank</th>
                <th className="px-6 py-4">Engineer</th>
                <th className="px-6 py-4">Focus Track</th>
                <th className="px-6 py-4">Credentials</th>
                <th className="px-6 py-4">Consistency</th>
                <th className="px-6 py-4 text-right">Total Points</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#3B4D7A]/22 text-sm">
              {rows.map((row) => (
                <tr key={row.handle} className="transition-colors hover:bg-[#192038]/55">
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex h-8 w-8 items-center justify-center rounded-lg font-mono text-xs font-bold tabular-nums ${
                        row.rank === 1
                          ? "bg-gradient-to-br from-[#FBBF24] to-[#F59E0B] text-[#151B30] ring-2 ring-[#F59E0B]/35 shadow-[0_0_16px_-2px_rgba(245,158,11,0.45)]"
                          : row.rank === 2
                            ? "bg-gradient-to-br from-[#38BDF8] to-[#0EA5E9] text-[#151B30] ring-2 ring-[#0EA5E9]/35"
                            : "border border-[#3B4D7A]/45 bg-[#0E1325] text-white"
                      }`}
                    >
                      {String(row.rank).padStart(2, "0")}
                    </span>
                  </td>

                  <td className="px-6 py-4">
                    <div className="font-semibold text-white">{row.name}</div>
                    <div className="mt-0.5 text-xs text-[#F1F4F9]/55">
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
                    <span className="rounded-md border border-[#3B4D7A]/30 bg-[#12182B] px-2.5 py-1 text-xs font-medium text-[#F1F4F9]/85">
                      {row.track}
                    </span>
                  </td>

                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3 text-xs">
                      <span className="inline-flex items-center gap-1 font-semibold tabular-nums text-white">
                        <IconAward className="h-3.5 w-3.5 text-[#F59E0B]" />
                        {row.verifiedBadges}
                      </span>
                      <span className="inline-flex items-center gap-1 tabular-nums text-[#F1F4F9]/65">
                        <IconCheck className="h-3.5 w-3.5 text-[#0EA5E9]" />
                        {row.modulesCompleted} modules
                      </span>
                    </div>
                  </td>

                  <td className="px-6 py-4">
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium tabular-nums text-[#F1F4F9]/80">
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

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#3B4D7A]/24 bg-[#12182B] px-6 py-3.5 text-xs text-[#F1F4F9]/65">
          <span className="inline-flex items-center gap-2">
            <IconShieldCheck className="h-4 w-4 text-[#0EA5E9]" />
            Verified badges carry 3x weight relative to passive views.
          </span>
          <Link href="/dashboard" className="font-semibold text-[#0EA5E9] hover:text-white">
            Open Your Learner Progress →
          </Link>
        </div>
      </section>
    </div>
  );
}
