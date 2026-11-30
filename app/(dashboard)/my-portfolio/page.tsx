"use client";
import { useAuth } from "@/lib/use-auth";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export default function MyPortfolioPage() {
  const { user } = useAuth();
  const [bio, setBio] = useState(user?.bio || "I'm a passionate learner building my career.");
  const [skills, setSkills] = useState(user?.skills?.join(", ") || "React, Next.js, TypeScript");
  const [projects, setProjects] = useState("E-commerce App — Full-stack React + Node.js project\nAI Chatbot — LLM-powered customer support tool");

  const portfolioUrl = `/portfolio/${user?.name?.toLowerCase().replace(/\s/g, "") || "user"}`;

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-white mb-1">My Portfolio</h1>
        <p className="text-[#F1F4F9]/70 font-medium">Build and customize your shareable public profile for employers.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Edit Form */}
        <div className="luxury-box p-7">
          <h2 className="text-xl font-black text-white mb-5">Edit Portfolio Details</h2>
          <div className="space-y-5">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#F1F4F9]/80 mb-2">Bio & Professional Intro</label>
              <textarea
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                rows={3}
                className="nested-box w-full px-4 py-3 text-[#F1F4F9] text-sm font-medium resize-none focus:outline-none focus:border-[#0EA5E9] transition-all"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#F1F4F9]/80 mb-2">Skills (comma-separated)</label>
              <input
                type="text"
                value={skills}
                onChange={(e) => setSkills(e.target.value)}
                className="nested-box w-full px-4 py-3 text-[#F1F4F9] text-sm font-medium focus:outline-none focus:border-[#0EA5E9] transition-all"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#F1F4F9]/80 mb-2">Key Projects & Repositories</label>
              <textarea
                value={projects}
                onChange={(e) => setProjects(e.target.value)}
                rows={4}
                className="nested-box w-full px-4 py-3 text-[#F1F4F9] text-sm font-medium resize-none focus:outline-none focus:border-[#0EA5E9] transition-all"
              />
            </div>
            <Button className="btn-amber-cta rounded-xl font-black shadow-md w-full py-3.5 text-xs">
              Save Changes to Public Profile
            </Button>
            <p className="text-xs text-[#F1F4F9]/75 font-medium">
              Your public portfolio URL:{" "}
              <a href={portfolioUrl} target="_blank" className="font-bold text-[#0EA5E9] hover:underline" rel="noreferrer">
                {portfolioUrl}
              </a>
            </p>
          </div>
        </div>

        {/* Live Preview */}
        <div>
          <h2 className="text-xl font-black text-white mb-5">Live Public Preview</h2>
          <div className="luxury-box overflow-hidden shadow-2xl">
            {/* Profile header */}
            <div className="p-6 border-b border-[#3B4D7A]/40 bg-gradient-to-r from-[rgba(25,32,56,0.9)] to-[rgba(21,27,48,0.95)]">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-[#0EA5E9] flex items-center justify-center text-[#151B30] text-2xl font-black shadow-[0_0_16px_rgba(14,165,233,0.4)]">
                  {user?.name?.charAt(0) || "U"}
                </div>
                <div>
                  <h3 className="text-lg font-extrabold text-white">{user?.name || "Your Name"}</h3>
                  <p className="text-xs text-[#0EA5E9] font-bold">{user?.email || "your@email.com"}</p>
                </div>
              </div>
              <p className="mt-4 text-sm text-[#F1F4F9]/90 font-medium leading-relaxed">{bio}</p>
            </div>

            {/* Skills */}
            <div className="p-6 border-b border-[#3B4D7A]/40">
              <p className="text-xs font-black text-[#0EA5E9] uppercase tracking-wider mb-3">Verified Skills</p>
              <div className="flex flex-wrap gap-2">
                {skills.split(",").map((s) => s.trim()).filter(Boolean).map((skill) => (
                  <span key={skill} className="nested-box px-3 py-1.5 rounded-full text-xs font-bold text-[#F1F4F9] border-[#3B4D7A]/60">
                    <span className="text-[#0EA5E9] mr-1">✓</span> {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Projects */}
            <div className="p-6">
              <p className="text-xs font-black text-[#F59E0B] uppercase tracking-wider mb-3">Featured Projects</p>
              {projects.split("\n").filter(Boolean).map((proj, i) => (
                <div key={i} className="nested-box p-3 rounded-xl flex items-start gap-2.5 mb-2.5">
                  <span className="text-[#0EA5E9] font-black mt-0.5">▸</span>
                  <span className="text-xs text-[#F1F4F9] font-medium leading-relaxed">{proj}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
                  <span className="text-sm text-[#F1F4F9] font-medium">{proj}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
