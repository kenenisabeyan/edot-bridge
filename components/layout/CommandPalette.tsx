"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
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
  category: "Courses" | "Jobs" | "Assessments" | "Tools";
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
  {
    id: "c1",
    category: "Courses",
    title: "Frontend Development with React",
    subtitle: "React 19, Components, State & Hooks",
    href: "/courses/1",
    iconKey: "code",
    badge: "Popular",
  },
  {
    id: "c2",
    category: "Courses",
    title: "Python for Data Science",
    subtitle: "Python fundamentals, Pandas & data analysis",
    href: "/courses/2",
    iconKey: "book",
  },
  {
    id: "c3",
    category: "Courses",
    title: "Browse All Courses",
    subtitle: "Multilingual tech curricula with interactive sandboxes",
    href: "/courses",
    iconKey: "book",
  },
  {
    id: "a1",
    category: "Assessments",
    title: "React Fundamentals Assessment",
    subtitle: "Timed proctored exam (Passing: 70%)",
    href: "/assessments/assess-1",
    iconKey: "award",
    badge: "Certified",
  },
  {
    id: "a2",
    category: "Assessments",
    title: "Skill Assessment Catalog",
    subtitle: "Earn cryptographic credentials recognized by employers",
    href: "/assessments",
    iconKey: "award",
  },
  {
    id: "j1",
    category: "Jobs",
    title: "Frontend Developer — TechCorp Ethiopia",
    subtitle: "Addis Ababa • Full-time • ETB 30,000 - 50,000/mo",
    href: "/jobs/job1",
    iconKey: "briefcase",
    badge: "Urgent",
  },
  {
    id: "j2",
    category: "Jobs",
    title: "Data Analyst — DataSolve",
    subtitle: "Remote • ETB 40,000 - 60,000/mo",
    href: "/jobs/job2",
    iconKey: "briefcase",
  },
  {
    id: "j3",
    category: "Jobs",
    title: "Explore All Tech Roles",
    subtitle: "Direct pipeline applications with verified credentials",
    href: "/jobs",
    iconKey: "briefcase",
  },
  {
    id: "t1",
    category: "Tools",
    title: "AI Career Coach",
    subtitle: "Roadmaps, mock technical interviews & salary benchmarks",
    href: "/career-coach",
    iconKey: "sparkles",
    badge: "AI Copilot",
  },
  {
    id: "t2",
    category: "Tools",
    title: "Interactive Resume Studio",
    subtitle: "Craft and export print-ready technical CV PDFs",
    href: "/resume-builder",
    iconKey: "file",
  },
  {
    id: "t3",
    category: "Tools",
    title: "Community Leaderboard",
    subtitle: "Learner rankings and weekly milestones",
    href: "/leaderboard",
    iconKey: "trend",
  },
  {
    id: "t4",
    category: "Tools",
    title: "Developer Peer Forum",
    subtitle: "Technical discussions and community code reviews",
    href: "/forum",
    iconKey: "forum",
  },
  {
    id: "t5",
    category: "Tools",
    title: "Verify Digital Credential",
    subtitle: "Public cryptographic lookup for SkillBridge certificates",
    href: "/verify",
    iconKey: "shield",
    badge: "Registry",
  },
  {
    id: "t6",
    category: "Tools",
    title: "REST API Explorer",
    subtitle: "Interactive OpenAPI reference and live endpoint tester",
    href: "/api-docs",
    iconKey: "terminal",
  },
];

function renderCommandIcon(key: CommandItem["iconKey"]) {
  switch (key) {
    case "code":
      return <IconCode size={16} />;
    case "book":
      return <IconBookOpen size={16} />;
    case "award":
      return <IconAward size={16} />;
    case "briefcase":
      return <IconBriefcase size={16} />;
    case "sparkles":
      return <IconSparkles size={16} />;
    case "file":
      return <IconFileText size={16} />;
    case "trend":
      return <IconTrendingUp size={16} />;
    case "forum":
      return <IconMessageSquare size={16} />;
    case "shield":
      return <IconShieldCheck size={16} />;
    case "terminal":
      return <IconTerminal size={16} />;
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
    const q = query.toLowerCase();
    return (
      item.title.toLowerCase().includes(q) ||
      item.subtitle.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q)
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
      className="fixed inset-0 z-[100] bg-[#0B0F1D]/80 backdrop-blur-md flex items-start justify-center pt-20 px-4 pb-6"
      onClick={handleClose}
    >
      <div
        className="glass-window w-full max-w-2xl overflow-hidden flex flex-col max-h-[80vh]"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleKeyDown}
      >
        <div className="flex items-center gap-3 px-5 py-4 border-b border-[#3B4D7A]/45 bg-[#151B30]/75">
          <IconSearch size={18} className="text-[#0EA5E9] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            placeholder="Search courses, jobs, assessments, or tools..."
            className="flex-1 bg-transparent border-none outline-none text-white text-sm font-medium placeholder:text-[#F1F4F9]/40"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="px-2 py-0.5 rounded bg-[#192038] text-[#F1F4F9]/80 text-xs hover:text-white cursor-pointer"
            >
              Clear
            </button>
          )}
          <kbd className="px-2 py-0.5 rounded bg-[#151B30] border border-[#3B4D7A]/60 text-[11px] font-mono text-[#0EA5E9]">
            ESC
          </kbd>
        </div>

        <div className="overflow-y-auto p-3 space-y-1">
          {filteredItems.length === 0 ? (
            <div className="py-10 px-4 text-center">
              <p className="text-sm font-bold text-white mb-1">No matching results</p>
              <p className="text-xs text-[#F1F4F9]/65">
                Try &quot;React&quot;, &quot;Python&quot;, &quot;Verify&quot;, or &quot;API&quot;.
              </p>
            </div>
          ) : (
            filteredItems.map((item, idx) => {
              const isSelected = idx === selectedIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item)}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  className={`w-full text-left flex items-center justify-between px-3.5 py-3 rounded-xl transition-colors cursor-pointer ${
                    isSelected
                      ? "bg-[#0EA5E9]/14 border border-[#0EA5E9]/40"
                      : "border border-transparent hover:bg-[#192038]/60"
                  }`}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div
                      className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 border transition-colors ${
                        isSelected
                          ? "bg-[#0EA5E9] text-[#151B30] border-[#0EA5E9]"
                          : "bg-[#151B30] text-[#0EA5E9] border-[#3B4D7A]/50"
                      }`}
                    >
                      {renderCommandIcon(item.iconKey)}
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-white truncate">
                          {item.title}
                        </span>
                        {item.badge && (
                          <span
                            className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider shrink-0 ${
                              isSelected
                                ? "bg-[#0EA5E9] text-[#151B30]"
                                : "bg-[#151B30] text-[#F59E0B] border border-[#3B4D7A]/50"
                            }`}
                          >
                            {item.badge}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-[#F1F4F9]/65 truncate mt-0.5">{item.subtitle}</p>
                    </div>
                  </div>
                  <span className={`text-xs font-mono ${isSelected ? "text-[#0EA5E9]" : "text-[#F1F4F9]/30"}`}>
                    ↵
                  </span>
                </button>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between px-5 py-2.5 border-t border-[#3B4D7A]/35 bg-[#151B30]/75 text-[11px] text-[#F1F4F9]/60">
          <div className="flex items-center gap-4">
            <span>
              <kbd className="text-[#0EA5E9] font-mono">↑↓</kbd> navigate
            </span>
            <span>
              <kbd className="text-[#0EA5E9] font-mono">↵</kbd> open
            </span>
            <span>
              <kbd className="text-[#0EA5E9] font-mono">ESC</kbd> close
            </span>
          </div>
          <span className="text-[#0EA5E9] font-semibold">SkillBridge Search</span>
        </div>
      </div>
    </div>
  );
}
