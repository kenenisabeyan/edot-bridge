import Link from "next/link";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import {
  IconArrowRight,
  IconAward,
  IconCode,
  IconMapPin,
  IconShieldCheck,
} from "@/components/ui/Icons";

interface PublicProfile {
  handle: string;
  name: string;
  headline: string;
  location: string;
  bio: string;
  skills: string[];
  verificationId: string;
  verifiedSkill: string;
  score: number;
  projects: { title: string; summary: string }[];
}

const KNOWN_PROFILES: Record<string, PublicProfile> = {
  "abebe-dev": {
    handle: "abebe-dev",
    name: "Abebe Bikila",
    headline: "Full-Stack React & Next.js Software Engineer",
    location: "Addis Ababa, Ethiopia",
    bio: "Building accessible multilingual developer interfaces and resilient TypeScript web APIs.",
    skills: ["React", "TypeScript", "Next.js 16", "Tailwind CSS", "Node.js", "PostgreSQL"],
    verificationId: "ver_abc123",
    verifiedSkill: "React Fundamentals Certified",
    score: 85,
    projects: [
      {
        title: "Multilingual Lesson Localization IDE",
        summary: "Instant Amharic & Afaan Oromo technical explanations preserving code syntax.",
      },
      {
        title: "Real-Time Credential Verification Ledger",
        summary: "Public lookup service backed by Prisma PostgreSQL and deterministic validation.",
      },
    ],
  },
  "sara-data": {
    handle: "sara-data",
    name: "Sara Tadesse",
    headline: "Python & SQL Data Analytics Specialist",
    location: "Adama, Ethiopia",
    bio: "Designing clean ETL pipelines, financial telemetry dashboards, and reproducible data workflows.",
    skills: ["Python", "Pandas", "SQL", "Data Visualization", "PostgreSQL"],
    verificationId: "ver_py8821",
    verifiedSkill: "Python Data Science Track",
    score: 90,
    projects: [
      {
        title: "Regional Talent Market Analytics",
        summary: "Cleaned and benchmarked salary transparency datasets across 400+ engineering roles.",
      },
    ],
  },
};

export default async function PublicPortfolioPage({
  params,
}: {
  params: Promise<{ username: string }>;
}) {
  const { username } = await params;
  const profile: PublicProfile = KNOWN_PROFILES[username] || {
    handle: username,
    name: username
      .split("-")
      .map((part) => (part[0] ? part[0].toUpperCase() + part.slice(1) : ""))
      .join(" "),
    headline: "Verified SkillBridge Engineer",
    location: "Remote / East Africa",
    bio: "Portfolio backed by timed assessments, completed modules, and structured engineering projects.",
    skills: ["TypeScript", "React", "Next.js", "PostgreSQL"],
    verificationId: "ver_abc123",
    verifiedSkill: "React Fundamentals",
    score: 85,
    projects: [
      {
        title: "Full-Stack Web Workspace",
        summary: "Modular multi-route application implementing responsive UI and API integration.",
      },
    ],
  };

  const initials = profile.name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() || "")
    .join("");

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs
        items={[
          { label: "Leaderboard", href: "/leaderboard" },
          { label: `@${profile.handle}` },
        ]}
      />

      <section className="sb-page-glow mt-5 flex flex-col gap-6 rounded-2xl border border-[#3B4D7A]/34 bg-[#141A30]/80 p-6 shadow-[inset_0_1px_0_rgba(241,244,249,0.08)] sm:p-8 md:flex-row md:items-start md:justify-between">
        <div>
          <div className="flex items-center gap-3.5">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#3B4D7A]/48 bg-gradient-to-br from-[#212B4F] to-[#11172B] font-mono text-sm font-bold text-[#0EA5E9] shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]">
              {initials}
            </span>
            <div>
              <div className="sb-kicker">
                <IconShieldCheck className="h-3.5 w-3.5" />
                <span>@{profile.handle}</span>
              </div>
              <h1 className="sb-page-title mt-1.5 text-2xl sm:text-3xl">{profile.name}</h1>
            </div>
          </div>

          <p className="mt-3 text-base font-medium text-[#0EA5E9]">{profile.headline}</p>
          <div className="mt-2 inline-flex items-center gap-1.5 text-xs text-[#F1F4F9]/68">
            <IconMapPin className="h-3.5 w-3.5 text-[#0EA5E9]" />
            {profile.location}
          </div>
          <p className="sb-lead mt-4 text-sm">{profile.bio}</p>
        </div>

        <div className="sb-well shrink-0 p-5 text-center">
          <div className="flex items-center justify-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#F59E0B]">
            <IconAward className="h-4 w-4" />
            Top Verified Score
          </div>
          <div className="mt-1 font-mono text-3xl font-bold tabular-nums text-white">
            {profile.score}%
          </div>
          <div className="mt-1 text-xs text-[#F1F4F9]/65">{profile.verifiedSkill}</div>
          <Link
            href={`/verify/${profile.verificationId}`}
            className="btn-cyan-outline mt-4 h-8 px-3.5 text-xs"
          >
            Inspect {profile.verificationId}
            <IconArrowRight className="h-3 w-3" />
          </Link>
        </div>
      </section>

      <div className="sb-workbench mt-8 grid grid-cols-1 divide-y divide-[#3B4D7A]/28 md:grid-cols-12 md:divide-x md:divide-y-0">
        <section className="p-6 md:col-span-5">
          <h2 className="flex items-center gap-2 border-b border-[#3B4D7A]/26 pb-3.5 text-sm font-semibold uppercase tracking-wider text-white">
            <IconCode className="h-4 w-4 text-[#0EA5E9]" />
            Verified Stack
          </h2>
          <div className="mt-4 flex flex-wrap gap-1.5">
            {profile.skills.map((skill) => (
              <span
                key={skill}
                className="rounded-md border border-[#3B4D7A]/40 bg-[#0E1325] px-3 py-1.5 font-mono text-xs font-semibold text-white"
              >
                {skill}
              </span>
            ))}
          </div>
        </section>

        <section className="p-6 md:col-span-7">
          <h2 className="border-b border-[#3B4D7A]/26 pb-3.5 text-sm font-semibold uppercase tracking-wider text-white">
            Featured Engineering Deliverables
          </h2>
          <div className="mt-4 divide-y divide-[#3B4D7A]/24">
            {profile.projects.map((proj) => (
              <div key={proj.title} className="py-3.5 first:pt-0 last:pb-0">
                <h3 className="text-sm font-semibold text-white">{proj.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-[#F1F4F9]/75">{proj.summary}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
