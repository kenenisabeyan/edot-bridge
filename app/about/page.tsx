import Link from "next/link";
import { PageHeader } from "@/components/ui/PageHeader";
import {
  IconArrowRight,
  IconAward,
  IconBriefcase,
  IconCpu,
  IconGlobe,
  IconShieldCheck,
} from "@/components/ui/Icons";

const PILLARS = [
  {
    icon: IconGlobe,
    title: "Native-Language Technical Fluency",
    description:
      "Learners internalize React hooks, asynchronous patterns, and Pandas workflows in Amharic, Afaan Oromoo, and Swahili while keeping exact syntax identifiers untouched.",
  },
  {
    icon: IconAward,
    title: "Cryptographic-Style Skill Verification",
    description:
      "Timed evaluations generate shareable certificate verification IDs that recruiters can audit immediately without trusting self-declared resume claims.",
  },
  {
    icon: IconBriefcase,
    title: "Direct Marketplace Routing",
    description:
      "Completed coding labs and passed assessments sync straight into live percentage skill-matching and one-click job applications across Addis Ababa and remote teams.",
  },
  {
    icon: IconCpu,
    title: "Deterministic Advisory Tooling",
    description:
      "Guided career roadmaps and realistic technical interview critiques align learning milestones with measurable engineering deliverables.",
  },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <PageHeader
        kicker="Engineering Mission"
        kickerIcon={<IconShieldCheck className="h-3.5 w-3.5" />}
        title="Bridging Multilingual Mastery With Auditable Global Hiring"
        subtitle="SkillBridge removes artificial language barriers in software education while giving local and international employers deterministic proof of candidate execution."
        actions={
          <>
            <Link href="/courses" className="btn-amber-cta h-10 px-5">
              <span>Explore Engineering Tracks</span>
              <IconArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/verify" className="btn-cyan-outline h-10 px-5">
              Audit Public Registry
            </Link>
          </>
        }
      />

      <section className="sb-workbench grid grid-cols-1 divide-y divide-[#3B4D7A]/28 md:grid-cols-2 md:divide-x md:divide-y-0">
        {PILLARS.map((item, idx) => {
          const Icon = item.icon;
          return (
            <article
              key={item.title}
              className={`group p-7 transition-colors hover:bg-[#1E2747]/35 sm:p-8 ${
                idx >= 2 ? "md:border-t md:border-[#3B4D7A]/28" : ""
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#3B4D7A]/45 bg-[#0E1325] text-[#0EA5E9] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
                  <Icon className="h-4 w-4" />
                </div>
                <span className="rounded border border-[#3B4D7A]/34 bg-[#0E1325] px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#0EA5E9]">
                  Pillar {String(idx + 1).padStart(2, "0")}
                </span>
              </div>
              <h2 className="sb-card-title mt-5 text-lg transition-colors group-hover:text-[#0EA5E9]">
                {item.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#F1F4F9]/78">{item.description}</p>
            </article>
          );
        })}
      </section>
    </div>
  );
}
