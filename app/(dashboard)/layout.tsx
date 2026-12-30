"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  IconAward,
  IconBookOpen,
  IconBriefcase,
  IconBuilding,
  IconCode,
  IconFileText,
  IconLayers,
  IconMenu,
  IconX,
} from "@/components/ui/Icons";

const NAV_ITEMS = [
  { href: "/dashboard", label: "Overview", icon: IconLayers },
  { href: "/my-courses", label: "My Courses", icon: IconBookOpen },
  { href: "/my-certificates", label: "Certificates", icon: IconAward },
  { href: "/my-portfolio", label: "Portfolio Studio", icon: IconCode },
  { href: "/job-applications", label: "Applications", icon: IconBriefcase },
];

const QUICK_TOOLS = [
  { href: "/resume-builder", label: "Resume Builder", icon: IconFileText },
  { href: "/employer/dashboard", label: "Employer Console", icon: IconBuilding },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="mx-auto flex min-h-[calc(100vh-4.5rem)] max-w-7xl flex-col px-4 py-6 sm:px-6 md:flex-row md:gap-8 lg:px-8">
      {/* Mobile Workspace Switcher */}
      <div className="mb-5 flex items-center justify-between rounded-xl border border-[#3B4D7A]/30 bg-[#12182B] px-4 py-3 md:hidden">
        <span className="sb-kicker">
          <span className="h-1.5 w-1.5 rounded-full bg-[#0EA5E9]" />
          Learner Workspace
        </span>
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="btn-cyan-outline h-8 px-3 text-xs"
        >
          {mobileMenuOpen ? <IconX className="h-3.5 w-3.5" /> : <IconMenu className="h-3.5 w-3.5" />}
          {mobileMenuOpen ? "Close" : "Menu"}
        </button>
      </div>

      {mobileMenuOpen && (
        <nav className="mb-6 space-y-1 rounded-xl border border-[#3B4D7A]/30 bg-[#12182B] p-2.5 md:hidden">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center gap-3 rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors ${
                  active
                    ? "bg-[#0EA5E9] font-semibold text-[#151B30]"
                    : "text-[#F1F4F9]/80 hover:bg-[#192038] hover:text-white"
                }`}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
          <div className="my-2 border-t border-[#3B4D7A]/22" />
          {QUICK_TOOLS.map((tool) => {
            const Icon = tool.icon;
            return (
              <Link
                key={tool.href}
                href={tool.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-3 rounded-lg px-3.5 py-2 text-xs font-medium text-[#F1F4F9]/70 hover:bg-[#192038] hover:text-white"
              >
                <Icon className="h-3.5 w-3.5 text-[#0EA5E9]" />
                {tool.label}
              </Link>
            );
          })}
        </nav>
      )}

      {/* Desktop Left Workspace Navigation Rail (Flush Border Seam) */}
      <aside className="hidden w-60 shrink-0 md:block">
        <div className="sb-panel sticky top-24 p-3.5">
          <div className="border-b border-[#3B4D7A]/22 px-2 pb-3">
            <div className="sb-kicker">
              <span className="h-1.5 w-1.5 rounded-full bg-[#0EA5E9]" />
              <span>Candidate Console</span>
            </div>
            <div className="mt-1 text-xs text-[#F1F4F9]/55">
              Learning, Credentials &amp; Hiring
            </div>
          </div>

          <nav className="mt-3 space-y-1">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 rounded-lg px-3 py-2 text-[13px] font-medium transition-colors ${
                    active
                      ? "bg-[#0EA5E9] font-semibold text-[#151B30]"
                      : "text-[#F1F4F9]/80 hover:bg-[#192038] hover:text-white"
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="mt-4 border-t border-[#3B4D7A]/22 pt-3.5">
            <div className="px-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#F1F4F9]/50">
              Utilities
            </div>
            <div className="mt-1.5 space-y-1">
              {QUICK_TOOLS.map((tool) => {
                const Icon = tool.icon;
                return (
                  <Link
                    key={tool.href}
                    href={tool.href}
                    className="flex items-center gap-3 rounded-lg px-3 py-2 text-xs font-medium text-[#F1F4F9]/75 transition-colors hover:bg-[#192038] hover:text-white"
                  >
                    <Icon className="h-4 w-4 text-[#F59E0B]" />
                    <span>{tool.label}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </aside>

      {/* Active Workspace Viewport */}
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}
