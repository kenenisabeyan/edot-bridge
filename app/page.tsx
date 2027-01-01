"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useLanguage, type AppLanguage } from "@/lib/language-context";
import { mockJobs } from "@/lib/mock-data/jobs";
import { computeJobSkillMatch } from "@/lib/skill-match";
import { LiveCommunityPulse } from "@/components/home/LiveCommunityPulse";
import { InteractiveStudioHub } from "@/components/home/InteractiveStudioHub";
import {
  IconArrowRight,
  IconBriefcase,
  IconCheck,
  IconCode,
  IconGlobe,
  IconPlay,
  IconShieldCheck,
  IconTerminal,
} from "@/components/ui/Icons";

type DemoLang = "om" | "am" | "sw" | "en";

interface DemoData {
  label: string;
  title: string;
  explanation: string;
  codeSnippet: string;
  codeComment: string;
}

const heroDemos: Record<DemoLang, DemoData> = {
  om: {
    label: "Afaan Oromoo",
    title: "Haala (State) fi Hooks React",
    explanation:
      "State jijjiirama yeroo maraa kompoonantii keessatti to'ata. Hooks fayyadamuun koodii qulqullina qabu barreessuuf gargaara.",
    codeComment: "// Haala haaromsuu fi ragaa mirkaneessuu",
    codeSnippet: `const [score, setScore] = useState(98);\nconst [verified, setVerified] = useState(true);\n\nfunction publishResult() {\n  return verifyCredential("SB-2026-OM");\n}`,
  },
  am: {
    label: "አማርኛ",
    title: "የReact ስቴት እና ሁክስ ግንዛቤ",
    explanation:
      "ስቴት (State) በኮምፖነንት ውስጥ ያለውን ተለዋዋጭ መረጃ በቅጽበት ይቆጣጠራል። ሁክስ ፈጣንና ዘመናዊ መተግበሪያ ለመገንባት ያግዛሉ።",
    codeComment: "// ተለዋዋጭ ውሂብን መከታተያና ማረጋገጫ",
    codeSnippet: `const [score, setScore] = useState(98);\nconst [verified, setVerified] = useState(true);\n\nfunction publishResult() {\n  return verifyCredential("SB-2026-AM");\n}`,
  },
  sw: {
    label: "Kiswahili",
    title: "Mfumo wa State na Hooks za React",
    explanation:
      "State inadhibiti data inayobadilika kwenye programu yako papo hapo. Hooks hurahisisha utendaji kazi wa kisasa.",
    codeComment: "// Rekodi hali na thibitisha cheti",
    codeSnippet: `const [score, setScore] = useState(98);\nconst [verified, setVerified] = useState(true);\n\nfunction publishResult() {\n  return verifyCredential("SB-2026-SW");\n}`,
  },
  en: {
    label: "English",
    title: "React State Architecture & Hooks",
    explanation:
      "State manages reactive component data cleanly. Hooks let engineers compose stateful primitives with minimal overhead.",
    codeComment: "// Track reactive state & publish credential",
    codeSnippet: `const [score, setScore] = useState(98);\nconst [verified, setVerified] = useState(true);\n\nfunction publishResult() {\n  return verifyCredential("SB-2026-EN");\n}`,
  },
};

const capabilities = [
  {
    span: "lg:col-span-2",
    kicker: "Multilingual AI Layer",
    title: "Technical instruction in your native language",
    desc: "Study TypeScript, React, Python, and SQL in Afaan Oromoo, Amharic, Kiswahili, or English while keeping production identifiers verbatim.",
    metric: "EN · OM · AM · SW",
    icon: <IconGlobe size={18} className="text-[#0EA5E9]" />,
    visual: "waveform",
  },
  {
    span: "lg:col-span-1",
    kicker: "Auditable Registry",
    title: "Tamper-resistant credentials",
    desc: "Every passing exam issues a permanent verification ID employers authenticate in one click.",
    metric: "Public Registry",
    icon: <IconShieldCheck size={18} className="text-[#F59E0B]" />,
    visual: "seal",
  },
  {
    span: "lg:col-span-1",
    kicker: "Zero-Setup Sandbox",
    title: "Browser test verification",
    desc: "Write pure JavaScript & component helpers directly in the browser with instant assertion checks.",
    metric: "Live Test Suite",
    icon: <IconTerminal size={18} className="text-[#0EA5E9]" />,
    visual: "terminal",
  },
  {
    span: "lg:col-span-2",
    kicker: "Skill-Matched Hiring",
    title: "Ranked by verified competency, not resume keywords",
    desc: "Completed labs and passed exams automatically calculate your percentage fit against partner engineering openings.",
    metric: "Dynamic Fit %",
    icon: <IconBriefcase size={18} className="text-[#F59E0B]" />,
    visual: "bars",
  },
];

const steps = [
  { num: "01", title: "Select Track", desc: "Choose React, Python Data Science, or Async JavaScript." },
  { num: "02", title: "Pass Code Labs", desc: "Complete browser unit assertions directly alongside bilingual notes." },
  { num: "03", title: "Sit Timed Exam", desc: "Earn 70%+ across domain exams covering syntax & architecture." },
  { num: "04", title: "Mint Public ID", desc: "Publish your sharable certificate verification link & ATS resume." },
  { num: "05", title: "Match & Apply", desc: "Apply in one click to jobs ranked by your verified stack score." },
];

const comparisonData = [
  {
    feature: "Curriculum Language",
    skillbridge: "Afaan Oromoo, Amharic, Swahili & English",
    traditional: "English-only instruction",
  },
  {
    feature: "Core Access Tuition",
    skillbridge: "Free courses, coding labs & assessments",
    traditional: "$3,000 – $12,000 upfront tuition",
  },
  {
    feature: "Skill Authentication",
    skillbridge: "Public registry ID + automated score check",
    traditional: "Unverified PDF completion slide",
  },
  {
    feature: "Career Pipeline",
    skillbridge: "Live Job Skill Match + One-Click Apply",
    traditional: "Cold applications with generic CV",
  },
];

const faqs = [
  {
    q: "Are the core courses and coding playgrounds free?",
    a: "Yes. All curriculum tracks, in-browser assertion sandboxes, localized notes, and technical evaluations are accessible cleanly with no tuition wall.",
  },
  {
    q: "How does technical translation handle syntax?",
    a: "Explanations translate into Afaan Oromoo, Amharic, Kiswahili, or Somali while keeping React hooks, TypeScript types, and SQL clauses exact.",
  },
  {
    q: "How do employers verify SkillBridge certificates?",
    a: "Every passing exam creates a shareable verification hash (for example ver_abc123) testable publicly on /verify or via GET /api/certificates/[verificationId].",
  },
  {
    q: "Can I test the full platform without creating a PostgreSQL account first?",
    a: "Yes. Sign in page provides instant 1-click Candidate and Employer Demo Workspaces, and coding labs, exams, and job-matching save cleanly locally too.",
  },
];

type HeroWorkbenchTab = "code" | "match" | "audit";

const STACK_TOGGLES = [
  "React",
  "TypeScript",
  "Tailwind",
  "Next.js",
  "Python",
  "Pandas",
  "SQL",
  "PostgreSQL",
] as const;

export default function Home() {
  const { lang: globalLang, setLang: setGlobalLang, ui } = useLanguage();
  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  const [workbenchTab, setWorkbenchTab] = useState<HeroWorkbenchTab>("code");

  // Interactive Tab 1: Real JS Assertion Runner
  const [testOutcome, setTestOutcome] = useState<{
    passed: boolean;
    message: string;
    durationMs: string;
  } | null>(null);

  // Interactive Tab 2: Live Dynamic Job Skill Matcher
  const [selectedStack, setSelectedStack] = useState<string[]>([
    "React",
    "TypeScript",
    "Tailwind",
  ]);

  // Interactive Tab 3: Live Credential Audit Probe
  const [auditId, setAuditId] = useState("ver_abc123");
  const [auditLoading, setAuditLoading] = useState(false);
  const [auditResult, setAuditResult] = useState<{
    status: number;
    payload: Record<string, unknown>;
  }>({
    status: 200,
    payload: {
      valid: true,
      verificationId: "ver_abc123",
      name: "Kenenisa Beyan",
      skill: "React Fundamentals Assessment",
      score: 85,
      issuedAt: "2026-05-15",
      source: "registry",
    },
  });

  const activeLang: DemoLang =
    globalLang === "om" || globalLang === "am" || globalLang === "sw" || globalLang === "en"
      ? globalLang
      : "om";
  const currentDemo = heroDemos[activeLang];

  function runHeroAssertion() {
    const start = performance.now();
    const expectedId = `SB-2026-${activeLang.toUpperCase()}`;
    const fn = new Function(
      `"use strict";
       const score = 98;
       const verified = true;
       function verifyCredential(code) { return { valid: code.startsWith("SB-2026-"), code, score, verified }; }
       return verifyCredential(${JSON.stringify(expectedId)});`
    );
    const output = fn() as { valid: boolean; code: string; score: number; verified: boolean };
    const elapsed = Math.max(0.1, performance.now() - start).toFixed(1);
    const passed = output.valid && output.score >= 70 && output.verified;
    setTestOutcome({
      passed,
      message: `PASS  3/3 assertions verified (${output.code})`,
      durationMs: `${elapsed}ms`,
    });
  }

  function toggleHeroSkill(skill: string) {
    setSelectedStack((prev) =>
      prev.includes(skill) ? prev.filter((item) => item !== skill) : [...prev, skill]
    );
  }

  const liveMatchedJobs = useMemo(() => {
    const csv = selectedStack.join(", ");
    return mockJobs
      .map((job) => ({
        job,
        match: computeJobSkillMatch(job, [], [], csv),
      }))
      .sort((a, b) => b.match.score - a.match.score)
      .slice(0, 3);
  }, [selectedStack]);

  async function probeCertificateApi(targetId: string) {
    setAuditId(targetId);
    setAuditLoading(true);
    try {
      const res = await fetch(`/api/certificates/${encodeURIComponent(targetId)}`);
      const json = (await res.json()) as Record<string, unknown>;
      setAuditResult({ status: res.status, payload: json });
    } catch {
      setAuditResult({
        status: 503,
        payload: { valid: false, error: "Verification probe unavailable offline" },
      });
    } finally {
      setAuditLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#151B30] text-[#F1F4F9]">
      {/* ── 1. Above-The-Fold Asymmetric Split Hero & Workbench ─── */}
      <section className="bg-tech-grid relative overflow-hidden px-4 pt-12 pb-16 sm:px-6 lg:pt-16 lg:pb-20">
        <div className="pointer-events-none absolute -top-28 left-1/3 h-[360px] w-[780px] -translate-x-1/2 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(14,165,233,0.14),transparent_72%)]" />

        <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Column (5 cols) */}
          <div className="min-w-0 lg:col-span-5">
            <div className="sb-kicker mb-4 items-start">
              <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0EA5E9]" />
              <span className="leading-snug">{ui.hero.badge}</span>
            </div>

            <h1 className="mb-5 text-[2.15rem] font-bold tracking-[-0.03em] leading-[1.08] text-white sm:text-5xl">
              {ui.hero.titleStart}
              <span className="text-[#0EA5E9]">{ui.hero.titleHighlight}</span>
              {ui.hero.titleEnd}
            </h1>

            <p className="mb-7 text-sm leading-[1.65] text-[#F1F4F9]/78 sm:text-base">
              {ui.hero.subtitle}
            </p>

            <div className="mb-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link href="/courses" className="btn-amber-cta h-11 w-full px-6 sm:w-auto">
                <span>{ui.hero.primaryCta}</span>
                <IconArrowRight size={15} />
              </Link>
              <Link href="/verify" className="btn-cyan-outline h-11 w-full px-5 sm:w-auto">
                <IconShieldCheck size={15} className="text-[#0EA5E9]" />
                <span>{ui.hero.secondaryCta}</span>
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#3B4D7A]/24 pt-5 text-xs font-medium text-[#F1F4F9]/62">
              <span className="inline-flex items-center gap-1.5">
                <IconCheck size={13} className="text-[#0EA5E9]" /> Live JS browser labs
              </span>
              <span className="inline-flex items-center gap-1.5">
                <IconCheck size={13} className="text-[#0EA5E9]" /> 4 native UI languages
              </span>
              <span className="inline-flex items-center gap-1.5">
                <IconCheck size={13} className="text-[#0EA5E9]" /> Public hash credentials
              </span>
            </div>

            {/* Human Cohort Provenance Strip */}
            <div className="mt-5 flex items-center gap-3">
              <div className="flex -space-x-2">
                {["KB", "AB", "ST", "DB"].map((initials, idx) => (
                  <span
                    key={initials}
                    className={`flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#151B30] font-mono text-[10px] font-bold ${
                      idx === 0
                        ? "bg-[#0EA5E9] text-[#151B30]"
                        : idx === 1
                          ? "bg-[#F59E0B] text-[#151B30]"
                          : "bg-[#192038] text-[#F1F4F9]"
                    }`}
                  >
                    {initials}
                  </span>
                ))}
              </div>
              <p className="text-xs text-[#F1F4F9]/68">
                Verified cohorts across{" "}
                <strong className="font-semibold text-white">Addis Ababa, Adama &amp; Remote</strong>
              </p>
            </div>
          </div>

          {/* Right Elevated Split Studio Workbench (7 cols) */}
          <div className="sb-workbench min-w-0 lg:col-span-7">
            {/* Window Title & Tab Switcher */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#3B4D7A]/28 bg-[#12182B] px-4 py-2.5 sm:px-5">
              <div className="flex items-center gap-1">
                {[
                  { id: "code" as const, label: "App.tsx" },
                  { id: "match" as const, label: "SkillMatch.ts" },
                  { id: "audit" as const, label: "ver_abc123.json" },
                ].map((tab) => {
                  const active = workbenchTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setWorkbenchTab(tab.id)}
                      className={`cursor-pointer rounded-md px-2.5 py-1 font-mono text-xs transition-colors ${
                        active
                          ? "bg-[#192038] font-semibold text-[#0EA5E9]"
                          : "text-[#F1F4F9]/55 hover:text-white"
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-[#0EA5E9]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#0EA5E9]" />
                Runtime Ready
              </span>
            </div>

            {workbenchTab === "code" && (
              <div className="grid grid-cols-1 divide-y divide-[#3B4D7A]/32 md:grid-cols-12 md:divide-x md:divide-y-0">
                {/* Left IDE Code Pane */}
                <div className="flex min-w-0 flex-col justify-between bg-[#0E1325] p-4 sm:p-5 md:col-span-7">
                  <div>
                    <div className="mb-3.5 flex items-center justify-between gap-2 border-b border-[#3B4D7A]/26 pb-2.5 text-xs">
                      <div className="flex min-w-0 items-center gap-2 font-mono">
                        <IconCode size={14} className="shrink-0 text-[#0EA5E9]" />
                        <span className="truncate font-semibold text-white">App.tsx</span>
                        <span className="hidden text-[#F1F4F9]/40 sm:inline">· TypeScript</span>
                      </div>
                      <button
                        type="button"
                        onClick={runHeroAssertion}
                        className="btn-cyan-solid h-7 shrink-0 px-3 text-[11px]"
                      >
                        <IconPlay size={11} />
                        <span>Run Test</span>
                      </button>
                    </div>

                    <div className="flex gap-3 py-1">
                      <div
                        aria-hidden="true"
                        className="select-none border-r border-[#3B4D7A]/24 pr-3 text-right font-mono text-[11px] leading-relaxed text-[#F1F4F9]/30"
                      >
                        {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                          <div key={n}>{n}</div>
                        ))}
                      </div>
                      <pre className="font-mono-code max-w-full flex-1 overflow-x-auto text-xs leading-relaxed text-[#F1F4F9]">
                        <span className="text-[#0EA5E9]">{currentDemo.codeComment}</span>
                        {"\n"}
                        <span className="text-[#F59E0B]">import</span> {"{ useState }"}{" "}
                        <span className="text-[#F59E0B]">from</span>{" "}
                        <span className="text-[#0EA5E9]">&quot;react&quot;</span>;{"\n"}
                        {currentDemo.codeSnippet}
                      </pre>
                    </div>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#3B4D7A]/24 pt-3 font-mono text-[11px]">
                    <span className={testOutcome?.passed ? "text-[#0EA5E9]" : "text-[#F1F4F9]/55"}>
                      {testOutcome
                        ? testOutcome.message
                        : "$ Ready — click Run Test"}
                    </span>
                    {testOutcome && (
                      <span className="shrink-0 font-bold text-[#F59E0B]">
                        98% · {testOutcome.durationMs}
                      </span>
                    )}
                  </div>
                </div>

                {/* Right Language & Credential Seam Pane */}
                <div className="flex min-w-0 flex-col justify-between bg-[#13192D] p-4 sm:p-5 md:col-span-5">
                  <div>
                    <div className="mb-3 flex items-center justify-between border-b border-[#3B4D7A]/22 pb-2.5">
                      <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#0EA5E9]">
                        <IconGlobe size={12} />
                        Language
                      </span>
                      <span className="font-mono text-[10px] text-[#F1F4F9]/50">Synced</span>
                    </div>

                    <div className="sb-segment-bar mb-4 grid w-full grid-cols-2 gap-1">
                      {(Object.keys(heroDemos) as DemoLang[]).map((key) => {
                        const active = activeLang === key;
                        return (
                          <button
                            key={key}
                            type="button"
                            onClick={() => setGlobalLang(key as AppLanguage)}
                            className={`sb-segment-item h-7 w-full justify-between px-2.5 text-[11px] ${
                              active ? "sb-segment-item-active" : "sb-segment-item-idle"
                            }`}
                          >
                            <span className="truncate">{heroDemos[key].label}</span>
                            {active && <IconCheck size={11} />}
                          </button>
                        );
                      })}
                    </div>

                    <div className="border-l-2 border-[#0EA5E9] pl-3">
                      <h2 className="mb-1 text-xs font-semibold text-white">
                        {currentDemo.title}
                      </h2>
                      <p className="text-[11px] leading-relaxed text-[#F1F4F9]/72">
                        {currentDemo.explanation}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center justify-between rounded-lg border border-[#3B4D7A]/26 bg-[#101629] px-3 py-2 text-[11px]">
                      <span className="text-[#F1F4F9]/60">Credential Hash</span>
                      <span className="font-mono font-semibold text-[#F59E0B]">ver_abc123 · 85%</span>
                    </div>
                  </div>

                  <Link
                    href="/courses/1/learn/l1"
                    className="mt-4 flex items-center justify-between border-t border-[#3B4D7A]/22 pt-3 font-mono text-[11px] font-semibold text-[#0EA5E9] hover:text-white"
                  >
                    <span>Open Full Coding Lab</span>
                    <IconArrowRight size={12} />
                  </Link>
                </div>
              </div>
            )}

            {workbenchTab === "match" && (
              <div className="space-y-4 bg-[#0E1325] p-5 sm:p-6">
                <div className="flex items-center justify-between gap-3 border-b border-[#3B4D7A]/26 pb-3 text-xs">
                  <span className="min-w-0 flex-1 truncate font-mono text-[#0EA5E9]">
                    GET /api/match-jobs?skills=
                    {selectedStack.length > 0 ? selectedStack.join(",") : "none"}
                  </span>
                  <Link href="/jobs" className="shrink-0 font-semibold text-[#F59E0B] hover:underline">
                    Open Job Board →
                  </Link>
                </div>

                {/* Toggleable Live Stack Filter Pills */}
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="mr-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#F1F4F9]/50">
                    Simulate Stack:
                  </span>
                  {STACK_TOGGLES.map((skill) => {
                    const active = selectedStack.includes(skill);
                    return (
                      <button
                        key={skill}
                        type="button"
                        onClick={() => toggleHeroSkill(skill)}
                        className={`cursor-pointer rounded-md border px-2 py-0.5 font-mono text-[11px] font-semibold transition-colors ${
                          active
                            ? "border-[#0EA5E9]/75 bg-[#0EA5E9]/16 text-[#0EA5E9]"
                            : "border-[#3B4D7A]/38 bg-[#141A30] text-[#F1F4F9]/65 hover:border-[#0EA5E9]/50 hover:text-white"
                        }`}
                      >
                        {active ? "✓ " : "+ "}
                        {skill}
                      </button>
                    );
                  })}
                </div>

                <div className="divide-y divide-[#3B4D7A]/26 overflow-hidden rounded-xl border border-[#3B4D7A]/34 bg-[#141A31]">
                  {liveMatchedJobs.map(({ job, match }) => (
                    <Link
                      key={job.id}
                      href={`/jobs/${job.id}`}
                      className="flex items-center justify-between gap-4 px-4 py-3 text-xs transition-colors hover:bg-[#1E2747]/45"
                    >
                      <div className="min-w-0">
                        <div className="truncate font-semibold text-white">
                          {job.title} — {job.company}
                        </div>
                        <div className="truncate font-mono text-[11px] text-[#F1F4F9]/60">
                          {job.requiredSkills.join(" · ")}
                        </div>
                      </div>
                      <span
                        className={`shrink-0 rounded px-2 py-0.5 font-mono text-xs font-bold tabular-nums ${
                          match.score >= 67
                            ? "bg-[#0EA5E9] text-[#151B30]"
                            : match.score > 0
                              ? "bg-[#F59E0B] text-[#151B30]"
                              : "border border-[#3B4D7A]/40 bg-[#0E1325] text-[#F1F4F9]/65"
                        }`}
                      >
                        {match.score}%
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {workbenchTab === "audit" && (
              <div className="space-y-4 bg-[#0E1325] p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#3B4D7A]/26 pb-3 text-xs">
                  <div className="flex min-w-0 items-center gap-2 font-mono">
                    <span
                      className={`shrink-0 rounded px-1.5 py-0.5 text-[10px] font-bold ${
                        auditLoading
                          ? "border border-[#3B4D7A]/40 bg-[#141A30] text-[#F1F4F9]/75"
                          : auditResult.status === 200
                            ? "bg-[#0EA5E9] text-[#151B30]"
                            : "bg-[#F59E0B] text-[#151B30]"
                      }`}
                    >
                      {auditLoading ? "..." : auditResult.status}
                    </span>
                    <span className="truncate text-[#0EA5E9]">
                      GET /api/certificates/{auditId}
                    </span>
                  </div>
                  <Link
                    href={auditId === "ver_abc123" ? "/verify/ver_abc123" : "/verify"}
                    className="shrink-0 font-semibold text-[#F59E0B] hover:underline"
                  >
                    Verify Public Record →
                  </Link>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {[
                    { id: "ver_abc123", label: "ver_abc123 (Valid)" },
                    { id: "ver_invalid_demo", label: "ver_invalid_demo (404)" },
                  ].map((probe) => {
                    const active = auditId === probe.id;
                    return (
                      <button
                        key={probe.id}
                        type="button"
                        disabled={auditLoading}
                        onClick={() => probeCertificateApi(probe.id)}
                        className={`cursor-pointer rounded-md border px-2.5 py-1 font-mono text-[11px] font-semibold transition-colors ${
                          active
                            ? "border-[#0EA5E9]/75 bg-[#0EA5E9]/16 text-[#0EA5E9]"
                            : "border-[#3B4D7A]/38 bg-[#141A30] text-[#F1F4F9]/75 hover:border-[#0EA5E9]/55"
                        }`}
                      >
                        {probe.label}
                      </button>
                    );
                  })}
                </div>

                <pre className="font-mono-code overflow-x-auto rounded-xl border border-[#3B4D7A]/34 bg-[#141A31] p-4 text-xs leading-relaxed text-[#F1F4F9]">
                  {auditLoading
                    ? `// Querying /api/certificates/${auditId} ...`
                    : JSON.stringify(auditResult.payload, null, 2)}
                </pre>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ── 2. Network Activity Strip ─────────────────────────── */}
      <LiveCommunityPulse />

      {/* ── 3. Architectural Metrics Strip (Flush Hairline Rules) ── */}
      <section className="border-b border-[#3B4D7A]/30 bg-[#13192D]">
        <div className="mx-auto grid max-w-6xl grid-cols-2 divide-y divide-[#3B4D7A]/28 lg:grid-cols-4 lg:divide-x lg:divide-y-0">
          {[
            { value: "10,000+", label: "Active Learners", sub: "30+ emerging tech hubs", accent: "text-white", bar: "bg-[#3B4D7A]" },
            { value: "4 Languages", label: "Synced Native UI", sub: "Oromoo, Amharic, Swahili & EN", accent: "text-[#0EA5E9]", bar: "bg-[#0EA5E9]" },
            { value: "7 Code Labs", label: "Browser Assertions", sub: "Live execution across 3 tracks", accent: "text-white", bar: "bg-[#3B4D7A]" },
            { value: "4 Exams", label: "Verified Benchmarks", sub: "Auto-syncs to Job Skill Match", accent: "text-[#F59E0B]", bar: "bg-[#F59E0B]" },
          ].map((stat) => (
            <div key={stat.label} className="relative px-6 py-7 text-left sm:py-8">
              <span className={`mb-3 block h-0.5 w-8 rounded-full ${stat.bar}`} />
              <p
                className={`mb-1 font-mono text-2xl font-bold tracking-tight tabular-nums sm:text-3xl ${stat.accent}`}
              >
                {stat.value}
              </p>
              <p className="text-sm font-semibold text-white">{stat.label}</p>
              <p className="mt-0.5 text-xs text-[#F1F4F9]/62">{stat.sub}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── 4. Platform Capabilities Bento (Flush Hairline Grid) ── */}
      <section className="bg-[#151B30] px-4 py-14 sm:px-6 sm:py-16">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8 max-w-2xl">
            <div className="sb-kicker mb-2.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#0EA5E9]" />
              <span>Integrated Platform Architecture</span>
            </div>
            <h2 className="sb-section-title mb-2.5">
              Built to turn skill into verifiable proof of work.
            </h2>
            <p className="sb-lead">
              Every module connects directly to in-browser unit checks, timed skill assessments, and dynamic job-match scoring.
            </p>
          </div>

          <div className="grid grid-cols-1 overflow-hidden rounded-2xl border border-[#3B4D7A]/40 bg-gradient-to-b from-[#1A223E] to-[#13192F] shadow-[0_20px_50px_-20px_rgba(0,0,0,0.68),inset_0_1px_0_rgba(255,255,255,0.09)] lg:grid-cols-3">
            {capabilities.map((cap, idx) => (
              <div
                key={cap.title}
                className={`${cap.span} group flex flex-col justify-between gap-6 border-[#3B4D7A]/30 p-6 transition-colors hover:bg-[#1E2747]/45 sm:p-7 ${
                  idx > 0 ? "border-t" : ""
                } ${idx === 1 ? "lg:border-t-0 lg:border-l" : ""} ${
                  idx === 2 ? "lg:border-t" : ""
                } ${idx === 3 ? "lg:border-t lg:border-l" : ""}`}
              >
                <div>
                  <div className="mb-5 flex items-center justify-between gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#3B4D7A]/45 bg-[#0E1325] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
                      {cap.icon}
                    </div>
                    <span className="rounded-md border border-[#3B4D7A]/32 bg-[#0E1325]/85 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#F1F4F9]/75">
                      {cap.metric}
                    </span>
                  </div>

                  <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0EA5E9]">
                    {cap.kicker}
                  </p>
                  <h3 className="sb-card-title mb-2 text-lg">{cap.title}</h3>
                  <p className="text-sm leading-relaxed text-[#F1F4F9]/78">{cap.desc}</p>
                </div>

                {/* Clean Inline Micro-Visual Without Extra Nested Card Box */}
                {cap.visual === "waveform" && (
                  <div className="flex items-center justify-between gap-4 border-t border-[#3B4D7A]/22 pt-4">
                    <span className="font-mono text-xs text-[#F1F4F9]/65">om / am / sw / en</span>
                    <div className="flex h-5 items-center gap-1" aria-hidden="true">
                      {[35, 70, 50, 90, 65, 85, 45, 75, 60, 40].map((pct, i) => (
                        <span
                          key={i}
                          className="w-1 rounded-full bg-[#0EA5E9]/75"
                          style={{ height: `${pct}%` }}
                        />
                      ))}
                    </div>
                  </div>
                )}

                {cap.visual === "seal" && (
                  <div className="flex items-center justify-between border-t border-[#3B4D7A]/22 pt-4 font-mono text-xs">
                    <span className="font-semibold text-[#F59E0B]">ver_abc123</span>
                    <span className="text-[#0EA5E9]">HTTP 200 Valid</span>
                  </div>
                )}

                {cap.visual === "terminal" && (
                  <div className="border-t border-[#3B4D7A]/22 pt-4 font-mono text-xs text-[#0EA5E9]">
                    &gt; 3/3 assertions passing · 12ms
                  </div>
                )}

                {cap.visual === "bars" && (
                  <div className="space-y-2.5 border-t border-[#3B4D7A]/22 pt-4">
                    {[
                      { role: "Frontend Engineer — TechCorp Ethiopia", score: 100 },
                      { role: "Full Stack Developer — Innovate Hub", score: 67 },
                    ].map((row) => (
                      <div key={row.role} className="space-y-1">
                        <div className="flex justify-between text-[11px] font-medium">
                          <span className="text-[#F1F4F9]/85">{row.role}</span>
                          <span className="font-mono font-bold tabular-nums text-[#F59E0B]">
                            {row.score}% Match
                          </span>
                        </div>
                        <div className="h-1.5 overflow-hidden rounded-full bg-[#192038]">
                          <div
                            className="h-full rounded-full bg-[#0EA5E9]"
                            style={{ width: `${row.score}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 5. Unified Tabbed Interactive Studio ──────────────── */}
      <section className="border-t border-[#3B4D7A]/28 bg-[#151B30] px-4 py-14 sm:px-6 sm:py-16">
        <div className="mx-auto max-w-6xl">
          <InteractiveStudioHub />
        </div>
      </section>

      {/* ── 6. 5-Step Verification Pipeline (Flush Divided Grid) ── */}
      <section className="border-t border-[#3B4D7A]/28 bg-[#151B30] px-4 py-14 sm:px-6 sm:py-16">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8 max-w-2xl">
            <div className="sb-kicker mb-2.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#0EA5E9]" />
              <span>Pipeline Workflow</span>
            </div>
            <h2 className="sb-section-title">
              From native-language coding labs to direct interviews
            </h2>
          </div>

          <div className="grid grid-cols-1 divide-y divide-[#3B4D7A]/30 overflow-hidden rounded-2xl border border-[#3B4D7A]/40 bg-gradient-to-b from-[#19213C] to-[#13192F] shadow-[0_18px_46px_-20px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(255,255,255,0.08)] sm:grid-cols-2 lg:grid-cols-5 lg:divide-x lg:divide-y-0">
            {steps.map((s) => (
              <div key={s.num} className="group p-6 transition-colors hover:bg-[#1E2747]/45">
                <div className="mb-3 flex items-center gap-2">
                  <span className="rounded border border-[#0EA5E9]/30 bg-[#0EA5E9]/10 px-2 py-0.5 font-mono text-[11px] font-bold text-[#0EA5E9]">
                    STEP {s.num}
                  </span>
                </div>
                <h3 className="mb-1.5 text-base font-semibold text-white transition-colors group-hover:text-[#0EA5E9]">
                  {s.title}
                </h3>
                <p className="text-xs leading-relaxed text-[#F1F4F9]/75">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 7. Comparison Matrix & Concise FAQ ────────────────── */}
      <section className="border-t border-[#3B4D7A]/28 bg-[#151B30] px-4 py-14 sm:px-6 sm:py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Comparison Table */}
          <div className="lg:col-span-7">
            <h2 className="sb-section-title mb-5">SkillBridge vs. Traditional Bootcamps</h2>

            <div className="sb-workbench">
              <div className="grid grid-cols-12 border-b border-[#3B4D7A]/34 bg-[#0E1325] px-5 py-3.5 text-[11px] font-semibold uppercase tracking-[0.12em]">
                <span className="col-span-4 text-[#F1F4F9]/55">Dimension</span>
                <span className="col-span-4 text-[#0EA5E9]">SkillBridge</span>
                <span className="col-span-4 text-[#F1F4F9]/50">Traditional</span>
              </div>
              <div className="divide-y divide-[#3B4D7A]/26">
                {comparisonData.map((row) => (
                  <div
                    key={row.feature}
                    className="grid grid-cols-12 items-center gap-2 px-5 py-4 text-xs sm:text-sm"
                  >
                    <span className="col-span-4 font-semibold text-white">{row.feature}</span>
                    <span className="col-span-4 font-semibold text-[#F59E0B]">
                      {row.skillbridge}
                    </span>
                    <span className="col-span-4 text-[#F1F4F9]/62">{row.traditional}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Flush Seam FAQ Accordion */}
          <div className="lg:col-span-5">
            <h2 className="sb-section-title mb-5">Common Questions</h2>

            <div className="divide-y divide-[#3B4D7A]/28 overflow-hidden rounded-2xl border border-[#3B4D7A]/40 bg-gradient-to-b from-[#19213C] to-[#13192F] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
              {faqs.map((faq, idx) => (
                <div key={faq.q}>
                  <button
                    type="button"
                    onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-white transition-colors hover:bg-[#1E2747]/40 hover:text-[#0EA5E9]"
                  >
                    <span>{faq.q}</span>
                    <span className="shrink-0 font-mono text-base text-[#0EA5E9]">
                      {activeFaq === idx ? "−" : "+"}
                    </span>
                  </button>
                  {activeFaq === idx && (
                    <div className="border-t border-[#3B4D7A]/22 bg-[#0E1325]/65 px-5 pt-3 pb-4 text-xs leading-relaxed text-[#F1F4F9]/78 sm:text-sm">
                      {faq.a}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── 8. Focused Closing Architectural CTA ─────────────── */}
      <section className="border-t border-[#3B4D7A]/28 bg-[#151B30] px-4 py-14 sm:px-6 sm:py-16">
        <div className="sb-workbench sb-page-glow mx-auto max-w-6xl px-6 py-12 text-center sm:px-12 sm:py-14">
          <div className="sb-kicker mb-3">
            <span className="h-1.5 w-1.5 rounded-full bg-[#F59E0B]" />
            <span>Open Developer Access</span>
          </div>
          <h2 className="sb-section-title mx-auto mb-3 max-w-2xl text-2xl sm:text-4xl">
            Start building verifiable engineering skills today.
          </h2>
          <p className="mx-auto mb-8 max-w-xl text-sm text-[#F1F4F9]/78 sm:text-base">
            Access interactive browser coding labs, proctored skill assessments, and verified hiring pipelines free.
          </p>
          <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link href="/register" className="btn-amber-cta h-11 w-full px-8 sm:w-auto">
              <span>Create Free Account</span>
              <IconArrowRight size={15} />
            </Link>
            <Link href="/jobs" className="btn-cyan-outline h-11 w-full px-7 sm:w-auto">
              Browse Open Tech Roles
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
