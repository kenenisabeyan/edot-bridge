"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { useAuth } from "@/lib/use-auth";
import { CommandPalette } from "./CommandPalette";
import {
  IconArrowRight,
  IconBrandMark,
  IconFlame,
  IconGlobe,
  IconMenu,
  IconSearch,
  IconX,
} from "@/components/ui/Icons";

const navLinks = [
  { href: "/courses", label: "Courses" },
  { href: "/jobs", label: "Jobs" },
  { href: "/assessments", label: "Assessments" },
  { href: "/learning-paths", label: "Roadmaps" },
  { href: "/verify", label: "Verify" },
  { href: "/career-coach", label: "AI Coach" },
];

export default function Header() {
  const { user, logout } = useAuth();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [lang, setLang] = useState<"om" | "am" | "en">("om");

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const langLabels = {
    om: "Oromoo",
    am: "አማርኛ",
    en: "English",
  };

  const cycleLang = () => {
    if (lang === "om") setLang("am");
    else if (lang === "am") setLang("en");
    else setLang("om");
  };

  return (
    <>
      <CommandPalette isOpen={searchOpen} onClose={() => setSearchOpen(false)} />

      <header className="sticky top-0 z-50 w-full backdrop-blur-xl bg-[#151B30]/92 border-b border-[#3B4D7A]/45">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6 max-w-7xl gap-4">
          {/* Brand */}
          <div className="flex items-center gap-6">
            <Link
              href="/"
              className="flex items-center gap-2.5 font-bold text-lg tracking-tight shrink-0 group"
            >
              <div className="w-8 h-8 rounded-lg bg-[#0EA5E9] text-[#151B30] flex items-center justify-center group-hover:brightness-110 transition-all">
                <IconBrandMark size={18} />
              </div>
              <span className="text-white font-extrabold tracking-tight">
                Skill<span className="text-[#0EA5E9]">Bridge</span>
              </span>
            </Link>

            {/* Primary Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
              {navLinks.map((l) => {
                const isActive = pathname === l.href || pathname.startsWith(`${l.href}/`);
                return (
                  <Link
                    key={l.href}
                    href={l.href}
                    className={`px-3 py-1.5 rounded-lg text-[13px] font-medium transition-colors ${
                      isActive
                        ? "text-[#0EA5E9] bg-[#192038] font-semibold"
                        : "text-[#F1F4F9]/75 hover:text-white hover:bg-[#192038]/60"
                    }`}
                  >
                    {l.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Right Controls */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Open quick search"
              className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#192038]/90 border border-[#3B4D7A]/60 text-xs font-medium text-[#F1F4F9]/75 hover:border-[#0EA5E9] hover:text-white transition-colors cursor-pointer"
            >
              <IconSearch size={13} className="text-[#0EA5E9]" />
              <span className="hidden xl:inline">Search...</span>
              <kbd className="px-1.5 py-0.5 rounded bg-[#151B30] border border-[#3B4D7A]/60 text-[10px] font-mono text-[#F1F4F9]/70">
                ⌘K
              </kbd>
            </button>

            <button
              type="button"
              onClick={cycleLang}
              title="Switch curriculum language (Afaan Oromoo / Amharic / English)"
              className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#192038]/80 border border-[#3B4D7A]/60 hover:border-[#0EA5E9] text-xs font-medium text-[#F1F4F9] transition-colors cursor-pointer"
            >
              <IconGlobe size={13} className="text-[#0EA5E9]" />
              <span>{langLabels[lang]}</span>
            </button>

            {user ? (
              <div className="flex items-center gap-2">
                <div
                  className="hidden md:flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-[#F59E0B]/10 border border-[#F59E0B]/35 text-[#F59E0B]"
                  title="7-Day Active Learning Streak"
                >
                  <IconFlame size={13} />
                  <span className="tabular-nums">7d</span>
                </div>

                <Link
                  href="/dashboard"
                  className="px-3.5 py-1.5 rounded-lg text-xs font-bold bg-[#FFFFFF] text-[#151B30] hover:bg-[#F1F4F9] transition-colors"
                >
                  Workspace
                </Link>

                <button
                  type="button"
                  onClick={logout}
                  className="hidden sm:inline-flex px-3 py-1.5 rounded-lg text-xs font-medium text-[#F1F4F9]/75 hover:text-white border border-[#3B4D7A]/60 hover:border-[#0EA5E9]/50 transition-colors cursor-pointer"
                >
                  Log out
                </button>
              </div>
            ) : (
              <div className="hidden sm:flex items-center gap-2">
                <Link
                  href="/login"
                  className="px-3.5 py-1.5 rounded-lg text-xs font-semibold text-[#F1F4F9]/85 hover:text-white transition-colors"
                >
                  Sign in
                </Link>
                <Link
                  href="/register"
                  className="btn-amber-cta px-4 py-1.5 rounded-lg text-xs font-bold inline-flex items-center gap-1.5"
                >
                  <span>Start Free</span>
                  <IconArrowRight size={13} />
                </Link>
              </div>
            )}

            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              className="lg:hidden p-2 rounded-lg bg-[#192038] border border-[#3B4D7A]/60 text-[#F1F4F9] hover:text-white cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {menuOpen ? <IconX size={18} /> : <IconMenu size={18} />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {menuOpen && (
          <div className="lg:hidden border-t border-[#3B4D7A]/50 bg-[#151B30] px-4 py-5 space-y-4">
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                setSearchOpen(true);
              }}
              className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg bg-[#192038] border border-[#3B4D7A]/60 text-xs font-medium text-[#F1F4F9]"
            >
              <span className="flex items-center gap-2">
                <IconSearch size={14} className="text-[#0EA5E9]" />
                <span>Search courses, jobs, tools...</span>
              </span>
              <kbd className="px-1.5 py-0.5 rounded bg-[#151B30] border border-[#3B4D7A]/60 text-[10px] font-mono text-[#0EA5E9]">
                ⌘K
              </kbd>
            </button>

            <div className="grid grid-cols-2 gap-2">
              {navLinks.map((l) => {
                const isActive = pathname === l.href;
                return (
                  <Link
                    key={l.href}
                    href={l.href}
                    onClick={() => setMenuOpen(false)}
                    className={`px-3 py-2.5 rounded-lg text-xs font-semibold ${
                      isActive
                        ? "bg-[#0EA5E9] text-[#151B30] font-bold"
                        : "bg-[#192038] border border-[#3B4D7A]/50 text-[#F1F4F9]"
                    }`}
                  >
                    {l.label}
                  </Link>
                );
              })}
              <Link
                href="/leaderboard"
                onClick={() => setMenuOpen(false)}
                className="px-3 py-2.5 rounded-lg text-xs font-semibold bg-[#192038] border border-[#3B4D7A]/50 text-[#F1F4F9]"
              >
                Leaderboard
              </Link>
              <Link
                href="/forum"
                onClick={() => setMenuOpen(false)}
                className="px-3 py-2.5 rounded-lg text-xs font-semibold bg-[#192038] border border-[#3B4D7A]/50 text-[#F1F4F9]"
              >
                Community
              </Link>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-[#3B4D7A]/40">
              <button
                type="button"
                onClick={cycleLang}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#192038] border border-[#3B4D7A]/60 text-xs font-medium text-[#F1F4F9]"
              >
                <IconGlobe size={13} className="text-[#0EA5E9]" />
                <span>{langLabels[lang]}</span>
              </button>
              {!user ? (
                <div className="flex items-center gap-2">
                  <Link
                    href="/login"
                    onClick={() => setMenuOpen(false)}
                    className="px-3 py-1.5 rounded-lg text-xs font-semibold text-[#F1F4F9] border border-[#3B4D7A]"
                  >
                    Sign in
                  </Link>
                  <Link
                    href="/register"
                    onClick={() => setMenuOpen(false)}
                    className="btn-amber-cta px-4 py-1.5 rounded-lg text-xs font-bold"
                  >
                    Start Free
                  </Link>
                </div>
              ) : (
                <Link
                  href="/dashboard"
                  onClick={() => setMenuOpen(false)}
                  className="px-4 py-1.5 rounded-lg text-xs font-bold bg-[#FFFFFF] text-[#151B30]"
                >
                  Open Workspace
                </Link>
              )}
            </div>
          </div>
        )}
      </header>
    </>
  );
}
