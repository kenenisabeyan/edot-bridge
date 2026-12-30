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
    <div className="sb-workbench">
      {/* Flush Header Seam + Slotted Segment Bar */}
      <div className="flex flex-col justify-between gap-4 border-b border-[#3B4D7A]/26 bg-[#13192D] px-6 py-5 sm:px-8 md:flex-row md:items-center">
        <div>
          <div className="sb-kicker">
            <span className="h-1.5 w-1.5 rounded-full bg-[#0EA5E9]" />
            <span>Interactive Product Workspace</span>
          </div>
          <h2 className="sb-section-title mt-1">
            Experience the platform modules live
          </h2>
        </div>

        <div className="sb-segment-bar self-start md:self-auto">
          {tabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`sb-segment-item ${
                  active ? "sb-segment-item-active" : "sb-segment-item-idle"
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Studio Pane Content */}
      <div className="p-6 sm:p-8">
        {activeTab === "translate" && <InteractiveTranslationDemo />}
        {activeTab === "assess" && <QuickSkillChallenge />}
        {activeTab === "career" && <CareerRoadmapSimulator />}
      </div>
    </div>
  );
}
