"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";

interface CommandItem {
  id: string;
  category: "Courses" | "Jobs" | "Assessments" | "Tools";
  title: string;
  subtitle: string;
  href: string;
  icon: string;
  badge?: string;
}

const commandItems: CommandItem[] = [
  // Courses
  {
    id: "c1",
    category: "Courses",
    title: "Frontend Development with React",
    subtitle: "React 19, App Router, TypeScript & State Management",
    href: "/courses/1",
    icon: "⚛️",
    badge: "Popular"
  },
  {
    id: "c2",
    category: "Courses",
    title: "Python for Data Science & AI",
    subtitle: "Pandas, NumPy, and practical machine learning",
    href: "/courses/2",
    icon: "🐍",
    badge: "50 XP"
  },
  {
    id: "c3",
    category: "Courses",
    title: "Explore All 500+ Curricula",
    subtitle: "Browse courses translated into Afaan Oromoo & Amharic",
    href: "/courses",
    icon: "📚"
  },

  // Assessments
  {
    id: "a1",
    category: "Assessments",
    title: "React Fundamentals Assessment",
    subtitle: "Earn verified digital credential (Passing: 70%)",
    href: "/assessments/assess-1",
    icon: "🏆",
    badge: "Certified"
  },
  {
    id: "a2",
    category: "Assessments",
    title: "Take All Verified Skill Exams",
    subtitle: "Proctored tests recognized by East Africa hiring partners",
    href: "/assessments",
    icon: "📝"
  },

  // Jobs
  {
    id: "j1",
    category: "Jobs",
    title: "Frontend Developer • TechCorp Ethiopia",
    subtitle: "Addis Ababa / Hybrid • ETB 30,000 - 50,000/mo",
    href: "/jobs/job1",
    icon: "💼",
    badge: "Urgent"
  },
  {
    id: "j2",
    category: "Jobs",
    title: "Data Analyst • DataSolve",
    subtitle: "Remote • ETB 40,000 - 60,000/mo",
    href: "/jobs/job2",
    icon: "📊"
  },
  {
    id: "j3",
    category: "Jobs",
    title: "Browse All Open Tech Roles",
    subtitle: "Direct recruiter applications with verified portfolio",
    href: "/jobs",
    icon: "🎯"
  },

  // Tools
  {
    id: "t1",
    category: "Tools",
    title: "AI Career Coach & Copilot",
    subtitle: "Interactive roadmaps, mock technical interviews & salary stats",
    href: "/career-coach",
    icon: "🤖",
    badge: "AI 24/7"
  },
  {
    id: "t2",
    category: "Tools",
    title: "Interactive Resume Builder",
    subtitle: "Craft and export PDF resume with SkillBridge verified credentials",
    href: "/resume-builder",
    icon: "📄"
  },
  {
    id: "t3",
    category: "Tools",
    title: "Community XP Leaderboard",
    subtitle: "Global league rankings and weekly quest milestones",
    href: "/leaderboard",
    icon: "⚡"
  },
  {
    id: "t4",
    category: "Tools",
    title: "Developer Peer Forum",
    subtitle: "Ask technical questions and review code with peers",
    href: "/forum",
    icon: "💬"
  },
  {
    id: "t5",
    category: "Tools",
    title: "Verify Digital Credential",
    subtitle: "Public cryptographic lookup for SkillBridge certificates",
    href: "/verify",
    icon: "🛡️",
    badge: "Registry"
  },
  {
    id: "t6",
    category: "Tools",
    title: "Interactive REST API Explorer",
    subtitle: "Live OpenAPI endpoint reference and interactive runner",
    href: "/api-docs",
    icon: "🔌"
  }
];

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CommandPalette({ isOpen, onClose }: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => inputRef.current?.focus(), 50);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  const filteredItems = commandItems.filter(item => {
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
      setSelectedIndex(prev => (prev + 1) % (filteredItems.length || 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex(prev => (prev - 1 + filteredItems.length) % (filteredItems.length || 1));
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
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 100,
        backgroundColor: "rgba(10, 14, 26, 0.85)",
        backdropFilter: "blur(14px)",
        WebkitBackdropFilter: "blur(14px)",
        display: "flex",
        alignItems: "flex-start",
        justifyContent: "center",
        padding: "80px 16px 24px"
      }}
      onClick={handleClose}
    >
      <div
        className="luxury-box"
        style={{
          width: "100%",
          maxWidth: 640,
          overflow: "hidden",
          boxShadow: "0 25px 70px -15px rgba(0, 0, 0, 0.9), 0 0 40px rgba(14, 165, 233, 0.2)",
          border: "1px solid rgba(14, 165, 233, 0.35)",
          display: "flex",
          flexDirection: "column",
          maxHeight: "80vh"
        }}
        onClick={e => e.stopPropagation()}
        onKeyDown={handleKeyDown}
      >
        {/* Top Search Input Bay */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            padding: "16px 20px",
            borderBottom: "1px solid rgba(59, 77, 122, 0.4)",
            background: "linear-gradient(90deg, rgba(25, 32, 56, 0.95) 0%, rgba(21, 27, 48, 0.98) 100%)"
          }}
        >
          <span style={{ fontSize: 18, color: "#0EA5E9" }}>🔍</span>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={e => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            placeholder="Type to search courses, jobs, assessments, or tools..."
            style={{
              flex: 1,
              backgroundColor: "transparent",
              border: "none",
              outline: "none",
              color: "#FFFFFF",
              fontSize: 15,
              fontWeight: 600
            }}
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              style={{
                backgroundColor: "rgba(255, 255, 255, 0.08)",
                border: "none",
                borderRadius: 6,
                color: "#F1F4F9",
                fontSize: 11,
                padding: "2px 8px",
                cursor: "pointer"
              }}
            >
              Clear
            </button>
          )}
          <kbd
            style={{
              backgroundColor: "#151B30",
              border: "1px solid rgba(59, 77, 122, 0.6)",
              borderRadius: 6,
              padding: "2px 8px",
              fontSize: 11,
              fontFamily: "monospace",
              color: "#0EA5E9"
            }}
          >
            ESC
          </kbd>
        </div>

        {/* Results List */}
        <div
          style={{
            overflowY: "auto",
            padding: "12px",
            display: "flex",
            flexDirection: "column",
            gap: 4
          }}
        >
          {filteredItems.length === 0 ? (
            <div style={{ padding: "40px 20px", textAlign: "center" }}>
              <p style={{ color: "#FFFFFF", fontSize: 16, fontWeight: 700, margin: "0 0 4px" }}>
                No matching results found
              </p>
              <p style={{ color: "#F1F4F9", fontSize: 13, opacity: 0.7, margin: 0 }}>
                Try searching for &quot;React&quot;, &quot;Python&quot;, &quot;Assessment&quot;, or &quot;Coach&quot;.
              </p>
            </div>
          ) : (
            filteredItems.map((item, idx) => {
              const isSelected = idx === selectedIndex;
              return (
                <div
                  key={item.id}
                  onClick={() => handleSelect(item)}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "12px 14px",
                    borderRadius: 12,
                    cursor: "pointer",
                    backgroundColor: isSelected ? "rgba(14, 165, 233, 0.15)" : "transparent",
                    border: isSelected ? "1px solid rgba(14, 165, 233, 0.4)" : "1px solid transparent",
                    transition: "all 0.15s ease"
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                    <div
                      style={{
                        width: 38,
                        height: 38,
                        borderRadius: 10,
                        backgroundColor: isSelected ? "#0EA5E9" : "rgba(21, 27, 48, 0.8)",
                        color: isSelected ? "#151B30" : "#F1F4F9",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: 18,
                        flexShrink: 0,
                        border: "1px solid rgba(59, 77, 122, 0.4)",
                        transition: "all 0.15s ease"
                      }}
                    >
                      {item.icon}
                    </div>
                    <div>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <span style={{ color: isSelected ? "#FFFFFF" : "#F1F4F9", fontSize: 14, fontWeight: 700 }}>
                          {item.title}
                        </span>
                        {item.badge && (
                          <span
                            style={{
                              backgroundColor: isSelected ? "#0EA5E9" : "rgba(245, 158, 11, 0.15)",
                              color: isSelected ? "#151B30" : "#F59E0B",
                              borderRadius: 999,
                              padding: "2px 8px",
                              fontSize: 10,
                              fontWeight: 800,
                              border: `1px solid ${isSelected ? "#0EA5E9" : "rgba(245, 158, 11, 0.3)"}`
                            }}
                          >
                            {item.badge}
                          </span>
                        )}
                      </div>
                      <p style={{ color: "#F1F4F9", fontSize: 12, margin: "2px 0 0", opacity: 0.7 }}>
                        {item.subtitle}
                      </p>
                    </div>
                  </div>

                  <span
                    style={{
                      color: isSelected ? "#0EA5E9" : "rgba(255, 255, 255, 0.2)",
                      fontSize: 14,
                      fontWeight: 800
                    }}
                  >
                    ↵
                  </span>
                </div>
              );
            })
          )}
        </div>

        {/* Bottom Keyboard Guide */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "10px 18px",
            borderTop: "1px solid rgba(59, 77, 122, 0.3)",
            backgroundColor: "rgba(21, 27, 48, 0.6)",
            fontSize: 11,
            color: "rgba(241, 244, 249, 0.6)"
          }}
        >
          <div style={{ display: "flex", gap: 14 }}>
            <span><kbd style={{ color: "#0EA5E9" }}>↑↓</kbd> to navigate</span>
            <span><kbd style={{ color: "#0EA5E9" }}>↵</kbd> to select</span>
            <span><kbd style={{ color: "#0EA5E9" }}>ESC</kbd> to close</span>
          </div>
          <span style={{ color: "#0EA5E9", fontWeight: 700 }}>
            ⚡ SkillBridge Instant Search
          </span>
        </div>
      </div>
    </div>
  );
}
