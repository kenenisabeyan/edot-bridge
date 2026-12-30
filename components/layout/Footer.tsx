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
    <footer className="w-full border-t border-[#3B4D7A]/25 bg-[#12182B] text-[#F1F4F9]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        {/* Flush Dispatch Band Separated by Clean Seam */}
        <div className="mb-12 flex flex-col justify-between gap-6 border-b border-[#3B4D7A]/25 pb-10 lg:flex-row lg:items-center">
          <div className="max-w-xl">
            <div className="sb-kicker mb-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#0EA5E9]" />
              <span>The SkillBridge Dispatch</span>
            </div>
            <h3 className="sb-section-title">
              Weekly engineering guides and direct hiring drops.
            </h3>
            <p className="mt-1.5 text-sm text-[#F1F4F9]/70">
              Curated modules in Afaan Oromoo, Amharic, Kiswahili, and English alongside open remote opportunities.
            </p>
          </div>

          <FooterDispatchForm />
        </div>

        {/* Links Columns */}
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-6 lg:gap-10">
          <div className="col-span-2">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 text-lg font-bold tracking-tight text-white"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0EA5E9] text-[#151B30]">
                <IconBrandMark size={18} />
              </span>
              <span>
                Skill<span className="text-[#0EA5E9]">Bridge</span>
              </span>
            </Link>

            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#F1F4F9]/70">
              Multilingual technical education, auditable skill verification, and direct talent placement across East Africa and global remote teams.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-1.5">
              {["Afaan Oromoo", "አማርኛ", "Kiswahili", "English"].map((lang) => (
                <span
                  key={lang}
                  className="rounded-md border border-[#3B4D7A]/28 bg-[#161D33] px-2.5 py-1 text-[11px] font-medium text-[#F1F4F9]/75"
                >
                  {lang}
                </span>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([section, links]) => (
            <div key={section}>
              <h4 className="mb-4 text-[11px] font-semibold uppercase tracking-[0.12em] text-white/90">
                {section}
              </h4>
              <ul className="space-y-2.5">
                {links.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="text-sm text-[#F1F4F9]/70 transition-colors hover:text-[#0EA5E9]"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Hairline Legal Bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-[#3B4D7A]/22 pt-6 text-xs text-[#F1F4F9]/60 sm:flex-row">
          <div className="flex flex-wrap items-center gap-4">
            <span>© {new Date().getFullYear()} SkillBridge Inc.</span>
            <Link
              href="/api/health"
              className="inline-flex items-center gap-1.5 text-[#F1F4F9]/75 transition-colors hover:text-[#0EA5E9]"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#0EA5E9]" />
              <span>All Systems Operational</span>
            </Link>
          </div>

          <div className="flex items-center gap-2 text-[#F1F4F9]/65">
            <IconShieldCheck size={14} className="text-[#0EA5E9]" />
            <span>Verified Credential Registry · Next.js 16</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
