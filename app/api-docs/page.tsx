"use client";

import { useState } from "react";

interface ApiEndpointDoc {
  id: string;
  method: "GET" | "POST" | "PUT";
  path: string;
  auth: "Public" | "Session" | "EMPLOYER";
  summary: string;
  testable?: boolean;
  sampleBody?: string;
}

const endpoints: ApiEndpointDoc[] = [
  {
    id: "health",
    method: "GET",
    path: "/api/health",
    auth: "Public",
    summary: "System diagnostics, DB connectivity mode, and AI service readiness telemetry.",
    testable: true,
  },
  {
    id: "courses",
    method: "GET",
    path: "/api/courses",
    auth: "Public",
    summary: "List all technical courses with ordered lesson modules and automatic mock fallback.",
    testable: true,
  },
  {
    id: "course-detail",
    method: "GET",
    path: "/api/courses/1",
    auth: "Public",
    summary: "Fetch individual course syllabus and lessons by course ID.",
    testable: true,
  },
  {
    id: "assessments",
    method: "GET",
    path: "/api/assessments",
    auth: "Public",
    summary: "Retrieve proctored assessment definitions and ordered multiple-choice/true-false questions.",
    testable: true,
  },
  {
    id: "verify-cert",
    method: "GET",
    path: "/api/certificates/ver_abc123",
    auth: "Public",
    summary: "Public cryptographic credential verification lookup by verificationId.",
    testable: true,
  },
  {
    id: "jobs",
    method: "GET",
    path: "/api/jobs",
    auth: "Public",
    summary: "List active technical job postings with required skill tags and salary benchmarks.",
    testable: true,
  },
  {
    id: "translate",
    method: "POST",
    path: "/api/translate",
    auth: "Public",
    summary: "Translate technical curriculum content into Afaan Oromoo, Amharic, Swahili, or Somali.",
    testable: true,
    sampleBody: JSON.stringify(
      { text: "React hooks manage component state and side effects cleanly.", targetLang: "om" },
      null,
      2
    ),
  },
  {
    id: "coach",
    method: "POST",
    path: "/api/career-coach",
    auth: "Public",
    summary: "Invoke AI Career Coach copilot with Advisor, Interview Simulator, or Roadmap mode.",
    testable: true,
    sampleBody: JSON.stringify(
      { message: "What salary should a mid-level developer expect in Ethiopia?", mode: "general" },
      null,
      2
    ),
  },
  {
    id: "match-jobs",
    method: "GET",
    path: "/api/match-jobs",
    auth: "Session",
    summary: "Calculate personalized job match percentages from verified student profile skills.",
    testable: true,
  },
  {
    id: "submit-assessment",
    method: "POST",
    path: "/api/assessments/[assessmentId]/submit",
    auth: "Session",
    summary: "Grade submitted assessment answers server-side and auto-issue verification credentials on pass.",
  },
  {
    id: "apply-job",
    method: "POST",
    path: "/api/jobs/[jobId]/apply",
    auth: "Session",
    summary: "Submit verified job application with duplicate-application protection.",
  },
  {
    id: "register",
    method: "POST",
    path: "/api/auth/register",
    auth: "Public",
    summary: "Register STUDENT or EMPLOYER account with 12-round bcrypt hashing & email validation.",
  },
];

export default function ApiDocsPage() {
  const [selectedId, setSelectedId] = useState<string>("health");
  const [requestBody, setRequestBody] = useState<string>("");
  const [responseOutput, setResponseOutput] = useState<string | null>(null);
  const [statusBadge, setStatusBadge] = useState<{ code: number; ms: number } | null>(null);
  const [running, setRunning] = useState(false);

  const selected = endpoints.find((e) => e.id === selectedId) || endpoints[0];

  const handleSelectEndpoint = (ep: ApiEndpointDoc) => {
    setSelectedId(ep.id);
    setRequestBody(ep.sampleBody || "");
    setResponseOutput(null);
    setStatusBadge(null);
  };

  const handleRunTest = async () => {
    if (!selected.testable) return;
    setRunning(true);
    setResponseOutput(null);
    const start = performance.now();

    try {
      const res = await fetch(selected.path, {
        method: selected.method,
        headers: selected.method === "POST" ? { "Content-Type": "application/json" } : undefined,
        body: selected.method === "POST" ? requestBody : undefined,
      });
      const elapsed = Math.round(performance.now() - start);
      const rawText = await res.text();
      let formatted = rawText;
      try {
        formatted = JSON.stringify(JSON.parse(rawText), null, 2);
      } catch {
        // Keep raw output if non-JSON
      }
      setStatusBadge({ code: res.status, ms: elapsed });
      setResponseOutput(formatted);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Request failed";
      setStatusBadge({ code: 500, ms: Math.round(performance.now() - start) });
      setResponseOutput(JSON.stringify({ error: msg }, null, 2));
    } finally {
      setRunning(false);
    }
  };

  return (
    <div className="bg-[#151B30] min-h-screen text-[#F1F4F9]">
      <section className="bg-gradient-to-b from-[#192038] to-[#151B30] border-b border-[#3B4D7A]/40 py-14 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#151B30] border border-[#3B4D7A] text-[#0EA5E9] text-xs font-black uppercase tracking-wider mb-4">
            <span className="w-2 h-2 rounded-full bg-[#0EA5E9] animate-pulse" />
            <span>OpenAPI 3.1 Interactive Reference</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight mb-3">
            SkillBridge REST API Explorer.
          </h1>
          <p className="text-sm sm:text-base text-[#F1F4F9]/80 max-w-2xl font-medium leading-relaxed">
            Inspect authentication contracts, test live JSON endpoints in real time, and verify response latency across all SkillBridge subsystems.
          </p>
        </div>
      </section>

      <div className="container mx-auto max-w-6xl px-4 py-12 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Endpoint Catalog */}
        <div className="lg:col-span-5 space-y-3">
          {endpoints.map((ep) => {
            const active = ep.id === selected.id;
            return (
              <button
                key={ep.id}
                type="button"
                onClick={() => handleSelectEndpoint(ep)}
                className={`w-full text-left p-4 rounded-2xl border transition-all cursor-pointer ${
                  active
                    ? "luxury-box border-[#0EA5E9]/70"
                    : "bg-[#192038]/60 border-[#3B4D7A]/40 hover:border-[#0EA5E9]/50"
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <div className="flex items-center gap-2 min-w-0">
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-black uppercase ${
                        ep.method === "GET"
                          ? "bg-[#0EA5E9] text-[#151B30]"
                          : "bg-[#F59E0B] text-[#151B30]"
                      }`}
                    >
                      {ep.method}
                    </span>
                    <span className="font-mono text-xs font-bold text-white truncate">
                      {ep.path}
                    </span>
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#151B30] border border-[#3B4D7A] text-[#F1F4F9]/80 shrink-0">
                    {ep.auth}
                  </span>
                </div>
                <p className="text-xs text-[#F1F4F9]/75 leading-relaxed">{ep.summary}</p>
              </button>
            );
          })}
        </div>

        {/* Right: Interactive Sandbox Console */}
        <div className="lg:col-span-7">
          <div className="luxury-box p-6 sm:p-8 sticky top-24 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#3B4D7A]/40">
              <div className="flex items-center gap-3">
                <span
                  className={`px-2.5 py-1 rounded-lg text-xs font-black ${
                    selected.method === "GET"
                      ? "bg-[#0EA5E9] text-[#151B30]"
                      : "bg-[#F59E0B] text-[#151B30]"
                  }`}
                >
                  {selected.method}
                </span>
                <span className="font-mono text-sm font-extrabold text-white">{selected.path}</span>
              </div>

              {selected.testable && (
                <button
                  type="button"
                  onClick={handleRunTest}
                  disabled={running}
                  className="btn-amber-cta px-5 py-2 rounded-xl text-xs font-black cursor-pointer disabled:opacity-50"
                >
                  {running ? "Executing..." : "Send Live Request ▶"}
                </button>
              )}
            </div>

            <p className="text-sm text-[#F1F4F9]/85 leading-relaxed">{selected.summary}</p>

            {selected.method === "POST" && selected.testable && (
              <div>
                <p className="text-xs font-black uppercase tracking-wider text-[#0EA5E9] mb-2">
                  JSON Request Body
                </p>
                <textarea
                  rows={5}
                  value={requestBody}
                  onChange={(e) => setRequestBody(e.target.value)}
                  className="nested-box w-full p-4 font-mono text-xs text-[#0EA5E9] outline-none border-[#3B4D7A]/60 focus:border-[#0EA5E9]"
                />
              </div>
            )}

            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-black uppercase tracking-wider text-[#0EA5E9]">
                  Response Console
                </span>
                {statusBadge && (
                  <div className="flex items-center gap-2 text-xs font-mono">
                    <span
                      className={`px-2 py-0.5 rounded font-black ${
                        statusBadge.code >= 200 && statusBadge.code < 300
                          ? "bg-[#10B981]/20 text-[#10B981]"
                          : "bg-[#F59E0B]/20 text-[#F59E0B]"
                      }`}
                    >
                      HTTP {statusBadge.code}
                    </span>
                    <span className="text-[#F1F4F9]/60">{statusBadge.ms}ms</span>
                  </div>
                )}
              </div>

              <pre className="nested-box p-4 font-mono text-xs text-[#F1F4F9] overflow-x-auto max-h-[380px] leading-relaxed">
                {responseOutput ||
                  (selected.testable
                    ? '// Click "Send Live Request ▶" to inspect the live response.'
                    : "// Requires dynamic route ID parameter & authenticated NextAuth session cookie.")}
              </pre>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
