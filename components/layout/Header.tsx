"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { useAuth } from "@/lib/use-auth";
import { LANGUAGE_LABELS, useLanguage } from "@/lib/language-context";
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

export default function Header() {
  const { user, isDemoSession, logout } = useAuth();
  const { lang, cycleLang, ui } = useLanguage();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const navLinks = [
    { href: "/courses", label: ui.nav.courses },
    { href: "/jobs", label: ui.nav.jobs },
    { href: "/assessments", label: ui.nav.assessments },
    { href: "/learning-paths", label: ui.nav.roadmaps },
    { href: "/verify", label: ui.nav.verify },
    { href: "/career-coach", label: ui.nav.coach },
  ];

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

  const workspaceHref = user?.role === "EMPLOYER" ? "/employer/dashboard" : "/dashboard";

  return (
    <>
      <CommandPalette isOpen={searchOpen} onClose={() => setSearchOpen(false)} />

      <header className="sticky top-0 z-50 w-full border-b border-[#3B4D7A]/45 bg-[#151B30]/92 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
          {/* Brand */}
          <div className="flex min-w-0 items-center gap-6">
            <Link
              href="/"
              className="group flex shrink-0 items-center gap-2.5 text-lg font-bold tracking-tight"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#38BDF8] to-[#0EA5E9] text-[#151B30] shadow-[inset_0_1px_0_rgba(255,255,255,0.4)] transition-all group-hover:brightness-110">
                <IconBrandMark size={18} />
              </div>
              <span className="font-extrabold tracking-tight text-white">
                Skill<span className="text-[#0EA5E9]">Bridge</span>
              </span>
            </Link>

            {/* Primary Desktop Nav with Optical Active Hairline */}
            <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
              {navLinks.map((l) => {
                const isActive = pathname === l.href || pathname.startsWith(`${l.href}/`);
                return (
                  <Link
                    key={l.href}
                    href={l.href}
                    className={`relative px-3 py-5 text-[13px] font-medium transition-colors ${
                      isActive
                        ? "font-semibold text-white"
                        : "text-[#F1F4F9]/68 hover:text-white"
                    }`}
                  >
                    {l.label}
                    {isActive && (
                      <span className="absolute right-3 bottom-0 left-3 h-0.5 rounded-full bg-[#0EA5E9]" />
                    )}
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Open quick search"
              className="hidden h-9 cursor-pointer items-center gap-2 rounded-[10px] border border-[#3B4D7A]/44 bg-[#0E1325] px-3 text-xs font-medium text-[#F1F4F9]/78 shadow-[inset_0_1px_2px_rgba(0,0,0,0.3)] transition-colors hover:border-[#0EA5E9]/70 hover:text-white md:flex"
            >
              <IconSearch size={13} className="text-[#0EA5E9]" />
              <span className="hidden xl:inline">Search...</span>
              <kbd className="rounded border border-[#3B4D7A]/45 bg-[#161D33] px-1.5 py-0.5 font-mono text-[10px] text-[#F1F4F9]/68">
                ⌘K
              </kbd>
            </button>

            <button
              type="button"
              onClick={cycleLang}
              title="Switch UI & curriculum language (English / Afaan Oromoo / Amharic / Kiswahili)"
              className="hidden h-9 cursor-pointer items-center gap-1.5 rounded-[10px] border border-[#3B4D7A]/44 bg-[#0E1325] px-3 text-xs font-medium text-[#F1F4F9] shadow-[inset_0_1px_2px_rgba(0,0,0,0.3)] transition-colors hover:border-[#0EA5E9]/70 sm:flex"
            >
              <IconGlobe size={13} className="text-[#0EA5E9]" />
              <span>{LANGUAGE_LABELS[lang]}</span>
            </button>

            {user ? (
              <div className="flex items-center gap-2">
                <div
                  className="hidden h-9 items-center gap-1.5 rounded-[10px] border border-[#F59E0B]/35 bg-[#F59E0B]/10 px-2.5 text-xs font-semibold text-[#F59E0B] md:flex"
                  title={isDemoSession ? `Demo Mode: ${user.name}` : "Active Workspace Session"}
                >
                  <IconFlame size={13} />
                  <span className="max-w-[96px] truncate">{user.name?.split(" ")[0] || "Active"}</span>
                </div>

                <Link href={workspaceHref} className="btn-cyan-solid h-9 px-3.5 text-xs">
                  {user.role === "EMPLOYER" ? "Employer Hub" : ui.nav.workspace}
                </Link>

                <button
                  type="button"
                  onClick={logout}
                  className="btn-cyan-outline hidden h-9 px-3 text-xs sm:inline-flex"
                >
                  Log out
                </button>
              </div>
            ) : (
              <div className="hidden items-center gap-2 sm:flex">
                <Link
                  href="/login"
                  className="inline-flex h-9 items-center rounded-[10px] px-3.5 text-xs font-semibold text-[#F1F4F9]/85 transition-colors hover:bg-[#192038] hover:text-white"
                >
                  {ui.nav.signIn}
                </Link>
                <Link href="/register" className="btn-amber-cta h-9 px-4 text-xs">
                  <span>{ui.nav.startFree}</span>
                  <IconArrowRight size={13} />
                </Link>
              </div>
            )}

            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              className="cursor-pointer rounded-lg border border-[#3B4D7A]/60 bg-[#192038] p-2 text-[#F1F4F9] hover:text-white lg:hidden"
              aria-label="Toggle navigation menu"
            >
              {menuOpen ? <IconX size={18} /> : <IconMenu size={18} />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {menuOpen && (
          <div className="space-y-4 border-t border-[#3B4D7A]/50 bg-[#151B30] px-4 py-5 lg:hidden">
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                setSearchOpen(true);
              }}
              className="flex w-full items-center justify-between rounded-lg border border-[#3B4D7A]/60 bg-[#192038] px-3.5 py-2.5 text-xs font-medium text-[#F1F4F9]"
            >
              <span className="flex items-center gap-2">
                <IconSearch size={14} className="text-[#0EA5E9]" />
                <span>Search courses, jobs, tools...</span>
              </span>
              <kbd className="rounded border border-[#3B4D7A]/60 bg-[#151B30] px-1.5 py-0.5 font-mono text-[10px] text-[#0EA5E9]">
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
                    className={`rounded-lg px-3 py-2.5 text-xs font-semibold ${
                      isActive
                        ? "bg-[#0EA5E9] font-bold text-[#151B30]"
                        : "border border-[#3B4D7A]/50 bg-[#192038] text-[#F1F4F9]"
                    }`}
                  >
                    {l.label}
                  </Link>
                );
              })}
              <Link
                href="/leaderboard"
                onClick={() => setMenuOpen(false)}
                className="rounded-lg border border-[#3B4D7A]/50 bg-[#192038] px-3 py-2.5 text-xs font-semibold text-[#F1F4F9]"
              >
                Leaderboard
              </Link>
              <Link
                href="/forum"
                onClick={() => setMenuOpen(false)}
                className="rounded-lg border border-[#3B4D7A]/50 bg-[#192038] px-3 py-2.5 text-xs font-semibold text-[#F1F4F9]"
              >
                Community
              </Link>
            </div>

            <div className="flex items-center justify-between border-t border-[#3B4D7A]/40 pt-3">
              <button
                type="button"
                onClick={cycleLang}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#3B4D7A]/60 bg-[#192038] px-3 py-1.5 text-xs font-medium text-[#F1F4F9]"
              >
                <IconGlobe size={13} className="text-[#0EA5E9]" />
                <span>{LANGUAGE_LABELS[lang]}</span>
              </button>
              {!user ? (
                <div className="flex items-center gap-2">
                  <Link
                    href="/login"
                    onClick={() => setMenuOpen(false)}
                    className="btn-cyan-outline h-8 px-3 text-xs"
                  >
                    {ui.nav.signIn}
                  </Link>
                  <Link
                    href="/register"
                    onClick={() => setMenuOpen(false)}
                    className="btn-amber-cta h-8 px-4 text-xs"
                  >
                    {ui.nav.startFree}
                  </Link>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <Link
                    href={workspaceHref}
                    onClick={() => setMenuOpen(false)}
                    className="btn-cyan-solid h-8 px-4 text-xs"
                  >
                    {ui.nav.workspace}
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      logout();
                      setMenuOpen(false);
                    }}
                    className="btn-cyan-outline h-8 px-3 text-xs"
                  >
                    Log out
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </header>
    </>
  );
}
