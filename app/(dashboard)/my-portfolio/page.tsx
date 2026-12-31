"use client";

import { useState } from "react";
import Link from "next/link";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import {
  IconArrowRight,
  IconCheck,
  IconCode,
  IconFileText,
  IconShieldCheck,
} from "@/components/ui/Icons";

interface PortfolioDraft {
  bio: string;
  skills: string;
  projects: string;
}

const DEFAULT_PORTFOLIO: PortfolioDraft = {
  bio: "Full-stack TypeScript & React engineer building multilingual web tools across Addis Ababa and remote engineering teams.",
  skills: "TypeScript, React 19, Next.js 16, Tailwind CSS, Node.js, PostgreSQL, Prisma",
  projects:
    "SkillBridge Multilingual Module Localization — Built interactive Amharic and Afaan Oromo glossary preservation pipeline.",
};

export default function MyPortfolioPage() {
  const [draft, setDraft] = useLocalStorage<PortfolioDraft>(
    "skillbridge_portfolio_draft",
    DEFAULT_PORTFOLIO
  );
  const [savedToast, setSavedToast] = useState(false);

  const skillChips = draft.skills
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setDraft(draft);
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 2000);
  }

  return (
    <div className="space-y-6">
      <header className="sb-page-glow flex flex-col gap-4 rounded-2xl border border-[#3B4D7A]/34 bg-[#141A30]/80 p-6 shadow-[inset_0_1px_0_rgba(241,244,249,0.08)] sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="sb-kicker">
            <IconCode className="h-3.5 w-3.5" />
            <span>Public Showcase Editor</span>
          </div>
          <h1 className="sb-page-title mt-2.5 text-2xl sm:text-3xl">My Developer Portfolio</h1>
          <p className="mt-1 text-sm text-[#F1F4F9]/75">
            Maintain your engineering bio, validated stack tags, and highlighted production work.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <Link href="/resume-builder" className="btn-cyan-outline h-9 px-4 text-xs">
            <IconFileText className="h-3.5 w-3.5" />
            Resume Builder
          </Link>
          <Link href="/portfolio/abebe-dev" className="btn-amber-cta h-9 px-4 text-xs">
            Preview Public Profile
            <IconArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </header>

      <div className="sb-workbench grid grid-cols-1 divide-y divide-[#3B4D7A]/28 lg:grid-cols-12 lg:divide-x lg:divide-y-0">
        <form onSubmit={handleSave} className="space-y-5 p-6 lg:col-span-7">
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#F1F4F9]/65">
              Engineering Bio
            </label>
            <textarea
              rows={3}
              value={draft.bio}
              onChange={(e) => setDraft({ ...draft, bio: e.target.value })}
              className="sb-input p-3.5 leading-relaxed"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#F1F4F9]/65">
              Core Technologies (Comma Separated)
            </label>
            <input
              type="text"
              value={draft.skills}
              onChange={(e) => setDraft({ ...draft, skills: e.target.value })}
              className="sb-input h-10 px-4"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#F1F4F9]/65">
              Featured Production Projects
            </label>
            <textarea
              rows={4}
              value={draft.projects}
              onChange={(e) => setDraft({ ...draft, projects: e.target.value })}
              className="sb-input p-3.5 leading-relaxed"
            />
          </div>

          <div className="flex items-center justify-between border-t border-[#3B4D7A]/26 pt-4">
            {savedToast ? (
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0EA5E9]">
                <IconCheck className="h-4 w-4" />
                Saved to workspace storage
              </span>
            ) : (
              <span className="text-xs text-[#F1F4F9]/55">Changes sync to Job Skill Match</span>
            )}

            <button type="submit" className="btn-cyan-solid h-9 px-5 text-xs">
              <IconCheck className="h-4 w-4" />
              Save Snapshot
            </button>
          </div>
        </form>

        {/* Live Candidate Dossier Preview Seam */}
        <aside className="bg-[#0E1325] p-6 lg:col-span-5">
          <div className="flex items-center justify-between border-b border-[#3B4D7A]/26 pb-3.5">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0EA5E9]">
              Recruiter Preview Card
            </span>
            <IconShieldCheck className="h-4 w-4 text-[#0EA5E9]" />
          </div>

          <div className="mt-5 space-y-5">
            <p className="text-sm leading-relaxed text-[#F1F4F9]/88">{draft.bio}</p>

            <div>
              <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-[#F1F4F9]/55">
                Stack Matrix
              </div>
              <div className="flex flex-wrap gap-1.5">
                {skillChips.map((chip) => (
                  <span
                    key={chip}
                    className="rounded-md border border-[#3B4D7A]/40 bg-[#141A31] px-2.5 py-1 font-mono text-[11px] font-medium text-white"
                  >
                    {chip}
                  </span>
                ))}
              </div>
            </div>

            <div className="border-l-2 border-[#F59E0B] pl-3.5">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-[#F59E0B]">
                Highlighted Work
              </div>
              <p className="mt-1 text-xs leading-relaxed text-[#F1F4F9]/80">{draft.projects}</p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
