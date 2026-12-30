"use client";

import { useState } from "react";
import { InteractiveTranslationDemo } from "./InteractiveTranslationDemo";
import { QuickSkillChallenge } from "./QuickSkillChallenge";
import { CareerRoadmapSimulator } from "./CareerRoadmapSimulator";
import { IconAward, IconGlobe, IconTrendingUp } from "@/components/ui/Icons";

type StudioTab = "translate" | "assess" | "career";

export function InteractiveStudioHub() {
  const [activeTab, setActiveTab] = useState<StudioTab>("translate");

  const tabs: { id: StudioTab; label: string; icon: React.ReactNode }[] = [
    { id: "translate", label: "01. Code Translation", icon: <IconGlobe size={14} /> },
    { id: "assess", label: "02. Skill Diagnostic", icon: <IconAward size={14} /> },
    { id: "career", label: "03. Career Simulator", icon: <IconTrendingUp size={14} /> },
  ];

  return (
    <div className="luxury-box p-6 sm:p-9">
      {/* Studio Workspace Header & Tab Switcher */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 mb-7 border-b border-[#3B4D7A]/40">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#0EA5E9]">
            Interactive Product Workspace
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mt-1">
            Experience the platform modules live
          </h2>
        </div>

        <div className="nested-box inline-flex flex-wrap gap-1 p-1 self-start md:self-auto">
          {tabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold inline-flex items-center gap-2 transition-all cursor-pointer ${
                  active
                    ? "bg-[#192038] text-[#0EA5E9] border border-[#0EA5E9]/45 font-bold"
                    : "text-[#F1F4F9]/70 hover:text-white border border-transparent"
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {activeTab === "translate" && <InteractiveTranslationDemo />}
      {activeTab === "assess" && <QuickSkillChallenge />}
      {activeTab === "career" && <CareerRoadmapSimulator />}
    </div>
  );
}
