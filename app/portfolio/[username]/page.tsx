import Link from "next/link";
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

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <section className="luxury-box p-8 sm:p-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-md border border-[#3B4D7A] bg-[#151B30] px-3 py-1 text-xs font-semibold text-[#0EA5E9]">
              <IconShieldCheck className="h-3.5 w-3.5" />@{profile.handle}
            </div>
            <h1 className="mt-3 text-3xl font-bold text-white sm:text-4xl">{profile.name}</h1>
            <p className="mt-1 text-base font-medium text-[#0EA5E9]">{profile.headline}</p>
            <div className="mt-2 inline-flex items-center gap-1.5 text-xs text-[#F1F4F9]/70">
              <IconMapPin className="h-3.5 w-3.5" />
              {profile.location}
            </div>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#F1F4F9]/85">
              {profile.bio}
            </p>
          </div>

          <div className="shrink-0 rounded-xl border border-[#3B4D7A] bg-[#151B30] p-5 text-center">
            <div className="flex items-center justify-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#F59E0B]">
              <IconAward className="h-4 w-4" />
              Top Verified Score
            </div>
            <div className="mt-1 text-3xl font-bold tabular-nums text-white">{profile.score}%</div>
            <div className="mt-1 text-xs text-[#F1F4F9]/70">{profile.verifiedSkill}</div>
            <Link
              href={`/verify/${profile.verificationId}`}
              className="btn-cyan-outline mt-4 inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold"
            >
              Inspect {profile.verificationId}
              <IconArrowRight className="h-3 w-3" />
            </Link>
          </div>
        </div>
      </section>

      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-12">
        <section className="luxury-box p-6 md:col-span-5">
          <h2 className="flex items-center gap-2 border-b border-[#3B4D7A]/60 pb-3.5 text-base font-semibold text-white">
            <IconCode className="h-4 w-4 text-[#0EA5E9]" />
            Verified Stack
          </h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {profile.skills.map((skill) => (
              <span
                key={skill}
                className="rounded-lg border border-[#3B4D7A] bg-[#151B30] px-3 py-1.5 text-xs font-semibold text-white"
              >
                {skill}
              </span>
            ))}
          </div>
        </section>

        <section className="luxury-box p-6 md:col-span-7">
          <h2 className="border-b border-[#3B4D7A]/60 pb-3.5 text-base font-semibold text-white">
            Featured Engineering Deliverables
          </h2>
          <div className="mt-4 space-y-3">
            {profile.projects.map((proj) => (
              <div key={proj.title} className="nested-box p-4">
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
