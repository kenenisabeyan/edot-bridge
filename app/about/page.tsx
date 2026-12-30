import Link from "next/link";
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
      "Completed curriculum modules and passed assessments sync straight into one-click verified job applications across Addis Ababa and global remote hubs.",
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
      <section className="luxury-box p-8 sm:p-12">
        <div className="mb-3 inline-flex items-center gap-2 rounded-md border border-[#3B4D7A] bg-[#151B30] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#0EA5E9]">
          <IconShieldCheck className="h-3.5 w-3.5" />
          Engineering Mission
        </div>
        <h1 className="max-w-3xl text-3xl font-bold tracking-tight text-white sm:text-5xl">
          Bridging Multilingual Technical Mastery With Auditable Global Hiring
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#F1F4F9]/80 sm:text-lg">
          SkillBridge removes artificial language barriers in software education while giving local
          and international employers deterministic proof of candidate execution.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/courses"
            className="btn-amber-cta inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold"
          >
            Explore Engineering Tracks
            <IconArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/verify"
            className="btn-cyan-outline inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold"
          >
            Audit Public Registry
          </Link>
        </div>
      </section>

      <section className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
        {PILLARS.map((item) => {
          const Icon = item.icon;
          return (
            <article key={item.title} className="luxury-box p-7">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#3B4D7A] bg-[#151B30] text-[#0EA5E9]">
                <Icon className="h-5 w-5" />
              </div>
              <h2 className="mt-4 text-xl font-semibold text-white">{item.title}</h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#F1F4F9]/80">
                {item.description}
              </p>
            </article>
          );
        })}
      </section>
    </div>
  );
}
