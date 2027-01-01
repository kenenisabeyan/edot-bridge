"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { mockCourses } from "@/lib/mock-data/courses";
import { mockJobs } from "@/lib/mock-data/jobs";
import { mockAssessments } from "@/lib/mock-data/assessments";
import {
  IconAward,
  IconBookOpen,
  IconBriefcase,
  IconCode,
  IconFileText,
  IconMessageSquare,
  IconSearch,
  IconShieldCheck,
  IconSparkles,
  IconTerminal,
  IconTrendingUp,
} from "@/components/ui/Icons";

interface CommandItem {
  id: string;
  category: "Courses & Labs" | "Assessments" | "Open Roles" | "Tools";
  title: string;
  subtitle: string;
  href: string;
  iconKey:
    | "code"
    | "book"
    | "award"
    | "briefcase"
    | "sparkles"
    | "file"
    | "trend"
    | "forum"
    | "shield"
    | "terminal";
  badge?: string;
}

const commandItems: CommandItem[] = [
  ...mockCourses.map((c) => ({
    id: `course-${c.id}`,
    category: "Courses & Labs" as const,
    title: c.title,
    subtitle: `${c.lessons.length} Coding Labs · ${c.skillsUnlocked.join(", ")}`,
    href: `/courses/${c.id}`,
    iconKey: (c.category === "Frontend" ? "code" : "book") as "code" | "book",
    badge: c.category,
  })),
  ...mockCourses.flatMap((c) =>
    c.lessons.slice(0, 2).map((l) => ({
      id: `lesson-${c.id}-${l.id}`,
      category: "Courses & Labs" as const,
      title: `Lab: ${l.title}`,
      subtitle: `${c.title} · ${l.durationMinutes} min browser test`,
      href: `/courses/${c.id}/learn/${l.id}`,
      iconKey: "terminal" as const,
    }))
  ),
  ...mockAssessments.map((a) => ({
    id: `assess-${a.id}`,
    category: "Assessments" as const,
    title: a.title,
    subtitle: `${a.track} · Pass ≥ ${a.passingScore}% (${a.questions.length} items)`,
    href: `/assessments/${a.id}`,
    iconKey: "award" as const,
    badge: a.skillTag,
  })),
  ...mockJobs.map((j) => ({
    id: `job-${j.id}`,
    category: "Open Roles" as const,
    title: `${j.title} — ${j.company}`,
    subtitle: `${j.location} · ${j.type} · ${j.requiredSkills.join(", ")}`,
    href: `/jobs/${j.id}`,
    iconKey: "briefcase" as const,
    badge: j.type,
  })),
  {
    id: "tool-verify",
    category: "Tools",
    title: "Verify Digital Credential",
    subtitle: "Public audit lookup for SkillBridge verification IDs",
    href: "/verify",
    iconKey: "shield",
    badge: "Registry",
  },
  {
    id: "tool-coach",
    category: "Tools",
    title: "AI Career Coach",
    subtitle: "6-month roadmaps, mock interviews & salary benchmarks",
    href: "/career-coach",
    iconKey: "sparkles",
    badge: "AI",
  },
  {
    id: "tool-resume",
    category: "Tools",
    title: "ATS Resume Studio",
    subtitle: "Export verified skills and credentials to print PDF",
    href: "/resume-builder",
    iconKey: "file",
  },
  {
    id: "tool-api",
    category: "Tools",
    title: "REST API Console",
    subtitle: "Test platform endpoints live against Next.js Route Handlers",
    href: "/api-docs",
    iconKey: "terminal",
  },
  {
    id: "tool-forum",
    category: "Tools",
    title: "Peer Engineering Forum",
    subtitle: "Discuss architecture patterns & technical localization",
    href: "/forum",
    iconKey: "forum",
  },
  {
    id: "tool-leader",
    category: "Tools",
    title: "Community Leaderboard",
    subtitle: "Top contributors ranked by verified credentials",
    href: "/leaderboard",
    iconKey: "trend",
  },
];

function renderCommandIcon(key: CommandItem["iconKey"]) {
  switch (key) {
    case "code":
      return <IconCode size={15} />;
    case "book":
      return <IconBookOpen size={15} />;
    case "award":
      return <IconAward size={15} />;
    case "briefcase":
      return <IconBriefcase size={15} />;
    case "sparkles":
      return <IconSparkles size={15} />;
    case "file":
      return <IconFileText size={15} />;
    case "trend":
      return <IconTrendingUp size={15} />;
    case "forum":
      return <IconMessageSquare size={15} />;
    case "shield":
      return <IconShieldCheck size={15} />;
    case "terminal":
      return <IconTerminal size={15} />;
  }
}

export function CommandPalette({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => inputRef.current?.focus(), 40);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  const filteredItems = commandItems.filter((item) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      item.title.toLowerCase().includes(q) ||
      item.subtitle.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q) ||
      (item.badge && item.badge.toLowerCase().includes(q))
    );
  });

  const handleClose = () => {
    setQuery("");
    setSelectedIndex(0);
    onClose();
  };

  const handleSelect = (item: CommandItem) => {
    setQuery("");
    setSelectedIndex(0);
    onClose();
    router.push(item.href);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % (filteredItems.length || 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + filteredItems.length) % (filteredItems.length || 1));
    } else if (e.key === "Enter" && filteredItems[selectedIndex]) {
      e.preventDefault();
      handleSelect(filteredItems[selectedIndex]);
    } else if (e.key === "Escape") {
      e.preventDefault();
      handleClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center bg-[#0B0F1D]/80 px-4 pt-20 pb-6 backdrop-blur-md"
      onClick={handleClose}
    >
      <div
        className="sb-workbench flex max-h-[78vh] w-full max-w-2xl flex-col"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleKeyDown}
      >
        <div className="flex items-center gap-3 border-b border-[#3B4D7A]/32 bg-[#0E1325] px-5 py-3.5">
          <IconSearch size={17} className="shrink-0 text-[#0EA5E9]" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            placeholder="Jump to coding labs, assessments, open jobs, or verification tools..."
            className="flex-1 border-none bg-transparent text-sm font-medium text-white outline-none placeholder:text-[#F1F4F9]/42"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="btn-cyan-outline h-7 px-2.5 text-[11px]"
            >
              Clear
            </button>
          )}
          <kbd className="rounded border border-[#3B4D7A]/45 bg-[#161D33] px-2 py-0.5 font-mono text-[10px] text-[#0EA5E9]">
            ESC
          </kbd>
        </div>

        <div className="divide-y divide-[#3B4D7A]/20 overflow-y-auto">
          {filteredItems.length === 0 ? (
            <div className="px-4 py-12 text-center">
              <p className="text-sm font-semibold text-white">No matching platform entries</p>
              <p className="mt-1 text-xs text-[#F1F4F9]/60">
                Try &quot;React&quot;, &quot;Python&quot;, &quot;Remote&quot;, or &quot;Verify&quot;.
              </p>
            </div>
          ) : (
            filteredItems.slice(0, 14).map((item, idx) => {
              const isSelected = idx === selectedIndex;
              const prevCat = idx > 0 ? filteredItems[idx - 1].category : null;
              const showGroupHeader = item.category !== prevCat;

              return (
                <div key={item.id}>
                  {showGroupHeader && (
                    <div className="bg-[#0E1325]/92 px-5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#0EA5E9]">
                      {item.category}
                    </div>
                  )}
                  <button
                    type="button"
                    onClick={() => handleSelect(item)}
                    onMouseEnter={() => setSelectedIndex(idx)}
                    className={`flex w-full cursor-pointer items-center justify-between border-l-2 px-5 py-3 text-left transition-colors ${
                      isSelected
                        ? "border-l-[#0EA5E9] bg-[#0EA5E9]/14"
                        : "border-l-transparent hover:bg-[#1E2747]/45"
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-3.5">
                      <div
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                          isSelected
                            ? "border-[#0EA5E9] bg-[#0EA5E9] text-[#151B30]"
                            : "border-[#3B4D7A]/32 bg-[#12182B] text-[#0EA5E9]"
                        }`}
                      >
                        {renderCommandIcon(item.iconKey)}
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="truncate text-sm font-semibold text-white">
                            {item.title}
                          </span>
                          {item.badge && (
                            <span
                              className={`shrink-0 rounded px-2 py-0.5 font-mono text-[10px] font-semibold uppercase ${
                                isSelected
                                  ? "bg-[#0EA5E9] text-[#151B30]"
                                  : "border border-[#3B4D7A]/32 bg-[#12182B] text-[#F59E0B]"
                              }`}
                            >
                              {item.badge}
                            </span>
                          )}
                        </div>
                        <p className="mt-0.5 truncate text-xs text-[#F1F4F9]/60">{item.subtitle}</p>
                      </div>
                    </div>
                    <span
                      className={`font-mono text-xs ${
                        isSelected ? "text-[#0EA5E9]" : "text-[#F1F4F9]/25"
                      }`}
                    >
                      ↵
                    </span>
                  </button>
                </div>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[#3B4D7A]/26 bg-[#12182B] px-5 py-2.5 text-[11px] text-[#F1F4F9]/55">
          <div className="flex items-center gap-4">
            <span>
              <kbd className="font-mono text-[#0EA5E9]">↑↓</kbd> navigate
            </span>
            <span>
              <kbd className="font-mono text-[#0EA5E9]">↵</kbd> open
            </span>
            <span>
              <kbd className="font-mono text-[#0EA5E9]">ESC</kbd> close
            </span>
          </div>
          <span className="font-mono text-[10px] font-semibold text-[#F1F4F9]/65">
            {filteredItems.length} indexed routes
          </span>
        </div>
      </div>
    </div>
  );
}
