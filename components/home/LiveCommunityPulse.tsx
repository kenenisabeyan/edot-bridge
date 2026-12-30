"use client";

import { useState, useEffect } from "react";
import { IconCheck, IconGlobe, IconShieldCheck } from "@/components/ui/Icons";

const activities = [
  "1,420 developers actively solving sandbox modules across 30+ countries",
  "Verified React Specialist credential issued • Audit ID: SB-ASSESS-1-89K2",
  "TechCorp Ethiopia opened 3 remote & Addis Ababa engineering roles",
  "Synchronized Afaan Oromoo & Amharic audio lessons published for Next.js 16",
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
    <div className="w-full border-y border-[#3B4D7A]/40 bg-[#192038]/60 py-2.5 px-4 sm:px-6">
      <div className="container mx-auto max-w-7xl flex items-center justify-between gap-4 text-xs">
        <div className="flex items-center gap-3 overflow-hidden">
          <span className="inline-flex items-center gap-1.5 font-semibold text-[#0EA5E9] uppercase tracking-wider text-[10px] px-2.5 py-0.5 rounded-full bg-[#151B30] border border-[#0EA5E9]/40 shrink-0">
            <span className="w-1.5 h-1.5 rounded-full bg-[#0EA5E9]" />
            Network Activity
          </span>
          <p
            className={`transition-all duration-300 font-medium text-[#F1F4F9]/85 truncate ${
              visible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-1"
            }`}
          >
            {activities[currentIdx]}
          </p>
        </div>

        <div className="hidden lg:flex items-center gap-5 text-[#F1F4F9]/65 shrink-0 font-medium">
          <span className="inline-flex items-center gap-1.5">
            <IconCheck size={13} className="text-[#0EA5E9]" />
            98.4% Module Completion
          </span>
          <span className="inline-flex items-center gap-1.5">
            <IconGlobe size={13} className="text-[#0EA5E9]" />
            50+ Supported Languages
          </span>
          <span className="inline-flex items-center gap-1.5">
            <IconShieldCheck size={13} className="text-[#F59E0B]" />
            SHA-Audited Credentials
          </span>
        </div>
      </div>
    </div>
  );
}
