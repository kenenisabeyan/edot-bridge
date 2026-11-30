import Link from "next/link";

const footerLinks = {
  Platform: [
    { label: "Courses & Curricula", href: "/courses" },
    { label: "Skill Assessments", href: "/assessments" },
    { label: "Verified Certificates", href: "/my-certificates" },
    { label: "Learning Roadmaps", href: "/learning-paths" },
  ],
  Careers: [
    { label: "Browse Tech Jobs", href: "/jobs" },
    { label: "Verified Employer Portal", href: "/employer" },
    { label: "AI Career Matcher", href: "/jobs" },
    { label: "Live Resume Builder", href: "/resume-builder" },
  ],
  Community: [
    { label: "Peer Forum", href: "/forum" },
    { label: "XP Leaderboard", href: "/leaderboard" },
    { label: "Tech Insights & Blog", href: "/blog" },
    { label: "AI Career Coach", href: "/career-coach" },
  ],
};

export default function Footer() {
  return (
    <footer
      className="w-full relative overflow-hidden"
      style={{
        backgroundColor: "#151B30",
        color: "#F1F4F9",
        borderTop: "1px solid rgba(59, 77, 122, 0.4)",
      }}
    >
      {/* Ambient background glow orb */}
      <div
        style={{
          position: "absolute",
          top: -120,
          left: "50%",
          transform: "translateX(-50%)",
          width: 600,
          height: 240,
          background: "radial-gradient(circle, rgba(14, 165, 233, 0.08) 0%, transparent 70%)",
          filter: "blur(60px)",
          pointerEvents: "none"
        }}
      />

      <div className="container mx-auto px-6 py-16 relative z-10 max-w-7xl">
        {/* Top Newsletter / Community Banner in Luxury Box */}
        <div className="luxury-box p-8 sm:p-10 mb-14 border-[#3B4D7A]/60 shadow-2xl relative overflow-hidden">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#151B30] border border-[#3B4D7A] text-[#0EA5E9] text-xs font-black uppercase tracking-wider mb-3">
                <span className="w-2 h-2 rounded-full bg-[#0EA5E9] animate-pulse" />
                <span>The SkillBridge Dispatch</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight mb-2">
                Accelerate your software engineering career.
              </h3>
              <p className="text-sm text-[#F1F4F9]/80 leading-relaxed font-medium">
                Get weekly high-impact tech tutorials in Afaan Oromoo, Amharic, and English, plus early invitations to employer hiring sprints across East Africa.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
              <input
                type="email"
                placeholder="Enter your developer email..."
                className="nested-box px-4 py-3.5 text-xs text-white placeholder:text-[#F1F4F9]/40 outline-none w-full sm:w-72 border-[#3B4D7A]/70 focus:border-[#0EA5E9] transition-all"
              />
              <button
                className="btn-amber-cta px-6 py-3.5 rounded-xl text-xs font-extrabold whitespace-nowrap cursor-pointer shadow-lg"
              >
                Join 12,000+ Learners →
              </button>
            </div>
          </div>
        </div>

        {/* Main Footer Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-12">
          {/* Brand & Mission Statement */}
          <div className="sm:col-span-2 lg:col-span-2 max-w-sm">
            <Link href="/" className="inline-flex items-center gap-2.5 font-black text-2xl text-white tracking-tight group">
              <span
                className="w-9 h-9 rounded-xl flex items-center justify-center text-[#151B30] text-lg font-black shadow-[0_0_20px_rgba(14,165,233,0.4)] shrink-0 group-hover:scale-105 transition-transform"
                style={{ background: "#0EA5E9" }}
              >
                ⚡
              </span>
              Skill<span className="text-[#0EA5E9]">Bridge</span>
            </Link>

            <p className="mt-4 text-sm leading-relaxed text-[#F1F4F9]/80 font-medium">
              Bridging the gap between knowledge and high-paying employment for software builders across Ethiopia and Africa through local language education and proctored verification.
            </p>

            {/* Regional Languages Pill Bay */}
            <div className="mt-5 flex items-center gap-2 flex-wrap">
              <span className="nested-box px-2.5 py-1 text-[11px] font-bold text-[#F1F4F9]/90 border-[#3B4D7A]/50">
                🇪🇹 Afaan Oromoo
              </span>
              <span className="nested-box px-2.5 py-1 text-[11px] font-bold text-[#F1F4F9]/90 border-[#3B4D7A]/50">
                🇪🇹 አማርኛ
              </span>
              <span className="nested-box px-2.5 py-1 text-[11px] font-bold text-[#F1F4F9]/90 border-[#3B4D7A]/50">
                🇬🇧 English
              </span>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-2.5 mt-6">
              {[
                { name: "x", label: "𝕏" },
                { name: "gh", label: "GitHub" },
                { name: "tg", label: "Telegram" },
                { name: "li", label: "LinkedIn" },
              ].map((item) => (
                <a
                  key={item.name}
                  href="#"
                  className="nested-box px-3 py-1.5 text-xs font-bold text-[#F1F4F9] hover:text-[#151B30] hover:bg-[#0EA5E9] transition-all hover:scale-105"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          {/* Nav Link Columns */}
          {Object.entries(footerLinks).map(([section, links]) => (
            <div key={section}>
              <h4 className="text-xs font-black uppercase tracking-wider text-white mb-4 pb-2 border-b border-[#3B4D7A]/40">
                {section}
              </h4>
              <ul className="space-y-3">
                {links.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="text-sm font-medium text-[#F1F4F9]/80 hover:text-[#0EA5E9] hover:translate-x-1 inline-block transition-all"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Global Operational Status & Security Bar */}
        <div className="mt-14 pt-6 border-t border-[#3B4D7A]/40 flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#10B981]/10 border border-[#10B981]/30 text-[#10B981] font-bold">
              <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
              All Systems Operational (99.98% Uptime)
            </span>
            <span className="hidden sm:inline-flex text-[#F1F4F9]/50 font-mono">
              // low-bandwidth edge network active
            </span>
          </div>

          <div className="flex items-center gap-4 text-[#F1F4F9]/70 font-medium">
            <span>🔒 256-Bit SHA Encrypted Certificates</span>
            <span>•</span>
            <span>⚡ Next.js 16 Turbo</span>
          </div>
        </div>

        {/* Bottom Copyright bar */}
        <div
          className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-6 pt-6"
          style={{ borderTop: "1px solid rgba(59, 77, 122, 0.25)" }}
        >
          <p className="text-xs text-[#F1F4F9]/70">
            © {new Date().getFullYear()} SkillBridge Inc. All rights reserved. Designed with master-level precision.
          </p>
          <div className="flex items-center gap-6">
            {["Terms of Service", "Privacy Policy", "Verification Policy", "Security"].map((t) => (
              <a
                key={t}
                href="#"
                className="text-xs text-[#F1F4F9]/70 hover:text-[#0EA5E9] transition-colors"
              >
                {t}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
