import Link from "next/link";
import { FooterDispatchForm } from "./FooterDispatchForm";
import { IconBrandMark, IconShieldCheck } from "@/components/ui/Icons";

const footerLinks = {
  Platform: [
    { label: "Courses & Curricula", href: "/courses" },
    { label: "Skill Assessments", href: "/assessments" },
    { label: "Verify Credential", href: "/verify" },
    { label: "Developer API", href: "/api-docs" },
  ],
  Careers: [
    { label: "Open Tech Jobs", href: "/jobs" },
    { label: "Learning Roadmaps", href: "/learning-paths" },
    { label: "Resume Studio", href: "/resume-builder" },
    { label: "Employer Portal", href: "/employer/dashboard" },
  ],
  Community: [
    { label: "AI Career Coach", href: "/career-coach" },
    { label: "XP Leaderboard", href: "/leaderboard" },
    { label: "Peer Forum", href: "/forum" },
    { label: "Engineering Blog", href: "/blog" },
  ],
  Company: [
    { label: "About & Mission", href: "/about" },
    { label: "Contact & Partners", href: "/contact" },
    { label: "System Health", href: "/api/health" },
  ],
};

export default function Footer() {
  return (
    <footer className="w-full bg-[#151B30] text-[#F1F4F9] border-t border-[#3B4D7A]/40">
      <div className="container mx-auto px-4 sm:px-6 py-14 max-w-7xl">
        {/* Compact Dispatch Row */}
        <div className="luxury-box p-6 sm:p-8 mb-14 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-xl">
            <p className="text-xs font-bold uppercase tracking-wider text-[#0EA5E9] mb-1.5">
              The SkillBridge Dispatch
            </p>
            <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight mb-1">
              Weekly engineering guides and direct hiring drops.
            </h3>
            <p className="text-sm text-[#F1F4F9]/75">
              Curated modules in Afaan Oromoo, Amharic, and English alongside open remote opportunities.
            </p>
          </div>

          <FooterDispatchForm />
        </div>

        {/* Columns */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-8 lg:gap-10">
          <div className="col-span-2">
            <Link href="/" className="inline-flex items-center gap-2.5 font-extrabold text-lg text-white tracking-tight">
              <span className="w-8 h-8 rounded-lg bg-[#0EA5E9] flex items-center justify-center shrink-0">
                <IconBrandMark size={18} />
              </span>
              <span>
                Skill<span className="text-[#0EA5E9]">Bridge</span>
              </span>
            </Link>

            <p className="mt-4 text-sm leading-relaxed text-[#F1F4F9]/75 max-w-xs">
              Multilingual technical education, cryptographic skill verification, and direct talent placement across East Africa and beyond.
            </p>

            <div className="mt-5 flex items-center gap-2 flex-wrap">
              {["Afaan Oromoo", "አማርኛ", "Kiswahili", "English"].map((lang) => (
                <span
                  key={lang}
                  className="px-2.5 py-1 rounded-md bg-[#192038] border border-[#3B4D7A]/45 text-[11px] font-medium text-[#F1F4F9]/80"
                >
                  {lang}
                </span>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([section, links]) => (
            <div key={section}>
              <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
                {section}
              </h4>
              <ul className="space-y-2.5">
                {links.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="text-sm text-[#F1F4F9]/75 hover:text-[#0EA5E9] transition-colors"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Legal & Operational Strip */}
        <div className="mt-14 pt-6 border-t border-[#3B4D7A]/35 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F1F4F9]/65">
          <div className="flex items-center gap-4 flex-wrap">
            <span>© {new Date().getFullYear()} SkillBridge Inc.</span>
            <Link
              href="/api/health"
              className="inline-flex items-center gap-1.5 text-[#F1F4F9]/80 hover:text-[#0EA5E9] transition-colors"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
              <span>All Systems Operational</span>
            </Link>
          </div>

          <div className="flex items-center gap-2 text-[#F1F4F9]/70">
            <IconShieldCheck size={14} className="text-[#0EA5E9]" />
            <span>SHA-Verified Credential Registry • Next.js 16</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
