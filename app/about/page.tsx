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

      <section className="grid grid-cols-1 divide-y divide-[#3B4D7A]/24 overflow-hidden rounded-2xl border border-[#3B4D7A]/28 bg-[#12182B] md:grid-cols-2 md:divide-x md:divide-y-0">
        {PILLARS.map((item, idx) => {
          const Icon = item.icon;
          return (
            <article
              key={item.title}
              className={`p-7 sm:p-8 ${idx >= 2 ? "md:border-t md:border-[#3B4D7A]/24" : ""}`}
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#3B4D7A]/32 bg-[#161D33] text-[#0EA5E9]">
                <Icon className="h-4 w-4" />
              </div>
              <h2 className="sb-card-title mt-4 text-lg">{item.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#F1F4F9]/75">{item.description}</p>
            </article>
          );
        })}
      </section>
    </div>
  );
}
