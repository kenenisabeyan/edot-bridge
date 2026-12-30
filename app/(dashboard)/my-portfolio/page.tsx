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
      <header className="luxury-box flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
        <div>
          <div className="inline-flex items-center gap-2 rounded-md border border-[#3B4D7A] bg-[#151B30] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#0EA5E9]">
            <IconCode className="h-3.5 w-3.5" />
            Public Showcase Editor
          </div>
          <h1 className="mt-2.5 text-2xl font-bold text-white sm:text-3xl">My Developer Portfolio</h1>
          <p className="mt-1 text-sm text-[#F1F4F9]/75">
            Maintain your engineering bio, validated stack tags, and highlighted production work.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <Link
            href="/resume-builder"
            className="btn-cyan-outline inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold"
          >
            <IconFileText className="h-3.5 w-3.5" />
            Open Resume Builder
          </Link>
          <Link
            href="/portfolio/abebe-dev"
            className="btn-amber-cta inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold"
          >
            Preview Public Profile
            <IconArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </header>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <form onSubmit={handleSave} className="luxury-box space-y-5 p-6 lg:col-span-7">
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#F1F4F9]/70">
              Engineering Bio
            </label>
            <textarea
              rows={3}
              value={draft.bio}
              onChange={(e) => setDraft({ ...draft, bio: e.target.value })}
              className="w-full rounded-xl border border-[#3B4D7A] bg-[#151B30] p-3.5 text-sm leading-relaxed text-white focus:border-[#0EA5E9] focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#F1F4F9]/70">
              Core Technologies (Comma Separated)
            </label>
            <input
              type="text"
              value={draft.skills}
              onChange={(e) => setDraft({ ...draft, skills: e.target.value })}
              className="w-full rounded-xl border border-[#3B4D7A] bg-[#151B30] px-4 py-3 text-sm text-white focus:border-[#0EA5E9] focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#F1F4F9]/70">
              Featured Production Projects
            </label>
            <textarea
              rows={4}
              value={draft.projects}
              onChange={(e) => setDraft({ ...draft, projects: e.target.value })}
              className="w-full rounded-xl border border-[#3B4D7A] bg-[#151B30] p-3.5 text-sm leading-relaxed text-white focus:border-[#0EA5E9] focus:outline-none"
            />
          </div>

          <div className="flex items-center justify-between pt-2">
            {savedToast ? (
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0EA5E9]">
                <IconCheck className="h-4 w-4" />
                Saved to workspace storage
              </span>
            ) : (
              <span className="text-xs text-[#F1F4F9]/55">Changes sync automatically</span>
            )}

            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-[#0EA5E9] px-5 py-2.5 text-xs font-semibold text-[#151B30] hover:bg-[#38BDF8]"
            >
              <IconCheck className="h-4 w-4" />
              Save Snapshot
            </button>
          </div>
        </form>

        {/* Live Candidate Dossier Preview */}
        <aside className="luxury-box p-6 lg:col-span-5">
          <div className="flex items-center justify-between border-b border-[#3B4D7A]/60 pb-3.5">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#0EA5E9]">
              Recruiter Preview Card
            </span>
            <IconShieldCheck className="h-4 w-4 text-[#0EA5E9]" />
          </div>

          <div className="mt-5 space-y-5">
            <p className="text-sm leading-relaxed text-[#F1F4F9]/85">{draft.bio}</p>

            <div>
              <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#F1F4F9]/60">
                Stack Matrix
              </div>
              <div className="flex flex-wrap gap-1.5">
                {skillChips.map((chip) => (
                  <span
                    key={chip}
                    className="rounded-md border border-[#3B4D7A] bg-[#151B30] px-2.5 py-1 text-xs font-medium text-white"
                  >
                    {chip}
                  </span>
                ))}
              </div>
            </div>

            <div className="nested-box p-4">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#F59E0B]">
                Highlighted Work
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[#F1F4F9]/85">{draft.projects}</p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
