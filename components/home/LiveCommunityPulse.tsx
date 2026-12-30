"use client";

import { useState, useEffect } from "react";
import { IconCheck, IconGlobe, IconShieldCheck } from "@/components/ui/Icons";

const activities = [
  "1,420 developers solving browser labs across 30+ countries",
  "Verified React Specialist credential issued · Audit ID: ver_abc123",
  "TechCorp Ethiopia opened Addis Ababa & remote engineering roles",
  "Synchronized Afaan Oromoo & Amharic modules live for Next.js 16",
];

export function LiveCommunityPulse() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setCurrentIdx((prev) => (prev + 1) % activities.length);
        setVisible(true);
      }, 220);
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full border-y border-[#3B4D7A]/25 bg-[#12182B] px-4 py-2.5 sm:px-6">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 text-xs">
        <div className="flex items-center gap-3 overflow-hidden">
          <span className="inline-flex shrink-0 items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#0EA5E9]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#0EA5E9]" />
            Activity
          </span>
          <span className="text-[#3B4D7A]/60">|</span>
          <p
            className={`truncate font-medium text-[#F1F4F9]/80 transition-all duration-300 ${
              visible ? "translate-y-0 opacity-100" : "-translate-y-1 opacity-0"
            }`}
          >
            {activities[currentIdx]}
          </p>
        </div>

        <div className="hidden shrink-0 items-center gap-5 font-medium text-[#F1F4F9]/60 lg:flex">
          <span className="inline-flex items-center gap-1.5">
            <IconCheck size={13} className="text-[#0EA5E9]" />
            Runnable Browser Labs
          </span>
          <span className="inline-flex items-center gap-1.5">
            <IconGlobe size={13} className="text-[#0EA5E9]" />
            EN · OM · AM · SW
          </span>
          <span className="inline-flex items-center gap-1.5">
            <IconShieldCheck size={13} className="text-[#F59E0B]" />
            Audited Credentials
          </span>
        </div>
      </div>
    </div>
  );
}
