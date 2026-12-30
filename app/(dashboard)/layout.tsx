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
      <div className="mb-5 flex items-center justify-between rounded-xl border border-[#3B4D7A] bg-[#192038] px-4 py-3 md:hidden">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#0EA5E9]">
          Learner Workspace
        </span>
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#3B4D7A] bg-[#151B30] px-3 py-1.5 text-xs font-semibold text-white"
        >
          {mobileMenuOpen ? <IconX className="h-4 w-4" /> : <IconMenu className="h-4 w-4" />}
          {mobileMenuOpen ? "Close Menu" : "Workspace Menu"}
        </button>
      </div>

      {mobileMenuOpen && (
        <nav className="mb-6 space-y-1 rounded-xl border border-[#3B4D7A] bg-[#192038] p-3 md:hidden">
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
                    : "text-[#F1F4F9]/85 hover:bg-[#151B30] hover:text-white"
                }`}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
          <div className="my-2 border-t border-[#3B4D7A]/60" />
          {QUICK_TOOLS.map((tool) => {
            const Icon = tool.icon;
            return (
              <Link
                key={tool.href}
                href={tool.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-3 rounded-lg px-3.5 py-2 text-xs font-medium text-[#F1F4F9]/75 hover:bg-[#151B30] hover:text-white"
              >
                <Icon className="h-3.5 w-3.5 text-[#0EA5E9]" />
                {tool.label}
              </Link>
            );
          })}
        </nav>
      )}

      {/* Desktop Left Workspace Navigation Rail */}
      <aside className="hidden w-64 shrink-0 md:block">
        <div className="luxury-box sticky top-24 p-4">
          <div className="border-b border-[#3B4D7A]/60 px-2 pb-3">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-[#0EA5E9]">
              Candidate Console
            </div>
            <div className="mt-0.5 text-xs text-[#F1F4F9]/65">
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
                  className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                    active
                      ? "bg-[#0EA5E9] font-semibold text-[#151B30]"
                      : "text-[#F1F4F9]/85 hover:bg-[#151B30] hover:text-white"
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="mt-5 border-t border-[#3B4D7A]/60 pt-4">
            <div className="px-2 text-[11px] font-semibold uppercase tracking-wider text-[#F1F4F9]/55">
              Utilities
            </div>
            <div className="mt-2 space-y-1">
              {QUICK_TOOLS.map((tool) => {
                const Icon = tool.icon;
                return (
                  <Link
                    key={tool.href}
                    href={tool.href}
                    className="flex items-center gap-3 rounded-xl px-3.5 py-2 text-xs font-medium text-[#F1F4F9]/80 transition-colors hover:bg-[#151B30] hover:text-white"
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
