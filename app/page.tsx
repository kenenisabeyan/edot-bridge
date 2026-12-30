"use client";

import { useState } from "react";
import Link from "next/link";
import { useLanguage, type AppLanguage } from "@/lib/language-context";
import { LiveCommunityPulse } from "@/components/home/LiveCommunityPulse";
import { InteractiveStudioHub } from "@/components/home/InteractiveStudioHub";
import {
  IconArrowRight,
  IconAward,
  IconBriefcase,
  IconCheck,
  IconCode,
  IconGlobe,
  IconPlay,
  IconShieldCheck,
  IconSparkles,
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
    title: "Technical instruction in 50+ native languages",
    desc: "Learn full-stack engineering, TypeScript, and data science in Afaan Oromoo, Amharic, Kiswahili, or Somali with domain-accurate technical translation.",
    metric: "50+ Languages",
    icon: <IconGlobe size={18} className="text-[#0EA5E9]" />,
    visual: "waveform",
  },
  {
    span: "lg:col-span-1",
    kicker: "Cryptographic Registry",
    title: "Audit-ready certificates",
    desc: "Every passing score issues a permanent verification ID employers authenticate in one request.",
    metric: "Public Registry",
    icon: <IconShieldCheck size={18} className="text-[#F59E0B]" />,
    visual: "seal",
  },
  {
    span: "lg:col-span-1",
    kicker: "Zero-Setup Sandbox",
    title: "Browser runtime execution",
    desc: "Write React, JavaScript, and Python exercises cleanly in any desktop or mobile browser.",
    metric: "Cloud Evaluated",
    icon: <IconTerminal size={18} className="text-[#0EA5E9]" />,
    visual: "terminal",
  },
  {
    span: "lg:col-span-2",
    kicker: "Direct Employer Pipeline",
    title: "Verified skill-match hiring",
    desc: "Partner teams discover candidates by benchmarked assessment scores and verified portfolio skills rather than keyword-stuffed resumes.",
    metric: "Skill Match Scoring",
    icon: <IconBriefcase size={18} className="text-[#F59E0B]" />,
    visual: "bars",
  },
];

const steps = [
  { num: "01", title: "Choose Track", desc: "Start with localized React, Python, or Full-Stack curricula." },
  { num: "02", title: "Build in Browser", desc: "Complete code playground exercises directly alongside notes." },
  { num: "03", title: "Pass Exam", desc: "Complete timed, server-graded skill assessments." },
  { num: "04", title: "Publish Seal", desc: "Receive a shareable portfolio URL and verification code." },
  { num: "05", title: "Apply Directly", desc: "Match with vetted hiring teams across East Africa & remote." },
];

const comparisonData = [
  {
    feature: "Curriculum Language",
    skillbridge: "Afaan Oromoo, Amharic, Swahili & English",
    traditional: "English-only instruction",
  },
  {
    feature: "Core Access Tuition",
    skillbridge: "Free core courses & sandboxes",
    traditional: "$3,000 – $12,000 upfront tuition",
  },
  {
    feature: "Skill Authentication",
    skillbridge: "Verifiable registry ID + public score audit",
    traditional: "Unverified PDF completion slide",
  },
  {
    feature: "Career Support",
    skillbridge: "Integrated AI Coach + One-Click Portfolio Apply",
    traditional: "Cold applications with generic CV",
  },
];

const faqs = [
  {
    q: "Are the core courses and coding playgrounds free?",
    a: "Yes. Core technical curricula, browser code sandboxes, localized translations, and assessment tracks are accessible without tuition fees.",
  },
  {
    q: "How does multilingual technical translation handle code?",
    a: "Explanatory lessons and inline comments are translated into Afaan Oromoo, Amharic, Kiswahili, or Somali while preserving TypeScript, React, and Python identifiers intact.",
  },
  {
    q: "How do employers verify SkillBridge certificates?",
    a: "Every passing exam issues an immutable verification ID (such as ver_abc123). Recruiters can audit it on /verify or query /api/certificates/[verificationId] directly.",
  },
  {
    q: "Does SkillBridge work on standard laptops and low-bandwidth connections?",
    a: "Yes. Layouts are engineered for mobile and low-bandwidth connections with zero heavy video/WebGL page bloat and built-in offline fallbacks.",
  },
];

export default function Home() {
  const { lang: globalLang, setLang: setGlobalLang, ui } = useLanguage();
  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  const [codeRan, setCodeRan] = useState(false);

  const activeLang: DemoLang =
    globalLang === "om" || globalLang === "am" || globalLang === "sw" || globalLang === "en"
      ? globalLang
      : "om";
  const currentDemo = heroDemos[activeLang];

  return (
    <div className="bg-[#151B30] min-h-screen text-[#F1F4F9]">
      {/* ── 1. Hero & Studio Showcase ─────────────────────────── */}
      <section className="relative pt-16 pb-20 sm:pt-20 sm:pb-24 px-4 sm:px-6 overflow-hidden bg-tech-grid">
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[820px] h-[380px] bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(14,165,233,0.16),transparent_70%)] pointer-events-none" />

        <div className="container mx-auto max-w-6xl relative z-10">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#192038] border border-[#3B4D7A]/60 text-xs font-semibold text-[#0EA5E9] mb-6">
              <IconSparkles size={13} />
              <span>{ui.hero.badge}</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.08] text-white mb-5">
              {ui.hero.titleStart}
              <span className="text-[#0EA5E9]">{ui.hero.titleHighlight}</span>
              {ui.hero.titleEnd}
            </h1>

            <p className="text-base sm:text-lg text-[#F1F4F9]/80 max-w-2xl mx-auto mb-8 leading-relaxed">
              {ui.hero.subtitle}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-7">
              <Link
                href="/courses"
                className="btn-amber-cta w-full sm:w-auto px-7 py-3.5 rounded-xl text-sm font-bold inline-flex items-center justify-center gap-2"
              >
                <span>{ui.hero.primaryCta}</span>
                <IconArrowRight size={15} />
              </Link>
              <Link
                href="/verify"
                className="btn-cyan-outline w-full sm:w-auto px-6 py-3.5 rounded-xl text-sm font-semibold inline-flex items-center justify-center gap-2"
              >
                <IconShieldCheck size={15} className="text-[#0EA5E9]" />
                <span>{ui.hero.secondaryCta}</span>
              </Link>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-[#F1F4F9]/65 font-medium">
              <span className="inline-flex items-center gap-1.5">
                <IconCheck size={13} className="text-[#0EA5E9]" /> No tuition fees for core tracks
              </span>
              <span className="inline-flex items-center gap-1.5">
                <IconCheck size={13} className="text-[#0EA5E9]" /> In-browser coding playgrounds
              </span>
              <span className="inline-flex items-center gap-1.5">
                <IconCheck size={13} className="text-[#0EA5E9]" /> Direct skill-match hiring
              </span>
            </div>
          </div>

          {/* Interactive IDE + Translation Studio Preview */}
          <div className="glass-window max-w-5xl mx-auto p-3 sm:p-4">
            <div className="flex items-center justify-between px-4 py-2.5 border-b border-[#3B4D7A]/40 bg-[#151B30]/85 rounded-t-xl mb-3">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#3B4D7A]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#3B4D7A]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#3B4D7A]" />
                </div>
                <span className="text-xs font-mono text-[#F1F4F9]/70 hidden sm:inline">
                  skillbridge-studio / module-01 / App.tsx
                </span>
              </div>

              <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-[#0EA5E9]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
                Runtime Ready
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5">
              {/* Code Sandbox Pane */}
              <div className="lg:col-span-7 nested-box p-4 sm:p-5 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#3B4D7A]/35 text-xs">
                    <div className="flex items-center gap-2 font-mono">
                      <IconCode size={14} className="text-[#0EA5E9]" />
                      <span className="text-white font-semibold">App.tsx</span>
                      <span className="text-[#F1F4F9]/40">• TypeScript</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setCodeRan(true);
                        setTimeout(() => setCodeRan(false), 4000);
                      }}
                      className="px-3 py-1 rounded-lg bg-[#0EA5E9] text-[#151B30] font-bold text-xs hover:brightness-110 transition-all inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <IconPlay size={11} />
                      <span>Run Test</span>
                    </button>
                  </div>

                  <pre className="font-mono-code text-xs sm:text-[13px] text-[#F1F4F9] leading-relaxed overflow-x-auto py-1">
                    <span className="text-[#0EA5E9]">{currentDemo.codeComment}</span>
                    {"\n"}
                    <span className="text-[#F59E0B]">import</span> {"{ useState }"}{" "}
                    <span className="text-[#F59E0B]">from</span>{" "}
                    <span className="text-[#0EA5E9]">&quot;react&quot;</span>;{"\n\n"}
                    {currentDemo.codeSnippet}
                  </pre>
                </div>

                <div className="mt-4 pt-3 border-t border-[#3B4D7A]/35">
                  <div className="p-2.5 rounded-lg bg-[#151B30] border border-[#3B4D7A]/45 font-mono text-xs flex items-center justify-between gap-2">
                    <span className={codeRan ? "text-[#10B981]" : "text-[#F1F4F9]/65"}>
                      {codeRan
                        ? "PASS  4/4 assertions verified (12ms) • +50 XP"
                        : "$ Ready — click Run Test to evaluate assertions"}
                    </span>
                    {codeRan && (
                      <span className="text-[#F59E0B] font-bold shrink-0">98%</span>
                    )}
                  </div>
                </div>
              </div>

              {/* Language & Credential Pane */}
              <div className="lg:col-span-5 nested-box p-4 sm:p-5 flex flex-col justify-between gap-4">
                <div>
                  <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#3B4D7A]/35">
                    <span className="text-[11px] font-bold text-[#0EA5E9] uppercase tracking-wider inline-flex items-center gap-1.5">
                      <IconGlobe size={13} />
                      Curriculum Language
                    </span>
                    <span className="text-[11px] font-mono text-[#F1F4F9]/55">Instant Sync</span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 mb-3.5">
                    {(Object.keys(heroDemos) as DemoLang[]).map((key) => {
                      const active = activeLang === key;
                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() => setGlobalLang(key as AppLanguage)}
                          className={`px-3 py-2 rounded-lg text-xs font-semibold transition-all text-left flex items-center justify-between cursor-pointer ${
                            active
                              ? "bg-[#0EA5E9] text-[#151B30] font-bold"
                              : "bg-[#151B30] border border-[#3B4D7A]/55 text-[#F1F4F9]/80 hover:text-white hover:border-[#0EA5E9]/50"
                          }`}
                        >
                          <span>{heroDemos[key].label}</span>
                          {active && <IconCheck size={12} />}
                        </button>
                      );
                    })}
                  </div>

                  <div className="p-3.5 rounded-lg bg-[#151B30] border border-[#3B4D7A]/50">
                    <h2 className="text-sm font-bold text-white mb-1">{currentDemo.title}</h2>
                    <p className="text-xs text-[#F1F4F9]/80 leading-relaxed">
                      {currentDemo.explanation}
                    </p>
                  </div>
                </div>

                <Link
                  href="/verify/ver_abc123"
                  className="p-3 rounded-lg bg-[#151B30] border border-[#3B4D7A]/55 hover:border-[#0EA5E9] transition-colors flex items-center justify-between text-xs"
                >
                  <div className="flex items-center gap-2.5">
                    <IconAward size={16} className="text-[#F59E0B] shrink-0" />
                    <div>
                      <p className="font-semibold text-white">Sample Audit Record</p>
                      <p className="font-mono text-[11px] text-[#0EA5E9]">ver_abc123 • 85%</p>
                    </div>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-[#0EA5E9]/15 text-[#0EA5E9] text-[10px] font-bold uppercase">
                    Verified
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. Network Activity Strip ─────────────────────────── */}
      <LiveCommunityPulse />

      {/* ── 3. Architectural Metrics Strip (Hairline Grid) ────── */}
      <section className="border-b border-[#3B4D7A]/40 bg-[#151B30]">
        <div className="container mx-auto max-w-6xl grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[#3B4D7A]/40">
          {[
            { value: "10,000+", label: "Active Learners", sub: "30+ emerging tech hubs", accent: "text-white" },
            { value: "50+", label: "Supported Languages", sub: "Oromoo, Amharic, Swahili & more", accent: "text-[#0EA5E9]" },
            { value: "1,200+", label: "Verified Credentials", sub: "Auditable via public API", accent: "text-white" },
            { value: "88%", label: "Partner Interview Rate", sub: "For certified benchmark holders", accent: "text-[#F59E0B]" },
          ].map((stat) => (
            <div key={stat.label} className="px-6 py-9 sm:py-11 text-center lg:text-left">
              <p className={`text-3xl sm:text-4xl font-extrabold tracking-tight tabular-nums mb-1 ${stat.accent}`}>
                {stat.value}
              </p>
              <p className="text-sm font-semibold text-white">{stat.label}</p>
              <p className="text-xs text-[#F1F4F9]/60 mt-0.5">{stat.sub}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── 4. Platform Capabilities Bento ────────────────────── */}
      <section className="py-20 px-4 sm:px-6 bg-[#151B30]">
        <div className="container mx-auto max-w-6xl">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-bold uppercase tracking-wider text-[#0EA5E9] mb-2">
              Integrated Platform Architecture
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-3">
              Built to turn skill into verifiable proof of work.
            </h2>
            <p className="text-base text-[#F1F4F9]/75 leading-relaxed">
              Every module connects directly to timed skill assessments, shareable certificates, and employer shortlists.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {capabilities.map((cap) => (
              <div
                key={cap.title}
                className={`${cap.span} luxury-box p-7 flex flex-col justify-between gap-6`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div className="w-10 h-10 rounded-xl bg-[#151B30] border border-[#3B4D7A]/60 flex items-center justify-center">
                      {cap.icon}
                    </div>
                    <span className="px-2.5 py-1 rounded-md bg-[#151B30] border border-[#3B4D7A]/50 text-[11px] font-bold text-[#F1F4F9]/85">
                      {cap.metric}
                    </span>
                  </div>

                  <p className="text-xs font-bold uppercase tracking-wider text-[#0EA5E9] mb-1.5">
                    {cap.kicker}
                  </p>
                  <h3 className="text-xl font-bold text-white mb-2 tracking-tight">
                    {cap.title}
                  </h3>
                  <p className="text-sm text-[#F1F4F9]/75 leading-relaxed">{cap.desc}</p>
                </div>

                {/* Bespoke Geometric Micro-Visual per Bento Card */}
                {cap.visual === "waveform" && (
                  <div className="nested-box px-4 py-3 flex items-center justify-between gap-4">
                    <span className="text-xs font-mono text-[#F1F4F9]/70">om / am / sw / so / en</span>
                    <div className="flex items-center gap-1 h-5" aria-hidden="true">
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
                  <div className="nested-box px-3.5 py-2.5 flex items-center justify-between text-xs font-mono">
                    <span className="text-[#F59E0B] font-semibold">SB-PRO-2026</span>
                    <span className="text-[#0EA5E9]">HTTP 200 Valid</span>
                  </div>
                )}

                {cap.visual === "terminal" && (
                  <div className="nested-box px-3.5 py-2.5 text-xs font-mono text-[#0EA5E9]">
                    &gt; 4/4 tests passing • 12ms
                  </div>
                )}

                {cap.visual === "bars" && (
                  <div className="nested-box p-3.5 space-y-2">
                    {[
                      { role: "Frontend Engineer — TechCorp Ethiopia", score: 96 },
                      { role: "Data Analyst — DataSolve", score: 92 },
                    ].map((row) => (
                      <div key={row.role} className="space-y-1">
                        <div className="flex justify-between text-[11px] font-medium">
                          <span className="text-[#F1F4F9]/85">{row.role}</span>
                          <span className="text-[#F59E0B] font-bold tabular-nums">{row.score}% Match</span>
                        </div>
                        <div className="h-1.5 rounded-full bg-[#151B30] overflow-hidden">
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
      <section className="py-16 px-4 sm:px-6 bg-[#151B30] border-t border-[#3B4D7A]/35">
        <div className="container mx-auto max-w-6xl">
          <InteractiveStudioHub />
        </div>
      </section>

      {/* ── 6. 5-Step Verification Pipeline ───────────────────── */}
      <section className="py-20 px-4 sm:px-6 bg-[#151B30] border-t border-[#3B4D7A]/35">
        <div className="container mx-auto max-w-6xl">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-bold uppercase tracking-wider text-[#0EA5E9] mb-2">
              Pipeline Workflow
            </p>
            <h2 className="text-3xl font-extrabold text-white tracking-tight">
              From local-language lessons to direct interviews
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {steps.map((s) => (
              <div key={s.num} className="luxury-box p-5 flex flex-col justify-between">
                <div>
                  <span className="font-mono text-xs font-bold text-[#0EA5E9] block mb-3">
                    STEP {s.num}
                  </span>
                  <h3 className="text-base font-bold text-white mb-1.5">{s.title}</h3>
                  <p className="text-xs text-[#F1F4F9]/75 leading-relaxed">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 7. Comparison Matrix & Concise FAQ ────────────────── */}
      <section className="py-20 px-4 sm:px-6 bg-[#151B30] border-t border-[#3B4D7A]/35">
        <div className="container mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Comparison Table */}
          <div className="lg:col-span-7">
            <h2 className="text-2xl font-extrabold text-white tracking-tight mb-6">
              SkillBridge vs. Traditional Bootcamps
            </h2>

            <div className="luxury-box overflow-hidden">
              <div className="grid grid-cols-12 px-5 py-3.5 bg-[#192038] border-b border-[#3B4D7A]/45 text-[11px] font-bold uppercase tracking-wider">
                <span className="col-span-4 text-[#F1F4F9]/60">Dimension</span>
                <span className="col-span-4 text-[#0EA5E9]">SkillBridge</span>
                <span className="col-span-4 text-[#F1F4F9]/55">Traditional</span>
              </div>
              <div className="divide-y divide-[#3B4D7A]/30">
                {comparisonData.map((row) => (
                  <div key={row.feature} className="grid grid-cols-12 px-5 py-4 items-center text-xs sm:text-sm gap-2">
                    <span className="col-span-4 font-semibold text-white">{row.feature}</span>
                    <span className="col-span-4 font-semibold text-[#F59E0B]">{row.skillbridge}</span>
                    <span className="col-span-4 text-[#F1F4F9]/60">{row.traditional}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Minimal FAQ Accordion */}
          <div className="lg:col-span-5">
            <h2 className="text-2xl font-extrabold text-white tracking-tight mb-6">
              Common Questions
            </h2>

            <div className="space-y-3">
              {faqs.map((faq, idx) => (
                <div key={faq.q} className="luxury-box overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 font-semibold text-white text-sm hover:text-[#0EA5E9] transition-colors cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    <span className="font-mono text-[#0EA5E9] text-base shrink-0">
                      {activeFaq === idx ? "−" : "+"}
                    </span>
                  </button>
                  {activeFaq === idx && (
                    <div className="px-5 pb-4 pt-1 text-xs sm:text-sm text-[#F1F4F9]/75 leading-relaxed border-t border-[#3B4D7A]/30">
                      {faq.a}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── 8. Focused Closing CTA ────────────────────────────── */}
      <section className="py-20 px-4 sm:px-6 bg-[#192038]/55 border-t border-[#3B4D7A]/40">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
            Start building verifiable engineering skills today.
          </h2>
          <p className="text-sm sm:text-base text-[#F1F4F9]/75 max-w-xl mx-auto mb-8">
            Access interactive coding curricula, proctored skill assessments, and verified hiring pipelines free.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/register"
              className="btn-amber-cta w-full sm:w-auto px-8 py-3.5 rounded-xl text-sm font-bold inline-flex items-center justify-center gap-2"
            >
              <span>Create Free Account</span>
              <IconArrowRight size={15} />
            </Link>
            <Link
              href="/jobs"
              className="btn-cyan-outline w-full sm:w-auto px-7 py-3.5 rounded-xl text-sm font-semibold inline-flex items-center justify-center"
            >
              Browse Open Tech Roles
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
